import * as THREE from "three";
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from "three-mesh-bvh";
import { CABIN_INTERIOR_ORIGIN } from "../cabinInterior.js";
import { ERGONOMIC_STANDARDS, CABIN_LAYOUT } from "../worldScaleConfig.js";
import { PROXY_IDS } from "./bodyProxies.js";

if (!THREE.BufferGeometry.prototype.computeBoundsTree) {
  THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
  THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;
}

const _origMeshRaycast = THREE.Mesh.prototype.raycast;
let _bvhEnabled = true;
THREE.Mesh.prototype.raycast = function bvhAwareRaycast(raycaster, intersects) {
  if (_bvhEnabled && this.geometry?.boundsTree) {
    return acceleratedRaycast.call(this, raycaster, intersects);
  }
  return _origMeshRaycast.call(this, raycaster, intersects);
};

/**
 * Unified rigid + soft surface contact world with three-mesh-bvh acceleration (DEF-004).
 * Builds MeshBVH boundsTrees on static terrain, pier, stone steps, cabin structure,
 * and furniture meshes so ground, wall, furniture, and camera raycasts stay < 1 ms/frame.
 */

const CONTACT_EPS_M = 0.008;
const FIXED_DT = 1 / 60;
const MAX_STEPS = 4;
const MAX_FRAME_DT = 0.1;
const _origin = new THREE.Vector3();
const _down = new THREE.Vector3(0, -1, 0);
const _ray = new THREE.Raycaster();
const _segRay = new THREE.Raycaster();
const _n = new THREE.Vector3();
const _push = new THREE.Vector3();

function classifyGap(signedGapM) {
  if (signedGapM > CONTACT_EPS_M) return "floating";
  if (signedGapM < -CONTACT_EPS_M) return "penetrating";
  return "contact";
}

function hitNormal(hit) {
  if (hit.face) {
    _n.copy(hit.face.normal).transformDirection(hit.object.matrixWorld).normalize();
    return _n.clone();
  }
  return new THREE.Vector3(0, 1, 0);
}

const _raycastPerf = { enabled: true, ms: 0, calls: 0 };

function raycastY(roots, x, z, fromY, skip) {
  const t0 = _raycastPerf.enabled ? performance.now() : 0;
  _origin.set(x, fromY, z);
  _ray.set(_origin, _down);
  _ray.near = 0;
  _ray.far = 48;
  _ray.firstHitOnly = !skip;
  const hits = _ray.intersectObjects(roots, true);
  if (_raycastPerf.enabled) {
    _raycastPerf.ms += performance.now() - t0;
    _raycastPerf.calls += 1;
  }
  for (const hit of hits) {
    if (!hit.object.isMesh || !hit.object.visible) continue;
    if (skip && skip(hit.object)) continue;
    return {
      y: hit.point.y,
      normal: hitNormal(hit),
      point: hit.point.clone(),
      object: hit.object,
    };
  }
  return null;
}

function buildBvhOnRoots(roots) {
  const t0 = performance.now();
  let meshCount = 0;
  let triangleCount = 0;
  const seen = new Set();
  for (const root of roots) {
    if (!root) continue;
    root.traverse((obj) => {
      if (!obj.isMesh || obj.isSkinnedMesh) return;
      const geo = obj.geometry;
      if (!geo || seen.has(geo)) return;
      seen.add(geo);
      const pos = geo.attributes?.position;
      if (!pos || pos.count < 3) return;
      if (!geo.boundsTree) {
        try {
          geo.computeBoundsTree();
        } catch {
          return;
        }
      }
      if (geo.boundsTree) {
        meshCount += 1;
        triangleCount += geo.index ? Math.floor(geo.index.count / 3) : Math.floor(pos.count / 3);
      }
    });
  }
  return {
    meshCount,
    triangleCount,
    buildMs: +(performance.now() - t0).toFixed(2),
  };
}

function pushOutObb(x, z, cx, cz, yaw, hx, hz, radius) {
  const dx = x - cx;
  const dz = z - cz;
  const c = Math.cos(-yaw);
  const s = Math.sin(-yaw);
  let lx = dx * c - dz * s;
  let lz = dx * s + dz * c;
  const px = hx + radius;
  const pz = hz + radius;
  if (Math.abs(lx) >= px || Math.abs(lz) >= pz) return null;
  const ox = px - Math.abs(lx);
  const oz = pz - Math.abs(lz);
  if (ox < oz) lx += Math.sign(lx || 1) * ox;
  else lz += Math.sign(lz || 1) * oz;
  const wc = Math.cos(yaw);
  const ws = Math.sin(yaw);
  return {
    x: cx + lx * wc - lz * ws,
    z: cz + lx * ws + lz * wc,
  };
}

export function createContactWorld(ctx) {
  const {
    walkMap,
    modularIsland,
    cabinInterior,
    getRoamState,
  } = ctx;

  let contactShadowsEnabled = true;
  const shadowListeners = new Set();
  const surfaces = [];
  const terrainCache = new Map();

  function addRigidRaycast(id, roots, extra = {}) {
    surfaces.push({
      id,
      kind: "static_rigid",
      stiffness: extra.stiffness ?? 1,
      sampleSurface(x, z, refY = 4) {
        const hit = raycastY(roots, x, z, refY, extra.skip);
        if (!hit) return null;
        return {
          y: hit.y,
          normal: hit.normal,
          stiffness: extra.stiffness ?? 1,
          surfaceId: id,
          kind: "static_rigid",
        };
      },
    });
  }

  function addSoftRaycast(id, roots, stiffness, accept) {
    surfaces.push({
      id,
      kind: "soft_surface",
      stiffness,
      sampleSurface(x, z, refY = 4) {
        const hit = raycastY(roots, x, z, refY, (obj) => (accept ? !accept(obj) : false));
        if (!hit) return null;
        return {
          y: hit.y,
          normal: hit.normal,
          stiffness,
          surfaceId: id,
          kind: "soft_surface",
        };
      },
    });
  }

  function terrainRoots() {
    const roots = [];
    if (modularIsland?.islandBase) roots.push(modularIsland.islandBase);
    if (modularIsland?.pier) roots.push(modularIsland.pier);
    if (modularIsland?.stoneSteps) roots.push(modularIsland.stoneSteps);
    return roots;
  }

  function furnitureRoots() {
    const roots = [];
    if (modularIsland?.bench) roots.push(modularIsland.bench);
    if (modularIsland?.campfireLog) roots.push(modularIsland.campfireLog);
    if (modularIsland?.loungeChair) roots.push(modularIsland.loungeChair);
    if (cabinInterior?.group?.visible) roots.push(cabinInterior.group);
    return roots;
  }

  function getCameraObstacleRoots(insideCabin) {
    const roots = [];
    if (insideCabin) {
      if (cabinInterior?.group) roots.push(cabinInterior.group);
      return roots;
    }
    if (modularIsland?.islandBase) roots.push(modularIsland.islandBase);
    if (modularIsland?.pier) roots.push(modularIsland.pier);
    if (modularIsland?.stoneSteps) roots.push(modularIsland.stoneSteps);
    if (modularIsland?.cabin) roots.push(modularIsland.cabin);
    if (modularIsland?.lighthouse) roots.push(modularIsland.lighthouse);
    if (modularIsland?.bench) roots.push(modularIsland.bench);
    if (modularIsland?.campfireLog) roots.push(modularIsland.campfireLog);
    if (modularIsland?.loungeChair) roots.push(modularIsland.loungeChair);
    return roots;
  }

  // Build BVH trees up front on all static terrain, cabin, and furniture meshes
  const bvhRoots = [
    modularIsland?.islandBase,
    modularIsland?.pier,
    modularIsland?.stoneSteps,
    modularIsland?.cabin,
    modularIsland?.lighthouse,
    modularIsland?.bench,
    modularIsland?.campfireLog,
    modularIsland?.loungeChair,
    cabinInterior?.group,
  ].filter(Boolean);
  const bvhStats = buildBvhOnRoots(bvhRoots);

  function raycastSegment(origin, direction, maxDist, roots, skip = null) {
    const t0 = _raycastPerf.enabled ? performance.now() : 0;
    _segRay.set(origin, direction);
    _segRay.near = 0.02;
    _segRay.far = maxDist;
    _segRay.firstHitOnly = !skip;
    const hits = _segRay.intersectObjects(roots, true);
    if (_raycastPerf.enabled) {
      _raycastPerf.ms += performance.now() - t0;
      _raycastPerf.calls += 1;
    }
    for (const hit of hits) {
      if (!hit.object.isMesh || !hit.object.visible) continue;
      if (skip && skip(hit.object)) continue;
      return {
        distance: hit.distance,
        point: hit.point.clone(),
        normal: hitNormal(hit),
        object: hit.object,
      };
    }
    return null;
  }

  function classifyTerrainHit(hit, x, z) {
    const ny = hit.normal.y;
    const onPier = Boolean(modularIsland?.pier) && hit.y > 0.20 && Math.abs(x) < 1.35 && z > 8.2;
    if (onPier) return { surfaceId: "pier", feature: "deck" };
    if (ny < 0.48) return { surfaceId: "stairs", feature: "riser" };
    if (hit.y > 0.85) {
      const neighbor = raycastY(terrainRoots(), x, z + 0.14, Math.max(hit.y + 1.8, 14), null);
      const rise = neighbor ? Math.abs(neighbor.y - hit.y) : 0;
      if (rise > 0.07 || ny < 0.92) return { surfaceId: "stairs", feature: "tread" };
    }
    return { surfaceId: "island_terrain", feature: "ground" };
  }

  function sampleTerrainMesh(x, z, refY = 14) {
    const castY = Math.max(refY, 14);
    const key = castY === 14 ? `${Math.round(x * 1000)},${Math.round(z * 1000)}` : null;
    if (key && terrainCache.has(key)) {
      const c = terrainCache.get(key);
      return c ? { ...c, normal: c.normal.clone() } : null;
    }
    let hit = raycastY(terrainRoots(), x, z, castY, null);
    // Span narrow pier plank seams so a shoe sole does not dip into a groove
    if (modularIsland?.pier && Math.abs(x) < 1.45 && z > 8.2 && z < 15.8) {
      const offsets = [[0, 0.04], [0, -0.04]];
      if (!hit || hit.y < 0.35) offsets.push([0.04, 0], [-0.04, 0]);
      for (const [ox, oz] of offsets) {
        const probe = raycastY(terrainRoots(), x + ox, z + oz, castY, null);
        if (probe && probe.y > 0.35 && (!hit || probe.y > hit.y)) hit = probe;
      }
    }
    let out;
    if (!hit) {
      const y = walkMap?.sample(x, z);
      if (y == null || y < -1.4) {
        out = null;
      } else {
        out = {
          y,
          normal: new THREE.Vector3(0, 1, 0),
          stiffness: 1,
          surfaceId: "island_terrain",
          feature: "heightmap_fallback",
          kind: "static_rigid",
          source: "walkmap",
        };
      }
    } else {
      const cls = classifyTerrainHit(hit, x, z);
      out = {
        y: hit.y,
        normal: hit.normal,
        stiffness: 1,
        surfaceId: cls.surfaceId,
        feature: cls.feature,
        kind: "static_rigid",
        source: "mesh",
      };
    }
    if (key) {
      if (terrainCache.size > 4096) terrainCache.clear();
      terrainCache.set(key, out ? { ...out, normal: out.normal.clone() } : null);
    }
    return out;
  }

  // --- static rigid ---
  surfaces.push({
    id: "island_terrain",
    kind: "static_rigid",
    stiffness: 1,
    sampleSurface(x, z, refY = 14) {
      return sampleTerrainMesh(x, z, refY);
    },
  });

  if (modularIsland?.bench) {
    addRigidRaycast("bench", [modularIsland.bench], { stiffness: 1 });
  }
  if (modularIsland?.campfireLog) {
    addRigidRaycast("campfire_log", [modularIsland.campfireLog], { stiffness: 1 });
  }
  if (modularIsland?.loungeChair) {
    addRigidRaycast("lounge_frame", [modularIsland.loungeChair], {
      stiffness: 1,
      skip: (obj) => obj.userData.softSling || obj.name === "lounge_canvas_probe",
    });
    addSoftRaycast("lounge_canvas", [modularIsland.loungeChair], 0.28, (obj) => obj.name === "lounge_canvas_probe");
  }
  if (cabinInterior?.group) {
    const floorMesh = cabinInterior.group.getObjectByName("cabin_floor");
    addRigidRaycast("cabin_floor", floorMesh ? [floorMesh] : [cabinInterior.group], { stiffness: 1 });
    addRigidRaycast("cabin_table", [cabinInterior.group], {
      stiffness: 1,
      skip: (obj) => obj.name !== "cabin_table",
    });
    addRigidRaycast("cabin_chair", [cabinInterior.group], {
      stiffness: 1,
      skip: (obj) => obj.name !== "cabin_chair_seat" && obj.name !== "cabin_chair_back",
    });
    addSoftRaycast("cabin_mattress", [cabinInterior.group], 0.34, (obj) => obj.name === "bed_mattress_probe");
    addSoftRaycast("cabin_quilt", [cabinInterior.group], 0.18, (obj) => obj.name === "bed_quilt_probe");
    addSoftRaycast("cabin_pillow", [cabinInterior.group], 0.22, (obj) => obj.name === "bed_pillow_probe");
  }

  const surfaceById = Object.fromEntries(surfaces.map((s) => [s.id, s]));

  function defaultSurfaceIds() {
    const st = getRoamState?.() || {};
    if (st.insideCabin) {
      if (st.pose === "lie" || st.facility === "bed") {
        return ["cabin_pillow", "cabin_quilt", "cabin_mattress", "cabin_floor"];
      }
      if (st.facility === "chair" || st.pose === "sit") {
        return ["cabin_chair", "cabin_floor"];
      }
      return ["cabin_floor"];
    }
    if (st.pose === "sit" && st.facility === "bench") return ["bench", "island_terrain"];
    if (st.pose === "warm") return ["campfire_log", "island_terrain"];
    if (st.pose === "lounge") return ["lounge_canvas", "lounge_frame", "island_terrain"];
    return ["island_terrain"];
  }

  function querySupportAt(x, z, refY = 4, surfaceFilter = null) {
    const ids = surfaceFilter
      ? (Array.isArray(surfaceFilter) ? surfaceFilter : [surfaceFilter])
      : defaultSurfaceIds();
    let best = null;
    for (const id of ids) {
      const surf = surfaceById[id] || (id === "pier" || id === "stairs" ? surfaceById.island_terrain : null);
      if (!surf) continue;
      const sample = surf.sampleSurface(x, z, refY);
      if (!sample) continue;
      if (!best || sample.y > best.y) best = sample;
    }
    return best;
  }

  function surfacesForPart(part) {
    const st = getRoamState?.() || {};
    const sitting = st.pose === "sit" || st.pose === "warm";
    if (sitting && st.insideCabin && st.facility === "chair") {
      if (part === "footL" || part === "footR" || part === "calfL" || part === "calfR") return ["cabin_floor"];
      return ["cabin_chair", "cabin_floor"];
    }
    if (sitting && st.facility === "bench") {
      if (part === "footL" || part === "footR" || part === "calfL" || part === "calfR") return ["island_terrain"];
      return ["bench", "island_terrain"];
    }
    return defaultSurfaceIds();
  }

  function sampleSeat(x, z, surfaceId) {
    const fromY = surfaceId === "cabin_chair" ? 52 : 4;
    const sample = querySupportAt(x, z, fromY, [surfaceId]);
    if (!sample) return null;
    if (sample.normal.y < 0.55) {
      const lower = querySupportAt(x, z, sample.y - 0.04, [surfaceId]);
      return lower || sample;
    }
    return sample;
  }

  function evaluateBodyContacts(proxies, targetSurfaceIds = null) {
    const rows = [];
    for (const part of PROXY_IDS) {
      const proxy = proxies[part];
      if (!proxy) continue;
      const ids = targetSurfaceIds || surfacesForPart(part);
      const support = querySupportAt(proxy.bottom.x, proxy.bottom.z, proxy.center.y + 1.6, ids);
      const surfaceY = support ? support.y : null;
      const signedGapM = surfaceY == null ? null : proxy.bottomY - surfaceY;
      rows.push({
        part,
        center: proxy.center.toArray(),
        bottomY: proxy.bottomY,
        surfaceY,
        signedGapMm: signedGapM == null ? null : signedGapM * 1000,
        normal: support ? support.normal.toArray() : [0, 1, 0],
        surfaceId: support?.surfaceId || null,
        kind: support?.kind || null,
        weight: proxy.weight,
        state: signedGapM == null ? "floating" : classifyGap(signedGapM),
      });
    }
    return rows;
  }

  function rigidObstacles(insideCabin) {
    const S = ERGONOMIC_STANDARDS;
    if (insideCabin) {
      const o = CABIN_INTERIOR_ORIGIN;
      const L = CABIN_LAYOUT;
      const hw = L.halfW;
      const hd = L.halfD;
      const doorHalf = S.cabin.doorClearWidthM * 0.5 + 0.04;
      const ceilY = o.y + L.floorTopY + S.cabin.interiorCeilingHeightM;
      return [
        { type: "aabb", id: "cabin_wall_n", minX: o.x - hw, maxX: o.x + hw, minZ: o.z - hd, maxZ: o.z - hd + 0.20, minY: o.y, maxY: ceilY },
        { type: "aabb", id: "cabin_wall_sL", minX: o.x - hw, maxX: o.x - doorHalf, minZ: o.z + hd - 0.20, maxZ: o.z + hd, minY: o.y, maxY: ceilY },
        { type: "aabb", id: "cabin_wall_sR", minX: o.x + doorHalf, maxX: o.x + hw, minZ: o.z + hd - 0.20, maxZ: o.z + hd, minY: o.y, maxY: ceilY },
        { type: "aabb", id: "cabin_wall_w", minX: o.x - hw, maxX: o.x - hw + 0.20, minZ: o.z - hd, maxZ: o.z + hd, minY: o.y, maxY: ceilY },
        { type: "aabb", id: "cabin_wall_e", minX: o.x + hw - 0.20, maxX: o.x + hw, minZ: o.z - hd, maxZ: o.z + hd, minY: o.y, maxY: ceilY },
        {
          type: "aabb", id: "bed_frame",
          minX: o.x + L.bedCenter.x - S.bed.frameWidthM * 0.5,
          maxX: o.x + L.bedCenter.x + S.bed.frameWidthM * 0.5,
          minZ: o.z + L.bedCenter.z - S.bed.frameLengthM * 0.5,
          maxZ: o.z + L.bedCenter.z + S.bed.frameLengthM * 0.5,
          minY: o.y, maxY: o.y + L.floorTopY + S.bed.mattressTopHeightM,
        },
        {
          type: "aabb", id: "table",
          minX: o.x + L.tableCenter.x - S.table.widthM * 0.5,
          maxX: o.x + L.tableCenter.x + S.table.widthM * 0.5,
          minZ: o.z + L.tableCenter.z - S.table.depthM * 0.5,
          maxZ: o.z + L.tableCenter.z + S.table.depthM * 0.5,
          minY: o.y, maxY: o.y + L.floorTopY + S.table.topHeightM,
        },
        {
          type: "aabb", id: "chair",
          minX: o.x + L.chairCenter.x - S.chair.seatWidthM * 0.5,
          maxX: o.x + L.chairCenter.x + S.chair.seatWidthM * 0.5,
          minZ: o.z + L.chairCenter.z - S.chair.seatDepthM * 0.5,
          maxZ: o.z + L.chairCenter.z + S.chair.seatDepthM * 0.5,
          minY: o.y, maxY: o.y + L.floorTopY + S.chair.backrestTopHeightM,
        },
        {
          type: "aabb", id: "shelf",
          minX: o.x + L.shelfCenter.x - S.cabin.shelfDepthM * 0.5,
          maxX: o.x + L.shelfCenter.x + S.cabin.shelfDepthM * 0.5,
          minZ: o.z + L.shelfCenter.z - S.cabin.shelfWidthM * 0.5,
          maxZ: o.z + L.shelfCenter.z + S.cabin.shelfWidthM * 0.5,
          minY: o.y, maxY: o.y + L.floorTopY + S.cabin.shelfHeightM,
        },
        {
          type: "aabb", id: "hearth",
          minX: o.x + L.hearthCenter.x - S.cabin.hearthPadWidthM * 0.5,
          maxX: o.x + L.hearthCenter.x + S.cabin.hearthPadWidthM * 0.5,
          minZ: o.z + L.hearthCenter.z - S.cabin.fireplaceDepthM * 0.5,
          maxZ: o.z + L.hearthCenter.z + S.cabin.hearthPadDepthM - S.cabin.fireplaceDepthM * 0.5,
          minY: o.y, maxY: o.y + L.floorTopY + S.cabin.hearthHeightM,
        },
      ];
    }
    return [
      { type: "obb", id: "cabin_ext", cx: 6.0, cz: 1.0, yaw: -0.38, hx: S.cabin.exteriorObbHalfX, hz: S.cabin.exteriorObbHalfZ },
      { type: "circle", id: "lighthouse", cx: -2.0, cz: -8.0, r: 2.35 },
      { type: "circle", id: "campfire_stones", cx: -4.2, cz: 7.0, r: S.campfire.collisionRadiusM },
      { type: "obb", id: "campfire_log", cx: -6.1, cz: 5.75, yaw: 0.58, hx: S.campfire.logObbHalfX, hz: S.campfire.logObbHalfZ },
      { type: "obb", id: "lounge_frame", cx: 5.4, cz: 6.9, yaw: -0.28, hx: S.loungeChair.obbHalfX, hz: S.loungeChair.obbHalfZ },
      { type: "obb", id: "bench", cx: 2.75, cz: 7.55, yaw: -0.18, hx: S.bench.obbHalfX, hz: S.bench.obbHalfZ },
    ];
  }

  function proxyHitsObstacle(proxy, obs) {
    const y = proxy.center.y;
    if (obs.type === "aabb") {
      if (y + proxy.radius < obs.minY || y - proxy.radius > obs.maxY) return null;
      const cx = THREE.MathUtils.clamp(proxy.center.x, obs.minX, obs.maxX);
      const cz = THREE.MathUtils.clamp(proxy.center.z, obs.minZ, obs.maxZ);
      const dx = proxy.center.x - cx;
      const dz = proxy.center.z - cz;
      const dist = Math.hypot(dx, dz);
      const inside = proxy.center.x > obs.minX && proxy.center.x < obs.maxX && proxy.center.z > obs.minZ && proxy.center.z < obs.maxZ;
      if (!inside && dist >= proxy.radius) return null;
      if (inside) {
        const left = proxy.center.x - obs.minX;
        const right = obs.maxX - proxy.center.x;
        const near = proxy.center.z - obs.minZ;
        const far = obs.maxZ - proxy.center.z;
        const m = Math.min(left, right, near, far);
        if (m === left) return { x: obs.minX - proxy.radius, z: proxy.center.z };
        if (m === right) return { x: obs.maxX + proxy.radius, z: proxy.center.z };
        if (m === near) return { x: proxy.center.x, z: obs.minZ - proxy.radius };
        return { x: proxy.center.x, z: obs.maxZ + proxy.radius };
      }
      const push = (proxy.radius - dist) / Math.max(dist, 1e-5);
      return { x: proxy.center.x + dx * push, z: proxy.center.z + dz * push };
    }
    if (obs.type === "circle") {
      const dx = proxy.center.x - obs.cx;
      const dz = proxy.center.z - obs.cz;
      const dist = Math.hypot(dx, dz);
      const need = obs.r + proxy.radius;
      if (dist >= need) return null;
      const s = need / Math.max(dist, 1e-5);
      return { x: obs.cx + dx * s, z: obs.cz + dz * s };
    }
    return pushOutObb(proxy.center.x, proxy.center.z, obs.cx, obs.cz, obs.yaw, obs.hx, obs.hz, proxy.radius);
  }

  function solveWalkPushOut(proxies, insideCabin) {
    const obstacles = rigidObstacles(insideCabin);
    const checkParts = ["pelvis", "torso", "head"];
    _push.set(0, 0, 0);
    let hits = 0;
    for (const obs of obstacles) {
      for (const id of checkParts) {
        const p = proxies[id];
        if (!p) continue;
        const resolved = proxyHitsObstacle(p, obs);
        if (!resolved) continue;
        const dx = resolved.x - p.center.x;
        const dz = resolved.z - p.center.z;
        if (Math.abs(dx) > Math.abs(_push.x)) _push.x = dx;
        if (Math.abs(dz) > Math.abs(_push.z)) _push.z = dz;
        hits += 1;
      }
    }
    return { x: _push.x, z: _push.z, hits };
  }

  function queryFootContacts(proxies) {
    const st = getRoamState?.() || {};
    const out = {};
    for (const id of ["footL", "footR"]) {
      const p = proxies[id];
      if (!p) continue;
      const support = st.insideCabin
        ? querySupportAt(p.bottom.x, p.bottom.z, p.center.y + 0.5, defaultSurfaceIds())
        : sampleTerrainMesh(p.bottom.x, p.bottom.z, Math.max(p.center.y + 1.2, 14));
      const gapMm = support ? (p.bottomY - support.y) * 1000 : null;
      out[id] = {
        bottomY: p.bottomY,
        surfaceY: support?.y ?? null,
        signedGapMm: gapMm,
        surfaceId: support?.surfaceId ?? null,
        feature: support?.feature ?? null,
        source: support?.source ?? null,
        state: gapMm == null ? "floating" : classifyGap(gapMm / 1000),
      };
    }
    return out;
  }

  function querySoleContacts(anchors) {
    if (!anchors) return [];
    const st = getRoamState?.() || {};
    const rows = [];
    for (const key of ["heelL", "ballL", "toeL", "heelR", "ballR", "toeR"]) {
      const p = anchors[key];
      if (!p) continue;
      let support = null;
      if (st.insideCabin) {
        support = querySupportAt(p.x, p.z, p.y + 0.5, defaultSurfaceIds());
      } else {
        support = sampleTerrainMesh(p.x, p.z, Math.max(p.y + 1.2, 14));
      }
      const gapMm = support ? (p.y - support.y) * 1000 : null;
      rows.push({
        anchor: key,
        virtual: true,
        note: "Virtual sole anchor, not a toe bone",
        y: p.y,
        surfaceY: support?.y ?? null,
        signedGapMm: gapMm,
        surfaceId: support?.surfaceId ?? null,
        feature: support?.feature ?? null,
        source: support?.source ?? null,
        state: gapMm == null ? "floating" : classifyGap(gapMm / 1000),
      });
    }
    return rows;
  }

  function detectStairs(x, z, refY = 14) {
    const sample = sampleTerrainMesh(x, z, refY);
    if (!sample) return null;
    return {
      x,
      z,
      y: sample.y,
      surfaceId: sample.surfaceId,
      feature: sample.feature,
      normal: sample.normal.toArray ? sample.normal.toArray() : sample.normal,
      source: sample.source,
    };
  }

  let accum = 0;
  const smoothPush = { x: 0, z: 0 };
  let lastStep = { x: 0, z: 0, hits: 0, steps: 0, dt: FIXED_DT };

  function step(dt, stepCtx) {
    accum += Math.min(Math.max(dt, 0), MAX_FRAME_DT);
    let steps = 0;
    let raw = { x: 0, z: 0, hits: 0 };
    while (accum >= FIXED_DT && steps < MAX_STEPS) {
      if (stepCtx?.locomoting && stepCtx.proxies) {
        raw = solveWalkPushOut(stepCtx.proxies, Boolean(stepCtx.insideCabin));
        const a = 1 - Math.exp(-16 * FIXED_DT);
        smoothPush.x += (raw.x - smoothPush.x) * a;
        smoothPush.z += (raw.z - smoothPush.z) * a;
      } else {
        smoothPush.x *= 0.35;
        smoothPush.z *= 0.35;
      }
      accum -= FIXED_DT;
      steps += 1;
    }
    if (steps >= MAX_STEPS) accum = 0;
    lastStep = {
      x: smoothPush.x,
      z: smoothPush.z,
      hits: raw.hits,
      steps,
      dt: FIXED_DT,
      accum,
    };
    return lastStep;
  }

  function sampleSurface(surfaceId, x, z, refY = 4) {
    const surf = surfaceById[surfaceId];
    return surf ? surf.sampleSurface(x, z, refY) : null;
  }

  function setContactShadows(on) {
    contactShadowsEnabled = Boolean(on);
    for (const fn of shadowListeners) fn(contactShadowsEnabled);
  }

  function onContactShadowChange(fn) {
    shadowListeners.add(fn);
    fn(contactShadowsEnabled);
    return () => shadowListeners.delete(fn);
  }

  return {
    surfaces,
    surfaceById,
    querySupportAt,
    sampleSeat,
    evaluateBodyContacts,
    sampleSurface,
    sampleTerrainMesh,
    raycastSegment,
    getCameraObstacleRoots,
    queryFootContacts,
    querySoleContacts,
    detectStairs,
    solveWalkPushOut,
    getRigidObstacles: rigidObstacles,
    step,
    defaultSurfaceIds,
    setContactShadows,
    getContactShadows: () => contactShadowsEnabled,
    onContactShadowChange,
    listSurfaceIds: () => surfaces.map((s) => s.id),
    getFixedDt: () => FIXED_DT,
    getLastStep: () => lastStep,
    getBvhStats: () => ({ ...bvhStats, enabled: _bvhEnabled }),
    setBvhEnabled: (on) => { _bvhEnabled = Boolean(on); },
    resetRaycastPerf: () => { _raycastPerf.ms = 0; _raycastPerf.calls = 0; },
    getRaycastPerf: () => ({
      calls: _raycastPerf.calls,
      totalMs: +_raycastPerf.ms.toFixed(3),
      avgMsPerCall: _raycastPerf.calls > 0 ? +(_raycastPerf.ms / _raycastPerf.calls).toFixed(5) : 0,
      bvhEnabled: _bvhEnabled,
    }),
  };
}
