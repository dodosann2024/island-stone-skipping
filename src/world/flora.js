import * as THREE from 'three';
import { onPath } from './navgrid.js';
import { K } from './cabinLayout.js';
import { paintU, PAINT_LIGHT } from './painterly.js';

let seed = 404;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const C = (h) => new THREE.Color(h);

// 叶片几何拼装器
class Leaves {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.m = []; }
  v(x, y, z, col, mask = 0, nx = 0, nz = 0) { this.p.push(x, y, z); this.n.push(nx, 1, nz); this.c.push(col.r, col.g, col.b); this.m.push(mask); return this.p.length / 3 - 1; }
  // 弯曲的带状叶
  blade(o, dir, len, w, lift, droop, c0, c1, seg = 4, mask = 0) {
    const dx = Math.cos(dir), dz = Math.sin(dir), px = -dz, pz = dx;
    const s0 = this.p.length / 3, col = new THREE.Color();
    for (let s = 0; s <= seg; s++) {
      const t = s / seg;
      const out = len * (1 - lift) * t + len * lift * 0.35 * t * t;
      const y = len * lift * t - droop * len * t * t;
      const ww = w * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.85)) + 0.0005;
      col.copy(c0).lerp(c1, t);
      for (const sg of [-1, 1]) this.v(o[0] + dx * out + px * ww * sg, o[1] + y, o[2] + dz * out + pz * ww * sg, col, mask, dx * 0.35, dz * 0.35);
      if (s < seg) { const i = s0 + s * 2; this.i.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); }
    }
  }
  // 菱形小叶
  leaf(o, d, side, len, w, c0, c1, mask = 0) {
    const a = this.v(o[0], o[1], o[2], c0, mask, d[0] * 0.4, d[2] * 0.4);
    const mx = o[0] + d[0] * len * 0.45, my = o[1] + d[1] * len * 0.45, mz = o[2] + d[2] * len * 0.45;
    const cm = c0.clone().lerp(c1, 0.5);
    const b = this.v(mx + side[0] * w, my + side[1] * w, mz + side[2] * w, cm, mask, d[0] * 0.4, d[2] * 0.4);
    const c = this.v(mx - side[0] * w, my - side[1] * w, mz - side[2] * w, cm, mask, d[0] * 0.4, d[2] * 0.4);
    const e = this.v(o[0] + d[0] * len, o[1] + d[1] * len, o[2] + d[2] * len, c1, mask, d[0] * 0.4, d[2] * 0.4);
    this.i.push(a, b, e, a, e, c);
  }
  disc(o, r, col, tilt = 0, rot = 0, n = 6, mask = 0, cup = 0) {
    const c = this.v(o[0], o[1], o[2], col, mask);
    const s = this.p.length / 3;
    const ca = Math.cos(rot), sa = Math.sin(rot);
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r;
      const y = z * tilt + cup;
      this.v(o[0] + x * ca + z * sa, o[1] + y, o[2] - x * sa + z * ca, col, mask);
      this.i.push(c, s + i, s + (i + 1) % n);
    }
  }
  stem(o, h, w, col, lx = 0, lz = 0) {
    const s = this.p.length / 3;
    this.v(o[0] - w, o[1], o[2], col); this.v(o[0] + w, o[1], o[2], col);
    this.v(o[0] + lx - w * 0.6, o[1] + h, o[2] + lz, col); this.v(o[0] + lx + w * 0.6, o[1] + h, o[2] + lz, col);
    this.i.push(s, s + 1, s + 2, s + 1, s + 3, s + 2);
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aMask', new THREE.Float32BufferAttribute(this.m, 1));
    g.setIndex(this.i);
    return g;
  }
}

function seaOats() {
  const L = new Leaves();
  const g0 = C(0x5f7a34), g1 = C(0xb7b86a), straw = C(0xd9c48a), plume = C(0xf0dcae);
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * 6.28 + rnd() * 0.5;
    L.blade([Math.cos(a) * 0.03, 0, Math.sin(a) * 0.03], a, 0.45 + rnd() * 0.3, 0.012, 0.85, 0.35, g0, g1, 4);
  }
  for (let i = 0; i < 6; i++) {
    const a = rnd() * 6.28, h = 0.7 + rnd() * 0.3, lean = 0.08 + rnd() * 0.12;
    const tx = Math.cos(a) * lean, tz = Math.sin(a) * lean;
    L.stem([0, 0, 0], h, 0.004, straw, tx, tz);
    L.stem([0, 0, 0], h, 0.004, straw, tx, tz);
    for (let k = 0; k < 7; k++) {
      const t = k / 7, y = h - 0.16 + t * 0.16;
      const b = a + (k % 2 ? 0.9 : -0.9) + rnd();
      const d = [Math.cos(b) * 0.6, -0.75, Math.sin(b) * 0.6];
      const side = [-Math.sin(b), 0, Math.cos(b)];
      L.leaf([tx * (y / h), y, tz * (y / h)], d, side, 0.05 - t * 0.015, 0.011, straw, plume);
    }
  }
  return L.geo();
}

function fern() {
  const L = new Leaves();
  const c0 = C(0x3f6a2a), c1 = C(0x86b04a);
  for (let f = 0; f < 8; f++) {
    const a = f / 8 * 6.28 + rnd() * 0.4, len = 0.32 + rnd() * 0.16;
    const dx = Math.cos(a), dz = Math.sin(a), px = -dz, pz = dx;
    const n = 9;
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      const r = len * t * 0.85, y = len * (0.75 * Math.sin(t * 2.2) + 0.05);
      const o = [dx * r, y, dz * r];
      const ll = 0.075 * Math.sin(Math.PI * (0.15 + t * 0.8));
      const cc = c0.clone().lerp(c1, t * 0.7);
      for (const sg of [-1, 1]) {
        const d = [px * sg * 0.85 + dx * 0.5, -0.15, pz * sg * 0.85 + dz * 0.5];
        L.leaf(o, d, [dx, 0, dz], ll, 0.016, cc, c1);
      }
    }
    L.blade([0, 0, 0], a, len, 0.006, 0.6, 0.45, c0, c1, 4);
  }
  return L.geo();
}

function shrub() {
  const L = new Leaves();
  const c0 = C(0x3c5e2a), c1 = C(0x7fa24a);
  for (let i = 0; i < 190; i++) {
    const u = rnd() * 6.28, v = Math.acos(1 - rnd() * 1.05);
    const R = 0.26 + rnd() * 0.06;
    const nx = Math.sin(v) * Math.cos(u), ny = Math.cos(v), nz = Math.sin(v) * Math.sin(u);
    const o = [nx * R * 1.1, ny * R * 0.8 + 0.06, nz * R * 1.1];
    const b = rnd() * 6.28;
    const d = [nx * 0.7 + Math.cos(b) * 0.5, ny * 0.6 + 0.2, nz * 0.7 + Math.sin(b) * 0.5];
    const side = [-Math.sin(b), 0.2, Math.cos(b)];
    const k = THREE.MathUtils.clamp(ny * 0.8 + 0.2 + (rnd() - 0.5) * 0.3, 0, 1);
    const cc = c0.clone().lerp(c1, k);
    L.leaf(o, d, side, 0.1 + rnd() * 0.05, 0.045, cc.clone().multiplyScalar(0.8), cc);
  }
  // 内核
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * 6.28;
    L.blade([0, 0, 0], a, 0.34, 0.14, 0.75, 0.45, c0, c0.clone().lerp(c1, 0.4), 3);
  }
  return L.geo();
}

function flower(kind) {
  const L = new Leaves();
  const stemC = C(0x5e8236), white = C(0xffffff), eye = C(0xf2b632);
  const n = kind === 'daisy' ? 3 : kind === 'butter' ? 3 : 4;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.28 + rnd(), r = 0.03 + rnd() * 0.05;
    const h = (kind === 'daisy' ? 0.2 : kind === 'butter' ? 0.15 : kind === 'blue' ? 0.17 : 0.13) * (0.8 + rnd() * 0.45);
    const o = [Math.cos(a) * r * 0.5, 0, Math.sin(a) * r * 0.5];
    const lx = Math.cos(a) * r, lz = Math.sin(a) * r;
    L.stem(o, h, 0.003, stemC, lx, lz);
    const top = [o[0] + lx, h, o[2] + lz];
    const tilt = 0.35 + rnd() * 0.3, rot = rnd() * 6.28;
    const petals = kind === 'daisy' ? 9 : kind === 'blue' ? 5 : 5;
    const pr = kind === 'daisy' ? 0.026 : kind === 'butter' ? 0.018 : kind === 'blue' ? 0.02 : 0.022;
    const ca = Math.cos(rot), sa = Math.sin(rot);
    for (let k = 0; k < petals; k++) {
      const b = k / petals * 6.28;
      const ex = Math.cos(b), ez = Math.sin(b);
      const d = [ex * ca + ez * sa, ez * tilt + (kind === 'butter' ? 0.35 : 0.1), -ex * sa + ez * ca];
      const side = [-ez * ca + ex * sa, ex * tilt, ez * sa + ex * ca];
      L.leaf(top, d, side, pr, pr * (kind === 'daisy' ? 0.22 : 0.5), white, white, 1);
    }
    L.disc([top[0], top[1] + 0.003, top[2]], pr * 0.32, kind === 'blue' ? C(0xfff6d0) : eye, tilt, rot, 5);
    if (i % 2 === 0) L.leaf([o[0], 0.03, o[2]], [Math.cos(a), 0.6, Math.sin(a)], [-Math.sin(a), 0, Math.cos(a)], 0.06, 0.012, stemC, C(0x7fa04a));
  }
  return L.geo();
}

function plantMaterial(wind, amp, hgt, key) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide , envMapIntensity: 0.2 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    Object.assign(sh.uniforms, paintU);
    sh.vertexShader = 'uniform float uWind; attribute float aMask;\n' + sh.vertexShader
      .replace('#include <color_vertex>', `
        vColor = vec3(1.);
        vColor *= color;
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz *= mix(vec3(1.), instanceColor.xyz, ${key === 'flower' ? 'aMask' : '1.'});
        #endif`)
      .replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3]);
        float hk = clamp(position.y / ${hgt.toFixed(2)}, 0., 1.);
        float ph = ip.x * .9 + ip.z * .6;
        float gust = sin(uWind * 1.3 - ph * .8) * .55 + sin(uWind * 2.9 + ph * 2.3) * .25 + .45;
        vec3 wv = vec3(.8, 0., .6) * gust * ${amp.toFixed(3)} * hk * hk;
        mat3 fim = mat3(instanceMatrix);
        transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);`);
    sh.fragmentShader = 'uniform vec3 uPaintFill;\n' + sh.fragmentShader
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);')
      .replace('#include <opaque_fragment>', PAINT_LIGHT + '\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'flora-v9-' + key;
  return m;
}

export function butterflyGeometry() {
  const p = [], c = [], i = [];
  const wing = (sx, pts, col) => {
    const s = p.length / 3;
    p.push(0, 0, 0); c.push(1, 1, 1);
    for (const [x, z] of pts) { p.push(x * sx, 0, z); c.push(col, col, col); }
    for (let k = 1; k < pts.length; k++) i.push(s, s + k, s + k + 1);
  };
  for (const sx of [-1, 1]) {
    const oval = (cx, cz, rx, rz, rot) => Array.from({ length: 13 }, (_, k) => { const a = k / 12 * Math.PI * 2; const x = Math.cos(a) * rx, z = Math.sin(a) * rz; return [Math.max(0.004, cx + x * Math.cos(rot) - z * Math.sin(rot)), cz + x * Math.sin(rot) + z * Math.cos(rot)]; });
    wing(sx, oval(0.035, 0.018, 0.035, 0.024, 0.4), 0.45);
    wing(sx, oval(0.025, -0.02, 0.024, 0.02, -0.4), 0.4);
  }
  { const s = p.length / 3; p.push(-0.004, 0, 0.03, 0.004, 0, 0.03, -0.003, 0, -0.035, 0.003, 0, -0.035); for (let k = 0; k < 4; k++) c.push(0.12, 0.1, 0.08); i.push(s, s + 1, s + 2, s + 1, s + 3, s + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(i);
  return g;
}

function starfish() {
  const p = [0, 0.25, 0], c = [1, 1, 1], i = [];
  const n = 30;
  for (let k = 0; k < n; k++) {
    const a = k / n * Math.PI * 2;
    const r = 0.35 + 0.65 * Math.pow(Math.abs(Math.cos(a * 2.5)), 3);
    p.push(Math.cos(a) * r, 0, Math.sin(a) * r); c.push(0.85, 0.8, 0.8);
    i.push(0, 1 + (k + 1) % n, 1 + k);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(i); g.computeVertexNormals();
  return g;
}

export function createFlora(island, { tufts, free }) {
  seed = 404;
  const { group } = island;
  const terrain = island.coreTerrain || island.terrain;
  const shore = island.beach.coreShore;
  const L = island.props.lighthouse;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  const out = new THREE.Group(); out.name = 'flora'; group.add(out);
  const table = island.sideTable;
  const clearOf = (x, z, r = 0) => {
    if (table && Math.hypot(x - table.x, z - table.z) < 0.45 + r) return false;
    if (Math.hypot(x - island.lounger.x, z - island.lounger.z) < 1.0 + r) return false;
    if (Math.hypot(x - island.bench.x, z - island.bench.z) < 0.9 + r) return false;
    if (Math.hypot(x - island.campfire.x, z - island.campfire.z) < 1.0 + r) return false;
    if (Math.hypot(x - island.log.x, z - island.log.z) < 1.0 + r) return false;
    if (Math.abs(x) < 1.8 && z > island.pierRect.z0 - 0.8) return false;
    return true;
  };
  const inst = (geo, mat, list, fn, cast = false) => {
    const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
    im.count = list.length;
    list.forEach((t, i) => { fn(t, i, im); im.setMatrixAt(i, m4); });
    im.receiveShadow = true; im.castShadow = cast; im.computeBoundingSphere();
    out.add(im);
    return im;
  };
  const place = (x, y, z, k, ky = k) => { q.setFromAxisAngle(up, rnd() * 6.28); m4.compose(p.set(x, y, z), q, s.set(k, ky, k)); };

  // 沙滩上的小沙丘
  const dunes = [];
  for (let z = 4.2; z < 10; z += 0.15) for (let x = -10.5; x < 10.5; x += 0.15) {
    const h = terrain.at(x, z);
    if (h < 0.2 || h > 0.55) continue;
    let sum = 0, mx = -9;
    for (let a = 0; a < 8; a++) { const v = terrain.at(x + Math.cos(a * 0.785) * 0.35, z + Math.sin(a * 0.785) * 0.35); sum += v; mx = Math.max(mx, v); }
    const rise = h - sum / 8;
    if (rise > 0.07 && h >= mx) dunes.push([x, h, z, rise]);
  }
  dunes.sort((a, b) => b[3] - a[3]);
  const dunelets = [];
  for (const d of dunes) {
    if (dunelets.length >= 9) break;
    if (!free(d[0], d[2]) || !clearOf(d[0], d[2], 0.2) || onPath(d[0], d[2]) || Math.abs(d[0] + 0.4) < 1.3) continue;
    if (dunelets.some((e) => Math.hypot(e[0] - d[0], e[2] - d[2]) < 1.6)) continue;
    dunelets.push(d);
  }

  // 海燕麦
  const oats = [];
  const oat = (x, z, k = 1) => { if (free(x, z) && clearOf(x, z)) oats.push([x, terrain.at(x, z), z, k]); };
  for (const d of dunelets) {
    oat(d[0], d[2], 0.62);
    oat(d[0] + 0.18, d[2] + 0.1, 0.45);
  }
  for (let t = 0, n = 0; t < 20000 && n < 34; t++) {
    const x = (rnd() * 2 - 1) * 11, z = -10 + rnd() * 19;
    const y = terrain.at(x, z);
    const sd = -shore.at(x, z);
    const hillEdge = y > 0.4 && y < 0.9 && z > 2.5;
    const cove = sd > 1.0 && sd < 2.6 && y > 0.25 && y < 1.2 && z < 4;
    if (!(hillEdge || cove)) continue;
    if (!free(x, z) || !clearOf(x, z, 0.3) || Math.abs(x + 0.4) < 1.4) continue;
    if (oats.some((o) => Math.hypot(o[0] - x, o[2] - z) < 0.9)) continue;
    const cnt = 2 + Math.floor(rnd() * 3);
    for (let k = 0; k < cnt; k++) oat(x + (rnd() - 0.5) * 0.5, z + (rnd() - 0.5) * 0.5, 0.7 + rnd() * 0.35);
    n++;
  }
  // 沙滩椅后方的一小丛
  for (const [dx, dz, k] of [[0.9, -1.5, 0.8], [1.15, -1.35, 0.65], [0.7, -1.7, 0.7], [-1.1, -1.3, 0.6]]) oat(island.lounger.x + dx, island.lounger.z + dz, k);
  const oatMesh = inst(seaOats(), plantMaterial(island.wind, 0.12, 1.0, 'oats'), oats, ([x, y, z, k], i, im) => {
    place(x, y - 0.02, z, k, k * (0.9 + rnd() * 0.2));
    im.setColorAt(i, col.setRGB(1, 0.98 + rnd() * 0.05, 0.9 + rnd() * 0.1));
  });

  // 蕨类与灌木
  const ferns = [], shrubs = [];
  const plant = (list, x, z, k) => { if (free(x, z) && clearOf(x, z, 0.2)) list.push([x, terrain.at(x, z), z, k]); };
  const cabAt = (lx, lz) => island.cabinLocal(lx * K, 0, lz * K);
  // 木屋石基一圈
  const base = [];
  for (let u = -2.5; u <= 1.2; u += 0.22) { base.push([-2.02, u]); base.push([1.95, u]); }
  for (let u = -2.0; u <= 2.0; u += 0.22) base.push([u, -2.62]);
  for (let u = -1.9; u <= -0.55; u += 0.2) base.push([u, 2.3]);
  for (let u = 0.85; u <= 1.25; u += 0.2) base.push([u, 2.22]);
  for (let u = 1.3; u <= 1.9; u += 0.2) base.push([u, 1.3]);
  for (let u = 1.3; u <= 2.2; u += 0.22) { base.push([-1.68, u]); base.push([1.35, u]); }
  base.forEach(([lx, lz], i) => {
    const w = cabAt(lx + (rnd() - 0.5) * 0.08, lz + (rnd() - 0.5) * 0.08);
    const y = terrain.at(w.x, w.z);
    if (y < 0.1 || terrain.normalY(w.x, w.z, 0.12) < 0.6) return;
    const sh = i % 2 === 0;
    const drop = Math.max(0, island.props.wooden_cabin.holder.position.y - y);
    const kk = (sh ? 1.35 : 1.45) + rnd() * 0.35 + drop * 2.2;
    (sh ? shrubs : ferns).push([w.x, y, w.z, Math.min(kk, 1.6), kk]);
  });
  // 灯塔基座
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * 6.28, r = 2.45 + rnd() * 0.25;
    const x = L.x + Math.cos(a) * r, z = L.z + Math.sin(a) * r;
    if (Math.hypot(x - island.gallery.entry.x, z - island.gallery.entry.z) < 1.3) continue;
    plant(i % 2 ? ferns : shrubs, x, z, 0.8 + rnd() * 0.4);
  }
  // 石阶两侧
  for (let z = -6.2; z < -0.6; z += 0.55) for (const sg of [-1, 1]) {
    if (rnd() < 0.35) continue;
    plant(rnd() < 0.6 ? ferns : shrubs, -0.4 + sg * (1.05 + rnd() * 0.35), z + rnd() * 0.3, 0.7 + rnd() * 0.35);
  }
  // 礁石脚下
  for (let t = 0, n = 0; t < 30000 && n < 70; t++) {
    const x = (rnd() * 2 - 1) * 11, z = -11 + rnd() * 16;
    const y = terrain.at(x, z);
    if (y < 0.45) continue;
    let hi = 0;
    for (const [dx, dz] of [[0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]]) hi = Math.max(hi, terrain.at(x + dx, z + dz) - y);
    if (hi < 0.25 || Math.abs(x + 0.4) < 1.2) continue;
    if (!free(x, z) || !clearOf(x, z, 0.2)) continue;
    if (ferns.some((f) => Math.hypot(f[0] - x, f[2] - z) < 0.6) || shrubs.some((f) => Math.hypot(f[0] - x, f[2] - z) < 0.7)) continue;
    (rnd() < 0.55 ? ferns : shrubs).push([x, y, z, 0.7 + rnd() * 0.45]); n++;
  }
  for (const [px, pz] of island.palms) {
    if (terrain.at(px, pz) < 0.5) continue;
    for (let k = 0; k < 2; k++) { const a = rnd() * 6.28; plant(ferns, px + Math.cos(a) * 0.65, pz + Math.sin(a) * 0.65, 0.8); }
  }
  const fernMesh = inst(fern(), plantMaterial(island.wind, 0.05, 0.4, 'fern'), ferns, ([x, y, z, k, ky], i, im) => {
    place(x, y - 0.02, z, k, ky ?? k); im.setColorAt(i, col.setRGB(0.92 + rnd() * 0.12, 1, 0.9 + rnd() * 0.1));
  });
  const shrubMesh = inst(shrub(), plantMaterial(island.wind, 0.025, 0.35, 'shrub'), shrubs, ([x, y, z, k, ky], i, im) => {
    place(x, y - 0.04, z, k, (ky ?? k) * (0.85 + rnd() * 0.3)); im.setColorAt(i, col.setRGB(0.9 + rnd() * 0.15, 0.95 + rnd() * 0.1, 0.88 + rnd() * 0.12));
  }, true);

  // 多品种野花
  const kinds = { daisy: [0xfffaf0, 0xfff4e4], butter: [0xffd23e, 0xffc23a], blue: [0x8fb4f4, 0xa6a8f0, 0x9cc8f6], pink: [0xf6a8bc, 0xf8bccb, 0xf29aae] };
  const names = Object.keys(kinds);
  const beds = Object.fromEntries(names.map((n) => [n, []]));
  const cluster = (cx, cz, kind, n, r) => {
    for (let i = 0; i < n; i++) {
      const a = rnd() * 6.28, d = r * Math.sqrt(rnd());
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (!free(x, z) || !clearOf(x, z)) continue;
      const y = terrain.at(x, z);
      if (y < 0.4) continue;
      beds[kind].push([x, y, z]);
    }
  };
  const centers = [];
  for (let i = 0; i < tufts.length && centers.length < 46; i++) {
    const t = tufts[Math.floor(rnd() * tufts.length)];
    if (centers.some((e) => Math.hypot(e[0] - t[0], e[2] - t[2]) < 0.9)) continue;
    centers.push(t);
    cluster(t[0], t[2], names[centers.length % 4], 7 + Math.floor(rnd() * 6), 0.35 + rnd() * 0.25);
  }
  // 木屋前的花甸
  const meadow = [[-2.6, 2.6], [-2.2, 3.4], [-1.3, 3.1], [1.6, 3.0], [2.4, 2.2], [2.6, 0.6], [-2.7, 0.8], [-2.6, -0.6], [2.5, -1.2], [-1.0, 3.9], [1.5, 3.8], [0.2, 4.3], [-3.2, 1.8], [3.0, 1.4]];
  meadow.forEach(([lx, lz], i) => { const w = cabAt(lx, lz); cluster(w.x, w.z, names[i % 4], 12, 0.45); });
  for (const sh of shrubs) if (rnd() < 0.3) cluster(sh[0] + 0.3, sh[2] + 0.2, names[Math.floor(rnd() * 4)], 4, 0.2);
  const flowerMat = plantMaterial(island.wind, 0.05, 0.2, 'flower');
  const flowers = names.map((n) => inst(flower(n), flowerMat, beds[n], ([x, y, z], i, im) => {
    const k = 1.35 + rnd() * 0.7;
    place(x, y - 0.01, z, k);
    const pal = kinds[n];
    im.setColorAt(i, col.set(pal[Math.floor(rnd() * pal.length)]));
  }));

  // 蝴蝶
  const bGeo = butterflyGeometry();
  const bCols = [0xffd45a, 0xff9a50, 0x7fa8ff, 0xff8aa8, 0xfff0c0];
  const bHomes = [[-1.8, 3.4], [-2.6, 2.8], [-1.0, 3.8], [-2.4, 3.8], [-1.4, 4.3]].map(([x, z]) => cabAt(x, z));
  const butterflies = bHomes.map((h, i) => {
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, color: bCols[i], side: THREE.DoubleSide });
    const ph = { value: i * 1.7 };
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uT = island.wind; sh.uniforms.uP = ph;
      sh.vertexShader = 'uniform float uT, uP;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float fl = .25 + .8 * (.5 + .5 * sin(uT * 14. + uP));
        float ax = abs(position.x);
        transformed.x = sign(position.x) * ax * cos(fl);
        transformed.y = ax * sin(fl);`);
    };
    mat.customProgramCacheKey = () => 'butterfly-v9';
    const m = new THREE.Mesh(bGeo, mat);
    m.scale.setScalar(1.5);
    out.add(m);
    return { m, h, i };
  });

  // 沙滩小物
  const stars = [], flats = [], twigs = [];
  const onSand = (x, z) => island.isSand(x, z) && free(x, z) && clearOf(x, z) && terrain.normalY(x, z, 0.12) > 0.9 && -shore.at(x, z) > 0.4;
  const lg = island.lounger;
  for (const [dx, dz] of [[0.75, 1.25], [-0.55, 1.35], [1.3, 0.6]]) { const x = lg.x + dx, z = lg.z + dz; if (onSand(x, z)) stars.push([x, terrain.at(x, z), z]); }
  for (let t = 0; t < 6000 && (stars.length < 6 || flats.length < 40 || twigs.length < 10); t++) {
    const x = (rnd() * 2 - 1) * 11, z = 4 + rnd() * 7;
    if (!onSand(x, z)) continue;
    const sd = -shore.at(x, z), y = terrain.at(x, z);
    if (stars.length < 6 && sd < 1.5 && rnd() < 0.05) stars.push([x, y, z]);
    else if (flats.length < 40 && sd < 2.2 && rnd() < 0.2) flats.push([x, y, z]);
    else if (twigs.length < 10 && sd > 0.8 && sd < 2.5 && rnd() < 0.05) twigs.push([x, y, z]);
  }
  for (const d of dunelets) for (let k = 0; k < 5; k++) {
    const a = rnd() * 6.28, r = 0.25 + rnd() * 0.2, x = d[0] + Math.cos(a) * r, z = d[2] + Math.sin(a) * r;
    if (free(x, z) && clearOf(x, z)) flats.push([x, terrain.at(x, z), z]);
  }
  const starMesh = inst(starfish(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide , envMapIntensity: 0.2 }), [], ([x, y, z], i, im) => {
    place(x, y + 0.004, z, 0.035 + rnd() * 0.012); im.setColorAt(i, col.set(i % 2 ? 0xf08a7a : 0xf4a08a));
  });
  const flatMesh = inst(new THREE.SphereGeometry(1, 10, 6), new THREE.MeshStandardMaterial({ roughness: 1 , envMapIntensity: 0.2 }), flats, ([x, y, z], i, im) => {
    const k = 0.012 + rnd() * 0.016;
    q.setFromAxisAngle(up, rnd() * 6.28); m4.compose(p.set(x, y + k * 0.12, z), q, s.set(k * 1.25, k * 0.32, k));
    im.setColorAt(i, col.set([0xb0a294, 0xc8baa8, 0xa8a49e, 0xd2c2ac][i % 4]));
  });
  const twigG = new THREE.CylinderGeometry(0.008, 0.016, 1, 6, 4).rotateZ(Math.PI / 2);
  const tp = twigG.attributes.position;
  for (let i = 0; i < tp.count; i++) tp.setZ(i, tp.getZ(i) + Math.sin((tp.getX(i) + 0.5) * 3) * 0.04);
  twigG.computeVertexNormals();
  const twigMesh = inst(twigG, new THREE.MeshStandardMaterial({ color: 0xd8c8b0, roughness: 1 , envMapIntensity: 0.2 }), twigs, ([x, y, z]) => {
    q.setFromAxisAngle(up, rnd() * 6.28); m4.compose(p.set(x, y + 0.006, z), q, s.set(0.2 + rnd() * 0.2, 1, 1));
  }, true);

  function update(t) {
    for (const b of butterflies) {
      const a = t * 0.35 + b.i * 1.9;
      const x = b.h.x + Math.sin(a) * 0.5 + Math.sin(a * 2.3) * 0.15;
      const z = b.h.z + Math.cos(a * 0.8) * 0.45;
      const y = terrain.at(x, z) + 0.7 + Math.sin(t * 1.3 + b.i) * 0.15 + Math.sin(t * 5 + b.i) * 0.02;
      const nx = b.h.x + Math.sin(a + 0.05) * 0.5 + Math.sin((a + 0.05) * 2.3) * 0.15, nz = b.h.z + Math.cos((a + 0.05) * 0.8) * 0.45;
      b.m.position.set(x, y, z);
      b.m.rotation.set(-0.25, Math.atan2(nx - x, nz - z), 0, 'YXZ');
    }
  }
  update(0);
  return { group: out, oatMesh, fernMesh, shrubMesh, flowers, butterflies, starMesh, flatMesh, twigMesh, update,
    counts: { oats: oats.length, ferns: ferns.length, shrubs: shrubs.length, wildflowers: names.reduce((a, n) => a + beds[n].length, 0), dunes: dunelets.length, stars: stars.length } };
}
