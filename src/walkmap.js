import * as THREE from "three";

const MAP_MIN_X = -14.5;
const MAP_MAX_X = 14.5;
const MAP_MIN_Z = -14.5;
const MAP_MAX_Z = 17.8;
const MAP_RES = 128;

function splatMesh(root, heights, w, h) {
  root.updateMatrixWorld(true);
  const v = new THREE.Vector3();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry?.attributes?.position) return;
    const pos = obj.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
      const u = (v.x - MAP_MIN_X) / (MAP_MAX_X - MAP_MIN_X);
      const t = (v.z - MAP_MIN_Z) / (MAP_MAX_Z - MAP_MIN_Z);
      if (u < 0 || t < 0 || u > 1 || t > 1) continue;
      const ix = Math.min(w - 1, Math.max(0, Math.floor(u * w)));
      const iz = Math.min(h - 1, Math.max(0, Math.floor(t * h)));
      const idx = iz * w + ix;
      if (v.y > heights[idx]) heights[idx] = v.y;
    }
  });
}

/**
 * Fast walkable height field from island_base + wooden_pier vertices.
 */
export function buildWalkMap(islandBase, pier, stoneSteps = null) {
  const w = MAP_RES;
  const h = MAP_RES;
  const heights = new Float32Array(w * h);
  heights.fill(-2);
  splatMesh(islandBase, heights, w, h);
  splatMesh(pier, heights, w, h);
  if (stoneSteps) splatMesh(stoneSteps, heights, w, h);

  // Fill small holes by neighbor max so stairs stay continuous
  const filled = heights.slice();
  for (let iz = 1; iz < h - 1; iz++) {
    for (let ix = 1; ix < w - 1; ix++) {
      const idx = iz * w + ix;
      if (heights[idx] > -1.5) continue;
      let best = -2;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          best = Math.max(best, heights[(iz + dz) * w + (ix + dx)]);
        }
      }
      if (best > -1.5) filled[idx] = best;
    }
  }

  function sample(x, z) {
    const u = (x - MAP_MIN_X) / (MAP_MAX_X - MAP_MIN_X);
    const v = (z - MAP_MIN_Z) / (MAP_MAX_Z - MAP_MIN_Z);
    if (u < 0 || v < 0 || u > 1 || v > 1) return -2;
    const fx = u * (w - 1);
    const fz = v * (h - 1);
    const x0 = Math.floor(fx);
    const z0 = Math.floor(fz);
    const x1 = Math.min(w - 1, x0 + 1);
    const z1 = Math.min(h - 1, z0 + 1);
    const tx = fx - x0;
    const tz = fz - z0;
    const h00 = filled[z0 * w + x0];
    const h10 = filled[z0 * w + x1];
    const h01 = filled[z1 * w + x0];
    const h11 = filled[z1 * w + x1];
    const a = h00 + (h10 - h00) * tx;
    const b = h01 + (h11 - h01) * tx;
    return a + (b - a) * tz;
  }

  function surfaceKind(x, z, y) {
    if (Math.abs(x) < 1.25 && z > 8.3 && z < 16.15 && y > 0.20) return "pier_wood";
    if (y > 1.15 || (Math.abs(x) < 1.4 && z < 0.8 && z > -4.6)) return "stone_step";
    return "sand";
  }

  return { sample, surfaceKind, heights: filled, w, h };
}

export const WALK_BOUNDS = { MAP_MIN_X, MAP_MAX_X, MAP_MIN_Z, MAP_MAX_Z };
