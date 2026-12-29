import * as THREE from 'three';
import { rng, fbm2, noise2, ss, clamp, lerp, GROTTO as G, CAVE, FALLS, DOCK, lakePt } from './expansionLayout.js';

// 崖壁的岩柱与倾斜岩层：几何与着色共用同一套划分
export const COLW = 2.6;
// 与着色器一致的整数散列
const hsh = (a, b) => {
  let x = (Math.imul(a | 0, 1597334677) ^ Math.imul(b | 0, 3812015801 | 0)) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d) >>> 0;
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b) >>> 0;
  x = (x ^ (x >>> 16)) >>> 0;
  return (x & 0xffffff) / 16777216;
};
// 沿湖岸的弧长坐标（米）
export const arcOf = (u, v, y) => Math.atan2(v, u) * 16 + y * 0.22;
export function blockAt(u, v, y) {
  const s = arcOf(u, v, y) / COLW;
  const i0 = Math.floor(s);
  let best = 1e9, second = 1e9, id = 0, c1 = 0;
  for (let k = -1; k <= 1; k++) {
    const i = i0 + k, c = i + 0.15 + 0.7 * hsh(i, 1);
    const d = Math.abs(c - s);
    if (d < best) { second = best; best = d; id = i; c1 = c; } else if (d < second) second = d;
  }
  const r1 = hsh(id, 2), r2 = hsh(id, 3), r3 = hsh(id, 4);
  const thick = 2.2 + r1 * 2.6;
  const vv = (y + s * 0.5 + r2 * 5) / thick;
  const layer = Math.floor(vv);
  return { id, joint: (second - best) * 0.5 * COLW, at: (s - c1), r1, r2, r3, thick, layer, f: vv - layer, b1: hsh(id * 31 + layer, 5), b2: hsh(id * 31 + layer, 6) };
}

// 一整片由倾斜岩柱和错落岩层组成的连续崖面（参考 Shadeland 的岩柱与岩层位移）
export function cliffWall(rocks, hAt, cliffFoot, ledges) {
  const NA = 1100, NY = 72;
  const cols = [];
  for (let i = 0; i <= NA; i++) {
    const a = (i % NA) / NA * Math.PI * 2 - Math.PI;
    const f = cliffFoot(a, 0.5);
    cols.push({ a, f: f < 0 ? 2 : f });
  }
  const sm = (key, w) => cols.map((_, i) => { let s = 0; for (let k = -w; k <= w; k++) s += cols[(i + k + NA) % NA][key]; return s / (2 * w + 1); });
  const fs = sm('f', 10);
  cols.forEach((c, i) => {
    c.d0 = fs[i];
    let top = 0, dt = c.d0 + 4;
    for (let d = c.d0; d < c.d0 + 6; d += 0.2) { const [u, v] = lakePt(c.a, d); const h = hAt(u, v); if (h > top) { top = h; dt = d; } }
    c.top = top; c.dt = dt;
  });
  const ts = sm('top', 12), dts = sm('dt', 12);
  const P = [], K = [];
  for (let i = 0; i <= NA; i++) {
    const c = cols[i], a = c.a, cu = Math.cos(a), cv = Math.sin(a);
    const [fu, fv] = lakePt(a, c.d0);
    const caveK = fv < CAVE.v1 + 6 ? 1 - ss(Math.abs(fu), CAVE.half + 1.0, CAVE.half + 3.0) : 0;
    const fallK = (1 - ss(Math.abs(fu - FALLS.u), 2.2, 4.0)) * ss(fv, FALLS.v - 6, FALLS.v - 3);
    let dockK = 0;
    for (const r of DOCK.rects) {
      const du = Math.max(r.u0 - fu, 0, fu - r.u1), dv = Math.max(r.v0 - fv, 0, fv - r.v1);
      dockK = Math.max(dockK, 1 - ss(Math.hypot(du, dv), 0.6, 2.0));
    }
    const mask = 1 - Math.max(caveK, fallK, dockK);
    const top = ts[i], d0 = c.d0, dt = Math.max(dts[i], d0 + 2);
    const y0 = G.shore - 0.35;
    const prof = [];
    let dd = d0 - 0.6;
    for (let j = 0; j <= NY; j++) {
      const y = lerp(y0, top + 0.15, j / NY);
      while (dd < dt) { const [u, v] = lakePt(a, dd); if (hAt(u, v) >= y) break; dd += 0.06; }
      prof.push([y, dd]);
    }
    for (let j = 0; j <= NY; j++) {
      const t = j / NY;
      const [y, td] = prof[j];
      const smooth = lerp(d0 - 0.25, dt - 0.25, Math.pow(t, 1.1));
      let d = Math.min(td - 0.12, smooth - 0.6 * ss(t, 0.05, 0.3) * (1 - ss(t, 0.7, 0.95)));
      const [bu, bv] = lakePt(a, d0 + 1.5);
      const b = blockAt(bu, bv, y);
      // 岩柱在节理处不留缝，整根前后错开；岩层顶缘略收
      const round1 = ss(b.joint, 0, 0.45);
      const bed = ss(b.f, 0, 0.05) * (1 - ss(b.f, 0.9, 0.99));
      const big = fbm2(cu * 2.5 + 3, cv * 2.5 + y * 0.08, 2) - 0.5;
      const chip = (noise2(a * 60 + b.layer, y * 3.1) - 0.5) * 0.12 + (noise2(a * 140, y * 7) - 0.5) * 0.05;
      const push = (0.15 + round1 * (b.r3 * 0.75 - 0.2 + bed * (b.b1 - 0.35) * 0.5) + big * 0.9 + chip) * ss(t, 0, 0.1) * (1 - ss(t, 0.88, 0.96));
      d -= clamp(push, -0.15, 1.0);
      const back = ss(t, 0.92, 1);
      d = lerp(d, dt + 0.8, back);
      const [u, v] = lakePt(a, lerp(td + 0.4, d, mask));
      const yy = t > 0.92 ? lerp(y, hAt(u, v) - 0.1, back) : y;
      P.push(-u, yy, v);
      K.push(mask);
      if (mask > 0.9 && i % 5 === 0 && b.f > 0.9 && b.f < 0.97 && b.b1 > 0.4 && t > 0.08 && t < 0.88) ledges.push([u, yy, v, 1]);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  const ind = [];
  for (let i = 0; i < NA; i++) for (let j = 0; j < NY; j++) {
    const p = i * (NY + 1) + j, q = p + NY + 1;
    if (Math.max(K[p], K[q], K[p + 1], K[q + 1]) < 0.03) continue;
    ind.push(p, q, p + 1, p + 1, q, q + 1);
  }
  g.setIndex(ind); g.computeVertexNormals();
  let N = g.attributes.normal, s = 0;
  for (let i = 0; i < N.count; i += 7) s += N.getX(i) * P[i * 3] + N.getZ(i) * P[i * 3 + 2];
  if (s > 0) { for (let i = 0; i < ind.length; i += 3) { const t = ind[i + 1]; ind[i + 1] = ind[i + 2]; ind[i + 2] = t; } g.setIndex(ind); g.computeVertexNormals(); N = g.attributes.normal; }
  const base = rocks.p.length / 3, col = new THREE.Color(0xa89880);
  for (let i = 0; i < P.length / 3; i++) rocks.v(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N.getX(i), N.getY(i), N.getZ(i), col);
  for (const i of ind) rocks.i.push(base + i);
}

