import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { onPath } from './navgrid.js';

let seed = 2027;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// 把地表贴图颜色烘焙成俯视颜色图
function bakeColors(base, R = 13, cell = 0.1) {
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
  const blades = 9;
  for (let b = 0; b < blades; b++) {
    const a = b / blades * Math.PI * 2 + rnd() * 0.8;
    const r = 0.015 + rnd() * 0.05;
    const h = 0.07 + rnd() * 0.1, w = 0.008 + rnd() * 0.006, lean = 0.04 + rnd() * 0.07;
    const ox = Math.cos(a) * r, oz = Math.sin(a) * r;
    const dx = Math.cos(a), dz = Math.sin(a), px = -dz, pz = dx;
    const s0 = pos.length / 3;
    const segs = 3;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs, ww = w * (1 - t * 0.92);
      const cx = ox + dx * lean * t * t, cz = oz + dz * lean * t * t, cy = h * t;
      for (const sg of [-1, 1]) {
        pos.push(cx + px * ww * sg, cy, cz + pz * ww * sg);
        nor.push(dx * 0.3, 1, dz * 0.3);
        const l = 0.5 + t * 0.7;
        colr.push(l * (0.9 + t * 0.25), l, l * (0.85 - t * 0.2));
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
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, side: THREE.DoubleSide, ...opts });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec3 ip = vec3(instanceMatrix[3]);
      float hk = clamp(position.y / 0.16, 0., 1.);
      float ph = ip.x * 0.9 + ip.z * 0.6;
      float gust = sin(uWind * 1.7 + ph) * 0.6 + sin(uWind * 3.1 + ph * 2.3) * 0.25 + 0.35;
      vec3 wv = vec3(0.8, 0., 0.6) * gust * AMP * hk * hk;
      mat3 fim = mat3(instanceMatrix);
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);
    `.replace('AMP', amp.toFixed(3)));
    // 双面草叶保持朝上的法线，避免背面发黑
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
  };
  m.customProgramCacheKey = () => 'foliage' + amp;
  return m;
}

export function createFoliage(island) {
  seed = 2027;
  const { terrain, group } = island;
  const colorAt = bakeColors(island.base);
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
  for (let tries = 0; tries < 90000 && tufts.length < 3600; tries++) {
    const x = (rnd() * 2 - 1) * 12, z = -12 + rnd() * 20;
    const y = terrain.at(x, z);
    if (y < 0.45) continue;
    colorAt(x, z, c);
    if (!isGrass(c[0], c[1], c[2])) continue;
    if (terrain.normalY(x, z, 0.15) < 0.82) continue;
    if (blockedSpot(x, z)) continue;
    const clump = Math.sin(x * 1.3 + z * 0.7) * Math.sin(z * 1.1 - x * 0.4);
    if (clump < -0.55 && rnd() < 0.6) continue;
    tufts.push([x, y, z, c[0], c[1], c[2]]);
  }

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), colr = new THREE.Color();
  const grass = new THREE.InstancedMesh(tuftGeometry(), windMaterial(island.wind, { vertexColors: true }, 0.045), Math.max(1, tufts.length));
  grass.count = tufts.length;
  tufts.forEach(([x, y, z, r, g, b], i) => {
    const k = 0.6 + rnd() * 0.75;
    q.setFromAxisAngle(up, rnd() * Math.PI * 2);
    m4.compose(p.set(x, y - 0.01, z), q, s.set(k * 1.2, k * (0.7 + rnd() * 0.5), k * 1.2));
    grass.setMatrixAt(i, m4);
    colr.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
    colr.offsetHSL((rnd() - 0.5) * 0.04, 0.04, (rnd() - 0.4) * 0.04);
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
  for (let i = 0; i < tufts.length && flowers.length < 260; i += 1) {
    const t = tufts[(i * 7919) % tufts.length];
    const patch = Math.sin(t[0] * 0.9 + 1.3) * Math.cos(t[2] * 1.1);
    if (patch < 0.3 || rnd() < 0.4) continue;
    flowers.push(t);
  }
  const fh = new THREE.InstancedMesh(head, windMaterial(island.wind, { emissive: 0x222222 }, 0.04), Math.max(1, flowers.length));
  const fs = new THREE.InstancedMesh(stem, windMaterial(island.wind, { color: 0x4f6a2a }, 0.04), Math.max(1, flowers.length));
  fh.count = fs.count = flowers.length;
  const pal = [0xfff6e8, 0xffd25a, 0xff8a70, 0xfff6e8, 0xffc94a];
  flowers.forEach(([x, y, z], i) => {
    const k = 0.8 + rnd() * 0.5;
    q.setFromAxisAngle(up, rnd() * 6.28);
    m4.compose(p.set(x + 0.03, y - 0.01, z), q, s.set(k, k, k));
    fh.setMatrixAt(i, m4); fs.setMatrixAt(i, m4);
    fh.setColorAt(i, colr.set(pal[Math.floor(rnd() * pal.length)]));
  });
  for (const f of [fh, fs]) { f.receiveShadow = true; f.computeBoundingSphere(); group.add(f); }

  // 沙滩上的小石子、贝壳与浮木
  const shore = island.beach.shore;
  const pebbles = [], shells = [], woods = [];
  for (let tries = 0; tries < 40000 && (pebbles.length < 260 || shells.length < 110 || woods.length < 6); tries++) {
    const x = (rnd() * 2 - 1) * 12, z = 3 + rnd() * 9;
    if (!island.isSand(x, z) || blockedSpot(x, z)) continue;
    const y = terrain.at(x, z);
    if (terrain.normalY(x, z, 0.12) < 0.9) continue;
    const sd = -shore.at(x, z);
    if (sd < 0.35) continue;
    const tide = sd < 1.6;
    if (pebbles.length < 260 && (tide || rnd() < 0.12)) pebbles.push([x, y, z]);
    else if (shells.length < 110 && tide) shells.push([x, y, z]);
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
  const pebble = scatter(new THREE.IcosahedronGeometry(1, 1), pebbles, new THREE.MeshStandardMaterial({ roughness: 0.7 }), ([x, y, z], i, im) => {
    const k = 0.005 + Math.pow(rnd(), 3) * 0.016;
    q.setFromEuler(e.set(0, rnd() * 6.28, 0));
    m4.compose(p.set(x, y + k * 0.15, z), q, s.set(k * 1.3, k * 0.55, k));
    im.setColorAt(i, colr.setHSL(0.07 + rnd() * 0.04, 0.15 + rnd() * 0.15, 0.22 + rnd() * 0.2));
  });
  const sg = new THREE.SphereGeometry(1, 10, 4, 0, Math.PI, 0, Math.PI / 2);
  const sp = sg.attributes.position;
  for (let i = 0; i < sp.count; i++) { const a = Math.atan2(sp.getZ(i), sp.getX(i)); const r = 1 + 0.08 * Math.sin(a * 12); sp.setXYZ(i, sp.getX(i) * r, sp.getY(i) * 0.35, sp.getZ(i) * r); }
  sg.computeVertexNormals();
  const shell = scatter(sg, shells, new THREE.MeshStandardMaterial({ roughness: 0.45, side: THREE.DoubleSide }), ([x, y, z], i, im) => {
    const k = 0.012 + rnd() * 0.014;
    q.setFromEuler(e.set((rnd() - 0.5) * 0.3, rnd() * 6.28, 0));
    m4.compose(p.set(x, y + 0.002, z), q, s.set(k, k, k));
    im.setColorAt(i, colr.set([0xf6e6d4, 0xf2c4a8, 0xe8d2b0, 0xfaf4ea][i % 4]));
  });
  const wood = scatter(new THREE.CylinderGeometry(0.014, 0.022, 1, 8).rotateZ(Math.PI / 2), woods, new THREE.MeshStandardMaterial({ color: 0x9a8468, roughness: 1 }), ([x, y, z]) => {
    const k = 0.18 + rnd() * 0.16;
    q.setFromEuler(e.set(0, rnd() * 6.28, 0));
    m4.compose(p.set(x, y + 0.008, z), q, s.set(k, 0.8, 1));
  });
  wood.castShadow = true;
  return { grass, flowers: fh, pebble, shell, wood, counts: { grass: tufts.length, flowers: flowers.length, pebbles: pebbles.length, shells: shells.length, woods: woods.length }, colorAt };
}
