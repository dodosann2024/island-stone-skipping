import * as THREE from "three";

/**
 * Bind-pose audit of the 18-bone BoyArmature.
 * Joint lengths are world meters after BOY_SCALE. Axes are bind-pose local
 * X/Y/Z expressed in world space. This is a measurement report, not IK.
 */

const HIGHLIGHT = new Set([
  "Pelvis",
  "ThighL",
  "ThighR",
  "ShinL",
  "ShinR",
  "FootL",
  "FootR",
  "UpperArmL",
  "UpperArmR",
]);

const SAFE_LIMITS = {
  Root: { note: "locomotion root; keep identity in Phase 1", x: [-8, 8], y: [-180, 180], z: [-8, 8] },
  Pelvis: { role: "hips", x: [-25, 55], y: [-35, 35], z: [-20, 20] },
  Spine: { x: [-20, 30], y: [-25, 25], z: [-18, 18] },
  Chest: { x: [-18, 28], y: [-22, 22], z: [-16, 16] },
  Neck: { x: [-25, 30], y: [-40, 40], z: [-20, 20] },
  Head: { x: [-30, 35], y: [-55, 55], z: [-22, 22] },
  UpperArmL: { role: "shoulder", x: [-50, 140], y: [-80, 40], z: [-30, 95] },
  UpperArmR: { role: "shoulder", x: [-50, 140], y: [-40, 80], z: [-95, 30] },
  ForearmL: { x: [-5, 145], y: [-20, 20], z: [-15, 15] },
  ForearmR: { x: [-5, 145], y: [-20, 20], z: [-15, 15] },
  HandL: { x: [-40, 40], y: [-25, 25], z: [-30, 30] },
  HandR: { x: [-40, 40], y: [-25, 25], z: [-30, 30] },
  ThighL: { role: "hip", x: [-25, 120], y: [-35, 35], z: [-20, 45] },
  ThighR: { role: "hip", x: [-25, 120], y: [-35, 35], z: [-45, 20] },
  ShinL: { role: "knee", x: [-5, 145], y: [-8, 8], z: [-8, 8] },
  ShinR: { role: "knee", x: [-5, 145], y: [-8, 8], z: [-8, 8] },
  FootL: { role: "ankle", x: [-25, 45], y: [-20, 20], z: [-18, 18] },
  FootR: { role: "ankle", x: [-25, 45], y: [-20, 20], z: [-18, 18] },
};

function boneKey(name) {
  return String(name || "").replace(/\./g, "");
}

function axisWorld(bone, axis) {
  const v = axis.clone();
  bone.localToWorld(v);
  const origin = new THREE.Vector3();
  bone.getWorldPosition(origin);
  return v.sub(origin).normalize();
}

export function auditBoyArmature(boyScene) {
  let mesh = null;
  const bones = [];
  boyScene.traverse((obj) => {
    if (!mesh && obj.isSkinnedMesh) mesh = obj;
    if (obj.isBone) bones.push(obj);
  });
  if (!mesh) throw new Error("Skinned boy mesh missing for bone audit");

  const snap = bones.map((b) => ({ b, q: b.quaternion.clone(), p: b.position.clone() }));
  mesh.skeleton.pose();
  boyScene.updateMatrixWorld(true);
  mesh.skeleton.update();

  const si = mesh.geometry.attributes.skinIndex;
  const sw = mesh.geometry.attributes.skinWeight;
  const stats = {};
  for (const bone of bones) {
    stats[boneKey(bone.name)] = { count: 0, max: 0, sum: 0 };
  }
  for (let i = 0; i < si.count; i++) {
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(i, k);
      if (w <= 0) continue;
      const bone = mesh.skeleton.bones[si.getComponent(i, k)];
      const key = boneKey(bone?.name);
      if (!stats[key]) continue;
      stats[key].count += 1;
      stats[key].sum += w;
      stats[key].max = Math.max(stats[key].max, w);
    }
  }

  const rows = bones.map((bone) => {
    const name = boneKey(bone.name);
    const parent = bone.parent?.isBone ? boneKey(bone.parent.name) : null;
    const children = bone.children.filter((c) => c.isBone).map((c) => boneKey(c.name));
    const world = new THREE.Vector3();
    bone.getWorldPosition(world);
    let jointLengthM = 0;
    if (bone.parent?.isBone) {
      const pw = new THREE.Vector3();
      bone.parent.getWorldPosition(pw);
      jointLengthM = world.distanceTo(pw);
    }
    const x = axisWorld(bone, new THREE.Vector3(1, 0, 0));
    const y = axisWorld(bone, new THREE.Vector3(0, 1, 0));
    const z = axisWorld(bone, new THREE.Vector3(0, 0, 1));
    const st = stats[name] || { count: 0, max: 0, sum: 0 };
    return {
      name,
      parent,
      children,
      highlight: HIGHLIGHT.has(name),
      role: SAFE_LIMITS[name]?.role || null,
      world: world.toArray().map((n) => Number(n.toFixed(4))),
      jointLengthM: Number(jointLengthM.toFixed(4)),
      axes: {
        x: x.toArray().map((n) => Number(n.toFixed(3))),
        y: y.toArray().map((n) => Number(n.toFixed(3))),
        z: z.toArray().map((n) => Number(n.toFixed(3))),
      },
      vertexCount: st.count,
      maxWeight: Number(st.max.toFixed(3)),
      avgWeight: st.count ? Number((st.sum / st.count).toFixed(3)) : 0,
      safeLimitsDeg: SAFE_LIMITS[name] || null,
    };
  });

  for (const s of snap) {
    s.b.quaternion.copy(s.q);
    s.b.position.copy(s.p);
  }
  boyScene.updateMatrixWorld(true);

  return {
    boneCount: rows.length,
    bones: rows,
    highlighted: rows.filter((r) => r.highlight),
  };
}
