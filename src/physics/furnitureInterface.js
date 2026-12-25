import * as THREE from "three";
import { ERGONOMIC_STANDARDS as S, CABIN_LAYOUT } from "../worldScaleConfig.js";
import { CABIN_INTERIOR_ORIGIN } from "../cabinInterior.js";

/**
 * Unified Furniture Interaction Interface (P2 Section 9)
 *
 * Every seat/furniture item exposes the exact same geometric & interaction descriptor:
 *   supportSurface, seatHeight, seatDepth, backrestSurface, contactZones,
 *   approachDir, reachRange, obstacleZones, supportMaterial, allowedActions.
 * The human sitting solver derives posture strictly from these parameters —
 * zero per-furniture hardcoded Euler angle hacks!
 */

function makeContactZoneSpec(hasBackrest, feetMustGround = true) {
  return {
    buttockL: { required: true, surface: "seat", loadBearing: true },
    buttockR: { required: true, surface: "seat", loadBearing: true },
    thighL: { required: true, surface: "seat", loadBearing: true },
    thighR: { required: true, surface: "seat", loadBearing: true },
    footL: { required: feetMustGround, surface: "ground", loadBearing: feetMustGround },
    footR: { required: feetMustGround, surface: "ground", loadBearing: feetMustGround },
    lowerBack: { required: hasBackrest, surface: hasBackrest ? "backrest" : null, loadBearing: hasBackrest },
    upperBack: { required: hasBackrest, surface: hasBackrest ? "backrest" : null, loadBearing: hasBackrest },
    handL: { required: true, surface: "thighL", loadBearing: false },
    handR: { required: true, surface: "thighR", loadBearing: false },
  };
}

function finalizeDescriptor(raw) {
  const yaw = raw.seatYaw;
  const fx = Math.sin(yaw);
  const fz = Math.cos(yaw);
  const approachDir = new THREE.Vector3(fx, 0, fz).normalize();
  const standDist = raw.seatFrontZ + 0.21;
  const approachPoint = raw.approachPoint
    ? raw.approachPoint.clone()
    : new THREE.Vector3(
        raw.seatCenter.x + fx * standDist,
        raw.groundYFn(raw.seatCenter.x + fx * standDist, raw.seatCenter.z + fz * standDist),
        raw.seatCenter.z + fz * standDist
      );

  const supportSurface = {
    center: raw.seatCenter.clone(),
    yaw,
    topY: raw.seatTopY,
    heightAboveGround: raw.seatTopY - raw.groundYFn(raw.seatCenter.x, raw.seatCenter.z),
    width: raw.seatWidth,
    depth: raw.seatDepth,
    frontZ: raw.seatFrontZ,
    rearZ: raw.seatFrontZ - raw.seatDepth,
    normal: new THREE.Vector3(0, 1, 0),
  };

  const backrestSurface = {
    present: Boolean(raw.hasBackrest),
    localZ: raw.backrestZ,
    angleRad: raw.backrestAngleRad || 0,
    topY: raw.backrestTopY || raw.seatTopY,
    normal: new THREE.Vector3(fx, Math.sin(raw.backrestAngleRad || 0), fz).normalize(),
  };

  const contactZones = makeContactZoneSpec(Boolean(raw.hasBackrest), raw.feetMustGround !== false);
  const requiredContacts = Object.entries(contactZones)
    .filter(([, z]) => z.required)
    .map(([k]) => k);

  return {
    ...raw,
    seatHeight: supportSurface.heightAboveGround,
    supportSurface,
    backrestSurface,
    contactZones,
    requiredContacts,
    approachDir,
    approachPoint,
    reachRange: raw.reachRange || { minDistM: 0.12, maxDistM: 1.65, interactRadiusM: 1.55 },
    obstacleZones: raw.obstacleZones || [],
    supportMaterial: raw.supportMaterial || "wood",
    allowedActions: raw.allowedActions || ["sit", "rest", "stand"],
  };
}

export function buildUnifiedFurnitureDescriptor(kindId, ctx) {
  const { modularIsland, groundY, benchGndY, logGndY, loungeGndY } = ctx;
  const gndOut = (x, z) => groundY(x, z);
  const cabinFloorY = CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY;
  const gndCab = () => cabinFloorY;

  if (kindId === "bench") {
    const b = modularIsland?.bench;
    const bPos = b ? b.position.clone() : new THREE.Vector3(2.75, benchGndY, 7.55);
    const bYaw = b ? b.rotation.y : -0.18;
    const seatH = S.bench.seatHeightM; // 0.210 m (P2 4-height winner)
    return finalizeDescriptor({
      id: "bench",
      name: "海边长椅",
      seatCenter: bPos,
      seatYaw: bYaw,
      seatTopY: bPos.y + seatH,
      seatDepth: S.bench.seatDepthM,
      seatWidth: S.bench.clearSeatWidthM,
      seatFrontZ: 0.160,
      hasBackrest: true,
      backrestZ: -0.075,
      backrestAngleRad: 0.15,
      backrestTopY: bPos.y + S.bench.backrestTopHeightM,
      groundYFn: gndOut,
      handStyle: "bench_cozy",
      feetMustGround: true,
      supportMaterial: "mossy_wood",
      allowedActions: ["sit", "rest", "stand"],
      obstacleZones: [
        { id: "bench_body", type: "obb", center: bPos.clone(), halfExtents: new THREE.Vector3(S.bench.obbHalfX, seatH * 0.5, S.bench.obbHalfZ), yaw: bYaw },
      ],
    });
  }

  if (kindId === "chair") {
    const cPos = new THREE.Vector3(
      CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.chairCenter.x,
      cabinFloorY,
      CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.chairCenter.z
    );
    return finalizeDescriptor({
      id: "chair",
      name: "木屋椅子",
      seatCenter: cPos,
      seatYaw: Math.PI,
      seatTopY: cabinFloorY + S.chair.seatHeightM,
      seatDepth: S.chair.seatDepthM,
      seatWidth: S.chair.seatWidthM,
      seatFrontZ: S.chair.seatDepthM * 0.5,
      hasBackrest: true,
      backrestZ: -S.chair.seatDepthM * 0.5 + 0.015,
      backrestAngleRad: 0.10,
      backrestTopY: cabinFloorY + S.chair.backrestTopHeightM,
      groundYFn: gndCab,
      handStyle: "chair_table",
      feetMustGround: true,
      supportMaterial: "wood",
      allowedActions: ["sit", "rest", "stand"],
      approachPoint: new THREE.Vector3(cPos.x - 0.42, cabinFloorY, cPos.z + 0.10),
      tableSurface: {
        topY: cabinFloorY + S.table.topHeightM,
        apronClearanceY: cabinFloorY + S.table.apronClearanceM,
        nearEdgeZ: CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.tableCenter.z + S.table.depthM * 0.5,
        centerX: CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.tableCenter.x,
        width: S.table.widthM,
        depth: S.table.depthM,
      },
      obstacleZones: [
        { id: "cabin_table", type: "aabb", center: new THREE.Vector3(CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.tableCenter.x, cabinFloorY, CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.tableCenter.z), halfExtents: new THREE.Vector3(S.table.widthM * 0.5, S.table.topHeightM, S.table.depthM * 0.5), yaw: 0 },
      ],
    });
  }

  if (kindId === "campfire") {
    const log = modularIsland?.campfireLog;
    const lPos = log ? log.position.clone() : new THREE.Vector3(-6.06, logGndY, 5.78);
    let topY = logGndY + S.campfire.logSeatHeightM;
    if (log) {
      log.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(log);
      topY = box.max.y - 0.01;
    }
    const fireYaw = Math.atan2(-4.2 - lPos.x, 7.0 - lPos.z);
    return finalizeDescriptor({
      id: "campfire",
      name: "篝火横木",
      seatCenter: lPos,
      seatYaw: fireYaw,
      seatTopY: topY,
      seatDepth: 0.24,
      seatWidth: 1.20,
      seatFrontZ: 0.220, // crisp calf & sandal daylight clear of cylindrical log front curve
      hasBackrest: false,
      backrestZ: -0.12,
      backrestAngleRad: 0,
      backrestTopY: topY,
      groundYFn: gndOut,
      handStyle: "campfire_warm",
      feetMustGround: true,
      supportMaterial: "log_wood",
      allowedActions: ["sit", "warm", "rest", "stand"],
      obstacleZones: [
        { id: "campfire_log_cyl", type: "obb", center: lPos.clone(), halfExtents: new THREE.Vector3(S.campfire.logObbHalfX, 0.14, 0.14), yaw: 0.58 },
      ],
    });
  }

  if (kindId === "bed_sit") {
    const bedEastX = CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.bedCenter.x + S.bed.frameWidthM * 0.5;
    const bPos = new THREE.Vector3(
      bedEastX - 0.13,
      cabinFloorY,
      CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.bedCenter.z + 0.12
    );
    return finalizeDescriptor({
      id: "bed_sit",
      name: "床边坐姿",
      seatCenter: bPos,
      seatYaw: Math.PI * 0.5,
      seatTopY: cabinFloorY + S.bed.mattressTopHeightM - 0.025,
      seatDepth: 0.24,
      seatWidth: 1.20,
      seatFrontZ: 0.12,
      hasBackrest: false,
      backrestZ: -0.12,
      backrestAngleRad: 0,
      backrestTopY: cabinFloorY + S.bed.mattressTopHeightM,
      groundYFn: gndCab,
      handStyle: "bed_edge",
      feetMustGround: true,
      supportMaterial: "fabric_mattress",
      allowedActions: ["sit", "lie", "rest", "stand"],
      obstacleZones: [],
    });
  }

  if (kindId === "lounge_sit") {
    const lc = modularIsland?.loungeChair;
    const lcPos = lc ? lc.position.clone() : new THREE.Vector3(5.4, loungeGndY, 6.9);
    const lcYaw = lc ? lc.rotation.y : -0.28;
    const sideX = Math.cos(lcYaw) * 0.18;
    const sideZ = -Math.sin(lcYaw) * 0.18;
    return finalizeDescriptor({
      id: "lounge_sit",
      name: "沙滩躺椅过渡坐姿",
      seatCenter: new THREE.Vector3(lcPos.x + sideX, lcPos.y, lcPos.z + sideZ),
      seatYaw: lcYaw + Math.PI * 0.5,
      seatTopY: lcPos.y + 0.23,
      seatDepth: 0.24,
      seatWidth: 0.52,
      seatFrontZ: 0.12,
      hasBackrest: false,
      backrestZ: -0.12,
      backrestAngleRad: 0,
      backrestTopY: lcPos.y + 0.23,
      groundYFn: gndOut,
      handStyle: "bed_edge",
      feetMustGround: false,
      supportMaterial: "canvas_lounger",
      allowedActions: ["sit", "lounge", "stand"],
      obstacleZones: [],
    });
  }

  return null;
}
