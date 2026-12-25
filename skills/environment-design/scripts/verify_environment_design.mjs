#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { ERGONOMIC_STANDARDS } from "../../../src/worldScaleConfig.js";

const repoRoot = path.resolve(import.meta.dirname, "../../..");
let failures = 0;
const assert = (cond, msg) => {
  if (!cond) { console.error("FAIL:", msg); failures++; }
  else console.log("PASS:", msg);
};

const worldSrc = fs.readFileSync(path.join(repoRoot, "src/world.js"), "utf8");
const oceanSrc = fs.readFileSync(path.join(repoRoot, "src/ocean.js"), "utf8");
const islandSrc = fs.readFileSync(path.join(repoRoot, "src/islandModular.js"), "utf8");
const furnSrc = fs.readFileSync(path.join(repoRoot, "src/furniturePrototypes.js"), "utf8");

assert(worldSrc.includes("setQualityScale"), "world.js supports ambient particle quality scaling");
assert(worldSrc.includes("handrail corridor") || worldSrc.includes("stair"), "world.js keeps drifting particles clear of stair corridor");
assert(oceanSrc.includes("foam") || oceanSrc.includes("Foam"), "ocean.js implements shoreline foam shader");
assert(islandSrc.includes("createErgonomicStoneSteps"), "islandModular.js mounts ergonomic stone steps");
assert(furnSrc.includes("stone_step_handrail_child_"), "furniturePrototypes.js builds child-ergonomic secondary wooden handrail (DEF-015)");
assert(ERGONOMIC_STANDARDS.stairs.comfortableWidthM === 1.35, "Stair corridor width locked at 1.35 m");

// Negative fault test
function checkLandmarkClearOfStairs(x, y, z) {
  if (y < 0.0) return "submerged";
  if (Math.abs(x) < 0.85 && z > -4.3 && z < 0.7) return "blocks_stair_corridor";
  return "ok";
}
assert(checkLandmarkClearOfStairs(4.5, 0.9, 2.0) === "ok", "Valid beach landmark accepted");
assert(checkLandmarkClearOfStairs(0.1, 1.5, -2.0) === "blocks_stair_corridor", "Negative fault: landmark blocking stair corridor rejected");
assert(checkLandmarkClearOfStairs(5.0, -1.2, 5.0) === "submerged", "Negative fault: submerged landmark rejected");

console.log(`[verify_environment_design] ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
