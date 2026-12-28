import * as THREE from 'three';
import { Geo, cragGeo, rockColor, leafMaterial, solidMaterial, instanced } from './natureKit.js';
import { pineGeo, oakGeo, birchGeo, bushGeo } from './trees.js';
import { rng, fbm2, noise2, ss, HILLTOP, MEADOW, GROTTO, CAVE, lakeD, trailInfo, WORLD_BOUNDS, onDock } from './expansionLayout.js';
import { paintU, PAINT_LIGHT, GOUACHE_GLSL, matte, matteShader } from './painterly.js';
import { CLOUD_GLSL } from './expansionTerrain.js';
import { Craft } from './craft.js';
import { woodify } from './woodMat.js';

const C = (h) => new THREE.Color(h);

function grassTuft() {
  const R = rng(7), G = new Geo();
  const root = C(0x5a8a2e), mid = C(0x76a838), tip = C(0xa8cc52);
  const c = new THREE.Color();
  for (let b = 0; b < 7; b++) {
    const a = R() * 6.28, r = R() * 0.13;
    const ox = Math.cos(a) * r, oz = Math.sin(a) * r;
    const h = 0.32 + R() * 0.26, w = 0.008 + R() * 0.005, lean = 0.14 + R() * 0.16;
    const dir = R() * 6.28, dx = Math.cos(dir), dz = Math.sin(dir);
    const base = G.p.length / 3, seg = 3;
    for (let s = 0; s <= seg; s++) {
      const t = s / seg;
      if (t < 0.5) c.copy(root).lerp(mid, t * 2); else c.copy(mid).lerp(tip, (t - 0.5) * 2);
      const x = ox + dx * lean * t * t, y = h * t * (1 - 0.22 * t), z = oz + dz * lean * t * t;
      const ww = w * (1 - t * 0.97);
      G.v(x - dz * ww, y, z + dx * ww, dx * 0.2, 1, dz * 0.2, c, t);
      G.v(x + dz * ww, y, z - dx * ww, dx * 0.2, 1, dz * 0.2, c, t);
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
      .replace('#include <opaque_fragment>', 'outgoingLight *= mix(vec3(.95, .98, .95), vec3(1.14, 1.12, .98), vWave);\noutgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.05, .18);\noutgoingLight *= mix(vec3(1.04, 1.03, .97), vec3(.8, .86, .9), cloudShadow(vGW, uWind));\n' + PAINT_LIGHT + GOUACHE_GLSL + '\n#include <opaque_fragment>');
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'meadow-grass-v14';
  return m;
}

function flowerGeo(kind) {
  const R = rng(kind === 'daisy' ? 3 : 5), G = new Geo();
  const stem = C(0x6a9a34), white = C(0xffffff), eye = C(0xf6c030);
  const o = new THREE.Vector3(), d = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const n = 2;
  for (let i = 0; i < n; i++) {
    const a = R() * 6.28, r = 0.05 + R() * 0.12;
    const h = (kind === 'daisy' ? 0.5 : 0.46) * (0.9 + R() * 0.3);
    const bx = Math.cos(a) * r * 0.4, bz = Math.sin(a) * r * 0.4, tx = Math.cos(a) * r, tz = Math.sin(a) * r;
    for (const [px, pz] of [[0.006, 0], [0, 0.006]]) {
      const i0 = G.v(bx - px, 0, bz - pz, 0, 1, 0, stem, 0), i1 = G.v(bx + px, 0, bz + pz, 0, 1, 0, stem, 0);
      const i2 = G.v(tx + px, h, tz + pz, 0, 1, 0, stem, 1), i3 = G.v(tx - px, h, tz - pz, 0, 1, 0, stem, 1);
      G.quad(i0, i1, i2, i3);
    }
    const petals = kind === 'daisy' ? 6 : 5, pr = kind === 'daisy' ? 0.055 : 0.042;
    const tilt = 0.5 + R() * 0.4, rot = R() * 6.28;
    o.set(tx, h, tz);
    for (let k = 0; k < petals; k++) {
      const b = k / petals * 6.28 + rot;
      d.set(Math.cos(b), Math.sin(b) * tilt + (kind === 'daisy' ? 0.05 : 0.3), Math.sin(b)).normalize();
      s.set(-Math.sin(b), 0, Math.cos(b));
      G.leaf(o, d, s, pr, pr * (kind === 'daisy' ? 0.38 : 0.5), white, white, up, 1);
    }
    const c0 = G.v(tx, h + 0.008, tz, 0, 1, 0, eye, 1);
    const ring = [];
    for (let k = 0; k < 6; k++) { const b = k / 6 * 6.28; ring.push(G.v(tx + Math.cos(b) * pr * 0.3, h + 0.006, tz + Math.sin(b) * pr * 0.3, 0, 1, 0, eye, 1)); }
    for (let k = 0; k < 6; k++) G.tri(c0, ring[k], ring[(k + 1) % 6]);
    o.set(bx, 0.05, bz); d.set(Math.cos(a), 0.8, Math.sin(a)).normalize(); s.set(-Math.sin(a), 0, Math.cos(a));
    G.leaf(o, d, s, 0.14, 0.02, stem, C(0x7fa04a), up, 0.3);
  }
  return G.build();
}

export function meadowWeight(x, z) {
  const e = Math.hypot((x - MEADOW.x) / (MEADOW.rx + 2), (z - MEADOW.z) / (MEADOW.rz + 2));
  const [u, v] = GROTTO.l(x, z);
  return (1 - ss(e, 0.85, 1.15)) * ss(lakeD(u, v), 8, 12);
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
  const kinds = { pine: pineGeo(), oak: oakGeo(), birch: birchGeo() };
  const trunkMat = solidMaterial('bark', { strata: 0.6, bark: 1 });
  const birchMat = solidMaterial('birchBark', { strata: 0.3, birch: 1 });
  const leafMat = leafMaterial(wind, { amp: 0.07, key: 'tree', cards: true });
  const q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  for (const k of Object.keys(trees)) {
    const G = kinds[k];
    const set = (t, i, m, im) => { q.setFromAxisAngle(Y, t.ry); m.compose(p.set(t.x, t.y, t.z), q, sc.setScalar(t.s)); };
    out.add(instanced(G.trunk, k === 'birch' ? birchMat : trunkMat, trees[k], set, { cast: true }));
    out.add(instanced(G.leaves, leafMat, trees[k], (t, i, m, im) => { set(t, i, m, im); im.setColorAt(i, col.setRGB(0.94 + R() * 0.12, 0.95 + R() * 0.1, 0.92 + R() * 0.1)); }, { cast: true }));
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

  // 灌木
  const bushes = [];
  for (let tries = 0; tries < 1500 && bushes.length < 34; tries++) {
    const x = MEADOW.x + (R() * 2 - 1) * (MEADOW.rx + 1), z = MEADOW.z + (R() * 2 - 1) * (MEADOW.rz + 1);
    if (meadowWeight(x, z) < 0.6 || !clearTrail(x, z, 1.0) || nearTree(x, z, 0.8) || ground(x, z) < 2) continue;
    if (rocks.some((r) => Math.hypot(r.x - x, r.z - z) < r.s + 0.6)) continue;
    bushes.push({ x, y: ground(x, z) - 0.08, z, s: 0.7 + R() * 0.7, ry: R() * 6.28 });
  }
  out.add(instanced(bushGeo(), leafMaterial(wind, { amp: 0.04, key: 'bush', cards: true }), bushes, (b, i, m) => { q.setFromAxisAngle(Y, b.ry); m.compose(p.set(b.x, b.y, b.z), q, sc.setScalar(b.s)); }, { cast: true }));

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
    if (inL && !(ld > 0.6 && y < GROTTO.shore + 0.3 && R() < 0.3)) continue;
    if (inL && (onDock(px, pz, 0.3) || (Math.abs(u) < 3.2 && v < CAVE.v1 + 3.5))) continue;
    if (terrain.normalY(px, pz, 0.2) < 0.8) continue;
    trailInfo(px, pz, ti);
    const edge = ti.d - ti.w + (fbm2(px * 0.9, pz * 0.9, 2) - 0.5) * 1.1 + (noise2(px * 3, pz * 3) - 0.5) * 0.3;
    if (edge < -0.55) continue;
    if (edge < -0.1 && R() < 0.55) continue;
    const w = inL ? 0.6 : Math.max(meadowWeight(px, pz), 0.3 * ss(-pz, 5, 10) * (1 - ss(px, 8, 16)));
    if (R() > w) continue;
    const bd = Math.hypot(px - benchX, pz - benchZ);
    if (bd < 0.35) continue;
    const key = Math.floor(px / 8) + ',' + Math.floor(pz / 8);
    if (!chunks.has(key)) chunks.set(key, []);
    chunks.get(key).push([px, y - 0.03, pz, (0.55 + 0.45 * w) * (0.3 + 0.7 * ss(edge, -0.55, 0.8)) * (0.35 + 0.65 * ss(bd, 0.6, 1.6))]);
  }
  const tg = grassTuft(), gm = grassMaterial(wind);
  let grassCount = 0;
  for (const list of chunks.values()) {
    grassCount += list.length;
    out.add(instanced(tg, gm, list, ([x, y, z, k], i, m, im) => {
      const s = (0.8 + R() * 0.5) * k;
      q.setFromAxisAngle(Y, R() * 6.28);
      m.compose(p.set(x, y, z), q, sc.set(s * 1.3, s * (0.8 + fbm2(x * 0.3, z * 0.3, 2) * 0.6), s * 1.3));
      const n = fbm2(x * 0.18 + 4, z * 0.18, 2);
      im.setColorAt(i, col.setRGB(0.95 + n * 0.1, 0.97 + n * 0.06, 0.92 + (1 - n) * 0.08));
    }));
  }

  // 雏菊与野花
  const daisies = [], wild = [];
  for (let c = 0; c < 140; c++) {
    const cx = MEADOW.x + (R() * 2 - 1) * MEADOW.rx, cz = MEADOW.z + (R() * 2 - 1) * MEADOW.rz;
    const isD = c % 3 !== 2 && c % 5 !== 4;
    const hue = [0xffd84a, 0xff8a68, 0xffe27a, 0xffd84a][c % 4];
    const n = 6 + Math.floor(R() * 8);
    for (let i = 0; i < n; i++) {
      const a = R() * 6.28, d = Math.sqrt(R()) * 1.3, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (meadowWeight(x, z) < 0.7 || !clearTrail(x, z, 0.1) || nearTree(x, z, 0.3)) continue;
      const y = ground(x, z);
      if (y < 1.5 || terrain.normalY(x, z, 0.2) < 0.8) continue;
      (isD ? daisies : wild).push([x, y - 0.02, z, hue]);
    }
  }
  const fm = leafMaterial(wind, { amp: 0.12, key: 'flower', tintMask: true });
  out.add(instanced(flowerGeo('daisy'), fm, daisies, ([x, y, z], i, m, im) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(x, y, z), q, sc.setScalar(0.85 + R() * 0.4)); im.setColorAt(i, col.set(0xffffff)); }));
  out.add(instanced(flowerGeo('wild'), fm, wild, ([x, y, z, h], i, m, im) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(x, y, z), q, sc.setScalar(1.0 + R() * 0.4)); im.setColorAt(i, col.set(h)); }));

  return { group: out, trees, hero, bench, rocks, counts: { grass: grassCount, daisies: daisies.length, wild: wild.length, trees: placed.length } };
}
