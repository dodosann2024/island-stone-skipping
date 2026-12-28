// 可行走网格：按坡度筛掉礁石与陡崖，石阶与石径单独放行，再从沙滩连通
export function onPath(x, z) {
  // 石径与通往灯塔的石阶
  if (z > 5.4 || z < -7.2) return false;
  if (z < -6.0) return x > -0.8 && x < 1.2;
  const cx = z > 3.6 ? -0.45 : -0.4;
  const hw = z > 3.8 ? 0.5 : z > -0.8 ? 0.7 : 0.48;
  return Math.abs(x - cx) < hw;
}

export function buildNav(heightAt, blocked, seed, { cell = 0.1, R = 13, zMax = 17, free = () => false, stairs = () => false, surface = null, solid = blocked, reach = 0.85, dry = (x, z, h) => h >= 0.03, bounds = null } = {}) {
  const bx0 = bounds ? -R - Math.ceil((-R - bounds.x0) / cell) * cell : -R, bz0 = bounds ? -R - Math.ceil((-R - bounds.z0) / cell) * cell : -R;
  const bx1 = bounds ? Math.max(R, bounds.x1) : R;
  const x0 = bx0, z0 = bz0;
  const nx = Math.round((bx1 - x0) / cell), nz = Math.round((zMax - z0) / cell);
  const H = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) H[j * nx + i] = heightAt(x0 + i * cell, z0 + j * cell);
  const ok = new Uint8Array(nx * nz);
  const k = 3; // 0.3m 基线
  for (let j = k; j < nz - k; j++) for (let i = k; i < nx - k; i++) {
    const c = j * nx + i, h = H[c];
    const x = x0 + i * cell, z = z0 + j * cell;
    if (!dry(x, z, h)) continue;
    if (blocked(x, z)) continue;
    if (onPath(x, z) || stairs(x, z)) { ok[c] = 2; continue; }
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
  // 可攀登表面：顶面平缓（normal.y > 0.60），且能从可达处一跳（<= reach）登上
  const climb = new Uint8Array(nx * nz);
  const S = new Float32Array(nx * nz);
  const flat = new Uint8Array(nx * nz);
  for (let j = 2; j < nz - 2; j++) for (let i = 2; i < nx - 2; i++) {
    const c = j * nx + i, x = x0 + i * cell, z = z0 + j * cell;
    S[c] = surface ? surface(x, z) : H[c];
  }
  for (let j = 3; j < nz - 3; j++) for (let i = 3; i < nx - 3; i++) {
    const c = j * nx + i, h = S[c];
    const x = x0 + i * cell, z = z0 + j * cell;
    if (!dry(x, z, h)) continue;
    if (solid(x, z)) continue;
    // 取左右/前后较平缓的一侧，避免台阶边缘被误判为陡坡
    const gx = Math.min(Math.abs(S[c + 1] - h), Math.abs(S[c - 1] - h)) / cell;
    const gz = Math.min(Math.abs(S[c + nx] - h), Math.abs(S[c - nx] - h)) / cell;
    const ny = 1 / Math.sqrt(1 + gx * gx + gz * gz);
    if (ny > 0.72) flat[c] = 1;
  }
  // 从可行走区域向外扩展，跨越窄缝（最多 0.5m）
  const cq = [];
  for (let c = 0; c < nx * nz; c++) if (seen[c]) { climb[c] = 1; cq.push(c); }
  const offs = [];
  for (let dj = -5; dj <= 5; dj++) for (let di = -5; di <= 5; di++) {
    const d = Math.hypot(di, dj);
    if (d > 0 && d <= 5.01 && (d <= 1.5 || (di % 2 === 0 && dj % 2 === 0) || di === 0 || dj === 0)) offs.push([di, dj, d]);
  }
  while (cq.length) {
    const c = cq.pop();
    const ci = c % nx, cj = (c - ci) / nx;
    for (const [di, dj, d] of offs) {
      const i = ci + di, j = cj + dj;
      if (i < 3 || j < 3 || i >= nx - 3 || j >= nz - 3) continue;
      const n = j * nx + i;
      if (climb[n] || !flat[n]) continue;
      const up = S[n] - S[c];
      if (up > reach || up < -1.2) continue;
      if (d > 1.5) {
        // 跨越的中间不能有更高的墙
        let wall = false;
        for (let t = 1; t < d; t++) {
          const m = Math.round(cj + dj * t / d) * nx + Math.round(ci + di * t / d);
          if (S[m] > Math.max(S[c], S[n]) + 0.1 || solid(x0 + (m % nx) * cell, z0 + Math.floor(m / nx) * cell)) { wall = true; break; }
        }
        if (wall) continue;
      }
      climb[n] = 1; cq.push(n);
    }
  }
  return {
    H, S, seen, ok, climb, nx, nz, x0, z0, cell,
    canStand(x, z) {
      const i = Math.round((x - x0) / cell), j = Math.round((z - z0) / cell);
      if (i < 0 || j < 0 || i >= nx || j >= nz) return false;
      return climb[j * nx + i] === 1;
    },
    nearStand(x, z) {
      const i = Math.round((x - x0) / cell), j = Math.round((z - z0) / cell);
      for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
        const a = i + di, b = j + dj;
        if (a >= 0 && b >= 0 && a < nx && b < nz && climb[b * nx + a]) return true;
      }
      return false;
    },
    at(x, z) {
      const i = Math.round((x - x0) / cell), j = Math.round((z - z0) / cell);
      if (i < 0 || j < 0 || i >= nx || j >= nz) return 0;
      const c = j * nx + i;
      return seen[c] ? ok[c] : 0;
    },
  };
}
