import * as THREE from "three";
import { BOY_ANTHROPOMETRICS as B, ERGONOMIC_STANDARDS as S } from "../../../src/worldScaleConfig.js";
import {
  measureLegLengths,
  solveLegIk,
  alignFootToPitch,
  ankleTargetFromPivot,
  measureBoneStretchMm,
} from "../../../src/physics/legIk.js";
import { createChildStairWalker } from "../../../src/physics/childStairWalker.js";
import { createLocomotionController, FIXED_DT } from "../../../src/physics/locomotion.js";

let failures = 0;
function assert(cond, msg) {
  if (cond) {
    console.log("PASS:", msg);
  } else {
    console.error("FAIL:", msg);
    failures += 1;
  }
}

/**
 * Build a synthetic 85% Scheme C child 18-bone rig matching straw_hat_boy_rigged.glb
 * (thigh = 0.1382 m, shin = 0.1298 m, ankle = 0.0826 m, foot = 0.1957 m).
 */
function buildSyntheticChildRig() {
  const root = new THREE.Group();
  const pelvis = new THREE.Bone();
  pelvis.name = "Pelvis";
  pelvis.position.set(0, B.pelvisHeightM, 0);
  root.add(pelvis);

  const spine = new THREE.Bone();
  spine.name = "Spine";
  spine.position.set(0, 0.12, 0);
  pelvis.add(spine);

  const chest = new THREE.Bone();
  chest.name = "Chest";
  chest.position.set(0, 0.12, 0);
  spine.add(chest);

  const head = new THREE.Bone();
  head.name = "Head";
  head.position.set(0, 0.12, 0);
  chest.add(head);

  const bones = { Pelvis: pelvis, Spine: spine, Chest: chest, Head: head };

  for (const side of ["L", "R"]) {
    const sign = side === "L" ? 1 : -1;
    const thigh = new THREE.Bone();
    thigh.name = `Thigh${side}`;
    thigh.position.set(sign * B.hipJointSpanM * 0.5, 0, 0);
    pelvis.add(thigh);

    const shin = new THREE.Bone();
    shin.name = `Shin${side}`;
    shin.position.set(0, -B.thighLengthM, 0);
    thigh.add(shin);

    const foot = new THREE.Bone();
    foot.name = `Foot${side}`;
    foot.position.set(0, -B.shinLengthM, 0);
    shin.add(foot);

    const upperArm = new THREE.Bone();
    upperArm.name = `UpperArm${side}`;
    upperArm.position.set(sign * B.shoulderJointSpanM * 0.5, 0.08, 0);
    chest.add(upperArm);

    const forearm = new THREE.Bone();
    forearm.name = `Forearm${side}`;
    forearm.position.set(0, -B.upperArmLengthM, 0);
    upperArm.add(forearm);

    const hand = new THREE.Bone();
    hand.name = `Hand${side}`;
    hand.position.set(0, -B.forearmLengthM, 0);
    forearm.add(hand);

    bones[`Thigh${side}`] = thigh;
    bones[`Shin${side}`] = shin;
    bones[`Foot${side}`] = foot;
    bones[`UpperArm${side}`] = upperArm;
    bones[`Forearm${side}`] = forearm;
    bones[`Hand${side}`] = hand;
  }

  root.updateMatrixWorld(true);

  // Virtual sole anchors in Foot local space (heel, ball, toe)
  const localAnchors = {
    heel: new THREE.Vector3(0, -B.ankleHeightM, -0.045),
    ball: new THREE.Vector3(0, -B.ankleHeightM, +0.055),
    toe:  new THREE.Vector3(0, -B.ankleHeightM, +0.115),
  };
  const localNormal = new THREE.Vector3(0, 1, 0);

  const bodyProxies = {
    update() { root.updateMatrixWorld(true); },
    getSoleAnchors() {
      root.updateMatrixWorld(true);
      const out = {};
      for (const side of ["L", "R"]) {
        const f = bones[`Foot${side}`];
        for (const k of ["heel", "ball", "toe"]) {
          out[`${k}${side}`] = localAnchors[k].clone().applyMatrix4(f.matrixWorld);
        }
      }
      return out;
    },
    getSoleNormals() {
      root.updateMatrixWorld(true);
      const out = {};
      for (const side of ["L", "R"]) {
        const q = new THREE.Quaternion();
        bones[`Foot${side}`].getWorldQuaternion(q);
        out[side] = localNormal.clone().applyQuaternion(q).normalize();
      }
      return out;
    },
  };

  return { root, bones, bodyProxies };
}

console.log("=== [verify_leg_ik] 1. Analytical 2-Bone IK & 3-Rocker Virtual Sole Anchors ===");
const { root, bones, bodyProxies } = buildSyntheticChildRig();
const bindLengths = {
  L: measureLegLengths(bones, "L"),
  R: measureLegLengths(bones, "R"),
};

let maxStretch = 0;
let minKneeFlex = 180;
let maxKneeFlex = 0;
let kneeHyperextensions = 0;

const testTargets = [
  { z: +0.10, y: 0.00, pitchDeg: +15, pivot: "heel" },
  { z:  0.00, y: 0.00, pitchDeg:   0, pivot: "ball" },
  { z: -0.09, y: 0.00, pitchDeg: -18, pivot: "ball" },
  { z: +0.05, y: 0.05, pitchDeg:  +8, pivot: "ball" },
];

for (const t of testTargets) {
  for (const side of ["L", "R"]) {
    const sign = side === "L" ? 1 : -1;
    const target = new THREE.Vector3(sign * 0.08, t.y, t.z);
    const pitchRad = THREE.MathUtils.degToRad(t.pitchDeg);
    alignFootToPitch(bones, side, 0, pitchRad, bodyProxies);
    const ankle = ankleTargetFromPivot(target, bones, side, bodyProxies, t.pivot);
    const res = solveLegIk(bones, side, ankle, 0, bindLengths[side]);
    alignFootToPitch(bones, side, 0, pitchRad, bodyProxies);
    bodyProxies.update();

    if (res.kneeFlexDeg < 1.5 || res.kneeFlexDeg > 146) kneeHyperextensions += 1;
    if (res.kneeFlexDeg < minKneeFlex) minKneeFlex = res.kneeFlexDeg;
    if (res.kneeFlexDeg > maxKneeFlex) maxKneeFlex = res.kneeFlexDeg;

    const st = measureBoneStretchMm(bones, bindLengths);
    if (st.maxStretchMm > maxStretch) maxStretch = st.maxStretchMm;

    // Verify 3-rocker pitch direction (heel-strike => toe higher than heel; push-off => heel higher than toe)
    const anchors = bodyProxies.getSoleAnchors();
    if (t.pitchDeg > 10) {
      assert(anchors[`toe${side}`].y > anchors[`heel${side}`].y + 0.015, `${side} heel-strike dorsiflexion lifts toe above heel`);
    } else if (t.pitchDeg < -10) {
      assert(anchors[`heel${side}`].y > anchors[`toe${side}`].y + 0.015, `${side} push-off plantarflexion lifts heel above toe`);
    }
  }
}

assert(maxStretch <= 0.05, `maxBoneStretchMm = ${maxStretch.toFixed(4)} mm (must be <= 0.05 mm)`);
assert(kneeHyperextensions === 0, `kneeHyperextensions = ${kneeHyperextensions} (min=${minKneeFlex.toFixed(1)} deg, max=${maxKneeFlex.toFixed(1)} deg)`);

console.log("\n=== [verify_leg_ik] 2. Continuous 15-Step Child Stair Ascent & Descent IK ===");
const stairWalker = createChildStairWalker();
let maxStairStretch = 0;
let minRiserClearance = 999;

// Ascend all 15 steps (z = +0.55 down to -4.15) and descend back
const zsAsc = Array.from({ length: 30 }, (_, i) => S.stairs.startZ - 0.05 - (i / 29) * (S.stairs.startZ - S.stairs.endZ - 0.1));
const zsDesc = zsAsc.slice().reverse();

for (const [dir, zs] of [["ascending", zsAsc], ["descending", zsDesc]]) {
  for (const z of zs) {
    const yaw = dir === "ascending" ? Math.PI : 0;
    const info = stairWalker.update(new THREE.Vector3(0.15, 1.0, z), yaw, FIXED_DT, true, 1.2);
    root.position.set(0.15, info.recommendedY, z);
    root.rotation.set(0, yaw, 0);
    root.updateMatrixWorld(true);
    stairWalker.applyStairPose(bones, 0.5, true, bodyProxies);
    const d = stairWalker.getDiagnostics();
    if (d.boneStretchMm > maxStairStretch) maxStairStretch = d.boneStretchMm;
    if (d.riserClearanceMm < minRiserClearance) minRiserClearance = d.riserClearanceMm;
  }
}
const stairDiag = stairWalker.getDiagnostics();
assert(stairDiag.ikActive === true, "childStairWalker uses real 2-bone Foot IK (ikActive === true)");
assert(stairDiag.riserClipCount === 0, `Stair riserClipCount = ${stairDiag.riserClipCount} (min clearance = ${minRiserClearance.toFixed(1)} mm)`);
assert(maxStairStretch <= 0.05, `Stair maxBoneStretchMm = ${maxStairStretch.toFixed(4)} mm (0 bone stretch)`);
assert(stairDiag.railingPhysicallyReachableWithoutStretch === false, "Adult 0.95 m railing honestly flagged out-of-reach without stretch");

console.log("\n=== [verify_leg_ik] 3. Fixed 1/60 s Timestep Determinism (30 Hz vs 60 Hz vs 120 Hz) ===");
function runSimAtHz(hz, durationS = 2.0) {
  const rig = buildSyntheticChildRig();
  const loco = createLocomotionController({
    getBoy: () => rig.root,
    getBones: () => rig.bones,
    getBodyProxies: () => rig.bodyProxies,
    getGroundY: () => 0,
  });
  loco.syncFromExternal(new THREE.Vector3(0, 0, 0), 0);
  const dt = 1 / hz;
  const frames = Math.round(durationS * hz);
  for (let i = 0; i < frames; i++) {
    // Walk forward for 1.2s, turn right for 0.5s, decelerate to stop for 0.3s
    const t = i * dt;
    const intent = t < 1.2
      ? { wantMove: true, dirX: 0, dirZ: 1, maxSpeed: 1.83 }
      : t < 1.7
        ? { wantMove: true, dirX: 1, dirZ: 0.4, maxSpeed: 1.83 }
        : { wantMove: false, dirX: 0, dirZ: 0, maxSpeed: 1.83 };
    loco.update(dt, intent);
    loco.applyPose();
  }
  return { pos: loco.getSimPos().clone(), diag: loco.getDiagnostics() };
}

const r30 = runSimAtHz(30);
const r60 = runSimAtHz(60);
const r120 = runSimAtHz(120);
const delta30_60 = r30.pos.distanceTo(r60.pos) * 1000;
const delta120_60 = r120.pos.distanceTo(r60.pos) * 1000;
const maxHzDelta = Math.max(delta30_60, delta120_60);

assert(maxHzDelta <= 1.0, `30/60/120 Hz endpoint delta = ${maxHzDelta.toFixed(4)} mm (30vs60=${delta30_60.toFixed(4)} mm, 120vs60=${delta120_60.toFixed(4)} mm, must be <= 1.0 mm)`);
assert(r60.diag.maxBoneStretchMm <= 0.05, `60 Hz L1 gait maxBoneStretchMm = ${r60.diag.maxBoneStretchMm} mm`);
assert(r60.diag.maxStanceSlipMm <= 8.0, `60 Hz L1 gait maxStanceSlipMm = ${r60.diag.maxStanceSlipMm} mm (p95=${r60.diag.p95StanceSlipMm} mm, must be <= 8.0 mm)`);

console.log(`\n[verify_leg_ik] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
