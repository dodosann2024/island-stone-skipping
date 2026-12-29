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
    const touched = new Uint8Array(P.count);
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld);
      const m = sample(soft, v.x, v.z);
      if (m < 0.01) continue;
      const g = sample(ground, v.x, v.z) - 0.02;
      if (v.y <= g) continue;
      const ny = g + (v.y - g) * (1 - Math.min(1, m * 1.6) * 0.98);
      v.y = ny; v.applyMatrix4(inv);
      P.setXYZ(i, v.x, v.y, v.z); touched[i] = 1;
    }
    P.needsUpdate = true;
    const old = o.geometry.attributes.normal.clone();
    o.geometry.computeVertexNormals();
    const Nn = o.geometry.attributes.normal;
    for (let i = 0; i < P.count; i++) if (!touched[i]) Nn.setXYZ(i, old.getX(i), old.getY(i), old.getZ(i));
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
