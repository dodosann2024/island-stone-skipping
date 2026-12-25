#!/usr/bin/env node
/**
 * Stage 1 Verification Script — Negative Fault Test Suite (Directive Section 36)
 * Intentionally constructs 10 fault states and proves our detectors catch 10/10 faults
 * while passing 10/10 valid baseline states.
 */

// --- Independent Fault Detectors ---

export function detectKneeHyperextension(kneeFlexDeg) {
  // Anatomical knee flexion is >= 0 deg (or >= 2 deg soft margin); < 0 deg is backward hyperextension
  return kneeFlexDeg < 0
    ? { ok: false, reason: `Knee hyperextension detected: ${kneeFlexDeg.toFixed(2)} deg < 0 deg` }
    : { ok: true };
}

export function detectFootFlip(footUpNormalY) {
  return footUpNormalY < 0.2
    ? { ok: false, reason: `Foot flip detected: normal.y=${footUpNormalY.toFixed(3)} < 0.2` }
    : { ok: true };
}

export function detectBoneStretch(restLenM, curLenM, maxMm = 0.5) {
  const deltaMm = Math.abs(curLenM - restLenM) * 1000;
  return deltaMm > maxMm
    ? { ok: false, reason: `Bone stretch detected: delta=${deltaMm.toFixed(2)} mm > ${maxMm} mm` }
    : { ok: true };
}

export function detectFootSlide(stanceSlipMm, maxMm = 10.0) {
  return stanceSlipMm > maxMm
    ? { ok: false, reason: `Foot sliding detected: slip=${stanceSlipMm.toFixed(2)} mm > ${maxMm} mm` }
    : { ok: true };
}

export function detectFurniturePenetration(contactClass, signedClearanceMm, toleranceMm = -2.0) {
  if (contactClass === "no_penetration" && signedClearanceMm < toleranceMm) {
    return { ok: false, reason: `Furniture penetration on no_penetration region: ${signedClearanceMm.toFixed(2)} mm < ${toleranceMm} mm` };
  }
  return { ok: true };
}

export function detectUnsupportedFloat(stanceState, soleGapMm, maxGapMm = 15.0) {
  if (stanceState === "standing" && soleGapMm > maxGapMm) {
    return { ok: false, reason: `Unsupported floating character: soleGap=${soleGapMm.toFixed(2)} mm > ${maxGapMm} mm` };
  }
  return { ok: true };
}

export function detectUnsupportedSit(loadBearingPelvisGapMm, maxGapMm = 8.0) {
  return loadBearingPelvisGapMm > maxGapMm
    ? { ok: false, reason: `Unsupported sit: load_bearing pelvis gap=${loadBearingPelvisGapMm.toFixed(2)} mm > ${maxGapMm} mm` }
    : { ok: true };
}

export function detectPoseOrPropTeleport(frameDeltaM, dtSec, maxSpeedMps = 4.5) {
  const maxAllowed = maxSpeedMps * dtSec + 0.02;
  return frameDeltaM > maxAllowed
    ? { ok: false, reason: `Instantaneous teleport detected: delta=${(frameDeltaM * 1000).toFixed(1)} mm > ${(maxAllowed * 1000).toFixed(1)} mm` }
    : { ok: true };
}

export function detectCameraWallPenetration(targetPos, camPos, wallPlaneX) {
  // Simple deterministic ray-plane intersection check: if target and camera are on opposite sides of cabin wall
  const crossesWall = (targetPos.x - wallPlaneX) * (camPos.x - wallPlaneX) < 0;
  return crossesWall
    ? { ok: false, reason: `Camera wall penetration: ray crosses cabin wall x=${wallPlaneX}` }
    : { ok: true };
}

const VALID_TRANSITIONS = new Set([
  "idle->walk",
  "walk->idle",
  "walk->sit_approach",
  "sit_approach->sit_ik",
  "sit_ik->seated",
  "seated->bed_lie",
  "bed_lie->bed_wake",
  "bed_wake->seated",
  "seated->stand_ik",
  "stand_ik->idle",
]);

export function detectIllegalStateTransition(fromState, toState) {
  const key = `${fromState}->${toState}`;
  return !VALID_TRANSITIONS.has(key)
    ? { ok: false, reason: `Illegal state-machine transition: ${key}` }
    : { ok: true };
}

// --- Execute 10 Fault Injection + 10 Valid Baseline Cases ---
const cases = [
  {
    id: 1,
    name: "Knee hyperextension",
    runValid: () => detectKneeHyperextension(24.5),
    runFault: () => detectKneeHyperextension(-12.0),
  },
  {
    id: 2,
    name: "Foot flip",
    runValid: () => detectFootFlip(0.96),
    runFault: () => detectFootFlip(-0.35),
  },
  {
    id: 3,
    name: "Bone stretch",
    runValid: () => detectBoneStretch(0.1382, 0.1382),
    runFault: () => detectBoneStretch(0.1382, 0.1490),
  },
  {
    id: 4,
    name: "Foot sliding",
    runValid: () => detectFootSlide(3.2),
    runFault: () => detectFootSlide(28.5),
  },
  {
    id: 5,
    name: "Body-into-furniture penetration",
    runValid: () => detectFurniturePenetration("no_penetration", 8.4),
    runFault: () => detectFurniturePenetration("no_penetration", -18.6),
  },
  {
    id: 6,
    name: "Unsupported floating character",
    runValid: () => detectUnsupportedFloat("standing", 1.8),
    runFault: () => detectUnsupportedFloat("standing", 64.0),
  },
  {
    id: 7,
    name: "Unsupported sit",
    runValid: () => detectUnsupportedSit(1.5),
    runFault: () => detectUnsupportedSit(42.0),
  },
  {
    id: 8,
    name: "Instantaneous pose/prop teleport",
    runValid: () => detectPoseOrPropTeleport(0.021, 1 / 60),
    runFault: () => detectPoseOrPropTeleport(0.45, 1 / 60),
  },
  {
    id: 9,
    name: "Camera wall penetration",
    runValid: () => detectCameraWallPenetration({ x: 1.0 }, { x: 2.2 }, 2.6),
    runFault: () => detectCameraWallPenetration({ x: 1.0 }, { x: 3.4 }, 2.6),
  },
  {
    id: 10,
    name: "State-machine illegal transition (bed_lie -> walk)",
    runValid: () => detectIllegalStateTransition("bed_lie", "bed_wake"),
    runFault: () => detectIllegalStateTransition("bed_lie", "walk"),
  },
];

let caughtFaults = 0;
let passedBaselines = 0;

for (const c of cases) {
  const validRes = c.runValid();
  const faultRes = c.runFault();
  if (validRes.ok) passedBaselines++;
  else console.error(`FAIL baseline #${c.id} (${c.name}): false positive -> ${validRes.reason}`);

  if (!faultRes.ok) {
    caughtFaults++;
    console.log(`PASS #${String(c.id).padStart(2, "0")} ${c.name}: baseline=OK | injectedFault=CAUGHT (${faultRes.reason})`);
  } else {
    console.error(`FAIL #${String(c.id).padStart(2, "0")} ${c.name}: injected fault MISSED!`);
  }
}

console.log(`\n[run_negative_fault_tests] Baselines passed: ${passedBaselines}/${cases.length} | Injected faults caught: ${caughtFaults}/${cases.length}`);
process.exit(caughtFaults === cases.length && passedBaselines === cases.length ? 0 : 1);
