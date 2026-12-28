import * as THREE from 'three';
import { Geo, puff, palette } from './natureKit.js';
import { rng } from './expansionLayout.js';

const C = (h) => new THREE.Color(h);

// 扭转起伏的枝干截面
const gnarl = (seed, k = 1) => (t, a) => 1 + k * (0.1 * Math.sin(a * 4 + t * 9 + seed) + 0.06 * Math.sin(a * 7 - t * 14 + seed * 2) + 0.08 * Math.sin(t * 11 + seed));
function bark(seed, amt = 0.18) {
  return (c, t, a, x, y, z) => { c.multiplyScalar(1 - amt / 2 + amt * (0.5 + 0.5 * Math.sin(a * 5 + y * 1.3 + seed))); };
}

// 高山红皮松：修长树干、舒展上扬的枝条与扁平通透的针叶垫
export function pineGeo(seed = 11) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const H = 8.0;
  const wood = C(0x9a5a3c);
  const lean = (R() - 0.5) * 0.3;
  const at = (y) => [lean * (y / H) + Math.sin(y * 0.8) * 0.04, y, 0];
  T.limb([[0, -0.4, 0], at(2), at(4.5), at(H)], 0.2, 0.04, wood, 20, 12, bark(seed), (t, a) => (1 + 0.35 * Math.max(0, 1 - t * 8)) * gnarl(seed, 0.6)(t, a));
  const pal = palette(0x2a4e26, 0x4a7a32, 0x8cb04a);
  const crown = [0, 5.6, 0, 2.6];
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = 3.0 + t * 4.4 + (R() - 0.5) * 0.2;
    const rad = 2.1 * (1 - t * 0.6);
    const n = i < 3 ? 3 : 2;
    const off = R() * 6.28;
    for (let k = 0; k < n; k++) {
      const a = off + k / n * Math.PI * 2 + (R() - 0.5) * 0.8;
      const len = rad * (0.75 + R() * 0.45);
      const dx = Math.cos(a), dz = Math.sin(a);
      const [bx, , bz] = at(y);
      const y0 = y + (R() - 0.5) * 0.4;
      const mid = [bx + dx * len * 0.5, y0 + 0.05, bz + dz * len * 0.5];
      const end = [bx + dx * len, y0 + 0.35 + len * 0.15, bz + dz * len];
      T.limb([[bx, y0, bz], mid, end], 0.08 * (1 - t * 0.4), 0.02, wood, 8, 7, bark(i + k), gnarl(i + k, 0.8));
      // 枝端的扁平针叶垫
      const s = 0.6 + len * 0.2;
      puff(L, R, end[0], end[1] + 0.1, end[2], s * 1.1, s * 0.35, s * 1.1, pal, { tile: 1, cards: 26, card: s * 0.75, crown, core: false });
      puff(L, R, mid[0] + dx * 0.4, mid[1] + 0.3, mid[2] + dz * 0.4, s * 0.65, s * 0.28, s * 0.65, pal, { tile: 1, cards: 10, card: s * 0.7, crown, core: false });
      // 侧枝
      const sa = a + (R() < 0.5 ? 0.8 : -0.8), sl = len * 0.45;
      const se = [mid[0] + Math.cos(sa) * sl, mid[1] + 0.3, mid[2] + Math.sin(sa) * sl];
      T.limb([mid, [(mid[0] + se[0]) / 2, mid[1] + 0.1, (mid[2] + se[2]) / 2], se], 0.035, 0.012, wood, 3, 4);
      puff(L, R, se[0], se[1] + 0.08, se[2], s * 0.6, s * 0.26, s * 0.6, pal, { tile: 1, cards: 10, card: s * 0.65, crown, core: false });
    }
  }
  const [tx] = at(H);
  puff(L, R, tx, H - 0.1, 0, 0.9, 0.4, 0.9, pal, { tile: 1, cards: 24, card: 0.7, crown, core: false });
  puff(L, R, tx, H + 0.35, 0, 0.5, 0.35, 0.5, pal, { tile: 1, cards: 8, card: 0.7, crown, core: false });
  return { trunk: T.build(), leaves: L.build(), r: 0.24, h: H };
}

// 橡树：粗壮带纵棱的灰褐树干、外扩根系、横向舒展的虬枝与蕾丝般的叶冠
export function oakGeo(seed = 21) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const wood = C(0x80705e);
  const flare = (t, a) => 1 + Math.max(0, 1 - t * 3.0) ** 2 * (0.6 + 0.3 * Math.sin(a * 6 + seed)) + 0.07 * Math.sin(a * 8 + t * 3);
  T.limb([[0, -0.6, 0], [0.08, 0.9, 0.03], [-0.05, 1.9, 0.06], [0.05, 2.8, 0]], 0.62, 0.4, wood, 16, 24, bark(seed, 0.25), flare);
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * 6.28 + R() * 0.4;
    T.limb([[Math.cos(a) * 0.3, 0.7, Math.sin(a) * 0.3], [Math.cos(a) * 0.8, 0.12, Math.sin(a) * 0.8], [Math.cos(a + 0.2) * 1.4, -0.3, Math.sin(a + 0.2) * 1.4]], 0.3, 0.05, wood, 8, 10, bark(i), gnarl(i));
  }
  const pal = palette(0x2a5428, 0x5a8c38, 0xa6c858);
  const crown = [0, 4.6, 0, 3.8];
  const lobes = [];
  // 四根横向舒展的虬枝
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * 6.28 + 0.4 + R() * 0.3, dx = Math.cos(a), dz = Math.sin(a);
    const reach = 2.6 + R() * 0.4, y0 = 2.0 + R() * 0.3;
    const p1 = [dx * 0.9, y0 + 0.35, dz * 0.9];
    const p2 = [dx * 1.8 + dz * 0.25, y0 + 0.5 + R() * 0.15, dz * 1.8 - dx * 0.25];
    const p3 = [dx * reach, y0 + 1.0 + R() * 0.2, dz * reach];
    T.limb([[0, y0, 0], p1, p2, p3], 0.32, 0.07, wood, 20, 14, bark(i, 0.25), gnarl(i));
    // 伸进叶冠的细枝
    for (let k = 0; k < 4; k++) {
      const o = k % 2 ? p2 : p3, ta = a + (R() - 0.5) * 2.2, tl = 0.6 + R() * 0.5;
      const e = [o[0] + Math.cos(ta) * tl, o[1] + 0.5 + R() * 0.5, o[2] + Math.sin(ta) * tl];
      T.limb([o, [(o[0] + e[0]) / 2 + (R() - 0.5) * 0.2, (o[1] + e[1]) / 2 - 0.05, (o[2] + e[2]) / 2], e], 0.06, 0.015, wood, 4, 5);
    }
    const sa = a + 0.6, sx = Math.cos(sa), sz = Math.sin(sa);
    const q = [p1[0] + sx * 1.1, y0 + 1.9, p1[2] + sz * 1.1];
    T.limb([p1, [(p1[0] + q[0]) / 2, y0 + 1.2, (p1[2] + q[2]) / 2], q], 0.13, 0.04, wood, 8, 8, bark(i + 3), gnarl(i + 3));
    const sb = a - 0.6, r2 = [p2[0] + Math.cos(sb) * 0.9, y0 + 1.2, p2[2] + Math.sin(sb) * 0.9];
    T.limb([p2, [(p2[0] + r2[0]) / 2, y0 + 0.8, (p2[2] + r2[2]) / 2], r2], 0.1, 0.03, wood, 5, 6);
    lobes.push([p3[0], p3[1] + 0.3, p3[2], 1.35]);
    lobes.push([r2[0], r2[1] + 0.3, r2[2], 1.15]);
    lobes.push([q[0], q[1] + 0.3, q[2], 1.35]);
  }
  T.limb([[0, 2.5, 0], [0.15, 3.8, 0], [0, 5.0, 0]], 0.3, 0.1, wood, 10, 12, bark(seed), gnarl(seed));
  lobes.push([0, 5.8, 0, 1.7], [0, 4.6, 0, 1.6]);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + 0.8; lobes.push([Math.cos(a) * 1.5, 5.0 + R() * 0.4, Math.sin(a) * 1.5, 1.35]); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; lobes.push([Math.cos(a) * 2.2, 3.9 + R() * 0.3, Math.sin(a) * 2.2, 1.15]); }
  for (const [x, y, z, s] of lobes) {
    puff(L, R, x, y, z, s * 1.12, s * 0.9, s * 1.12, pal, { cards: 70, card: 0.78, crown, coreK: 0.5 });
    for (let k = 0; k < 3; k++) {
      const a = R() * 6.28, e = (R() - 0.3) * 0.8;
      puff(L, R, x + Math.cos(a) * s * 0.75, y + e * s, z + Math.sin(a) * s * 0.75, s * 0.55, s * 0.45, s * 0.55, pal, { cards: 18, card: 0.62, crown, core: false });
    }
  }
  return { trunk: T.build(), leaves: L.build(), r: 0.7, h: 7.4 };
}

// 白桦：纤细高挑的树干 + 通透轻盈的叶簇
export function birchGeo(seed = 31) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const white = C(0xcfcbbb), mark = C(0x4a4038);
  const H = 7.6;
  const lean = (R() - 0.5) * 0.5;
  const pts = [[0, -0.3, 0], [lean * 0.3, 2.0, 0.05], [lean * 0.7, 4.4, -0.04], [lean, H, 0]];
  T.limb(pts, 0.13, 0.03, white, 24, 10, (c, t, a, x, y) => { if (y < 0.5) c.lerp(mark, 0.3 * (1 - Math.max(0, y) / 0.5)); });
  const pal = palette(0x35622a, 0x66943a, 0xa8c858);
  const crown = [lean, 5.4, 0, 2.2];
  for (let i = 0; i < 12; i++) {
    const t = i / 11, y0 = 2.6 + t * 4.4;
    const a = i * 2.4 + R() * 0.5, d = (1.5 - t * 0.8) * (0.8 + R() * 0.4);
    const bx = lean * (y0 / H);
    const x = bx + Math.cos(a) * d, z = Math.sin(a) * d, y = y0 + 0.9;
    T.limb([[bx, y0, 0], [bx + (x - bx) * 0.5, y0 + 0.5, z * 0.5], [x, y, z]], 0.04, 0.012, C(0x8a8070), 4, 5);
    const s = 0.65 + R() * 0.25;
    puff(L, R, x, y, z, s, s * 0.8, s, pal, { cards: 22, card: 0.5, crown, core: false });
    puff(L, R, x * 0.7, y - 0.2, z * 0.7, s * 0.6, s * 0.6, s * 0.6, pal, { cards: 8, card: 0.45, crown, core: false });
  }
  puff(L, R, lean, H + 0.1, 0, 0.6, 0.6, 0.6, pal, { cards: 14, card: 0.5, crown, core: false });
  return { trunk: T.build(), leaves: L.build(), r: 0.16, h: H };
}

// 崖壁上蓬松的绿树
export function cliffTreeGeo(seed = 41) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const wood = C(0x6e5440);
  T.limb([[0, -0.5, 0], [0.2, 1.2, 0.1], [0.1, 2.4, 0]], 0.2, 0.1, wood, 6, 8, bark(seed));
  const pal = palette(0x2a5428, 0x5a8c38, 0xa6c858);
  const crown = [0, 3, 0, 1.9];
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * 6.28, d = i ? 0.95 : 0;
    const x = Math.cos(a) * d, y = 2.7 + R() * 0.8 + (i ? 0 : 0.6), z = Math.sin(a) * d;
    if (i) T.limb([[0.1, 1.8, 0], [x * 0.5, 2.3, z * 0.5], [x, y, z]], 0.08, 0.03, wood, 3, 5);
    puff(L, R, x, y, z, 0.9, 0.72, 0.9, pal, { cards: 28, card: 0.65, crown });
  }
  return { trunk: T.build(), leaves: L.build(), r: 0.24, h: 4.2 };
}

export function bushGeo(seed = 51, pal = palette(0x2c5524, 0x5c8d36, 0xa8cc5c)) {
  const R = rng(seed), L = new Geo();
  const crown = [0, 0.3, 0, 0.7];
  puff(L, R, 0, 0.32, 0, 0.55, 0.42, 0.55, pal, { cards: 18, card: 0.42, crown, sway: 0.6 });
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + R();
    puff(L, R, Math.cos(a) * 0.35, 0.22, Math.sin(a) * 0.35, 0.36, 0.3, 0.36, pal, { cards: 5, card: 0.42, crown, sway: 0.6, core: false });
  }
  return L.build();
}

// 弯曲的羽状叶片：沿弧线分段的贴片
export function frond(G, o, dir, len, w, rise, droop, col, sway = 1, tile = 3, seg = 4) {
  G.hasUv = true;
  const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
  const n = new THREE.Vector3(dir.x * 0.4, 1, dir.z * 0.4).normalize();
  const u0 = tile * 0.25 + 0.014, u1 = tile * 0.25 + 0.248;
  const base = G.p.length / 3;
  for (let s = 0; s <= seg; s++) {
    const t = s / seg;
    const x = o.x + dir.x * len * t, z = o.z + dir.z * len * t;
    const y = o.y + len * (rise * t - droop * t * t);
    for (const sg of [-1, 1]) {
      G.v(x + side.x * w * 0.5 * sg, y - w * 0.08, z + side.z * w * 0.5 * sg, n.x, n.y, n.z, col, t * sway);
      G.uv[G.uv.length - 2] = sg < 0 ? u0 : u1; G.uv[G.uv.length - 1] = 0.004 + t * 0.992;
    }
    if (s < seg) { const i = base + s * 2; G.i.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); }
  }
}

// 蕨类 / 热带棕榈叶丛
export function fernGeo(seed = 71, size = 1) {
  const R = rng(seed), G = new Geo();
  const c0 = C(0x3c6e2a), c1 = C(0x8cb84a), col = new THREE.Color();
  const o = new THREE.Vector3(0, 0, 0), d = new THREE.Vector3();
  for (let f = 0; f < 9; f++) {
    const a = f / 9 * 6.28 + R() * 0.4, len = (0.45 + R() * 0.25) * size;
    d.set(Math.cos(a), 0, Math.sin(a));
    col.copy(c0).lerp(c1, 0.3 + R() * 0.6);
    frond(G, o, d, len, len * 0.55, 1.3 + R() * 0.5, 1.1 + R() * 0.4, col);
  }
  return G.build();
}
