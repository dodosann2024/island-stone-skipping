import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";
import { GameAudio } from "../../../src/audio.js";
import { createLocomotionController } from "../../../src/physics/locomotion.js";
import { createChildStairWalker } from "../../../src/physics/childStairWalker.js";

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    process.exit(1);
  }
  console.log("PASS:", msg);
}

// 1. Static guard: zero blind stepTimer in src/roam.js
const roamPath = path.resolve("src/roam.js");
const roamText = fs.readFileSync(roamPath, "utf8");
assert(!/\bstepTimer\b/.test(roamText), "src/roam.js has zero blind stepTimer references");

// 2. Test GameAudio with real locomotion & stair walker contact callbacks
const audio = new GameAudio();
audio.enabled = false; // headless Node: verify event routing & diagnostics without browser AudioContext

let activeMaterial = "sand";
const boyPos = new THREE.Vector3(0, 0.2, 6.0);
const loco = createLocomotionController({
  getBoy: () => null,
  getBones: () => ({}),
  getGroundY: () => 0.2,
  tryMovePos: (nx, nz) => {
    boyPos.set(nx, 0.2, nz);
    return boyPos;
  },
  getSurfaceMaterial: () => activeMaterial,
  onFootStrike: (ev) => audio.onFootStrike(ev),
});
loco.syncFromExternal(boyPos, 0);

// Idle must emit 0 footsteps
for (let i = 0; i < 120; i++) {
  loco.update(1 / 60, { wantMove: false, dirX: 0, dirZ: 0, maxSpeed: 1.83 });
}
assert(audio.getAudioDiagnostics().totalFootStrikes === 0, "Standing idle emits 0 foot strikes");

// Walk across 4 flat surfaces: sand, pier_wood, cabin_wood, cabin_rug
for (const mat of ["sand", "pier_wood", "cabin_wood", "cabin_rug"]) {
  activeMaterial = mat;
  for (let i = 0; i < 90; i++) {
    loco.update(1 / 60, { wantMove: true, dirX: 0, dirZ: 1, maxSpeed: 1.83 });
  }
}

// Climb stone stairs to trigger real tread touchdown stone_step strikes
const stairWalker = createChildStairWalker({
  onFootStrike: (ev) => audio.onFootStrike(ev),
});
for (let i = 0; i < 20; i++) {
  const z = 0.55 - (i / 19) * 4.65;
  stairWalker.update(new THREE.Vector3(0.32, 0.85 + i * 0.11, z), Math.PI, 1 / 60, true, 0.9);
}

// Trigger soft fabric rustle
audio.playFabricRustle(0.8);

const diag = audio.getAudioDiagnostics();
assert(diag.timerDrivenDisabled === true, "Audio diagnostics reports timerDrivenDisabled === true");
assert(diag.totalFootStrikes >= 10, `Total real contact foot strikes = ${diag.totalFootStrikes} (>= 10)`);
for (const mat of ["sand", "pier_wood", "stone_step", "cabin_wood", "cabin_rug"]) {
  assert(
    diag.strikesByMaterial[mat] > 0,
    `Surface '${mat}' recorded ${diag.strikesByMaterial[mat]} real contact foot strikes`
  );
}
assert(diag.fabricRustles >= 1, `Soft fabric rustle events recorded = ${diag.fabricRustles}`);

console.log("\n[verify_contact_audio] Summary: ALL PASSED");
