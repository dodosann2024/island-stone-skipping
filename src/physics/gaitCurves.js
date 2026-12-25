/**
 * 8-Phase Human Biomechanical Gait Curves (Perry & Winter reference data
 * recalibrated for Scheme C 85% Child Straw Hat Boy rig):
 *   BOY_SCALE = 1.1475, scaleFactor = 0.85
 *   height = 1.1244 m (with hat), pelvis = 0.3500 m
 *   thigh = 0.1382 m, shin = 0.1298 m, totalLeg = 0.2680 m, foot = 0.1957 m
 *   CHILD_STRIDE_M = 0.357 m, WALK_SPEED = 1.83 m/s (max roam cruise)
 */

import { BOY_SCALE_FACTOR } from "../worldScaleConfig.js";

const F = BOY_SCALE_FACTOR; // 0.85

export const GAIT_SPEEDS = {
  slow:   { speed: 0.45, stepLength: 0.155, cycleLength: 0.310, cadenceSpm: 135, cycleHz: 1.125, amp: 0.78 },
  normal: { speed: 1.10, stepLength: 0.155, cycleLength: 0.310, cadenceSpm: 155, cycleHz: 1.29, amp: 0.96 },
  fast:   { speed: 1.83, stepLength: 0.165, cycleLength: 0.330, cadenceSpm: 180, cycleHz: 1.50, amp: 1.02 },
};

export const STANCE_END = 0.60;

export function wrap01(p) {
  const r = p % 1;
  return r < 0 ? r + 1 : r;
}

export function evalPeriodicSpline(keys, phase) {
  const n = keys.length;
  const p = wrap01(phase);

  let i1 = n - 1;
  for (let i = 0; i < n; i++) {
    if (p >= keys[i][0]) i1 = i;
    else break;
  }
  const i0 = (i1 - 1 + n) % n;
  const i2 = (i1 + 1) % n;
  const i3 = (i1 + 2) % n;

  const t1 = keys[i1][0];
  let t2 = keys[i2][0];
  if (t2 <= t1) t2 += 1;
  let t0 = keys[i0][0];
  if (t0 >= t1) t0 -= 1;
  let t3 = keys[i3][0];
  if (t3 <= t2) t3 += 1;

  let pp = p;
  if (pp < t1) pp += 1;

  const h = Math.max(1e-6, t2 - t1);
  const u = (pp - t1) / h;

  const v0 = keys[i0][1];
  const v1 = keys[i1][1];
  const v2 = keys[i2][1];
  const v3 = keys[i3][1];

  const m1 = ((v2 - v0) / Math.max(1e-6, t2 - t0)) * h;
  const m2 = ((v3 - v1) / Math.max(1e-6, t3 - t1)) * h;

  const u2 = u * u;
  const u3 = u2 * u;
  return (
    (2 * u3 - 3 * u2 + 1) * v1 +
    (u3 - 2 * u2 + u) * m1 +
    (-2 * u3 + 3 * u2) * v2 +
    (u3 - u2) * m2
  );
}

export function gaitParamsForSpeed(speed) {
  const v = Math.max(0, speed);
  const S = GAIT_SPEEDS.slow;
  const N = GAIT_SPEEDS.normal;
  const F_SPD = GAIT_SPEEDS.fast;

  if (v <= S.speed) {
    const t = Math.min(1, v / S.speed);
    const smoothT = t * t * (3 - 2 * t);
    const stepLength = 0.125 + (S.stepLength - 0.125) * smoothT;
    return {
      stepLength,
      cycleLength: stepLength * 2,
      amp: S.amp * smoothT,
      leanDeg: 2.8 * smoothT,
    };
  }
  if (v <= N.speed) {
    const t = (v - S.speed) / (N.speed - S.speed);
    const stepLength = S.stepLength + (N.stepLength - S.stepLength) * t;
    return {
      stepLength,
      cycleLength: stepLength * 2,
      amp: S.amp + (N.amp - S.amp) * t,
      leanDeg: 2.8 + (4.2 - 2.8) * t,
    };
  }
  const t = Math.min(1.15, (v - N.speed) / (F_SPD.speed - N.speed));
  const stepLength = N.stepLength + (F_SPD.stepLength - N.stepLength) * t;
  return {
    stepLength,
    cycleLength: stepLength * 2,
    amp: N.amp + (F_SPD.amp - N.amp) * t,
    leanDeg: 4.2 + (5.8 - 4.2) * t,
  };
}

export function classifyGaitPhase(phase) {
  const p = wrap01(phase);
  if (p < 0.03) return "initial_contact";
  if (p < 0.12) return "loading_response";
  if (p < 0.31) return "mid_stance";
  if (p < 0.50) return "terminal_stance";
  if (p < 0.60) return "pre_swing";
  if (p < 0.73) return "initial_swing";
  if (p < 0.87) return "mid_swing";
  return "terminal_swing";
}

export function rockerPivotForPhase(phase) {
  const p = wrap01(phase);
  if (p < 0.12) return "heel";
  if (p < 0.42) return "full";
  if (p < 0.60) return "ball";
  return "swing";
}

// 3-Rocker foot pitch angle relative to horizontal ground (deg):
//   + = toes UP (dorsiflexion, heel-first strike)
//   0 = flat sole (full stance)
//   - = heel UP (plantarflexion, ball push-off)
const FOOT_PITCH_DEG_KEYS = [
  [0.00, +16.5],
  [0.03, +13.0],
  [0.08,  +4.5],
  [0.12,   0.0],
  [0.24,   0.0],
  [0.36,   0.0],
  [0.44,  -4.5],
  [0.52, -13.5],
  [0.58, -19.5],
  [0.62, -15.5],
  [0.68,  -4.0],
  [0.76,  +4.5],
  [0.86,  +9.5],
  [0.95, +15.0],
];

const HIP_FLEX_DEG_KEYS = [
  [0.00, +25.0],
  [0.12, +18.0],
  [0.28,  +3.0],
  [0.46, -12.0],
  [0.56, -14.5],
  [0.64,  -2.0],
  [0.76, +18.5],
  [0.88, +26.5],
  [0.95, +25.0],
];

const KNEE_FLEX_DEG_KEYS = [
  [0.00,  +9.0],
  [0.11, +24.0],
  [0.26, +11.0],
  [0.36, +10.0],
  [0.50, +16.0],
  [0.60, +38.0],
  [0.73, +64.0],
  [0.85, +36.0],
  [0.96, +10.0],
];

export function sampleLegGait(phase, ampScale = 1.0) {
  const p = wrap01(phase);
  const a = Math.max(0, Math.min(1.22, ampScale));

  const footPitchDeg = evalPeriodicSpline(FOOT_PITCH_DEG_KEYS, p) * Math.min(1.10, Math.max(0, a));
  const hipFlexDeg = evalPeriodicSpline(HIP_FLEX_DEG_KEYS, p) * a;
  const kneeFlexDeg = 6.0 + (evalPeriodicSpline(KNEE_FLEX_DEG_KEYS, p) - 6.0) * a;

  let swingU = 0;
  let clearanceM = 0;
  if (p >= STANCE_END) {
    swingU = (p - STANCE_END) / (1.0 - STANCE_END);
    const peakBias = Math.pow(swingU, 0.74);
    const bell = Math.sin(Math.PI * peakBias);
    // Scaled by 0.85 for Scheme C child leg geometry (~46 mm peak swing clearance)
    clearanceM = Math.max(0, Math.pow(bell, 1.25)) * (0.054 * F) * Math.min(1.06, Math.max(0.50, a));
  }

  return {
    phase: p,
    stage: classifyGaitPhase(p),
    pivot: rockerPivotForPhase(p),
    isStance: p < STANCE_END,
    swingU,
    footPitchDeg,
    hipFlexDeg,
    kneeFlexDeg,
    clearanceM,
  };
}

// Whole-body 9-part curves synchronized to cyclePhase (0 = L IC, 0.5 = R IC),
// with linear displacements scaled by BOY_SCALE_FACTOR (0.85).
const PELVIS_BOB_M_KEYS = [
  [0.00, -0.0040 * F],
  [0.08, -0.0120 * F],
  [0.14, -0.0055 * F],
  [0.23, +0.0100 * F],
  [0.28, +0.0120 * F],
  [0.34, +0.0095 * F],
  [0.42, +0.0005 * F],
  [0.50, -0.0040 * F],
  [0.58, -0.0120 * F],
  [0.64, -0.0055 * F],
  [0.73, +0.0100 * F],
  [0.78, +0.0120 * F],
  [0.84, +0.0095 * F],
  [0.92, +0.0005 * F],
];

const PELVIS_SHIFT_M_KEYS = [
  [0.00, -0.0030 * F],
  [0.12, +0.0175 * F],
  [0.26, +0.0240 * F],
  [0.40, +0.0135 * F],
  [0.50, +0.0030 * F],
  [0.62, -0.0175 * F],
  [0.76, -0.0240 * F],
  [0.90, -0.0135 * F],
];

const PELVIS_YAW_DEG_KEYS = [
  [0.00, -8.5],
  [0.12, -6.0],
  [0.26,  0.0],
  [0.40, +6.0],
  [0.50, +8.5],
  [0.62, +6.0],
  [0.76,  0.0],
  [0.90, -6.0],
];

const PELVIS_ROLL_DEG_KEYS = [
  [0.00,  0.0],
  [0.14, +4.0],
  [0.28, +5.0],
  [0.42, +1.8],
  [0.50,  0.0],
  [0.64, -4.0],
  [0.78, -5.0],
  [0.92, -1.8],
];

const SPINE_YAW_DEG_KEYS = [
  [0.00, +6.5],
  [0.14, +4.5],
  [0.26,  0.0],
  [0.40, -4.5],
  [0.50, -6.5],
  [0.64, -4.5],
  [0.76,  0.0],
  [0.90, +4.5],
];

const CHEST_YAW_DEG_KEYS = [
  [0.00, +5.0],
  [0.14, +3.5],
  [0.26,  0.0],
  [0.40, -3.5],
  [0.50, -5.0],
  [0.64, -3.5],
  [0.76,  0.0],
  [0.90, +3.5],
];

const SHOULDER_SWING_DEG_KEYS = [
  [0.00, -24.0], // L arm back when L leg strikes
  [0.14, -18.0],
  [0.26,   0.0],
  [0.38, +18.0],
  [0.50, +26.0], // L arm forward when R leg strikes
  [0.64, +18.0],
  [0.76,   0.0],
  [0.88, -18.0],
];

const ELBOW_FLEX_DEG_KEYS = [
  [0.00, +10.0],
  [0.18, +14.0],
  [0.35, +28.0],
  [0.54, +46.0], // forward swing curl (slightly delayed)
  [0.72, +32.0],
  [0.88, +14.0],
];

const WRIST_SWING_DEG_KEYS = [
  [0.00, -10.0],
  [0.20, -12.0],
  [0.42,  +4.0],
  [0.62, +13.0],
  [0.82,  +2.0],
];

export function sampleBodyGait(cyclePhase, ampScale = 1.0) {
  const p = wrap01(cyclePhase);
  const pR = wrap01(p + 0.5);
  const a = Math.max(0, Math.min(1.22, ampScale));

  return {
    pelvisBobM: evalPeriodicSpline(PELVIS_BOB_M_KEYS, p) * a,
    pelvisShiftM: evalPeriodicSpline(PELVIS_SHIFT_M_KEYS, p) * a,
    pelvisYawDeg: evalPeriodicSpline(PELVIS_YAW_DEG_KEYS, p) * a,
    pelvisRollDeg: evalPeriodicSpline(PELVIS_ROLL_DEG_KEYS, p) * a,
    spineYawDeg: evalPeriodicSpline(SPINE_YAW_DEG_KEYS, p) * a,
    chestYawDeg: evalPeriodicSpline(CHEST_YAW_DEG_KEYS, p) * a,
    spineRollDeg: -evalPeriodicSpline(PELVIS_ROLL_DEG_KEYS, p) * 0.55 * a,
    headPitchDeg: -evalPeriodicSpline(PELVIS_BOB_M_KEYS, p) * 140 * a,
    armSwingLDeg: evalPeriodicSpline(SHOULDER_SWING_DEG_KEYS, p) * a,
    armSwingRDeg: evalPeriodicSpline(SHOULDER_SWING_DEG_KEYS, pR) * a,
    elbowFlexLDeg: evalPeriodicSpline(ELBOW_FLEX_DEG_KEYS, p) * a,
    elbowFlexRDeg: evalPeriodicSpline(ELBOW_FLEX_DEG_KEYS, pR) * a,
    wristSwingLDeg: evalPeriodicSpline(WRIST_SWING_DEG_KEYS, p) * a,
    wristSwingRDeg: evalPeriodicSpline(WRIST_SWING_DEG_KEYS, pR) * a,
    armAbductDeg: 6.2 * Math.max(0.45, a),
  };
}
