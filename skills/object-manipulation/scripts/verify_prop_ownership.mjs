import * as THREE from "three";
import { createChildAccessories, MAX_ALLOWED_FRAME_JUMP_MM } from "../../../src/physics/childAccessories.js";

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    process.exit(1);
  }
  console.log("PASS:", msg);
}

const scene = new THREE.Scene();
const boy = new THREE.Group();
boy.position.set(-1.3, 48.06, -0.4);
scene.add(boy);

function mkBone(name, x, y, z) {
  const b = new THREE.Bone();
  b.name = name;
  b.position.set(x, y, z);
  boy.add(b);
  return b;
}

const bones = {
  Head: mkBone("Head", 0, 0.88, 0),
  Spine1: mkBone("Spine", 0, 0.52, 0),
  UpperArmL: mkBone("UpperArm.L", 0.14, 0.72, 0),
  ForearmL: mkBone("Forearm.L", 0.22, 0.54, 0),
  UpperArmR: mkBone("UpperArm.R", -0.14, 0.72, 0),
  ForearmR: mkBone("Forearm.R", -0.22, 0.54, 0),
  FootL: mkBone("Foot.L", 0.09, 0.05, 0),
  FootR: mkBone("Foot.R", -0.09, 0.05, 0),
};
boy.updateMatrixWorld(true);

const bedside = {
  hatPos: new THREE.Vector3(-0.78, 48.56, -1.05),
  hatYaw: 0.35,
  shoeLPos: new THREE.Vector3(-0.95, 48.06, -0.46),
  shoeRPos: new THREE.Vector3(-0.95, 48.06, -0.31),
  shoeYaw: Math.PI * 0.5,
};

const acc = createChildAccessories({
  scene,
  getBoy: () => boy,
  getBones: () => bones,
});
acc.ensureInit();
acc.resetDiagnostics();

// 1. Run sleep sequence at 60 Hz
acc.startSleepSequence(bedside);
let guard = 0;
let sawHatInHand = false;
let sawShoeLInHand = false;
let sawShoeRInHand = false;
while (acc.isSequenceActive() && guard++ < 600) {
  acc.update(1 / 60);
  acc.applyReachOverlay(bones);
  const d = acc.getAccessoryDiagnostics();
  if (d.ownership.hat === "in_hand_R") sawHatInHand = true;
  if (d.ownership.shoeL === "in_hand_L") sawShoeLInHand = true;
  if (d.ownership.shoeR === "in_hand_R") sawShoeRInHand = true;
}

const sleepDiag = acc.getAccessoryDiagnostics();
assert(sawHatInHand, "Sleep sequence held hat in right hand (in_hand_R)");
assert(sawShoeLInHand && sawShoeRInHand, "Sleep sequence held both shoes in hands (in_hand_L / in_hand_R)");
assert(
  sleepDiag.ownership.hat === "placed_bedside" &&
  sleepDiag.ownership.shoeL === "placed_bedside" &&
  sleepDiag.ownership.shoeR === "placed_bedside",
  "All 3 props ended in placed_bedside state"
);
for (const phase of ["reach_hat", "remove_and_place_hat", "remove_shoes", "climb_and_lie"]) {
  assert(sleepDiag.sequencePhasesCompleted.includes(phase), `Sleep phase completed: ${phase}`);
}
assert(
  sleepDiag.maxFrameJumpMm <= MAX_ALLOWED_FRAME_JUMP_MM && sleepDiag.teleportCount === 0,
  `Sleep sequence zero-teleport verified (maxFrameJumpMm=${sleepDiag.maxFrameJumpMm} mm <= ${MAX_ALLOWED_FRAME_JUMP_MM} mm, teleports=${sleepDiag.teleportCount})`
);

// 2. Run wake-up reverse sequence at 60 Hz
acc.startWakeSequence(bedside);
guard = 0;
while (acc.isSequenceActive() && guard++ < 600) {
  acc.update(1 / 60);
  acc.applyReachOverlay(bones);
}

const wakeDiag = acc.getAccessoryDiagnostics();
assert(
  wakeDiag.ownership.hat === "worn" &&
  wakeDiag.ownership.shoeL === "worn" &&
  wakeDiag.ownership.shoeR === "worn",
  "Wake sequence restored all 3 props to worn state"
);
for (const phase of ["wake_sit_up", "put_on_shoes", "put_on_hat", "wake_stand"]) {
  assert(wakeDiag.sequencePhasesCompleted.includes(phase), `Wake phase completed: ${phase}`);
}
assert(wakeDiag.handOwnedTransitions >= 6, `Total hand-owned transitions = ${wakeDiag.handOwnedTransitions} (>= 6)`);
assert(
  wakeDiag.maxFrameJumpMm <= MAX_ALLOWED_FRAME_JUMP_MM && wakeDiag.teleportCount === 0,
  `Full sleep+wake cycle zero-teleport verified (maxFrameJumpMm=${wakeDiag.maxFrameJumpMm} mm <= ${MAX_ALLOWED_FRAME_JUMP_MM} mm)`
);

console.log("\n[verify_prop_ownership] Summary: ALL PASSED");
