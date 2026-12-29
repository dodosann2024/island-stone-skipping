import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { Geo, puff, palette } from './natureKit.js';
import { rng, fbm2, noise2, clamp } from './expansionLayout.js';

const C = (h) => new THREE.Color(h);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

function ico(detail) {
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  return mergeVertices(g);
}
const n3 = (x, y, z, s) => fbm2(x * 1.3 + y * 0.7 + s * 5.1, z * 1.3 - y * 0.9 + s * 2.3, 3) - 0.5;

// 风化的崖石：宽扁不规则的层状岩体，棱角略作磨圆
export function cliffRockGeo(seed = 1) {
  const R = rng(seed * 131), g = ico(2);
  const cuts = [];
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + R() * 0.6; cuts.push([V(Math.cos(a), (R() - 0.4) * 0.6, Math.sin(a)).normalize(), 0.6 + R() * 0.25]); }
  cuts.push([V((R() - 0.5) * 0.6, 1, (R() - 0.5) * 0.6).normalize(), 0.72 + R() * 0.15]);
  const p = g.attributes.position, v = V();
  const tilt = (R() - 0.5) * 0.3, l1 = -0.3 + R() * 0.3, l2 = 0.25 + R() * 0.25;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.set(Math.sign(v.x) * Math.pow(Math.abs(v.x), 0.75), Math.sign(v.y) * Math.pow(Math.abs(v.y), 0.7), Math.sign(v.z) * Math.pow(Math.abs(v.z), 0.75));
    v.multiplyScalar(1 + n3(v.x, v.y, v.z, seed) * 0.3);
    for (const [n, d] of cuts) { const e = v.dot(n) - d; if (e > 0) v.addScaledVector(n, -e * 0.9); }
    const yy = v.y + tilt * v.x;
    const st = 1 - 0.08 * clamp((yy - l1) / 0.15, 0, 1) - 0.08 * clamp((yy - l2) / 0.15, 0, 1);
    p.setXYZ(i, v.x * st, v.y, v.z * st);
  }
  g.computeVertexNormals();
  const f = g.toNonIndexed(), P = f.attributes.position, N = f.attributes.normal;
  const a = V(), b = V(), c = V(), fn = V(), sn = V();
  for (let i = 0; i < P.count; i += 3) {
    a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1); c.fromBufferAttribute(P, i + 2);
    fn.subVectors(b, a).cross(c.sub(a)).normalize();
    for (let k = 0; k < 3; k++) { sn.fromBufferAttribute(N, i + k).lerp(fn, 0.4).normalize(); N.setXYZ(i + k, sn.x, sn.y, sn.z); }
  }
  return f;
}

// 棱面清晰的湖岸石：多个切面削出石块，棱角略作磨圆
export function shoreRockGeo(seed = 1, detail = 2) {
  const R = rng(seed * 71), g = ico(detail);
  const cuts = [];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * 6.283 + R() * 0.5;
    cuts.push([V(Math.cos(a), (R() - 0.35) * 1.1, Math.sin(a)).normalize(), 0.55 + R() * 0.25]);
  }
  cuts.push([V(R() - 0.5, 1, R() - 0.5).normalize(), 0.5 + R() * 0.25]);
  const p = g.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.set(Math.sign(v.x) * Math.pow(Math.abs(v.x), 0.8), Math.sign(v.y) * Math.pow(Math.abs(v.y), 0.85), Math.sign(v.z) * Math.pow(Math.abs(v.z), 0.8));
    v.multiplyScalar(1.08 + n3(v.x, v.y, v.z, seed) * 0.25);
    for (const [n, d] of cuts) { const e = v.dot(n) - d; if (e > 0) v.addScaledVector(n, -e * 0.95); }
    if (v.y < -0.4) v.y = -0.4 + (v.y + 0.4) * 0.6;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  // 混合平面法线，让石面更利落
  const f = g.toNonIndexed();
  const P = f.attributes.position, N = f.attributes.normal;
  const a = V(), b = V(), c = V(), fn = V(), sn = V();
  for (let i = 0; i < P.count; i += 3) {
    a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1); c.fromBufferAttribute(P, i + 2);
    fn.subVectors(b, a).cross(c.sub(a)).normalize();
    for (let k = 0; k < 3; k++) { sn.fromBufferAttribute(N, i + k).lerp(fn, 0.85).normalize(); N.setXYZ(i + k, sn.x, sn.y, sn.z); }
  }
  return f;
}

export function pebbleGeo(seed = 1) {
  const g = ico(0), p = g.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(1 + n3(v.x, v.y, v.z, seed) * 0.5);
    p.setXYZ(i, v.x, v.y < 0 ? v.y * 0.5 : v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

// 湖畔树：外扩根系、倾斜分叉的树干与不对称的层叠树冠
export function lakeTreeGeo(kind, seed) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const S = [
    { h: 1.8, lean: 0.6, spread: 1.8, flat: 0.58, n: 7, pal: palette(0x234a26, 0x4f8234, 0x9cc254), wood: 0x6a5240, tile: 0 },
    { h: 2.6, lean: 0.3, spread: 1.15, flat: 1.05, n: 8, pal: palette(0x2c5a2a, 0x6a9a3a, 0xc0d466), wood: 0x7a6650, tile: 0 },
    { h: 1.5, lean: 1.0, spread: 1.9, flat: 0.48, n: 6, pal: palette(0x1f4630, 0x3f7a40, 0x86b85a), wood: 0x5e4a3c, tile: 0 },
    { h: 2.1, lean: 0.4, spread: 1.5, flat: 0.8, n: 7, pal: palette(0x2e5224, 0x5e8a30, 0xb4c45a), wood: 0x70584a, tile: 0 },
    { h: 2.4, lean: 0.6, spread: 1.4, flat: 0.7, n: 6, pal: palette(0x3a6a2c, 0x78a640, 0xc4dc6c), wood: 0x6e5a48, tile: 2, willow: true },
  ][kind];
  const wood = C(S.wood);
  const bark = (c, t, a, x, y) => c.multiplyScalar(0.88 + 0.2 * (0.5 + 0.5 * Math.sin(a * 5 + y * 1.7 + seed)));
  const la = R() * 6.28, lx = Math.cos(la) * S.lean, lz = Math.sin(la) * S.lean;
  const at = (t) => [lx * t * t + Math.sin(t * 3 + seed) * 0.06, S.h * t, lz * t * t];
  T.limb([[0, -0.8, 0], at(0.3), at(0.65), at(1)], 0.24, 0.1, wood, 8, 9, bark, (t, a) => 1 + Math.max(0, 1 - t * 3.2) ** 2 * (0.5 + 0.25 * Math.sin(a * 5 + seed)));
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 6.28 + R() * 0.5, r = 0.55 + R() * 0.25;
    T.limb([[Math.cos(a) * 0.12, 0.35, Math.sin(a) * 0.12], [Math.cos(a) * r * 0.55, 0.06, Math.sin(a) * r * 0.55], [Math.cos(a + 0.2) * r, -0.35, Math.sin(a + 0.2) * r]], 0.12, 0.03, wood, 4, 6, bark);
  }
  const top = at(1);
  const crown = [top[0], S.h + 0.9, top[2], S.spread + 0.9];
  const lobes = [];
  for (let i = 0; i < S.n; i++) {
    const t = 0.55 + (i / S.n) * 0.45;
    const o = at(t);
    const a = la + i * 2.4 + (R() - 0.5) * 0.7;
    const d = S.spread * (0.6 + R() * 0.5) * (1 - (i / S.n) * 0.35);
    const y = o[1] + 0.5 + R() * 0.7 + (kind === 1 ? i * 0.12 : 0);
    const e = [o[0] + Math.cos(a) * d, y, o[2] + Math.sin(a) * d];
    T.limb([o, [(o[0] + e[0]) / 2, o[1] + (y - o[1]) * 0.35, (o[2] + e[2]) / 2], e], 0.09, 0.025, wood, 4, 5, bark);
    lobes.push([e[0], e[1] + 0.1, e[2], 0.85 + R() * 0.4]);
  }
  lobes.push([top[0], S.h + 1.2, top[2], 1.1]);
  lobes.push([top[0] * 0.8, S.h + 0.4, top[2] * 0.8, 1.0]);
  for (const [x, y, z, s] of lobes) {
    puff(L, R, x, y, z, s * 1.1, s * S.flat, s * 1.05, S.pal, { cards: 26, card: 0.66, crown, coreK: 0.5 });
    for (let k = 0; k < 2; k++) {
      const a = R() * 6.28;
      puff(L, R, x + Math.cos(a) * s * 0.8, y + (R() - 0.4) * s * S.flat, z + Math.sin(a) * s * 0.8, s * 0.5, s * S.flat * 0.6, s * 0.5, S.pal, { cards: 7, card: 0.46, crown, core: false });
    }
    if (S.willow) for (let k = 0; k < 9; k++) {
      const a = k / 9 * 6.28 + R() * 0.4, len = 0.7 + R() * 0.5;
      const o = V(x + Math.cos(a) * s * 0.85, y - len * 0.25, z + Math.sin(a) * s * 0.85);
      const b0 = L.p.length / 3;
      L.card(o, V(-Math.sin(a), 0, Math.cos(a)), V(0, 1, 0), 1.0, len, S.pal[1].clone().lerp(S.pal[2], R() * 0.7), V(Math.cos(a), 0.6, Math.sin(a)).normalize(), 1, 2);
      L.s[b0 + 2] = L.s[b0 + 3] = 0.3;
    }
  }
  for (let i = 0; i < L.n.length; i += 3) if (Math.hypot(L.n[i], L.n[i + 1], L.n[i + 2]) < 0.5) { L.n[i] = 0; L.n[i + 1] = 1; L.n[i + 2] = 0; }
  return { trunk: T.build(), leaves: L.build(), r: 0.26, h: S.h + 2 };
}

// 成簇的灌木：几种轮廓
export function lakeBushGeo(kind, seed) {
  const R = rng(seed), L = new Geo();
  const pals = [palette(0x264e24, 0x548a34, 0xa2c858), palette(0x2e5a2a, 0x6a9a3c, 0xbcd46a), palette(0x1f4630, 0x447c3c, 0x8cba58)];
  const pal = pals[kind % 3];
  const crown = [0, 0.3, 0, 0.8];
  const parts = kind === 0 ? [[0, 0.3, 0, 0.5, 0.4], [0.38, 0.2, 0.1, 0.35, 0.28], [-0.3, 0.22, -0.2, 0.38, 0.3]]
    : kind === 1 ? [[0, 0.22, 0, 0.62, 0.3], [0.5, 0.16, 0.05, 0.4, 0.22], [-0.45, 0.18, 0.15, 0.42, 0.24], [0.1, 0.4, -0.1, 0.3, 0.22]]
    : [[0, 0.42, 0, 0.42, 0.5], [0.25, 0.25, 0.2, 0.32, 0.3], [-0.2, 0.7, 0, 0.28, 0.3]];
  parts.forEach(([x, y, z, r, h], i) => puff(L, R, x, y, z, r, h, r, pal, { cards: i ? 8 : 16, card: 0.4, crown, sway: 0.6, core: i === 0 }));
  for (let i = 0; i < L.n.length; i += 3) if (Math.hypot(L.n[i], L.n[i + 1], L.n[i + 2]) < 0.5) { L.n[i] = 0; L.n[i + 1] = 1; L.n[i + 2] = 0; }
  return L.build();
}

// 弯曲的带状叶片
function blade(G, o, dir, h, w, lean, droop, c0, c1, seg = 4) {
  const dx = Math.cos(dir), dz = Math.sin(dir), base = G.p.length / 3, c = new THREE.Color();
  const n = V(dx * 0.35, 1, dz * 0.35).normalize();
  for (let k = 0; k <= seg; k++) {
    const t = k / seg, ww = w * (1 - t * t * 0.97) * (t < 0.2 ? 0.7 + t * 1.5 : 1);
    c.copy(c0).lerp(c1, t);
    const x = o.x + dx * lean * t * t, z = o.z + dz * lean * t * t, y = o.y + h * t - droop * t * t * t;
    G.v(x - dz * ww, y, z + dx * ww, n.x, n.y, n.z, c, t); G.v(x + dz * ww, y, z - dx * ww, n.x, n.y, n.z, c, t);
    if (k < seg) { const j = base + k * 2; G.i.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
  }
}
function stalk(G, a, b, r, col, sway = 1) {
  const base = G.p.length / 3;
  for (const [ax, az] of [[1, 0], [0, 1]]) {
    const i0 = G.p.length / 3;
    G.v(a.x - ax * r, a.y, a.z - az * r, 0, 1, 0, col, 0); G.v(a.x + ax * r, a.y, a.z + az * r, 0, 1, 0, col, 0);
    G.v(b.x + ax * r * 0.7, b.y, b.z + az * r * 0.7, 0, 1, 0, col, sway); G.v(b.x - ax * r * 0.7, b.y, b.z - az * r * 0.7, 0, 1, 0, col, sway);
    G.quad(i0, i0 + 1, i0 + 2, i0 + 3);
  }
  return base;
}
function tube(G, a, b, r, col, sway = 1, rad = 6) {
  const base = G.p.length / 3, c = new THREE.Color();
  const rings = [[0, 0.5], [0.12, 1], [0.88, 1], [1, 0.5]];
  rings.forEach(([t, k], j) => {
    for (let i = 0; i <= rad; i++) {
      const an = i / rad * 6.283, cx = Math.cos(an), cz = Math.sin(an);
      c.copy(col).multiplyScalar(0.8 + 0.3 * t);
      G.v(a.x + (b.x - a.x) * t + cx * r * k, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t + cz * r * k, cx, 0.4, cz, c, sway);
      if (j < rings.length - 1 && i < rad) { const q = base + j * (rad + 1) + i; G.i.push(q, q + rad + 1, q + 1, q + 1, q + rad + 1, q + rad + 2); }
    }
  });
}
function petal(G, o, dir, side, len, w, curl, c0, c1, sway, seg = 3) {
  const base = G.p.length / 3, c = new THREE.Color();
  const n = V(dir.x * 0.4, 1, dir.z * 0.4).normalize();
  for (let k = 0; k <= seg; k++) {
    const t = k / seg, ww = w * Math.sin(Math.PI * Math.min(0.98, t * 0.9 + 0.08));
    c.copy(c0).lerp(c1, t);
    const x = o.x + dir.x * len * t, y = o.y + dir.y * len * t + curl * t * t, z = o.z + dir.z * len * t;
    G.v(x - side.x * ww, y + ww * 0.3, z - side.z * ww, n.x, n.y, n.z, c, sway);
    G.v(x, y, z, n.x, n.y, n.z, c, sway);
    G.v(x + side.x * ww, y + ww * 0.3, z + side.z * ww, n.x, n.y, n.z, c, sway);
    if (k < seg) { const j = base + k * 3; G.i.push(j, j + 1, j + 3, j + 1, j + 4, j + 3, j + 1, j + 2, j + 4, j + 2, j + 5, j + 4); }
  }
}

// 芦苇丛
export function reedClumpGeo(seed = 3) {
  const R = rng(seed), G = new Geo(), o = V();
  const c0 = C(0x3e6a28), c1 = C(0x9cb850), dry = C(0xb8a860);
  for (let i = 0; i < 26; i++) {
    const a = R() * 6.28, r = Math.sqrt(R()) * 0.22;
    o.set(Math.cos(a) * r, -0.15, Math.sin(a) * r);
    const h = 0.6 + R() * 0.6;
    blade(G, o, a + (R() - 0.5), h, 0.016 + R() * 0.008, 0.12 + R() * 0.3, R() * 0.25, c0, R() < 0.15 ? dry : c1);
  }
  return G.build();
}
// 香蒲
export function cattailGeo(seed = 5) {
  const R = rng(seed), G = new Geo(), o = V();
  const c0 = C(0x3a6a2c), c1 = C(0x8cb04a);
  const dry = C(0xb4a85c);
  for (let i = 0; i < 14; i++) {
    const a = R() * 6.28, r = R() * 0.2;
    o.set(Math.cos(a) * r, -0.2, Math.sin(a) * r);
    blade(G, o, a + (R() - 0.5) * 0.8, 0.55 + R() * 0.7, 0.014 + R() * 0.01, 0.15 + R() * 0.4, R() * 0.4, c0, R() < 0.15 ? dry : c1);
  }
  const ns = 2 + (seed % 3);
  for (let i = 0; i < ns; i++) {
    const a = R() * 6.28, r = 0.05 + R() * 0.18, h = 0.75 + R() * 0.6, lean = 0.08 + R() * 0.22;
    const b = V(Math.cos(a) * r, -0.2, Math.sin(a) * r), t = V(b.x + Math.cos(a) * lean, h, b.z + Math.sin(a) * lean);
    stalk(G, b, t, 0.007, C(0x5a7a34));
    const len = 0.1 + R() * 0.1;
    const p0 = b.clone().lerp(t, 1 - (len + 0.07) / (h + 0.2)), p1 = b.clone().lerp(t, 1 - 0.07 / (h + 0.2));
    tube(G, p0, p1, 0.016 + R() * 0.008, C(R() < 0.5 ? 0x6a4630 : 0x7a5438));
  }
  return G.build();
}
// 鸢尾
export function irisGeo(seed = 7, f0 = 0x7a6ac8, f1 = 0xa898e8) {
  const R = rng(seed), G = new Geo(), o = V();
  const c0 = C(0x3c6e34), c1 = C(0x86b05a);
  for (let i = 0; i < 14; i++) {
    const a = (i % 2 ? 0 : Math.PI) + (R() - 0.5) * 1.6;
    o.set((R() - 0.5) * 0.12, -0.12, (R() - 0.5) * 0.12);
    blade(G, o, a, 0.45 + R() * 0.3, 0.02, 0.1 + R() * 0.2, 0.05, c0, c1, 3);
  }
  const F0 = C(f0), F1 = C(f1), Yc = C(0xf0d060);
  for (let i = 0; i < 3; i++) {
    const a = R() * 6.28, h = 0.55 + R() * 0.25;
    const b = V(0, -0.1, 0), t = V(Math.cos(a) * 0.1, h, Math.sin(a) * 0.1);
    stalk(G, b, t, 0.007, c0);
    for (let k = 0; k < 3; k++) {
      const e = k / 3 * 6.28 + a;
      petal(G, t, V(Math.cos(e), -0.1, Math.sin(e)).normalize(), V(-Math.sin(e), 0, Math.cos(e)), 0.07, 0.025, -0.03, F0, F1, 1, 2);
      const e2 = e + 1.05;
      petal(G, t, V(Math.cos(e2) * 0.4, 1, Math.sin(e2) * 0.4).normalize(), V(-Math.sin(e2), 0, Math.cos(e2)), 0.05, 0.016, 0, F1, F0, 1, 2);
    }
    petal(G, t, V(0.2, 1, 0).normalize(), V(0, 0, 1), 0.02, 0.012, 0, Yc, Yc, 1, 1);
  }
  return G.build();
}
// 水边的阔叶草
export function broadLeafGeo(seed = 9) {
  const R = rng(seed), G = new Geo();
  const c0 = C(0x2f5e2a), c1 = C(0x6a9a3e);
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * 6.28 + R() * 0.4, len = 0.22 + R() * 0.14;
    const o = V(Math.cos(a) * 0.03, -0.03, Math.sin(a) * 0.03);
    petal(G, o, V(Math.cos(a), 0.7 + R() * 0.5, Math.sin(a)).normalize(), V(-Math.sin(a), 0, Math.cos(a)), len, len * 0.32, -len * 0.35, c0, c1.clone().lerp(c0, R() * 0.4), 0.5, 3);
  }
  return G.build();
}
// 低矮的莎草
export function sedgeGeo(seed = 11) {
  const R = rng(seed), G = new Geo(), o = V();
  const c0 = C(0x3a6428), c1 = C(0x92b44e);
  for (let i = 0; i < 18; i++) {
    const a = R() * 6.28;
    o.set(Math.cos(a) * 0.05, -0.06, Math.sin(a) * 0.05);
    blade(G, o, a, 0.25 + R() * 0.2, 0.012, 0.15 + R() * 0.15, 0.12, c0, c1, 3);
  }
  return G.build();
}

// 睡莲叶：轮廓、缺口、卷边各不相同
export function lilyPadGeo(seed = 1) {
  const R = rng(seed * 31), G = new Geo(), n = 32, c = new THREE.Color();
  const mid = C(0x5e9a3e), edge = C(0x356e30), vein = C(0x92bc58), rim = C(0x8a7a40), deep = C(0x2a5e2c);
  const rings = [0, 0.35, 0.7, 0.9, 1];
  const gap = [0.04, 0.12, 0.22, 0.08, 0.3][seed % 5];
  const ecc = 0.85 + R() * 0.15, curl = 0.005 + R() * 0.03, ph = R() * 6.28, lobes = 2 + Math.floor(R() * 3);
  for (let i = 0; i <= n; i++) {
    const a = gap + i / n * (Math.PI * 2 - gap * 2);
    const rr = 0.3 * (1 + 0.07 * Math.sin(a * lobes + ph) + 0.025 * Math.sin(a * 11 + seed));
    rings.forEach((t, j) => {
      const wv = Math.sin(a * 4 + ph);
      const wave = wv * 0.01 * t + curl * Math.pow(t, 3) * (0.6 + 0.4 * Math.sin(a * 2 + ph));
      const vn = Math.pow(Math.abs(Math.sin(a * 6 + ph)), 8) * (1 - t * 0.7);
      const mott = noise2(Math.cos(a) * t * 2.5 + seed * 3, Math.sin(a) * t * 2.5);
      c.copy(mid).lerp(edge, t * 0.9).lerp(deep, (1 - mott) * 0.45).lerp(vein, vn * 0.3 + (1 - t) * 0.2);
      if (j === rings.length - 1) c.lerp(rim, 0.35);
      const nx = Math.cos(a) * (0.1 + t * 0.3) - Math.sin(a) * wv * 0.2, nz = Math.sin(a) * (0.1 + t * 0.3) + Math.cos(a) * wv * 0.2;
      G.v(Math.cos(a) * rr * t, 0.004 + wave, Math.sin(a) * rr * t * ecc, nx, 1, nz, c);
      if (i < n && j < rings.length - 1) { const q = i * rings.length + j, q2 = q + rings.length; G.i.push(q, q2, q + 1, q + 1, q2, q2 + 1); }
    });
  }
  return G.build();
}
// 荷花：分明的尖瓣、白底粉尖与金黄花心
export function lotusGeo(seed = 1, tint = 0xee7aa4) {
  const R = rng(seed), G = new Geo();
  const o = V(0, 0.02, 0), d = V(), s = V(), nrm = V();
  const w0 = C(0xfff4f6), t1 = C(tint), t2 = C(tint).lerp(w0, 0.25);
  for (let ring = 0; ring < 4; ring++) {
    const cnt = 10 - ring, len = 0.14 - ring * 0.022, lift = 0.25 + ring * 0.35;
    for (let i = 0; i < cnt; i++) {
      const a = i / cnt * 6.28 + ring * 0.35 + (R() - 0.5) * 0.15;
      d.set(Math.cos(a), lift * 1.6 + (R() - 0.5) * 0.15, Math.sin(a)).normalize();
      s.set(-Math.sin(a), 0, Math.cos(a));
      nrm.set(Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5).normalize();
      const L = len * (0.92 + R() * 0.16);
      G.leaf(o, d, s, L, L * 0.32, w0, ring % 2 ? t2 : t1, nrm, 0);
    }
  }
  G.add(new THREE.SphereGeometry(0.032, 8, 6), new THREE.Matrix4().makeTranslation(0, 0.065, 0), (v, n, c) => c.set(0xf6c040));
  return G.build();
}
// 含苞的荷花
export function lotusBudGeo() {
  const G = new Geo(), R = rng(17);
  const o = V(0, 0.06, 0), d = V(), s = V(), nrm = V();
  G.limb([[0, -0.02, 0], [0.005, 0.03, 0], [0, 0.07, 0]], 0.008, 0.006, C(0x5a8a3a), 2, 5);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * 6.28 + R() * 0.2;
    o.set(Math.cos(a) * 0.012, 0.06, Math.sin(a) * 0.012);
    d.set(Math.cos(a) * 0.12, 1, Math.sin(a) * 0.12).normalize();
    s.set(-Math.sin(a), 0, Math.cos(a));
    nrm.set(Math.cos(a), 0.5, Math.sin(a)).normalize();
    G.leaf(o, d, s, 0.1, 0.03, C(0xffeef2), C(0xee7aa4), nrm, 0);
  }
  return G.build();
}
