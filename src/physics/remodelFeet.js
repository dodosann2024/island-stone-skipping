import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { BOY_SCALE } from "../worldScaleConfig.js";
import { enhanceGhibliMaterial } from "../world.js";

/**
 * Runtime loader for the Blender-remodeled bare feet and independent sandals.
 * Feet stay in hero model space and bind to the existing Shin/Foot bones.
 * Sandals are complete closed shells used when the original extracted shoes
 * would otherwise show torn rims.
 */

export const BARE_FOOT_SKIN_HEX = 0xeda366;

const loader = new GLTFLoader();
let feetPromise = null;
let sandalPromise = null;

function boneIndex(skeleton, key) {
  return skeleton.bones.findIndex((b) => String(b.name || "").replace(/\./g, "") === key);
}

function loadGltf(url) {
  return new Promise((resolve, reject) => {
    loader.load(url, resolve, undefined, reject);
  });
}

function makeSkinMaterial(srcMat) {
  const material = new THREE.MeshStandardMaterial({
    color: BARE_FOOT_SKIN_HEX,
    roughness: srcMat?.roughness ?? 0.84,
    metalness: 0.0,
  });
  enhanceGhibliMaterial(material, { isCharacter: true });
  material.side = THREE.FrontSide;
  material.flatShading = false;
  return material;
}

function assignSkinWeights(geo, shinIndex, footIndex) {
  const pos = geo.attributes.position;
  const skinIndex = new Uint16Array(pos.count * 4);
  const skinWeight = new Float32Array(pos.count * 4);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    let t = (y - 0.046) / 0.068;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    t = t * t * (3 - 2 * t);
    skinIndex[i * 4] = shinIndex;
    skinIndex[i * 4 + 1] = footIndex;
    skinWeight[i * 4] = t;
    skinWeight[i * 4 + 1] = 1 - t;
  }
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(skinIndex, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(skinWeight, 4));
}

function meshFromGltf(gltf, nameHint) {
  let found = null;
  gltf.scene.traverse((o) => {
    if (found || !o.isMesh) return;
    const n = String(o.name || "");
    if (!nameHint || n.includes(nameHint) || n.toLowerCase().includes(nameHint.toLowerCase())) found = o;
  });
  if (!found) {
    gltf.scene.traverse((o) => {
      if (!found && o.isMesh) found = o;
    });
  }
  return found;
}

function collectMeshes(gltf) {
  const meshes = [];
  gltf.scene.traverse((o) => {
    if (o.isMesh) meshes.push(o);
  });
  return meshes;
}

export function loadRemodelFeet() {
  if (!feetPromise) feetPromise = loadGltf("./remodel/bare_feet_remodel.glb");
  return feetPromise;
}

export function loadRemodelSandals() {
  if (!sandalPromise) sandalPromise = loadGltf("./remodel/sandals_remodel.glb");
  return sandalPromise;
}

export async function createRemodeledBareFeet({ skinnedMesh }) {
  if (!skinnedMesh?.skeleton || !skinnedMesh.parent) return null;
  const gltf = await loadRemodelFeet();
  const meshes = collectMeshes(gltf);
  if (meshes.length < 2) return null;

  const srcMat = Array.isArray(skinnedMesh.material) ? skinnedMesh.material[0] : skinnedMesh.material;
  const material = makeSkinMaterial(srcMat);
  const shinL = boneIndex(skinnedMesh.skeleton, "ShinL");
  const footL = boneIndex(skinnedMesh.skeleton, "FootL");
  const shinR = boneIndex(skinnedMesh.skeleton, "ShinR");
  const footR = boneIndex(skinnedMesh.skeleton, "FootR");
  if (shinL < 0 || footL < 0 || shinR < 0 || footR < 0) return null;

  const makeSide = (src, side) => {
    const geo = src.geometry.clone();
    geo.computeVertexNormals();
    assignSkinWeights(geo, side === "L" ? shinL : shinR, side === "L" ? footL : footR);
    const mesh = new THREE.SkinnedMesh(geo, material);
    mesh.name = side === "L" ? "bare_foot_left" : "bare_foot_right";
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.visible = false;
    mesh.bind(skinnedMesh.skeleton, skinnedMesh.bindMatrix);
    skinnedMesh.parent.add(mesh);
    return mesh;
  };

  // Export keeps left then right; fall back to X centroid if names drifted.
  const ranked = meshes
    .map((m) => {
      m.geometry.computeBoundingBox();
      const box = m.geometry.boundingBox;
      return { mesh: m, cx: (box.min.x + box.max.x) * 0.5 };
    })
    .sort((a, b) => b.cx - a.cx);
  const left = makeSide(ranked[0].mesh, "L");
  const right = makeSide(ranked[1].mesh, "R");
  return { left, right, material };
}

function recenterScaledGeometry(srcGeo) {
  const geo = srcGeo.clone();
  const pos = geo.attributes.position;
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) * BOY_SCALE;
    const y = pos.getY(i) * BOY_SCALE;
    const z = pos.getZ(i) * BOY_SCALE;
    pos.setXYZ(i, x, y, z);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  const cx = (minX + maxX) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) - cx, pos.getY(i) - minY, pos.getZ(i) - cz);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

export async function attachRemodeledSandalShell(shoeProp, side) {
  if (!shoeProp?.mesh) return false;
  const gltf = await loadRemodelSandals();
  const meshes = collectMeshes(gltf);
  if (!meshes.length) return false;
  const ranked = meshes
    .map((m) => {
      m.geometry.computeBoundingBox();
      const box = m.geometry.boundingBox;
      return { mesh: m, cx: (box.min.x + box.max.x) * 0.5 };
    })
    .sort((a, b) => b.cx - a.cx);
  const src = side === "L" ? ranked[0].mesh : ranked[ranked.length - 1].mesh;
  const geo = recenterScaledGeometry(src.geometry);

  const leather = new THREE.MeshStandardMaterial({
    color: 0x7a4a22,
    roughness: 0.82,
    metalness: 0.04,
  });
  enhanceGhibliMaterial(leather);
  shoeProp.mesh.geometry = geo;
  shoeProp.mesh.material = leather;
  shoeProp.mesh.traverse((o) => {
    if (o !== shoeProp.mesh && o.isMesh) o.visible = false;
  });
  shoeProp.remodelShell = shoeProp.mesh;
  return true;
}
