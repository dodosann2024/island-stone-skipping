import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { Geo, puff } from './natureKit.js';
import { rng, fbm2, noise2, ss, clamp, lerp, GROTTO as G, CAVE, FALLS, DOCK, lakePt, lakeD } from './expansionLayout.js';

const C = (h) => new THREE.Color(h);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// 断裂的岩块：不规则的多面体，棱面清晰
export function chunkGeo(seed = 1, detail = 2) {
  const R = rng(seed * 389);
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const cuts = [];
  const nc = 7 + Math.floor(R() * 3);
  for (let i = 0; i < nc; i++) {
    const a = i / nc * 6.283 + R() * 0.7;
    cuts.push([V(Math.cos(a), (R() - 0.45) * 0.9, Math.sin(a)).normalize(), 0.62 + R() * 0.22]);
  }
  cuts.push([V((R() - 0.5) * 0.5, 1, (R() - 0.5) * 0.5).normalize(), 0.7 + R() * 0.15]);
  cuts.push([V((R() - 0.5) * 0.6, -1, (R() - 0.5) * 0.6).normalize(), 0.7]);
  const p = g.attributes.position, v = V();
  const shear = (R() - 0.5) * 0.25, notch = -0.2 + R() * 0.5, notchA = R() * 6.28;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.set(Math.sign(v.x) * Math.pow(Math.abs(v.x), 0.7), Math.sign(v.y) * Math.pow(Math.abs(v.y), 0.75), Math.sign(v.z) * Math.pow(Math.abs(v.z), 0.7));
    v.multiplyScalar(1.05 + (fbm2(v.x * 1.4 + v.y * 0.8 + seed * 3, v.z * 1.4 - v.y * 0.7, 3) - 0.5) * 0.35);
    for (const [n, d] of cuts) { const e = v.dot(n) - d; if (e > 0) v.addScaledVector(n, -e * 0.92); }
    // 一侧的断口台阶
    const side = Math.cos(Math.atan2(v.z, v.x) - notchA);
    const st = v.y > notch && side > 0 ? 1 - 0.12 * side * ss(v.y, notch, notch + 0.08) : 1;
    p.setXYZ(i, v.x * st + v.y * shear, v.y, v.z * st);
  }
  g.computeVertexNormals();
  const f = g.toNonIndexed(), P = f.attributes.position, N = f.attributes.normal;
  const a = V(), b = V(), c = V(), fn = V(), sn = V();
  for (let i = 0; i < P.count; i += 3) {
    a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1); c.fromBufferAttribute(P, i + 2);
    fn.subVectors(b, a).cross(c.sub(a)).normalize();
    for (let k = 0; k < 3; k++) { sn.fromBufferAttribute(N, i + k).lerp(fn, 0.55).normalize(); N.setXYZ(i + k, sn.x, sn.y, sn.z); }
  }
  return f;
}

const mkCore = (d) => { const g = new THREE.IcosahedronGeometry(1, d); g.deleteAttribute('normal'); g.deleteAttribute('uv'); return mergeVertices(g); };
const coreG0 = mkCore(0), coreG1 = mkCore(1);
// 不规则的层叠叶团：由许多小叶簇拼成，内部暗、顶部亮，轮廓破碎
export function foliageMass(L, R, cx, cy, cz, rx, ry, rz, pal, { cards = 60, card = 0.5, sway = 1, crown = null, cores = 3, fine = true } = {}) {
  L.hasUv = true;
  const [dark, mid, light] = pal;
  const o = V(), a = V(), b = V(), f = V(), n = V(), up = V(0, 1, 0), c = new THREE.Color();
  const Cr = crown || [cx, cy, cz, Math.max(rx, rz)];
  const nrmAt = (x, y, z, out) => {
    out.set((x - cx) / rx * 0.5 + (x - Cr[0]) / Cr[3] * 0.7, (y - cy) / ry * 0.5 + (y - Cr[1]) / Cr[3] * 0.7 + 0.45, (z - cz) / rz * 0.5 + (z - Cr[2]) / Cr[3] * 0.7);
    if (out.lengthSq() < 1e-4) out.set(0, 1, 0);
    return out.normalize();
  };
  // 几个子团块
  const subs = [];
  const ns = 4 + Math.floor(R() * 3);
  for (let i = 0; i < ns; i++) {
    const an = R() * 6.283, d = i ? 0.35 + R() * 0.4 : 0;
    subs.push([cx + Math.cos(an) * rx * d, cy + (R() - 0.4) * ry * 0.7, cz + Math.sin(an) * rz * d, 0.45 + R() * 0.3]);
  }
  // 暗色内核，让叶团有体积
  for (const S of subs.slice(0, cores)) {
    const coreG = fine ? coreG1 : coreG0;
    const b0 = L.p.length / 3, CP = coreG.attributes.position;
    for (let i = 0; i < CP.count; i++) {
      const x = S[0] + CP.getX(i) * rx * S[3] * 0.6, y = S[1] + CP.getY(i) * ry * S[3] * 0.62, z = S[2] + CP.getZ(i) * rz * S[3] * 0.6;
      nrmAt(x, y, z, n);
      c.copy(dark).lerp(mid, clamp(0.35 + n.y * 0.5, 0.15, 0.9));
      L.v(x, y, z, n.x, n.y, n.z, c, sway * 0.4);
    }
    for (let i = 0; i < coreG.index.count; i++) L.i.push(b0 + coreG.index.getX(i));
  }
  for (let i = 0; i < cards; i++) {
    const S = subs[i % ns];
    const an = R() * 6.283, w = Math.acos(1 - R() * 1.7);
    const dx = Math.sin(w) * Math.cos(an), dy = Math.cos(w), dz = Math.sin(w) * Math.sin(an);
    const rr = i % 3 === 0 ? 0.3 + R() * 0.4 : 0.6 + R() * 0.45;
    o.set(S[0] + dx * rx * S[3] * rr, S[1] + dy * ry * S[3] * rr * 1.2, S[2] + dz * rz * S[3] * rr);
    f.set(dx + (R() - 0.5) * 1.0, dy * 0.6 + 0.25 + (R() - 0.5) * 0.8, dz + (R() - 0.5) * 1.0).normalize();
    a.crossVectors(up, f); if (a.lengthSq() < 1e-3) a.set(1, 0, 0); a.normalize();
    b.crossVectors(f, a).normalize();
    const rot = R() * 6.28; a.applyAxisAngle(f, rot); b.applyAxisAngle(f, rot);
    nrmAt(o.x, o.y, o.z, n);
    const hgt = clamp((o.y - (Cr[1] - Cr[3] * 0.6)) / (Cr[3] * 1.2), 0, 1);
    const depth = clamp(Math.hypot((o.x - Cr[0]) / Cr[3], (o.z - Cr[2]) / Cr[3]), 0, 1);
    const t = clamp(hgt * 0.5 + (n.y * 0.5 + 0.5) * 0.5 + depth * 0.1 + (R() - 0.5) * 0.25 - 0.12, 0, 1);
    if (t < 0.5) c.copy(dark).lerp(mid, t * 2); else c.copy(mid).lerp(light, (t - 0.5) * 2);
    const s = card * (0.7 + R() * 0.6);
    L.card(o, a, b, s * 1.15, s * 0.9, c, n, sway, 0, nrmAt);
  }
}

const PAL = [
  [0x234a26, 0x4f8234, 0xa6c858], [0x2c5a2a, 0x6a9a3a, 0xc0d466], [0x1f4630, 0x427c40, 0x92be5c], [0x2e5224, 0x5e8a30, 0xb4c45a], [0x284e28, 0x5a8c38, 0xaccc5c],
].map((p) => p.map(C));

export function groveTreeGeo(kind, seed) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const pal = PAL[kind % PAL.length];
  const wood = C(0x5e4a3a);
  const bark = (c, t, a, x, y) => c.multiplyScalar(0.85 + 0.2 * (0.5 + 0.5 * Math.sin(a * 5 + y * 1.7 + seed)));
  const H = [1.6, 2.2, 1.3, 1.9, 1.7][kind % 5];
  const spread = [1.9, 1.4, 2.1, 1.7, 1.8][kind % 5];
  const la = R() * 6.283, lean = 0.4 + R() * 0.6;
  const at = (t) => [Math.cos(la) * lean * t * t + Math.sin(t * 4 + seed) * 0.08, H * t, Math.sin(la) * lean * t * t];
  T.limb([[0, -0.8, 0], at(0.35), at(0.7), at(1)], 0.22, 0.09, wood, 7, 8, bark, (t, a) => 1 + Math.max(0, 1 - t * 3.2) ** 2 * (0.5 + 0.25 * Math.sin(a * 5 + seed)));
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 6.28 + R() * 0.5, r = 0.5 + R() * 0.3;
    T.limb([[Math.cos(a) * 0.1, 0.3, Math.sin(a) * 0.1], [Math.cos(a) * r * 0.55, 0.04, Math.sin(a) * r * 0.55], [Math.cos(a + 0.2) * r, -0.35, Math.sin(a + 0.2) * r]], 0.11, 0.03, wood, 3, 5, bark);
  }
  const top = at(1);
  const crown = [top[0], H + 0.8, top[2], spread + 0.6];
  const nb = 5 + (kind % 2);
  for (let i = 0; i < nb; i++) {
    const o = at(0.55 + R() * 0.45);
    const a = la + i * 2.4 + (R() - 0.5) * 0.9;
    const d = spread * (0.55 + R() * 0.5);
    const e = [o[0] + Math.cos(a) * d, o[1] + 0.3 + R() * 0.9, o[2] + Math.sin(a) * d];
    T.limb([o, [(o[0] + e[0]) / 2, o[1] + 0.15, (o[2] + e[2]) / 2], e], 0.08, 0.02, wood, 3, 5, bark);
    const s = 0.8 + R() * 0.5;
    foliageMass(L, R, e[0], e[1] + 0.25, e[2], s * 1.2, s * 0.8, s * 1.1, pal, { cards: 52, card: 0.64, crown, cores: 3 });
  }
  foliageMass(L, R, top[0], H + 1.2, top[2], spread * 0.9, 0.9, spread * 0.85, pal, { cards: 80, card: 0.72, crown });
  foliageMass(L, R, top[0] * 0.7, H + 0.3, top[2] * 0.7, spread * 0.8, 0.5, spread * 0.75, pal, { cards: 40, card: 0.6, crown });
  return { trunk: T.build(), leaves: L.build() };
}

export function thicketGeo(kind, seed) {
  const R = rng(seed), L = new Geo();
  const pal = PAL[(kind + 1) % PAL.length];
  const crown = [0, 0.25, 0, 0.9];
  const sh = [[0.75, 0.4, 0.6], [0.6, 0.5, 0.55], [0.9, 0.32, 0.55], [0.6, 0.42, 0.7]][kind % 4];
  const parts = [[0, sh[1] * 0.8, 0, 1], [sh[0] * 0.6, sh[1] * 0.5, 0.15, 0.7], [-sh[0] * 0.55, sh[1] * 0.55, -0.2, 0.65], [0.1, sh[1] * 1.3, -sh[2] * 0.3, 0.55]];
  parts.forEach(([x, y, z, s], i) => puff(L, R, x + (R() - 0.5) * 0.1, y, z, sh[0] * 0.7 * s, sh[1] * 0.95 * s, sh[2] * 0.75 * s, pal, { cards: i ? 8 : 14, card: 0.42, crown, sway: 0.5, core: i === 0, coreK: 0.5 }));
  return L.build();
}
