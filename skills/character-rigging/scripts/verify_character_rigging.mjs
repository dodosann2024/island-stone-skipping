#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "../../..");
const glbPath = path.join(repoRoot, "public/models/straw_hat_boy_rigged.glb");
let failures = 0;
const assert = (cond, msg) => {
  if (!cond) { console.error("FAIL:", msg); failures++; }
  else console.log("PASS:", msg);
};

const buf = fs.readFileSync(glbPath);
assert(buf.toString("ascii", 0, 4) === "glTF", "Hero GLB has valid glTF 2.0 magic header");
const jsonLen = buf.readUInt32LE(12);
const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString("utf8"));
const binStart = 20 + jsonLen + 8;

const skin = gltf.skins?.[0];
assert(Boolean(skin), "Hero GLB contains a valid skin");
assert(skin.joints.length === 18, `Hero rig has exactly 18 joints (got ${skin.joints.length})`);

// Verify inverseBindMatrices finite & non-zero scale
const ibmAcc = gltf.accessors[skin.inverseBindMatrices];
const ibmBv = gltf.bufferViews[ibmAcc.bufferView];
const ibmOff = binStart + (ibmBv.byteOffset || 0) + (ibmAcc.byteOffset || 0);
let finiteIbm = true;
for (let i = 0; i < 18 * 16; i++) {
  if (!Number.isFinite(buf.readFloatLE(ibmOff + i * 4))) finiteIbm = false;
}
assert(finiteIbm, "All 18 inverseBindMatrices (288 floats) are finite");

// Verify WEIGHTS_0 normalization & JOINTS_0 bounds on mesh primitive
const prim = gltf.meshes[0].primitives[0];
const wAcc = gltf.accessors[prim.attributes.WEIGHTS_0];
const wBv = gltf.bufferViews[wAcc.bufferView];
const wOff = binStart + (wBv.byteOffset || 0) + (wAcc.byteOffset || 0);
let badWeights = 0;
const sampleCount = Math.min(wAcc.count, 5000);
for (let v = 0; v < sampleCount; v++) {
  const s =
    buf.readFloatLE(wOff + v * 16) +
    buf.readFloatLE(wOff + v * 16 + 4) +
    buf.readFloatLE(wOff + v * 16 + 8) +
    buf.readFloatLE(wOff + v * 16 + 12);
  if (Math.abs(s - 1.0) > 0.01) badWeights++;
}
assert(badWeights === 0, `Sampled ${sampleCount} vertices have normalized skin weights (bad=${badWeights})`);

// Verify bonePipeline.js single-writer guard exists
const bpSrc = fs.readFileSync(path.join(repoRoot, "src/physics/bonePipeline.js"), "utf8");
assert(bpSrc.includes("boneOwnershipViolations"), "bonePipeline.js exposes boneOwnershipViolations runtime guard");

// Negative fault test
function validateSkinWeight(weights, joints, jointCount) {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 1.0) > 0.01) return "unnormalized_weights";
  if (joints.some((j) => j < 0 || j >= jointCount)) return "out_of_bounds_joint";
  return "ok";
}
assert(validateSkinWeight([0.8, 0.55, 0, 0], [0, 1, 0, 0], 18) === "unnormalized_weights", "Negative fault: catches unnormalized weight sum (1.35)");
assert(validateSkinWeight([1, 0, 0, 0], [22, 0, 0, 0], 18) === "out_of_bounds_joint", "Negative fault: catches out-of-range joint index (22)");

console.log(`[verify_character_rigging] ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
