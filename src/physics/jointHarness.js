import * as THREE from "three";

/**
 * Live runtime joint-capability harness.
 * Temporarily poses BoyArmature bones, measures inversion / flip / stretch,
 * then restores the previous pose. This is verification only — Phase 2 owns IK.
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

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _ab = new THREE.Vector3();
const _cb = new THREE.Vector3();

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

function lengths(bones) {
  const out = {};
  for (const [a, b] of LENGTH_PAIRS) {
    if (!bones[a] || !bones[b]) continue;
    bones[a].getWorldPosition(_a);
    bones[b].getWorldPosition(_b);
    out[`${a}-${b}`] = _a.distanceTo(_b);
  }
  return out;
}

function maxStretchMm(before, after) {
  let max = 0;
  const rows = [];
  for (const key of Object.keys(before)) {
    const dMm = Math.abs((after[key] - before[key]) * 1000);
    max = Math.max(max, dMm);
    rows.push({ joint: key, beforeM: before[key], afterM: after[key], deltaMm: dMm });
  }
  return { maxDeltaMm: max, rows };
}

function kneeFlexDeg(bones, side) {
  const thigh = bones[`Thigh${side}`];
  const shin = bones[`Shin${side}`];
  const foot = bones[`Foot${side}`];
  thigh.getWorldPosition(_a);
  shin.getWorldPosition(_b);
  foot.getWorldPosition(_c);
  _ab.subVectors(_a, _b).normalize();
  _cb.subVectors(_c, _b).normalize();
  const ang = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(_ab.dot(_cb), -1, 1)));
  return 180 - ang; // 0 = straight, 90 = right-angle bend
}

function kneeInverted(bones, side) {
  // Inversion / hyperextension: the shin folds through the straight pose
  // so flexion goes negative past a 4° tolerance. Axis comes from live bones.
  const flexDeg = kneeFlexDeg(bones, side);
  const thigh = bones[`Thigh${side}`];
  const shin = bones[`Shin${side}`];
  const foot = bones[`Foot${side}`];
  thigh.getWorldPosition(_a);
  shin.getWorldPosition(_b);
  foot.getWorldPosition(_c);
  const thighDir = _b.clone().sub(_a).normalize();
  const shinDir = _c.clone().sub(_b).normalize();
  const bend = new THREE.Vector3().crossVectors(thighDir, shinDir);
  return {
    inverted: flexDeg < -4,
    flexDeg,
    bendAxis: bend.toArray(),
  };
}

function footFlipped(bones, anchors, side, bindNormals, liveNormals) {
  // Flip = live sole normal points opposite the bind-pose sole. Anchors are not toe bones.
  const heel = anchors[`heel${side}`];
  const toe = anchors[`toe${side}`];
  const live = liveNormals?.[side];
  const bind = bindNormals?.[side];
  const aligned = live && bind ? live.dot(bind) : 1;
  return {
    flipped: aligned < 0.15,
    soleAlign: aligned,
    soleNormalY: live?.y ?? null,
    heelY: heel?.y ?? null,
    toeY: toe?.y ?? null,
  };
}

export function createJointHarness(ctx) {
  const { getBones, getBoy, getMixer, bodyProxies } = ctx;

  function withPausedMixer(fn) {
    const mixer = getMixer?.();
    const boy = getBoy?.();
    const was = mixer ? mixer.timeScale : 1;
    if (mixer) mixer.timeScale = 0;
    const bones = getBones();
    const snap = snapshot(bones);
    try {
      const result = fn(bones);
      return result;
    } finally {
      restore(bones, snap);
      boy?.updateMatrixWorld(true);
      bodyProxies?.update();
      if (mixer) mixer.timeScale = was;
    }
  }

  function measure(label, bones, beforeLens, bindNormals) {
    bodyProxies.update();
    const afterLens = lengths(bones);
    const stretch = maxStretchMm(beforeLens, afterLens);
    const anchors = bodyProxies.getSoleAnchors();
    const liveNormals = bodyProxies.getSoleNormals();
    return {
      label,
      stretchMm: stretch.maxDeltaMm,
      stretched: stretch.maxDeltaMm > 0.1,
      stretchRows: stretch.rows,
      kneeL: kneeInverted(bones, "L"),
      kneeR: kneeInverted(bones, "R"),
      footL: footFlipped(bones, anchors, "L", bindNormals, liveNormals),
      footR: footFlipped(bones, anchors, "R", bindNormals, liveNormals),
      anchors,
    };
  }

  function runCapabilityTests() {
    return withPausedMixer((bones) => {
      const boy = getBoy();
      boy.updateMatrixWorld(true);
      const before = lengths(bones);
      bodyProxies.update();
      const bindNormals = bodyProxies.getSoleNormals();
      const results = [];

      const apply = (fn, label) => {
        restore(bones, snapshot(bones));
        // restore to the pose captured at the start of this test callback
        // (snapshot at withPausedMixer already saved original; re-copy original)
      };

      // Re-snapshot original inside this closure
      const original = snapshot(bones);
      const run = (label, poser) => {
        restore(bones, original);
        poser(bones);
        boy.updateMatrixWorld(true);
        results.push(measure(label, bones, before, bindNormals));
      };

      // Sit/walk clips on this rig flex the knee with negative Shin.rotation.x.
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
          // Keep the sole from tumbling with the shin; this is a capability check, not IK.
          b.FootL.rotation.x += rad * 0.55;
          b.FootR.rotation.x += rad * 0.55;
        });
      }
      run("foot_sole_slope_18deg", (b) => {
        b.FootL.rotation.x += THREE.MathUtils.degToRad(18);
        b.FootR.rotation.x += THREE.MathUtils.degToRad(18);
      });

      restore(bones, original);
      boy.updateMatrixWorld(true);
      const summary = {
        tests: results,
        anyStretch: results.some((r) => r.stretched),
        anyKneeInvert: results.some((r) => r.kneeL.inverted || r.kneeR.inverted),
        anyFootFlip: results.some((r) => r.footL.flipped || r.footR.flipped),
        maxStretchMm: Math.max(...results.map((r) => r.stretchMm)),
      };
      return summary;
    });
  }

  function measureCurrentPose(label = "current") {
    const bones = getBones();
    const boy = getBoy();
    boy.updateMatrixWorld(true);
    bodyProxies.update();
    const lens = lengths(bones);
    const anchors = bodyProxies.getSoleAnchors();
    const liveNormals = bodyProxies.getSoleNormals();
    return {
      label,
      lengths: lens,
      kneeL: kneeInverted(bones, "L"),
      kneeR: kneeInverted(bones, "R"),
      footL: footFlipped(bones, anchors, "L", liveNormals, liveNormals),
      footR: footFlipped(bones, anchors, "R", liveNormals, liveNormals),
      pelvis: (() => {
        const p = new THREE.Vector3();
        bones.Pelvis.getWorldPosition(p);
        return p.toArray();
      })(),
    };
  }

  return { runCapabilityTests, measureCurrentPose, lengths: () => lengths(getBones()) };
}
