import * as THREE from 'three';
import { Geo } from './natureKit.js';
import { rng, ss, clamp, lerp } from './expansionLayout.js';

// 叶点贴图：每片叶子带一个随机值，用来打碎明暗交界
let _dab = null;
export function dabTexture() {
  if (_dab) return _dab;
  const S = 512, c = document.createElement('canvas'); c.width = S * 4; c.height = S;
  const g = c.getContext('2d'), R = rng(2718);
  const leaf = (x, y, len, w, a, v) => {
    const b = Math.round(v * 255);
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = 'rgb(' + Math.round(200 + v * 55) + ',' + Math.round(200 + v * 55) + ',' + b + ')';
    g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(len * 0.2, -w, len * 0.75, -w * 0.9, len, 0);
    g.bezierCurveTo(len * 0.75, w * 0.9, len * 0.2, w, 0, 0);
    g.fill(); g.restore();
  };
  for (let t = 0; t < 3; t++) {
    g.save(); g.beginPath(); g.rect(t * S + 30, 8, S - 38, S - 16); g.clip(); g.translate(t * S, 0);
    const lobes = [[S / 2, S / 2, 90]];
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + R(); lobes.push([S / 2 + Math.cos(a) * 85, S / 2 + Math.sin(a) * 85, 55 + R() * 20]); }
    const n = 230 + t * 30;
    for (let i = 0; i < n; i++) {
      const [bx, by, br] = lobes[Math.floor(R() * lobes.length)];
      const a = R() * 6.28, d = Math.sqrt(R()) * br;
      const x = bx + Math.cos(a) * d, y = by + Math.sin(a) * d;
      if (Math.hypot(x - S / 2, y - S / 2) > S * 0.36) continue;
      const out = Math.atan2(y - S / 2, x - S / 2);
      const len = 44 + R() * 26;
      leaf(x, y, len, len * (0.32 + R() * 0.12), out + (R() - 0.5) * 1.6, R());
    }
    g.restore();
  }
  g.fillStyle = 'rgb(230,230,128)'; g.fillRect(0, 0, 26, 26);
  const D = g.getImageData(0, 0, S * 4, S).data;
  for (let i = 0; i < D.length; i += 4) if (D[i + 3] < 8) { D[i] = D[i + 1] = 220; D[i + 2] = 128; D[i + 3] = 0; }
  const tex = new THREE.DataTexture(new Uint8Array(D.buffer.slice(0)), S * 4, S, THREE.RGBAFormat);
  tex.flipY = true; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  _dab = tex;
  return tex;
}

const TREES = [
  { masses: [[-0.03, 0.75, 0, 0.35], [-0.36, 0.6, 0.1, 0.25], [0.34, 0.62, -0.12, 0.24], [0.14, 0.53, 0.32, 0.17], [-0.1, 0.54, -0.34, 0.2], [0.55, 0.47, 0.12, 0.13]], flat: 0.78, fork: 0.32, trunk: 0.05 },
  { masses: [[0.03, 0.72, 0, 0.32], [-0.21, 0.51, 0.1, 0.23], [0.25, 0.55, -0.07, 0.2], [0.02, 0.45, -0.25, 0.16], [0.12, 0.42, 0.25, 0.13]], flat: 0.94, fork: 0.27, trunk: 0.045 },
  { masses: [[-0.18, 0.72, 0, 0.36], [0.28, 0.65, 0.07, 0.3], [0.02, 0.56, -0.36, 0.22], [0.03, 0.51, 0.36, 0.17], [0.62, 0.49, -0.08, 0.15], [-0.55, 0.52, 0.12, 0.18]], flat: 0.74, fork: 0.28, trunk: 0.062 },
  { masses: [[-0.04, 0.7, 0.02, 0.36], [0.28, 0.51, 0.1, 0.23], [-0.31, 0.49, -0.08, 0.2], [0.05, 0.46, -0.3, 0.17], [-0.04, 0.42, 0.29, 0.13]], flat: 0.85, fork: 0.27, trunk: 0.045 },
  { masses: [[0.06, 0.76, 0, 0.27], [0.4, 0.69, 0.08, 0.33], [0.77, 0.55, -0.04, 0.19], [-0.17, 0.58, -0.08, 0.17], [0.28, 0.54, -0.32, 0.18], [0.3, 0.5, 0.36, 0.13]], flat: 0.72, fork: 0.3, trunk: 0.05, lean: 0.3 },
];
const BUSHES = [
  { masses: [[-0.08, 0.56, 0, 0.45], [0.38, 0.34, 0.1, 0.33], [-0.44, 0.27, 0.14, 0.28], [0.06, 0.3, -0.38, 0.3], [0.1, 0.17, 0.44, 0.21]], flat: 0.92 },
  { masses: [[-0.32, 0.52, 0, 0.54], [0.44, 0.38, 0.1, 0.46], [-0.88, 0.2, 0.1, 0.33], [0.05, 0.22, 0.55, 0.35], [0.95, 0.15, -0.1, 0.25]], flat: 0.85 },
  { masses: [[-0.42, 0.53, 0, 0.5], [0.52, 0.33, 0.08, 0.41], [0.06, 0.24, -0.34, 0.31], [-0.92, 0.17, 0.1, 0.25], [0.1, 0.18, 0.38, 0.26]], flat: 0.92 },
  { masses: [[0, 0.54, 0, 0.47], [0.39, 0.29, 0.1, 0.31], [-0.37, 0.31, 0.12, 0.31], [0.02, 0.23, -0.4, 0.25], [0.05, 0.18, 0.4, 0.18]], flat: 0.95 },
];

const core = new THREE.IcosahedronGeometry(1, 1);
const coreLo = new THREE.IcosahedronGeometry(1, 0);

// 顶点色存数据：r 开阔度，g 随机，b 色相
function crown(L, spec, H, R, card, density, hue, lo, noCore = false) {
  L.hasUv = true;
  const top = Math.max(...spec.masses.map(([, y, , r]) => y + r * spec.flat * 1.08));
  const M = spec.masses.map(([x, y, z, r]) => ({ c: new THREE.Vector3(x * H, y / top * H, z * H), r: new THREE.Vector3(r * H, r * spec.flat / top * H, r * H), ph: R() * 6.28 }));
  const lo3 = new THREE.Vector3(1e9, 1e9, 1e9), hi3 = new THREE.Vector3(-1e9, -1e9, -1e9);
  for (const m of M) { lo3.min(m.c.clone().sub(m.r)); hi3.max(m.c.clone().add(m.r)); }
  const mid = lo3.clone().add(hi3).multiplyScalar(0.5), ext = hi3.clone().sub(lo3).multiplyScalar(0.5);
  const inside = (m, p) => Math.hypot((p.x - m.c.x) / m.r.x, (p.y - m.c.y) / (m.r.y * (p.y < m.c.y ? 0.66 : 1)), (p.z - m.c.z) / m.r.z);
  const col = new THREE.Color(), p = new THREE.Vector3(), n = new THREE.Vector3(), cn = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), f = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const cg = lo ? coreLo : core, CP = cg.attributes.position;
  for (const m of M) {
    if (!noCore) {
      col.setRGB(0.25, R(), hue);
      for (let i = 0; i < CP.count; i += 3) {
        const base = L.p.length / 3;
        for (let k = 0; k < 3; k++) {
          const dx = CP.getX(i + k), dy = CP.getY(i + k), dz = CP.getZ(i + k);
          p.set(m.c.x + dx * m.r.x * 0.8, m.c.y + dy * m.r.y * (dy < 0 ? 0.55 : 0.8), m.c.z + dz * m.r.z * 0.8);
          cn.subVectors(p, mid).divide(ext).normalize();
          n.set(dx, dy, dz).lerp(cn, 0.6).normalize();
          L.v(p.x, p.y, p.z, n.x, n.y, n.z, col, 0.4);
        }
        L.tri(base, base + 1, base + 2);
      }
    }
    const rr = (m.r.x + m.r.y) / 2;
    const count = Math.max(lo ? 6 : 10, Math.round(density * rr * rr / (card * card)));
    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count, an = i * 2.39996 + m.ph, s = Math.sqrt(1 - y * y);
      const d = new THREE.Vector3(Math.cos(an) * s + (R() - 0.5) * 0.25, y + (R() - 0.5) * 0.25, Math.sin(an) * s + (R() - 0.5) * 0.25).normalize();
      const lift = 0.82 + R() * 0.22 + 0.08 * Math.sin(an * 3 + y * 5);
      p.set(m.c.x + d.x * m.r.x * lift, m.c.y + d.y * m.r.y * (d.y < 0 ? 0.66 : 1) * lift, m.c.z + d.z * m.r.z * lift);
      if (p.y < 0.05) continue;
      let occ = 0, skip = false;
      for (const o of M) { if (o === m) continue; const q = inside(o, p); if (q < 0.85) { skip = true; break; } if (q < 1.25) occ += 0.3; }
      if (skip) continue;
      cn.subVectors(p, mid).divide(ext);
      const outer = clamp(cn.length(), 0, 1);
      cn.normalize();
      n.copy(d).lerp(cn, 0.6).normalize();
      const open = clamp(0.55 + 0.45 * outer + d.y * 0.2 - occ, 0.1, 1);
      col.setRGB(open, R(), hue);
      f.set(d.x + (R() - 0.5) * 1.6, d.y + 0.2 + (R() - 0.5) * 1.2, d.z + (R() - 0.5) * 1.6).normalize();
      a.crossVectors(up, f); if (a.lengthSq() < 1e-3) a.set(1, 0, 0); a.normalize();
      b.crossVectors(f, a).normalize();
      const rot = R() * 6.28; a.applyAxisAngle(f, rot); b.applyAxisAngle(f, rot);
      const sz = card * (0.8 + R() * 0.45);
      L.card(p, a, b, sz, sz, col, n, 1, Math.floor(R() * 3));
    }
  }
  return M;
}

export function canopyTreeGeo(kind, seed) {
  const R = rng(seed), spec = TREES[kind % 5], H = 4.2;
  const T = new Geo(), L = new Geo();
  const M = crown(L, spec, H, R, 0.55, 40, [0.15, 0.45, 0.3, 0.7, 0.55][kind % 5], false);
  const wood = new THREE.Color(0x7a624e);
  const bark = (c, t, a, x, y) => c.multiplyScalar(0.88 + 0.18 * (0.5 + 0.5 * Math.sin(a * 5 + y * 1.7 + seed)));
  const lean = (spec.lean || 0.06) * H, w = spec.trunk * H;
  const fork = [lean * 0.35, spec.fork * H, 0.04];
  const top = M[0].c.toArray();
  T.limb([[0, -0.8, 0], [0, spec.fork * H * 0.45, 0.05], fork, top], w, w * 0.15, wood, 9, 9, bark, (t, a) => 1 + Math.max(0, 1 - t * 3.5) ** 2 * (0.5 + 0.25 * Math.sin(a * 5 + seed)));
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 6.28 + R() * 0.5, r = w * (2.4 + R());
    T.limb([[0, 0.35, 0], [Math.cos(a) * w * 1.1, 0.04, Math.sin(a) * w * 1.1], [Math.cos(a) * r, -0.4, Math.sin(a) * r]], w * 0.4, w * 0.06, wood, 4, 5, bark);
  }
  M.forEach((m, k) => {
    if (!k) return;
    const from = [lerp(fork[0], top[0], 0.1 * (k % 3)), lerp(fork[1], top[1], 0.1 * (k % 3)), lerp(fork[2], top[2], 0.1 * (k % 3))];
    const e = m.c.toArray();
    const mid = [lerp(from[0], e[0], 0.35), lerp(from[1], e[1], 0.7), lerp(from[2], e[2], 0.35)];
    const th = w * clamp(0.26 + 1.1 * m.r.x / H, 0.36, 0.54);
    T.limb([from, mid, e], th, th * 0.15, wood, 5, 6, bark);
  });
  return { trunk: T.build(), leaves: L.build() };
}

export function canopyBushGeo(kind, seed) {
  const R = rng(seed), L = new Geo();
  crown(L, BUSHES[kind % 4], 0.8, R, 0.3, 13, [0.3, 0.55, 0.2, 0.7][kind % 4], true);
  return L.build();
}

// 近景灌木（草甸、海岸、洞口）：保留深色阴影内芯 + 细密小叶簇，近看饱满立体、无纸片感
export function meadowBushGeo(kind, seed) {
  const R = rng(seed), L = new Geo();
  crown(L, BUSHES[kind % 4], 0.82, R, 0.21, 16, [0.22, 0.34, 0.16, 0.44][kind % 4], false, false);
  return L.build();
}

// 远处树林用的低面数树（6 种不同树形、树高与叶团，避免远岸成排雷同、毛刺或粗大树干）
const FAR_PROFILES = [
  { t: 0, h: 4.3, m: 4, card: 0.96, tone: 0.16, lean: 0.04 }, // 宽冠乔木
  { t: 1, h: 4.7, m: 4, card: 0.86, tone: 0.34, lean: 0.03 }, // 修长挺拔
  { t: 2, h: 3.6, m: 4, card: 0.92, tone: 0.56, lean: 0.07 }, // 低矮展冠
  { t: 3, h: 4.0, m: 4, card: 0.90, tone: 0.44, lean: -0.05 }, // 偏斜错落
  { t: 4, h: 4.5, m: 4, card: 0.98, tone: 0.24, lean: 0.06 }, // 厚实主冠
  { t: 1, h: 3.2, m: 3, card: 0.84, tone: 0.68, lean: -0.04 }, // 矮冠小树
];
export function farTreeGeo(kind, seed) {
  const R = rng(seed), P = FAR_PROFILES[kind % FAR_PROFILES.length];
  const spec = TREES[P.t], H = P.h;
  const T = new Geo(), L = new Geo();
  const M = crown(L, { ...spec, lean: P.lean, masses: spec.masses.slice(0, P.m) }, H, R, P.card, 10, P.tone, true);
  const wood = new THREE.Color(0x7a624e), w = spec.trunk * Math.min(H, 4.1) * 0.84;
  const leanX = P.lean * H;
  T.limb([[0, -0.8, 0], [leanX * 0.35, spec.fork * H, 0.04], M[0].c.toArray()], w, w * 0.2, wood, 5, 2);
  return { trunk: T.build(), leaves: L.build() };
}


// 山顶世界树：虬曲外扩带棱槽板根的树干、6条苍劲主枝（无杂乱细刺）、平滑融合枝节、沿枝轴向 UV 手绘树皮与高耸四层吉卜力树冠
export function worldTreeGeo(seed = 2026) {
  const R = rng(seed), H = 13.6;
  const spec = {
    trunk: 0.11, fork: 0.42, lean: 0.03, flat: 0.78,
    masses: [
      // 保留已认可的高耸四层吉卜力/BotW树冠形态
      [0.04, 1.06, -0.05, 0.30, 0.28],
      [-0.18, 0.99, 0.10, 0.27, 0.24],
      [0.22, 0.97, 0.08, 0.26, 0.23],
      [-0.04, 0.94, -0.24, 0.26, 0.23],
      [0.44, 0.80, 0.20, 0.29, 0.22],
      [-0.46, 0.78, 0.18, 0.30, 0.22],
      [0.14, 0.82, -0.44, 0.29, 0.23],
      [-0.30, 0.84, -0.34, 0.28, 0.22],
      [0.38, 0.72, -0.28, 0.26, 0.20],
      [-0.10, 0.74, 0.42, 0.26, 0.20],
      [0.60, 0.62, -0.02, 0.24, 0.17],
      [-0.58, 0.58, -0.08, 0.25, 0.18],
      [-0.36, 0.56, 0.38, 0.23, 0.17],
      [0.12, 0.64, -0.56, 0.24, 0.17],
      [-0.46, 0.66, -0.38, 0.24, 0.18],
      [-0.68, 0.50, 0.14, 0.17, 0.13],
      [0.54, 0.76, 0.32, 0.19, 0.15],
    ],
  };
  const T = new Geo(), L = new Geo();
  const M = crown(L, spec, H, R, 0.64, 34, 0.24, false);
  const wood = new THREE.Color(0x88674b);
  // 枝节处柔和压暗过渡，消除拼接缝感
  const bark = (c, t, a, x, y) => {
    const shade = 0.88 + 0.14 * (0.5 + 0.5 * Math.sin(a * 4 + y * 0.8 + seed));
    const crotch = 0.84 + 0.16 * Math.min(1, t * 2.4);
    c.multiplyScalar(shade * crotch);
  };
  const w = 1.24;
  // 虬曲自然的 S 型古树主干（非笔直圆柱）
  const p0 = [0, -1.5, 0];
  const p1 = [0.22, H * 0.13, 0.14];
  const fork = [-0.12, H * 0.34, 0.08];
  const midT = [0.16, H * 0.56, -0.06];
  const top = [0.02, H * 0.82, -0.02];

  T.limb(
    [p0, p1, fork, midT, top],
    w, w * 0.24, wood, 20, 18, bark,
    (t, a) => {
      // 向上延伸的凹凸板根棱肋 + 虬曲瘤结膨大
      const ribs = Math.max(0, 1 - t * 2.1) ** 1.7 * (0.78 + 0.42 * Math.sin(a * 6 + t * 2.4 + seed) + 0.18 * Math.cos(a * 11 - t * 3.0));
      const gnarl = Math.sin(t * 9.5 + a * 2.0) * 0.055 * (1 - t * 0.4);
      const crotchSwell = Math.exp(-((t - 0.38) ** 2) / 0.022) * 0.22 + Math.exp(-((t - 0.58) ** 2) / 0.024) * 0.16;
      return 1 + ribs + gnarl + crotchSwell;
    },
    1.0
  );

  // 8 条粗壮外展抓地盘根，从树干基部自然分叉延展入土
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + (R() - 0.5) * 0.24;
    const r1 = w * (1.42 + R() * 0.32);
    const r2 = w * (3.1 + R() * 1.1);
    const ca = Math.cos(a), sa = Math.sin(a);
    const bend = (R() - 0.5) * 0.42;
    const cb = Math.cos(a + bend), sb = Math.sin(a + bend);
    T.limb(
      [
        [ca * w * 0.22, 1.85, sa * w * 0.22],
        [ca * r1, 0.52, sa * r1],
        [cb * (r1 + r2) * 0.55, -0.06, sb * (r1 + r2) * 0.55],
        [cb * r2, -0.88, sb * r2],
      ],
      w * 0.50, w * 0.09, wood, 12, 10, bark,
      (t, ang) => 1 + Math.max(0, 1 - t * 2.4) ** 2 * 0.52 + Math.sin(ang * 3 + t * 5) * 0.06,
      1.0
    );
  }

  // 仅保留 6 条苍劲舒展的主枝托起树冠（消除杂乱裸露细刺，枝节宽大柔和融进树干）
  const branches = [];
  const mainTargets = [
    { idx: 4, fT: 0.20, th: 0.42 },  // 东侧上中大枝
    { idx: 5, fT: 0.14, th: 0.44 },  // 西侧宽展大枝
    { idx: 6, fT: 0.26, th: 0.40 },  // 北侧大枝
    { idx: 7, fT: 0.34, th: 0.38 },  // 西北大枝
    { idx: 10, fT: 0.10, th: 0.36 }, // 东下外展枝
    { idx: 11, fT: 0.08, th: 0.38 }, // 西下外展枝
  ];
  for (const mt of mainTargets) {
    const m = M[mt.idx];
    const from = [lerp(fork[0], midT[0], mt.fT) * 0.3, lerp(fork[1], midT[1], mt.fT) - 0.35, lerp(fork[2], midT[2], mt.fT) * 0.3];
    const e = m.c.toArray();
    const pA = [lerp(from[0], e[0], 0.28), lerp(from[1], e[1], 0.34) + 0.52, lerp(from[2], e[2], 0.28)];
    const pB = [lerp(from[0], e[0], 0.68), lerp(from[1], e[1], 0.72) + 0.32, lerp(from[2], e[2], 0.68)];
    const th = w * mt.th;
    T.limb(
      [from, pA, pB, e], th, th * 0.16, wood, 14, 12, bark,
      (t, a) => 1 + Math.max(0, 1 - t * 2.1) ** 2.2 * (0.82 + 0.14 * Math.sin(a * 3)),
      1.0
    );
    const rFrom = th * 0.85, rP1 = th * 0.62, rP2 = th * 0.42;
    branches.push({ ax: from[0], ay: from[1] + rFrom, az: from[2], bx: pA[0], by: pA[1] + rP1, bz: pA[2], r: Math.max(0.62, th * 1.35), thick: th });
    branches.push({ ax: pA[0], ay: pA[1] + rP1, az: pA[2], bx: pB[0], by: pB[1] + rP2, bz: pB[2], r: Math.max(0.58, th * 1.15), thick: th * 0.72 });
  }

  // 向东南舒展的宽厚观景主枝：基部柔和融进树干，中段平缓开阔供人物稳稳站立眺望，末端自然收尖上翘带嫩叶
  const hb0 = [-0.20, 2.75, -0.12], hb1 = [1.45, 3.82, 1.02], hb2 = [3.25, 4.10, 2.28], hb3 = [4.55, 4.68, 3.16];
  T.limb(
    [hb0, hb1, hb2, hb3], w * 0.44, w * 0.045, wood, 16, 12, bark,
    (t, a) => 1 + Math.max(0, 1 - t * 2.1) ** 2.2 * (0.85 + 0.12 * Math.cos(a * 2)),
    1.0
  );
  crown(L, { flat: 0.72, masses: [[hb3[0] / H, hb3[1] / H, hb3[2] / H, 0.11, 0.08]] }, H, R, 0.54, 18, 0.18, false);
  // 精确对齐观景枝顶面（略减 0.03m 让鞋底紧实踩在树皮上，绝不悬空）
  branches.unshift(
    { ax: hb0[0], ay: hb0[1] + w * 0.34, az: hb0[2], bx: hb1[0], by: hb1[1] + w * 0.27, bz: hb1[2], r: 0.76, thick: w * 0.30, exposed: true },
    { ax: hb1[0], ay: hb1[1] + w * 0.27, az: hb1[2], bx: hb2[0], by: hb2[1] + w * 0.18, bz: hb2[2], r: 0.72, thick: w * 0.22, exposed: true }
  );
  const trunkGeo = T.build();
  trunkGeo.computeVertexNormals();
  return { trunk: trunkGeo, leaves: L.build(), trunkR: w * 1.05, topY: H * 0.80, branches };
}
