import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { loadModularIsland } from "../../src/islandModular.js";
import { createCabinInterior, CABIN_INTERIOR_ORIGIN } from "../../src/cabinInterior.js";
import { createLoungeDeformer } from "../../src/physics/restSupport.js";

const BOY_SCALE = 1.35;

function round(n, d = 4) {
  return Number.isFinite(n) ? Number(n.toFixed(d)) : null;
}

function getWorldBBox(obj) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  return {
    min: [round(box.min.x), round(box.min.y), round(box.min.z)],
    max: [round(box.max.x), round(box.max.y), round(box.max.z)],
    size: [round(size.x), round(size.y), round(size.z)],
    center: [round(center.x), round(center.y), round(center.z)],
    scale: [round(obj.scale.x), round(obj.scale.y), round(obj.scale.z)],
    position: [round(obj.position.x), round(obj.position.y), round(obj.position.z)],
    rotationY: round(obj.rotation.y),
  };
}

// Gather all world vertices of a root object, optionally transformed into root's unrotated local frame (with ground at minY)
function getLocalVerts(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const verts = [];
  const v = new THREE.Vector3();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry?.attributes?.position) return;
    if (obj.name.includes("probe")) return;
    const pos = obj.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld).applyMatrix4(inv);
      verts.push([v.x, v.y, v.z]);
    }
  });
  return verts;
}

function getSkinnedWorldVerts(boyRoot) {
  boyRoot.updateMatrixWorld(true);
  const verts = [];
  const v = new THREE.Vector3();
  boyRoot.traverse((obj) => {
    if (!obj.isSkinnedMesh || !obj.geometry?.attributes?.position) return;
    obj.skeleton.update();
    const pos = obj.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      obj.getVertexPosition(i, v);
      v.applyMatrix4(obj.matrixWorld);
      verts.push([v.x, v.y, v.z, i, obj]);
    }
  });
  return verts;
}

function sliceStats(verts, yMin, yMax, filterFn = null) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  let count = 0;
  for (const p of verts) {
    if (p[1] < yMin || p[1] > yMax) continue;
    if (filterFn && !filterFn(p)) continue;
    count++;
    if (p[0] < minX) minX = p[0];
    if (p[0] > maxX) maxX = p[0];
    if (p[1] < minY) minY = p[1];
    if (p[1] > maxY) maxY = p[1];
    if (p[2] < minZ) minZ = p[2];
    if (p[2] > maxZ) maxZ = p[2];
  }
  if (!count) return null;
  return {
    count,
    minX: round(minX), maxX: round(maxX), widthX: round(maxX - minX),
    minY: round(minY), maxY: round(maxY), heightY: round(maxY - minY),
    minZ: round(minZ), maxZ: round(maxZ), depthZ: round(maxZ - minZ),
  };
}

function analyzeBoy(boyGltf) {
  const boy = boyGltf.scene;
  boy.scale.setScalar(BOY_SCALE);
  boy.position.set(0, 0, 0);
  boy.rotation.set(0, 0, 0);

  const bones = {};
  let skinnedMesh = null;
  boy.traverse((o) => {
    if (o.isBone) bones[o.name.replace(/\./g, "")] = o;
    if (o.isSkinnedMesh && !skinnedMesh) skinnedMesh = o;
  });

  // Reset to bind pose
  skinnedMesh.skeleton.pose();
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();

  // Compute raw minY so soles sit exactly at y = 0
  let rawVerts = getSkinnedWorldVerts(boy);
  let minY = Infinity;
  for (const p of rawVerts) if (p[1] < minY) minY = p[1];
  boy.position.y = -minY;
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();

  const verts = getSkinnedWorldVerts(boy);

  // Bone world positions at standing y_min = 0
  const bonePos = {};
  for (const [k, b] of Object.entries(bones)) {
    const wp = new THREE.Vector3();
    b.getWorldPosition(wp);
    bonePos[k] = [round(wp.x), round(wp.y), round(wp.z)];
  }

  const dist = (a, b) => {
    const pa = new THREE.Vector3(...bonePos[a]);
    const pb = new THREE.Vector3(...bonePos[b]);
    return round(pa.distanceTo(pb));
  };

  // Overall standing bbox
  const full = sliceStats(verts, -1, 3);

  // Bone-weighted vertex bounds per body part!
  const si = skinnedMesh.geometry.attributes.skinIndex;
  const sw = skinnedMesh.geometry.attributes.skinWeight;
  const boneVerts = {};
  for (const k of Object.keys(bones)) boneVerts[k] = [];
  for (const p of verts) {
    const idx = p[3];
    let bestBone = null, bestW = 0;
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(idx, k);
      if (w > bestW) {
        bestW = w;
        bestBone = skinnedMesh.skeleton.bones[si.getComponent(idx, k)]?.name.replace(/\./g, "");
      }
    }
    if (bestBone && boneVerts[bestBone]) boneVerts[bestBone].push(p);
  }
  const bvStats = {};
  for (const [k, arr] of Object.entries(boneVerts)) {
    bvStats[k] = sliceStats(arr, -1, 3);
  }

  // Head with hat vs without hat (head bone verts below hat brim / by Y band)
  const headAll = bvStats.Head;
  const neckY = bonePos.Neck[1];
  const headSkullBand = sliceStats(boneVerts.Head, neckY, neckY + 0.34);
  const hatBrimBand = sliceStats(boneVerts.Head, neckY + 0.25, 2.0);

  // Chest, Pelvis, Shoulders, Feet, Hands
  const chestY = bonePos.Chest[1];
  const pelvisY = bonePos.Pelvis[1];
  const shoulderY = bonePos.UpperArmL[1];

  const chestSlice = sliceStats(verts, chestY - 0.05, chestY + 0.06, (p) => Math.abs(p[0]) < 0.16);
  const shoulderSlice = sliceStats(verts, shoulderY - 0.06, shoulderY + 0.05);
  const hipSlice = sliceStats(verts, pelvisY - 0.05, pelvisY + 0.05, (p) => Math.abs(p[0]) < 0.22);
  const footLVerts = bvStats.FootL;
  const footRVerts = bvStats.FootR;
  const soleSliceL = sliceStats(boneVerts.FootL, -0.01, 0.08);
  const soleSliceR = sliceStats(boneVerts.FootR, -0.01, 0.08);
  const handLVerts = bvStats.HandL;
  const handRVerts = bvStats.HandR;

  // Arm length: shoulder -> elbow -> wrist + hand tip
  const upperArmLen = dist("UpperArmL", "ForearmL");
  const forearmLen = dist("ForearmL", "HandL");
  const handLen = handLVerts ? round(Math.hypot(
    bonePos.HandL[0] - (handLVerts.minX < 0 ? handLVerts.minX : handLVerts.maxX),
    bonePos.HandL[1] - handLVerts.minY
  )) : 0.08;

  // Natural seated pose calculation (zero bone stretch!)
  // Save rest quaternions & positions
  const restQ = {}, restP = {};
  for (const [k, b] of Object.entries(bones)) {
    restQ[k] = b.quaternion.clone();
    restP[k] = b.position.clone();
  }

  // Pose boy sitting: thighs horizontal (+90 deg forward -> rotation.x -= Math.PI/2),
  // shins vertical down (rotation.x += Math.PI/2? Wait: check roam.js! In roam.js, thigh.rotation.x -= 1.42, shin.rotation.x += -1.22!)
  // Let's check bone axes directly and find exact seated pose where thigh is horizontal and shin is vertical!
  // Let's test roam.js sign convention:
  bones.ThighL.rotation.x -= 1.52;
  bones.ThighR.rotation.x -= 1.52;
  bones.ShinL.rotation.x -= 1.45; // Wait let's verify shin world vector!
  boy.updateMatrixWorld(true);
  const shinLPos = new THREE.Vector3();
  const footLPos = new THREE.Vector3();
  const thighLPos = new THREE.Vector3();
  bones.ThighL.getWorldPosition(thighLPos);
  bones.ShinL.getWorldPosition(shinLPos);
  bones.FootL.getWorldPosition(footLPos);

  // If footLPos.y > shinLPos.y then shin sign was inverted; flip it!
  if (footLPos.y > shinLPos.y) {
    bones.ShinL.quaternion.copy(restQ.ShinL);
    bones.ShinR.quaternion.copy(restQ.ShinR);
    bones.ShinL.rotation.x += 1.45;
    bones.ShinR.rotation.x += 1.45;
    boy.updateMatrixWorld(true);
    bones.FootL.getWorldPosition(footLPos);
  }
  // Adjust boy.position.y so seated soles touch y = 0 exactly
  skinnedMesh.skeleton.update();
  let sitVerts = getSkinnedWorldVerts(boy);
  let sitMinY = Infinity;
  for (const p of sitVerts) if (p[1] < sitMinY) sitMinY = p[1];
  boy.position.y -= sitMinY;
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();
  sitVerts = getSkinnedWorldVerts(boy);

  const sitPelvisW = new THREE.Vector3();
  const sitThighLW = new THREE.Vector3();
  const sitShinLW = new THREE.Vector3();
  const sitFootLW = new THREE.Vector3();
  const sitHeadW = new THREE.Vector3();
  const sitShoulderLW = new THREE.Vector3();
  const sitElbowLW = new THREE.Vector3();
  bones.Pelvis.getWorldPosition(sitPelvisW);
  bones.ThighL.getWorldPosition(sitThighLW);
  bones.ShinL.getWorldPosition(sitShinLW);
  bones.FootL.getWorldPosition(sitFootLW);
  bones.Head.getWorldPosition(sitHeadW);
  bones.UpperArmL.getWorldPosition(sitShoulderLW);
  bones.ForearmL.getWorldPosition(sitElbowLW);

  // Find actual underside of pelvis/thighs in seated pose (seat pan contact height!)
  const sitPelvisVerts = [];
  const sitThighVerts = [];
  const sitShinVerts = [];
  for (const p of sitVerts) {
    const idx = p[3];
    let bestBone = null, bestW = 0;
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(idx, k);
      if (w > bestW) { bestW = w; bestBone = skinnedMesh.skeleton.bones[si.getComponent(idx, k)]?.name.replace(/\./g, ""); }
    }
    if (bestBone === "Pelvis") sitPelvisVerts.push(p);
    if (bestBone === "ThighL" || bestBone === "ThighR") sitThighVerts.push(p);
    if (bestBone === "ShinL" || bestBone === "ShinR") sitShinVerts.push(p);
  }
  const sitPelvisB = sliceStats(sitPelvisVerts, -1, 3);
  const sitThighB = sliceStats(sitThighVerts, -1, 3);
  const sitShinB = sliceStats(sitShinVerts, -1, 3);
  const sitFull = sliceStats(sitVerts, -1, 3);

  // Restore bind pose
  for (const [k, b] of Object.entries(bones)) {
    b.quaternion.copy(restQ[k]);
    b.position.copy(restP[k]);
  }
  boy.position.y = -minY;
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();

  return {
    boyScale: BOY_SCALE,
    boneWorldPositionsStanding: bonePos,
    segmentLengthsM: {
      pelvisToThigh: dist("Pelvis", "ThighL"),
      thighL: dist("ThighL", "ShinL"),
      thighR: dist("ThighR", "ShinR"),
      shinL: dist("ShinL", "FootL"),
      shinR: dist("ShinR", "FootR"),
      pelvisToSpine: dist("Pelvis", "Spine"),
      spineToChest: dist("Spine", "Chest"),
      chestToNeck: dist("Chest", "Neck"),
      neckToHead: dist("Neck", "Head"),
      upperArmL: upperArmLen,
      forearmL: forearmLen,
      handLApprox: handLen,
      totalArmL: round(upperArmLen + forearmLen + handLen),
      shoulderJointSpan: dist("UpperArmL", "UpperArmR"),
      hipJointSpan: dist("ThighL", "ThighR"),
    },
    standingBBox: full,
    bodyPartsStanding: {
      headWithHat: headAll,
      headWithoutHatBrimApprox: headSkullBand,
      hatBrim: hatBrimBand,
      shoulderOuterSlice: shoulderSlice,
      chestSlice,
      hipSlice,
      footL: footLVerts,
      footR: footRVerts,
      soleL: soleSliceL,
      soleR: soleSliceR,
      handL: handLVerts,
      handR: handRVerts,
    },
    seatedNaturalPose: {
      pelvisJointY: round(sitPelvisW.y),
      thighJointY: round(sitThighLW.y),
      kneeJointY: round(sitShinLW.y),
      ankleJointY: round(sitFootLW.y),
      shoulderJointY: round(sitShoulderLW.y),
      elbowJointY: round(sitElbowLW.y),
      pelvisUndersideY: sitPelvisB?.minY ?? null,
      thighUndersideY: sitThighB?.minY ?? null,
      kneeTopY: sitThighB?.maxY ?? null,
      seatDepthPelvisToBackOfKneeM: sitPelvisB && sitShinB ? round(sitShinB.minZ - sitPelvisB.minZ) : null,
      seatDepthPelvisToFrontOfKneeM: sitPelvisB && sitThighB ? round(sitThighB.maxZ - sitPelvisB.minZ) : null,
      seatedFullBBox: sitFull,
      seatedPelvisBBox: sitPelvisB,
      seatedThighBBox: sitThighB,
      seatedShinBBox: sitShinB,
    },
    lyingEstimate: {
      flatTotalLengthM: full.heightY,
      flatLengthWithoutHatBrimProtrusionM: round(full.heightY - 0.04),
      reclined25degHorizontalProjectionM: round(full.heightY * Math.cos(25 * Math.PI / 180)),
      supineShoulderWidthM: shoulderSlice?.widthX ?? null,
      supineHipWidthM: hipSlice?.widthX ?? null,
    },
  };
}

function analyzeBenchUsable(bench) {
  const verts = getLocalVerts(bench);
  const full = sliceStats(verts, -10, 10);
  // Find Y distribution in 5cm slices to see seat pan, armrests, backrest
  const slices = [];
  for (let y = full.minY; y < full.maxY; y += 0.06) {
    const s = sliceStats(verts, y, y + 0.06);
    if (s) slices.push({ y0: round(y, 2), y1: round(y + 0.06, 2), ...s });
  }
  // Raycast down across grid to find seat pan top height & backrest top height
  bench.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(bench);
  const rc = new THREE.Raycaster();
  const center = new THREE.Vector3();
  box.getCenter(center);
  const dir = new THREE.Vector3(0, -1, 0);
  const inv = new THREE.Matrix4().copy(bench.matrixWorld).invert();
  const profileZ = [];
  for (let lz = full.minZ + 0.05; lz <= full.maxZ - 0.05; lz += 0.05) {
    const wp = new THREE.Vector3(0, full.maxY + 1.0, lz).applyMatrix4(bench.matrixWorld);
    rc.set(wp, dir);
    const hits = rc.intersectObject(bench, true);
    if (hits.length) {
      const lp = hits[0].point.clone().applyMatrix4(inv);
      profileZ.push({ lz: round(lz, 2), ly: round(lp.y - full.minY, 3), wy: round(hits[0].point.y, 3) });
    }
  }
  return { localBBox: full, heightSlices: slices, centerProfileZ: profileZ };
}

function analyzeLoungeUsable(lounge) {
  const verts = getLocalVerts(lounge);
  const full = sliceStats(verts, -10, 10);
  const inv = new THREE.Matrix4().copy(lounge.matrixWorld).invert();
  const rc = new THREE.Raycaster();
  const dir = new THREE.Vector3(0, -1, 0);
  const profileZ = [];
  for (let lz = full.minZ + 0.04; lz <= full.maxZ - 0.04; lz += 0.08) {
    const wp = new THREE.Vector3(0, full.maxY + 1.0, lz).applyMatrix4(lounge.matrixWorld);
    rc.set(wp, dir);
    const hits = rc.intersectObject(lounge, true);
    if (hits.length) {
      const lp = hits[0].point.clone().applyMatrix4(inv);
      profileZ.push({ lz: round(lz, 2), ly: round(lp.y - full.minY, 3), wy: round(hits[0].point.y, 3), hitName: hits[0].object.name });
    }
  }
  // Also measure sling mesh specifically
  let slingBox = null;
  lounge.traverse((o) => {
    if (o.name === "lounge_canvas_sling") slingBox = getWorldBBox(o);
  });
  return { localBBox: full, slingWorldBBox: slingBox, centerProfileZ: profileZ };
}

function analyzeCabinExt(cabin) {
  const verts = getLocalVerts(cabin);
  const full = sliceStats(verts, -10, 10);
  return { localBBox: full, worldBBox: getWorldBBox(cabin) };
}

function analyzePier(pier) {
  const verts = getLocalVerts(pier);
  const full = sliceStats(verts, -10, 10);
  const wb = getWorldBBox(pier);
  // Raycast along center to find deck Y and post top Y
  pier.updateMatrixWorld(true);
  const rc = new THREE.Raycaster();
  const dir = new THREE.Vector3(0, -1, 0);
  const deckHits = [];
  for (let z = wb.min[2] + 0.5; z <= wb.max[2] - 0.5; z += 0.8) {
    rc.set(new THREE.Vector3(0, 5, z), dir);
    const h = rc.intersectObject(pier, true);
    if (h.length) deckHits.push({ z: round(z, 2), y: round(h[0].point.y, 3) });
  }
  // Sample across width at z = 13.0
  const widthHits = [];
  for (let x = wb.min[0]; x <= wb.max[0]; x += 0.15) {
    rc.set(new THREE.Vector3(x, 5, 13.0), dir);
    const h = rc.intersectObject(pier, true);
    if (h.length) widthHits.push({ x: round(x, 2), y: round(h[0].point.y, 3) });
  }
  return { worldBBox: wb, localBBox: full, deckHits, widthHitsAtZ13: widthHits };
}

function analyzeIslandStairs(islandBase) {
  islandBase.updateMatrixWorld(true);
  const rc = new THREE.Raycaster();
  const dir = new THREE.Vector3(0, -1, 0);
  // Scan grid on island to find steep steps/stairs (z from -4 to 6, x from -5 to 5)
  const stairSamples = [];
  for (let z = 4.5; z >= -5.5; z -= 0.25) {
    rc.set(new THREE.Vector3(0.0, 12, z), dir);
    const h = rc.intersectObject(islandBase, true);
    if (h.length) {
      stairSamples.push({ x: 0, z: round(z, 2), y: round(h[0].point.y, 3), ny: round(h[0].face?.normal?.y ?? 1, 2) });
    }
  }
  return { centerProfileZ: stairSamples };
}

export async function runS0Audit() {
  document.getElementById("loading-veil")?.remove();
  const scene = new THREE.Scene();
  const sunDir = new THREE.Vector3(0.55, 0.72, 0.42).normalize();

  const [island, boyGltf] = await Promise.all([
    loadModularIsland(scene, sunDir, 4),
    new Promise((res, rej) => new GLTFLoader().load("./models/straw_hat_boy_rigged.glb", res, undefined, rej)),
  ]);

  // Attach lounge sling deformer so sling exists
  createLoungeDeformer(island.loungeChair);

  // Create cabin interior
  const cabinInt = createCabinInterior(scene);
  cabinInt.group.visible = true;
  cabinInt.group.updateMatrixWorld(true);

  const boyReport = analyzeBoy(boyGltf);

  // Collect all outdoor objects
  const outdoor = {
    island_base: { ...getWorldBBox(island.islandBase), stairs: analyzeIslandStairs(island.islandBase) },
    wooden_pier: analyzePier(island.pier),
    lighthouse: getWorldBBox(island.lighthouse),
    wooden_cabin_exterior: analyzeCabinExt(island.cabin),
    bench: { worldBBox: getWorldBBox(island.bench), usable: analyzeBenchUsable(island.bench) },
    lounge_chair: { worldBBox: getWorldBBox(island.loungeChair), usable: analyzeLoungeUsable(island.loungeChair) },
    campfire: getWorldBBox(island.campfire),
    campfire_log: getWorldBBox(island.campfireLog),
    palms: [],
  };
  island.group.children.forEach((ch) => {
    if (ch.name.startsWith("coconut_palm_")) {
      outdoor.palms.push({ name: ch.name, ...getWorldBBox(ch) });
    }
  });

  // Collect all named & key cabin interior objects (relative to CABIN_INTERIOR_ORIGIN)
  const interior = {};
  const orig = CABIN_INTERIOR_ORIGIN;
  cabinInt.group.traverse((obj) => {
    if (!obj.name || obj.name === "CabinInterior") return;
    if (obj.isMesh || obj.isGroup) {
      const b = getWorldBBox(obj);
      b.localMin = [round(b.min[0] - orig.x), round(b.min[1] - orig.y), round(b.min[2] - orig.z)];
      b.localMax = [round(b.max[0] - orig.x), round(b.max[1] - orig.y), round(b.max[2] - orig.z)];
      interior[obj.name] = b;
    }
  });

  const result = {
    boy: boyReport,
    outdoor,
    cabinInterior: interior,
  };

  window.__S0_AUDIT__ = result;
  document.title = "S0_AUDIT_DONE";
}
