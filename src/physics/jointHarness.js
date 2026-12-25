// Ported read-only from PR #6 / l1-review jointHarness.js (DEF-023), with bind-normal lookup adapted.
import * as THREE from "three";

/**
 * Live runtime joint-capability and biomechanical fault-detection harness.
 *
 * All detectors are anchored to the true bind pose (skeleton.pose()) captured at
 * initialization so pre-existing faults cannot cause false passes:
 *  1. Signed knee flexion around the local anatomical knee hinge axis (catches inversion/hyperextension).
 *  2. Non-degenerate sole normal + world-up + ankle-above-sole foot flip detection.
 *  3. Rest-length bone stretch detection against bind-pose segment lengths.
 *  4. Foot ground penetration detection across all 6 virtual sole anchors.
 *  5. Stance foot slide detection (horizontal world drift while planted).
 *  6. Abnormal pelvis drop detection relative to bind standing pelvis height above ground.
 */

const LENGTH_PAIRS = [
  ["Pelvis", "ThighL"],
  ["Pelvis", "ThighR"],
  ["ThighL", "ShinL"],
  ["ThighR", "ShinR"],
  ["ShinL", "FootL"],
  ["ShinR", "FootR"],
  ["Chest", "UpperArmL"],
  ["Chest", "UpperArmR"],
  ["UpperArmL", "ForearmL"],
  ["UpperArmR", "ForearmR"],
  ["ForearmL", "HandL"],
  ["ForearmR", "HandR"],
  ["Pelvis", "Spine"],
  ["Spine", "Chest"],
  ["Chest", "Neck"],
  ["Neck", "Head"],
];

const KNEE_INVERT_DEG = -4.0;
const FOOT_FLIP_MIN_UP = 0.35; // > ~70 deg tilt or upside-down
const BONE_STRETCH_MAX_MM = 0.5;
const FOOT_PENETRATION_MIN_MM = -5.0;
const STANCE_SLIDE_MAX_MM = 5.0;
const ABNORMAL_PELVIS_DROP_MM = 35.0;

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _hingeW = new THREE.Vector3();
const _cross = new THREE.Vector3();
const _q = new THREE.Quaternion();

function snapshot(bones) {
  const snap = {};
  for (const [name, bone] of Object.entries(bones)) {
    snap[name] = { q: bone.quaternion.clone(), p: bone.position.clone() };
  }
  return snap;
}

function restore(bones, snap) {
  for (const [name, bone] of Object.entries(bones)) {
    const s = snap[name];
    if (!s) continue;
    bone.quaternion.copy(s.q);
    bone.position.copy(s.p);
  }
}

function measureLengths(bones) {
  const out = {};
  for (const [a, b] of LENGTH_PAIRS) {
    if (!bones[a] || !bones[b]) continue;
    bones[a].getWorldPosition(_a);
    bones[b].getWorldPosition(_b);
    out[`${a}-${b}`] = _a.distanceTo(_b);
  }
  return out;
}

function maxStretchMm(refLengths, liveLengths) {
  let max = 0;
  let worstJoint = null;
  const rows = [];
  for (const key of Object.keys(refLengths)) {
    if (liveLengths[key] == null) continue;
    const dMm = Math.abs((liveLengths[key] - refLengths[key]) * 1000);
    if (dMm > max) {
      max = dMm;
      worstJoint = key;
    }
    rows.push({ joint: key, refM: refLengths[key], liveM: liveLengths[key], deltaMm: dMm });
  }
  return { maxDeltaMm: max, worstJoint, rows };
}

/**
 * Signed knee flexion angle (degrees) in the leg's sagittal plane around the
 * bind-pose local anatomical knee hinge axis.
 *   0 deg   = straight leg (shin aligned with thigh)
 *  > 0 deg  = anatomical backward flexion (shin folds toward back of thigh)
 *  < 0 deg  = hyperextension / knee inversion (shin bends forward)
 */
function measureSignedKnee(bones, side, bindCal) {
  const thigh = bones[`Thigh${side}`];
  const shin = bones[`Shin${side}`];
  const foot = bones[`Foot${side}`];
  thigh.getWorldPosition(_a);
  shin.getWorldPosition(_b);
  foot.getWorldPosition(_c);

  const thighDir = _v1.subVectors(_b, _a).normalize();
  const shinDir = _v2.subVectors(_c, _b).normalize();

  // World-space anatomical flexion axis riding on the live Thigh bone.
  thigh.getWorldQuaternion(_q);
  _hingeW.copy(bindCal.kneeHingeLocal[side]).applyQuaternion(_q).normalize();

  // Project thighDir and shinDir onto the sagittal plane perpendicular to hingeW.
  const tProj = thighDir.clone().addScaledVector(_hingeW, -thighDir.dot(_hingeW));
  const sProj = shinDir.clone().addScaledVector(_hingeW, -shinDir.dot(_hingeW));
  if (tProj.lengthSq() > 1e-8) tProj.normalize();
  if (sProj.lengthSq() > 1e-8) sProj.normalize();

  _cross.crossVectors(tProj, sProj);
  const sinA = _hingeW.dot(_cross);
  const cosA = THREE.MathUtils.clamp(tProj.dot(sProj), -1, 1);
  const signedFlexDeg = THREE.MathUtils.radToDeg(Math.atan2(sinA, cosA));

  // Also compute unsigned 3D angle for diagnostic comparison
  const unsignedFlexDeg = THREE.MathUtils.radToDeg(
    Math.acos(THREE.MathUtils.clamp(thighDir.dot(shinDir), -1, 1))
  );

  return {
    inverted: signedFlexDeg < KNEE_INVERT_DEG,
    signedFlexDeg,
    flexDeg: signedFlexDeg, // backwards-compatible alias, now properly signed
    unsignedFlexDeg,
    hingeAxisWorld: _hingeW.toArray(),
    bendAxis: _cross.toArray(),
  };
}

/**
 * Audited foot flip detector:
 * Uses the true bind-derived upward sole normal (guaranteed +Y in bind pose for both L & R),
 * plus ankle-above-sole geometric check so pitch/roll inversion cannot slip past.
 */
function measureFootFlip(bones, anchors, side, bindNormals, liveNormals) {
  const foot = bones[`Foot${side}`];
  const heel = anchors[`heel${side}`];
  const ball = anchors[`ball${side}`];
  const toe = anchors[`toe${side}`];
  const live = liveNormals?.[side];
  const bind = bindNormals?.[side];

  const worldUpDot = live ? live.y : 1;
  const bindAlign = live && bind ? live.dot(bind) : 1;
  let ankleBelowSole = false;
  if (foot && heel && ball && toe) {
    foot.getWorldPosition(_a);
    const maxSoleY = Math.max(heel.y, ball.y, toe.y);
    const minSoleY = Math.min(heel.y, ball.y, toe.y);
    // In upright stance, ankle sits ~55mm above the sole; if ankle drops below the sole plane, foot is flipped.
    if (_a.y < minSoleY - 0.005 || (worldUpDot < 0 && _a.y < maxSoleY)) {
      ankleBelowSole = true;
    }
  }
  const tiltDeg = live ? THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(worldUpDot, -1, 1))) : 0;
  const flipped = worldUpDot < FOOT_FLIP_MIN_UP || bindAlign < FOOT_FLIP_MIN_UP || ankleBelowSole;

  return {
    flipped,
    soleAlign: bindAlign,
    soleNormalY: live?.y ?? null,
    soleNormal: live ? live.toArray() : null,
    tiltDeg,
    ankleBelowSole,
    heelY: heel?.y ?? null,
    ballY: ball?.y ?? null,
    toeY: toe?.y ?? null,
  };
}

export function createJointHarness(ctx) {
  const { getBones, getBoy, getMixer, bodyProxies } = ctx;

  // Capture bind-pose reference calibration once using skeleton.pose()
  function captureBindCalibration() {
    const bones = getBones();
    const boy = getBoy();
    const mesh = bodyProxies?.mesh;
    const snap = snapshot(bones);
    const savedPos = boy ? boy.position.clone() : null;
    const savedQuat = boy ? boy.quaternion.clone() : null;

    if (boy) {
      boy.position.set(0, 0, 0);
      boy.quaternion.identity();
    }
    if (mesh?.skeleton) mesh.skeleton.pose();
    boy?.updateMatrixWorld(true);
    bodyProxies?.update();

    const refLengths = measureLengths(bones);
    // Bind sole normals sampled while skeleton.pose() is active (bodyProxies has no getBindSoleNormals on this branch).
    const bindSoleNormals = bodyProxies.getBindSoleNormals ? bodyProxies.getBindSoleNormals() : bodyProxies.getSoleNormals();
    const anchors = bodyProxies.getSoleAnchors();
    const minSoleY = Math.min(
      anchors.heelL.y, anchors.ballL.y, anchors.toeL.y,
      anchors.heelR.y, anchors.ballR.y, anchors.toeR.y
    );
    bones.Pelvis.getWorldPosition(_a);
    const bindPelvisAboveGroundM = _a.y - minSoleY;

    // Determine anatomical forward (+Z in bind pose) from heel -> toe so hinge axis is exact
    const fwdW = new THREE.Vector3()
      .subVectors(anchors.toeL, anchors.heelL)
      .add(new THREE.Vector3().subVectors(anchors.toeR, anchors.heelR));
    fwdW.y = 0;
    if (fwdW.lengthSq() < 1e-6) fwdW.set(0, 0, 1);
    fwdW.normalize();

    const kneeHingeLocal = {};
    for (const side of ["L", "R"]) {
      const thigh = bones[`Thigh${side}`];
      const shin = bones[`Shin${side}`];
      thigh.getWorldPosition(_a);
      shin.getWorldPosition(_b);
      const thighDirW = _v1.subVectors(_b, _a).normalize();
      // Right-hand rule: rotating thighDirW (~ -Y) toward -fwdW (~ -Z) around hingeW gives positive angle.
      // (-Y) x (-Z) = +X.
      const negFwd = fwdW.clone().negate();
      const hingeW = new THREE.Vector3().crossVectors(thighDirW, negFwd).normalize();
      thigh.getWorldQuaternion(_q);
      kneeHingeLocal[side] = hingeW.clone().applyQuaternion(_q.invert()).normalize();
    }

    // Restore live pose
    if (boy && savedPos && savedQuat) {
      boy.position.copy(savedPos);
      boy.quaternion.copy(savedQuat);
    }
    restore(bones, snap);
    boy?.updateMatrixWorld(true);
    bodyProxies?.update();

    return {
      refLengths,
      bindSoleNormals,
      bindPelvisAboveGroundM,
      kneeHingeLocal,
    };
  }

  let bindCal = null;
  function ensureBindCal() {
    if (!bindCal) bindCal = captureBindCalibration();
    return bindCal;
  }

  function withPausedMixer(fn) {
    const mixer = getMixer?.();
    const boy = getBoy?.();
    const was = mixer ? mixer.timeScale : 1;
    if (mixer) mixer.timeScale = 0;
    const bones = getBones();
    const snap = snapshot(bones);
    const savedPos = boy ? boy.position.clone() : null;
    const savedQuat = boy ? boy.quaternion.clone() : null;
    try {
      return fn(bones, boy);
    } finally {
      if (boy && savedPos && savedQuat) {
        boy.position.copy(savedPos);
        boy.quaternion.copy(savedQuat);
      }
      restore(bones, snap);
      boy?.updateMatrixWorld(true);
      bodyProxies?.update();
      if (mixer) mixer.timeScale = was;
    }
  }

  function checkFootPenetration(anchors, groundYOrFn, thresholdMm = FOOT_PENETRATION_MIN_MM) {
    const sampleY = typeof groundYOrFn === "function"
      ? groundYOrFn
      : () => (typeof groundYOrFn === "number" ? groundYOrFn : 0);
    let minGapMm = Infinity;
    let worstAnchor = null;
    const gaps = {};
    for (const key of ["heelL", "ballL", "toeL", "heelR", "ballR", "toeR"]) {
      const p = anchors[key];
      if (!p) continue;
      const gy = sampleY(p.x, p.z, p.y);
      const gapMm = (p.y - gy) * 1000;
      gaps[key] = gapMm;
      if (gapMm < minGapMm) {
        minGapMm = gapMm;
        worstAnchor = key;
      }
    }
    return {
      penetrating: minGapMm < thresholdMm,
      minGapMm,
      worstAnchor,
      thresholdMm,
      gaps,
    };
  }

  function checkStanceSlide(lockedPos, livePos, thresholdMm = STANCE_SLIDE_MAX_MM) {
    const driftMm = Math.hypot(livePos.x - lockedPos.x, livePos.z - lockedPos.z) * 1000;
    return {
      sliding: driftMm > thresholdMm,
      driftMm,
      thresholdMm,
    };
  }

  function checkPelvisDrop(bones, supportY, thresholdMm = ABNORMAL_PELVIS_DROP_MM) {
    const cal = ensureBindCal();
    bones.Pelvis.getWorldPosition(_a);
    const liveAboveGroundM = _a.y - supportY;
    const dropMm = (cal.bindPelvisAboveGroundM - liveAboveGroundM) * 1000;
    return {
      abnormalDrop: dropMm > thresholdMm,
      dropMm,
      liveAboveGroundM,
      bindAboveGroundM: cal.bindPelvisAboveGroundM,
      thresholdMm,
    };
  }

  function measure(label, bones, opts = {}) {
    const cal = ensureBindCal();
    bodyProxies.update();
    const liveLens = measureLengths(bones);
    const stretch = maxStretchMm(cal.refLengths, liveLens);
    const anchors = bodyProxies.getSoleAnchors();
    const liveNormals = bodyProxies.getUpSoleNormals ? bodyProxies.getUpSoleNormals() : bodyProxies.getSoleNormals();

    const out = {
      label,
      stretchMm: stretch.maxDeltaMm,
      worstStretchJoint: stretch.worstJoint,
      stretched: stretch.maxDeltaMm > BONE_STRETCH_MAX_MM,
      stretchRows: stretch.rows,
      kneeL: measureSignedKnee(bones, "L", cal),
      kneeR: measureSignedKnee(bones, "R", cal),
      footL: measureFootFlip(bones, anchors, "L", cal.bindSoleNormals, liveNormals),
      footR: measureFootFlip(bones, anchors, "R", cal.bindSoleNormals, liveNormals),
      anchors,
    };

    if (opts.groundY !== undefined) {
      out.penetration = checkFootPenetration(anchors, opts.groundY);
      const supportY = typeof opts.groundY === "function"
        ? opts.groundY(anchors.ballL.x, anchors.ballL.z, anchors.ballL.y)
        : opts.groundY;
      out.pelvisDrop = checkPelvisDrop(bones, supportY);
    }
    if (opts.lockedBallL) {
      out.slideL = checkStanceSlide(opts.lockedBallL, anchors.ballL);
    }
    if (opts.lockedBallR) {
      out.slideR = checkStanceSlide(opts.lockedBallR, anchors.ballR);
    }
    return out;
  }

  function runCapabilityTests() {
    ensureBindCal();
    return withPausedMixer((bones, boy) => {
      boy.updateMatrixWorld(true);
      const original = snapshot(bones);
      const results = [];

      const run = (label, poser) => {
        restore(bones, original);
        poser(bones);
        boy.updateMatrixWorld(true);
        results.push(measure(label, bones));
      };

      // Anatomical backward flexion on this rig uses negative Shin.rotation.x.
      run("both_legs_bend", (b) => {
        b.ThighL.rotation.x -= 0.85;
        b.ThighR.rotation.x -= 0.85;
        b.ShinL.rotation.x -= 1.15;
        b.ShinR.rotation.x -= 1.15;
      });
      run("single_leg_lift_L", (b) => {
        b.ThighL.rotation.x -= 1.05;
        b.ShinL.rotation.x -= 0.55;
      });
      run("feet_split_height_12cm", (b) => {
        b.ThighL.rotation.x -= 0.95;
        b.ShinL.rotation.x -= 1.15;
        b.FootL.rotation.x += 0.12;
      });
      for (const deg of [30, 60, 90]) {
        const rad = THREE.MathUtils.degToRad(deg);
        run(`knee_bend_${deg}`, (b) => {
          b.ShinL.rotation.x -= rad;
          b.ShinR.rotation.x -= rad;
          b.FootL.rotation.x += rad * 0.55;
          b.FootR.rotation.x += rad * 0.55;
        });
      }
      run("foot_sole_slope_18deg", (b) => {
        b.FootL.rotation.x += THREE.MathUtils.degToRad(18);
        b.FootR.rotation.x += THREE.MathUtils.degToRad(18);
      });

      return {
        tests: results,
        anyStretch: results.some((r) => r.stretched),
        anyKneeInvert: results.some((r) => r.kneeL.inverted || r.kneeR.inverted),
        anyFootFlip: results.some((r) => r.footL.flipped || r.footR.flipped),
        maxStretchMm: Math.max(...results.map((r) => r.stretchMm)),
      };
    });
  }

  /**
   * Active negative-fault test suite: injects all 6 synthetic failure modes
   * into the live rig and asserts the detector catches every single one (0 false passes).
   */
  function runNegativeFaultTests(groundYOrFn = null) {
    const cal = ensureBindCal();
    return withPausedMixer((bones, boy) => {
      boy.updateMatrixWorld(true);
      bodyProxies.update();
      const baseAnchors = bodyProxies.getSoleAnchors();
      const refGroundY = typeof groundYOrFn === "function"
        ? groundYOrFn(baseAnchors.ballL.x, baseAnchors.ballL.z, baseAnchors.ballL.y)
        : (typeof groundYOrFn === "number"
          ? groundYOrFn
          : Math.min(baseAnchors.heelL.y, baseAnchors.ballL.y, baseAnchors.toeL.y));

      const mesh = bodyProxies.mesh;
      const resetToBindAtGround = () => {
        if (mesh?.skeleton) mesh.skeleton.pose();
        boy.updateMatrixWorld(true);
        bodyProxies.update();
        const a = bodyProxies.getSoleAnchors();
        const minY = Math.min(a.heelL.y, a.ballL.y, a.toeL.y, a.heelR.y, a.ballR.y, a.toeR.y);
        boy.position.y += refGroundY - minY;
        boy.updateMatrixWorld(true);
        bodyProxies.update();
      };

      // Clean baseline control (must pass with 0 faults)
      resetToBindAtGround();
      const cleanLockedL = bodyProxies.getSoleAnchors().ballL.clone();
      const cleanBaseline = measure("clean_bind_baseline", bones, {
        groundY: refGroundY,
        lockedBallL: cleanLockedL,
      });
      const cleanPassed =
        !cleanBaseline.kneeL.inverted &&
        !cleanBaseline.kneeR.inverted &&
        !cleanBaseline.footL.flipped &&
        !cleanBaseline.footR.flipped &&
        !cleanBaseline.stretched &&
        !cleanBaseline.penetration.penetrating &&
        !cleanBaseline.slideL.sliding &&
        !cleanBaseline.pelvisDrop.abnormalDrop;

      const cases = [];

      // Fault 1: Knee inversion (+25 deg forward hyperextension on ShinL & ShinR)
      resetToBindAtGround();
      bones.ShinL.rotation.x += THREE.MathUtils.degToRad(25);
      bones.ShinR.rotation.x += THREE.MathUtils.degToRad(20);
      boy.updateMatrixWorld(true);
      const f1 = measure("fault_1_knee_inversion", bones, { groundY: refGroundY });
      cases.push({
        fault: "knee_inversion",
        detected: f1.kneeL.inverted && f1.kneeR.inverted,
        detail: {
          kneeLSignedDeg: +f1.kneeL.signedFlexDeg.toFixed(2),
          kneeRSignedDeg: +f1.kneeR.signedFlexDeg.toFixed(2),
        },
      });

      // Fault 2: Foot flip (180 deg roll upside-down on FootL, 110 deg pitch flip on FootR)
      resetToBindAtGround();
      bones.FootL.rotation.y += Math.PI;
      bones.FootR.rotation.x += THREE.MathUtils.degToRad(110);
      boy.updateMatrixWorld(true);
      const f2 = measure("fault_2_foot_flip", bones, { groundY: refGroundY });
      cases.push({
        fault: "foot_flip",
        detected: f2.footL.flipped && f2.footR.flipped,
        detail: {
          footLNormalY: +f2.footL.soleNormalY.toFixed(3),
          footRNormalY: +f2.footR.soleNormalY.toFixed(3),
          footLTiltDeg: +f2.footL.tiltDeg.toFixed(1),
          footRTiltDeg: +f2.footR.tiltDeg.toFixed(1),
        },
      });

      // Fault 3: Bone stretch (elongate ShinL by +15 mm in local Y)
      resetToBindAtGround();
      bones.FootL.position.y += 0.015;
      boy.updateMatrixWorld(true);
      const f3 = measure("fault_3_bone_stretch", bones, { groundY: refGroundY });
      cases.push({
        fault: "bone_stretch",
        detected: f3.stretched,
        detail: {
          stretchMm: +f3.stretchMm.toFixed(2),
          worstJoint: f3.worstStretchJoint,
        },
      });

      // Fault 4: Foot ground penetration (sink boy 25 mm into ground)
      resetToBindAtGround();
      boy.position.y -= 0.025;
      boy.updateMatrixWorld(true);
      const f4 = measure("fault_4_foot_penetration", bones, { groundY: refGroundY });
      cases.push({
        fault: "foot_ground_penetration",
        detected: f4.penetration.penetrating,
        detail: {
          minGapMm: +f4.penetration.minGapMm.toFixed(2),
          worstAnchor: f4.penetration.worstAnchor,
        },
      });

      // Fault 5: Stance foot slide (shift planted foot horizontally by 22 mm)
      resetToBindAtGround();
      const lockedL = bodyProxies.getSoleAnchors().ballL.clone();
      boy.position.x += 0.022;
      boy.updateMatrixWorld(true);
      const f5 = measure("fault_5_stance_slide", bones, { groundY: refGroundY, lockedBallL: lockedL });
      cases.push({
        fault: "stance_foot_slide",
        detected: f5.slideL.sliding,
        detail: {
          driftMm: +f5.slideL.driftMm.toFixed(2),
          thresholdMm: f5.slideL.thresholdMm,
        },
      });

      // Fault 6: Abnormal pelvis drop (drop pelvis 65 mm while feet stay at ground)
      resetToBindAtGround();
      boy.position.y -= 0.065;
      boy.updateMatrixWorld(true);
      const f6 = measure("fault_6_abnormal_pelvis_drop", bones, { groundY: refGroundY });
      cases.push({
        fault: "abnormal_pelvis_drop",
        detected: f6.pelvisDrop.abnormalDrop,
        detail: {
          dropMm: +f6.pelvisDrop.dropMm.toFixed(2),
          bindAboveGroundM: +cal.bindPelvisAboveGroundM.toFixed(4),
          thresholdMm: f6.pelvisDrop.thresholdMm,
        },
      });

      const allDetected = cases.every((c) => c.detected);
      return {
        cleanBaselinePassed: cleanPassed,
        allFaultsDetected: allDetected,
        passed: cleanPassed && allDetected,
        detectedCount: cases.filter((c) => c.detected).length,
        totalFaults: cases.length,
        cases,
      };
    });
  }

  function measureCurrentPose(label = "live", opts = {}) {
    const bones = getBones();
    const boy = getBoy();
    boy.updateMatrixWorld(true);
    return measure(label, bones, opts);
  }

  return {
    runCapabilityTests,
    runNegativeFaultTests,
    measureCurrentPose,
    checkFootPenetration,
    checkStanceSlide,
    checkPelvisDrop,
    getBindCalibration: () => ensureBindCal(),
  };
}
