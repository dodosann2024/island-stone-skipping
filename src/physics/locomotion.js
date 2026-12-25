import * as THREE from "three";
import { BOY_ANTHROPOMETRICS as B, BOY_SCALE_FACTOR } from "../worldScaleConfig.js";
import {
  STANCE_END,
  wrap01,
  gaitParamsForSpeed,
  sampleLegGait,
  sampleBodyGait,
} from "./gaitCurves.js";
import {
  measureLegLengths,
  solveLegIk,
  alignFootToPitch,
  ankleTargetFromPivot,
  measureBoneStretchMm,
} from "./legIk.js";

/**
 * L1 Biomechanical 8-Phase Locomotion Controller (85% Scheme C Child Scale)
 * Closes DEF-001 (8-phase gait + 3-rocker Foot IK + stance foot locking),
 *        DEF-010 (L1_locomotion single bone owner, 0 conflicts),
 *        DEF-011 (deterministic fixed 1/60 s accumulator across 30/60/120 Hz),
 *        DEF-012 (smooth start/stop inertia & natural turning).
 */

export const FIXED_DT = 1 / 60;
const MAX_ACCUM_STEPS = 8;
const MAX_FRAME_DT = 0.1;

// Child inertia & turning constants (85% scale)
const ACCEL_MPS2 = 5.4;          // crisp child acceleration (~0.34 s to full walk)
const DECEL_MPS2 = 7.2;          // natural stop deceleration (~0.25 s settle)
const MAX_TURN_RAD_S = 8.5;      // smooth angular turning without snapping
const STANCE_HALF_WIDTH_M = +(B.hipJointSpanM * 0.56).toFixed(4); // ~0.0797 m natural child stance width
const BASE_PELVIS_DROP_M = +(0.044 * BOY_SCALE_FACTOR).toFixed(4); // ~37.4 mm natural child knee-flex crouch for full stance reach on terrain

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _hipW = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _left = new THREE.Vector3();
const _targetW = new THREE.Vector3();

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function angDelta(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function degToRad(d) {
  return (d * Math.PI) / 180;
}

function percentile(arr, p) {
  if (!arr.length) return 0;
  const s = arr.slice().sort((a, b) => a - b);
  return s[clamp(Math.floor((s.length - 1) * p), 0, s.length - 1)];
}

function makeFootState(side) {
  return {
    side,
    wasStance: false,
    locked: false,
    pivotKey: "ball",
    lockedWorld: new THREE.Vector3(),
    lastWorld: new THREE.Vector3(),
    lastBallWorld: new THREE.Vector3(),
    hasLastBall: false,
    lockedYaw: 0,
    swingStartWorld: new THREE.Vector3(),
    swingEndWorld: new THREE.Vector3(),
    stage: "mid_stance",
    phase01: side === "L" ? 0.25 : 0.75,
    slipSamplesMm: [],
    maxSlipMm: 0,
  };
}

export function createLocomotionController(ctx) {
  const {
    getBoy,
    getBones,
    getBodyProxies,
    getGroundY,
    tryMovePos,
    bonePipeline,
    onFootstep,
    onFootStrike,
    getSurfaceMaterial,
  } = ctx;

  // Deterministic fixed-timestep simulation state
  let accum = 0;
  let fixedStepsTotal = 0;
  let simPos = new THREE.Vector3();
  let simVel = new THREE.Vector3();
  let simSpeed = 0;
  let smoothAccel = 0;
  let simYaw = 0;
  let simYawRate = 0;
  let cyclePhase = 0;
  let stopSettleT = 0;
  let active = false;
  let lastSteppedSide = null;

  // Bind rig measurements (captured once on first pose)
  let bindLengths = null;
  let bindSoleNormals = null;
  let restQ = null;
  let restP = null;

  const feet = {
    L: makeFootState("L"),
    R: makeFootState("R"),
  };

  // Diagnostics ring buffer
  const diag = {
    maxBoneStretchMm: 0,
    lastBoneStretchMm: 0,
    maxStanceSlipMm: 0,
    p95StanceSlipMm: 0,
    meanStanceSlipMm: 0,
    kneeMinFlexDeg: 180,
    kneeMaxFlexDeg: 0,
    stanceSlipHistory: [],
    footstepsTriggered: 0,
  };

  function captureBindIfNeeded() {
    if (bindLengths && restQ) return true;
    const bones = getBones?.();
    const boy = getBoy?.();
    if (!bones || !boy || !bones.ThighL || !bones.ShinL || !bones.FootL) return false;

    boy.updateMatrixWorld(true);
    restQ = {};
    restP = {};
    for (const [k, b] of Object.entries(bones)) {
      if (!b) continue;
      restQ[k] = b.quaternion.clone();
      restP[k] = b.position.clone();
    }
    bindLengths = {
      L: measureLegLengths(bones, "L"),
      R: measureLegLengths(bones, "R"),
    };
    const px = getBodyProxies?.();
    if (px) {
      px.update();
      const norms = px.getSoleNormals?.();
      if (norms?.L && norms?.R) {
        // Store bind sole normals in Foot bone local space
        const qL = new THREE.Quaternion();
        const qR = new THREE.Quaternion();
        bones.FootL.getWorldQuaternion(qL).invert();
        bones.FootR.getWorldQuaternion(qR).invert();
        bindSoleNormals = {
          L: norms.L.clone().applyQuaternion(qL).normalize(),
          R: norms.R.clone().applyQuaternion(qR).normalize(),
        };
      }
    }
    return true;
  }

  function resetToBind(bones) {
    if (!restQ) return;
    for (const [k, q] of Object.entries(restQ)) {
      const b = bones[k];
      if (!b) continue;
      b.quaternion.copy(q);
      if (restP[k]) b.position.copy(restP[k]);
    }
  }

  function syncFromExternal(pos, yaw) {
    simPos.copy(pos);
    simYaw = yaw;
    simVel.set(0, 0, 0);
    simSpeed = 0;
    smoothAccel = 0;
    simYawRate = 0;
    accum = 0;
    feet.L.locked = false;
    feet.R.locked = false;
    feet.L.wasStance = false;
    feet.R.wasStance = false;
  }

  function resetDiagnostics() {
    diag.maxBoneStretchMm = 0;
    diag.lastBoneStretchMm = 0;
    diag.maxStanceSlipMm = 0;
    diag.p95StanceSlipMm = 0;
    diag.meanStanceSlipMm = 0;
    diag.kneeMinFlexDeg = 180;
    diag.kneeMaxFlexDeg = 0;
    diag.stanceSlipHistory.length = 0;
    diag.footstepsTriggered = 0;
    feet.L.slipSamplesMm.length = 0;
    feet.R.slipSamplesMm.length = 0;
    feet.L.maxSlipMm = 0;
    feet.R.maxSlipMm = 0;
  }

  function groundAt(x, z, fallbackY) {
    const y = getGroundY ? getGroundY(x, z) : fallbackY;
    return Number.isFinite(y) ? y : fallbackY;
  }

  /**
   * Single deterministic fixed 1/60 s physics & gait integration step.
   */
  function integrateOneFixedStep(intent) {
    const wantMove = Boolean(intent?.wantMove);
    const maxSpeed = Number.isFinite(intent?.maxSpeed) ? intent.maxSpeed : 1.83;
    const dirX = intent?.dirX ?? 0;
    const dirZ = intent?.dirZ ?? 0;
    const dirLen = Math.hypot(dirX, dirZ);

    let targetVx = 0;
    let targetVz = 0;
    let desiredYaw = simYaw;

    if (wantMove && dirLen > 1e-4) {
      const nx = dirX / dirLen;
      const nz = dirZ / dirLen;
      desiredYaw = Math.atan2(nx, nz);

      // Smooth angular turning with turn-rate limit (DEF-012)
      const dyaw = angDelta(simYaw, desiredYaw);
      const maxTurnStep = MAX_TURN_RAD_S * FIXED_DT;
      const turnStep = clamp(dyaw, -maxTurnStep, maxTurnStep);
      simYawRate = turnStep / FIXED_DT;
      simYaw += turnStep;

      // Reduce forward speed slightly during sharp turns (> 45 deg) for natural cornering
      const turnAlignment = clamp(Math.cos(dyaw * 0.85), 0.35, 1.0);
      const targetSpd = maxSpeed * turnAlignment;
      targetVx = Math.sin(simYaw) * targetSpd;
      targetVz = Math.cos(simYaw) * targetSpd;
      stopSettleT = 0;
    } else {
      simYawRate *= Math.exp(-14 * FIXED_DT);
      stopSettleT = Math.min(1, stopSettleT + FIXED_DT / 0.28);
    }

    // Smooth acceleration / deceleration inertia (DEF-012)
    const dvx = targetVx - simVel.x;
    const dvz = targetVz - simVel.z;
    const dvLen = Math.hypot(dvx, dvz);
    const rate = wantMove ? ACCEL_MPS2 : DECEL_MPS2;
    const maxDv = rate * FIXED_DT;
    if (dvLen <= maxDv) {
      simVel.x = targetVx;
      simVel.z = targetVz;
    } else {
      simVel.x += (dvx / dvLen) * maxDv;
      simVel.z += (dvz / dvLen) * maxDv;
    }

    const prevSimSpeed = simSpeed;
    simSpeed = Math.hypot(simVel.x, simVel.z);
    const instAccel = (simSpeed - prevSimSpeed) / FIXED_DT;
    smoothAccel += (instAccel - smoothAccel) * Math.min(1, FIXED_DT * 8.0);
    if (simSpeed < 0.015 && !wantMove) {
      simVel.set(0, 0, 0);
      simSpeed = 0;
    }

    active = simSpeed > 0.02 || wantMove;

    // Move character via collision-aware callback (or pure integration if headless)
    if (simSpeed > 1e-4) {
      const nextX = simPos.x + simVel.x * FIXED_DT;
      const nextZ = simPos.z + simVel.z * FIXED_DT;
      if (tryMovePos) {
        const moved = tryMovePos(nextX, nextZ, FIXED_DT, simPos);
        if (moved) {
          simPos.set(moved.x, moved.y, moved.z);
        } else {
          simPos.x = nextX;
          simPos.z = nextZ;
          simPos.y = groundAt(simPos.x, simPos.z, simPos.y);
        }
      } else {
        simPos.x = nextX;
        simPos.z = nextZ;
        simPos.y = groundAt(simPos.x, simPos.z, simPos.y);
      }

      // Advance gait cycle strictly proportional to distance travelled / cycleLength
      const params = gaitParamsForSpeed(simSpeed);
      const dPhase = (simSpeed * FIXED_DT) / Math.max(0.22, params.cycleLength);
      const prevPhase = cyclePhase;
      cyclePhase = wrap01(cyclePhase + dPhase);

      // Fire foot-strike contact event on exact Heel-Strike (IC) transitions: L at 0.0, R at 0.5
      if (prevPhase > 0.85 && cyclePhase < 0.15 && lastSteppedSide !== "L") {
        lastSteppedSide = "L";
        diag.footstepsTriggered += 1;
        const surfaceMaterial = getSurfaceMaterial ? getSurfaceMaterial(simPos.x, simPos.z, simPos.y) : "sand";
        onFootStrike?.({
          side: "L",
          surfaceMaterial,
          impactSpeed: Math.max(0.35, simSpeed),
          worldPos: simPos.clone(),
          phase: "IC_heel_strike",
          source: "locomotion",
        });
        onFootstep?.("L", simPos);
      } else if (prevPhase < 0.5 && cyclePhase >= 0.5 && lastSteppedSide !== "R") {
        lastSteppedSide = "R";
        diag.footstepsTriggered += 1;
        const surfaceMaterial = getSurfaceMaterial ? getSurfaceMaterial(simPos.x, simPos.z, simPos.y) : "sand";
        onFootStrike?.({
          side: "R",
          surfaceMaterial,
          impactSpeed: Math.max(0.35, simSpeed),
          worldPos: simPos.clone(),
          phase: "IC_heel_strike",
          source: "locomotion",
        });
        onFootstep?.("R", simPos);
      }
    }

    fixedStepsTotal += 1;
  }

  /**
   * Public fixed-timestep update (DEF-011).
   * Accumulates arbitrary frame dt (30 Hz, 60 Hz, 120 Hz, variable) and steps in
   * exact FIXED_DT = 1/60 s increments.
   */
  function update(dt, intent) {
    const safeDt = clamp(Number.isFinite(dt) ? dt : 0, 0, MAX_FRAME_DT);
    accum += safeDt;
    let steps = 0;
    while (accum >= FIXED_DT - 1e-9 && steps < MAX_ACCUM_STEPS) {
      integrateOneFixedStep(intent);
      accum = Math.max(0, accum - FIXED_DT);
      steps += 1;
    }
    if (steps >= MAX_ACCUM_STEPS) accum = 0;
    return {
      pos: simPos,
      yaw: simYaw,
      speed: simSpeed,
      active,
      steps,
      phase: cyclePhase,
    };
  }

  function recordStanceSlip(foot, currentWorld) {
    if (!foot.locked) return;
    const slipMm = Math.hypot(
      currentWorld.x - foot.lockedWorld.x,
      currentWorld.z - foot.lockedWorld.z
    ) * 1000;
    foot.slipSamplesMm.push(slipMm);
    if (foot.slipSamplesMm.length > 120) foot.slipSamplesMm.shift();
    if (slipMm > foot.maxSlipMm) foot.maxSlipMm = slipMm;

    diag.stanceSlipHistory.push(slipMm);
    if (diag.stanceSlipHistory.length > 240) diag.stanceSlipHistory.shift();
    if (slipMm > diag.maxStanceSlipMm) diag.maxStanceSlipMm = +slipMm.toFixed(3);
    diag.p95StanceSlipMm = +percentile(diag.stanceSlipHistory, 0.95).toFixed(3);
    const sum = diag.stanceSlipHistory.reduce((a, b) => a + b, 0);
    diag.meanStanceSlipMm = +(sum / diag.stanceSlipHistory.length).toFixed(3);
  }

  function solveSingleFoot(bones, px, side, targetWorld, yaw, pitchRad, pivotKey, isStance) {
    const lengthsSide = bindLengths[side];
    const bindN = bindSoleNormals?.[side] || null;

    alignFootToPitch(bones, side, yaw, pitchRad, px, bindN);
    let ankle = ankleTargetFromPivot(targetWorld, bones, side, px, pivotKey);

    // Pass 1: 2-bone analytic IK + exact 3-rocker pitch
    let ikRes = solveLegIk(bones, side, ankle, yaw, lengthsSide);
    alignFootToPitch(bones, side, yaw, pitchRad, px, bindN);
    px.update();

    // Pass 2-3: iterative micro-correction until pivot error <= 0.5 mm
    let anchors = px.getSoleAnchors();
    for (let iter = 0; iter < 3; iter++) {
      const curPivot = anchors[`${pivotKey}${side}`] || anchors[`ball${side}`];
      const errX = targetWorld.x - curPivot.x;
      const errY = targetWorld.y - curPivot.y;
      const errZ = targetWorld.z - curPivot.z;
      if (Math.hypot(errX, errZ) <= 0.0005 && Math.abs(errY) <= 0.0005) break;
      bones[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      ankle.x += errX;
      ankle.y += errY;
      ankle.z += errZ;
      ikRes = solveLegIk(bones, side, ankle, yaw, lengthsSide);
      alignFootToPitch(bones, side, yaw, pitchRad, px, bindN);
      px.update();
      anchors = px.getSoleAnchors();
    }

    // 3-anchor ground penetration guard (heel, ball, toe)
    let minGap = Infinity;
    for (const k of [`heel${side}`, `ball${side}`, `toe${side}`]) {
      const pt = anchors[k];
      if (!pt) continue;
      const gY = groundAt(pt.x, pt.z, targetWorld.y);
      const g = pt.y - gY;
      if (g < minGap) minGap = g;
    }
    const minAllow = isStance ? 0.016 : 0.022;
    if (Number.isFinite(minGap) && minGap < minAllow) {
      const liftY = (minAllow - minGap) + 0.0005;
      bones[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      ankle.y += liftY;
      ikRes = solveLegIk(bones, side, ankle, yaw, lengthsSide);
      alignFootToPitch(bones, side, yaw, pitchRad, px, bindN);
      px.update();
      anchors = px.getSoleAnchors();
      // Preserve horizontal stance lock (x, z) after vertical clearance lift
      if (isStance) {
        for (let iter = 0; iter < 2; iter++) {
          const postPivot = anchors[`${pivotKey}${side}`] || anchors[`ball${side}`];
          const ex = targetWorld.x - postPivot.x;
          const ez = targetWorld.z - postPivot.z;
          if (Math.hypot(ex, ez) <= 0.0005) break;
          bones[`Foot${side}`].getWorldPosition(_v);
          ankle = _v.clone();
          ankle.x += ex;
          ankle.z += ez;
          ikRes = solveLegIk(bones, side, ankle, yaw, lengthsSide);
          alignFootToPitch(bones, side, yaw, pitchRad, px, bindN);
          px.update();
          anchors = px.getSoleAnchors();
        }
      }
    }

    if (ikRes) {
      if (ikRes.kneeFlexDeg < diag.kneeMinFlexDeg) diag.kneeMinFlexDeg = +ikRes.kneeFlexDeg.toFixed(2);
      if (ikRes.kneeFlexDeg > diag.kneeMaxFlexDeg) diag.kneeMaxFlexDeg = +ikRes.kneeFlexDeg.toFixed(2);
    }

    return anchors[`${pivotKey}${side}`] || anchors[`ball${side}`];
  }

  /**
   * Apply full 8-phase L1 biomechanical pose + 3-rocker Foot IK + stance locking.
   * Single owner: L1_locomotion.
   */
  function applyPose() {
    const boy = getBoy?.();
    const bones = getBones?.();
    const px = getBodyProxies?.();
    if (!boy || !bones || !captureBindIfNeeded()) return false;

    const params = gaitParamsForSpeed(simSpeed);
    const amp = clamp(params.amp * (active ? 1 : (1 - stopSettleT)), 0, 1.18);

    // Register single-owner writes on bonePipeline (DEF-010)
    if (bonePipeline) {
      bonePipeline.recordWrite("root", "L1_locomotion");
      bonePipeline.recordWrite("pelvis", "L1_locomotion");
      bonePipeline.recordWrite("spine", "L1_locomotion");
      bonePipeline.recordWrite("legs", "L1_locomotion");
      bonePipeline.recordWrite("arms", "L1_locomotion");
    }

    resetToBind(bones);

    const bodyGait = sampleBodyGait(cyclePhase, amp);
    _fwd.set(Math.sin(simYaw), 0, Math.cos(simYaw));
    _left.set(Math.cos(simYaw), 0, -Math.sin(simYaw));

    // Root placement with 2x CoM vertical bob + 1x lateral shift + slight IK crouch margin
    const groundY = groundAt(simPos.x, simPos.z, simPos.y);
    boy.position.set(
      simPos.x + _left.x * bodyGait.pelvisShiftM,
      groundY - BASE_PELVIS_DROP_M * amp + bodyGait.pelvisBobM,
      simPos.z + _left.z * bodyGait.pelvisShiftM
    );
    boy.rotation.set(0, simYaw, 0);

    // 1. Pelvis, Spine, Chest, Head (pure rotations — zero bone stretch)
    // Stage 12: acceleration lean-in on start, heel-plant settle on stop, and turn head-lead
    const turnBankRad = clamp(-simYawRate * 0.020 * Math.min(1, simSpeed), -0.10, 0.10);
    const accelLeanRad = clamp(smoothAccel * 0.016, -0.045, 0.065);
    const turnHeadLeadRad = clamp(-simYawRate * 0.055, -0.22, 0.22);
    if (bones.Pelvis) {
      bones.Pelvis.rotation.y += degToRad(bodyGait.pelvisYawDeg);
      bones.Pelvis.rotation.z += degToRad(bodyGait.pelvisRollDeg) + turnBankRad;
    }
    if (bones.Spine) {
      bones.Spine.rotation.x += degToRad(params.leanDeg * amp) + accelLeanRad * 0.65;
      bones.Spine.rotation.y += degToRad(bodyGait.spineYawDeg);
      bones.Spine.rotation.z += degToRad(bodyGait.spineRollDeg);
    }
    if (bones.Chest) {
      bones.Chest.rotation.x += accelLeanRad * 0.35;
      bones.Chest.rotation.y += degToRad(bodyGait.chestYawDeg);
    }
    if (bones.Neck) {
      bones.Neck.rotation.y += turnHeadLeadRad * 0.35;
    }
    if (bones.Head) {
      bones.Head.rotation.x += degToRad(bodyGait.headPitchDeg * 0.35);
      bones.Head.rotation.y -= degToRad((bodyGait.pelvisYawDeg + bodyGait.spineYawDeg) * 0.35) - turnHeadLeadRad * 0.65;
    }

    // 2. Arms: counter-swing + delayed elbow bend + wrist follow-through + outward abduction (zero armpit clip)
    const abductRad = degToRad(bodyGait.armAbductDeg);
    if (bones.UpperArmL) {
      bones.UpperArmL.rotation.x += degToRad(bodyGait.armSwingLDeg);
      bones.UpperArmL.rotation.z += abductRad;
    }
    if (bones.UpperArmR) {
      bones.UpperArmR.rotation.x += degToRad(bodyGait.armSwingRDeg);
      bones.UpperArmR.rotation.z -= abductRad;
    }
    if (bones.ForearmL) bones.ForearmL.rotation.x += degToRad(bodyGait.elbowFlexLDeg);
    if (bones.ForearmR) bones.ForearmR.rotation.x += degToRad(bodyGait.elbowFlexRDeg);
    if (bones.HandL) bones.HandL.rotation.x += degToRad(bodyGait.wristSwingLDeg);
    if (bones.HandR) bones.HandR.rotation.x += degToRad(bodyGait.wristSwingRDeg);

    boy.updateMatrixWorld(true);

    // 3. Legs: 8-phase 3-rocker Foot IK with world-space stance foot locking
    if (px) {
      // Pre-compute stance locks (including fresh Initial Contact) and apply exact
      // biomechanical pelvis reach constraint so every planted foot stays inside 93% leg reach.
      let extraPelvisDrop = 0;
      for (const side of ["L", "R"]) {
        const ft = feet[side];
        const legP = side === "L" ? cyclePhase : wrap01(cyclePhase + 0.5);
        const legTmp = sampleLegGait(legP, amp);
        if (legTmp.isStance) {
          const sSign = side === "L" ? 1 : -1;
          const bx = simPos.x + _left.x * (sSign * STANCE_HALF_WIDTH_M);
          const bz = simPos.z + _left.z * (sSign * STANCE_HALF_WIDTH_M);
          const checkX = (ft.wasStance && ft.locked) ? ft.lockedWorld.x : (bx + _fwd.x * (params.stepLength * 0.36 * Math.min(1, amp)));
          const checkZ = (ft.wasStance && ft.locked) ? ft.lockedWorld.z : (bz + _fwd.z * (params.stepLength * 0.36 * Math.min(1, amp)));
          const checkY = groundAt(checkX, checkZ, groundY);
          bones[`Thigh${side}`].getWorldPosition(_hipW);
          const horiz = Math.hypot(checkX - _hipW.x, checkZ - _hipW.z) + (legTmp.pivot === "heel" ? 0.045 : 0.022);
          const maxLeg = (bindLengths[side].thigh + bindLengths[side].shin) * 0.88;
          const curDy = _hipW.y - (checkY + B.ankleHeightM);
          if (horiz < maxLeg * 0.98) {
            const maxVert = Math.sqrt(Math.max(0.01, maxLeg * maxLeg - horiz * horiz));
            if (curDy > maxVert) {
              const needDrop = curDy - maxVert + 0.008;
              if (needDrop > extraPelvisDrop) extraPelvisDrop = needDrop;
            }
          }
        }
      }
      if (extraPelvisDrop > 0) {
        boy.position.y -= Math.min(0.065, extraPelvisDrop);
        boy.updateMatrixWorld(true);
      }

      const halfStep = params.stepLength * 0.5;
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        const legPhase = side === "L" ? cyclePhase : wrap01(cyclePhase + 0.5);
        const leg = sampleLegGait(legPhase, amp);
        foot.stage = leg.stage;
        foot.phase01 = legPhase;

        const sideSign = side === "L" ? 1 : -1;
        const pivotKey = leg.pivot === "heel" ? "heel" : "ball";
        const pitchRad = degToRad(leg.footPitchDeg);

        // Ideal foot position on ground directly under hip + lateral stance offset
        const baseX = simPos.x + _left.x * (sideSign * STANCE_HALF_WIDTH_M);
        const baseZ = simPos.z + _left.z * (sideSign * STANCE_HALF_WIDTH_M);

        if (leg.isStance) {
          if (!foot.wasStance || !foot.locked) {
            // Capture locked world plant at Initial Contact (front of stride)
            const strikeX = baseX + _fwd.x * (params.stepLength * 0.36 * Math.min(1, amp));
            const strikeZ = baseZ + _fwd.z * (params.stepLength * 0.36 * Math.min(1, amp));
            const strikeY = groundAt(strikeX, strikeZ, groundY);
            foot.lockedWorld.set(strikeX, strikeY, strikeZ);
            foot.locked = true;
            foot.lockedYaw = simYaw;
            foot.pivotKey = pivotKey;
          } else {
            // Keep locked world (x, z) pinned to ground; only refresh Y from terrain
            // Guard against unreachable tether if external teleport occurred
            bones[`Thigh${side}`].getWorldPosition(_hipW);
            const dx = foot.lockedWorld.x - _hipW.x;
            const dz = foot.lockedWorld.z - _hipW.z;
            const horiz = Math.hypot(dx, dz);
            const maxHoriz = (bindLengths[side].thigh + bindLengths[side].shin) * 0.88;
            if (horiz > maxHoriz * 1.45) {
              // External teleport recovery
              foot.lockedWorld.set(baseX, groundAt(baseX, baseZ, groundY), baseZ);
            } else {
              foot.lockedWorld.y = groundAt(foot.lockedWorld.x, foot.lockedWorld.z, groundY);
            }
            if (foot.pivotKey !== pivotKey) {
              // Seamless 3-rocker transfer: roll from heel onto previous frame's solved ball world position (0 mm jump!)
              if (foot.hasLastBall) {
                foot.lockedWorld.set(foot.lastBallWorld.x, groundAt(foot.lastBallWorld.x, foot.lastBallWorld.z, groundY), foot.lastBallWorld.z);
              }
              foot.pivotKey = pivotKey;
            }
          }

          _targetW.copy(foot.lockedWorld);
          const stanceYaw = simYaw + clamp(angDelta(simYaw, foot.lockedYaw), -0.44, 0.44);
          const solvedPivot = solveSingleFoot(bones, px, side, _targetW, stanceYaw, pitchRad, pivotKey, true);
          if (solvedPivot) {
            if (!foot.wasStance) {
              // Pin world lock to the exact point where the shoe landed on Initial Contact
              foot.lockedWorld.copy(solvedPivot);
            } else {
              recordStanceSlip(foot, solvedPivot);
            }
            foot.lastWorld.copy(solvedPivot);
            const postAnchors = px.getSoleAnchors();
            if (postAnchors[`ball${side}`]) {
              foot.lastBallWorld.copy(postAnchors[`ball${side}`]);
              foot.hasLastBall = true;
            }
          }
          foot.wasStance = true;
        } else {
          // Swing phase: smooth arc from toe-off to next heel-strike with vertical clearance
          if (foot.wasStance) {
            foot.swingStartWorld.copy(foot.locked ? foot.lockedWorld : _targetW.set(baseX, groundY, baseZ));
            foot.locked = false;
          }
          const u = clamp(leg.swingU, 0, 1);
          const smoothU = u * u * (3 - 2 * u);
          const nextStrikeX = baseX + _fwd.x * (params.stepLength * 0.36 * Math.min(1, amp));
          const nextStrikeZ = baseZ + _fwd.z * (params.stepLength * 0.36 * Math.min(1, amp));
          const tx = THREE.MathUtils.lerp(foot.swingStartWorld.x, nextStrikeX, smoothU);
          const tz = THREE.MathUtils.lerp(foot.swingStartWorld.z, nextStrikeZ, smoothU);
          const ty = groundAt(tx, tz, groundY) + leg.clearanceM;

          _targetW.set(tx, ty, tz);
          const solvedPivot = solveSingleFoot(bones, px, side, _targetW, simYaw, pitchRad, "ball", false);
          if (solvedPivot) foot.lastWorld.copy(solvedPivot);
          foot.wasStance = false;
        }
      }

      // Final real skinned-vertex sole ground clamp (handles sloped beach sand / uneven bumps & foot pitch)
      px.update();
      const postAnc = px.getSoleAnchors();
      let maxPostDef = 0;
      for (const k of ["heelL", "ballL", "toeL", "heelR", "ballR", "toeR"]) {
        const pt = postAnc[k];
        if (!pt) continue;
        const gY = groundAt(pt.x, pt.z, simPos.y);
        const def = (gY + 0.015) - pt.y;
        if (def > maxPostDef) maxPostDef = def;
      }
      if (px.measureSkinnedBottoms) {
        const sb = px.measureSkinnedBottoms();
        for (const fk of ["footL", "footR"]) {
          const b = sb?.[fk];
          if (b && b.n > 0 && b.y < 1e8) {
            const gY = Math.max(
              groundAt(b.x, b.z, simPos.y),
              groundAt(b.x + 0.09, b.z, simPos.y),
              groundAt(b.x - 0.09, b.z, simPos.y),
              groundAt(b.x, b.z + 0.09, simPos.y),
              groundAt(b.x, b.z - 0.09, simPos.y),
              groundAt(b.x + 0.075, b.z + 0.075, simPos.y),
              groundAt(b.x - 0.075, b.z + 0.075, simPos.y),
              groundAt(b.x + 0.075, b.z - 0.075, simPos.y),
              groundAt(b.x - 0.075, b.z - 0.075, simPos.y)
            );
            const def = (gY + 0.016) - b.y;
            if (def > maxPostDef) maxPostDef = def;
          }
        }
      }
      if (maxPostDef > 0.001) {
        boy.position.y += maxPostDef;
        boy.updateMatrixWorld(true);
        px.update();
      }

      // Measure live bone stretch (must be 0.00 mm)
      const stretch = measureBoneStretchMm(bones, bindLengths);
      diag.lastBoneStretchMm = stretch.maxStretchMm;
      if (stretch.maxStretchMm > diag.maxBoneStretchMm) {
        diag.maxBoneStretchMm = stretch.maxStretchMm;
      }
    }

    boy.updateMatrixWorld(true);
    return true;
  }

  function getDiagnostics() {
    return {
      active,
      boneOwner: "L1_locomotion",
      fixedDt: FIXED_DT,
      fixedStepsTotal,
      speed: +simSpeed.toFixed(3),
      smoothAccel: +smoothAccel.toFixed(3),
      yawRate: +simYawRate.toFixed(3),
      speedTier: simSpeed < 0.08 ? "idle" : simSpeed < 0.72 ? "slow" : simSpeed < 1.45 ? "normal" : "fast",
      yaw: +simYaw.toFixed(4),
      phase: +cyclePhase.toFixed(4),
      leftStage: feet.L.stage,
      rightStage: feet.R.stage,
      leftLocked: feet.L.locked,
      rightLocked: feet.R.locked,
      maxBoneStretchMm: diag.maxBoneStretchMm,
      lastBoneStretchMm: diag.lastBoneStretchMm,
      maxStanceSlipMm: diag.maxStanceSlipMm,
      p95StanceSlipMm: diag.p95StanceSlipMm,
      meanStanceSlipMm: diag.meanStanceSlipMm,
      kneeMinFlexDeg: diag.kneeMinFlexDeg === 180 ? 0 : diag.kneeMinFlexDeg,
      kneeMaxFlexDeg: diag.kneeMaxFlexDeg,
      footstepsTriggered: diag.footstepsTriggered,
    };
  }

  return {
    update,
    applyPose,
    syncFromExternal,
    resetDiagnostics,
    getDiagnostics,
    getSimPos: () => simPos,
    getSimYaw: () => simYaw,
    getSimSpeed: () => simSpeed,
    isActive: () => active,
    getFixedDt: () => FIXED_DT,
  };
}
