/**
 * Unified World Scale Standard Configuration (S0)
 *
 * Single source of truth for all island architecture, furniture, facilities, and props.
 * Derived strictly from live 3D skinned-mesh and 18-bone measurements of
 * straw_hat_boy_rigged.glb at BOY_SCALE = 1.35 (height = 1.3228 m).
 *
 * Rules:
 * - Never resize the straw-hat boy to fit the environment.
 * - All man-made furniture, doors, windows, stairs, and props derive from BOY_ANTHROPOMETRICS.
 * - Natural elements (palms, rocks, terrain) keep organic variation without uniform scaling.
 */

export const BOY_SCALE = 1.35;

export const BOY_ANTHROPOMETRICS = Object.freeze({
  // 1. Total height (m)
  totalHeightWithHatM: 1.3228,
  totalHeightWithoutHatCrownM: 1.1499,
  eyeHeightApproxM: 0.995,

  // 2. Head dimensions (m)
  headWithHatWidthM: 0.5834,
  headWithHatDepthM: 0.5501,
  headWithHatHeightM: 0.471,
  headSkullBandHeightM: 0.2981,
  hatBrimMinYM: 1.0601,

  // 3. Shoulder width (m)
  shoulderOuterWidthM: 0.3681,
  shoulderJointSpanM: 0.2564,

  // 4. Chest width & depth (m)
  chestWidthM: 0.3194,
  chestDepthM: 0.2423,

  // 5. Hip / pelvis width & depth (m)
  pelvisMeshWidthM: 0.3245,
  hipOuterSliceWidthM: 0.4397,
  hipJointSpanM: 0.1674,
  hipDepthM: 0.2178,

  // 6-7. Lower limb bone lengths (m)
  thighLengthM: 0.1626,
  shinLengthM: 0.1527,
  totalLegLengthM: 0.3153,

  // 8. Foot dimensions (m, actual skinned shoe sole)
  footLengthM: 0.2302,
  footWidthM: 0.1464,
  ankleHeightM: 0.0972,

  // 9. Arm length (m)
  upperArmLengthM: 0.1535,
  forearmLengthM: 0.1323,
  handLengthM: 0.1334,
  totalArmLengthM: 0.4192,

  // 10. Natural standing hand height (m above ground)
  standingWristHeightM: 0.486,
  standingPalmCenterHeightM: 0.424,
  standingFingertipHeightM: 0.3616,

  // 11. Natural seated hip/pelvis height (soles flat at y=0, knees ~90 deg)
  seatedPelvisJointHeightM: 0.2744,
  seatedPelvisUndersideM: 0.2223,
  seatedThighUndersideM: 0.1864,
  comfortableSeatPanHeightM: 0.225,

  // 12. Natural seated knee height & seat depth (m)
  seatedKneeJointHeightM: 0.2527,
  seatedKneeTopHeightM: 0.3704,
  seatedPoplitealDepthM: 0.2103,
  seatedButtockToKneeFrontM: 0.2896,
  seatedShoulderHeightM: 0.6187,
  seatedElbowHeightM: 0.4769,
  seatedTotalHeightWithHatM: 1.1854,

  // 13. Lying occupied dimensions (m)
  lyingFlatTotalLengthM: 1.3228,
  lyingFlatBodyLengthExclHatBrimM: 1.2828,
  lyingReclined25DegHorizProjM: 1.1989,
  lyingSupineShoulderWidthM: 0.3681,
});

const B = BOY_ANTHROPOMETRICS;

/**
 * Three evaluated cabin spatial scale schemes (Compact / Standard / Cozy-Spacious).
 * All share identical ergonomic furniture dimensions and 6 clear functional zones.
 */
export const CABIN_SCHEMES = Object.freeze({
  compact: Object.freeze({
    id: "compact",
    label: "Scheme A — Compact (紧凑型)",
    interiorWidthM: 3.80,
    interiorDepthM: 3.00,
    interiorCeilingHeightM: 2.05,
    doorClearWidthM: 0.78,
    doorClearHeightM: 1.68,
    wallT: 0.08,
    bedCenter: Object.freeze({ x: -1.34, z: -0.58 }),
    tableCenter: Object.freeze({ x: 0.82, z: 0.36 }),
    chairCenter: Object.freeze({ x: 0.82, z: 0.70 }),
    shelfCenter: Object.freeze({ x: -1.65, z: 0.96 }),
    hearthCenter: Object.freeze({ x: 1.18, z: -1.21 }),
    windowCenterX: -0.22,
    rugCenter: Object.freeze({ x: -0.20, z: 0.16 }),
    rugWidthM: 1.16,
    rugDepthM: 0.88,
    plantCenter: Object.freeze({ x: -1.60, z: 0.38 }),
  }),
  standard: Object.freeze({
    id: "standard",
    label: "Scheme B — Standard (标准型)",
    interiorWidthM: 4.20,
    interiorDepthM: 3.30,
    interiorCeilingHeightM: 2.15,
    doorClearWidthM: 0.80,
    doorClearHeightM: 1.72,
    wallT: 0.08,
    bedCenter: Object.freeze({ x: -1.52, z: -0.68 }),
    tableCenter: Object.freeze({ x: 0.96, z: 0.36 }),
    chairCenter: Object.freeze({ x: 0.96, z: 0.70 }),
    shelfCenter: Object.freeze({ x: -1.84, z: 1.04 }),
    hearthCenter: Object.freeze({ x: 1.34, z: -1.36 }),
    windowCenterX: -0.24,
    rugCenter: Object.freeze({ x: -0.22, z: 0.16 }),
    rugWidthM: 1.28,
    rugDepthM: 0.96,
    plantCenter: Object.freeze({ x: -1.78, z: 0.40 }),
  }),
  cozy: Object.freeze({
    id: "cozy",
    label: "Scheme C — Cozy-Spacious (舒适型)",
    interiorWidthM: 4.50,
    interiorDepthM: 3.60,
    interiorCeilingHeightM: 2.20,
    doorClearWidthM: 0.82,
    doorClearHeightM: 1.76,
    wallT: 0.08,
    bedCenter: Object.freeze({ x: -1.66, z: -0.80 }),
    tableCenter: Object.freeze({ x: 1.08, z: 0.38 }),
    chairCenter: Object.freeze({ x: 1.08, z: 0.72 }),
    shelfCenter: Object.freeze({ x: -1.99, z: 1.14 }),
    hearthCenter: Object.freeze({ x: 1.46, z: -1.51 }),
    windowCenterX: -0.25,
    rugCenter: Object.freeze({ x: -0.22, z: 0.16 }),
    rugWidthM: 1.38,
    rugDepthM: 1.04,
    plantCenter: Object.freeze({ x: -1.92, z: 0.38 }),
  }),
});

export const ACTIVE_CABIN_SCHEME = CABIN_SCHEMES.standard;

export const ERGONOMIC_STANDARDS = Object.freeze({
  // Bench (2-seater outdoor timber bench) — 100% untouched from P2
  bench: Object.freeze({
    overallWidthM: 1.20,
    clearSeatWidthM: 1.08,
    seatHeightM: 0.210,                       // P2 4-height ortho winner (15.9% of boy height): harmonious visual scale + flat grounded sandals + natural ~85 deg knees
    seatDepthM: 0.235,                        // matches popliteal depth (0.210 m) -> thigh supported, calf clears front edge
    backrestTopHeightM: 0.585,                // supports upper back, clears straw hat brim
    backrestAngleDeg: 11,
    armrestTopHeightM: 0.41,                  // natural forearm rest
    overallDepthM: 0.35,
    legSectionM: 0.042,
    obbHalfX: 0.62,
    obbHalfZ: 0.28,
  }),

  // Beach Lounge Chair (low coastal slatted/canvas recliner) — 100% untouched from P2
  loungeChair: Object.freeze({
    overallWidthM: 0.62,
    usableSlingWidthM: 0.52,                  // shoulder 0.368 m + 0.15 m comfort margin
    overallLengthM: 1.50,                     // horizontal footprint (extended backrest for 3-head boy)
    usableSlingContourLengthM: 1.60,          // zero head/foot overhang
    seatHipHeightM: 0.24,                     // easy step-in, authentic low beach lounger
    footEndHeightM: 0.22,
    backrestTopHeightM: 0.72,                 // ~30 deg recline, clears & supports straw hat head
    backrestReclineDeg: 30,
    railWidthM: 0.034,
    railHeightM: 0.044,
    obbHalfX: 0.34,
    obbHalfZ: 0.78,
  }),

  // Regular Indoor Chair (ergonomic cottage spindle-back chair — never shrunken!)
  chair: Object.freeze({
    seatHeightM: 0.215,                       // matches boy lower legs for flat grounded feet
    seatWidthM: 0.38,                         // generous independent seat width
    seatDepthM: 0.26,                         // usable seat depth for full thigh support
    backrestTopHeightM: 0.62,                 // supportive spindle backrest clearing hat brim
  }),

  // Dining / Writing Table (aligned to seated elbow height & clear under-table knee room)
  table: Object.freeze({
    topHeightM: 0.43,                         // matches boy's natural seated elbow height
    widthM: 0.90,
    depthM: 0.54,
    topThicknessM: 0.028,
    apronClearanceM: 0.38,                    // > 0.370 m seatedKneeTopHeightM for clean leg tuck
  }),

  // Real Wooden Bedstead, Mattress, Pillow, Quilt
  bed: Object.freeze({
    frameWidthM: 0.88,
    frameLengthM: 1.64,                       // lyingFlatTotalLengthM (1.323) + 0.32 m headboard/foot margin
    frameHeightM: 0.12,                       // timber rails + legs with real 0.075 m under-bed clearance
    headboardHeightM: 0.68,
    footboardHeightM: 0.32,
    mattressWidthM: 0.82,
    mattressLengthM: 1.54,
    mattressThicknessM: 0.12,
    mattressTopHeightM: 0.24,                 // 0.12 m slatted frame support + 0.12 m mattress = 0.24 m bed surface
    pillowWidthM: 0.48,
    pillowDepthM: 0.30,
    pillowHeightM: 0.095,
    quiltWidthM: 0.82,
    quiltLengthM: 1.04,
  }),

  // Wooden Cabin (Exterior & Interior)
  cabin: Object.freeze({
    doorClearWidthM: ACTIVE_CABIN_SCHEME.doorClearWidthM,
    doorClearHeightM: ACTIVE_CABIN_SCHEME.doorClearHeightM,
    doorHandleHeightM: 0.70,                  // natural reachable height for 1.323 m boy
    windowSillHeightM: 0.68,                  // well below boy eye level (0.995 m)
    windowWidthM: 1.10,
    windowHeightM: 0.84,                      // top at 1.52 m
    hearthHeightM: 0.96,                      // real stone/brick fireplace mantel height
    fireplaceWidthM: 1.08,
    fireplaceDepthM: 0.42,
    hearthPadWidthM: 1.22,
    hearthPadDepthM: 0.60,
    shelfWidthM: 0.80,                        // storage cabinet/bookshelf along West wall (width along Z)
    shelfHeightM: 1.18,
    shelfDepthM: 0.34,
    interiorCeilingHeightM: ACTIVE_CABIN_SCHEME.interiorCeilingHeightM,
    interiorWidthM: ACTIVE_CABIN_SCHEME.interiorWidthM,
    interiorDepthM: ACTIVE_CABIN_SCHEME.interiorDepthM,
    exteriorScaleRecommendation: 0.84,        // untouched exterior cottage scale
    exteriorObbHalfX: 1.75,
    exteriorObbHalfZ: 1.45,
  }),

  // Wooden Pier — 100% untouched
  pier: Object.freeze({
    walkableWidthM: 2.18,                     // comfortable 2-person coastal pier (~1.65x boy height)
    scaleX: 0.84,
    scaleY: 0.88,
    scaleZ: 1.0,
    plankWidthM: 0.18,
    plankGapM: 0.015,
    postDiameterM: 0.14,
    postHeightAboveDeckM: 0.62,               // mooring bollard height (~0.47x boy height)
    maxBeachTransitionStepM: 0.14,
  }),

  // Stone Steps & Railings — 100% untouched
  stairs: Object.freeze({
    targetRiserHeightM: 0.135,                // <= 0.14 m (<= 0.44x total leg length 0.315 m)
    maxRiserHeightM: 0.14,
    targetTreadDepthM: 0.30,                  // >= foot length (0.230 m) + 0.07 m margin
    minTreadDepthM: 0.28,
    comfortableWidthM: 1.25,
    startZ: 0.60,
    endZ: -4.20,
    startY: 0.826,
    endY: 3.130,
    stepCount: 17,
  }),
  railing: Object.freeze({
    handrailHeightM: 0.68,                    // waist-to-chest safety rail (~0.51x boy height)
  }),

  // Campfire & Props — 100% untouched
  campfire: Object.freeze({
    stoneRingScale: 0.68,
    stoneRingDiameterM: 1.25,
    stoneHeightM: 0.25,
    collisionRadiusM: 0.82,
    logScaleXZ: 0.62,
    logScaleY: 0.36,
    logSeatHeightM: 0.205,
    logLengthM: 1.45,
    logObbHalfX: 0.76,
    logObbHalfZ: 0.22,
  }),

  // Future Props Standards (for any new additions)
  props: Object.freeze({
    bucketHeightM: 0.26,
    bucketDiameterM: 0.24,
  }),
});

/**
 * Shared cabin interior layout coordinates (relative to CABIN_INTERIOR_ORIGIN, floor top at y = 0.06).
 * Imported by cabinInterior.js, contactWorld.js, furnitureInterface.js, and roam.js so visual, collision, and spots stay locked.
 */
export const CABIN_LAYOUT = Object.freeze({
  floorTopY: 0.06,
  halfW: ACTIVE_CABIN_SCHEME.interiorWidthM * 0.5,
  halfD: ACTIVE_CABIN_SCHEME.interiorDepthM * 0.5,
  wallT: ACTIVE_CABIN_SCHEME.wallT,
  bedCenter: ACTIVE_CABIN_SCHEME.bedCenter,
  tableCenter: ACTIVE_CABIN_SCHEME.tableCenter,
  chairCenter: ACTIVE_CABIN_SCHEME.chairCenter,
  shelfCenter: ACTIVE_CABIN_SCHEME.shelfCenter,
  hearthCenter: ACTIVE_CABIN_SCHEME.hearthCenter,
  windowCenterX: ACTIVE_CABIN_SCHEME.windowCenterX,
  rugCenter: ACTIVE_CABIN_SCHEME.rugCenter,
  rugWidthM: ACTIVE_CABIN_SCHEME.rugWidthM,
  rugDepthM: ACTIVE_CABIN_SCHEME.rugDepthM,
  plantCenter: ACTIVE_CABIN_SCHEME.plantCenter,
});
