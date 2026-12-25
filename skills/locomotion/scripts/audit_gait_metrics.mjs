#!/usr/bin/env node
/**
 * Stage 1 Verification Script — Locomotion & Gait Metrics Audit
 * Checks 85% child stride/speed coupling, stair clearance vs leg length, and L1 integration readiness.
 */
import fs from "node:fs";
import path from "node:path";
import { BOY_ANTHROPOMETRICS, ERGONOMIC_STANDARDS } from "../../../src/worldScaleConfig.js";

const repoRoot = path.resolve(import.meta.dirname, "../../..");
let failures = 0;

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    failures++;
  } else {
    console.log("PASS:", msg);
  }
}

const roamSrc = fs.readFileSync(path.join(repoRoot, "src/roam.js"), "utf8");
const stairSrc = fs.readFileSync(path.join(repoRoot, "src/physics/childStairWalker.js"), "utf8");

// 1. Verify no 100% legacy walk speed hardcoding (must be scaled by BOY_SCALE_FACTOR)
assert(roamSrc.includes("BOY_SCALE_FACTOR"), "src/roam.js references BOY_SCALE_FACTOR for 85% locomotion scaling");

// 2. Verify biomechanical stride ratio: child leg length ~ 0.268 m
const legLen = BOY_ANTHROPOMETRICS.totalLegLengthM;
assert(legLen > 0.25 && legLen < 0.29, `85% child totalLegLengthM = ${legLen} m within biomechanical range`);

// 3. Verify stair step height (0.154 m) vs child leg length (0.268 m)
const stepH = ERGONOMIC_STANDARDS.stairs.targetRiserHeightM;
const stepRatio = stepH / legLen;
assert(
  stepRatio < 0.65,
  `Stair step/leg ratio = ${(stepRatio * 100).toFixed(1)}% (${stepH} m / ${legLen} m) is climbable without bone stretch`
);
assert(stairSrc.includes("railingPhysicallyReachableWithoutStretch"), "childStairWalker reports railing reachability without bone stretch");

// 4. Report L1 integration readiness (honest audit — L1 is Stage 3/4 work, tracked in DEF-001)
const hasL1Locomotion = fs.existsSync(path.join(repoRoot, "src/physics/locomotion.js"));
const hasL1LegIk = fs.existsSync(path.join(repoRoot, "src/physics/legIk.js"));
const hasL1GaitCurves = fs.existsSync(path.join(repoRoot, "src/physics/gaitCurves.js"));
console.log(
  `INFO: L1 integration status on commercial-rebuild -> locomotion.js=${hasL1Locomotion}, legIk.js=${hasL1LegIk}, gaitCurves.js=${hasL1GaitCurves} (tracked in DEF-001 for Stage 3/4)`
);

// 5. Verify footstep audio coupling status (tracked in DEF-005)
const usesStepTimer = roamSrc.includes("stepTimer");
console.log(`INFO: Footstep audio currently timer-driven (stepTimer=${usesStepTimer}, tracked in DEF-005 for Stage 8)`);

console.log(`\n[audit_gait_metrics] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
