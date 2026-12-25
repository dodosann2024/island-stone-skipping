import * as THREE from "three";
import { ERGONOMIC_STANDARDS as S, CABIN_LAYOUT, BOY_ANTHROPOMETRICS as B } from "../worldScaleConfig.js";
import { CABIN_INTERIOR_ORIGIN } from "../cabinInterior.js";

/**
 * Unified 5-Class Furniture Interaction Interface — Scheme C (Normal Adult Furniture + 85% Child)
 *
 * Every interaction explicitly classifies all body regions into 5 physical contact classes (Section 9):
 *   1. load_bearing       - Must carry weight on seat/mattress/canvas/tread (buttocks, thighs, back/head lying)
 *   2. auxiliary_support  - Hands bracing seat/bed/railing during climb-up, slide-down, or stairs
 *   3. free_moving        - Relaxed resting hands, head look, breathing
 *   4. no_penetration     - Must maintain real visible skinned-mesh clearance (calves vs seat front edge/crossbars,
 *                           hat/head vs wood frame, body vs rigid frame/mattress)
 *   5. allowed_dangling   - Child shins/feet hanging freely off adult seats (explicitly allowed, NEVER an error)
 */

export const CONTACT_CLASSES = Object.freeze({
  LOAD_BEARING: "load_bearing",
  AUXILIARY_SUPPORT: "auxiliary_support",
  FREE_MOVING: "free_moving",
  NO_PENETRATION: "no_penetration",
  ALLOWED_DANGLING: "allowed_dangling",
});

function makeContactZoneSpec(hasBackrest, feetMustGround = false, isLying = false, childForwardSit = false) {
  if (isLying) {
    return {
      head: { required: true, surface: "pillow_or_sling", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
      upperBack: { required: true, surface: "mattress_or_sling", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
      lowerBack: { required: true, surface: "mattress_or_sling", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
      buttockL: { required: true, surface: "mattress_or_sling", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
      buttockR: { required: true, surface: "mattress_or_sling", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
      thighL: { required: true, surface: "mattress_or_sling", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
      thighR: { required: true, surface: "mattress_or_sling", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
      calfL: { required: false, surface: "mattress_or_sling", loadBearing: false, contactClass: CONTACT_CLASSES.NO_PENETRATION },
      calfR: { required: false, surface: "mattress_or_sling", loadBearing: false, contactClass: CONTACT_CLASSES.NO_PENETRATION },
      footL: { required: false, surface: "mattress_or_sling", loadBearing: false, contactClass: CONTACT_CLASSES.FREE_MOVING },
      footR: { required: false, surface: "mattress_or_sling", loadBearing: false, contactClass: CONTACT_CLASSES.FREE_MOVING },
      handL: { required: false, surface: "body_or_bed", loadBearing: false, contactClass: CONTACT_CLASSES.FREE_MOVING },
      handR: { required: false, surface: "body_or_bed", loadBearing: false, contactClass: CONTACT_CLASSES.FREE_MOVING },
    };
  }
  const backRequired = hasBackrest && !childForwardSit;
  return {
    buttockL: { required: true, surface: "seat", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
    buttockR: { required: true, surface: "seat", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
    thighL: { required: true, surface: "seat", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
    thighR: { required: true, surface: "seat", loadBearing: true, contactClass: CONTACT_CLASSES.LOAD_BEARING },
    calfL: { required: false, surface: "seat_front_clearance", loadBearing: false, contactClass: CONTACT_CLASSES.NO_PENETRATION },
    calfR: { required: false, surface: "seat_front_clearance", loadBearing: false, contactClass: CONTACT_CLASSES.NO_PENETRATION },
    footL: {
      required: feetMustGround,
      surface: feetMustGround ? "ground" : "air_dangling",
      loadBearing: feetMustGround,
      contactClass: feetMustGround ? CONTACT_CLASSES.LOAD_BEARING : CONTACT_CLASSES.ALLOWED_DANGLING,
    },
    footR: {
      required: feetMustGround,
      surface: feetMustGround ? "ground" : "air_dangling",
      loadBearing: feetMustGround,
      contactClass: feetMustGround ? CONTACT_CLASSES.LOAD_BEARING : CONTACT_CLASSES.ALLOWED_DANGLING,
    },
    lowerBack: {
      required: backRequired,
      surface: backRequired ? "backrest" : null,
      loadBearing: backRequired,
      contactClass: backRequired ? CONTACT_CLASSES.LOAD_BEARING : CONTACT_CLASSES.FREE_MOVING,
    },
    upperBack: {
      required: backRequired,
      surface: backRequired ? "backrest" : null,
      loadBearing: backRequired,
      contactClass: backRequired ? CONTACT_CLASSES.LOAD_BEARING : CONTACT_CLASSES.FREE_MOVING,
    },
    handL: { required: false, surface: "thighL", loadBearing: false, contactClass: CONTACT_CLASSES.FREE_MOVING },
    handR: { required: false, surface: "thighR", loadBearing: false, contactClass: CONTACT_CLASSES.FREE_MOVING },
  };
}

function finalizeDescriptor(raw) {
  const yaw = raw.seatYaw;
  const fx = Math.sin(yaw);
  const fz = Math.cos(yaw);
  const approachDir = new THREE.Vector3(fx, 0, fz).normalize();
  const standDist = raw.seatFrontZ + 0.24;
  const approachPoint = raw.approachPoint
    ? raw.approachPoint.clone()
    : new THREE.Vector3(
        raw.seatCenter.x + fx * standDist,
        raw.groundYFn(raw.seatCenter.x + fx * standDist, raw.seatCenter.z + fz * standDist),
        raw.seatCenter.z + fz * standDist
      );

  const heightAboveGround = raw.seatTopY - raw.groundYFn(raw.seatCenter.x, raw.seatCenter.z);
  const autoHighSeat = heightAboveGround > B.naturalFootReachSeatHeightM + 0.035;
  const feetMustGround = raw.feetMustGround !== undefined ? Boolean(raw.feetMustGround) : !autoHighSeat;
  const requiresClimbUp = raw.requiresClimbUp !== undefined
    ? Boolean(raw.requiresClimbUp)
    : heightAboveGround > B.climbThresholdSeatHeightM;

  // Deep adult seats (seatDepth > 1.5 * child thigh length) require natural child forward-sit:
  // knees clear the front edge cleanly, back stays relaxed/self-balanced without being pulled back!
  const childForwardSit = raw.childForwardSit !== undefined
    ? Boolean(raw.childForwardSit)
    : (!raw.isLying && raw.seatDepth > B.thighLengthM * 1.45);

  const supportSurface = {
    center: raw.seatCenter.clone(),
    yaw,
    topY: raw.seatTopY,
    heightAboveGround,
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

  const contactZones = makeContactZoneSpec(
    Boolean(raw.hasBackrest),
    feetMustGround,
    Boolean(raw.isLying),
    childForwardSit
  );
  const requiredContacts = Object.entries(contactZones)
    .filter(([, z]) => z.required)
    .map(([k]) => k);

  return {
    ...raw,
    seatHeight: heightAboveGround,
    feetMustGround,
    feetMode: raw.isLying ? "lying" : (feetMustGround ? "grounded" : "dangling"),
    requiresClimbUp,
    childForwardSit,
    supportSurface,
    backrestSurface,
    contactZones,
    requiredContacts,
    contactClassSpec: Object.fromEntries(
      Object.entries(contactZones).map(([k, z]) => [k, z.contactClass])
    ),
    approachDir,
    approachPoint,
    reachRange: raw.reachRange || { minDistM: 0.14, maxDistM: 1.85, interactRadiusM: 1.85 },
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
    const seatH = b?.userData?.measuredSeatHeightM || S.bench.seatHeightM;
    // Measured directly from scaled bench.glb seat pan (+0.312 m in bench local Z)
    const seatFrontZ = b?.userData?.measuredSeatFrontZM || 0.312;
    return finalizeDescriptor({
      id: "bench",
      name: "海边长椅",
      seatCenter: bPos,
      seatYaw: bYaw,
      seatTopY: bPos.y + seatH - 0.008,
      seatDepth: S.bench.seatDepthM,
      seatWidth: S.bench.clearSeatWidthM,
      seatFrontZ,
      hasBackrest: true,
      backrestZ: -0.155,
      backrestAngleRad: 0.14,
      backrestTopY: bPos.y + S.bench.backrestTopHeightM,
      groundYFn: gndOut,
      handStyle: "bench_cozy",
      feetMustGround: false,
      requiresClimbUp: true,
      childForwardSit: true,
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
    const cushionH = S.chair.cushionThicknessM || 0;
    const seatTopY = cabinFloorY + S.chair.seatHeightM + cushionH;
    return finalizeDescriptor({
      id: "chair",
      name: "木屋椅子",
      seatCenter: cPos,
      seatYaw: Math.PI,
      seatTopY,
      seatDepth: S.chair.seatDepthM,
      seatWidth: S.chair.seatWidthM,
      seatFrontZ: S.chair.seatDepthM * 0.5,
      hasBackrest: true,
      backrestZ: -S.chair.seatDepthM * 0.5 + 0.02,
      backrestAngleRad: 0.10,
      backrestTopY: cabinFloorY + S.chair.backrestTopHeightM,
      groundYFn: gndCab,
      handStyle: "chair_table",
      feetMustGround: false,
      requiresClimbUp: true,
      childForwardSit: true,
      seatPelvisZOffsetM: -0.015, // Stage 12: comfortably centered on booster cushion
      supportMaterial: cushionH > 0 ? "woven_cushion" : "wood",
      allowedActions: ["sit", "rest", "stand"],
      approachPoint: new THREE.Vector3(cPos.x - 0.54, cabinFloorY, cPos.z + 0.10),
      footrestSurface: {
        topY: cabinFloorY + 0.155,
        centerX: CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.tableCenter.x,
        centerZ: CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.tableCenter.z + 0.29,
        width: 0.44,
        depth: 0.22,
      },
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
      topY = box.max.y - 0.010;
    }
    const fireYaw = Math.atan2(-4.2 - lPos.x, 7.0 - lPos.z);
    return finalizeDescriptor({
      id: "campfire",
      name: "篝火横木",
      seatCenter: lPos,
      seatYaw: fireYaw,
      seatTopY: topY,
      seatDepth: 0.34,
      seatWidth: 1.50,
      seatFrontZ: 0.20,
      hasBackrest: false,
      backrestZ: -0.15,
      backrestAngleRad: 0,
      backrestTopY: topY,
      groundYFn: gndOut,
      handStyle: "campfire_warm",
      feetMustGround: false,
      requiresClimbUp: true,
      childForwardSit: true,
      supportMaterial: "log_wood",
      allowedActions: ["sit", "warm", "rest", "stand"],
      obstacleZones: [
        { id: "campfire_log_cyl", type: "obb", center: lPos.clone(), halfExtents: new THREE.Vector3(S.campfire.logObbHalfX, 0.18, 0.18), yaw: 0.58 },
      ],
    });
  }

  if (kindId === "bed_sit") {
    const bedEastX = CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.bedCenter.x + S.bed.frameWidthM * 0.5;
    const bPos = new THREE.Vector3(
      bedEastX - 0.16,
      cabinFloorY,
      CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.bedCenter.z + 0.14
    );
    return finalizeDescriptor({
      id: "bed_sit",
      name: "床边坐姿",
      seatCenter: bPos,
      seatYaw: Math.PI * 0.5,
      seatTopY: cabinFloorY + S.bed.mattressTopHeightM - 0.014,
      seatDepth: 0.32,
      seatWidth: 1.50,
      seatFrontZ: 0.16,
      hasBackrest: false,
      backrestZ: -0.16,
      backrestAngleRad: 0,
      backrestTopY: cabinFloorY + S.bed.mattressTopHeightM,
      groundYFn: gndCab,
      handStyle: "bed_edge",
      feetMustGround: false,
      requiresClimbUp: true,
      childForwardSit: true,
      supportMaterial: "fabric_mattress",
      allowedActions: ["sit", "lie", "rest", "stand"],
      obstacleZones: [],
    });
  }

  if (kindId === "bed_lie") {
    const bPos = new THREE.Vector3(
      CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.bedCenter.x,
      cabinFloorY,
      CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.bedCenter.z
    );
    return finalizeDescriptor({
      id: "bed_lie",
      name: "成人单人床躺卧",
      isLying: true,
      seatCenter: bPos,
      seatYaw: 0,
      seatTopY: cabinFloorY + S.bed.mattressTopHeightM - 0.024, // soft mattress depression under child weight
      seatDepth: S.bed.mattressLengthM,
      seatWidth: S.bed.mattressWidthM,
      seatFrontZ: S.bed.mattressLengthM * 0.5,
      hasBackrest: false,
      backrestZ: -S.bed.mattressLengthM * 0.5,
      backrestAngleRad: 0,
      backrestTopY: cabinFloorY + S.bed.headboardHeightM,
      groundYFn: gndCab,
      handStyle: "bed_sleep",
      feetMustGround: false,
      requiresClimbUp: true,
      supportMaterial: "fabric_mattress",
      allowedActions: ["lie", "sleep", "stand"],
      obstacleZones: [],
    });
  }

  if (kindId === "lounge_sit" || kindId === "lounge") {
    const frame = getLoungeLocalFrame(modularIsland?.loungeChair, loungeGndY);
    const isLying = kindId === "lounge";
    return finalizeDescriptor({
      id: kindId,
      name: isLying ? "沙滩躺椅躺卧" : "沙滩躺椅过渡坐姿",
      isLying,
      seatCenter: isLying ? frame.liePoint.clone() : frame.sitPoint.clone(),
      seatYaw: isLying ? frame.yaw : frame.sitYaw,
      seatTopY: isLying ? frame.lieSeatTopY : frame.sitSeatTopY,
      seatDepth: isLying ? S.loungeChair.overallLengthM : 0.30,
      seatWidth: S.loungeChair.usableSlingWidthM,
      seatFrontZ: isLying ? S.loungeChair.overallLengthM * 0.5 : 0.16,
      hasBackrest: isLying,
      backrestZ: isLying ? -0.38 : -0.14,
      backrestAngleRad: isLying ? (S.loungeChair.backrestReclineDeg * Math.PI) / 180 : 0,
      backrestTopY: frame.origin.y + S.loungeChair.backrestTopHeightM,
      approachPoint: frame.approachPoint.clone(),
      groundYFn: gndOut,
      handStyle: isLying ? "lounge_recline" : "bed_edge",
      feetMustGround: false,
      requiresClimbUp: true,
      childForwardSit: !isLying,
      supportMaterial: "canvas_lounger",
      allowedActions: ["sit", "lounge", "stand"],
      obstacleZones: [],
    });
  }

  return null;
}

/**
 * Geometrically grounded local interaction coordinate frame for lounge_chair_s0.glb.
 * Measured directly on the rendered GLB mesh:
 *   - Principal head->foot axis has -0.0637 rad (-3.65 deg) internal offset from lc.rotation.y
 *   - Lowest flat side-rail entry zone is at t = +0.38 m (railMaxY = 0.335 m, flush with canvas)
 *   - Hip/pelvis canvas resting bowl is at t = +0.14 m, s = 0.0 m (|s| <= 0.26 m clear of rails)
 */
export const LOUNGE_GLB_INTERNAL_YAW_OFFSET = -0.0637;

export function getLoungeLocalFrame(lc, fallbackY = 0.20) {
  const origin = lc ? lc.position.clone() : new THREE.Vector3(5.4, fallbackY, 6.9);
  const baseYaw = lc ? lc.rotation.y : -0.28;
  const yaw = baseYaw + LOUNGE_GLB_INTERNAL_YAW_OFFSET; // head -> foot (+F)
  const forward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)); // open-beach entry side (+R)

  // Stand beside the LOW flat rail at t = +0.38 m (never beside the tall angled backrest rail!)
  const approachPoint = origin.clone().addScaledVector(right, 0.84).addScaledVector(forward, 0.38);
  // Sit onto the flat canvas at t = +0.38 m, slightly inside the rail (s = +0.06 m), facing +R
  const sitPoint = origin.clone().addScaledVector(right, 0.06).addScaledVector(forward, 0.38);
  // Recline lengthwise along +F with pelvis centered laterally (s = 0.0) at t = +0.14 m
  const liePoint = origin.clone().addScaledVector(forward, 0.14);

  return {
    origin,
    yaw,
    sitYaw: yaw + Math.PI * 0.5,
    forward,
    right,
    approachPoint,
    sitPoint,
    liePoint,
    sitSeatTopY: origin.y + 0.345,
    lieSeatTopY: origin.y + 0.375,
    usableHalfWidthM: 0.25,
    railInnerXM: 0.27,
  };
}
