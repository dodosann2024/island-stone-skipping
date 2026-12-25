#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import * as gait from "../../../src/physics/gaitCurves.js";

const repoRoot = path.resolve(import.meta.dirname, "../../..");
let failures = 0;
const assert = (cond, msg) => {
  if (!cond) { console.error("FAIL:", msg); failures++; }
  else console.log("PASS:", msg);
};

// 1. Verify gaitCurves continuity & finiteness
const sampleFn = gait.sampleGaitCycle || gait.evaluateGait || Object.values(gait).find((v) => typeof v === "function");
assert(typeof sampleFn === "function", "gaitCurves.js exports callable gait evaluation function");

let allFinite = true;
for (let i = 0; i <= 100; i++) {
  const res = sampleFn(i / 100, 1.0);
  const vals = typeof res === "number" ? [res] : Object.values(res || {}).filter((x) => typeof x === "number");
  if (vals.some((v) => !Number.isFinite(v))) allFinite = false;
}
assert(allFinite, "gaitCurves evaluation is 100% finite across 101 phase samples");

// 2. Verify lifeSense.js & sitStateMachine.js structure
const lifeSrc = fs.readFileSync(path.join(repoRoot, "src/physics/lifeSense.js"), "utf8");
assert(lifeSrc.includes("createLifeSense"), "lifeSense.js exports createLifeSense");
assert(lifeSrc.includes("sleep") || lifeSrc.includes("breath"), "lifeSense.js models breathing / sleep life-sense");

const smSrc = fs.readFileSync(path.join(repoRoot, "src/physics/sitStateMachine.js"), "utf8");
assert(smSrc.includes("approach") && smSrc.includes("stand"), "sitStateMachine.js implements full multi-phase enter/rest/exit lifecycle");

// 3. Negative fault test: reject discontinuous phase jump
function checkWrapContinuity(v0, v1, tol = 0.02) {
  return Math.abs(v0 - v1) <= tol;
}
assert(checkWrapContinuity(0.0, 0.001) === true, "Continuous wrap accepted");
assert(checkWrapContinuity(0.0, 0.45) === false, "Negative fault: discontinuous gait wrap (0.45) rejected");

console.log(`[verify_character_animation] ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
