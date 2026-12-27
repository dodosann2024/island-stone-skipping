import * as THREE from "three";
import { CABIN_INTERIOR_ORIGIN } from "./cabinInterior.js";
import { ERGONOMIC_STANDARDS, CABIN_LAYOUT, BOY_SCALE_FACTOR, BOY_ANTHROPOMETRICS } from "./worldScaleConfig.js";
import {
  createContactShadow,
  sampleSupportY,
} from "./physics/restSupport.js";
import { createLoungeSling } from "./softSurfaces.js";
import { createSitSolver } from "./physics/sitSolver.js";
import { createSitStateMachine } from "./physics/sitStateMachine.js";
import { createBonePipeline } from "./physics/bonePipeline.js";
import { buildUnifiedFurnitureDescriptor, getLoungeLocalFrame } from "./physics/furnitureInterface.js";
import { createNavPlanner } from "./physics/navPlanner.js";
import { createLifeSense } from "./physics/lifeSense.js";
import { createSkinnedPenetrationAuditor } from "./physics/skinnedPenetrationAudit.js";
import { createChildAccessories } from "./physics/childAccessories.js";
import { getSoftBodyDiagnostics, sampleSoftSurfaceHeight } from "./physics/softSurfaces.js";
import { createChildStairWalker } from "./physics/childStairWalker.js";
import { createLocomotionController } from "./physics/locomotion.js";
import { createCameraController } from "./physics/cameraController.js";

const WALK_SPEED = +(2.15 * BOY_SCALE_FACTOR).toFixed(2); // 1.83 m/s natural 85% child walk
const BOY_RADIUS = +(0.28 * BOY_SCALE_FACTOR).toFixed(3); // 0.238 m calibrated 85% child collision radius
const CHILD_STRIDE_M = +(0.42 * BOY_SCALE_FACTOR).toFixed(3); // 0.357 m calibrated 85% child stride

const PALM_SPOTS = [
  [8.2, 5.1], [8.4, -1.2], [-8.0, 5.2], [-7.0, 0.0], [3.8, -4.8], [-6.1, -5.8],
];

function dist2(ax, az, bx, bz) {
  const dx = ax - bx;
  const dz = az - bz;
  return dx * dx + dz * dz;
}

function angLerp(a, b, t) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

/**
 * Free-roam island life: walking, collision, facility interactions, poses, cabin.
 */
export function createRoamSystem(ctx) {
  const {
    scene,
    camera,
    controls,
    walkMap,
    cabinInterior,
    modularIsland,
    audio,
    getBoy,
    getBones,
    getMixer,
    getActions,
    playClip,
    pierSpot,
    getBodyProxies,
    getContactWorld,
  } = ctx;

  const restQ = {};
  const restP = {};
  let restCaptured = false;

  const keys = new Set();
  const joy = { x: 0, y: 0, active: false };
  let clickTarget = null;
  let marker = null;
  let enabled = false;
  let pose = "stand"; // stand | walk | sit | lounge | warm | lie | cabin
  let bedPhase = "none"; // none | removing_props | reclining | sleeping | waking_sit | wearing_props | exiting
  let facility = null;
  let insideCabin = false;
  let lookout = false;
  let beaconOn = true;
  let yaw = 0;
  let lastSurface = "sand";
  let followCam = true;
  let camYawOffset = 0;
  let exitingPose = false;
  let restBlend = 0;
  let restBlendTarget = 0;
  let restKind = null;
  let restSettled = false;
  let restBlendStamp = 0;
  let lastElapsed = 0;
  let walkingNow = false;
  const restFrom = new THREE.Vector3();
  const restTo = new THREE.Vector3();
  let restFromYaw = 0;
  let restToYaw = 0;
  const loungeDeformer = modularIsland?.loungeChair ? createLoungeSling(modularIsland.loungeChair) : null;
  const contactShadow = createContactShadow(scene);
  const sitSolver = createSitSolver({ scene, getBoy, getBones });
  const bonePipeline = createBonePipeline();
  const lifeSense = createLifeSense({ getBoy, getBones });
  const penetrationAuditor = createSkinnedPenetrationAuditor({
    scene: ctx.scene,
    getBoy,
    getBones,
    groundY,
    modularIsland,
    cabinInterior,
    getChildAccessories: () => childAccessories,
    loungeGndY: 0.20,
  });
  const childAccessories = createChildAccessories({ scene, getBoy, getBones });
  const stairWalker = createChildStairWalker({ onFootStrike: (ev) => audio.onFootStrike(ev) });
  const cameraController = createCameraController({
    camera,
    controls,
    getContactWorld,
  });
  let locomotion = null;
  let lastStairInfo = { active: false };
  let sitStateMachine = null;
  let pendingMoveIntent = null;

  const boyPos = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const camGoal = new THREE.Vector3();
  const tgtGoal = new THREE.Vector3();
  const groundRay = new THREE.Raycaster();
  const groundOrigin = new THREE.Vector3();
  const groundDir = new THREE.Vector3(0, -1, 0);

  const S = ERGONOMIC_STANDARDS;
  const _initGround = (x, z, fb = 0.2) => {
    if (modularIsland?.islandBase) {
      groundOrigin.set(x, 14, z);
      groundRay.set(groundOrigin, groundDir);
      const hits = groundRay.intersectObject(modularIsland.islandBase, true);
      for (const h of hits) {
        if (h.object.isMesh) return h.point.y;
      }
    }
    return fb;
  };
  const benchGndY = _initGround(2.75, 7.55, 0.19);
  const loungeGndY = _initGround(5.4, 6.9, 0.19);
  const loungeFrame = getLoungeLocalFrame(modularIsland?.loungeChair, loungeGndY);
  const logGndY = _initGround(-6.1, 5.75, 0.18);
  const cabinPorchGndY = _initGround(5.20, 2.99, 1.65);

  const facilities = [
    {
      id: "campfire",
      label: "坐在篝火旁",
      hint: "在横木上坐下暖手",
      pos: new THREE.Vector3(-6.06, logGndY, 5.78),
      approach: new THREE.Vector3(-5.60, logGndY, 6.45),
      radius: 2.15,
      yaw: Math.atan2(-4.2 - -6.06, 7.0 - 5.78),
      kind: "sitWarm",
    },
    {
      id: "lounge",
      label: "躺上躺椅",
      hint: "躺着看海",
      pos: new THREE.Vector3(loungeFrame.liePoint.x, loungeGndY + 0.026, loungeFrame.liePoint.z),
      approach: new THREE.Vector3(loungeFrame.approachPoint.x, _initGround(loungeFrame.approachPoint.x, loungeFrame.approachPoint.z, loungeGndY), loungeFrame.approachPoint.z),
      radius: 1.95,
      yaw: loungeFrame.yaw,
      kind: "lounge",
    },
    {
      id: "bench",
      label: "坐上木长椅",
      hint: "望向栈桥与潟湖",
      pos: new THREE.Vector3(2.75 + Math.sin(-0.18) * 0.12, benchGndY, 7.55 + Math.cos(-0.18) * 0.12),
      approach: new THREE.Vector3(2.64, benchGndY, 8.26),
      radius: 1.85,
      yaw: -0.18,
      kind: "sit",
    },
    {
      id: "cabin",
      label: "走进小木屋",
      hint: "推门进屋歇一歇",
      pos: new THREE.Vector3(4.95, cabinPorchGndY, 3.45),
      approach: new THREE.Vector3(4.95, cabinPorchGndY, 3.45),
      radius: 2.05,
      yaw: -0.38,
      kind: "cabin",
    },
    {
      id: "lighthouse",
      label: "灯塔瞭望",
      hint: "开关暖光灯塔 / 登上阳台",
      pos: new THREE.Vector3(-2.0, 4.55, -6.15),
      approach: new THREE.Vector3(-2.15, 4.55, -6.05),
      radius: 2.35,
      yaw: 0.25,
      kind: "lighthouse",
    },
    {
      id: "pier",
      label: "开始打水漂",
      hint: "走到栈桥尽头瞄准",
      pos: pierSpot.clone(),
      approach: pierSpot.clone(),
      radius: 1.7,
      yaw: 0,
      kind: "pier",
    },
  ];

  const cabinFacilities = [
    {
      id: "bed",
      label: "在床上休息",
      hint: "坐下或躺下",
      pos: cabinInterior.spots.bedSit.clone(),
      approach: cabinInterior.spots.bedSit.clone(),
      radius: 1.6,
      yaw: 0.2,
      kind: "bed",
    },
    {
      id: "chair",
      label: "坐在木椅上",
      hint: "在桌边歇一会儿",
      pos: cabinInterior.spots.chair.clone(),
      approach: cabinInterior.spots.chair.clone(),
      radius: 1.35,
      yaw: Math.PI,
      kind: "chair",
    },
    {
      id: "exitCabin",
      label: "走出小屋",
      hint: "回到门廊",
      pos: cabinInterior.spots.door.clone(),
      approach: cabinInterior.spots.door.clone(),
      radius: 1.5,
      yaw: 0,
      kind: "exitCabin",
    },
  ];

  function captureRest() {
    if (restCaptured) return;
    const bones = getBones();
    if (!bones.Pelvis) return;
    const root = getBoy();
    root.traverse((obj) => {
      if (obj.isSkinnedMesh && obj.skeleton) obj.skeleton.pose();
    });
    root.traverse((obj) => {
      if (obj.isBone) {
        restQ[obj.name] = obj.quaternion.clone();
        restP[obj.name] = obj.position.clone();
      }
    });
    restCaptured = true;
    sitSolver.captureRestPose?.();
  }

  function resetBones() {
    const root = getBoy();
    if (!root) return;
    root.traverse((obj) => {
      if (obj.isBone && restQ[obj.name]) {
        obj.quaternion.copy(restQ[obj.name]);
        obj.position.copy(restP[obj.name]);
      }
    });
  }

  function bone(name) {
    const bones = getBones();
    return bones[name] || null;
  }

  function ensureLocomotion() {
    if (locomotion) return locomotion;
    locomotion = createLocomotionController({
      getBoy,
      getBones,
      getBodyProxies,
      getGroundY: (x, z) => groundY(x, z),
      tryMovePos: (nx, nz, stepDt) => {
        tryMove(nx, nz, stepDt);
        return boyPos;
      },
      bonePipeline,
      getSurfaceMaterial: (x, z, y) => {
        if (insideCabin) return cabinInterior?.isOnRug?.(x, z) ? "cabin_rug" : "cabin_wood";
        return walkMap.surfaceKind(x, z, y);
      },
      onFootStrike: (ev) => {
        lastSurface = ev.surfaceMaterial;
        audio.onFootStrike(ev);
        if (!insideCabin && ev.worldPos.y < 0.08 && ev.worldPos.y > -0.14) audio.playWading();
      },
    });
    locomotion.syncFromExternal(boyPos, yaw);
    return locomotion;
  }

  function applyWalkPose(_elapsed, _speed01) {
    const loco = ensureLocomotion();
    loco.applyPose();
  }

  function restArmsOnLap(blend, elapsed, warm = false, cozyBench = false) {
    const armL = bone("UpperArmL");
    const armR = bone("UpperArmR");
    const foreL = bone("ForearmL");
    const foreR = bone("ForearmR");
    const handL = bone("HandL");
    const handR = bone("HandR");
    const sway = warm ? Math.sin(elapsed * 1.7) * 0.03 : Math.sin(elapsed * 0.85) * 0.012;

    if (warm) {
      // Campfire warming: lean slightly forward with both elbows bent forward toward the fire
      if (armL) { armL.rotation.x -= (0.48 + sway) * blend; armL.rotation.z += 0.08 * blend; }
      if (armR) { armR.rotation.x -= (0.48 - sway) * blend; armR.rotation.z -= 0.08 * blend; }
      if (foreL) { foreL.rotation.x += 0.72 * blend; foreL.rotation.z -= 0.22 * blend; }
      if (foreR) { foreR.rotation.x += 0.72 * blend; foreR.rotation.z += 0.22 * blend; }
      if (handL) handL.rotation.x -= 0.12 * blend;
      if (handR) handR.rotation.x -= 0.12 * blend;
      return;
    }

    if (cozyBench) {
      // Cozy seaside bench:
      // Left arm propped back/out onto the mossy wooden seat plank beside his hip (palm resting on wood),
      // right arm dropped softly along his reclined torso with hand resting loosely on his right thigh/lap.
      if (armL) {
        armL.rotation.x += (0.36 + sway) * blend;
        armL.rotation.z += 0.30 * blend;
      }
      if (foreL) {
        foreL.rotation.x += 0.06 * blend;
        foreL.rotation.z -= 0.04 * blend;
      }
      if (handL) {
        handL.rotation.x -= 0.32 * blend;
        handL.rotation.z -= 0.12 * blend;
      }

      if (armR) {
        armR.rotation.x += (0.42 - sway) * blend;
        armR.rotation.z -= 0.08 * blend;
      }
      if (foreR) {
        foreR.rotation.x += 0.44 * blend;
        foreR.rotation.z += 0.48 * blend;
      }
      if (handR) handR.rotation.x += 0.18 * blend;
      return;
    }

    // Relaxed indoor chair / bed sit: subtle natural asymmetry on lap
    if (armL) {
      armL.rotation.x -= (0.22 + sway) * blend;
      armL.rotation.z += 0.10 * blend;
    }
    if (foreL) {
      foreL.rotation.x += 0.72 * blend;
      foreL.rotation.z -= 0.28 * blend;
    }
    if (armR) {
      armR.rotation.x -= (0.14 - sway) * blend;
      armR.rotation.z -= 0.12 * blend;
    }
    if (foreR) {
      foreR.rotation.x += 0.56 * blend;
      foreR.rotation.z += 0.22 * blend;
    }
    if (handL) handL.rotation.x += 0.14 * blend;
    if (handR) handR.rotation.x += 0.12 * blend;
  }

  sitStateMachine = createSitStateMachine({
    sitSolver,
    getBoy,
    applyWalkPose,
    bonePipeline,
  });

  function buildFurnitureDescriptor(kindId) {
    return buildUnifiedFurnitureDescriptor(kindId, { modularIsland, groundY, benchGndY, logGndY, loungeGndY });
  }

  function applySitPose(warm, elapsed, drop = 0.16, thigh = 1.42, shin = -1.22, blend = 1, style = "bench") {
    const isBench = !warm && style === "bench";
    const isChair = !warm && style === "chair";
    const pelvis = bone("Pelvis");
    const spine = bone("Spine");
    const chest = bone("Chest");
    const neck = bone("Neck");
    const head = bone("Head");
    const thighL = bone("ThighL");
    const thighR = bone("ThighR");
    const shinL = bone("ShinL");
    const shinR = bone("ShinR");
    const footL = bone("FootL");
    const footR = bone("FootR");

    // Cozy slouched recline into the mossy backrest (~26 deg total on bench, ~11 deg on chair; zero backrest clipping)
    const pelvisLean = isBench ? -0.24 : isChair ? -0.11 : 0.0;
    const spineLean = warm ? 0.08 : isBench ? -0.15 : isChair ? -0.05 : -0.03;
    const chestLean = isBench ? -0.08 : isChair ? -0.03 : 0.0;

    if (pelvis) {
      pelvis.position.y -= drop * blend;
      pelvis.rotation.x += pelvisLean * blend;
    }
    if (spine) {
      spine.rotation.x += spineLean * blend;
      if (isBench) {
        spine.rotation.y += 0.06 * blend;
        spine.rotation.z += 0.03 * blend;
      } else if (isChair) {
        spine.rotation.y -= 0.04 * blend;
      }
    }
    const breath = Math.sin(elapsed * 1.4) * 0.018;
    if (chest) {
      chest.rotation.x += (chestLean + breath) * blend;
    }

    // Relaxed asymmetric legs: lazy forward-stretched bench legs (open knees ~115-128 deg, zero shin-to-wood clipping!)
    const thighBase = thigh + pelvisLean; // keep thighs resting cleanly on seat pan while pelvis reclines
    if (isBench) {
      if (thighL) {
        thighL.rotation.x -= (thighBase - 0.16) * blend;
        thighL.rotation.z -= 0.11 * blend;
      }
      if (thighR) {
        thighR.rotation.x -= (thighBase - 0.09) * blend;
        thighR.rotation.z += 0.09 * blend;
      }
      // Open knees lazily forward past the front plank while keeping both sandals flat on the beach sand
      if (shinL) shinL.rotation.x += -0.76 * blend;
      if (shinR) shinR.rotation.x += -0.89 * blend;
      if (footL) {
        footL.rotation.x += 0.36 * blend;
        footL.rotation.z += 0.09 * blend;
      }
      if (footR) {
        footR.rotation.x += 0.34 * blend;
        footR.rotation.z -= 0.07 * blend;
      }
    } else if (isChair) {
      if (thighL) {
        thighL.rotation.x -= (thighBase - 0.04) * blend;
        thighL.rotation.z -= 0.08 * blend;
      }
      if (thighR) {
        thighR.rotation.x -= (thighBase + 0.03) * blend;
        thighR.rotation.z += 0.07 * blend;
      }
      if (shinL) shinL.rotation.x += (shin + 0.16) * blend;
      if (shinR) shinR.rotation.x += (shin - 0.04) * blend;
      if (footL) {
        footL.rotation.x += 0.26 * blend;
        footL.rotation.z += 0.08 * blend;
      }
      if (footR) {
        footR.rotation.x += 0.18 * blend;
        footR.rotation.z -= 0.06 * blend;
      }
    } else {
      if (thighL) thighL.rotation.x -= thigh * blend;
      if (thighR) thighR.rotation.x -= thigh * blend;
      if (shinL) shinL.rotation.x += shin * blend;
      if (shinR) shinR.rotation.x += shin * blend;
      if (footL) footL.rotation.x += 0.22 * blend;
      if (footR) footR.rotation.x += 0.22 * blend;
    }

    restArmsOnLap(blend, elapsed, warm, isBench);

    // Gentle relaxed head posture & gaze toward the ocean breeze
    if (warm) {
      if (head) head.rotation.x += (0.08 + Math.sin(elapsed * 1.3) * 0.03) * blend;
    } else if (isBench) {
      if (neck) neck.rotation.x += 0.08 * blend;
      if (head) {
        head.rotation.x += 0.07 * blend;
        head.rotation.z -= 0.07 * blend;
        head.rotation.y += (0.18 + Math.sin(elapsed * 0.45) * 0.05) * blend;
      }
    } else if (isChair) {
      if (neck) neck.rotation.x += 0.05 * blend;
      if (head) {
        head.rotation.x += 0.06 * blend;
        head.rotation.z += 0.04 * blend;
        head.rotation.y += (-0.08 + Math.sin(elapsed * 0.4) * 0.03) * blend;
      }
    }
  }

  function applyLoungePose(elapsed, blend = 1) {
    // Capture & reset bones to canonical rest pose before additive deltas (prevents first-visit runaway rotation!)
    sitSolver.captureRestPose?.();
    sitSolver.resetToRest?.();
    // Lazy, deeply relaxed seaside lounging pose matched flush to vintage lounge_chair_s0.glb
    const sit = easeInOut(THREE.MathUtils.clamp(blend / 0.34, 0, 1));
    const recline = easeInOut(THREE.MathUtils.clamp((blend - 0.18) / 0.62, 0, 1));
    const settle = easeInOut(THREE.MathUtils.clamp((blend - 0.68) / 0.32, 0, 1));

    const pelvis = bone("Pelvis");
    if (pelvis) {
      pelvis.position.y -= 0.030 * sit + 0.018 * recline + 0.006 * settle;
      pelvis.rotation.x -= 0.18 * sit + 0.62 * recline;
    }

    // Subtle relaxed spine curve + casual twist into the striped canvas
    const spine = bone("Spine");
    const chest = bone("Chest");
    // Stage 12: relax upper spine & chest smoothly back into reclined canvas backrest
    if (spine) {
      spine.rotation.x -= 0.095 * recline;
      spine.rotation.y += 0.035 * recline;
      spine.rotation.z += 0.025 * recline;
    }
    if (chest) {
      chest.rotation.x -= 0.085 * recline;
      chest.rotation.y += 0.025 * recline;
    }

    // Lazy asymmetric beach legs:
    // - Left leg stretched lazily along the canvas with soft knee bend & foot flopped outward
    // - Right knee bent comfortably up (~40 deg) resting casually on the canvas
    const thighL = bone("ThighL");
    const thighR = bone("ThighR");
    const shinL = bone("ShinL");
    const shinR = bone("ShinR");
    // Relaxed legs resting FLUSH along the lower striped canvas (zero floating gap!)
    if (thighL) {
      thighL.rotation.x -= 0.44 * sit + 0.08 * recline;
      thighL.rotation.z -= 0.05 * recline;
    }
    if (shinL) {
      shinL.rotation.x += -0.34 * sit + 0.26 * recline;
    }
    if (thighR) {
      thighR.rotation.x -= 0.44 * sit + 0.22 * recline;
      thighR.rotation.z += 0.07 * recline;
    }
    if (shinR) {
      shinR.rotation.x += -0.34 * sit - 0.28 * recline;
    }

    // Relaxed, asymmetric ankles
    const footL = bone("FootL");
    const footR = bone("FootR");
    if (footL) {
      footL.rotation.x += 0.14 * sit + 0.34 * recline;
      footL.rotation.z += 0.24 * recline;
    }
    if (footR) {
      footR.rotation.x += 0.10 * sit + 0.06 * recline;
      footR.rotation.z -= 0.12 * recline;
    }

    // Cozy asymmetric arms (with natural forward elbow flexion):
    // - Left arm bent lazily inward with hand resting comfortably on his belly
    // - Right arm draped casually outward along the canvas/hip
    const armL = bone("UpperArmL");
    const armR = bone("UpperArmR");
    const foreL = bone("ForearmL");
    const foreR = bone("ForearmR");
    const handL = bone("HandL");
    const handR = bone("HandR");
    if (armL) {
      armL.rotation.x -= 0.10 * sit + 0.08 * recline;
      armL.rotation.z -= 0.06 * sit + 0.06 * recline;
    }
    if (foreL) {
      foreL.rotation.x += 0.24 * sit + 0.58 * recline;
      foreL.rotation.z -= 0.16 * recline;
    }
    if (handL) handL.rotation.x += 0.14 * recline;

    if (armR) {
      armR.rotation.x += 0.16 * recline;
      armR.rotation.z -= 0.06 * sit + 0.08 * recline;
    }
    if (foreR) {
      foreR.rotation.x += 0.32 * recline;
      foreR.rotation.z += 0.12 * recline;
    }
    if (handR) handR.rotation.x += 0.12 * recline;

    // Stage 12: head & neck relaxed back onto upper backrest canvas (hat brim still clears wood frame)
    const neck = bone("Neck");
    const head = bone("Head");
    if (neck) neck.rotation.x += 0.09 * recline;
    if (head) {
      head.rotation.x += 0.08 * recline;
      head.rotation.z += 0.07 * recline;
      head.rotation.y += (0.10 + Math.sin(elapsed * 0.37) * 0.045) * recline;
    }

    // Gentle multi-frequency slow seaside breathing (pure rotation, 0 bone stretch)
    const breath = (0.65 * Math.sin(elapsed * 1.25) + 0.35 * Math.sin(elapsed * 0.53 + 1.1)) * 0.022;
    if (chest) chest.rotation.x += breath * recline;
  }

  function applyLiePose(elapsed, blend = 1) {
    sitSolver.captureRestPose?.();
    sitSolver.resetToRest?.();
    // Biomechanical sit-to-lie coordination (Blocker 2 fix):
    // 1) blend 0.00..0.34: seated upright on bed edge (feet dangling off +X edge)
    // 2) blend 0.34..0.78: keep hips & knees flexed/tucked ABOVE mattress during lateral pivot
    // 3) blend 0.36..0.92: recline torso/pelvis back onto pillow
    // 4) blend 0.54..0.98: extend legs lengthwise ALONG mattress ONLY after pelvis is already reclining!
    const sit = easeInOut(THREE.MathUtils.clamp(blend / 0.32, 0, 1));
    const recline = easeInOut(THREE.MathUtils.clamp((blend - 0.36) / 0.56, 0, 1));
    const legExtend = easeInOut(THREE.MathUtils.clamp((blend - 0.54) / 0.44, 0, 1));
    const tuckPhase = THREE.MathUtils.clamp((blend - 0.30) / 0.48, 0, 1);
    const kneeTuck = Math.sin(tuckPhase * Math.PI);
    const pelvis = bone("Pelvis");
    if (pelvis) {
      pelvis.position.y -= 0.014 * sit;
      // Natural pillow-propped supine angle so the occiput meets the pillow and the face still looks up.
      pelvis.rotation.x -= 0.18 * sit + 1.22 * recline;
    }
    const spine = bone("Spine");
    const chest = bone("Chest");
    if (spine) spine.rotation.x += 0.04 * recline;
    if (chest) chest.rotation.x += 0.05 * recline;
    const thighL = bone("ThighL");
    const thighR = bone("ThighR");
    const shinL = bone("ShinL");
    const shinR = bone("ShinR");
    const thighFlex = 1.28 * sit + 0.28 * kneeTuck - 1.28 * legExtend;
    const shinFlex = -1.24 * sit - 0.30 * kneeTuck + 1.24 * legExtend;
    if (thighL) thighL.rotation.x -= thighFlex;
    if (thighR) thighR.rotation.x -= thighFlex;
    if (shinL) shinL.rotation.x += shinFlex;
    if (shinR) shinR.rotation.x += shinFlex;
    const footL = bone("FootL");
    const footR = bone("FootR");
    // Plantarflex the sleeping feet so the toes stay under the quilt instead of poking up.
    if (footL) {
      footL.rotation.x -= 0.62 * recline;
      footL.rotation.z += 0.04 * recline;
    }
    if (footR) {
      footR.rotation.x -= 0.62 * recline;
      footR.rotation.z -= 0.04 * recline;
    }
    const armL = bone("UpperArmL");
    const armR = bone("UpperArmR");
    const foreL = bone("ForearmL");
    const foreR = bone("ForearmR");
    const handL = bone("HandL");
    const handR = bone("HandR");
    // Gently abduct arms outward beside torso on mattress so arms/hands NEVER self-clip into torso
    if (armL) {
      armL.rotation.z -= 0.22 * recline + 0.10 * sit;
      armL.rotation.x -= 0.04 * recline;
    }
    if (armR) {
      armR.rotation.z += 0.22 * recline + 0.10 * sit;
      armR.rotation.x -= 0.04 * recline;
    }
    if (foreL) {
      foreL.rotation.x -= 0.14 * recline + 0.12 * sit;
      foreL.rotation.y -= 0.06 * recline;
    }
    if (foreR) {
      foreR.rotation.x -= 0.14 * recline + 0.12 * sit;
      foreR.rotation.y += 0.06 * recline;
    }
    if (handL) handL.rotation.x += 0.14 * recline;
    if (handR) handR.rotation.x += 0.14 * recline;
    const neck = bone("Neck");
    const head = bone("Head");
    // Keep the occiput on the pillow while lifting the chin and neck clear of the pillow bulk.
    if (neck) neck.rotation.x -= 0.04 * recline;
    if (head) {
      head.rotation.x -= 0.02 * recline;
      head.rotation.y = 0;
    }
    const breath = Math.sin(elapsed * 1.28) * 0.025;
    if (chest) chest.rotation.x += breath * recline;
    if (spine) spine.position.y += breath * 0.35 * recline;

    // Live XPBD mattress + pillow clearance enforcement across EVERY step of recline, sleep & wake
    const boy = getBoy();
    const bones = getBones();
    if (boy && bones?.Pelvis && insideCabin) {
      boy.updateMatrixWorld(true);
      const pw = new THREE.Vector3();
      const cw = new THREE.Vector3();
      const hw = new THREE.Vector3();
      bones.Pelvis.getWorldPosition(pw);
      (bones.Chest || bones.Pelvis).getWorldPosition(cw);
      (bones.Head || bones.Chest || bones.Pelvis).getWorldPosition(hw);
      const mY = sampleSoftSurfaceHeight("bed_mattress", pw.x, pw.z);
      const pY = sampleSoftSurfaceHeight("bed_pillow", hw.x, hw.z);
      let lift = 0;
      if (mY != null) {
        const minPelvisY = mY + 0.074 * BOY_SCALE_FACTOR - 0.008;
        const minChestY = mY + 0.070 * BOY_SCALE_FACTOR - 0.008;
        lift = Math.max(lift, minPelvisY - pw.y, minChestY - cw.y);
      }
      if (pY != null && blend > 0.30) {
        const minHeadY = pY + 0.074 * BOY_SCALE_FACTOR;
        lift = Math.max(lift, minHeadY - hw.y);
      }
      // Full-body skinned-bottom mattress clearance (thighL/R, calfL/R, footL/R, pelvis, head) across entire transition
      const bedCX = CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.bedCenter.x;
      const bedCZ = CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.bedCenter.z;
      const bedHX = S.bed.mattressWidthM * 0.5 + 0.005;
      const bedHZ = S.bed.mattressLengthM * 0.5 + 0.005;
      const px = getBodyProxies?.();
      if (px?.measureSkinnedBottoms) {
        const sb = px.measureSkinnedBottoms();
        for (const k of ["pelvis", "thighL", "thighR", "calfL", "calfR", "footL", "footR"]) {
          const b = sb?.[k];
          if (b && b.n > 0 && b.y < 1e8 && Math.abs(b.x - bedCX) <= bedHX && Math.abs(b.z - bedCZ) <= bedHZ) {
            const bmY = sampleSoftSurfaceHeight("bed_mattress", b.x, b.z);
            if (bmY != null) {
              // Allow at most 12 mm legal soft mattress compression (well below 26 mm RED limit)
              lift = Math.max(lift, (bmY - 0.012) - b.y);
            }
          }
        }
      }
      if (lift > 0.001) {
        boyPos.y += lift;
        boy.position.y = boyPos.y;
        boy.updateMatrixWorld(true);
      }
    }
  }

  function easeInOut(t) {
    const x = THREE.MathUtils.clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  }

  function supportForPose() {
    if (pose === "sit" && facility?.id === "bench") {
      return { root: modularIsland?.bench, fromY: 2.2, soft: false, sink: 0.006 };
    }
    if (pose === "warm") {
      return { root: modularIsland?.campfireLog, fromY: 2.0, soft: false, sink: 0.008 };
    }
    if (pose === "lounge") {
      return { root: modularIsland?.loungeChair, fromY: 2.2, soft: true, sink: 0.012 };
    }
    if (insideCabin && (pose === "sit" || pose === "lie")) {
      return {
        root: cabinInterior.group,
        fromY: CABIN_INTERIOR_ORIGIN.y + 1.4,
        soft: pose === "lie" || facility?.id === "bed",
        sink: pose === "lie" ? 0.020 : 0.005,
      };
    }
    return null;
  }

  function settleRestContact() {
    const boy = getBoy();
    const bones = getBones();
    const support = supportForPose();
    if (!boy || !bones?.Pelvis || !support?.root) return;
    boy.updateMatrixWorld(true);
    const pelvis = new THREE.Vector3();
    const chest = new THREE.Vector3();
    const head = new THREE.Vector3();
    const shinL = new THREE.Vector3();
    const shinR = new THREE.Vector3();
    const footL = new THREE.Vector3();
    const footR = new THREE.Vector3();
    bones.Pelvis.getWorldPosition(pelvis);
    bones.Chest?.getWorldPosition(chest);
    bones.Head?.getWorldPosition(head);
    bones.ShinL?.getWorldPosition(shinL);
    bones.ShinR?.getWorldPosition(shinR);
    bones.FootL?.getWorldPosition(footL);
    bones.FootR?.getWorldPosition(footR);

    // Bone-to-skin offsets measured on this rig: the seat contact sits just
    // below the pelvis/thigh line, not at the dangling feet.
    let contactY = pelvis.y - 0.052 * BOY_SCALE_FACTOR;
    if (pose === "lounge") contactY = pelvis.y - 0.052 * BOY_SCALE_FACTOR;
    if (pose === "lie") contactY = Math.min(pelvis.y - 0.074 * BOY_SCALE_FACTOR, chest.y - 0.070 * BOY_SCALE_FACTOR);

    const liveBedY = (pose === "lie" && insideCabin) ? sampleSoftSurfaceHeight("bed_mattress", pelvis.x, pelvis.z) : null;
    const surfaceY = (pose === "lie" && insideCabin) ? (liveBedY ?? (CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY + S.bed.mattressTopHeightM - 0.008)) : sampleSupportY(support.root, pelvis.x, pelvis.z, support.fromY);
    if (surfaceY == null) return;
    const gap = contactY - surfaceY;
    if (!restSettled || pose === "lounge" || (pose === "lie" && insideCabin)) {
      // Lift a buried body onto the support, or close a hover gap, then keep a small contact sink.
      if (pose === "lounge") {
        // Seat the hips and thighs on the canvas. Do not lift the whole body
        // to clear a dangling foot; that recreates the floating-plank gap.
        const px = getBodyProxies?.();
        const sb = px?.measureSkinnedBottoms?.();
        let seatDelta = 0;
        let samples = 0;
        if (sb) {
          for (const key of ["pelvis", "thighL", "thighR"]) {
            const b = sb[key];
            if (!b || b.n <= 0 || b.y > 1e8) continue;
            const sy = sampleSupportY(support.root, b.x, b.z, support.fromY);
            if (sy == null) continue;
            seatDelta += (sy - support.sink) - b.y;
            samples += 1;
          }
        }
        if (samples > 0) {
          const delta = seatDelta / samples;
          if (Math.abs(delta) > 0.003) boyPos.y += delta;
        } else if (Math.abs(gap) > 0.003) {
          boyPos.y -= gap - support.sink;
        }
      } else if (pose === "lie" && insideCabin) {
        const pY = sampleSoftSurfaceHeight("bed_pillow", head.x, head.z);
        let deltaY = -(gap - support.sink);
        if (pY != null) {
          const minHeadY = pY + 0.074 * BOY_SCALE_FACTOR;
          const headAfter = head.y + deltaY;
          if (headAfter < minHeadY) deltaY += (minHeadY - headAfter);
        }
        if (Math.abs(deltaY) > 0.003) boyPos.y += deltaY;
      } else if (Math.abs(gap) > 0.003) {
        boyPos.y -= gap - support.sink;
      }
      restSettled = true;
      restTo.y = boyPos.y;
    }
    boy.traverse((m) => { if (m.isSkinnedMesh) m.frustumCulled = false; });
    boy.position.y = boyPos.y;
    boy.updateMatrixWorld(true);

    if (!support.soft) {
      contactShadow.show(pelvis.x, surfaceY, pelvis.z, pose === "warm" ? 0.18 : 0.15, 0.2);
    } else {
      contactShadow.hide();
    }
    const body = {
      pelvis,
      chest: chest.lengthSq() ? chest : pelvis,
      head: head.lengthSq() ? head : chest,
      calfL: shinL.lengthSq() ? shinL : footL,
      calfR: shinR.lengthSq() ? shinR : footR,
      footL,
      footR,
    };
    if (pose === "lounge" && loungeDeformer) {
      loungeDeformer.setBody(body);
    }
    if (pose === "lie") {
      cabinInterior.setBedBody?.(body);
    }
  }

  function beginRestTransition(targetPos, targetYaw, kind, instant = false) {
    restFrom.copy(boyPos);
    restTo.copy(targetPos);
    restFromYaw = yaw;
    restToYaw = targetYaw;
    restBlend = instant ? 1 : 0;
    restBlendTarget = 1;
    restKind = kind;
    exitingPose = false;
    restSettled = false;
    restBlendStamp = lastElapsed;
    if (instant) {
      boyPos.copy(targetPos);
      yaw = targetYaw;
    }
  }

  function beginStandTransition() {
    restFrom.copy(boyPos);
    const exitPt = (pose === "lounge" && facility?.approach) ? facility.approach : (pose === "lie" && insideCabin) ? new THREE.Vector3(CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.bedCenter.x + S.bed.frameWidthM * 0.5 + 0.30, CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY, CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.bedCenter.z + 0.12) : boyPos;
    const standY = insideCabin ? CABIN_INTERIOR_ORIGIN.y + 0.06 : groundY(exitPt.x, exitPt.z);
    restTo.set(exitPt.x, standY, exitPt.z);
    restFromYaw = yaw;
    restToYaw = (pose === "lie" && insideCabin) ? Math.PI * 0.5 : yaw;
    restBlendTarget = 0;
    restSettled = false;
    restBlendStamp = lastElapsed;
  }

  function blockedByBox(x, z, cx, cz, yaw, hx, hz) {
    const dx = x - cx;
    const dz = z - cz;
    const c = Math.cos(-yaw);
    const s = Math.sin(-yaw);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    return Math.abs(lx) < hx && Math.abs(lz) < hz;
  }

  function blocked(x, z, y) {
    if (insideCabin) {
      const L = CABIN_LAYOUT;
      const pad = 0.22;
      const lx = x - CABIN_INTERIOR_ORIGIN.x;
      const lz = z - CABIN_INTERIOR_ORIGIN.z;
      const wallPad = L.wallT + 0.18;
      if (Math.abs(lx) > L.halfW - wallPad || lz < -(L.halfD - wallPad) || lz > L.halfD - wallPad) return true;
      // bed / table / chair / shelf / hearth padded by boy radius
      if (Math.abs(lx - L.bedCenter.x) < S.bed.frameWidthM * 0.5 + pad && Math.abs(lz - L.bedCenter.z) < S.bed.frameLengthM * 0.5 + pad) return true;
      if (Math.abs(lx - L.tableCenter.x) < S.table.widthM * 0.5 + pad && Math.abs(lz - L.tableCenter.z) < S.table.depthM * 0.5 + pad) return true;
      if (Math.abs(lx - L.chairCenter.x) < S.chair.seatWidthM * 0.5 + 0.14 && Math.abs(lz - L.chairCenter.z) < S.chair.seatDepthM * 0.5 + 0.14) return true;
      if (Math.abs(lx - L.shelfCenter.x) < S.cabin.shelfDepthM * 0.5 + pad && Math.abs(lz - L.shelfCenter.z) < S.cabin.shelfWidthM * 0.5 + pad) return true;
      if (Math.abs(lx - L.hearthCenter.x) < S.cabin.hearthPadWidthM * 0.5 + pad && Math.abs(lz - L.hearthCenter.z) < S.cabin.hearthPadDepthM * 0.5 + pad) return true;
      return false;
    }

    if (y < -0.16) return true; // deep water
    // scaled 0.84x cabin walls except porch front
    const cx = 6.0, cz = 1.0, rot = -0.38;
    if (blockedByBox(x, z, cx, cz, rot, S.cabin.exteriorObbHalfX, S.cabin.exteriorObbHalfZ + 0.38)) {
      const dx = x - cx, dz = z - cz;
      const lz = dx * Math.sin(-rot) + dz * Math.cos(-rot);
      if (lz < S.cabin.exteriorObbHalfZ) return true;
    }

    const rPad = 0.18;
    if (dist2(x, z, -2.0, -8.0) < 2.35 * 2.35) return true;
    if (dist2(x, z, -4.2, 7.0) < (S.campfire.collisionRadiusM + rPad) ** 2) return true;
    if (blockedByBox(x, z, -6.1, 5.75, 0.58, S.campfire.logObbHalfX + rPad, S.campfire.logObbHalfZ + rPad)) return true;
    if (blockedByBox(x, z, 5.4, 6.9, -0.28, S.loungeChair.obbHalfX + rPad, S.loungeChair.obbHalfZ + rPad)) return true;
    if (blockedByBox(x, z, 2.75, 7.55, -0.18, S.bench.obbHalfX + rPad, S.bench.obbHalfZ + rPad)) return true;
    for (const [px, pz] of PALM_SPOTS) {
      if (dist2(x, z, px, pz) < 0.58 * 0.58) return true;
    }
    return false;
  }

  function groundY(x, z) {
    if (insideCabin) return CABIN_INTERIOR_ORIGIN.y + 0.06;
    if (modularIsland?.islandBase && modularIsland?.pier) {
      groundOrigin.set(x, 14, z);
      groundRay.set(groundOrigin, groundDir);
      const roots = [modularIsland.islandBase, modularIsland.pier];
      if (modularIsland.stoneSteps) roots.push(modularIsland.stoneSteps);
      const hits = groundRay.intersectObjects(roots, true);
      for (const hit of hits) {
        if (hit.object.isMesh) return hit.point.y;
      }
    }
    return walkMap.sample(x, z);
  }

  const navPlanner = createNavPlanner({ blocked, groundY, cabinOrigin: CABIN_INTERIOR_ORIGIN });

  function getBedsideSpots() {
    return {
      hatPos: cabinInterior.spots.bedsideHat,
      hatYaw: 0.35,
      shoeLPos: cabinInterior.spots.bedsideShoeL,
      shoeRPos: cabinInterior.spots.bedsideShoeR,
      shoeYaw: Math.PI * 0.5,
    };
  }

  function nearestFacility() {
    const list = insideCabin ? cabinFacilities : facilities;
    let best = null;
    let bestD = 1e9;
    for (const f of list) {
      const d = Math.hypot(boyPos.x - f.approach.x, boyPos.z - f.approach.z);
      if (d < f.radius && d < bestD) {
        best = f;
        bestD = d;
      }
    }
    return best;
  }

  function ensureMarker() {
    if (marker) return marker;
    const geo = new THREE.RingGeometry(0.18, 0.32, 28);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfff4d2,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    marker = new THREE.Mesh(geo, mat);
    marker.visible = false;
    scene.add(marker);
    return marker;
  }

  function showMarker(x, y, z) {
    const m = ensureMarker();
    m.position.set(x, y + 0.04, z);
    m.visible = true;
    m.material.opacity = 0.85;
    m.userData.life = 0.9;
  }

  function finishStand() {
    const stoodFromBed = insideCabin && (restKind === "lie" || facility?.id === "bed");
    sitStateMachine?.cancel();
    sitSolver.resetToRest?.();
    pose = insideCabin ? "cabin" : "stand";
    facility = null;
    lookout = false;
    exitingPose = false;
    bedPhase = "none";
    restBlend = 0;
    restBlendTarget = 0;
    restKind = null;
    restSettled = false;
    contactShadow.hide();
    loungeDeformer?.setLoad(false);
    loungeDeformer?.setBody(null);
    cabinInterior?.setChairLoad?.(false);
    if (!insideCabin) {
      childAccessories.setSleepAccessoriesRemoved(false, null, { immediate: true });
    }
    cabinInterior.setBedLoad?.(false);
    cabinInterior.setBedBody?.(null);
    const boyStand = getBoy();
    if (boyStand) {
      boyStand.rotation.x = 0;
      if (stoodFromBed) {
        boyPos.set(CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.bedCenter.x + S.bed.frameWidthM * 0.5 + 0.34, CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY, CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.bedCenter.z + 0.14);
      }
      boyPos.y = insideCabin ? CABIN_INTERIOR_ORIGIN.y + 0.06 : groundY(boyPos.x, boyPos.z);
      boyStand.position.copy(boyPos);
    }
    const mixer = getMixer();
    if (mixer) {
      playClip("Idle", 0.2, THREE.LoopRepeat, false, 1.0, 1.0);
    }
    if (pendingMoveIntent) {
      const intent = pendingMoveIntent;
      pendingMoveIntent = null;
      if (intent.type === "click" && intent.target) {
        clickTarget = intent.target.clone();
      }
    }
    ctx.onPoseChange && ctx.onPoseChange(pose, null);
  }

  function standUp(opts = {}) {
    if (insideCabin && pose === "lie") {
      if (bedPhase === "waking_sit" || bedPhase === "wearing_props" || bedPhase === "exiting") return;
      if (bedPhase === "removing_props") {
        // Interrupted while removing props on bed edge: put props back on before standing
        bedPhase = "wearing_props";
        exitingPose = true;
        childAccessories.startWakeSequence(getBedsideSpots());
        return;
      }
      // Normal wake from sleeping/reclining: sit up to bed edge first, then put on shoes & hat!
      beginStandTransition();
      exitingPose = true;
      bedPhase = "waking_sit";
      return;
    }
    if (sitStateMachine?.isActive()) {
      if (sitStateMachine.isStandingUp()) return;
      exitingPose = true;
      sitStateMachine.startStand({
        duration: opts.duration,
        onComplete: (finalPos, finalYaw) => {
          boyPos.copy(finalPos);
          yaw = finalYaw;
          finishStand();
        },
      });
      return;
    }
    if (pose === "stand" || pose === "walk" || pose === "cabin") {
      finishStand();
      return;
    }
    beginStandTransition();
    exitingPose = true;
  }

  function enterCabin() {
    navPlanner.clear();
    clickTarget = null;
    sitStateMachine?.cancel();
    bedPhase = "none";
    restBlend = 0; restBlendTarget = 0; exitingPose = false;
    insideCabin = true;
    cabinInterior.group.visible = true;
    pose = "cabin";
    facility = null;
    boyPos.copy(cabinInterior.spots.stand);
    yaw = Math.PI;
    const boy = getBoy();
    boy.position.copy(boyPos);
    boy.rotation.y = yaw;
    camera.position.set(
      CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.halfW - 0.55,
      CABIN_INTERIOR_ORIGIN.y + 1.72,
      CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.halfD - 0.38
    );
    controls.target.set(
      CABIN_INTERIOR_ORIGIN.x - 0.20,
      CABIN_INTERIOR_ORIGIN.y + 0.85,
      CABIN_INTERIOR_ORIGIN.z - 0.35
    );
    controls.update();
    audio.playUiChime();
    ctx.onCabinChange && ctx.onCabinChange(true);
    playClip("Idle", 0.15, THREE.LoopRepeat, false, 1, 1);
  }

  function exitCabin() {
    navPlanner.clear();
    clickTarget = null;
    sitStateMachine?.cancel();
    bedPhase = "none";
    restBlend = 0; restBlendTarget = 0; exitingPose = false;
    insideCabin = false;
    cabinInterior.group.visible = false;
    pose = "stand";
    facility = null;
    const porch = facilities.find((f) => f.id === "cabin").approach;
    boyPos.set(porch.x, groundY(porch.x, porch.z), porch.z);
    yaw = -0.38 + Math.PI;
    const boy = getBoy();
    boy.position.copy(boyPos);
    boy.rotation.y = yaw;
    audio.playUiChime();
    ctx.onCabinChange && ctx.onCabinChange(false);
    playClip("Idle", 0.15, THREE.LoopRepeat, false, 1, 1);
  }

  function interact(target, opts = {}) {
    const f = target || nearestFacility();
    if (!f) return false;
    audio.unlock();
    if (f.kind === "exitCabin") {
      ctx.fadeThen && ctx.fadeThen(() => exitCabin());
      return true;
    }
    if (sitStateMachine?.isStandingUp()) return false;
    if (exitingPose) finishStand();
    if (pose !== "stand" && pose !== "walk" && pose !== "cabin") {
      // Bed rest toggles between lying and sitting instead of only standing up.
      if (!(f.kind === "bed" && facility && facility.id === "bed")) {
        standUp();
        return true;
      }
    }
    if (f.kind === "cabin") {
      ctx.fadeThen && ctx.fadeThen(() => enterCabin());
      return true;
    }
    if (f.kind === "pier") {
      ctx.onStartSkipping && ctx.onStartSkipping();
      return true;
    }
    if (f.kind === "lighthouse") {
      if (!lookout) {
        lookout = true;
        beaconOn = !beaconOn;
        modularIsland.setBeaconEnabled(beaconOn);
        audio.playUiChime();
        camera.position.set(-6.4, 8.8, -3.2);
        controls.target.set(-1.4, 6.6, -10.2);
        controls.update();
        ctx.onLookout && ctx.onLookout(true);
      } else {
        lookout = false;
        ctx.onLookout && ctx.onLookout(false);
      }
      return true;
    }

    facility = f;
    clickTarget = null;
    navPlanner.clear();
    const boy = getBoy();
    let targetYaw = yaw;

    // Unified real-human sitting solver & 10-step sit-down state machine
    if (f.kind === "sit" || f.kind === "chair" || f.kind === "sitWarm") {
      pose = f.kind === "sitWarm" ? "warm" : "sit";
      const descId = f.kind === "chair" ? "chair" : f.kind === "sitWarm" ? "campfire" : "bench";
      const desc = buildFurnitureDescriptor(descId);
      restBlend = 0;
      restBlendTarget = 0;
      exitingPose = false;
      sitStateMachine.startSit(desc, boyPos, yaw, { instant: Boolean(opts.instant), duration: opts.duration });
      boy.rotation.x = 0;
      audio.playUiChime();
      ctx.onPoseChange && ctx.onPoseChange(pose, f);
      return true;
    }

    if (f.kind === "bed") {
      const wantSit = opts.forceBedSit || pose === "lie";
      pose = wantSit ? "sit" : "lie";
      if (pose === "sit") {
        const desc = buildFurnitureDescriptor("bed_sit");
        restBlend = 0;
        restBlendTarget = 0;
        exitingPose = false;
        sitStateMachine.startSit(desc, boyPos, yaw, { instant: Boolean(opts.instant), duration: opts.duration });
        cabinInterior.setBedLoad?.(true);
        boy.rotation.x = 0;
        audio.playUiChime();
        ctx.onPoseChange && ctx.onPoseChange(pose, f);
        return true;
      } else {
        restTo.copy(cabinInterior.spots.bedLie);
        restTo.y = CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY + S.bed.mattressTopHeightM;
        targetYaw = 0;
        if (!opts.instant && !opts.skipSitTransition && !sitStateMachine.isSeated()) {
          // Scheme C: Child climbs onto 0.45 m adult bed edge first, then reclines onto 1.95 m mattress!
          const desc = buildFurnitureDescriptor("bed_sit");
          restBlend = 0;
          restBlendTarget = 0;
          exitingPose = false;
          bedPhase = "none";
          sitStateMachine.startSit(desc, boyPos, yaw, {
            duration: opts.duration || 1.4,
            onSeatedComplete: () => {
              // Real human bedtime flow (V4.0 Section 6):
              // Stay seated stably on bed edge while removing hat -> nightstand & shoes -> bedside floor!
              bedPhase = "removing_props";
              cabinInterior.setBedLoad?.(true);
              childAccessories.startSleepSequence(getBedsideSpots());
            },
          });
          boy.rotation.x = 0;
          audio.playUiChime();
          ctx.onPoseChange && ctx.onPoseChange(pose, f);
          return true;
        }
        sitStateMachine.cancel();
      }
    } else if (f.kind === "lounge") {
      pose = "lounge";
      restTo.set(f.pos.x, f.pos.y, f.pos.z);
      targetYaw = f.yaw;
      // Smooth 2-stage rail-clearing entry (approach -> step OVER wood side rail -> sit on canvas -> recline)
      sitStateMachine.cancel();
    }

    beginRestTransition(restTo, targetYaw, pose, Boolean(opts.instant));
    yaw = targetYaw;
    boy.rotation.x = 0;
    loungeDeformer?.setLoad(pose === "lounge");
    if (pose === "lounge" || pose === "lie") audio.playFabricRustle(0.75);
    cabinInterior?.setChairLoad?.(insideCabin && restKind === "chair");
    cabinInterior.setBedLoad?.(pose === "lie");
    audio.playUiChime();
    ctx.onPoseChange && ctx.onPoseChange(pose, f);
    return true;
  }

  function tryMove(nx, nz, dt) {
    const y = groundY(nx, nz);
    if (blocked(nx, nz, y)) {
      // slide along axes
      const yx = groundY(nx, boyPos.z);
      if (!blocked(nx, boyPos.z, yx)) {
        boyPos.x = nx;
        boyPos.y = yx;
        return true;
      }
      const yz = groundY(boyPos.x, nz);
      if (!blocked(boyPos.x, nz, yz)) {
        boyPos.z = nz;
        boyPos.y = yz;
        return true;
      }
      return false;
    }
    // slope limit (on stone stairs, vertical height is owned by stairWalker's smooth step-top envelope)
    const onStairCorridor = Math.abs(nx) <= 0.78 && nz <= S.stairs.startZ + 0.35 && nz >= S.stairs.endZ - 0.35;
    if (!insideCabin && !onStairCorridor && Math.abs(y - boyPos.y) > 0.62) return false;
    boyPos.x = nx;
    boyPos.z = nz;
    boyPos.y = THREE.MathUtils.lerp(boyPos.y, y, Math.min(1, dt * 12));
    return true;
  }

  function setEnabled(on) {
    enabled = on;
    captureRest();
    const boy = getBoy();
    if (!boy) return;
    if (on) {
      insideCabin = false;
      cabinInterior.group.visible = false;
      pose = "stand";
      facility = null;
      lookout = false;
      restBlend = 0;
      restBlendTarget = 0;
      exitingPose = false;
      boyPos.copy(boy.position);
      yaw = boy.rotation.y;
      followCam = true;
      controls.enableRotate = true;
      controls.minDistance = 2.4;
      controls.maxDistance = 16;
      playClip("Idle", 0.15, THREE.LoopRepeat, false, 1, 1);
    } else {
      standUp();
      if (insideCabin) exitCabin();
      controls.minDistance = 2.6;
      controls.maxDistance = 68;
    }
    ctx.onEnabledChange && ctx.onEnabledChange(on);
  }

  function placeOnPier() {
    insideCabin = false;
    cabinInterior.group.visible = false;
    pose = "stand";
    facility = null;
    const boy = getBoy();
    if (!boy) return;
    boy.position.copy(pierSpot);
    boy.rotation.y = 0;
    boyPos.copy(pierSpot);
    yaw = 0;
    playClip("Idle", 0.12, THREE.LoopRepeat, false, 1, 1);
  }

  // Input
  window.addEventListener("keydown", (e) => {
    if (!enabled) return;
    keys.add(e.code);
    if (e.code === "KeyE") {
      e.preventDefault();
      interact();
    }
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
      if (pose !== "stand" && pose !== "walk" && pose !== "cabin") {
        pendingMoveIntent = { type: "keys" };
        standUp();
      }
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));

  const canvas = ctx.canvas;
  let ptrDown = null;
  canvas.addEventListener("pointerdown", (e) => {
    if (!enabled) return;
    ptrDown = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!enabled || !ptrDown || ptrDown.id !== e.pointerId) return;
    const dx = e.clientX - ptrDown.x;
    const dy = e.clientY - ptrDown.y;
    const dt = performance.now() - ptrDown.t;
    ptrDown = null;
    if (dx * dx + dy * dy > 36 || dt > 420) return; // drag = orbit
    handleTap(e.clientX, e.clientY);
  });

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function handleTap(cx, cy) {
    ndc.set((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    // facility tap
    const list = insideCabin ? cabinFacilities : facilities;
    for (const f of list) {
      const wp = f.approach.clone().project(camera);
      const sx = (wp.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-wp.y * 0.5 + 0.5) * window.innerHeight;
      if ((sx - cx) ** 2 + (sy - cy) ** 2 < 48 * 48) {
        if (pose !== "stand" && pose !== "walk" && pose !== "cabin") standUp();
        // walk toward then interact if close, else set click target
        const d = Math.hypot(boyPos.x - f.approach.x, boyPos.z - f.approach.z);
        if (d < f.radius) interact(f);
        else clickTarget = f.approach.clone();
        return;
      }
    }
    const planeY = insideCabin ? CABIN_INTERIOR_ORIGIN.y + 0.06 : 0.2;
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -planeY);
    const hit = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(plane, hit)) {
      const y = groundY(hit.x, hit.z);
      if (sitStateMachine?.isActive()) {
        if (!blocked(hit.x, hit.z, y) || insideCabin) {
          pendingMoveIntent = { type: "click", target: new THREE.Vector3(hit.x, y, hit.z) };
        }
        standUp();
        return;
      }
      if (pose !== "stand" && pose !== "walk" && pose !== "cabin") standUp();
      if (!blocked(hit.x, hit.z, y) || insideCabin) {
        clickTarget = new THREE.Vector3(hit.x, y, hit.z);
        showMarker(hit.x, y, hit.z);
      }
    }
  }

  function update(dt, elapsed) {
    if (!enabled) return;
    const boy = getBoy();
    if (!boy) return;
    captureRest();

    if (marker && marker.visible) {
      marker.userData.life -= dt;
      marker.material.opacity = Math.max(0, marker.userData.life);
      marker.scale.setScalar(1 + (0.9 - marker.userData.life) * 0.6);
      if (marker.userData.life <= 0) marker.visible = false;
    }

    lastElapsed = elapsed;
    const blendDur = (restKind === "lounge" && exitingPose) ? 1.50 : (restKind === "lounge" || restKind === "lie" ? 1.15 : 0.55);
    const step = Math.min(0.25, Math.max(0, dt) / blendDur);
    if (restBlendTarget > 0.5) {
      restBlend = Math.min(1, restBlend + step);
    } else if (bedPhase === "wearing_props") {
      // Hold seated upright on bed edge while putting shoes & hat back on!
      restBlend = Math.max(0.36, restBlend);
    } else {
      restBlend = Math.max(0, restBlend - step);
    }
    loungeDeformer?.update(dt, elapsed);

    // Real human bed prop handoff state machine (zero overlap with body reclining, fixed 1/60s substeps!)
    if (!insideCabin) {
      bedPhase = "none";
      childAccessories.setSleepAccessoriesRemoved(false, null, { immediate: true });
    } else if (bedPhase === "removing_props") {
      childAccessories.update(dt);
      if (!childAccessories.isSequenceActive()) {
        // Hat & shoes are now cleanly placed at bedside -> recline onto mattress!
        bedPhase = "reclining";
        sitStateMachine?.cancel();
        sitSolver.resetToRest?.();
        beginRestTransition(restTo, 0, "lie");
        cabinInterior.setBedLoad?.(true);
      }
    } else if (bedPhase === "reclining") {
      childAccessories.update(dt);
      if (restBlend >= 0.98) bedPhase = "sleeping";
    } else if (bedPhase === "waking_sit") {
      childAccessories.update(dt);
      if (restBlend <= 0.38) {
        // Seated upright on bed edge -> put shoes & hat back on before standing!
        restBlend = 0.36;
        bedPhase = "wearing_props";
        childAccessories.startWakeSequence(getBedsideSpots());
      }
    } else if (bedPhase === "wearing_props") {
      childAccessories.update(dt);
      if (!childAccessories.isSequenceActive()) {
        bedPhase = "exiting";
        if (sitStateMachine?.isActive()) {
          sitStateMachine.startStand({
            onComplete: (finalPos, finalYaw) => {
              boyPos.copy(finalPos);
              yaw = finalYaw;
              finishStand();
            },
          });
        }
      }
    } else {
      childAccessories.update(dt);
    }
    if (childAccessories.isSequenceActive()) {
      childAccessories.applyReachOverlay(getBones());
    }
    // Subtle living-character micro-details (breathing, seated gaze drift, dangling ankle sway — rotation-only, 0 stretch)
    {
      const b = getBones();
      if (b?.Spine1 && (pose === "sit" || pose === "warm" || pose === "lounge" || pose === "lie" || pose === "stand")) {
        b.Spine1.rotation.x += Math.sin(elapsed * 1.75) * 0.012;
      }
      if (b?.Head && (pose === "sit" || pose === "warm" || pose === "stand") && !childAccessories.isSequenceActive()) {
        b.Head.rotation.y += Math.sin(elapsed * 0.48) * 0.045;
        b.Head.rotation.x += Math.sin(elapsed * 0.33) * 0.020;
      }
      if ((pose === "sit" || pose === "warm") && (restKind === "bench" || restKind === "chair")) {
        if (b?.FootL) b.FootL.rotation.x += Math.sin(elapsed * 1.45) * 0.042;
        if (b?.FootR) b.FootR.rotation.x += Math.sin(elapsed * 1.45 + 1.1) * 0.042;
      }
    }
    if (exitingPose && !sitStateMachine?.isActive() && restBlend <= 0.02) finishStand();

    const resting = Boolean(sitStateMachine?.isActive()) || pose === "sit" || pose === "warm" || pose === "lounge" || pose === "lie" || restBlend > 0.02;
    let mx = 0;
    let mz = 0;
    if (!resting) {
      if (keys.has("KeyW") || keys.has("ArrowUp")) mz -= 1;
      if (keys.has("KeyS") || keys.has("ArrowDown")) mz += 1;
      if (keys.has("KeyA") || keys.has("ArrowLeft")) mx -= 1;
      if (keys.has("KeyD") || keys.has("ArrowRight")) mx += 1;
      mx += joy.x;
      mz += joy.y;
    } else if (
      keys.has("KeyW") || keys.has("KeyA") || keys.has("KeyS") || keys.has("KeyD") ||
      keys.has("ArrowUp") || keys.has("ArrowDown") || keys.has("ArrowLeft") || keys.has("ArrowRight") ||
      Math.hypot(joy.x, joy.y) > 0.25
    ) {
      standUp();
    }

    // camera-relative move
    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    camDir.y = 0;
    if (camDir.lengthSq() < 1e-4) camDir.set(0, 0, 1);
    camDir.normalize();
    const camRight = new THREE.Vector3(-camDir.z, 0, camDir.x);

    let moving = false;
    if ((keys.has("KeyW") || keys.has("KeyA") || keys.has("KeyS") || keys.has("KeyD") ||
         keys.has("ArrowUp") || keys.has("ArrowDown") || keys.has("ArrowLeft") || keys.has("ArrowRight") ||
         Math.hypot(joy.x, joy.y) > 0.25) && !resting) {
      if (navPlanner.hasTarget()) navPlanner.clear();
      clickTarget = null;
    }
    if (clickTarget && !resting) {
      if (!navPlanner.hasTarget()) {
        const plan = navPlanner.setTarget(boyPos, clickTarget.x, clickTarget.z, insideCabin);
        if (!plan.ok) clickTarget = null;
      }
      const navRes = navPlanner.step(boyPos, dt, insideCabin);
      if (navRes.arrived || navRes.aborted) {
        clickTarget = null;
      } else if (navRes.moving) {
        mx = navRes.dirX;
        mz = navRes.dirZ;
        moving = true;
      }
    }

    const inputLen = Math.hypot(mx, mz);
    if (!clickTarget && inputLen > 0.12 && !resting) {
      const ix = mx / Math.max(1, inputLen);
      const iz = mz / Math.max(1, inputLen);
      const wx = camRight.x * ix + camDir.x * -iz;
      const wz = camRight.z * ix + camDir.z * -iz;
      mx = wx;
      mz = wz;
      moving = true;
    } else if (clickTarget && moving) {
      // mx,mz already world dir
    } else if (!moving) {
      mx = 0;
      mz = 0;
    }

    const loco = ensureLocomotion();
    const maxWalkSpd = WALK_SPEED * (insideCabin ? 0.72 : 1);
    if (!resting) {
      // Keep locomotion synced if external position diverged (e.g. cabin enter/exit or teleport)
      const sp = loco.getSimPos();
      if (Math.hypot(sp.x - boyPos.x, sp.z - boyPos.z) > 0.35 || Math.abs(sp.y - boyPos.y) > 1.5) {
        loco.syncFromExternal(boyPos, yaw);
      }
      const locoState = loco.update(dt, {
        wantMove: moving,
        dirX: mx,
        dirZ: mz,
        maxSpeed: maxWalkSpd,
      });
      boyPos.copy(locoState.pos);
      yaw = locoState.yaw;
      walkingNow = locoState.active;
      if (walkingNow) {
        pose = insideCabin ? "cabin" : "walk";
        if (!insideCabin) {
          lastStairInfo = stairWalker.update(boyPos, yaw, dt, true, locoState.speed);
          if (lastStairInfo.active && typeof lastStairInfo.recommendedY === "number") {
            boyPos.y = lastStairInfo.recommendedY;
            loco.getSimPos().y = boyPos.y;
          }
        } else {
          lastStairInfo = { active: false };
        }
      } else {
        pose = insideCabin ? "cabin" : "stand";
        if (!insideCabin) {
          lastStairInfo = stairWalker.update(boyPos, yaw, dt, false, 0);
          if (lastStairInfo.active && typeof lastStairInfo.recommendedY === "number") {
            boyPos.y = lastStairInfo.recommendedY;
            loco.getSimPos().y = boyPos.y;
          }
        } else {
          lastStairInfo = { active: false };
        }
      }
    } else {
      walkingNow = false;
    }

    if (sitStateMachine?.isActive()) {
      const res = sitStateMachine.update(dt, elapsed);
      if (res && res.pos) {
        boyPos.copy(res.pos);
        yaw = res.yaw;
      }
    } else if (restBlendTarget > 0 || restBlend > 0.02) {
      const t = easeInOut(restBlend);
      if (exitingPose && restKind === "lounge") {
        // 2-Stage Smooth Lounge Exit grounded in loungeFrame with wood side-rail step-over arc (0 RED rail clip!)
        // Stage 1 (restBlend 1.0 -> 0.40): Sit up lengthwise & lift/pivot hips clear of low flat rail
        // Stage 2 (restBlend 0.40 -> 0.00): Step cleanly OVER wood side rail onto sand at loungeFrame.approachPoint
        const sitPivotPos = new THREE.Vector3(loungeFrame.sitPoint.x, Math.max(restFrom.y, loungeFrame.origin.y + 0.34), loungeFrame.sitPoint.z);
        if (restBlend > 0.40) {
          const pT = easeInOut(THREE.MathUtils.clamp((1.0 - restBlend) / 0.60, 0, 1));
          boyPos.lerpVectors(restFrom, sitPivotPos, pT);
          boyPos.y += 0.18 * Math.sin(pT * Math.PI);
          yaw = angLerp(restFromYaw, loungeFrame.sitYaw, pT);
        } else {
          const stepOffT = easeInOut(THREE.MathUtils.clamp((0.40 - restBlend) / 0.40, 0, 1));
          boyPos.lerpVectors(sitPivotPos, restTo, stepOffT);
          const dxR = boyPos.x - loungeFrame.origin.x;
          const dzR = boyPos.z - loungeFrame.origin.z;
          const sLat = Math.abs(dxR * loungeFrame.right.x + dzR * loungeFrame.right.z);
          const railBand = THREE.MathUtils.clamp(1.0 - Math.abs(sLat - 0.31) / 0.28, 0, 1);
          boyPos.y += Math.max(0.28 * Math.sin(stepOffT * Math.PI), 0.38 * railBand);
          yaw = angLerp(loungeFrame.sitYaw, loungeFrame.sitYaw, stepOffT);
        }
      } else if (!exitingPose && restKind === "lounge") {
        // 2-Stage Smooth Lounge Entry grounded in loungeFrame with wood side-rail step-over arc (0 RED rail clip!):
        // Stage 1 (restBlend 0.00 -> 0.45): Step cleanly OVER wood side rail onto sitPoint
        // Stage 2 (restBlend 0.45 -> 1.00): Pivot lengthwise into liePoint & recline onto XPBD canvas
        const sitPivotPos = new THREE.Vector3(loungeFrame.sitPoint.x, Math.max(restTo.y, loungeFrame.origin.y + 0.34), loungeFrame.sitPoint.z);
        if (restBlend < 0.45) {
          const stepInT = easeInOut(THREE.MathUtils.clamp(restBlend / 0.45, 0, 1));
          boyPos.lerpVectors(restFrom, sitPivotPos, stepInT);
          const dxR = boyPos.x - loungeFrame.origin.x;
          const dzR = boyPos.z - loungeFrame.origin.z;
          const sLat = Math.abs(dxR * loungeFrame.right.x + dzR * loungeFrame.right.z);
          const railBand = THREE.MathUtils.clamp(1.0 - Math.abs(sLat - 0.31) / 0.28, 0, 1);
          boyPos.y += Math.max(0.28 * Math.sin(stepInT * Math.PI), 0.38 * railBand);
          yaw = angLerp(restFromYaw, loungeFrame.sitYaw, stepInT);
        } else {
          const pT = easeInOut(THREE.MathUtils.clamp((restBlend - 0.45) / 0.55, 0, 1));
          boyPos.lerpVectors(sitPivotPos, restTo, pT);
          boyPos.y += 0.16 * Math.sin(pT * Math.PI);
          yaw = angLerp(loungeFrame.sitYaw, restToYaw, pT);
        }
      } else if (exitingPose) {
        boyPos.lerpVectors(restTo, restFrom, t);
        if (restKind === "lie" && t > 0.02 && t < 0.98) {
          boyPos.y += 0.11 * Math.sin(t * Math.PI);
        }
        yaw = angLerp(restToYaw, restFromYaw, t);
      } else {
        boyPos.lerpVectors(restFrom, restTo, t);
        if (restKind === "lie" && t > 0.02 && t < 0.98) {
          boyPos.y += 0.11 * Math.sin(t * Math.PI);
        }
        yaw = angLerp(restFromYaw, restToYaw, t);
      }
      boy.position.copy(boyPos);
      boy.rotation.y = yaw;
      boy.rotation.x = 0;
    } else {
      boy.position.copy(boyPos);
      boy.rotation.y = yaw;
      boy.rotation.x = 0;
    }

    // Fully reclined lounge must stay on the lie anchor used by real interaction.
    // A second ?instantPose=lounger / instantPose() call can otherwise leave the
    // boy at the 0.84 m approach point beside the wooden rail.
    if (pose === "lounge" && !exitingPose && restBlend >= 0.999 && facility?.id === "lounge") {
      boyPos.x = facility.pos.x;
      boyPos.z = facility.pos.z;
      yaw = facility.yaw;
      restTo.x = facility.pos.x;
      restTo.z = facility.pos.z;
      boy.position.x = boyPos.x;
      boy.position.z = boyPos.z;
      boy.rotation.y = yaw;
    }

    // Collision-aware 3rd-person camera (BVH-accelerated, DEF-003)
    if (followCam || lookout) {
      cameraController.update({
        boyPos,
        yaw,
        dt,
        insideCabin,
        resting,
        lookout,
      });
    }

    const near = nearestFacility();
    ctx.onPrompt && ctx.onPrompt(resting ? { label: "起身", hint: "继续散步", id: "stand" } : near);

    // Stage 12: Natural life-sense update (sleeping-face texture, multi-frequency breathing, gaze)
    const locoYawRate = locomotion?.getDiagnostics?.()?.yawRate || 0;
    lifeSense.update(dt, {
      boyPos,
      yaw,
      pose,
      bedPhase,
      restBlend,
      insideCabin,
      walking: moving,
      turnRate: locoYawRate,
    });

    // proximity audio
    const fireDist = Math.hypot(boyPos.x - -4.2, boyPos.z - 7.0);
    audio.setAmbience({
      enabled: true,
      insideCabin,
      fireDist: insideCabin ? 99 : fireDist,
      walking: moving,
      listenerX: boyPos.x,
      listenerZ: boyPos.z,
      listenerYaw: yaw,
    });
  }

  function applyPose(elapsed) {
    if (!enabled) return false;
    if (sitStateMachine?.isActive()) {
      sitStateMachine.applyCurrentFrame(elapsed);
      const curDesc = sitStateMachine.getCurrentDesc?.();
      lifeSense.applyMicroMotion({
        pose,
        bedPhase,
        restBlend,
        walking: false,
        feetDangling: curDesc?.feetMode === "dangling",
      });
      getBoy()?.updateMatrixWorld(true);
      bonePipeline.endFrame();
      return true;
    }
    const mixer = getMixer();
    if (pose === "walk" || (pose === "cabin" && walkingNow) || (!insideCabin && pose === "stand" && lastStairInfo?.active)) {
      if (!insideCabin && lastStairInfo?.active) {
        bonePipeline.recordWrite("root", "L1_locomotion");
        bonePipeline.recordWrite("pelvis", "L1_locomotion");
        bonePipeline.recordWrite("spine", "L1_locomotion");
        bonePipeline.recordWrite("legs", "L1_locomotion");
        bonePipeline.recordWrite("arms", "L1_locomotion");
        sitSolver.captureRestPose?.();
        sitSolver.resetToRest?.();
        stairWalker.applyStairPose(getBones(), elapsed, pose === "walk", getBodyProxies?.());
        bonePipeline.endFrame();
      } else {
        applyWalkPose(elapsed, 1);
        bonePipeline.endFrame();
      }
      return true;
    }
    const blend = easeInOut(restBlend);
    if (blend <= 0.001 && restBlendTarget <= 0) {
      lifeSense.applyMicroMotion({ pose, bedPhase, restBlend: 0, walking: false, feetDangling: false });
      // Idle/stand foot sole ground clamp: never let AnimationMixer idle clip sink sandals below terrain or cabin floor
      const boy = getBoy();
      const px = getBodyProxies?.();
      if (boy && px) {
        boy.updateMatrixWorld(true);
        px.update();
        const anc = px.getSoleAnchors();
        const pts = [anc.heelL, anc.ballL, anc.toeL, anc.heelR, anc.ballR, anc.toeR].filter(Boolean);
        let maxDef = 0;
        const sampleMaxG = (x, z) => {
          if (insideCabin) return CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY;
          return Math.max(groundY(x, z), groundY(x + 0.04, z), groundY(x - 0.04, z), groundY(x, z + 0.04), groundY(x, z - 0.04));
        };
        for (const p of pts) {
          const def = (sampleMaxG(p.x, p.z) + 0.018) - p.y;
          if (def > maxDef) maxDef = def;
        }
        if (px.measureSkinnedBottoms) {
          const sb = px.measureSkinnedBottoms();
          for (const fk of ["footL", "footR"]) {
            const b = sb?.[fk];
            if (b && b.n > 0 && b.y < 1e8) {
              const def = (sampleMaxG(b.x, b.z) + 0.008) - b.y;
              if (def > maxDef) maxDef = def;
            }
          }
        }
        if (maxDef > 0.001) {
          boy.position.y += maxDef;
          boyPos.y = boy.position.y;
          boy.updateMatrixWorld(true);
        }
      }
      return false;
    }
    if (pose === "sit" || (exitingPose && restKind === "sit")) {
      const chair = insideCabin && facility?.id === "chair";
      const bedSit = insideCabin && facility?.id === "bed";
      applySitPose(
        false,
        elapsed,
        chair ? 0.12 : bedSit ? 0.11 : 0.13,
        chair ? 1.50 : 1.46,
        chair ? -1.58 : bedSit ? -1.36 : -1.42,
        blend,
        chair ? "chair" : bedSit ? "bed" : "bench"
      );
      if (blend > 0.98) settleRestContact();
      return true;
    }
    if (pose === "warm" || (exitingPose && restKind === "warm")) {
      applySitPose(true, elapsed, 0.13, 1.44, -1.56, blend);
      if (blend > 0.98) settleRestContact();
      return true;
    }
    if (pose === "lounge" || (exitingPose && restKind === "lounge")) {
      for (const grp of ["root", "pelvis", "spine", "legs", "arms"]) bonePipeline.recordWrite(grp, "RoamRest");
      applyLoungePose(elapsed, blend);
      lifeSense.applyMicroMotion({ pose, bedPhase, restBlend: blend, walking: false, feetDangling: false });
      if (blend > 0.98) settleRestContact();
      bonePipeline.endFrame();
      return true;
    }
    if (pose === "lie" || (exitingPose && restKind === "lie")) {
      for (const grp of ["root", "pelvis", "spine", "legs", "arms"]) bonePipeline.recordWrite(grp, "RoamRest");
      applyLiePose(elapsed, blend);
      lifeSense.applyMicroMotion({ pose, bedPhase, restBlend: blend, walking: false, feetDangling: false });
      if (blend > 0.98) settleRestContact();
      bonePipeline.endFrame();
      return true;
    }
    return blend > 0.001;
  }

  let instantPoseChain = Promise.resolve();

  return {
    setEnabled,
    isEnabled: () => enabled,
    update,
    applyPose,
    interact,
    standUp,
    placeOnPier,
    setJoystick(x, y, active) {
      joy.x = x;
      joy.y = y;
      joy.active = active;
    },
    getState: () => ({
      enabled,
      pose,
      insideCabin,
      lookout,
      facility: facility && facility.id,
      boy: boyPos.toArray(),
      yaw,
      restBlend,
      bedPhase,
      walking: walkingNow,
      nav: navPlanner.getDiagnostics(),
    }),
    getNavDiagnostics: () => navPlanner.getDiagnostics(),
    debugWalkTo(x, z) {
      clickTarget = new THREE.Vector3(x, groundY(x, z), z);
      return navPlanner.setTarget(boyPos, x, z, insideCabin);
    },
    debugFollowCam(on) {
      followCam = Boolean(on);
    },
    debugTeleport(x, z, faceYaw = 0) {
      navPlanner.clear();
      clickTarget = null;
      bedPhase = "none";
      const y = groundY(x, z);
      boyPos.set(x, y, z);
      yaw = faceYaw;
      locomotion?.syncFromExternal(boyPos, yaw);
      const boy = getBoy();
      if (boy) {
        boy.position.copy(boyPos);
        boy.rotation.y = yaw;
      }
      camera.position.set(x - 3.2, y + 2.3, z - 3.6);
      controls.target.set(x, y + 1.1, z);
      controls.update();
    },
    enterCabin,
    exitCabin,
    debugInteract(id, opts = {}) {
      const actualId = id === "bed_sit" ? "bed" : id;
      const effectiveOpts = id === "bed_sit" ? { ...opts, forceBedSit: true } : opts;
      const isCabinItem = actualId === "chair" || actualId === "bed";
      if (isCabinItem && !insideCabin) enterCabin();
      if (!isCabinItem && insideCabin) exitCabin();
      const list = insideCabin ? cabinFacilities : facilities;
      const f = list.find((x) => x.id === actualId) || facilities.find((x) => x.id === actualId);
      if (f) {
        if (!opts.keepPos) {
          boyPos.copy(f.approach);
          boyPos.y = groundY(boyPos.x, boyPos.z);
        }
        interact(f, effectiveOpts);
      }
    },
    async debugInstantPose(name) {
      const run = instantPoseChain.then(() => this.debugInstantPoseInner(name));
      instantPoseChain = run.catch(() => {});
      return run;
    },
    async debugInstantPoseInner(name) {
      if (!enabled) setEnabled(true);
      childAccessories.ensureInit();
      const started = (typeof performance !== "undefined" ? performance.now() : Date.now());
      while (!childAccessories.isBarefootWeldedReady?.() && ((typeof performance !== "undefined" ? performance.now() : Date.now()) - started) < 8000) {
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
      followCam = false;
      cabinInterior.setQuiltVisible?.(true);
      const poseName = String(name || "");
      if (poseName === "lounger") {
        if (insideCabin) exitCabin();
        const lounge = facilities.find((x) => x.id === "lounge");
        if (lounge) {
          // URL ?instantPose=lounger and window.__GAME__.instantPose("lounger") can both
          // fire. Serialize those calls and always finish on the same lie anchor as
          // real lounge interaction: facilities.lounge.pos.
          const alreadyLounging = pose === "lounge" && facility?.id === "lounge" && !exitingPose;
          if (!alreadyLounging) {
            if (pose !== "stand" && pose !== "walk") finishStand();
            boyPos.copy(lounge.approach);
            boyPos.y = groundY(boyPos.x, boyPos.z);
            interact(lounge, { instant: true });
          }
          facility = lounge;
          pose = "lounge";
          restKind = "lounge";
          exitingPose = false;
          restTo.set(lounge.pos.x, lounge.pos.y, lounge.pos.z);
          restFrom.copy(restTo);
          boyPos.copy(restTo);
          yaw = lounge.yaw;
          restBlend = 1;
          restBlendTarget = 1;
          restSettled = false;
          loungeDeformer?.setLoad(true);
          const boyLounge = getBoy();
          if (boyLounge) {
            boyLounge.position.copy(boyPos);
            boyLounge.rotation.set(0, yaw, 0);
          }
        }
        applyLoungePose(0, 1);
        settleRestContact();
        applyLoungePose(0, 1);
        settleRestContact();
        if (lounge) {
          boyPos.x = lounge.pos.x;
          boyPos.z = lounge.pos.z;
          yaw = lounge.yaw;
          const boyLounge = getBoy();
          if (boyLounge) {
            boyLounge.position.x = boyPos.x;
            boyLounge.position.z = boyPos.z;
            boyLounge.rotation.y = yaw;
          }
        }
        return { name: poseName, pose, bedPhase, welded: childAccessories.isBarefootWeldedReady?.() };
      }

      if (!insideCabin) enterCabin();
      sitStateMachine?.cancel();
      const spots = getBedsideSpots();
      if (poseName === "barefoot_front" || poseName === "barefoot_closeup" || poseName === "floor_sandals") {
        pose = "cabin";
        facility = null;
        bedPhase = "none";
        restBlend = 0;
        restBlendTarget = 0;
        exitingPose = false;
        restKind = null;
        childAccessories.setSleepAccessoriesRemoved(true, spots, { immediate: true });
        boyPos.set(
          CABIN_INTERIOR_ORIGIN.x + CABIN_LAYOUT.bedCenter.x + S.bed.frameWidthM * 0.5 + 0.38,
          CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY,
          CABIN_INTERIOR_ORIGIN.z + CABIN_LAYOUT.bedCenter.z + 0.16
        );
        yaw = poseName === "barefoot_closeup" ? 0.15 : 0.08;
        const boyStand = getBoy();
        if (boyStand) {
          boyStand.position.copy(boyPos);
          boyStand.rotation.set(0, yaw, 0);
        }
        playClip("Idle", 0.01, THREE.LoopRepeat, false, 1, 1);
        cabinInterior.setBedLoad?.(false);
        return { name: poseName, pose, bedPhase, welded: childAccessories.isBarefootWeldedReady?.() };
      }

      childAccessories.setSleepAccessoriesRemoved(true, spots, { immediate: true });
      pose = "lie";
      facility = cabinFacilities.find((x) => x.id === "bed") || { id: "bed" };
      restKind = "lie";
      exitingPose = false;
      restTo.copy(cabinInterior.spots.bedLie);
      restTo.y = CABIN_INTERIOR_ORIGIN.y + CABIN_LAYOUT.floorTopY + S.bed.mattressTopHeightM;
      restFrom.copy(restTo);
      restBlend = 1;
      restBlendTarget = 1;
      restSettled = false;
      yaw = 0;
      boyPos.copy(restTo);
      bedPhase = "sleeping";
      cabinInterior.setBedLoad?.(true);
      cabinInterior.setQuiltVisible?.(poseName !== "bed_no_quilt");
      const boyLie = getBoy();
      if (boyLie) {
        boyLie.position.copy(boyPos);
        boyLie.rotation.set(0, 0, 0);
      }
      applyLiePose(0, 1);
      settleRestContact();
      cabinInterior.snapBedLoad?.(true);
      applyLiePose(0, 1);
      settleRestContact();
      lifeSense.update(0.016, { boyPos, yaw, pose, bedPhase, restBlend, insideCabin, walking: false, turnRate: 0 });
      return {
        name: poseName,
        pose,
        bedPhase,
        quilt: poseName !== "bed_no_quilt",
        welded: childAccessories.isBarefootWeldedReady?.(),
      };
    },
    beginBoneFrame: () => {
      if (sitStateMachine?.isActive()) {
        bonePipeline.beginFrame(sitStateMachine.getBoneStage());
      } else if (pose === "walk" || (pose === "cabin" && walkingNow) || (!insideCabin && pose === "stand" && lastStairInfo?.active)) {
        bonePipeline.beginFrame(!insideCabin && lastStairInfo?.active ? "stairs" : "walk");
      } else if (restBlend > 0.001 || restBlendTarget > 0) {
        bonePipeline.beginFrame("legacy_rest");
      } else {
        bonePipeline.beginFrame("idle");
      }
    },
    shouldMixerRun: () => bonePipeline.shouldMixerRun(),
    getBoneOwnership: () => bonePipeline.getDiagnostics(),
    getSkinnedMeshAudit: (kindId) => {
      const d = kindId ? buildFurnitureDescriptor(kindId) : (sitStateMachine?.getCurrentDesc() || buildFurnitureDescriptor(pose === "lie" ? "bed_lie" : pose === "lounge" ? "lounge" : "bench"));
      return sitSolver.computeSkinnedMeshPenetration(d);
    },
    getAccessoryState: () => childAccessories.getState(),
    getAccessoryDiagnostics: () => childAccessories.getAccessoryDiagnostics(),
    getLifeSenseDiagnostics: () => lifeSense.getDiagnostics(),
    getPenetrationAuditor: () => penetrationAuditor,
    setPenetrationHeatmap: (on) => penetrationAuditor.setHeatmapVisible(on),
    scanPenetrationStep: (simFrame, actionStateOverride) => penetrationAuditor.scanStep(simFrame, {
      insideCabin,
      pose,
      bedPhase,
      actionState: actionStateOverride || (bedPhase !== "none" ? bedPhase : pose),
      activeDesc: sitStateMachine?.getCurrentDesc?.() || (pose === "sit" || pose === "warm" ? buildFurnitureDescriptor(facility?.id || "bench") : null),
      restBlend,
    }),
    resetAccessoryDiagnostics: () => childAccessories.resetDiagnostics(),
    startBedSleepAccessorySequence: () => childAccessories.startSleepSequence({
      hatPos: cabinInterior.spots.bedsideHat,
      hatYaw: 0.35,
      shoeLPos: cabinInterior.spots.bedsideShoeL,
      shoeRPos: cabinInterior.spots.bedsideShoeR,
      shoeYaw: Math.PI * 0.5,
    }),
    startBedWakeAccessorySequence: () => childAccessories.startWakeSequence({
      hatPos: cabinInterior.spots.bedsideHat,
      hatYaw: 0.35,
      shoeLPos: cabinInterior.spots.bedsideShoeL,
      shoeRPos: cabinInterior.spots.bedsideShoeR,
      shoeYaw: Math.PI * 0.5,
    }),
    stepAccessorySequence: (stepDt = 1 / 60) => {
      childAccessories.update(stepDt);
      return childAccessories.getAccessoryDiagnostics();
    },
    getSoftBodyDiagnostics: () => getSoftBodyDiagnostics(),
    sampleSoftSurfaceHeight: (id, x, z) => sampleSoftSurfaceHeight(id, x, z),
    getAudioDiagnostics: () => audio.getAudioDiagnostics(),
    resetAudioDiagnostics: () => audio.resetAudioDiagnostics(),
    getCabinCraftStats: () => cabinInterior?.getCraftStats?.() || null,
    getStairDiagnostics: () => stairWalker.getDiagnostics(),
    getLocomotionDiagnostics: () => ensureLocomotion().getDiagnostics(),
    getCameraDiagnostics: () => cameraController.getCameraDiagnostics(),
    resetLocomotionDiagnostics: () => ensureLocomotion().resetDiagnostics(),
    resetStairDiagnostics: () => stairWalker.resetDiagnostics(),
    resetCameraDiagnostics: () => cameraController.resetDiagnostics(),
    cameraController,
    getLocomotion: () => ensureLocomotion(),
    debugStepStairs(z, dir = "ascending") {
      if (insideCabin) exitCabin();
      const info = stairWalker.update(new THREE.Vector3(0.32, groundY(0.32, z), z), dir === "ascending" ? Math.PI : 0, 0.016, true);
      boyPos.set(0.32, info.recommendedY ?? groundY(0.32, z), z);
      yaw = dir === "ascending" ? Math.PI : 0;
      pose = "walk";
      lastStairInfo = info;
      const boy = getBoy();
      if (boy) {
        boy.position.copy(boyPos);
        boy.rotation.y = yaw;
      }
      sitSolver.captureRestPose?.();
      sitSolver.resetToRest?.();
      stairWalker.applyStairPose(getBones(), 0.5, true, getBodyProxies?.());
      boy?.updateMatrixWorld(true);
      return stairWalker.getDiagnostics();
    },
    getSitDiagnostics: () => {
      const base = sitSolver.getDiagnostics();
      if (!base) return null;
      return {
        ...base,
        contactStates: sitStateMachine?.getContactStates() || null,
        boneOwnership: bonePipeline.getDiagnostics(),
        stateMachine: sitStateMachine?.getState() || null,
      };
    },
    setSitDebug: (on) => sitSolver.setDebugVisible(on),
    getSitState: () => sitStateMachine.getState(),
    sitStateMachine,
    sitSolver,
    buildFurnitureDescriptor,
    applyWorldPush(dx, dz) {
      if (pose !== "stand" && pose !== "walk" && pose !== "cabin") return;
      boyPos.x += dx;
      boyPos.z += dz;
      const boy = getBoy();
      if (boy) {
        boy.position.x = boyPos.x;
        boy.position.z = boyPos.z;
      }
    },
    isLocomoting: () => walkingNow && (pose === "walk" || pose === "cabin" || pose === "stand"),
    setContactShadowsEnabled(on) {
      contactShadow.setEnabled(on);
    },
    nearestFacility,
  };
}
