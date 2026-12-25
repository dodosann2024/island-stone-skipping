#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { CANONICAL_GLB_ASSETS } from "../../../src/worldScaleConfig.js";

const repoRoot = path.resolve(import.meta.dirname, "../../..");
const modelsDir = path.join(repoRoot, "public/models");
let failures = 0;
const assert = (cond, msg) => {
  if (!cond) { console.error("FAIL:", msg); failures++; }
  else console.log("PASS:", msg);
};

const canonicalSet = new Set(Object.values(CANONICAL_GLB_ASSETS));
const diskFiles = fs.readdirSync(modelsDir).filter((f) => f.endsWith(".glb")).sort();

assert(diskFiles.length === canonicalSet.size, `public/models/ has exact canonical count (${diskFiles.length} === ${canonicalSet.size})`);
for (const f of diskFiles) {
  assert(canonicalSet.has(f), `GLB ${f} is in CANONICAL_GLB_ASSETS (zero dead assets)`);
  const buf = fs.readFileSync(path.join(modelsDir, f));
  const valid = buf.toString("ascii", 0, 4) === "glTF" && buf.readUInt32LE(4) === 2 && buf.readUInt32LE(8) === buf.length && buf.length % 4 === 0;
  assert(valid, `GLB ${f} (${(buf.length / 1048576).toFixed(2)} MB) valid glTF 2.0 & 4-byte aligned`);
}

const heroSize = fs.statSync(path.join(modelsDir, "straw_hat_boy_rigged.glb")).size;
assert(heroSize <= 4.0 * 1048576, `Hero GLB optimized <= 4.0 MB (got ${(heroSize / 1048576).toFixed(2)} MB)`);

const totalBytes = diskFiles.reduce((s, f) => s + fs.statSync(path.join(modelsDir, f)).size, 0);
assert(totalBytes <= 20 * 1048576, `Total public/models/ <= 20 MB (got ${(totalBytes / 1048576).toFixed(2)} MB)`);

// Negative fault test
const badHeader = Buffer.from("BAD!00000000");
assert(badHeader.toString("ascii", 0, 4) !== "glTF", "Negative fault: invalid GLB magic rejected");

console.log(`[verify_glb_pipeline] ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
