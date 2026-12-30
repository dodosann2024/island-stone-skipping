import * as THREE from 'three';
import { clamp, lerp, ss, noise2, fbm2, HILLTOP, MEADOW, GROTTO, CAVE, lagoonR, FALLS, DOCK, trailInfo, WORLD_BOUNDS, lakeD, LAKE, lakeA, ISLET, isletD, promD } from './expansionLayout.js';
import { shoreU, SHORE_GLSL } from './shore.js';
import { paintU, PAINT_GLSL, PAINT_LIGHT, GOUACHE_GLSL, matte, matteShader } from './painterly.js';
import { ROCK_GLSL, ROCK_BUMP, caveUniforms, LAKE_HAZE, lakeLight, LAKE_FILL, lakeRockPaint } from './natureKit.js';

// 缓缓飘过丘陵的云影
export const CLOUD_GLSL = /* glsl */`
float cH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(cH(i), cH(i + vec2(1, 0)), f.x), mix(cH(i + vec2(0, 1)), cH(i + vec2(1, 1)), f.x), f.y); }
float cloudShadow(vec2 p, float t){
  vec2 q = p * .09 + vec2(t * .035, t * .02);
  float n = cN(q) * .65 + cN(q * 2.3 + 4.) * .35;
  return smoothstep(.48, .68, n) * .8;
}
`;

const ell = (x, z, cx, cz, rx, rz) => Math.hypot((x - cx) / rx, (z - cz) / rz);

// 原有扩展区的轮廓，草甸植被只长在这里
export function baseMask(x, z) {
  const n = (fbm2(x * 0.09 + 3, z * 0.09 - 2, 3) - 0.5) * 0.22;
  const [u, v] = GROTTO.l(x, z);
  return Math.min(ell(x, z, MEADOW.x, MEADOW.z, MEADOW.rx + 3.2, MEADOW.rz + 3.2), ell(u, v, 0, -0.5, 21.5, 25.5), ell(x, z, 1.0, -12.0, 11.5, 6.5), ell(x, z, 11.0, -8.0, 3.8, 6.0), ell(x, z, -8.0, -11.5, 5.0, 5.5)) + n;
}

// 新陆地的轮廓：<1 在岛内
export function landMask(x, z) {
  const n = (fbm2(x * 0.09 + 3, z * 0.09 - 2, 3) - 0.5) * 0.22;
  const [u, v] = GROTTO.l(x, z);
  const a = ell(x, z, MEADOW.x, MEADOW.z, MEADOW.rx + 3.2, MEADOW.rz + 3.2);
  const b = ell(u, v, 0, -0.5, 21.5, 25.5);
  const c = ell(x, z, 1.0, -12.0, 11.5, 6.5);
  const d = ell(x, z, 11.0, -8.0, 3.8, 6.0);
  const e = ell(x, z, -8.0, -11.5, 5.0, 5.5);
  // 平滑并集
  const sm = (p, q, k) => { const h = clamp(0.5 + 0.5 * (q - p) / k, 0, 1); return lerp(q, p, h) - k * h * (1 - h); };
  // 环绕大湖的山体
  const la = lakeA(u, v), ld = lakeD(u, v);
  const rim = 26 + 6 * Math.sin(la * 3 + 0.4) + 3 * Math.sin(la * 7 + 1.3) - 8 * Math.exp(-(((la + 0.6) / 0.5) ** 2)) + 14 * Math.exp(-(((la - FALLS.a) / 0.35) ** 2));
  const f = 1 + (ld - rim) / 40;
  const m = sm(sm(sm(sm(sm(a, b, 0.25), c, 0.25), d, 0.25), e, 0.25), f, 0.2);
  return m + n;
}

function meadowH(x, z) {
  const roll = Math.sin(x * 0.23 + z * 0.11) * 0.45 + Math.sin(z * 0.27 - x * 0.13 + 1.3) * 0.35 + (fbm2(x * 0.12, z * 0.12, 2) - 0.5) * 1.2;
  const hd = Math.hypot(x - HILLTOP.x, z - HILLTOP.z);
  const hill = 2.2 * Math.exp(-(hd * hd) / (2 * 5.0 * 5.0));
  const h2d = Math.hypot(x - 2.0, z + 24.5);
  const hill2 = 1.0 * Math.exp(-(h2d * h2d) / (2 * 3.8 * 3.8));
  const h3d = Math.hypot(x + 11, z + 15);
  const hill3 = 0.7 * Math.exp(-(h3d * h3d) / (2 * 3.2 * 3.2));
  // 山顶略平，方便观景
  const top = lerp(hill, 2.05, ss(-hd, -3.0, -1.2) * 0.6);
  return 4.55 + roll * ss(-z, 12, 18) + top + hill2 + hill3;
}

// 泻湖盆地与环绕的崖壁
export const FALL_TIERS = [[0.0, 12.5]];
// 崖壁规模：洞口附近保持原有尺度，远处随大湖抬升
export const cliffScale = (u, v) => 1 + 1.6 * ss(Math.hypot(u + 2, v + 14), 14, 70) * lerp(0.55, 1, ss(v, -20, 20));
const angD = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const sector = (a, c, w, e = 0.18) => 1 - ss(Math.abs(angD(a, c)), w, w + e);
// 岸段类型：1 为高崖，0 为低缓的林坡与沙滩
export function rimCliff(a) {
  let k = 0.15;
  k = Math.max(k, sector(a, -1.33, 0.32, 0.2));
  k = Math.max(k, sector(a, FALLS.a + 0.05, 0.38, 0.22));
  k = Math.max(k, sector(a, 1.75, 0.34, 0.28));
  k = Math.max(k, sector(a, 2.95, 0.26, 0.28) * 0.9);
  return k;
}
// 沙滩岸段
export function rimBeach(a) {
  return Math.max(sector(a, -0.75, 0.12, 0.15), sector(a, 1.05, 0.14, 0.15), sector(a, -2.55, 0.14, 0.15));
}
export function cliffTopAt(u, v, x, z) {
  const a = lakeA(u, v);
  const wob = (fbm2(x * 0.22, z * 0.22, 3) - 0.5);
  const big = (fbm2(x * 0.025 + 4, z * 0.025 - 3, 3) - 0.5);
  const far = ss(v, -10, 40);
  const S = cliffScale(u, v);
  const home = 1 - ss(Math.hypot(u + 2, v + 14), 18, 40);
  const nearF = 1 - ss(promD(u, v), 0, 30);
  let top = (6.0 + 8.0 * far + 2.0 * Math.sin(a * 2.3 + 0.7) + 1.0 * Math.sin(a * 5.1)) * S + wob * 3.0 * S + big * 14 * (S - 1);
  // 远处的崖壁自然山脊起伏（多频峰谷，消除平顶感）
  const ca = Math.cos(a), sa = Math.sin(a);
  const roll = fbm2(ca * 2.4 + 7.3, sa * 2.4 - 1.9, 3);
  const roll2 = fbm2(ca * 5.8 + 3.1, sa * 5.8 + 8.4, 2);
  const ridge = Math.sin(a * 3.0 + 0.6) * 0.14 + Math.sin(a * 7.0 - 1.2) * 0.11 + Math.cos(a * 11.0 + 2.1) * 0.06;
  const crag = (fbm2(x * 0.055 + 1.7, z * 0.055 - 2.3, 3) - 0.5) * 0.34;
  const peak = 0.54 + 0.68 * roll + 0.22 * (roll2 - 0.5) + ridge + crag;
  const farTop = (6.0 + 8.0 * far) * S * Math.max(0.42, peak) + big * 9 * (S - 1) + wob * 1.8 * S;
  top = lerp(farTop, top, home);
  const [fu] = FALLS.q(u, v);
  const chuteKeep = 1 - ss(Math.abs(fu), 2.4, 7.5);
  const fallsRim = FALLS.y(FALL_TIERS[0][1]) + 1.5 + wob * 3.2 + (1 - chuteKeep) * (Math.sin(fu * 0.26 + 0.4) * 1.9 + (roll2 - 0.5) * 3.4);
  top = lerp(top, fallsRim, nearF);
  return top;
}
export function grottoH(u, v, x, z) {
  const G = GROTTO;
  const r = lagoonR(u, v);
  const d = lakeD(u, v);
  const a = lakeA(u, v);
  const S = cliffScale(u, v);
  const home = 1 - ss(Math.hypot(u + 2, v + 14), 18, 40);
  const nearF = 1 - ss(promD(u, v), 4, 24);
  const cliffK = Math.max(rimCliff(a), home, nearF);
  const beachK = rimBeach(a) * (1 - home) * (1 - nearF);
  const shelf = 5.5 + 2.5 * (S - 1) + 6 * beachK;
  let bed = lerp(0.12, G.water - 0.02, ss(d, -shelf, 0));
  // 栈道两侧清浅的沙底
  const dockSh = 1 - ss(Math.hypot((u + 5) / 1.4, v + 8), 2, 8.5);
  if (dockSh > 0) bed = lerp(bed, Math.max(bed, G.water - 0.36 - 0.1 * noise2(u * 0.4, v * 0.4)), dockSh * 0.8);
  const [fu, fv] = FALLS.q(u, v);
  // 瀑布脚下的深潭
  const pool = 1 - ss(Math.hypot(fu * 0.8, (fv + 1.6) * 0.9), 1.5, 5.5);
  if (pool > 0) bed = lerp(bed, 0.08, pool);
  const near = 1 - ss(Math.hypot(u, v + 14), 4, 22);
  const left = ss(-u, 0, 9) * (1 - ss(v, -6, 6));
  // 岸边平台宽度（米）
  const ledge = 1.1 + 2.6 * near + 1.6 * left + (S - 1) * (0.8 + 1.6 * ss(noise2(a * 20, 3.3), 0.3, 0.7));
  let shoreH = lerp(G.water + 0.02, G.shore, ss(d, 0, 0.9));
  const inCave = 1 - ss(Math.abs(u), CAVE.half, CAVE.half + 0.9);
  const caveBand = ss(v, CAVE.v0 - 3, CAVE.v0 - 1.5) * (1 - ss(v, CAVE.v1 + 1.2, CAVE.v1 + 2.4));
  shoreH = lerp(shoreH, CAVE.floor, inCave * caveBand);
  const wob = (fbm2(x * 0.22, z * 0.22, 3) - 0.5);
  const cd = d + wob * 1.6 * S + Math.sin(a * 70) * 0.35;
  const cliffTop = cliffTopAt(u, v, x, z);
  const K = 1 + (S - 1) * 0.8;
  const rise1 = ss(cd, ledge, ledge + 0.8 * K), rise2 = ss(cd, ledge + 1.8 * K, ledge + 2.6 * K), rise3 = ss(cd, ledge + 3.6 * K, ledge + 4.6 * K);
  const rise = rise1 * 0.45 + rise2 * 0.35 + rise3 * 0.2;
  let cliff = lerp(shoreH, cliffTop, rise);
  // 低缓林坡
  if (cliffK < 1) {
    const hill = 6 + 7 * fbm2(x * 0.03 + 2, z * 0.03 - 5, 3) + 2 * Math.sin(a * 9);
    const start = 1.5 + 5 * beachK;
    const slopeH = lerp(G.water + 0.02, hill, ss(d + wob * 4, start, start + 18)) + 0.25 * ss(d, 0, 1.5);
    cliff = lerp(slopeH, cliff, cliffK);
  }
  const fallM = (1 - ss(Math.abs(fu), 3.0, 5.4)) * ss(fv, -4, -1.7) * (1 - ss(fv, 9, 12));
  if (fallM > 0) {
    let s = 0.08;
    for (const [tv, ty] of FALL_TIERS) s = lerp(s, FALLS.y(ty), ss(fv, tv, tv + 0.4));
    s = lerp(s, FALLS.y(13.2), ss(fv, 3.0, 4.5));
    cliff = lerp(cliff, s, fallM);
  }
  let h = d < 0 ? bed : cliff;
  if (fallM > 0 && d < 0) h = lerp(h, Math.max(h, cliff), fallM * ss(fv, -0.2, 0.2));
  // 湖心小岛
  const iu = u - ISLET.u, iv = v - ISLET.v;
  if (iu * iu + iv * iv < 1600) {
    const id = isletD(u, v);
    const mound = G.water + 0.02 + 0.4 * ss(-id, 0, 1.5) + 2.6 * ss(-id, 1.0, 7) + wob * 0.8 * ss(-id, 1, 4);
    const ib = lerp(0.12, G.water - 0.02, ss(-id, -7, 0));
    h = id < 0 ? mound : Math.max(h, ib);
  }
  const cut = inCave * (1 - ss(v, CAVE.v1 + 1.0, CAVE.v1 + 2.0));
  h = lerp(h, d < 0 ? h : CAVE.floor, cut);
  const outer = ss(d, ledge + 5.5 * K + (S - 1) * 3, ledge + 11 * K + (S - 1) * 6);
  return { h, r, d, outer: lerp(ss(d, 16, 28), outer, cliffK), ledge, rise };
}

export function createExpansionTerrain(orig) {
  // 原岛高度向外延展，用于无缝衔接
  const cellA = 0.25, A0 = -22, AN = 176;
  const AH = new Float32Array(AN * AN), AD = new Float32Array(AN * AN).fill(1e9);
  const q = [];
  for (let j = 0; j < AN; j++) for (let i = 0; i < AN; i++) {
    const x = A0 + i * cellA, z = A0 + j * cellA;
    const h = orig.at(x, z);
    if (h > 0.6) { const k = j * AN + i; AH[k] = h; AD[k] = 0; q.push(k); }
  }
  for (let qi = 0; qi < q.length; qi++) {
    const k = q[qi], i = k % AN, j = (k - i) / AN;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= AN || b >= AN) continue;
      const n = b * AN + a;
      if (AD[n] <= AD[k] + cellA) continue;
      AD[n] = AD[k] + cellA; AH[n] = AH[k]; q.push(n);
    }
  }
  // 平滑延展高度
  let S = AH.slice();
  for (let p = 0; p < 6; p++) {
    const T = S.slice();
    for (let j = 1; j < AN - 1; j++) for (let i = 1; i < AN - 1; i++) {
      const k = j * AN + i; if (AD[k] === 0) continue;
      T[k] = (S[k] + S[k - 1] + S[k + 1] + S[k - AN] + S[k + AN]) / 5;
    }
    S = T;
  }
  const apron = (x, z) => {
    const fi = (x - A0) / cellA, fj = (z - A0) / cellA;
    if (fi < 0 || fj < 0 || fi >= AN - 1 || fj >= AN - 1) return [0, 99];
    const i = Math.floor(fi), j = Math.floor(fj), u = fi - i, v = fj - j, k = j * AN + i;
    const bl = (F) => lerp(lerp(F[k], F[k + 1], u), lerp(F[k + AN], F[k + AN + 1], u), v);
    return [bl(S), bl(AD)];
  };

  const ti = {};
  function height(x, z) {
    const m = landMask(x, z);
    const o = orig.at(x, z);
    // 南侧原有海岸完全不动
    // 远离原岛的东侧，大湖山体可以略向南延伸
    const south = Math.max(ss(-z, 1.0, 4.5), ss(x, 40, 60));
    if (m > 1.25 || south <= 0) return -3;
    const [u, v] = GROTTO.l(x, z);
    let h = meadowH(x, z);
    // 大湖外围的起伏山丘
    const outerHill = ss(Math.hypot(u + 2, v + 14), 20, 60);
    if (outerHill > 0) h = lerp(h, lerp(5, 8 + 10 * fbm2(x * 0.03 + 1, z * 0.03 + 7, 3), ss(Math.hypot(x + 4, z + 15), 30, 70)), outerHill);
    // 东侧向海岸缓降
    const eastLow = ss(x, 2, 9.5) * ss(z, -24, -12) * (1 - outerHill);
    h = lerp(h, 1.3 + (fbm2(x * 0.2, z * 0.2, 2) - 0.5) * 0.4, eastLow);
    // 西侧缓坡
    h = lerp(h, 2.4, ss(-x, 6, 12) * ss(z, -15, -9) * 0.8);

    const g = grottoH(u, v, x, z);
    const gk = 1 - g.outer;
    // 泻湖区域
    h = lerp(h, g.h, gk);

    // 海岸
    const coast = ss(m, 0.72, 1.02);
    const beachy = ss(noise2(x * 0.08 + 9, z * 0.08), 0.45, 0.65);
    const edge = lerp(h, -0.6, Math.pow(coast, lerp(0.8, 1.6, beachy)));
    h = gk > 0.5 ? Math.max(edge, lerp(edge, g.h, ss(gk, 0.5, 1))) : edge;
    if (g.outer > 0 && g.outer < 1) h = Math.min(h, lerp(g.h, edge, ss(g.outer, 0, 1)) + 0.01);
    if (m > 1.02) h = lerp(h, -2.5, ss(m, 1.02, 1.2));

    // 与原岛衔接
    const [ah, ad] = apron(x, z);
    if (ad < 6) {
      const k = 1 - ss(ad, 0, 5.5);
      const target = ah - 0.02;
      h = lerp(h, Math.max(Math.min(h, target + ad * 0.3), target - ad * 0.35), k * 0.85);
    }

    // 小路
    trailInfo(x, z, ti);
    const tk = 1 - ss(ti.d, ti.w, ti.w + 2.6);
    if (tk > 0 && !(gk > 0.5 && g.d < 0.2)) h = lerp(h, ti.y, tk);

    // 栈道根部
    const d0 = DOCK.rects[0];
    const dd = Math.hypot(Math.max(0, d0.u0 - u, u - (d0.u0 + 0.8)), Math.max(0, d0.v0 - v, v - d0.v1));
    if (dd < 2.2) h = lerp(h, DOCK.y - 0.03, 1 - ss(dd, 0.3, 2.2));

    // 原岛内部保持原样，只在灯塔北缘与东岸北端接上
    const core = coreMask(x, z);
    if (o > 0.15 && core > 0) h = lerp(h, Math.min(h, o - 0.25), core);
    h = lerp(-3, h, south);
    return h;
  }

  const cell = 0.2;
  const x0 = WORLD_BOUNDS.x0 - 2, z0 = WORLD_BOUNDS.z0 - 2;
  const nx = Math.round((WORLD_BOUNDS.x1 + 2 - x0) / cell) + 1, nz = Math.round((3 - z0) / cell) + 1;
  const data = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) data[j * nx + i] = height(x0 + i * cell, z0 + j * cell);
  // 大湖范围使用较粗的网格，与细网格对齐
  const C = 1.0, cx0 = -90, cz0 = -260;
  const cnx = Math.round((230 - cx0) / C) + 1, cnz = Math.round((40 - cz0) / C) + 1;
  const cdata = new Float32Array(cnx * cnz);
  for (let j = 0; j < cnz; j++) for (let i = 0; i < cnx; i++) {
    const x = cx0 + i * C, z = cz0 + j * C;
    cdata[j * cnx + i] = height(x, z);
  }
  const sample = (D, X0, Z0, NX, NZ, S, x, z) => {
    const fx = (x - X0) / S, fz = (z - Z0) / S;
    const ix = Math.floor(fx), iz = Math.floor(fz);
    if (ix < 0 || iz < 0 || ix >= NX - 1 || iz >= NZ - 1) return NaN;
    const k = iz * NX + ix, u = fx - ix, v = fz - iz;
    // 与网格三角剖分一致
    const a = D[k], b = D[k + 1], c = D[k + NX], d = D[k + NX + 1];
    return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  };
  const x1 = x0 + (nx - 1) * cell, z1 = z0 + (nz - 1) * cell;
  // 细网格边缘贴合粗网格，消除接缝
  const band = 10;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const e = Math.min(i, j, nx - 1 - i, nz - 1 - j);
    if (e >= band) continue;
    const k = j * nx + i;
    const c = sample(cdata, cx0, cz0, cnx, cnz, C, x0 + i * cell, z0 + j * cell);
    data[k] = lerp(c, data[k], ss(e, 0, band));
  }
  const at = (x, z) => {
    if (x >= x0 && z >= z0 && x < x1 && z < z1) return sample(data, x0, z0, nx, nz, cell, x, z);
    const h = sample(cdata, cx0, cz0, cnx, cnz, C, x, z);
    return h === h ? h : -3;
  };
  return { at, data, nx, nz, x0, z0, cell, apron, coarse: { data: cdata, nx: cnx, nz: cnz, x0: cx0, z0: cz0, cell: C } };
}

// 1 = 完全保留原岛
export function coreMask(x, z) {
  // 灯塔北缘的接口
  const gate = (1 - ss(Math.abs(x - 0.3), 1.6, 3.2)) * ss(-z, 10.0, 10.8);
  return 1 - gate;
}

export function buildExpansionMesh(E, orig, colorAt) {
  const mat = terrainMaterial();
  const fine = terrainMesh(E, E, orig, colorAt, mat, null);
  fine.name = 'expansionTerrain';
  const hole = { x0: E.x0, z0: E.z0, x1: E.x0 + (E.nx - 1) * E.cell, z1: E.z0 + (E.nz - 1) * E.cell };
  const coarse = terrainMesh(E.coarse, E, orig, colorAt, mat, hole);
  coarse.name = 'lakeTerrain';
  fine.add(coarse);
  return fine;
}

function terrainMesh(F, E, orig, colorAt, mat, hole) {
  const { data, nx, nz, x0, z0, cell } = F;
  const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), att = new Float32Array(nx * nz * 4), lds = new Float32Array(nx * nz);
  const c = new THREE.Color(), tmp = new THREE.Color(), oc = [0, 0, 0], ti = {};
  const grassA = new THREE.Color(0x628c32), grassB = new THREE.Color(0x7a9e3c), rock = new THREE.Color(0x9a8a78), sand = new THREE.Color(0xd8b88a), dirt = new THREE.Color(0x9a9a52), bedC = new THREE.Color(0xc8b890);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, x = x0 + i * cell, z = z0 + j * cell, y = data[k];
    pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z;
    const hx = data[k + (i < nx - 1 ? 1 : 0)] - data[k - (i > 0 ? 1 : 0)], hz = data[k + (j < nz - 1 ? nx : 0)] - data[k - (j > 0 ? nx : 0)];
    const slope = Math.hypot(hx, hz) / (2 * cell);
    const n = fbm2(x * 0.15, z * 0.15, 3);
    c.copy(grassA).lerp(grassB, ss(n, 0.35, 0.7));
    const [u, v] = GROTTO.l(x, z);
    const ld = lakeD(u, v);
    lds[k] = clamp(ld, -20, 40);
    const S = cliffScale(u, v);
    const la = lakeA(u, v), home = 1 - ss(Math.hypot(u + 2, v + 14), 18, 40), nearF = 1 - ss(promD(u, v), 4, 24);
    const ck = Math.max(rimCliff(la), home, nearF);
    const isl = 1 - ss(isletD(u, v), 0, 3);
    const inG = Math.max(1 - ss(ld, 6 * S + 4 * (S - 1), 10 * S + 6 * (S - 1)), (1 - ck) * (1 - ss(ld, 22, 30)));
    const inner = (1 - ss(ld, 5.5 * S, 8 * S)) * ck * (1 - isl);
    let rockK = ss(slope + (n - 0.5) * 0.3, lerp(0.85, 0.5, inner), lerp(1.4, 0.9, inner));
    rockK = Math.max(rockK, inner * ss(ld, 1.2, 3.0) * (0.3 + 0.4 * ss(noise2(x * 0.8, z * 0.8), 0.4, 0.7)) * lerp(0.15, 1, ss(y, GROTTO.shore + 0.05, GROTTO.shore + 0.6)));
    const beachK = Math.max(rimBeach(la) * (1 - home) * (1 - nearF), isl * 0.6);
    const lakeSand = beachK * (1 - ss(ld + (n - 0.5) * 3, 2.5, 6)) * (1 - ss(y, GROTTO.water + 0.5, GROTTO.water + 1.1)) * ss(ld, -0.5, 0.2);
    rockK *= 1 - lakeSand;
    const sandK = Math.max((1 - ss(y, 0.35, 0.9)) * (1 - inG), lakeSand);
    trailInfo(x, z, ti);
    const wobble = (fbm2(x * 0.9, z * 0.9, 2) - 0.5) * 1.1;
    const dirtK = (1 - ss(ti.d + wobble, ti.w * 0.05, ti.w * 0.95)) * 0.5;
    c.lerp(dirt, dirtK);
    c.lerp(rock, rockK);
    c.lerp(sand, sandK);
    if (inG > 0 && ld < 1.0) c.lerp(bedC, (1 - ss(ld, -0.6, 0.2)) * 0.8);
    const caveK = (1 - ss(Math.abs(u), CAVE.half, CAVE.half + 1)) * ss(v, CAVE.v0 - 2, CAVE.v0) * (1 - ss(v, CAVE.v1 + 0.5, CAVE.v1 + 2));
    let dirtOut = dirtK;
    if (caveK > 0) { c.lerp(tmp.copy(rock).lerp(sand, 0.45), caveK * 0.9); rockK *= 1 - caveK; dirtOut = Math.max(dirtK, caveK); }
    // 接缝处贴近原岛颜色
    const [, ad] = E.apron(x, z);
    if (ad < 3.5 && colorAt) {
      const sx = clamp(x * 0.85, -12, 12), sz = clamp(z * 0.85, -12, 12);
      colorAt(sx, sz, oc);
      if (oc[0] + oc[1] + oc[2] > 30) {
        tmp.setRGB(oc[0] / 255, oc[1] / 255, oc[2] / 255, THREE.SRGBColorSpace);
        c.lerp(tmp, (1 - ss(ad, 0, 3.5)) * 0.75);
      }
    }
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
    att[k * 4] = rockK; att[k * 4 + 1] = sandK; att[k * 4 + 2] = dirtOut; att[k * 4 + 3] = inG;
  }
  const idx = [];
  // 平坦的湖底合并成大面片
  const B = hole ? 4 : 10;
  const skip = new Uint8Array(nx * nz);
  for (let j = 0; j + B < nz; j += B) for (let i = 0; i + B < nx; i += B) {
    const a = j * nx + i, y0 = data[a];
    if (lds[a] > -6 || y0 > GROTTO.water - 0.5) continue;
    let flat = true;
    for (let q = 0; q <= B && flat; q++) for (let p = 0; p <= B; p++) { const k = a + q * nx + p; if (Math.abs(data[k] - y0) > 1e-3 || lds[k] > -6) { flat = false; break; } }
    if (!flat) continue;
    const x = x0 + i * cell, z = z0 + j * cell, s = B * cell;
    if (hole && x < hole.x1 + 1e-3 && x + s > hole.x0 - 1e-3 && z < hole.z1 + 1e-3 && z + s > hole.z0 - 1e-3) continue;
    for (let q = 0; q < B; q++) for (let p = 0; p < B; p++) skip[a + q * nx + p] = 1;
    const b = a + B, c2 = a + B * nx, d = c2 + B;
    idx.push(a, c2, b, b, c2, d);
  }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c2 = a + nx, d = c2 + 1;
    if (skip[a]) continue;
    const top = Math.max(data[a], data[b], data[c2], data[d]);
    if (top < -1.2) continue;
    // 完全埋在原岛下面的面片不画
    const x = x0 + i * cell, z = z0 + j * cell;
    if (hole && x >= hole.x0 - 1e-3 && x + cell <= hole.x1 + 1e-3 && z >= hole.z0 - 1e-3 && z + cell <= hole.z1 + 1e-3) continue;
    if (Math.abs(x) < 13 && z > -13) {
      if (data[a] < orig.at(x, z) - 0.1 && data[b] < orig.at(x + cell, z) - 0.1 && data[c2] < orig.at(x, z + cell) - 0.1 && data[d] < orig.at(x + cell, z + cell) - 0.1) continue;
    }
    idx.push(a, c2, b, b, c2, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aT', new THREE.BufferAttribute(att, 4));
  g.setAttribute('aLD', new THREE.BufferAttribute(lds, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, mat);
  mesh.receiveShadow = true; mesh.castShadow = !hole;
  return mesh;
}

export function terrainMaterial() {
  const m = matte(new THREE.MeshStandardMaterial({ vertexColors: true }));
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shoreU, paintU, caveUniforms(), { uLagY: { value: GROTTO.water }, uLagC: { value: new THREE.Vector2(GROTTO.cx, GROTTO.cz) }, uLagR: { value: new THREE.Vector2(GROTTO.rx, GROTTO.rz) }, uLagF: { value: new THREE.Vector2(GROTTO.fx, GROTTO.fz) } });
    sh.vertexShader = 'attribute vec4 aT; attribute float aLD; varying float vLD; varying vec4 vT; varying vec3 vTW; varying vec3 vTN;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vT = aT; vLD = aLD; vTW = (modelMatrix * vec4(transformed, 1.)).xyz; vTN = normalize(mat3(modelMatrix) * objectNormal);`);
    sh.fragmentShader = 'uniform float uLagY; uniform vec2 uLagC; uniform vec2 uLagR; uniform vec2 uLagF; varying vec4 vT; varying float vLD; varying vec3 vTW; varying vec3 vTN;\n' + SHORE_GLSL + PAINT_GLSL + ROCK_GLSL + CLOUD_GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        vec2 sp = vTW.xz;
        vec3 N0 = normalize(vTN);
        float sDist = length(cameraPosition - vTW);
        float sNear = 1. - smoothstep(5., 26., sDist);
        vec2 lp = vec2(dot(sp - uLagC, uLagR), dot(sp - uLagC, uLagF));
        float lr = length((lp - vec2(${LAKE.cu.toFixed(2)}, ${LAKE.cv.toFixed(2)})) / ${LAKE.ru.toFixed(2)});
        float dapple = sNoise(sp * 1.1 + 2.) * .6 + sNoise(sp * 3.7) * .4;
        float macroG = sNoise(sp * .26 + 5.1) * .65 + sNoise(sp * .78 - 2.3) * .35;
        vec3 c = diffuseColor.rgb;
        // 手绘草甸地表：大尺度冷暖草甸色块 + 细草丝笔触 + 零星暖土，消除纯绿平面感
        vec3 gC = paintGrade(c, vec3(.22, .38, .09), .22, .045, 1.04) * (.86 + .26 * dapple);
        float blades = sNoise(vec2(sp.x * 75., sp.y * 32.)) * .5 + sNoise(vec2(sp.x * 32., sp.y * 75.) + 4.) * .5;
        float fineG = sNoise(sp * 28. + 7.) * .55 + sNoise(sp * 64. + 1.5) * .45;
        gC *= 1. + ((blades - .5) * .20 + (fineG - .5) * .15) * (.35 + .65 * sNear);
        gC = mix(gC, gC * vec3(1.16, 1.09, .76), smoothstep(.52, .80, macroG) * .52);
        gC = mix(gC, gC * vec3(.80, .96, .94), smoothstep(.46, .18, macroG) * .48);
        float clover = smoothstep(.62, .85, sNoise(sp * 7.5 + 3.)) * smoothstep(.4, .75, dapple);
        gC = mix(gC, vec3(.24, .37, .12) * (.85 + .3 * fineG), clover * .35);
        // 非湖区陡坡与外海海岸自动露出断裂石灰岩崖壁，消除光滑绿土坡
        float outerG = smoothstep(18., 28., vLD);
        float slopeAmt = 1. - N0.y;
        float slopeN = sNoise(sp * .65 + vTW.y * .4) * .6 + sNoise(sp * 2.1 + 3.) * .4;
        float caveClear = 1. - (1. - smoothstep(2.8, 5.4, abs(lp.x))) * smoothstep(-28., -24., lp.y) * (1. - smoothstep(-16., -13., lp.y));
        float autoRock = smoothstep(.55, .10, vT.w) * caveClear * smoothstep(.19, .36, slopeAmt + (slopeN - .5) * .11) * smoothstep(.25, 1.15, vTW.y);
        float rockW = max(vT.x, autoRock);
        vec3 rBase = paintGrade(mix(c, vec3(.68, .58, .46), autoRock * .92), vec3(.60, .50, .40), .38, .05, .92);
        vec3 rC = rBase;
        float rockH = 0.;
        if (rockW > .02) {
          vec4 rs = vT.w > .5 ? lakeRock(vTW, N0, rBase, .7) : rockShade(vTW, N0, rBase, .48 + .25 * vT.w + autoRock * .22);
          rC = rs.rgb; rockH = rs.a * rockW * (1. + autoRock * .65);
          float ivy = pNoise(vec3(vTW.x * .7, vTW.y * .4, vTW.z * .7)) * .65 + pNoise(vTW * 2.6) * .35;
          float ivyK = outerG * smoothstep(.36, .60, ivy + N0.y * .32) * smoothstep(.5, 1.4, vTW.y);
          rC = mix(rC, vec3(.17, .31, .08) * (.8 + .45 * dapple), ivyK * (vT.w > .5 ? .92 : .52));
        }
        vec3 sC = c * (.86 + .26 * dapple) * (1. + (sHash(floor(sp * 200.)) - .5) * .06 * sNear);
        sC *= .9 + .2 * sNoise(sp * 6. + 3.) * sNear + .1 * (1. - sNear);
        // 温暖泥土与细石小径，边缘与草地自然交错
        float dn = sNoise(sp * 4.2) * .55 + sNoise(sp * 11.5) * .45;
        float dirtM = smoothstep(.10, .52, vT.z + (dn - .5) * .48) * step(.01, vT.z);
        vec3 trailSoil = mix(vec3(.56, .45, .30), vec3(.72, .60, .42), dn) * (.90 + .20 * dapple);
        float peb = smoothstep(.74, .82, sNoise(sp * 19. + 2.));
        trailSoil = mix(trailSoil, mix(vec3(.44, .40, .35), vec3(.84, .78, .68), sNoise(sp * 37.)), peb * .55 * sNear);
        vec3 dC = mix(gC, trailSoil, .82);
        vec3 outC = mix(gC, dC, dirtM * .88);
        if (vT.w > .5) { float gl1 = dot(outC, vec3(.299, .587, .114)); outC = mix(outC, mix(vec3(gl1), outC, .8) * vec3(1.02, 1., 1.04), .8); }
        outC = mix(outC, sC, vT.y);
        outC = mix(outC, rC, rockW * (1. - vT.y));
        // 湖岸：不规则的卵石滩、湿泥与苔草
        if (vT.w > .5 && vLD < 20.) {
          vec2 lq = lp - vec2(${LAKE.cu.toFixed(2)}, ${LAKE.cv.toFixed(2)});
          float la = atan(lq.y, lq.x);
          float ld = vLD;
          float open = clamp(.45 + .4 * sin(la * 23. + .8) + .25 * sin(la * 53. + 2.1) + .12 * sin(la * 97. + .3), 0., 1.);
          float en = sNoise(sp * 1.3) * .55 + sNoise(sp * 4.1 + 7.) * .3 + sNoise(sp * 11.) * .15;
          float edge = .15 + open * 1.4 + (en - .5) * 1.6;
          float flatK = 1. - smoothstep(uLagY + .5, uLagY + .9, vTW.y);
          float patchN = sNoise(sp * 2.6 + 11.) * .6 + sNoise(sp * 7. + 2.) * .4;
          float bank = (1. - smoothstep(edge - .1, edge + .15, ld)) * flatK;
          // 草从岸上伸进滩里，打散成片的砂带
          bank *= 1. - smoothstep(.55, .7, patchN) * smoothstep(.15, .6, ld) * .85;
          vec3 gc = rCell(sp * 13. + sNoise(sp * 3.) * 2.);
          vec3 gc2 = rCell(sp * 5.5 + 3.);
          float gravel = (1. - smoothstep(.18, .42, gc.x)) * step(.35, gc.z);
          float stone = (1. - smoothstep(.15, .32, gc2.x)) * step(.75, gc2.z);
          vec3 soil = mix(vec3(.46, .36, .22), vec3(.62, .5, .32), sNoise(sp * 2.2));
          vec3 grav = mix(vec3(.42, .36, .28), vec3(.7, .6, .44), gc.z);
          vec3 bC = mix(soil, grav, gravel * (.3 + .4 * open));
          bC = mix(bC, mix(vec3(.46, .4, .32), vec3(.66, .57, .43), fract(gc2.z * 7.)), stone * .7);
          bC = mix(bC, vec3(.24, .26, .1) * (.8 + .4 * en), (1. - smoothstep(.2, .55, open)) * .5);
          float wetB = 1. - smoothstep(uLagY + .0, uLagY + .18, vTW.y + (en - .5) * .12);
          bC *= mix(vec3(1.), vec3(.62, .56, .5), wetB);
          outC = mix(outC, bC, bank);
          float lush = (1. - smoothstep(edge, edge + 1.2, ld)) * flatK * (1. - bank);
          outC = mix(outC, outC * vec3(.78, .88, .72), lush * .6);
        }
        float caveM = (1. - smoothstep(2.6, 3.6, abs(lp.x))) * smoothstep(-25.5, -23.5, lp.y) * (1. - smoothstep(-16.8, -15.2, lp.y)) * (1. - smoothstep(1.7, 2.2, vTW.y));
        if (caveM > 0.) {
          float big = sNoise(sp * 1.2) * .6 + sNoise(sp * 4.) * .4;
          float grain = sNoise(sp * 24.);
          vec3 fl = mix(vec3(.4, .33, .25), vec3(.5, .42, .32), big) * (.94 + .12 * grain);
          fl = mix(fl, texture2D(uRockTex, sp * .3).rgb * 1.3, .3);
          float mossF = smoothstep(.62, .8, sNoise(sp * 2.4 + 3.) * .55 + sNoise(sp * 11.) * .45 + smoothstep(1.6, 2.7, abs(lp.x)) * .4);
          fl = mix(fl, vec3(.2, .3, .09) * (.85 + .3 * grain), mossF * .6);
          outC = mix(outC, fl, caveM);
        }
        float sd = shoreAt(sp).x;
        float wet = (1. - smoothstep(.08, .28, vTW.y)) * (1. - smoothstep(1., 2.5, -sd));
        outC *= mix(vec3(1.), vec3(.7, .62, .55), wet * .8);
        // 湖底的沙石与卵石
        float bedK = smoothstep(uLagY, uLagY - .08, vTW.y) * vT.w;
        if (bedK > 0.) {
          vec3 pc = rCell(sp * 5.);
          float peb2 = (1. - smoothstep(.2, .35, pc.x)) * step(.5, pc.z) * smoothstep(.3, .55, sNoise(sp * .8 + 3.));
          vec3 bed2 = mix(vec3(.55, .45, .29), vec3(.4, .34, .24), peb2) * (.88 + .24 * sNoise(sp * 2.));
          // 水下成片的石块
          vec3 bc = rCell(sp * 1.1 + (sNoise(sp * 2.) - .5) * .4);
          float clump = smoothstep(.35, .5, sNoise(sp * .4 + 7.));
          float stoneB = (1. - smoothstep(.28, .36, bc.x)) * step(.5, bc.z) * clump;
          float stoneS = (1. - smoothstep(.3, .46, bc.x)) * step(.5, bc.z) * clump;
          bed2 *= mix(vec3(1.), vec3(.82, .84, .88), stoneS * .4 * (1. - smoothstep(uLagY - .25, uLagY - .6, vTW.y)));
          vec3 stC = mix(vec3(.4, .38, .3), vec3(.52, .44, .32), fract(bc.z * 7.)) * (1.1 - bc.x * .6);
          stoneB *= 1. - smoothstep(uLagY - .25, uLagY - .6, vTW.y);
          bed2 = mix(bed2, stC, stoneB);
          outC = mix(outC, bed2, bedK);
        }
        float hillVar = sNoise(sp * .14 + vec2(3.1, -2.4)) * .65 + sNoise(sp * .34 - vec2(1.7, 4.2)) * .35;
        float grassArea = (1. - vT.w) * (1. - vT.x) * (1. - vT.y) * smoothstep(1.2, 2.6, vTW.y);
        vec3 hillTint = mix(vec3(.78, .90, .80), vec3(1.14, 1.04, .82), smoothstep(.25, .75, hillVar));
        outC *= mix(vec3(1.), hillTint, grassArea * .62);
        outC *= .90 + .20 * texture2D(uBrush, sp * .35).r;
        diffuseColor.rgb = outC;
      `)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + ROCK_BUMP)
      .replace('#include <opaque_fragment>', `
        {
          float under = smoothstep(uLagY, uLagY - .1, vTW.y) * vT.w;
          if (under > 0. && sDist < 40.) {
            float ca = caustic(sp, uShoreT);
            outgoingLight += uShoreSunC * ca * .12 * under * (1. - uShoreDusk * .7);
          }
          outgoingLight = caveFloorLight(vTW, diffuseColor.rgb, outgoingLight);
          float meadowK = (1. - vT.w) * (1. - vT.y) * smoothstep(1.5, 3., vTW.y);
          outgoingLight *= mix(vec3(1.), mix(vec3(1.04, 1.03, .97), vec3(.8, .86, .9), cloudShadow(sp, uShoreT)), meadowK);
        }
        ${PAINT_LIGHT}
        ${GOUACHE_GLSL}
        if (vT.w > .5) {
          if (vT.x > .3) { ${lakeRockPaint('smoothstep(.3, .7, vT.x)', 'vTW', 'vTN')} }
          // 清透浅滩下的沙石与焦散
          float bk = smoothstep(uLagY, uLagY - .1, vTW.y) * (1. - uCaveDusk * .85);
          if (bk > 0.) {
            float dep = uLagY - vTW.y;
            vec3 bedC = pow(diffuseColor.rgb, vec3(.4545));
            bedC = mix(bedC * vec3(.86, .92, .84), bedC * vec3(.5, .8, .82), smoothstep(.05, .6, dep));
            float ca = caustic(sp * .6, uShoreT * .8);
            float net = smoothstep(.15, .55, ca) * .65 + smoothstep(.5, .9, ca) * .35;
            float ck = smoothstep(.04, .2, dep) * (1. - smoothstep(.35, .9, dep) * .75) * (.45 + .55 * smoothstep(.25, .65, sNoise(sp * .3 + uShoreT * .03)));
            bedC += vec3(.95, 1., .85) * net * ck * .38 * (1. - bedC * .4);
            outgoingLight = mix(outgoingLight, lakeLin(bedC), bk);
          }
          ${lakeLight('vTW')} ${LAKE_HAZE} }
        #include <opaque_fragment>`);
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'exp-terrain-v30-26';
  return m;
}
