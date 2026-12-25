import * as THREE from "three";

/**
 * 2D Grid A* Path Planner + Line-of-Sight Smoothing + Stuck Detection & Replanning
 *
 * Uses the game's real blocked(x, z, y) and groundY(x, z) functions so the character
 * navigates cleanly around furniture, palm trees, rocks, cliffs, and the cabin exterior
 * without ever teleporting or marching endlessly in place.
 */

const OUTDOOR_BOUNDS = { minX: -12.0, maxX: 12.0, minZ: -12.0, maxZ: 16.5, cell: 0.35 };
const CABIN_BOUNDS = { halfX: 2.6, halfZ: 2.0, cell: 0.16 };

// Stone stairs tread lane (|x| <= 0.62) is smoothly traversable along Z;
// stepping sideways across the stair walls/railings (0.62 < |x| < 1.35 for z in [-4.15, 0.55]) is blocked!
function isOnStairTreads(x, z) {
  return Math.abs(x) <= 0.62 && z >= -4.6 && z <= 0.95;
}
function crossesStairRailing(ax, az, bx, bz) {
  const inZ = (az >= -4.15 && az <= 0.55) || (bz >= -4.15 && bz <= 0.55);
  if (!inZ) return false;
  const aIn = Math.abs(ax) <= 0.65;
  const bIn = Math.abs(bx) <= 0.65;
  return aIn !== bIn;
}

class MinHeap {
  constructor() { this.a = []; }
  push(item) {
    const a = this.a;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p].f <= a[i].f) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    if (a.length === 0) return null;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      const n = a.length;
      while (true) {
        let l = (i << 1) + 1;
        let r = l + 1;
        let s = i;
        if (l < n && a[l].f < a[s].f) s = l;
        if (r < n && a[r].f < a[s].f) s = r;
        if (s === i) break;
        [a[i], a[s]] = [a[s], a[i]];
        i = s;
      }
    }
    return top;
  }
  get size() { return this.a.length; }
}

export function createNavPlanner({ blocked, groundY, cabinOrigin }) {
  let waypoints = [];
  let goal = null;
  let lastProgressPos = new THREE.Vector3();
  let stuckTimer = 0;
  let replanCount = 0;
  let lastFailure = null;
  let penalizedCells = new Set();

  function getGridSpec(insideCabin) {
    if (insideCabin) {
      const minX = cabinOrigin.x - CABIN_BOUNDS.halfX;
      const maxX = cabinOrigin.x + CABIN_BOUNDS.halfX;
      const minZ = cabinOrigin.z - CABIN_BOUNDS.halfZ;
      const maxZ = cabinOrigin.z + CABIN_BOUNDS.halfZ;
      const cell = CABIN_BOUNDS.cell;
      return {
        minX, minZ, cell,
        w: Math.ceil((maxX - minX) / cell) + 1,
        h: Math.ceil((maxZ - minZ) / cell) + 1,
      };
    }
    const { minX, maxX, minZ, maxZ, cell } = OUTDOOR_BOUNDS;
    return {
      minX, minZ, cell,
      w: Math.ceil((maxX - minX) / cell) + 1,
      h: Math.ceil((maxZ - minZ) / cell) + 1,
    };
  }

  function worldToCell(spec, x, z) {
    const ix = Math.max(0, Math.min(spec.w - 1, Math.round((x - spec.minX) / spec.cell)));
    const iz = Math.max(0, Math.min(spec.h - 1, Math.round((z - spec.minZ) / spec.cell)));
    return [ix, iz];
  }

  function cellToWorld(spec, ix, iz) {
    return [spec.minX + ix * spec.cell, spec.minZ + iz * spec.cell];
  }

  function isCellWalkable(spec, ix, iz, insideCabin, heightCache, walkCache) {
    const idx = iz * spec.w + ix;
    if (walkCache[idx] !== -1) return walkCache[idx] === 1;
    const [wx, wz] = cellToWorld(spec, ix, iz);
    const wy = groundY(wx, wz);
    heightCache[idx] = wy;
    const ok = !blocked(wx, wz, wy);
    walkCache[idx] = ok ? 1 : 0;
    return ok;
  }

  function findNearestWalkable(spec, ix0, iz0, insideCabin, heightCache, walkCache, maxRing = 6) {
    if (isCellWalkable(spec, ix0, iz0, insideCabin, heightCache, walkCache)) return [ix0, iz0];
    for (let r = 1; r <= maxRing; r++) {
      let best = null;
      let bestD2 = 1e9;
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const nx = ix0 + dx;
          const nz = iz0 + dz;
          if (nx < 0 || nz < 0 || nx >= spec.w || nz >= spec.h) continue;
          if (isCellWalkable(spec, nx, nz, insideCabin, heightCache, walkCache)) {
            const d2 = dx * dx + dz * dz;
            if (d2 < bestD2) {
              bestD2 = d2;
              best = [nx, nz];
            }
          }
        }
      }
      if (best) return best;
    }
    return null;
  }

  function lineOfSightClear(ax, az, bx, bz, insideCabin) {
    const dist = Math.hypot(bx - ax, bz - az);
    const step = insideCabin ? 0.12 : 0.22;
    const n = Math.max(2, Math.ceil(dist / step));
    let prevY = groundY(ax, az);
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const x = ax + (bx - ax) * t;
      const z = az + (bz - az) * t;
      const y = groundY(x, z);
      if (blocked(x, z, y)) return false;
      const px = ax + (bx - ax) * ((i - 1) / n);
      const pz = az + (bz - az) * ((i - 1) / n);
      if (!insideCabin && crossesStairRailing(px, pz, x, z)) return false;
      if (!insideCabin && Math.abs(y - prevY) > 0.34 && !(isOnStairTreads(px, pz) && isOnStairTreads(x, z))) return false;
      prevY = y;
    }
    return true;
  }

  function smoothPath(rawPts, insideCabin) {
    if (rawPts.length <= 2) return rawPts;
    const out = [rawPts[0]];
    let i = 0;
    while (i < rawPts.length - 1) {
      let far = rawPts.length - 1;
      while (far > i + 1) {
        if (lineOfSightClear(rawPts[i].x, rawPts[i].z, rawPts[far].x, rawPts[far].z, insideCabin)) {
          break;
        }
        far--;
      }
      out.push(rawPts[far]);
      i = far;
    }
    return out;
  }

  function planPath(startPos, targetX, targetZ, insideCabin) {
    lastFailure = null;
    // BUG-QA-2 fix: reject out-of-bounds targets cleanly up front instead of clamping into water
    if (insideCabin) {
      const minX = cabinOrigin.x - CABIN_BOUNDS.halfX;
      const maxX = cabinOrigin.x + CABIN_BOUNDS.halfX;
      const minZ = cabinOrigin.z - CABIN_BOUNDS.halfZ;
      const maxZ = cabinOrigin.z + CABIN_BOUNDS.halfZ;
      if (targetX < minX || targetX > maxX || targetZ < minZ || targetZ > maxZ) {
        lastFailure = "out_of_bounds";
        waypoints = [];
        goal = null;
        return { ok: false, reason: lastFailure };
      }
    } else {
      if (
        targetX < OUTDOOR_BOUNDS.minX ||
        targetX > OUTDOOR_BOUNDS.maxX ||
        targetZ < OUTDOOR_BOUNDS.minZ ||
        targetZ > OUTDOOR_BOUNDS.maxZ
      ) {
        lastFailure = "out_of_bounds";
        waypoints = [];
        goal = null;
        return { ok: false, reason: lastFailure };
      }
      const ty = groundY(targetX, targetZ);
      const onPier = Math.abs(targetX) <= 1.25 && targetZ >= 8.0 && targetZ <= 16.5;
      if (ty < -0.12 && !onPier) {
        lastFailure = "unwalkable_target";
        waypoints = [];
        goal = null;
        return { ok: false, reason: lastFailure };
      }
    }
    // Fast path: direct line-of-sight is already clear
    if (lineOfSightClear(startPos.x, startPos.z, targetX, targetZ, insideCabin)) {
      const y = groundY(targetX, targetZ);
      goal = new THREE.Vector3(targetX, y, targetZ);
      waypoints = [goal.clone()];
      lastProgressPos.copy(startPos);
      stuckTimer = 0;
      return { ok: true, waypoints: waypoints.length, direct: true };
    }

    const spec = getGridSpec(insideCabin);
    const total = spec.w * spec.h;
    const heightCache = new Float32Array(total);
    const walkCache = new Int8Array(total);
    walkCache.fill(-1);

    const [sx0, sz0] = worldToCell(spec, startPos.x, startPos.z);
    const [gx0, gz0] = worldToCell(spec, targetX, targetZ);
    const sCell = findNearestWalkable(spec, sx0, sz0, insideCabin, heightCache, walkCache, 5);
    const gCell = findNearestWalkable(spec, gx0, gz0, insideCabin, heightCache, walkCache, 6);
    if (!sCell || !gCell) {
      lastFailure = !sCell ? "start_blocked" : "goal_unreachable";
      waypoints = [];
      goal = null;
      return { ok: false, reason: lastFailure };
    }

    const startIdx = sCell[1] * spec.w + sCell[0];
    const goalIdx = gCell[1] * spec.w + gCell[0];
    const gScore = new Float32Array(total);
    gScore.fill(1e9);
    const cameFrom = new Int32Array(total);
    cameFrom.fill(-1);
    const closed = new Uint8Array(total);

    gScore[startIdx] = 0;
    const open = new MinHeap();
    open.push({ idx: startIdx, f: Math.hypot(gCell[0] - sCell[0], gCell[1] - sCell[1]) });

    const DIRS = [
      [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
      [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414],
    ];

    let found = false;
    let expanded = 0;
    const maxExpand = insideCabin ? 1500 : 6000;

    while (open.size > 0 && expanded < maxExpand) {
      const cur = open.pop();
      const cIdx = cur.idx;
      if (closed[cIdx]) continue;
      closed[cIdx] = 1;
      expanded++;
      if (cIdx === goalIdx) {
        found = true;
        break;
      }
      const cx = cIdx % spec.w;
      const cz = (cIdx / spec.w) | 0;
      const cy = heightCache[cIdx];
      const [cwx, cwz] = cellToWorld(spec, cx, cz);

      for (const [dx, dz, cost] of DIRS) {
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= spec.w || nz >= spec.h) continue;
        const nIdx = nz * spec.w + nx;
        if (closed[nIdx]) continue;
        if (!isCellWalkable(spec, nx, nz, insideCabin, heightCache, walkCache)) continue;
        // Prevent diagonal corner-cutting through obstacles
        if (dx !== 0 && dz !== 0) {
          if (!isCellWalkable(spec, cx + dx, cz, insideCabin, heightCache, walkCache)) continue;
          if (!isCellWalkable(spec, cx, cz + dz, insideCabin, heightCache, walkCache)) continue;
        }
        const ny = heightCache[nIdx];
        const [nwx, nwz] = cellToWorld(spec, nx, nz);
        // Never step sideways through the stone staircase railings/walls; exit via top or bottom landing!
        if (!insideCabin && crossesStairRailing(cwx, cwz, nwx, nwz)) continue;
        // Guard against steep cliff climbs (matches tryMove 0.62 m limit with margin)
        const dy = Math.abs(ny - cy);
        if (!insideCabin && dy > 0.36 && !(isOnStairTreads(cwx, cwz) && isOnStairTreads(nwx, nwz))) {
          continue;
        }
        const penalty = penalizedCells.has(nIdx) ? 6.0 : 0;
        const ng = gScore[cIdx] + cost + penalty + dy * 0.6;
        if (ng < gScore[nIdx]) {
          gScore[nIdx] = ng;
          cameFrom[nIdx] = cIdx;
          const h = Math.hypot(gCell[0] - nx, gCell[1] - nz);
          open.push({ idx: nIdx, f: ng + h });
        }
      }
    }

    if (!found) {
      lastFailure = "no_path_found";
      waypoints = [];
      goal = null;
      return { ok: false, reason: lastFailure };
    }

    // Reconstruct path
    const raw = [];
    let cur = goalIdx;
    while (cur !== -1) {
      const ix = cur % spec.w;
      const iz = (cur / spec.w) | 0;
      const [wx, wz] = cellToWorld(spec, ix, iz);
      raw.push(new THREE.Vector3(wx, heightCache[cur], wz));
      cur = cameFrom[cur];
    }
    raw.reverse();
    // Replace final point with exact target if it's walkable
    const exactY = groundY(targetX, targetZ);
    if (!blocked(targetX, targetZ, exactY)) {
      raw[raw.length - 1] = new THREE.Vector3(targetX, exactY, targetZ);
    }

    const smoothed = smoothPath(raw, insideCabin);
    // Drop start point since we're already there
    if (smoothed.length > 1) smoothed.shift();
    waypoints = smoothed;
    goal = waypoints[waypoints.length - 1].clone();
    lastProgressPos.copy(startPos);
    stuckTimer = 0;
    return { ok: true, waypoints: waypoints.length, direct: false };
  }

  function setTarget(startPos, targetX, targetZ, insideCabin) {
    replanCount = 0;
    penalizedCells.clear();
    return planPath(startPos, targetX, targetZ, insideCabin);
  }

  function clear() {
    waypoints = [];
    goal = null;
    stuckTimer = 0;
    replanCount = 0;
    penalizedCells.clear();
  }

  /**
   * Returns { moving, dirX, dirZ, arrived, aborted }
   */
  function step(boyPos, dt, insideCabin) {
    if (!goal || waypoints.length === 0) {
      return { moving: false, dirX: 0, dirZ: 0, arrived: false, aborted: false };
    }

    // Pop reached intermediate waypoints
    while (waypoints.length > 1) {
      const wp = waypoints[0];
      if (Math.hypot(wp.x - boyPos.x, wp.z - boyPos.z) < (insideCabin ? 0.22 : 0.34)) {
        waypoints.shift();
      } else {
        break;
      }
    }

    const cur = waypoints[0];
    const dx = cur.x - boyPos.x;
    const dz = cur.z - boyPos.z;
    const dist = Math.hypot(dx, dz);
    const finalTol = insideCabin ? 0.16 : 0.20;
    if (waypoints.length === 1 && dist < finalTol) {
      clear();
      return { moving: false, dirX: 0, dirZ: 0, arrived: true, aborted: false };
    }

    // Stuck detection over 1.2 s sliding window
    stuckTimer += Math.min(0.1, Math.max(0, dt));
    if (stuckTimer >= 1.2) {
      const moved = Math.hypot(boyPos.x - lastProgressPos.x, boyPos.z - lastProgressPos.z);
      lastProgressPos.copy(boyPos);
      stuckTimer = 0;
      if (moved < 0.08) {
        if (replanCount < 2) {
          replanCount++;
          const spec = getGridSpec(insideCabin);
          const aheadX = boyPos.x + (dx / Math.max(1e-4, dist)) * spec.cell;
          const aheadZ = boyPos.z + (dz / Math.max(1e-4, dist)) * spec.cell;
          const [ax, az] = worldToCell(spec, aheadX, aheadZ);
          penalizedCells.add(az * spec.w + ax);
          const replanned = planPath(boyPos, goal.x, goal.z, insideCabin);
          if (!replanned.ok) {
            clear();
            lastFailure = "stuck_replan_failed";
            return { moving: false, dirX: 0, dirZ: 0, arrived: false, aborted: true };
          }
        } else {
          clear();
          lastFailure = "stuck_aborted";
          return { moving: false, dirX: 0, dirZ: 0, arrived: false, aborted: true };
        }
      }
    }

    const wpNow = waypoints[0];
    const vx = wpNow.x - boyPos.x;
    const vz = wpNow.z - boyPos.z;
    const vLen = Math.hypot(vx, vz);
    if (vLen < 1e-4) {
      return { moving: false, dirX: 0, dirZ: 0, arrived: false, aborted: false };
    }
    return { moving: true, dirX: vx / vLen, dirZ: vz / vLen, arrived: false, aborted: false };
  }

  return {
    setTarget,
    clear,
    step,
    hasTarget: () => Boolean(goal && waypoints.length > 0),
    getDiagnostics: () => ({
      active: Boolean(goal && waypoints.length > 0),
      remainingWaypoints: waypoints.length,
      replanCount,
      lastFailure,
    }),
  };
}
