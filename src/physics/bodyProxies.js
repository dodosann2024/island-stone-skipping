import * as THREE from "three";

/**
 * Multi-part bone-attached collision proxies for the straw-hat boy.
 * Offsets and radii are measured from the bind-pose skinned vertices of
 * straw_hat_boy_rigged.glb — no guessed body sizes, no mesh stretching.
 */

export const BODY_WEIGHTS = {
  pelvis: 0.34,
  upperBack: 0.14,
  chest: 0.10,
  head: 0.10,
  thighL: 0.08,
  thighR: 0.08,
  calfL: 0.03,
  calfR: 0.03,
  footL: 0.02,
  footR: 0.02,
  armL: 0.02,
  armR: 0.02,
  handL: 0.01,
  handR: 0.01,
};

export const PROXY_IDS = [
  "head",
  "upperBack",
  "chest",
  "pelvis",
  "thighL",
  "thighR",
  "calfL",
  "calfR",
  "footL",
  "footR",
  "armL",
  "armR",
  "handL",
  "handR",
];

const PART_COLORS = {
  head: 0xffd36a,
  upperBack: 0x7ad0c2,
  chest: 0x5ec4b6,
  pelvis: 0xff8a5b,
  thighL: 0x8eb6ff,
  thighR: 0x6a9af0,
  calfL: 0xb9a0ff,
  calfR: 0x9b86e8,
  footL: 0xf0c27a,
  footR: 0xd9a45e,
  armL: 0x9be07a,
  armR: 0x7bc45e,
  handL: 0xff9ec8,
  handR: 0xf07aaa,
};

const _v = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _ab = new THREE.Vector3();
const _ap = new THREE.Vector3();
const _local = new THREE.Vector3();
const _scale = new THREE.Vector3();
const _inv = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _yAxis = new THREE.Vector3(0, 1, 0);

function boneKey(name) {
  return String(name || "").replace(/\./g, "");
}

function findSkinnedMesh(root) {
  let found = null;
  root.traverse((obj) => {
    if (!found && obj.isSkinnedMesh) found = obj;
  });
  return found;
}

function collectBones(root) {
  const bones = {};
  root.traverse((obj) => {
    if (obj.isBone) bones[boneKey(obj.name)] = obj;
  });
  return bones;
}

function snapshotBones(bones) {
  const snap = {};
  for (const [name, bone] of Object.entries(bones)) {
    snap[name] = { q: bone.quaternion.clone(), p: bone.position.clone() };
  }
  return snap;
}

function restoreBones(bones, snap) {
  for (const [name, bone] of Object.entries(bones)) {
    const s = snap[name];
    if (!s) continue;
    bone.quaternion.copy(s.q);
    bone.position.copy(s.p);
  }
}

function dominantBoneName(mesh, index) {
  const si = mesh.geometry.attributes.skinIndex;
  const sw = mesh.geometry.attributes.skinWeight;
  let best = 0;
  let bestW = -1;
  for (let k = 0; k < 4; k++) {
    const w = sw.getComponent(index, k);
    if (w > bestW) {
      bestW = w;
      best = si.getComponent(index, k);
    }
  }
  return boneKey(mesh.skeleton.bones[best]?.name);
}

function gatherBindVertices(mesh, boyScene) {
  const groups = {};
  const pos = mesh.geometry.attributes.position;
  boyScene.updateMatrixWorld(true);
  mesh.skeleton.update();
  for (let i = 0; i < pos.count; i++) {
    _v.fromBufferAttribute(pos, i);
    mesh.applyBoneTransform(i, _v);
    _v.applyMatrix4(mesh.matrixWorld);
    const name = dominantBoneName(mesh, i);
    (groups[name] ||= []).push(_v.clone());
  }
  return groups;
}

function worldScaleOf(obj) {
  obj.getWorldScale(_scale);
  return (_scale.x + _scale.y + _scale.z) / 3;
}

function localSphereFromVerts(bone, verts) {
  _inv.copy(bone.matrixWorld).invert();
  const locals = verts.map((p) => p.clone().applyMatrix4(_inv));
  const centroid = new THREE.Vector3();
  for (const p of locals) centroid.add(p);
  centroid.multiplyScalar(1 / Math.max(1, locals.length));
  let radius = 0.01;
  const min = new THREE.Vector3(1e9, 1e9, 1e9);
  const max = new THREE.Vector3(-1e9, -1e9, -1e9);
  for (const p of locals) {
    radius = Math.max(radius, p.distanceTo(centroid));
    min.min(p);
    max.max(p);
  }
  return { centroid, radius, min, max, count: locals.length };
}

function capsuleRadius(aWorld, bWorld, verts, invScale, id = "") {
  _ab.subVectors(bWorld, aWorld);
  const len = Math.max(1e-5, _ab.length());
  _ab.multiplyScalar(1 / len);
  const dists = [];
  const isThigh = id === "thighL" || id === "thighR";
  for (const p of verts) {
    _ap.subVectors(p, aWorld);
    const rawT = _ap.dot(_ab);
    // Exclude flared shorts hem / hip-side cap on upper 25% of thigh (covered by pelvis ellipsoid)
    if (isThigh && rawT < len * 0.25) continue;
    const t = THREE.MathUtils.clamp(rawT, 0, len);
    _c.copy(aWorld).addScaledVector(_ab, t);
    dists.push(p.distanceTo(_c));
  }
  if (!dists.length) return { length: len * invScale, radius: 0.058 * invScale };
  dists.sort((a, b) => a - b);
  // Use 75th-percentile shaft radius for thighs (true flesh/shorts underside cylinder, not loose hem flare)
  const pct = isThigh ? 0.72 : 0.92;
  const r = Math.max(0.008, dists[Math.min(dists.length - 1, Math.floor(dists.length * pct))]);
  return { length: len * invScale, radius: r * invScale };
}

function makeWireMaterial(color) {
  return new THREE.MeshBasicMaterial({
    color,
    wireframe: true,
    transparent: true,
    opacity: 0.92,
    depthTest: true,
    depthWrite: false,
  });
}

function createDebugMesh(kind, color) {
  let geo;
  if (kind === "ellipsoid" || kind === "sphere") geo = new THREE.SphereGeometry(1, 14, 10);
  else if (kind === "capsule") geo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
  else geo = new THREE.BoxGeometry(1, 1, 1);
  const mesh = new THREE.Mesh(geo, makeWireMaterial(color));
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.renderOrder = 8;
  mesh.userData.physicsDebug = true;
  return mesh;
}

/**
 * @param {THREE.Object3D} boyScene scaled GLB scene that owns BoyArmature
 * @param {THREE.Scene} worldScene
 */
export function createBodyProxies(boyScene, worldScene) {
  const mesh = findSkinnedMesh(boyScene);
  const bones = collectBones(boyScene);
  if (!mesh || !bones.Pelvis || !bones.Head) {
    throw new Error("BoyArmature skinned mesh / bones missing");
  }

  const snap = snapshotBones(bones);
  mesh.skeleton.pose();
  boyScene.updateMatrixWorld(true);
  const groups = gatherBindVertices(mesh, boyScene);
  const bindScale = worldScaleOf(boyScene);
  const invScale = 1 / Math.max(1e-6, bindScale);

  const defs = [];

  function addEllipsoid(id, boneName, vertBones) {
    const bone = bones[boneName];
    const verts = vertBones.flatMap((n) => groups[n] || []);
    const fit = localSphereFromVerts(bone, verts);
    const half = new THREE.Vector3().subVectors(fit.max, fit.min).multiplyScalar(0.5);
    // Keep a 4 mm local pad so the proxy wraps the measured skin, never a shared radius.
    half.x = Math.max(0.012, half.x);
    half.y = Math.max(0.012, half.y);
    half.z = Math.max(0.012, half.z);
    const center = new THREE.Vector3().addVectors(fit.min, fit.max).multiplyScalar(0.5);
    defs.push({
      id,
      kind: "ellipsoid",
      bone: boneName,
      localOffset: center,
      localHalf: half,
      localRadius: Math.max(half.x, half.y, half.z),
      weight: BODY_WEIGHTS[id],
      vertexCount: fit.count,
    });
  }

  function addCapsule(id, startName, endName, vertBones) {
    const start = bones[startName];
    const end = bones[endName];
    start.getWorldPosition(_a);
    end.getWorldPosition(_b);
    const verts = vertBones.flatMap((n) => groups[n] || []);
    const fit = capsuleRadius(_a, _b, verts, invScale, id);
    defs.push({
      id,
      kind: "capsule",
      bone: startName,
      endBone: endName,
      localRadius: fit.radius,
      localLength: fit.length,
      weight: BODY_WEIGHTS[id],
      vertexCount: verts.length,
    });
  }

  function addFoot(id, boneName) {
    const bone = bones[boneName];
    const verts = groups[boneName] || [];
    const fit = localSphereFromVerts(bone, verts);
    const size = new THREE.Vector3().subVectors(fit.max, fit.min);
    const center = new THREE.Vector3().addVectors(fit.min, fit.max).multiplyScalar(0.5);
    const half = size.clone().multiplyScalar(0.5);
    defs.push({
      id,
      kind: "box",
      bone: boneName,
      localOffset: center,
      localHalf: half,
      localRadius: Math.max(half.x, half.y, half.z),
      weight: BODY_WEIGHTS[id],
      vertexCount: fit.count,
    });
  }

  addEllipsoid("head", "Head", ["Head"]);
  addEllipsoid("upperBack", "Spine", ["Spine"]);
  addEllipsoid("chest", "Chest", ["Chest", "Neck"]);
  addEllipsoid("pelvis", "Pelvis", ["Pelvis"]);
  addCapsule("thighL", "ThighL", "ShinL", ["ThighL"]);
  addCapsule("thighR", "ThighR", "ShinR", ["ThighR"]);
  addCapsule("calfL", "ShinL", "FootL", ["ShinL"]);
  addCapsule("calfR", "ShinR", "FootR", ["ShinR"]);
  addFoot("footL", "FootL");
  addFoot("footR", "FootR");
  addCapsule("armL", "ForearmL", "HandL", ["ForearmL"]);
  addCapsule("armR", "ForearmR", "HandR", ["ForearmR"]);
  addEllipsoid("handL", "HandL", ["HandL"]);
  addEllipsoid("handR", "HandR", ["HandR"]);

  // Virtual sole anchors — NOT toe bones. The rig has no toe joints.
  // heel / ball / toe are contact points fitted to Foot.L/R sole vertices (bind y ≈ 0).
  function fitSoleAnchors(boneName, side) {
    const bone = bones[boneName];
    const verts = groups[boneName] || [];
    let minY = 1e9;
    for (const v of verts) minY = Math.min(minY, v.y);
    const sole = verts.filter((v) => v.y <= minY + 0.01);
    const pool = sole.length ? sole : verts;
    const heelW = pool.reduce((a, b) => (a.z < b.z ? a : b)).clone();
    const toeW = pool.reduce((a, b) => (a.z > b.z ? a : b)).clone();
    const ballZ = heelW.z + (toeW.z - heelW.z) * 0.68;
    const ballW = pool.reduce((best, v) => (Math.abs(v.z - ballZ) < Math.abs(best.z - ballZ) ? v : best)).clone();
    const toLocal = (p) => bone.worldToLocal(p.clone());
    return {
      heel: toLocal(heelW),
      ball: toLocal(ballW),
      toe: toLocal(toeW),
      soleY: minY,
      side,
    };
  }
  const soleLocal = {
    L: fitSoleAnchors("FootL", "L"),
    R: fitSoleAnchors("FootR", "R"),
  };
  function soleNormalLocal(side) {
    const heel = soleLocal[side].heel;
    const ball = soleLocal[side].ball;
    const toe = soleLocal[side].toe;
    return new THREE.Vector3().crossVectors(ball.clone().sub(heel), toe.clone().sub(heel)).normalize();
  }
  const soleBindNormal = { L: soleNormalLocal("L"), R: soleNormalLocal("R") };
  // Upward sole normals for the L1 joint harness (DEF-023). Does not replace getSoleNormals(),
  // which leg IK and stair walking already use.
  function upwardSoleNormalLocal(side) {
    const bone = bones[`Foot${side}`];
    const qWorld = new THREE.Quaternion();
    bone.getWorldQuaternion(qWorld);
    return new THREE.Vector3(0, 1, 0).applyQuaternion(qWorld.invert()).normalize();
  }
  const soleUpLocal = { L: upwardSoleNormalLocal("L"), R: upwardSoleNormalLocal("R") };

  restoreBones(bones, snap);
  boyScene.updateMatrixWorld(true);

  const debugGroup = new THREE.Group();
  debugGroup.name = "BodyProxyDebug";
  debugGroup.visible = false;
  worldScene.add(debugGroup);

  const live = {};
  const soleLive = {};
  const soleHelpers = {};
  for (const side of ["L", "R"]) {
    for (const name of ["heel", "ball", "toe"]) {
      const key = `${name}${side}`;
      const helper = new THREE.Mesh(
        new THREE.SphereGeometry(0.018, 10, 8),
        new THREE.MeshBasicMaterial({ color: name === "heel" ? 0xffee88 : name === "ball" ? 0xffaa55 : 0xff6644, depthTest: true })
      );
      helper.visible = true;
      helper.userData.physicsDebug = true;
      debugGroup.add(helper);
      soleHelpers[key] = helper;
      soleLive[key] = new THREE.Vector3();
    }
  }
  for (const def of defs) {
    const helper = createDebugMesh(def.kind, PART_COLORS[def.id]);
    debugGroup.add(helper);
    live[def.id] = {
      id: def.id,
      kind: def.kind,
      weight: def.weight,
      center: new THREE.Vector3(),
      start: new THREE.Vector3(),
      end: new THREE.Vector3(),
      bottom: new THREE.Vector3(),
      radius: 0,
      half: new THREE.Vector3(0.01, 0.01, 0.01),
      helper,
    };
  }

  const calibration = defs.map((d) => ({
    id: d.id,
    kind: d.kind,
    bone: d.bone,
    endBone: d.endBone || null,
    localRadius: d.localRadius,
    localLength: d.localLength || null,
    localHalf: d.localHalf ? d.localHalf.toArray() : null,
    localOffset: d.localOffset ? d.localOffset.toArray() : null,
    vertexCount: d.vertexCount,
    weight: d.weight,
  }));

  function update() {
    boyScene.updateMatrixWorld(true);
    const scale = worldScaleOf(boyScene);

    for (const def of defs) {
      const slot = live[def.id];
      const bone = bones[def.bone];
      if (!bone) continue;
      const radius = def.localRadius * scale;
      slot.radius = radius;

      if (def.kind === "ellipsoid" || def.kind === "sphere") {
        bone.localToWorld(_local.copy(def.localOffset));
        slot.center.copy(_local);
        slot.half.copy(def.localHalf).multiplyScalar(scale);
        slot.start.copy(slot.center);
        slot.end.copy(slot.center);
        let minY = 1e9;
        let bx = slot.center.x;
        let bz = slot.center.z;
        const axes = [
          [def.localHalf.x, 0, 0], [-def.localHalf.x, 0, 0],
          [0, def.localHalf.y, 0], [0, -def.localHalf.y, 0],
          [0, 0, def.localHalf.z], [0, 0, -def.localHalf.z],
        ];
        for (const [ax, ay, az] of axes) {
          _v.set(ax, ay, az).add(def.localOffset);
          bone.localToWorld(_v);
          if (_v.y < minY) {
            minY = _v.y;
            bx = _v.x;
            bz = _v.z;
          }
        }
        slot.bottom.set(bx, minY, bz);
        slot.radius = Math.max(slot.half.x, slot.half.y, slot.half.z);
        slot.helper.position.copy(slot.center);
        slot.helper.quaternion.copy(bone.getWorldQuaternion(_quat));
        slot.helper.scale.copy(slot.half);
      } else if (def.kind === "capsule") {
        const endBone = bones[def.endBone];
        bone.getWorldPosition(slot.start);
        endBone.getWorldPosition(slot.end);
        slot.center.copy(slot.start).add(slot.end).multiplyScalar(0.5);
        // Accurate capsule bottom: for a horizontal/seated thigh, the underside support point
        // is at mid-thigh (center.y - radius * sin(angleToVertical)), NOT knee-end minus oversized radius!
        _ab.subVectors(slot.end, slot.start);
        const segLen = Math.max(1e-5, _ab.length());
        const horizSin = Math.sqrt(Math.max(0, 1 - (_ab.y / segLen) * (_ab.y / segLen)));
        if (def.id === "thighL" || def.id === "thighR") {
          const midY = slot.center.y - radius * Math.max(0.85, horizSin);
          slot.bottom.set(slot.center.x, midY, slot.center.z);
        } else {
          const lowestY = Math.min(slot.start.y, slot.end.y) - radius;
          const lowest = slot.start.y < slot.end.y ? slot.start : slot.end;
          slot.bottom.set(lowest.x, lowestY, lowest.z);
        }
        const len = Math.max(0.001, slot.start.distanceTo(slot.end));
        slot.helper.position.copy(slot.center);
        _ab.subVectors(slot.end, slot.start);
        if (_ab.lengthSq() > 1e-8) {
          _quat.setFromUnitVectors(_yAxis, _ab.normalize());
          slot.helper.quaternion.copy(_quat);
        }
        slot.helper.scale.set(radius, len, radius);
      } else {
        bone.localToWorld(_local.copy(def.localOffset));
        slot.center.copy(_local);
        slot.half.copy(def.localHalf).multiplyScalar(scale);
        slot.start.copy(slot.center);
        slot.end.copy(slot.center);
        // Lowest world corner of the oriented foot box.
        let minY = 1e9;
        let bx = slot.center.x;
        let bz = slot.center.z;
        for (let ix = -1; ix <= 1; ix += 2) {
          for (let iy = -1; iy <= 1; iy += 2) {
            for (let iz = -1; iz <= 1; iz += 2) {
              _v.set(def.localHalf.x * ix, def.localHalf.y * iy, def.localHalf.z * iz);
              bone.localToWorld(_v.add(def.localOffset));
              if (_v.y < minY) {
                minY = _v.y;
                bx = _v.x;
                bz = _v.z;
              }
            }
          }
        }
        slot.bottom.set(bx, minY, bz);
        slot.helper.position.copy(slot.center);
        slot.helper.quaternion.copy(bone.getWorldQuaternion(_quat));
        slot.helper.scale.set(slot.half.x * 2, slot.half.y * 2, slot.half.z * 2);
      }
    }
    for (const side of ["L", "R"]) {
      const bone = bones[`Foot${side}`];
      for (const name of ["heel", "ball", "toe"]) {
        const key = `${name}${side}`;
        soleLive[key].copy(soleLocal[side][name]);
        bone.localToWorld(soleLive[key]);
        soleHelpers[key].position.copy(soleLive[key]);
      }
      // Foot contact uses the virtual sole plane, not the oversized AABB corner.
      const heel = soleLive[`heel${side}`];
      const ball = soleLive[`ball${side}`];
      const toe = soleLive[`toe${side}`];
      const sole = heel.y <= ball.y && heel.y <= toe.y ? heel : ball.y <= toe.y ? ball : toe;
      live[`foot${side}`].bottom.copy(sole);
    }
    return getSnapshot();
  }

  function getSoleAnchors() {
    const out = {
      note: "Virtual contact anchors on Foot.L/R. Not real toe bones; the rig cannot curl toes.",
    };
    for (const key of Object.keys(soleLive)) {
      out[key] = soleLive[key].clone();
    }
    return out;
  }

  function getSoleNormals() {
    const out = {};
    for (const side of ["L", "R"]) {
      const bone = bones[`Foot${side}`];
      const n = soleBindNormal[side].clone();
      n.transformDirection(bone.matrixWorld).normalize();
      out[side] = n;
    }
    return out;
  }

  function getUpSoleNormals() {
    const out = {};
    for (const side of ["L", "R"]) {
      const bone = bones[`Foot${side}`];
      const n = soleUpLocal[side].clone();
      n.transformDirection(bone.matrixWorld).normalize();
      out[side] = n;
    }
    return out;
  }

  function getBindSoleNormals() {
    return {
      L: new THREE.Vector3(0, 1, 0),
      R: new THREE.Vector3(0, 1, 0),
    };
  }

  function getSnapshot() {
    const parts = {};
    for (const id of PROXY_IDS) {
      const s = live[id];
      parts[id] = {
        id,
        kind: s.kind,
        weight: s.weight,
        center: s.center.clone(),
        start: s.start.clone(),
        end: s.end.clone(),
        bottom: s.bottom.clone(),
        bottomY: s.bottom.y,
        radius: s.radius,
        half: s.half ? s.half.toArray() : null,
      };
    }
    return parts;
  }

  function setShowProxies(on) {
    debugGroup.visible = Boolean(on);
  }

  function measureSkinnedBottoms() {
    boyScene.updateMatrixWorld(true);
    mesh.skeleton.update();
    const pos = mesh.geometry.attributes.position;
    const bottoms = {};
    for (const id of PROXY_IDS) bottoms[id] = { y: 1e9, x: 0, z: 0, n: 0 };
    const boneToPart = {
      Head: "head",
      Spine: "upperBack",
      Chest: "chest",
      Neck: "chest",
      Pelvis: "pelvis",
      ThighL: "thighL",
      ThighR: "thighR",
      ShinL: "calfL",
      ShinR: "calfR",
      FootL: "footL",
      FootR: "footR",
      UpperArmL: "armL",
      ForearmL: "armL",
      UpperArmR: "armR",
      ForearmR: "armR",
      HandL: "handL",
      HandR: "handR",
    };
    for (let i = 0; i < pos.count; i++) {
      _v.fromBufferAttribute(pos, i);
      mesh.applyBoneTransform(i, _v);
      _v.applyMatrix4(mesh.matrixWorld);
      const part = boneToPart[dominantBoneName(mesh, i)];
      if (!part) continue;
      const slot = bottoms[part];
      slot.n += 1;
      if (_v.y < slot.y) {
        slot.y = _v.y;
        slot.x = _v.x;
        slot.z = _v.z;
      }
    }
    return bottoms;
  }

  update();

  return {
    ids: PROXY_IDS.slice(),
    weights: { ...BODY_WEIGHTS },
    calibration,
    update,
    getSnapshot,
    setShowProxies,
    measureSkinnedBottoms,
    getSoleAnchors,
    getSoleNormals,
    getUpSoleNormals,
    getBindSoleNormals,
    soleCalibration: {
      note: "Virtual heel/ball/toe anchors fitted to sole vertices. Not toe bones.",
      L: {
        heel: soleLocal.L.heel.toArray(),
        ball: soleLocal.L.ball.toArray(),
        toe: soleLocal.L.toe.toArray(),
      },
      R: {
        heel: soleLocal.R.heel.toArray(),
        ball: soleLocal.R.ball.toArray(),
        toe: soleLocal.R.toe.toArray(),
      },
    },
    isShowing: () => debugGroup.visible,
    bones,
    mesh,
  };
}
