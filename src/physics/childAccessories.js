import * as THREE from "three";
import { BOY_SCALE } from "../worldScaleConfig.js";

/**
 * Runtime non-destructive Straw Hat & Shoes controller for straw_hat_boy_rigged.glb.
 *
 * Asset structure audit:
 * - straw_hat_boy_rigged.glb is a single watertight Tripo SkinnedMesh (27,276 verts, 47,194 tris, 1 material).
 * - Modifying the original .glb on disk is unnecessary and risks breaking formal appearance.
 * - Instead, at runtime we partition the index buffer in bind pose into:
 *     - hatIndices (~10,966 tris): tilted straw hat crown & flared brim on Head bone
 *     - shoeLIndices (~2,881 tris): left shoe/sandal (x > 0.005, y < 0.072) on Foot.L
 *     - shoeRIndices (~2,827 tris): right shoe/sandal (x < -0.005, y < 0.072) on Foot.R
 *     - bodyIndices (~30,520 tris): rest of the boy
 * - When wearing hat & shoes (default), we keep the 100% original full index buffer -> formal appearance is bit-for-bit identical.
 * - When sleeping on the adult bed, we swap to bodyIndices, reveal a snug dark-brown hair cap on Head and
 *   warm cream socked feet on Foot.L / Foot.R (so no seam/hole is visible), and place static clones of the
 *   EXACT extracted GLB hat & shoes (same Tripo material & UVs!) neatly on the bedside nightstand & floor.
 */

function isHatPoint(x, y, z) {
  const r = Math.hypot(x, z);
  // Exclude lower-nape dark hair below the tilted straw brim plane
  return y > 0.868 || (y > 0.745 && r > 0.155) || (y > 0.832 + 0.27 * z && y > 0.768 && r > 0.095);
}

function isShoeLPoint(x, y) {
  return x > 0.005 && y < 0.072;
}

function isShoeRPoint(x, y) {
  return x < -0.005 && y < 0.072;
}

function extractStaticPropMesh(srcGeom, srcMat, triIndices, name) {
  const posAttr = srcGeom.attributes.position;
  const normAttr = srcGeom.attributes.normal;
  const uvAttr = srcGeom.attributes.uv;

  const vertMap = new Map();
  const newPos = [];
  const newNorm = [];
  const newUv = [];
  const newIdx = [];

  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;

  for (let i = 0; i < triIndices.length; i++) {
    const oldVi = triIndices[i];
    let newVi = vertMap.get(oldVi);
    if (newVi === undefined) {
      newVi = newPos.length / 3;
      vertMap.set(oldVi, newVi);
      const x = posAttr.getX(oldVi) * BOY_SCALE;
      const y = posAttr.getY(oldVi) * BOY_SCALE;
      const z = posAttr.getZ(oldVi) * BOY_SCALE;
      newPos.push(x, y, z);
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
      if (normAttr) {
        newNorm.push(normAttr.getX(oldVi), normAttr.getY(oldVi), normAttr.getZ(oldVi));
      }
      if (uvAttr) {
        newUv.push(uvAttr.getX(oldVi), uvAttr.getY(oldVi));
      }
    }
    newIdx.push(newVi);
  }

  // Recenter XZ to 0 and shift bottom (minY) to y = 0 so prop rests flush on nightstand/floor
  const cx = (minX + maxX) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  for (let i = 0; i < newPos.length; i += 3) {
    newPos[i] -= cx;
    newPos[i + 1] -= minY;
    newPos[i + 2] -= cz;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(newPos, 3));
  if (newNorm.length) geo.setAttribute("normal", new THREE.Float32BufferAttribute(newNorm, 3));
  else geo.computeVertexNormals();
  if (newUv.length) geo.setAttribute("uv", new THREE.Float32BufferAttribute(newUv, 2));
  geo.setIndex(newIdx);
  geo.computeBoundingBox();

  // Clone material without skinning so static prop renders cleanly with identical Tripo albedo/roughness
  const mat = Array.isArray(srcMat) ? srcMat[0].clone() : srcMat.clone();
  mat.skinning = false;
  mat.side = THREE.DoubleSide;

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.visible = false;
  return {
    mesh,
    triCount: triIndices.length / 3,
    sizeM: {
      w: +(maxX - minX).toFixed(4),
      h: +(maxY - minY).toFixed(4),
      d: +(maxZ - minZ).toFixed(4),
    },
  };
}

export function createChildAccessories({ scene, getBoy, getBones }) {
  let initialized = false;
  let skinnedMesh = null;
  let fullIndex = null;
  let sleepIndex = null; // body without hat & shoes
  let hatProp = null;
  let shoeLProp = null;
  let shoeRProp = null;
  let hairCap = null;
  let sockL = null;
  let sockR = null;
  let hatWorn = true;
  let shoesWorn = true;
  let auditInfo = null;

  function ensureInit() {
    if (initialized) return Boolean(skinnedMesh);
    const boy = getBoy();
    const bones = getBones();
    if (!boy || !bones?.Head) return false;

    boy.traverse((o) => {
      if (!skinnedMesh && o.isSkinnedMesh) skinnedMesh = o;
    });
    if (!skinnedMesh || !skinnedMesh.geometry?.index) return false;

    const geom = skinnedMesh.geometry;
    fullIndex = geom.index;
    const idxArr = fullIndex.array;
    const posAttr = geom.attributes.position;

    const hatTris = [];
    const shoeLTris = [];
    const shoeRTris = [];
    const bodyTris = [];

    for (let t = 0; t < idxArr.length; t += 3) {
      const i0 = idxArr[t], i1 = idxArr[t + 1], i2 = idxArr[t + 2];
      const cx = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
      const cy = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
      const cz = (posAttr.getZ(i0) + posAttr.getZ(i1) + posAttr.getZ(i2)) / 3;

      if (isHatPoint(cx, cy, cz)) {
        hatTris.push(i0, i1, i2);
      } else if (isShoeLPoint(cx, cy)) {
        shoeLTris.push(i0, i1, i2);
      } else if (isShoeRPoint(cx, cy)) {
        shoeRTris.push(i0, i1, i2);
      } else {
        bodyTris.push(i0, i1, i2);
      }
    }

    const TypedArr = idxArr instanceof Uint32Array ? Uint32Array : Uint16Array;
    sleepIndex = new THREE.BufferAttribute(new TypedArr(bodyTris), 1);

    // Build exact static bedside props using the GLB's own geometry & Tripo texture
    hatProp = extractStaticPropMesh(geom, skinnedMesh.material, hatTris, "removed_straw_hat");
    shoeLProp = extractStaticPropMesh(geom, skinnedMesh.material, shoeLTris, "removed_shoe_left");
    shoeRProp = extractStaticPropMesh(geom, skinnedMesh.material, shoeRTris, "removed_shoe_right");
    scene.add(hatProp.mesh, shoeLProp.mesh, shoeRProp.mesh);

    // Snug dark-brown hair crown cap attached to Head bone (visible only when hat is removed)
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x3b281c, roughness: 0.90, metalness: 0.0 });
    hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 18, 14), hairMat);
    hairCap.name = "sleep_hair_crown_cap";
    hairCap.scale.set(1.02, 0.88, 1.04);
    // Head joint sits at y ~ 0.652 in model space; crown top sits around y ~ 0.855 -> local +0.115
    hairCap.position.set(0, 0.112, -0.008);
    hairCap.castShadow = true;
    hairCap.visible = false;
    bones.Head.add(hairCap);

    // Warm cream socked feet caps attached to Foot.L / Foot.R (visible only when shoes are removed)
    const sockMat = new THREE.MeshStandardMaterial({ color: 0xf0e4cf, roughness: 0.88, metalness: 0.0 });
    const makeSock = (name) => {
      const g = new THREE.Group();
      g.name = name;
      const footBall = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.056, 6, 10), sockMat);
      footBall.rotation.x = Math.PI / 2;
      footBall.position.set(0, -0.044, 0.018);
      const ankleCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.032, 0.042, 10), sockMat);
      ankleCuff.position.set(0, -0.018, -0.010);
      g.add(footBall, ankleCuff);
      g.visible = false;
      return g;
    };
    sockL = makeSock("sleep_sock_left");
    sockR = makeSock("sleep_sock_right");
    if (bones.FootL) bones.FootL.add(sockL);
    if (bones.FootR) bones.FootR.add(sockR);

    auditInfo = {
      totalTris: idxArr.length / 3,
      hatTriCount: hatProp.triCount,
      shoeLTriCount: shoeLProp.triCount,
      shoeRTriCount: shoeRProp.triCount,
      bodyTriCount: bodyTris.length / 3,
      hatSizeM: hatProp.sizeM,
      shoeLSizeM: shoeLProp.sizeM,
      shoeRSizeM: shoeRProp.sizeM,
    };

    initialized = true;
    return true;
  }

  /**
   * Toggle sleep accessories (remove hat & shoes to bedside nightstand/floor, or restore them on wake).
   * @param {boolean} removed
   * @param {{ hatPos?: THREE.Vector3, hatYaw?: number, shoeLPos?: THREE.Vector3, shoeRPos?: THREE.Vector3, shoeYaw?: number }} bedside
   */
  function setSleepAccessoriesRemoved(removed, bedside = null) {
    if (!ensureInit()) return false;
    const wantRemoved = Boolean(removed);

    if (wantRemoved) {
      skinnedMesh.geometry.setIndex(sleepIndex);
      hatWorn = false;
      shoesWorn = false;
      if (hairCap) hairCap.visible = true;
      if (sockL) sockL.visible = true;
      if (sockR) sockR.visible = true;

      if (bedside?.hatPos && hatProp) {
        hatProp.mesh.position.copy(bedside.hatPos);
        hatProp.mesh.rotation.set(0.06, bedside.hatYaw ?? 0.35, -0.04);
        hatProp.mesh.visible = true;
      }
      if (bedside?.shoeLPos && shoeLProp) {
        shoeLProp.mesh.position.copy(bedside.shoeLPos);
        shoeLProp.mesh.rotation.set(0, (bedside.shoeYaw ?? Math.PI * 0.5) + 0.08, 0);
        shoeLProp.mesh.visible = true;
      }
      if (bedside?.shoeRPos && shoeRProp) {
        shoeRProp.mesh.position.copy(bedside.shoeRPos);
        shoeRProp.mesh.rotation.set(0, (bedside.shoeYaw ?? Math.PI * 0.5) - 0.10, 0);
        shoeRProp.mesh.visible = true;
      }
    } else {
      skinnedMesh.geometry.setIndex(fullIndex);
      hatWorn = true;
      shoesWorn = true;
      if (hairCap) hairCap.visible = false;
      if (sockL) sockL.visible = false;
      if (sockR) sockR.visible = false;
      if (hatProp) hatProp.mesh.visible = false;
      if (shoeLProp) shoeLProp.mesh.visible = false;
      if (shoeRProp) shoeRProp.mesh.visible = false;
    }
    return true;
  }

  function getState() {
    ensureInit();
    return {
      initialized,
      hatWorn,
      shoesWorn,
      placedHatVisible: Boolean(hatProp?.mesh.visible),
      placedShoesVisible: Boolean(shoeLProp?.mesh.visible && shoeRProp?.mesh.visible),
      hatWorldPos: hatProp?.mesh.visible ? hatProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      shoeLWorldPos: shoeLProp?.mesh.visible ? shoeLProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      shoeRWorldPos: shoeRProp?.mesh.visible ? shoeRProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      audit: auditInfo,
    };
  }

  return {
    ensureInit,
    setSleepAccessoriesRemoved,
    getState,
  };
}
