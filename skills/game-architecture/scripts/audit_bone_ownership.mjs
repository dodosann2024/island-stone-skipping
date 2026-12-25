#!/usr/bin/env node
/**
 * Stage 1 Verification Script — Game Architecture & Single Bone Ownership Pipeline
 * Verifies deterministic per-frame bone ownership invariants, mixer suppression, and conflict detection.
 */
import fs from "node:fs";
import path from "node:path";
import { createBonePipeline, BONE_GROUPS } from "../../../src/physics/bonePipeline.js";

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

// 1. Verify BONE_GROUPS completeness
assert(
  JSON.stringify(BONE_GROUPS) === JSON.stringify(["root", "pelvis", "spine", "legs", "arms"]),
  "BONE_GROUPS covers all 5 anatomical groups (root, pelvis, spine, legs, arms)"
);

// 2. Verify every stage assigns a non-empty single owner to every group & mixer suppression
const bp = createBonePipeline();
const stages = ["idle", "walk", "sit_approach", "sit_ik", "seated", "stand_ik", "legacy_rest"];
for (const stage of stages) {
  bp.beginFrame(stage);
  const owners = bp.getDiagnostics().ownership;
  const allAssigned = BONE_GROUPS.every((g) => typeof owners[g] === "string" && owners[g].length > 0);
  assert(allAssigned, `stage "${stage}" assigns explicit single owner to all 5 bone groups`);
  for (const g of BONE_GROUPS) bp.recordWrite(g, owners[g]);
  bp.endFrame();
  const diag = bp.getDiagnostics();
  assert(diag.conflictCount === 0, `stage "${stage}" produces 0 conflicts under valid single-owner writes`);
  const expectMixer = stage === "idle";
  assert(bp.shouldMixerRun() === expectMixer, `stage "${stage}" shouldMixerRun() === ${expectMixer}`);
}

// 3. Negative check: double-write conflict must be detected
bp.beginFrame("sit_ik");
bp.recordWrite("legs", "SitSolver_2BoneLegIK");
bp.recordWrite("legs", "WalkProcedural");
bp.endFrame();
const conflictDiag = bp.getDiagnostics();
assert(conflictDiag.conflictCount >= 1, `double-write conflict on "legs" detected (conflicts=${conflictDiag.conflictCount})`);

// 4. Audit src/ for direct bonePipeline integration
const roamSrc = fs.readFileSync(path.join(repoRoot, "src/roam.js"), "utf8");
const sitSmSrc = fs.readFileSync(path.join(repoRoot, "src/physics/sitStateMachine.js"), "utf8");
assert(roamSrc.includes("createBonePipeline"), "src/roam.js instantiates createBonePipeline");
assert(sitSmSrc.includes("bonePipeline"), "src/physics/sitStateMachine.js reports writes to bonePipeline");

console.log(`\n[audit_bone_ownership] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
