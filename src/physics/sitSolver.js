import * as THREE from "three";
import { BOY_SCALE_FACTOR, BOY_ANTHROPOMETRICS } from "../worldScaleConfig.js";

const F = BOY_SCALE_FACTOR;

/**
 * Biomechanical Real-Human Sitting Solver (10-Contact-Point + Analytic 2-Bone Leg & Arm IK)
 *
 * Geometry-driven single-pass solver:
 * - Never lets Idle mixer animation double-modify bones during sitting/transitions.
 * - Never stretches any bone (limb positions remain untouched; pure quaternion IK).
 * - Uses calibrated skinned-mesh surface offsets (buttocks, thighs, soles, back, palms)
 *   rather than raw bone origins.
 * - Supports any furniture descriptor (bench, cabin chair, campfire log, bed edge, lounger transition)
 *   by reading real seat height, depth, width, backrest presence/angle, and ground/floor height.
 */

export const SKIN_OFFSETS = Object.freeze({
  soleBelowFootM: +(0.1005 * F).toFixed(4),     // Foot joint to sandal sole bottom (flat, scaled by BOY_SCALE_FACTOR)
  heelLocalZ: +(-0.068 * F).toFixed(4),
  ballLocalZ: +(0.085 * F).toFixed(4),
  toeLocalZ: +(0.145 * F).toFixed(4),
  buttockBelowPelvisM: +(0.069 * F).toFixed(4), // Pelvis joint to seated buttocks underside (flush on seat, zero hover)
  buttockRearPelvisM: +(0.088 * F).toFixed(4),  // Pelvis joint to rear glute surface
  buttockHalfSpanX: +(0.056 * F).toFixed(4),    // L/R buttock contact lateral offset
  thighUndersideR: +(0.058 * F).toFixed(4),     // Mid-thigh bone axis to shorts/thigh underside
  thighTopR: +(0.065 * F).toFixed(4),           // Mid-thigh bone axis to top of thigh (hand rest surface)
  lowerBackRearM: +(0.086 * F).toFixed(4),      // Spine joint to rear lower-back surface
  upperBackRearM: +(0.082 * F).toFixed(4),      // Chest joint to rear upper-back surface
  palmAlongHandM: +(0.054 * F).toFixed(4),      // Wrist (Hand joint) along hand +Y to palm center
  palmThicknessM: +(0.020 * F).toFixed(4),      // Palm center to contact underside
});

// Scratch math objects (zero per-frame GC churn)
const _v0 = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _u = new THREE.Vector3();
const _w = new THREE.Vector3();
const _n = new THREE.Vector3();
const _xAxis = new THREE.Vector3();
const _yAxis = new THREE.Vector3();
const _zAxis = new THREE.Vector3();
const _pRoot = new THREE.Vector3();
const _pMid = new THREE.Vector3();
const _pEnd = new THREE.Vector3();
const _pMidTgt = new THREE.Vector3();
const _m4 = new THREE.Matrix4();
const _q0 = new THREE.Quaternion();
const _q1 = new THREE.Quaternion();
const _qParent = new THREE.Quaternion();
const _qDelta = new THREE.Quaternion();
const _euler = new THREE.Euler(0, 0, 0, "YXZ");
const _up = new THREE.Vector3(0, 1, 0);

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Non-periodic, lifelike rest fidget generator (Section 7).
 * Uses incommensurate dwell-and-ease schedules with quiet pauses so the boy
 * NEVER rocks sinusoidally or loops mechanically.
 */
function createRestFidgets() {
  // Deterministic pseudo-random helper from integer step index
  const hash = (n, seed) => {
    const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  };

  // Piecewise smooth hold-and-transition channel with irregular dwell durations
  function sampleChannel(t, seed, minDwell, maxDwell, transDur, amp) {
    let acc = 0;
    let idx = 0;
    let prevVal = 0;
    while (idx < 200) {
      const dwell = lerp(minDwell, maxDwell, hash(idx, seed));
      const val = (hash(idx, seed + 19.3) * 2 - 1) * amp;
      if (t < acc + dwell) {
        const localT = t - acc;
        if (localT < transDur) {
          return lerp(prevVal, val, smoothstep(localT / transDur));
        }
        return val;
      }
      acc += dwell;
      prevVal = val;
      idx++;
    }
    return prevVal;
  }

  return {
    sample(restTime) {
      const t = Math.max(0, restTime);
      // Gentle natural breathing (~0.21 Hz = ~12.6 breaths/min, subtle amplitude)
      const breathPhase = t * 1.32 + Math.sin(t * 0.27) * 0.35;
      const breath = Math.sin(breathPhase) * 0.014;

      // Occasional gentle gaze turns toward ocean / horizon with long quiet holds (4-8s)
      const headYaw = sampleChannel(t, 1.1, 4.2, 8.5, 1.4, 0.22);
      const headPitch = sampleChannel(t, 2.7, 5.0, 9.5, 1.3, 0.065);
      const headRoll = sampleChannel(t, 3.9, 5.5, 10.0, 1.5, 0.045);

      // Subtle backrest/posture settle every 10-16s (very gentle, ~1.5-2.5 deg)
      const postureShift = sampleChannel(t, 5.3, 10.0, 16.5, 2.2, 0.032);

      // Occasional subtle foot weight-shift (~1.2 cm, solved via Leg IK so soles stay grounded)
      const footShiftLZ = sampleChannel(t, 7.1, 8.0, 14.0, 1.6, 0.014);
      const footShiftRZ = sampleChannel(t, 8.9, 9.0, 15.5, 1.6, 0.014);

      // Occasional subtle hand slide on thigh/seat (~1.0 cm, solved via Arm IK)
      const handShiftL = sampleChannel(t, 11.3, 9.5, 16.0, 1.8, 0.012);
      const handShiftR = sampleChannel(t, 13.7, 10.5, 17.0, 1.8, 0.012);

      return {
        breath,
        headYaw,
        headPitch,
        headRoll,
        postureShift,
        footShiftLZ,
        footShiftRZ,
        handShiftL,
        handShiftR,
      };
    },
  };
}

/**
 * Analytic 2-Bone Leg IK (Hip -> Knee -> Ankle).
 * Exact zero bone stretch. Aligns leg local +Y along bone segments and local +X
 * along the anatomical knee hinge axis (boy right) so knees bend cleanly forward
 * with zero inversion and zero thigh twist.
 */
function solveLegTwoBoneIK(thighBone, shinBone, footBone, ankleTargetWorld, poleDirWorld, boyRoot) {
  boyRoot.updateMatrixWorld(true);
  thighBone.getWorldPosition(_pRoot);
  shinBone.getWorldPosition(_pMid);
  footBone.getWorldPosition(_pEnd);

  const L1 = _pRoot.distanceTo(_pMid);
  const L2 = _pMid.distanceTo(_pEnd);

  _v0.subVectors(ankleTargetWorld, _pRoot);
  const rawDist = _v0.length();
  const minD = Math.abs(L1 - L2) + 0.004;
  const maxD = L1 + L2 - 0.0015;
  const d = clamp(rawDist, minD, maxD);

  _u.copy(_v0).divideScalar(rawDist > 1e-6 ? rawDist : 1);

  // Orthogonalize pole direction (knee forward plane) relative to hip->ankle axis
  _w.copy(poleDirWorld).addScaledVector(_u, -poleDirWorld.dot(_u));
  if (_w.lengthSq() < 1e-6) {
    _w.set(0, 0, 1).addScaledVector(_u, -_u.z);
  }
  _w.normalize();

  // Law of cosines for exact knee position
  const cosA = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  _pMidTgt.copy(_pRoot).addScaledVector(_u, L1 * cosA).addScaledVector(_w, L1 * sinA);

  // Plane normal = right axis (local +X of Thigh & Shin in this rig points boy-right = -X_boy)
  // Check standing: y=(0,-1,0), pole=(0,0,1) => cross(y, pole) = (-1,0,0) = boy right.
  _yAxis.subVectors(_pMidTgt, _pRoot).normalize();
  _xAxis.crossVectors(_yAxis, _w).normalize();
  _zAxis.crossVectors(_xAxis, _yAxis).normalize();
  _m4.makeBasis(_xAxis, _yAxis, _zAxis);
  _q0.setFromRotationMatrix(_m4);

  thighBone.parent.getWorldQuaternion(_qParent);
  thighBone.quaternion.copy(_qParent).invert().multiply(_q0);
  thighBone.updateMatrixWorld(true);

  // Re-read actual knee world position and orient Shin toward ankle target
  shinBone.getWorldPosition(_pMid);
  _yAxis.subVectors(ankleTargetWorld, _pMid).normalize();
  // Keep exact same hinge axis _xAxis so knee is a pure anatomical hinge!
  _zAxis.crossVectors(_xAxis, _yAxis).normalize();
  _xAxis.crossVectors(_yAxis, _zAxis).normalize();
  _m4.makeBasis(_xAxis, _yAxis, _zAxis);
  _q0.setFromRotationMatrix(_m4);

  shinBone.parent.getWorldQuaternion(_qParent);
  shinBone.quaternion.copy(_qParent).invert().multiply(_q0);
  shinBone.updateMatrixWorld(true);

  // Return solved knee flexion angle in degrees (0 = straight, 90 = right angle)
  _v1.subVectors(_pMidTgt, _pRoot).normalize();
  _v2.subVectors(ankleTargetWorld, _pMidTgt).normalize();
  const kneeFlexDeg = THREE.MathUtils.radToDeg(Math.acos(clamp(_v1.dot(_v2), -1, 1)));
  return { kneePos: _pMidTgt.clone(), kneeFlexDeg, reachClamped: rawDist > maxD };
}

/**
 * Analytic 2-Bone Arm IK (Shoulder -> Elbow -> Wrist).
 * Exact zero bone stretch. Starts from clean rest pose, rotates UpperArm & Forearm
 * cleanly into the (shoulder->wrist, elbowPole) plane with minimal anatomical twist.
 */
function solveArmTwoBoneIK(upperBone, foreBone, handBone, wristTargetWorld, elbowPoleWorld, restQUpper, restQFore, boyRoot) {
  // Reset arm to clean rest pose first so twist is deterministic every frame
  upperBone.quaternion.copy(restQUpper);
  foreBone.quaternion.copy(restQFore);
  boyRoot.updateMatrixWorld(true);

  upperBone.getWorldPosition(_pRoot);
  foreBone.getWorldPosition(_pMid);
  handBone.getWorldPosition(_pEnd);

  const L1 = _pRoot.distanceTo(_pMid);
  const L2 = _pMid.distanceTo(_pEnd);

  _v0.subVectors(wristTargetWorld, _pRoot);
  const rawDist = _v0.length();
  const minD = Math.abs(L1 - L2) + 0.006;
  const maxD = L1 + L2 - 0.002;
  const d = clamp(rawDist, minD, maxD);

  _u.copy(_v0).divideScalar(rawDist > 1e-6 ? rawDist : 1);

  _w.copy(elbowPoleWorld).addScaledVector(_u, -elbowPoleWorld.dot(_u));
  if (_w.lengthSq() < 1e-6) {
    _w.set(0, -1, 0).addScaledVector(_u, _u.y);
  }
  _w.normalize();

  const cosA = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  _pMidTgt.copy(_pRoot).addScaledVector(_u, L1 * cosA).addScaledVector(_w, L1 * sinA);

  // Rotate UpperArm from rest direction to target upper-arm direction
  _v1.subVectors(_pMid, _pRoot).normalize();
  _v2.subVectors(_pMidTgt, _pRoot).normalize();
  if (_v1.dot(_v2) < -0.999) {
    _qDelta.setFromAxisAngle(_up, Math.PI);
  } else {
    _qDelta.setFromUnitVectors(_v1, _v2);
  }
  upperBone.getWorldQuaternion(_q0);
  _q0.premultiply(_qDelta);
  upperBone.parent.getWorldQuaternion(_qParent);
  upperBone.quaternion.copy(_qParent).invert().multiply(_q0);
  upperBone.updateMatrixWorld(true);

  // Now rotate Forearm from current direction to exact wrist target
  foreBone.getWorldPosition(_pMid);
  handBone.getWorldPosition(_pEnd);
  _v1.subVectors(_pEnd, _pMid).normalize();
  _v2.subVectors(wristTargetWorld, _pMid).normalize();
  _qDelta.setFromUnitVectors(_v1, _v2);
  foreBone.getWorldQuaternion(_q0);
  _q0.premultiply(_qDelta);
  foreBone.parent.getWorldQuaternion(_qParent);
  foreBone.quaternion.copy(_qParent).invert().multiply(_q0);
  foreBone.updateMatrixWorld(true);

  return { elbowPos: _pMidTgt.clone(), reachClamped: rawDist > maxD };
}

export function createSitSolver({ scene, getBoy, getBones }) {
  const restP = {};
  const restQ = {};
  const restWorldQ = {}; // bone world quats when boy is at identity yaw=0 standing
  const restLengths = {};
  let captured = false;

  const fidgets = createRestFidgets();
  let lastDiagnostics = null;
  let debugGroup = null;
  let debugVisible = false;

  function captureRestPose() {
    if (captured) return true;
    const boy = getBoy();
    const bones = getBones();
    if (!boy || !bones?.Pelvis) return false;

    // Reset skeleton to true canonical bind pose before capturing restQ & restLengths!
    boy.traverse((obj) => {
      if (obj.isSkinnedMesh && obj.skeleton) obj.skeleton.pose();
    });
    // Save boy's current world transform, temporarily zero yaw to measure canonical restWorldQ
    const savedPos = boy.position.clone();
    const savedRot = boy.rotation.clone();
    boy.position.set(0, 0, 0);
    boy.rotation.set(0, 0, 0);
    boy.updateMatrixWorld(true);

    for (const [name, b] of Object.entries(bones)) {
      if (!b) continue;
      restP[name] = b.position.clone();
      restQ[name] = b.quaternion.clone();
      restWorldQ[name] = new THREE.Quaternion();
      b.getWorldQuaternion(restWorldQ[name]);
    }

    // Record exact bone segment lengths to verify ZERO stretch
    const pairs = [
      ["ThighL", "ShinL"], ["ShinL", "FootL"],
      ["ThighR", "ShinR"], ["ShinR", "FootR"],
      ["UpperArmL", "ForearmL"], ["ForearmL", "HandL"],
      ["UpperArmR", "ForearmR"], ["ForearmR", "HandR"],
      ["Pelvis", "Spine"], ["Spine", "Chest"], ["Chest", "Neck"], ["Neck", "Head"],
    ];
    for (const [a, b] of pairs) {
      if (bones[a] && bones[b]) {
        bones[a].getWorldPosition(_v0);
        bones[b].getWorldPosition(_v1);
        restLengths[`${a}-${b}`] = _v0.distanceTo(_v1);
      }
    }

    boy.position.copy(savedPos);
    boy.rotation.copy(savedRot);
    boy.updateMatrixWorld(true);
    captured = true;
    return true;
  }

  function resetBonesToRest() {
    const bones = getBones();
    if (!bones || !captured) return;
    for (const [name, b] of Object.entries(bones)) {
      if (!b || !restP[name] || !restQ[name]) continue;
      b.position.copy(restP[name]);
      b.quaternion.copy(restQ[name]);
    }
  }

  /**
   * Align a foot bone so its sandal sole matches the ground plane (normal = +Y)
   * facing world yaw `footYaw`, with optional subtle pitch `solePitch`.
   */
  function alignFootToGround(footBone, side, footYaw, solePitch = 0) {
    const key = side === "L" ? "FootL" : "FootR";
    _euler.set(solePitch, footYaw, 0, "YXZ");
    _q0.setFromEuler(_euler).multiply(restWorldQ[key]);
    footBone.parent.getWorldQuaternion(_qParent);
    footBone.quaternion.copy(_qParent).invert().multiply(_q0);
    footBone.updateMatrixWorld(true);
  }

  /**
   * Align a hand bone so the palm rests naturally against a horizontal/tilted support surface
   * (thigh top or wooden bench seat) along the forearm's forward axis.
   */
  function alignHandToSurface(handBone, foreBone, side, surfaceNormal, palmYaw) {
    // Desired hand +Y points slightly forward & along surface tangent; palm faces -surfaceNormal
    foreBone.getWorldPosition(_v0);
    handBone.getWorldPosition(_v1);
    _v2.subVectors(_v1, _v0).normalize(); // forearm axis
    // Project forearm axis onto support plane for natural wrist extension
    _yAxis.copy(_v2).addScaledVector(surfaceNormal, -_v2.dot(surfaceNormal) * 0.85);
    if (_yAxis.lengthSq() < 1e-4) {
      _yAxis.set(Math.sin(palmYaw), 0, Math.cos(palmYaw));
    }
    _yAxis.normalize();

    // Gently blend toward natural hand rest orientation rotated to face palmYaw with palm down
    const key = side === "L" ? "HandL" : "HandR";
    _euler.set(0.0, palmYaw, 0.0, "YXZ");
    _q0.setFromEuler(_euler).multiply(restWorldQ[key]);
    // Align hand +Y cleanly along forearm-projected surface tangent
    _v3.set(0, 1, 0).applyQuaternion(_q0);
    _qDelta.setFromUnitVectors(_v3, _yAxis);
    _q0.premultiply(_qDelta);
    // Pronate around hand +Y axis so palm faces DOWNWARD onto thigh/seat surface!
    // (In standing rest pose palms face inward toward thighs: L palm faces -X, R palm faces +X.
    //  After rotating hand forward (+Z), rotating around +Z by +90 deg on L turns -X -> -Y (down!),
    //  and -90 deg on R turns +X -> -Y (down!).)
    const pronateAngle = side === "L" ? +1.35 : -1.35;
    _q1.setFromAxisAngle(_yAxis, pronateAngle);
    _q0.premultiply(_q1);

    handBone.parent.getWorldQuaternion(_qParent);
    handBone.quaternion.copy(_qParent).invert().multiply(_q0);
    handBone.updateMatrixWorld(true);
  }

  /**
   * Core geometry-driven sitting pose solver.
   *
   * `desc` describes the furniture in world coordinates:
   * - id: string ("bench" | "chair" | "campfire" | "bed_sit" | "lounge_sit")
   * - seatCenter: THREE.Vector3 (world center of seat top surface)
   * - seatYaw: number (facing direction +Z local)
   * - seatTopY: number (exact world Y of seat top surface)
   * - seatDepth: number (usable depth from backrest front to seat front edge)
   * - seatWidth: number (usable width)
   * - seatFrontZ: number (local Z of seat front edge relative to seatCenter)
   * - hasBackrest: boolean
   * - backrestZ: number (local Z of backrest front face at lower back height)
   * - backrestAngleRad: number (positive = reclined backward from vertical)
   * - backrestTopY: number (world Y of backrest top)
   * - groundYFn: (x, z) => number
   * - handStyle: "bench_cozy" | "chair_table" | "campfire_warm" | "bed_edge" | "lounge_transition"
   * - requiredContacts: string[]
   *
   * `phaseState` optionally overrides posture during the 10-step sit-down / 7-step stand-up transitions:
   * - pelvisWorldPos: THREE.Vector3 (overrides seated pelvis position during descend/liftoff)
   * - torsoLeanRad: number (positive = forward lean over knees, negative = gentle backrest recline)
   * - footTargetL, footTargetR: THREE.Vector3 (world sole bottom targets)
   * - footPitchL, footPitchR: number
   * - handBlend: number (0 = hanging/push-off, 1 = settled on thighs/seat)
   * - restTime: number (seconds settled in rest for non-periodic fidgets)
   * - yawOverride: number (optional yaw during turn-in-place)
   */

  /**
   * SINGLE SOURCE OF TRUTH for canonical seated & standing anchors (P2 Section 2).
   * Both instant static sit (sitSolver.solve) AND dynamic sit-down / stand-up
   * (sitStateMachine) read their final seated target strictly from here.
   */
  function computeCanonicalTarget(desc) {
    const yaw = desc.seatYaw;
    const fx = Math.sin(yaw);
    const fz = Math.cos(yaw);
    const lxX = Math.cos(yaw);
    const lxZ = -Math.sin(yaw);

    const toWorld = (lx, y, lz) =>
      new THREE.Vector3(
        desc.seatCenter.x + lxX * lx + fx * lz,
        y,
        desc.seatCenter.z + lxZ * lx + fz * lz
      );

    const seatTopY = desc.seatTopY;
    const pelvisSeatedY = seatTopY + SKIN_OFFSETS.buttockBelowPelvisM;

    let pelvisLocalZ;
    // Natural child forward-sit on deep adult seats: buttocks & rear thighs rest firmly on seat pan,
    // while knee joint sits ~0.060 m past seatFrontZ so the back of the skinned calf clears seatFrontZ by >= +18 mm!
    const childThighClear = BOY_ANTHROPOMETRICS.thighLengthM * 0.56; // ~0.0774 m behind front edge
    if (desc.childForwardSit) {
      pelvisLocalZ = desc.seatFrontZ - childThighClear + (desc.seatPelvisZOffsetM || 0);
    } else if (desc.hasBackrest) {
      const idealFromBack = desc.backrestZ + SKIN_OFFSETS.buttockRearPelvisM - 0.012 * F;
      const minForKneeClear = desc.seatFrontZ - childThighClear;
      pelvisLocalZ = Math.max(idealFromBack, minForKneeClear) + (desc.seatPelvisZOffsetM || 0);
    } else {
      pelvisLocalZ = desc.seatFrontZ - childThighClear * 0.96 + (desc.seatPelvisZOffsetM || 0);
    }

    const pelvisSeated = toWorld(0, pelvisSeatedY, pelvisLocalZ);

    // Natural foot placement (grounded for low seats; dangling target automatically computed in solve() for adult seats)
    const gndCenter = desc.groundYFn(pelvisSeated.x, pelvisSeated.z);
    const seatH = seatTopY - gndCenter;
    const heightExcess = clamp(seatH - 0.16 * F, 0, 0.055 * F);
    const footAdvanceL = clamp((0.185 - heightExcess * 1.15) * F, 0.12 * F, 0.195 * F);
    const footAdvanceR = clamp((0.160 - heightExcess * 1.05) * F, 0.105 * F, 0.175 * F);

    const footXL = +(0.105 * F).toFixed(4);
    const footXR = +(-0.102 * F).toFixed(4);
    const footL = toWorld(footXL, 0, pelvisLocalZ + footAdvanceL);
    footL.y = desc.groundYFn(footL.x, footL.z);
    const footR = toWorld(footXR, 0, pelvisLocalZ + footAdvanceR);
    footR.y = desc.groundYFn(footR.x, footR.z);

    // Standing approach point: for chairs tucked in front of a desk (desc.tableSurface),
    // stand at the open side approachPoint so the boy NEVER stands inside the desk!
    const standLocalZ = desc.seatFrontZ + 0.24;
    const useSideApproach = Boolean(desc.tableSurface && desc.approachPoint);
    const standXZ = useSideApproach
      ? desc.approachPoint.clone()
      : toWorld(0, 0, standLocalZ);
    standXZ.y = desc.groundYFn(standXZ.x, standXZ.z);

    const stanceFootL = useSideApproach
      ? new THREE.Vector3(standXZ.x + lxX * footXL + fx * 0.01, 0, standXZ.z + lxZ * footXL + fz * 0.01)
      : toWorld(footXL, 0, standLocalZ + 0.01);
    stanceFootL.y = desc.groundYFn(stanceFootL.x, stanceFootL.z);
    const stanceFootR = useSideApproach
      ? new THREE.Vector3(standXZ.x + lxX * footXR - fx * 0.01, 0, standXZ.z + lxZ * footXR - fz * 0.01)
      : toWorld(footXR, 0, standLocalZ - 0.01);
    stanceFootR.y = desc.groundYFn(stanceFootR.x, stanceFootR.z);

    const standingPelvisHeight = BOY_ANTHROPOMETRICS.standingPelvisHeightM; // 0.3383 m at 85%
    const pelvisStanding = new THREE.Vector3(
      standXZ.x,
      standXZ.y + standingPelvisHeight,
      standXZ.z
    );

    const targetTorsoLeanRad = desc.hasBackrest
      ? -clamp(desc.backrestAngleRad + 0.04, 0.08, 0.26)
      : desc.handStyle === "campfire_warm"
        ? 0.18
        : 0.07;

    return {
      pelvisLocalZ,
      pelvisSeated,
      pelvisStanding,
      standXZ,
      footXL,
      footXR,
      footAdvanceL,
      footAdvanceR,
      footL,
      footR,
      stanceFootL,
      stanceFootR,
      targetTorsoLeanRad,
    };
  }

  /**
   * Independent Actual CPU-Skinned Mesh Penetration Auditor (P2 Section 7).
   * Evaluates real skinned vertex positions against seat support plane, backrest plane,
   * and ground plane as ground-truth verification independent of simplified proxies.
   */
  function computeSkinnedMeshPenetration(desc) {
    const boy = getBoy();
    if (!boy || !desc) return null;
    boy.updateMatrixWorld(true);
    let mesh = null;
    boy.traverse((o) => { if (!mesh && o.isSkinnedMesh) mesh = o; });
    if (!mesh || !mesh.skeleton) return null;

    const posAttr = mesh.geometry.attributes.position;
    const siAttr = mesh.geometry.attributes.skinIndex;
    const swAttr = mesh.geometry.attributes.skinWeight;
    const skelBones = mesh.skeleton.bones;

    const yaw = desc.seatYaw;
    const fx = Math.sin(yaw);
    const fz = Math.cos(yaw);
    const lxX = Math.cos(yaw);
    const lxZ = -Math.sin(yaw);
    const halfW = (desc.seatWidth || 1.0) * 0.52;
    const rearZ = desc.seatFrontZ - (desc.seatDepth || 0.24);
    const frontZ = desc.seatFrontZ;
    const seatTopY = desc.seatTopY;

    const regions = {
      pelvis: [], thighL: [], thighR: [], calfL: [], calfR: [],
      footL: [], footR: [], lowerBack: [], upperBack: [], head: [], handL: [], handR: [],
    };
    const keyMap = (rawName) => {
      const n = String(rawName || "").replace(/\./g, "");
      if (n === "Pelvis") return "pelvis";
      if (n === "ThighL") return "thighL";
      if (n === "ThighR") return "thighR";
      if (n === "ShinL") return "calfL";
      if (n === "ShinR") return "calfR";
      if (n === "FootL") return "footL";
      if (n === "FootR") return "footR";
      if (n === "Spine") return "lowerBack";
      if (n === "Chest") return "upperBack";
      if (n === "Head") return "head";
      if (n === "HandL") return "handL";
      if (n === "HandR") return "handR";
      return null;
    };

    const classOf = (reg) => {
      const spec = desc.contactClassSpec || {};
      if (reg === "pelvis") return spec.buttockL || "load_bearing";
      if (spec[reg]) return spec[reg];
      return "free_moving";
    };

    // Only audit vertices referenced by the currently visible index buffer
    // (excludes detached/hidden straw hat & shoes during bed_lie sleep!)
    let activeVertMask = null;
    if (mesh.geometry.index) {
      activeVertMask = new Uint8Array(posAttr.count);
      const idxArr = mesh.geometry.index.array;
      for (let t = 0; t < idxArr.length; t++) activeVertMask[idxArr[t]] = 1;
    }

    const tv = new THREE.Vector3();
    for (let i = 0; i < posAttr.count; i++) {
      if (activeVertMask && !activeVertMask[i]) continue;
      let bestW = -1, bestB = 0;
      for (let k = 0; k < 4; k++) {
        const w = swAttr.getComponent(i, k);
        if (w > bestW) { bestW = w; bestB = siAttr.getComponent(i, k); }
      }
      const reg = keyMap(skelBones[bestB]?.name);
      if (!reg) continue;
      tv.fromBufferAttribute(posAttr, i);
      mesh.applyBoneTransform(i, tv);
      tv.applyMatrix4(mesh.matrixWorld);
      const dx = tv.x - desc.seatCenter.x;
      const dz = tv.z - desc.seatCenter.z;
      const lx = dx * lxX + dz * lxZ;
      const lz = dx * fx + dz * fz;

      if (desc.isLying) {
        // Lying surfaces (bed_lie mattress or beach lounger sling)
        if (reg === "pelvis" || reg === "lowerBack" || reg === "upperBack" || reg === "thighL" || reg === "thighR" || reg === "calfL" || reg === "calfR" || reg === "head") {
          let surfY = seatTopY;
          if (desc.id === "lounge" && lz < -0.18) {
            // Sloped backrest sling on 1.92 m beach lounger (~30 deg recline)
            surfY = seatTopY + Math.min(0.56, (-0.18 - lz) * Math.tan(desc.backrestAngleRad || 0.52));
          }
          regions[reg].push((tv.y - surfY) * 1000);
        }
      } else {
        if (reg === "pelvis" || reg === "thighL" || reg === "thighR") {
          if (Math.abs(lx) <= halfW && lz >= rearZ - 0.02 && lz <= frontZ + 0.015) {
            regions[reg].push((tv.y - seatTopY) * 1000);
          }
        } else if (reg === "footL" || reg === "footR") {
          const gy = desc.groundYFn(tv.x, tv.z);
          regions[reg].push((tv.y - gy) * 1000);
        } else if (reg === "calfL" || reg === "calfR") {
          // Real skinned calf clearance from seat front edge (+ = cleanly in front of seat plank)
          if (tv.y < seatTopY + 0.01 && tv.y > seatTopY - 0.16 && Math.abs(lx) <= halfW) {
            regions[reg].push((lz - frontZ) * 1000);
          }
        } else if ((reg === "lowerBack" || reg === "upperBack") && desc.hasBackrest && !desc.childForwardSit) {
          if (tv.y >= seatTopY + 0.04 && tv.y <= (desc.backrestTopY || seatTopY + 0.40) && Math.abs(lx) <= halfW) {
            const dy = Math.max(0, tv.y - seatTopY);
            const backZ = desc.backrestZ - Math.tan(desc.backrestAngleRad || 0) * dy;
            regions[reg].push((lz - backZ) * 1000);
          }
        }
      }
    }

    const r2 = (x) => Math.round(x * 100) / 100;
    const summary = {};
    let anyRealPenetration = false;
    for (const [reg, gaps] of Object.entries(regions)) {
      const contactClass = classOf(reg);
      if (!gaps.length) {
        summary[reg] = { contactClass, vertCount: 0, minGapMm: null, p05GapMm: null, penetratingVerts: 0, status: contactClass === "allowed_dangling" ? "allowed_dangling" : "clear" };
        continue;
      }
      gaps.sort((a, b) => a - b);
      const minGap = gaps[0];
      const p05 = gaps[Math.min(gaps.length - 1, Math.floor(gaps.length * 0.05))];
      // Soft mattress/canvas allows up to -26mm realistic cushion depression; rigid wood allows -12mm cloth compress
      const penThreshMm = (desc.supportMaterial === "fabric_mattress" || desc.supportMaterial === "canvas_lounger") ? -26 : -12;
      const penVerts = gaps.filter((g) => g < penThreshMm).length;
      let status;
      if (contactClass === "allowed_dangling" && minGap >= -12) {
        status = "allowed_dangling";
      } else if (p05 < penThreshMm) {
        status = "penetrating";
        anyRealPenetration = true;
      } else if (minGap <= 10) {
        status = "contact";
      } else {
        status = "clear";
      }
      summary[reg] = {
        contactClass,
        vertCount: gaps.length,
        minGapMm: r2(minGap),
        p05GapMm: r2(p05),
        penetratingVerts: penVerts,
        status,
      };
    }

    return {
      furnitureId: desc.id,
      contactClassSpec: desc.contactClassSpec || null,
      anyRealPenetration,
      regions: summary,
    };
  }

  function solve(desc, phaseState = null) {
    if (!captureRestPose()) return null;
    const boy = getBoy();
    const bones = getBones();
    if (!boy || !bones?.Pelvis) return null;

    resetBonesToRest();

    const yaw = phaseState?.yawOverride ?? desc.seatYaw;
    const fx = Math.sin(yaw);
    const fz = Math.cos(yaw);
    const rx = Math.cos(yaw);
    const rz = -Math.sin(yaw); // boy local +X is LEFT in this rig? Let's verify:
    // From rig_skin_measurements.json: ThighL is at +0.0837 X, ThighR is at -0.0833 X!
    // When boy faces +Z (yaw=0): boy local +X = (+1, 0, 0) = boy's LEFT!
    // Rotating local (lx, 0, lz) by yaw around +Y gives:
    // worldX = lx * cos(yaw) + lz * sin(yaw)
    // worldZ = -lx * sin(yaw) + lz * cos(yaw)
    const lxX = Math.cos(yaw);
    const lxZ = -Math.sin(yaw);

    const toWorld = (out, lx, y, lz) => {
      out.set(
        desc.seatCenter.x + lxX * lx + fx * lz,
        y,
        desc.seatCenter.z + lxZ * lx + fz * lz
      );
      return out;
    };

    const restTime = phaseState?.restTime ?? 0;
    const fid = restTime > 0 ? fidgets.sample(restTime) : {
      breath: 0, headYaw: 0, headPitch: 0, headRoll: 0,
      postureShift: 0, footShiftLZ: 0, footShiftRZ: 0, handShiftL: 0, handShiftR: 0,
    };

    // 1. Canonical seated pelvis & foot anchors from SINGLE SOURCE OF TRUTH
    const canonical = computeCanonicalTarget(desc);
    const pelvisLocalZ = canonical.pelvisLocalZ;
    const pelvisTarget = phaseState?.pelvisWorldPos
      ? phaseState.pelvisWorldPos.clone()
      : canonical.pelvisSeated.clone();

    // Place boyRoot directly under pelvisTarget XZ at groundY, and set Pelvis local position
    // so Pelvis joint lands at EXACT pelvisTarget world position (never raw root translation hack!).
    const gndUnderBoy = desc.groundYFn(pelvisTarget.x, pelvisTarget.z);
    boy.position.set(pelvisTarget.x, gndUnderBoy, pelvisTarget.z);
    boy.rotation.set(0, yaw, 0);
    boy.updateMatrixWorld(true);

    // Convert pelvisTarget into Pelvis.parent local space
    const pelvisParentInv = bones.Pelvis.parent.matrixWorld.clone().invert();
    _v0.copy(pelvisTarget).applyMatrix4(pelvisParentInv);
    bones.Pelvis.position.copy(_v0);

    // 2. Natural Seated Spine & Upper Body Curve (Section 3.5)
    // ZERO exaggerated chest-thrust or stiff backward arch!
    // Positive rotation.x on Pelvis/Spine/Chest tilts torso FORWARD; negative tilts BACKWARD.
    let pelvisPitch, spinePitch, chestPitch, neckPitch, headPitchBase;
    if (phaseState && typeof phaseState.torsoLeanRad === "number") {
      const lean = phaseState.torsoLeanRad;
      // Natural forward hinge at pelvis/lower spine + relaxed thoracic curve
      pelvisPitch = lean * 0.45;
      spinePitch = lean * 0.35 + 0.04;
      chestPitch = lean * 0.20 + 0.04;
      neckPitch = -lean * 0.35;
      headPitchBase = -lean * 0.25;
    } else if (desc.handStyle === "chair_table" && desc.tableSurface) {
      // Engaged writing-table posture: upright back lightly supported, gentle gaze toward open journal & mug
      pelvisPitch = 0.01;
      spinePitch = 0.04 + fid.postureShift * 0.4;
      chestPitch = 0.05 + fid.breath;
      neckPitch = -0.04;
      headPitchBase = 0.09;
    } else if (desc.hasBackrest && !desc.childForwardSit && (pelvisLocalZ - desc.backrestZ < 0.16)) {
      // Relaxed, cozy backrest lean: subtle pelvic tilt + soft lumbar/thoracic curve
      // Total upper-back recline matches backrestAngleRad (~8-11 deg), NOT 27 deg!
      // Slight positive chest curve (+0.07) prevents ANY stiff chest-thrust / belly-out!
      const backRecline = clamp(desc.backrestAngleRad + 0.04, 0.08, 0.26) + fid.postureShift;
      pelvisPitch = -backRecline * 0.65;          // relaxed seated pelvic settle into backrest
      spinePitch = -backRecline * 0.60;           // lower/mid back rests cleanly on backrest
      chestPitch = +0.03 + fid.breath;            // gentle natural thoracic curve (NO chest thrust!)
      neckPitch = backRecline * 0.70;             // relaxed neck balancing head toward sea
      headPitchBase = 0.04;                       // comfortable gaze toward ocean
    } else if (desc.handStyle === "campfire_warm") {
      // Backless campfire log: cozy slight forward lean toward the warm fire, self-balanced!
      pelvisPitch = 0.06;
      spinePitch = 0.10 + fid.postureShift * 0.5;
      chestPitch = 0.08 + fid.breath;
      neckPitch = -0.10;
      headPitchBase = -0.04;
    } else {
      // Backless bed edge / stool: natural upright self-balanced seated curve (CoM over buttocks!)
      pelvisPitch = 0.02;
      spinePitch = 0.04 + fid.postureShift * 0.5;
      chestPitch = 0.05 + fid.breath;
      neckPitch = -0.04;
      headPitchBase = 0.02;
    }

    // Apply clean seated spine rotations
    const applyLocalEulerDelta = (bone, dx, dy, dz) => {
      if (!bone) return;
      _euler.set(dx, dy, dz, "XYZ");
      _q0.setFromEuler(_euler);
      bone.quaternion.multiply(_q0);
    };

    applyLocalEulerDelta(bones.Pelvis, pelvisPitch, 0, 0);
    applyLocalEulerDelta(bones.Spine, spinePitch, desc.hasBackrest ? 0.03 : 0, 0.01);
    applyLocalEulerDelta(bones.Chest, chestPitch, 0, 0);
    const baseGazeYaw = desc.id === "bench" ? 0.11 : 0;
    const baseGazeRoll = desc.id === "bench" ? -0.035 : 0;
    applyLocalEulerDelta(bones.Neck, neckPitch, (baseGazeYaw + fid.headYaw) * 0.35, (baseGazeRoll + fid.headRoll) * 0.4);
    applyLocalEulerDelta(bones.Head, headPitchBase + fid.headPitch, (baseGazeYaw + fid.headYaw) * 0.65, (baseGazeRoll + fid.headRoll) * 0.6);
    boy.updateMatrixWorld(true);

    // 3. Independent 2-Bone Leg IK (Hip-Knee-Ankle) + Flat Grounded Sandals (Section 3.2-3.4)
    // Compute natural seated foot sole targets on actual ground (85% anthropometrics):
    // Thigh = 0.1382 m, Shin = 0.1298 m, Ankle height = 0.0826 m.
    // For 85-102 deg natural relaxed knees with subtle L/R asymmetry:
    const defaultFootLocalZL = pelvisLocalZ + canonical.footAdvanceL + fid.footShiftLZ;
    const defaultFootLocalZR = pelvisLocalZ + canonical.footAdvanceR + fid.footShiftRZ;
    const footXL = canonical.footXL;
    const footXR = canonical.footXR;

    const SOLE_GROUND_MARGIN_M = 0.018;
    const soleTargetL = phaseState?.footTargetL
      ? phaseState.footTargetL.clone()
      : (() => {
          const p = toWorld(new THREE.Vector3(), footXL, 0, defaultFootLocalZL);
          p.y = desc.groundYFn(p.x, p.z);
          return p;
        })();
    soleTargetL.y = Math.max(soleTargetL.y, desc.groundYFn(soleTargetL.x, soleTargetL.z) + SOLE_GROUND_MARGIN_M);

    const soleTargetR = phaseState?.footTargetR
      ? phaseState.footTargetR.clone()
      : (() => {
          const p = toWorld(new THREE.Vector3(), footXR, 0, defaultFootLocalZR);
          p.y = desc.groundYFn(p.x, p.z);
          return p;
        })();
    soleTargetR.y = Math.max(soleTargetR.y, desc.groundYFn(soleTargetR.x, soleTargetR.z) + SOLE_GROUND_MARGIN_M);

    // Check if seat is genuinely too high for feet to reach ground without stretching legs
    // (Section 3.4: for truly elevated seats, let lower legs hang naturally under gravity!)
    bones.ThighL.getWorldPosition(_v0);
    bones.ThighR.getWorldPosition(_v1);
    const maxLegReach = (restLengths["ThighL-ShinL"] || BOY_ANTHROPOMETRICS.thighLengthM) + (restLengths["ShinL-FootL"] || BOY_ANTHROPOMETRICS.shinLengthM) - 0.004;

    const ankleTargetL = soleTargetL.clone();
    ankleTargetL.y += SKIN_OFFSETS.soleBelowFootM;
    const ankleTargetR = soleTargetR.clone();
    ankleTargetR.y += SKIN_OFFSETS.soleBelowFootM;

    let feetDangling = false;
    let distL = _v0.distanceTo(ankleTargetL);
    let distR = _v1.distanceTo(ankleTargetR);
    const allowDangle = phaseState?.allowDangle !== undefined
      ? Boolean(phaseState.allowDangle)
      : (!desc.feetMustGround && !phaseState?.pelvisWorldPos);

    const forceDangle = Boolean(phaseState?.forceDangle) || (!desc.feetMustGround && !phaseState?.footTargetL && (distL > maxLegReach || distR > maxLegReach));
    if (forceDangle || ((distL > maxLegReach || distR > maxLegReach) && allowDangle)) {
      // Scheme C Child High-Seat Dangling: shins hang naturally downward/slightly-back under gravity,
      // with subtle natural L/R asymmetry and gentle idle sway — NEVER stiff forward-sticking legs!
      feetDangling = true;
      const shinLen = restLengths["ShinL-FootL"] || BOY_ANTHROPOMETRICS.shinLengthM;
      const thighLen = restLengths["ThighL-ShinL"] || BOY_ANTHROPOMETRICS.thighLengthM;
      const swayL = (fid.footShiftLZ || 0) * 0.55;
      const swayR = (fid.footShiftRZ || 0) * 0.55;
      // Knee sits cleanly past seat front edge; shins hang naturally straight down / slightly forward (+2..5 deg),
      // NEVER tucked backward into the seat front plank or chair crossbar!
      const fwdL = thighLen * 0.98 + shinLen * 0.06 + swayL;
      const fwdR = thighLen * 0.95 + shinLen * 0.03 + swayR;
      const dropL = shinLen * 0.995 + thighLen * 0.06;
      const dropR = shinLen * 0.990 + thighLen * 0.06;
      ankleTargetL.set(
        _v0.x + fx * fwdL + lxX * 0.016,
        _v0.y - dropL,
        _v0.z + fz * fwdL + lxZ * 0.016
      );
      ankleTargetR.set(
        _v1.x + fx * fwdR - lxX * 0.016,
        _v1.y - dropR,
        _v1.z + fz * fwdR - lxZ * 0.016
      );
    } else if (distL > maxLegReach || distR > maxLegReach) {
      // Standing or grounded transition: NEVER snap to dangling pose!
      // Lower pelvis gently along -Y so both feet stay 100% planted on ground with zero hover/snap.
      const excess = Math.max(distL, distR) - maxLegReach + 0.004;
      boy.position.y -= excess;
      boy.updateMatrixWorld(true);
      bones.ThighL.getWorldPosition(_v0);
      bones.ThighR.getWorldPosition(_v1);
    }

    // Knee pole vectors point forward + slightly outward (natural relaxed seated knees!)
    const poleL = new THREE.Vector3(fx + lxX * 0.14, 0.15, fz + lxZ * 0.14).normalize();
    const poleR = new THREE.Vector3(fx - lxX * 0.12, 0.15, fz - lxZ * 0.12).normalize();

    const ikL = solveLegTwoBoneIK(bones.ThighL, bones.ShinL, bones.FootL, ankleTargetL, poleL, boy);
    const ikR = solveLegTwoBoneIK(bones.ThighR, bones.ShinR, bones.FootR, ankleTargetR, poleR, boy);

    // Grounded sloped-terrain safety guard (e.g. campfire beach slope): if FootL/R sits below sloped sand, lift root cleanly
    if (!feetDangling && !phaseState?.forceDangle) {
      boy.updateMatrixWorld(true);
      const flW = new THREE.Vector3();
      const frW = new THREE.Vector3();
      bones.FootL.getWorldPosition(flW);
      bones.FootR.getWorldPosition(frW);
      let maxFootDef = 0;
      for (const fw of [flW, frW]) {
        const gMax = Math.max(
          desc.groundYFn(fw.x, fw.z),
          desc.groundYFn(fw.x + fx * 0.11, fw.z + fz * 0.11),
          desc.groundYFn(fw.x - fx * 0.08, fw.z - fz * 0.08),
          desc.groundYFn(fw.x + lxX * 0.06, fw.z + lxZ * 0.06),
          desc.groundYFn(fw.x - lxX * 0.06, fw.z - lxZ * 0.06)
        );
        const soleEstY = fw.y - SKIN_OFFSETS.soleBelowFootM - 0.048;
        if (gMax + 0.012 - soleEstY > maxFootDef) {
          maxFootDef = gMax + 0.012 - soleEstY;
        }
      }
      if (maxFootDef > 0.001) {
        boy.position.y += maxFootDef;
        boy.updateMatrixWorld(true);
      }
    }

    // Align sandals flat on ground (only pitch toes down when genuinely high above floor; never sink into floorboards!)
    const gndL = desc.groundYFn(ankleTargetL.x, ankleTargetL.z);
    const gndR = desc.groundYFn(ankleTargetR.x, ankleTargetR.z);
    const highDangleL = feetDangling && (ankleTargetL.y - SKIN_OFFSETS.soleBelowFootM > gndL + 0.045);
    const highDangleR = feetDangling && (ankleTargetR.y - SKIN_OFFSETS.soleBelowFootM > gndR + 0.045);
    const footPitchL = highDangleL ? 0.24 : (phaseState?.footPitchL ?? 0);
    const footPitchR = highDangleR ? 0.27 : (phaseState?.footPitchR ?? 0);
    alignFootToGround(bones.FootL, "L", yaw + 0.10, footPitchL);
    alignFootToGround(bones.FootR, "R", yaw - 0.09, footPitchR);

    // 4. Independent 2-Bone Arm IK (Shoulder-Elbow-Wrist) (Section 3.6)
    // Read actual solved thigh midpoints so hands land EXACTLY on the real thigh top / bench seat!
    boy.updateMatrixWorld(true);
    const hipLPos = new THREE.Vector3();
    const hipRPos = new THREE.Vector3();
    const kneeLPos = new THREE.Vector3();
    const kneeRPos = new THREE.Vector3();
    bones.ThighL.getWorldPosition(hipLPos);
    bones.ThighR.getWorldPosition(hipRPos);
    bones.ShinL.getWorldPosition(kneeLPos);
    bones.ShinR.getWorldPosition(kneeRPos);

    const midThighL = new THREE.Vector3().lerpVectors(hipLPos, kneeLPos, 0.62);
    const midThighR = new THREE.Vector3().lerpVectors(hipRPos, kneeRPos, 0.62);

    // Hand targets (palm center world position + surface normal)
    let palmTargetL, palmTargetR, handSurfaceL, handSurfaceR;
    const style = desc.handStyle || "bench_cozy";

    if (style === "bench_cozy") {
      // Relaxed seaside bench rest: palms settle naturally on mid-thighs with relaxed downward elbows
      const ptL = new THREE.Vector3().lerpVectors(hipLPos, kneeLPos, 0.68);
      ptL.x += lxX * 0.056 * F + fx * fid.handShiftL;
      ptL.z += lxZ * 0.056 * F + fz * fid.handShiftL;
      const surfYL = ptL.y + 0.064 * F;
      palmTargetL = ptL.clone();
      palmTargetL.y = surfYL + SKIN_OFFSETS.palmThicknessM;
      handSurfaceL = { y: surfYL, label: "thighL" };

      const ptR = new THREE.Vector3().lerpVectors(hipRPos, kneeRPos, 0.68);
      ptR.x += -lxX * 0.056 * F + fx * fid.handShiftR;
      ptR.z += -lxZ * 0.056 * F + fz * fid.handShiftR;
      const surfYR = ptR.y + 0.064 * F;
      palmTargetR = ptR.clone();
      palmTargetR.y = surfYR + SKIN_OFFSETS.palmThicknessM;
      handSurfaceR = { y: surfYR, label: "thighR" };
    } else if (style === "chair_table" && desc.tableSurface) {
      // Writing table: forearms & palms rest cleanly ON TOP of the tabletop (palm + forearm radius clearance)
      const tTop = desc.tableSurface.topY;
      const tEdgeZ = desc.tableSurface.nearEdgeZ;
      const DESK_CLEARANCE_M = 0.034;
      const shL = new THREE.Vector3();
      const shR = new THREE.Vector3();
      bones.UpperArmL.getWorldPosition(shL);
      bones.UpperArmR.getWorldPosition(shR);
      // Left palm rests cleanly on tabletop toward the ceramic mug / left side of journal
      palmTargetL = new THREE.Vector3(
        shL.x - lxX * 0.01 + fx * fid.handShiftL,
        tTop + SKIN_OFFSETS.palmThicknessM + DESK_CLEARANCE_M,
        tEdgeZ + fz * 0.085 + fz * fid.handShiftL
      );
      handSurfaceL = { y: tTop, label: "tabletop" };
      // Right palm rests cleanly on tabletop near the open journal
      palmTargetR = new THREE.Vector3(
        shR.x + lxX * 0.02 + fx * fid.handShiftR,
        tTop + SKIN_OFFSETS.palmThicknessM + DESK_CLEARANCE_M,
        tEdgeZ + fz * 0.105 + fz * fid.handShiftR
      );
      handSurfaceR = { y: tTop, label: "tabletop" };
    } else if (style === "campfire_warm") {
      // Campfire log: hands resting comfortably forward on knees/thighs facing the fire
      const ptL = new THREE.Vector3().lerpVectors(hipLPos, kneeLPos, 0.72);
      const surfYL = ptL.y + 0.055 * F;
      palmTargetL = ptL.clone();
      palmTargetL.y = surfYL + SKIN_OFFSETS.palmThicknessM;
      palmTargetL.x += lxX * 0.056 + fx * fid.handShiftL;
      palmTargetL.z += lxZ * 0.056 + fz * fid.handShiftL;
      handSurfaceL = { y: surfYL, label: "thighL" };

      const ptR = new THREE.Vector3().lerpVectors(hipRPos, kneeRPos, 0.70);
      const surfYR = ptR.y + 0.055 * F;
      palmTargetR = ptR.clone();
      palmTargetR.y = surfYR + SKIN_OFFSETS.palmThicknessM;
      palmTargetR.x += -lxX * 0.056 + fx * fid.handShiftR;
      palmTargetR.z += -lxZ * 0.056 + fz * fid.handShiftR;
      handSurfaceR = { y: surfYR, label: "thighR" };
    } else {
      // Bed edge / lounger sit transition: both hands resting naturally on thighs/lap (within real arm reach, <= 2mm error!)
      const ptL = new THREE.Vector3().lerpVectors(hipLPos, kneeLPos, 0.58);
      const surfYL = ptL.y + 0.066 * F;
      palmTargetL = ptL.clone();
      palmTargetL.y = surfYL + SKIN_OFFSETS.palmThicknessM;
      palmTargetL.x += lxX * 0.062 + fx * fid.handShiftL;
      palmTargetL.z += lxZ * 0.062 + fz * fid.handShiftL;
      handSurfaceL = { y: surfYL, label: "thighL" };

      const ptR = new THREE.Vector3().lerpVectors(hipRPos, kneeRPos, 0.58);
      const surfYR = ptR.y + 0.066 * F;
      palmTargetR = ptR.clone();
      palmTargetR.y = surfYR + SKIN_OFFSETS.palmThicknessM;
      palmTargetR.x += -lxX * 0.062 + fx * fid.handShiftR;
      palmTargetR.z += -lxZ * 0.062 + fz * fid.handShiftR;
      handSurfaceR = { y: surfYR, label: "thighR" };
    }

    // Support explicit hand-brace targets during child climb-up & slide-off transitions!
    if (phaseState?.handBraceTargets) {
      palmTargetL = phaseState.handBraceTargets.L.clone();
      palmTargetR = phaseState.handBraceTargets.R.clone();
      handSurfaceL = { y: palmTargetL.y - SKIN_OFFSETS.palmThicknessM, label: "seat_edge_brace" };
      handSurfaceR = { y: palmTargetR.y - SKIN_OFFSETS.palmThicknessM, label: "seat_edge_brace" };
    }

    // Convert palm target to wrist (Hand joint) target by stepping slightly back & up along forearm approach
    const handBlend = phaseState?.handBlend ?? 1.0;
    const shoulderL = new THREE.Vector3();
    const shoulderR = new THREE.Vector3();
    bones.UpperArmL.getWorldPosition(shoulderL);
    bones.UpperArmR.getWorldPosition(shoulderR);

    // Relaxed standing/transition hand positions (scaled by BOY_SCALE_FACTOR)
    const relaxWristL = shoulderL.clone().add(new THREE.Vector3(lxX * 0.135 * F + fx * 0.04 * F, -0.23 * F, lxZ * 0.135 * F + fz * 0.04 * F));
    const relaxWristR = shoulderR.clone().add(new THREE.Vector3(-lxX * 0.135 * F + fx * 0.04 * F, -0.23 * F, -lxZ * 0.135 * F + fz * 0.04 * F));

    const isTableHands = style === "chair_table" && Boolean(desc.tableSurface) && !phaseState?.handBraceTargets;
    const wristLiftY = (isTableHands ? 0.020 : 0.010) * F;
    const wristBack = (isTableHands ? 0.048 : 0.044) * F;
    const wristSeatedL = palmTargetL.clone().add(new THREE.Vector3(lxX * 0.010 * F - fx * wristBack, wristLiftY, lxZ * 0.010 * F - fz * wristBack));
    const wristSeatedR = palmTargetR.clone().add(new THREE.Vector3(-lxX * 0.010 * F - fx * wristBack, wristLiftY, -lxZ * 0.010 * F - fz * wristBack));

    // Clamp wrist targets within 94% of real anatomical arm reach so arms NEVER overstretch!
    const maxArmReach = ((restLengths["UpperArmL-ForearmL"] || BOY_ANTHROPOMETRICS.upperArmLengthM) + (restLengths["ForearmL-HandL"] || BOY_ANTHROPOMETRICS.forearmLengthM)) * 0.94;
    const clampReach = (sh, tgt) => {
      const d = sh.distanceTo(tgt);
      if (d > maxArmReach && d > 1e-5) {
        tgt.copy(sh).addScaledVector(tgt.clone().sub(sh), maxArmReach / d);
      }
      return tgt;
    };
    clampReach(shoulderL, wristSeatedL);
    clampReach(shoulderR, wristSeatedR);

    const wristTargetL = new THREE.Vector3().lerpVectors(relaxWristL, wristSeatedL, smoothstep(handBlend));
    const wristTargetR = new THREE.Vector3().lerpVectors(relaxWristR, wristSeatedR, smoothstep(handBlend));

    // Desk-slab clearance guard: never sweep wrists/forearms vertically through the wooden tabletop during enter/exit transitions
    if (desc.tableSurface) {
      const tTop = desc.tableSurface.topY;
      const tBot = tTop - 0.095;
      const safeTop = tTop + 0.052;
      const nearEdge = desc.tableSurface.nearEdgeZ;
      for (const wt of [wristTargetL, wristTargetR]) {
        const overDeskDepth = (wt.z - nearEdge) * fz + (wt.x - desc.seatCenter.x) * fx;
        if (wt.y < safeTop && wt.y > tBot - 0.06) {
          if (handBlend >= 0.30 && !phaseState?.handBraceTargets) {
            wt.y = safeTop;
          } else if (overDeskDepth > -0.10) {
            wt.x -= fx * (overDeskDepth + 0.12);
            wt.z -= fz * (overDeskDepth + 0.12);
            if (wt.y > tBot - 0.04) wt.y = tBot - 0.05;
          }
        }
      }
      clampReach(shoulderL, wristTargetL);
      clampReach(shoulderR, wristTargetR);
    }

    // Natural outward + slightly backward + downward elbow poles (raised slightly for tabletop rest)
    const elbowDropY = isTableHands ? 0.04 : -0.35;
    const elbowBack = 0.32;
    const elbowPoleL = new THREE.Vector3(lxX * 0.85 - fx * elbowBack, elbowDropY, lxZ * 0.85 - fz * elbowBack).normalize();
    const elbowPoleR = new THREE.Vector3(-lxX * 0.85 - fx * elbowBack, elbowDropY, -lxZ * 0.85 - fz * elbowBack).normalize();

    solveArmTwoBoneIK(bones.UpperArmL, bones.ForearmL, bones.HandL, wristTargetL, elbowPoleL, restQ.UpperArmL, restQ.ForearmL, boy);
    solveArmTwoBoneIK(bones.UpperArmR, bones.ForearmR, bones.HandR, wristTargetR, elbowPoleR, restQ.UpperArmR, restQ.ForearmR, boy);

    alignHandToSurface(bones.HandL, bones.ForearmL, "L", _up, yaw - 0.12);
    alignHandToSurface(bones.HandR, bones.ForearmR, "R", _up, yaw + 0.15);

    boy.updateMatrixWorld(true);

    // 5. Evaluate All 10 Contact Zones + Joint Angles + Zero-Stretch Verification
    lastDiagnostics = evaluateDiagnostics(desc, bones, {
      yaw, fx, fz, lxX, lxZ,
      ikL, ikR,
      feetDangling,
      handSurfaceL, handSurfaceR,
      palmTargetL, palmTargetR,
    });

    if (debugVisible) {
      updateDebugVisuals(desc, bones, lastDiagnostics);
    }

    return lastDiagnostics;
  }

  function evaluateDiagnostics(desc, bones, ctx) {
    const { yaw, fx, fz, lxX, lxZ, ikL, ikR, feetDangling, handSurfaceL, handSurfaceR } = ctx;
    const req = new Set(desc.requiredContacts || []);

    const wp = (name) => {
      const v = new THREE.Vector3();
      bones[name].getWorldPosition(v);
      return v;
    };

    const pelvisP = wp("Pelvis");
    const spineP = wp("Spine");
    const chestP = wp("Chest");
    const thighLP = wp("ThighL");
    const thighRP = wp("ThighR");
    const shinLP = wp("ShinL");
    const shinRP = wp("ShinR");
    const footLP = wp("FootL");
    const footRP = wp("FootR");
    const handLP = wp("HandL");
    const handRP = wp("HandR");

    // Helper: signed local Z relative to seatCenter
    const localZOf = (p) => (p.x - desc.seatCenter.x) * fx + (p.z - desc.seatCenter.z) * fz;

    // 1 & 2: Left & Right Buttocks underside vs seatTopY
    const buttockLP = pelvisP.clone().add(new THREE.Vector3(lxX * SKIN_OFFSETS.buttockHalfSpanX, -SKIN_OFFSETS.buttockBelowPelvisM, lxZ * SKIN_OFFSETS.buttockHalfSpanX));
    const buttockRP = pelvisP.clone().add(new THREE.Vector3(-lxX * SKIN_OFFSETS.buttockHalfSpanX, -SKIN_OFFSETS.buttockBelowPelvisM, -lxZ * SKIN_OFFSETS.buttockHalfSpanX));

    // 3 & 4: Left & Right Thigh underside vs seatTopY
    const midThighLP = new THREE.Vector3().lerpVectors(thighLP, shinLP, 0.5);
    const midThighRP = new THREE.Vector3().lerpVectors(thighRP, shinRP, 0.5);
    const thighUnderLP = midThighLP.clone(); thighUnderLP.y -= SKIN_OFFSETS.thighUndersideR;
    const thighUnderRP = midThighRP.clone(); thighUnderRP.y -= SKIN_OFFSETS.thighUndersideR;

    // 5 & 6: Left & Right Foot sole vs groundY
    const soleLP = footLP.clone(); soleLP.y -= SKIN_OFFSETS.soleBelowFootM;
    const soleRP = footRP.clone(); soleRP.y -= SKIN_OFFSETS.soleBelowFootM;
    const gndL = desc.groundYFn(soleLP.x, soleLP.z);
    const gndR = desc.groundYFn(soleRP.x, soleRP.z);

    // 7 & 8: Lower back & Upper back vs backrest plane (if present)
    const lowerBackP = spineP.clone().add(new THREE.Vector3(-fx * SKIN_OFFSETS.lowerBackRearM, 0, -fz * SKIN_OFFSETS.lowerBackRearM));
    const upperBackP = chestP.clone().add(new THREE.Vector3(-fx * SKIN_OFFSETS.upperBackRearM, 0, -fz * SKIN_OFFSETS.upperBackRearM));

    const backFaceZAtY = (y) => {
      const dy = Math.max(0, y - desc.seatTopY);
      return desc.backrestZ - Math.tan(desc.backrestAngleRad || 0) * dy;
    };
    const lowerBackErrM = desc.hasBackrest ? (localZOf(lowerBackP) - backFaceZAtY(lowerBackP.y)) : 0;
    const upperBackErrM = desc.hasBackrest ? (localZOf(upperBackP) - backFaceZAtY(upperBackP.y)) : 0;

    // 9 & 10: Left & Right Palm underside vs contact surface
    const palmDirL = new THREE.Vector3(0, 1, 0).applyQuaternion(bones.HandL.getWorldQuaternion(new THREE.Quaternion()));
    const palmDirR = new THREE.Vector3(0, 1, 0).applyQuaternion(bones.HandR.getWorldQuaternion(new THREE.Quaternion()));
    const palmLP = handLP.clone().addScaledVector(palmDirL, SKIN_OFFSETS.palmAlongHandM);
    palmLP.y -= SKIN_OFFSETS.palmThicknessM;
    const palmRP = handRP.clone().addScaledVector(palmDirR, SKIN_OFFSETS.palmAlongHandM);
    palmRP.y -= SKIN_OFFSETS.palmThicknessM;

    const r2 = (n) => Math.round(n * 100) / 100;
    const contacts = {
      buttockL: { pos: buttockLP.toArray(), errorMm: r2((buttockLP.y - desc.seatTopY) * 1000), required: req.has("buttockL") },
      buttockR: { pos: buttockRP.toArray(), errorMm: r2((buttockRP.y - desc.seatTopY) * 1000), required: req.has("buttockR") },
      thighL:   { pos: thighUnderLP.toArray(), errorMm: r2((thighUnderLP.y - desc.seatTopY) * 1000), required: req.has("thighL") },
      thighR:   { pos: thighUnderRP.toArray(), errorMm: r2((thighUnderRP.y - desc.seatTopY) * 1000), required: req.has("thighR") },
      footL:    { pos: soleLP.toArray(), errorMm: r2((soleLP.y - gndL) * 1000), required: req.has("footL") && !feetDangling },
      footR:    { pos: soleRP.toArray(), errorMm: r2((soleRP.y - gndR) * 1000), required: req.has("footR") && !feetDangling },
      lowerBack:{ pos: lowerBackP.toArray(), errorMm: desc.hasBackrest ? r2(lowerBackErrM * 1000) : null, required: req.has("lowerBack") && desc.hasBackrest },
      upperBack:{ pos: upperBackP.toArray(), errorMm: desc.hasBackrest ? r2(upperBackErrM * 1000) : null, required: req.has("upperBack") && desc.hasBackrest },
      handL:    { pos: palmLP.toArray(), errorMm: r2((palmLP.y - handSurfaceL.y) * 1000), required: req.has("handL"), surface: handSurfaceL.label },
      handR:    { pos: palmRP.toArray(), errorMm: r2((palmRP.y - handSurfaceR.y) * 1000), required: req.has("handR"), surface: handSurfaceR.label },
    };

    // Anatomical hip flexion angles (angle between torso-down vector and thigh vector; 90 deg = horizontal thigh)
    const torsoUp = new THREE.Vector3().subVectors(chestP, pelvisP).normalize();
    const torsoDown = torsoUp.clone().negate();
    const thighDirL = new THREE.Vector3().subVectors(shinLP, thighLP).normalize();
    const thighDirR = new THREE.Vector3().subVectors(shinRP, thighRP).normalize();
    const hipFlexDegL = r2(THREE.MathUtils.radToDeg(Math.acos(clamp(torsoDown.dot(thighDirL), -1, 1))));
    const hipFlexDegR = r2(THREE.MathUtils.radToDeg(Math.acos(clamp(torsoDown.dot(thighDirR), -1, 1))));

    // Anatomical ankle angle (angle between shin-down vector and foot-forward vector; ~90 deg = neutral flat sole)
    const shinDirL = new THREE.Vector3().subVectors(footLP, shinLP).normalize();
    const shinDirR = new THREE.Vector3().subVectors(footRP, shinRP).normalize();
    const footFwd = new THREE.Vector3(fx, 0, fz).normalize();
    const ankleFlexDegL = r2(THREE.MathUtils.radToDeg(Math.acos(clamp(shinDirL.dot(footFwd), -1, 1))));
    const ankleFlexDegR = r2(THREE.MathUtils.radToDeg(Math.acos(clamp(shinDirR.dot(footFwd), -1, 1))));

    // Verify ZERO bone stretch across all 12 bone segments
    let maxStretchMm = 0;
    for (const [pair, restLen] of Object.entries(restLengths)) {
      const [a, b] = pair.split("-");
      const pa = wp(a);
      const pb = wp(b);
      const diffMm = Math.abs(pa.distanceTo(pb) - restLen) * 1000;
      if (diffMm > maxStretchMm) maxStretchMm = diffMm;
    }

    return {
      furnitureId: desc.id,
      contacts,
      pelvisWorldPos: pelvisP.toArray(),
      angles: {
        hipFlexDegL,
        hipFlexDegR,
        kneeFlexDegL: r2(ikL.kneeFlexDeg),
        kneeFlexDegR: r2(ikR.kneeFlexDeg),
        ankleFlexDegL,
        ankleFlexDegR,
      },
      feetDangling,
      feetMode: feetDangling ? "dangling" : "grounded",
      danglingClearanceMm: {
        L: r2((soleLP.y - gndL) * 1000),
        R: r2((soleRP.y - gndR) * 1000),
      },
      shinAngleFromVerticalDeg: {
        L: r2(THREE.MathUtils.radToDeg(Math.acos(clamp(shinDirL.dot(new THREE.Vector3(0, -1, 0)), -1, 1)))),
        R: r2(THREE.MathUtils.radToDeg(Math.acos(clamp(shinDirR.dot(new THREE.Vector3(0, -1, 0)), -1, 1)))),
      },
      maxBoneStretchMm: r2(maxStretchMm),
    };
  }

  function ensureDebugGroup() {
    if (debugGroup) return debugGroup;
    debugGroup = new THREE.Group();
    debugGroup.name = "sit_solver_debug";
    debugGroup.renderOrder = 999;
    scene.add(debugGroup);
    return debugGroup;
  }

  function clearDebugGroup() {
    if (!debugGroup) return;
    while (debugGroup.children.length) {
      const c = debugGroup.children[0];
      debugGroup.remove(c);
      c.geometry?.dispose?.();
      c.material?.dispose?.();
    }
  }

  function updateDebugVisuals(desc, bones, diag) {
    const g = ensureDebugGroup();
    clearDebugGroup();
    g.visible = debugVisible;
    if (!debugVisible || !diag) return;

    const lineMat = new THREE.LineBasicMaterial({ color: 0x00ffff, depthTest: false });
    const bonePairs = [
      ["Pelvis", "Spine"], ["Spine", "Chest"], ["Chest", "Neck"], ["Neck", "Head"],
      ["Pelvis", "ThighL"], ["ThighL", "ShinL"], ["ShinL", "FootL"],
      ["Pelvis", "ThighR"], ["ThighR", "ShinR"], ["ShinR", "FootR"],
      ["Chest", "UpperArmL"], ["UpperArmL", "ForearmL"], ["ForearmL", "HandL"],
      ["Chest", "UpperArmR"], ["UpperArmR", "ForearmR"], ["ForearmR", "HandR"],
    ];
    const pts = [];
    for (const [a, b] of bonePairs) {
      if (!bones[a] || !bones[b]) continue;
      const pa = new THREE.Vector3(); bones[a].getWorldPosition(pa);
      const pb = new THREE.Vector3(); bones[b].getWorldPosition(pb);
      pts.push(pa, pb);
    }
    const skelLine = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat);
    skelLine.renderOrder = 1000;
    g.add(skelLine);

    // Joint spheres
    const jointGeo = new THREE.SphereGeometry(0.016, 8, 8);
    const jointMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, depthTest: false });
    for (const b of Object.values(bones)) {
      if (!b) continue;
      const m = new THREE.Mesh(jointGeo, jointMat);
      b.getWorldPosition(m.position);
      m.renderOrder = 1001;
      g.add(m);
    }

    // 10 contact point markers (green <=5mm, yellow <=15mm, red >15mm, gray optional)
    const cGeo = new THREE.SphereGeometry(0.022, 10, 10);
    for (const c of Object.values(diag.contacts)) {
      const err = c.errorMm == null ? 0 : Math.abs(c.errorMm);
      const color = !c.required ? 0x999999 : err <= 5.5 ? 0x22ff55 : err <= 15 ? 0xffcc00 : 0xff3333;
      const m = new THREE.Mesh(cGeo, new THREE.MeshBasicMaterial({ color, depthTest: false }));
      m.position.fromArray(c.pos);
      m.renderOrder = 1002;
      g.add(m);
    }

    // Seat surface proxy wireframe
    const seatGeo = new THREE.PlaneGeometry(desc.seatWidth || 0.8, desc.seatDepth || 0.24);
    const seatMesh = new THREE.Mesh(
      seatGeo,
      new THREE.MeshBasicMaterial({ color: 0xffaa00, wireframe: true, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    seatMesh.rotation.order = "YXZ";
    seatMesh.rotation.y = desc.seatYaw;
    seatMesh.rotation.x = -Math.PI / 2;
    const midZ = desc.seatFrontZ - (desc.seatDepth || 0.24) * 0.5;
    seatMesh.position.set(
      desc.seatCenter.x + Math.sin(desc.seatYaw) * midZ,
      desc.seatTopY + 0.002,
      desc.seatCenter.z + Math.cos(desc.seatYaw) * midZ
    );
    g.add(seatMesh);

    // Backrest proxy wireframe if present
    if (desc.hasBackrest) {
      const bh = Math.max(0.25, (desc.backrestTopY || desc.seatTopY + 0.35) - desc.seatTopY);
      const backGeo = new THREE.PlaneGeometry(desc.seatWidth || 0.8, bh);
      const backMesh = new THREE.Mesh(
        backGeo,
        new THREE.MeshBasicMaterial({ color: 0xff55aa, wireframe: true, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
      );
      backMesh.rotation.order = "YXZ";
      backMesh.rotation.y = desc.seatYaw;
      backMesh.rotation.x = -(desc.backrestAngleRad || 0);
      const bz = desc.backrestZ - Math.tan(desc.backrestAngleRad || 0) * bh * 0.5;
      backMesh.position.set(
        desc.seatCenter.x + Math.sin(desc.seatYaw) * bz,
        desc.seatTopY + bh * 0.5,
        desc.seatCenter.z + Math.cos(desc.seatYaw) * bz
      );
      g.add(backMesh);
    }
  }

  return {
    captureRestPose,
    resetToRest: resetBonesToRest,
    computeCanonicalTarget,
    computeSkinnedMeshPenetration,
    sampleSkinnedMeshPenetration: computeSkinnedMeshPenetration,
    solve,
    getDiagnostics: () => lastDiagnostics,
    setDebugVisible(on) {
      debugVisible = Boolean(on);
      if (debugGroup) debugGroup.visible = debugVisible;
      if (!debugVisible) clearDebugGroup();
    },
    isDebugVisible: () => debugVisible,
  };
}
