#!/usr/bin/env node
/**
 * Stage 1 Verification Script — Physics Technology Route Benchmark (Schemes A / B / C / D)
 * Runs real measured benchmarks on this machine using Three.js + three-mesh-bvh + analytical 2-bone IK + XPBD solver.
 */
import * as THREE from "three";
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from "three-mesh-bvh";

THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;

// Build a realistic 20,000-triangle island + furniture proxy terrain mesh (100x100 grid = 20,000 tris)
const seg = 100;
const geo = new THREE.PlaneGeometry(26, 26, seg, seg);
geo.rotateX(-Math.PI / 2);
const pos = geo.attributes.position;
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i);
  const z = pos.getZ(i);
  const r = Math.hypot(x, z);
  const y = Math.max(0, 2.2 - r * 0.14) + 0.18 * Math.sin(x * 0.6) * Math.cos(z * 0.6);
  pos.setY(i, y);
}
geo.computeVertexNormals();
const triCount = geo.index.count / 3;

const meshRaw = new THREE.Mesh(geo.clone(), new THREE.MeshBasicMaterial());
meshRaw.updateMatrixWorld(true);

const geoBvh = geo.clone();
const tBuild0 = performance.now();
geoBvh.computeBoundsTree();
const bvhBuildMs = performance.now() - tBuild0;
const meshBvh = new THREE.Mesh(geoBvh, new THREE.MeshBasicMaterial());
meshBvh.raycast = acceleratedRaycast;
meshBvh.updateMatrixWorld(true);

// Deterministic 1,000 query origins
const N = 1000;
const origins = [];
for (let i = 0; i < N; i++) {
  const a = (i * 2.399963229728653) % (Math.PI * 2);
  const r = Math.sqrt((i + 0.5) / N) * 11.5;
  origins.push(new THREE.Vector3(Math.cos(a) * r, 8.0, Math.sin(a) * r));
}
const down = new THREE.Vector3(0, -1, 0);
const raycaster = new THREE.Raycaster();
raycaster.firstHitOnly = true;

// 1. Native Three.js Raycast (100 queries scaled to 1,000 to keep test fast)
const rawSampleN = 100;
const tRaw0 = performance.now();
let rawHits = 0;
for (let i = 0; i < rawSampleN; i++) {
  raycaster.set(origins[i], down);
  const hits = raycaster.intersectObject(meshRaw, false);
  if (hits.length > 0) rawHits++;
}
const rawMsPer1000 = ((performance.now() - tRaw0) / rawSampleN) * 1000;

// 2. three-mesh-bvh Accelerated Raycast (1,000 queries)
const tBvh0 = performance.now();
let bvhHits = 0;
for (let i = 0; i < N; i++) {
  raycaster.set(origins[i], down);
  const hits = raycaster.intersectObject(meshBvh, false);
  if (hits.length > 0) bvhHits++;
}
const bvhMsPer1000 = performance.now() - tBvh0;

// 3. Analytical 2-bone IK benchmark (1,000 limb solves)
const hip = new THREE.Vector3(0, 0.35, 0);
const target = new THREE.Vector3(0.05, 0.08, 0.12);
const l1 = 0.1382, l2 = 0.1298;
const tIk0 = performance.now();
let ikChecksum = 0;
for (let i = 0; i < N; i++) {
  target.x = 0.05 + (i % 20) * 0.002;
  const dx = target.x - hip.x, dy = target.y - hip.y, dz = target.z - hip.z;
  const d = Math.min(Math.max(Math.hypot(dx, dy, dz), 0.02), l1 + l2 - 1e-4);
  const cosKnee = (l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2);
  ikChecksum += Math.acos(Math.max(-1, Math.min(1, cosKnee)));
}
const ikMsPer1000 = performance.now() - tIk0;

// 4. XPBD Soft-Body Grid Solver benchmark (16x16 = 256 particles, 4 substeps/frame, 60 frames)
const W = 16, H = 16, P = W * H;
const px = new Float32Array(P), py = new Float32Array(P), pz = new Float32Array(P);
const vx = new Float32Array(P), vy = new Float32Array(P), vz = new Float32Array(P);
const invM = new Float32Array(P);
const rest = 0.06;
for (let j = 0; j < H; j++) {
  for (let i = 0; i < W; i++) {
    const k = j * W + i;
    px[k] = i * rest;
    py[k] = 0.45;
    pz[k] = j * rest;
    invM[k] = (i === 0 || i === W - 1 || j === 0 || j === H - 1) ? 0 : 1.0;
  }
}
const edges = [];
for (let j = 0; j < H; j++) {
  for (let i = 0; i < W; i++) {
    const k = j * W + i;
    if (i + 1 < W) edges.push([k, k + 1, rest]);
    if (j + 1 < H) edges.push([k, k + W, rest]);
  }
}
const xpbdFrames = 60;
const substeps = 4;
const sdt = (1 / 60) / substeps;
const alpha = 1e-4 / (sdt * sdt);
const tXpbd0 = performance.now();
for (let f = 0; f < xpbdFrames; f++) {
  for (let s = 0; s < substeps; s++) {
    for (let k = 0; k < P; k++) {
      if (invM[k] === 0) continue;
      vy[k] -= 9.81 * sdt;
      px[k] += vx[k] * sdt;
      py[k] += vy[k] * sdt;
      pz[k] += vz[k] * sdt;
    }
    for (let e = 0; e < edges.length; e++) {
      const [a, b, L0] = edges[e];
      const wSum = invM[a] + invM[b];
      if (wSum === 0) continue;
      const dx = px[b] - px[a], dy = py[b] - py[a], dz = pz[b] - pz[a];
      const len = Math.hypot(dx, dy, dz) || 1e-6;
      const C = len - L0;
      const lambda = -C / (wSum + alpha);
      const corr = lambda / len;
      if (invM[a] > 0) { px[a] -= corr * invM[a] * dx; py[a] -= corr * invM[a] * dy; pz[a] -= corr * invM[a] * dz; }
      if (invM[b] > 0) { px[b] += corr * invM[b] * dx; py[b] += corr * invM[b] * dy; pz[b] += corr * invM[b] * dz; }
    }
  }
}
const xpbdMsPerFrame = (performance.now() - tXpbd0) / xpbdFrames;

// Per-frame estimates (typical frame: 12 terrain/contact queries + 4 limb IK solves + 1 active XPBD soft surface)
const frameA_nativeMs = (rawMsPer1000 / 1000) * 12;
const frameA_bvhMs = (bvhMsPer1000 / 1000) * 12;
const frameC_ms = frameA_bvhMs + (ikMsPer1000 / 1000) * 4;
const frameD_ms = frameC_ms + xpbdMsPerFrame;

const speedup = rawMsPer1000 / Math.max(bvhMsPer1000, 0.001);

const report = {
  meshTriangles: triCount,
  bvhBuildMs: +bvhBuildMs.toFixed(2),
  nativeRaycastMsPer1000: +rawMsPer1000.toFixed(2),
  bvhRaycastMsPer1000: +bvhMsPer1000.toFixed(2),
  bvhSpeedupFactor: +speedup.toFixed(1),
  analytical2BoneIkMsPer1000: +ikMsPer1000.toFixed(3),
  xpbd256ParticleMsPerFrame: +xpbdMsPerFrame.toFixed(3),
  estimatedFrameCpuMs: {
    schemeA_nativeNoBvh: +frameA_nativeMs.toFixed(3),
    schemeA_threeMeshBvh: +frameA_bvhMs.toFixed(3),
    schemeC_bvhPlusIk: +frameC_ms.toFixed(3),
    schemeD_bvhPlusIkPlusXpbd: +frameD_ms.toFixed(3),
  },
  hitsVerified: { rawHits, rawSampleN, bvhHits, N, ikChecksum: +ikChecksum.toFixed(2) },
  recommended: "Scheme D (three-mesh-bvh rigid collision + custom biomechanical IK/5-class contact solver + lightweight XPBD soft-body solver; optional Rapier3D only if dynamic multi-body prop piling is needed later)",
};

console.log("=== PHYSICS ROUTE BENCHMARK REPORT ===");
console.log(JSON.stringify(report, null, 2));

let failures = 0;
if (rawHits !== rawSampleN || bvhHits !== N) { console.error("FAIL: raycast hit mismatch"); failures++; }
if (speedup < 5) { console.error(`FAIL: BVH speedup unexpectedly low (${speedup.toFixed(1)}x)`); failures++; }
if (frameD_ms > 5.0) { console.error(`FAIL: Scheme D frame CPU ${frameD_ms.toFixed(3)} ms exceeds 5 ms budget`); failures++; }

console.log(`\n[benchmark_physics_routes] Summary: ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
