import * as THREE from "three";
import { createUnifiedSoftBodyManager, XPBD_FIXED_DT } from "../../../src/physics/softSurfaces.js";

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    process.exit(1);
  }
  console.log("PASS:", msg);
}

function buildManager() {
  const mgr = createUnifiedSoftBodyManager();
  const makeBoxMesh = (w, h, d, sx, sy, sz) => new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d, sx, sy, sz),
    new THREE.MeshBasicMaterial()
  );
  const makePlaneMesh = (w, h, sx, sy) => new THREE.Mesh(
    new THREE.PlaneGeometry(w, h, sx, sy),
    new THREE.MeshBasicMaterial()
  );

  mgr.register("bed_mattress", {
    mode: "heightfield", nx: 12, nz: 20, width: 0.96, depth: 1.90, restTopY: 0.08,
    maxDepression: 0.052, mesh: makeBoxMesh(0.96, 0.16, 1.90, 14, 2, 20), topThreshold: 0.06,
  });
  mgr.register("bed_pillow", {
    mode: "heightfield", nx: 10, nz: 8, width: 0.56, depth: 0.34, restTopY: 0.06,
    maxDepression: 0.048, mesh: makeBoxMesh(0.56, 0.12, 0.34, 10, 2, 8), topThreshold: 0.04,
  });
  mgr.register("bed_quilt", {
    mode: "drape", nx: 14, nz: 18, width: 0.98, depth: 1.45, restTopY: 0.024,
    maxLift: 0.13, mesh: makeBoxMesh(0.98, 0.048, 1.45, 14, 2, 18), topThreshold: 0.01,
  });
  mgr.register("lounge_sling", {
    mode: "heightfield", nx: 10, nz: 18, width: 0.58, depth: 1.55, restTopY: 0.0,
    maxDepression: 0.055, pinEdges: true, mesh: makeBoxMesh(0.58, 0.02, 1.55, 10, 1, 18), topThreshold: 0.0,
  });
  mgr.register("chair_cushion", {
    mode: "heightfield", nx: 8, nz: 8, width: 0.38, depth: 0.38, restTopY: 0.03,
    maxDepression: 0.022, mesh: makeBoxMesh(0.38, 0.06, 0.38, 8, 2, 8), topThreshold: 0.02,
  });
  mgr.register("cabin_curtain_L", {
    mode: "curtain", nx: 6, nz: 10, width: 0.28, depth: 1.10,
    mesh: makePlaneMesh(0.28, 1.10, 6, 10),
  });
  mgr.register("cabin_curtain_R", {
    mode: "curtain", nx: 6, nz: 10, width: 0.28, depth: 1.10,
    mesh: makePlaneMesh(0.28, 1.10, 6, 10),
  });

  // Apply realistic child colliders
  mgr.get("bed_mattress").setColliders([{ x: 0, y: 0, z: 0.05, rx: 0.22, rz: 0.26, depth: 0.042 }], 1.0);
  mgr.get("bed_pillow").setColliders([{ x: 0, y: 0, z: 0, rx: 0.16, rz: 0.14, depth: 0.042 }], 1.0);
  mgr.get("bed_quilt").setColliders([{ x: 0, y: 0, z: -0.08, rx: 0.24, rz: 0.28, depth: 0.095 }], 1.0);
  mgr.get("lounge_sling").setColliders([{ x: 0, y: 0, z: 0.05, rx: 0.22, rz: 0.28, depth: 0.044 }], 1.0);
  mgr.get("chair_cushion").setColliders([{ x: 0, y: 0, z: 0, rx: 0.14, rz: 0.14, depth: 0.018 }], 1.0);
  return mgr;
}

const mgrA = buildManager();
const mgrB = buildManager();

for (let i = 0; i < 60; i++) {
  mgrA.stepAll(XPBD_FIXED_DT, i * XPBD_FIXED_DT);
  mgrB.stepAll(XPBD_FIXED_DT, i * XPBD_FIXED_DT);
}

const diag = mgrA.getSoftBodyDiagnostics();
assert(diag.solver === "XPBD", "Solver reports XPBD");
assert(diag.surfaceCount === 7, `All 7 soft surfaces registered (got ${diag.surfaceCount}, ${diag.totalParticles} particles)`);
assert(diag.avgStepMs < 1.0, `Unified XPBD avgStepMs = ${diag.avgStepMs} ms/frame (< 1.0 ms budget)`);
assert(
  diag.maxVisualCollisionErrorMm < 1.0,
  `Visual-vs-collision sync maxVisualCollisionErrorMm = ${diag.maxVisualCollisionErrorMm} mm (< 1.0 mm)`
);
assert(diag.surfaces.bed_mattress.maxDisplacementMm > 10, `Mattress XPBD depression = ${diag.surfaces.bed_mattress.maxDisplacementMm} mm`);
assert(diag.surfaces.bed_pillow.maxDisplacementMm > 10, `Pillow XPBD depression = ${diag.surfaces.bed_pillow.maxDisplacementMm} mm`);
assert(diag.surfaces.bed_quilt.maxDisplacementMm > 20, `Quilt XPBD drape lift = ${diag.surfaces.bed_quilt.maxDisplacementMm} mm`);
assert(diag.surfaces.lounge_sling.maxDisplacementMm > 10, `Lounger sling XPBD sag = ${diag.surfaces.lounge_sling.maxDisplacementMm} mm`);
assert(diag.surfaces.chair_cushion.maxDisplacementMm > 5, `Chair cushion XPBD depression = ${diag.surfaces.chair_cushion.maxDisplacementMm} mm`);
assert(diag.surfaces.cabin_curtain_L.maxDisplacementMm > 1, `Curtain XPBD breeze sway = ${diag.surfaces.cabin_curtain_L.maxDisplacementMm} mm`);

// Determinism check
const hA = mgrA.sampleSoftSurfaceHeight("bed_mattress", 0, 0.05);
const hB = mgrB.sampleSoftSurfaceHeight("bed_mattress", 0, 0.05);
const detErrMm = Math.abs(hA - hB) * 1000;
assert(detErrMm < 0.0001, `Deterministic repeatability delta = ${detErrMm.toFixed(6)} mm (=== 0)`);

console.log("\n[verify_xpbd_sync] Summary: ALL PASSED");
