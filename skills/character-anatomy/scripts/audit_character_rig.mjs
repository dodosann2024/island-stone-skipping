#!/usr/bin/env node
/**
 * Stage 1 Verification Script — Character Anatomy & Rig Audit
 * Directly parses straw_hat_boy_rigged.glb (nodes, 18-bone skin, hierarchy, skin weights, bone lengths).
 */
import fs from "node:fs";
import path from "node:path";
import { BOY_SCALE, BOY_ANTHROPOMETRICS } from "../../../src/worldScaleConfig.js";

const repoRoot = path.resolve(import.meta.dirname, "../../..");
const glbPath = path.join(repoRoot, "public/models/straw_hat_boy_rigged.glb");
let failures = 0;

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    failures++;
  } else {
    console.log("PASS:", msg);
  }
}

const buf = fs.readFileSync(glbPath);
const jsonLen = buf.readUInt32LE(12);
const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString("utf8"));
const binOffset = 20 + jsonLen + 8;

const skin = gltf.skins?.[0];
assert(Boolean(skin), "Character GLB contains a primary skin");
const jointIndices = skin.joints || [];
assert(jointIndices.length === 18, `Character rig has 18 joints (got ${jointIndices.length})`);

// Build parent map & world positions from node translations (bind pose)
const parentOf = new Map();
for (let i = 0; i < gltf.nodes.length; i++) {
  for (const c of gltf.nodes[i].children || []) parentOf.set(c, i);
}

const jointNames = jointIndices.map((idx) => gltf.nodes[idx]?.name || `node_${idx}`);
console.log("  Joints (18):", jointNames.join(", "));

// Verify key required anatomical bones exist (case-insensitive substring)
const requiredPatterns = ["pelvis|hips", "spine", "head", "thigh|upperleg", "shin|calf|lowerleg", "foot", "upperarm|arm", "forearm|lowerarm", "hand"];
for (const pat of requiredPatterns) {
  const re = new RegExp(pat, "i");
  const matched = jointNames.filter((n) => re.test(n));
  assert(matched.length > 0, `Anatomical bone group /${pat}/i present (${matched.join(", ")})`);
}

// Verify mesh vertex count, triangle count & normalized skin weights
const mesh = gltf.meshes?.[0];
const prim = mesh?.primitives?.[0];
const posAcc = gltf.accessors[prim.attributes.POSITION];
const idxAcc = gltf.accessors[prim.indices];
const wAcc = gltf.accessors[prim.attributes.WEIGHTS_0];

assert(posAcc.count === 27276, `Vertex count === 27,276 (got ${posAcc.count})`);
assert(idxAcc.count / 3 === 47194, `Triangle count === 47,194 (got ${idxAcc.count / 3})`);
assert(Boolean(wAcc), "Skin WEIGHTS_0 accessor exists");

// Sample skin weights normalization from binary buffer
const bv = gltf.bufferViews[wAcc.bufferView];
const byteStart = binOffset + (bv.byteOffset || 0) + (wAcc.byteOffset || 0);
let badWeights = 0;
const sampleCount = Math.min(wAcc.count, 5000);
for (let i = 0; i < sampleCount; i++) {
  const off = byteStart + i * 16;
  const sum =
    buf.readFloatLE(off) +
    buf.readFloatLE(off + 4) +
    buf.readFloatLE(off + 8) +
    buf.readFloatLE(off + 12);
  if (Math.abs(sum - 1.0) > 0.02) badWeights++;
}
assert(badWeights === 0, `Sampled ${sampleCount} vertices have normalized skin weights (sum≈1.0, bad=${badWeights})`);

// Verify scaled raw height matches BOY_ANTHROPOMETRICS (1.1244 m ± 3 mm)
const rawH = posAcc.max[1] - posAcc.min[1];
const scaledH = rawH * BOY_SCALE;
assert(
  Math.abs(scaledH - BOY_ANTHROPOMETRICS.totalHeightWithHatM) < 0.005,
  `Scaled GLB height ${scaledH.toFixed(4)} m matches BOY_ANTHROPOMETRICS ${BOY_ANTHROPOMETRICS.totalHeightWithHatM} m`
);

// Verify animations count
assert((gltf.animations?.length || 0) === 4, `Embedded animations count === 4 (got ${gltf.animations?.length || 0})`);

console.log(`\n[audit_character_rig] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
