import * as THREE from 'three';

// 把网格三角形光栅化成俯视高度图，查询 O(1)
export class Heightfield {
  constructor(object, { cell = 0.1, floor = -2, matrix = null, maxY = Infinity, normals = false, bounds = null } = {}) {
    this.maxY = maxY;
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
    if (bounds) { box.min.x = Math.max(box.min.x, bounds.x0); box.min.z = Math.max(box.min.z, bounds.z0); box.max.x = Math.min(box.max.x, bounds.x1); box.max.z = Math.min(box.max.z, bounds.z1); }
    this.x0 = box.min.x - cell;
    this.z0 = box.min.z - cell;
    this.nx = Math.ceil((box.max.x - this.x0) / cell) + 2;
    this.nz = Math.ceil((box.max.z - this.z0) / cell) + 2;
    this.data = new Float32Array(this.nx * this.nz).fill(floor);
    this.ny = normals ? new Float32Array(this.nx * this.nz) : null;
    for (const t of tris) for (let i = 0; i < t.length; i += 9) this.raster(t, i);
  }

  raster(t, i) {
    const c = this.cell;
    const ax = (t[i] - this.x0) / c, az = (t[i + 2] - this.z0) / c;
    const bx = (t[i + 3] - this.x0) / c, bz = (t[i + 5] - this.z0) / c;
    const cx = (t[i + 6] - this.x0) / c, cz = (t[i + 8] - this.z0) / c;
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
    if (Math.abs(d) < 1e-9) return;
    let ny = 1;
    if (this.ny) {
      const ux = t[i + 3] - t[i], uy = t[i + 4] - t[i + 1], uz = t[i + 5] - t[i + 2];
      const vx = t[i + 6] - t[i], vy = t[i + 7] - t[i + 1], vz = t[i + 8] - t[i + 2];
      const nx = uy * vz - uz * vy, nyy = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      ny = Math.abs(nyy) / (Math.hypot(nx, nyy, nz) || 1);
    }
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
        if (y > this.data[k] && y <= this.maxY) { this.data[k] = y; if (this.ny) this.ny[k] = ny; }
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

  // 表面法线的竖直分量（按邻域坡度估计，抗低模噪点）
  normalY(x, z, r = 0.12) {
    const sx = (this.at(x + r, z) - this.at(x - r, z)) / (2 * r);
    const sz = (this.at(x, z + r) - this.at(x, z - r)) / (2 * r);
    return 1 / Math.sqrt(1 + sx * sx + sz * sz);
  }

  toTexture() {
    const tex = new THREE.DataTexture(this.data, this.nx, this.nz, THREE.RedFormat, THREE.FloatType);
    tex.magFilter = tex.minFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    return tex;
  }
}

// 原岛高度场与扩建地形合并：取两者较高者
export class CombinedField {
  constructor(base, ext) {
    this.base = base; this.ext = ext; this.cell = base.cell; this.floor = base.floor;
  }
  at(x, z) {
    const a = this.base.at(x, z), b = this.ext.at(x, z);
    return b > a ? b : a;
  }
  normalY(x, z, r = 0.12) { return Heightfield.prototype.normalY.call(this, x, z, r); }
  isNew(x, z) { return this.ext.at(x, z) > this.base.at(x, z) + 0.01; }
}

// 多层可站立表面：地形之上叠加道具、门廊、台阶等独立表面
export class SurfaceStack {
  constructor(ground) {
    this.ground = ground;
    this.layers = [];
  }
  // 矩形平台（可旋转），walk 表示可直接迈上去
  addBox({ x, z, yaw = 0, x0, x1, z0, z1, y, walk = false, tag = 'prop' }) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const L = { tag, walk, y, cx: x + cx * c + cz * s, cz: z - cx * s + cz * c, r: Math.hypot(x1 - x0, z1 - z0) / 2,
      at(px, pz) {
        const dx = px - x, dz = pz - z, lx = dx * c - dz * s, lz = dx * s + dz * c;
        return lx >= x0 && lx <= x1 && lz >= z0 && lz <= z1 ? y : -Infinity;
      } };
    this.layers.push(L);
    return L;
  }
  // 由网格烘焙的高度场表面
  addField(field, { tag = 'prop', walk = false, accept = () => true, cap = Infinity } = {}) {
    const w = field.nx * field.cell, h = field.nz * field.cell;
    const L = { tag, walk, field, cx: field.x0 + w / 2, cz: field.z0 + h / 2, r: Math.hypot(w, h) / 2,
      at(px, pz) {
        const y = field.at(px, pz);
        if (y <= field.floor || !accept(px, pz, y)) return -Infinity;
        return Math.min(y, cap);
      } };
    this.layers.push(L);
    return L;
  }
  // 向下射线采样：返回不高于 maxY 的最高表面
  sample(x, z, maxY = Infinity, out = {}) {
    let y = this.ground(x, z), layer = null;
    for (const L of this.layers) {
      if (Math.abs(x - L.cx) > L.r || Math.abs(z - L.cz) > L.r) continue;
      const h = L.at(x, z);
      if (h > y && h <= maxY) { y = h; layer = L; }
    }
    out.y = y; out.layer = layer;
    return out;
  }
  top(x, z) { return this.sample(x, z).y; }
}
