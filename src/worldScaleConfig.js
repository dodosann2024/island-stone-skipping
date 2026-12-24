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

export const ERGONOMIC_STANDARDS = Object.freeze({
  // Bench (2-seater outdoor timber bench)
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

  // Beach Lounge Chair (low coastal slatted/canvas recliner)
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

  // Regular Indoor Chair
  chair: Object.freeze({
    seatHeightM: 0.190,
    seatWidthM: 0.38,
    seatDepthM: 0.235,
    backrestTopHeightM: 0.555,
  }),

  // Dining / Writing Table
  table: Object.freeze({
    topHeightM: 0.46,                         // seatHeight (0.24) + 0.22 m knee/elbow clearance
    widthM: 0.95,
    depthM: 0.62,
    topThicknessM: 0.05,
    apronClearanceM: 0.41,                    // >= 0.39 m (> seatedKneeTopHeightM 0.370 m)
  }),

  // Bed, Mattress, Pillow, Quilt
  bed: Object.freeze({
    frameWidthM: 1.05,
    frameLengthM: 1.60,                       // lyingFlatTotalLengthM (1.323) + 0.28 m margin
    frameHeightM: 0.16,
    mattressWidthM: 0.98,
    mattressLengthM: 1.52,
    mattressThicknessM: 0.12,
    mattressTopHeightM: 0.28,                 // frame 0.16 + mattress 0.12 = 0.28 m above floor
    pillowWidthM: 0.46,
    pillowDepthM: 0.28,
    pillowHeightM: 0.11,
    quiltWidthM: 0.96,
    quiltLengthM: 1.08,
  }),

  // Wooden Cabin (Exterior & Interior)
  cabin: Object.freeze({
    doorClearWidthM: 0.85,                    // > hat width 0.583 m + 0.27 m passage margin
    doorClearHeightM: 1.68,                   // 1.27x boy height (1.323 m)
    windowSillHeightM: 0.68,                  // well below boy eye level (0.995 m)
    windowWidthM: 1.25,
    windowHeightM: 0.90,
    hearthHeightM: 0.68,
    shelfHeightM: 1.15,
    interiorCeilingHeightM: 2.35,             // 1.78x boy height — cozy cottage proportion
    interiorWidthM: 4.80,
    interiorDepthM: 4.20,
    exteriorScaleRecommendation: 0.84,        // brings exterior roof peak to ~3.87 m & porch door to ~1.65 m
    exteriorObbHalfX: 1.75,
    exteriorObbHalfZ: 1.45,
  }),

  // Wooden Pier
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

  // Stone Steps & Railings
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

  // Campfire & Props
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
 * Imported by cabinInterior.js, contactWorld.js, and roam.js so visual, collision, and spots stay locked.
 */
export const CABIN_LAYOUT = Object.freeze({
  floorTopY: 0.06,
  halfW: ERGONOMIC_STANDARDS.cabin.interiorWidthM * 0.5,   // 2.40 m
  halfD: ERGONOMIC_STANDARDS.cabin.interiorDepthM * 0.5,   // 2.10 m
  wallT: 0.10,
  bedCenter: Object.freeze({ x: -1.55, z: -0.60 }),        // spans x [-2.075, -1.025], z [-1.40, +0.20]
  tableCenter: Object.freeze({ x: 1.18, z: 0.18 }),        // spans x [+0.705, +1.655], z [-0.13, +0.49]
  chairCenter: Object.freeze({ x: 1.18, z: 0.88 }),        // facing -Z toward table
  shelfCenter: Object.freeze({ x: 1.98, z: -1.62 }),       // along north-east corner
  hearthCenter: Object.freeze({ x: -0.62, z: -1.82 }),     // north wall left of window
  windowCenterX: 0.68,                                     // north wall right of hearth
});
