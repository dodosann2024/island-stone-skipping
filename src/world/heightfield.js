import * as THREE from 'three';

// 把网格三角形光栅化成俯视高度图，查询 O(1)
export class Heightfield {
  constructor(object, { cell = 0.1, floor = -2, matrix = null } = {}) {
    object.updateMatrixWorld(true);
    const tris = [];
    const box = new THREE.Box3();
    const a = new THREE.Vector3();
    object.traverse((o) => {
      if (!o.isMesh) return;
      const m = matrix ? new THREE.Matrix4().multiplyMatrices(matrix, o.matrixWorld) : o.matrixWorld;
      const p = o.geometry.attributes.position;
      const idx = o.geometry.index;
      const w = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        a.fromBufferAttribute(p, i).applyMatrix4(m);
        w[i * 3] = a.x; w[i * 3 + 1] = a.y; w[i * 3 + 2] = a.z;
        box.expandByPoint(a);
      }
      const n = idx ? idx.count : p.count;
      const t = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const k = idx ? idx.getX(i) : i;
        t[i * 3] = w[k * 3]; t[i * 3 + 1] = w[k * 3 + 1]; t[i * 3 + 2] = w[k * 3 + 2];
      }
      tris.push(t);
    });
    this.cell = cell;
    this.floor = floor;
    this.x0 = box.min.x - cell;
    this.z0 = box.min.z - cell;
    this.nx = Math.ceil((box.max.x - this.x0) / cell) + 2;
    this.nz = Math.ceil((box.max.z - this.z0) / cell) + 2;
    this.data = new Float32Array(this.nx * this.nz).fill(floor);
    for (const t of tris) for (let i = 0; i < t.length; i += 9) this.raster(t, i);
  }

  raster(t, i) {
    const c = this.cell;
    const ax = (t[i] - this.x0) / c, az = (t[i + 2] - this.z0) / c;
    const bx = (t[i + 3] - this.x0) / c, bz = (t[i + 5] - this.z0) / c;
    const cx = (t[i + 6] - this.x0) / c, cz = (t[i + 8] - this.z0) / c;
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
    if (Math.abs(d) < 1e-9) return;
    const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))), x1 = Math.min(this.nx - 1, Math.floor(Math.max(ax, bx, cx)));
    const z0 = Math.max(0, Math.ceil(Math.min(az, bz, cz))), z1 = Math.min(this.nz - 1, Math.floor(Math.max(az, bz, cz)));
    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) {
        const w0 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d;
        const w1 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d;
        const w2 = 1 - w0 - w1;
        if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue;
        const y = w0 * t[i + 1] + w1 * t[i + 4] + w2 * t[i + 7];
        const k = z * this.nx + x;
        if (y > this.data[k]) this.data[k] = y;
      }
    }
  }

  at(x, z) {
    const fx = (x - this.x0) / this.cell, fz = (z - this.z0) / this.cell;
    const ix = Math.floor(fx), iz = Math.floor(fz);
    if (ix < 0 || iz < 0 || ix >= this.nx - 1 || iz >= this.nz - 1) return this.floor;
    const k = iz * this.nx + ix, d = this.data;
    const u = fx - ix, v = fz - iz;
    const a = d[k], b = d[k + 1], c = d[k + this.nx], e = d[k + this.nx + 1];
    // 台阶边缘不做插值，保持清晰
    if (Math.max(a, b, c, e) - Math.min(a, b, c, e) > 0.25) return u < 0.5 ? (v < 0.5 ? a : c) : (v < 0.5 ? b : e);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + e * u) * v;
  }

  toTexture() {
    const tex = new THREE.DataTexture(this.data, this.nx, this.nz, THREE.RedFormat, THREE.FloatType);
    tex.magFilter = tex.minFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    return tex;
  }
}
