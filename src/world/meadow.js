import * as THREE from 'three';
import { Geo, rockGeo, cragGeo, rockColor, leafMaterial, solidMaterial, instanced } from './natureKit.js';
import { pineGeo, oakGeo, birchGeo, bushGeo, fernGeo } from './trees.js';
import { canopyTreeGeo, meadowBushGeo, dabTexture } from './lakeCanopy.js';
import { shoreRockGeo, cliffRockGeo } from './lakeKit.js';
import { rng, fbm2, noise2, ss, HILLTOP, MEADOW, GROTTO, CAVE, lakeD, shoreOpen, trailInfo, WORLD_BOUNDS, onDock, lakeA } from './expansionLayout.js';
import { paintU, PAINT_LIGHT, GOUACHE_GLSL, matte, matteShader } from './painterly.js';
import { CLOUD_GLSL, baseMask } from './expansionTerrain.js';
import { Craft } from './craft.js';
import { woodify } from './woodMat.js';
import { flowerCluster } from './plants.js';
import { hitsCollider } from './clearance.js';

const C = (h) => new THREE.Color(h);

function grassTuft(seed = 7) {
  const R = rng(seed), G = new Geo();
  const root = C(0x4a7228), mid = C(0x6e9a3a), tip = C(0x98b458), dryC = C(0xb8b478);
  const c = new THREE.Color();
  for (let b = 0; b < 8; b++) {
    const a = R() * 6.28, r = Math.sqrt(R()) * 0.14;
    const ox = Math.cos(a) * r, oz = Math.sin(a) * r;
    const h = 0.26 + R() * 0.24, w = 0.011 + R() * 0.006, lean = 0.08 + R() * 0.12;
    const dir = R() * 6.28, dx = Math.cos(dir), dz = Math.sin(dir);
    const dry = R() < 0.06, tone = 0.94 + R() * 0.1;
    const base = G.p.length / 3, seg = 3;
    for (let s = 0; s <= seg; s++) {
      const t = s / seg;
      if (t < 0.5) c.copy(root).lerp(mid, t * 2); else c.copy(mid).lerp(dry ? dryC : tip, (t - 0.5) * 2);
      c.multiplyScalar(tone);
      const x = ox + dx * lean * t * t, y = h * t * (1 - 0.28 * t), z = oz + dz * lean * t * t;
      const ww = w * Math.pow(1 - t, 0.6) + 0.0012;
      G.v(x - dz * ww, y, z + dx * ww, dx * 0.1, 1, dz * 0.1, c, t);
      G.v(x + dz * ww, y, z - dx * ww, dx * 0.1, 1, dz * 0.1, c, t);
      if (s < seg) { const i = base + s * 2; G.i.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); }
    }
  }
  return G.build();
}

function grassMaterial(wind) {
  const m = matte(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    Object.assign(sh.uniforms, paintU);
    sh.vertexShader = 'uniform float uWind; attribute float aSway; varying float vWave; varying vec2 vGW;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec3 ip = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
      vec2 wd = normalize(vec2(.8, .6));
      float along = dot(ip.xz, wd);
      float wave = sin(along * .55 - uWind * 1.6 + sin(ip.z * .3 + ip.x * .2) * 1.5) * .5 + .5;
      float wave2 = sin(along * 1.3 - uWind * 2.4 + ip.x * .7) * .5 + .5;
      float gust = .25 + wave * .75 + wave2 * .25;
      float k = aSway * aSway;
      vec3 wv = vec3(wd.x, 0., wd.y) * gust * .2 * k;
      wv.y = -gust * .05 * k;
      wv.x += sin(uWind * 4. + ip.x * 3. + position.z * 9.) * .015 * k;
      mat3 fim = mat3(instanceMatrix);
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);
      vWave = wave * aSway; vGW = ip.xz;`);
    sh.fragmentShader = 'uniform vec3 uPaintFill; uniform float uWind; varying float vWave; varying vec2 vGW;\n' + CLOUD_GLSL + sh.fragmentShader
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);')
      .replace('#include <opaque_fragment>', 'outgoingLight *= mix(vec3(.95, .98, .95), vec3(1.14, 1.12, .98), vWave);\noutgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.05, .3);\noutgoingLight *= mix(vec3(1.04, 1.03, .97), vec3(.8, .86, .9), cloudShadow(vGW, uWind));\n' + PAINT_LIGHT + GOUACHE_GLSL + '\n#include <opaque_fragment>');
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'meadow-grass-v24';
  return m;
}

export function meadowWeight(x, z) {
  const e = Math.hypot((x - MEADOW.x) / (MEADOW.rx + 2), (z - MEADOW.z) / (MEADOW.rz + 2));
  const [u, v] = GROTTO.l(x, z);
  // 沿用原先小湖周围的留白，避免草铺上新山体
  const old = Math.hypot(u / 11.5, v / 14.5);
  return (1 - ss(e, 0.85, 1.15)) * ss(lakeD(u, v), 8, 12) * ss(old, 1.75, 2.1);
}

export function createMeadow(ctx) {
  const { group, terrain, colliders, wind, occluders } = ctx;
  const R = rng(2026);
  const out = new THREE.Group(); out.name = 'meadow'; group.add(out);
  const ti = {};
  const ground = (x, z) => terrain.at(x, z);
  const clearTrail = (x, z, pad) => { trailInfo(x, z, ti); return ti.d > ti.w + pad; };

  // 树木布局
  const trees = { pine: [], oak: [], birch: [] };
  const placed = [];
  const addTree = (kind, x, z, s) => {
    let y = ground(x, z);
    for (let i = 0; i < 6; i++) { const a = i * 1.047; y = Math.min(y, ground(x + Math.cos(a) * 0.4 * s, z + Math.sin(a) * 0.4 * s)); }
    const t = { kind, x, y: y - 0.05, z, s, ry: R() * 6.28 };
    trees[kind].push(t); placed.push(t);
    return t;
  };
  const hero = addTree('oak', HILLTOP.x - 0.8, HILLTOP.z - 1.0, 1.05);
  const fixed = [
    ['pine', -13.0, -20.5, 0.8], ['pine', -12.2, -18.0, 0.68], ['pine', -2.4, -27.4, 0.8], ['pine', 0.2, -26.4, 0.7],
    ['pine', 3.6, -23.8, 0.75], ['pine', 5.0, -21.6, 0.65],
    ['oak', 1.8, -21.6, 0.72],
    ['birch', -1.6, -19.4, 0.8], ['birch', -0.7, -20.3, 0.7], ['birch', -2.0, -20.8, 0.72], ['birch', 3.8, -18.4, 0.75], ['birch', 4.6, -19.4, 0.65],
    ['birch', -10.4, -15.6, 0.72], ['birch', -9.4, -14.8, 0.62], ['birch', -4.8, -26.2, 0.75],
  ];
  for (const [k, x, z, s] of fixed) addTree(k, x, z, s);
  const dabOak = canopyTreeGeo(0, 73);
  const kinds = { pine: pineGeo(), oak: { trunk: dabOak.trunk, leaves: dabOak.leaves, r: 0.34, h: 5.2, dab: true }, birch: birchGeo() };
  const trunkMat = solidMaterial('bark', { strata: 0.6, bark: 1 });
  const birchMat = solidMaterial('birchBark', { strata: 0.3, birch: 1 });
  const leafMat = leafMaterial(wind, { amp: 0.07, key: 'tree', cards: true });
  const dabTreeMat = leafMaterial(wind, { amp: 0.06, key: 'moak', cards: true, lake: 2, map: dabTexture() });
  const q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  for (const k of Object.keys(trees)) {
    const G = kinds[k];
    const scaleK = G.dab ? 1.28 : 1.0;
    const set = (t, i, m, im) => { q.setFromAxisAngle(Y, t.ry); m.compose(p.set(t.x, t.y, t.z), q, sc.setScalar(t.s * scaleK)); };
    out.add(instanced(G.trunk, k === 'birch' ? birchMat : trunkMat, trees[k], set, { cast: true }));
    out.add(instanced(G.leaves, G.dab ? dabTreeMat : leafMat, trees[k], (t, i, m, im) => {
      set(t, i, m, im);
      const hv = R() - 0.5;
      im.setColorAt(i, col.setRGB(1.0 + hv * 0.18, 1.0 + hv * 0.1, 1.0 - hv * 0.16));
    }, { cast: true }));
    for (const t of trees[k]) {
      colliders.push({ type: 'circle', x: t.x, z: t.z, r: G.r * t.s + 0.05, tag: 'tree' });
      occluders.push({ x: t.x, z: t.z, r: G.r * t.s + 0.15, y0: t.y - 1, y1: t.y + G.h * t.s * 0.5 });
    }
  }

  // 橡树下的木长凳
  const benchX = hero.x + 1.6, benchZ = hero.z + 1.3;
  const benchYaw = Math.atan2(0.55, 0.83);
  let by = Infinity;
  for (const [dx, dz] of [[-0.5, 0], [0.5, 0], [0, -0.2], [0, 0.2]]) by = Math.min(by, ground(benchX + dx, benchZ + dz));
  const bc = new Craft();
  bc.box(1.26, 0.07, 0.40, 0x9a6e4a, 0, 0.385, 0);
  for (const sx of [-0.47, 0.47]) bc.box(0.1, 0.56, 0.34, 0x7a5638, sx, 0.10, 0);
  const bench = new THREE.Group();
  bench.add(woodify(bc.build('wood')));
  bench.position.set(benchX, by, benchZ); bench.rotation.y = benchYaw;
  out.add(bench);
  colliders.push({ type: 'box', x: benchX, z: benchZ, yaw: benchYaw, hx: 0.65, hz: 0.22, ox: 0, oz: 0, tag: 'oakBench' });

  const nearTree = (x, z, pad) => placed.some((t) => Math.hypot(x - t.x, z - t.z) < kinds[t.kind].r * t.s + pad) || Math.hypot(x - benchX, z - benchZ) < 1.0 + pad;

  // 草甸上的浅灰圆石
  const rocks = [];
  for (let tries = 0; tries < 800 && rocks.length < 16; tries++) {
    const x = MEADOW.x + (R() * 2 - 1) * MEADOW.rx, z = MEADOW.z + (R() * 2 - 1) * MEADOW.rz;
    if (meadowWeight(x, z) < 0.8 || !clearTrail(x, z, 1.4) || nearTree(x, z, 1.5)) continue;
    if (rocks.some((r) => Math.hypot(r.x - x, r.z - z) < 3)) continue;
    const s = 0.35 + R() * 0.5;
    let y = ground(x, z);
    for (let i = 0; i < 6; i++) y = Math.min(y, ground(x + Math.cos(i) * s, z + Math.sin(i) * s));
    rocks.push({ x, y: y - s * 0.15, z, s, ry: R() * 6.28 });
    colliders.push({ type: 'circle', x, z, r: s * 0.95, tag: 'meadowRock' });
  }
  const rg = new Geo(); rg.add(cragGeo(5), new THREE.Matrix4(), rockColor(0xb4aea2, 0.25));
  const rockMat = solidMaterial('meadowRock', { strata: 0.5, rock: 0.3 });
  out.add(instanced(rg.build(), rockMat, rocks, (r, i, m) => { q.setFromAxisAngle(Y, r.ry); m.compose(p.set(r.x, r.y, r.z), q, sc.set(r.s * 1.2, r.s * 0.7, r.s)); }, { cast: true }));

  // 手绘叶簇灌木（沿用湖区 Shadeland 叶簇做法，告别纸片/团块感）
  const bushes = [];
  for (let tries = 0; tries < 1500 && bushes.length < 36; tries++) {
    const x = MEADOW.x + (R() * 2 - 1) * (MEADOW.rx + 1.5), z = MEADOW.z + (R() * 2 - 1) * (MEADOW.rz + 1.5);
    if (meadowWeight(x, z) < 0.55 || !clearTrail(x, z, 0.95) || nearTree(x, z, 0.75) || ground(x, z) < 1.8) continue;
    if (rocks.some((r) => Math.hypot(r.x - x, r.z - z) < r.s * 1.1 + 0.7)) continue;
    if (bushes.some((b) => Math.hypot(b.x - x, b.z - z) < 1.35) || hitsCollider(colliders, x, z, 0.75)) continue;
    bushes.push({ x, y: ground(x, z) - 0.1, z, s: 0.85 + R() * 0.8, ry: R() * 6.28, k: bushes.length % 4 });
  }
  // 外海西侧山坡与岬角点缀抗风灌木，让外侧绿坡不再光秃
  const coastBushPts = [
    [-11.8, -11.6, 1.15], [-13.4, -13.2, 1.3], [-14.2, -16.0, 1.25], [-13.5, -19.2, 1.1],
    [-11.2, -14.2, 1.05], [-9.6, -12.6, 1.0], [-14.8, -18.0, 1.2], [-12.2, -22.2, 1.15],
    [-7.8, -12.2, 0.95], [-5.4, -12.4, 0.9],
  ];
  for (const [cx, cz, cs] of coastBushPts) {
    const cy = ground(cx, cz);
    if (cy > 1.2 && clearTrail(cx, cz, 0.9) && !hitsCollider(colliders, cx, cz, 0.7)) {
      bushes.push({ x: cx, y: cy - 0.12, z: cz, s: cs, ry: R() * 6.28, k: bushes.length % 4 });
    }
  }
  const dabBushMat = leafMaterial(wind, { amp: 0.04, key: 'mbush', cards: true, lake: 2, map: dabTexture() });
  for (let bk = 0; bk < 4; bk++) {
    const sub = bushes.filter((b) => b.k === bk);
    if (!sub.length) continue;
    out.add(instanced(meadowBushGeo(bk, 91 + bk * 13), dabBushMat, sub, (b, i, m, im) => {
      q.setFromAxisAngle(Y, b.ry);
      m.compose(p.set(b.x, b.y, b.z), q, sc.set(b.s * (1.0 + (i % 3) * 0.12), b.s * 0.85, b.s));
      const hv = R() - 0.5;
      im.setColorAt(i, col.setRGB(1.0 + hv * 0.2, 1.0 + hv * 0.1, 1.0 - hv * 0.18));
    }, { cast: true }));
  }

  // 外海西侧海岸与山坡礁石群：有机造型岩块错落嵌入岸脚与半坡，消除光滑土坡感
  const coastRocks = [];
  const coastRockPts = [
    // 水线礁石
    [-11.6, -7.8, 1.3, 0.82], [-13.2, -9.5, 1.55, 0.92], [-14.7, -11.4, 1.75, 0.96],
    [-15.7, -14.2, 1.65, 0.9], [-16.3, -17.0, 1.5, 0.85], [-13.9, -8.3, 1.05, 0.58],
    [-15.8, -12.6, 1.2, 0.65], [-10.4, -8.5, 0.95, 0.68],
    // 嵌入半坡的露头岩体
    [-12.2, -10.5, 1.45, 0.95], [-13.6, -12.8, 1.6, 1.0], [-14.4, -15.4, 1.5, 0.95],
    [-11.5, -12.2, 1.25, 0.85], [-12.8, -14.8, 1.3, 0.88], [-10.2, -10.6, 1.1, 0.78],
  ];
  const eul = new THREE.Euler();
  for (const [rx, rz, rs, ryScale] of coastRockPts) {
    const ry0 = ground(rx, rz);
    if (ry0 < -1.0 || hitsCollider(colliders, rx, rz, rs * 0.55)) continue;
    coastRocks.push({
      x: rx, y: ry0 - rs * 0.46, z: rz,
      sx: rs * (1.1 + R() * 0.35), sy: rs * ryScale, sz: rs * (0.95 + R() * 0.3),
      rx: (R() - 0.5) * 0.35, ry: R() * 6.28, rz: (R() - 0.5) * 0.35,
      k: coastRocks.length % 2,
    });
    colliders.push({ type: 'circle', x: rx, z: rz, r: rs * 0.8, tag: 'coastRock' });
  }
  if (coastRocks.length) {
    const coastRockMat = solidMaterial('coastRock', { strata: 1.05, rock: 0.6 });
    for (let rk = 0; rk < 2; rk++) {
      const sub = coastRocks.filter((r) => r.k === rk);
      if (!sub.length) continue;
      const crg = new Geo(); crg.add(rk === 0 ? shoreRockGeo(11, 2) : cliffRockGeo(5), new THREE.Matrix4(), rockColor(0xa4927c, 0.42));
      out.add(instanced(crg.build(), coastRockMat, sub, (r, i, m) => {
        q.setFromEuler(eul.set(r.rx, r.ry, r.rz));
        m.compose(p.set(r.x, r.y, r.z), q, sc.set(r.sx, r.sy, r.sz));
      }, { cast: true }));
    }
  }

  // 林间小径踏步石与树根蕨类，增强前景层次与路径引导
  const stones = [];
  for (let tries = 0; tries < 900 && stones.length < 28; tries++) {
    const x = -10 + R() * 17, z = -26 + R() * 15;
    trailInfo(x, z, ti);
    if (ti.d > ti.w * 0.72 || ground(x, z) < 1.6) continue;
    if (stones.some((st) => Math.hypot(st.x - x, st.z - z) < 1.05)) continue;
    const s = 0.26 + R() * 0.22;
    stones.push({ x, y: ground(x, z) - s * 0.12, z, s, ry: R() * 6.28 });
  }
  if (stones.length) {
    const stg = new Geo(); stg.add(cragGeo(7), new THREE.Matrix4(), rockColor(0xb6a894, 0.2));
    out.add(instanced(stg.build(), rockMat, stones, (st, i, m) => {
      q.setFromAxisAngle(Y, st.ry);
      m.compose(p.set(st.x, st.y, st.z), q, sc.set(st.s * 1.35, st.s * 0.22, st.s * 1.1));
    }, { cast: false }));
  }
  const ferns = [];
  for (const t of placed) {
    for (let k = 0; k < 2; k++) {
      const a = R() * 6.28, d = 0.7 + R() * 0.85;
      const fx = t.x + Math.cos(a) * d, fz = t.z + Math.sin(a) * d;
      if (!clearTrail(fx, fz, 0.5) || ground(fx, fz) < 1.5) continue;
      ferns.push({ x: fx, y: ground(fx, fz) - 0.04, z: fz, s: 0.65 + R() * 0.45, ry: R() * 6.28 });
    }
  }
  if (ferns.length) {
    out.add(instanced(fernGeo(83, 1.0), leafMaterial(wind, { amp: 0.05, key: 'mfern', cards: true }), ferns, (f, i, m) => {
      q.setFromAxisAngle(Y, f.ry);
      m.compose(p.set(f.x, f.y, f.z), q, sc.setScalar(f.s));
    }, { cast: false }));
  }

  // 茂密的风吹长草，分块以便视锥剔除
  const chunks = new Map();
  const step = 0.13;
  for (let z = WORLD_BOUNDS.z0; z < -4; z += step) for (let x = WORLD_BOUNDS.x0; x < WORLD_BOUNDS.x1; x += step) {
    const px = x + R() * step, pz = z + R() * step;
    const y = ground(px, pz);
    if (y < 1.0 || !terrain.isNew(px, pz)) continue;
    const [u, v] = GROTTO.l(px, pz);
    const ld = lakeD(u, v);
    const inL = ld < 8;
    if (inL && !(ld > 0.35 + shoreOpen(lakeA(u, v)) * 1.1 && y < GROTTO.shore + 0.3 && Math.hypot(u + 2, v + 12) < 24 && R() < 0.3)) continue;
    if (!inL && baseMask(px, pz) > 0.95) continue;
    if (inL && (onDock(px, pz, 0.3) || (Math.abs(u) < 3.2 && v < CAVE.v1 + 3.5))) continue;
    if (terrain.normalY(px, pz, 0.2) < 0.72) continue;
    trailInfo(px, pz, ti);
    const edge = ti.d - ti.w + (fbm2(px * 0.9, pz * 0.9, 2) - 0.5) * 1.1 + (noise2(px * 3, pz * 3) - 0.5) * 0.3;
    if (edge < -0.55) continue;
    if (edge < -0.1 && R() < 0.55) continue;
    const w = inL ? 0.6 : Math.max(meadowWeight(px, pz), 0.58 * ss(-pz, 5, 11) * (1 - ss(px, 8, 16)));
    if (R() > w) continue;
    const bd = Math.hypot(px - benchX, pz - benchZ);
    if (bd < 0.35) continue;
    if (rocks.some((r) => Math.hypot(r.x - px, r.z - pz) < r.s * 0.95)) continue;
    const key = Math.floor(px / 8) + ',' + Math.floor(pz / 8);
    if (!chunks.has(key)) chunks.set(key, []);
    chunks.get(key).push([px, y - 0.03, pz, (0.55 + 0.45 * w) * (0.3 + 0.7 * ss(edge, -0.55, 0.8)) * (0.35 + 0.65 * ss(bd, 0.6, 1.6))]);
  }
  const tgs = [grassTuft(7), grassTuft(19), grassTuft(31)], gm = grassMaterial(wind);
  let grassCount = 0, ci = 0;
  for (const list of chunks.values()) {
    grassCount += list.length;
    out.add(instanced(tgs[ci++ % 3], gm, list, ([x, y, z, k], i, m, im) => {
      const s = (0.8 + R() * 0.5) * k;
      q.setFromAxisAngle(Y, R() * 6.28);
      m.compose(p.set(x, y, z), q, sc.set(s * 1.3, s * (0.6 + fbm2(x * 0.35, z * 0.35, 2) * 0.6), s * 1.3));
      const n = fbm2(x * 0.18 + 4, z * 0.18, 2);
      const n2 = fbm2(x * 0.6 + 9, z * 0.6, 2);
      im.setColorAt(i, col.setRGB(0.86 + n * 0.24 + n2 * 0.06, 0.92 + n * 0.12, 0.84 + (1 - n) * 0.14));
    }));
  }

  // 雏菊与野花
  const daisies = [], wild = [];
  for (let c = 0; c < 190; c++) {
    const cx = MEADOW.x + (R() * 2 - 1) * MEADOW.rx, cz = MEADOW.z + (R() * 2 - 1) * MEADOW.rz;
    const isD = c % 3 !== 2 && c % 5 !== 4;
    const hue = [0xf0cc50, 0xe8907a, 0xf2dc84, 0xa8a8d8][c % 4];
    const n = 10 + Math.floor(R() * 10);
    for (let i = 0; i < n; i++) {
      const a = R() * 6.28, d = Math.sqrt(R()) * 1.3, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (meadowWeight(x, z) < 0.7 || !clearTrail(x, z, 0.35) || nearTree(x, z, 0.3)) continue;
      const y = ground(x, z);
      if (y < 1.5 || terrain.normalY(x, z, 0.2) < 0.8) continue;
      if (hitsCollider(colliders, x, z, 0.3) || bushes.some((b) => Math.hypot(b.x - x, b.z - z) < 0.6 * b.s + 0.1)) continue;
      if ((isD ? daisies : wild).some((o) => Math.abs(o[0] - x) < 0.18 && Math.hypot(o[0] - x, o[2] - z) < 0.18)) continue;
      (isD ? daisies : wild).push([x, y - 0.02, z, hue]);
    }
  }
  const fm = leafMaterial(wind, { amp: 0.12, key: 'flower', tintMask: true });
  const daisyMesh = instanced(flowerCluster('daisy', { seed: 3, h: 0.4, pr: 0.05, n: 2, spread: 0.14 }), fm, daisies, ([x, y, z], i, m, im) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(x, y, z), q, sc.setScalar(0.75 + R() * 0.5)); im.setColorAt(i, col.set(0xffffff)); }); out.add(daisyMesh);
  const wildMesh = instanced(flowerCluster('wild', { seed: 5, h: 0.38, pr: 0.046, n: 2, spread: 0.14 }), fm, wild, ([x, y, z, h], i, m, im) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(x, y, z), q, sc.setScalar(0.85 + R() * 0.5)); im.setColorAt(i, col.set(h)); }); out.add(wildMesh);

  const cull = () => {
    const m = new THREE.Matrix4();
    for (const im of [daisyMesh, wildMesh]) {
      let n = 0;
      for (let i = 0; i < im.count; i++) {
        im.getMatrixAt(i, m);
        if (hitsCollider(colliders, m.elements[12], m.elements[14], 0.3)) continue;
        im.setMatrixAt(n, m); im.getColorAt(i, col); im.setColorAt(n, col); n++;
      }
      im.count = n; im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
    }
  };
  return { group: out, trees, hero, bench, rocks, cull, counts: { grass: grassCount, daisies: daisies.length, wild: wild.length, trees: placed.length } };
}
