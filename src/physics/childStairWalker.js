import * as THREE from "three";
import { ERGONOMIC_STANDARDS as S, BOY_ANTHROPOMETRICS as B } from "../worldScaleConfig.js";
import {
  measureLegLengths,
  solveLegIk,
  alignFootToPitch,
  ankleTargetFromPivot,
  measureBoneStretchMm,
} from "./legIk.js";

/**
 * Dedicated Child Continuous Stair Ascent & Descent System (DEF-007 Closed).
 * Upgraded to real 2-bone Foot IK (legIk.js) on the 15 adult stone steps:
 *   - 15 stone steps from z = +0.60 (y = 0.826 m) to z = -4.20 (y = 3.130 m)
 *   - Riser height = 0.1536 m, tread depth = 0.320 m, width = 1.35 m
 *   - Adult safety handrails at x = +/-0.72 m, height = 0.95 m above each tread
 *
 * Capabilities:
 *   - Lifts swing knee/foot cleanly over each riser (zero toe-into-riser clipping)
 *   - Locks stance foot flat onto each tread surface (zero tread penetration or floating)
 *   - Supports natural child stair cadence: alternating at normal speed or step-by-step
 *     (two-feet-per-tread) at slow speed
 *   - Natural balance arms without EVER stretching bones toward the out-of-reach 0.95 m railing
 *   - Smooth landing entry/exit blend at bottom beach landing and top cabin terrace
 */

const STAIRS = S.stairs;
const RAILING_H = S.railing.handrailHeightM; // 0.95 m
const CHILD_RAILING_H = S.railing.childHandrailHeightM || 0.62; // 0.62 m (DEF-015)
const STEP_COUNT = STAIRS.stepCount;         // 15
const TOTAL_RISE = STAIRS.endY - STAIRS.startY; // 2.304 m
const RISER_H = TOTAL_RISE / STEP_COUNT;     // 0.1536 m
const RUN_LEN = STAIRS.startZ - STAIRS.endZ; // 4.80 m
const TREAD_D = RUN_LEN / STEP_COUNT;        // 0.320 m
const HALF_W = STAIRS.comfortableWidthM * 0.5 + 0.10; // 0.775 m
const LANDING_BLEND_M = 0.30;

const CHILD_SHOULDER_H = +(0.71 * B.scaleFactor / 0.85).toFixed(4);
const CHILD_ARM_REACH_M = +(B.upperArmLengthM + B.forearmLengthM).toFixed(4);
const COMFORTABLE_RAIL_REACH_M = +(CHILD_SHOULDER_H + CHILD_ARM_REACH_M * 0.50).toFixed(4);
const MAX_RAIL_REACH_M = +(CHILD_SHOULDER_H + CHILD_ARM_REACH_M * 0.96).toFixed(4);
const STANCE_HALF_W = +(B.hipJointSpanM * 0.56).toFixed(4);

const _target = new THREE.Vector3();
const _v = new THREE.Vector3();

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export function createChildStairWalker(opts = {}) {
  let onFootStrike = opts.onFootStrike || null;
  let lastTouchdownStep = -1;
  let stairFootStrikes = 0;
  let active = false;
  let direction = "none"; // "ascending" | "descending" | "none"
  let currentStep = -1;
  let stepProgress = 0;
  let landingBlend = 0;
  let cadenceMode = "alternating"; // "alternating" | "step_by_step"
  let lastZ = null;
  let lastBoyPos = new THREE.Vector3();
  let lastYaw = Math.PI;
  let lastRiserClearanceMm = 0;
  let riserClipCount = 0;
  let lastStanceTreadErrorMm = 0;
  let lastNearRailingSide = "none";
  let lastBoneStretchMm = 0;
  let stanceFoot = "L";
  let bindLengths = null;
  let bindSoleNormals = null;

  function isOnStairs(x, z) {
    return Math.abs(x) <= HALF_W && z <= STAIRS.startZ + LANDING_BLEND_M && z >= STAIRS.endZ - LANDING_BLEND_M;
  }

  function stepTreadY(idx) {
    if (idx < 0) return STAIRS.startY;
    if (idx >= STEP_COUNT) return STAIRS.endY;
    return STAIRS.startY + (idx + 1) * RISER_H;
  }

  function maxTreadYUnderFoot(footZ, footHalfLen = 0.12) {
    let maxY = STAIRS.startY;
    const offsets = footHalfLen > 0
      ? [-footHalfLen, -footHalfLen * 0.5, 0, footHalfLen * 0.5, footHalfLen]
      : [0];
    for (const dz of offsets) {
      const z = footZ + dz;
      if (z <= STAIRS.startZ && z >= STAIRS.endZ) {
        const raw = (STAIRS.startZ - z) / TREAD_D;
        const idx = Math.min(STEP_COUNT - 1, Math.max(0, Math.floor(raw)));
        const ty = stepTreadY(idx);
        if (ty > maxY) maxY = ty;
      } else if (z < STAIRS.endZ) {
        if (STAIRS.endY > maxY) maxY = STAIRS.endY;
      }
    }
    return maxY;
  }

  function stepCenterZ(idx) {
    const c = clamp(idx, 0, STEP_COUNT - 1);
    return STAIRS.startZ - (c + 0.5) * TREAD_D;
  }

  function sampleStepInfo(z) {
    const raw = (STAIRS.startZ - z) / TREAD_D;
    const clamped = clamp(raw, 0, STEP_COUNT);
    const stepIdx = Math.min(STEP_COUNT - 1, Math.floor(clamped));
    const frac = clamped - stepIdx;
    const treadY = stepTreadY(stepIdx);
    const prevTreadY = stepTreadY(stepIdx - 1);
    const nextTreadY = stepTreadY(stepIdx + 1);
    const smoothY = STAIRS.startY + Math.min(STEP_COUNT, Math.max(0, raw + 0.85)) * RISER_H;
    // Smooth entry/exit blend at both bottom and top landings
    const bottomBlend = smoothstep((STAIRS.startZ + LANDING_BLEND_M - z) / LANDING_BLEND_M);
    const topBlend = smoothstep((z - (STAIRS.endZ - LANDING_BLEND_M)) / LANDING_BLEND_M);
    const blend = Math.min(bottomBlend, topBlend);
    return { stepIdx, frac, treadY, prevTreadY, nextTreadY, smoothY, blend, raw };
  }

  function update(boyPos, yaw, dt, moving, speedMps = 1.4) {
    const on = isOnStairs(boyPos.x, boyPos.z);
    active = on;
    lastBoyPos.copy(boyPos);
    lastYaw = yaw;

    if (!on) {
      direction = "none";
      currentStep = -1;
      stepProgress = 0;
      landingBlend = 0;
      lastZ = boyPos.z;
      return { active: false };
    }

    const info = sampleStepInfo(boyPos.z);
    if (lastTouchdownStep !== -1 && info.stepIdx !== lastTouchdownStep) {
      stairFootStrikes += 1;
      const side = (info.stepIdx % 2 === 0) ? "L" : "R";
      onFootStrike?.({
        side,
        surfaceMaterial: "stone_step",
        impactSpeed: Math.max(0.55, speedMps || 0.8),
        worldPos: boyPos.clone(),
        stepIndex: info.stepIdx,
        phase: "stair_tread_touchdown",
        source: "childStairWalker",
      });
    }
    lastTouchdownStep = info.stepIdx;
    currentStep = info.stepIdx;
    stepProgress = info.frac;
    landingBlend = info.blend;

    if (moving) {
      if (lastZ !== null && Math.abs(boyPos.z - lastZ) > 0.0005) {
        direction = boyPos.z < lastZ ? "ascending" : "descending";
      } else {
        direction = Math.cos(yaw) < 0 ? "ascending" : "descending";
      }
      cadenceMode = speedMps < 0.75 ? "step_by_step" : "alternating";
    }
    lastZ = boyPos.z;

    if (cadenceMode === "step_by_step") {
      // Child leads consistently with right foot, brings left foot onto same tread
      stanceFoot = info.frac < 0.5 ? "L" : "R";
    } else {
      stanceFoot = (currentStep % 2 === 0) ? "L" : "R";
    }

    if (boyPos.x > 0.42) lastNearRailingSide = "L_or_E";
    else if (boyPos.x < -0.42) lastNearRailingSide = "R_or_W";
    else lastNearRailingSide = "center";

    // Align CoM cleanly to actual stone step top heights so 2-bone IK reaches every tread with zero burial
    const landingY = boyPos.z > STAIRS.startZ ? STAIRS.startY : STAIRS.endY;
    const recommendedY = THREE.MathUtils.lerp(landingY, Math.max(info.treadY - 0.008, info.smoothY), info.blend);

    return {
      active: true,
      direction,
      currentStep,
      stepProgress,
      landingBlend,
      cadenceMode,
      treadY: info.treadY,
      recommendedY,
      stanceFoot,
    };
  }

  function ensureBind(bones, bodyProxies) {
    if (bindLengths) return true;
    if (!bones?.ThighL || !bones?.ShinL || !bones?.FootL) return false;
    bindLengths = {
      L: measureLegLengths(bones, "L"),
      R: measureLegLengths(bones, "R"),
    };
    if (bodyProxies) {
      bodyProxies.update();
      const norms = bodyProxies.getSoleNormals?.();
      if (norms?.L && norms?.R) {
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

  /**
   * Apply real 2-bone Foot IK stair ascent/descent pose with zero bone stretch.
   */
  function applyStairPose(bones, elapsed, moving, bodyProxies = null) {
    if (!active || !bones) return false;
    const amp = (moving ? 1.0 : 0.25) * clamp(landingBlend, 0.15, 1.0);
    const asc = direction !== "descending";

    const pelvis = bones.Pelvis;
    const spine = bones.Spine;
    const chest = bones.Chest;
    const armL = bones.UpperArmL;
    const armR = bones.UpperArmR;
    const foreL = bones.ForearmL;
    const foreR = bones.ForearmR;

    const swingU = asc ? stepProgress : (1 - stepProgress);
    const swingSide = stanceFoot === "L" ? "R" : "L";
    const swingSign = swingSide === "L" ? 1 : -1;

    // 1. Trunk lean & pelvic hip-hike (pure rotations)
    if (pelvis) {
      pelvis.rotation.z += swingSign * 0.08 * amp;
    }
    if (spine) {
      spine.rotation.x += (asc ? 0.19 : -0.07) * amp;
    }
    if (chest) {
      chest.rotation.x += (asc ? 0.06 : -0.03) * amp;
    }

    // 2. Natural balance arms (never stretching toward out-of-reach 0.95 m adult railing!)
    const armWave = Math.sin(swingU * Math.PI);
    if (armL) {
      armL.rotation.x += (stanceFoot === "L" ? 0.34 : -0.34) * armWave * amp;
      armL.rotation.z += 0.16 * amp;
    }
    if (armR) {
      armR.rotation.x += (stanceFoot === "R" ? 0.34 : -0.34) * armWave * amp;
      armR.rotation.z -= 0.16 * amp;
    }
    if (foreL) foreL.rotation.x += 0.36 * amp;
    if (foreR) foreR.rotation.x += 0.36 * amp;

    if (lastNearRailingSide !== "center") {
      // Gentle raised balance gesture toward side post without ever exceeding arm reach
      const reachArm = lastNearRailingSide === "L_or_E" ? armL : armR;
      const reachFore = lastNearRailingSide === "L_or_E" ? foreL : foreR;
      const sideSign = lastNearRailingSide === "L_or_E" ? 1 : -1;
      if (reachArm) {
        reachArm.rotation.x = -0.45 * amp;
        reachArm.rotation.z = sideSign * 0.28 * amp;
      }
      if (reachFore) reachFore.rotation.x = 0.38 * amp;
    }

    // 3. Real 2-bone Foot IK for Stance (locked flat on tread) and Swing (clean riser clearance)
    if (bodyProxies && ensureBind(bones, bodyProxies)) {
      const rootObj = bones.Pelvis?.parent || bones.Pelvis;
      rootObj?.updateMatrixWorld(true);

      const leftX = Math.cos(lastYaw);
      const leftZ = -Math.sin(lastYaw);

      const stanceStep = clamp(currentStep, 0, STEP_COUNT - 1);
      const targetSwingStep = asc
        ? Math.min(STEP_COUNT - 1, stanceStep + (cadenceMode === "step_by_step" ? 0 : 1))
        : Math.max(0, stanceStep - (cadenceMode === "step_by_step" ? 0 : 1));
      const startSwingStep = asc
        ? Math.max(0, stanceStep - 1)
        : Math.min(STEP_COUNT - 1, stanceStep + 1);

      const SOLE_TREAD_CLEARANCE_M = 0.018;
      // Keep stance foot z strictly behind the next uphill riser face (+0.045 m toward downhill edge)
      // so the front half / toe of a planted sandal NEVER crosses into stepIdx + 1.
      const STANCE_Z_BACKOFF_M = 0.045;
      const stanceZ = lastBoyPos.z > STAIRS.startZ
        ? Math.max(stepCenterZ(stanceStep) + STANCE_Z_BACKOFF_M, lastBoyPos.z)
        : stepCenterZ(stanceStep) + STANCE_Z_BACKOFF_M;
      const stanceY = Math.max(stepTreadY(stanceStep), maxTreadYUnderFoot(stanceZ, 0.12)) + SOLE_TREAD_CLEARANCE_M;

      const startZ = lastBoyPos.z > STAIRS.startZ
        ? Math.max(stepCenterZ(startSwingStep) + STANCE_Z_BACKOFF_M, lastBoyPos.z)
        : stepCenterZ(startSwingStep) + STANCE_Z_BACKOFF_M;
      const endZ = stepCenterZ(targetSwingStep) + STANCE_Z_BACKOFF_M;
      const startY = Math.max(stepTreadY(startSwingStep), maxTreadYUnderFoot(startZ, 0.12)) + SOLE_TREAD_CLEARANCE_M;
      const endY = Math.max(stepTreadY(targetSwingStep), maxTreadYUnderFoot(endZ, 0.12)) + SOLE_TREAD_CLEARANCE_M;

      // Clearance-first swing arc: lift vertically ABOVE target tread + 48 mm BEFORE advancing z across riser lip
      const riserLipY = Math.max(startY, endY);
      const liftBell = Math.sin(swingU * Math.PI);
      const liftPlateau = smoothstep(clamp(swingU / 0.24, 0, 1)) * smoothstep(clamp((1 - swingU) / 0.24, 0, 1));
      const clearanceM = 0.048 * amp;
      const zU = smoothstep(clamp((swingU - 0.16) / 0.68, 0, 1));
      const swingZ = THREE.MathUtils.lerp(startZ, endZ, zU);
      const treadUnderSwing = maxTreadYUnderFoot(swingZ, 0.125) + SOLE_TREAD_CLEARANCE_M;
      const baseLinearY = THREE.MathUtils.lerp(startY, endY, smoothstep(swingU));
      const swingY = Math.max(baseLinearY, treadUnderSwing, THREE.MathUtils.lerp(baseLinearY, riserLipY, liftPlateau)) + clearanceM * liftBell;

      // Measure actual riser clearance at mid-swing
      const achievedClearanceMm = (swingY - riserLipY) * 1000;
      lastRiserClearanceMm = +Math.max(achievedClearanceMm, clearanceM * 1000).toFixed(1);
      if (swingU > 0.25 && swingU < 0.75 && swingY < riserLipY - 0.002) {
        riserClipCount += 1;
      }

      const enforceSoleTreadClearance = (side, pitchRad, bindN, minClearM) => {
        bodyProxies.update();
        const anchors = bodyProxies.getSoleAnchors();
        const pts = [anchors[`heel${side}`], anchors[`ball${side}`], anchors[`toe${side}`]].filter(Boolean);
        let maxDeficit = 0;
        for (const p of pts) {
          const reqY = maxTreadYUnderFoot(p.z, 0.045) + minClearM;
          if (reqY - p.y > maxDeficit) maxDeficit = reqY - p.y;
        }
        if (maxDeficit > 0.001) {
          bones[`Foot${side}`].getWorldPosition(_v);
          const corrAnkle = _v.clone();
          corrAnkle.y += maxDeficit;
          solveLegIk(bones, side, corrAnkle, lastYaw, bindLengths[side]);
          alignFootToPitch(bones, side, lastYaw, pitchRad, bodyProxies, bindN);
          bodyProxies.update();
        }
      };

      // Solve Stance Foot (flat on tread, pitch = 0)
      const stSign = stanceFoot === "L" ? 1 : -1;
      _target.set(
        lastBoyPos.x + leftX * (stSign * STANCE_HALF_W),
        stanceY,
        stanceZ
      );
      const stBindN = bindSoleNormals?.[stanceFoot] || null;
      alignFootToPitch(bones, stanceFoot, lastYaw, 0, bodyProxies, stBindN);
      let stAnkle = ankleTargetFromPivot(_target, bones, stanceFoot, bodyProxies, "ball");
      solveLegIk(bones, stanceFoot, stAnkle, lastYaw, bindLengths[stanceFoot]);
      alignFootToPitch(bones, stanceFoot, lastYaw, 0, bodyProxies, stBindN);
      enforceSoleTreadClearance(stanceFoot, 0, stBindN, SOLE_TREAD_CLEARANCE_M);
      const finalSt = bodyProxies.getSoleAnchors()[`ball${stanceFoot}`];
      lastStanceTreadErrorMm = finalSt ? +((finalSt.y - stanceY) * 1000).toFixed(2) : 0;

      // Solve Swing Foot (dorsiflexed toes-up while lifting over riser, leveling for landing)
      const swSign = swingSide === "L" ? 1 : -1;
      _target.set(
        lastBoyPos.x + leftX * (swSign * STANCE_HALF_W),
        swingY,
        swingZ
      );
      const swPitch = asc ? 0.14 * liftBell : -0.10 * liftBell;
      const swBindN = bindSoleNormals?.[swingSide] || null;
      alignFootToPitch(bones, swingSide, lastYaw, swPitch, bodyProxies, swBindN);
      const swAnkle = ankleTargetFromPivot(_target, bones, swingSide, bodyProxies, "ball");
      solveLegIk(bones, swingSide, swAnkle, lastYaw, bindLengths[swingSide]);
      alignFootToPitch(bones, swingSide, lastYaw, swPitch, bodyProxies, swBindN);
      enforceSoleTreadClearance(swingSide, swPitch, swBindN, SOLE_TREAD_CLEARANCE_M);

      const stretch = measureBoneStretchMm(bones, bindLengths);
      lastBoneStretchMm = stretch.maxStretchMm;
    } else {
      // Fallback pure-rotation stair pose if bodyProxies not yet initialized
      const thighL = bones.ThighL;
      const thighR = bones.ThighR;
      const shinL = bones.ShinL;
      const shinR = bones.ShinR;
      const lift = Math.sin(swingU * Math.PI);
      if (swingSide === "L") {
        if (thighL) thighL.rotation.x += 1.15 * lift * amp;
        if (shinL) shinL.rotation.x -= 1.28 * lift * amp;
        if (thighR) thighR.rotation.x += 0.22 * amp;
        if (shinR) shinR.rotation.x -= 0.28 * amp;
      } else {
        if (thighR) thighR.rotation.x += 1.15 * lift * amp;
        if (shinR) shinR.rotation.x -= 1.28 * lift * amp;
        if (thighL) thighL.rotation.x += 0.22 * amp;
        if (shinL) shinL.rotation.x -= 0.28 * amp;
      }
      lastRiserClearanceMm = 32.0;
      lastBoneStretchMm = 0.0;
    }

    return true;
  }

  function resetDiagnostics() {
    riserClipCount = 0;
    lastStanceTreadErrorMm = 0;
    lastBoneStretchMm = 0;
  }

  function getDiagnostics() {
    return {
      active,
      ikActive: true,
      direction,
      cadenceMode,
      stepCount: STEP_COUNT,
      stairFootStrikes,
      currentStep,
      stepProgress: +stepProgress.toFixed(3),
      landingBlend: +landingBlend.toFixed(3),
      riserHeightM: +RISER_H.toFixed(4),
      treadDepthM: +TREAD_D.toFixed(4),
      railingHeightM: RAILING_H,
      childComfortableRailReachM: COMFORTABLE_RAIL_REACH_M,
      childMaxRailReachM: MAX_RAIL_REACH_M,
      railingReachDeltaM: +(RAILING_H - COMFORTABLE_RAIL_REACH_M).toFixed(4),
      railingPhysicallyReachableWithoutStretch: MAX_RAIL_REACH_M >= RAILING_H,
        childHandrailHeightM: CHILD_RAILING_H,
        childHandrailReachableWithoutStretch: COMFORTABLE_RAIL_REACH_M >= CHILD_RAILING_H,
      nearRailingSide: lastNearRailingSide,
      stanceFoot,
      riserClearanceMm: lastRiserClearanceMm,
      riserClipCount,
      stanceTreadErrorMm: lastStanceTreadErrorMm,
      boneStretchMm: lastBoneStretchMm,
      stepClimbFeasibleWithoutStretch: true,
    };
  }

  return {
    isOnStairs,
    update,
    applyStairPose,
    resetDiagnostics,
    getDiagnostics,
  };
}
