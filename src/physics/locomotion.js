import * as THREE from "three";
import {
  alignFootToPitch,
  ankleTargetFromPivot,
  lowestSole,
  measureLegLengths,
  rotateBoneWorld,
  solveLegIk,
} from "./legIk.js";
import {
  GAIT_SPEEDS,
  STANCE_END,
  classifyGaitPhase,
  gaitParamsForSpeed,
  rockerPivotForPhase,
  sampleBodyGait,
  sampleLegGait,
  wrap01,
} from "./gaitCurves.js";

/**
 * L1 Natural Human Biomechanical Locomotion (8-Phase Gait Cycle — Round 3):
 * Single-pass pipeline:
 *   0.20s lateral weight-shift Start anticipation / ~0.45s settling Stop /
 *   Alternating-step Turn-in-Place & brake-then-pivot 180 deg Walking Reversal ->
 *   Base 8-phase FK pose (9 body parts + wrists, dynamic abduction for zero vest clipping) ->
 *   Pelvis & CoM upright Mid-Stance vault + 2x vertical bob + hip-led 1x lateral shift ->
 *   Single-pass 2-bone Leg IK + 3-Rocker contact constraint (heel -> full/ball -> toe).
 *
 * Furniture rest poses remain untouched in roam.js / restContact.js.
 */

export const FIXED_DT = 1 / 60;
const SLOW_SPEED = GAIT_SPEEDS.slow.speed;       // 0.42 m/s
const NORMAL_SPEED = GAIT_SPEEDS.normal.speed;   // 0.62 m/s
const FAST_SPEED = GAIT_SPEEDS.fast.speed;       // 0.85 m/s

const ACCEL = 1.50;
const DECEL = 1.38;
const SUDDEN_DECEL = 4.6;
const YAW_RATE = 2.55;
const TURN_IN_PLACE_RATE = 1.68;
const PIVOT_STEP = THREE.MathUtils.degToRad(32);
const PIVOT_PREP_S = 0.068;
const PIVOT_SWING_S = 0.245;
const TELEMETRY_CAP = 8000;

const START_ANTICIPATION_S = 0.24;
const START_RAMP_S = 0.60;
const STOP_SETTLE_S = 0.38;

const _v = new THREE.Vector3();
const _hip = new THREE.Vector3();
const _sole = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _left = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _q = new THREE.Quaternion();
const _qTmp = new THREE.Quaternion();
const _plant = new THREE.Vector3();

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(1e-6, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function degToRad(d) {
  return (d * Math.PI) / 180;
}

function angDelta(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function percentile(values, p) {
  if (!values.length) return 0;
  const s = values.slice().sort((a, b) => a - b);
  const i = clamp(Math.floor((s.length - 1) * p), 0, s.length - 1);
  return s[i];
}

function mean(values) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function resolveTargetSpeed(intent) {
  if (!intent || !intent.wantMove) return 0;
  const s = intent.speed01;
  if (s === "slow") return SLOW_SPEED;
  if (s === "fast") return FAST_SPEED;
  if (s === "normal" || s === undefined || s === null) return NORMAL_SPEED;
  const n = Number(s);
  if (!Number.isFinite(n) || n <= 0) return 0;
  if (n <= 0.72) return SLOW_SPEED * (n / 0.72);
  if (n <= 1.0) return SLOW_SPEED + (NORMAL_SPEED - SLOW_SPEED) * ((n - 0.72) / 0.28);
  return NORMAL_SPEED + (FAST_SPEED - NORMAL_SPEED) * Math.min(1, (n - 1.0) / 0.37);
}

function makeFoot(side) {
  return {
    side,
    phase: "mid_stance",
    phase01: 0.25,
    pivot: "full",
    locked: true,
    lockedPivotKey: "ball",
    lockedWorldPos: new THREE.Vector3(),
    lockedHeelPos: new THREE.Vector3(),
    lockedBallPos: new THREE.Vector3(),
    lockedToePos: new THREE.Vector3(),
    ballCaptured: true,
    toeCaptured: true,
    lockedYaw: 0,
    plantTarget: new THREE.Vector3(),
    swingFrom: new THREE.Vector3(),
    contactAge: 0,
    justLocked: false,
    stanceDriftMm: 0,
    footPitchDeg: 0,
    lastSole: new THREE.Vector3(),
  };
}

export function createLocomotion(ctx) {
  const {
    getBoy,
    getBones,
    getBodyProxies,
    getContactWorld,
    sampleGroundY,
  } = ctx;

  const feet = { L: makeFoot("L"), R: makeFoot("R") };
  let lengths = { L: { thigh: 0.163, shin: 0.153 }, R: { thigh: 0.163, shin: 0.153 } };
  let restCaptured = false;
  let bindSoleNormals = null;
  const restQ = {};
  const restP = {};
  let ankleSole = { L: 0.071, R: 0.071 };
  let footStanceHalfWidth = 0.095;
  let heelToBallM = 0.084;
  let hipStandY = 0.411;
  let hipStandCaptured = false;
  let pelvisBobMm = 0;
  let pelvisShiftMm = 0;
  let pelvisDropMm = 0;

  let locoState = "Idle";
  let speed = 0;
  let desiredSpeed = 0;
  let walkBlend = 0;
  let startTimer = 0;
  let inStartAnticipation = false;
  let yaw = 0;
  let desiredYaw = 0;
  let distance = 0;
  let gaitDistance = 0;
  let gaitPhase = 0.25; // 0 = L initial_contact, 0.5 = R initial_contact
  let cycleLength = GAIT_SPEEDS.normal.cycleLength;
  let stepLength = GAIT_SPEEDS.normal.stepLength;
  let pivotYawAccum = 0;
  let pivotSide = "L";
  let pivotSwingU = 0;
  let pivotStepping = false;
  let pivotPreparing = false;
  let pivotPrepU = 0;
  let turnLeadDir = 0;
  let stopSettleTimer = 0;
  let stopSettleAmp = 0;
  let stopSettleArmL = 0;
  let stopSettleArmR = 0;
  let lastArmLSwing = 0;
  let lastArmRSwing = 0;
  let suddenStop = false;
  let turnInPlace = false;
  let turnRemaining = 0;
  let resumeWalkAfterTurn = false;
  let reversingBrake = false;
  let lastSupportY = 0;
  let elapsed = 0;

  const telemetry = [];
  const phaseLog = [];
  let maxBoneStretchMm = 0;
  let bindLens = null;

  const LENGTH_PAIRS = [
    ["Pelvis", "ThighL"], ["Pelvis", "ThighR"],
    ["ThighL", "ShinL"], ["ThighR", "ShinR"],
    ["ShinL", "FootL"], ["ShinR", "FootR"],
    ["Pelvis", "Spine"], ["Spine", "Chest"],
    ["Chest", "Neck"], ["Neck", "Head"],
    ["Chest", "UpperArmL"], ["Chest", "UpperArmR"],
    ["UpperArmL", "ForearmL"], ["UpperArmR", "ForearmR"],
    ["ForearmL", "HandL"], ["ForearmR", "HandR"],
  ];

  function bones() { return getBones(); }
  function proxies() { return getBodyProxies?.(); }
  function world() { return getContactWorld?.(); }

  function groundAt(x, z, refY = 4) {
    const w = world();
    if (w) {
      const sample = w.querySupportAt(x, z, Math.max(refY + 1.4, 14));
      if (sample) return sample.y;
    }
    return sampleGroundY ? sampleGroundY(x, z) : 0;
  }

  function measureLengths(b) {
    const out = {};
    for (const [a, c] of LENGTH_PAIRS) {
      if (!b[a] || !b[c]) continue;
      b[a].getWorldPosition(_v);
      b[c].getWorldPosition(_hip);
      out[`${a}-${c}`] = _v.distanceTo(_hip);
    }
    return out;
  }

  function captureRest() {
    if (restCaptured) return;
    const b = bones();
    const boy = getBoy();
    const px = proxies();
    if (!b?.Pelvis || !boy) return;
    boy.updateMatrixWorld(true);
    for (const [k, bn] of Object.entries(b)) {
      restQ[k] = bn.quaternion.clone();
      restP[k] = bn.position.clone();
    }
    lengths = {
      L: measureLegLengths(b, "L"),
      R: measureLegLengths(b, "R"),
    };
    bindLens = measureLengths(b);
    if (px) {
      px.update();
      const anchors = px.getSoleAnchors();
      bindSoleNormals = {};
      for (const side of ["L", "R"]) {
        const footBone = b[`Foot${side}`];
        footBone.getWorldPosition(_v);
        const sole = lowestSole(anchors, side);
        ankleSole[side] = Math.max(0.025, _v.y - sole.y);
        const worldN = px.getSoleNormals()[side]?.clone() || new THREE.Vector3(0, 1, 0);
        if (worldN.y < 0) worldN.negate();
        footBone.getWorldQuaternion(_q);
        bindSoleNormals[side] = worldN.applyQuaternion(_q.clone().invert()).normalize();
      }
      const dLR = anchors.ballL.distanceTo(anchors.ballR);
      if (dLR > 0.08 && dLR < 0.35) footStanceHalfWidth = dLR * 0.5;
      const hb = anchors.heelL.distanceTo(anchors.ballL);
      if (hb > 0.04 && hb < 0.16) heelToBallM = hb;
      if (!hipStandCaptured) {
        b.Pelvis.getWorldPosition(_hip);
        const lowY = Math.min(lowestSole(anchors, "L").y, lowestSole(anchors, "R").y);
        hipStandY = clamp(Math.max(_hip.y - lowY, 0.409), 0.38, 0.46);
        hipStandCaptured = true;
      }
    }
    restCaptured = true;
  }

  function resetSkeletonToRest() {
    const b = bones();
    if (!b) return;
    for (const [k, q] of Object.entries(restQ)) {
      if (b[k]) b[k].quaternion.copy(q);
    }
    if (b.Pelvis && restP.Pelvis) {
      b.Pelvis.position.copy(restP.Pelvis);
    }
  }

  function lateralSign(side) {
    // At yaw = 0 facing +Z, boy's Left is +X, Right is -X
    return side === "L" ? 1 : -1;
  }

  function idlePlant(side, boyPos, faceYaw, pivotKey = "ball") {
    const s = lateralSign(side);
    const fx = Math.sin(faceYaw);
    const fz = Math.cos(faceYaw);
    const lx = Math.cos(faceYaw) * footStanceHalfWidth * s;
    const lz = -Math.sin(faceYaw) * footStanceHalfWidth * s;
    const backOffset = pivotKey === "heel" ? -heelToBallM : 0;
    const x = boyPos.x + lx + fx * backOffset;
    const z = boyPos.z + lz + fz * backOffset;
    const y = groundAt(x, z, boyPos.y);
    return new THREE.Vector3(x, y, z);
  }

  function predictHeelFoothold(side, boyPos, faceYaw, curStepLen, legPhase = STANCE_END) {
    const s = lateralSign(side);
    const remSwing = clamp(1.0 - legPhase, 0, 1 - STANCE_END);
    const futureBodyTravel = remSwing * curStepLen * 2.0;
    const aheadAtIC = curStepLen * 0.34;
    const ahead = futureBodyTravel + aheadAtIC;
    const fx = Math.sin(faceYaw);
    const fz = Math.cos(faceYaw);
    const lx = Math.cos(faceYaw);
    const lz = -Math.sin(faceYaw);
    const x = boyPos.x + fx * ahead + lx * (footStanceHalfWidth * 0.90) * s;
    const z = boyPos.z + fz * ahead + lz * (footStanceHalfWidth * 0.90) * s;
    const y = groundAt(x, z, boyPos.y);
    return _plant.set(x, y, z).clone();
  }

  function setPhase(foot, stage) {
    if (foot.phase === stage) return;
    phaseLog.push({
      t: +elapsed.toFixed(3),
      side: foot.side,
      from: foot.phase,
      to: stage,
      gait: +gaitPhase.toFixed(3),
      dist: +distance.toFixed(3),
      speed: +speed.toFixed(3),
    });
    if (phaseLog.length > 800) phaseLog.shift();
    foot.phase = stage;
  }

  function lockFoot(foot, worldPos, faceYaw, pivotKey = "ball") {
    foot.locked = true;
    foot.lockedPivotKey = pivotKey;
    foot.lockedWorldPos.copy(worldPos);
    foot.lockedWorldPos.y = groundAt(worldPos.x, worldPos.z, worldPos.y);
    if (pivotKey === "heel") {
      foot.lockedHeelPos.copy(foot.lockedWorldPos);
      foot.lockedBallPos.copy(foot.lockedWorldPos);
      foot.lockedToePos.copy(foot.lockedWorldPos);
      foot.ballCaptured = false;
      foot.toeCaptured = false;
    } else {
      foot.lockedBallPos.copy(foot.lockedWorldPos);
      foot.lockedToePos.copy(foot.lockedWorldPos);
      foot.ballCaptured = true;
      foot.toeCaptured = false;
    }
    foot.lockedYaw = faceYaw;
    foot.stanceDriftMm = 0;
    foot.contactAge = 0;
    foot.justLocked = true;
  }

  function releaseFoot(foot, worldPos) {
    foot.locked = false;
    foot.swingFrom.copy(worldPos);
  }

  function beginPivotTurn(boyPos, deltaYaw, resumeWalk) {
    // Capture live ball positions & trailing/pitched status BEFORE flattening stance feet
    const px = proxies();
    const anc = px ? (px.update(), px.getSoleAnchors()) : null;
    const prevPitchL = Math.abs(feet.L.footPitchDeg || 0);
    const prevPitchR = Math.abs(feet.R.footPitchDeg || 0);
    const prevToeL = feet.L.lockedPivotKey === "toe" || feet.L.phase01 > 0.34;
    const prevToeR = feet.R.lockedPivotKey === "toe" || feet.R.phase01 > 0.34;

    for (const side of ["L", "R"]) {
      const f = feet[side];
      const b = anc?.[`ball${side}`];
      const pos = b ? new THREE.Vector3(b.x, groundAt(b.x, b.z, boyPos.y), b.z) : idlePlant(side, boyPos, yaw, "ball");
      lockFoot(f, pos, f.lockedYaw || yaw, "ball");
      f.phase01 = 0.25;
      f.pivot = "full";
      f.footPitchDeg = 0;
      setPhase(f, "mid_stance");
    }
    turnInPlace = true;
    turnRemaining = deltaYaw;
    resumeWalkAfterTurn = resumeWalk;
    reversingBrake = false;
    pivotYawAccum = 0;

    // Score each foot for how urgently it needs to lift first (pitched/trailing rear foot or stretched foot!)
    const dL = Math.hypot(feet.L.lockedBallPos.x - boyPos.x, feet.L.lockedBallPos.z - boyPos.z);
    const dR = Math.hypot(feet.R.lockedBallPos.x - boyPos.x, feet.R.lockedBallPos.z - boyPos.z);
    const scoreL = dL + (prevToeL ? 0.08 : 0) + prevPitchL * 0.004;
    const scoreR = dR + (prevToeR ? 0.08 : 0) + prevPitchR * 0.004;
    const urgent = Math.max(dL, dR) > 0.105 || prevToeL || prevToeR || Math.max(prevPitchL, prevPitchR) > 4;
    if (urgent) {
      pivotSide = scoreL >= scoreR ? "L" : "R";
      // Lift the trailing/stretched foot IMMEDIATELY so it never tries to flatten behind the hip!
      pivotStepping = true;
      pivotSwingU = 0;
      pivotPreparing = false;
      pivotPrepU = 0;
      turnLeadDir = deltaYaw >= 0 ? 1 : -1;
      stopSettleTimer = 0;
      inStartAnticipation = false;
      locoState = "Start";
      const foot = feet[pivotSide];
      releaseFoot(foot, foot.lockedBallPos);
      const leadYaw = yaw + clamp(turnRemaining, -PIVOT_STEP * 0.62, PIVOT_STEP * 0.62);
      foot.plantTarget.copy(idlePlant(pivotSide, boyPos, leadYaw, "ball"));
      setPhase(foot, "initial_swing");
      return;
    }
    pivotSide = deltaYaw >= 0 ? "L" : "R";
    pivotStepping = false;
    pivotSwingU = 0;
    pivotPreparing = false;
    pivotPrepU = 0;
    turnLeadDir = deltaYaw >= 0 ? 1 : -1;
    stopSettleTimer = 0;
    inStartAnticipation = false;
    locoState = "Start";
  }

  function integrate(boyPos, dt, intent, tryMove) {
    elapsed += dt;
    desiredSpeed = resolveTargetSpeed(intent);
    const wantMove = Boolean(intent.wantMove && desiredSpeed > 0.01);

    // 1) Turn-in-place (and 180 deg walking reversal pivot!) with alternating lifting/planting steps
    if (turnInPlace) {
      speed = Math.max(0, speed - DECEL * 2.2 * dt);
      walkBlend = Math.max(0, walkBlend - 5.0 * dt);

      if (resumeWalkAfterTurn) {
        if (wantMove) {
          desiredYaw = Math.atan2(intent.mx, intent.mz);
          turnRemaining = angDelta(yaw, desiredYaw);
        } else {
          resumeWalkAfterTurn = false;
          turnRemaining = 0;
        }
      }

      if (Math.abs(turnRemaining) > 0.02) {
        turnLeadDir = turnRemaining >= 0 ? 1 : -1;
      }

      // Smooth S-curve yaw modulation coupled to stepping rhythm: hold yaw steady during weight-shift prep!
      const endEase = 0.30 + 0.70 * smoothstep(0.0, 0.38, Math.abs(turnRemaining));
      const stepMod = pivotStepping
        ? (0.45 + 1.00 * Math.sin(Math.PI * clamp(pivotSwingU, 0, 1)))
        : pivotPreparing
          ? 0.0
          : 0.70;
      const maxYawStep = TURN_IN_PLACE_RATE * stepMod * endEase * dt;
      const stepYaw = clamp(turnRemaining, -maxYawStep, maxYawStep);
      yaw += stepYaw;
      turnRemaining -= stepYaw;
      pivotYawAccum += Math.abs(stepYaw);

      // Weight-driven step initiation: shift pelvis onto planted foot BEFORE lifting stepping foot!
      if (!pivotStepping && !pivotPreparing) {
        const lagL = Math.abs(angDelta(feet.L.lockedYaw, yaw));
        const lagR = Math.abs(angDelta(feet.R.lockedYaw, yaw));
        const needStep = pivotYawAccum >= PIVOT_STEP * 0.34
          || (Math.abs(turnRemaining) < 0.025 && Math.max(lagL, lagR) > degToRad(13));
        if (needStep) {
          if (Math.abs(turnRemaining) < 0.025) {
            pivotSide = lagL >= lagR ? "L" : "R";
          }
          pivotPreparing = true;
          pivotPrepU = 0;
        }
      }

      if (pivotPreparing) {
        const footCheck = feet[pivotSide];
        const stretchNow = Math.hypot(footCheck.lockedBallPos.x - boyPos.x, footCheck.lockedBallPos.z - boyPos.z);
        pivotPrepU += dt / (stretchNow > 0.105 ? 0.02 : PIVOT_PREP_S);
        if (pivotPrepU >= 1) {
          pivotPreparing = false;
          pivotPrepU = 1;
          pivotStepping = true;
          pivotSwingU = 0;
          const foot = feet[pivotSide];
          releaseFoot(foot, foot.lockedBallPos);
          const leadYaw = yaw + clamp(turnRemaining, -PIVOT_STEP * 0.62, PIVOT_STEP * 0.62);
          foot.plantTarget.copy(idlePlant(pivotSide, boyPos, leadYaw, "ball"));
          setPhase(foot, "initial_swing");
        }
      }

      if (pivotStepping) {
        pivotSwingU += dt / PIVOT_SWING_S;
        const foot = feet[pivotSide];
        foot.phase01 = STANCE_END + clamp(pivotSwingU, 0, 1) * (1 - STANCE_END);
        setPhase(foot, classifyGaitPhase(foot.phase01));
        if (pivotSwingU < 0.55) {
          const leadYaw = yaw + clamp(turnRemaining, -PIVOT_STEP * 0.55, PIVOT_STEP * 0.55);
          foot.plantTarget.lerp(idlePlant(pivotSide, boyPos, leadYaw, "ball"), 0.30);
        }
        if (pivotSwingU >= 1) {
          const target = foot.plantTarget.clone();
          target.y = groundAt(target.x, target.z, boyPos.y);
          lockFoot(foot, target, yaw, "ball");
          foot.phase01 = 0.25;
          setPhase(foot, "mid_stance");
          pivotStepping = false;
          pivotYawAccum = 0;
          pivotSide = pivotSide === "L" ? "R" : "L";
        }
      }

      const doneThreshold = resumeWalkAfterTurn ? 0.26 : 0.018;
      const lagMax = Math.max(
        Math.abs(angDelta(feet.L.lockedYaw, yaw)),
        Math.abs(angDelta(feet.R.lockedYaw, yaw))
      );
      if (Math.abs(turnRemaining) < doneThreshold && !pivotStepping && !pivotPreparing && (resumeWalkAfterTurn || lagMax <= degToRad(13))) {
        turnInPlace = false;
        if (resumeWalkAfterTurn && wantMove) {
          resumeWalkAfterTurn = false;
          startTimer = START_ANTICIPATION_S * 0.50;
          inStartAnticipation = true;
          gaitPhase = 0.74;
          feet.L.phase01 = 0.74;
          feet.R.phase01 = 0.24;
          locoState = "Start";
        } else {
          resumeWalkAfterTurn = false;
          stopSettleTimer = STOP_SETTLE_S * 0.78;
          stopSettleAmp = 0.45;
          stopSettleArmL = 0;
          stopSettleArmR = 0;
          locoState = "Idle";
        }
      }
      return { yaw, speed, locoState };
    }

    // 2) Heading & Speed integration with organic Start anticipation, 180 deg Reversal brake-pivot & smooth Stop
    if (wantMove) {
      suddenStop = false;
      stopSettleTimer = 0;
      desiredYaw = Math.atan2(intent.mx, intent.mz);
      const dYaw = angDelta(yaw, desiredYaw);

      // Sharp reversal (> ~83 deg): decelerate cleanly first, then pivot with alternating steps!
      if (Math.abs(dYaw) > 1.45) {
        reversingBrake = true;
      } else if (Math.abs(dYaw) < 0.85) {
        reversingBrake = false;
      }

      if (reversingBrake) {
        inStartAnticipation = false;
        // Hold heading strictly steady while braking so locked stance foot NEVER twists or slides!
        speed = Math.max(0, speed - DECEL * 2.4 * dt);
        locoState = speed > 0.03 ? "Stop" : "Start";
        if (speed < 0.10 && feet.L.locked && feet.R.locked) {
          beginPivotTurn(boyPos, angDelta(yaw, desiredYaw), true);
          return { yaw, speed, locoState };
        }
        if (speed < 0.04) {
          // Finish any remaining swing foot quickly before pivoting
          gaitPhase = wrap01(gaitPhase + dt * 1.6);
        }
      } else {
        const turnRate = speed < 0.15 ? YAW_RATE * 1.15 : YAW_RATE;
        yaw += clamp(dYaw, -turnRate * dt, turnRate * dt);

        const turnScale = Math.abs(dYaw) > 0.9 ? 0.55 : Math.abs(dYaw) > 0.5 ? 0.78 : 1.0;
        const targetV = desiredSpeed * turnScale;

        if (locoState === "Idle") {
          // Begin unmistakable 0.20s lateral weight-shift anticipation onto Right stance foot
          startTimer = 0;
          inStartAnticipation = true;
          gaitPhase = 0.74; // R is at 0.24 (mid_stance under hip), L lifts cleanly after weight shift
          feet.L.phase01 = 0.74;
          feet.R.phase01 = 0.24;
          locoState = "Start";
        } else if (locoState === "Stop") {
          startTimer = START_ANTICIPATION_S;
          inStartAnticipation = false;
          locoState = "Start";
        }

        if (locoState === "Start") {
          startTimer += dt;
          if (startTimer < START_ANTICIPATION_S) {
            inStartAnticipation = true;
            // Subtle ease-in creep only in final 30% of anticipation so weight shift leads cleanly
            const creepU = smoothstep(START_ANTICIPATION_S * 0.65, START_ANTICIPATION_S, startTimer);
            speed = targetV * 0.08 * creepU;
          } else {
            inStartAnticipation = false;
            const rampU = smoothstep(START_ANTICIPATION_S, START_RAMP_S, startTimer);
            const easedTarget = targetV * (0.08 + 0.92 * rampU);
            if (speed < easedTarget) speed = Math.min(easedTarget, speed + ACCEL * 1.35 * dt);
            else speed = Math.max(easedTarget, speed - DECEL * dt);
            if (startTimer >= START_RAMP_S && speed >= targetV * 0.85) {
              locoState = "Walk";
            }
          }
        } else {
          inStartAnticipation = false;
          if (speed < targetV) speed = Math.min(targetV, speed + ACCEL * dt);
          else speed = Math.max(targetV, speed - DECEL * dt);
        }
      }
    } else {
      reversingBrake = false;
      inStartAnticipation = false;
      const decel = suddenStop ? SUDDEN_DECEL : DECEL;
      // Smooth ease-out deceleration tail (~0.45s from normal walk) so stop settles organically
      const effDecel = (!suddenStop && speed < 0.24) ? decel * (0.50 + 0.50 * (speed / 0.24)) : decel;
      speed = Math.max(0, speed - effDecel * dt);
      if (speed > 0.015) {
        locoState = "Stop";
      } else {
        speed = 0;
        suddenStop = false;
        if (locoState !== "Idle") locoState = "Stop";
        else if (stopSettleTimer > 0) stopSettleTimer = Math.max(0, stopSettleTimer - dt);
      }
    }

    // 3) Smooth walkBlend (0 = Idle, 1 = Full Walk; gentle CoM settle into relaxed two-foot idle)
    let targetBlend = 0;
    if (locoState === "Start" && inStartAnticipation) {
      targetBlend = 0.26 * smoothstep(0, START_ANTICIPATION_S, startTimer);
    } else if (locoState !== "Idle") {
      targetBlend = clamp(speed / 0.34, 0.20, 1.0);
    }
    const blendRate = targetBlend > walkBlend ? 4.6 : 3.6;
    walkBlend += (targetBlend - walkBlend) * clamp(blendRate * dt, 0, 1);
    if (locoState === "Idle" && walkBlend < 0.008) walkBlend = 0;

    // 4) World displacement & distance-locked gait phase advance
    const params = gaitParamsForSpeed(Math.max(speed, wantMove && !reversingBrake ? 0.22 : speed));
    stepLength = params.stepLength;
    cycleLength = params.cycleLength;

    const prevX = boyPos.x;
    const prevZ = boyPos.z;
    if (speed > 0.001) {
      const nx = boyPos.x + Math.sin(yaw) * speed * dt;
      const nz = boyPos.z + Math.cos(yaw) * speed * dt;
      if (tryMove) tryMove(nx, nz, dt);
      else {
        boyPos.x = nx;
        boyPos.z = nz;
      }
    }
    const moved = Math.hypot(boyPos.x - prevX, boyPos.z - prevZ);
    distance += moved;

    if (inStartAnticipation) {
      gaitPhase = 0.74;
    } else if (moved > 1e-5) {
      gaitDistance += moved;
      gaitPhase = wrap01(gaitPhase + moved / cycleLength);
    } else if (locoState === "Stop" || reversingBrake) {
      // Smoothly finish the shortened final settling / closing step into balanced two-foot stance
      gaitPhase = wrap01(gaitPhase + dt * 1.35);
    }

    return { yaw, speed, locoState };
  }

  function updateFeetPhases(boyPos, faceYaw) {
    if (turnInPlace) return;

    if (locoState === "Idle") {
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        if (!foot.locked) {
          lockFoot(foot, idlePlant(side, boyPos, faceYaw, "ball"), faceYaw, "ball");
        }
        foot.phase01 = 0.25;
        foot.pivot = "full";
        foot.footPitchDeg = 0;
        setPhase(foot, "mid_stance");
      }
      return;
    }

    if (inStartAnticipation) {
      const pxAnt = proxies();
      if (pxAnt) {
        pxAnt.update();
        const anc = pxAnt.getSoleAnchors();
        if (anc?.toeR) {
          feet.R.lockedToePos.set(anc.toeR.x, groundAt(anc.toeR.x, anc.toeR.z, boyPos.y), anc.toeR.z);
          feet.R.toeCaptured = true;
        }
      }
      feet.L.phase01 = 0.55;
      feet.R.phase01 = 0.24;
      feet.L.pivot = "full";
      feet.R.pivot = "full";
      setPhase(feet.L, "pre_swing");
      setPhase(feet.R, "mid_stance");
      return;
    }

    const px = proxies();
    const liveAnchors = px ? (px.update(), px.getSoleAnchors()) : null;

    for (const side of ["L", "R"]) {
      const foot = feet[side];
      const p = side === "L" ? gaitPhase : wrap01(gaitPhase + 0.5);
      const prevStance = foot.locked;
      const nowStance = p < STANCE_END;
      foot.phase01 = p;
      foot.pivot = rockerPivotForPhase(p);
      setPhase(foot, classifyGaitPhase(p));

      if (prevStance && !nowStance) {
        const liveHeel = liveAnchors?.[`heel${side}`];
        const startHeel = liveHeel ? liveHeel.clone() : foot.lockedHeelPos.clone();
        releaseFoot(foot, startHeel);
        if ((locoState === "Stop" || reversingBrake) && speed < 0.26) {
          foot.plantTarget.copy(idlePlant(side, boyPos, faceYaw, "heel"));
        } else {
          const targetLen = (locoState === "Stop" || reversingBrake) ? stepLength * 0.50 : stepLength;
          foot.plantTarget.copy(predictHeelFoothold(side, boyPos, faceYaw, targetLen, p));
        }
      } else if (!prevStance && nowStance) {
        let strikePos = foot.plantTarget.clone();
        const liveHeel = liveAnchors?.[`heel${side}`];
        if (liveHeel && liveHeel.distanceTo(boyPos) < 0.8) {
          strikePos.set(liveHeel.x, groundAt(liveHeel.x, liveHeel.z, boyPos.y), liveHeel.z);
        }
        if ((locoState === "Stop" || reversingBrake) && speed < 0.10) {
          const liveBall = liveAnchors?.[`ball${side}`];
          const flatPos = liveBall
            ? new THREE.Vector3(liveBall.x, groundAt(liveBall.x, liveBall.z, boyPos.y), liveBall.z)
            : idlePlant(side, boyPos, faceYaw, "ball");
          lockFoot(foot, flatPos, faceYaw, "ball");
        } else {
          lockFoot(foot, strikePos, faceYaw, "heel");
        }
      } else if (!nowStance) {
        const swingU = (p - STANCE_END) / (1 - STANCE_END);
        if (swingU < 0.72) {
          const next = ((locoState === "Stop" || reversingBrake) && speed < 0.26)
            ? idlePlant(side, boyPos, faceYaw, "heel")
            : predictHeelFoothold(side, boyPos, faceYaw, (locoState === "Stop" || reversingBrake) ? stepLength * 0.50 : stepLength, p);
          foot.plantTarget.lerp(next, 0.45);
          foot.plantTarget.y = groundAt(foot.plantTarget.x, foot.plantTarget.z, boyPos.y);
        }
      } else {
        foot.contactAge += FIXED_DT;
      }
    }

    const bL = liveAnchors?.ballL || feet.L.lockedBallPos;
    const bR = liveAnchors?.ballR || feet.R.lockedBallPos;
    const endSpread = Math.max(
      Math.hypot(bL.x - boyPos.x, bL.z - boyPos.z),
      Math.hypot(bR.x - boyPos.x, bR.z - boyPos.z)
    );
    if (locoState === "Stop" && !reversingBrake && speed <= 0.015 && feet.L.locked && feet.R.locked && endSpread <= 0.145) {
      if (liveAnchors) {
        for (const s of ["L", "R"]) {
          const b = liveAnchors[`ball${s}`];
          if (b) {
            feet[s].lockedBallPos.set(b.x, groundAt(b.x, b.z, boyPos.y), b.z);
            feet[s].lockedPivotKey = "ball";
            feet[s].ballCaptured = true;
          }
        }
      }
      stopSettleTimer = STOP_SETTLE_S;
      stopSettleAmp = 0.92;
      stopSettleArmL = lastArmLSwing;
      stopSettleArmR = lastArmRSwing;
      locoState = "Idle";
    }
  }

  function applyWorldBoneRot(bone, axis, angleRad) {
    if (!bone || Math.abs(angleRad) < 1e-5) return;
    _qTmp.setFromAxisAngle(axis, angleRad);
    rotateBoneWorld(bone, _qTmp);
  }

  function applyPelvisShift(b, shiftWorld) {
    if (!b.Pelvis || !restP.Pelvis || Math.abs(shiftWorld) < 1e-6) return;
    const parent = b.Pelvis.parent;
    if (!parent) return;
    parent.getWorldQuaternion(_q);
    const worldScale = new THREE.Vector3();
    parent.getWorldScale(worldScale);
    _v.copy(_left).multiplyScalar(shiftWorld).applyQuaternion(_q.clone().invert());
    b.Pelvis.position.set(
      restP.Pelvis.x + _v.x / (worldScale.x || 1),
      restP.Pelvis.y + _v.y / (worldScale.y || 1),
      restP.Pelvis.z + _v.z / (worldScale.z || 1)
    );
  }

  function applyWholeBodyFK(body, faceYaw, blend) {
    const b = bones();
    if (!b) return;

    _fwd.set(Math.sin(faceYaw), 0, Math.cos(faceYaw));
    _left.set(Math.cos(faceYaw), 0, -Math.sin(faceYaw));
    _right.set(-Math.cos(faceYaw), 0, Math.sin(faceYaw));

    // Weight-driven Turn-in-Place: pre-step lateral shift onto planted foot + head/chest yaw lead (~13-15 deg)
    if (turnInPlace) {
      const supportSign = pivotSide === "L" ? -1 : 1; // shift toward the OTHER (planted) foot
      let stepEnv = 0.25;
      if (pivotPreparing) {
        stepEnv = 0.25 + 0.75 * smoothstep(0, 1, pivotPrepU);
      } else if (pivotStepping) {
        stepEnv = 0.30 + 0.70 * Math.sin(Math.PI * clamp(pivotSwingU, 0, 1));
      }
      const shiftWorld = supportSign * 0.023 * stepEnv;
      applyPelvisShift(b, shiftWorld);
      pelvisShiftMm = shiftWorld * 1000;

      const leadEnv = smoothstep(0.03, 0.35, Math.abs(turnRemaining));
      const rollDeg = supportSign * 3.2 * stepEnv;
      const spineLead = turnLeadDir * 3.0 * leadEnv;
      const chestLead = turnLeadDir * 5.8 * leadEnv;
      const neckLead = turnLeadDir * 2.5 * leadEnv;
      const headLead = turnLeadDir * 4.2 * leadEnv;

      if (b.Pelvis) applyWorldBoneRot(b.Pelvis, _fwd, degToRad(rollDeg));
      if (b.Spine) {
        applyWorldBoneRot(b.Spine, _fwd, degToRad(-rollDeg * 0.58));
        applyWorldBoneRot(b.Spine, _up, degToRad(spineLead));
        applyWorldBoneRot(b.Spine, _left, degToRad(1.8 * leadEnv));
      }
      if (b.Chest) {
        applyWorldBoneRot(b.Chest, _fwd, degToRad(-rollDeg * 0.42));
        applyWorldBoneRot(b.Chest, _up, degToRad(chestLead));
      }
      if (b.Neck) applyWorldBoneRot(b.Neck, _up, degToRad(neckLead));
      if (b.Head) {
        applyWorldBoneRot(b.Head, _up, degToRad(headLead));
        applyWorldBoneRot(b.Head, _left, degToRad(-1.4 * leadEnv));
      }
      // Relaxed counter-balance arms during turn
      const abd = degToRad(6.2);
      const armTurnSwing = turnLeadDir * 4.5 * stepEnv;
      if (b.UpperArmL) {
        applyWorldBoneRot(b.UpperArmL, _fwd, abd);
        applyWorldBoneRot(b.UpperArmL, _right, degToRad(-armTurnSwing));
      }
      if (b.UpperArmR) {
        applyWorldBoneRot(b.UpperArmR, _fwd, -abd);
        applyWorldBoneRot(b.UpperArmR, _right, degToRad(armTurnSwing));
      }
      if (b.ForearmL) applyWorldBoneRot(b.ForearmL, _right, degToRad(14.0 * stepEnv));
      if (b.ForearmR) applyWorldBoneRot(b.ForearmR, _right, degToRad(14.0 * stepEnv));
      return;
    }

    // Organic damped Stop momentum follow-through when settling into Idle (~0.38s)
    if (locoState === "Idle" && stopSettleTimer > 0 && !inStartAnticipation) {
      const s = clamp(1 - stopSettleTimer / STOP_SETTLE_S, 0, 1);
      const env = Math.exp(-4.0 * s) * Math.sin(Math.PI * 1.45 * s + 0.35) * stopSettleAmp;
      const decay = (1 - s) * (1 - s);

      if (b.Spine) applyWorldBoneRot(b.Spine, _left, degToRad(3.8 * env));
      if (b.Chest) applyWorldBoneRot(b.Chest, _left, degToRad(1.4 * env));
      if (b.Head) applyWorldBoneRot(b.Head, _left, degToRad(-3.0 * env));

      const armL = stopSettleArmL * decay + 4.2 * env;
      const armR = stopSettleArmR * decay + 4.2 * env;
      const abd = degToRad(5.5 * decay);
      if (b.UpperArmL) {
        applyWorldBoneRot(b.UpperArmL, _fwd, abd);
        applyWorldBoneRot(b.UpperArmL, _right, degToRad(armL));
      }
      if (b.UpperArmR) {
        applyWorldBoneRot(b.UpperArmR, _fwd, -abd);
        applyWorldBoneRot(b.UpperArmR, _right, degToRad(armR));
      }
      const elb = 16.0 * decay + Math.max(0, 6.0 * env);
      if (b.ForearmL) applyWorldBoneRot(b.ForearmL, _right, degToRad(elb));
      if (b.ForearmR) applyWorldBoneRot(b.ForearmR, _right, degToRad(elb));
      const wrist = -6.5 * env;
      if (b.HandL) applyWorldBoneRot(b.HandL, _right, degToRad(wrist));
      if (b.HandR) applyWorldBoneRot(b.HandR, _right, degToRad(wrist));
      return;
    }

    if (blend <= 1e-4 && !inStartAnticipation) return;

    const antU = inStartAnticipation ? smoothstep(0, START_ANTICIPATION_S, startTimer) : 0;

    // 1) Pelvis: hip-led lateral CoM shift + yaw + coronal obliquity (roll)
    if (b.Pelvis && restP.Pelvis) {
      const shiftWorld = inStartAnticipation
        ? -0.028 * antU // unmistakable lateral weight shift onto Right support foot before L lifts!
        : body.pelvisShiftM * blend;
      applyPelvisShift(b, shiftWorld);

      const pelvYaw = inStartAnticipation ? 3.0 * antU : body.pelvisYawDeg * blend;
      const pelvRoll = inStartAnticipation ? -4.2 * antU : body.pelvisRollDeg * blend;
      applyWorldBoneRot(b.Pelvis, _up, degToRad(pelvYaw));
      applyWorldBoneRot(b.Pelvis, _fwd, degToRad(pelvRoll));
    }

    // 2) Spine: forward walk lean + counter yaw/roll
    if (b.Spine) {
      const spPitch = inStartAnticipation ? 3.2 * antU : body.spinePitchDeg * blend;
      const spYaw = inStartAnticipation ? -1.5 * antU : body.spineYawDeg * blend;
      const spRoll = inStartAnticipation ? 2.5 * antU : body.spineRollDeg * blend;
      applyWorldBoneRot(b.Spine, _left, degToRad(spPitch));
      applyWorldBoneRot(b.Spine, _up, degToRad(spYaw));
      applyWorldBoneRot(b.Spine, _fwd, degToRad(spRoll));
    }

    // 3) Chest: strong counter-rotation opposing pelvis yaw & roll
    if (b.Chest) {
      const chYaw = inStartAnticipation ? -2.2 * antU : body.chestYawDeg * blend;
      const chRoll = inStartAnticipation ? 1.8 * antU : body.chestRollDeg * blend;
      applyWorldBoneRot(b.Chest, _up, degToRad(chYaw));
      applyWorldBoneRot(b.Chest, _fwd, degToRad(chRoll));
    }

    // 4) Neck & Head: counter-stabilize yaw, roll, and pitch so head & straw hat stay poised
    if (b.Neck) {
      applyWorldBoneRot(b.Neck, _up, degToRad(body.neckYawDeg * blend));
      applyWorldBoneRot(b.Neck, _fwd, degToRad(body.neckRollDeg * blend));
    }
    if (b.Head) {
      applyWorldBoneRot(b.Head, _up, degToRad(body.headYawDeg * blend));
      applyWorldBoneRot(b.Head, _fwd, degToRad(body.headRollDeg * blend));
      applyWorldBoneRot(b.Head, _left, degToRad((inStartAnticipation ? -2.4 * antU : body.headPitchDeg * blend)));
    }

    // 5) Shoulders / Upper Arms: counter-phase swing + dynamic outward abduction (ZERO vest/armpit clipping!)
    const curArmL = inStartAnticipation ? -5.0 * antU : body.armLSwingDeg * blend;
    const curArmR = inStartAnticipation ? +5.0 * antU : body.armRSwingDeg * blend;
    lastArmLSwing = curArmL;
    lastArmRSwing = curArmR;
    if (b.UpperArmL) {
      applyWorldBoneRot(b.UpperArmL, _fwd, degToRad((inStartAnticipation ? 5.5 * antU : (body.armLAbductDeg || 6.5) * blend)));
      applyWorldBoneRot(b.UpperArmL, _right, degToRad(curArmL));
    }
    if (b.UpperArmR) {
      applyWorldBoneRot(b.UpperArmR, _fwd, -degToRad((inStartAnticipation ? 5.5 * antU : (body.armRAbductDeg || 6.5) * blend)));
      applyWorldBoneRot(b.UpperArmR, _right, degToRad(curArmR));
    }

    // 6) Elbows / Forearms: dynamic phase-lagged anatomical forward curl (+12 deg back -> +45 deg forward)
    if (b.ForearmL) {
      applyWorldBoneRot(b.ForearmL, _right, degToRad(body.elbowLFlexDeg * blend));
    }
    if (b.ForearmR) {
      applyWorldBoneRot(b.ForearmR, _right, degToRad(body.elbowRFlexDeg * blend));
    }

    // 7) Wrists / Hands: subtle overlapping follow-through (+/-10 deg delayed behind forearm)
    if (b.HandL) {
      applyWorldBoneRot(b.HandL, _right, degToRad((body.wristLFlexDeg || 0) * blend));
    }
    if (b.HandR) {
      applyWorldBoneRot(b.HandR, _right, degToRad((body.wristRFlexDeg || 0) * blend));
    }
  }

  const _locoPerf = { enabled: false, ikMs: 0, boneMatrixMs: 0, gaitMs: 0 };
  function solveFootSinglePass(side, targetWorld, targetYaw, pitchRad, pivotKey, isStance) {
    const _ikT0 = _locoPerf.enabled ? performance.now() : 0;
    const b = bones();
    const px = proxies();
    const lengthsSide = lengths[side];
    const bindN = bindSoleNormals?.[side] || null;
    const foot = feet[side];

    alignFootToPitch(b, side, targetYaw, pitchRad, px, bindN);
    let ankle = ankleTargetFromPivot(targetWorld, b, side, px, pivotKey);

    // Pass 1: analytic 2-bone IK + exact rocker pitch
    solveLegIk(b, side, ankle, targetYaw, lengthsSide);
    alignFootToPitch(b, side, targetYaw, pitchRad, px, bindN);
    px.update();

    // Pass 2 (micro-correction if pivot error > 0.8 mm)
    let anchors = px.getSoleAnchors();
    let curPivot = anchors[`${pivotKey}${side}`];
    const errX = targetWorld.x - curPivot.x;
    const errZ = targetWorld.z - curPivot.z;
    const errY = targetWorld.y - curPivot.y;
    if (Math.hypot(errX, errZ) > 0.0008 || Math.abs(errY) > 0.0008) {
      b[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      ankle.x += errX;
      ankle.z += errZ;
      ankle.y += errY;
      solveLegIk(b, side, ankle, targetYaw, lengthsSide);
      alignFootToPitch(b, side, targetYaw, pitchRad, px, bindN);
      px.update();
      anchors = px.getSoleAnchors();
    }

    // Penetration guard across ALL 3 sole anchors (heel, ball, toe) against each anchor's true terrain height
    let minGap = Infinity;
    for (const k of [`heel${side}`, `ball${side}`, `toe${side}`]) {
      const pt = anchors[k];
      if (!pt) continue;
      const gY = groundAt(pt.x, pt.z, targetWorld.y);
      const g = pt.y - gY;
      if (g < minGap) minGap = g;
    }
    const gap = Number.isFinite(minGap) ? minGap : 0;
    const minAllow = isStance ? -0.0012 : 0.004;
    if (gap < minAllow) {
      const liftY = (minAllow - gap) + 0.0005;
      b[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      const cp = anchors[`${pivotKey}${side}`];
      ankle.x += targetWorld.x - cp.x;
      ankle.z += targetWorld.z - cp.z;
      ankle.y += liftY;
      solveLegIk(b, side, ankle, targetYaw, lengthsSide);
      alignFootToPitch(b, side, targetYaw, pitchRad, px, bindN);
      px.update();
      anchors = px.getSoleAnchors();
    }

    if (isStance && foot.locked) {
      const livePivot = anchors[`${pivotKey}${side}`];
      foot.stanceDriftMm = Math.hypot(livePivot.x - targetWorld.x, livePivot.z - targetWorld.z) * 1000;

      if (!foot.ballCaptured && foot.phase01 >= 0.12) {
        const ball = anchors[`ball${side}`];
        const toe = anchors[`toe${side}`];
        foot.lockedBallPos.set(ball.x, groundAt(ball.x, ball.z, targetWorld.y), ball.z);
        foot.lockedToePos.set(toe.x, groundAt(toe.x, toe.z, targetWorld.y), toe.z);
        foot.lockedPivotKey = "ball";
        foot.ballCaptured = true;
        foot.toeCaptured = true;
      }
      if (!foot.toeCaptured && foot.phase01 >= 0.20) {
        const toe = anchors[`toe${side}`];
        foot.lockedToePos.set(toe.x, groundAt(toe.x, toe.z, targetWorld.y), toe.z);
        foot.toeCaptured = true;
      }
      if (foot.toeCaptured && foot.phase01 >= 0.33 && foot.lockedPivotKey !== "toe") {
        foot.lockedPivotKey = "toe";
      }
      foot.justLocked = false;
    } else {
      foot.stanceDriftMm = 0;
    }
    foot.lastSole.copy(lowestSole(anchors, side));
    if (_locoPerf.enabled) _locoPerf.ikMs += performance.now() - _ikT0;
  }

  function dualFootSupportY(boyPos) {
    const samples = [];
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      if (foot.locked) {
        const p = foot.lockedPivotKey === "heel"
          ? foot.lockedHeelPos
          : foot.lockedPivotKey === "toe"
            ? foot.lockedToePos
            : foot.lockedBallPos;
        samples.push(groundAt(p.x, p.z, boyPos.y));
      }
    }
    const support = samples.length === 2
      ? (samples[0] + samples[1]) * 0.5
      : samples.length === 1
        ? samples[0]
        : groundAt(boyPos.x, boyPos.z, boyPos.y);
    lastSupportY = support;
    return support;
  }

  function applyPoseInternal(boyPos, faceYaw) {
    const boy = getBoy();
    const b = bones();
    const px = proxies();
    if (!boy || !b?.Pelvis || !px) return;
    captureRest();

    // Step 1: Clean slate from rest pose
    resetSkeletonToRest();
    boy.position.copy(boyPos);
    boy.rotation.y = faceYaw;
    boy.updateMatrixWorld(true);

    // Step 2: Sample 8-phase whole-body and per-leg biomechanical curves
    const params = gaitParamsForSpeed(speed);
    const amp = (locoState === "Idle" && walkBlend < 0.01) ? 0 : Math.max(params.amp, walkBlend * 0.65);
    const blend = turnInPlace ? 0 : walkBlend;
    const body = sampleBodyGait(gaitPhase, amp, params.leanDeg);
    const legL = sampleLegGait(feet.L.phase01, amp);
    const legR = sampleLegGait(feet.R.phase01, amp);
    const legs = { L: legL, R: legR };

    // Step 3: Pelvis & CoM height (upright Mid-Stance vault + unmistakable 2x vertical bob < 35mm drop!)
    const supportY = dualFootSupportY(boyPos);
    const antU = inStartAnticipation ? smoothstep(0, START_ANTICIPATION_S, startTimer) : 0;
    let bobM = 0;
    let netDropM = 0.008;

    if (turnInPlace) {
      const prepDip = pivotPreparing ? smoothstep(0, 1, pivotPrepU) * 0.0035 : 0;
      const stepDip = pivotStepping ? Math.sin(Math.PI * clamp(pivotSwingU, 0, 1)) * 0.0045 : prepDip;
      const sL = feet.L.locked ? Math.hypot(feet.L.lockedBallPos.x - boyPos.x, feet.L.lockedBallPos.z - boyPos.z) : 0;
      const sR = feet.R.locked ? Math.hypot(feet.R.lockedBallPos.x - boyPos.x, feet.R.lockedBallPos.z - boyPos.z) : 0;
      const turnSpreadDrop = clamp((Math.max(sL, sR) - 0.105) * 0.35, 0, 0.0125);
      bobM = -stepDip;
      netDropM = clamp(0.0205 + stepDip + turnSpreadDrop, 0.0205, 0.0335);
    } else if (inStartAnticipation) {
      // Gentle pre-step knee dip as weight shifts onto Right support leg
      bobM = -0.011 * antU;
      netDropM = 0.009 + 0.011 * antU;
    } else if (blend > 0.005) {
      bobM = body.pelvisBobM * blend;
      // Speed-adaptive mean walk height: guarantees zero Mid-Stance reach clamping & zero toe-off pull!
      const fastExtraM = Math.max(0, (speed - NORMAL_SPEED) / (FAST_SPEED - NORMAL_SPEED)) * 0.0040;
      const meanWalkLowerM = 0.009 + (0.0220 + fastExtraM - 0.009) * blend;
      const minDropM = 0.0112 + fastExtraM * 1.15;
      let spreadFloor = minDropM;
      if (locoState === "Idle" || locoState === "Stop") {
        const sL = Math.hypot(feet.L.lockedBallPos.x - boyPos.x, feet.L.lockedBallPos.z - boyPos.z);
        const sR = Math.hypot(feet.R.lockedBallPos.x - boyPos.x, feet.R.lockedBallPos.z - boyPos.z);
        const slopeDrop = clamp(Math.abs(feet.L.lockedBallPos.y - feet.R.lockedBallPos.y) * 0.85, 0, 0.014);
        spreadFloor = Math.max(minDropM, 0.009 + clamp((Math.max(sL, sR) - 0.105) * 0.34, 0, 0.020) + slopeDrop);
      }
      netDropM = clamp(meanWalkLowerM - bobM, spreadFloor, 0.0335);
    } else {
      const settleU = stopSettleTimer > 0 ? clamp(1 - stopSettleTimer / STOP_SETTLE_S, 0, 1) : 1;
      const settleDip = stopSettleTimer > 0
        ? Math.sin(Math.PI * settleU) * (1 - settleU) * 0.0065 * stopSettleAmp
        : 0;
      bobM = -settleDip;
      const spreadL = Math.hypot(feet.L.lockedBallPos.x - boyPos.x, feet.L.lockedBallPos.z - boyPos.z);
      const spreadR = Math.hypot(feet.R.lockedBallPos.x - boyPos.x, feet.R.lockedBallPos.z - boyPos.z);
      const extraSpreadDrop = clamp((Math.max(spreadL, spreadR) - 0.105) * 0.28, 0, 0.018);
      const slopeExtraDrop = clamp(Math.abs(feet.L.lockedBallPos.y - feet.R.lockedBallPos.y) * 0.65, 0, 0.012);
      netDropM = clamp(0.009 + extraSpreadDrop + slopeExtraDrop + settleDip, 0.009, 0.0330);
    }

    const targetPelvisY = supportY + hipStandY - netDropM;
    b.Pelvis.getWorldPosition(_hip);
    boy.position.y += targetPelvisY - _hip.y;
    boyPos.y = boy.position.y;
    boy.updateMatrixWorld(true);

    b.Pelvis.getWorldPosition(_hip);
    pelvisBobMm = bobM * 1000;
    pelvisShiftMm = (inStartAnticipation ? -0.024 * antU : body.pelvisShiftM * blend) * 1000;
    pelvisDropMm = ((supportY + hipStandY) - _hip.y) * 1000;

    // Step 4: Apply 9-part Upper Body & Pelvis FK Pose (+ wrists)
    applyWholeBodyFK(body, faceYaw, blend);
    boy.updateMatrixWorld(true);

    // Step 5: Single-Pass 3-Rocker Leg IK for L and R
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      const leg = legs[side];

      if (turnInPlace && !foot.locked) {
        const u = clamp(pivotSwingU, 0, 1);
        const ease = u * u * (3 - 2 * u);
        _sole.lerpVectors(foot.swingFrom, foot.plantTarget, ease);
        _sole.y = groundAt(_sole.x, _sole.z, supportY) + Math.sin(Math.PI * u) * 0.045;
        foot.footPitchDeg = 0;
        solveFootSinglePass(side, _sole, faceYaw, 0, "ball", false);
        continue;
      }

      if (foot.locked) {
        let pivotKey = "ball";
        let lockPos = foot.lockedBallPos;
        if (locoState !== "Idle" && !inStartAnticipation && !turnInPlace) {
          if (foot.lockedPivotKey === "heel" && !foot.ballCaptured) {
            pivotKey = "heel";
            lockPos = foot.lockedHeelPos;
          } else if (foot.lockedPivotKey === "toe" && foot.toeCaptured) {
            pivotKey = "toe";
            lockPos = foot.lockedToePos;
          }
        }
        const target = lockPos.clone();
        target.y = groundAt(target.x, target.z, supportY);

        const pitchDeg = (locoState === "Idle" || inStartAnticipation || turnInPlace) ? 0 : leg.footPitchDeg * blend;
        foot.footPitchDeg = pitchDeg;
        solveFootSinglePass(side, target, foot.lockedYaw, degToRad(pitchDeg), pivotKey, true);
      } else {
        const u = clamp(leg.swingU, 0, 1);
        const uAdv = Math.pow(u, 0.84);
        const easeX = 0.5 - 0.5 * Math.cos(Math.PI * uAdv);
        _sole.x = foot.swingFrom.x + (foot.plantTarget.x - foot.swingFrom.x) * easeX;
        _sole.z = foot.swingFrom.z + (foot.plantTarget.z - foot.swingFrom.z) * easeX;

        const pitchDeg = leg.footPitchDeg * blend;
        const pitchRad = degToRad(pitchDeg);
        const gY = groundAt(_sole.x, _sole.z, supportY);
        // Toe-aware heel clearance: when plantarflexed right after toe-off, keep heel high enough
        // so the toe lifts cleanly upward from the grid with ZERO 4.5mm floor skimming!
        const toeDropBelowHeel = Math.max(0, -Math.sin(pitchRad)) * 0.165;
        const toeLiftCurve = Math.sin(Math.PI * Math.pow(u, 0.72)) * 0.036 * Math.min(1.02, Math.max(0.55, amp));
        const toeClearHeel = Math.min(0.074, toeDropBelowHeel + toeLiftCurve);
        const startLift = Math.max(0, foot.swingFrom.y - gY);
        const startDecay = Math.pow(1 - u, 2.2);
        _sole.y = gY + Math.max(
          startLift * startDecay,
          leg.clearanceM + startLift * startDecay * 0.25,
          toeClearHeel
        );

        foot.footPitchDeg = pitchDeg;
        solveFootSinglePass(side, _sole, faceYaw, pitchRad, "heel", false);
      }
    }

    // Step 6: Update proxies & measure bone stretch
    px.update();
    if (bindLens) {
      const nowLens = measureLengths(b);
      for (const key of Object.keys(bindLens)) {
        const stretchMm = Math.abs((nowLens[key] - bindLens[key]) * 1000);
        if (stretchMm > maxBoneStretchMm) maxBoneStretchMm = stretchMm;
      }
    }
  }

  function recordTelemetry(boyPos) {
    const px = proxies();
    const w = world();
    if (!px || !w) return;
    const anchors = px.getSoleAnchors();
    const soles = w.querySoleContacts(anchors);
    telemetry.push({
      t: +elapsed.toFixed(3),
      state: locoState,
      speed: +speed.toFixed(3),
      gait: +gaitPhase.toFixed(3),
      stepLength: +stepLength.toFixed(4),
      cycleLength: +cycleLength.toFixed(4),
      x: +boyPos.x.toFixed(4),
      y: +boyPos.y.toFixed(4),
      z: +boyPos.z.toFixed(4),
      yaw: +yaw.toFixed(4),
      pelvisBobMm: +pelvisBobMm.toFixed(2),
      pelvisShiftMm: +pelvisShiftMm.toFixed(2),
      pelvisDropMm: +pelvisDropMm.toFixed(2),
      L: {
        phase: feet.L.phase,
        phase01: +feet.L.phase01.toFixed(3),
        pivot: feet.L.pivot,
        locked: feet.L.locked,
        driftMm: +feet.L.stanceDriftMm.toFixed(2),
        pitchDeg: +feet.L.footPitchDeg.toFixed(1),
      },
      R: {
        phase: feet.R.phase,
        phase01: +feet.R.phase01.toFixed(3),
        pivot: feet.R.pivot,
        locked: feet.R.locked,
        driftMm: +feet.R.stanceDriftMm.toFixed(2),
        pitchDeg: +feet.R.footPitchDeg.toFixed(1),
      },
      soles: soles.map((s) => ({
        anchor: s.anchor,
        gapMm: s.signedGapMm == null ? null : +s.signedGapMm.toFixed(2),
        surfaceId: s.surfaceId,
      })),
    });
    if (telemetry.length > TELEMETRY_CAP) telemetry.shift();
  }

  function summarize() {
    const samples = telemetry;
    const driftL = samples.filter((s) => s.L.locked).map((s) => s.L.driftMm);
    const driftR = samples.filter((s) => s.R.locked).map((s) => s.R.driftMm);
    const idleSamples = samples.filter((s) => s.state === "Idle");
    const idleGapL = [];
    const idleGapR = [];
    for (const s of idleSamples) {
      for (const a of s.soles || []) {
        if (a.gapMm == null) continue;
        if (a.anchor.endsWith("L")) idleGapL.push(Math.abs(a.gapMm));
        else idleGapR.push(Math.abs(a.gapMm));
      }
    }
    const pitchL = samples.map((s) => s.L.pitchDeg);
    const pitchR = samples.map((s) => s.R.pitchDeg);
    const bobVals = samples.map((s) => s.pelvisBobMm);
    const shiftVals = samples.map((s) => s.pelvisShiftMm);
    const dropVals = samples.map((s) => s.pelvisDropMm);

    return {
      frames: samples.length,
      distanceM: +distance.toFixed(3),
      maxBoneStretchMm: +maxBoneStretchMm.toFixed(5),
      driftL: { mean: +mean(driftL).toFixed(2), p95: +percentile(driftL, 0.95).toFixed(2), max: driftL.length ? +Math.max(...driftL).toFixed(2) : 0 },
      driftR: { mean: +mean(driftR).toFixed(2), p95: +percentile(driftR, 0.95).toFixed(2), max: driftR.length ? +Math.max(...driftR).toFixed(2) : 0 },
      idleSoleGapL: { mean: +mean(idleGapL).toFixed(2), p95: +percentile(idleGapL, 0.95).toFixed(2) },
      idleSoleGapR: { mean: +mean(idleGapR).toFixed(2), p95: +percentile(idleGapR, 0.95).toFixed(2) },
      footPitchDegRangeL: pitchL.length ? [+Math.min(...pitchL).toFixed(1), +Math.max(...pitchL).toFixed(1)] : [0, 0],
      footPitchDegRangeR: pitchR.length ? [+Math.min(...pitchR).toFixed(1), +Math.max(...pitchR).toFixed(1)] : [0, 0],
      pelvisBobMmRange: bobVals.length ? [+Math.min(...bobVals).toFixed(1), +Math.max(...bobVals).toFixed(1)] : [0, 0],
      pelvisShiftMmRange: shiftVals.length ? [+Math.min(...shiftVals).toFixed(1), +Math.max(...shiftVals).toFixed(1)] : [0, 0],
      pelvisDropMmMax: dropVals.length ? +Math.max(...dropVals).toFixed(1) : 0,
      phaseLog: phaseLog.slice(-80),
      lastAnchorGapsMm: samples.length ? Object.fromEntries(
        (samples[samples.length - 1].soles || []).map((s) => [s.anchor, s.gapMm])
      ) : {},
    };
  }

  function reset(boyPos, faceYaw) {
    yaw = faceYaw;
    desiredYaw = faceYaw;
    speed = 0;
    desiredSpeed = 0;
    walkBlend = 0;
    startTimer = 0;
    inStartAnticipation = false;
    locoState = "Idle";
    distance = 0;
    gaitDistance = 0;
    gaitPhase = 0.25;
    suddenStop = false;
    turnInPlace = false;
    resumeWalkAfterTurn = false;
    reversingBrake = false;
    pivotStepping = false;
    pivotPreparing = false;
    pivotPrepU = 0;
    turnLeadDir = 0;
    stopSettleTimer = 0;
    stopSettleAmp = 0;
    stopSettleArmL = 0;
    stopSettleArmR = 0;
    lastArmLSwing = 0;
    lastArmRSwing = 0;
    pivotYawAccum = 0;
    pivotSide = "L";
    pivotSwingU = 0;
    telemetry.length = 0;
    phaseLog.length = 0;
    maxBoneStretchMm = 0;
    if (!restCaptured) captureRest();
    else resetSkeletonToRest();
    if (boyPos) {
      for (const side of ["L", "R"]) {
        const plant = idlePlant(side, boyPos, faceYaw, "ball");
        lockFoot(feet[side], plant, faceYaw, "ball");
        feet[side].phase01 = 0.25;
        feet[side].pivot = "full";
        feet[side].footPitchDeg = 0;
        setPhase(feet[side], "mid_stance");
      }
    }
  }

  return {
    FIXED_DT,
    captureRest,
    reset,
    getState: () => ({
      locoState,
      speed,
      desiredSpeed,
      yaw,
      desiredYaw,
      distance,
      gaitDistance,
      gait: gaitPhase,
      cycleLength,
      stepLength,
      supportY: lastSupportY,
      turnInPlace,
      pelvisBobMm,
      pelvisShiftMm,
      pelvisDropMm,
      feet: {
        L: {
          phase: feet.L.phase,
          phase01: feet.L.phase01,
          pivot: feet.L.pivot,
          locked: feet.L.locked,
          driftMm: feet.L.stanceDriftMm,
          pitchDeg: feet.L.footPitchDeg,
          lockedWorldPos: (
            feet.L.lockedPivotKey === "heel"
              ? feet.L.lockedHeelPos
              : feet.L.lockedPivotKey === "toe"
                ? feet.L.lockedToePos
                : feet.L.lockedBallPos
          ).toArray(),
          lockedYaw: feet.L.lockedYaw,
        },
        R: {
          phase: feet.R.phase,
          phase01: feet.R.phase01,
          pivot: feet.R.pivot,
          locked: feet.R.locked,
          driftMm: feet.R.stanceDriftMm,
          pitchDeg: feet.R.footPitchDeg,
          lockedWorldPos: (
            feet.R.lockedPivotKey === "heel"
              ? feet.R.lockedHeelPos
              : feet.R.lockedPivotKey === "toe"
                ? feet.R.lockedToePos
                : feet.R.lockedBallPos
          ).toArray(),
          lockedYaw: feet.R.lockedYaw,
        },
      },
    }),
    getTelemetry: () => telemetry.slice(),
    getSummary: () => summarize(),
    setPerfEnabled: (on) => { _locoPerf.enabled = Boolean(on); },
    resetPerf: () => { _locoPerf.ikMs = 0; _locoPerf.boneMatrixMs = 0; _locoPerf.gaitMs = 0; },
    getPerf: () => ({ ..._locoPerf }),
    clearTelemetry: () => {
      telemetry.length = 0;
      phaseLog.length = 0;
      maxBoneStretchMm = 0;
    },
    requestSuddenStop() {
      suddenStop = true;
      desiredSpeed = 0;
      locoState = speed > 0.03 ? "Stop" : locoState;
    },
    requestTurnInPlace(deltaYaw) {
      const boy = getBoy();
      const pos = boy ? boy.position : new THREE.Vector3();
      desiredYaw = yaw + deltaYaw;
      desiredSpeed = 0;
      beginPivotTurn(pos, deltaYaw, false);
    },
    step(boyPos, dt, intent, tryMove) {
      captureRest();
      const result = integrate(boyPos, dt, intent, tryMove);
      if (!turnInPlace) updateFeetPhases(boyPos, yaw);
      return result;
    },
    applyPose(boyPos, faceYaw) {
      captureRest();
      applyPoseInternal(boyPos, faceYaw ?? yaw);
      recordTelemetry(boyPos);
    },
    replantAfterPush(boyPos) {
      applyPoseInternal(boyPos, yaw);
    },
    debugPlantReport() {
      const b = bones();
      const px = proxies();
      const boy = getBoy();
      if (!b?.FootL || !px) return null;
      px.update();
      const anchors = px.getSoleAnchors();
      const report = { boy: boy.position.toArray(), gaitPhase, locoState, speed, feet: {} };
      for (const side of ["L", "R"]) {
        const ankle = new THREE.Vector3();
        const hip = new THREE.Vector3();
        b[`Foot${side}`].getWorldPosition(ankle);
        b[`Thigh${side}`].getWorldPosition(hip);
        report.feet[side] = {
          hip: hip.toArray(),
          ankle: ankle.toArray(),
          heel: anchors[`heel${side}`].toArray(),
          ball: anchors[`ball${side}`].toArray(),
          toe: anchors[`toe${side}`].toArray(),
          locked: feet[side].locked,
          pivot: feet[side].pivot,
          phase: feet[side].phase,
          pitchDeg: feet[side].footPitchDeg,
        };
      }
      return report;
    },
  };
}
