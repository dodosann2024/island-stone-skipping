/**
 * 8-Phase Human Biomechanical Gait Curves (Perry & Winter reference data
 * adapted for the 3-head-tall 18-bone Straw Hat Boy rig:
 *   height 1.323 m, hip 0.411 m, thigh 0.163 m, shin 0.153 m, foot 0.230 m).
 *
 * Round 4 polish:
 *  - Crisp Pre-Swing -> Initial-Swing plantarflexion release for zero toe-off drag
 *  - Broad upright Mid-Stance vault + crisp Loading Response dip (~23-25 mm 2x CoM bounce)
 *  - Grounded 1x lateral CoM shift (+/-27.5 mm) with hip-led pelvic obliquity (+/-5.5 deg)
 *    and matching spine/chest counter-tilt so the 3-head-tall silhouette feels alive & poised
 *  - Softer, more expressive arms: sharper elbow bend contrast (+8.5 deg relaxed back-swing
 *    -> +50 deg curled forward-swing with ~10% phase lag) and clearly visible HandL/R
 *    overlapping wrist follow-through (-14.5..+15 deg delayed ~15% behind forearm)
 *  - Dynamic outward upper-arm abduction (+5.5..+7.0 deg) maintaining ZERO vest/armpit clipping
 */

export const GAIT_SPEEDS = {
  slow:   { speed: 0.42, stepLength: 0.220, cycleLength: 0.440, cadenceSpm: 114.5, cycleHz: 0.954, amp: 0.80 },
  normal: { speed: 0.62, stepLength: 0.265, cycleLength: 0.530, cadenceSpm: 140.4, cycleHz: 1.170, amp: 1.00 },
  fast:   { speed: 0.85, stepLength: 0.310, cycleLength: 0.620, cadenceSpm: 164.5, cycleHz: 1.371, amp: 1.16 },
};

export const STANCE_END = 0.60;

export function wrap01(p) {
  const r = p % 1;
  return r < 0 ? r + 1 : r;
}

/**
 * Evaluate a periodic C1-continuous Catmull-Rom spline over phase in [0, 1).
 * `keys` is an array of [phase, value] pairs strictly increasing in [0, 1).
 */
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

/**
 * Smoothly interpolate gait parameters (stepLength, cycleLength, amplitude scale)
 * for any instantaneous forward speed (m/s).
 */
export function gaitParamsForSpeed(speed) {
  const v = Math.max(0, speed);
  const S = GAIT_SPEEDS.slow;
  const N = GAIT_SPEEDS.normal;
  const F = GAIT_SPEEDS.fast;

  if (v <= S.speed) {
    const t = Math.min(1, v / S.speed);
    const smoothT = t * t * (3 - 2 * t);
    const stepLength = 0.165 + (S.stepLength - 0.165) * smoothT;
    return {
      stepLength,
      cycleLength: stepLength * 2,
      amp: S.amp * smoothT,
      leanDeg: 3.0 * smoothT,
    };
  }
  if (v <= N.speed) {
    const t = (v - S.speed) / (N.speed - S.speed);
    const stepLength = S.stepLength + (N.stepLength - S.stepLength) * t;
    return {
      stepLength,
      cycleLength: stepLength * 2,
      amp: S.amp + (N.amp - S.amp) * t,
      leanDeg: 3.0 + (4.5 - 3.0) * t,
    };
  }
  const t = Math.min(1.2, (v - N.speed) / (F.speed - N.speed));
  const stepLength = N.stepLength + (F.stepLength - N.stepLength) * t;
  return {
    stepLength,
    cycleLength: stepLength * 2,
    amp: N.amp + (F.amp - N.amp) * t,
    leanDeg: 4.5 + (6.0 - 4.5) * t,
  };
}

/**
 * Classify normalized single-leg phase [0, 1) into the 8 Perry & Winter gait phases.
 */
export function classifyGaitPhase(phase) {
  const p = wrap01(phase);
  if (p < 0.03) return "initial_contact";
  if (p < 0.13) return "loading_response";
  if (p < 0.33) return "mid_stance";
  if (p < 0.50) return "terminal_stance";
  if (p < 0.60) return "pre_swing";
  if (p < 0.73) return "initial_swing";
  if (p < 0.87) return "mid_swing";
  return "terminal_swing";
}

/**
 * Active contact rocker pivot for a single leg at normalized phase [0, 1).
 */
export function rockerPivotForPhase(phase) {
  const p = wrap01(phase);
  if (p < 0.13) return "heel";
  if (p < 0.33) return "full";
  if (p < STANCE_END) return "toe";
  return "swing";
}

// --- Per-leg joint curves (degrees, normalized to Normal Walk amp = 1.0) ---

// World-space foot sole pitch relative to flat ground:
//   +deg = toes UP / dorsiflexion (heel-first contact)
//    0   = flat sole
//   -deg = heel UP / plantarflexion (forefoot push-off)
const FOOT_PITCH_DEG_KEYS = [
  [0.00, +18.0],  // Initial Contact: unmistakable heel-first strike (toe ~44mm above heel)
  [0.05, +10.5],  // Early Loading Response: smooth controlled plantarflexion
  [0.11,  +1.2],  // Late Loading Response: forefoot settling onto ground
  [0.14,   0.0],  // Mid Stance start: full sole flat
  [0.33,   0.0],  // Mid Stance end: rock-solid flat sole
  [0.42,  -8.5],  // Terminal Stance: heel visibly lifting off while forefoot stays planted
  [0.50, -16.5],  // Late Terminal Stance: strong heel rise
  [0.59, -23.0],  // Pre-Swing: crisp push-off plantarflexion (toe glued to grid!)
  [0.64, -14.0],  // Initial Swing: rapid toe-off release so toe lifts cleanly with zero drag
  [0.72,  -1.5],  // Early Mid Swing: dorsiflexing cleanly for ground clearance
  [0.80,  +6.5],  // Late Mid Swing: preparing forefoot lift
  [0.89, +14.5],  // Early Terminal Swing: presenting heel
  [0.97, +18.0],  // Late Terminal Swing: dorsiflexed for heel-first strike
];

// Reference hip flexion (deg, + = thigh forward, - = thigh extended behind)
const HIP_FLEX_DEG_KEYS = [
  [0.00, +25.0],
  [0.10, +20.0],
  [0.22,  +7.0],
  [0.35,  -5.0],
  [0.50, -14.0],
  [0.60,  -4.0],
  [0.72, +16.0],
  [0.85, +28.0],
  [0.95, +25.5],
];

// Reference knee flexion (deg, always >= +5 deg, + = anatomical backward bend)
const KNEE_FLEX_DEG_KEYS = [
  [0.00,  +9.0],  // IC: nearly extended
  [0.11, +24.0],  // LR: visible shock-absorption wave
  [0.26, +11.0],  // MSt: extending upright over planted foot
  [0.36, +10.0],  // Late MSt / Early TSt: stable extension
  [0.50, +16.0],  // Late TSt: starting to bend as heel lifts
  [0.60, +38.0],  // PSw: rapid pre-swing flexion
  [0.73, +65.0],  // ISw/MSw: peak swing flexion
  [0.85, +36.0],  // MSw: shin swinging forward
  [0.96, +10.0],  // TSw: smooth extension before heel strike
];

/**
 * Sample single-leg biomechanical targets for normalized phase in [0, 1).
 */
export function sampleLegGait(phase, ampScale = 1.0) {
  const p = wrap01(phase);
  const a = Math.max(0, Math.min(1.25, ampScale));

  const footPitchDeg = evalPeriodicSpline(FOOT_PITCH_DEG_KEYS, p) * Math.min(1.12, Math.max(0, a));
  const hipFlexDeg = evalPeriodicSpline(HIP_FLEX_DEG_KEYS, p) * a;
  const kneeFlexDeg = 6.0 + (evalPeriodicSpline(KNEE_FLEX_DEG_KEYS, p) - 6.0) * a;

  let swingU = 0;
  let clearanceM = 0;
  if (p >= STANCE_END) {
    swingU = (p - STANCE_END) / (1.0 - STANCE_END);
    const peakBias = Math.pow(swingU, 0.74);
    const bell = Math.sin(Math.PI * peakBias);
    clearanceM = Math.max(0, Math.pow(bell, 1.25)) * 0.054 * Math.min(1.08, Math.max(0.50, a));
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

// --- Whole-body 9-part curves synchronized to cyclePhase (0 = L IC, 0.5 = R IC) ---

// Pelvis vertical bob (meters): STRICTLY 2x frequency, ~24 mm peak-to-peak!
const PELVIS_BOB_M_KEYS = [
  [0.00, -0.0040], // L IC: descending into weight acceptance
  [0.08, -0.0120], // L LR nadir: crisp shock absorption
  [0.14, -0.0055], // L late LR: rebounding smoothly upward
  [0.23, +0.0100], // L early MSt: rising tall over planted Left leg
  [0.28, +0.0120], // L MSt peak: upright vault (stance knee ~11-14 deg, zero reach clamp)
  [0.34, +0.0095], // L late MSt: sustaining tall upright posture
  [0.42, +0.0005], // L TSt: falling smoothly toward R IC
  [0.50, -0.0040], // R IC
  [0.58, -0.0120], // R LR nadir
  [0.64, -0.0055], // R late LR
  [0.73, +0.0100], // R early MSt
  [0.78, +0.0120], // R MSt peak
  [0.84, +0.0095], // R late MSt
  [0.92, +0.0005], // R TSt
];

// Pelvis lateral CoM shift (meters, + = boy's LEFT, - = boy's RIGHT):
// Enriched hip-led +/-27.5 mm lateral transfer over the planted stance foot (grounded front/back view!).
const PELVIS_SHIFT_M_KEYS = [
  [0.00, -0.0030], // L IC: crossing midline toward Left
  [0.12, +0.0175], // L LR: hips leading weight transfer onto Left foot
  [0.26, +0.0275], // L MSt peak over Left foot
  [0.40, +0.0150], // L TSt returning toward center
  [0.50, +0.0030], // R IC: crossing midline toward Right
  [0.62, -0.0175], // R LR: hips leading weight transfer onto Right foot
  [0.76, -0.0275], // R MSt peak over Right foot
  [0.90, -0.0150], // R TSt returning toward center
];

// Pelvis horizontal yaw (degrees around world +Y: - = Left hip forward, + = Right hip forward)
const PELVIS_YAW_DEG_KEYS = [
  [0.00, -9.0],    // L IC: Left hip clearly forward
  [0.12, -6.5],    // L LR
  [0.26,  0.0],    // L MSt: square
  [0.40, +6.5],    // L TSt: Right hip advancing
  [0.50, +9.0],    // R IC: Right hip clearly forward
  [0.62, +6.5],    // R LR
  [0.76,  0.0],    // R MSt: square
  [0.90, -6.5],    // R TSt: Left hip advancing
];

// Pelvis coronal obliquity / roll (degrees around forward +Z: + = Left hip up / Right swing hip drops)
const PELVIS_ROLL_DEG_KEYS = [
  [0.00,  0.0],    // L IC
  [0.14, +4.4],    // L LR -> early MSt: Right swing hip dips naturally
  [0.28, +5.5],    // L MSt peak (+/-5.5 deg hip-led obliquity)
  [0.42, +2.0],    // L TSt leveling
  [0.50,  0.0],    // R IC
  [0.64, -4.4],    // R LR -> early MSt: Left swing hip dips naturally
  [0.78, -5.5],    // R MSt peak
  [0.92, -2.0],    // R TSt leveling
];

// Upper arm sagittal swing (degrees, + = arm forward, - = arm backward)
// Capped back-swing at -13 deg (with dynamic outward abduction) for ZERO vest/armpit clipping!
const ARM_L_SWING_DEG_KEYS = [
  [0.00, -13.0],   // L IC: Left leg forward -> Left arm back (clean clearance from red vest)
  [0.14,  -9.5],
  [0.26,  +3.0],   // passing torso
  [0.39, +20.5],
  [0.50, +28.5],   // R IC: Right leg forward -> Left arm swings clearly forward
  [0.64, +19.5],
  [0.76,  +0.5],
  [0.89,  -9.5],
];

// Dynamic elbow flexion (degrees, anatomical forward bend, ~10% phase lag behind upper arm):
// Sharper contrast: relaxed nearly straight (+8.5 deg) on back-swing -> clearly bent (+50 deg) on forward-swing!
const ELBOW_L_FLEX_DEG_KEYS = [
  [0.00, +11.0],   // arm back: relaxed, nearly straight
  [0.10,  +8.5],   // minimum bend shortly after back-swing apex
  [0.26, +20.0],   // beginning to curl as arm swings past hip
  [0.42, +39.0],   // curling strongly approaching forward apex
  [0.59, +50.0],   // peak curl (~9-10% phase lag after arm forward apex at 0.50)
  [0.74, +32.0],   // uncurling smoothly on down-swing
  [0.88, +16.5],   // relaxing into back-swing
];

// Clearly visible overlapping wrist flexion/extension (degrees, + = palmar curl, - = trailing drag/extension)
// Delayed ~15% behind forearm for soft, living hands!
const WRIST_L_FLEX_DEG_KEYS = [
  [0.00,  +3.5],
  [0.16,  -5.5],   // gentle release on back-swing
  [0.38, -14.5],   // trailing extension drag as forearm accelerates forward
  [0.55,  +2.0],   // catching up near forward apex
  [0.70, +15.0],   // soft follow-through curl ~15% after elbow peak
  [0.86,  +7.0],
];

/**
 * Sample all 9 coordinated body parts (+ wrists) for global gait cyclePhase in [0, 1)
 * (0.0 = Left Initial Contact, 0.5 = Right Initial Contact).
 */
export function sampleBodyGait(cyclePhase, ampScale = 1.0, leanDeg = 4.5) {
  const p = wrap01(cyclePhase);
  const pOpp = wrap01(p + 0.5);
  const a = Math.max(0, Math.min(1.20, ampScale));

  const pelvisBobM = evalPeriodicSpline(PELVIS_BOB_M_KEYS, p) * Math.min(1.08, a);
  const pelvisShiftM = evalPeriodicSpline(PELVIS_SHIFT_M_KEYS, p) * Math.min(1.08, a);
  const pelvisYawDeg = evalPeriodicSpline(PELVIS_YAW_DEG_KEYS, p) * a;
  const pelvisRollDeg = evalPeriodicSpline(PELVIS_ROLL_DEG_KEYS, p) * Math.min(1.00, a);

  // Spine: natural forward walk lean (4-5 deg) + subtle 2x breathing pitch + counter-yaw/roll
  const spinePitchDeg = leanDeg + Math.cos(p * Math.PI * 4) * 1.1 * a;
  const spineYawDeg = -pelvisYawDeg * 0.50;     // -/+4.5 deg
  const spineRollDeg = -pelvisRollDeg * 0.58;   // counter-tilt so upper torso stays level

  // Chest: clear counter-rotation opposing pelvis yaw (total shoulder counter-twist ~-/+14 deg vs pelvis!)
  const chestYawDeg = -pelvisYawDeg * 1.05;     // -/+9.5 deg
  const chestRollDeg = -pelvisRollDeg * 0.42;   // finishes leveling shoulders

  // Neck & Head: counter-stabilize yaw, roll, and pitch so head & straw hat stay poised and alive
  const totalTorsoYaw = pelvisYawDeg + spineYawDeg + chestYawDeg;
  const totalTorsoRoll = pelvisRollDeg + spineRollDeg + chestRollDeg;
  const neckYawDeg = -totalTorsoYaw * 0.46;
  const headYawDeg = -totalTorsoYaw * 0.46;
  const neckRollDeg = -totalTorsoRoll * 0.46;
  const headRollDeg = -totalTorsoRoll * 0.46;
  const headPitchDeg = -spinePitchDeg * 0.74;

  // Counter-phase arms with dynamic outward abduction (ZERO vest clipping!)
  const armLSwingDeg = evalPeriodicSpline(ARM_L_SWING_DEG_KEYS, p) * a;
  const armRSwingDeg = evalPeriodicSpline(ARM_L_SWING_DEG_KEYS, pOpp) * a;
  const backFactorL = Math.max(0, -armLSwingDeg / 17.0);
  const backFactorR = Math.max(0, -armRSwingDeg / 17.0);
  const armLAbductDeg = (5.5 + 1.5 * backFactorL) * Math.min(1.0, a);
  const armRAbductDeg = (5.5 + 1.5 * backFactorR) * Math.min(1.0, a);

  const elbowLFlexDeg = evalPeriodicSpline(ELBOW_L_FLEX_DEG_KEYS, p) * Math.min(1.10, Math.max(0, a));
  const elbowRFlexDeg = evalPeriodicSpline(ELBOW_L_FLEX_DEG_KEYS, pOpp) * Math.min(1.10, Math.max(0, a));
  const wristLFlexDeg = evalPeriodicSpline(WRIST_L_FLEX_DEG_KEYS, p) * Math.min(1.08, Math.max(0, a));
  const wristRFlexDeg = evalPeriodicSpline(WRIST_L_FLEX_DEG_KEYS, pOpp) * Math.min(1.08, Math.max(0, a));

  return {
    pelvisBobM,
    pelvisShiftM,
    pelvisYawDeg,
    pelvisRollDeg,
    spinePitchDeg,
    spineYawDeg,
    spineRollDeg,
    chestYawDeg,
    chestRollDeg,
    neckYawDeg,
    neckRollDeg,
    headYawDeg,
    headRollDeg,
    headPitchDeg,
    armLSwingDeg,
    armRSwingDeg,
    armLAbductDeg,
    armRAbductDeg,
    elbowLFlexDeg,
    elbowRFlexDeg,
    wristLFlexDeg,
    wristRFlexDeg,
  };
}
