import * as THREE from 'three';
import { Geo, puff, palette } from './natureKit.js';
import { rng } from './expansionLayout.js';

const C = (h) => new THREE.Color(h);

function bark(seed, amt = 0.18) {
  return (c, t, a, x, y, z) => { c.multiplyScalar(1 - amt / 2 + amt * (0.5 + 0.5 * Math.sin(a * 5 + y * 1.3 + seed))); };
}

// 松树：红褐树干 + 不对称、下垂的针叶枝簇
export function pineGeo(seed = 11) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const H = 7.4;
  const wood = C(0x8e5236);
  T.limb([[0, -0.4, 0], [0.05, 2, 0.02], [-0.04, 5, 0.03], [0.03, H, 0]], 0.26, 0.03, wood, 12, 9, bark(seed), (t) => 1 + 0.35 * Math.max(0, 1 - t * 8));
  const pal = palette(0x1a4034, 0x2f6a40, 0x78a650);
  const tiers = 9;
  const o = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), N = new THREE.Vector3(), col = new THREE.Color();
  const crown = [0, 3.6, 0, 2.4];
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = 1.9 + t * (H - 2.4) + (R() - 0.5) * 0.25;
    const rad = 1.9 * Math.pow(1 - t, 0.9) + 0.25;
    const n = Math.max(4, Math.round(6 - t * 2));
    const off = R() * 6.28;
    for (let k = 0; k < n; k++) {
      if (R() < 0.15 && t < 0.75) continue;
      const a = off + k / n * Math.PI * 2 + (R() - 0.5) * 0.7;
      const len = rad * (0.7 + R() * 0.5);
      const dx = Math.cos(a), dz = Math.sin(a);
      const droop = 0.2 + len * (0.2 + R() * 0.15);
      const y0 = y + (R() - 0.5) * 0.3;
      T.limb([[0, y0 + 0.15, 0], [dx * len * 0.5, y0 - droop * 0.5, dz * len * 0.5], [dx * len, y0 - droop, dz * len]], 0.05 * (1 - t * 0.5), 0.01, wood, 4, 4);
      const segs = Math.max(2, Math.round(len * 2.4));
      for (let s = 0; s < segs; s++) {
        const u = 0.3 + 0.7 * (s / (segs - 1));
        const yy = y0 + 0.15 - (droop + 0.15) * u;
        o.set(dx * len * u, yy, dz * len * u);
        const w = (0.75 + rad * 0.35) * (1.1 - u * 0.35);
        N.set(dx * 0.8, 0.7, dz * 0.8).normalize();
        // 顺着枝条下垂的针叶扇
        for (const tilt of [-0.6, 0.6]) {
          B.set(dx, -0.35, dz).normalize();
          A.set(-dz, tilt, dx).normalize();
          col.copy(pal[1]).lerp(pal[2], 0.15 + u * 0.45 + R() * 0.25);
          L.card(o, A, B, w * 1.15, w * 1.3, col, N, 0.6 + u * 0.4, 1);
        }
        A.set(-dz, 0.15, dx).normalize(); B.set(dx * 0.5, 1, dz * 0.5).normalize();
        col.copy(pal[0]).lerp(pal[1], 0.6 + u * 0.3);
        L.card(o, A, B, w * 1.1, w * 0.85, col, N, 0.6 + u * 0.4, 1);
      }
    }
    puff(L, R, 0, y, 0, rad * 0.42 + 0.12, 0.4, rad * 0.42 + 0.12, pal, { tile: 1, cards: 7, card: 0.7 + rad * 0.3, crown });
  }
  puff(L, R, 0, H + 0.05, 0, 0.22, 0.6, 0.22, pal, { tile: 1, cards: 8, card: 0.6, crown });
  return { trunk: T.build(), leaves: L.build(), r: 0.28, h: H };
}

// 橡树：外扩的根盘、粗壮微弯的树干 + 宽阔蓬松的叶簇树冠
export function oakGeo(seed = 21) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const wood = C(0x7d6452);
  const flare = (t, a) => 1 + Math.max(0, 1 - t * 3.2) ** 2 * (0.55 + 0.25 * Math.sin(a * 5 + seed)) + 0.04 * Math.sin(a * 7 + t * 9);
  T.limb([[0, -0.6, 0], [0.1, 0.8, 0.03], [-0.06, 1.8, 0.08], [0.06, 2.9, 0]], 0.66, 0.38, wood, 14, 16, bark(seed, 0.25), flare);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.28 + R() * 0.4;
    T.limb([[Math.cos(a) * 0.3, 0.7, Math.sin(a) * 0.3], [Math.cos(a) * 0.8, 0.12, Math.sin(a) * 0.8], [Math.cos(a + 0.2) * 1.35, -0.3, Math.sin(a + 0.2) * 1.35]], 0.3, 0.05, wood, 6, 7, bark(i));
  }
  const pal = palette(0x234f32, 0x4a8a34, 0xa4c650);
  const crown = [0, 4.7, 0, 3.6];
  const lobes = [[0, 5.6, 0, 1.7]];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * 6.28 + R() * 0.4, d = 1.8 + R() * 0.7;
    lobes.push([Math.cos(a) * d, 3.9 + R() * 0.9, Math.sin(a) * d, 1.1 + R() * 0.35]);
  }
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 6.28 + 0.5, d = 1.1;
    lobes.push([Math.cos(a) * d, 5.3 + R() * 0.5, Math.sin(a) * d, 1.15]);
  }
  // 四根主枝，再分出次枝
  T.limb([[0, 2.5, 0], [0.1, 4.0, 0], [0, 5.4, 0]], 0.36, 0.1, wood, 6, 8, bark(seed));
  const mains = [];
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * 6.28 + 0.4 + R() * 0.3, dx = Math.cos(a), dz = Math.sin(a);
    const end = [dx * 1.5, 3.9 + R() * 0.4, dz * 1.5];
    const mid = [dx * 0.75, 2.9 + R() * 0.2, dz * 0.75];
    T.limb([[0, 2.2 + i * 0.12, 0], mid, end], 0.3, 0.12, wood, 8, 8, bark(i, 0.25));
    mains.push({ end, mid });
  }
  for (const [x, y, z, s] of lobes) {
    if (y < 5.2) {
      const m = mains.reduce((p, q) => Math.hypot(q.end[0] - x, q.end[2] - z) < Math.hypot(p.end[0] - x, p.end[2] - z) ? q : p);
      T.limb([m.mid, m.end, [x * 0.9, y - 0.1, z * 0.9]], 0.13, 0.04, wood, 6, 6, bark(x));
    }
    puff(L, R, x, y - 0.2, z, s * 1.1, s * 0.88, s * 1.1, pal, { cards: 52, card: 1.1, crown });
    for (let k = 0; k < 4; k++) {
      const a = R() * 6.28, e = (R() - 0.3) * 0.8;
      const sx = x + Math.cos(a) * s * 0.75, sy = y + e * s, sz = z + Math.sin(a) * s * 0.75;
      puff(L, R, sx, sy, sz, s * 0.55, s * 0.45, s * 0.55, pal, { cards: 16, card: 0.8, crown, core: k % 2 === 0 });
    }
  }
  puff(L, R, 0, 4.3, 0, 1.5, 0.9, 1.5, pal, { cards: 30, card: 1.0, crown });
  return { trunk: T.build(), leaves: L.build(), r: 0.7, h: 7.2 };
}

// 白桦：纤细乳白树干 + 轻盈的黄绿叶簇
export function birchGeo(seed = 31) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const white = C(0xf0e8d6), mark = C(0x4a4038);
  const H = 6.8;
  const lean = (R() - 0.5) * 0.4;
  const pts = [[0, -0.3, 0], [lean * 0.3, 1.8, 0.05], [lean * 0.7, 3.8, -0.04], [lean, H, 0]];
  T.limb(pts, 0.13, 0.03, white, 24, 10, (c, t, a, x, y) => { if (y < 0.5) c.lerp(mark, 0.3 * (1 - Math.max(0, y) / 0.5)); });
  const pal = palette(0x3f6e36, 0x7eaa44, 0xc6d86c);
  const crown = [lean, 5.0, 0, 2.0];
  for (let i = 0; i < 13; i++) {
    const t = i / 12, y0 = 2.7 + t * 3.6;
    const a = i * 2.4 + R() * 0.5, d = (1.3 - t * 0.7) * (0.8 + R() * 0.4);
    const bx = lean * (y0 / H);
    const x = bx + Math.cos(a) * d, z = Math.sin(a) * d, y = y0 + 0.7;
    T.limb([[bx, y0, 0], [bx + (x - bx) * 0.5, y0 + 0.4, z * 0.5], [x, y, z]], 0.04, 0.012, C(0xd8ccb8), 4, 4);
    const s = 0.5 + R() * 0.25;
    puff(L, R, x, y, z, s, s * 0.8, s, pal, { cards: 14, card: 0.62, crown, core: false });
    puff(L, R, x * 1.08 + 0.15, y - 0.4, z + 0.12, s * 0.6, s * 0.7, s * 0.6, pal, { cards: 7, card: 0.5, crown, core: false });
  }
  puff(L, R, lean, H + 0.1, 0, 0.55, 0.6, 0.55, pal, { cards: 12, card: 0.6, crown, core: false });
  return { trunk: T.build(), leaves: L.build(), r: 0.16, h: H };
}

// 崖壁上蓬松的绿树
export function cliffTreeGeo(seed = 41) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const wood = C(0x6e5440);
  T.limb([[0, -0.5, 0], [0.2, 1.2, 0.1], [0.1, 2.4, 0]], 0.22, 0.1, wood, 6, 7, bark(seed));
  const pal = palette(0x214c30, 0x47843a, 0x9cc454);
  const crown = [0, 3, 0, 1.9];
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * 6.28, d = i ? 0.95 : 0;
    const x = Math.cos(a) * d, y = 2.7 + R() * 0.8 + (i ? 0 : 0.6), z = Math.sin(a) * d;
    if (i) T.limb([[0.1, 1.8, 0], [x * 0.5, 2.3, z * 0.5], [x, y, z]], 0.08, 0.03, wood, 3, 4);
    puff(L, R, x, y, z, 0.9, 0.72, 0.9, pal, { cards: 16, card: 0.85, crown });
  }
  return { trunk: T.build(), leaves: L.build(), r: 0.24, h: 4.2 };
}

export function bushGeo(seed = 51, pal = palette(0x25502e, 0x4f8a38, 0xa2c65a)) {
  const R = rng(seed), L = new Geo();
  const crown = [0, 0.3, 0, 0.7];
  puff(L, R, 0, 0.32, 0, 0.55, 0.42, 0.55, pal, { cards: 12, card: 0.5, crown, sway: 0.6 });
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + R();
    puff(L, R, Math.cos(a) * 0.35, 0.22, Math.sin(a) * 0.35, 0.36, 0.3, 0.36, pal, { cards: 5, card: 0.42, crown, sway: 0.6, core: false });
  }
  return L.build();
}

// 蕨类
export function fernGeo(seed = 71) {
  const R = rng(seed), G = new Geo();
  const c0 = C(0x2c5e2a), c1 = C(0x7fae48);
  const o = new THREE.Vector3(), d = new THREE.Vector3(), s = new THREE.Vector3(), n = new THREE.Vector3(0, 1, 0);
  for (let f = 0; f < 8; f++) {
    const a = f / 8 * 6.28 + R() * 0.5, len = 0.32 + R() * 0.16;
    const dx = Math.cos(a), dz = Math.sin(a);
    for (let k = 1; k < 9; k++) {
      const t = k / 9;
      o.set(dx * len * t * 0.7, Math.sin(t * 1.9) * len * 1.1, dz * len * t * 0.7);
      for (const sg of [-1, 1]) {
        d.set(-dz * sg + dx * 0.4, 0.35, dx * sg + dz * 0.4).normalize();
        s.set(dx, 0.5, dz).normalize();
        G.leaf(o, d, s, 0.1 * (1 - t * 0.6) + 0.02, 0.025, c0, c1, n, t);
      }
    }
  }
  return G.build();
}
