import * as THREE from 'three';

// 从栈桥网格的世界坐标顶点中找出高出桥面的系缆木桩
export function findPierPosts(pier, deckY) {
  pier.updateMatrixWorld(true);
  const pts = [];
  const v = new THREE.Vector3();
  pier.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      if (v.y > deckY + 0.1) pts.push(v.x, v.y, v.z);
    }
  });
  // 以较高处的顶点做聚类种子
  const clusters = [];
  for (let i = 0; i < pts.length; i += 3) {
    const x = pts[i], y = pts[i + 1], z = pts[i + 2];
    if (y < deckY + 0.2) continue;
    let c = clusters.find((q) => Math.hypot(q.sx / q.n - x, q.sz / q.n - z) < 0.45);
    if (!c) clusters.push((c = { sx: 0, sz: 0, n: 0 }));
    c.sx += x; c.sz += z; c.n++;
  }
  const posts = [];
  for (const c of clusters) {
    if (c.n < 20) continue;
    let cx = c.sx / c.n, cz = c.sz / c.n;
    const near = [];
    for (let i = 0; i < pts.length; i += 3) {
      if (Math.hypot(pts[i] - cx, pts[i + 2] - cz) < 0.5) near.push([pts[i], pts[i + 1], pts[i + 2]]);
    }
    // 用桩身包围盒中心定位
    const core = near.filter((q) => q[1] > deckY + 0.2);
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, topY = -Infinity;
    for (const [x, y, z] of core) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); topY = Math.max(topY, y); }
    cx = (x0 + x1) / 2; cz = (z0 + z1) / 2;
    // 半径包含桩脚的绳圈与底座
    const ds = near.filter((q) => q[1] > deckY + 0.12).map((q) => Math.hypot(q[0] - cx, q[2] - cz)).sort((a, b) => a - b);
    const radius = ds[Math.floor(ds.length * 0.98)];
    posts.push({ x: cx, z: cz, radius, topY });
  }
  return posts.sort((a, b) => a.z - b.z || a.x - b.x);
}

// 填平木板缝隙：取邻域内桥面高度，避免脚陷进缝里
export function plankHeight(field, deckY) {
  const { nx, nz, data } = field;
  const out = new Float32Array(data.length);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const vals = [];
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const a = i + di, b = j + dj;
      if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
      const h = data[b * nx + a];
      if (h > deckY - 0.12 && h < deckY + 0.08) vals.push(h);
    }
    if (!vals.length) { out[j * nx + i] = deckY; continue; }
    vals.sort((p, q) => p - q);
    out[j * nx + i] = vals[Math.floor(vals.length * 0.7)];
  }
  return (x, z) => {
    const fx = THREE.MathUtils.clamp((x - field.x0) / field.cell, 0, nx - 1.001);
    const fz = THREE.MathUtils.clamp((z - field.z0) / field.cell, 0, nz - 1.001);
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, w = fz - j, k = j * nx + i;
    return (out[k] * (1 - u) + out[k + 1] * u) * (1 - w) + (out[k + nx] * (1 - u) + out[k + nx + 1] * u) * w;
  };
}
