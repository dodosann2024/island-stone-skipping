import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { BOY_ANTHROPOMETRICS, BOY_SCALE } from "../worldScaleConfig.js";
import { enhanceGhibliMaterial } from "../world.js";

/**
 * Runtime loader for the Tripo/Blender bare feet and independent sandals.
 * Feet are scaled into hero model space, seated on the authored ankles, and
 * bound to the existing Shin/Foot bones. Floor sandals keep their PBR maps.
 */

export const BARE_FOOT_SKIN_HEX = 0xeda366;

const loader = new GLTFLoader();
const gltfCache = new Map();

export const REMODEL_ASSET_PATHS = Object.freeze({
  bareFootLeft: "./remodel/bare_foot_left_opt.glb",
  bareFootRight: "./remodel/bare_foot_right_opt.glb",
  sandalLeft: "./remodel/sandal_left_opt.glb",
  sandalRight: "./remodel/sandal_right_opt.glb",
  bareFeetRemodel: "./remodel/bare_feet_remodel.glb",
  sandalsRemodel: "./remodel/sandals_remodel.glb",
  barefootWelded: "./remodel/character_barefoot_welded.glb",
});

export const HERO_FOOT = Object.freeze({
  length: BOY_ANTHROPOMETRICS.footLengthM / BOY_SCALE,
  ankleY: BOY_ANTHROPOMETRICS.ankleHeightM / BOY_SCALE,
  joinY: 0.108,
  overlapY: 0.132,
  calfRadius: 0.0342,
  hemRadius: 0.0336,
  leftAnkle: Object.freeze({ x: 0.0642, z: -0.0312 }),
  rightAnkle: Object.freeze({ x: -0.0698, z: -0.0336 }),
});

function boneIndex(skeleton, key) {
  return skeleton.bones.findIndex((b) => String(b.name || "").replace(/\./g, "") === key);
}

function loadGltf(url) {
  if (!gltfCache.has(url)) {
    gltfCache.set(
      url,
      new Promise((resolve, reject) => {
        loader.load(url, resolve, undefined, reject);
      })
    );
  }
  return gltfCache.get(url);
}

function firstMesh(gltf) {
  let found = null;
  gltf.scene.traverse((o) => {
    if (!found && o.isMesh) found = o;
  });
  return found;
}

function cloneMaterial(src) {
  const material = src ? src.clone() : new THREE.MeshStandardMaterial({ color: 0xffffff });
  material.side = THREE.FrontSide;
  material.flatShading = false;
  material.needsUpdate = true;
  return material;
}

function measureAnkle(pos) {
  let maxY = -Infinity;
  for (let i = 0; i < pos.count; i++) maxY = Math.max(maxY, pos.getY(i));
  const band = [];
  const cut = maxY - Math.max(0.0045, maxY * 0.08);
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) >= cut) band.push(i);
  }
  let cx = 0;
  let cz = 0;
  for (const i of band) {
    cx += pos.getX(i);
    cz += pos.getZ(i);
  }
  cx /= Math.max(1, band.length);
  cz /= Math.max(1, band.length);
  const radii = band
    .map((i) => Math.hypot(pos.getX(i) - cx, pos.getZ(i) - cz))
    .sort((a, b) => a - b);
  const radius = radii.length ? radii[(radii.length * 0.55) | 0] : 0.028;
  return { x: cx, z: cz, y: maxY, radius };
}

function transformFootGeometry(srcGeo, side) {
  const geo = srcGeo.clone();
  geo.computeBoundingBox();
  const box = geo.boundingBox;
  const length = Math.max(1e-5, box.max.z - box.min.z);
  const scale = HERO_FOOT.length / length;
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) * scale, pos.getY(i) * scale, pos.getZ(i) * scale);
  }
  const ankle = measureAnkle(pos);
  const target = side === "L" ? HERO_FOOT.leftAnkle : HERO_FOOT.rightAnkle;
  let minY = Infinity;
  for (let i = 0; i < pos.count; i++) minY = Math.min(minY, pos.getY(i));
  const dx = target.x - ankle.x;
  const dy = -minY;
  const dz = target.z - ankle.z;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) + dx, pos.getY(i) + dy, pos.getZ(i) + dz);
  }
  pos.needsUpdate = true;
  if (nrm) nrm.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  blendAnkleIntoCalf(geo, side);
  tuckAnkleJoin(geo, side);
  paintAnkleSkinBlend(geo);
  const seated = measureAnkle(geo.attributes.position);
  geo.userData.ankle = seated;
  geo.userData.scale = scale;
  return geo;
}

function srgbByteToLinear(byte) {
  const x = Math.max(0, Math.min(255, byte)) / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}

function paintAnkleSkinBlend(geo) {
  // Darken only the inserted ankle so the Tripo foot meets the paler calf
  // without printing a bright cuff at the overlap.
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const y0 = HERO_FOOT.joinY - 0.018;
  const y1 = HERO_FOOT.overlapY;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    let t = (y - y0) / Math.max(1e-5, y1 - y0);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    t = t * t * (3 - 2 * t);
    const shade = 1 - 0.04 * t;
    colors[i * 3] = shade;
    colors[i * 3 + 1] = shade;
    colors[i * 3 + 2] = shade;
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
}

function blendAnkleIntoCalf(geo, side) {
  // Tripo feet keep Scheme C length, so the ankle stump ends near y=0.064.
  // Stretch only that stump into the authored calf and match the ankle radius.
  const pos = geo.attributes.position;
  const target = side === "L" ? HERO_FOOT.leftAnkle : HERO_FOOT.rightAnkle;
  let maxY = -Infinity;
  for (let i = 0; i < pos.count; i++) maxY = Math.max(maxY, pos.getY(i));
  const startY = Math.max(0.048, maxY - 0.034);
  const lift = HERO_FOOT.overlapY - maxY;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y < startY) continue;
    let t = (y - startY) / Math.max(1e-5, maxY - startY);
    t = t * t * (3 - 2 * t);
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const dx = x - target.x;
    const dz = z - target.z;
    const r = Math.hypot(dx, dz) || 1e-6;
    const nextR = r + (HERO_FOOT.calfRadius - r) * t;
    pos.setXYZ(i, target.x + (dx / r) * nextR, y + lift * t, target.z + (dz / r) * nextR);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
}

function tuckAnkleJoin(geo, side) {
  // The stretched Tripo stump can bulge past the calf hem and print a hard ring.
  // Tuck that band just inside the opening and light it like the calf cylinder.
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  const target = side === "L" ? HERO_FOOT.leftAnkle : HERO_FOOT.rightAnkle;
  const y0 = HERO_FOOT.joinY - 0.030;
  const y1 = HERO_FOOT.overlapY;
  const innerR = HERO_FOOT.hemRadius * 0.962;
  const coverR = HERO_FOOT.hemRadius * 1.012;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y < y0) continue;
    let t = (y - y0) / Math.max(1e-5, y1 - y0);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    t = t * t * (3 - 2 * t);
    const dx = pos.getX(i) - target.x;
    const dz = pos.getZ(i) - target.z;
    const r = Math.hypot(dx, dz) || 1e-6;
    // Just below the calf hem, widen a thin Tripo ankle so it covers the cut.
    // Above the hem the stump stays inside the calf.
    if (y < HERO_FOOT.joinY && y > HERO_FOOT.joinY - 0.016 && r < coverR) {
      const nextR = r + (coverR - r) * Math.max(t, 0.42);
      pos.setXYZ(i, target.x + (dx / r) * nextR, y, target.z + (dz / r) * nextR);
    } else if (y >= HERO_FOOT.joinY && r > innerR) {
      const nextR = r + (innerR - r) * Math.max(t, 0.55);
      pos.setXYZ(i, target.x + (dx / r) * nextR, y, target.z + (dz / r) * nextR);
    }
    if (nrm) {
      const nx = dx / r;
      const nz = dz / r;
      const ox = nrm.getX(i);
      const oy = nrm.getY(i);
      const oz = nrm.getZ(i);
      // Keep some authored ankle lighting. A fully cylindrical stump prints a cuff.
      const mixN = t * 0.45;
      const bx = ox * (1 - mixN) + nx * mixN;
      const by = oy * (1 - mixN * 0.55);
      const bz = oz * (1 - mixN) + nz * mixN;
      const len = Math.hypot(bx, by, bz) || 1;
      nrm.setXYZ(i, bx / len, by / len, bz / len);
    }
  }
  pos.needsUpdate = true;
  if (nrm) nrm.needsUpdate = true;
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
}

function assignSkinWeights(geo, shinIndex, footIndex) {
  const pos = geo.attributes.position;
  const skinIndex = new Uint16Array(pos.count * 4);
  const skinWeight = new Float32Array(pos.count * 4);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    let t = (y - 0.036) / 0.052;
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

function sampleAtlasRgb(srcMat, u, v) {
  const img = srcMat?.map?.image;
  if (!img || typeof document === "undefined" || !img.width) return null;
  const w = img.width;
  const h = img.height;
  const cv = sampleAtlasRgb._cv || (sampleAtlasRgb._cv = document.createElement("canvas"));
  if (cv.width !== w || cv.height !== h || sampleAtlasRgb._img !== img) {
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, w, h);
    sampleAtlasRgb._img = img;
    sampleAtlasRgb._ctx = ctx;
  }
  const ctx = sampleAtlasRgb._ctx;
  if (!ctx) return null;
  const px = Math.max(0, Math.min(w - 1, (u * w) | 0));
  // straw_hat_boy_rigged.glb uploads with flipY=false, so canvas row 0 is the
  // opposite of the GPU V axis.
  const vv = srcMat.map?.flipY === false ? 1 - v : v;
  const py = Math.max(0, Math.min(h - 1, (vv * h) | 0));
  const pix = ctx.getImageData(px, py, 1, 1).data;
  return [pix[0], pix[1], pix[2]];
}

function sampleCalfUv(skinnedMesh, side) {
  const srcMat = Array.isArray(skinnedMesh?.material) ? skinnedMesh.material[0] : skinnedMesh?.material;
  const geo = skinnedMesh?.geometry;
  const pos = geo?.attributes?.position;
  const uv = geo?.attributes?.uv;
  if (!pos || !uv) return [0.18, 0.87];
  const ankle = side === "L" ? HERO_FOOT.leftAnkle : HERO_FOOT.rightAnkle;
  const cx = ankle.x;
  const cz = ankle.z;
  let best = null;
  let bestScore = Infinity;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (side === "L" ? x < 0.02 : x > -0.02) continue;
    if (y < 0.145 || y > 0.175) continue;
    const rad = Math.hypot(x - cx, z - cz);
    if (rad < 0.024 || rad > 0.052) continue;
    const rgb = sampleAtlasRgb(srcMat, uv.getX(i), uv.getY(i));
    if (!rgb || rgb[0] < 150 || rgb[0] - rgb[2] < 40) continue;
    const score = Math.abs(y - 0.158) + Math.abs(rad - 0.037);
    if (score < bestScore) {
      bestScore = score;
      best = [uv.getX(i), uv.getY(i)];
    }
  }
  return best || [0.18, 0.87];
}

function sampleCalfRgb(skinnedMesh, side) {
  const srcMat = Array.isArray(skinnedMesh?.material) ? skinnedMesh.material[0] : skinnedMesh?.material;
  const geo = skinnedMesh?.geometry;
  const pos = geo?.attributes?.position;
  const uv = geo?.attributes?.uv;
  const fallback = sampleAtlasRgb(srcMat, 0.18, 0.87) || [202, 136, 77];
  if (!pos || !uv || !srcMat) return fallback;
  const ankle = side === "L" ? HERO_FOOT.leftAnkle : HERO_FOOT.rightAnkle;
  const cx = ankle.x;
  const cz = ankle.z;
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  try {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (side === "L" ? x < 0.02 : x > -0.02) continue;
      if (y < 0.145 || y > 0.175) continue;
      const rad = Math.hypot(x - cx, z - cz);
      if (rad < 0.024 || rad > 0.052) continue;
      const rgb = sampleAtlasRgb(srcMat, uv.getX(i), uv.getY(i));
      if (!rgb) continue;
      // Average authored calf skin. A 200-red cutoff kept only highlights and
      // left the remodeled feet brighter than the legs.
      if (rgb[0] < 150 || rgb[0] - rgb[2] < 40 || rgb[1] < 90) continue;
      r += rgb[0];
      g += rgb[1];
      b += rgb[2];
      n++;
    }
  } catch {
    return fallback;
  }
  return n >= 6 ? [r / n, g / n, b / n] : fallback;
}

export function alignFootJoinToCalf(geo, skinnedMesh, side) {
  // Seat the inserted stump on the flattened calf hem, not only the hardcoded
  // ankle guess. A few millimetres of XZ drift prints a visible step.
  const pos = skinnedMesh?.geometry?.attributes?.position;
  const idx = skinnedMesh?.geometry?.index?.array;
  if (!pos || !idx || !geo?.attributes?.position) return;
  const used = new Set(idx);
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  let n = 0;
  used.forEach((i) => {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (side === "L" ? x < 0.02 : x > -0.02) return;
    if (Math.abs(y - HERO_FOOT.joinY) > 0.0025) return;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
    n += 1;
  });
  if (n < 8) return;
  // Incomplete hem rings bias a vertex average. The flattened cylinder center
  // is the midpoint of the hem extents.
  const cx = (minX + maxX) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  const foot = geo.attributes.position;
  let fMinX = Infinity;
  let fMaxX = -Infinity;
  let fMinZ = Infinity;
  let fMaxZ = -Infinity;
  let fn = 0;
  for (let i = 0; i < foot.count; i++) {
    const y = foot.getY(i);
    if (y < HERO_FOOT.joinY - 0.004 || y > HERO_FOOT.overlapY) continue;
    const x = foot.getX(i);
    const z = foot.getZ(i);
    if (x < fMinX) fMinX = x;
    if (x > fMaxX) fMaxX = x;
    if (z < fMinZ) fMinZ = z;
    if (z > fMaxZ) fMaxZ = z;
    fn += 1;
  }
  if (fn < 8) return;
  const dx = cx - (fMinX + fMaxX) * 0.5;
  const dz = cz - (fMinZ + fMaxZ) * 0.5;
  if (Math.hypot(dx, dz) < 0.0004) return;
  for (let i = 0; i < foot.count; i++) {
    const y = foot.getY(i);
    let t = (y - (HERO_FOOT.joinY - 0.036)) / 0.036;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    t = t * t * (3 - 2 * t);
    foot.setXYZ(i, foot.getX(i) + dx * t, y, foot.getZ(i) + dz * t);
  }
  foot.needsUpdate = true;
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
}

function averageMapRgb(material) {
  const img = material?.map?.image;
  if (!img || typeof document === "undefined" || !img.width) return [248, 155, 94];
  try {
    const w = Math.min(512, img.width);
    const h = Math.min(512, img.height);
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [248, 155, 94];
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    let r = 0;
    let g = 0;
    let b = 0;
    let n = 0;
    for (let i = 0; i < data.length; i += 16) {
      if (data[i + 3] < 8) continue;
      // Keep only warm Tripo skin. Sole shadow and dark AO made the tint miss the calf.
      if (data[i] < 150 || data[i] - data[i + 2] < 40 || data[i + 1] < 80) continue;
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      n++;
    }
    return n ? [r / n, g / n, b / n] : [248, 155, 94];
  } catch {
    return [248, 155, 94];
  }
}

function matchFootSkin(material, calfRgb) {
  const target = calfRgb || [202, 136, 77];
  const src = averageMapRgb(material);
  // Match in linear light. Three r188 setRGB() defaults to the working linear
  // space, so an sRGB ratio written as linear leaves the Tripo foot too bright.
  const lr = srgbByteToLinear(target[0]) / Math.max(1e-4, srgbByteToLinear(src[0]));
  const lg = srgbByteToLinear(target[1]) / Math.max(1e-4, srgbByteToLinear(src[1]));
  const lb = srgbByteToLinear(target[2]) / Math.max(1e-4, srgbByteToLinear(src[2]));
  // The authored calf atlas already carries painted shade. The unlit Tripo
  // albedo stays brighter under the same lights unless the match is pulled down.
  const paintedShade = 0.68;
  material.color.setRGB(lr * paintedShade, lg * paintedShade, lb * paintedShade);
  material.roughness = Math.max(0.92, material.roughness ?? 0.92);
  material.vertexColors = true;
  blendAnkleAlbedoToCalf(material, target);
}

function blendAnkleAlbedoToCalf(material, calfRgb) {
  // The mid-calf cut stays visible when the Tripo ankle keeps its own albedo.
  // Mix the inserted stump toward the authored calf color before lighting.
  const prevCompile = material.onBeforeCompile;
  const prevKey = material.customProgramCacheKey;
  const calf = new THREE.Color().setRGB(
    srgbByteToLinear(calfRgb[0]),
    srgbByteToLinear(calfRgb[1]),
    srgbByteToLinear(calfRgb[2])
  );
  material.onBeforeCompile = (shader, renderer) => {
    if (typeof prevCompile === "function") prevCompile.call(material, shader, renderer);
    shader.uniforms.uCalfColor = { value: calf };
    shader.uniforms.uJoinY = { value: HERO_FOOT.joinY };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vFootY;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvFootY = position.y;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uCalfColor;\nuniform float uJoinY;\nvarying float vFootY;")
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
         float ankleT = smoothstep(uJoinY - 0.062, uJoinY + 0.008, vFootY);
         diffuseColor.rgb = mix(diffuseColor.rgb, uCalfColor, ankleT * 0.92);`
      );
  };
  material.customProgramCacheKey = () => `${typeof prevKey === "function" ? prevKey.call(material) : ""}-ankle-calf`;
  material.needsUpdate = true;
}

function makeCollarGeometry(side, ankle, ringUvs) {
  const target = side === "L" ? HERO_FOOT.leftAnkle : HERO_FOOT.rightAnkle;
  const radial = 64;
  const rings = 14;
  const y0 = HERO_FOOT.joinY - 0.022;
  const y1 = HERO_FOOT.joinY + 0.026;
  const r0 = HERO_FOOT.hemRadius * 1.012;
  const r1 = HERO_FOOT.hemRadius * 1.018;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  for (let j = 0; j <= rings; j++) {
    const t = j / rings;
    const y = y0 + (y1 - y0) * t;
    const r = r0 + (r1 - r0) * t;
    for (let i = 0; i <= radial; i++) {
      const a = (i / radial) * Math.PI * 2;
      const nx = Math.cos(a);
      const nz = Math.sin(a);
      const uv = ringUvs?.[i] || [0.18, 0.87];
      positions.push(target.x + nx * r, y, target.z + nz * r);
      normals.push(nx, -0.02, nz);
      uvs.push(uv[0], uv[1]);
    }
  }
  const stride = radial + 1;
  for (let j = 0; j < rings; j++) {
    for (let i = 0; i < radial; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeSkinCollarMaterial(srcMat) {
  const material = srcMat ? srcMat.clone() : new THREE.MeshStandardMaterial({ color: BARE_FOOT_SKIN_HEX });
  if (srcMat) {
    if (typeof srcMat.onBeforeCompile === "function") material.onBeforeCompile = srcMat.onBeforeCompile;
    if (typeof srcMat.customProgramCacheKey === "function") material.customProgramCacheKey = srcMat.customProgramCacheKey;
    material.color = new THREE.Color(0xffffff);
  } else {
    material.color = new THREE.Color(BARE_FOOT_SKIN_HEX);
    enhanceGhibliMaterial(material, { isCharacter: true });
  }
  material.roughness = srcMat?.roughness ?? 0.84;
  material.metalness = 0.0;
  material.side = THREE.DoubleSide;
  material.polygonOffset = true;
  material.polygonOffsetFactor = -0.4;
  material.polygonOffsetUnits = -0.4;
  material.needsUpdate = true;
  return material;
}

export async function createRemodeledBareFeet({ skinnedMesh }) {
  if (!skinnedMesh?.skeleton || !skinnedMesh.parent) return null;
  const [leftGltf, rightGltf] = await Promise.all([
    loadGltf(REMODEL_ASSET_PATHS.bareFootLeft),
    loadGltf(REMODEL_ASSET_PATHS.bareFootRight),
  ]);
  const leftSrc = firstMesh(leftGltf);
  const rightSrc = firstMesh(rightGltf);
  if (!leftSrc || !rightSrc) return null;

  const srcMat = Array.isArray(skinnedMesh.material) ? skinnedMesh.material[0] : skinnedMesh.material;
  const collarMat = makeSkinCollarMaterial(srcMat);
  const leftCalf = sampleCalfRgb(skinnedMesh, "L");
  const rightCalf = sampleCalfRgb(skinnedMesh, "R");
  const calfRgb = [
    (leftCalf[0] + rightCalf[0]) * 0.5,
    (leftCalf[1] + rightCalf[1]) * 0.5,
    (leftCalf[2] + rightCalf[2]) * 0.5,
  ];
  const shinL = boneIndex(skinnedMesh.skeleton, "ShinL");
  const footL = boneIndex(skinnedMesh.skeleton, "FootL");
  const shinR = boneIndex(skinnedMesh.skeleton, "ShinR");
  const footR = boneIndex(skinnedMesh.skeleton, "FootR");
  if (shinL < 0 || footL < 0 || shinR < 0 || footR < 0) return null;

  const makeSide = (src, side) => {
    const geo = transformFootGeometry(src.geometry, side);
    assignSkinWeights(geo, side === "L" ? shinL : shinR, side === "L" ? footL : footR);
    const material = cloneMaterial(src.material);
    enhanceGhibliMaterial(material, { isCharacter: true });
    material.side = THREE.DoubleSide;
    matchFootSkin(material, calfRgb);
    const mesh = new THREE.SkinnedMesh(geo, material);
    mesh.name = side === "L" ? "bare_foot_left" : "bare_foot_right";
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.visible = false;
    mesh.bind(skinnedMesh.skeleton, skinnedMesh.bindMatrix);

    const calfUv = sampleCalfUv(skinnedMesh, side);
    const collarGeo = makeCollarGeometry(side, geo.userData.ankle, Array.from({ length: 65 }, () => calfUv.slice()));
    assignSkinWeights(collarGeo, side === "L" ? shinL : shinR, side === "L" ? footL : footR);
    const collar = new THREE.SkinnedMesh(collarGeo, collarMat);
    collar.name = side === "L" ? "bare_ankle_collar_left" : "bare_ankle_collar_right";
    collar.castShadow = true;
    collar.receiveShadow = true;
    collar.frustumCulled = false;
    collar.bind(skinnedMesh.skeleton, skinnedMesh.bindMatrix);
    // Short calf-skin sleeve across the join hides the hard cut line.
    collar.visible = false;
    skinnedMesh.parent.add(mesh);
    skinnedMesh.parent.add(collar);
    mesh.userData.collar = collar;
    return mesh;
  };

  const left = makeSide(leftSrc, "L");
  const right = makeSide(rightSrc, "R");
  return {
    left,
    right,
    collarLeft: left.userData.collar,
    collarRight: right.userData.collar,
    material: collarMat,
  };
}

function prepareSandalGeometry(srcGeo) {
  const geo = srcGeo.clone();
  geo.computeBoundingBox();
  const box = geo.boundingBox;
  const length = Math.max(1e-5, box.max.z - box.min.z);
  const target = BOY_ANTHROPOMETRICS.footLengthM;
  const scale = target / length;
  const pos = geo.attributes.position;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) * scale;
    const y = pos.getY(i) * scale;
    const z = pos.getZ(i) * scale;
    pos.setXYZ(i, x, y, z);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  const cx = (minX + maxX) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  // Right sandal sole can sit a few millimetres above Y=0. Drop it onto the floor.
  const floorDrop = minY > 0.0004 ? minY : Math.max(0, minY);
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) - cx, pos.getY(i) - floorDrop, pos.getZ(i) - cz);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

function boneKey(name) {
  return String(name || "").replace(/\./g, "");
}

function cloneCharacterMaterial(src) {
  const material = src ? src.clone() : new THREE.MeshStandardMaterial({ color: 0xffffff });
  enhanceGhibliMaterial(material, { isCharacter: true });
  material.side = THREE.FrontSide;
  material.flatShading = false;
  material.needsUpdate = true;
  return material;
}

function isHatPoint(x, y, z) {
  const r = Math.hypot(x, z);
  return y > 0.868 || (y > 0.745 && r > 0.155) || (y > 0.832 + 0.27 * z && y > 0.768 && r > 0.095);
}

function buildHatlessIndex(mesh) {
  const geom = mesh?.geometry;
  const idx = geom?.index?.array;
  const pos = geom?.attributes?.position;
  if (!idx || !pos) return null;
  const kept = [];
  for (let i = 0; i < idx.length; i += 3) {
    const i0 = idx[i];
    const i1 = idx[i + 1];
    const i2 = idx[i + 2];
    const cx = (pos.getX(i0) + pos.getX(i1) + pos.getX(i2)) / 3;
    const cy = (pos.getY(i0) + pos.getY(i1) + pos.getY(i2)) / 3;
    const cz = (pos.getZ(i0) + pos.getZ(i1) + pos.getZ(i2)) / 3;
    if (isHatPoint(cx, cy, cz)) continue;
    kept.push(i0, i1, i2);
  }
  const TypedArr = idx instanceof Uint32Array ? Uint32Array : Uint16Array;
  return new THREE.BufferAttribute(new TypedArr(kept), 1);
}

function bindWeldedMeshToLiveSkeleton(srcMesh, liveMesh) {
  const liveByName = new Map(liveMesh.skeleton.bones.map((b) => [boneKey(b.name), b]));
  const bones = srcMesh.skeleton.bones.map((b) => liveByName.get(boneKey(b.name))).filter(Boolean);
  if (bones.length !== liveMesh.skeleton.bones.length) {
    throw new Error(`barefoot welded skeleton mismatch: ${bones.length} vs ${liveMesh.skeleton.bones.length}`);
  }
  const inverses = srcMesh.skeleton.boneInverses.map((m) => m.clone());
  const skeleton = new THREE.Skeleton(bones, inverses);
  const geo = srcMesh.geometry.clone();
  const material = Array.isArray(srcMesh.material)
    ? srcMesh.material.map((m) => cloneCharacterMaterial(m))
    : cloneCharacterMaterial(srcMesh.material);
  const mesh = new THREE.SkinnedMesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.bind(skeleton, liveMesh.bindMatrix);
  mesh.bindMode = liveMesh.bindMode;
  mesh.position.copy(liveMesh.position);
  mesh.quaternion.copy(liveMesh.quaternion);
  mesh.scale.copy(liveMesh.scale);
  mesh.userData.fullIndex = geo.index;
  mesh.userData.hatlessIndex = buildHatlessIndex(mesh);
  return mesh;
}

export async function createBarefootWeldedCharacter({ skinnedMesh }) {
  if (!skinnedMesh?.skeleton || !skinnedMesh.parent) return null;
  const gltf = await loadGltf(REMODEL_ASSET_PATHS.barefootWelded);
  const srcMeshes = [];
  gltf.scene.traverse((o) => {
    if (o.isSkinnedMesh) srcMeshes.push(o);
  });
  if (!srcMeshes.length) return null;
  const meshes = srcMeshes.map((src, i) => {
    const mesh = bindWeldedMeshToLiveSkeleton(src, skinnedMesh);
    mesh.name = i === 0 ? "StrawHatBoyBarefoot" : `StrawHatBoyBarefoot_${i}`;
    skinnedMesh.parent.add(mesh);
    return mesh;
  });
  return {
    meshes,
    setVisible(on) {
      for (const mesh of meshes) mesh.visible = Boolean(on);
    },
    setHatWorn(hatWorn) {
      for (const mesh of meshes) {
        const next = hatWorn ? mesh.userData.fullIndex : (mesh.userData.hatlessIndex || mesh.userData.fullIndex);
        if (next && mesh.geometry.index !== next) mesh.geometry.setIndex(next);
      }
    },
  };
}

export async function attachRemodeledSandalShell(shoeProp, side) {
  if (!shoeProp?.mesh) return false;
  const url = side === "L" ? REMODEL_ASSET_PATHS.sandalLeft : REMODEL_ASSET_PATHS.sandalRight;
  const gltf = await loadGltf(url);
  const src = firstMesh(gltf);
  if (!src) return false;
  const geo = prepareSandalGeometry(src.geometry);
  const material = cloneMaterial(src.material);
  enhanceGhibliMaterial(material);
  material.side = THREE.DoubleSide;
  shoeProp.mesh.geometry = geo;
  shoeProp.mesh.material = material;
  shoeProp.mesh.traverse((o) => {
    if (o !== shoeProp.mesh && o.isMesh) o.visible = false;
  });
  shoeProp.remodelShell = shoeProp.mesh;
  return true;
}
