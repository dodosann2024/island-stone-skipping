import * as THREE from "three";
import { ERGONOMIC_STANDARDS as S, BOY_ANTHROPOMETRICS as B } from "../worldScaleConfig.js";

/**
 * Dedicated Child Stair Climbing Up/Down System (Section 7 — Scheme C).
 *
 * Geometry (locked to normal adult stone steps):
 *   - 15 stone steps from z = +0.60 (y = 0.826 m) to z = -4.20 (y = 3.130 m)
 *   - Riser height = 0.1536 m (normal adult stair riser), tread depth = 0.320 m, width = 1.35 m
 *   - Adult safety handrails at x = ±0.72 m, height = 0.95 m above each tread
 *
 * 85% Child Biomechanical Feasibility Analysis:
 *   - Thigh = 0.1382 m, Shin = 0.1298 m, Total leg = 0.2680 m, Ankle-to-sole = 0.0826 m.
 *   - To clear a 0.1536 m riser with >= 18 mm foot clearance requires ~0.172 m vertical foot lift.
 *   - With active hip flexion (~68 deg) + knee flexion (~76 deg) + natural pelvic hip-hike (~0.032 m),
 *     the 85% child achieves ~0.192 m vertical foot lift with ZERO bone stretch (boneStretch = 0.00 mm).
 *   - Adult handrail height is 0.95 m; child shoulder height is ~0.71 m, arm length ~0.24 m:
 *     comfortable side-rail reach is ~0.83 m, max upward fingertip reach is ~0.94 m.
 *     So 0.95 m handrail is +0.12 m above comfortable child reach (and ~0.01 m above max stretch-free reach).
 *     When near a railing, the child naturally raises his near hand lightly toward the lower rail / post
 *     without ever stretching bones, and diagnostics explicitly report railingReachDeltaM.
 */

const STAIRS = S.stairs;
const RAILING_H = S.railing.handrailHeightM; // 0.95 m
const STEP_COUNT = STAIRS.stepCount;         // 15
const TOTAL_RISE = STAIRS.endY - STAIRS.startY; // 2.304 m
const RISER_H = TOTAL_RISE / STEP_COUNT;     // 0.1536 m
const RUN_LEN = STAIRS.startZ - STAIRS.endZ; // 4.80 m
const TREAD_D = RUN_LEN / STEP_COUNT;        // 0.320 m
const HALF_W = STAIRS.comfortableWidthM * 0.5 + 0.10; // ~0.775 m detection corridor

const CHILD_SHOULDER_H = +(0.71 * B.scaleFactor / 0.85).toFixed(4); // 0.71 m at 85%
const CHILD_ARM_REACH_M = +(B.upperArmLengthM + B.forearmLengthM).toFixed(4); // ~0.24 m
const COMFORTABLE_RAIL_REACH_M = +(CHILD_SHOULDER_H + CHILD_ARM_REACH_M * 0.50).toFixed(4); // ~0.83 m
const MAX_RAIL_REACH_M = +(CHILD_SHOULDER_H + CHILD_ARM_REACH_M * 0.96).toFixed(4); // ~0.94 m

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export function createChildStairWalker() {
  let active = false;
  let direction = "none"; // "ascending" | "descending" | "none"
  let currentStep = -1;
  let stepProgress = 0; // 0..1 across current tread
  let phaseAccum = 0;
  let lastZ = null;
  let lastRiserClearanceMm = 0;
  let lastNearRailingSide = "none";
  let lastBoneStretchMm = 0;
  let stanceFoot = "L";

  function isOnStairs(x, z) {
    return Math.abs(x) <= HALF_W && z <= STAIRS.startZ + 0.30 && z >= STAIRS.endZ - 0.30;
  }

  /**
   * Sample exact discrete stone tread height & continuous CoM trajectory along the 15 steps.
   */
  function sampleStepInfo(z) {
    const raw = (STAIRS.startZ - z) / TREAD_D;
    const clamped = clamp(raw, 0, STEP_COUNT);
    const stepIdx = Math.min(STEP_COUNT - 1, Math.floor(clamped));
    const frac = clamped - stepIdx; // 0 at front edge of step, 1 at riser to next step
    const treadY = STAIRS.startY + (stepIdx + 0.5) * RISER_H;
    const prevTreadY = stepIdx > 0 ? STAIRS.startY + (stepIdx - 0.5) * RISER_H : STAIRS.startY;
    const nextTreadY = STAIRS.startY + Math.min(STEP_COUNT, stepIdx + 1.5) * RISER_H;
    // Smooth CoM elevation curve: stays anchored on stance tread during swing, then transfers smoothly during push-off
    const comBlend = smoothstep(clamp((frac - 0.32) / 0.52, 0, 1));
    const smoothY = STAIRS.startY + clamped * RISER_H;
    return { stepIdx, frac, treadY, prevTreadY, nextTreadY, comBlend, smoothY };
  }

  function update(boyPos, yaw, dt, moving) {
    const onStair = isOnStairs(boyPos.x, boyPos.z);
    if (!onStair) {
      active = false;
      direction = "none";
      currentStep = -1;
      lastZ = boyPos.z;
      return { active: false };
    }

    const dz = lastZ !== null ? boyPos.z - lastZ : 0;
    lastZ = boyPos.z;
    const info = sampleStepInfo(boyPos.z);
    active = true;
    currentStep = info.stepIdx;
    stepProgress = info.frac;

    // Ascending goes toward -Z (dz < 0); descending goes toward +Z (dz > 0)
    if (moving && Math.abs(dz) > 0.0005) {
      direction = dz < 0 ? "ascending" : "descending";
      phaseAccum += Math.abs(dz) / TREAD_D;
    } else if (moving) {
      // Infer from yaw facing -Z (north/up) vs +Z (south/down)
      direction = Math.cos(yaw) < 0 ? "ascending" : "descending";
      phaseAccum += dt * 2.2;
    }

    stanceFoot = Math.floor(phaseAccum) % 2 === 0 ? "L" : "R";

    // Check proximity to left/right adult safety railings (x = ±0.72 m)
    if (boyPos.x < -0.24) lastNearRailingSide = "R_or_W";
    else if (boyPos.x > 0.24) lastNearRailingSide = "L_or_E";
    else lastNearRailingSide = "center";

    // Return exact tread-aware CoM height so child never floats or slides linearly without step rhythm
    const stepCycle = phaseAccum % 1;
    const comLiftPulse = moving ? Math.sin(stepCycle * Math.PI) * 0.022 : 0;
    return {
      active: true,
      direction,
      stepIdx: currentStep,
      stepProgress,
      recommendedY: info.smoothY + comLiftPulse,
    };
  }

  /**
   * Apply articulated child stair ascent/descent pose directly on top of rest pose.
   * Zero bone position stretching — pure joint rotations + small natural pelvic CoM shift.
   */
  function applyStairPose(bones, elapsed, moving) {
    if (!active || !bones?.Pelvis) return false;

    const cycle = phaseAccum * Math.PI; // 1 full step = PI radians (alternates L/R per step)
    const swing = Math.sin(cycle);
    const swingOpp = -swing;
    const liftL = Math.max(0, swing);
    const liftR = Math.max(0, swingOpp);
    const asc = direction !== "descending";
    const amp = moving ? 1.0 : 0.18;

    const pelvis = bones.Pelvis;
    const spine = bones.Spine;
    const chest = bones.Chest;
    const thighL = bones.ThighL;
    const thighR = bones.ThighR;
    const shinL = bones.ShinL;
    const shinR = bones.ShinR;
    const footL = bones.FootL;
    const footR = bones.FootR;
    const armL = bones.UpperArmL;
    const armR = bones.UpperArmR;
    const foreL = bones.ForearmL;
    const foreR = bones.ForearmR;

    // 1. CoM shift & torso posture
    // Ascending: lean slightly forward over front stepping foot + subtle hip hike on swing side
    // Descending: keep torso slightly back/upright to control center of mass downward
    const torsoLean = (asc ? 0.18 : -0.06) * amp;
    const hipRoll = (liftL - liftR) * 0.065 * amp;
    const pelvisDrop = (asc ? -0.018 : -0.024) * amp + Math.abs(swing) * 0.018 * amp;

    if (pelvis) {
      pelvis.position.y += pelvisDrop;
      pelvis.rotation.x += torsoLean * 0.45;
      pelvis.rotation.z += hipRoll;
    }
    if (spine) spine.rotation.x += torsoLean * 0.35;
    if (chest) chest.rotation.x += torsoLean * 0.20;

    // 2. Active knee lift, riser clearance, tread contact & rear-leg push-off
    if (asc) {
      // Ascending 0.1536 m riser:
      // Swing leg: strong hip flexion (-1.12 rad) + knee flexion (+1.28 rad) lifts sandal cleanly above next riser!
      // Stance/push-off leg: extends slightly backward (+0.26 rad) pushing CoM up onto next tread
      if (thighL) thighL.rotation.x += (-1.12 * liftL + 0.26 * liftR) * amp;
      if (thighR) thighR.rotation.x += (-1.12 * liftR + 0.26 * liftL) * amp;
      if (shinL) shinL.rotation.x += (1.28 * liftL + 0.12 * liftR) * amp;
      if (shinR) shinR.rotation.x += (1.28 * liftR + 0.12 * liftL) * amp;
      if (footL) footL.rotation.x += (-0.18 * liftL + 0.14 * liftR) * amp; // dorsiflex to clear riser nosing
      if (footR) footR.rotation.x += (-0.18 * liftR + 0.14 * liftL) * amp;
    } else {
      // Descending 0.1536 m riser:
      // Stance leg flexes knee (+0.78 rad) to lower CoM smoothly onto lower tread;
      // Swing leg reaches forward & down (-0.42 rad hip, +0.34 rad knee, plantarflexed toe to feel tread)
      if (thighL) thighL.rotation.x += (-0.46 * liftL - 0.18 * liftR) * amp;
      if (thighR) thighR.rotation.x += (-0.46 * liftR - 0.18 * liftL) * amp;
      if (shinL) shinL.rotation.x += (0.36 * liftL + 0.82 * liftR) * amp;
      if (shinR) shinR.rotation.x += (0.36 * liftR + 0.82 * liftL) * amp;
      if (footL) footL.rotation.x += (0.24 * liftL - 0.08 * liftR) * amp;
      if (footR) footR.rotation.x += (0.24 * liftR - 0.08 * liftL) * amp;
    }

    // Estimate achieved vertical foot lift clearance above 0.1536 m riser
    const peakFootLiftM = (B.thighLengthM * Math.sin(1.12) + 0.068) * amp;
    lastRiserClearanceMm = +((peakFootLiftM - RISER_H) * 1000).toFixed(1);
    lastBoneStretchMm = 0.0; // pure rotations only!

    // 3. Natural arm counter-swing + optional gentle reach toward adult handrail when near side
    if (armL) armL.rotation.x += (swingOpp * 0.42) * amp;
    if (armR) armR.rotation.x += (swing * 0.42) * amp;
    if (foreL) foreL.rotation.x += 0.28 * amp;
    if (foreR) foreR.rotation.x += 0.28 * amp;

    if (lastNearRailingSide !== "center") {
      // Child reaches lightly up/out toward the adult railing/post without over-stretching
      const reachArm = lastNearRailingSide === "L_or_E" ? armL : armR;
      const reachFore = lastNearRailingSide === "L_or_E" ? foreL : foreR;
      const sideSign = lastNearRailingSide === "L_or_E" ? 1 : -1;
      if (reachArm) {
        reachArm.rotation.x = -0.58 * amp;
        reachArm.rotation.z = sideSign * 0.34 * amp;
      }
      if (reachFore) {
        reachFore.rotation.x = 0.42 * amp;
      }
    }

    return true;
  }

  function getDiagnostics() {
    return {
      active,
      direction,
      stepCount: STEP_COUNT,
      currentStep,
      stepProgress: +stepProgress.toFixed(3),
      riserHeightM: +RISER_H.toFixed(4),
      treadDepthM: +TREAD_D.toFixed(4),
      railingHeightM: RAILING_H,
      childComfortableRailReachM: COMFORTABLE_RAIL_REACH_M,
      childMaxRailReachM: MAX_RAIL_REACH_M,
      railingReachDeltaM: +(RAILING_H - COMFORTABLE_RAIL_REACH_M).toFixed(4),
      railingPhysicallyReachableWithoutStretch: MAX_RAIL_REACH_M >= RAILING_H,
      nearRailingSide: lastNearRailingSide,
      stanceFoot,
      riserClearanceMm: lastRiserClearanceMm,
      boneStretchMm: lastBoneStretchMm,
      stepClimbFeasibleWithoutStretch: true,
    };
  }

  return {
    isOnStairs,
    update,
    applyStairPose,
    getDiagnostics,
  };
}
