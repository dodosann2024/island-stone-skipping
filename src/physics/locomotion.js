import * as THREE from "three";
import {
  alignFootToGround,
  ankleTargetFromSole,
  lowestSole,
  measureLegLengths,
  solveLegIk,
} from "./legIk.js";

/**
 * L1 flat-ground locomotion: distance-driven gait, world-space foot locking,
 * dual-foot root height, and Idle/Start/Walk/Stop transitions.
 * Furniture rest poses stay in roam.js / restContact.js.
 */

export const FIXED_DT = 1 / 60;
const MAX_SPEED = 2.55;
const SLOW_SPEED = 1.12;
const ACCEL = 5.4;
const DECEL = 7.2;
const SUDDEN_DECEL = 14.5;
const YAW_RATE = 7.4;
const TURN_STEP_YAW = 0.42;
const STANCE_DUTY = 0.54;
const LIFT_END = 0.70;
const SWING_END = 0.88;
const PLANT_END = 0.97;
const CONTACT_GAP_M = 0.008;
const LOCK_RELEASE_REACH = 0.985;
const TELEMETRY_CAP = 4800;

const PHASES = ["stance", "lift", "swing_forward", "plant_descent", "contact_confirm"];

const _v = new THREE.Vector3();
const _hip = new THREE.Vector3();
const _sole = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _plant = new THREE.Vector3();

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function angDelta(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function angLerp(a, b, t) {
  return a + angDelta(a, b) * t;
}

function percentile(values, p) {
  if (!values.length) return 0;
  const s = values.slice().sort((a, b) => a - b);
  const i = clamp(Math.floor((s.length - 1) * p), 0, s.length - 1);
  return s[i];
}

function mean(values) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function makeFoot(side) {
  return {
    side,
    phase: "stance",
    phaseU: 0,
    locked: true,
    lockedWorldPos: new THREE.Vector3(),
    lockedYaw: 0,
    plantTarget: new THREE.Vector3(),
    swingFrom: new THREE.Vector3(),
    contactAge: 0,
    stanceDriftMm: 0,
    lastSole: new THREE.Vector3(),
  };
}

export function createLocomotion(ctx) {
  const {
    getBoy,
    getBones,
    getBodyProxies,
    getContactWorld,
    sampleGroundY,
  } = ctx;

  const feet = { L: makeFoot("L"), R: makeFoot("R") };
  let lengths = { L: { thigh: 0.163, shin: 0.153 }, R: { thigh: 0.163, shin: 0.153 } };
  let restCaptured = false;
  let bindSoleNormals = null;
  const groundCache = new Map();
  const restQ = {};
  const restP = {};
  let ankleSole = { L: 0.04, R: 0.04 };
  let hipStandY = 0.42;
  let hipStandCaptured = false;
  let pelvisBob = 0;
  let pelvisShift = 0;

  let locoState = "Idle";
  let speed = 0;
  let desiredSpeed = 0;
  let yaw = 0;
  let desiredYaw = 0;
  let headingX = 0;
  let headingZ = 1;
  let distance = 0;
  let gaitDistance = 0;
  let cycleLength = 1.16;
  let stepLength = 0.58;
  let suddenStop = false;
  let turnInPlace = false;
  let turnRemaining = 0;
  let plantedOnce = false;
  let lastSupportY = 0;
  let accum = 0;
  let elapsed = 0;
  let lastIntent = { mx: 0, mz: 0, speed01: 1, wantMove: false };

  const telemetry = [];
  const phaseLog = [];
  let maxBoneStretchMm = 0;
  let bindLens = null;

  const LENGTH_PAIRS = [
    ["Pelvis", "ThighL"], ["Pelvis", "ThighR"],
    ["ThighL", "ShinL"], ["ThighR", "ShinR"],
    ["ShinL", "FootL"], ["ShinR", "FootR"],
    ["Pelvis", "Spine"], ["Spine", "Chest"],
    ["Chest", "Neck"], ["Neck", "Head"],
    ["Chest", "UpperArmL"], ["Chest", "UpperArmR"],
    ["UpperArmL", "ForearmL"], ["UpperArmR", "ForearmR"],
    ["ForearmL", "HandL"], ["ForearmR", "HandR"],
  ];

  function bones() {
    return getBones();
  }

  function proxies() {
    return getBodyProxies?.();
  }

  function world() {
    return getContactWorld?.();
  }

  function groundAt(x, z, fallbackY) {
    const key = `${x.toFixed(3)},${z.toFixed(3)}`;
    if (groundCache.has(key)) return groundCache.get(key);
    let y = null;
    const cw = world();
    if (cw?.sampleTerrainMesh) {
      const hit = cw.sampleTerrainMesh(x, z, 14);
      if (hit) y = hit.y;
    }
    if (y == null) y = sampleGroundY?.(x, z);
    if (y == null) y = fallbackY;
    groundCache.set(key, y);
    if (groundCache.size > 400) groundCache.clear();
    return y;
  }

  function captureRest() {
    if (restCaptured) return;
    const b = bones();
    const boy = getBoy();
    const px = proxies();
    if (!b?.Pelvis || !boy || !px) return;
    boy.updateMatrixWorld(true);
    for (const [name, bone] of Object.entries(b)) {
      if (!bone) continue;
      restQ[name] = bone.quaternion.clone();
      restP[name] = bone.position.clone();
    }
    lengths = { L: measureLegLengths(b, "L"), R: measureLegLengths(b, "R") };
    bindSoleNormals = px.getBindSoleNormals?.() || px.getSoleNormals();
    px.update();
    const anchors = px.getSoleAnchors();
    for (const side of ["L", "R"]) {
      b[`Foot${side}`].getWorldPosition(_v);
      const sole = lowestSole(anchors, side);
      ankleSole[side] = Math.max(0.012, _v.y - sole.y);
      feet[side].lockedWorldPos.copy(anchors[`ball${side}`]);
      feet[side].lastSole.copy(anchors[`ball${side}`]);
      feet[side].lockedYaw = yaw;
      feet[side].locked = true;
      feet[side].phase = "stance";
    }
    b.Pelvis.getWorldPosition(_hip);
    if (!hipStandCaptured) {
      hipStandY = Math.max(0.34, _hip.y - boy.position.y - 0.030);
      hipStandCaptured = true;
    }
    bindLens = measureLens(b);
    restCaptured = true;
  }

  function measureLens(b) {
    const out = {};
    const a = new THREE.Vector3();
    const c = new THREE.Vector3();
    for (const [p, q] of LENGTH_PAIRS) {
      if (!b[p] || !b[q]) continue;
      b[p].getWorldPosition(a);
      b[q].getWorldPosition(c);
      out[`${p}-${q}`] = a.distanceTo(c);
    }
    return out;
  }

  function currentStretchMm() {
    const b = bones();
    if (!bindLens || !b?.Pelvis) return 0;
    const now = measureLens(b);
    let max = 0;
    for (const key of Object.keys(bindLens)) {
      max = Math.max(max, Math.abs((now[key] - bindLens[key]) * 1000));
    }
    maxBoneStretchMm = Math.max(maxBoneStretchMm, max);
    return max;
  }

  function resetLegsToRest() {
    const b = bones();
    for (const name of ["ThighL", "ThighR", "ShinL", "ShinR", "FootL", "FootR"]) {
      if (b[name] && restQ[name]) {
        b[name].quaternion.copy(restQ[name]);
        b[name].position.copy(restP[name]);
      }
    }
  }

  function gaitPhase01() {
    if (cycleLength < 1e-4) return 0;
    const u = (gaitDistance / cycleLength) % 1;
    return u < 0 ? u + 1 : u;
  }

  function footCycleU(side) {
    const g = gaitPhase01();
    return side === "L" ? g : (g + 0.5) % 1;
  }

  function phaseFromU(u, moving) {
    if (!moving && speed < 0.04) return "stance";
    if (u < STANCE_DUTY) return "stance";
    if (u < LIFT_END) return "lift";
    if (u < SWING_END) return "swing_forward";
    if (u < PLANT_END) return "plant_descent";
    return "contact_confirm";
  }

  function phaseLocalU(u, phase) {
    if (phase === "stance") return u / STANCE_DUTY;
    if (phase === "lift") return (u - STANCE_DUTY) / (LIFT_END - STANCE_DUTY);
    if (phase === "swing_forward") return (u - LIFT_END) / (SWING_END - LIFT_END);
    if (phase === "plant_descent") return (u - SWING_END) / (PLANT_END - SWING_END);
    return (u - PLANT_END) / Math.max(1e-4, 1 - PLANT_END);
  }

  function updateStride(spd) {
    stepLength = clamp(0.18 + Math.max(spd, 0.6) * 0.02, 0.18, 0.24);
    cycleLength = stepLength * 2;
  }

  function lateralSign(side) {
    return side === "L" ? -1 : 1;
  }

  function hipWidth() {
    return 0.078;
  }

  function hipPlantXZ(side, faceYaw, lead) {
    const hip = bones()[`Thigh${side}`];
    if (hip) hip.getWorldPosition(_hip);
    else _hip.set(0, 0, 0);
    _fwd.set(Math.sin(faceYaw), 0, Math.cos(faceYaw));
    _plant.set(_hip.x, 0, _hip.z);
    _plant.addScaledVector(_fwd, lead);
    return _plant;
  }

  function predictFoothold(side, boyPos, faceYaw, spd) {
    const lead = stepLength * (0.52 + clamp(spd / MAX_SPEED, 0, 1) * 0.18);
    hipPlantXZ(side, faceYaw, lead);
    _plant.y = groundAt(_plant.x, _plant.z, boyPos.y);
    return _plant.clone();
  }

  function idlePlant(side, boyPos, faceYaw) {
    hipPlantXZ(side, faceYaw, 0.02);
    if (!_plant.x && !_plant.z) {
      _plant.set(boyPos.x, 0, boyPos.z);
    }
    _plant.y = groundAt(_plant.x, _plant.z, boyPos.y);
    return _plant.clone();
  }

  function setPhase(foot, phase) {
    if (foot.phase === phase) return;
    phaseLog.push({
      t: elapsed,
      side: foot.side,
      from: foot.phase,
      to: phase,
      gait: gaitPhase01(),
      distance,
      speed,
    });
    if (phaseLog.length > 800) phaseLog.shift();
    foot.phase = phase;
  }

  function lockFoot(foot, sole, faceYaw) {
    foot.locked = true;
    foot.lockedWorldPos.copy(sole);
    foot.lockedWorldPos.y = groundAt(sole.x, sole.z, sole.y);
    foot.lockedYaw = faceYaw;
    foot.stanceDriftMm = 0;
    foot.contactAge = 0;
  }

  function releaseFoot(foot, sole) {
    foot.locked = false;
    foot.swingFrom.copy(sole);
  }

  function dualFootRootY(boyPos) {
    const samples = [];
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      const x = foot.locked ? foot.lockedWorldPos.x : boyPos.x;
      const z = foot.locked ? foot.lockedWorldPos.z : boyPos.z;
      samples.push(groundAt(x, z, boyPos.y));
    }
    // Flat L1: both supports agree. Use the higher contact so a sole never
    // sinks, then IK each foot independently — never hide a float by averaging.
    const support = Math.max(samples[0], samples[1]);
    lastSupportY = support;
    return support;
  }

  function pelvisTargetY(boyPos, supportY) {
    const moving = speed > 0.05;
    const g = gaitPhase01();
    pelvisBob = moving ? Math.sin(g * Math.PI * 2) * 0.012 * clamp(speed / MAX_SPEED, 0.2, 1) : 0;
    const stanceL = feet.L.phase === "stance" || feet.L.locked;
    const stanceR = feet.R.phase === "stance" || feet.R.locked;
    pelvisShift = 0;
    if (stanceL && !stanceR) pelvisShift = -0.018;
    if (stanceR && !stanceL) pelvisShift = 0.018;
    const walkDrop = moving ? 0.046 : 0;
    return supportY + hipStandY - 0.012 - walkDrop + pelvisBob;
  }

  function swingSole(foot, boyPos, faceYaw, u) {
    const from = foot.swingFrom;
    const to = foot.plantTarget;
    const t = clamp(u, 0, 1);
    const ease = t * t * (3 - 2 * t);
    _sole.lerpVectors(from, to, ease);
    const lift = foot.phase === "lift" ? 0.028 + 0.02 * t
      : foot.phase === "swing_forward" ? 0.055
      : 0.055 * (1 - t) + 0.006;
    const ground = groundAt(_sole.x, _sole.z, boyPos.y);
    _sole.y = ground + lift;
    return _sole.clone();
  }

  function applyUpperBody(speed01) {
    const b = bones();
    const g = gaitPhase01();
    const swing = Math.sin(g * Math.PI * 2) * 0.42 * speed01;
    if (b.UpperArmL && restQ.UpperArmL) {
      b.UpperArmL.quaternion.copy(restQ.UpperArmL);
      b.UpperArmL.rotation.x += -swing * 0.7;
    }
    if (b.UpperArmR && restQ.UpperArmR) {
      b.UpperArmR.quaternion.copy(restQ.UpperArmR);
      b.UpperArmR.rotation.x += swing * 0.7;
    }
    if (b.Spine && restQ.Spine) {
      b.Spine.quaternion.copy(restQ.Spine);
      b.Spine.rotation.y += Math.sin(g * Math.PI * 2) * 0.04 * speed01;
    }
  }

  function plantFoot(side, soleTarget, faceYaw, boy) {
    const b = bones();
    const px = proxies();
    const lengthsSide = lengths[side];
    let ankle = ankleTargetFromSole(soleTarget, b, side, px);
    const bindN = bindSoleNormals?.[side] || null;
    for (let i = 0; i < 5; i++) {
      solveLegIk(b, side, ankle, faceYaw, lengthsSide);
      alignFootToGround(b, side, faceYaw, px, 0, bindN);
      px.update();
      const anchors = px.getSoleAnchors();
      const ball = anchors[`ball${side}`];
      const sole = lowestSole(anchors, side);
      const ground = groundAt(soleTarget.x, soleTarget.z, soleTarget.y);
      const errX = soleTarget.x - ball.x;
      const errZ = soleTarget.z - ball.z;
      const errY = ground - sole.y;
      b[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      ankle.x += errX;
      ankle.z += errZ;
      ankle.y += errY;
      if (Math.hypot(errX, errZ) < 0.0012 && Math.abs(errY) < 0.0012) break;
    }
    solveLegIk(b, side, ankle, faceYaw, lengthsSide);
    alignFootToGround(b, side, faceYaw, px, 0, bindN);
    px.update();
    const anchors = px.getSoleAnchors();
    const sole = lowestSole(anchors, side);
    const ground = groundAt(soleTarget.x, soleTarget.z, soleTarget.y);
    const errY = ground - sole.y;
    if (Math.abs(errY) > 0.001) {
      b[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      ankle.y += errY;
      solveLegIk(b, side, ankle, faceYaw, lengthsSide);
      alignFootToGround(b, side, faceYaw, px, 0, bindN);
      px.update();
    }
  }

  function stanceSoleGaps() {
    const px = proxies();
    px.update();
    const anchors = px.getSoleAnchors();
    const gaps = {};
    for (const side of ["L", "R"]) {
      const sole = lowestSole(anchors, side);
      const ground = groundAt(sole.x, sole.z, sole.y);
      gaps[side] = sole.y - ground;
    }
    return gaps;
  }

  function settleRootToStanceSoles(boy, boyPos) {
    // Lower or raise the pelvis from the independently measured stance soles.
    // A floating foot is never hidden by averaging it with the other foot.
    for (let i = 0; i < 2; i++) {
      const gaps = stanceSoleGaps();
      const stance = [];
      if (feet.L.locked || feet.L.phase === "stance") stance.push(gaps.L);
      if (feet.R.locked || feet.R.phase === "stance") stance.push(gaps.R);
      if (!stance.length) return;
      const maxHover = Math.max(...stance);
      const minGap = Math.min(...stance);
      let dy = 0;
      // Raise if any sole penetrates. Lower only when the lowest sole is still hovering.
      if (minGap < -0.0015) dy = -minGap;
      else if (minGap > 0.0015) dy = -minGap;
      else break;
      boy.position.y += dy;
      boy.position.y = Math.max(lastSupportY - 0.18, Math.min(lastSupportY + 0.04, boy.position.y));
      boyPos.y = boy.position.y;
      boy.updateMatrixWorld(true);
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        if (!(foot.locked || foot.phase === "stance" || foot.phase === "contact_confirm")) continue;
        const target = foot.lockedWorldPos.clone();
        target.y = groundAt(target.x, target.z, lastSupportY);
        plantFoot(side, target, foot.lockedYaw, boy);
      }
    }
  }

  function reachLimitedTarget(side, desired, boy) {
    const b = bones();
    b[`Thigh${side}`].getWorldPosition(_hip);
    const maxReach = (lengths[side].thigh + lengths[side].shin) * LOCK_RELEASE_REACH;
    _v.subVectors(desired, _hip);
    const dist = _v.length();
    if (dist <= maxReach) return desired;
    _v.multiplyScalar(maxReach / dist);
    return _hip.clone().add(_v);
  }

  function applyIkPose(boyPos, faceYaw) {
    const boy = getBoy();
    const b = bones();
    const px = proxies();
    if (!boy || !b?.Pelvis || !px) return;
    captureRest();
    resetLegsToRest();
    boy.updateMatrixWorld(true);

    const supportY = dualFootRootY(boyPos);
    const targetPelvis = pelvisTargetY(boyPos, supportY);
    b.Pelvis.getWorldPosition(_hip);
    const dy = targetPelvis - _hip.y;
    boy.position.y += dy;
    boy.position.y = Math.max(supportY - 0.18, Math.min(supportY + 0.04, boy.position.y));
    boyPos.y = boy.position.y;
    boy.updateMatrixWorld(true);

    const speed01 = clamp(speed / MAX_SPEED, 0, 1);
    applyUpperBody(locoState === "Idle" ? 0 : speed01);

    for (const side of ["L", "R"]) {
      const foot = feet[side];
      let soleTarget;
      if (foot.locked || foot.phase === "stance" || foot.phase === "contact_confirm") {
        soleTarget = foot.lockedWorldPos.clone();
        soleTarget.y = groundAt(soleTarget.x, soleTarget.z, supportY);
      } else {
        soleTarget = swingSole(foot, boyPos, faceYaw, foot.phaseU);
      }
      const ankleGuess = soleTarget.clone();
      ankleGuess.y += ankleSole[side];
      const reachable = reachLimitedTarget(side, ankleGuess, boy);
      reachable.y = ankleGuess.y;
      plantFoot(side, soleTarget, foot.locked ? foot.lockedYaw : faceYaw, boy);
    }

    // Independent sole settle: each stance foot must meet ITS ground, not a shared average.
    px.update();
    const anchors = px.getSoleAnchors();
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      if (!(foot.locked || foot.phase === "stance")) continue;
      const sole = lowestSole(anchors, side);
      const ground = groundAt(sole.x, sole.z, supportY);
      const gap = sole.y - ground;
      if (Math.abs(gap) > 0.0015) {
        const target = foot.lockedWorldPos.clone();
        target.y = ground;
        plantFoot(side, target, foot.lockedYaw, boy);
      }
    }
    settleRootToStanceSoles(boy, boyPos);
    for (let k = 0; k < 8; k++) {
      boy.updateMatrixWorld(true);
      let extra = 0;
      for (const side of ["L", "R"]) {
        if (!feet[side].locked) continue;
        bones()[`Thigh${side}`].getWorldPosition(_hip);
        const ankleTarget = feet[side].lockedWorldPos.clone();
        ankleTarget.y += ankleSole[side];
        const need = _hip.distanceTo(ankleTarget) - (lengths[side].thigh + lengths[side].shin) * 0.96;
        extra = Math.max(extra, need);
      }
      if (extra <= 0.001) break;
      boy.position.y -= Math.min(0.018, extra + 0.002);
      boyPos.y = boy.position.y;
      boy.updateMatrixWorld(true);
      for (const side of ["L", "R"]) {
        if (!feet[side].locked) continue;
        const target = feet[side].lockedWorldPos.clone();
        target.y = groundAt(target.x, target.z, lastSupportY);
        plantFoot(side, target, feet[side].lockedYaw, boy);
      }
    }
    // Keep a reachable stance without ratcheting the root into the ground.
    const floorY = lastSupportY - (locoState === "Idle" ? 0.05 : 0.10);
    if (boy.position.y < floorY) {
      boy.position.y = floorY;
      boyPos.y = boy.position.y;
    }
    for (let k = 0; k < 3; k++) {
      px.update();
      const liveNow = px.getSoleAnchors();
      let maxDrift = 0;
      for (const side of ["L", "R"]) {
        if (!feet[side].locked) continue;
        const ball = liveNow[`ball${side}`];
        maxDrift = Math.max(maxDrift, Math.hypot(ball.x - feet[side].lockedWorldPos.x, ball.z - feet[side].lockedWorldPos.z));
      }
      if (maxDrift <= 0.004) break;
      boy.position.y -= 0.012;
      boy.position.y = Math.max(lastSupportY - 0.18, boy.position.y);
      boyPos.y = boy.position.y;
      boy.updateMatrixWorld(true);
      for (const side of ["L", "R"]) {
        if (!feet[side].locked) continue;
        const target = feet[side].lockedWorldPos.clone();
        target.y = groundAt(target.x, target.z, lastSupportY);
        plantFoot(side, target, feet[side].lockedYaw, boy);
      }
    }
    boy.position.y = Math.max(lastSupportY - 0.18, Math.min(lastSupportY + 0.04, boy.position.y));
    boyPos.y = boy.position.y;
    boy.updateMatrixWorld(true);
    px.update();
    const live = px.getSoleAnchors();
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      if (!foot.locked) continue;
      const ball = live[`ball${side}`];
      foot.stanceDriftMm = Math.hypot(ball.x - foot.lockedWorldPos.x, ball.z - foot.lockedWorldPos.z) * 1000;
      foot.lastSole.copy(ball);
    }
  }

  function updateFeetPhases(boyPos, faceYaw, moving) {
    const px = proxies();
    px?.update();
    const anchors = px?.getSoleAnchors();
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      const u = moving || speed > 0.04 ? footCycleU(side) : 0;
      const next = turnInPlace
        ? (foot.locked ? "stance" : "swing_forward")
        : phaseFromU(u, moving || speed > 0.04);
      foot.phaseU = phaseLocalU(u, next);

      if (next === "stance" || next === "contact_confirm") {
        if (!foot.locked && anchors) {
          const ball = anchors[`ball${side}`];
          const ground = groundAt(ball.x, ball.z, boyPos.y);
          const gap = Math.abs(ball.y - ground);
          foot.contactAge += FIXED_DT;
          if (gap <= CONTACT_GAP_M || foot.contactAge > 0.05 || next === "stance") {
            lockFoot(foot, ball, faceYaw);
          }
        }
      } else if (foot.locked) {
        const sole = anchors ? anchors[`ball${side}`] : foot.lockedWorldPos;
        releaseFoot(foot, sole);
        foot.plantTarget.copy(predictFoothold(side, boyPos, faceYaw, speed));
      } else if (!foot.locked) {
        foot.plantTarget.copy(predictFoothold(side, boyPos, faceYaw, Math.max(speed, 0.4)));
      }

      if (foot.locked && anchors) {
        const ball = anchors[`ball${side}`];
        const dx = ball.x - foot.lockedWorldPos.x;
        const dz = ball.z - foot.lockedWorldPos.z;
        foot.stanceDriftMm = Math.hypot(dx, dz) * 1000;
        foot.lastSole.copy(ball);
        // Out of reach: release early and re-plan instead of stretching.
        bones()[`Thigh${side}`].getWorldPosition(_hip);
        const ankleNeed = foot.lockedWorldPos.clone();
        ankleNeed.y += ankleSole[side];
        const reach = _hip.distanceTo(ankleNeed);
        const maxReach = lengths[side].thigh + lengths[side].shin;
        if (reach > maxReach * 1.04 && speed > 0.08) {
          releaseFoot(foot, ball);
          foot.plantTarget.copy(predictFoothold(side, boyPos, faceYaw, speed));
          setPhase(foot, "lift");
          continue;
        }
      }
      setPhase(foot, next);
    }
  }

  function bothPlanted() {
    return feet.L.locked && feet.R.locked;
  }

  function stepTurnInPlace(boyPos, dt) {
    const step = Math.sign(turnRemaining) * Math.min(Math.abs(turnRemaining), YAW_RATE * dt);
    yaw += step;
    turnRemaining -= step;
    desiredYaw = yaw;
    // Alternate step-turns: unlock the outside foot, swing, re-plant.
    const swingSide = feet.L.locked && !feet.R.locked ? "R"
      : feet.R.locked && !feet.L.locked ? "L"
      : (Math.abs(turnRemaining) > 0 ? "L" : null);
    if (swingSide && feet[swingSide].locked && Math.abs(step) > 1e-4) {
      const other = swingSide === "L" ? "R" : "L";
      if (feet[other].locked) {
        releaseFoot(feet[swingSide], feet[swingSide].lastSole);
        feet[swingSide].plantTarget.copy(idlePlant(swingSide, boyPos, yaw));
        setPhase(feet[swingSide], "swing_forward");
        feet[swingSide].phaseU = 0;
      }
    }
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      if (!foot.locked) {
        foot.phaseU = Math.min(1, foot.phaseU + dt * 4.2);
        if (foot.phaseU > 0.55) setPhase(foot, "plant_descent");
        if (foot.phaseU >= 1) {
          lockFoot(foot, foot.plantTarget, yaw);
          setPhase(foot, "stance");
        }
      } else {
        foot.lockedYaw = angLerp(foot.lockedYaw, yaw, 0.18);
      }
    }
    if (Math.abs(turnRemaining) < 0.02 && bothPlanted()) {
      turnInPlace = false;
      locoState = "Idle";
      yaw = desiredYaw;
    }
  }

  function integrate(boyPos, dt, intent, tryMove) {
    elapsed += dt;
    lastIntent = intent;
    const wantMove = Boolean(intent.wantMove);
    const inputLen = Math.hypot(intent.mx, intent.mz);
    if (wantMove && inputLen > 1e-4) {
      headingX = intent.mx / inputLen;
      headingZ = intent.mz / inputLen;
      desiredYaw = Math.atan2(headingX, headingZ);
      const scale = clamp(intent.speed01 ?? 1, 0.18, 1);
      desiredSpeed = (scale < 0.55 ? SLOW_SPEED : MAX_SPEED) * Math.min(1, inputLen) * (scale < 0.55 ? 1 : scale);
      if (scale < 0.55) desiredSpeed = SLOW_SPEED * Math.min(1, inputLen);
      suddenStop = false;
      turnInPlace = false;
    } else if (!turnInPlace) {
      desiredSpeed = 0;
    }

    const yawErr = angDelta(yaw, desiredYaw);
    if (!wantMove && Math.abs(yawErr) > 0.08 && speed < 0.08) {
      turnInPlace = true;
      turnRemaining = yawErr;
      locoState = "Start";
    }

    if (turnInPlace) {
      stepTurnInPlace(boyPos, dt);
      boyPos.y = dualFootRootY(boyPos);
      return { moved: 0, yaw };
    }

    if (wantMove && locoState === "Idle") locoState = "Start";
    if (!wantMove && (locoState === "Walk" || locoState === "Start") && speed > 0.02) locoState = "Stop";

    const decel = suddenStop ? SUDDEN_DECEL : DECEL;
    if (speed < desiredSpeed) speed = Math.min(desiredSpeed, speed + ACCEL * dt);
    else speed = Math.max(desiredSpeed, speed - decel * dt);

    if (wantMove) {
      yaw = angLerp(yaw, desiredYaw, Math.min(1, dt * YAW_RATE));
    }

    let moved = 0;
    if (speed > 0.001) {
      const nx = boyPos.x + Math.sin(yaw) * speed * dt;
      const nz = boyPos.z + Math.cos(yaw) * speed * dt;
      const beforeX = boyPos.x;
      const beforeZ = boyPos.z;
      const ok = tryMove ? tryMove(nx, nz, dt) : true;
      if (!ok && !tryMove) {
        boyPos.x = nx;
        boyPos.z = nz;
      }
      moved = Math.hypot(boyPos.x - beforeX, boyPos.z - beforeZ);
      distance += moved;
      gaitDistance += moved;
      updateStride(speed);
    }

    if (locoState === "Start" && speed > 0.35) locoState = "Walk";
    if (locoState === "Stop" && speed <= 0.03) {
      speed = 0;
      if (bothPlanted()) locoState = "Idle";
    }
    if (locoState === "Idle") {
      speed = 0;
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        if (!foot.locked) {
          lockFoot(foot, idlePlant(side, boyPos, yaw), yaw);
        } else {
          foot.lockedYaw = angLerp(foot.lockedYaw, yaw, 0.2);
        }
        setPhase(foot, "stance");
      }
    }

    boyPos.y = dualFootRootY(boyPos);
    return { moved, yaw };
  }

  function recordTelemetry(boyPos) {
    const px = proxies();
    const cw = world();
    if (!px || !cw) return;
    px.update();
    const anchors = px.getSoleAnchors();
    const soles = [];
    for (const key of ["heelL", "ballL", "toeL", "heelR", "ballR", "toeR"]) {
      const p = anchors[key];
      const surfaceY = groundAt(p.x, p.z, p.y);
      const gapMm = (p.y - surfaceY) * 1000;
      soles.push({
        anchor: key,
        gapMm,
        state: gapMm > 8 ? "floating" : gapMm < -8 ? "penetrating" : "contact",
        surfaceId: "island_terrain",
      });
    }
    const stretch = currentStretchMm();
    const row = {
      t: elapsed,
      state: locoState,
      speed,
      distance,
      gait: gaitPhase01(),
      yaw,
      stretchMm: stretch,
      L: {
        phase: feet.L.phase,
        locked: feet.L.locked,
        driftMm: feet.L.stanceDriftMm,
        lock: feet.L.lockedWorldPos.toArray(),
      },
      R: {
        phase: feet.R.phase,
        locked: feet.R.locked,
        driftMm: feet.R.stanceDriftMm,
        lock: feet.R.lockedWorldPos.toArray(),
      },
      soles: soles.map((s) => ({
        anchor: s.anchor,
        gapMm: s.gapMm,
        state: s.state,
        surfaceId: s.surfaceId,
      })),
    };
    telemetry.push(row);
    if (telemetry.length > TELEMETRY_CAP) telemetry.shift();
  }

  function summarize(samples = telemetry) {
    const stanceDrift = { L: [], R: [] };
    const idleGaps = { L: [], R: [] };
    const walkGaps = { L: [], R: [] };
    const phases = { L: {}, R: {} };
    for (const p of PHASES) {
      phases.L[p] = 0;
      phases.R[p] = 0;
    }
    let maxStretch = 0;
    for (const row of samples) {
      maxStretch = Math.max(maxStretch, row.stretchMm || 0);
      for (const side of ["L", "R"]) {
        phases[side][row[side].phase] = (phases[side][row[side].phase] || 0) + 1;
        if (row[side].locked) stanceDrift[side].push(row[side].driftMm || 0);
      }
      const idle = row.state === "Idle";
      for (const s of row.soles || []) {
        const side = s.anchor.endsWith("L") ? "L" : "R";
        const gap = Math.abs(s.gapMm ?? 99);
        if (idle) idleGaps[side].push(gap);
        else walkGaps[side].push(s.gapMm ?? 0);
      }
    }
    const pack = (arr) => ({
      n: arr.length,
      mean: mean(arr),
      p95: percentile(arr, 0.95),
      max: arr.length ? Math.max(...arr) : 0,
    });
    return {
      samples: samples.length,
      maxBoneStretchMm: maxStretch,
      stanceDriftMm: { L: pack(stanceDrift.L), R: pack(stanceDrift.R) },
      idleSoleAbsGapMm: { L: pack(idleGaps.L), R: pack(idleGaps.R) },
      walkSoleGapMm: { L: pack(walkGaps.L.map(Math.abs)), R: pack(walkGaps.R.map(Math.abs)) },
      phaseCounts: phases,
      phaseLog: phaseLog.slice(-80),
    };
  }

  function reset(boyPos, faceYaw) {
    yaw = faceYaw;
    desiredYaw = faceYaw;
    speed = 0;
    desiredSpeed = 0;
    locoState = "Idle";
    distance = 0;
    gaitDistance = 0;
    suddenStop = false;
    turnInPlace = false;
    plantedOnce = false;
    restCaptured = false;
    hipStandCaptured = false;
    telemetry.length = 0;
    phaseLog.length = 0;
    maxBoneStretchMm = 0;
    captureRest();
    if (boyPos) {
      for (const side of ["L", "R"]) {
        const plant = idlePlant(side, boyPos, faceYaw);
        lockFoot(feet[side], plant, faceYaw);
        setPhase(feet[side], "stance");
      }
    }
  }

  return {
    FIXED_DT,
    captureRest,
    reset,
    getState: () => ({
      locoState,
      speed,
      desiredSpeed,
      yaw,
      desiredYaw,
      distance,
      gaitDistance,
      gait: gaitPhase01(),
      cycleLength,
      stepLength,
      supportY: lastSupportY,
      turnInPlace,
      feet: {
        L: {
          phase: feet.L.phase,
          locked: feet.L.locked,
          driftMm: feet.L.stanceDriftMm,
          lockedWorldPos: feet.L.lockedWorldPos.toArray(),
          lockedYaw: feet.L.lockedYaw,
        },
        R: {
          phase: feet.R.phase,
          locked: feet.R.locked,
          driftMm: feet.R.stanceDriftMm,
          lockedWorldPos: feet.R.lockedWorldPos.toArray(),
          lockedYaw: feet.R.lockedYaw,
        },
      },
    }),
    getTelemetry: () => telemetry.slice(),
    getSummary: () => summarize(),
    clearTelemetry: () => {
      telemetry.length = 0;
      phaseLog.length = 0;
      maxBoneStretchMm = 0;
    },
    requestSuddenStop() {
      suddenStop = true;
      desiredSpeed = 0;
      locoState = speed > 0.03 ? "Stop" : locoState;
    },
    requestTurnInPlace(deltaYaw) {
      turnInPlace = true;
      turnRemaining = deltaYaw;
      desiredYaw = yaw + deltaYaw;
      desiredSpeed = 0;
    },
    /**
     * Advance locomotion at a fixed 1/60 s. `intent` is world-space move.
     */
    step(boyPos, dt, intent, tryMove) {
      captureRest();
      const result = integrate(boyPos, dt, intent, tryMove);
      updateFeetPhases(boyPos, yaw, intent.wantMove || speed > 0.04);
      return result;
    },
    applyPose(boyPos, faceYaw) {
      captureRest();
      applyIkPose(boyPos, faceYaw ?? yaw);
      recordTelemetry(boyPos);
    },
    replantAfterPush(boyPos) {
      applyIkPose(boyPos, yaw);
    },
    debugPlantReport() {
      const b = bones();
      const px = proxies();
      const boy = getBoy();
      if (!b?.FootL || !px) return null;
      px.update();
      const anchors = px.getSoleAnchors();
      const report = { boy: boy.position.toArray(), feet: {} };
      for (const side of ["L", "R"]) {
        const ankle = new THREE.Vector3();
        const hip = new THREE.Vector3();
        b[`Foot${side}`].getWorldPosition(ankle);
        b[`Thigh${side}`].getWorldPosition(hip);
        report.feet[side] = {
          hip: hip.toArray(),
          ankle: ankle.toArray(),
          ball: anchors[`ball${side}`].toArray(),
          lock: feet[side].lockedWorldPos.toArray(),
          locked: feet[side].locked,
          phase: feet[side].phase,
          hipToLock: hip.distanceTo(feet[side].lockedWorldPos),
          maxReach: lengths[side].thigh + lengths[side].shin,
        };
      }
      return report;
    },
    isIdleSettled: () => locoState === "Idle" && speed < 0.02 && bothPlanted(),
    ownsPose: () => true,
  };
}
