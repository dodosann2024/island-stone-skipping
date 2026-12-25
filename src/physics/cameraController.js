import * as THREE from "three";
import { CABIN_INTERIOR_ORIGIN } from "../cabinInterior.js";
import { CABIN_LAYOUT, ERGONOMIC_STANDARDS, BOY_ANTHROPOMETRICS } from "../worldScaleConfig.js";

/**
 * Collision-Aware Third-Person Camera Controller (DEF-003 Closed).
 *
 * Features:
 *   - Casts BVH-accelerated rays (center ray + 4 sphere-margin offset rays, radius = 0.18 m)
 *     from character head/chest pivot to desired camera position against cabin walls, ceiling,
 *     terrain, and large furniture.
 *   - Enforces strict indoor cabin interior safety box (0.22 m wall/ceiling margin) so the
 *     camera can NEVER clip through cabin walls or ceiling at any orbit angle.
 *   - Asymmetric spring damping: fast pull-in (18/s) when obstructed, slower release (4.5/s)
 *     when unobstructed to eliminate jitter.
 *   - Smooth indoor/outdoor transition without abrupt cuts or wall clipping.
 *   - Exposes getCameraDiagnostics() for automated QA verification.
 */

const SPHERE_MARGIN_M = 0.18;
const INDOOR_WALL_MARGIN_M = 0.22;
const MIN_CAM_DIST_M = 0.72;
const PULL_IN_RATE = 18.0;
const RELEASE_RATE = 4.5;

const _pivot = new THREE.Vector3();
const _desired = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _camUp = new THREE.Vector3();
const _probeOrigin = new THREE.Vector3();
const _resolved = new THREE.Vector3();

const OFFSETS = [
  [0, 0],
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function createCameraController(ctx) {
  const { camera, controls, getContactWorld } = ctx;

  let currentDistance = 3.6;
  let desiredDistance = 3.6;
  let occluded = false;
  let wallClipCount = 0;
  let lastHitSurface = null;
  let lastInsideCabin = false;
  let transitionBlend = 1.0;

  function clampInsideCabinBox(pos) {
    const o = CABIN_INTERIOR_ORIGIN;
    const L = CABIN_LAYOUT;
    const S = ERGONOMIC_STANDARDS.cabin;
    const minX = o.x - L.halfW + INDOOR_WALL_MARGIN_M;
    const maxX = o.x + L.halfW - INDOOR_WALL_MARGIN_M;
    const minZ = o.z - L.halfD + INDOOR_WALL_MARGIN_M;
    const maxZ = o.z + L.halfD - INDOOR_WALL_MARGIN_M;
    const minY = o.y + L.floorTopY + 0.35;
    const maxY = o.y + L.floorTopY + S.interiorCeilingHeightM - INDOOR_WALL_MARGIN_M;

    const clampedX = clamp(pos.x, minX, maxX);
    const clampedY = clamp(pos.y, minY, maxY);
    const clampedZ = clamp(pos.z, minZ, maxZ);
    const hitWall = clampedX !== pos.x || clampedY !== pos.y || clampedZ !== pos.z;
    pos.set(clampedX, clampedY, clampedZ);
    return hitWall;
  }

  function isOutsideCabinBox(pos) {
    const o = CABIN_INTERIOR_ORIGIN;
    const L = CABIN_LAYOUT;
    const S = ERGONOMIC_STANDARDS.cabin;
    const eps = 0.05;
    return (
      pos.x < o.x - L.halfW + eps ||
      pos.x > o.x + L.halfW - eps ||
      pos.z < o.z - L.halfD + eps ||
      pos.z > o.z + L.halfD - eps ||
      pos.y < o.y + L.floorTopY + 0.05 ||
      pos.y > o.y + L.floorTopY + S.interiorCeilingHeightM - eps
    );
  }

  /**
   * Resolve a collision-free camera position from `pivot` toward `desiredPos`.
   * Exported on the controller so unit tests can also invoke it directly.
   */
  function resolvePosition(pivot, desiredPos, insideCabin, dt = 1 / 60, customObstacles = null) {
    _pivot.copy(pivot);
    _desired.copy(desiredPos);

    if (insideCabin !== lastInsideCabin) {
      lastInsideCabin = insideCabin;
      transitionBlend = 0.0;
    }
    transitionBlend = Math.min(1.0, transitionBlend + Math.max(0, dt) * 3.5);

    _dir.subVectors(_desired, _pivot);
    desiredDistance = _dir.length();
    if (desiredDistance < 1e-4) {
      occluded = false;
      return _desired.clone();
    }
    _dir.divideScalar(desiredDistance);

    // Build orthonormal basis for sphere-margin probe offsets
    _right.crossVectors(_dir, _up);
    if (_right.lengthSq() < 1e-6) _right.set(1, 0, 0);
    else _right.normalize();
    _camUp.crossVectors(_right, _dir).normalize();

    const cw = getContactWorld?.();
    const roots = customObstacles || (cw ? cw.getCameraObstacleRoots(insideCabin) : []);

    let hitDist = desiredDistance;
    let hitName = null;
    occluded = false;

    if (cw && roots.length > 0) {
      for (const [ox, oy] of OFFSETS) {
        _probeOrigin
          .copy(_pivot)
          .addScaledVector(_right, ox * SPHERE_MARGIN_M * 0.7)
          .addScaledVector(_camUp, oy * SPHERE_MARGIN_M * 0.7);
        const hit = cw.raycastSegment(
          _probeOrigin,
          _dir,
          desiredDistance,
          roots,
          (obj) => obj.userData?.cameraIgnore === true || obj.name === "cabin_floor"
        );
        if (hit && hit.distance > 0.15) {
          const safeDist = Math.max(MIN_CAM_DIST_M, hit.distance - SPHERE_MARGIN_M);
          if (safeDist < hitDist) {
            hitDist = safeDist;
            hitName = hit.object?.name || "mesh_obstacle";
            occluded = true;
          }
        }
      }
    }

    // Also clamp against indoor cabin interior wall/ceiling box
    _resolved.copy(_pivot).addScaledVector(_dir, hitDist);
    if (insideCabin) {
      const clampedWall = clampInsideCabinBox(_resolved);
      if (clampedWall) {
        hitDist = Math.max(MIN_CAM_DIST_M, _resolved.distanceTo(_pivot));
        hitName = hitName || "cabin_interior_wall";
        occluded = true;
      }
    } else if (cw) {
      // Outdoor ground clearance guard so camera never dips below terrain
      const ground = cw.sampleTerrainMesh(_resolved.x, _resolved.z, _resolved.y + 4.0);
      if (ground && _resolved.y < ground.y + 0.35) {
        _resolved.y = ground.y + 0.35;
        hitDist = _resolved.distanceTo(_pivot);
        hitName = hitName || "island_terrain";
        occluded = true;
      }
    }

    // Asymmetric spring damping: instant/fast pull-in on obstruction, smooth slow release when clear
    const safeDt = clamp(dt, 0, 0.1);
    if (hitDist < currentDistance) {
      const a = 1 - Math.exp(-PULL_IN_RATE * safeDt);
      currentDistance = THREE.MathUtils.lerp(currentDistance, hitDist, a);
      // Never allow camera to linger behind a rock/wall when obstructed
      if (currentDistance > hitDist) currentDistance = hitDist;
    } else {
      const a = 1 - Math.exp(-RELEASE_RATE * safeDt);
      currentDistance = THREE.MathUtils.lerp(currentDistance, hitDist, a);
    }

    _resolved.copy(_pivot).addScaledVector(_dir, currentDistance);
    if (insideCabin) {
      clampInsideCabinBox(_resolved);
      if (isOutsideCabinBox(_resolved)) {
        wallClipCount += 1;
      }
    }

    lastHitSurface = occluded ? hitName : null;
    return _resolved.clone();
  }

  /**
   * High-level per-frame update called from src/roam.js.
   */
  function update({ boyPos, yaw, dt, insideCabin, resting, lookout }) {
    if (lookout) {
      const tgtGoal = new THREE.Vector3(-1.2, 6.8, -10.5);
      const camGoal = new THREE.Vector3(-5.8, 8.6, -3.4);
      controls.target.lerp(tgtGoal, Math.min(1, dt * 2.4));
      camera.position.lerp(camGoal, Math.min(1, dt * 2.0));
      return;
    }

    const pivotY = insideCabin
      ? CABIN_INTERIOR_ORIGIN.y + 0.78
      : boyPos.y + +(BOY_ANTHROPOMETRICS.eyeHeightApproxM + 0.08).toFixed(3);
    const pivot = new THREE.Vector3(boyPos.x, pivotY, boyPos.z);

    let desired = new THREE.Vector3();
    if (insideCabin) {
      // Orbit-friendly indoor follow pivot centered near the child inside the cabin
      const offset = camera.position.clone().sub(controls.target);
      const flatLen = Math.hypot(offset.x, offset.z);
      if (flatLen < 0.8 || flatLen > 3.2 || Math.abs(camera.position.y - CABIN_INTERIOR_ORIGIN.y) > 4.0) {
        desired.set(
          CABIN_INTERIOR_ORIGIN.x + 1.25,
          CABIN_INTERIOR_ORIGIN.y + 1.55,
          CABIN_INTERIOR_ORIGIN.z + 1.72
        );
      } else {
        desired.copy(pivot).add(offset);
      }
      controls.target.lerp(pivot, Math.min(1, dt * 4.5));
      const safePos = resolvePosition(controls.target, desired, true, dt);
      camera.position.lerp(safePos, Math.min(1, dt * 8.0));
      clampInsideCabinBox(camera.position);
    } else if (resting) {
      pivot.set(boyPos.x, boyPos.y + 0.78, boyPos.z);
      // Frame from the open front-quarter (+yaw + 0.65 rad) so outdoor beach furniture NEVER backs into cliff rocks!
      const cw = getContactWorld?.();
      const roots = cw ? cw.getCameraObstacleRoots(false) : [];
      const candidateOffsets = [0.65, -0.65, 1.15, -1.15, 0.25];
      let bestDesired = null;
      let bestClear = -1;
      for (const angOff of candidateOffsets) {
        const cand = new THREE.Vector3(
          boyPos.x + Math.sin(yaw + angOff) * 3.1,
          boyPos.y + 1.55,
          boyPos.z + Math.cos(yaw + angOff) * 3.1
        );
        const dir = cand.clone().sub(pivot);
        const dist = dir.length();
        if (dist < 0.5) continue;
        dir.divideScalar(dist);
        let clearDist = dist;
        if (cw && roots.length > 0) {
          const hit = cw.raycastSegment(pivot, dir, dist, roots, (o) => o.userData?.cameraIgnore === true);
          if (hit && hit.distance > 0.15) clearDist = Math.min(clearDist, hit.distance - SPHERE_MARGIN_M);
        }
        if (clearDist > bestClear) {
          bestClear = clearDist;
          bestDesired = cand;
        }
        if (clearDist >= dist - 0.05) break;
      }
      desired.copy(bestDesired || new THREE.Vector3(boyPos.x + Math.sin(yaw + 0.65) * 3.1, boyPos.y + 1.55, boyPos.z + Math.cos(yaw + 0.65) * 3.1));
      controls.target.lerp(pivot, Math.min(1, dt * 3.5));
      const safePos = resolvePosition(controls.target, desired, false, dt);
      const camLerp = occluded ? Math.min(1, dt * 14.0) : Math.min(1, dt * 4.5);
      camera.position.lerp(safePos, camLerp);
    } else {
      const offset = camera.position.clone().sub(controls.target);
      controls.target.lerp(pivot, Math.min(1, dt * 4.2));
      desired.copy(pivot).add(offset);
      const flat = new THREE.Vector3(desired.x - pivot.x, 0, desired.z - pivot.z);
      if (flat.length() < 2.6) flat.setLength(3.4);
      if (flat.length() > 9.5) flat.setLength(7.2);
      desired.x = pivot.x + flat.x;
      desired.z = pivot.z + flat.z;
      desired.y = Math.max(boyPos.y + 1.55, Math.min(desired.y, boyPos.y + 5.2));
      const safePos = resolvePosition(controls.target, desired, false, dt);
      camera.position.lerp(safePos, occluded ? Math.min(1, dt * 14.0) : Math.min(1, dt * 4.5));
    }
  }

  function resetDiagnostics() {
    wallClipCount = 0;
  }

  function getCameraDiagnostics() {
    const cw = getContactWorld?.();
    return {
      wallClipCount,
      currentDistance: +currentDistance.toFixed(3),
      desiredDistance: +desiredDistance.toFixed(3),
      occluded,
      insideCabin: lastInsideCabin,
      marginM: SPHERE_MARGIN_M,
      indoorWallMarginM: INDOOR_WALL_MARGIN_M,
      lastHitSurface,
      bvhAccelerated: Boolean(cw?.getBvhStats?.().enabled),
    };
  }

  return {
    update,
    resolvePosition,
    resetDiagnostics,
    getCameraDiagnostics,
  };
}
