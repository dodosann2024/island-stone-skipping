import * as THREE from 'three';
import { Geo, puff, palette } from './natureKit.js';
import { rng } from './expansionLayout.js';

const C = (h) => new THREE.Color(h);

function bark(seed, amt = 0.18) {
  return (c, t, a, x, y, z) => { c.multiplyScalar(1 - amt / 2 + amt * (0.5 + 0.5 * Math.sin(a * 5 + y * 1.3 + seed))); };
}

// 松树：笔直红褐树干 + 层层叠叠的针叶簇
export function pineGeo(seed = 11) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const H = 7.0;
  T.limb([[0, -0.4, 0], [0.03, 2, 0], [-0.02, 5, 0.02], [0, H, 0]], 0.24, 0.04, C(0x8a4e34), 10, 8, bark(seed));
  const pal = palette(0x1f4a34, 0x2f6a40, 0x5c8f48);
  const tiers = 8;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = 1.7 + t * (H - 2.0);
    const rad = 1.5 * (1 - t * 0.82) + 0.15;
    const n = Math.max(4, Math.round(7 - t * 3));
    const off = R() * 6.28;
    for (let k = 0; k < n; k++) {
      const a = off + k / n * Math.PI * 2 + (R() - 0.5) * 0.3;
      const d = rad * (0.55 + R() * 0.15);
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      T.limb([[0, y + 0.25, 0], [x * 0.6, y + 0.05, z * 0.6], [x, y - 0.1, z]], 0.05, 0.015, C(0x7a4630), 3, 4);
      const s = 0.42 + rad * 0.32;
      puff(L, R, x, y - 0.05, z, s * 1.15, s * 0.42, s * 1.15, pal, { leaves: 30, leafLen: 0.32, crown: [0, y + 0.4, 0, rad + 0.4] });
    }
    puff(L, R, 0, y + 0.15, 0, rad * 0.5 + 0.2, 0.35, rad * 0.5 + 0.2, pal, { leaves: 14, leafLen: 0.4, crown: [0, y + 0.4, 0, rad + 0.4] });
  }
  puff(L, R, 0, H + 0.1, 0, 0.28, 0.5, 0.28, pal, { leaves: 16, leafLen: 0.35 });
  return { trunk: T.build(), leaves: L.build(), r: 0.28, h: H };
}

// 橡树：粗壮微弯的树干 + 巨大蓬松的云朵树冠
export function oakGeo(seed = 21) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const wood = C(0x7a5a44);
  T.limb([[0, -0.5, 0], [0.08, 0.8, 0.02], [-0.05, 1.8, 0.06], [0.05, 2.8, 0]], 0.62, 0.36, wood, 10, 10, bark(seed, 0.25));
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 6.28 + R() * 0.4;
    T.limb([[Math.cos(a) * 0.2, 0.6, Math.sin(a) * 0.2], [Math.cos(a) * 0.6, 0.1, Math.sin(a) * 0.6], [Math.cos(a) * 1.0, -0.25, Math.sin(a) * 1.0]], 0.26, 0.06, wood, 5, 6, bark(i));
  }
  const pal = palette(0x2c5a2a, 0x4f8a34, 0x9cc04e);
  const crown = [0, 4.6, 0, 3.2];
  const lobes = [[0, 5.6, 0, 1.7]];
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * 6.28 + R() * 0.4, d = 1.5 + R() * 0.6;
    lobes.push([Math.cos(a) * d, 4.1 + R() * 1.0, Math.sin(a) * d, 1.15 + R() * 0.35]);
  }
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * 6.28 + 0.5, d = 0.9;
    lobes.push([Math.cos(a) * d, 5.3 + R() * 0.5, Math.sin(a) * d, 1.2]);
  }
  for (const [x, y, z, s] of lobes) {
    T.limb([[0, 2.4, 0], [x * 0.45, 3.1 + (y - 4) * 0.3, z * 0.45], [x * 0.85, y - 0.3, z * 0.85]], 0.22, 0.06, wood, 6, 6, bark(x));
    puff(L, R, x, y, z, s, s * 0.8, s, pal, { leaves: 110, leafLen: 0.42, crown });
    for (let k = 0; k < 3; k++) {
      const a = R() * 6.28;
      puff(L, R, x + Math.cos(a) * s * 0.7, y + (R() - 0.2) * s * 0.6, z + Math.sin(a) * s * 0.7, s * 0.55, s * 0.45, s * 0.55, pal, { leaves: 36, leafLen: 0.36, crown });
    }
  }
  return { trunk: T.build(), leaves: L.build(), r: 0.62, h: 7 };
}

// 白桦：纤细乳白树干带深色斑纹 + 轻盈的浅绿叶簇
export function birchGeo(seed = 31) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  const white = C(0xeee6d4), mark = C(0x4a4038);
  const H = 6.4;
  const lean = (R() - 0.5) * 0.4;
  const pts = [[0, -0.3, 0], [lean * 0.3, 1.8, 0.05], [lean * 0.7, 3.8, -0.04], [lean, H, 0]];
  T.limb(pts, 0.13, 0.035, white, 28, 8, (c, t, a, x, y) => {
    const band = Math.sin(y * 9 + seed) * Math.sin(a * 2 + y * 3.1 + seed);
    if (band > 0.62) c.lerp(mark, 0.75);
    if (y < 0.4) c.lerp(mark, 0.25);
  });
  const pal = palette(0x4f7a34, 0x86ae48, 0xc4d870);
  const crown = [lean, 4.8, 0, 1.8];
  for (let i = 0; i < 11; i++) {
    const t = i / 10, y0 = 2.6 + t * 3.2;
    const a = i * 2.4 + R() * 0.5, d = (1.25 - t * 0.6) * (0.8 + R() * 0.4);
    const bx = lean * (y0 / H);
    const x = bx + Math.cos(a) * d, z = Math.sin(a) * d, y = y0 + 0.7;
    T.limb([[bx, y0, 0], [bx + (x - bx) * 0.5, y0 + 0.4, z * 0.5], [x, y, z]], 0.04, 0.012, C(0xcfc4b0), 4, 4);
    const s = 0.55 + R() * 0.25;
    puff(L, R, x, y, z, s, s * 0.85, s, pal, { leaves: 60, leafLen: 0.26, crown, core: false });
    puff(L, R, x * 1.05 + 0.2, y - 0.35, z + 0.15, s * 0.6, s * 0.6, s * 0.6, pal, { leaves: 22, leafLen: 0.24, crown, core: false });
  }
  puff(L, R, lean, H + 0.2, 0, 0.6, 0.6, 0.6, pal, { leaves: 30, leafLen: 0.34, crown });
  return { trunk: T.build(), leaves: L.build(), r: 0.16, h: H };
}

// 崖壁上蓬松的绿树
export function cliffTreeGeo(seed = 41) {
  const R = rng(seed), T = new Geo(), L = new Geo();
  T.limb([[0, -0.4, 0], [0.2, 1.2, 0.1], [0.1, 2.4, 0]], 0.22, 0.1, C(0x6e5440), 6, 6, bark(seed));
  const pal = palette(0x2a5a2e, 0x4c8a38, 0x92bc50);
  const crown = [0, 3, 0, 1.8];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.28, d = i ? 0.9 : 0;
    puff(L, R, Math.cos(a) * d, 2.7 + R() * 0.8 + (i ? 0 : 0.6), Math.sin(a) * d, 0.95, 0.75, 0.95, pal, { leaves: 50, leafLen: 0.36, crown });
  }
  return { trunk: T.build(), leaves: L.build(), r: 0.24, h: 4.2 };
}

export function bushGeo(seed = 51, pal = palette(0x2f5c2c, 0x5a8e38, 0xa2c45a)) {
  const R = rng(seed), L = new Geo();
  const crown = [0, 0.3, 0, 0.7];
  puff(L, R, 0, 0.32, 0, 0.55, 0.42, 0.55, pal, { leaves: 50, leafLen: 0.2, crown, sway: 0.6 });
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + R();
    puff(L, R, Math.cos(a) * 0.35, 0.22, Math.sin(a) * 0.35, 0.36, 0.3, 0.36, pal, { leaves: 18, leafLen: 0.22, crown, sway: 0.6 });
  }
  return L.build();
}
