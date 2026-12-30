import * as THREE from 'three';
import { Geo, M4, rockGeo, cragGeo, rockColor, leafMaterial, solidMaterial, instanced } from './natureKit.js';
import { pineGeo, oakGeo, birchGeo, bushGeo, fernGeo } from './trees.js';
import { canopyTreeGeo, meadowBushGeo, dabTexture } from './lakeCanopy.js';
import { shoreRockGeo, cliffRockGeo } from './lakeKit.js';
import { rng, fbm2, noise2, ss, clamp, lerp, HILLTOP, MEADOW, GROTTO, CAVE, lakeD, shoreOpen, trailInfo, WORLD_BOUNDS, onDock, lakeA } from './expansionLayout.js';
import { paintU, PAINT_LIGHT, GOUACHE_GLSL, matte, matteShader } from './painterly.js';
import { CLOUD_GLSL, baseMask } from './expansionTerrain.js';
import { Craft } from './craft.js';
import { woodify } from './woodMat.js';
import { flowerCluster } from './plants.js';
import { hitsCollider } from './clearance.js';

const C = (h) => new THREE.Color(h);

function grassTuft(seed = 7) {
  const R = rng(seed), G = new Geo();
  const root = C(0x3a5e22), mid = C(0x628c34), tip = C(0x98b450), dryC = C(0xc4b672);
  const c = new THREE.Color();
  for (let b = 0; b < 7; b++) {
    const a = R() * 6.28, r = Math.sqrt(R()) * 0.18;
    const ox = Math.cos(a) * r, oz = Math.sin(a) * r;
    const h = 0.15 + Math.pow(R(), 1.25) * 0.34, w = 0.014 + R() * 0.009, lean = 0.12 + R() * 0.18;
    const dir = a + (R() - 0.5) * 1.4, dx = Math.cos(dir), dz = Math.sin(dir);
    const dry = R() < 0.14, tone = 0.86 + R() * 0.24;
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
      .replace('#include <opaque_fragment>', 'outgoingLight *= mix(vec3(.95, .98, .95), vec3(1.14, 1.12, .98), vWave);\noutgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.02, .05);\noutgoingLight *= mix(vec3(1.04, 1.03, .97), vec3(.8, .86, .9), cloudShadow(vGW, uWind));\n' + PAINT_LIGHT + GOUACHE_GLSL + '\n#include <opaque_fragment>');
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
  const hero = addTree('oak', HILLTOP.x - 0.8, HILLTOP.z - 1.0, 1.12);
  const fixed = [
    // 林间与山丘：自然错落的阔叶乔木与迎风斜生树，告别灰白直杆树干与稀疏松树
    ['pine', -13.0, -20.5, 0.96], ['pine', -11.8, -17.6, 0.86], ['pine', -2.6, -27.2, 1.02], ['pine', 0.4, -26.2, 0.92],
    ['pine', 3.6, -23.8, 0.95], ['pine', 5.2, -21.4, 0.84],
    // 外海西侧崖顶迎风乔木，丰富海岸天际线
    ['pine', -10.8, -11.8, 0.82], ['pine', -9.4, -14.8, 0.78],
    ['oak', 1.8, -21.6, 0.88], ['oak', -5.4, -18.2, 0.86],
    ['birch', -1.8, -19.6, 0.90], ['birch', -0.4, -21.0, 0.82], ['birch', 3.8, -18.4, 0.88], ['birch', 4.8, -19.6, 0.78],
    ['birch', -10.4, -15.8, 0.84], ['birch', -4.8, -26.0, 0.92], ['birch', 5.8, -16.8, 0.82],
    // 05/06 路径向阳侧大树：晨光下在草甸与林间小径上投出清晰的斑驳树影
    ['oak', -9.2, -8.6, 1.0], ['birch', -7.4, -12.8, 0.96],
    // 12 鸟瞰左侧绿坡林团（消除左坡光秃绿地感，增加高低错落层次）
    ['oak', -12.6, -13.6, 1.02], ['pine', -14.2, -15.2, 0.92], ['birch', -11.4, -17.8, 0.88],
    ['oak', -13.8, -19.2, 0.98], ['pine', -9.8, -20.6, 0.90], ['birch', -12.4, -22.0, 0.84],
  ];
  for (const [k, x, z, s] of fixed) addTree(k, x, z, s);
  const dabOak = canopyTreeGeo(0, 73);
  const dabTall = canopyTreeGeo(1, 89);
  const dabLean = canopyTreeGeo(4, 137);
  const kinds = {
    oak: { trunk: dabOak.trunk, leaves: dabOak.leaves, r: 0.34, h: 5.4, scaleK: 1.32 },
    birch: { trunk: dabTall.trunk, leaves: dabTall.leaves, r: 0.28, h: 5.0, scaleK: 1.24 },
    pine: { trunk: dabLean.trunk, leaves: dabLean.leaves, r: 0.30, h: 5.1, scaleK: 1.26 },
  };
  const trunkMat = solidMaterial('bark', { strata: 0.65, bark: 1 });
  const dabTreeMat = leafMaterial(wind, { amp: 0.06, key: 'moak', cards: true, lake: 3, map: dabTexture() });
  const q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  const treeTints = [
    [0.74, 0.88, 0.78], [0.66, 0.84, 0.84], [0.92, 0.94, 0.76], [0.78, 0.90, 0.82], [1.00, 0.96, 0.80],
  ];
  for (const k of Object.keys(trees)) {
    const G = kinds[k];
    const set = (t, i, m) => {
      q.setFromAxisAngle(Y, t.ry);
      m.compose(p.set(t.x, t.y, t.z), q, sc.set(t.s * G.scaleK, t.s * G.scaleK * (0.94 + (i % 3) * 0.06), t.s * G.scaleK));
    };
    out.add(instanced(G.trunk, trunkMat, trees[k], set, { cast: true }));
    out.add(instanced(G.leaves, dabTreeMat, trees[k], (t, i, m, im) => {
      set(t, i, m);
      const tt = treeTints[(i + (k === 'oak' ? 0 : k === 'birch' ? 2 : 3)) % treeTints.length];
      im.setColorAt(i, col.setRGB(tt[0], tt[1], tt[2]));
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

  // 山丘橡树长凳旁的苔石叠堆与风灯小景（草甸构图视觉焦点）
  {
    const cx = benchX - 1.35, cz = benchZ + 0.55;
    const cy = ground(cx, cz);
    const cairn = new Geo();
    const stoneC = rockColor(0x9e9280, 0.35);
    cairn.add(shoreRockGeo(17, 2), M4(0, 0.12, 0, 0.52, 0.26, 0.46, 0.4), stoneC);
    cairn.add(shoreRockGeo(23, 2), M4(0.03, 0.34, -0.02, 0.38, 0.20, 0.35, 1.5), stoneC);
    cairn.add(shoreRockGeo(29, 2), M4(-0.01, 0.51, 0.01, 0.24, 0.15, 0.22, 2.6), stoneC);
    const cm = new THREE.Mesh(cairn.build(), solidMaterial('cairnRock', { strata: 0.6, rock: 0.35 }));
    cm.position.set(cx, cy - 0.04, cz); cm.castShadow = cm.receiveShadow = true;
    out.add(cm);
    colliders.push({ type: 'circle', x: cx, z: cz, r: 0.45, tag: 'cairn' });
  }

  // 林间小径木质路标（林间构图视觉焦点，不挡路）
  {
    const sx = -2.4, sz = -16.8;
    const sy = ground(sx, sz);
    const sc2 = new Craft();
    sc2.cyl(0.055, 0.072, 1.52, 0xa8825c, 0, 0.74, 0, 8);
    sc2.box(0.62, 0.14, 0.04, 0xc49c70, 0.24, 1.32, 0.03, 0, 0.28, 0.03);
    sc2.box(0.52, 0.13, 0.04, 0xb88e64, -0.20, 1.10, -0.03, 0, -0.35, -0.02);
    const signG = new THREE.Group();
    const sm = woodify(sc2.build('wood'));
    sm.castShadow = sm.receiveShadow = true;
    signG.add(sm);
    // 路标根部压三块小苔石
    const baseG = new Geo();
    const sCol = rockColor(0x9a9082, 0.3);
    baseG.add(shoreRockGeo(31, 2), M4(0.16, 0.06, 0.12, 0.22, 0.14, 0.18, 0.5), sCol);
    baseG.add(shoreRockGeo(37, 2), M4(-0.18, 0.05, 0.08, 0.18, 0.12, 0.16, 2.1), sCol);
    const bm = new THREE.Mesh(baseG.build(), solidMaterial('signRock', { strata: 0.5, rock: 0.3 }));
    bm.castShadow = bm.receiveShadow = true;
    signG.add(bm);
    signG.position.set(sx, sy - 0.05, sz); signG.rotation.y = 0.55;
    out.add(signG);
    colliders.push({ type: 'circle', x: sx, z: sz, r: 0.26, tag: 'signpost' });
  }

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
    // 05 机位前景与小径旁留空，避免近处灌木糊成一团
    if (Math.hypot(x - 2.5, z + 14.5) < 4.2 || Math.hypot(x - 1.2, z + 16.6) < 2.6) continue;
    if (!clearTrail(x, z, 1.35)) continue;
    bushes.push({ x, y: ground(x, z) - 0.1, z, s: 0.85 + R() * 0.8, ry: R() * 6.28, k: bushes.length % 4 });
  }
  // 外海西侧山坡与岬角点缀抗风灌木，让外侧绿坡不再光秃
  const coastBushPts = [
    [-11.2, -5.8, 0.92], [-12.0, -7.8, 1.05], [-10.4, -8.8, 0.95],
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
  const dabBushMat = leafMaterial(wind, { amp: 0.04, key: 'mbush', cards: true, lake: 3, map: dabTexture() });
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

  // ---------- 外海西侧与东侧层理海岸崖壁（沿用大湖崖壁层理节理做法 + 岩石海岸线） ----------
  // ---------- 外海连续海岸悬崖与层理岩阶（08 左坡从水面到山脊完整覆岩 + 12 左坡天然露岩） ----------
  {
    const cliffG = new Geo();
    const buildCoastalStrip = (z0, z1, xSide, xMin, xMax, NZ = 72, NY = 26) => {
      const P = [], I = [], ledges = [];
      for (let i = 0; i <= NZ; i++) {
        const tz = i / NZ;
        const z = lerp(z0, z1, tz);
        const endFade = ss(tz, 0, 0.07) * (1 - ss(tz, 0.93, 1));
        let xSea = xSide < 0 ? xMin : xMax;
        let xTop = xSide < 0 ? xMax : xMin;
        let hTop = -2;
        const steps = 64;
        for (let k = 0; k <= steps; k++) {
          const x = xSide < 0 ? lerp(xMin, xMax, k / steps) : lerp(xMax, xMin, k / steps);
          const h = ground(x, z);
          if (h > -0.65 && ((xSide < 0 && xSea === xMin) || (xSide > 0 && xSea === xMax))) xSea = x;
          if (h > hTop) { hTop = h; xTop = x; }
        }
        xTop -= xSide * 0.9;
        hTop = Math.max(hTop, 2.6);
        for (let j = 0; j <= NY; j++) {
          const ty = j / NY;
          let y = lerp(-1.45, hTop + 0.15, ty);
          const ridge = (fbm2(z * 0.18 + 5.3, y * 0.24, 3) - 0.5) * 1.9;
          const phase = y * 1.05 + fbm2(z * 0.18, xSea * 0.18, 2) * 1.3;
          const shelf = Math.sin(phase * 3.14159) * 0.34 + Math.sin(phase * 6.283) * 0.12;
          const buttress = Math.sin(z * 0.72 + fbm2(z * 0.28, y * 0.28, 2) * 2.4) * 0.52;
          const chip = (noise2(z * 1.6, y * 1.8) - 0.5) * 0.22;
          const profile = Math.pow(ty, 0.84);
          let x = lerp(xSea + xSide * 0.85, xTop, profile);
          const bulge = (1.05 + ridge * 0.72 + shelf * 0.58 + buttress * 0.72 + chip) * endFade * ss(ty, 0.04, 0.18) * (1 - ss(ty, 0.86, 1.0));
          x += xSide * Math.max(0.25, bulge);
          const gh = ground(x, z);
          if (ty > 0.84) y = lerp(y, gh - 0.18, ss(ty, 0.84, 1.0));
          if (endFade < 0.98) y = lerp(Math.min(y, gh - 0.35), y, endFade);
          P.push(x, y, z);
          if (endFade > 0.65 && i % 4 === 0 && ty > 0.32 && ty < 0.80 && shelf > 0.28) ledges.push([x, y, z]);
          if (i < NZ && j < NY) {
            const p0 = i * (NY + 1) + j, p1 = p0 + NY + 1;
            if (xSide < 0) I.push(p0, p0 + 1, p1, p0 + 1, p1 + 1, p1);
            else I.push(p0, p1, p0 + 1, p0 + 1, p1, p1 + 1);
          }
        }
      }
      const bg = new THREE.BufferGeometry();
      bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      bg.setIndex(I); bg.computeVertexNormals();
      const N = bg.attributes.normal;
      let nxSum = 0;
      for (let k = 0; k < N.count; k += 5) nxSum += N.getX(k) * xSide;
      if (nxSum < 0) {
        for (let k = 0; k < I.length; k += 3) { const tmp = I[k + 1]; I[k + 1] = I[k + 2]; I[k + 2] = tmp; }
        bg.setIndex(I); bg.computeVertexNormals();
      }
      const NN = bg.attributes.normal;
      const base = cliffG.p.length / 3;
      const cc = new THREE.Color(), warm = C(0xb49d82), cool = C(0x787068), wet = C(0x4a4540), moss = C(0x44682c);
      for (let k = 0; k < P.length / 3; k++) {
        const px = P[k * 3], py = P[k * 3 + 1], pz = P[k * 3 + 2];
        const nx = NN.getX(k), ny = NN.getY(k), nz = NN.getZ(k);
        const st = fbm2(pz * 0.36 + 1.7, py * 1.05, 2);
        const bl = fbm2(px * 0.24, pz * 0.24 + py * 0.2, 2);
        cc.copy(cool).lerp(warm, clamp(0.32 + st * 0.52 + bl * 0.24, 0, 1));
        const wetK = 1 - ss(py, 0.05, 0.95);
        cc.lerp(wet, wetK * 0.58);
        const mossK = ss(ny + (bl - 0.5) * 0.32, 0.38, 0.76) * ss(py, 1.3, 2.5);
        cc.lerp(moss, mossK * 0.82);
        cliffG.v(px, py, pz, nx, ny, nz, cc);
      }
      for (const idx of I) cliffG.i.push(base + idx);
      return ledges;
    };

    const westLedges = buildCoastalStrip(-23.5, -1.0, -1, -19.5, -6.8, 72, 26);
    const eastLedges = buildCoastalStrip(-18.5, -4.8, 1, 6.8, 16.0, 32, 16);
    const cliffMat = solidMaterial('outerCoastCliff', { strata: 1.4, rock: 0.92 });
    const cliffMesh = new THREE.Mesh(cliffG.build(), cliffMat);
    cliffMesh.castShadow = cliffMesh.receiveShadow = true;
    out.add(cliffMesh);

    const ledgeBushes = [];
    for (const [lx, ly, lz] of [...westLedges, ...eastLedges]) {
      if (ly < 1.5 || hitsCollider(colliders, lx, lz, 0.65)) continue;
      if (ledgeBushes.some((b) => Math.hypot(b.x - lx, b.z - lz) < 1.55)) continue;
      ledgeBushes.push({ x: lx, y: ly - 0.16, z: lz, s: 0.65 + R() * 0.5, ry: R() * 6.28 });
    }
    if (ledgeBushes.length) {
      out.add(instanced(meadowBushGeo(1, 211), dabBushMat, ledgeBushes, (b, i, m, im) => {
        q.setFromAxisAngle(Y, b.ry);
        m.compose(p.set(b.x, b.y, b.z), q, sc.set(b.s * 1.15, b.s * 0.78, b.s));
        im.setColorAt(i, col.setRGB(0.76 + (i % 3) * 0.08, 0.88, 0.78));
      }, { cast: true }));
    }

    // 潮间带水际礁石（与崖壁完全一致的 cliffMat，半浸海水自然衔接）
    const seaRocks = [];
    const eul = new THREE.Euler();
    for (const [cx, cz, cs] of [
      [-10.8, -2.6, 1.45], [-11.8, -5.0, 1.6], [-13.2, -7.8, 1.75], [-14.8, -10.8, 1.85],
      [-16.0, -13.8, 1.8], [-17.0, -17.0, 1.75], [-17.4, -20.0, 1.6],
      [10.4, -7.5, 1.4], [11.8, -10.8, 1.55], [12.6, -14.2, 1.5],
    ]) {
      const cy = ground(cx, cz);
      if (cy < -1.5) continue;
      seaRocks.push({ x: cx, y: Math.min(cy, 0.25) - cs * 0.28, z: cz, sx: cs * 1.35, sy: cs * 0.72, sz: cs * 1.15, rx: (R() - 0.5) * 0.2, ry: R() * 6.28, rz: (R() - 0.5) * 0.2, k: seaRocks.length % 2 });
      for (let j = 0; j < 2; j++) {
        const a = R() * 6.28, d = cs * (0.85 + R() * 0.65);
        const rx = cx + Math.cos(a) * d, rz = cz + Math.sin(a) * d;
        const ry0 = ground(rx, rz);
        if (ry0 < -1.4 || ry0 > 0.6) continue;
        const rs = cs * (0.42 + R() * 0.35);
        seaRocks.push({ x: rx, y: ry0 - rs * 0.3, z: rz, sx: rs * 1.25, sy: rs * 0.62, sz: rs * 1.05, rx: (R() - 0.5) * 0.25, ry: R() * 6.28, rz: (R() - 0.5) * 0.25, k: (seaRocks.length + j) % 2 });
      }
    }
    // 12 鸟瞰左侧山丘天然露岩群
    for (const [ox, oz, os] of [[-11.8, -12.8, 1.45], [-13.6, -16.8, 1.65], [-10.4, -19.2, 1.35], [-14.2, -9.8, 1.35]]) {
      const oy = ground(ox, oz);
      if (oy > 1.8) {
        seaRocks.push({ x: ox, y: oy - os * 0.35, z: oz, sx: os * 1.5, sy: os * 0.75, sz: os * 1.2, rx: (R() - 0.5) * 0.15, ry: R() * 6.28, rz: (R() - 0.5) * 0.15, k: 0 });
        colliders.push({ type: 'circle', x: ox, z: oz, r: os * 0.85, tag: 'hillOutcrop' });
        for (let j = 0; j < 2; j++) {
          const rx = ox + (j ? 1.15 : -1.05), rz = oz + (j ? -0.7 : 0.85);
          const ry = ground(rx, rz);
          seaRocks.push({ x: rx, y: ry - os * 0.28, z: rz, sx: os * 0.85, sy: os * 0.52, sz: os * 0.75, rx: 0, ry: R() * 6.28, rz: 0, k: 1 });
        }
      }
    }
    for (let rk = 0; rk < 2; rk++) {
      const sub = seaRocks.filter((r) => r.k === rk);
      if (!sub.length) continue;
      const crg = new Geo(); crg.add(rk === 0 ? shoreRockGeo(11, 2) : cliffRockGeo(5), new THREE.Matrix4(), rockColor(0xaea08c, 0.35));
      out.add(instanced(crg.build(), cliffMat, sub, (r, i, m) => {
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
      const clump = fbm2(x * 0.42 + 2.1, z * 0.42 - 1.3, 2);
      const s = (0.62 + R() * 0.58) * k * (0.65 + clump * 0.72);
      q.setFromAxisAngle(Y, R() * 6.28);
      m.compose(p.set(x, y, z), q, sc.set(s * 1.25, s * (0.45 + clump * 0.95), s * 1.25));
      const n = fbm2(x * 0.18 + 4, z * 0.18, 2);
      const n2 = fbm2(x * 0.65 + 9, z * 0.65, 2);
      im.setColorAt(i, col.setRGB(0.76 + n * 0.36 + n2 * 0.08, 0.84 + n * 0.20, 0.74 + (1 - n) * 0.18));
    }));
  }

  // 雏菊与野花
  const daisies = [], wild = [];
  // 沿小径两侧与山丘橡树下成片分布的野花丛
  const driftCenters = [
    [HILLTOP.x + 1.2, HILLTOP.z + 1.6, 0xf2d048], [HILLTOP.x - 2.4, HILLTOP.z + 0.8, 0xffffff],
    [-1.2, -15.6, 0x9cb4e8], [-3.8, -17.4, 0xf0cc50], [-5.2, -19.5, 0xeb927c],
    [0.8, -18.2, 0xffffff], [2.4, -19.8, 0xf2d048], [-7.5, -21.2, 0xa8a8dc],
  ];
  for (const [cx, cz, hue] of driftCenters) {
    const isD = hue === 0xffffff;
    for (let i = 0; i < 18; i++) {
      const a = R() * 6.28, d = Math.sqrt(R()) * 1.35, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (!clearTrail(x, z, 0.22) || nearTree(x, z, 0.35)) continue;
      const y = ground(x, z);
      if (y < 1.5 || terrain.normalY(x, z, 0.2) < 0.78 || hitsCollider(colliders, x, z, 0.28)) continue;
      (isD ? daisies : wild).push([x, y - 0.02, z, hue]);
    }
  }
  for (let c = 0; c < 165; c++) {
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
