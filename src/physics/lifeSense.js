import * as THREE from "three";
import { enhanceGhibliMaterial } from "../world.js";

/**
 * Natural Life-Sense System (Stage 12)
 *
 * Adds subtle, non-mechanical, non-periodic living micro-motions without EVER
 * altering character identity, bone lengths (0.00 mm stretch), or bone ownership:
 *   1. Sleeping-face texture swap (closed painted eyelids) + natural periodic blinking
 *      timers while awake (3.0–5.8 s non-periodic intervals with occasional double-blink).
 *   2. Multi-frequency non-periodic breathing (awake & slower deeper sleeping breath).
 *   3. Subtle gaze head-lead into turns and toward nearby Points of Interest
 *      (ocean horizon, campfire flames, cabin fireplace/window).
 *   4. Relaxed dangling-foot micro-sway & cozy campfire hand-warming micro-motion.
 */

const SLEEPING_FACE_URL = "/models/straw_hat_boy_sleeping_basecolor.png";

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function angDelta(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function isCharacterBodyMesh(obj) {
  if (!obj?.isSkinnedMesh) return false;
  const name = obj.name || "";
  // Body/face only. The welded feet mesh uses a separate atlas and must keep it.
  return name === "StrawHatBoy" || name === "StrawHatBoyBarefoot";
}

function isFeetMap(mat) {
  const name = String(mat?.map?.name || "");
  const src = String(mat?.map?.image?.currentSrc || mat?.map?.image?.src || "");
  return /bare_feet/i.test(name) || /bare_feet/i.test(src);
}

function firstMaterial(mesh) {
  return Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
}

export function createLifeSense({ getBoy, getBones }) {
  let simTime = 0;
  let blinkSeed = 1337;
  let nextBlinkAt = 3.2;
  let blinkStartAt = -10;
  let blinkDuration = 0.15;
  let pendingDoubleBlink = false;
  let blinkCount = 0;
  let lastBlinkIntervalSec = 3.2;
  const blinkIntervals = [];

  let eyelidClose = 0; // 0 = awake open-eye map, 1 = sleeping closed-eye map
  let smoothGazeYaw = 0;
  let smoothGazePitch = 0;
  let gazeTargetLabel = "forward";
  let lastBreathAmp = 0;
  let eyesClosedForSleep = false;
  let microMotionActive = false;
  let sleepingTextureReady = false;
  let sleepingTextureApplied = false;

  const awakeMats = new WeakMap();
  const sleepMats = new WeakMap();

  const sleepingMap = new THREE.TextureLoader().load(
    SLEEPING_FACE_URL,
    (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.flipY = false;
      tex.needsUpdate = true;
      sleepingTextureReady = true;
    },
    undefined,
    () => {
      sleepingTextureReady = false;
    }
  );
  sleepingMap.colorSpace = THREE.SRGBColorSpace;
  sleepingMap.flipY = false;

  function sleepTextureReady() {
    const img = sleepingMap.image;
    if (!img) return false;
    const w = img.naturalWidth || img.width || 0;
    const h = img.naturalHeight || img.height || 0;
    if (w < 2 || h < 2) return false;
    if (img.complete === false) return false;
    return true;
  }

  function makeSleepMaterial(origMat) {
    const sleepMat = new THREE.MeshStandardMaterial({
      map: sleepingMap,
      roughness: origMat.roughness,
      metalness: origMat.metalness,
      normalMap: origMat.normalMap || null,
      roughnessMap: origMat.roughnessMap || null,
      metalnessMap: origMat.metalnessMap || null,
      color: origMat.color ? origMat.color.clone() : new THREE.Color(0xffffff),
    });
    sleepMat.side = origMat.side;
    sleepMat.transparent = origMat.transparent;
    sleepMat.opacity = origMat.opacity;
    sleepMat.depthWrite = origMat.depthWrite;
    if (origMat.map) {
      sleepingMap.wrapS = origMat.map.wrapS;
      sleepingMap.wrapT = origMat.map.wrapT;
      sleepingMap.flipY = false;
      sleepingMap.colorSpace = THREE.SRGBColorSpace;
    }
    // Fresh Ghibli shader so the sleep material does not reuse a stale program cache.
    enhanceGhibliMaterial(sleepMat, { isCharacter: true });
    sleepMat.customProgramCacheKey = () => `sleep-face-${sleepingMap.uuid}`;
    sleepMat.needsUpdate = true;
    return sleepMat;
  }

  function nextRand01() {
    blinkSeed = (blinkSeed * 1664525 + 1013904223) >>> 0;
    return (blinkSeed & 0xffffff) / 0x1000000;
  }

  function applySleepingFace(sleeping) {
    const boy = getBoy?.();
    if (!boy) return;
    let applied = false;
    const texReady = sleepTextureReady();
    boy.traverse((obj) => {
      if (!isCharacterBodyMesh(obj)) return;
      const current = firstMaterial(obj);
      if (!current || isFeetMap(current)) return;
      if (!awakeMats.has(obj)) awakeMats.set(obj, obj.material);
      const awakeMat = awakeMats.get(obj);
      const awakeFirst = Array.isArray(awakeMat) ? awakeMat[0] : awakeMat;
      if (!awakeFirst) return;
      if (sleeping && texReady) {
        let sleepMat = sleepMats.get(obj);
        if (!sleepMat) {
          sleepMat = makeSleepMaterial(awakeFirst);
          sleepMats.set(obj, sleepMat);
        } else if (sleepMat.map !== sleepingMap) {
          sleepMat.map = sleepingMap;
          sleepMat.needsUpdate = true;
        }
        if (obj.material !== sleepMat) obj.material = sleepMat;
        applied = obj.material === sleepMat && sleepMat.map === sleepingMap;
      } else if (obj.material !== awakeMat) {
        obj.material = awakeMat;
      }
    });
    sleepingTextureApplied = Boolean(sleeping && applied);
    eyelidClose = sleepingTextureApplied ? 1 : 0;
  }

  function updateBlinkTimers() {
    if (simTime >= nextBlinkAt) {
      blinkStartAt = simTime;
      blinkDuration = 0.13 + nextRand01() * 0.04;
      blinkCount += 1;
      if (pendingDoubleBlink) {
        pendingDoubleBlink = false;
        const interval = 3.1 + nextRand01() * 2.7;
        lastBlinkIntervalSec = +interval.toFixed(3);
        blinkIntervals.push(lastBlinkIntervalSec);
        if (blinkIntervals.length > 12) blinkIntervals.shift();
        nextBlinkAt = simTime + interval;
      } else if (nextRand01() < 0.20) {
        pendingDoubleBlink = true;
        nextBlinkAt = simTime + 0.23;
      } else {
        const interval = 3.0 + nextRand01() * 2.8;
        lastBlinkIntervalSec = +interval.toFixed(3);
        blinkIntervals.push(lastBlinkIntervalSec);
        if (blinkIntervals.length > 12) blinkIntervals.shift();
        nextBlinkAt = simTime + interval;
      }
    }
  }

  function computeGazeTarget(ctx) {
    const { boyPos, yaw, pose, insideCabin, walking, turnRate = 0, sleeping = false } = ctx;
    if (sleeping) {
      gazeTargetLabel = "sleeping";
      return { yaw: 0, pitch: 0 };
    }
    if (walking) {
      gazeTargetLabel = Math.abs(turnRate) > 0.25 ? "turn_lead" : "path_ahead";
      return {
        yaw: clamp(-turnRate * 0.14, -0.22, 0.22),
        pitch: -0.02,
      };
    }

    let poiX = 0;
    let poiZ = 24;
    let label = "ocean_horizon";
    if (insideCabin) {
      if (pose === "sit") {
        poiX = boyPos.x + Math.sin(yaw) * 1.2;
        poiZ = boyPos.z + Math.cos(yaw) * 1.2;
        label = "cabin_notebook";
      } else {
        poiX = boyPos.x + 1.8;
        poiZ = boyPos.z - 0.6;
        label = "cabin_hearth";
      }
    } else if (pose === "warm") {
      poiX = -4.2;
      poiZ = 7.0;
      label = "campfire_flames";
    } else if (pose === "lounge" || pose === "sit") {
      poiX = boyPos.x + Math.sin(yaw + 0.18) * 12;
      poiZ = boyPos.z + Math.cos(yaw + 0.18) * 12;
      label = "ocean_horizon";
    } else {
      const fireDist = Math.hypot(boyPos.x - (-4.2), boyPos.z - 7.0);
      if (fireDist < 4.5) {
        poiX = -4.2;
        poiZ = 7.0;
        label = "campfire_flames";
      }
    }

    const desiredWorldYaw = Math.atan2(poiX - boyPos.x, poiZ - boyPos.z);
    const relYaw = clamp(angDelta(yaw, desiredWorldYaw), -0.24, 0.24);
    const driftYaw = Math.sin(simTime * 0.37) * 0.055 + Math.sin(simTime * 0.19 + 1.7) * 0.035;
    const driftPitch = Math.sin(simTime * 0.29 + 0.8) * 0.028;
    gazeTargetLabel = label;
    return {
      yaw: clamp(relYaw + driftYaw, -0.26, 0.26),
      pitch: clamp(driftPitch, -0.09, 0.09),
    };
  }

  /**
   * Step life-sense timers and swap the sleeping-face texture. Call once per frame in roam.update(dt).
   */
  function update(dt, ctx = {}) {
    const safeDt = Math.min(0.05, Math.max(0, dt || 0));
    simTime += safeDt;

    const sleeping = Boolean(
      ctx.bedPhase === "sleeping" ||
      (ctx.pose === "lie" && (ctx.restBlend || 0) > 0.86) ||
      (ctx.bedPhase === "reclining" && (ctx.restBlend || 0) > 0.72)
    );
    eyesClosedForSleep = sleeping;
    if (!sleeping) updateBlinkTimers();
    applySleepingFace(sleeping);

    const targetGaze = computeGazeTarget({ ...ctx, sleeping });
    const damp = Math.min(1, safeDt * 3.8);
    smoothGazeYaw += (targetGaze.yaw - smoothGazeYaw) * damp;
    smoothGazePitch += (targetGaze.pitch - smoothGazePitch) * damp;
  }

  /**
   * Apply subtle rotation-only life-sense deltas on top of the active pose
   * (0.00 mm bone stretch, single-owner safe).
   */
  function applyMicroMotion(ctx = {}) {
    const bones = getBones?.();
    if (!bones) return;
    const { pose = "stand", bedPhase = "none", walking = false, feetDangling = false } = ctx;
    const sleeping = bedPhase === "sleeping" || (bedPhase === "reclining" && (ctx.restBlend || 0) > 0.72);

    const w1 = sleeping ? 1.12 : 1.63;
    const w2 = sleeping ? 0.47 : 0.71;
    const breathWave = 0.65 * Math.sin(simTime * w1) + 0.35 * Math.sin(simTime * w2 + 1.3);
    const breathScale = sleeping ? 0.028 : walking ? 0.010 : 0.018;
    lastBreathAmp = +(breathWave * breathScale).toFixed(5);

    if (bones.Chest) {
      bones.Chest.rotation.x += breathWave * breathScale;
    }
    if (!walking && !sleeping) {
      if (bones.UpperArmL) bones.UpperArmL.rotation.z += breathWave * 0.008;
      if (bones.UpperArmR) bones.UpperArmR.rotation.z -= breathWave * 0.008;
    }

    if (!sleeping) {
      if (bones.Neck) {
        bones.Neck.rotation.y += smoothGazeYaw * 0.35;
        bones.Neck.rotation.x += smoothGazePitch * 0.35;
      }
      if (bones.Head) {
        bones.Head.rotation.y += smoothGazeYaw * 0.65;
        bones.Head.rotation.x += smoothGazePitch * 0.65;
      }
    }

    microMotionActive = false;
    if (feetDangling && !walking && !sleeping) {
      const swayL = (0.6 * Math.sin(simTime * 0.93) + 0.4 * Math.sin(simTime * 0.41 + 2.1)) * 0.036;
      const swayR = (0.6 * Math.sin(simTime * 0.87 + 1.4) + 0.4 * Math.sin(simTime * 0.39 + 0.5)) * 0.036;
      if (bones.FootL) bones.FootL.rotation.x += swayL;
      if (bones.FootR) bones.FootR.rotation.x += swayR;
      microMotionActive = true;
    }

    if (pose === "warm" && !walking) {
      const rub = Math.sin(simTime * 2.15) * 0.032 + Math.sin(simTime * 0.89) * 0.018;
      if (bones.HandL) bones.HandL.rotation.z += rub;
      if (bones.HandR) bones.HandR.rotation.z -= rub;
      if (bones.ForearmL) bones.ForearmL.rotation.x += rub * 0.45;
      if (bones.ForearmR) bones.ForearmR.rotation.x -= rub * 0.45;
      microMotionActive = true;
    }
  }

  function getDiagnostics() {
    let nonPeriodic = blinkIntervals.length < 2;
    if (blinkIntervals.length >= 2) {
      const unique = new Set(blinkIntervals.map((v) => Math.round(v * 20)));
      nonPeriodic = unique.size >= 2;
    }
    return {
      breathingActive: true,
      breathAmp: lastBreathAmp,
      blinkCount,
      lastBlinkIntervalSec,
      blinkIntervals: blinkIntervals.slice(-6),
      blinkIntervalsNonPeriodic: nonPeriodic,
      eyesClosedForSleep,
      eyelidClose: +eyelidClose.toFixed(3),
      gazeActive: !eyesClosedForSleep,
      gazeTargetLabel,
      headLeadYawDeg: +THREE.MathUtils.radToDeg(smoothGazeYaw).toFixed(2),
      microMotionActive,
      eyelidsAttached: false,
      sleepingTextureReady: Boolean(sleepingTextureReady || sleepTextureReady()),
      sleepingTextureApplied,
    };
  }

  function reset() {
    simTime = 0;
    blinkCount = 0;
    blinkIntervals.length = 0;
    nextBlinkAt = 3.2;
    blinkStartAt = -10;
    eyelidClose = 0;
    eyesClosedForSleep = false;
    applySleepingFace(false);
  }

  return {
    update,
    applyMicroMotion,
    getDiagnostics,
    reset,
  };
}
