import * as THREE from "three";
import { BOY_SCALE } from "../worldScaleConfig.js";
import { enhanceGhibliMaterial } from "../world.js";
import { attachRemodeledSandalShell, createRemodeledBareFeet } from "./remodelFeet.js";

/**
 * Hand-Owned Straw Hat & Shoes Prop Manipulation System (Stage 6 — Closes DEF-002).
 *
 * Non-destructively partitions straw_hat_boy_rigged.glb at runtime into independent
 * index buffers for {hat, shoeL, shoeR, body} and drives explicit ownership state machines:
 *   ownership[prop] ∈ { "worn", "in_hand_R", "in_hand_L", "placed_bedside" }
 *
 * Barefoot rule: hiding sandal triangles never removes the human feet.
 * Complete skinned left/right bare feet stay on the body; shoes remain independent props.
 *
 * Sleep sequence (bed sit-to-lie):
 *   Phase A (reach_hat)            : Right hand reaches smoothly up to hat brim
 *   Phase B (remove_and_place_hat) : hat worn -> in_hand_R -> smooth arc -> placed_bedside
 *   Phase C (remove_shoes)         : shoeL worn -> in_hand_L -> placed_bedside,
 *                                    shoeR worn -> in_hand_R -> placed_bedside
 *   Phase D (climb_and_lie)        : Child settles onto mattress/pillow under XPBD quilt
 *
 * Wake-up reverse sequence (bed stand-up):
 *   Phase A (wake_sit_up)          : Sit up on bed edge
 *   Phase B (put_on_shoes)         : shoeR & shoeL placed_bedside -> in_hand -> worn
 *   Phase C (put_on_hat)           : hat placed_bedside -> in_hand_R -> worn
 *   Phase D (wake_stand)           : Stand and return cleanly to locomotion
 *
 * Zero-teleport guarantee: every ownership handoff initializes from the exact previous
 * world position and moves continuously at <= 18 mm/frame (limit <= 25 mm at 60 Hz).
 */

export const PROP_STATES = Object.freeze(["worn", "in_hand_R", "in_hand_L", "placed_bedside"]);
export const MAX_ALLOWED_FRAME_JUMP_MM = 25.0;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function isHatPoint(x, y, z) {
  const r = Math.hypot(x, z);
  return y > 0.868 || (y > 0.745 && r > 0.155) || (y > 0.832 + 0.27 * z && y > 0.768 && r > 0.095);
}

function isShoeLPoint(x, y) {
  // Fallback without albedo: hide the sandal volume, keep the upper ankle cuff.
  return x > 0.005 && y < 0.081;
}

function isShoeRPoint(x, y) {
  return x < -0.005 && y < 0.081;
}

function isSkinRgb(r, g, b) {
  return r > 165 && g > 100 && b > 70 && (r - b) > 30 && g > b + 10 && r > g;
}

function isFootSkinRgb(r, g, b) {
  // Peach/tan foot skin. Gold buckles and leather sit lower in blue and higher in yellow.
  if (r < 138 || b < 56) return false;
  if (r - b < 26) return false;
  if (g + 6 < b) return false;
  if (r + 10 < g) return false;
  if (g > 150 && b < 72 && r > 190) return false;
  return isSkinRgb(r, g, b) || (r > 148 && g > 88 && b > 58 && r > g - 6 && g > b - 2);
}

function isLeatherRgb(r, g, b) {
  return r >= 68 && r <= 178 && g >= 30 && g <= 128 && b <= 88
    && r + 2 >= g && g + 8 >= b && (r - b) >= 16
    && !(r > 168 && g > 112 && b > 72);
}

function isGoldRgb(r, g, b) {
  return r > 148 && g > 98 && b < 100 && (r - b) > 48 && g > b + 18;
}

function inFootRegion(cx, cy) {
  return cy < 0.094 && Math.abs(cx) > 0.012;
}

function inAnkleColumn(cx, cy, cz) {
  if (cy >= 0.198 || Math.abs(cx) < 0.016) return false;
  const ankleCx = cx >= 0 ? 0.0656 : -0.0656;
  const nx = (cx - ankleCx) / 0.050;
  const nz = (cz + 0.0267) / 0.054;
  return (nx * nx + nz * nz) <= 1.62;
}

function remapPeachUvsToLeather(geo, srcMat) {
  // Placed sandals keep mixed rim triangles for a closed edge. Recolor leftover
  // peach vertices to the leather island so empty shoes never show skin shards.
  const img = (Array.isArray(srcMat) ? srcMat[0] : srcMat)?.map?.image;
  const uv = geo.attributes.uv;
  if (!img || !uv || typeof document === "undefined" || !img.width) return;
  try {
    const w = Math.min(1024, img.width);
    const h = Math.min(1024, img.height);
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, w, h);
    const pix = ctx.getImageData(0, 0, w, h).data;
    const kind = new Uint8Array(uv.count); // 0=other, 1=leather, 2=gold
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      const px = Math.max(0, Math.min(w - 1, (u * w) | 0));
      const py = Math.max(0, Math.min(h - 1, (v * h) | 0));
      const off = (py * w + px) * 4;
      const r = pix[off], g = pix[off + 1], b = pix[off + 2];
      if (isGoldRgb(r, g, b)) kind[i] = 2;
      else if (isLeatherRgb(r, g, b)) kind[i] = 1;
    }
    const idx = geo.index;
    const pos = geo.attributes.position;
    const nrm = geo.attributes.normal;
    if (!idx || !pos) {
      uv.needsUpdate = true;
      return;
    }
    // Split mixed cut faces so leather straps keep authored UVs while peach /
    // lining verts become leather. Duplicate a vertex only when it needs both
    // UVs; keep shared topology so the sole rim stays a closed boundary.
    const usedMixed = new Uint8Array(uv.count);
    const usedKeep = new Uint8Array(uv.count);
    for (let t = 0; t < idx.count; t += 3) {
      const a = idx.getX(t), b = idx.getX(t + 1), c = idx.getX(t + 2);
      const mixed = (kind[a] === 0) || (kind[b] === 0) || (kind[c] === 0);
      for (const vi of [a, b, c]) {
        if (mixed && kind[vi] !== 2) usedMixed[vi] = 1;
        else usedKeep[vi] = 1;
      }
    }
    const keepMap = new Int32Array(uv.count).fill(-1);
    const remapMap = new Int32Array(uv.count).fill(-1);
    const newPos = [];
    const newNrm = [];
    const newUv = [];
    const newIdx = [];
    const innerCutVerts = [];
    const emit = (vi, remap) => {
      const map = remap ? remapMap : keepMap;
      if (map[vi] >= 0) return map[vi];
      const ni = newPos.length / 3;
      newPos.push(pos.getX(vi), pos.getY(vi), pos.getZ(vi));
      if (nrm) newNrm.push(nrm.getX(vi), nrm.getY(vi), nrm.getZ(vi));
      if (remap) {
        newUv.push(0.1505, 0.5001);
        innerCutVerts.push(ni);
      } else {
        newUv.push(uv.getX(vi), uv.getY(vi));
      }
      map[vi] = ni;
      return ni;
    };
    for (let i = 0; i < uv.count; i++) {
      if (usedKeep[i]) emit(i, false);
      if (usedMixed[i]) emit(i, true);
    }
    for (let t = 0; t < idx.count; t += 3) {
      const a = idx.getX(t), b = idx.getX(t + 1), c = idx.getX(t + 2);
      const mixed = (kind[a] === 0) || (kind[b] === 0) || (kind[c] === 0);
      newIdx.push(
        emit(a, mixed && kind[a] !== 2),
        emit(b, mixed && kind[b] !== 2),
        emit(c, mixed && kind[c] !== 2)
      );
    }
    geo.setAttribute("position", new THREE.Float32BufferAttribute(newPos, 3));
    if (newNrm.length) geo.setAttribute("normal", new THREE.Float32BufferAttribute(newNrm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(newUv, 2));
    geo.setIndex(newIdx);
    geo.userData.innerCutVerts = innerCutVerts;
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
  } catch {
    // Keep original UVs if the albedo atlas cannot be sampled.
  }
}

function extractStaticPropMesh(srcGeom, srcMat, triIndices, name, liningTris = null) {
  const posAttr = srcGeom.attributes.position;
  const normAttr = srcGeom.attributes.normal;
  const uvAttr = srcGeom.attributes.uv;

  const vertMap = new Map();
  const newPos = [];
  const newNorm = [];
  const newUv = [];
  const newIdx = [];

  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;

  for (let i = 0; i < triIndices.length; i++) {
    const oldVi = triIndices[i];
    let newVi = vertMap.get(oldVi);
    if (newVi === undefined) {
      newVi = newPos.length / 3;
      vertMap.set(oldVi, newVi);
      const x = posAttr.getX(oldVi) * BOY_SCALE;
      const y = posAttr.getY(oldVi) * BOY_SCALE;
      const z = posAttr.getZ(oldVi) * BOY_SCALE;
      newPos.push(x, y, z);
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
      if (normAttr) {
        newNorm.push(normAttr.getX(oldVi), normAttr.getY(oldVi), normAttr.getZ(oldVi));
      }
      if (uvAttr) {
        newUv.push(uvAttr.getX(oldVi), uvAttr.getY(oldVi));
      }
    }
    newIdx.push(newVi);
  }

  const cx = (minX + maxX) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  for (let i = 0; i < newPos.length; i += 3) {
    newPos[i] -= cx;
    newPos[i + 1] -= minY;
    newPos[i + 2] -= cz;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(newPos, 3));
  if (newNorm.length) geo.setAttribute("normal", new THREE.Float32BufferAttribute(newNorm, 3));
  else geo.computeVertexNormals();
  if (newUv.length) geo.setAttribute("uv", new THREE.Float32BufferAttribute(newUv, 2));
  geo.setIndex(newIdx);
  geo.computeBoundingBox();
  if (name.startsWith("removed_shoe_")) {
    remapPeachUvsToLeather(geo, srcMat);
    smoothSandalSoleRim(geo, 8);
    smoothSandalInnerCut(geo, 14);
    sealSandalInterior(geo);
    geo.computeVertexNormals();
  }

  const src = Array.isArray(srcMat) ? srcMat[0] : srcMat;
  const mat = src.clone();
  mat.skinning = false;
  mat.side = THREE.DoubleSide;
  if (typeof src.onBeforeCompile === "function") mat.onBeforeCompile = src.onBeforeCompile;
  if (typeof src.customProgramCacheKey === "function") mat.customProgramCacheKey = src.customProgramCacheKey;

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.visible = false;
  const sizeM = {
    w: +(maxX - minX).toFixed(4),
    h: +(maxY - minY).toFixed(4),
    d: +(maxZ - minZ).toFixed(4),
  };
  if (name.startsWith("removed_shoe_")) {
    attachSandalInsole(mesh, sizeM);
    // Lining copies torn peach undersides and reprints sawtooth shards inside
    // the placed sandal. The leather insole and strap thickness close the shoe.
  }
  return {
    mesh,
    triCount: triIndices.length / 3,
    sizeM,
  };
}

function cacheBindPose(geom) {
  const pos = geom?.attributes?.position;
  const nrm = geom?.attributes?.normal;
  if (!pos) return null;
  return {
    pos: pos.array.slice(),
    nrm: nrm ? nrm.array.slice() : null,
  };
}

function restoreBindPose(geom, bindPose) {
  if (!geom || !bindPose) return;
  const pos = geom.attributes.position;
  const nrm = geom.attributes.normal;
  pos.array.set(bindPose.pos);
  pos.needsUpdate = true;
  if (nrm && bindPose.nrm) {
    nrm.array.set(bindPose.nrm);
    nrm.needsUpdate = true;
  }
}

function collectIndexBoundary(indexAttr) {
  const idx = indexAttr?.array || indexAttr;
  const counts = new Map();
  const key = (a, b) => (a < b ? `${a},${b}` : `${b},${a}`);
  if (!idx) return new Set();
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t], b = idx[t + 1], c = idx[t + 2];
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      const k = key(u, v);
      counts.set(k, (counts.get(k) || 0) + 1);
    }
  }
  const boundary = new Set();
  counts.forEach((n, k) => {
    if (n === 1) k.split(",").forEach((s) => boundary.add(+s));
  });
  return boundary;
}

function calfSideMatch(side, x) {
  return side === "L" ? x > 0.018 : x < -0.018;
}

function calfCenter(side) {
  return side === "L" ? [0.0662, -0.0240] : [-0.0662, -0.0240];
}

function medianRadius(values, fallback) {
  if (!values.length) return fallback;
  const sorted = values.slice().sort((a, b) => a - b);
  return sorted[(sorted.length * 0.5) | 0];
}

function recomputeLocalNormals(geom, vertIds) {
  const pos = geom.attributes.position;
  const nrm = geom.attributes.normal;
  const idx = geom.index?.array;
  if (!pos || !nrm || !idx || !vertIds.size) return;
  const acc = new Map();
  vertIds.forEach((vi) => acc.set(vi, [0, 0, 0]));
  for (let t = 0; t < idx.length; t += 3) {
    const ia = idx[t], ib = idx[t + 1], ic = idx[t + 2];
    if (!acc.has(ia) && !acc.has(ib) && !acc.has(ic)) continue;
    const ax = pos.getX(ia), ay = pos.getY(ia), az = pos.getZ(ia);
    const bx = pos.getX(ib), by = pos.getY(ib), bz = pos.getZ(ib);
    const cx = pos.getX(ic), cy = pos.getY(ic), cz = pos.getZ(ic);
    const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
    const e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
    const fx = e1y * e2z - e1z * e2y;
    const fy = e1z * e2x - e1x * e2z;
    const fz = e1x * e2y - e1y * e2x;
    for (const vi of [ia, ib, ic]) {
      const bag = acc.get(vi);
      if (!bag) continue;
      bag[0] += fx;
      bag[1] += fy;
      bag[2] += fz;
    }
  }
  acc.forEach((n, vi) => {
    const len = Math.hypot(n[0], n[1], n[2]) || 1;
    nrm.setXYZ(vi, n[0] / len, n[1] / len, n[2] / len);
  });
  nrm.needsUpdate = true;
}

function smoothBarefootCalfHem(geom, side) {
  // The sandal cut leaves a sawtooth calf hem. Snap that open ring onto a
  // clean stylized ankle cylinder so the procedural foot can join without a cuff.
  const pos = geom?.attributes?.position;
  const idx = geom?.index;
  if (!pos || !idx) return;
  const boundary = collectIndexBoundary(idx);
  const [cx, cz] = calfCenter(side);
  const ring = [];
  const highR = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (!calfSideMatch(side, x)) continue;
    const r = Math.hypot(x - cx, z - cz);
    if (r < 0.018 || r > 0.056) continue;
    if (y >= 0.148 && y <= 0.168) highR.push(r);
    if (!boundary.has(i)) continue;
    if (y < 0.108 || y > 0.182) continue;
    ring.push(i);
  }
  if (ring.length < 8) return;
  const targetR = medianRadius(highR, 0.0366);
  const targetY = 0.130;
  const nrm = geom.attributes.normal;
  const savedNrm = nrm
    ? ring.map((vi) => [nrm.getX(vi), nrm.getY(vi), nrm.getZ(vi)])
    : null;
  const moved = new Set(ring);
  const adj = new Map();
  const idxArr = idx.array;
  for (let t = 0; t < idxArr.length; t += 3) {
    const tri = [idxArr[t], idxArr[t + 1], idxArr[t + 2]];
    for (let k = 0; k < 3; k++) {
      const a = tri[k];
      const b = tri[(k + 1) % 3];
      if (!moved.has(a) && !moved.has(b)) continue;
      if (!adj.has(a)) adj.set(a, []);
      if (!adj.has(b)) adj.set(b, []);
      adj.get(a).push(b);
      adj.get(b).push(a);
    }
  }
  ring.forEach((i) => {
    const nbrs = adj.get(i) || [];
    for (let n = 0; n < nbrs.length; n++) {
      const j = nbrs[n];
      const y = pos.getY(j);
      if (y > 0.118 && y < 0.176 && calfSideMatch(side, pos.getX(j))) moved.add(j);
    }
  });
  for (let i = 0; i < ring.length; i++) {
    const vi = ring[i];
    const x = pos.getX(vi);
    const z = pos.getZ(vi);
    const dx = x - cx;
    const dz = z - cz;
    const r = Math.hypot(dx, dz) || 1;
    const nextR = targetR;
    pos.setXYZ(vi, cx + dx / r * nextR, targetY, cz + dz / r * nextR);
  }
  for (let iter = 0; iter < 3; iter++) {
    const next = [];
    moved.forEach((vi) => {
      if (ring.includes(vi)) return;
      const nbrs = adj.get(vi) || [];
      if (nbrs.length < 2) return;
      let sx = 0, sy = 0, sz = 0;
      for (let n = 0; n < nbrs.length; n++) {
        const j = nbrs[n];
        sx += pos.getX(j);
        sy += pos.getY(j);
        sz += pos.getZ(j);
      }
      const inv = 1 / nbrs.length;
      const y = pos.getY(vi);
      const w = y < 0.142 ? 0.38 : 0.18;
      next.push([
        vi,
        pos.getX(vi) * (1 - w) + sx * inv * w,
        y * (1 - w) + sy * inv * w,
        pos.getZ(vi) * (1 - w) + sz * inv * w,
      ]);
    });
    for (let i = 0; i < next.length; i++) pos.setXYZ(next[i][0], next[i][1], next[i][2], next[i][3]);
  }
  pos.needsUpdate = true;
  recomputeLocalNormals(geom, moved);
  // Keep the original calf lighting on the hem. Recomputed open-boundary
  // normals point upward and print a pale sock-cuff ring at the join.
  if (nrm && savedNrm) {
    for (let i = 0; i < ring.length; i++) {
      const vi = ring[i];
      const [ox, oy, oz] = savedNrm[i];
      const nx = nrm.getX(vi);
      const ny = nrm.getY(vi);
      const nz = nrm.getZ(vi);
      let bx = ox * 0.72 + nx * 0.28;
      let by = oy * 0.72 + ny * 0.28;
      let bz = oz * 0.72 + nz * 0.28;
      const len = Math.hypot(bx, by, bz) || 1;
      nrm.setXYZ(vi, bx / len, by / len, bz / len);
    }
    nrm.needsUpdate = true;
  }
  // Keep the hem lit like the calf cylinder. Residual upward normals print a cuff.
  if (nrm) {
    for (let i = 0; i < ring.length; i++) {
      const vi = ring[i];
      const dx = pos.getX(vi) - cx;
      const dz = pos.getZ(vi) - cz;
      const r = Math.hypot(dx, dz) || 1;
      let nx = dx / r;
      let ny = -0.036;
      let nz = dz / r;
      const len = Math.hypot(nx, ny, nz) || 1;
      nrm.setXYZ(vi, nx / len, ny / len, nz / len);
    }
    nrm.needsUpdate = true;
  }
  geom.computeBoundingSphere();
}

function pruneBarefootLowerBody(indices, posAttr, uvAttr, sampleRgb, protectedVerts = null) {
  // Barefoot remainder must be two clean islands per side: the calf cylinder and
  // the artist toe caps. Detached ankle rings, leather crumbs, and paper shards go.
  const triCount = (indices.length / 3) | 0;
  if (triCount < 1) return indices;
  const parent = new Int32Array(triCount);
  for (let i = 0; i < triCount; i++) parent[i] = i;
  const find = (a) => {
    let x = a;
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const uni = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };
  const vertToTri = new Map();
  const cy = new Float32Array(triCount);
  const cz = new Float32Array(triCount);
  const cx = new Float32Array(triCount);
  const lower = new Uint8Array(triCount);
  for (let ti = 0; ti < triCount; ti++) {
    const t = ti * 3;
    const i0 = indices[t], i1 = indices[t + 1], i2 = indices[t + 2];
    cx[ti] = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
    cy[ti] = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
    cz[ti] = (posAttr.getZ(i0) + posAttr.getZ(i1) + posAttr.getZ(i2)) / 3;
    const protectedTri = protectedVerts && (protectedVerts.has(i0) || protectedVerts.has(i1) || protectedVerts.has(i2));
    if (!protectedTri && cy[ti] < 0.205 && Math.abs(cx[ti]) > 0.012) lower[ti] = 1;
    for (const vi of [i0, i1, i2]) {
      let arr = vertToTri.get(vi);
      if (!arr) {
        arr = [];
        vertToTri.set(vi, arr);
      }
      arr.push(ti);
    }
  }
  for (let ti = 0; ti < triCount; ti++) {
    if (!lower[ti]) continue;
    const t = ti * 3;
    for (let k = 0; k < 3; k++) {
      const nbs = vertToTri.get(indices[t + k]);
      if (!nbs) continue;
      for (let n = 0; n < nbs.length; n++) {
        const nb = nbs[n];
        if (nb !== ti && lower[nb]) uni(ti, nb);
      }
    }
  }
  const comps = new Map();
  for (let ti = 0; ti < triCount; ti++) {
    if (!lower[ti]) continue;
    const root = find(ti);
    let bag = comps.get(root);
    if (!bag) {
      bag = [];
      comps.set(root, bag);
    }
    bag.push(ti);
  }
  const drop = new Uint8Array(triCount);
  comps.forEach((members) => {
    let minY = 1, maxY = -1, minZ = 1, maxZ = -1, leather = 0, skin = 0;
    for (let m = 0; m < members.length; m++) {
      const ti = members[m];
      if (cy[ti] < minY) minY = cy[ti];
      if (cy[ti] > maxY) maxY = cy[ti];
      if (cz[ti] < minZ) minZ = cz[ti];
      if (cz[ti] > maxZ) maxZ = cz[ti];
      if (sampleRgb && uvAttr) {
        const t = ti * 3;
        const u = (uvAttr.getX(indices[t]) + uvAttr.getX(indices[t + 1]) + uvAttr.getX(indices[t + 2])) / 3;
        const v = (uvAttr.getY(indices[t]) + uvAttr.getY(indices[t + 1]) + uvAttr.getY(indices[t + 2])) / 3;
        const rgb = sampleRgb(u, v);
        if (isLeatherRgb(rgb[0], rgb[1], rgb[2])) leather += 1;
        if (isFootSkinRgb(rgb[0], rgb[1], rgb[2])) skin += 1;
      }
    }
    const isCalf = maxY > 0.168 && minY > 0.118;
    const isToes = maxY < 0.058 && minZ > 0.034 && maxZ > 0.048 && leather <= Math.max(2, members.length * 0.18);
    if (!isCalf && !isToes) {
      for (let m = 0; m < members.length; m++) drop[members[m]] = 1;
    } else if (isToes && leather > skin && members.length < 24) {
      for (let m = 0; m < members.length; m++) drop[members[m]] = 1;
    } else if (isToes && sampleRgb && uvAttr) {
      for (let m = 0; m < members.length; m++) {
        const ti = members[m];
        const t = ti * 3;
        const u = (uvAttr.getX(indices[t]) + uvAttr.getX(indices[t + 1]) + uvAttr.getX(indices[t + 2])) / 3;
        const v = (uvAttr.getY(indices[t]) + uvAttr.getY(indices[t + 1]) + uvAttr.getY(indices[t + 2])) / 3;
        const rgb = sampleRgb(u, v);
        if (isLeatherRgb(rgb[0], rgb[1], rgb[2]) || (rgb[0] < 70 && rgb[1] < 55 && rgb[2] < 45)) {
          drop[ti] = 1;
        }
      }
    }
  });
  const kept = [];
  for (let ti = 0; ti < triCount; ti++) {
    if (drop[ti]) continue;
    const t = ti * 3;
    kept.push(indices[t], indices[t + 1], indices[t + 2]);
  }
  return kept;
}

function attachSandalLining(shoeMesh, srcGeom, liningTris, originX, originY, originZ) {
  // Strap and collar undersides were peach foot skin. Recolor those faces to
  // leather so placed sandals keep closed strap thickness instead of open shells.
  const posAttr = srcGeom.attributes.position;
  const normAttr = srcGeom.attributes.normal;
  const vertMap = new Map();
  const newPos = [];
  const newNorm = [];
  const newUv = [];
  const newIdx = [];
  for (let i = 0; i < liningTris.length; i++) {
    const oldVi = liningTris[i];
    let newVi = vertMap.get(oldVi);
    if (newVi === undefined) {
      newVi = newPos.length / 3;
      vertMap.set(oldVi, newVi);
      newPos.push(
        posAttr.getX(oldVi) * BOY_SCALE - originX,
        posAttr.getY(oldVi) * BOY_SCALE - originY,
        posAttr.getZ(oldVi) * BOY_SCALE - originZ
      );
      if (normAttr) {
        newNorm.push(normAttr.getX(oldVi), normAttr.getY(oldVi), normAttr.getZ(oldVi));
      }
      newUv.push(0.1505, 0.5001);
    }
    newIdx.push(newVi);
  }
  if (newIdx.length < 3) return;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(newPos, 3));
  if (newNorm.length) geo.setAttribute("normal", new THREE.Float32BufferAttribute(newNorm, 3));
  else geo.computeVertexNormals();
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(newUv, 2));
  geo.setIndex(newIdx);
  geo.computeBoundingBox();
  smoothSandalBoundary(geo, 2);
  offsetAlongNormals(geo, -0.00055);

  const srcMat = Array.isArray(shoeMesh.material) ? shoeMesh.material[0] : shoeMesh.material;
  const leather = srcMat?.map
    ? srcMat.clone()
    : new THREE.MeshStandardMaterial({ color: 0x7c4e23, roughness: 0.86, metalness: 0.0 });
  leather.skinning = false;
  leather.side = THREE.DoubleSide;
  if (!srcMat?.map) enhanceGhibliMaterial(leather);
  else {
    if (typeof srcMat.onBeforeCompile === "function") leather.onBeforeCompile = srcMat.onBeforeCompile;
    if (typeof srcMat.customProgramCacheKey === "function") leather.customProgramCacheKey = srcMat.customProgramCacheKey;
  }

  const lining = new THREE.Mesh(geo, leather);
  lining.name = `${shoeMesh.name}_lining`;
  lining.castShadow = true;
  lining.receiveShadow = true;
  shoeMesh.add(lining);
}

function offsetAlongNormals(geo, distance) {
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  if (!pos || !nrm) return;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(
      i,
      pos.getX(i) + nrm.getX(i) * distance,
      pos.getY(i) + nrm.getY(i) * distance,
      pos.getZ(i) + nrm.getZ(i) * distance
    );
  }
  pos.needsUpdate = true;
}

function convexHull2(points) {
  const pts = points
    .map((p) => [p[0], p[1]])
    .sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));
  if (pts.length < 3) return pts;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function insetHull(hull, inset) {
  if (hull.length < 3) return hull;
  let cx = 0;
  let cz = 0;
  for (const p of hull) {
    cx += p[0];
    cz += p[1];
  }
  cx /= hull.length;
  cz /= hull.length;
  return hull.map((p) => {
    const dx = p[0] - cx;
    const dz = p[1] - cz;
    const len = Math.hypot(dx, dz) || 1;
    const scale = Math.max(0.18, (len - inset) / len);
    return [cx + dx * scale, cz + dz * scale];
  });
}

function collectBoundaryEdges(geo) {
  const idx = geo.index?.array;
  if (!idx) return [];
  const counts = new Map();
  const key = (a, b) => (a < b ? `${a},${b}` : `${b},${a}`);
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t], b = idx[t + 1], c = idx[t + 2];
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      const k = key(u, v);
      counts.set(k, (counts.get(k) || 0) + 1);
    }
  }
  const edges = [];
  counts.forEach((n, k) => {
    if (n === 1) edges.push(k.split(",").map(Number));
  });
  return edges;
}

function smoothSandalSoleRim(geo, iterations) {
  // Relax only the sole rim. Strap boundaries must keep the worn silhouette.
  const pos = geo.attributes.position;
  if (!pos) return;
  const edges = collectBoundaryEdges(geo);
  if (!edges.length) return;
  const adj = new Map();
  const boundary = new Set();
  for (const [a, b] of edges) {
    if (pos.getY(a) > 0.024 || pos.getY(b) > 0.024) continue;
    boundary.add(a);
    boundary.add(b);
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.has(b)) adj.set(b, []);
    adj.get(a).push(b);
    adj.get(b).push(a);
  }
  for (let iter = 0; iter < iterations; iter++) {
    const next = new Map();
    boundary.forEach((i) => {
      const nbrs = adj.get(i) || [];
      if (nbrs.length < 2) return;
      let sx = 0, sy = 0, sz = 0;
      for (const j of nbrs) {
        sx += pos.getX(j);
        sy += pos.getY(j);
        sz += pos.getZ(j);
      }
      const inv = 1 / nbrs.length;
      next.set(i, [
        pos.getX(i) * 0.62 + sx * inv * 0.38,
        pos.getY(i),
        pos.getZ(i) * 0.62 + sz * inv * 0.38,
      ]);
    });
    next.forEach((p, i) => pos.setXYZ(i, p[0], p[1], p[2]));
  }
  pos.needsUpdate = true;
}

function smoothSandalInnerCut(geo, iterations) {
  // Relax only the remapped inner cut. Outer strap silhouettes stay authored.
  const pos = geo.attributes.position;
  const cut = geo.userData?.innerCutVerts;
  if (!pos || !cut || !cut.length) return;
  const edges = collectBoundaryEdges(geo);
  if (!edges.length) return;
  const cutSet = new Set(cut);
  const adj = new Map();
  const boundary = new Set();
  for (const [a, b] of edges) {
    if (!cutSet.has(a) && !cutSet.has(b)) continue;
    // Keep authored strap silhouettes. Only the sole/footbed cut is relaxed.
    if (pos.getY(a) > 0.0215 && pos.getY(b) > 0.0215) continue;
    if (cutSet.has(a) && pos.getY(a) <= 0.0215) boundary.add(a);
    if (cutSet.has(b) && pos.getY(b) <= 0.0215) boundary.add(b);
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.has(b)) adj.set(b, []);
    adj.get(a).push(b);
    adj.get(b).push(a);
  }
  for (let iter = 0; iter < iterations; iter++) {
    const next = new Map();
    boundary.forEach((i) => {
      const nbrs = adj.get(i) || [];
      if (nbrs.length < 2) return;
      let sx = 0, sy = 0, sz = 0;
      for (const j of nbrs) {
        sx += pos.getX(j);
        sy += pos.getY(j);
        sz += pos.getZ(j);
      }
      const inv = 1 / nbrs.length;
      next.set(i, [
        pos.getX(i) * 0.28 + sx * inv * 0.72,
        pos.getY(i) * 0.48 + sy * inv * 0.52,
        pos.getZ(i) * 0.28 + sz * inv * 0.72,
      ]);
    });
    next.forEach((p, i) => pos.setXYZ(i, p[0], p[1], p[2]));
  }
  pos.needsUpdate = true;
}

function sealSandalInterior(geo) {
  // Pull leftover inner-cut teeth onto a smooth leather rim so placed sandals
  // no longer show sawtooth shards around the footbed.
  const pos = geo?.attributes?.position;
  if (!pos) return;
  const solePts = [];
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) <= 0.020) solePts.push([pos.getX(i), pos.getZ(i)]);
  }
  const hull = solePts.length >= 8 ? convexHull2(solePts) : [];
  if (hull.length < 3) return;
  const inner = insetHull(hull, 0.0016);
  const edges = collectBoundaryEdges(geo);
  const boundary = new Set();
  for (const [a, b] of edges) {
    boundary.add(a);
    boundary.add(b);
  }
  const nearestOnHull = (x, z) => {
    let best = inner[0];
    let bestD = Infinity;
    for (let i = 0; i < inner.length; i++) {
      const a = inner[i];
      const b = inner[(i + 1) % inner.length];
      const abx = b[0] - a[0];
      const abz = b[1] - a[1];
      const denom = abx * abx + abz * abz;
      const t = denom > 1e-12 ? Math.max(0, Math.min(1, ((x - a[0]) * abx + (z - a[1]) * abz) / denom)) : 0;
      const px = a[0] + abx * t;
      const pz = a[1] + abz * t;
      const d = Math.hypot(x - px, z - pz);
      if (d < bestD) {
        bestD = d;
        best = [px, pz];
      }
    }
    return { point: best, dist: bestD };
  };
  let cx = 0;
  let cz = 0;
  for (const p of inner) {
    cx += p[0];
    cz += p[1];
  }
  cx /= inner.length;
  cz /= inner.length;
  boundary.forEach((i) => {
    const y = pos.getY(i);
    if (y > 0.0205) return;
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const hit = nearestOnHull(x, z);
    const inside = Math.hypot(x - cx, z - cz) + 0.0004 < Math.hypot(hit.point[0] - cx, hit.point[1] - cz);
    if (!inside || hit.dist < 0.0012) return;
    pos.setXYZ(i, hit.point[0], y, hit.point[1]);
  });
  pos.needsUpdate = true;
}

function smoothSandalStrapCuts(geo, iterations) {
  // Placed sandals keep authored strap faces, but the sandal/skin cut leaves
  // sawtooth strap ends. Relax only those high boundary verts.
  const pos = geo?.attributes?.position;
  if (!pos) return;
  const edges = collectBoundaryEdges(geo);
  if (!edges.length) return;
  const adj = new Map();
  const boundary = new Set();
  for (const [a, b] of edges) {
    if (pos.getY(a) < 0.026 && pos.getY(b) < 0.026) continue;
    boundary.add(a);
    boundary.add(b);
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.has(b)) adj.set(b, []);
    adj.get(a).push(b);
    adj.get(b).push(a);
  }
  for (let iter = 0; iter < iterations; iter++) {
    const next = new Map();
    boundary.forEach((i) => {
      if (pos.getY(i) < 0.026) return;
      const nbrs = adj.get(i) || [];
      if (nbrs.length < 2) return;
      let sx = 0, sy = 0, sz = 0;
      for (const j of nbrs) {
        sx += pos.getX(j);
        sy += pos.getY(j);
        sz += pos.getZ(j);
      }
      const inv = 1 / nbrs.length;
      next.set(i, [
        pos.getX(i) * 0.42 + sx * inv * 0.58,
        pos.getY(i) * 0.70 + sy * inv * 0.30,
        pos.getZ(i) * 0.42 + sz * inv * 0.58,
      ]);
    });
    next.forEach((p, i) => pos.setXYZ(i, p[0], p[1], p[2]));
  }
  pos.needsUpdate = true;
}

function smoothSandalBoundary(geo, iterations) {
  const pos = geo.attributes.position;
  if (!pos) return;
  const edges = collectBoundaryEdges(geo);
  if (!edges.length) return;
  const adj = new Map();
  const boundary = new Set();
  for (const [a, b] of edges) {
    boundary.add(a);
    boundary.add(b);
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.has(b)) adj.set(b, []);
    adj.get(a).push(b);
    adj.get(b).push(a);
  }
  for (let iter = 0; iter < iterations; iter++) {
    const next = new Map();
    boundary.forEach((i) => {
      const nbrs = adj.get(i) || [];
      if (nbrs.length < 2) return;
      let sx = 0, sy = 0, sz = 0;
      for (const j of nbrs) {
        sx += pos.getX(j);
        sy += pos.getY(j);
        sz += pos.getZ(j);
      }
      const inv = 1 / nbrs.length;
      next.set(i, [
        pos.getX(i) * 0.58 + sx * inv * 0.42,
        pos.getY(i) * 0.58 + sy * inv * 0.42,
        pos.getZ(i) * 0.58 + sz * inv * 0.42,
      ]);
    });
    next.forEach((p, i) => pos.setXYZ(i, p[0], p[1], p[2]));
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

function makeSandalFootbedGeometry(sizeM, shoeMesh) {
  const pos = shoeMesh?.geometry?.attributes?.position;
  const solePts = [];
  if (pos) {
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) <= 0.0188) solePts.push([pos.getX(i), pos.getZ(i)]);
    }
  }
  let hull = solePts.length >= 8 ? insetHull(convexHull2(solePts), 0.00025) : [];
  const shape = new THREE.Shape();
  if (hull.length >= 3) {
    // Shape Y becomes world -Z after the sole rotation, so store -z here.
    shape.moveTo(hull[0][0], -hull[0][1]);
    for (let i = 1; i < hull.length; i++) shape.lineTo(hull[i][0], -hull[i][1]);
    shape.closePath();
  } else {
    const hw = Math.max(0.044, sizeM.w * 0.392);
    const hd = Math.max(0.070, sizeM.d * 0.392);
    shape.moveTo(0, -hd * 0.96);
    shape.bezierCurveTo(hw * 0.72, -hd * 1.00, hw * 1.00, -hd * 0.66, hw * 0.96, -hd * 0.14);
    shape.bezierCurveTo(hw * 1.04, hd * 0.22, hw * 0.98, hd * 0.62, hw * 0.62, hd * 0.90);
    shape.bezierCurveTo(hw * 0.28, hd * 1.04, -hw * 0.26, hd * 1.02, -hw * 0.62, hd * 0.86);
    shape.bezierCurveTo(-hw * 1.00, hd * 0.56, -hw * 1.04, hd * 0.12, -hw * 0.94, -hd * 0.18);
    shape.bezierCurveTo(-hw * 0.90, -hd * 0.68, -hw * 0.64, -hd * 1.00, 0, -hd * 0.96);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.0054,
    bevelEnabled: true,
    bevelThickness: 0.0012,
    bevelSize: 0.0013,
    bevelSegments: 4,
    curveSegments: 28,
  });
  geo.rotateX(-Math.PI * 0.5);
  const uv = geo.attributes.uv;
  if (uv) {
    for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.1505, 0.5001);
    uv.needsUpdate = true;
  }
  geo.computeVertexNormals();
  return geo;
}

function attachSandalInsole(shoeMesh, sizeM) {
  // Original sandal interiors are the foot skin. After those triangles leave with
  // the body, a leather footbed inset from the sole rim keeps the placed sandals complete.
  const srcMat = Array.isArray(shoeMesh.material) ? shoeMesh.material[0] : shoeMesh.material;
  const leather = srcMat?.map
    ? srcMat.clone()
    : new THREE.MeshStandardMaterial({ color: 0x7c4e23, roughness: 0.86, metalness: 0.0 });
  leather.skinning = false;
  leather.side = THREE.DoubleSide;
  if (!srcMat?.map) enhanceGhibliMaterial(leather);
  else {
    if (typeof srcMat.onBeforeCompile === "function") leather.onBeforeCompile = srcMat.onBeforeCompile;
    if (typeof srcMat.customProgramCacheKey === "function") leather.customProgramCacheKey = srcMat.customProgramCacheKey;
  }
  leather.side = THREE.DoubleSide;

  const insole = new THREE.Mesh(makeSandalFootbedGeometry(sizeM, shoeMesh), leather);
  insole.name = `${shoeMesh.name}_insole`;
  // Sit the leather footbed on the sole interior so the placed cavity reads closed.
  insole.position.set(0, 0.0186, 0);
  insole.castShadow = true;
  insole.receiveShadow = true;
  shoeMesh.add(insole);
  attachSandalInnerWall(shoeMesh, leather);

  attachSandalStrapThickness(shoeMesh, leather);
}

function attachSandalInnerWall(shoeMesh, leather) {
  // The leather/skin cut leaves a sawtooth inner rim. A smooth leather wall
  // just inside the sole covers that cut without changing the worn silhouette.
  const pos = shoeMesh?.geometry?.attributes?.position;
  if (!pos) return;
  const solePts = [];
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) <= 0.0188) solePts.push([pos.getX(i), pos.getZ(i)]);
  }
  const hull = solePts.length >= 8 ? insetHull(convexHull2(solePts), 0.0011) : [];
  if (hull.length < 3) return;
  const y0 = 0.0132;
  const y1 = 0.0296;
  const newPos = [];
  const newUv = [];
  const newIdx = [];
  for (let i = 0; i < hull.length; i++) {
    const [x, z] = hull[i];
    newPos.push(x, y0, z, x, y1, z);
    newUv.push(0.1505, 0.5001, 0.1505, 0.5001);
  }
  for (let i = 0; i < hull.length; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = ((i + 1) % hull.length) * 2;
    const d = c + 1;
    newIdx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(newPos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(newUv, 2));
  geo.setIndex(newIdx);
  geo.computeVertexNormals();
  const wall = new THREE.Mesh(geo, leather);
  wall.name = `${shoeMesh.name}_inner_wall`;
  wall.castShadow = true;
  wall.receiveShadow = true;
  shoeMesh.add(wall);
}

function attachSandalStrapThickness(shoeMesh, leather) {
  // Close the open strap shells with a leather underside offset from the artist
  // faces. Boundary-loop tubes followed jagged cuts and crumpled the sandals.
  const src = shoeMesh.geometry;
  const pos = src?.attributes?.position;
  const nrm = src?.attributes?.normal;
  const idx = src?.index?.array;
  if (!pos || !idx) return;
  const newPos = [];
  const newNorm = [];
  const newUv = [];
  const newIdx = [];
  const vertMap = new Map();
  for (let t = 0; t < idx.length; t += 3) {
    const ia = idx[t], ib = idx[t + 1], ic = idx[t + 2];
    const cy = (pos.getY(ia) + pos.getY(ib) + pos.getY(ic)) / 3;
    // Only thicken the raised straps and collar. Offsetting the sole shell
    // crumpled the placed sandals into a torn interior.
    if (cy < 0.0285) continue;
    const mapped = [ia, ib, ic].map((oldVi) => {
      let neu = vertMap.get(oldVi);
      if (neu !== undefined) return neu;
      neu = newPos.length / 3;
      vertMap.set(oldVi, neu);
      const nx = nrm ? nrm.getX(oldVi) : 0;
      const ny = nrm ? nrm.getY(oldVi) : -1;
      const nz = nrm ? nrm.getZ(oldVi) : 0;
      newPos.push(
        pos.getX(oldVi) - nx * 0.00115,
        pos.getY(oldVi) - ny * 0.00115,
        pos.getZ(oldVi) - nz * 0.00115
      );
      newNorm.push(-nx, -ny, -nz);
      newUv.push(0.1505, 0.5001);
      return neu;
    });
    newIdx.push(mapped[0], mapped[2], mapped[1]);
  }
  if (newIdx.length < 3) return;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(newPos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(newNorm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(newUv, 2));
  geo.setIndex(newIdx);
  geo.computeBoundingBox();
  const thick = new THREE.Mesh(geo, leather);
  thick.name = `${shoeMesh.name}_thickness`;
  thick.castShadow = true;
  thick.receiveShadow = true;
  shoeMesh.add(thick);
}

const _tmpV = new THREE.Vector3();
const _tmpA = new THREE.Vector3();
const _tmpB = new THREE.Vector3();

export function createChildAccessories({ scene, getBoy, getBones }) {
  let initialized = false;
  let skinnedMesh = null;
  let fullIndex = null;
  let indexCache = new Map(); // bitmask (hat<<2 | shoeL<<1 | shoeR) -> BufferAttribute
  let hatProp = null;
  let shoeLProp = null;
  let shoeRProp = null;
  let hairCap = null;
  let bareFeet = null;
  let bindPose = null;
  let auditInfo = null;

  // Explicit per-prop ownership state
  const ownership = {
    hat: "worn",
    shoeL: "worn",
    shoeR: "worn",
  };

  // Sequence state machine
  let activeSequence = "idle"; // "idle" | "sleep" | "wake"
  let seqTime = 0;
  let seqDuration = 2.8;
  let currentPhase = "idle";
  let lastBedside = {
    hatPos: new THREE.Vector3(0, 0.5, 0),
    hatYaw: 0.35,
    shoeLPos: new THREE.Vector3(0.2, 0.06, 0.06),
    shoeRPos: new THREE.Vector3(0.2, 0.06, 0.21),
    shoeYaw: Math.PI * 0.5,
  };

  // Captured handoff anchors (world space) so every transition starts with 0.00 mm delta
  const carryStart = {
    hat: new THREE.Vector3(),
    shoeL: new THREE.Vector3(),
    shoeR: new THREE.Vector3(),
  };

  // Diagnostics & frame-to-frame jump tracking
  const prevTrackPos = {
    hat: new THREE.Vector3(),
    shoeL: new THREE.Vector3(),
    shoeR: new THREE.Vector3(),
  };
  const currTrackPos = {
    hat: new THREE.Vector3(),
    shoeL: new THREE.Vector3(),
    shoeR: new THREE.Vector3(),
  };
  let hasPrevTrack = false;
  let maxFrameJumpMm = 0;
  let teleportCount = 0;
  let handOwnedTransitions = 0;
  const sequencePhasesCompleted = [];
  const phaseSet = new Set();

  function markPhaseCompleted(name) {
    if (!phaseSet.has(name)) {
      phaseSet.add(name);
      sequencePhasesCompleted.push(name);
    }
  }

  function applyMeshVisibilityFromOwnership() {
    const hatWorn = ownership.hat === "worn";
    const shoeLWorn = ownership.shoeL === "worn";
    const shoeRWorn = ownership.shoeR === "worn";

    if (skinnedMesh && indexCache.size > 0) {
      const mask = (hatWorn ? 4 : 0) | (shoeLWorn ? 2 : 0) | (shoeRWorn ? 1 : 0);
      const attr = indexCache.get(mask) || fullIndex;
      if (skinnedMesh.geometry.index !== attr) {
        skinnedMesh.geometry.setIndex(attr);
      }
      restoreBindPose(skinnedMesh.geometry, bindPose);
    }
    if (hairCap) hairCap.visible = !hatWorn;

    if (hatProp) hatProp.mesh.visible = !hatWorn;
    if (shoeLProp) shoeLProp.mesh.visible = !shoeLWorn;
    if (shoeRProp) shoeRProp.mesh.visible = !shoeRWorn;
    if (bareFeet?.left) bareFeet.left.visible = !shoeLWorn;
    if (bareFeet?.right) bareFeet.right.visible = !shoeRWorn;
  }

  function ensureInit() {
    if (initialized) return true;
    const boy = getBoy?.();
    const bones = getBones?.();

    if (boy) {
      boy.traverse((o) => {
        if (!skinnedMesh && o.isSkinnedMesh) skinnedMesh = o;
      });
    }

    if (skinnedMesh && skinnedMesh.geometry?.index) {
      const geom = skinnedMesh.geometry;
      fullIndex = geom.index;
      bindPose = cacheBindPose(geom);
      const idxArr = fullIndex.array;
      const posAttr = geom.attributes.position;

      const triCount = (idxArr.length / 3) | 0;
      const triKind = new Uint8Array(triCount); // 0=body, 1=hat, 2=shoeL, 3=shoeR, 4=footSkinL, 5=footSkinR
      const footSkinL = [];
      const footSkinR = [];
      const toeSkinL = [];
      const toeSkinR = [];
      const liningL = [];
      const liningR = [];
      const triCY = new Float32Array(triCount);
      const triCX = new Float32Array(triCount);
      const triR = new Float32Array(triCount);
      const triCZ = new Float32Array(triCount);

      for (let ti = 0; ti < triCount; ti++) {
        const t = ti * 3;
        const i0 = idxArr[t], i1 = idxArr[t + 1], i2 = idxArr[t + 2];
        const cx = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
        const cy = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
        const cz = (posAttr.getZ(i0) + posAttr.getZ(i1) + posAttr.getZ(i2)) / 3;
        triCY[ti] = cy;
        triCX[ti] = cx;
        triCZ[ti] = cz;
        triR[ti] = Math.hypot(cx, cz);

        if (isHatPoint(cx, cy, cz)) {
          triKind[ti] = 1;
        } else if (isShoeLPoint(cx, cy)) {
          triKind[ti] = 2;
        } else if (isShoeRPoint(cx, cy)) {
          triKind[ti] = 3;
        }
      }

      // Blocker 4 fix: Expand hat partition across vertex-connected straw-colored seam triangles
      // using the protagonist albedo map so ZERO residual straw ring remains on hair when hat is removed.
      const uvAttr = geom.attributes.uv;
      const srcMat = Array.isArray(skinnedMesh.material) ? skinnedMesh.material[0] : skinnedMesh.material;
      const albedoImg = srcMat?.map?.image;
      let albedoPixels = null;
      let albedoW = 0;
      let albedoH = 0;
      if (typeof document !== "undefined" && uvAttr && albedoImg && albedoImg.width > 0 && albedoImg.height > 0) {
        try {
          albedoW = Math.min(1024, albedoImg.width);
          albedoH = Math.min(1024, albedoImg.height);
          const cv = document.createElement("canvas");
          cv.width = albedoW;
          cv.height = albedoH;
          const c2d = cv.getContext("2d", { willReadFrequently: true });
          if (c2d) {
            c2d.drawImage(albedoImg, 0, 0, albedoW, albedoH);
            albedoPixels = c2d.getImageData(0, 0, albedoW, albedoH).data;
          }
        } catch {
          albedoPixels = null;
        }
      }

      if (albedoPixels && uvAttr) {
        const sampleTriRgb = (ti, flipV = false) => {
          const t = ti * 3;
          const i0 = idxArr[t], i1 = idxArr[t + 1], i2 = idxArr[t + 2];
          const u = (uvAttr.getX(i0) + uvAttr.getX(i1) + uvAttr.getX(i2)) / 3;
          const v = (uvAttr.getY(i0) + uvAttr.getY(i1) + uvAttr.getY(i2)) / 3;
          const px = Math.max(0, Math.min(albedoW - 1, (u * albedoW) | 0));
          // glTF/Canvas rows are top-down. Foot albedo matches the GPU with V unflipped.
          const vv = flipV ? 1 - v : v;
          const py = Math.max(0, Math.min(albedoH - 1, (vv * albedoH) | 0));
          const off = (py * albedoW + px) * 4;
          return [albedoPixels[off], albedoPixels[off + 1], albedoPixels[off + 2]];
        };
        const sampleVertRgb = (vi) => {
          const u = uvAttr.getX(vi);
          const v = uvAttr.getY(vi);
          const px = Math.max(0, Math.min(albedoW - 1, (u * albedoW) | 0));
          const py = Math.max(0, Math.min(albedoH - 1, (v * albedoH) | 0));
          const off = (py * albedoW + px) * 4;
          return [albedoPixels[off], albedoPixels[off + 1], albedoPixels[off + 2]];
        };
        const triSkinVertCount = (ti) => {
          const t = ti * 3;
          let n = 0;
          for (let k = 0; k < 3; k++) {
            const rgb = sampleVertRgb(idxArr[t + k]);
            if (isFootSkinRgb(rgb[0], rgb[1], rgb[2])) n += 1;
          }
          return n;
        };
        const v2t = new Map();
        const queue = [];
        for (let ti = 0; ti < triCount; ti++) {
          if (triCY[ti] < 0.72) continue;
          const t = ti * 3;
          for (let k = 0; k < 3; k++) {
            const vi = idxArr[t + k];
            let arr = v2t.get(vi);
            if (!arr) { arr = []; v2t.set(vi, arr); }
            arr.push(ti);
          }
          if (triKind[ti] === 1) queue.push(ti);
        }
        const floodAdded = [];
        while (queue.length > 0) {
          const ti = queue.pop();
          const t = ti * 3;
          for (let k = 0; k < 3; k++) {
            const nbs = v2t.get(idxArr[t + k]);
            if (!nbs) continue;
            for (let n = 0; n < nbs.length; n++) {
              const nb = nbs[n];
              if (triKind[nb] !== 0 || triCY[nb] <= 0.745) continue;
              const [R, G, B] = sampleTriRgb(nb);
              const isStraw = (R > 105 && G > 75 && (R - B) > 25) || (R > 130 && G < 75 && B < 75);
              if (isStraw) {
                triKind[nb] = 1;
                floodAdded.push(nb);
                queue.push(nb);
              }
            }
          }
        }
        // Keep the clean authored ankle cylinder on the body. The torn sandal
        // collar and incomplete instep shells hide with the shoes.
        for (let ti = 0; ti < triCount; ti++) {
          if (triKind[ti] !== 0) continue;
          if (!inAnkleColumn(triCX[ti], triCY[ti], triCZ[ti])) continue;
          const t = ti * 3;
          const yMin = Math.min(
            posAttr.getY(idxArr[t]),
            posAttr.getY(idxArr[t + 1]),
            posAttr.getY(idxArr[t + 2])
          );
          if (yMin < 0.118 || triCY[ti] < 0.124) triKind[ti] = triCX[ti] > 0.005 ? 4 : 5;
        }
        // 1-hop warm anti-aliased seam border cleanup right along the straw/hair boundary
        for (let a = 0; a < floodAdded.length; a++) {
          const ti = floodAdded[a];
          const t = ti * 3;
          for (let k = 0; k < 3; k++) {
            const nbs = v2t.get(idxArr[t + k]);
            if (!nbs) continue;
            for (let n = 0; n < nbs.length; n++) {
              const nb = nbs[n];
              if (triKind[nb] !== 0 || triCY[nb] <= 0.76) continue;
              const [R, , B] = sampleTriRgb(nb);
              if (R > 85 && (R - B) > 18) {
                triKind[nb] = 1;
              }
            }
          }
        }
        // Leather, sole, straps, and buckles become independent sandals.
        // Mixed leather-rim triangles stay on the sandal so placed openings
        // keep the original artist edge instead of a sawtooth cut.
        for (let ti = 0; ti < triCount; ti++) {
          if (triKind[ti] === 1) continue;
          const cy = triCY[ti];
          const cx = triCX[ti];
          if (!inFootRegion(cx, cy)) continue;
          const skinVerts = triSkinVertCount(ti);
          // Two or more peach vertices means torn ankle, toe cap, or lining.
          // A single peach vertex stays on the sandal so the leather rim remains crisp.
          if (skinVerts >= 2) {
            const t = ti * 3;
            const yMin = Math.min(
              posAttr.getY(idxArr[t]),
              posAttr.getY(idxArr[t + 1]),
              posAttr.getY(idxArr[t + 2])
            );
            // Keep the original calf and clean ankle. Torn collar, toe caps, and
            // lining stay visible only while the sandal is worn.
            if (yMin >= 0.118 && cy >= 0.124) triKind[ti] = 0;
            else triKind[ti] = cx > 0.005 ? 4 : 5;
          } else {
            triKind[ti] = cx > 0.005 ? 2 : 3;
          }
        }
        const leatherVertsL = new Set();
        const leatherVertsR = new Set();
        for (let ti = 0; ti < triCount; ti++) {
          const t = ti * 3;
          if (triKind[ti] === 2) {
            leatherVertsL.add(idxArr[t]);
            leatherVertsL.add(idxArr[t + 1]);
            leatherVertsL.add(idxArr[t + 2]);
          } else if (triKind[ti] === 3) {
            leatherVertsR.add(idxArr[t]);
            leatherVertsR.add(idxArr[t + 1]);
            leatherVertsR.add(idxArr[t + 2]);
          }
        }
        const sharedLeatherEdges = (ti, verts) => {
          const t = ti * 3;
          let n = 0;
          if (verts.has(idxArr[t])) n += 1;
          if (verts.has(idxArr[t + 1])) n += 1;
          if (verts.has(idxArr[t + 2])) n += 1;
          return n;
        };
        for (let ti = 0; ti < triCount; ti++) {
          const kind = triKind[ti];
          if (kind !== 4 && kind !== 5) continue;
          const cy = triCY[ti];
          const cz = triCZ[ti];
          // Toe caps belong to the foot, not the sandal lining.
          if (cy < 0.040 && cz > 0.046) continue;
          const verts = kind === 4 ? leatherVertsL : leatherVertsR;
          // Strap undersides share an edge with the leather shell. Isolated
          // peach shards stay off the placed sandals.
          if (sharedLeatherEdges(ti, verts) < 2) continue;
          const t = ti * 3;
          if (kind === 4) liningL.push(idxArr[t], idxArr[t + 1], idxArr[t + 2]);
          else liningR.push(idxArr[t], idxArr[t + 1], idxArr[t + 2]);
        }
      } else {
        // Headless fallback if texture image unavailable
        for (let ti = 0; ti < triCount; ti++) {
          if (triKind[ti] === 0 && triCY[ti] > 0.748 && triR[ti] > 0.125 && triCY[ti] > 0.785 + 0.27 * triCZ[ti]) {
            triKind[ti] = 1;
          }
        }
        for (let ti = 0; ti < triCount; ti++) {
          if (triKind[ti] === 1) continue;
          const cy = triCY[ti];
          const cx = triCX[ti];
          if (Math.abs(cx) < 0.012 || cy >= 0.092) continue;
          const ankleCx = cx >= 0 ? 0.0696 : -0.0696;
          const nx = (cx - ankleCx) / 0.036;
          const nz = (triCZ[ti] + 0.0177) / 0.042;
          const keepAnkle = cy >= 0.050 && (nx * nx + nz * nz) <= 1.12;
          if (keepAnkle) triKind[ti] = 0;
          else if (cy < 0.081) triKind[ti] = cx > 0.005 ? 2 : 3;
        }
      }

      const hatTris = [];
      const shoeLTris = [];
      const shoeRTris = [];
      const bodyTris = [];
      for (let ti = 0; ti < triCount; ti++) {
        const t = ti * 3;
        const i0 = idxArr[t], i1 = idxArr[t + 1], i2 = idxArr[t + 2];
        const kind = triKind[ti];
        if (kind === 1) hatTris.push(i0, i1, i2);
        else if (kind === 2) shoeLTris.push(i0, i1, i2);
        else if (kind === 3) shoeRTris.push(i0, i1, i2);
        else if (kind === 4) {
          footSkinL.push(i0, i1, i2);
          if (triCY[ti] < 0.052 && triCZ[ti] > 0.042) toeSkinL.push(i0, i1, i2);
        } else if (kind === 5) {
          footSkinR.push(i0, i1, i2);
          if (triCY[ti] < 0.052 && triCZ[ti] > 0.042) toeSkinR.push(i0, i1, i2);
        } else bodyTris.push(i0, i1, i2);
      }

      const TypedArr = idxArr instanceof Uint32Array ? Uint32Array : Uint16Array;
      for (let mask = 0; mask < 8; mask++) {
        if (mask === 7) {
          indexCache.set(7, fullIndex);
          continue;
        }
        let combined = bodyTris.slice();
        // Peach lining stays only while that sandal is worn. Bare feet keep the
        // authored toes, the clean ankle cylinder, and a complete procedural midfoot.
        if (mask & 4) combined.push(...hatTris);
        if (mask & 2) combined.push(...shoeLTris, ...footSkinL);
        if (mask & 1) combined.push(...shoeRTris, ...footSkinR);
        // Barefoot: hide the original sandal/foot volume. Complete remodeled
        // feet replace it. Keep the authored calf above the ankle.
        if (!(mask & 2) || !(mask & 1)) {
          const kept = [];
          for (let i = 0; i < combined.length; i += 3) {
            const i0 = combined[i], i1 = combined[i + 1], i2 = combined[i + 2];
            const cx = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
            const cy = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
            const hideL = !(mask & 2) && cx > 0.012 && cy < 0.122;
            const hideR = !(mask & 1) && cx < -0.012 && cy < 0.122;
            if (hideL || hideR) continue;
            kept.push(i0, i1, i2);
          }
          combined = kept;
        }
        indexCache.set(mask, new THREE.BufferAttribute(new TypedArr(combined), 1));
      }

      hatProp = extractStaticPropMesh(geom, skinnedMesh.material, hatTris, "removed_straw_hat");
      shoeLProp = extractStaticPropMesh(geom, skinnedMesh.material, shoeLTris, "removed_shoe_left", liningL);
      shoeRProp = extractStaticPropMesh(geom, skinnedMesh.material, shoeRTris, "removed_shoe_right", liningR);
      if (scene) scene.add(hatProp.mesh, shoeLProp.mesh, shoeRProp.mesh);

      const hairMat = new THREE.MeshStandardMaterial({ color: 0x3b281c, roughness: 0.90, metalness: 0.0 });
      hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 18, 14), hairMat);
      hairCap.name = "sleep_hair_crown_cap";
      hairCap.scale.set(1.02, 0.88, 1.04);
      hairCap.position.set(0, 0.112, -0.008);
      hairCap.castShadow = true;
      hairCap.visible = false;
      if (bones?.Head) bones.Head.add(hairCap);

      applyMeshVisibilityFromOwnership();
      createRemodeledBareFeet({ skinnedMesh }).then((feet) => {
        bareFeet = feet;
        applyMeshVisibilityFromOwnership();
      }).catch((err) => {
        console.warn("remodeled bare feet failed to load", err);
      });
      attachRemodeledSandalShell(shoeLProp, "L").catch((err) => {
        console.warn("left remodel sandal failed", err);
      });
      attachRemodeledSandalShell(shoeRProp, "R").catch((err) => {
        console.warn("right remodel sandal failed", err);
      });

      auditInfo = {
        totalTris: idxArr.length / 3,
        hatTriCount: hatProp.triCount,
        shoeLTriCount: shoeLProp.triCount,
        shoeRTriCount: shoeRProp.triCount,
        bodyTriCount: bodyTris.length / 3,
        hatSizeM: hatProp.sizeM,
        shoeLSizeM: shoeLProp.sizeM,
        shoeRSizeM: shoeRProp.sizeM,
      };
      initialized = true;
      return true;
    }

    // Synthetic/headless fallback for unit tests without full GLB
    if (!hatProp) {
      const dummyMat = new THREE.MeshBasicMaterial();
      hatProp = { mesh: new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.28), dummyMat), triCount: 12, sizeM: { w: 0.28, h: 0.14, d: 0.28 } };
      shoeLProp = { mesh: new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.16), dummyMat), triCount: 12, sizeM: { w: 0.08, h: 0.06, d: 0.16 } };
      shoeRProp = { mesh: new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.16), dummyMat), triCount: 12, sizeM: { w: 0.08, h: 0.06, d: 0.16 } };
      hatProp.mesh.visible = false;
      shoeLProp.mesh.visible = false;
      shoeRProp.mesh.visible = false;
      if (scene) scene.add(hatProp.mesh, shoeLProp.mesh, shoeRProp.mesh);
      initialized = true;
      return true;
    }
    return false;
  }

  function getWornAnchorWorld(propName, out) {
    const bones = getBones?.();
    const boy = getBoy?.();
    if (boy) boy.updateMatrixWorld(true);
    if (propName === "hat") {
      if (bones?.Head) {
        bones.Head.getWorldPosition(out);
        out.y += 0.16;
        return out;
      }
      if (boy) return out.copy(boy.position).add(new THREE.Vector3(0, 1.05, 0));
      return out.set(0, 1.05, 0);
    }
    if (propName === "shoeL") {
      if (bones?.FootL) return bones.FootL.getWorldPosition(out);
      if (boy) return out.copy(boy.position).add(new THREE.Vector3(0.09, 0.05, 0));
      return out.set(0.09, 0.05, 0);
    }
    if (bones?.FootR) return bones.FootR.getWorldPosition(out);
    if (boy) return out.copy(boy.position).add(new THREE.Vector3(-0.09, 0.05, 0));
    return out.set(-0.09, 0.05, 0);
  }

  function getPropCurrentWorld(propName, out) {
    if (ownership[propName] === "worn") {
      return getWornAnchorWorld(propName, out);
    }
    const p = propName === "hat" ? hatProp : propName === "shoeL" ? shoeLProp : shoeRProp;
    if (p) return out.copy(p.mesh.position);
    return getWornAnchorWorld(propName, out);
  }

  function switchOwnership(propName, nextState) {
    const prev = ownership[propName];
    if (prev === nextState) return;
    if (nextState === "in_hand_R" || nextState === "in_hand_L") {
      handOwnedTransitions += 1;
    }
    ownership[propName] = nextState;
    applyMeshVisibilityFromOwnership();
  }

  function copyBedside(bedside) {
    if (!bedside) return;
    if (bedside.hatPos) lastBedside.hatPos.copy(bedside.hatPos);
    if (bedside.hatYaw != null) lastBedside.hatYaw = bedside.hatYaw;
    if (bedside.shoeLPos) lastBedside.shoeLPos.copy(bedside.shoeLPos);
    if (bedside.shoeRPos) lastBedside.shoeRPos.copy(bedside.shoeRPos);
    if (bedside.shoeYaw != null) lastBedside.shoeYaw = bedside.shoeYaw;
  }

  function computeSafeDuration(baseDuration, bedside) {
    // Guarantee every carry arc moves at <= 16 mm/frame at 60 Hz (well under 25 mm ceiling)
    const hatDist = getWornAnchorWorld("hat", _tmpA).distanceTo(bedside.hatPos);
    const shoeLDist = getWornAnchorWorld("shoeL", _tmpA).distanceTo(bedside.shoeLPos);
    const shoeRDist = getWornAnchorWorld("shoeR", _tmpA).distanceTo(bedside.shoeRPos);
    const maxSpeedMps = 0.016 * 60; // 16 mm/frame at 60 Hz
    const needHat = (hatDist * 1.55) / maxSpeedMps / 0.28;
    const needShoeL = (shoeLDist * 1.55) / maxSpeedMps / 0.16;
    const needShoeR = (shoeRDist * 1.55) / maxSpeedMps / 0.16;
    return Math.max(baseDuration, needHat, needShoeL, needShoeR);
  }

  function startSleepSequence(bedside) {
    ensureInit();
    copyBedside(bedside);
    if (
      ownership.hat === "placed_bedside" &&
      ownership.shoeL === "placed_bedside" &&
      ownership.shoeR === "placed_bedside"
    ) {
      // Cancel any in-flight wake sequence cleanly if interrupted while still placed_bedside
      activeSequence = "idle";
      currentPhase = "placed_bedside";
      hasPrevTrack = false;
      return true;
    }
    if (activeSequence === "sleep") {
      return true;
    }
    activeSequence = "sleep";
    seqTime = 0;
    seqDuration = computeSafeDuration(2.8, lastBedside);
    currentPhase = "reach_hat";
    getPropCurrentWorld("hat", prevTrackPos.hat);
    getPropCurrentWorld("shoeL", prevTrackPos.shoeL);
    getPropCurrentWorld("shoeR", prevTrackPos.shoeR);
    carryStart.hat.copy(prevTrackPos.hat);
    carryStart.shoeL.copy(prevTrackPos.shoeL);
    carryStart.shoeR.copy(prevTrackPos.shoeR);
    hasPrevTrack = true;
    return true;
  }

  function startWakeSequence(bedside) {
    ensureInit();
    if (bedside) copyBedside(bedside);
    if (
      ownership.hat === "worn" &&
      ownership.shoeL === "worn" &&
      ownership.shoeR === "worn"
    ) {
      // BUG-QA-1 fix: cancel any in-flight sleep sequence (e.g. reach_hat) cleanly
      activeSequence = "idle";
      currentPhase = "idle";
      hasPrevTrack = false;
      return true;
    }
    if (activeSequence === "wake") {
      return true;
    }
    activeSequence = "wake";
    seqTime = 0;
    seqDuration = computeSafeDuration(2.6, lastBedside);
    currentPhase = "wake_sit_up";
    getPropCurrentWorld("hat", prevTrackPos.hat);
    getPropCurrentWorld("shoeL", prevTrackPos.shoeL);
    getPropCurrentWorld("shoeR", prevTrackPos.shoeR);
    carryStart.hat.copy(prevTrackPos.hat);
    carryStart.shoeL.copy(prevTrackPos.shoeL);
    carryStart.shoeR.copy(prevTrackPos.shoeR);
    hasPrevTrack = true;
    return true;
  }

  function resetImmediateToWorn() {
    ensureInit();
    activeSequence = "idle";
    currentPhase = "idle";
    ownership.hat = "worn";
    ownership.shoeL = "worn";
    ownership.shoeR = "worn";
    applyMeshVisibilityFromOwnership();
    hasPrevTrack = false;
  }

  /**
   * Backward-compatible entry point.
   * By default initiates the hand-owned continuous sequence (NO instant teleport!).
   * Pass { immediate: true } ONLY for non-gameplay resets (exitCabin / debugTeleport).
   */
  function setSleepAccessoriesRemoved(removed, bedside = null, opts = {}) {
    if (!ensureInit()) return false;
    if (opts.immediate) {
      if (!removed) {
        resetImmediateToWorn();
        return true;
      }
      copyBedside(bedside);
      activeSequence = "idle";
      currentPhase = "placed_bedside";
      ownership.hat = "placed_bedside";
      ownership.shoeL = "placed_bedside";
      ownership.shoeR = "placed_bedside";
      applyMeshVisibilityFromOwnership();
      if (hatProp) {
        hatProp.mesh.position.copy(lastBedside.hatPos);
        hatProp.mesh.rotation.set(0.06, lastBedside.hatYaw, -0.04);
      }
      if (shoeLProp) {
        shoeLProp.mesh.position.copy(lastBedside.shoeLPos);
        shoeLProp.mesh.rotation.set(0, lastBedside.shoeYaw + 0.08, 0);
      }
      if (shoeRProp) {
        shoeRProp.mesh.position.copy(lastBedside.shoeRPos);
        shoeRProp.mesh.rotation.set(0, lastBedside.shoeYaw - 0.10, 0);
      }
      hasPrevTrack = false;
      return true;
    }
    if (removed) return startSleepSequence(bedside);
    return startWakeSequence(bedside);
  }

  function carryAlongArc(mesh, fromPos, toPos, u, arcHeight, rotFrom, rotTo) {
    const s = smoothstep(u);
    mesh.position.lerpVectors(fromPos, toPos, s);
    mesh.position.y += Math.sin(s * Math.PI) * arcHeight;
    mesh.rotation.set(
      THREE.MathUtils.lerp(rotFrom[0], rotTo[0], s),
      THREE.MathUtils.lerp(rotFrom[1], rotTo[1], s),
      THREE.MathUtils.lerp(rotFrom[2], rotTo[2], s)
    );
  }

  function recordFrameJumps() {
    getPropCurrentWorld("hat", currTrackPos.hat);
    getPropCurrentWorld("shoeL", currTrackPos.shoeL);
    getPropCurrentWorld("shoeR", currTrackPos.shoeR);

    if (hasPrevTrack && activeSequence !== "idle") {
      for (const k of ["hat", "shoeL", "shoeR"]) {
        const jumpMm = prevTrackPos[k].distanceTo(currTrackPos[k]) * 1000;
        if (jumpMm > maxFrameJumpMm) maxFrameJumpMm = jumpMm;
        if (jumpMm > MAX_ALLOWED_FRAME_JUMP_MM) teleportCount += 1;
      }
    }
    prevTrackPos.hat.copy(currTrackPos.hat);
    prevTrackPos.shoeL.copy(currTrackPos.shoeL);
    prevTrackPos.shoeR.copy(currTrackPos.shoeR);
    hasPrevTrack = true;
  }

  /**
   * Advance the hand-owned prop manipulation sequence deterministically.
   */
  const FIXED_STEP = 1 / 60;
  let stepAccum = 0;

  function update(dt) {
    ensureInit();
    if (activeSequence === "idle") {
      stepAccum = 0;
      return;
    }
    const clampedDt = Math.min(0.05, Math.max(0, dt));
    if (clampedDt <= FIXED_STEP + 1e-4) {
      stepOnce(clampedDt);
      return;
    }
    stepAccum += clampedDt;
    let substeps = 0;
    while (stepAccum >= FIXED_STEP - 1e-5 && substeps < 6 && activeSequence !== "idle") {
      stepOnce(FIXED_STEP);
      stepAccum = Math.max(0, stepAccum - FIXED_STEP);
      substeps++;
    }
  }

  function stepOnce(stepDt) {
    if (activeSequence === "idle") return;
    seqTime += stepDt;
    const p = clamp(seqTime / seqDuration, 0, 1);

    if (activeSequence === "sleep") {
      // Phase A: reach_hat (0.00 -> 0.16)
      if (p < 0.16) {
        currentPhase = "reach_hat";
      } else if (p < 0.44) {
        // Phase B: remove_and_place_hat (0.16 -> 0.44)
        markPhaseCompleted("reach_hat");
        currentPhase = "remove_and_place_hat";
        if (ownership.hat === "worn") {
          getWornAnchorWorld("hat", carryStart.hat);
          hatProp.mesh.position.copy(carryStart.hat);
          switchOwnership("hat", "in_hand_R");
        }
        const u = (p - 0.16) / 0.28;
        carryAlongArc(
          hatProp.mesh,
          carryStart.hat,
          lastBedside.hatPos,
          u,
          0.08,
          [0, 0, 0],
          [0.06, lastBedside.hatYaw, -0.04]
        );
      } else if (p < 0.84) {
        // Ensure hat cleanly placed
        if (ownership.hat !== "placed_bedside") {
          hatProp.mesh.position.copy(lastBedside.hatPos);
          hatProp.mesh.rotation.set(0.06, lastBedside.hatYaw, -0.04);
          switchOwnership("hat", "placed_bedside");
          markPhaseCompleted("remove_and_place_hat");
        }
        currentPhase = "remove_shoes";
        if (p < 0.64) {
          // Left shoe: reach (0.44..0.48), carry (0.48..0.64)
          if (p >= 0.48) {
            if (ownership.shoeL === "worn") {
              getWornAnchorWorld("shoeL", carryStart.shoeL);
              shoeLProp.mesh.position.copy(carryStart.shoeL);
              switchOwnership("shoeL", "in_hand_L");
            }
            const uL = clamp((p - 0.48) / 0.16, 0, 1);
            carryAlongArc(
              shoeLProp.mesh,
              carryStart.shoeL,
              lastBedside.shoeLPos,
              uL,
              0.05,
              [0, 0, 0],
              [0, lastBedside.shoeYaw + 0.08, 0]
            );
          }
        } else {
          if (ownership.shoeL !== "placed_bedside") {
            shoeLProp.mesh.position.copy(lastBedside.shoeLPos);
            shoeLProp.mesh.rotation.set(0, lastBedside.shoeYaw + 0.08, 0);
            switchOwnership("shoeL", "placed_bedside");
          }
          // Right shoe: reach (0.64..0.68), carry (0.68..0.84)
          if (p >= 0.68) {
            if (ownership.shoeR === "worn") {
              getWornAnchorWorld("shoeR", carryStart.shoeR);
              shoeRProp.mesh.position.copy(carryStart.shoeR);
              switchOwnership("shoeR", "in_hand_R");
            }
            const uR = clamp((p - 0.68) / 0.16, 0, 1);
            carryAlongArc(
              shoeRProp.mesh,
              carryStart.shoeR,
              lastBedside.shoeRPos,
              uR,
              0.05,
              [0, 0, 0],
              [0, lastBedside.shoeYaw - 0.10, 0]
            );
          }
        }
      } else {
        // Phase D: climb_and_lie (0.84 -> 1.00)
        if (ownership.shoeR !== "placed_bedside") {
          shoeRProp.mesh.position.copy(lastBedside.shoeRPos);
          shoeRProp.mesh.rotation.set(0, lastBedside.shoeYaw - 0.10, 0);
          switchOwnership("shoeR", "placed_bedside");
          markPhaseCompleted("remove_shoes");
        }
        currentPhase = "climb_and_lie";
        if (p >= 1) {
          markPhaseCompleted("climb_and_lie");
          activeSequence = "idle";
        }
      }
    } else if (activeSequence === "wake") {
      // Phase A: wake_sit_up (0.00 -> 0.14)
      if (p < 0.14) {
        currentPhase = "wake_sit_up";
      } else if (p < 0.56) {
        // Phase B: put_on_shoes (0.14 -> 0.56)
        markPhaseCompleted("wake_sit_up");
        currentPhase = "put_on_shoes";
        if (p < 0.35) {
          if (ownership.shoeR !== "worn") {
            if (ownership.shoeR === "placed_bedside") {
              carryStart.shoeR.copy(shoeRProp.mesh.position);
              switchOwnership("shoeR", "in_hand_R");
            }
            const uR = clamp((p - 0.14) / 0.21, 0, 1);
            getWornAnchorWorld("shoeR", _tmpB);
            carryAlongArc(
              shoeRProp.mesh,
              carryStart.shoeR,
              _tmpB,
              uR,
              0.05,
              [0, lastBedside.shoeYaw - 0.10, 0],
              [0, 0, 0]
            );
          }
        } else {
          if (ownership.shoeR !== "worn") {
            switchOwnership("shoeR", "worn");
          }
          if (ownership.shoeL !== "worn") {
            if (ownership.shoeL === "placed_bedside") {
              carryStart.shoeL.copy(shoeLProp.mesh.position);
              switchOwnership("shoeL", "in_hand_L");
            }
            const uL = clamp((p - 0.35) / 0.21, 0, 1);
            getWornAnchorWorld("shoeL", _tmpB);
            carryAlongArc(
              shoeLProp.mesh,
              carryStart.shoeL,
              _tmpB,
              uL,
              0.05,
              [0, lastBedside.shoeYaw + 0.08, 0],
              [0, 0, 0]
            );
          }
        }
      } else if (p < 0.88) {
        // Phase C: put_on_hat (0.56 -> 0.88)
        if (ownership.shoeL !== "worn") {
          switchOwnership("shoeL", "worn");
          markPhaseCompleted("put_on_shoes");
        }
        currentPhase = "put_on_hat";
        if (ownership.hat !== "worn") {
          if (ownership.hat === "placed_bedside") {
            carryStart.hat.copy(hatProp.mesh.position);
            switchOwnership("hat", "in_hand_R");
          }
          const uH = clamp((p - 0.56) / 0.32, 0, 1);
          getWornAnchorWorld("hat", _tmpB);
          carryAlongArc(
            hatProp.mesh,
            carryStart.hat,
            _tmpB,
            uH,
            0.08,
            [0.06, lastBedside.hatYaw, -0.04],
            [0, 0, 0]
          );
        }
      } else {
        // Phase D: wake_stand (0.88 -> 1.00)
        if (ownership.hat !== "worn") {
          switchOwnership("hat", "worn");
          markPhaseCompleted("put_on_hat");
        }
        currentPhase = "wake_stand";
        if (p >= 1) {
          markPhaseCompleted("wake_stand");
          activeSequence = "idle";
        }
      }
    }

    recordFrameJumps();
  }

  /**
   * Subtle rotation-only arm/torso reach overlay during active prop manipulation.
   * Called strictly inside the active single bone owner (SitSolver / RoamRest) -> 0 bone stretch, 0 conflicts.
   */
  function applyReachOverlay(bones) {
    if (!bones || activeSequence === "idle") return;
    const p = clamp(seqTime / seqDuration, 0, 1);
    const armR = bones.UpperArmR;
    const foreR = bones.ForearmR;
    const armL = bones.UpperArmL;
    const foreL = bones.ForearmL;
    const spine = bones.Spine1;

    if (currentPhase === "reach_hat" || currentPhase === "remove_and_place_hat" || currentPhase === "put_on_hat") {
      const w = currentPhase === "reach_hat"
        ? smoothstep(p / 0.16)
        : currentPhase === "remove_and_place_hat"
          ? Math.sin(clamp((p - 0.16) / 0.28, 0, 1) * Math.PI)
          : Math.sin(clamp((p - 0.56) / 0.32, 0, 1) * Math.PI);
      if (armR) {
        armR.rotation.x -= 1.05 * w;
        armR.rotation.z -= 0.24 * w;
      }
      if (foreR) foreR.rotation.x += 0.85 * w;
    } else if (currentPhase === "remove_shoes" || currentPhase === "put_on_shoes") {
      const w = 0.75;
      if (spine) spine.rotation.x += 0.24 * w;
      if (ownership.shoeL === "in_hand_L" || currentPhase === "remove_shoes") {
        if (armL) armL.rotation.x -= 0.62 * w;
        if (foreL) foreL.rotation.x += 0.38 * w;
      }
      if (ownership.shoeR === "in_hand_R" || currentPhase === "put_on_shoes") {
        if (armR) armR.rotation.x -= 0.62 * w;
        if (foreR) foreR.rotation.x += 0.38 * w;
      }
    }
  }

  function resetDiagnostics() {
    maxFrameJumpMm = 0;
    teleportCount = 0;
    handOwnedTransitions = 0;
    sequencePhasesCompleted.length = 0;
    phaseSet.clear();
  }

  function getAccessoryDiagnostics() {
    ensureInit();
    return {
      ownership: { ...ownership },
      activeSequence,
      currentPhase,
      progress: activeSequence === "idle" ? 1 : +clamp(seqTime / seqDuration, 0, 1).toFixed(3),
      maxFrameJumpMm: +maxFrameJumpMm.toFixed(3),
      teleportCount,
      handOwnedTransitions,
      sequencePhasesCompleted: sequencePhasesCompleted.slice(),
      propWorldPositions: {
        hat: getPropCurrentWorld("hat", _tmpV).toArray().map((v) => +v.toFixed(4)),
        shoeL: getPropCurrentWorld("shoeL", _tmpV).toArray().map((v) => +v.toFixed(4)),
        shoeR: getPropCurrentWorld("shoeR", _tmpV).toArray().map((v) => +v.toFixed(4)),
      },
    };
  }

  function getState() {
    ensureInit();
    return {
      initialized,
      hatWorn: ownership.hat === "worn",
      shoesWorn: ownership.shoeL === "worn" && ownership.shoeR === "worn",
      ownership: { ...ownership },
      activeSequence,
      currentPhase,
      placedHatVisible: Boolean(hatProp?.mesh.visible),
      placedShoesVisible: Boolean(shoeLProp?.mesh.visible && shoeRProp?.mesh.visible),
      hatWorldPos: hatProp?.mesh.visible ? hatProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      shoeLWorldPos: shoeLProp?.mesh.visible ? shoeLProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      shoeRWorldPos: shoeRProp?.mesh.visible ? shoeRProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      maxFrameJumpMm: +maxFrameJumpMm.toFixed(3),
      teleportCount,
      sequencePhasesCompleted: sequencePhasesCompleted.slice(),
      audit: auditInfo,
    };
  }

  return {
    ensureInit,
    startSleepSequence,
    startWakeSequence,
    setSleepAccessoriesRemoved,
    update,
    applyReachOverlay,
    resetDiagnostics,
    getAccessoryDiagnostics,
    getState,
    isSequenceActive: () => activeSequence !== "idle",
  };
}
