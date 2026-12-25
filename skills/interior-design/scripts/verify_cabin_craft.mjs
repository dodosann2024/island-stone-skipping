import * as THREE from "three";

// Minimal 2D canvas shim so createCabinInterior() executes cleanly in headless Node.js
globalThis.document = {
  createElement(tag) {
    if (tag !== "canvas") return {};
    const noop = () => {};
    const ctx = new Proxy(
      {
        createLinearGradient: () => ({ addColorStop: noop }),
        createRadialGradient: () => ({ addColorStop: noop }),
      },
      {
        get(t, p) {
          if (p in t) return t[p];
          return noop;
        },
        set(t, p, v) {
          t[p] = v;
          return true;
        },
      }
    );
    return { width: 256, height: 256, getContext: () => ctx };
  },
};

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    process.exit(1);
  }
  console.log("PASS:", msg);
}

const { createCabinInterior } = await import("../../../src/cabinInterior.js");
const { getSoftBodyDiagnostics } = await import("../../../src/physics/softSurfaces.js");

const scene = new THREE.Scene();
const cabin = createCabinInterior(scene);
cabin.setBedLoad(true);
cabin.setChairLoad(true);
for (let i = 1; i <= 15; i++) {
  cabin.update(i * (1 / 60));
}

const stats = cabin.getCraftStats();
assert(
  stats.roomDimensionsM.width === 5.2 && stats.roomDimensionsM.depth === 4.0 && stats.roomDimensionsM.height === 2.6,
  `Scheme C room dimensions locked at ${stats.roomDimensionsM.width} x ${stats.roomDimensionsM.depth} x ${stats.roomDimensionsM.height} m`
);
assert(
  stats.bedDimensionsM.length === 1.95 && stats.bedDimensionsM.width === 1.0 && stats.bedDimensionsM.mattressTopH === 0.45,
  `Scheme C bed dimensions locked at ${stats.bedDimensionsM.length} x ${stats.bedDimensionsM.width} x ${stats.bedDimensionsM.mattressTopH} m`
);
assert(
  stats.deskDimensionsM.width === 1.2 && stats.deskDimensionsM.depth === 0.7 && stats.deskDimensionsM.height === 0.74,
  `Scheme C desk dimensions locked at ${stats.deskDimensionsM.width} x ${stats.deskDimensionsM.depth} x ${stats.deskDimensionsM.height} m`
);
assert(
  stats.chairDimensionsM.seatH === 0.44 && stats.chairDimensionsM.cushionH === 0.06,
  `Scheme C chair locked at ${stats.chairDimensionsM.seatH} m + ${stats.chairDimensionsM.cushionH} m cushion`
);
assert(stats.fireplaceWidthM === 1.25, `Scheme C fireplace width locked at ${stats.fireplaceWidthM} m`);
assert(
  stats.cabinetDimensionsM.width === 0.95 && stats.cabinetDimensionsM.depth === 0.42 && stats.cabinetDimensionsM.height === 1.6,
  `Scheme C cabinet locked at ${stats.cabinetDimensionsM.width} x ${stats.cabinetDimensionsM.depth} x ${stats.cabinetDimensionsM.height} m`
);
assert(stats.meshCount >= 120, `Cabin craftsmanship meshCount = ${stats.meshCount} (>= 120)`);
assert(stats.warmPointLights >= 3, `Cabin warm point lights = ${stats.warmPointLights} (>= 3, total lights=${stats.lightCount})`);

const xpbd = getSoftBodyDiagnostics();
for (const id of ["bed_mattress", "bed_pillow", "bed_quilt", "chair_cushion", "cabin_curtain_L", "cabin_curtain_R"]) {
  assert(Boolean(xpbd.surfaces[id]), `Cabin XPBD soft surface registered: ${id} (${xpbd.surfaces[id]?.particles} particles)`);
}
assert(xpbd.maxVisualCollisionErrorMm < 1.0, `Cabin XPBD maxVisualCollisionErrorMm = ${xpbd.maxVisualCollisionErrorMm} mm (< 1.0 mm)`);

console.log("\n[verify_cabin_craft] Summary: ALL PASSED");
