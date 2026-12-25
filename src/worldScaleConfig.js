/**
 * Unified World Scale Standard Configuration — Scheme C (Normal Adult Human World + 85% Child)
 *
 * Single source of truth for all island architecture, furniture, facilities, and props.
 * World unit: 1 Three.js unit = 1.000 meter.
 * Baseline: Normal 1.75 m adult human world inhabited by a child protagonist at 85% uniform scale
 * (BOY_SCALE = 1.1475 = 1.35 * 0.85 -> 1.1244 m with hat, 0.9860 m true crown without hat).
 *
 * Rules:
 * - Architecture and furniture follow true normal adult human dimensions (1.75 m baseline).
 * - Never shrink furniture, doors, or rooms to force child feet to touch the floor.
 * - Child protagonist uses uniform 85% scale (zero leg stretching or head/body distortion).
 * - Natural elements (palms, rocks, terrain) keep organic variation without uniform island scaling.
 */

export const ADULT_REFERENCE_HEIGHT_M = 1.75;
export const BASE_BOY_SCALE = 1.35;
export const BOY_SCALE_FACTOR = 0.85;
export const BOY_SCALE = BASE_BOY_SCALE * BOY_SCALE_FACTOR; // 1.1475

const F = BOY_SCALE_FACTOR;

export const BOY_ANTHROPOMETRICS = Object.freeze({
  scaleFactor: F,
  modelScale: BOY_SCALE,

  // 1. Total height (m) — 85% uniform scale of straw_hat_boy_rigged.glb
  totalHeightWithHatM: +(1.3228 * F).toFixed(4),           // 1.1244 m
  totalHeightWithoutHatCrownM: +(1.1600 * F).toFixed(4),   // 0.9860 m
  eyeHeightApproxM: +(0.995 * F).toFixed(4),               // 0.8458 m

  // 2. Head dimensions (m)
  headWithHatWidthM: +(0.5834 * F).toFixed(4),             // 0.4959 m
  headWithHatDepthM: +(0.5501 * F).toFixed(4),             // 0.4676 m
  headWithHatHeightM: +(0.471 * F).toFixed(4),             // 0.4004 m
  headSkullBandHeightM: +(0.350 * F).toFixed(4),           // 0.2975 m
  hatBrimMinYM: +(1.0601 * F).toFixed(4),                  // 0.9011 m

  // 3. Shoulder width (m)
  shoulderOuterWidthM: +(0.3681 * F).toFixed(4),           // 0.3129 m
  shoulderJointSpanM: +(0.2564 * F).toFixed(4),            // 0.2179 m

  // 4. Chest width & depth (m)
  chestWidthM: +(0.3194 * F).toFixed(4),                   // 0.2715 m
  chestDepthM: +(0.2423 * F).toFixed(4),                   // 0.2060 m

  // 5. Hip / pelvis width & depth (m)
  pelvisHeightM: +(0.4117 * F).toFixed(4),                 // 0.3500 m
  standingPelvisHeightM: +(0.398 * F).toFixed(4),          // 0.3383 m
  pelvisMeshWidthM: +(0.3245 * F).toFixed(4),              // 0.2758 m
  hipOuterSliceWidthM: +(0.4397 * F).toFixed(4),           // 0.3737 m
  hipJointSpanM: +(0.1674 * F).toFixed(4),                 // 0.1423 m
  hipDepthM: +(0.2178 * F).toFixed(4),                     // 0.1851 m

  // 6-7. Lower limb bone lengths (m)
  thighLengthM: +(0.1626 * F).toFixed(4),                  // 0.1382 m
  shinLengthM: +(0.1527 * F).toFixed(4),                   // 0.1298 m
  totalLegLengthM: +(0.3153 * F).toFixed(4),               // 0.2680 m

  // 8. Foot dimensions (m, actual skinned shoe sole)
  footLengthM: +(0.2302 * F).toFixed(4),                   // 0.1957 m
  footWidthM: +(0.1464 * F).toFixed(4),                    // 0.1244 m
  ankleHeightM: +(0.0972 * F).toFixed(4),                  // 0.0826 m
  soleBelowFootM: +(0.1005 * F).toFixed(4),                // 0.0854 m

  // 9. Arm length (m)
  upperArmLengthM: +(0.1535 * F).toFixed(4),               // 0.1305 m
  forearmLengthM: +(0.1323 * F).toFixed(4),                // 0.1125 m
  handLengthM: +(0.1334 * F).toFixed(4),                   // 0.1134 m
  totalArmLengthM: +(0.4192 * F).toFixed(4),               // 0.3563 m

  // 10. Natural standing hand height (m above ground)
  standingWristHeightM: +(0.486 * F).toFixed(4),           // 0.4131 m
  standingPalmCenterHeightM: +(0.424 * F).toFixed(4),      // 0.3604 m
  standingFingertipHeightM: +(0.3616 * F).toFixed(4),      // 0.3074 m

  // 11. Natural child knee-reach threshold (above this seat height, child feet dangle naturally)
  naturalFootReachSeatHeightM: +(0.215 * F).toFixed(4),    // ~0.183 m
  climbThresholdSeatHeightM: +(0.4117 * F * 0.92).toFixed(4), // ~0.322 m (adult seats 0.36-0.45 m trigger climb-up!)

  // 12. Lying occupied dimensions (m)
  lyingFlatTotalLengthM: +(1.3228 * F).toFixed(4),         // 1.1244 m
  lyingFlatBodyLengthExclHatBrimM: +(1.2828 * F).toFixed(4),
  lyingSupineShoulderWidthM: +(0.3681 * F).toFixed(4),     // 0.3129 m
});

/**
 * Cabin spatial scale schemes.
 * Active scheme is adultHuman (Scheme C: 5.20 x 4.00 x 2.60 m normal adult residential cottage).
 */
export const CABIN_SCHEMES = Object.freeze({
  adultHuman: Object.freeze({
    id: "adultHuman",
    label: "Scheme C — Normal Adult Residential Cottage (5.20 × 4.00 × 2.60 m)",
    interiorWidthM: 5.20,
    interiorDepthM: 4.00,
    interiorCeilingHeightM: 2.60,
    doorClearWidthM: 0.85,
    doorClearHeightM: 2.05,
    wallT: 0.10,
    bedCenter: Object.freeze({ x: -1.86, z: -0.78 }),
    tableCenter: Object.freeze({ x: 1.38, z: 0.36 }),
    chairCenter: Object.freeze({ x: 1.38, z: 0.96 }),
    shelfCenter: Object.freeze({ x: -2.24, z: 1.24 }),
    hearthCenter: Object.freeze({ x: 1.62, z: -1.52 }),
    windowCenterX: -0.22,
    rugCenter: Object.freeze({ x: -0.22, z: 0.30 }),
    rugWidthM: 1.60,
    rugDepthM: 1.20,
    plantCenter: Object.freeze({ x: -2.14, z: 0.52 }),
  }),
  // Retained for historical comparison reference
  standard: Object.freeze({
    id: "standard",
    label: "Legacy Miniature Standard (4.20 × 3.30 × 2.15 m)",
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
});

export const ACTIVE_CABIN_SCHEME = CABIN_SCHEMES.adultHuman;

/**
 * Normal Adult Human World Architectural & Furniture Standards (1.75 m adult baseline).
 */
export const ERGONOMIC_STANDARDS = Object.freeze({
  // 1. Seaside Wooden Bench (normal 2-3 seater adult park/coastal bench)
  bench: Object.freeze({
    overallWidthM: 1.65,
    clearSeatWidthM: 1.48,
    seatHeightM: 0.44,                        // Normal adult bench seat height (child climbs up & dangles feet naturally)
    seatDepthM: 0.45,
    backrestTopHeightM: 0.86,
    backrestAngleDeg: 11,
    armrestTopHeightM: 0.64,
    overallDepthM: 0.64,
    legSectionM: 0.055,
    glbScale: Object.freeze([0.825, 0.72, 0.68]), // bench.glb [2.00, 1.206, 0.948] -> [1.65, 0.868, 0.645]
    obbHalfX: 0.86,
    obbHalfZ: 0.36,
  }),

  // 2. Beach Lounge Chair (normal adult coastal recliner)
  loungeChair: Object.freeze({
    overallWidthM: 0.72,
    usableSlingWidthM: 0.60,
    overallLengthM: 1.92,
    usableSlingContourLengthM: 1.96,
    seatHipHeightM: 0.36,
    footEndHeightM: 0.34,
    backrestTopHeightM: 1.02,
    backrestReclineDeg: 30,
    railWidthM: 0.044,
    railHeightM: 0.055,
    glbScale: Object.freeze([1.07, 1.38, 1.24]), // lounge_chair_s0.glb [0.674, 0.74, 1.551] -> [0.721, 1.021, 1.923]
    obbHalfX: 0.40,
    obbHalfZ: 1.00,
  }),

  // 3. Regular Indoor Chair (normal adult spindle-back chair + optional 0.06 m woven child cushion)
  chair: Object.freeze({
    seatHeightM: 0.44,                        // Normal adult chair seat height
    cushionThicknessM: 0.06,                  // Tasteful woven seat cushion so child sits naturally at 0.74 m desk
    seatWidthM: 0.45,
    seatDepthM: 0.44,
    backrestTopHeightM: 0.88,
  }),

  // 4. Writing / Dining Table (normal adult desk height)
  table: Object.freeze({
    topHeightM: 0.74,                         // Normal adult desk/table height (0.72-0.76 m)
    widthM: 1.20,
    depthM: 0.70,
    topThicknessM: 0.036,
    apronClearanceM: 0.66,
  }),

  // 5. Normal Adult Single Bed (1.95 m L x 1.00 m W, mattress top 0.45 m)
  bed: Object.freeze({
    frameWidthM: 1.00,
    frameLengthM: 1.95,
    frameHeightM: 0.27,                       // 0.16 m under-bed clearance + 0.11 m side rail/slat deck
    underBedClearanceM: 0.16,
    headboardHeightM: 1.02,
    footboardHeightM: 0.54,
    mattressWidthM: 0.94,
    mattressLengthM: 1.88,
    mattressThicknessM: 0.18,
    mattressTopHeightM: 0.45,                 // 0.27 m frame + 0.18 m mattress = 0.45 m adult bed height
    pillowWidthM: 0.65,
    pillowDepthM: 0.42,
    pillowHeightM: 0.14,
    quiltWidthM: 0.96,
    quiltLengthM: 1.32,
  }),

  // 6. Wooden Cabin (Exterior & Interior — Normal Adult Residential Scale)
  cabin: Object.freeze({
    doorClearWidthM: ACTIVE_CABIN_SCHEME.doorClearWidthM,       // 0.85 m
    doorClearHeightM: ACTIVE_CABIN_SCHEME.doorClearHeightM,     // 2.05 m
    doorHandleHeightM: 0.98,                                    // Normal adult doorknob height
    windowSillHeightM: 0.90,                                    // Normal adult sill (0.85-0.95 m)
    windowWidthM: 1.30,
    windowHeightM: 1.15,                                        // Top at 2.05 m (aligned with door lintel!)
    hearthHeightM: 1.22,                                        // Normal adult brick fireplace mantel
    fireplaceWidthM: 1.25,
    fireplaceDepthM: 0.65,
    hearthPadWidthM: 1.42,
    hearthPadDepthM: 0.78,
    fireboxWidthM: 0.72,
    fireboxHeightM: 0.62,
    fireboxDepthM: 0.42,
    shelfWidthM: 0.95,                                          // Storage cabinet along West wall (width along Z)
    shelfHeightM: 1.60,                                         // Normal adult cabinet height (1.40-1.80 m)
    shelfDepthM: 0.42,
    wainscotHeightM: 0.95,                                      // Adult chair-rail wainscotting height
    floorPlankWidthM: 0.14,
    wallPlankWidthM: 0.15,
    interiorCeilingHeightM: ACTIVE_CABIN_SCHEME.interiorCeilingHeightM, // 2.60 m
    interiorWidthM: ACTIVE_CABIN_SCHEME.interiorWidthM,                 // 5.20 m
    interiorDepthM: ACTIVE_CABIN_SCHEME.interiorDepthM,                 // 4.00 m
    exteriorScaleRecommendation: 1.15,                          // Matches 5.20 x 4.00 x 2.60 m adult interior & 2.05 m door
    exteriorObbHalfX: 2.28,
    exteriorObbHalfZ: 1.98,
  }),

  // 7. Wooden Pier (restored near 0.96-1.0x adult coastal pier; preserves stone-skipping tip!)
  pier: Object.freeze({
    walkableWidthM: 2.45,
    scaleX: 0.96,
    scaleY: 0.98,
    scaleZ: 1.0,
    plankWidthM: 0.20,
    plankGapM: 0.016,
    postDiameterM: 0.16,
    postHeightAboveDeckM: 0.80,
    maxBeachTransitionStepM: 0.16,
  }),

  // 8. Stone Steps & Adult Safety Railings
  stairs: Object.freeze({
    targetRiserHeightM: 0.154,                // 15 steps over 2.304 m -> 0.1536 m natural adult riser
    maxRiserHeightM: 0.165,
    targetTreadDepthM: 0.30,
    minTreadDepthM: 0.28,
    comfortableWidthM: 1.35,
    startZ: 0.60,
    endZ: -4.20,
    startY: 0.826,
    endY: 3.130,
    stepCount: 15,
  }),
  railing: Object.freeze({
    handrailHeightM: 0.95,                    // Normal adult safety railing height (0.95 m)
    childHandrailHeightM: 0.62,               // Secondary child-ergonomic wooden handrail (DEF-015, within 0.83 m reach)
  }),

  // 9. Campfire Ring & Natural Cylindrical Timber Log
  campfire: Object.freeze({
    stoneRingScale: 0.74,                     // ~1.35 m dia, ~0.27 m stone height
    stoneRingDiameterM: 1.35,
    stoneHeightM: 0.27,
    collisionRadiusM: 0.88,
    logScaleX: 0.76,                          // 2.30 * 0.76 = 1.75 m length
    logScaleY: 0.61,                          // 0.594 * 0.61 = 0.362 m height (cylindrical, NOT squashed!)
    logScaleZ: 0.55,                          // 0.688 * 0.55 = 0.378 m depth
    logSeatHeightM: 0.36,
    logLengthM: 1.75,
    logObbHalfX: 0.90,
    logObbHalfZ: 0.22,
  }),

  // 10. Everyday Adult-Scale Living Props
  props: Object.freeze({
    mugHeightM: 0.095,
    mugRadiusM: 0.040,
    bookWidthM: 0.18,
    bookDepthM: 0.25,
    bookHeightM: 0.028,
    pottedPlantHeightM: 0.62,
    lanternHeightM: 0.26,
    bucketHeightM: 0.30,
    bucketDiameterM: 0.28,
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

/**
 * Canonical Production GLB Asset Registry (DEF-021 / DEF-022).
 * Only these 10 active GLBs ship in public/models/; legacy bench_s0.glb & lounge_chair.glb removed.
 */
export const CANONICAL_GLB_ASSETS = Object.freeze({
  protagonist: "straw_hat_boy_rigged.glb",
  islandBase: "island_base.glb",
  woodenCabin: "wooden_cabin.glb",
  woodenPier: "wooden_pier.glb",
  lighthouse: "lighthouse.glb",
  coconutPalm: "coconut_palm.glb",
  seasideBench: "bench.glb",
  beachLounger: "lounge_chair_s0.glb",
  campfireRing: "campfire.glb",
  campfireLog: "campfire_log.glb",
});
