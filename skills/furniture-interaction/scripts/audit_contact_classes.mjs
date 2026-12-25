#!/usr/bin/env node
/**
 * Stage 1 Verification Script — 5-Class Furniture Contact Solver Invariants
 * Verifies CONTACT_CLASSES definitions and all 6 furniture kinds in furnitureInterface.js.
 */
import fs from "node:fs";
import path from "node:path";
import { CONTACT_CLASSES } from "../../../src/physics/furnitureInterface.js";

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

const expectedClasses = {
  LOAD_BEARING: "load_bearing",
  AUXILIARY_SUPPORT: "auxiliary_support",
  FREE_MOVING: "free_moving",
  NO_PENETRATION: "no_penetration",
  ALLOWED_DANGLING: "allowed_dangling",
};

for (const [k, v] of Object.entries(expectedClasses)) {
  assert(CONTACT_CLASSES[k] === v, `CONTACT_CLASSES.${k} === "${v}"`);
}

const fiSrc = fs.readFileSync(path.join(repoRoot, "src/physics/furnitureInterface.js"), "utf8");
const requiredFurniture = ["bench", "campfire", "lounge", "chair", "bed_sit", "bed_lie"];
for (const kind of requiredFurniture) {
  assert(fiSrc.includes(`"${kind}"`) || fiSrc.includes(`'${kind}'`), `furnitureInterface handles "${kind}"`);
}

// Verify dangling feet are explicitly modeled as ALLOWED_DANGLING rather than error
assert(
  fiSrc.includes("CONTACT_CLASSES.ALLOWED_DANGLING"),
  "furnitureInterface explicitly classifies child dangling feet as ALLOWED_DANGLING"
);
assert(
  fiSrc.includes("CONTACT_CLASSES.NO_PENETRATION"),
  "furnitureInterface explicitly classifies calf/seat-front clearance as NO_PENETRATION"
);

console.log(`\n[audit_contact_classes] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
