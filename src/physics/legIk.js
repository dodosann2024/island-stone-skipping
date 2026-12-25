import * as THREE from "three";

/**
 * Analytical 2-bone leg IK for the 18-bone straw-hat boy.
 * Knees flex on negative Shin.X. Bone local positions are never written,
 * so joint lengths cannot stretch.
 */

const _hip = new THREE.Vector3();
const _knee = new THREE.Vector3();
const _ankle = new THREE.Vector3();
const _target = new THREE.Vector3();
const _toTarget = new THREE.Vector3();
const _pole = new THREE.Vector3();
const _poleDir = new THREE.Vector3();
const _kneeGoal = new THREE.Vector3();
const _ankleGoal = new THREE.Vector3();
const _curDir = new THREE.Vector3();
const _desDir = new THREE.Vector3();
const _parentQ = new THREE.Quaternion();
const _boneQ = new THREE.Quaternion();
const _invQ = new THREE.Quaternion();
const _deltaQ = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);
const _yawAxis = new THREE.Vector3(0, 1, 0);
const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _soleN = new THREE.Vector3();
const _heel = new THREE.Vector3();
const _toe = new THREE.Vector3();
const _ball = new THREE.Vector3();
const _footDir = new THREE.Vector3();
const _desiredFoot = new THREE.Vector3();
const _euler = new THREE.Euler();
const _q = new THREE.Quaternion();

export const KNEE_FLEX_MIN = THREE.MathUtils.degToRad(-145);
export const KNEE_FLEX_MAX = THREE.MathUtils.degToRad(-2);
export const HIP_FLEX_MAX = THREE.MathUtils.degToRad(120);
export const ANKLE_PITCH_MIN = THREE.MathUtils.degToRad(-25);
export const ANKLE_PITCH_MAX = THREE.MathUtils.degToRad(45);

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

export function rotateBoneWorld(bone, worldDelta) {
  if (!bone?.parent) return;
  bone.parent.getWorldQuaternion(_parentQ);
  bone.getWorldQuaternion(_boneQ);
  _boneQ.premultiply(worldDelta);
  _invQ.copy(_parentQ).invert();
  bone.quaternion.copy(_invQ.multiply(_boneQ));
  bone.updateMatrixWorld(true);
}

export function aimChildAt(bone, child, childGoalWorld) {
  bone.getWorldPosition(_hip);
  child.getWorldPosition(_knee);
  _curDir.subVectors(_knee, _hip);
  _desDir.subVectors(childGoalWorld, _hip);
  if (_curDir.lengthSq() < 1e-10 || _desDir.lengthSq() < 1e-10) return;
  _curDir.normalize();
  _desDir.normalize();
  const dot = clamp(_curDir.dot(_desDir), -1, 1);
  if (dot > 0.999999) return;
  _deltaQ.setFromUnitVectors(_curDir, _desDir);
  rotateBoneWorld(bone, _deltaQ);
}

export function measureLegLengths(bones, side) {
  const thigh = bones[`Thigh${side}`];
  const shin = bones[`Shin${side}`];
  const foot = bones[`Foot${side}`];
  thigh.getWorldPosition(_hip);
  shin.getWorldPosition(_knee);
  foot.getWorldPosition(_ankle);
  return {
    thigh: _hip.distanceTo(_knee),
    shin: _knee.distanceTo(_ankle),
  };
}

export function kneeFlexRad(bones, side) {
  return bones[`Shin${side}`].rotation.x;
}

export function solveTwoBonePositions(hip, target, pole, lenThigh, lenShin) {
  _toTarget.subVectors(target, hip);
  let dist = _toTarget.length();
  const maxReach = (lenThigh + lenShin) * 0.996;
  const minReach = Math.abs(lenThigh - lenShin) + 0.0008;
  dist = clamp(dist, minReach, maxReach);
  if (_toTarget.lengthSq() < 1e-12) _toTarget.set(0, -1, 0);
  else _toTarget.normalize();

  const cosHip = clamp((lenThigh * lenThigh + dist * dist - lenShin * lenShin) / (2 * lenThigh * dist), -1, 1);
  const hipAng = Math.acos(cosHip);

  _poleDir.subVectors(pole, hip);
  _poleDir.addScaledVector(_toTarget, -_poleDir.dot(_toTarget));
  if (_poleDir.lengthSq() < 1e-10) {
    _poleDir.set(-_toTarget.z, 0, _toTarget.x);
    if (_poleDir.lengthSq() < 1e-10) _poleDir.set(0, 0, 1);
  }
  _poleDir.normalize();

  _kneeGoal.copy(hip).addScaledVector(_toTarget, Math.cos(hipAng) * lenThigh).addScaledVector(_poleDir, Math.sin(hipAng) * lenThigh);
  _ankleGoal.copy(hip).addScaledVector(_toTarget, dist);
  return {
    knee: _kneeGoal.clone(),
    ankle: _ankleGoal.clone(),
    reach: dist,
    hipAng,
  };
}

function kneeFlexDeg(thigh, shin, foot) {
  thigh.getWorldPosition(_hip);
  shin.getWorldPosition(_knee);
  foot.getWorldPosition(_ankle);
  _curDir.subVectors(_hip, _knee).normalize();
  _desDir.subVectors(_ankle, _knee).normalize();
  const ang = THREE.MathUtils.radToDeg(Math.acos(clamp(_curDir.dot(_desDir), -1, 1)));
  return 180 - ang;
}

function clampKneeLocal(thigh, shin, foot) {
  // Never rewrite XYZ euler after world IK — decomposition folds this rig to -145°.
  const flex = kneeFlexDeg(thigh, shin, foot);
  if (flex >= 2 && flex <= 145) return flex;
  if (flex < 2) {
    shin.rotateX(-THREE.MathUtils.degToRad(4));
    shin.updateMatrixWorld(true);
  }
  return kneeFlexDeg(thigh, shin, foot);
}

function clampHipLocal(thigh, side) {
  // Disabled for L1 diagnosis: local euler X is not the hip flexion axis on this rig,
  // so this clamp moved correctly aimed knees when the pelvis was lowered.
  return;
  // Keep hip motion on the verified flexion axis without rebuilding the quaternion.
  const x = thigh.rotation.x;
  const xMin = THREE.MathUtils.degToRad(-25);
  const xMax = HIP_FLEX_MAX;
  if (x < xMin) thigh.rotateX(xMin - x);
  else if (x > xMax) thigh.rotateX(xMax - x);
  thigh.updateMatrixWorld(true);
}

function clampAnkleLocal(foot) {
  const x = foot.rotation.x;
  if (x < ANKLE_PITCH_MIN) foot.rotateX(ANKLE_PITCH_MIN - x);
  else if (x > ANKLE_PITCH_MAX) foot.rotateX(ANKLE_PITCH_MAX - x);
  foot.updateMatrixWorld(true);
}

/**
 * Plant / swing a foot so the ankle reaches `ankleTarget`.
 * Pole is character-forward so the knee never inverts.
 */
export function solveLegIk(bones, side, ankleTarget, yaw, lengths) {
  const thigh = bones[`Thigh${side}`];
  const shin = bones[`Shin${side}`];
  const foot = bones[`Foot${side}`];
  if (!thigh || !shin || !foot) return null;

  thigh.getWorldPosition(_hip);
  _fwd.set(Math.sin(yaw), 0, Math.cos(yaw));
  _pole.copy(_hip).addScaledVector(_fwd, 0.28);
  _pole.y -= 0.04;

  const solved = solveTwoBonePositions(_hip, ankleTarget, _pole, lengths.thigh, lengths.shin);
  aimChildAt(thigh, shin, solved.knee);
  clampHipLocal(thigh, side);
  shin.updateMatrixWorld(true);
  aimChildAt(shin, foot, solved.ankle);
  clampKneeLocal(thigh, shin, foot);
  foot.updateMatrixWorld(true);

  // If the knee still folded the wrong way, rebuild with an explicit forward pole.
  if (kneeFlexDeg(thigh, shin, foot) < 1 || shin.rotation.x > 0.02) {
    thigh.getWorldPosition(_hip);
    _pole.copy(_hip).addScaledVector(_fwd, 0.42);
    const retry = solveTwoBonePositions(_hip, ankleTarget, _pole, lengths.thigh, lengths.shin);
    aimChildAt(thigh, shin, retry.knee);
    clampHipLocal(thigh, side);
    aimChildAt(shin, foot, retry.ankle);
    clampKneeLocal(thigh, shin, foot);
  }

  foot.getWorldPosition(_ankle);
  return {
    ankle: _ankle.clone(),
    reach: solved.reach,
    kneeFlexDeg: kneeFlexDeg(thigh, shin, foot),
  };
}

export function alignFootToGround(bones, side, yaw, bodyProxies, pitchBias = 0, bindNormal = null, groundYAt = null, refineGaps = false) {
  const foot = bones[`Foot${side}`];
  if (!foot || !bodyProxies) return;
  bodyProxies.update();
  const normals = bodyProxies.getSoleNormals();
  const live = normals[side];
  if (live) {
    _soleN.copy(live).normalize();
    // Match the bind-pose sole normal. Left/right windings are opposite on this rig,
    // so forcing both toward +Y flips one foot.
    const targetN = bindNormal ? _up.copy(bindNormal).applyAxisAngle(_yawAxis, yaw).normalize() : _up.set(0, 1, 0);
    if (!bindNormal && _soleN.y < 0) _soleN.negate();
    const alignDot = clamp(_soleN.dot(targetN), -1, 1);
    if (alignDot < 0.999) {
      _deltaQ.setFromUnitVectors(_soleN, targetN);
      rotateBoneWorld(foot, _deltaQ);
    }
    _up.set(0, 1, 0);
  }

  bodyProxies.update();
  const anchors = bodyProxies.getSoleAnchors();
  _heel.copy(anchors[`heel${side}`]);
  _toe.copy(anchors[`toe${side}`]);
  _footDir.subVectors(_toe, _heel);
  _footDir.y = 0;
  if (_footDir.lengthSq() > 1e-8) {
    _footDir.normalize();
    _desiredFoot.set(Math.sin(yaw), 0, Math.cos(yaw));
    if (_footDir.dot(_desiredFoot) < 0) _footDir.negate();
    const yawDot = clamp(_footDir.dot(_desiredFoot), -1, 1);
    if (yawDot < 0.999) {
      _deltaQ.setFromUnitVectors(_footDir, _desiredFoot);
      rotateBoneWorld(foot, _deltaQ);
    }
  }

  // Level the heel-ball support plane on flat ground, then trim pitch so
  // heel, ball, and toe all sit within a few millimetres of that plane.
  bodyProxies.update();
  const flat = bodyProxies.getSoleAnchors();
  const heelY = flat[`heel${side}`].y;
  const ballY = flat[`ball${side}`].y;
  const toeY = flat[`toe${side}`].y;
  const supportLen = Math.max(0.03, flat[`heel${side}`].distanceTo(flat[`ball${side}`]));
  let pitch = Math.atan2(ballY - heelY, supportLen);
  if (typeof groundYAt === "function") {
    const heelGap = heelY - groundYAt(flat[`heel${side}`].x, flat[`heel${side}`].z, heelY);
    const ballGap = ballY - groundYAt(flat[`ball${side}`].x, flat[`ball${side}`].z, ballY);
    pitch = Math.atan2(ballGap - heelGap, supportLen);
  }
  _right.set(Math.cos(yaw), 0, -Math.sin(yaw));
  if (Math.abs(pitch) > 0.003) {
    _q.setFromAxisAngle(_right, pitch);
    rotateBoneWorld(foot, _q);
    bodyProxies.update();
    const after = bodyProxies.getSoleAnchors();
    if (Math.abs(after[`ball${side}`].y - after[`heel${side}`].y) > Math.abs(ballY - heelY) + 0.0015) {
      _q.setFromAxisAngle(_right, -2 * pitch);
      rotateBoneWorld(foot, _q);
    }
  }
  bodyProxies.update();
  const leveled = bodyProxies.getSoleAnchors();
  const heel2 = leveled[`heel${side}`].y;
  const ball2 = leveled[`ball${side}`].y;
  const toe2 = leveled[`toe${side}`].y;
  const toeLen = Math.max(0.03, leveled[`ball${side}`].distanceTo(leveled[`toe${side}`]));
  const toePitch = Math.atan2(toe2 - (heel2 + ball2) * 0.5, toeLen);
  if (Math.abs(toePitch) > 0.01) {
    _q.setFromAxisAngle(_right, clamp(toePitch, -0.08, 0.08));
    rotateBoneWorld(foot, _q);
    bodyProxies.update();
    const check = bodyProxies.getSoleAnchors();
    const span = Math.max(check[`heel${side}`].y, check[`ball${side}`].y, check[`toe${side}`].y)
      - Math.min(check[`heel${side}`].y, check[`ball${side}`].y, check[`toe${side}`].y);
    const prevSpan = Math.max(heel2, ball2, toe2) - Math.min(heel2, ball2, toe2);
    if (span > prevSpan + 0.001) {
      _q.setFromAxisAngle(_right, -clamp(toePitch, -0.08, 0.08));
      rotateBoneWorld(foot, _q);
    }
  }
  // If the toe is still the high point, plantarflex a few degrees and keep the better pose.
  bodyProxies.update();
  const pre = bodyProxies.getSoleAnchors();
  const toeHigh = pre[`toe${side}`].y - Math.min(pre[`heel${side}`].y, pre[`ball${side}`].y);
  if (toeHigh > 0.004) {
    _right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    const mag = Math.min(0.16, toeHigh * 6.0);
    let bestSign = -1;
    let bestScore = toeHigh;
    for (const sign of [-1, 1]) {
      _q.setFromAxisAngle(_right, sign * mag);
      rotateBoneWorld(foot, _q);
      bodyProxies.update();
      const post = bodyProxies.getSoleAnchors();
      const score = Math.max(post[`heel${side}`].y, post[`ball${side}`].y, post[`toe${side}`].y)
        - Math.min(post[`heel${side}`].y, post[`ball${side}`].y, post[`toe${side}`].y);
      if (score < bestScore) {
        bestScore = score;
        bestSign = sign;
      }
      _q.setFromAxisAngle(_right, -sign * mag);
      rotateBoneWorld(foot, _q);
    }
    if (bestScore < toeHigh - 0.0004) {
      _q.setFromAxisAngle(_right, bestSign * mag);
      rotateBoneWorld(foot, _q);
    }
  }

  // Pitch the planted sole to minimize the ground-gap span across heel, ball,
  // and toe so the subsequent vertical settle seats all three anchors cleanly.
  if (refineGaps && typeof groundYAt === "function") {
    bodyProxies.update();
    const keys = [`heel${side}`, `ball${side}`, `toe${side}`];
    const a0 = bodyProxies.getSoleAnchors();
    const g0 = keys.map((k) => groundYAt(a0[k].x, a0[k].z, a0[k].y));
    const spanOf = (a) => {
      let lo = Infinity;
      let hi = -Infinity;
      for (let i = 0; i < 3; i++) {
        const g = a[keys[i]].y - g0[i];
        if (g < lo) lo = g;
        if (g > hi) hi = g;
      }
      return { lo, span: hi - lo };
    };
    const base = spanOf(a0);
    if (base.lo < 0.018 && base.span > 0.003) {
      let bestSpan = base.span;
      let bestAngle = 0;
      _right.set(Math.cos(yaw), 0, -Math.sin(yaw));
      const tryAngle = (ang) => {
        _q.setFromAxisAngle(_right, ang);
        rotateBoneWorld(foot, _q);
        bodyProxies.update();
        const sc = spanOf(bodyProxies.getSoleAnchors()).span;
        _q.setFromAxisAngle(_right, -ang);
        rotateBoneWorld(foot, _q);
        if (sc < bestSpan - 0.0002) {
          bestSpan = sc;
          bestAngle = ang;
        }
        return sc;
      };
      const spPos = tryAngle(0.035);
      const spNeg = tryAngle(-0.035);
      const dir = spPos < spNeg ? 1 : -1;
      for (const mag of [0.018, 0.065, 0.10, 0.14]) {
        tryAngle(dir * mag);
      }
      if (bestAngle !== 0) {
        _q.setFromAxisAngle(_right, bestAngle);
        rotateBoneWorld(foot, _q);
        bodyProxies.update();
      }
    }
  }

  if (Math.abs(pitchBias) > 1e-4) {
    _right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    _q.setFromAxisAngle(_right, pitchBias);
    rotateBoneWorld(foot, _q);
  }
  // Keep the flattened sole; ankle limits are enforced by the pitch solve, not euler rewrites.
}

export function ankleTargetFromSole(desiredSole, bones, side, bodyProxies) {
  const foot = bones[`Foot${side}`];
  foot.getWorldPosition(_ankle);
  bodyProxies.update();
  const anchors = bodyProxies.getSoleAnchors();
  _ball.copy(anchors[`ball${side}`]);
  _target.copy(desiredSole).sub(_ball).add(_ankle);
  return _target.clone();
}

export function lowestSole(anchors, side) {
  const heel = anchors[`heel${side}`];
  const ball = anchors[`ball${side}`];
  const toe = anchors[`toe${side}`];
  if (heel.y <= ball.y && heel.y <= toe.y) return heel;
  if (ball.y <= toe.y) return ball;
  return toe;
}

/**
 * Fast zero-raycast foot alignment to a world yaw and exact rocker sole pitch.
 *   pitchRad > 0 : toes UP / dorsiflexion (heel-first contact)
 *   pitchRad = 0 : flat sole parallel to horizontal ground
 *   pitchRad < 0 : heel UP / plantarflexion (ball push-off)
 */
export function alignFootToPitch(bones, side, yaw, pitchRad, bodyProxies, bindSoleNormal = null) {
  const foot = bones[`Foot${side}`];
  if (!foot || !bodyProxies) return;

  // 1) Level sole normal to world +Y
  if (bindSoleNormal) {
    foot.getWorldQuaternion(_boneQ);
    _soleN.copy(bindSoleNormal).applyQuaternion(_boneQ).normalize();
  } else {
    bodyProxies.update();
    const normals = bodyProxies.getSoleNormals();
    _soleN.copy(normals[side] || _up);
  }
  if (_soleN.lengthSq() > 1e-6) {
    _soleN.normalize();
    if (_soleN.y < 0) _soleN.negate();
    if (_soleN.dot(_up) < 0.99999) {
      _deltaQ.setFromUnitVectors(_soleN, _up);
      rotateBoneWorld(foot, _deltaQ);
    }
  }

  // 2) Align horizontal heel->toe heading to desired yaw
  bodyProxies.update();
  const anchors = bodyProxies.getSoleAnchors();
  _heel.copy(anchors[`heel${side}`]);
  _toe.copy(anchors[`toe${side}`]);
  _footDir.subVectors(_toe, _heel);
  _footDir.y = 0;
  _desiredFoot.set(Math.sin(yaw), 0, Math.cos(yaw));
  if (_footDir.lengthSq() > 1e-6) {
    _footDir.normalize();
    const crossY = _footDir.z * _desiredFoot.x - _footDir.x * _desiredFoot.z;
    const dot = clamp(_footDir.dot(_desiredFoot), -1, 1);
    const dyaw = Math.atan2(crossY, dot);
    if (Math.abs(dyaw) > 1e-4) {
      _q.setFromAxisAngle(_yawAxis, dyaw);
      rotateBoneWorld(foot, _q);
    }
  }

  // 3) Apply rocker pitch around boy's right axis (-cos(yaw), 0, sin(yaw)):
  //    right x forward = +up, so +pitchRad lifts the toes UP (dorsiflexion).
  if (Math.abs(pitchRad) > 1e-4) {
    _right.set(-Math.cos(yaw), 0, Math.sin(yaw));
    _q.setFromAxisAngle(_right, pitchRad);
    rotateBoneWorld(foot, _q);
  }
}

/**
 * Compute ankle world target so a chosen sole anchor ('heel' | 'ball' | 'toe')
 * lands at desiredAnchorWorld.
 */
export function ankleTargetFromPivot(desiredAnchorWorld, bones, side, bodyProxies, pivotKey = "ball") {
  const foot = bones[`Foot${side}`];
  foot.getWorldPosition(_ankle);
  bodyProxies.update();
  const anchors = bodyProxies.getSoleAnchors();
  const key = `${pivotKey}${side}`;
  _ball.copy(anchors[key] || anchors[`ball${side}`]);
  _target.copy(desiredAnchorWorld).sub(_ball).add(_ankle);
  return _target.clone();
}


/**
 * Measure live world-space bone stretch (mm) relative to bind leg lengths.
 * Because solveLegIk / alignFootToPitch only apply pure rotations and never write
 * bone.position, maxStretchMm is guaranteed 0.00 mm.
 */
export function measureBoneStretchMm(bones, bindLengths) {
  const out = { maxStretchMm: 0, L: null, R: null };
  for (const side of ["L", "R"]) {
    const ref = bindLengths?.[side];
    if (!ref) continue;
    const live = measureLegLengths(bones, side);
    const thighMm = Math.abs(live.thigh - ref.thigh) * 1000;
    const shinMm = Math.abs(live.shin - ref.shin) * 1000;
    out[side] = { thighStretchMm: +thighMm.toFixed(4), shinStretchMm: +shinMm.toFixed(4) };
    if (thighMm > out.maxStretchMm) out.maxStretchMm = thighMm;
    if (shinMm > out.maxStretchMm) out.maxStretchMm = shinMm;
  }
  out.maxStretchMm = +out.maxStretchMm.toFixed(4);
  return out;
}
