import * as THREE from 'three';
import { onPath } from './navgrid.js';
import { K } from './cabinLayout.js';
import { paintU, PAINT_LIGHT, matteShader } from './painterly.js';
import { leafMaterial } from './natureKit.js';
import { shrubGeo, fernGeo, flowerCluster, floweringShrubGeo } from './plants.js';
import { makeButterfly } from './creatures.js';
import { hitsCollider, Spots } from './clearance.js';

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
      .replace('#include <opaque_fragment>', `
        {
          vec3 Ls = vec3(0., 1., 0.);
          #if NUM_DIR_LIGHTS > 0
            Ls = directionalLights[0].direction;
          #endif
          float tr = pow(max(dot(-geometryViewDir, Ls), 0.), 2.);
          outgoingLight += diffuseColor.rgb * (.08 + tr * .3);
        }
      ` + PAINT_LIGHT + '\n#include <opaque_fragment>');
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'flora-v24-' + key;
  return m;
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
  const stats = { moved: 0, removed: 0 };
  // 植物占地检查：碰撞体、台阶门廊、石径、陡坎
  // 通道：木屋台阶前的上坡路、石径、灯塔入口
  const cabP = island.props.wooden_cabin, cco = Math.cos(cabP.yaw), csi = Math.sin(cabP.yaw);
  const onWay = (x, z, r = 0.15) => {
    const dx = x - cabP.x, dz = z - cabP.z, lx = (dx * cco - dz * csi) / K, lz = (dx * csi + dz * cco) / K, rr = r / K;
    if (lz > 2.0 - rr && lz < 4.6 + rr) {
      const half = 0.55 + Math.max(0, lz - 2.7) * 0.12;
      if (Math.abs(lx - 0.16) < half + rr) return true;
    }
    if (onPath(x, z) || onPath(x + r, z) || onPath(x - r, z) || onPath(x, z + r) || onPath(x, z - r)) return true;
    const ge = island.gallery.entry;
    if (Math.hypot(x - ge.x, z - ge.z) < 1.1 + r) return true;
    return false;
  };
  const fits = (x, z, r, rise = 0.5) => {
    if (onWay(x, z, r * 0.8)) return false;
    if (hitsCollider(island.colliders, x, z, r * 0.7)) return false;
    const y = terrain.at(x, z);
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      if (island.layerAt(px, pz) || island.onPier(px, pz) || onPath(px, pz)) return false;
      if (terrain.at(px, pz) - y > r * rise + 0.04) return false;
    }
    return !island.layerAt(x, z);
  };
  const settle = (list, rad, gap, spots) => {
    const res = [];
    for (const it of list) {
      let [x, , z, k] = it;
      let done = false;
      for (let s = 0; s < 14 && !done; s++) {
        const kk = s > 9 ? k * 0.75 : k, r = rad * kk;
        const a = s * 2.4, dd = s === 0 ? 0 : 0.08 + (s % 10) * 0.05;
        const nx = x + Math.cos(a) * dd, nz = z + Math.sin(a) * dd;
        if (s > 0 && (onPath(nx, nz) || !clearOf(nx, nz, 0.1) || terrain.normalY(nx, nz, 0.12) < 0.7)) continue;
        if (!fits(nx, nz, r, 0.9) || spots.hit(nx, nz, r, gap)) continue;
        spots.add(nx, nz, r);
        if (s > 0) stats.moved++;
        res.push([nx, terrain.at(nx, nz), nz, kk, it[4] ? it[4] * kk / k : undefined]);
        done = true;
      }
      if (!done) stats.removed++;
    }
    list.length = 0; list.push(...res);
  };
  const big = new Spots(0.8);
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
  settle(oats, 0.14, 0.6, big);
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
    const kk = (sh ? 1.1 : 1.2) + rnd() * 0.3 + Math.min(drop, 0.15) * 1.5;
    const cab = island.props.wooden_cabin, dl = Math.hypot(w.x - cab.x, w.z - cab.z) || 1;
    let px = w.x, pz = w.z;
    for (let s = 0; s < 12 && !fits(px, pz, 0.24, 0.9); s++) { px += (w.x - cab.x) / dl * 0.06; pz += (w.z - cab.z) / dl * 0.06; }
    (sh ? shrubs : ferns).push([px, terrain.at(px, pz), pz, Math.min(kk, 1.2), Math.min(kk, 1.3)]);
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
  // 原先烘焙在地形里的尖刺植物位置换成新灌木
  const repl = [];
  for (const [x, z] of island.bushSpots || []) {
    if (island.terrain.isNew?.(x, z) || !clearOf(x, z, 0.2) || onPath(x, z) || terrain.at(x, z) < 0.45) continue;
    if (Math.hypot(x - island.props.wooden_cabin.x, z - island.props.wooden_cabin.z) < 3.2 && !free(x, z)) continue;
    repl.push([x, terrain.at(x, z), z, 1.0 + rnd() * 0.4]);
  }
  shrubs.unshift(...repl.filter((_, i) => i % 3 !== 2));
  ferns.unshift(...repl.filter((_, i) => i % 3 === 2));
  // 木屋门前台阶旁的开花灌木
  const bloom = [];
  {
    const k = 1.2, r = 0.26 * k;
    let best = null;
    for (let lz = 2.5; lz <= 3.4; lz += 0.1) for (let lx = 1.0; lx <= 1.6; lx += 0.05) {
      const w = cabAt(lx, lz), y = terrain.at(w.x, w.z);
      if (y < 1.3 || onPath(w.x, w.z) || terrain.normalY(w.x, w.z, 0.12) < 0.75 || !clearOf(w.x, w.z, 0.2)) continue;
      if (hitsCollider(island.colliders, w.x, w.z, r) || !fits(w.x, w.z, r, 0.9) || big.hit(w.x, w.z, r)) continue;
      let lo = y;
      for (let i = 0; i < 8; i++) lo = Math.min(lo, terrain.at(w.x + Math.cos(i * 0.785) * r * 0.6, w.z + Math.sin(i * 0.785) * r * 0.6));
      if (y - lo > 0.2) continue;
      const score = Math.hypot(lx - 1.2, lz - 2.7) + (y - lo) * 2;
      if (!best || score < best.score) best = { score, it: [w.x, y - Math.min(0.08, (y - lo) * 0.5), w.z, k] };
    }
    if (best) { bloom.push(best.it); big.add(best.it[0], best.it[2], r * 1.3); }
  }
  // 抹平的草坡上换成叶簇灌木
  shrubs.unshift(...[[1.4, -2.4], [1.4, -3.1], [1.2, -3.8], [2.0, -2.8]].map(([x, z]) => [x, terrain.at(x, z), z, 1.15]));
  ferns.unshift(...[[1.15, -2.25], [1.0, -2.8], [0.95, -3.4], [0.9, -4.1]].map(([x, z]) => [x, terrain.at(x, z), z, 1.1]));
  settle(shrubs, 0.26, 0.8, big);
  settle(ferns, 0.26, 0.65, big);
  const fernMat = leafMaterial(island.wind, { amp: 0.05, key: 'fern24', cards: true, glow: 0.18 });
  const shrubMat = leafMaterial(island.wind, { amp: 0.03, key: 'shrub24', cards: true, glow: 0.15 });
  const variant = (list, n, mk, mat, fn, cast) => Array.from({ length: n }, (_, v) => inst(mk(v), mat, list.filter((_, i) => i % n === v), fn, cast));
  const fernMeshes = variant(ferns, 3, (v) => fernGeo(9 + v * 7), fernMat, ([x, y, z, k, ky], i, im) => {
    place(x, y - 0.02, z, k, ky ?? k); im.setColorAt(i, col.setRGB(0.9 + rnd() * 0.15, 0.95 + rnd() * 0.08, 0.88 + rnd() * 0.12));
  });
  const shrubMeshes = variant(shrubs, 3, (v) => shrubGeo(5 + v * 11), shrubMat, ([x, y, z, k, ky], i, im) => {
    place(x, y - 0.03, z, k, (ky ?? k) * (0.85 + rnd() * 0.3)); im.setColorAt(i, col.setRGB(0.88 + rnd() * 0.18, 0.94 + rnd() * 0.1, 0.86 + rnd() * 0.14));
  }, true);
  const fernMesh = fernMeshes[0], shrubMesh = shrubMeshes[0];
  shrubMeshes.push(inst(floweringShrubGeo(), shrubMat, bloom, ([x, y, z, k], i, im) => { place(x, y - 0.02, z, k, k * 1.35); im.setColorAt(i, col.setRGB(1, 1, 1)); }, true));

  // 多品种野花
  const kinds = { daisy: [0xf8f4ea, 0xf4ecdc], butter: [0xf0c848, 0xe8b840], blue: [0x8c9cc8, 0x9a98c4, 0x94a8c8], pink: [0xe8a8b4, 0xeebcc4, 0xe09aa8] };
  const names = Object.keys(kinds);
  const beds = Object.fromEntries(names.map((n) => [n, []]));
  const small = new Spots(0.3);
  const cluster = (cx, cz, kind, n, r) => {
    for (let i = 0; i < n * 1.6; i++) {
      const a = rnd() * 6.28, d = r * Math.sqrt(rnd());
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (!free(x, z) || !clearOf(x, z) || onWay(x, z, 0.2)) continue;
      const y = terrain.at(x, z);
      if (y < 0.4) continue;
      if (!fits(x, z, 0.1, 1.0) || big.hit(x, z, 0.04, 0.8) || small.hit(x, z, 0.05)) { stats.removed++; continue; }
      small.add(x, z, 0.05);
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
  const meadow = [[-2.6, 2.6], [-2.2, 3.4], [-1.3, 3.1], [1.6, 3.0], [2.4, 2.2], [2.6, 0.6], [-2.7, 0.8], [-2.6, -0.6], [2.5, -1.2], [-1.0, 3.9], [1.6, 3.6], [-1.2, 4.3], [-3.2, 1.8], [3.0, 1.4]];
  meadow.forEach(([lx, lz], i) => { const w = cabAt(lx, lz); cluster(w.x, w.z, names[i % 4], 12, 0.45); });
  for (const [lx, lz, kind] of [[-1.05, 2.9, 'pink'], [-1.25, 3.4, 'daisy'], [-0.95, 3.8, 'butter']]) { const w = cabAt(lx, lz); cluster(w.x, w.z, kind, 10, 0.3); }
  for (const sh of shrubs) if (rnd() < 0.3) cluster(sh[0] + 0.3, sh[2] + 0.2, names[Math.floor(rnd() * 4)], 4, 0.2);
  const flowerMat = leafMaterial(island.wind, { amp: 0.05, key: 'flower24', tintMask: true });
  const FH = { daisy: 0.18, butter: 0.14, blue: 0.14, pink: 0.13 }, FP = { daisy: 0.03, butter: 0.022, blue: 0.019, pink: 0.024 };
  const flowers = names.map((n, ni) => inst(flowerCluster(n, { seed: 3 + ni * 5, h: FH[n], pr: FP[n], n: n === 'daisy' || n === 'butter' ? 3 : 4 }), flowerMat, beds[n], ([x, y, z], i, im) => {
    const k = 1.35 + rnd() * 0.6;
    place(x, y - 0.01, z, k);
    const pal = kinds[n];
    im.setColorAt(i, col.set(pal[Math.floor(rnd() * pal.length)]).multiplyScalar(0.94 + rnd() * 0.08));
  }));

  // 蝴蝶
  const bKinds = ['yellow', 'orange', 'blue', 'pink', 'white'];
  const bHomes = [[-1.8, 3.4], [-2.6, 2.8], [-1.0, 3.8], [-2.4, 3.8], [-1.4, 4.3]].map(([x, z]) => cabAt(x, z));
  const path = (h, i, t) => {
    const a = t * (0.3 + i * 0.03) + i * 1.9;
    return [h.x + Math.sin(a) * 0.5 + Math.sin(a * 2.3) * 0.15, h.z + Math.cos(a * 0.8) * 0.45 + Math.sin(a * 1.7) * 0.08];
  };
  const probe = new THREE.Vector3();
  const butterflies = bHomes.map((h0, i) => {
    const h = h0.clone();
    const clear = () => {
      for (let t = 0; t < 40; t += 0.25) {
        const [x, z] = path(h, i, t);
        if (hitsCollider(island.colliders, x, z, 0.15) || island.layerAt(x, z)) return false;
        probe.set(x, island.terrain.at(x, z) + 0.6, z);
        if (island.occludes(probe)) return false;
      }
      return true;
    };
    for (let s = 1; s < 40 && !clear(); s++) { h.x = h0.x + Math.cos(s * 2.4) * s * 0.05; h.z = h0.z + Math.sin(s * 2.4) * s * 0.05; }
    if (h.distanceTo(h0) > 0) stats.moved++;
    const { m, U } = makeButterfly(bKinds[i], island.wind, i * 1.7);
    m.scale.setScalar(1.15);
    out.add(m);
    return { m, U, h, i };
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
    q.setFromAxisAngle(up, rnd() * 6.28); m4.compose(p.set(x, y - k * 0.04, z), q, s.set(k * 1.25, k * 0.32, k));
    im.setColorAt(i, col.set([0xb0a294, 0xc8baa8, 0xa8a49e, 0xd2c2ac][i % 4]));
  });
  const twigG = new THREE.CylinderGeometry(0.008, 0.016, 1, 6, 4).rotateZ(Math.PI / 2);
  const tp = twigG.attributes.position;
  for (let i = 0; i < tp.count; i++) tp.setZ(i, tp.getZ(i) + Math.sin((tp.getX(i) + 0.5) * 3) * 0.04);
  twigG.computeVertexNormals();
  const twigMesh = inst(twigG, new THREE.MeshStandardMaterial({ color: 0xd8c8b0, roughness: 1 , envMapIntensity: 0.2 }), twigs, ([x, y, z]) => {
    q.setFromAxisAngle(up, rnd() * 6.28); m4.compose(p.set(x, y + 0.003, z), q, s.set(0.2 + rnd() * 0.2, 1, 1));
  }, true);

  function update(t) {
    for (const b of butterflies) {
      const [x, z] = path(b.h, b.i, t), [nx, nz] = path(b.h, b.i, t + 0.12);
      // 扑翅与滑翔交替
      const glide = THREE.MathUtils.smoothstep(Math.sin(t * 0.8 + b.i * 2.1), 0.6, 0.9);
      b.U.uFlap.value = 1 - glide;
      const y = island.terrain.at(x, z) + 0.65 + Math.sin(t * 1.3 + b.i) * 0.15 + Math.sin(t * 16 + b.i * 1.7) * 0.008 * (1 - glide);
      b.m.position.set(x, y, z);
      b.m.rotation.set(-0.2, Math.atan2(nx - x, nz - z), Math.sin(t * 2 + b.i) * 0.15, 'YXZ');
    }
  }
  update(0);
  return { group: out, oatMesh, fernMesh, shrubMesh, flowers, butterflies, starMesh, flatMesh, twigMesh, update, fernMeshes, shrubMeshes, stats,
    counts: { oats: oats.length, ferns: ferns.length, shrubs: shrubs.length, wildflowers: names.reduce((a, n) => a + beds[n].length, 0), dunes: dunelets.length, stars: stars.length } };
}
