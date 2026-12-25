import * as THREE from "three";
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from "three-mesh-bvh";
import { CABIN_INTERIOR_ORIGIN } from "../../../src/cabinInterior.js";
import { CABIN_LAYOUT, ERGONOMIC_STANDARDS } from "../../../src/worldScaleConfig.js";
import { createCameraController } from "../../../src/physics/cameraController.js";

if (!THREE.BufferGeometry.prototype.computeBoundsTree) {
  THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
  THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;
}
THREE.Mesh.prototype.raycast = acceleratedRaycast;

let failures = 0;
function assert(cond, msg) {
  if (cond) console.log("PASS:", msg);
  else {
    console.error("FAIL:", msg);
    failures += 1;
  }
}

// Build a BVH-accelerated Scheme C cabin interior box (5.20 x 4.00 x 2.60 m) at CABIN_INTERIOR_ORIGIN
const cabinGroup = new THREE.Group();
const o = CABIN_INTERIOR_ORIGIN;
const L = CABIN_LAYOUT;
const H = ERGONOMIC_STANDARDS.cabin.interiorCeilingHeightM;

function addWall(name, w, h, d, x, y, z) {
  const geo = new THREE.BoxGeometry(w, h, d);
  geo.computeBoundsTree();
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial());
  mesh.name = name;
  mesh.position.set(o.x + x, o.y + y, o.z + z);
  mesh.updateMatrixWorld(true);
  cabinGroup.add(mesh);
}

addWall("cabin_wall_n", L.halfW * 2, H, 0.12, 0, H * 0.5, -L.halfD);
addWall("cabin_wall_s", L.halfW * 2, H, 0.12, 0, H * 0.5, +L.halfD);
addWall("cabin_wall_w", 0.12, H, L.halfD * 2, -L.halfW, H * 0.5, 0);
addWall("cabin_wall_e", 0.12, H, L.halfD * 2, +L.halfW, H * 0.5, 0);
addWall("cabin_ceiling", L.halfW * 2, 0.12, L.halfD * 2, 0, H, 0);
cabinGroup.updateMatrixWorld(true);

// Build an outdoor obstacle wall at z = -2.0
const outdoorGroup = new THREE.Group();
const outGeo = new THREE.BoxGeometry(6, 4, 0.3);
outGeo.computeBoundsTree();
const outWall = new THREE.Mesh(outGeo, new THREE.MeshBasicMaterial());
outWall.name = "cabin_exterior_wall";
outWall.position.set(0, 2, -2.0);
outWall.updateMatrixWorld(true);
outdoorGroup.add(outWall);

const segRay = new THREE.Raycaster();
const mockContactWorld = {
  getBvhStats: () => ({ enabled: true, meshCount: 6 }),
  getCameraObstacleRoots: (inside) => (inside ? [cabinGroup] : [outdoorGroup]),
  sampleTerrainMesh: () => ({ y: 0 }),
  raycastSegment(origin, dir, maxDist, roots, skip) {
    segRay.set(origin, dir);
    segRay.near = 0.02;
    segRay.far = maxDist;
    segRay.firstHitOnly = !skip;
    const hits = segRay.intersectObjects(roots, true);
    for (const h of hits) {
      if (!h.object.isMesh || !h.object.visible) continue;
      if (skip && skip(h.object)) continue;
      return { distance: h.distance, point: h.point.clone(), object: h.object };
    }
    return null;
  },
};

const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 100);
const controls = { target: new THREE.Vector3() };
const camCtrl = createCameraController({
  camera,
  controls,
  getContactWorld: () => mockContactWorld,
});

console.log("=== [verify_camera_collision] 1. Indoor 360-deg Orbit Sweep (72 angles, 4.5 m desired) ===");
const pivot = new THREE.Vector3(o.x + 0.3, o.y + 0.9, o.z + 0.2);
let outsideBoxViolations = 0;
let occludedCount = 0;

const t0 = performance.now();
for (let i = 0; i < 72; i++) {
  const ang = (i / 72) * Math.PI * 2;
  const desired = new THREE.Vector3(
    pivot.x + Math.sin(ang) * 4.5,
    pivot.y + 0.8,
    pivot.z + Math.cos(ang) * 4.5
  );
  const resolved = camCtrl.resolvePosition(pivot, desired, true, 1 / 60);
  if (
    resolved.x < o.x - L.halfW + 0.15 ||
    resolved.x > o.x + L.halfW - 0.15 ||
    resolved.z < o.z - L.halfD + 0.15 ||
    resolved.z > o.z + L.halfD - 0.15 ||
    resolved.y > o.y + H - 0.15
  ) {
    outsideBoxViolations += 1;
  }
  if (camCtrl.getCameraDiagnostics().occluded) occludedCount += 1;
}
const sweepMs = performance.now() - t0;
const avgPerFrameMs = sweepMs / 72;

const diag = camCtrl.getCameraDiagnostics();
assert(diag.wallClipCount === 0, `Indoor wallClipCount = ${diag.wallClipCount} (must be 0)`);
assert(outsideBoxViolations === 0, `Indoor margin violations = ${outsideBoxViolations} / 72 angles`);
assert(occludedCount === 72, `All 72 out-of-bounds desired positions detected & pulled in (${occludedCount}/72)`);
assert(avgPerFrameMs < 1.0, `BVH 5-ray camera query = ${avgPerFrameMs.toFixed(4)} ms/frame (< 1.0 ms budget)`);

console.log("\n=== [verify_camera_collision] 2. Outdoor Wall Occlusion & Asymmetric Damping ===");
const outPivot = new THREE.Vector3(0, 1.0, 0);
const blockedDesired = new THREE.Vector3(0, 1.5, -5.0); // crosses wall at z=-2.0
let distAfterPull = 0;
for (let i = 0; i < 15; i++) {
  camCtrl.resolvePosition(outPivot, blockedDesired, false, 1 / 60);
}
distAfterPull = camCtrl.getCameraDiagnostics().currentDistance;
assert(distAfterPull < 1.85, `Outdoor wall pulls camera in front of wall (dist = ${distAfterPull.toFixed(3)} m < 1.85 m)`);

// Now release to unobstructed side and check smooth gradual zoom-out (no instant snap)
const clearDesired = new THREE.Vector3(0, 1.5, +4.0);
camCtrl.resolvePosition(outPivot, clearDesired, false, 1 / 60);
const distAfter1FrameRelease = camCtrl.getCameraDiagnostics().currentDistance;
assert(
  distAfter1FrameRelease > distAfterPull && distAfter1FrameRelease < distAfterPull + 0.35,
  `Smooth release damping after 1 frame (${distAfterPull.toFixed(3)} -> ${distAfter1FrameRelease.toFixed(3)} m, no jitter snap)`
);

console.log(`\n[verify_camera_collision] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
