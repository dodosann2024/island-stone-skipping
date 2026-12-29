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

// 大湖水面轮廓（局部）：以 (cu, cv) 为中心的不规则湖面，洞口与栈道所在的近岸小湾保持原位
export const LAKE = { cu: -22, cv: 84, ru: 100, rv0: 100, rv1: 100 };
const LAKE_N = 2048;
const lakeTable = new Float32Array(LAKE_N + 1);
{
  const base = (a) => {
    const k = 1 + 0.04 * Math.sin(2 * a + 0.6) + 0.032 * Math.sin(3 * a + 1.9) + 0.02 * Math.sin(5 * a + 0.3) + 0.011 * Math.sin(9 * a + 2.2) + 0.005 * Math.sin(17 * a + 1.1) + 0.0025 * Math.sin(31 * a + 0.4);
    // 东南侧略收，避免新陆地伸进原岛南面的海域
    const se = Math.exp(-(((a + 0.55) / 0.45) ** 2));
    return LAKE.ru * k - 9 * se;
  };
  const bay = (u) => { const x = u - 0.2; return -14.6 + 0.062 * x * x; };
  for (let i = 0; i < LAKE_N; i++) {
    const a = i / LAKE_N * Math.PI * 2 - Math.PI;
    const cu = Math.cos(a), cv = Math.sin(a);
    let r = base(a);
    if (cv < -0.8) {
      // 射线与小湾抛物线的交点
      const A = 0.062 * cu * cu, x0 = LAKE.cu - 0.2, B = 0.124 * x0 * cu - cv, C = bay(LAKE.cu) - LAKE.cv;
      const disc = B * B - 4 * A * C;
      const q = disc > 0 ? (2 * C) / (-B - Math.sqrt(disc)) : NaN;
      if (q > 0) {
        const u = LAKE.cu + cu * q;
        const w = 1 - ss(Math.abs(u - 0.2), 10, 26);
        if (w > 0) r = lerp(r, q, w);
      }
    }
    lakeTable[i] = r;
  }
  lakeTable[LAKE_N] = lakeTable[0];
}
export function lakeRadius(a) {
  let t = ((a + Math.PI) / (Math.PI * 2)) * LAKE_N;
  t = ((t % LAKE_N) + LAKE_N) % LAKE_N;
  const i = Math.floor(t);
  return lerp(lakeTable[i], lakeTable[i + 1], t - i);
}
export const lakeA = (u, v) => Math.atan2(v - LAKE.cv, u - LAKE.cu);
export function lagoonR(u, v) {
  const du = u - LAKE.cu, dv = v - LAKE.cv;
  return Math.hypot(du, dv) / lakeRadius(Math.atan2(dv, du));
}
// 离湖岸的近似距离（米，湖内为负）
export function lakeD(u, v) {
  const du = u - LAKE.cu, dv = v - LAKE.cv, l = Math.hypot(du, dv);
  if (l < 1e-4) return -LAKE.ru;
  const a = Math.atan2(dv, du), r = lakeRadius(a);
  const e = 0.004, s = (lakeRadius(a + e) - lakeRadius(a - e)) / (2 * e * r);
  return (l - r) / Math.sqrt(1 + s * s);
}
// 湖岸上角度 a 处、沿法线向外偏移 d 的点
export function lakePt(a, d = 0) {
  const r = lakeRadius(a), cu = Math.cos(a), cv = Math.sin(a);
  const e = 0.004, s = (lakeRadius(a + e) - lakeRadius(a - e)) / (2 * e * r);
  const n = Math.hypot(1, s);
  const nu = (cu + s * cv) / n, nv = (cv - s * cu) / n;
  return [LAKE.cu + cu * r + nu * d, LAKE.cv + cv * r + nv * d];
}
// 湖岸外法线
export function lakeN(a) {
  const r = lakeRadius(a), cu = Math.cos(a), cv = Math.sin(a);
  const e = 0.004, s = (lakeRadius(a + e) - lakeRadius(a - e)) / (2 * e * r);
  const n = Math.hypot(1, s);
  return [(cu + s * cv) / n, (cv - s * cu) / n];
}
// 湖岸的开阔程度：1 为开阔的卵石滩，0 为长满水草的岸段
export const shoreOpen = (a) => clamp(0.45 + 0.4 * Math.sin(a * 23 + 0.8) + 0.25 * Math.sin(a * 53 + 2.1) + 0.12 * Math.sin(a * 97 + 0.3), 0, 1);

// 瀑布：位于右侧崖壁，朝向湖心。瀑布局部坐标 (fu 横向, fv 朝崖内)，按 s 倍放大
export const FALLS = (() => {
  const a = -0.12;
  const [u, v] = lakePt(a, -1.0);
  const [nu, nv] = lakeN(a);
  const s = 3.0;
  const tu = nv, tv = -nu;
  return {
    u, v, a, s, nu, nv, tu, tv,
    // 瀑布局部 → 湖局部
    p: (fu, fv) => [u + (tu * fu + nu * fv) * s, v + (tv * fu + nv * fv) * s],
    // 湖局部 → 瀑布局部
    q: (pu, pv) => { const du = pu - u, dv = pv - v; return [(du * tu + dv * tv) / s, (du * nu + dv * nv) / s]; },
    y: (y) => GROTTO.water + (y - GROTTO.water) * s,
  };
})();

// 主投掷通道：栈道尽头朝湖心
export const LANE = (() => {
  const u0 = -4.2, v0 = -5.6, du = LAKE.cu - u0, dv = LAKE.cv - v0, l = Math.hypot(du, dv);
  return { u0, v0, du: du / l, dv: dv / l, len: 170 };
})();
export function laneD(u, v) {
  const t = clamp((u - LANE.u0) * LANE.du + (v - LANE.v0) * LANE.dv, 0, LANE.len);
  return Math.hypot(u - LANE.u0 - LANE.du * t, v - LANE.v0 - LANE.dv * t);
}
// 莲灯靶：偏在主通道一侧
export const TARGET = [LANE.u0 + LANE.du * 22 + LANE.dv * 9, LANE.v0 + LANE.dv * 22 - LANE.du * 9];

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
