import * as THREE from 'three';

// 与场景碰撞体的距离检查
export function hitsCollider(colliders, x, z, r) {
  for (const c of colliders) {
    if (c.type === 'circle') { if (Math.hypot(x - c.x, z - c.z) < c.r + r) return true; }
    else {
      const dx = x - c.x, dz = z - c.z, co = Math.cos(c.yaw), si = Math.sin(c.yaw);
      const lx = dx * co - dz * si - c.ox, lz = dx * si + dz * co - c.oz;
      const ex = Math.max(Math.abs(lx) - c.hx, 0), ez = Math.max(Math.abs(lz) - c.hz, 0);
      if (Math.hypot(ex, ez) < r) return true;
    }
  }
  return false;
}

// 空间哈希，用于物体之间的间距
export class Spots {
  constructor(cell = 0.5) { this.cell = cell; this.m = new Map(); }
  add(x, z, r) { const k = Math.floor(x / this.cell) + ',' + Math.floor(z / this.cell); let a = this.m.get(k); if (!a) this.m.set(k, (a = [])); a.push([x, z, r]); }
  hit(x, z, r, f = 1) {
    const i0 = Math.floor(x / this.cell), j0 = Math.floor(z / this.cell), n = Math.ceil((r + 0.6) / this.cell);
    for (let i = i0 - n; i <= i0 + n; i++) for (let j = j0 - n; j <= j0 + n; j++) {
      const a = this.m.get(i + ',' + j); if (!a) continue;
      for (const s of a) if (Math.hypot(s[0] - x, s[1] - z) < (s[2] + r) * f) return true;
    }
    return false;
  }
}

export function groundNormal(terrain, x, z, e = 0.08, out = new THREE.Vector3()) {
  return out.set(terrain.at(x - e, z) - terrain.at(x + e, z), 2 * e, terrain.at(x, z - e) - terrain.at(x, z + e)).normalize();
}
