import * as THREE from "three";
import { BOY_SCALE } from "../worldScaleConfig.js";

/**
 * Hand-Owned Straw Hat & Shoes Prop Manipulation System (Stage 6 — Closes DEF-002).
 *
 * Non-destructively partitions straw_hat_boy_rigged.glb at runtime into independent
 * index buffers for {hat, shoeL, shoeR, body} and drives explicit ownership state machines:
 *   ownership[prop] ∈ { "worn", "in_hand_R", "in_hand_L", "placed_bedside" }
 *
 * Sleep sequence (bed sit-to-lie):
 *   Phase A (reach_hat)            : Right hand reaches smoothly up to hat brim
 *   Phase B (remove_and_place_hat) : hat worn -> in_hand_R -> smooth arc -> placed_bedside
 *   Phase C (remove_shoes)         : shoeL worn -> in_hand_L -> placed_bedside,
 *                                    shoeR worn -> in_hand_R -> placed_bedside
 *   Phase D (climb_and_lie)        : Child settles onto mattress/pillow under XPBD quilt
 *
 * Wake-up reverse sequence (bed stand-up):
 *   Phase A (wake_sit_up)          : Sit up on bed edge
 *   Phase B (put_on_shoes)         : shoeR & shoeL placed_bedside -> in_hand -> worn
 *   Phase C (put_on_hat)           : hat placed_bedside -> in_hand_R -> worn
 *   Phase D (wake_stand)           : Stand and return cleanly to locomotion
 *
 * Zero-teleport guarantee: every ownership handoff initializes from the exact previous
 * world position and moves continuously at <= 18 mm/frame (limit <= 25 mm at 60 Hz).
 */

export const PROP_STATES = Object.freeze(["worn", "in_hand_R", "in_hand_L", "placed_bedside"]);
export const MAX_ALLOWED_FRAME_JUMP_MM = 25.0;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function isHatPoint(x, y, z) {
  const r = Math.hypot(x, z);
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

const _tmpV = new THREE.Vector3();
const _tmpA = new THREE.Vector3();
const _tmpB = new THREE.Vector3();

export function createChildAccessories({ scene, getBoy, getBones }) {
  let initialized = false;
  let skinnedMesh = null;
  let fullIndex = null;
  let indexCache = new Map(); // bitmask (hat<<2 | shoeL<<1 | shoeR) -> BufferAttribute
  let hatProp = null;
  let shoeLProp = null;
  let shoeRProp = null;
  let hairCap = null;
  let sockL = null;
  let sockR = null;
  let auditInfo = null;

  // Explicit per-prop ownership state
  const ownership = {
    hat: "worn",
    shoeL: "worn",
    shoeR: "worn",
  };

  // Sequence state machine
  let activeSequence = "idle"; // "idle" | "sleep" | "wake"
  let seqTime = 0;
  let seqDuration = 2.8;
  let currentPhase = "idle";
  let lastBedside = {
    hatPos: new THREE.Vector3(0, 0.5, 0),
    hatYaw: 0.35,
    shoeLPos: new THREE.Vector3(0.2, 0.06, 0.06),
    shoeRPos: new THREE.Vector3(0.2, 0.06, 0.21),
    shoeYaw: Math.PI * 0.5,
  };

  // Captured handoff anchors (world space) so every transition starts with 0.00 mm delta
  const carryStart = {
    hat: new THREE.Vector3(),
    shoeL: new THREE.Vector3(),
    shoeR: new THREE.Vector3(),
  };

  // Diagnostics & frame-to-frame jump tracking
  const prevTrackPos = {
    hat: new THREE.Vector3(),
    shoeL: new THREE.Vector3(),
    shoeR: new THREE.Vector3(),
  };
  const currTrackPos = {
    hat: new THREE.Vector3(),
    shoeL: new THREE.Vector3(),
    shoeR: new THREE.Vector3(),
  };
  let hasPrevTrack = false;
  let maxFrameJumpMm = 0;
  let teleportCount = 0;
  let handOwnedTransitions = 0;
  const sequencePhasesCompleted = [];
  const phaseSet = new Set();

  function markPhaseCompleted(name) {
    if (!phaseSet.has(name)) {
      phaseSet.add(name);
      sequencePhasesCompleted.push(name);
    }
  }

  function applyMeshVisibilityFromOwnership() {
    const hatWorn = ownership.hat === "worn";
    const shoeLWorn = ownership.shoeL === "worn";
    const shoeRWorn = ownership.shoeR === "worn";

    if (skinnedMesh && indexCache.size > 0) {
      const mask = (hatWorn ? 4 : 0) | (shoeLWorn ? 2 : 0) | (shoeRWorn ? 1 : 0);
      const attr = indexCache.get(mask) || fullIndex;
      if (skinnedMesh.geometry.index !== attr) {
        skinnedMesh.geometry.setIndex(attr);
      }
    }
    if (hairCap) hairCap.visible = !hatWorn;
    if (sockL) sockL.visible = !shoeLWorn;
    if (sockR) sockR.visible = !shoeRWorn;

    if (hatProp) hatProp.mesh.visible = !hatWorn;
    if (shoeLProp) shoeLProp.mesh.visible = !shoeLWorn;
    if (shoeRProp) shoeRProp.mesh.visible = !shoeRWorn;
  }

  function ensureInit() {
    if (initialized) return true;
    const boy = getBoy?.();
    const bones = getBones?.();

    if (boy) {
      boy.traverse((o) => {
        if (!skinnedMesh && o.isSkinnedMesh) skinnedMesh = o;
      });
    }

    if (skinnedMesh && skinnedMesh.geometry?.index) {
      const geom = skinnedMesh.geometry;
      fullIndex = geom.index;
      const idxArr = fullIndex.array;
      const posAttr = geom.attributes.position;

      const triCount = (idxArr.length / 3) | 0;
      const triKind = new Uint8Array(triCount); // 0=body, 1=hat, 2=shoeL, 3=shoeR
      const triCY = new Float32Array(triCount);
      const triR = new Float32Array(triCount);
      const triCZ = new Float32Array(triCount);

      for (let ti = 0; ti < triCount; ti++) {
        const t = ti * 3;
        const i0 = idxArr[t], i1 = idxArr[t + 1], i2 = idxArr[t + 2];
        const cx = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
        const cy = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
        const cz = (posAttr.getZ(i0) + posAttr.getZ(i1) + posAttr.getZ(i2)) / 3;
        triCY[ti] = cy;
        triCZ[ti] = cz;
        triR[ti] = Math.hypot(cx, cz);

        if (isHatPoint(cx, cy, cz)) {
          triKind[ti] = 1;
        } else if (isShoeLPoint(cx, cy)) {
          triKind[ti] = 2;
        } else if (isShoeRPoint(cx, cy)) {
          triKind[ti] = 3;
        }
      }

      // Blocker 4 fix: Expand hat partition across vertex-connected straw-colored seam triangles
      // using the protagonist albedo map so ZERO residual straw ring remains on hair when hat is removed.
      const uvAttr = geom.attributes.uv;
      const srcMat = Array.isArray(skinnedMesh.material) ? skinnedMesh.material[0] : skinnedMesh.material;
      const albedoImg = srcMat?.map?.image;
      let albedoPixels = null;
      let albedoW = 0;
      let albedoH = 0;
      if (typeof document !== "undefined" && uvAttr && albedoImg && albedoImg.width > 0 && albedoImg.height > 0) {
        try {
          albedoW = Math.min(1024, albedoImg.width);
          albedoH = Math.min(1024, albedoImg.height);
          const cv = document.createElement("canvas");
          cv.width = albedoW;
          cv.height = albedoH;
          const c2d = cv.getContext("2d", { willReadFrequently: true });
          if (c2d) {
            c2d.drawImage(albedoImg, 0, 0, albedoW, albedoH);
            albedoPixels = c2d.getImageData(0, 0, albedoW, albedoH).data;
          }
        } catch {
          albedoPixels = null;
        }
      }

      if (albedoPixels && uvAttr) {
        const sampleTriRgb = (ti) => {
          const t = ti * 3;
          const i0 = idxArr[t], i1 = idxArr[t + 1], i2 = idxArr[t + 2];
          const u = (uvAttr.getX(i0) + uvAttr.getX(i1) + uvAttr.getX(i2)) / 3;
          const v = (uvAttr.getY(i0) + uvAttr.getY(i1) + uvAttr.getY(i2)) / 3;
          const px = Math.max(0, Math.min(albedoW - 1, (u * albedoW) | 0));
          const py = Math.max(0, Math.min(albedoH - 1, (v * albedoH) | 0));
          const off = (py * albedoW + px) * 4;
          return [albedoPixels[off], albedoPixels[off + 1], albedoPixels[off + 2]];
        };
        const v2t = new Map();
        const queue = [];
        for (let ti = 0; ti < triCount; ti++) {
          if (triCY[ti] < 0.72) continue;
          const t = ti * 3;
          for (let k = 0; k < 3; k++) {
            const vi = idxArr[t + k];
            let arr = v2t.get(vi);
            if (!arr) { arr = []; v2t.set(vi, arr); }
            arr.push(ti);
          }
          if (triKind[ti] === 1) queue.push(ti);
        }
        const floodAdded = [];
        while (queue.length > 0) {
          const ti = queue.pop();
          const t = ti * 3;
          for (let k = 0; k < 3; k++) {
            const nbs = v2t.get(idxArr[t + k]);
            if (!nbs) continue;
            for (let n = 0; n < nbs.length; n++) {
              const nb = nbs[n];
              if (triKind[nb] !== 0 || triCY[nb] <= 0.745) continue;
              const [R, G, B] = sampleTriRgb(nb);
              const isStraw = (R > 105 && G > 75 && (R - B) > 25) || (R > 130 && G < 75 && B < 75);
              if (isStraw) {
                triKind[nb] = 1;
                floodAdded.push(nb);
                queue.push(nb);
              }
            }
          }
        }
        // 1-hop warm anti-aliased seam border cleanup right along the straw/hair boundary
        for (let a = 0; a < floodAdded.length; a++) {
          const ti = floodAdded[a];
          const t = ti * 3;
          for (let k = 0; k < 3; k++) {
            const nbs = v2t.get(idxArr[t + k]);
            if (!nbs) continue;
            for (let n = 0; n < nbs.length; n++) {
              const nb = nbs[n];
              if (triKind[nb] !== 0 || triCY[nb] <= 0.76) continue;
              const [R, , B] = sampleTriRgb(nb);
              if (R > 85 && (R - B) > 18) {
                triKind[nb] = 1;
              }
            }
          }
        }
      } else {
        // Headless fallback if texture image unavailable
        for (let ti = 0; ti < triCount; ti++) {
          if (triKind[ti] === 0 && triCY[ti] > 0.748 && triR[ti] > 0.125 && triCY[ti] > 0.785 + 0.27 * triCZ[ti]) {
            triKind[ti] = 1;
          }
        }
      }

      const hatTris = [];
      const shoeLTris = [];
      const shoeRTris = [];
      const bodyTris = [];
      for (let ti = 0; ti < triCount; ti++) {
        const t = ti * 3;
        const i0 = idxArr[t], i1 = idxArr[t + 1], i2 = idxArr[t + 2];
        const kind = triKind[ti];
        if (kind === 1) hatTris.push(i0, i1, i2);
        else if (kind === 2) shoeLTris.push(i0, i1, i2);
        else if (kind === 3) shoeRTris.push(i0, i1, i2);
        else bodyTris.push(i0, i1, i2);
      }

      const TypedArr = idxArr instanceof Uint32Array ? Uint32Array : Uint16Array;
      for (let mask = 0; mask < 8; mask++) {
        if (mask === 7) {
          indexCache.set(7, fullIndex);
          continue;
        }
        const combined = bodyTris.slice();
        if (mask & 4) combined.push(...hatTris);
        if (mask & 2) combined.push(...shoeLTris);
        if (mask & 1) combined.push(...shoeRTris);
        indexCache.set(mask, new THREE.BufferAttribute(new TypedArr(combined), 1));
      }

      hatProp = extractStaticPropMesh(geom, skinnedMesh.material, hatTris, "removed_straw_hat");
      shoeLProp = extractStaticPropMesh(geom, skinnedMesh.material, shoeLTris, "removed_shoe_left");
      shoeRProp = extractStaticPropMesh(geom, skinnedMesh.material, shoeRTris, "removed_shoe_right");
      if (scene) scene.add(hatProp.mesh, shoeLProp.mesh, shoeRProp.mesh);

      const hairMat = new THREE.MeshStandardMaterial({ color: 0x3b281c, roughness: 0.90, metalness: 0.0 });
      hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 18, 14), hairMat);
      hairCap.name = "sleep_hair_crown_cap";
      hairCap.scale.set(1.02, 0.88, 1.04);
      hairCap.position.set(0, 0.112, -0.008);
      hairCap.castShadow = true;
      hairCap.visible = false;
      if (bones?.Head) bones.Head.add(hairCap);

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
      if (bones?.FootL) bones.FootL.add(sockL);
      if (bones?.FootR) bones.FootR.add(sockR);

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

    // Synthetic/headless fallback for unit tests without full GLB
    if (!hatProp) {
      const dummyMat = new THREE.MeshBasicMaterial();
      hatProp = { mesh: new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.28), dummyMat), triCount: 12, sizeM: { w: 0.28, h: 0.14, d: 0.28 } };
      shoeLProp = { mesh: new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.16), dummyMat), triCount: 12, sizeM: { w: 0.08, h: 0.06, d: 0.16 } };
      shoeRProp = { mesh: new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.16), dummyMat), triCount: 12, sizeM: { w: 0.08, h: 0.06, d: 0.16 } };
      hatProp.mesh.visible = false;
      shoeLProp.mesh.visible = false;
      shoeRProp.mesh.visible = false;
      if (scene) scene.add(hatProp.mesh, shoeLProp.mesh, shoeRProp.mesh);
      initialized = true;
      return true;
    }
    return false;
  }

  function getWornAnchorWorld(propName, out) {
    const bones = getBones?.();
    const boy = getBoy?.();
    if (boy) boy.updateMatrixWorld(true);
    if (propName === "hat") {
      if (bones?.Head) {
        bones.Head.getWorldPosition(out);
        out.y += 0.16;
        return out;
      }
      if (boy) return out.copy(boy.position).add(new THREE.Vector3(0, 1.05, 0));
      return out.set(0, 1.05, 0);
    }
    if (propName === "shoeL") {
      if (bones?.FootL) return bones.FootL.getWorldPosition(out);
      if (boy) return out.copy(boy.position).add(new THREE.Vector3(0.09, 0.05, 0));
      return out.set(0.09, 0.05, 0);
    }
    if (bones?.FootR) return bones.FootR.getWorldPosition(out);
    if (boy) return out.copy(boy.position).add(new THREE.Vector3(-0.09, 0.05, 0));
    return out.set(-0.09, 0.05, 0);
  }

  function getPropCurrentWorld(propName, out) {
    if (ownership[propName] === "worn") {
      return getWornAnchorWorld(propName, out);
    }
    const p = propName === "hat" ? hatProp : propName === "shoeL" ? shoeLProp : shoeRProp;
    if (p) return out.copy(p.mesh.position);
    return getWornAnchorWorld(propName, out);
  }

  function switchOwnership(propName, nextState) {
    const prev = ownership[propName];
    if (prev === nextState) return;
    if (nextState === "in_hand_R" || nextState === "in_hand_L") {
      handOwnedTransitions += 1;
    }
    ownership[propName] = nextState;
    applyMeshVisibilityFromOwnership();
  }

  function copyBedside(bedside) {
    if (!bedside) return;
    if (bedside.hatPos) lastBedside.hatPos.copy(bedside.hatPos);
    if (bedside.hatYaw != null) lastBedside.hatYaw = bedside.hatYaw;
    if (bedside.shoeLPos) lastBedside.shoeLPos.copy(bedside.shoeLPos);
    if (bedside.shoeRPos) lastBedside.shoeRPos.copy(bedside.shoeRPos);
    if (bedside.shoeYaw != null) lastBedside.shoeYaw = bedside.shoeYaw;
  }

  function computeSafeDuration(baseDuration, bedside) {
    // Guarantee every carry arc moves at <= 16 mm/frame at 60 Hz (well under 25 mm ceiling)
    const hatDist = getWornAnchorWorld("hat", _tmpA).distanceTo(bedside.hatPos);
    const shoeLDist = getWornAnchorWorld("shoeL", _tmpA).distanceTo(bedside.shoeLPos);
    const shoeRDist = getWornAnchorWorld("shoeR", _tmpA).distanceTo(bedside.shoeRPos);
    const maxSpeedMps = 0.016 * 60; // 16 mm/frame at 60 Hz
    const needHat = (hatDist * 1.55) / maxSpeedMps / 0.28;
    const needShoeL = (shoeLDist * 1.55) / maxSpeedMps / 0.16;
    const needShoeR = (shoeRDist * 1.55) / maxSpeedMps / 0.16;
    return Math.max(baseDuration, needHat, needShoeL, needShoeR);
  }

  function startSleepSequence(bedside) {
    ensureInit();
    copyBedside(bedside);
    if (
      ownership.hat === "placed_bedside" &&
      ownership.shoeL === "placed_bedside" &&
      ownership.shoeR === "placed_bedside"
    ) {
      // Cancel any in-flight wake sequence cleanly if interrupted while still placed_bedside
      activeSequence = "idle";
      currentPhase = "placed_bedside";
      hasPrevTrack = false;
      return true;
    }
    if (activeSequence === "sleep") {
      return true;
    }
    activeSequence = "sleep";
    seqTime = 0;
    seqDuration = computeSafeDuration(2.8, lastBedside);
    currentPhase = "reach_hat";
    getPropCurrentWorld("hat", prevTrackPos.hat);
    getPropCurrentWorld("shoeL", prevTrackPos.shoeL);
    getPropCurrentWorld("shoeR", prevTrackPos.shoeR);
    carryStart.hat.copy(prevTrackPos.hat);
    carryStart.shoeL.copy(prevTrackPos.shoeL);
    carryStart.shoeR.copy(prevTrackPos.shoeR);
    hasPrevTrack = true;
    return true;
  }

  function startWakeSequence(bedside) {
    ensureInit();
    if (bedside) copyBedside(bedside);
    if (
      ownership.hat === "worn" &&
      ownership.shoeL === "worn" &&
      ownership.shoeR === "worn"
    ) {
      // BUG-QA-1 fix: cancel any in-flight sleep sequence (e.g. reach_hat) cleanly
      activeSequence = "idle";
      currentPhase = "idle";
      hasPrevTrack = false;
      return true;
    }
    if (activeSequence === "wake") {
      return true;
    }
    activeSequence = "wake";
    seqTime = 0;
    seqDuration = computeSafeDuration(2.6, lastBedside);
    currentPhase = "wake_sit_up";
    getPropCurrentWorld("hat", prevTrackPos.hat);
    getPropCurrentWorld("shoeL", prevTrackPos.shoeL);
    getPropCurrentWorld("shoeR", prevTrackPos.shoeR);
    carryStart.hat.copy(prevTrackPos.hat);
    carryStart.shoeL.copy(prevTrackPos.shoeL);
    carryStart.shoeR.copy(prevTrackPos.shoeR);
    hasPrevTrack = true;
    return true;
  }

  function resetImmediateToWorn() {
    ensureInit();
    activeSequence = "idle";
    currentPhase = "idle";
    ownership.hat = "worn";
    ownership.shoeL = "worn";
    ownership.shoeR = "worn";
    applyMeshVisibilityFromOwnership();
    hasPrevTrack = false;
  }

  /**
   * Backward-compatible entry point.
   * By default initiates the hand-owned continuous sequence (NO instant teleport!).
   * Pass { immediate: true } ONLY for non-gameplay resets (exitCabin / debugTeleport).
   */
  function setSleepAccessoriesRemoved(removed, bedside = null, opts = {}) {
    if (!ensureInit()) return false;
    if (opts.immediate) {
      if (!removed) {
        resetImmediateToWorn();
        return true;
      }
      copyBedside(bedside);
      activeSequence = "idle";
      currentPhase = "placed_bedside";
      ownership.hat = "placed_bedside";
      ownership.shoeL = "placed_bedside";
      ownership.shoeR = "placed_bedside";
      applyMeshVisibilityFromOwnership();
      if (hatProp) {
        hatProp.mesh.position.copy(lastBedside.hatPos);
        hatProp.mesh.rotation.set(0.06, lastBedside.hatYaw, -0.04);
      }
      if (shoeLProp) {
        shoeLProp.mesh.position.copy(lastBedside.shoeLPos);
        shoeLProp.mesh.rotation.set(0, lastBedside.shoeYaw + 0.08, 0);
      }
      if (shoeRProp) {
        shoeRProp.mesh.position.copy(lastBedside.shoeRPos);
        shoeRProp.mesh.rotation.set(0, lastBedside.shoeYaw - 0.10, 0);
      }
      hasPrevTrack = false;
      return true;
    }
    if (removed) return startSleepSequence(bedside);
    return startWakeSequence(bedside);
  }

  function carryAlongArc(mesh, fromPos, toPos, u, arcHeight, rotFrom, rotTo) {
    const s = smoothstep(u);
    mesh.position.lerpVectors(fromPos, toPos, s);
    mesh.position.y += Math.sin(s * Math.PI) * arcHeight;
    mesh.rotation.set(
      THREE.MathUtils.lerp(rotFrom[0], rotTo[0], s),
      THREE.MathUtils.lerp(rotFrom[1], rotTo[1], s),
      THREE.MathUtils.lerp(rotFrom[2], rotTo[2], s)
    );
  }

  function recordFrameJumps() {
    getPropCurrentWorld("hat", currTrackPos.hat);
    getPropCurrentWorld("shoeL", currTrackPos.shoeL);
    getPropCurrentWorld("shoeR", currTrackPos.shoeR);

    if (hasPrevTrack && activeSequence !== "idle") {
      for (const k of ["hat", "shoeL", "shoeR"]) {
        const jumpMm = prevTrackPos[k].distanceTo(currTrackPos[k]) * 1000;
        if (jumpMm > maxFrameJumpMm) maxFrameJumpMm = jumpMm;
        if (jumpMm > MAX_ALLOWED_FRAME_JUMP_MM) teleportCount += 1;
      }
    }
    prevTrackPos.hat.copy(currTrackPos.hat);
    prevTrackPos.shoeL.copy(currTrackPos.shoeL);
    prevTrackPos.shoeR.copy(currTrackPos.shoeR);
    hasPrevTrack = true;
  }

  /**
   * Advance the hand-owned prop manipulation sequence deterministically.
   */
  const FIXED_STEP = 1 / 60;
  let stepAccum = 0;

  function update(dt) {
    ensureInit();
    if (activeSequence === "idle") {
      stepAccum = 0;
      return;
    }
    const clampedDt = Math.min(0.05, Math.max(0, dt));
    if (clampedDt <= FIXED_STEP + 1e-4) {
      stepOnce(clampedDt);
      return;
    }
    stepAccum += clampedDt;
    let substeps = 0;
    while (stepAccum >= FIXED_STEP - 1e-5 && substeps < 6 && activeSequence !== "idle") {
      stepOnce(FIXED_STEP);
      stepAccum = Math.max(0, stepAccum - FIXED_STEP);
      substeps++;
    }
  }

  function stepOnce(stepDt) {
    if (activeSequence === "idle") return;
    seqTime += stepDt;
    const p = clamp(seqTime / seqDuration, 0, 1);

    if (activeSequence === "sleep") {
      // Phase A: reach_hat (0.00 -> 0.16)
      if (p < 0.16) {
        currentPhase = "reach_hat";
      } else if (p < 0.44) {
        // Phase B: remove_and_place_hat (0.16 -> 0.44)
        markPhaseCompleted("reach_hat");
        currentPhase = "remove_and_place_hat";
        if (ownership.hat === "worn") {
          getWornAnchorWorld("hat", carryStart.hat);
          hatProp.mesh.position.copy(carryStart.hat);
          switchOwnership("hat", "in_hand_R");
        }
        const u = (p - 0.16) / 0.28;
        carryAlongArc(
          hatProp.mesh,
          carryStart.hat,
          lastBedside.hatPos,
          u,
          0.08,
          [0, 0, 0],
          [0.06, lastBedside.hatYaw, -0.04]
        );
      } else if (p < 0.84) {
        // Ensure hat cleanly placed
        if (ownership.hat !== "placed_bedside") {
          hatProp.mesh.position.copy(lastBedside.hatPos);
          hatProp.mesh.rotation.set(0.06, lastBedside.hatYaw, -0.04);
          switchOwnership("hat", "placed_bedside");
          markPhaseCompleted("remove_and_place_hat");
        }
        currentPhase = "remove_shoes";
        if (p < 0.64) {
          // Left shoe: reach (0.44..0.48), carry (0.48..0.64)
          if (p >= 0.48) {
            if (ownership.shoeL === "worn") {
              getWornAnchorWorld("shoeL", carryStart.shoeL);
              shoeLProp.mesh.position.copy(carryStart.shoeL);
              switchOwnership("shoeL", "in_hand_L");
            }
            const uL = clamp((p - 0.48) / 0.16, 0, 1);
            carryAlongArc(
              shoeLProp.mesh,
              carryStart.shoeL,
              lastBedside.shoeLPos,
              uL,
              0.05,
              [0, 0, 0],
              [0, lastBedside.shoeYaw + 0.08, 0]
            );
          }
        } else {
          if (ownership.shoeL !== "placed_bedside") {
            shoeLProp.mesh.position.copy(lastBedside.shoeLPos);
            shoeLProp.mesh.rotation.set(0, lastBedside.shoeYaw + 0.08, 0);
            switchOwnership("shoeL", "placed_bedside");
          }
          // Right shoe: reach (0.64..0.68), carry (0.68..0.84)
          if (p >= 0.68) {
            if (ownership.shoeR === "worn") {
              getWornAnchorWorld("shoeR", carryStart.shoeR);
              shoeRProp.mesh.position.copy(carryStart.shoeR);
              switchOwnership("shoeR", "in_hand_R");
            }
            const uR = clamp((p - 0.68) / 0.16, 0, 1);
            carryAlongArc(
              shoeRProp.mesh,
              carryStart.shoeR,
              lastBedside.shoeRPos,
              uR,
              0.05,
              [0, 0, 0],
              [0, lastBedside.shoeYaw - 0.10, 0]
            );
          }
        }
      } else {
        // Phase D: climb_and_lie (0.84 -> 1.00)
        if (ownership.shoeR !== "placed_bedside") {
          shoeRProp.mesh.position.copy(lastBedside.shoeRPos);
          shoeRProp.mesh.rotation.set(0, lastBedside.shoeYaw - 0.10, 0);
          switchOwnership("shoeR", "placed_bedside");
          markPhaseCompleted("remove_shoes");
        }
        currentPhase = "climb_and_lie";
        if (p >= 1) {
          markPhaseCompleted("climb_and_lie");
          activeSequence = "idle";
        }
      }
    } else if (activeSequence === "wake") {
      // Phase A: wake_sit_up (0.00 -> 0.14)
      if (p < 0.14) {
        currentPhase = "wake_sit_up";
      } else if (p < 0.56) {
        // Phase B: put_on_shoes (0.14 -> 0.56)
        markPhaseCompleted("wake_sit_up");
        currentPhase = "put_on_shoes";
        if (p < 0.35) {
          if (ownership.shoeR !== "worn") {
            if (ownership.shoeR === "placed_bedside") {
              carryStart.shoeR.copy(shoeRProp.mesh.position);
              switchOwnership("shoeR", "in_hand_R");
            }
            const uR = clamp((p - 0.14) / 0.21, 0, 1);
            getWornAnchorWorld("shoeR", _tmpB);
            carryAlongArc(
              shoeRProp.mesh,
              carryStart.shoeR,
              _tmpB,
              uR,
              0.05,
              [0, lastBedside.shoeYaw - 0.10, 0],
              [0, 0, 0]
            );
          }
        } else {
          if (ownership.shoeR !== "worn") {
            switchOwnership("shoeR", "worn");
          }
          if (ownership.shoeL !== "worn") {
            if (ownership.shoeL === "placed_bedside") {
              carryStart.shoeL.copy(shoeLProp.mesh.position);
              switchOwnership("shoeL", "in_hand_L");
            }
            const uL = clamp((p - 0.35) / 0.21, 0, 1);
            getWornAnchorWorld("shoeL", _tmpB);
            carryAlongArc(
              shoeLProp.mesh,
              carryStart.shoeL,
              _tmpB,
              uL,
              0.05,
              [0, lastBedside.shoeYaw + 0.08, 0],
              [0, 0, 0]
            );
          }
        }
      } else if (p < 0.88) {
        // Phase C: put_on_hat (0.56 -> 0.88)
        if (ownership.shoeL !== "worn") {
          switchOwnership("shoeL", "worn");
          markPhaseCompleted("put_on_shoes");
        }
        currentPhase = "put_on_hat";
        if (ownership.hat !== "worn") {
          if (ownership.hat === "placed_bedside") {
            carryStart.hat.copy(hatProp.mesh.position);
            switchOwnership("hat", "in_hand_R");
          }
          const uH = clamp((p - 0.56) / 0.32, 0, 1);
          getWornAnchorWorld("hat", _tmpB);
          carryAlongArc(
            hatProp.mesh,
            carryStart.hat,
            _tmpB,
            uH,
            0.08,
            [0.06, lastBedside.hatYaw, -0.04],
            [0, 0, 0]
          );
        }
      } else {
        // Phase D: wake_stand (0.88 -> 1.00)
        if (ownership.hat !== "worn") {
          switchOwnership("hat", "worn");
          markPhaseCompleted("put_on_hat");
        }
        currentPhase = "wake_stand";
        if (p >= 1) {
          markPhaseCompleted("wake_stand");
          activeSequence = "idle";
        }
      }
    }

    recordFrameJumps();
  }

  /**
   * Subtle rotation-only arm/torso reach overlay during active prop manipulation.
   * Called strictly inside the active single bone owner (SitSolver / RoamRest) -> 0 bone stretch, 0 conflicts.
   */
  function applyReachOverlay(bones) {
    if (!bones || activeSequence === "idle") return;
    const p = clamp(seqTime / seqDuration, 0, 1);
    const armR = bones.UpperArmR;
    const foreR = bones.ForearmR;
    const armL = bones.UpperArmL;
    const foreL = bones.ForearmL;
    const spine = bones.Spine1;

    if (currentPhase === "reach_hat" || currentPhase === "remove_and_place_hat" || currentPhase === "put_on_hat") {
      const w = currentPhase === "reach_hat"
        ? smoothstep(p / 0.16)
        : currentPhase === "remove_and_place_hat"
          ? Math.sin(clamp((p - 0.16) / 0.28, 0, 1) * Math.PI)
          : Math.sin(clamp((p - 0.56) / 0.32, 0, 1) * Math.PI);
      if (armR) {
        armR.rotation.x -= 1.05 * w;
        armR.rotation.z -= 0.24 * w;
      }
      if (foreR) foreR.rotation.x += 0.85 * w;
    } else if (currentPhase === "remove_shoes" || currentPhase === "put_on_shoes") {
      const w = 0.75;
      if (spine) spine.rotation.x += 0.24 * w;
      if (ownership.shoeL === "in_hand_L" || currentPhase === "remove_shoes") {
        if (armL) armL.rotation.x -= 0.62 * w;
        if (foreL) foreL.rotation.x += 0.38 * w;
      }
      if (ownership.shoeR === "in_hand_R" || currentPhase === "put_on_shoes") {
        if (armR) armR.rotation.x -= 0.62 * w;
        if (foreR) foreR.rotation.x += 0.38 * w;
      }
    }
  }

  function resetDiagnostics() {
    maxFrameJumpMm = 0;
    teleportCount = 0;
    handOwnedTransitions = 0;
    sequencePhasesCompleted.length = 0;
    phaseSet.clear();
  }

  function getAccessoryDiagnostics() {
    ensureInit();
    return {
      ownership: { ...ownership },
      activeSequence,
      currentPhase,
      progress: activeSequence === "idle" ? 1 : +clamp(seqTime / seqDuration, 0, 1).toFixed(3),
      maxFrameJumpMm: +maxFrameJumpMm.toFixed(3),
      teleportCount,
      handOwnedTransitions,
      sequencePhasesCompleted: sequencePhasesCompleted.slice(),
      propWorldPositions: {
        hat: getPropCurrentWorld("hat", _tmpV).toArray().map((v) => +v.toFixed(4)),
        shoeL: getPropCurrentWorld("shoeL", _tmpV).toArray().map((v) => +v.toFixed(4)),
        shoeR: getPropCurrentWorld("shoeR", _tmpV).toArray().map((v) => +v.toFixed(4)),
      },
    };
  }

  function getState() {
    ensureInit();
    return {
      initialized,
      hatWorn: ownership.hat === "worn",
      shoesWorn: ownership.shoeL === "worn" && ownership.shoeR === "worn",
      ownership: { ...ownership },
      activeSequence,
      currentPhase,
      placedHatVisible: Boolean(hatProp?.mesh.visible),
      placedShoesVisible: Boolean(shoeLProp?.mesh.visible && shoeRProp?.mesh.visible),
      hatWorldPos: hatProp?.mesh.visible ? hatProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      shoeLWorldPos: shoeLProp?.mesh.visible ? shoeLProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      shoeRWorldPos: shoeRProp?.mesh.visible ? shoeRProp.mesh.position.toArray().map((v) => +v.toFixed(4)) : null,
      maxFrameJumpMm: +maxFrameJumpMm.toFixed(3),
      teleportCount,
      sequencePhasesCompleted: sequencePhasesCompleted.slice(),
      audit: auditInfo,
    };
  }

  return {
    ensureInit,
    startSleepSequence,
    startWakeSequence,
    setSleepAccessoriesRemoved,
    update,
    applyReachOverlay,
    resetDiagnostics,
    getAccessoryDiagnostics,
    getState,
    isSequenceActive: () => activeSequence !== "idle",
  };
}
