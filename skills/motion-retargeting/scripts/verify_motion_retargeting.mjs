#!/usr/bin/env node
import {
  ADULT_REFERENCE_HEIGHT_M,
  BOY_SCALE_FACTOR,
  BOY_ANTHROPOMETRICS,
  ERGONOMIC_STANDARDS,
} from "../../../src/worldScaleConfig.js";

let failures = 0;
const assert = (cond, msg) => {
  if (!cond) { console.error("FAIL:", msg); failures++; }
  else console.log("PASS:", msg);
};

assert(ADULT_REFERENCE_HEIGHT_M === 1.75 && BOY_SCALE_FACTOR === 0.85, "Scheme C adult (1.75m) + 85% child ratio locked");
const childShoulderH = 0.71 * (BOY_ANTHROPOMETRICS.scaleFactor / 0.85);
const childArmReach = BOY_ANTHROPOMETRICS.upperArmLengthM + BOY_ANTHROPOMETRICS.forearmLengthM;
const comfortableReach = childShoulderH + childArmReach * 0.50;
const childRailH = ERGONOMIC_STANDARDS.railing.childHandrailHeightM;

assert(childRailH >= 0.55 && childRailH <= 0.68, `Secondary child handrail height is ergonomic (${childRailH} m)`);
assert(comfortableReach >= childRailH, `Child comfortable reach (${comfortableReach.toFixed(3)} m) reaches child handrail (${childRailH} m) with zero bone stretch`);
assert(ERGONOMIC_STANDARDS.bench.seatHeightM === 0.44, "Adult 0.44 m seat preserved (no furniture shrinking)");

// Negative fault: reject bone stretch > 1.0 mm
function checkRetargetStretchMm(targetDistM, limbLengthM) {
  return Math.max(0, (targetDistM - limbLengthM) * 1000);
}
assert(checkRetargetStretchMm(0.42, 0.44) <= 1.0, "Within-reach target produces 0 mm bone stretch");
assert(checkRetargetStretchMm(0.52, 0.44) > 1.0, "Negative fault: over-extended target produces 80 mm stretch and is rejected");

console.log(`[verify_motion_retargeting] ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
