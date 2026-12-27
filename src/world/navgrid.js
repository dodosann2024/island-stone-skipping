// 可行走网格：按坡度筛掉礁石与陡崖，石阶与石径单独放行，再从沙滩连通
export function onPath(x, z) {
  // 石径与通往灯塔的石阶
  if (z > 5.4 || z < -7.2) return false;
  if (z < -6.0) return x > -0.8 && x < 1.2;
  const cx = z > 3.6 ? -0.45 : -0.4;
  const hw = z > 3.8 ? 0.5 : z > -0.8 ? 0.7 : 0.48;
  return Math.abs(x - cx) < hw;
}

export function buildNav(heightAt, blocked, seed, { cell = 0.1, R = 13, zMax = 17, free = () => false } = {}) {
  const x0 = -R, z0 = -R;
  const nx = Math.round(2 * R / cell), nz = Math.round((zMax - z0) / cell);
  const H = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) H[j * nx + i] = heightAt(x0 + i * cell, z0 + j * cell);
  const ok = new Uint8Array(nx * nz);
  const k = 3; // 0.3m 基线
  for (let j = k; j < nz - k; j++) for (let i = k; i < nx - k; i++) {
    const c = j * nx + i, h = H[c];
    if (h < 0.03) continue;
    const x = x0 + i * cell, z = z0 + j * cell;
    if (blocked(x, z)) continue;
    if (onPath(x, z)) { ok[c] = 2; continue; }
    if (free(x, z)) { ok[c] = 1; continue; }
    const sx = (H[c + k] - H[c - k]) / (2 * k * cell), sz = (H[c + k * nx] - H[c - k * nx]) / (2 * k * cell);
    const slope = Math.hypot(sx, sz);
    let rough = 0;
    for (const d of [1, -1, nx, -nx, 2, -2, 2 * nx, -2 * nx]) rough = Math.max(rough, Math.abs(H[c + d] - h));
    if (slope < 0.62 && rough < 0.2) ok[c] = 1;
  }
  // 连通
  const seen = new Uint8Array(nx * nz);
  const idx = (x, z) => Math.round((z - z0) / cell) * nx + Math.round((x - x0) / cell);
  const s = idx(seed[0], seed[1]);
  const q = [s]; seen[s] = 1;
  while (q.length) {
    const c = q.pop();
    for (const d of [1, -1, nx, -nx]) {
      const n = c + d;
      if (seen[n] || !ok[n]) continue;
      const lim = ok[n] === 2 || ok[c] === 2 ? 0.55 : 0.2;
      if (Math.abs(H[n] - H[c]) > lim) continue;
      seen[n] = 1; q.push(n);
    }
  }
  return {
    H, seen, ok, nx, nz, x0, z0, cell,
    at(x, z) {
      const i = Math.round((x - x0) / cell), j = Math.round((z - z0) / cell);
      if (i < 0 || j < 0 || i >= nx || j >= nz) return 0;
      const c = j * nx + i;
      return seen[c] ? ok[c] : 0;
    },
  };
}
