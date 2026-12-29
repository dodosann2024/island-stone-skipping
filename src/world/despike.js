import * as THREE from 'three';
import { onPath } from './navgrid.js';

// 找出岛体模型里烘焙的尖刺状植物团块，把它们压平到周围地面，并记录位置以便换成真正的灌木
export function despikeBase(base, field, colorAt) {
  const cell = 0.1, R = 12, N = Math.round(2 * R / cell);
  const H = new Float32Array(N * N), G = new Uint8Array(N * N), c = [0, 0, 0];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = -R + i * cell, z = -R + j * cell, k = j * N + i;
    H[k] = field.at(x, z);
    colorAt(x, z, c);
    G[k] = c[1] > c[0] * 0.9 && c[1] > c[2] * 1.5 ? 1 : 0;
  }
  const filt = (src, r, fn) => {
    const tmp = new Float32Array(N * N), out = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = src[j * N + i]; for (let d = -r; d <= r; d++) v = fn(v, src[j * N + Math.min(N - 1, Math.max(0, i + d))]); tmp[j * N + i] = v; }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = tmp[j * N + i]; for (let d = -r; d <= r; d++) v = fn(v, tmp[Math.min(N - 1, Math.max(0, j + d)) * N + i]); out[j * N + i] = v; }
    return out;
  };
  const open = filt(filt(H, 2, Math.min), 2, Math.max);
  const spike = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) spike[k] = G[k] && H[k] > 0.5 && H[k] - open[k] > 0.08 ? 1 : 0;
  const blur = (src, r) => {
    const tmp = new Float32Array(N * N), out = new Float32Array(N * N), w = 2 * r + 1;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let d = -r; d <= r; d++) s += src[j * N + Math.min(N - 1, Math.max(0, i + d))]; tmp[j * N + i] = s / w; }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let d = -r; d <= r; d++) s += tmp[Math.min(N - 1, Math.max(0, j + d)) * N + i]; out[j * N + i] = s / w; }
    return out;
  };
  const dens = blur(spike, 3);
  const mask = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, x = -R + i * cell, z = -R + j * cell;
    if (onPath(x, z) && !G[k]) continue;
    mask[k] = THREE.MathUtils.smoothstep(dens[k], 0.1, 0.2);
  }
  const soft = blur(mask, 2);
  // 目标地面：开运算后再平滑
  const ground = blur(open, 2);
  // 木屋前方与石阶右侧两处鼓包草坡：额外压掉细碎尖刺并抹平
  const zone = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = -R + i * cell, z = -R + j * cell, k = j * N + i;
    if (onPath(x, z)) continue;
    const bank = Math.hypot((x - 1.7) / 1.5, (z + 3.2) / 1.7);
    const front = Math.hypot((x - 4.1) / 1.4, (z - 4.4) / 0.8);
    let w = Math.max(1 - THREE.MathUtils.smoothstep(bank, 0.7, 1.15), 1 - THREE.MathUtils.smoothstep(front, 0.7, 1.15));
    if (z < 0) w *= THREE.MathUtils.smoothstep(x, 0.35, 0.7);
    else {
      // 不动木屋地基
      const dx = x - 6.0, dz = z - 0.9, co = Math.cos(-0.5), si = Math.sin(-0.5);
      const lx = dx * co - dz * si, lz = dx * si + dz * co;
      const e = Math.max(Math.abs(lx) - 2.1, Math.abs(lz) - 2.7);
      w *= THREE.MathUtils.smoothstep(e, 0.3, 0.7) * THREE.MathUtils.smoothstep(Math.hypot(lx - 0.19, lz - 3.36), 0.35, 0.75);
    }
    zone[k] = G[k] ? w : 0;
  }
  const zs = blur(zone, 2);
  // 只在草地上做平滑，避免把坡顶拉向悬崖下
  const open1 = filt(filt(H, 1, Math.min), 1, Math.max);
  const gw = new Float32Array(N * N), gh = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) { gw[k] = G[k]; gh[k] = G[k] ? open1[k] : 0; }
  const bw = blur(gw, 3), bh = blur(gh, 3), smooth = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) smooth[k] = bw[k] > 0.05 ? Math.min(bh[k] / bw[k], open1[k]) : H[k];
  const sample = (A, x, z) => {
    const fx = (x + R) / cell, fz = (z + R) / cell;
    if (fx < 0 || fz < 0 || fx >= N - 1 || fz >= N - 1) return 0;
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * N + i;
    return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + N] * (1 - u) + A[k + N + 1] * u) * v;
  };
  base.updateMatrixWorld(true);
  base.traverse((o) => {
    if (!o.isMesh) return;
    const P = o.geometry.attributes.position, inv = o.matrixWorld.clone().invert(), v = new THREE.Vector3();
    const touched = new Uint8Array(P.count), zn = new Float32Array(P.count * 3), nm = new THREE.Matrix3().getNormalMatrix(inv);
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld);
      const m = sample(soft, v.x, v.z), w = sample(zs, v.x, v.z);
      let ny = v.y;
      if (m >= 0.01) {
        const g = sample(ground, v.x, v.z) - 0.02;
        if (v.y > g) ny = g + (v.y - g) * (1 - Math.min(1, m * 1.6) * 0.98);
      }
      if (w >= 0.01) {
        const g = sample(smooth, v.x, v.z) - 0.03, k = Math.min(1, w * 1.5);
        if (ny > g) ny = g + (ny - g) * (1 - k * 0.98);
        if (k > 0.3) {
          zn[i * 3] = sample(smooth, v.x - 0.2, v.z) - sample(smooth, v.x + 0.2, v.z);
          zn[i * 3 + 1] = 0.4;
          zn[i * 3 + 2] = sample(smooth, v.x, v.z - 0.2) - sample(smooth, v.x, v.z + 0.2);
        }
      }
      if (ny === v.y) continue;
      v.y = ny; v.applyMatrix4(inv);
      P.setXYZ(i, v.x, v.y, v.z); touched[i] = 1;
    }
    P.needsUpdate = true;
    const old = o.geometry.attributes.normal.clone();
    o.geometry.computeVertexNormals();
    const Nn = o.geometry.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      if (zn[i * 3 + 1]) { v.fromArray(zn, i * 3).applyMatrix3(nm).normalize(); Nn.setXYZ(i, v.x, v.y, v.z); }
      else if (!touched[i]) Nn.setXYZ(i, old.getX(i), old.getY(i), old.getZ(i));
    }
    Nn.needsUpdate = true;
  });
  // 团块中心
  const spots = [];
  const order = Array.from(dens.keys()).filter((k) => mask[k] > 0.5).sort((a, b) => dens[b] - dens[a]);
  for (const k of order) {
    const x = -R + (k % N) * cell, z = -R + Math.floor(k / N) * cell;
    if (spots.some((s) => Math.hypot(s[0] - x, s[1] - z) < 0.9)) continue;
    spots.push([x, z]);
  }
  return spots;
}
