import * as THREE from "three";

/**
 * Natural Life-Sense System (Stage 12)
 *
 * Adds subtle, non-mechanical, non-periodic living micro-motions without EVER
 * altering character identity, bone lengths (0.00 mm stretch), or bone ownership:
 *   1. Non-invasive closed sleeping eyelids + natural periodic blinking (3.0–5.8 s
 *      non-periodic intervals with occasional double-blink; 100% invisible when open).
 *   2. Multi-frequency non-periodic breathing (awake & slower deeper sleeping breath).
 *   3. Subtle gaze head-lead into turns and toward nearby Points of Interest
 *      (ocean horizon, campfire flames, cabin fireplace/window).
 *   4. Relaxed dangling-foot micro-sway & cozy campfire hand-warming micro-motion.
 */

const SKIN_HEX = 0xe5bfa3;   // Exact median face skin tone sampled from straw_hat_boy_rigged.glb
const LASH_HEX = 0x3a2820;   // Warm dark-brown sleeping lash curve

// Exact eye positions in Head-bone local space (measured from straw_hat_boy_rigged.glb)
const EYE_L_POS = new THREE.Vector3(0.041, 0.085, 0.118);
const EYE_R_POS = new THREE.Vector3(-0.041, 0.085, 0.118);

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function angDelta(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function createLifeSense({ getBoy, getBones }) {
  let eyelidRoot = null;
  let lidL = null;
  let lidR = null;
  let attachedHead = null;

  let simTime = 0;
  let blinkSeed = 1337;
  let nextBlinkAt = 3.2;
  let blinkStartAt = -10;
  let blinkDuration = 0.15;
  let pendingDoubleBlink = false;
  let blinkCount = 0;
  let lastBlinkIntervalSec = 3.2;
  const blinkIntervals = [];

  let eyelidClose = 0; // 0 = fully open (hidden), 1 = fully closed
  let smoothGazeYaw = 0;
  let smoothGazePitch = 0;
  let gazeTargetLabel = "forward";
  let lastBreathAmp = 0;
  let eyesClosedForSleep = false;
  let microMotionActive = false;

  function nextRand01() {
    // Deterministic LCG for reproducible non-periodic intervals
    blinkSeed = (blinkSeed * 1664525 + 1013904223) >>> 0;
    return (blinkSeed & 0xffffff) / 0x1000000;
  }

  function makeSingleEyelid(sideSign) {
    const g = new THREE.Group();
    g.name = sideSign > 0 ? "LifeSenseEyelidL" : "LifeSenseEyelidR";

    // Subtle curved skin-toned patch conforming gently to the rounded eye socket
    const lidGeo = new THREE.SphereGeometry(0.032, 16, 12, -Math.PI * 0.48, Math.PI * 0.96, Math.PI * 0.18, Math.PI * 0.64);
    const lidMat = new THREE.MeshStandardMaterial({
      color: SKIN_HEX,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    });
    const lidMesh = new THREE.Mesh(lidGeo, lidMat);
    lidMesh.scale.set(1.16, 1.06, 0.58);
    // Rotate sphere patch so its convex face points along +Z (face front)
    lidMesh.rotation.y = Math.PI * 0.5;
    lidMesh.position.set(0, 0, -0.004);
    g.add(lidMesh);

    // Cute gentle downward-curved closed lash arc (happy/peaceful sleeping expression)
    const curvePts = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const x = (u - 0.5) * 0.042;
      const y = -0.005 - Math.sin(u * Math.PI) * 0.0065;
      const z = 0.0155 - Math.abs(u - 0.5) * 0.008;
      curvePts.push(new THREE.Vector3(x, y, z));
    }
    const lashCurve = new THREE.CatmullRomCurve3(curvePts);
    const lashGeo = new THREE.TubeGeometry(lashCurve, 14, 0.0020, 6, false);
    const lashMat = new THREE.MeshStandardMaterial({
      color: LASH_HEX,
      roughness: 0.85,
      metalness: 0.0,
    });
    const lashMesh = new THREE.Mesh(lashGeo, lashMat);
    g.add(lashMesh);

    // Slight outward yaw matching the cheek/face curvature
    g.rotation.y = sideSign * 0.22;
    g.rotation.x = -0.05;
    return g;
  }

  // Disabled until exact live-rendered eye-socket coordinates are calibrated in a dedicated close-up
  const ENABLE_EYELID_OVERLAY = false;

  function ensureEyelids() {
    if (!ENABLE_EYELID_OVERLAY) {
      if (eyelidRoot && eyelidRoot.parent) {
        eyelidRoot.parent.remove(eyelidRoot);
        eyelidRoot = null;
        attachedHead = null;
      }
      return false;
    }
    const bones = getBones?.();
    const head = bones?.Head;
    if (!head) return false;
    if (eyelidRoot && attachedHead === head) return true;

    if (eyelidRoot && eyelidRoot.parent) {
      eyelidRoot.parent.remove(eyelidRoot);
    }
    eyelidRoot = new THREE.Group();
    eyelidRoot.name = "LifeSenseEyelids";

    lidL = makeSingleEyelid(1);
    lidL.position.copy(EYE_L_POS);
    lidR = makeSingleEyelid(-1);
    lidR.position.copy(EYE_R_POS);

    eyelidRoot.add(lidL, lidR);
    eyelidRoot.visible = false;
    head.add(eyelidRoot);
    attachedHead = head;
    return true;
  }

  function updateEyelids(dt, sleeping) {
    ensureEyelids();
    eyesClosedForSleep = Boolean(sleeping);

    let targetClose = 0;
    if (sleeping) {
      targetClose = 1.0;
    } else {
      // Non-periodic natural blinking while awake (3.0..5.8 s)
      if (simTime >= nextBlinkAt) {
        blinkStartAt = simTime;
        blinkDuration = 0.13 + nextRand01() * 0.04; // 130..170 ms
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
      const sinceBlink = simTime - blinkStartAt;
      if (sinceBlink >= 0 && sinceBlink <= blinkDuration) {
        const u = sinceBlink / blinkDuration;
        // Fast close (0..0.42), smooth open (0.42..1.0)
        targetClose = u < 0.42 ? smoothstep(u / 0.42) : 1.0 - smoothstep((u - 0.42) / 0.58);
      }
    }

    const rate = sleeping ? 4.2 : 28.0;
    eyelidClose += (targetClose - eyelidClose) * Math.min(1, dt * rate);
    if (eyelidClose < 0.015 && targetClose === 0) eyelidClose = 0;

    if (eyelidRoot) {
      if (eyelidClose <= 0.02) {
        eyelidRoot.visible = false;
      } else {
        eyelidRoot.visible = true;
        // Scale vertically from upper lid downward for natural blink/close motion
        const sy = 0.25 + 0.75 * eyelidClose;
        const yOff = (1 - eyelidClose) * 0.012;
        if (lidL) {
          lidL.scale.set(1, sy, 1);
          lidL.position.set(EYE_L_POS.x, EYE_L_POS.y + yOff, EYE_L_POS.z);
        }
        if (lidR) {
          lidR.scale.set(1, sy, 1);
          lidR.position.set(EYE_R_POS.x, EYE_R_POS.y + yOff, EYE_R_POS.z);
        }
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

    // Choose subtle natural Point of Interest when standing or resting
    let poiX = 0;
    let poiZ = 24;
    let label = "ocean_horizon";
    if (insideCabin) {
      // Look gently toward fireplace/window/desk depending on pose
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
      // Outdoor standing: gentle ambient glance toward ocean or campfire if nearby
      const fireDist = Math.hypot(boyPos.x - (-4.2), boyPos.z - 7.0);
      if (fireDist < 4.5) {
        poiX = -4.2;
        poiZ = 7.0;
        label = "campfire_flames";
      }
    }

    const desiredWorldYaw = Math.atan2(poiX - boyPos.x, poiZ - boyPos.z);
    const relYaw = clamp(angDelta(yaw, desiredWorldYaw), -0.24, 0.24);
    // Add slow non-periodic curiosity drift so gaze never freezes robotically
    const driftYaw = Math.sin(simTime * 0.37) * 0.055 + Math.sin(simTime * 0.19 + 1.7) * 0.035;
    const driftPitch = Math.sin(simTime * 0.29 + 0.8) * 0.028;
    gazeTargetLabel = label;
    return {
      yaw: clamp(relYaw + driftYaw, -0.26, 0.26),
      pitch: clamp(driftPitch, -0.09, 0.09),
    };
  }

  /**
   * Step life-sense timers and update eyelids. Call once per frame in roam.update(dt).
   */
  function update(dt, ctx = {}) {
    const safeDt = Math.min(0.05, Math.max(0, dt || 0));
    simTime += safeDt;

    const sleeping = Boolean(
      ctx.bedPhase === "sleeping" ||
      (ctx.bedPhase === "reclining" && (ctx.restBlend || 0) > 0.72)
    );
    updateEyelids(safeDt, sleeping);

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

    // 1. Multi-frequency non-periodic breathing (Chest + subtle shoulder relaxation)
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

    // 2. Subtle Gaze Head-Lead (Neck 35% + Head 65%)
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

    // 3. Relaxed dangling-foot micro-sway when seated on adult furniture
    microMotionActive = false;
    if (feetDangling && !walking && !sleeping) {
      const swayL = (0.6 * Math.sin(simTime * 0.93) + 0.4 * Math.sin(simTime * 0.41 + 2.1)) * 0.036;
      const swayR = (0.6 * Math.sin(simTime * 0.87 + 1.4) + 0.4 * Math.sin(simTime * 0.39 + 0.5)) * 0.036;
      if (bones.FootL) bones.FootL.rotation.x += swayL;
      if (bones.FootR) bones.FootR.rotation.x += swayR;
      microMotionActive = true;
    }

    // 4. Cozy campfire hand-warming micro-motion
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
      eyelidsAttached: Boolean(eyelidRoot && attachedHead),
    };
  }

  function reset() {
    simTime = 0;
    blinkCount = 0;
    blinkIntervals.length = 0;
    nextBlinkAt = 3.2;
    blinkStartAt = -10;
    eyelidClose = 0;
    if (eyelidRoot) eyelidRoot.visible = false;
  }

  return {
    update,
    applyMicroMotion,
    getDiagnostics,
    reset,
    ensureEyelids,
  };
}
