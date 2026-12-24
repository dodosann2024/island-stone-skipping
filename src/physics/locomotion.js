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
const MAX_SPEED = 0.88;
const FAST_SPEED = 1.10;
const SLOW_SPEED = 0.55;
const ACCEL = 2.4;
const DECEL = 3.2;
const SUDDEN_DECEL = 6.5;
const YAW_RATE = 3.6;
const PIVOT_STEP = THREE.MathUtils.degToRad(40);
const STANCE_DUTY = 0.58;
const LIFT_END = 0.70;
const SWING_END = 0.86;
const PLANT_END = 0.96;
const CONTACT_GAP_M = 0.005;
const PLANT_AHEAD = 0.078;
const SAFE_HORIZ = 0.140;
const PELVIS_DROP_MAX = 0.018;
const PELVIS_RISE_MAX = 0.005;
const TELEMETRY_CAP = 8000;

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
    justLocked: false,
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
  let cycleLength = 0.34;
  let stepLength = 0.17;
  let pivotYawAccum = 0;
  let pivotSide = "L";
  let standPelvisY = 0;
  let liftAge = { L: 0, R: 0 };
  let suddenStop = false;
  let turnInPlace = false;
  let turnRemaining = 0;
  let plantedOnce = false;
  let lastSupportY = 0;
  let pelvisCarryY = null;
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

  function supportYAt(x, z, fallbackY) {
    const cw = world();
    const refY = Number.isFinite(fallbackY) ? fallbackY + 1.6 : 4;
    const hit = cw?.querySupportAt?.(x, z, refY);
    if (hit && Number.isFinite(hit.y)) return hit.y;
    return groundAt(x, z, fallbackY);
  }

  function oppositeInContact(side) {
    const other = feet[side === "L" ? "R" : "L"];
    return Boolean(other.locked && (other.phase === "stance" || other.phase === "contact_confirm"));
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
      hipStandY = Math.max(0.34, _hip.y - boy.position.y);
      standPelvisY = _hip.y;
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
    // Full stride stays inside the upright reach cone of the 0.316 m legs.
    stepLength = clamp(0.155 + Math.max(spd, 0.4) * 0.012, 0.155, 0.180);
    cycleLength = stepLength * 2;
  }

  function horizReachLimit(side) {
    const b = bones();
    b[`Thigh${side}`].getWorldPosition(_hip);
    const ankleY = feet[side].lockedWorldPos.y + ankleSole[side];
    // The pose may lower the pelvis by up to 0.06 m to keep a locked foot
    // planted, so the reachable horizontal span is the one at that lower pelvis,
    // not at the current (possibly upright) hip height.
    const lowHipY = Math.min(_hip.y, lastSupportY + hipStandY - 0.095);
    const vert = Math.max(0.04, lowHipY - ankleY);
    const leg = lengths[side].thigh + lengths[side].shin;
    const reach = Math.sqrt(Math.max(0.0004, leg * leg - vert * vert));
    return Math.min(SAFE_HORIZ, reach);
  }

  function horizHipToLock(side) {
    bones()[`Thigh${side}`].getWorldPosition(_hip);
    return Math.hypot(_hip.x - feet[side].lockedWorldPos.x, _hip.z - feet[side].lockedWorldPos.z);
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
    const lead = clamp(PLANT_AHEAD * (0.92 + clamp(spd / MAX_SPEED, 0, 1.2) * 0.08), 0.080, 0.095);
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
    foot.justLocked = true;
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
    pelvisBob = moving ? Math.sin(g * Math.PI * 2) * 0.006 * clamp(speed / MAX_SPEED, 0.25, 1) : 0;
    const stanceL = feet.L.phase === "stance" || feet.L.locked;
    const stanceR = feet.R.phase === "stance" || feet.R.locked;
    pelvisShift = 0;
    if (stanceL && !stanceR) pelvisShift = -0.008;
    if (stanceR && !stanceL) pelvisShift = 0.008;
    const stand = supportY + hipStandY;
    const bob = clamp(pelvisBob, -PELVIS_DROP_MAX, PELVIS_RISE_MAX);
    return stand + bob;
  }

  function swingSole(foot, boyPos, faceYaw, u) {
    const from = foot.swingFrom;
    const to = foot.plantTarget;
    // u is local to the current swing sub-phase and restarts at 0 on each
    // transition, so map it onto one continuous 0..1 swing progress.
    const lu = clamp(u, 0, 1);
    const t = foot.phase === "lift" ? 0.28 * lu
      : foot.phase === "swing_forward" ? 0.28 + 0.42 * lu
      : foot.phase === "plant_descent" ? 0.70 + 0.24 * lu
      : 0.94 + 0.06 * lu;
    const ease = t * t * (3 - 2 * t);
    _sole.lerpVectors(from, to, ease);
    const lift = t < 0.28 ? 0.012 + 0.043 * (t / 0.28)
      : t < 0.62 ? 0.055
      : t < 0.86 ? 0.055 * (1 - (t - 0.62) / 0.24)
      : 0;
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
    for (let i = 0; i < 7; i++) {
      solveLegIk(b, side, ankle, faceYaw, lengthsSide);
      alignFootToGround(b, side, faceYaw, px, 0, bindN, groundAt);
      px.update();
      const anchors = px.getSoleAnchors();
      const ball = anchors[`ball${side}`];
      const heel = anchors[`heel${side}`];
      const sole = lowestSole(anchors, side);
      const ground = groundAt(sole.x, sole.z, soleTarget.y);
      const errX = soleTarget.x - ball.x;
      const errZ = soleTarget.z - ball.z;
      // Swing targets sit above the ground; stance/contact targets always seat on their local ground.
      const onGround = feet[side].locked || feet[side].phase === "stance" || feet[side].phase === "contact_confirm";
      const errY = (onGround ? ground : Math.max(ground, soleTarget.y)) - sole.y;
      b[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      ankle.x += errX;
      ankle.z += errZ;
      ankle.y += errY;
      if (Math.hypot(errX, errZ) < 0.0012 && Math.abs(errY) < 0.0012) break;
    }
    solveLegIk(b, side, ankle, faceYaw, lengthsSide);
    alignFootToGround(b, side, faceYaw, px, 0, bindN, groundAt, true);
    px.update();
    const anchors = px.getSoleAnchors();
    const ball = anchors[`ball${side}`];
    const sole = lowestSole(anchors, side);
    const ground = groundAt(sole.x, sole.z, soleTarget.y);
    const onGround = feet[side].locked || feet[side].phase === "stance" || feet[side].phase === "contact_confirm";
    const errX = soleTarget.x - ball.x;
    const errZ = soleTarget.z - ball.z;
    const errY = (onGround ? ground : Math.max(ground, soleTarget.y)) - sole.y;
    if (Math.abs(errY) > 0.001 || Math.hypot(errX, errZ) > 0.0015) {
      b[`Foot${side}`].getWorldPosition(_v);
      ankle = _v.clone();
      ankle.x += errX;
      ankle.z += errZ;
      ankle.y += errY;
      solveLegIk(b, side, ankle, faceYaw, lengthsSide);
      alignFootToGround(b, side, faceYaw, px, 0, bindN, groundAt, true);
      px.update();
    }
  }

  function settleIdleSoles(boyPos) {
    const px = proxies();
    const boy = getBoy();
    if (!px || !boy) return;
    px.update();
    const anchors = px.getSoleAnchors();
    for (const side of ["L", "R"]) {
      const plant = idlePlant(side, boyPos, yaw);
      const heelY = supportYAt(plant.x, plant.z - 0.04, plant.y);
      const ballY = supportYAt(plant.x, plant.z, plant.y);
      plant.y = (heelY + ballY) * 0.5;
      lockFoot(feet[side], plant, yaw);
      feet[side].lockedWorldPos.y = ballY;
      setPhase(feet[side], "stance");
      plantFoot(side, feet[side].lockedWorldPos, yaw, boy);
    }
    boyPos.y = boy.position.y;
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
      // Keep the root near standing height; pelvis clamp happens after this settle.
      boyPos.y = boy.position.y;
      boy.updateMatrixWorld(true);
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        if (!(foot.locked || foot.phase === "stance")) continue;
        const target = foot.lockedWorldPos.clone();
        target.y = groundAt(target.x, target.z, lastSupportY);
        plantFoot(side, target, foot.lockedYaw, boy);
      }
    }
  }

  function reachLimitedTarget(side, desired, boy) {
    const b = bones();
    b[`Thigh${side}`].getWorldPosition(_hip);
    const maxReach = (lengths[side].thigh + lengths[side].shin) * 0.985;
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
    b.Pelvis.getWorldPosition(_hip);
    const stand = supportY + hipStandY;
    const pelvisDelta = _hip.y - stand;
    if (pelvisDelta < -PELVIS_DROP_MAX) boy.position.y += -PELVIS_DROP_MAX - pelvisDelta;
    if (pelvisDelta > PELVIS_RISE_MAX) boy.position.y -= pelvisDelta - PELVIS_RISE_MAX;
    boyPos.y = boy.position.y;
    boy.updateMatrixWorld(true);

    const speed01 = clamp(speed / MAX_SPEED, 0, 1);
    applyUpperBody(locoState === "Idle" ? 0 : speed01);

    for (const side of ["L", "R"]) {
      const foot = feet[side];
      let soleTarget;
      if (foot.locked || foot.phase === "stance") {
        soleTarget = foot.lockedWorldPos.clone();
        soleTarget.y = groundAt(soleTarget.x, soleTarget.z, supportY);
      } else if (foot.phase === "contact_confirm" && foot.plantTarget.lengthSq() > 0) {
        // The incoming foot lands on its predicted foothold, not the lock it left.
        soleTarget = foot.plantTarget.clone();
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
    // Lower the pelvis just enough that every locked ankle can reach the ankle
    // position that puts its ball anchor on the lock. The ankle sits behind and
    // above the ball, so the target must include that live ankle-to-ball offset.
    const dropFor = (hip, ankle, leg) => {
      const dx = ankle.x - hip.x, dz = ankle.z - hip.z;
      const horiz2 = dx * dx + dz * dz;
      const vertNeed2 = leg * leg - horiz2;
      if (vertNeed2 <= 0) return 0.2;
      const hipNeed = ankle.y + Math.sqrt(vertNeed2);
      return hip.y - hipNeed;
    };
    for (let iter = 0; iter < 3; iter++) {
      boy.updateMatrixWorld(true);
      px.update();
      const liveA = px.getSoleAnchors();
      let drop = 0;
      for (const side of ["L", "R"]) {
        if (!feet[side].locked) continue;
        bones()[`Thigh${side}`].getWorldPosition(_hip);
        const ankle = bones()[`Foot${side}`].getWorldPosition(new THREE.Vector3());
        const ball = liveA[`ball${side}`];
        const lock = feet[side].lockedWorldPos;
        const gy = groundAt(lock.x, lock.z, lastSupportY);
        const desired = ankle.clone().add(new THREE.Vector3(lock.x - ball.x, gy - ball.y, lock.z - ball.z));
        const leg = (lengths[side].thigh + lengths[side].shin) * 0.995;
        drop = Math.max(drop, dropFor(_hip, desired, leg));
      }
      if (drop <= 0.0008) break;
      b.Pelvis.getWorldPosition(_hip);
      const room = Math.max(0, _hip.y - (lastSupportY + hipStandY - 0.095));
      const stepDrop = Math.min(drop, room);
      if (stepDrop <= 0.0005) break;
      boy.position.y -= stepDrop;
      boyPos.y = boy.position.y;
      boy.updateMatrixWorld(true);
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        if (foot.locked || foot.phase === "stance") {
          const target = foot.lockedWorldPos.clone();
          target.y = groundAt(target.x, target.z, lastSupportY);
          plantFoot(side, target, foot.lockedYaw, boy);
        }
      }
    }
    // Pelvis height changed after the swing foot was posed; re-pose it so the
    // swing arc keeps its clearance instead of sinking with the pelvis.
    boy.updateMatrixWorld(true);
    for (const side of ["L", "R"]) {
      const foot = feet[side];
      if (foot.locked || foot.phase === "stance") continue;
      let soleTarget;
      if (foot.phase === "contact_confirm" && foot.plantTarget.lengthSq() > 0) {
        soleTarget = foot.plantTarget.clone();
        soleTarget.y = groundAt(soleTarget.x, soleTarget.z, lastSupportY);
      } else {
        soleTarget = swingSole(foot, boyPos, faceYaw, foot.phaseU);
      }
      plantFoot(side, soleTarget, faceYaw, boy);
    }
    b.Pelvis.getWorldPosition(_hip);
    // The pelvis is reset to standing height at the start of every pose, so
    // releasing a trailing foot used to snap it up by the whole reach drop.
    // Limit how fast it may rise and re-plant both feet at the carried height.
    if (pelvisCarryY !== null && _hip.y > pelvisCarryY + 0.006) {
      boy.position.y -= _hip.y - (pelvisCarryY + 0.006);
      boyPos.y = boy.position.y;
      boy.updateMatrixWorld(true);
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        let soleTarget;
        if (foot.locked || foot.phase === "stance") {
          soleTarget = foot.lockedWorldPos.clone();
          soleTarget.y = groundAt(soleTarget.x, soleTarget.z, lastSupportY);
          plantFoot(side, soleTarget, foot.lockedYaw, boy);
        } else if (foot.phase === "contact_confirm" && foot.plantTarget.lengthSq() > 0) {
          soleTarget = foot.plantTarget.clone();
          soleTarget.y = groundAt(soleTarget.x, soleTarget.z, lastSupportY);
          plantFoot(side, soleTarget, faceYaw, boy);
        } else {
          soleTarget = swingSole(foot, boyPos, faceYaw, foot.phaseU);
          plantFoot(side, soleTarget, faceYaw, boy);
        }
      }
      b.Pelvis.getWorldPosition(_hip);
    }
    pelvisCarryY = _hip.y;
    const standAfter = lastSupportY + hipStandY;
    const deltaAfter = _hip.y - standAfter;
    let clampDy = 0;
    if (deltaAfter < -0.095) clampDy = -0.095 - deltaAfter;
    else if (deltaAfter > PELVIS_RISE_MAX) clampDy = -(deltaAfter - PELVIS_RISE_MAX);
    if (Math.abs(clampDy) > 0.0005) {
      boy.position.y += clampDy;
      boyPos.y = boy.position.y;
      boy.updateMatrixWorld(true);
      for (const side of ["L", "R"]) {
        const foot = feet[side];
        if (foot.locked || foot.phase === "stance") {
          const target = foot.lockedWorldPos.clone();
          target.y = groundAt(target.x, target.z, lastSupportY);
          plantFoot(side, target, foot.lockedYaw, boy);
        }
      }
      b.Pelvis.getWorldPosition(_hip);
      pelvisCarryY = _hip.y;
    }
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
      let next = turnInPlace
        ? (foot.locked ? "stance" : "swing_forward")
        : phaseFromU(u, moving || speed > 0.04);
      if (foot.phase === "stance" && next !== "stance" && next !== "contact_confirm" && !oppositeInContact(side)) {
        next = "stance";
      }
      foot.phaseU = phaseLocalU(u, next);

      // A descending foot that has reached its foothold is planted right away,
      // so double support starts before the trailing leg runs out of reach.
      let plantTouch = false;
      if (next === "plant_descent" && !foot.locked && anchors && foot.plantTarget.lengthSq() > 0) {
        const ball = anchors[`ball${side}`];
        const ground = groundAt(ball.x, ball.z, boyPos.y);
        const near = Math.hypot(ball.x - foot.plantTarget.x, ball.z - foot.plantTarget.z) < 0.03;
        plantTouch = near && Math.abs(ball.y - ground) <= CONTACT_GAP_M;
      }
      if (plantTouch) {
        lockFoot(foot, foot.plantTarget, faceYaw);
        next = "stance";
      } else if (next === "stance" || next === "contact_confirm") {
        if (!foot.locked && anchors) {
          const ball = anchors[`ball${side}`];
          const ground = groundAt(ball.x, ball.z, boyPos.y);
          const gap = Math.abs(ball.y - ground);
          foot.contactAge += FIXED_DT;
          if (gap <= CONTACT_GAP_M || foot.contactAge > 0.05 || next === "stance") {
            const plant = foot.plantTarget.lengthSq() > 0 ? foot.plantTarget : ball;
            lockFoot(foot, plant, faceYaw);
          }
        }
      } else if (foot.locked) {
        if (!oppositeInContact(side)) {
          next = "stance";
        } else {
          const sole = anchors ? anchors[`ball${side}`] : foot.lockedWorldPos;
          releaseFoot(foot, sole);
          foot.plantTarget.copy(predictFoothold(side, boyPos, faceYaw, speed));
        }
      } else if (!foot.locked) {
        foot.plantTarget.copy(predictFoothold(side, boyPos, faceYaw, Math.max(speed, 0.4)));
      }

      if (foot.locked && anchors) {
        const ball = anchors[`ball${side}`];
        const dx = ball.x - foot.lockedWorldPos.x;
        const dz = ball.z - foot.lockedWorldPos.z;
        foot.stanceDriftMm = Math.hypot(dx, dz) * 1000;
        foot.lastSole.copy(ball);
        const horiz = horizHipToLock(side);
        const limit = horizReachLimit(side);
        if (speed > 0.08 && horiz > 0.90 * limit && oppositeInContact(side) && !foot.justLocked) {
          releaseFoot(foot, ball);
          foot.plantTarget.copy(predictFoothold(side, boyPos, faceYaw, speed));
          setPhase(foot, "lift");
          liftAge[side] = 0;
          continue;
        }
      }

      // A foot must never stay stuck in lift if support is still under it.
      const other = feet[side === "L" ? "R" : "L"];
      if (!foot.locked && !other.locked) {
        const plant = anchors ? anchors[`ball${side}`] : idlePlant(side, boyPos, faceYaw);
        lockFoot(foot, plant, faceYaw);
        setPhase(foot, "stance");
        liftAge[side] = 0;
        continue;
      }
      if (!foot.locked && (foot.phase === "lift" || next === "lift" || next === "swing_forward")) {
        liftAge[side] += FIXED_DT;
        if (liftAge[side] > 0.32) {
          foot.plantTarget.copy(predictFoothold(side, boyPos, faceYaw, Math.max(speed, 0.35)));
          setPhase(foot, "plant_descent");
          lockFoot(foot, foot.plantTarget, faceYaw);
          liftAge[side] = 0;
          continue;
        }
      } else {
        liftAge[side] = 0;
      }
      setPhase(foot, next);
      foot.justLocked = false;
    }
  }

  function bothPlanted() {
    return feet.L.locked && feet.R.locked;
  }

  function stepTurnInPlace(boyPos, dt) {
    const step = Math.sign(turnRemaining) * Math.min(Math.abs(turnRemaining), YAW_RATE * dt);
    yaw += step;
    turnRemaining -= step;
    pivotYawAccum += Math.abs(step);
    locoState = "Start";

    const swingSide = pivotSide;
    const plantSide = swingSide === "L" ? "R" : "L";
    const swing = feet[swingSide];
    const planted = feet[plantSide];
    if (!planted.locked) {
      lockFoot(planted, planted.lastSole.lengthSq() ? planted.lastSole : idlePlant(plantSide, boyPos, yaw), yaw);
      setPhase(planted, "stance");
    } else {
      setPhase(planted, "stance");
    }

    const stepIndex = Math.floor((Math.abs(yaw - (desiredYaw - turnRemaining - step)) ) / PIVOT_STEP);
    const u = (pivotYawAccum % PIVOT_STEP) / PIVOT_STEP;
    const activeSwing = (Math.floor(pivotYawAccum / PIVOT_STEP) % 2 === 0) ? "L" : "R";
    pivotSide = activeSwing;
    const swingFoot = feet[activeSwing];
    const stanceFoot = feet[activeSwing === "L" ? "R" : "L"];
    if (!stanceFoot.locked) lockFoot(stanceFoot, idlePlant(stanceFoot.side, boyPos, yaw), yaw);
    setPhase(stanceFoot, "stance");
    swingFoot.plantTarget.copy(idlePlant(activeSwing, boyPos, yaw));
    if (u < 0.18) {
      if (swingFoot.locked) releaseFoot(swingFoot, swingFoot.lastSole);
      swingFoot.phaseU = u / 0.18;
      setPhase(swingFoot, "lift");
    } else if (u < 0.58) {
      if (swingFoot.locked) releaseFoot(swingFoot, swingFoot.lastSole);
      swingFoot.phaseU = (u - 0.18) / 0.40;
      setPhase(swingFoot, "swing_forward");
    } else if (u < 0.84) {
      swingFoot.phaseU = (u - 0.58) / 0.26;
      setPhase(swingFoot, "plant_descent");
    } else {
      swingFoot.phaseU = (u - 0.84) / 0.16;
      setPhase(swingFoot, "contact_confirm");
      lockFoot(swingFoot, swingFoot.plantTarget, yaw);
      setPhase(swingFoot, "stance");
    }

    if (Math.abs(turnRemaining) < 0.02) {
      yaw += turnRemaining;
      turnRemaining = 0;
      settleIdleSoles(boyPos);
      if (bothPlanted()) {
        turnInPlace = false;
        locoState = "Idle";
        pivotYawAccum = 0;
      }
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
      const scale = clamp(intent.speed01 ?? 1, 0.18, 1.2);
      let cruise = MAX_SPEED;
      if (scale < 0.55) cruise = SLOW_SPEED;
      else if (scale > 1.02) cruise = FAST_SPEED;
      desiredSpeed = cruise * Math.min(1, inputLen);
      suddenStop = false;
      turnInPlace = false;
    } else if (!turnInPlace) {
      desiredSpeed = 0;
    }

    const yawErr = angDelta(yaw, desiredYaw);
    if (!turnInPlace && !wantMove && Math.abs(yawErr) > 0.08 && speed < 0.08) {
      turnInPlace = true;
      turnRemaining = yawErr;
      pivotYawAccum = 0;
      pivotSide = "L";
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
      const dx = nx - boyPos.x;
      const dz = nz - boyPos.z;
      let hold = false;
      for (const side of ["L", "R"]) {
        if (!feet[side].locked || oppositeInContact(side)) continue;
        const hip = bones()?.[`Thigh${side}`];
        if (!hip) continue;
        hip.getWorldPosition(_hip);
        const nextHoriz = Math.hypot(_hip.x + dx - feet[side].lockedWorldPos.x, _hip.z + dz - feet[side].lockedWorldPos.z);
        if (nextHoriz > horizReachLimit(side)) hold = true;
      }
      if (hold) {
        gaitDistance += Math.hypot(dx, dz);
        updateStride(speed);
        boyPos.y = dualFootRootY(boyPos);
        return { moved: 0, yaw };
      }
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

    if (locoState === "Start" && speed > 0.22) locoState = "Walk";
    if (locoState === "Stop" && speed <= 0.03) {
      speed = 0;
      if (bothPlanted()) {
        locoState = "Idle";
        settleIdleSoles(boyPos);
      }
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
      lastAnchorGapsMm: samples.length ? Object.fromEntries(
        (samples[samples.length - 1].soles || []).map((s) => [s.anchor, s.gapMm]),
      ) : {},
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
    pelvisCarryY = null;
    restCaptured = false;
    hipStandCaptured = false;
    pivotYawAccum = 0;
    pivotSide = "L";
    liftAge = { L: 0, R: 0 };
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
      pivotYawAccum = 0;
      pivotSide = "L";
      locoState = "Start";
    },
    /**
     * Advance locomotion at a fixed 1/60 s. `intent` is world-space move.
     */
    step(boyPos, dt, intent, tryMove) {
      captureRest();
      const result = integrate(boyPos, dt, intent, tryMove);
      if (!turnInPlace) updateFeetPhases(boyPos, yaw, intent.wantMove || speed > 0.04);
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
      const b0 = b;
      for (const side of ["L", "R"]) {
        const ankle = new THREE.Vector3();
        const hip = new THREE.Vector3();
        b[`Foot${side}`].getWorldPosition(ankle);
        b[`Thigh${side}`].getWorldPosition(hip);
        const _e = (bn) => bn.rotation.toArray().slice(0,3).map((v) => +(v*180/Math.PI).toFixed(1));
        report.feet[side] = {
          thighEuler: _e(b[`Thigh${side}`]), shinEuler: _e(b[`Shin${side}`]), footEuler: _e(b[`Foot${side}`]),
          knee: b[`Shin${side}`].getWorldPosition(new THREE.Vector3()).toArray(),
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
      report.ankleSole = { ...ankleSole };
      report.lens = lengths;
      for (const sd of ["L","R"]) { const a = new THREE.Vector3(); b0[`Foot${sd}`].getWorldPosition(a); report.feet[sd].hipAnkle = report.feet[sd].hip ? new THREE.Vector3().fromArray(report.feet[sd].hip).distanceTo(a) : null; }
      report.hipStandY = hipStandY;
      report.horiz = { L: [horizHipToLock("L"), horizReachLimit("L")], R: [horizHipToLock("R"), horizReachLimit("R")] };
      report.speed = speed;
      return report;
    },
    isIdleSettled: () => locoState === "Idle" && speed < 0.02 && bothPlanted(),
    ownsPose: () => true,
  };
}
