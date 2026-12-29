import * as THREE from 'three';

// 扩建区域的布局：北侧草甸丘陵 + 东北侧秘境瀑布泻湖
export const clamp = THREE.MathUtils.clamp;
export const lerp = THREE.MathUtils.lerp;
export const ss = (x, a, b) => THREE.MathUtils.smoothstep(x, a, b);

export function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

function h2(x, y) { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); }
export function noise2(x, y) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v);
}
export function fbm2(x, y, o = 3) { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y); t += a; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= 0.5; } return s / t; }

export const WORLD_BOUNDS = { x0: -22, x1: 56, z0: -58, z1: 17 };

export const HILLTOP = { x: -8.5, z: -23.5 };
export const MEADOW = { x: -3.5, z: -20.5, rx: 10.5, rz: 8.5 };

export const CAVE = { v0: -23.0, v1: -17.6, half: 2.6, height: 4.0, floor: 1.42 };

// 泻湖局部坐标：u 向右，v 朝向洞内深处
export const GROTTO = (() => {
  const fl = Math.hypot(0.72, -0.69), fx = 0.72 / fl, fz = -0.69 / fl;
  const rx = -fz, rz = fx;
  // 洞口外的位置保持不变
  const mv = CAVE.v0 - 1.2;
  const cx = 10.0 - fx * mv, cz = -13.1 - fz * mv;
  const yaw = Math.atan2(fx, fz);
  return {
    cx, cz, fx, fz, rx, rz, yaw,
    water: 1.0, shore: 1.38,
    w: (u, v) => [cx + rx * u + fx * v, cz + rz * u + fz * v],
    v3: (u, y, v) => new THREE.Vector3(cx + rx * u + fx * v, y, cz + rz * u + fz * v),
    l: (x, z) => { const dx = x - cx, dz = z - cz; return [dx * rx + dz * rz, dx * fx + dz * fz]; },
  };
})();
export const lagoonWaterY = GROTTO.water;

// 泻湖水面轮廓（局部）
export const LAKE = { ru: 11.5, rv0: 14.6, rv1: 14.4 };
const lakeK = (a) => 1 + 0.05 * Math.sin(a * 3 + 1.2) + 0.03 * Math.sin(a * 5 + 0.4);
export function lagoonR(u, v) {
  const k = lakeK(Math.atan2(v, u));
  return Math.hypot(u / (LAKE.ru * k), v / ((v < 0 ? LAKE.rv0 : LAKE.rv1) * k));
}
// 离湖岸的近似距离（米，湖内为负）
export function lakeD(u, v) {
  const r = lagoonR(u, v), l = Math.hypot(u, v);
  if (l < 1e-4) return -LAKE.ru;
  return l - l / r;
}
// 湖岸上角度 a 处、向外偏移 d 的点
export function lakePt(a, d = 0) {
  const k = lakeK(a), cu = Math.cos(a), cv = Math.sin(a);
  const rv = cv < 0 ? LAKE.rv0 : LAKE.rv1;
  const t = 1 / Math.hypot(cu / (LAKE.ru * k), cv / (rv * k));
  return [cu * (t + d), cv * (t + d)];
}
// 湖岸的开阔程度：1 为开阔的卵石滩，0 为长满水草的岸段
export const shoreOpen = (a) => clamp(0.45 + 0.45 * Math.sin(a * 3 + 0.8) + 0.25 * Math.sin(a * 7 + 2.1) + 0.12 * Math.sin(a * 13 + 0.3), 0, 1);
export const FALLS = { u: 5.6, v: 12.2 };

// L 形木栈道（局部矩形）
export const DOCK = {
  y: 1.5,
  rects: [
    { u0: -10.4, u1: -3.4, v0: -11.2, v1: -9.5 },
    { u0: -5.1, u1: -3.4, v0: -9.5, v1: -5.4 },
  ],
};
export function onDock(x, z, pad = 0) {
  const [u, v] = GROTTO.l(x, z);
  for (const r of DOCK.rects) if (u > r.u0 - pad && u < r.u1 + pad && v > r.v0 - pad && v < r.v1 + pad) return true;
  return false;
}

const mouth = GROTTO.w(0, CAVE.v0 - 1.2);
const inside = GROTTO.w(0, CAVE.v1 + 0.8);
export const TRAILS = [
  // 灯塔高台 → 草甸 → 山丘顶
  { w: 0.7, pts: [[0.2, -10.4, 4.5], [0.0, -12.4, 4.55], [-1.4, -14.8, 4.75], [-3.8, -17.0, 5.1], [-5.8, -19.4, 5.7], [-7.0, -21.4, 6.4]] },
  // 草甸岔路 → 山洞
  { w: 0.8, pts: [[-1.0, -14.2, 4.7], [2.0, -15.0, 4.1], [4.6, -14.6, 3.3], [6.8, -13.8, 2.4], [mouth[0] - 1.2, mouth[1] + 0.1, 1.6], [mouth[0], mouth[1], CAVE.floor], [inside[0], inside[1], CAVE.floor]] },
  // 沿岸小路 → 山洞
  { w: 0.65, pts: [[10.9, -6.6, 1.0], [10.4, -10.0, 1.25], [mouth[0] - 0.2, mouth[1] + 1.4, 1.4], [mouth[0], mouth[1], CAVE.floor]] },
];
export function trailInfo(x, z, out = {}) {
  let best = 1e9, by = 0, bw = 0;
  for (const T of TRAILS) {
    const P = T.pts;
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], b = P[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1];
      const t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1);
      const d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t);
      if (d - T.w < best - bw) { best = d; by = lerp(a[2], b[2], t); bw = T.w; }
    }
  }
  out.d = best; out.y = by; out.w = bw;
  return out;
}
