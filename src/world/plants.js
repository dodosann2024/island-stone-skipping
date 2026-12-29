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
    G.limb([[0, -0.02, 0], [Math.cos(a) * 0.03, 0.06, Math.sin(a) * 0.03], [Math.cos(a) * 0.06, 0.12, Math.sin(a) * 0.06]], 0.007, 0.003, C(0x4a4030), 3, 4);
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

// 圆润花瓣：沿长度分段、带杯形弯曲，法线随弯曲变化
export function petal(G, o, d, side, nrm, len, w, c0, c1, sway, cup = 0.15, seg = 3) {
  const base = G.p.length / 3, c = new THREE.Color();
  for (let s = 0; s <= seg; s++) {
    const t = s / seg;
    const ww = w * Math.max(0.18, Math.sin(Math.PI * (0.08 + t * 0.86)));
    c.copy(c0).lerp(c1, t);
    const lift = cup * len * t * t;
    const reach = len * t * (1 - 0.25 * Math.abs(cup) * t);
    for (const sg of [-1, 0, 1]) {
      const e = sg === 0 ? 0 : 0.35 * ww;
      const bend = 2 * cup * t;
      G.v(o.x + d.x * reach + side.x * ww * sg + nrm.x * (lift + e), o.y + d.y * reach + side.y * ww * sg + nrm.y * (lift + e), o.z + d.z * reach + side.z * ww * sg + nrm.z * (lift + e),
        nrm.x - d.x * bend - side.x * sg * 0.35, nrm.y - d.y * bend - side.y * sg * 0.35 + 0.35, nrm.z - d.z * bend - side.z * sg * 0.35, c, sway);
    }
    if (s < seg) { const i = base + s * 3, j = i + 3; G.i.push(i, i + 1, j, i + 1, j + 1, j, i + 1, i + 2, j + 1, i + 2, j + 2, j + 1); }
  }
}

export function flowerHead(G, R, top, nrm, size, [cnt, wk, cup], c0, c1, eye, sway = 1, seg = 3) {
  const t1 = V().crossVectors(nrm, Math.abs(nrm.x) < 0.9 ? V(1, 0, 0) : V(0, 0, 1)).normalize(), t2 = V().crossVectors(nrm, t1);
  const ph = R() * 6.28;
  for (let k = 0; k < cnt; k++) {
    const ang = ph + k / cnt * 6.28 + (R() - 0.5) * 0.2;
    const rad = t1.clone().multiplyScalar(Math.cos(ang)).addScaledVector(t2, Math.sin(ang));
    const d = rad.clone().addScaledVector(nrm, 0.12 + cup * 0.35 + (R() - 0.5) * 0.12).normalize();
    const side = V().crossVectors(nrm, rad).normalize();
    const pn = V().crossVectors(side, d).normalize();
    if (pn.dot(nrm) < 0) pn.negate();
    const o = top.clone().addScaledVector(rad, size * 0.12);
    petal(G, o, d, side, pn, size * (0.85 + R() * 0.2), size * wk, c0, c1, sway, cup * (0.8 + R() * 0.4), seg);
  }
  const c = G.v(top.x + nrm.x * size * 0.22, top.y + nrm.y * size * 0.22, top.z + nrm.z * size * 0.22, nrm.x, nrm.y, nrm.z, eye, sway);
  const ring = [], dark = eye.clone().multiplyScalar(0.7);
  for (let k = 0; k < 7; k++) {
    const ang = k / 7 * 6.28, q = top.clone().addScaledVector(t1, Math.cos(ang) * size * 0.24).addScaledVector(t2, Math.sin(ang) * size * 0.24).addScaledVector(nrm, size * 0.06);
    ring.push(G.v(q.x, q.y, q.z, nrm.x, nrm.y, nrm.z, dark, sway));
  }
  for (let k = 0; k < 7; k++) G.tri(c, ring[k], ring[(k + 1) % 7]);
}

// 一簇野花。花瓣用纯白，由实例色着色
export function flowerCluster(kind, { seed = 1, h = 0.2, pr = 0.024, n = 3, spread = 0.06 } = {}) {
  const R = rng(seed), G = new Geo();
  const stem = C(0x5f8434), leafC = C(0x7a9c48), white = C(0xffffff), eye = C(kind === 'blue' ? 0xf4ecd0 : kind === 'butter' ? 0xd89a20 : 0xe8b030);
  const spec = { daisy: [10, 0.18, 0.22], butter: [5, 0.42, 0.45], blue: [5, 0.4, 0.38], pink: [5, 0.42, 0.38], wild: [5, 0.4, 0.4] }[kind];
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.28 + R() * 1.2, r = spread * (0.5 + R() * 0.7);
    const hh = h * (0.7 + (i + R()) / n * 0.5);
    const b = V(Math.cos(a) * r * 0.2, -0.01, Math.sin(a) * r * 0.2);
    const top = V(Math.cos(a) * r, hh, Math.sin(a) * r);
    const bendA = a + (R() < 0.5 ? 1 : -1) * 1.3, bend = hh * 0.16;
    const mid = b.clone().lerp(top, 0.55).add(V(Math.cos(bendA) * bend, 0, Math.sin(bendA) * bend));
    const curve = new THREE.QuadraticBezierCurve3(b, mid, top);
    const sw = Math.min(h * 0.009, 0.0028);
    for (const ax of [V(sw, 0, 0), V(0, 0, sw)]) {
      const s0 = G.p.length / 3, S = 5;
      for (let k = 0; k <= S; k++) {
        const q = curve.getPoint(k / S), c = stem.clone().multiplyScalar(0.65 + 0.35 * k / S);
        G.v(q.x - ax.x, q.y, q.z - ax.z, 0, 1, 0, c, k / S); G.v(q.x + ax.x, q.y, q.z + ax.z, 0, 1, 0, c, k / S);
        if (k < S) { const j = s0 + k * 2; G.i.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
      }
    }
    const tilt = 0.3 + R() * 0.5, rot = a + (R() - 0.5) * 1.5;
    const nrm = V(Math.cos(rot) * tilt, 1, Math.sin(rot) * tilt).normalize();
    flowerHead(G, R, top, nrm, pr * (0.8 + R() * 0.35), spec, white, white, eye);
    // 茎生叶
    for (let k = 0; k < 2; k++) {
      const q = curve.getPoint(0.5 + k * 0.22 + R() * 0.06), la = a + 1.2 + k * 2.6;
      const d = V(Math.cos(la), 0.8, Math.sin(la)).normalize(), side = V(-Math.sin(la), 0, Math.cos(la));
      const L = Math.min(h * 0.3, pr * 2.4);
      petal(G, q, d, side, V(0, 1, 0), L, L * 0.2, stem, leafC, 0.4 + k * 0.25, -0.35, 3);
    }
  }
  return G.build();
}

// 开花灌木：叶簇上点缀小花
export function floweringShrubGeo(seed = 21) {
  const R = rng(seed), G = new Geo();
  const pal = palette(0x2c4a24, 0x557a36, 0x94b05a);
  const crown = [0, 0.14, 0, 0.4];
  const lobes = [[0, 0.2, 0, 0.2], [0.13, 0.14, 0.05, 0.15], [-0.12, 0.15, 0.07, 0.15], [0.02, 0.14, -0.13, 0.15], [-0.06, 0.27, 0.02, 0.12]];
  for (const [x, y, z, r] of lobes) puff(G, R, x, y, z, r, r * 0.85, r, pal, { cards: 14, card: 0.15, crown, sway: 0.6, core: x === 0, coreK: 0.5, tile: 0 });
  for (let i = 0; i < 4; i++) {
    const a = i * 1.6 + R();
    G.limb([[0, -0.02, 0], [Math.cos(a) * 0.05, 0.08, Math.sin(a) * 0.05], [Math.cos(a) * 0.1, 0.16, Math.sin(a) * 0.1]], 0.01, 0.004, C(0x5a4632), 3, 4);
  }
  for (let i = 0; i < G.p.length; i += 3) {
    const k = 0.55 + 0.45 * ss(G.p[i + 1], 0.0, 0.24);
    G.c[i] *= k; G.c[i + 1] *= k; G.c[i + 2] *= k;
    if (G.p[i + 1] < -0.01) G.p[i + 1] = -0.01;
  }
  const c0 = C(0xd86a84), c1 = C(0xf6c4cc), eye = C(0xf0c850);
  for (let i = 0; i < 46; i++) {
    const [x, y, z, r] = lobes[i % lobes.length];
    const a = R() * 6.28, e = 0.1 + R() * 1.2;
    const dir = V(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
    const p = V(x + dir.x * r * 0.95, y + dir.y * r * 0.85, z + dir.z * r * 0.95);
    if (p.y < 0.08) continue;
    flowerHead(G, R, p, dir.clone().add(V(0, 0.4, 0)).normalize(), 0.022 + R() * 0.01, [5, 0.42, 0.45], c0, c1, eye, 0.6, 2);
  }
  return G.build();
}
