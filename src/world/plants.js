import * as THREE from 'three';
import { Geo, puff, palette } from './natureKit.js';
import { frond } from './trees.js';
import { rng, ss, clamp } from './expansionLayout.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = (h) => new THREE.Color(h);

// 灌木：几团错落的叶簇，底部压暗形成根部遮蔽
export function shrubGeo(seed = 5) {
  const R = rng(seed), G = new Geo();
  const pal = palette(0x2e4a22, 0x5a7c34, 0x9cb458);
  const crown = [0, 0.12, 0, 0.36];
  const lobes = 3 + Math.floor(R() * 2);
  for (let i = 0; i < lobes; i++) {
    const a = i / lobes * 6.28 + R(), d = i === 0 ? 0 : 0.1 + R() * 0.06;
    const r = i === 0 ? 0.2 : 0.14 + R() * 0.05;
    puff(G, R, Math.cos(a) * d, 0.13 + (i === 0 ? 0.06 : R() * 0.04), Math.sin(a) * d, r, r * 0.8, r, pal, { cards: 12, card: 0.17, crown, sway: 0.7, core: i === 0, coreK: 0.45, tile: R() < 0.3 ? 1 : 0 });
  }
  // 木质细枝
  for (let i = 0; i < 4; i++) {
    const a = i * 1.6 + R();
    G.limb([[0, -0.02, 0], [Math.cos(a) * 0.05, 0.08, Math.sin(a) * 0.05], [Math.cos(a) * 0.1, 0.16, Math.sin(a) * 0.1]], 0.01, 0.004, C(0x5a4632), 3, 4);
  }
  for (let i = 0; i < G.p.length; i += 3) {
    const k = 0.55 + 0.45 * ss(G.p[i + 1], 0.0, 0.22);
    G.c[i] *= k; G.c[i + 1] *= k; G.c[i + 2] *= k;
    if (G.p[i + 1] < -0.01) G.p[i + 1] = -0.01;
  }
  return G.build();
}

// 蕨类：拱形羽叶贴片
export function fernGeo(seed = 9) {
  const R = rng(seed), G = new Geo();
  const c0 = C(0x3c5e26), c1 = C(0x86a64a);
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.28 + R() * 0.5, inner = i % 3 === 0;
    const len = (inner ? 0.26 : 0.34) + R() * 0.1;
    const start = G.p.length;
    frond(G, V(0, 0.01, 0), V(Math.cos(a), 0, Math.sin(a)), len, len * 0.55, inner ? 1.3 : 0.95, inner ? 0.6 : 0.75, c1, 1, 3, 5);
    for (let k = start; k < G.p.length; k += 3) {
      const t = clamp(Math.hypot(G.p[k], G.p[k + 2]) / len, 0, 1);
      const c = c0.clone().lerp(c1, ss(t, 0, 0.8)).multiplyScalar(0.9 + R() * 0.15);
      G.c[k] = c.r; G.c[k + 1] = c.g; G.c[k + 2] = c.b;
    }
  }
  return G.build();
}

// 圆润花瓣：沿长度分段、带杯形弯曲
export function petal(G, o, d, side, nrm, len, w, c0, c1, sway, cup = 0.15, seg = 3) {
  const base = G.p.length / 3, c = new THREE.Color();
  for (let s = 0; s <= seg; s++) {
    const t = s / seg;
    const ww = w * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)) * (t > 0.99 ? 0.3 : 1);
    c.copy(c0).lerp(c1, t);
    const lift = cup * len * t * t;
    for (const sg of [-1, 0, 1]) {
      const e = sg === 0 ? 0 : 0.18 * ww;
      G.v(o.x + d.x * len * t + side.x * ww * sg + nrm.x * (lift + e), o.y + d.y * len * t + side.y * ww * sg + nrm.y * (lift + e), o.z + d.z * len * t + side.z * ww * sg + nrm.z * (lift + e), nrm.x * 0.5, nrm.y * 0.5 + 0.6, nrm.z * 0.5, c, sway);
    }
    if (s < seg) { const i = base + s * 3, j = i + 3; G.i.push(i, i + 1, j, i + 1, j + 1, j, i + 1, i + 2, j + 1, i + 2, j + 2, j + 1); }
  }
}

// 一簇野花。花瓣用纯白，由实例色着色
export function flowerCluster(kind, { seed = 1, h = 0.2, pr = 0.024, n = 3, spread = 0.06 } = {}) {
  const R = rng(seed), G = new Geo();
  const stem = C(0x5f8434), leafC = C(0x7a9c48), white = C(0xffffff), eye = C(kind === 'blue' ? 0xf4ecd0 : kind === 'butter' ? 0xd89a20 : 0xe8b030);
  const spec = { daisy: [11, 0.2, 0.05], butter: [5, 0.55, 0.45], blue: [5, 0.5, 0.2], pink: [5, 0.55, 0.25], wild: [5, 0.5, 0.3] }[kind];
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.28 + R() * 1.2, r = spread * (0.4 + R() * 0.8);
    const hh = h * (0.75 + R() * 0.45);
    const b = V(Math.cos(a) * r * 0.3, -0.01, Math.sin(a) * r * 0.3);
    const top = V(Math.cos(a) * r, hh, Math.sin(a) * r);
    const mid = b.clone().lerp(top, 0.5); mid.x *= 0.6; mid.z *= 0.6;
    const curve = new THREE.QuadraticBezierCurve3(b, mid, top);
    const sw = Math.min(h * 0.008, 0.0026);
    for (const ax of [V(sw, 0, 0), V(0, 0, sw)]) {
      const s0 = G.p.length / 3;
      for (let k = 0; k <= 3; k++) {
        const q = curve.getPoint(k / 3), c = stem.clone().multiplyScalar(0.7 + 0.3 * k / 3);
        G.v(q.x - ax.x, q.y, q.z - ax.z, 0, 1, 0, c, k / 3); G.v(q.x + ax.x, q.y, q.z + ax.z, 0, 1, 0, c, k / 3);
        if (k < 3) { const j = s0 + k * 2; G.i.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
      }
    }
    const tilt = 0.25 + R() * 0.45, rot = R() * 6.28;
    const nrm = V(Math.cos(rot) * tilt, 1, Math.sin(rot) * tilt).normalize();
    const t1 = V().crossVectors(nrm, V(1, 0, 0)).normalize(), t2 = V().crossVectors(nrm, t1);
    const [cnt, wk, cup] = spec, size = pr * (0.85 + R() * 0.3);
    for (let k = 0; k < cnt; k++) {
      const ang = k / cnt * 6.28 + (R() - 0.5) * 0.15;
      const d = t1.clone().multiplyScalar(Math.cos(ang)).addScaledVector(t2, Math.sin(ang)).normalize();
      const side = V().crossVectors(nrm, d).normalize();
      petal(G, top, d, side, nrm, size * (0.9 + R() * 0.2), size * wk, white, white, 1, cup, 3);
    }
    const c0 = G.v(top.x + nrm.x * size * 0.18, top.y + nrm.y * size * 0.18, top.z + nrm.z * size * 0.18, nrm.x, nrm.y, nrm.z, eye, 1);
    const ring = [];
    for (let k = 0; k < 7; k++) {
      const ang = k / 7 * 6.28, q = top.clone().addScaledVector(t1, Math.cos(ang) * size * 0.3).addScaledVector(t2, Math.sin(ang) * size * 0.3).addScaledVector(nrm, size * 0.08);
      ring.push(G.v(q.x, q.y, q.z, nrm.x, nrm.y, nrm.z, eye.clone().multiplyScalar(0.8), 1));
    }
    for (let k = 0; k < 7; k++) G.tri(c0, ring[k], ring[(k + 1) % 7]);
    // 茎生叶
    for (let k = 0; k < 2; k++) {
      const q = curve.getPoint(0.15 + k * 0.3), la = a + k * 2.4;
      const d = V(Math.cos(la), 0.7, Math.sin(la)).normalize(), side = V(-Math.sin(la), 0, Math.cos(la));
      petal(G, q, d, side, V(0, 1, 0), h * 0.3, h * 0.05, stem, leafC, 0.3, -0.2, 2);
    }
  }
  return G.build();
}
