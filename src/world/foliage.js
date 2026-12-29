import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { onPath } from './navgrid.js';
import { K } from './cabinLayout.js';
import { paintU, PAINT_LIGHT, matteShader } from './painterly.js';
import { createFlora } from './flora.js';
import { hitsCollider, groundNormal } from './clearance.js';
import { fbm2 } from './expansionLayout.js';

let seed = 2027;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// 把地表贴图颜色烘焙成俯视颜色图
export function bakeColors(base, R = 13, cell = 0.1) {
  const N = Math.round(2 * R / cell);
  const col = new Uint8Array(N * N * 3), hgt = new Float32Array(N * N).fill(-99);
  base.updateMatrixWorld(true);
  base.traverse((o) => {
    if (!o.isMesh || !o.material.map?.image) return;
    const img = o.material.map.image;
    const S = 512;
    const cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, S, S);
    const px = g.getImageData(0, 0, S, S).data;
    const flip = o.material.map.flipY;
    const p = o.geometry.attributes.position, uv = o.geometry.attributes.uv, idx = o.geometry.index;
    const W = new Float32Array(p.count * 3), v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); W[i * 3] = v.x; W[i * 3 + 1] = v.y; W[i * 3 + 2] = v.z; }
    const n = idx ? idx.count : p.count;
    for (let t = 0; t < n; t += 3) {
      const a = idx ? idx.getX(t) : t, b = idx ? idx.getX(t + 1) : t + 1, c = idx ? idx.getX(t + 2) : t + 2;
      const ax = (W[a * 3] + R) / cell, az = (W[a * 3 + 2] + R) / cell;
      const bx = (W[b * 3] + R) / cell, bz = (W[b * 3 + 2] + R) / cell;
      const cx = (W[c * 3] + R) / cell, cz = (W[c * 3 + 2] + R) / cell;
      const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      if (Math.abs(d) < 1e-9) continue;
      const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))), x1 = Math.min(N - 1, Math.floor(Math.max(ax, bx, cx)));
      const z0 = Math.max(0, Math.ceil(Math.min(az, bz, cz))), z1 = Math.min(N - 1, Math.floor(Math.max(az, bz, cz)));
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
        const w0 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d;
        const w1 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d;
        const w2 = 1 - w0 - w1;
        if (w0 < 0 || w1 < 0 || w2 < 0) continue;
        const y = w0 * W[a * 3 + 1] + w1 * W[b * 3 + 1] + w2 * W[c * 3 + 1];
        const k = z * N + x;
        if (y <= hgt[k]) continue;
        hgt[k] = y;
        const u = w0 * uv.getX(a) + w1 * uv.getX(b) + w2 * uv.getX(c);
        let vv = w0 * uv.getY(a) + w1 * uv.getY(b) + w2 * uv.getY(c);
        if (flip) vv = 1 - vv;
        const q = (Math.min(S - 1, Math.max(0, (vv * S) | 0)) * S + Math.min(S - 1, Math.max(0, (u * S) | 0))) * 4;
        col[k * 3] = px[q]; col[k * 3 + 1] = px[q + 1]; col[k * 3 + 2] = px[q + 2];
      }
    }
  });
  return (x, z, out) => {
    const i = Math.round((x + R) / cell), j = Math.round((z + R) / cell);
    if (i < 0 || j < 0 || i >= N || j >= N) { out[0] = out[1] = out[2] = 0; return out; }
    const k = (j * N + i) * 3;
    out[0] = col[k]; out[1] = col[k + 1]; out[2] = col[k + 2];
    return out;
  };
}

// 一丛多叶草
function tuftGeometry() {
  const pos = [], colr = [], nor = [], idx = [];
  const blades = 12;
  for (let b = 0; b < blades; b++) {
    const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.07;
    const ox = Math.cos(a) * r, oz = Math.sin(a) * r;
    const dir = a + (rnd() - 0.5) * 1.2, dx = Math.cos(dir), dz = Math.sin(dir), px = -dz, pz = dx;
    const tall = rnd(), h = 0.07 + tall * 0.13, w = 0.007 + rnd() * 0.005, lean = 0.03 + rnd() * 0.05 + tall * 0.04;
    const dry = rnd() < 0.12 ? 1 : 0, tone = 0.9 + rnd() * 0.2;
    const s0 = pos.length / 3, segs = 4;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs, ww = w * Math.pow(1 - t, 0.75) + 0.0005;
      const out = lean * t * t, cy = h * t * (1 - 0.25 * t * t);
      const cx = ox + dx * out, cz = oz + dz * out;
      const l = (0.45 + 0.7 * Math.pow(t, 0.8)) * tone;
      for (const sg of [-1, 1]) {
        pos.push(cx + px * ww * sg, cy, cz + pz * ww * sg);
        nor.push(dx * 0.3 + px * sg * 0.15, 1, dz * 0.3 + pz * sg * 0.15);
        colr.push(l * (0.85 + t * 0.3 + dry * 0.3), l, l * (0.8 - t * 0.2 - dry * 0.15));
      }
      if (s < segs) { const i = s0 + s * 2; idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  g.setIndex(idx);
  return g;
}

function windMaterial(wind, opts, amp) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: 0.2, side: THREE.DoubleSide, ...opts });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    Object.assign(sh.uniforms, paintU);
    sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec3 ip = vec3(instanceMatrix[3]);
      float hk = clamp(position.y / 0.16, 0., 1.);
      float ph = ip.x * 0.9 + ip.z * 0.6;
      float gust = sin(uWind * 1.3 - ph * .8) * 0.55 + sin(uWind * 2.9 + ph * 2.3) * 0.25 + 0.45;
      vec3 wv = vec3(0.8, 0., 0.6) * gust * AMP * hk * hk;
      mat3 fim = mat3(instanceMatrix);
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);
    `.replace('AMP', amp.toFixed(3)));
    // 双面草叶保持朝上的法线，避免背面发黑
    sh.fragmentShader = 'uniform vec3 uPaintFill;\n' + sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);')
      .replace('#include <opaque_fragment>', `
      {
        vec3 Ls = vec3(0., 1., 0.);
        #if NUM_DIR_LIGHTS > 0
          Ls = directionalLights[0].direction;
        #endif
        float tr = pow(max(dot(-geometryViewDir, Ls), 0.), 2.);
        outgoingLight += diffuseColor.rgb * (.07 + tr * .28);
      }
    ` + PAINT_LIGHT + '\n#include <opaque_fragment>');
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'foliage-v24' + amp;
  return m;
}

export function createFoliage(island) {
  seed = 2027;
  const { group } = island;
  const terrain = island.coreTerrain || island.terrain;
  const before = new Set(group.children);
  const colorAt = island.colorAt || bakeColors(island.base);
  const c = [0, 0, 0];
  const C = island.props.wooden_cabin, L = island.props.lighthouse;
  const cc = Math.cos(C.yaw), cs = Math.sin(C.yaw);
  const blockedSpot = (x, z) => {
    if (onPath(x, z) || onPath(x + 0.15, z) || onPath(x - 0.15, z) || island.onPier(x, z)) return true;
    const dx = x - C.x, dz = z - C.z, lx = dx * cc - dz * cs, lz = dx * cs + dz * cc;
    if (Math.abs(lx) < 2.35 && lz > -3.1 && lz < 1.6) return true;
    if (lx > -2.0 && lx < 1.6 && lz >= 1.6 && lz < 2.7) return true;
    if (lx > -0.6 && lx < 1.0 && lz >= 2.7 && lz < 3.5) return true;
    if (Math.hypot(x - L.x, z - L.z) < 2.3) return true;
    for (const [px, pz] of island.palms) if (Math.hypot(x - px, z - pz) < 0.4) return true;
    for (const p of [island.campfire, island.log, island.bench, island.lounger]) if (Math.hypot(x - p.x, z - p.z) < 0.9) return true;
    return false;
  };

  const tufts = [];
  const isGrass = (r, g, b) => g > r * 0.92 && g > b * 1.6 && g > 45;
  for (let tries = 0; tries < 120000 && tufts.length < 4800; tries++) {
    const x = (rnd() * 2 - 1) * 12, z = -12 + rnd() * 20;
    const y = terrain.at(x, z);
    if (y < 0.45) continue;
    colorAt(x, z, c);
    if (!isGrass(c[0], c[1], c[2])) continue;
    if (terrain.normalY(x, z, 0.15) < 0.82) continue;
    if (blockedSpot(x, z) || hitsCollider(island.colliders, x, z, 0.06) || island.layerAt(x, z)) continue;
    const clump = Math.sin(x * 1.3 + z * 0.7) * Math.sin(z * 1.1 - x * 0.4);
    if (clump < -0.55 && rnd() < 0.6) continue;
    if (rnd() > 0.35 + fbm2(x * 0.7, z * 0.7, 2) * 1.2) continue;
    tufts.push([x, y, z, c[0], c[1], c[2]]);
  }

  // 围绕物体根部生长的草丛
  const shore = island.beach.coreShore;
  const free = (x, z) => {
    if (hitsCollider(island.colliders, x, z, 0.05) || island.layerAt(x, z)) return false;
    if (onPath(x, z) || island.onPier(x, z) || Math.abs(x) < 1.25 && z > island.pierRect.z0 - 0.1) return false;
    const dx = x - C.x, dz = z - C.z, lx = dx * cc - dz * cs, lz = dx * cs + dz * cc;
    if (Math.abs(lx) < 1.95 * K && lz > -2.55 * K && lz < 1.2 * K) return false;
    if (lx > -1.65 * K && lx < 1.3 * K && lz >= 1.2 * K && lz < 2.2 * K) return false;
    if (lx > -0.5 * K && lx < 0.85 * K && lz >= 2.2 * K && lz < 2.9 * K) return false;
    if (Math.hypot(x - L.x, z - L.z) < 1.9) return false;
    for (const [px, pz] of island.palms) if (Math.hypot(x - px, z - pz) < 0.32) return false;
    for (const p of [island.campfire, island.log, island.bench, island.lounger]) if (Math.hypot(x - p.x, z - p.z) < 0.75) return false;
    if (Math.hypot(x - island.sideTable.x, z - island.sideTable.z) < 0.35) return false;
    const y = terrain.at(x, z);
    return y > 0.08 && shore.at(x, z) < -0.6 && terrain.normalY(x, z, 0.12) > 0.75;
  };
  const roots = [];
  const ring = (cx, cz, r0, r1, n, tall = 1) => {
    for (let i = 0, t = 0; i < n && t < n * 5; t++) {
      const a = rnd() * Math.PI * 2, d = r0 + (r1 - r0) * rnd() * rnd();
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (!free(x, z)) continue;
      roots.push([x, terrain.at(x, z), z, tall]); i++;
    }
  };
  for (const [px, pz, s] of island.palms) ring(px, pz, 0.32, 1.3 * s, 70, 1.25);
  ring(L.x, L.z, 1.9, 2.8, 120, 1.2);
  // 木屋石基与台阶两侧
  const cabRing = (lx, lz, n, spread = 0.35) => { const w = island.cabinLocal(lx * K, 0, lz * K); ring(w.x, w.z, 0, spread, n, 1.2); };
  for (let u = -2.5; u <= 1.2; u += 0.35) { cabRing(-2.1, u, 6); cabRing(2.1, u, 6); }
  for (let u = -2.0; u <= 2.0; u += 0.35) cabRing(u, -2.7, 6);
  for (const u of [-1.8, -1.3, -0.8, 1.0, 1.45]) cabRing(u, 2.4, 8);
  cabRing(-0.65, 2.75, 6, 0.2); cabRing(1.0, 2.75, 6, 0.2);
  // 小径两侧
  for (let z = -6.5; z < 5.2; z += 0.22) for (const sg of [-1, 1]) {
    const x = -0.42 + sg * (0.78 + rnd() * 0.3);
    const zz = z + rnd() * 0.2;
    if (free(x, zz) && rnd() < 0.8) roots.push([x, terrain.at(x, zz), zz, 1.05]);
  }
  // 礁石脚下与沙草交界
  for (let t = 0, n = 0; t < 30000 && n < 1100; t++) {
    const x = (rnd() * 2 - 1) * 11.5, z = -11 + rnd() * 21;
    const y = terrain.at(x, z);
    let hi = 0;
    for (const [dx, dz] of [[0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]]) hi = Math.max(hi, terrain.at(x + dx, z + dz) - y);
    const edge = y > 0.38 && y < 0.6 && z > 3 && Math.sin(x * 1.9 + z * 1.3) > 0.4;
    if (!(hi > 0.22 || (edge && rnd() < 0.12))) continue;
    if (y < 0.3 && rnd() < 0.7) continue;
    if (!free(x, z)) continue;
    roots.push([x, y, z, 1.1]); n++;
  }
  // 栈桥上岸处与沙滩椅后方
  for (const sg of [-1, 1]) ring(sg * 1.5, island.pierRect.z0 + 0.1, 0.05, 0.45, 10, 0.8);
  ring(island.lounger.x + 0.6, island.lounger.z - 1.3, 0.05, 0.5, 12, 0.8);
  ring(island.bench.x + 0.9, island.bench.z - 0.6, 0.05, 0.4, 8, 0.75);
  ring(island.log.x, island.log.z, 0.8, 1.0, 6, 0.7);
  // 抹平后的草坡上补一层草
  for (const [cx, cz, rx, rz, n] of [[1.6, -3.2, 1.3, 1.6, 220], [4.1, 4.5, 1.3, 0.7, 110]]) {
    for (let t = 0, i = 0; t < n * 6 && i < n; t++) {
      const a = rnd() * 6.28, d = Math.sqrt(rnd()), x = cx + Math.cos(a) * rx * d, z = cz + Math.sin(a) * rz * d;
      colorAt(x, z, c);
      if (!isGrass(c[0], c[1], c[2]) || blockedSpot(x, z) || hitsCollider(island.colliders, x, z, 0.06) || island.layerAt(x, z) || terrain.normalY(x, z, 0.15) < 0.6) continue;
      roots.push([x, terrain.at(x, z), z, 0.9]); i++;
    }
  }

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), colr = new THREE.Color();
  const grass = new THREE.InstancedMesh(tuftGeometry(), windMaterial(island.wind, { vertexColors: true }, 0.06), Math.max(1, tufts.length + roots.length));
  grass.count = tufts.length + roots.length;
  const lush = new THREE.Color(0x739a42);
  tufts.forEach(([x, y, z, r, g, b], i) => {
    const patch = fbm2(x * 0.45 + 3, z * 0.45, 2);
    const k = (0.6 + rnd() * 0.6) * (0.75 + patch * 0.6);
    q.setFromAxisAngle(up, rnd() * Math.PI * 2);
    m4.compose(p.set(x, y - 0.01, z), q, s.set(k * 1.35, k * (0.75 + rnd() * 0.5), k * 1.35));
    grass.setMatrixAt(i, m4);
    colr.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
    colr.lerp(lush, 0.4).offsetHSL((patch - 0.5) * 0.06 + (rnd() - 0.5) * 0.02, -0.02, (rnd() - 0.45) * 0.04);
    grass.setColorAt(i, colr);
  });
  const dune = new THREE.Color(0x9aa65a);
  roots.forEach(([x, y, z, tall], j) => {
    const i = tufts.length + j;
    const k = (0.6 + rnd() * 0.55) * tall * (y < 0.45 ? 0.75 : 1);
    q.setFromAxisAngle(up, rnd() * Math.PI * 2);
    m4.compose(p.set(x, y - 0.012, z), q, s.set(k * 1.3, k * (0.8 + rnd() * 0.6), k * 1.3));
    grass.setMatrixAt(i, m4);
    colr.copy(lush).lerp(dune, y < 0.5 ? 0.6 : rnd() * 0.3).offsetHSL((rnd() - 0.5) * 0.04, 0, (rnd() - 0.5) * 0.06);
    grass.setColorAt(i, colr);
  });
  grass.receiveShadow = true;
  grass.computeBoundingSphere();
  group.add(grass);

  // 小野花
  const petals = [];
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    petals.push(new THREE.CircleGeometry(0.014, 6).rotateX(-Math.PI / 2 + 0.25).rotateY(-a).translate(Math.cos(a) * 0.014, 0.15, Math.sin(a) * 0.014));
  }
  const head = mergeGeometries(petals);
  const stem = new THREE.CylinderGeometry(0.003, 0.004, 0.15, 3, 1, true).translate(0, 0.075, 0);
  const flowers = [];
  for (let i = 0; i < tufts.length && flowers.length < 420; i += 1) {
    const t = tufts[(i * 7919) % tufts.length];
    const patch = Math.sin(t[0] * 0.9 + 1.3) * Math.cos(t[2] * 1.1);
    if (patch < 0.15 || rnd() < 0.4) continue;
    flowers.push(t);
  }
  for (const r of roots) if (r[1] > 0.4 && rnd() < 0.09) flowers.push(r);
  const fh = new THREE.InstancedMesh(head, windMaterial(island.wind, { emissive: 0x2a2a2a }, 0.06), Math.max(1, flowers.length));
  const fs = new THREE.InstancedMesh(stem, windMaterial(island.wind, { color: 0x6a8a3a }, 0.06), Math.max(1, flowers.length));
  fh.count = fs.count = flowers.length;
  const pal = [0xfff4dc, 0xffd45a, 0xa8d0f0, 0xfff4dc, 0xffcc48, 0xb8d8f4];
  flowers.forEach(([x, y, z], i) => {
    const k = 0.95 + rnd() * 0.6;
    q.setFromAxisAngle(up, rnd() * 6.28);
    m4.compose(p.set(x + 0.03, y - 0.01, z), q, s.set(k, k, k));
    fh.setMatrixAt(i, m4); fs.setMatrixAt(i, m4);
    fh.setColorAt(i, colr.set(pal[Math.floor(rnd() * pal.length)]));
  });
  for (const f of [fh, fs]) { f.receiveShadow = true; f.computeBoundingSphere(); }
  const flora = createFlora(island, { tufts, free, colorAt, isGrass });

  // 三叶草与苔藓垫
  const cloverG = mergeGeometries([...[0, 1, 2].map((i) => new THREE.CircleGeometry(0.016, 7).rotateX(-Math.PI / 2 + 0.2).rotateY(-i * 2.1 + Math.PI / 2).translate(Math.cos(i * 2.1) * 0.014, 0.03, Math.sin(i * 2.1) * 0.014)), new THREE.CylinderGeometry(0.002, 0.003, 0.035, 3, 1, true).translate(0, 0.015, 0)]);
  const clovers = [];
  for (let i = 0; i < tufts.length && clovers.length < 500; i += 7) {
    const t = tufts[i];
    if (Math.sin(t[0] * 1.7) * Math.cos(t[2] * 1.3 + 1) < 0.2) continue;
    for (let k = 0; k < 4; k++) { const x = t[0] + (rnd() - 0.5) * 0.3, z = t[2] + (rnd() - 0.5) * 0.3; if (free(x, z)) clovers.push([x, terrain.at(x, z), z]); }
  }
  const clover = new THREE.InstancedMesh(cloverG, windMaterial(island.wind, {}, 0.02), Math.max(1, clovers.length));
  clover.count = clovers.length;
  clovers.forEach(([x, y, z], i) => {
    const k = 0.8 + rnd() * 0.7;
    q.setFromAxisAngle(up, rnd() * 6.28);
    m4.compose(p.set(x, y, z), q, s.set(k, k, k)); clover.setMatrixAt(i, m4);
    clover.setColorAt(i, colr.set(0x6f9a48).offsetHSL(0, 0, (rnd() - 0.5) * 0.06));
  });
  clover.receiveShadow = true; clover.computeBoundingSphere(); group.add(clover);

  const mosses = roots.filter((r, i) => i % 5 === 0 && r[1] > 0.7 && r[2] < 4.5 && (colorAt(r[0], r[2], c), isGrass(c[0], c[1], c[2])));
  const mossG = new THREE.SphereGeometry(1, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2);
  const moss = new THREE.InstancedMesh(mossG, new THREE.MeshStandardMaterial({ roughness: 1 , envMapIntensity: 0.2 }), Math.max(1, mosses.length));
  moss.count = mosses.length;
  mosses.forEach(([x, y, z], i) => {
    const k = 0.05 + rnd() * 0.08;
    q.setFromAxisAngle(up, rnd() * 6.28);
    q.premultiply(new THREE.Quaternion().setFromUnitVectors(up, groundNormal(terrain, x, z, 0.1)));
    m4.compose(p.set(x, y - k * 0.08, z), q, s.set(k * 1.3, k * 0.22, k)); moss.setMatrixAt(i, m4);
    moss.setColorAt(i, colr.set(0x6d8c3e).offsetHSL((rnd() - 0.5) * 0.03, 0, (rnd() - 0.5) * 0.05));
  });
  moss.receiveShadow = true; moss.computeBoundingSphere(); moss.count = 0; group.add(moss);

  // 沙滩上的小石子、贝壳与浮木
  const pebbles = [], shells = [], woods = [];
  const cluster = (cx, cz, r, n) => {
    for (let i = 0; i < n; i++) {
      const a = rnd() * 6.28, d = r * Math.sqrt(rnd()), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (!island.isSand(x, z) || !free(x, z)) continue;
      (i % 3 ? pebbles : shells).push([x, terrain.at(x, z), z]);
    }
  };
  cluster(island.lounger.x, island.lounger.z, 1.8, 60);
  cluster(island.bench.x, island.bench.z, 1.5, 30);
  cluster(island.campfire.x, island.campfire.z, 1.6, 30);
  for (const sg of [-1, 1]) cluster(sg * 1.7, island.pierRect.z0 + 0.4, 0.9, 30);
  for (const [px, pz] of island.palms) cluster(px, pz, 1.2, 16);
  const P0 = pebbles.length, S0 = shells.length;
  for (let tries = 0; tries < 40000 && (pebbles.length < P0 + 260 || shells.length < S0 + 110 || woods.length < 6); tries++) {
    const x = (rnd() * 2 - 1) * 12, z = 3 + rnd() * 9;
    if (!island.isSand(x, z) || blockedSpot(x, z)) continue;
    const y = terrain.at(x, z);
    if (terrain.normalY(x, z, 0.12) < 0.9) continue;
    const sd = -shore.at(x, z);
    if (sd < 0.35) continue;
    const tide = sd < 1.6;
    if (pebbles.length < P0 + 260 && (tide || rnd() < 0.12)) pebbles.push([x, y, z]);
    else if (shells.length < S0 + 110 && tide) shells.push([x, y, z]);
    else if (woods.length < 6 && sd > 1.0 && sd < 2.4 && rnd() < 0.05) woods.push([x, y, z]);
  }
  const scatter = (geo, list, mat, fn) => {
    const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
    im.count = list.length;
    list.forEach((t, i) => { fn(t, i, im); im.setMatrixAt(i, m4); });
    im.receiveShadow = true; im.computeBoundingSphere(); group.add(im);
    return im;
  };
  const e = new THREE.Euler();
  const pebble = scatter(new THREE.IcosahedronGeometry(1, 1), pebbles, new THREE.MeshStandardMaterial({ roughness: 1 , envMapIntensity: 0.2 }), ([x, y, z], i, im) => {
    const k = 0.007 + Math.pow(rnd(), 3) * 0.02;
    q.setFromEuler(e.set(0, rnd() * 6.28, 0));
    m4.compose(p.set(x, y - k * 0.1, z), q, s.set(k * 1.3, k * 0.55, k));
    im.setColorAt(i, colr.setHSL(0.07 + rnd() * 0.04, 0.15 + rnd() * 0.15, 0.35 + rnd() * 0.2));
  });
  const sg = new THREE.SphereGeometry(1, 10, 4, 0, Math.PI, 0, Math.PI / 2);
  const sp = sg.attributes.position;
  for (let i = 0; i < sp.count; i++) { const a = Math.atan2(sp.getZ(i), sp.getX(i)); const r = 1 + 0.08 * Math.sin(a * 12); sp.setXYZ(i, sp.getX(i) * r, sp.getY(i) * 0.35, sp.getZ(i) * r); }
  sg.computeVertexNormals();
  // 贝壳改由 beachLife 的雕塑模型呈现
  const shell = scatter(sg, [], new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide , envMapIntensity: 0.2 }), ([x, y, z], i, im) => {
    const k = 0.015 + rnd() * 0.016;
    q.setFromEuler(e.set((rnd() - 0.5) * 0.3, rnd() * 6.28, 0));
    m4.compose(p.set(x, y + 0.002, z), q, s.set(k, k, k));
    im.setColorAt(i, colr.set([0xf6e6d4, 0xf2c4a8, 0xe8d2b0, 0xfaf4ea][i % 4]));
  });
  const wood = scatter(new THREE.CylinderGeometry(0.014, 0.022, 1, 8).rotateZ(Math.PI / 2), woods, new THREE.MeshStandardMaterial({ color: 0xb89c7c, roughness: 1 , envMapIntensity: 0.2 }), ([x, y, z]) => {
    const k = 0.18 + rnd() * 0.16;
    q.setFromEuler(e.set(0, rnd() * 6.28, 0));
    m4.compose(p.set(x, y + 0.004, z), q, s.set(k, 0.8, 1));
  });
  wood.castShadow = true; wood.userData.len = flora.twigMesh.userData.len = true;
  island.beachScatter = [pebble, wood, flora.flatMesh, flora.twigMesh];
  if (island.coreTerrain) {
    // 被新地形覆盖的原有草花贴到新地面上
    const mm = new THREE.Matrix4(), pp = new THREE.Vector3();
    for (const ch of group.children) {
      if (before.has(ch)) continue;
      ch.traverse((o) => {
        if (!o.isInstancedMesh) return;
        let dirty = false;
        for (let i = 0; i < o.count; i++) {
          o.getMatrixAt(i, mm); pp.setFromMatrixPosition(mm);
          const d = island.terrain.at(pp.x, pp.z) - terrain.at(pp.x, pp.z);
          if (Math.abs(d) > 0.005) { mm.elements[13] += d; o.setMatrixAt(i, mm); dirty = true; }
        }
        if (dirty) { o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere(); }
      });
    }
  }
  return { grass, flowers: fh, clover, moss, pebble, shell, wood, counts: { grass: tufts.length + roots.length, clover: clovers.length, moss: 0, flowers: flowers.length, pebbles: pebbles.length, shells: shells.length, woods: woods.length, ...flora.counts }, colorAt, flora };
}
