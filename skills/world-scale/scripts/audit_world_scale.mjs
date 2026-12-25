#!/usr/bin/env node
/**
 * Stage 1 Verification Script — World Scale (Scheme C: Normal Adult World + 85% Child)
 * Verifies locked Scheme C constants and inspects all public/models/*.glb bounding boxes.
 */
import fs from "node:fs";
import path from "node:path";
import {
  ADULT_REFERENCE_HEIGHT_M,
  BOY_SCALE_FACTOR,
  BOY_SCALE,
  BOY_ANTHROPOMETRICS,
  CABIN_SCHEMES,
  ERGONOMIC_STANDARDS,
} from "../../../src/worldScaleConfig.js";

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

// 1. Verify Scheme C locked constants
assert(ADULT_REFERENCE_HEIGHT_M === 1.75, `ADULT_REFERENCE_HEIGHT_M === 1.75 m (got ${ADULT_REFERENCE_HEIGHT_M})`);
assert(BOY_SCALE_FACTOR === 0.85, `BOY_SCALE_FACTOR === 0.85 (got ${BOY_SCALE_FACTOR})`);
assert(Math.abs(BOY_SCALE - 1.1475) < 1e-6, `BOY_SCALE === 1.1475 (got ${BOY_SCALE})`);
assert(
  Math.abs(BOY_ANTHROPOMETRICS.totalHeightWithHatM - 1.1244) < 0.002,
  `Child height with hat === 1.1244 m (got ${BOY_ANTHROPOMETRICS.totalHeightWithHatM})`
);
assert(
  Math.abs(BOY_ANTHROPOMETRICS.totalHeightWithoutHatCrownM - 0.986) < 0.002,
  `Child height without hat === 0.9860 m (got ${BOY_ANTHROPOMETRICS.totalHeightWithoutHatCrownM})`
);

const cabin = CABIN_SCHEMES.adultHuman;
assert(
  cabin.interiorWidthM === 5.2 && cabin.interiorDepthM === 4.0 && cabin.interiorCeilingHeightM === 2.6,
  `Cabin interior locked at 5.20 x 4.00 x 2.60 m (got ${cabin.interiorWidthM} x ${cabin.interiorDepthM} x ${cabin.interiorCeilingHeightM})`
);
assert(
  ERGONOMIC_STANDARDS.bed.frameLengthM === 1.95 && ERGONOMIC_STANDARDS.bed.frameWidthM === 1.0,
  `Adult single bed locked at 1.95 x 1.00 m`
);
assert(ERGONOMIC_STANDARDS.chair.seatHeightM === 0.44, `Adult chair seat height locked at 0.44 m`);
assert(ERGONOMIC_STANDARDS.bench.seatHeightM === 0.44, `Adult bench seat height locked at 0.44 m`);
assert(ERGONOMIC_STANDARDS.loungeChair.overallLengthM === 1.92, `Adult lounge chair length locked at 1.92 m`);
assert(ERGONOMIC_STANDARDS.stairs.targetRiserHeightM === 0.154, `Adult stair riser height locked at 0.154 m`);
assert(ERGONOMIC_STANDARDS.railing.handrailHeightM === 0.95, `Adult safety railing locked at 0.95 m`);

// 2. Inspect all GLB bounding boxes & detect unreferenced assets
const modelsDir = path.join(repoRoot, "public/models");
const glbs = fs.readdirSync(modelsDir).filter((f) => f.endsWith(".glb")).sort();
assert(glbs.length >= 10, `Found ${glbs.length} GLB assets in public/models/`);

const srcTexts = [];
(function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (ent.name.endsWith(".js")) srcTexts.push(fs.readFileSync(p, "utf8"));
  }
})(path.join(repoRoot, "src"));
const joinedSrc = srcTexts.join("\n");

const unusedGlbs = [];
for (const g of glbs) {
  const buf = fs.readFileSync(path.join(modelsDir, g));
  const magic = buf.toString("ascii", 0, 4);
  assert(magic === "glTF", `${g} has valid glTF binary header`);
  const jsonLen = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString("utf8"));
  let min = [Infinity, Infinity, Infinity];
  let max = [-Infinity, -Infinity, -Infinity];
  for (const m of gltf.meshes || []) {
    for (const prim of m.primitives || []) {
      const pos = gltf.accessors?.[prim.attributes?.POSITION];
      if (pos?.min && pos?.max) {
        for (let i = 0; i < 3; i++) {
          min[i] = Math.min(min[i], pos.min[i]);
          max[i] = Math.max(max[i], pos.max[i]);
        }
      }
    }
  }
  const dims = [0, 1, 2].map((i) => +(max[i] - min[i]).toFixed(3));
  if (!joinedSrc.includes(g)) unusedGlbs.push(g);
  console.log(`  GLB ${g.padEnd(26)} rawBBox=[${dims.join(" x ")}] m`);
}

console.log(`INFO: Unreferenced GLB assets flagged for cleanup (DEF-021): ${unusedGlbs.join(", ") || "none"}`);
console.log(`\n[audit_world_scale] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
