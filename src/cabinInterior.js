import * as THREE from "three";
import { createBedSoftBodies, makeRoundedSoftBox } from "./softSurfaces.js";
import { softBodyManager } from "./physics/softSurfaces.js";
import { ERGONOMIC_STANDARDS, CABIN_LAYOUT, CABIN_SCHEMES } from "./worldScaleConfig.js";

/**
 * Cozy enterable single-person island cabin interior, parked far above the island
 * so outdoor lighting stays clean.
 * All architectural and furniture dimensions derive from ERGONOMIC_STANDARDS & CABIN_LAYOUT.
 */
export const CABIN_INTERIOR_ORIGIN = new THREE.Vector3(0, 48, 0);

function canvasTex(draw, w = 256, h = 256, repeatX = 1, repeatY = 1) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

/** Realistic staggered narrow tongue-and-groove floorboards (~0.12 m wide in world meters). */
function floorboardTexture(worldLenX, worldLenZ, plankWidthM = 0.12) {
  const boardsPerTile = 8;
  const tileWorldZ = boardsPerTile * plankWidthM;
  const tileWorldX = 1.6;
  const repX = Math.max(1, worldLenX / tileWorldX);
  const repZ = Math.max(1, worldLenZ / tileWorldZ);
  return canvasTex((ctx, w, h) => {
    const palette = ["#b6804c", "#c08c57", "#ab7442", "#c6945f", "#b27c48", "#be8953"];
    const bh = h / boardsPerTile;
    for (let i = 0; i < boardsPerTile; i++) {
      const y = i * bh;
      ctx.fillStyle = palette[i % palette.length];
      ctx.fillRect(0, y, w, bh);
      const jointX = ((i * 97 + 41) % (w - 40)) + 20;
      ctx.fillStyle = palette[(i + 2) % palette.length];
      ctx.fillRect(jointX, y, w - jointX, bh);
      ctx.strokeStyle = "rgba(68, 38, 16, 0.58)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y + bh - 1);
      ctx.lineTo(w, y + bh - 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(jointX, y);
      ctx.lineTo(jointX, y + bh);
      ctx.stroke();
      ctx.globalAlpha = 0.14;
      for (let g = 0; g < 6; g++) {
        ctx.strokeStyle = g % 2 ? "#5a3316" : "#e5be8d";
        ctx.lineWidth = 1;
        ctx.beginPath();
        const gy = y + 3 + g * (bh / 7);
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.33, gy + 1.5, w * 0.67, gy - 1.5, w, gy + 0.5);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }, 512, 512, repX, repZ);
}

/** Horizontal wall clapboards (~0.125 m wide in world meters). */
function wallClapboardTexture(worldSpan, worldH, plankWidthM = 0.125) {
  const boardsPerTile = 8;
  const repX = Math.max(1, worldSpan / 2.2);
  const repY = Math.max(1, worldH / (boardsPerTile * plankWidthM));
  return canvasTex((ctx, w, h) => {
    const tones = ["#dfc194", "#d6b584", "#e4c89c", "#d2af7c"];
    const bh = h / boardsPerTile;
    for (let i = 0; i < boardsPerTile; i++) {
      const y = i * bh;
      ctx.fillStyle = tones[i % tones.length];
      ctx.fillRect(0, y, w, bh);
      ctx.strokeStyle = "rgba(105, 68, 34, 0.38)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y + bh - 1);
      ctx.lineTo(w, y + bh - 1);
      ctx.stroke();
      ctx.globalAlpha = 0.12;
      for (let g = 0; g < 5; g++) {
        ctx.strokeStyle = g % 2 ? "#8c5b2e" : "#f5e3c2";
        ctx.beginPath();
        const gy = y + 4 + g * (bh / 6);
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.3, gy + 1, w * 0.7, gy - 1, w, gy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }, 256, 256, repX, repY);
}

/** Vertical beadboard wainscotting texture (~0.085 m vertical slats). */
function beadboardTexture(worldSpan) {
  const slatsPerTile = 10;
  const repX = Math.max(1, worldSpan / (slatsPerTile * 0.085));
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#b07645";
    ctx.fillRect(0, 0, w, h);
    const sw = w / slatsPerTile;
    for (let i = 0; i < slatsPerTile; i++) {
      const x = i * sw;
      ctx.fillStyle = i % 2 ? "#b87e4c" : "#aa7040";
      ctx.fillRect(x + 1, 0, sw - 2, h);
      ctx.strokeStyle = "rgba(68, 38, 16, 0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + sw - 1, 0);
      ctx.lineTo(x + sw - 1, h);
      ctx.stroke();
      ctx.strokeStyle = "rgba(240, 200, 150, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 2, 0);
      ctx.lineTo(x + 2, h);
      ctx.stroke();
    }
  }, 256, 256, repX, 1);
}

function plankTexture(base, dark, light, boards = 8, repX = 1.5, repY = 1.5) {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    const bh = h / boards;
    for (let i = 0; i < boards; i++) {
      const y = i * bh;
      ctx.fillStyle = i % 2 ? light : base;
      ctx.fillRect(0, y, w, bh - 1);
      ctx.strokeStyle = dark;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, y + bh - 1);
      ctx.lineTo(w, y + bh - 1);
      ctx.stroke();
      ctx.globalAlpha = 0.14;
      for (let g = 0; g < 6; g++) {
        ctx.strokeStyle = g % 2 ? dark : light;
        ctx.beginPath();
        const gy = y + 3 + g * (bh / 7);
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.3, gy + 1.5, w * 0.7, gy - 1.5, w, gy + 0.5);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }, 256, 256, repX, repY);
}

function wovenRugTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#c9624c";
    ctx.fillRect(0, 0, w, h);
    const bands = [
      { y: 14, h: 12, c: "#f2dec0" },
      { y: 30, h: 8, c: "#3f8780" },
      { y: 44, h: 6, c: "#e6be7c" },
      { y: h - 50, h: 6, c: "#e6be7c" },
      { y: h - 38, h: 8, c: "#3f8780" },
      { y: h - 26, h: 12, c: "#f2dec0" },
    ];
    for (const b of bands) {
      ctx.fillStyle = b.c;
      ctx.fillRect(10, b.y, w - 20, b.h);
    }
    ctx.strokeStyle = "#f2dec0";
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#e8c88a";
    ctx.beginPath();
    ctx.moveTo(w / 2, h * 0.30);
    ctx.lineTo(w * 0.68, h / 2);
    ctx.lineTo(w / 2, h * 0.70);
    ctx.lineTo(w * 0.32, h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#3f8780";
    ctx.beginPath();
    ctx.moveTo(w / 2, h * 0.39);
    ctx.lineTo(w * 0.60, h / 2);
    ctx.lineTo(w / 2, h * 0.61);
    ctx.lineTo(w * 0.40, h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(85, 38, 24, 0.18)";
    ctx.lineWidth = 1;
    for (let y = 12; y < h - 12; y += 6) {
      ctx.beginPath();
      ctx.moveTo(10, y);
      ctx.lineTo(w - 10, y);
      ctx.stroke();
    }
  }, 256, 256, 1, 1);
}

function fabricTexture(base, stripe) {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = stripe;
    for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 5, h);
  });
}

function stoneFireplaceTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#8a7c70";
    ctx.fillRect(0, 0, w, h);
    const tones = ["#a26e58", "#8f5e4b", "#9b725e", "#7d5444", "#a87c64", "#8a6858"];
    const bh = 30;
    const bw = 58;
    for (let y = 0, row = 0; y < h; y += bh, row++) {
      const ox = row % 2 ? bw * 0.5 : 0;
      for (let x = -bw; x < w + bw; x += bw) {
        ctx.fillStyle = tones[(row * 3 + Math.abs(Math.floor(x / bw))) % tones.length];
        ctx.fillRect(x + ox + 2.5, y + 2.5, bw - 5, bh - 5);
        ctx.fillStyle = "rgba(255,240,220,0.08)";
        ctx.fillRect(x + ox + 4, y + 4, bw - 8, 5);
      }
    }
  }, 256, 256, 1.8, 1.6);
}

function makeWindowViewTexture() {
  return canvasTex((ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, "#7ec6ec");
    sky.addColorStop(0.36, "#d7eef7");
    sky.addColorStop(0.49, "#f9ebd0");
    sky.addColorStop(0.52, "#55c6be");
    sky.addColorStop(0.76, "#2c98ad");
    sky.addColorStop(1.0, "#196d88");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 245, 206, 0.85)";
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.24, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
    ctx.beginPath();
    ctx.ellipse(w * 0.28, h * 0.22, 34, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(w * 0.36, h * 0.25, 24, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(92, 148, 145, 0.55)";
    ctx.beginPath();
    ctx.moveTo(w * 0.08, h * 0.51);
    ctx.quadraticCurveTo(w * 0.22, h * 0.43, w * 0.38, h * 0.51);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255, 248, 224, 0.42)";
    for (let i = 0; i < 14; i++) {
      const sy = h * (0.55 + i * 0.028);
      const sw = 18 + (i % 4) * 10;
      ctx.fillRect(w * 0.68 - sw * 0.5 + Math.sin(i * 2.1) * 14, sy, sw, 2.2);
    }
  }, 320, 240);
}

function sketchTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#f7efdc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#9ad1e6";
    ctx.fillRect(14, 14, w - 28, h * 0.42);
    ctx.fillStyle = "#3f9da8";
    ctx.fillRect(14, h * 0.54, w - 28, h * 0.32);
    ctx.fillStyle = "#ebd9b4";
    ctx.beginPath();
    ctx.moveTo(22, h * 0.62);
    ctx.lineTo(w * 0.46, h * 0.42);
    ctx.lineTo(w * 0.78, h * 0.64);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f6f2e8";
    ctx.fillRect(w * 0.60, h * 0.26, 16, 40);
    ctx.fillStyle = "#d25b49";
    ctx.fillRect(w * 0.58, h * 0.22, 20, 8);
    ctx.strokeStyle = "#7a5233";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  }, 160, 128);
}

function openJournalTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#f6eed9";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(110, 75, 42, 0.28)";
    ctx.fillRect(w * 0.49, 0, w * 0.02, h);
    ctx.strokeStyle = "rgba(92, 66, 45, 0.45)";
    ctx.lineWidth = 2;
    for (let y = 24; y < h - 22; y += 14) {
      ctx.beginPath();
      ctx.moveTo(16, y);
      ctx.lineTo(w * 0.44, y);
      ctx.stroke();
    }
    ctx.fillStyle = "#7ac2d4";
    ctx.fillRect(w * 0.56, 26, w * 0.34, h * 0.35);
    ctx.fillStyle = "#e2c48c";
    ctx.beginPath();
    ctx.arc(w * 0.72, 48, 12, 0, Math.PI * 2);
    ctx.fill();
    for (let y = h * 0.70; y < h - 18; y += 13) {
      ctx.beginPath();
      ctx.moveTo(w * 0.56, y);
      ctx.lineTo(w * 0.88, y);
      ctx.stroke();
    }
  }, 192, 144);
}

export function createCabinInterior(scene, schemeOverride = null) {
  const C = ERGONOMIC_STANDARDS.cabin;
  const B = ERGONOMIC_STANDARDS.bed;
  const T = ERGONOMIC_STANDARDS.table;
  const CH = ERGONOMIC_STANDARDS.chair;
  const scheme = typeof schemeOverride === "string" ? CABIN_SCHEMES[schemeOverride] || null : schemeOverride;
  const L = scheme ? {
    floorTopY: CABIN_LAYOUT.floorTopY,
    halfW: scheme.interiorWidthM * 0.5,
    halfD: scheme.interiorDepthM * 0.5,
    wallT: scheme.wallT,
    bedCenter: scheme.bedCenter,
    tableCenter: scheme.tableCenter,
    chairCenter: scheme.chairCenter,
    shelfCenter: scheme.shelfCenter,
    hearthCenter: scheme.hearthCenter,
    windowCenterX: scheme.windowCenterX,
    rugCenter: scheme.rugCenter,
    rugWidthM: scheme.rugWidthM,
    rugDepthM: scheme.rugDepthM,
    plantCenter: scheme.plantCenter,
  } : CABIN_LAYOUT;

  const floorTop = L.floorTopY;
  const roomW = scheme ? scheme.interiorWidthM : C.interiorWidthM;
  const roomD = scheme ? scheme.interiorDepthM : C.interiorDepthM;
  const roomH = scheme ? scheme.interiorCeilingHeightM : C.interiorCeilingHeightM;
  const doorW = scheme ? scheme.doorClearWidthM : C.doorClearWidthM;
  const doorH = scheme ? scheme.doorClearHeightM : C.doorClearHeightM;
  const halfW = L.halfW;
  const halfD = L.halfD;
  const wallT = L.wallT;
  const innerHalfW = halfW - wallT;
  const innerHalfD = halfD - wallT;

  const group = new THREE.Group();
  group.name = "CabinInterior";
  group.position.copy(CABIN_INTERIOR_ORIGIN);
  group.visible = false;

  const floorTex = floorboardTexture(roomW, roomD, C.floorPlankWidthM || 0.14);
  const wallTexN = wallClapboardTexture(roomW, roomH, C.wallPlankWidthM || 0.15);
  const wallTexSide = wallClapboardTexture(roomD, roomH, C.wallPlankWidthM || 0.15);
  const wainTexN = beadboardTexture(roomW);
  const wainTexSide = beadboardTexture(roomD);

  const trimMat = new THREE.MeshStandardMaterial({ color: 0x7d4e2c, roughness: 0.78 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x623c21, roughness: 0.80 });
  const medWoodMat = new THREE.MeshStandardMaterial({ map: plankTexture("#9a6539", "rgba(62, 34, 15, 0.52)", "#b47c4b", 6, 1.4, 1.4), roughness: 0.80 });
  const warmWoodMat = new THREE.MeshStandardMaterial({ map: plankTexture("#a87040", "rgba(68, 38, 16, 0.45)", "#be8653", 6, 1.2, 1.2), roughness: 0.78 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4ae62, metalness: 0.72, roughness: 0.28 });

  // 1. ARCHITECTURAL SHELL
  const floor = new THREE.Mesh(new THREE.BoxGeometry(roomW, 0.12, roomD), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.85 }));
  floor.name = "cabin_floor";
  floor.position.y = floorTop - 0.06;
  floor.receiveShadow = true;
  group.add(floor);

  const wallMatN = new THREE.MeshStandardMaterial({ map: wallTexN, roughness: 0.88 });
  const wallMatSide = new THREE.MeshStandardMaterial({ map: wallTexSide, roughness: 0.88 });
  const wallCenterY = floorTop + roomH * 0.5;
  const addBox = (geo, mat, pos, name = "", cast = false, recv = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    if (name) m.name = name;
    m.castShadow = cast;
    m.receiveShadow = recv;
    group.add(m);
    return m;
  };
  addBox(new THREE.BoxGeometry(roomW, roomH, wallT), wallMatN, [0, wallCenterY, -(halfD - wallT * 0.5)], "cabin_wall_north");
  addBox(new THREE.BoxGeometry(wallT, roomH, roomD), wallMatSide, [-(halfW - wallT * 0.5), wallCenterY, 0], "cabin_wall_west");
  addBox(new THREE.BoxGeometry(wallT, roomH, roomD), wallMatSide, [halfW - wallT * 0.5, wallCenterY, 0], "cabin_wall_east");
  const sideWallW = (roomW - doorW) * 0.5;
  const southZ = halfD - wallT * 0.5;
  addBox(new THREE.BoxGeometry(sideWallW, roomH, wallT), wallMatN, [-(doorW * 0.5 + sideWallW * 0.5), wallCenterY, southZ], "cabin_wall_south_L");
  addBox(new THREE.BoxGeometry(sideWallW, roomH, wallT), wallMatN, [doorW * 0.5 + sideWallW * 0.5, wallCenterY, southZ], "cabin_wall_south_R");
  const transomH = Math.max(0.12, roomH - doorH);
  addBox(new THREE.BoxGeometry(doorW + 0.08, transomH, wallT), wallMatN, [0, floorTop + doorH + transomH * 0.5, southZ], "cabin_wall_south_top");

  // Beadboard wainscotting (0.95 m adult chair-rail H) + Chair Rail + Baseboards + Corner Posts
  const wainH = C.wainscotHeightM || 0.95;
  const wainT = 0.024;
  const wainMatN = new THREE.MeshStandardMaterial({ map: wainTexN, roughness: 0.82 });
  const wainMatSide = new THREE.MeshStandardMaterial({ map: wainTexSide, roughness: 0.82 });
  addBox(new THREE.BoxGeometry(roomW - wallT * 2, wainH, wainT), wainMatN, [0, floorTop + wainH * 0.5, -(innerHalfD - wainT * 0.5)]);
  addBox(new THREE.BoxGeometry(wainT, wainH, roomD - wallT * 2), wainMatSide, [-(innerHalfW - wainT * 0.5), floorTop + wainH * 0.5, 0]);
  addBox(new THREE.BoxGeometry(wainT, wainH, roomD - wallT * 2), wainMatSide, [innerHalfW - wainT * 0.5, floorTop + wainH * 0.5, 0]);
  const sWainW = Math.max(0.2, sideWallW - wallT);
  addBox(new THREE.BoxGeometry(sWainW, wainH, wainT), wainMatN, [-(doorW * 0.5 + sWainW * 0.5), floorTop + wainH * 0.5, innerHalfD - wainT * 0.5]);
  addBox(new THREE.BoxGeometry(sWainW, wainH, wainT), wainMatN, [doorW * 0.5 + sWainW * 0.5, floorTop + wainH * 0.5, innerHalfD - wainT * 0.5]);

  const railY = floorTop + wainH + 0.018;
  const baseY = floorTop + 0.04;
  addBox(new THREE.BoxGeometry(roomW - wallT * 2, 0.042, 0.038), trimMat, [0, railY, -(innerHalfD - 0.019)]);
  addBox(new THREE.BoxGeometry(0.038, 0.042, roomD - wallT * 2), trimMat, [-(innerHalfW - 0.019), railY, 0]);
  addBox(new THREE.BoxGeometry(0.038, 0.042, roomD - wallT * 2), trimMat, [innerHalfW - 0.019, railY, 0]);
  addBox(new THREE.BoxGeometry(sWainW, 0.042, 0.038), trimMat, [-(doorW * 0.5 + sWainW * 0.5), railY, innerHalfD - 0.019]);
  addBox(new THREE.BoxGeometry(sWainW, 0.042, 0.038), trimMat, [doorW * 0.5 + sWainW * 0.5, railY, innerHalfD - 0.019]);
  addBox(new THREE.BoxGeometry(roomW - wallT * 2, 0.08, 0.032), darkWoodMat, [0, baseY, -(innerHalfD - 0.016)]);
  addBox(new THREE.BoxGeometry(0.032, 0.08, roomD - wallT * 2), darkWoodMat, [-(innerHalfW - 0.016), baseY, 0]);
  addBox(new THREE.BoxGeometry(0.032, 0.08, roomD - wallT * 2), darkWoodMat, [innerHalfW - 0.016, baseY, 0]);
  addBox(new THREE.BoxGeometry(sWainW, 0.08, 0.032), darkWoodMat, [-(doorW * 0.5 + sWainW * 0.5), baseY, innerHalfD - 0.016]);
  addBox(new THREE.BoxGeometry(sWainW, 0.08, 0.032), darkWoodMat, [doorW * 0.5 + sWainW * 0.5, baseY, innerHalfD - 0.016]);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    addBox(new THREE.BoxGeometry(0.085, roomH, 0.085), darkWoodMat, [sx * (innerHalfW - 0.032), wallCenterY, sz * (innerHalfD - 0.032)]);
  }

  // Ceiling & Exposed Beams
  const ceilGroup = new THREE.Group();
  ceilGroup.name = "cabin_ceiling_group";
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(roomW + 0.08, 0.08, roomD + 0.08), new THREE.MeshStandardMaterial({ map: plankTexture("#c9a574", "rgba(92, 58, 28, 0.35)", "#dcb98b", 8, 2.5, 2.5), roughness: 0.9 }));
  ceil.position.y = floorTop + roomH + 0.04;
  ceilGroup.add(ceil);
  const beamMat = new THREE.MeshStandardMaterial({ color: 0x6b4326, roughness: 0.84 });
  for (let i = 0; i < 4; i++) {
    const bz = -innerHalfD * 0.72 + (i / 3) * (innerHalfD * 1.44);
    const bMesh = new THREE.Mesh(new THREE.BoxGeometry(roomW - 0.08, 0.095, 0.11), beamMat);
    bMesh.position.set(0, floorTop + roomH - 0.048, bz);
    ceilGroup.add(bMesh);
  }
  for (const fx of [-0.62, 0, 0.62]) {
    const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.08, roomD - 0.08), beamMat);
    rafter.position.set(fx * innerHalfW, floorTop + roomH - 0.025, 0);
    ceilGroup.add(rafter);
  }
  group.add(ceilGroup);

  // 2. FRAMED ENTRANCE DOOR (South Wall, knob at 0.70 m)
  const doorGroup = new THREE.Group();
  doorGroup.name = "cabin_door_group";
  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.04, doorH - 0.02, 0.05), new THREE.MeshStandardMaterial({ map: plankTexture("#8d562e", "rgba(58, 30, 12, 0.55)", "#a6693a", 6, 1, 1.4), roughness: 0.8 }));
  doorLeaf.name = "cabin_door";
  doorLeaf.position.set(0, floorTop + doorH * 0.5, southZ - 0.015);
  doorGroup.add(doorLeaf);
  const casingW = 0.065;
  for (const sx of [-1, 1]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(casingW, doorH + casingW * 0.5, 0.04), trimMat);
    jamb.position.set(sx * (doorW * 0.5 + casingW * 0.35), floorTop + doorH * 0.5 + casingW * 0.25, innerHalfD - 0.01);
    doorGroup.add(jamb);
  }
  const header = new THREE.Mesh(new THREE.BoxGeometry(doorW + casingW * 2, casingW, 0.05), trimMat);
  header.position.set(0, floorTop + doorH + casingW * 0.35, innerHalfD - 0.01);
  doorGroup.add(header);
  const threshold = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.08, 0.022, 0.12), darkWoodMat);
  threshold.position.set(0, floorTop + 0.011, southZ - 0.02);
  doorGroup.add(threshold);
  for (const py of [doorH * 0.26, doorH * 0.70]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.24, doorH * 0.30, 0.016), trimMat);
    panel.position.set(0, floorTop + py, southZ - 0.044);
    doorGroup.add(panel);
  }
  const handleY = floorTop + C.doorHandleHeightM;
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.11, 0.01), brassMat);
  plate.position.set(doorW * 0.34, handleY, southZ - 0.045);
  doorGroup.add(plate);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), brassMat);
  knob.position.set(doorW * 0.34, handleY, southZ - 0.072);
  doorGroup.add(knob);
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 6, 12, Math.PI), brassMat);
  hook.position.set(-(doorW * 0.5 + 0.28), floorTop + 1.45, innerHalfD - 0.035);
  hook.rotation.z = Math.PI;
  doorGroup.add(hook);
  group.add(doorGroup);

  // 3. ZONE 5: SEA-VIEW WINDOW
  const winW = C.windowWidthM;
  const winH = C.windowHeightM;
  const winSillY = floorTop + C.windowSillHeightM;
  const winCenterY = winSillY + winH * 0.5;
  const winX = L.windowCenterX;
  const winZ = -(innerHalfD - 0.015);
  addBox(new THREE.BoxGeometry(winW + 0.13, winH + 0.13, 0.055), trimMat, [winX, winCenterY, winZ], "cabin_window_frame");
  addBox(new THREE.BoxGeometry(winW + 0.22, 0.038, 0.13), trimMat, [winX, winSillY - 0.018, winZ + 0.04], "cabin_window_sill", true, true);
  const view = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), new THREE.MeshBasicMaterial({ map: makeWindowViewTexture() }));
  view.name = "cabin_window_view";
  view.position.set(winX, winCenterY, winZ + 0.032);
  group.add(view);
  addBox(new THREE.BoxGeometry(0.026, winH, 0.022), trimMat, [winX, winCenterY, winZ + 0.042]);
  addBox(new THREE.BoxGeometry(winW, 0.026, 0.022), trimMat, [winX, winCenterY + 0.04, winZ + 0.042]);
  const rodY = winSillY + winH + 0.095;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, winW + 0.36, 10), darkWoodMat);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(winX, rodY, winZ + 0.07);
  group.add(rod);
  for (const sx of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), darkWoodMat);
    fin.position.set(winX + sx * (winW * 0.5 + 0.19), rodY, winZ + 0.07);
    group.add(fin);
  }
  const curtainMat = new THREE.MeshStandardMaterial({ map: fabricTexture("#f8f2e6", "rgba(226, 206, 172, 0.5)"), transparent: true, opacity: 0.88, side: THREE.DoubleSide, roughness: 0.92 });
  const makePleatedCurtain = (sideSign) => {
    const geo = new THREE.PlaneGeometry(0.28, winH + 0.16, 16, 10);
    const pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      const vx = pa.getX(i);
      const vy = pa.getY(i);
      const u = (vx + 0.14) / 0.28; // 0..1 across width
      const v = (vy + (winH + 0.16) * 0.5) / (winH + 0.16); // 0 bottom .. 1 top
      const cinch = Math.exp(-Math.pow((v - 0.38) / 0.18, 2)); // gentle tie-back cinch
      const pleatZ = Math.sin(u * Math.PI * 5.0) * (0.020 + 0.008 * (1 - v));
      const pullX = sideSign * cinch * 0.042 * (1 - Math.abs(u - 0.5));
      pa.setXYZ(i, vx * (1 - cinch * 0.24) + pullX, vy, pleatZ);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, curtainMat);
    m.castShadow = true;
    return m;
  };
  const curtainL = makePleatedCurtain(-1);
  curtainL.position.set(winX - winW * 0.46, winCenterY + 0.02, winZ + 0.072);
  group.add(curtainL);
  const curtainR = makePleatedCurtain(1);
  curtainR.position.set(winX + winW * 0.46, winCenterY + 0.02, winZ + 0.072);
  group.add(curtainR);
  curtainL.name = "cabin_curtain_L";
  curtainR.name = "cabin_curtain_R";
  // Brass curtain rings threaded onto wooden rod
  for (const sideSign of [-1, 1]) {
    const cx = winX + sideSign * winW * 0.46;
    for (let r = 0; r < 5; r++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.019, 0.004, 8, 14), brassMat);
      ring.name = sideSign < 0 ? "cabin_curtain_ring_L" : "cabin_curtain_ring_R";
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(cx - 0.11 + r * 0.055, rodY, winZ + 0.072);
      group.add(ring);
    }
  }
  softBodyManager.register("cabin_curtain_L", {
    mode: "curtain",
    nx: 6,
    nz: 10,
    width: 0.28,
    depth: winH + 0.16,
    structuralCompliance: 0.0012,
    bendingCompliance: 0.004,
    iterations: 2,
    mesh: curtainL,
  });
  softBodyManager.register("cabin_curtain_R", {
    mode: "curtain",
    nx: 6,
    nz: 10,
    width: 0.28,
    depth: winH + 0.16,
    structuralCompliance: 0.0012,
    bendingCompliance: 0.004,
    iterations: 2,
    mesh: curtainR,
  });
  // DEF-016: Soft feathered volumetric-style window sun shafts (no hard rectangular card edges)
  const makeSunShaftTex = () => {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 256;
    const g = c.getContext("2d");
    const vGrad = g.createLinearGradient(0, 0, 0, 256);
    vGrad.addColorStop(0.0, "rgba(255, 236, 188, 0.0)");
    vGrad.addColorStop(0.10, "rgba(255, 236, 188, 0.55)");
    vGrad.addColorStop(0.45, "rgba(255, 224, 162, 0.28)");
    vGrad.addColorStop(0.82, "rgba(255, 214, 144, 0.07)");
    vGrad.addColorStop(1.0, "rgba(255, 210, 138, 0.0)");
    g.fillStyle = vGrad;
    g.fillRect(0, 0, 128, 256);
    // Soft horizontal vignette so side edges feather smoothly to 0
    g.globalCompositeOperation = "destination-in";
    const hGrad = g.createLinearGradient(0, 0, 128, 0);
    hGrad.addColorStop(0.0, "rgba(255,255,255,0.0)");
    hGrad.addColorStop(0.22, "rgba(255,255,255,0.85)");
    hGrad.addColorStop(0.50, "rgba(255,255,255,1.0)");
    hGrad.addColorStop(0.78, "rgba(255,255,255,0.85)");
    hGrad.addColorStop(1.0, "rgba(255,255,255,0.0)");
    g.fillStyle = hGrad;
    g.fillRect(0, 0, 128, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };
  const makeSoftCircleTex = (innerColor, outerColor) => {
    const c = document.createElement("canvas");
    c.width = 64; c.height = 64;
    const g = c.getContext("2d");
    const rad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    rad.addColorStop(0.0, innerColor);
    rad.addColorStop(0.45, outerColor);
    rad.addColorStop(1.0, "rgba(255, 232, 180, 0.0)");
    g.fillStyle = rad;
    g.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };
  const shaftTex = makeSunShaftTex();
  const sunShaftMat = new THREE.MeshBasicMaterial({
    map: shaftTex,
    color: 0xffe4ad,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.95), sunShaftMat);
  beam.name = "cabin_sun_shaft_main";
  beam.position.set(winX, winCenterY - 0.36, winZ + 0.84);
  beam.rotation.x = -0.62;
  group.add(beam);
  // Two subtle crossed inner sunbeam planes for 3D volumetric depth from any indoor camera angle
  const beamCrossL = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.85), sunShaftMat);
  beamCrossL.name = "cabin_sun_shaft_cross_l";
  beamCrossL.position.set(winX - 0.14, winCenterY - 0.38, winZ + 0.80);
  beamCrossL.rotation.set(-0.62, 0.32, 0.06);
  group.add(beamCrossL);
  const beamCrossR = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.85), sunShaftMat);
  beamCrossR.name = "cabin_sun_shaft_cross_r";
  beamCrossR.position.set(winX + 0.14, winCenterY - 0.38, winZ + 0.80);
  beamCrossR.rotation.set(-0.62, -0.32, -0.06);
  group.add(beamCrossR);
  // Soft warm sunlit pool projected onto the wood floor beneath the window
  const floorSunPatch = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 1.18),
    new THREE.MeshBasicMaterial({
      map: makeSoftCircleTex("rgba(255, 236, 184, 0.34)", "rgba(255, 218, 152, 0.14)"),
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  floorSunPatch.name = "cabin_window_sun_patch";
  floorSunPatch.rotation.x = -Math.PI * 0.5;
  floorSunPatch.position.set(winX, floorTop + 0.004, winZ + 1.18);
  group.add(floorSunPatch);

  // Soft circular golden dust motes drifting inside the sunlit window cone
  const moteCount = 24;
  const motePos = new Float32Array(moteCount * 3);
  const moteBaseX = new Float32Array(moteCount);
  const moteBaseZ = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    const u = Math.random();
    const mx = winX - 0.44 + Math.random() * 0.88;
    const mz = winZ + 0.18 + u * 1.18;
    const my = 0.36 + (1 - u * 0.45) * (0.35 + Math.random() * 0.95);
    motePos[i * 3] = mx;
    motePos[i * 3 + 1] = my;
    motePos[i * 3 + 2] = mz;
    moteBaseX[i] = mx;
    moteBaseZ[i] = mz;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const moteTex = makeSoftCircleTex("rgba(255, 248, 220, 0.95)", "rgba(255, 232, 178, 0.38)");
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: 0xfff0c4,
      map: moteTex,
      size: 0.032,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  motes.name = "cabin_sun_motes";
  group.add(motes);

  // 4. ZONE 6: CENTRAL WOVEN COASTAL RUG
  const rugGroup = new THREE.Group();
  rugGroup.name = "cabin_rug";
  const rugMain = new THREE.Mesh(new THREE.BoxGeometry(L.rugWidthM, 0.012, L.rugDepthM), new THREE.MeshStandardMaterial({ map: wovenRugTexture(), roughness: 0.95 }));
  rugMain.position.set(L.rugCenter.x, floorTop + 0.006, L.rugCenter.z);
  rugMain.receiveShadow = true;
  rugGroup.add(rugMain);
  const fringeMat = new THREE.MeshStandardMaterial({ color: 0xf0e1c6, roughness: 0.96 });
  for (const sx of [-1, 1]) {
    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.006, L.rugDepthM - 0.04), fringeMat);
    fringe.position.set(L.rugCenter.x + sx * (L.rugWidthM * 0.5 + 0.018), floorTop + 0.003, L.rugCenter.z);
    rugGroup.add(fringe);
  }
  group.add(rugGroup);

  // 5. ZONE 1: REAL WOODEN BEDSTEAD (West-North, 0.88 W x 1.64 L, surface 0.24 m)
  const bed = new THREE.Group();
  bed.name = "cabin_bed";
  const bw = B.frameWidthM;
  const bl = B.frameLengthM;
  const railBottomY = floorTop + (B.underBedClearanceM || 0.16);
  const railH = Math.max(0.08, B.frameHeightM - (B.underBedClearanceM || 0.16));
  const railCenterY = railBottomY + railH * 0.5;
  const postW = 0.064;
  const headH = B.headboardHeightM;
  const footH = B.footboardHeightM;
  for (const sx of [-1, 1]) {
    const hPost = new THREE.Mesh(new THREE.BoxGeometry(postW, headH, postW), trimMat);
    hPost.position.set(sx * (bw * 0.5 - postW * 0.5), floorTop + headH * 0.5, -(bl * 0.5 - postW * 0.5));
    hPost.castShadow = true; hPost.receiveShadow = true; bed.add(hPost);
    const hCap = new THREE.Mesh(new THREE.SphereGeometry(0.030, 10, 8), darkWoodMat);
    hCap.position.set(sx * (bw * 0.5 - postW * 0.5), floorTop + headH + 0.018, -(bl * 0.5 - postW * 0.5));
    bed.add(hCap);
    const fPost = new THREE.Mesh(new THREE.BoxGeometry(postW, footH, postW), trimMat);
    fPost.position.set(sx * (bw * 0.5 - postW * 0.5), floorTop + footH * 0.5, bl * 0.5 - postW * 0.5);
    fPost.castShadow = true; fPost.receiveShadow = true; bed.add(fPost);
    const fCap = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), darkWoodMat);
    fCap.position.set(sx * (bw * 0.5 - postW * 0.5), floorTop + footH + 0.014, bl * 0.5 - postW * 0.5);
    bed.add(fCap);
  }
  for (const sx of [-1, 1]) {
    const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.032, railH, bl - postW * 2), medWoodMat);
    sideRail.name = "cabin_bed_frame";
    sideRail.position.set(sx * (bw * 0.5 - 0.024), railCenterY, 0);
    sideRail.castShadow = true; sideRail.receiveShadow = true; bed.add(sideRail);
  }
  for (const sz of [-1, 1]) {
    const endRail = new THREE.Mesh(new THREE.BoxGeometry(bw - postW * 2, railH, 0.032), medWoodMat);
    endRail.position.set(0, railCenterY, sz * (bl * 0.5 - 0.024));
    endRail.castShadow = true; bed.add(endRail);
  }
  const slatDeck = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.08, 0.02, bl - 0.12), darkWoodMat);
  slatDeck.position.set(0, floorTop + B.frameHeightM - 0.01, 0);
  bed.add(slatDeck);
  const hbZ = -(bl * 0.5 - postW * 0.5);
  const hbTopRail = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.02, 0.052, 0.044), trimMat);
  hbTopRail.name = "cabin_bed_headboard";
  hbTopRail.position.set(0, floorTop + headH - 0.038, hbZ);
  hbTopRail.castShadow = true; bed.add(hbTopRail);
  const hbMidRail = new THREE.Mesh(new THREE.BoxGeometry(bw - postW * 2, 0.042, 0.034), medWoodMat);
  hbMidRail.position.set(0, floorTop + B.mattressTopHeightM + 0.02, hbZ); bed.add(hbMidRail);
  const hbSlatH = Math.max(0.24, headH - (B.mattressTopHeightM + 0.08));
  for (let i = -2; i <= 2; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.076, hbSlatH, 0.024), warmWoodMat);
    slat.position.set(i * (bw * 0.165), floorTop + B.mattressTopHeightM + 0.04 + hbSlatH * 0.5, hbZ);
    slat.castShadow = true; bed.add(slat);
  }
  const fbZ = bl * 0.5 - postW * 0.5;
  const fbTopRail = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.02, 0.042, 0.040), trimMat);
  fbTopRail.position.set(0, floorTop + footH - 0.028, fbZ);
  fbTopRail.castShadow = true; bed.add(fbTopRail);
  const fSlatBase = B.underBedClearanceM || 0.16;
  const fSlatH = Math.max(0.18, footH - fSlatBase - 0.05);
  for (let i = -2; i <= 2; i++) {
    const fSlat = new THREE.Mesh(new THREE.BoxGeometry(0.068, fSlatH, 0.022), warmWoodMat);
    fSlat.position.set(i * (bw * 0.165), floorTop + fSlatBase + fSlatH * 0.5, fbZ);
    bed.add(fSlat);
  }
  const bedding = createBedSoftBodies();
  bed.add(bedding.mattress, bedding.quilt, bedding.pillow, bedding.mattressProbe, bedding.quiltProbe, bedding.pillowProbe);
  const throwBlanket = new THREE.Mesh(new THREE.BoxGeometry(B.mattressWidthM + 0.02, 0.020, 0.20), new THREE.MeshStandardMaterial({ map: fabricTexture("#3f827c", "#549b94"), roughness: 0.94 }));
  throwBlanket.position.set(0, floorTop + B.mattressTopHeightM + 0.062, bl * 0.5 - 0.20);
  throwBlanket.castShadow = true; throwBlanket.userData.skipSupport = true; bed.add(throwBlanket);
  bed.position.set(L.bedCenter.x, 0, L.bedCenter.z);
  group.add(bed);

  // 6. ZONE 2: ERGONOMIC WRITING TABLE & SPINDLE-BACK CHAIR
  const tableTopY = floorTop + T.topHeightM;
  const tableThick = T.topThicknessM;
  const table = new THREE.Mesh(new THREE.BoxGeometry(T.widthM, tableThick, T.depthM), warmWoodMat);
  table.name = "cabin_table";
  table.position.set(L.tableCenter.x, tableTopY - tableThick * 0.5, L.tableCenter.z);
  table.castShadow = true; table.receiveShadow = true; group.add(table);
  const apronH = T.topHeightM - tableThick - T.apronClearanceM;
  if (apronH > 0.005) {
    const apron = new THREE.Mesh(new THREE.BoxGeometry(T.widthM - 0.10, apronH, T.depthM - 0.10), trimMat);
    apron.position.set(L.tableCenter.x, floorTop + T.apronClearanceM + apronH * 0.5, L.tableCenter.z);
    group.add(apron);
    for (const sx of [-0.26, 0.26]) {
      const pull = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), brassMat);
      pull.name = "cabin_desk_drawer_pull";
      pull.position.set(L.tableCenter.x + sx, floorTop + T.apronClearanceM + apronH * 0.5, L.tableCenter.z + T.depthM * 0.5 - 0.028);
      group.add(pull);
    }
  }
  const legH = T.topHeightM - tableThick;
  const legOffX = T.widthM * 0.5 - 0.065;
  const legOffZ = T.depthM * 0.5 - 0.065;
  for (const [dx, dz] of [[-legOffX, -legOffZ], [legOffX, -legOffZ], [-legOffX, legOffZ], [legOffX, legOffZ]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.015, legH, 10), trimMat);
    leg.position.set(L.tableCenter.x + dx, floorTop + legH * 0.5, L.tableCenter.z + dz);
    leg.castShadow = true; group.add(leg);
  }
  for (const sx of [-1, 1]) {
    const stretcher = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, legOffZ * 2, 8), darkWoodMat);
    stretcher.rotation.x = Math.PI / 2;
    stretcher.position.set(L.tableCenter.x + sx * legOffX, floorTop + 0.11, L.tableCenter.z);
    group.add(stretcher);
  }
  const cupX = L.tableCenter.x - 0.22;
  const cupZ = L.tableCenter.z + 0.06;
  const mugMat = new THREE.MeshStandardMaterial({ color: 0xf4ece0, roughness: 0.32 });
  const mugH = ERGONOMIC_STANDARDS.props.mugHeightM || 0.095;
  const mugR = ERGONOMIC_STANDARDS.props.mugRadiusM || 0.040;
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(mugR, mugR * 0.88, mugH, 14), mugMat);
  mug.position.set(cupX, tableTopY + mugH * 0.5, cupZ); mug.castShadow = true; group.add(mug);
  const mugRim = new THREE.Mesh(new THREE.TorusGeometry(mugR - 0.002, 0.0045, 8, 16), new THREE.MeshStandardMaterial({ color: 0x3f8480, roughness: 0.35 }));
  mugRim.rotation.x = Math.PI / 2; mugRim.position.set(cupX, tableTopY + mugH - 0.002, cupZ); group.add(mugRim);
  const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(mugH * 0.24, 0.006, 8, 12, Math.PI), mugMat);
  mugHandle.rotation.z = -Math.PI / 2; mugHandle.position.set(cupX + mugR - 0.002, tableTopY + mugH * 0.5, cupZ); group.add(mugHandle);
  const steamBits = [];
  for (let i = 0; i < 3; i++) {
    const wisp = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.26, depthWrite: false }));
    wisp.position.set(cupX, tableTopY + 0.10 + i * 0.04, cupZ);
    group.add(wisp); steamBits.push(wisp);
  }
  const journalCover = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.010, 0.18), new THREE.MeshStandardMaterial({ color: 0x7c462b, roughness: 0.85 }));
  journalCover.position.set(L.tableCenter.x + 0.04, tableTopY + 0.005, L.tableCenter.z + 0.14); journalCover.rotation.y = 0.18; group.add(journalCover);
  const journalPages = new THREE.Mesh(new THREE.BoxGeometry(0.236, 0.012, 0.168), new THREE.MeshStandardMaterial({ map: openJournalTexture(), roughness: 0.88 }));
  journalPages.position.set(L.tableCenter.x + 0.04, tableTopY + 0.012, L.tableCenter.z + 0.14); journalPages.rotation.y = 0.18; group.add(journalPages);
  const lanternX = L.tableCenter.x + 0.42;
  const lanternZ = L.tableCenter.z - 0.16;
  const lantern = new THREE.PointLight(0xffc078, 1.9, 6.2, 1.5);
  lantern.position.set(lanternX, tableTopY + 0.34, lanternZ); group.add(lantern);
  const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.076, 0.036, 12), brassMat);
  lanternBase.position.set(lanternX, tableTopY + 0.018, lanternZ); group.add(lanternBase);
  const lanternGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.058, 0.155, 12), new THREE.MeshStandardMaterial({ color: 0xffe4aa, emissive: 0xffb252, emissiveIntensity: 0.95, roughness: 0.22, transparent: true, opacity: 0.86 }));
  lanternGlass.position.set(lanternX, tableTopY + 0.112, lanternZ); group.add(lanternGlass);
  const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.074, 0.068, 12), brassMat);
  lanternCap.position.set(lanternX, tableTopY + 0.224, lanternZ); group.add(lanternCap);

  // Spindle-Back Chair
  const chair = new THREE.Group();
  chair.name = "cabin_chair";
  const vintageChairMat = new THREE.MeshStandardMaterial({ map: plankTexture("#82522f", "rgba(44, 24, 12, 0.62)", "#a16b40", 7), roughness: 0.78, metalness: 0.04 });
  const vintageDarkMat = new THREE.MeshStandardMaterial({ map: plankTexture("#623b20", "rgba(32, 16, 8, 0.70)", "#7d4f2d", 6), roughness: 0.82, metalness: 0.04 });
  const seatThick = 0.032;
  const seatTopY = floorTop + CH.seatHeightM;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM, seatThick * 0.68, CH.seatDepthM), vintageChairMat);
  seat.name = "cabin_chair_seat"; seat.position.y = seatTopY - seatThick * 0.34; seat.castShadow = true; seat.receiveShadow = true; chair.add(seat);
  // Subtle woven linen booster cushion (0.06 m) resting on the 0.44 m adult wooden chair seat
  let chairCushionGrid = null;
  let chairLoad = 0;
  let chairLoadTarget = 0;
  if (CH.cushionThicknessM && CH.cushionThicknessM > 0.005) {
    const cW = CH.seatWidthM - 0.05;
    const cD = CH.seatDepthM - 0.05;
    const cushionMat = new THREE.MeshStandardMaterial({ map: fabricTexture("#c97e53", "#dfb08b"), roughness: 0.92, vertexColors: true });
    const cushion = new THREE.Mesh(makeRoundedSoftBox(cW, CH.cushionThicknessM, cD, 0.018, 12, 4, 12), cushionMat);
    cushion.name = "cabin_chair_cushion";
    cushion.position.set(0, seatTopY + CH.cushionThicknessM * 0.5, 0.01);
    cushion.castShadow = true; cushion.receiveShadow = true;
    chair.add(cushion);
    chairCushionGrid = softBodyManager.register("chair_cushion", {
      mode: "heightfield",
      nx: 8,
      nz: 8,
      width: cW,
      depth: cD,
      restTopY: CH.cushionThicknessM * 0.5,
      maxDepression: 0.022,
      structuralCompliance: 0.0009,
      bendingCompliance: 0.0035,
      anchorCompliance: 0.0018,
      iterations: 3,
      mesh: cushion,
      topThreshold: CH.cushionThicknessM * 0.5 - 0.012,
    });
  }
  const seatUnder = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM - 0.024, seatThick * 0.42, CH.seatDepthM - 0.024), vintageDarkMat);
  seatUnder.position.y = seatTopY - seatThick * 0.82; seatUnder.userData.skipSupport = true; chair.add(seatUnder);
  const chairLegH = CH.seatHeightM - seatThick;
  const clx = CH.seatWidthM * 0.5 - 0.042;
  const clz = CH.seatDepthM * 0.5 - 0.042;
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.013, chairLegH + 0.008, 10), vintageDarkMat);
    leg.position.set(sx * clx, floorTop + chairLegH * 0.5, sz * clz);
    leg.rotation.z = -sx * 0.04; leg.rotation.x = sz * 0.04; leg.castShadow = true; leg.userData.skipSupport = true; chair.add(leg);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.019, 0.016, 10), vintageChairMat);
    collar.position.set(sx * clx, floorTop + chairLegH * 0.46, sz * clz); collar.userData.skipSupport = true; chair.add(collar);
  }
  const rungY = floorTop + 0.072;
  for (const sx of [-1, 1]) {
    const sideRung = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, clz * 2, 8), vintageDarkMat);
    sideRung.rotation.x = Math.PI / 2; sideRung.position.set(sx * clx, rungY, 0); sideRung.userData.skipSupport = true; chair.add(sideRung);
  }
  const crossRung = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, clx * 2, 8), vintageDarkMat);
  crossRung.rotation.z = Math.PI / 2; crossRung.position.set(0, rungY, 0); crossRung.userData.skipSupport = true; chair.add(crossRung);
  const backGroup = new THREE.Group();
  backGroup.name = "cabin_chair_back";
  backGroup.position.set(0, seatTopY, -(CH.seatDepthM * 0.5 - 0.022));
  backGroup.rotation.x = -0.11;
  const backH = CH.backrestTopHeightM - CH.seatHeightM;
  for (const sx of [-1, 1]) {
    const stile = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.017, backH - 0.02, 10), vintageDarkMat);
    stile.position.set(sx * (CH.seatWidthM * 0.5 - 0.028), (backH - 0.02) * 0.5, 0); stile.castShadow = true; stile.userData.skipSupport = true; backGroup.add(stile);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 8), vintageChairMat);
    finial.scale.set(1, 1.3, 1); finial.position.set(sx * (CH.seatWidthM * 0.5 - 0.028), backH - 0.01, 0); finial.userData.skipSupport = true; backGroup.add(finial);
  }
  const crestRail = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM - 0.03, 0.068, 0.024), vintageChairMat);
  crestRail.position.set(0, backH - 0.055, 0.004); crestRail.castShadow = true; crestRail.userData.skipSupport = true; backGroup.add(crestRail);
  const midRail = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM - 0.04, 0.030, 0.018), vintageDarkMat);
  midRail.position.set(0, 0.10, 0); midRail.userData.skipSupport = true; backGroup.add(midRail);
  for (const xOff of [-0.115, -0.058, 0, 0.058, 0.115]) {
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.008, backH - 0.08, 8), vintageChairMat);
    spindle.position.set(xOff, (backH - 0.08) * 0.5 + 0.01, 0); spindle.castShadow = true; spindle.userData.skipSupport = true; backGroup.add(spindle);
  }
  chair.add(backGroup);
  chair.rotation.y = Math.PI;
  chair.position.set(L.chairCenter.x, 0, L.chairCenter.z);
  group.add(chair);

  // 7. ZONE 3: ARCHITECTURAL STONE/BRICK FIREPLACE (North-East, mantel 0.96 m)
  const fpGroup = new THREE.Group();
  fpGroup.name = "cabin_hearth";
  const fpW = C.fireplaceWidthM;
  const fpD = C.fireplaceDepthM;
  const mantelH = C.hearthHeightM;
  const padW = C.hearthPadWidthM;
  const padD = C.hearthPadDepthM;
  const padH = 0.045;
  const brickMat = new THREE.MeshStandardMaterial({ map: stoneFireplaceTexture(), roughness: 0.90 });
  const stonePadMat = new THREE.MeshStandardMaterial({ color: 0x7b7168, roughness: 0.92 });
  const sootMat = new THREE.MeshStandardMaterial({ color: 0x1e1714, roughness: 0.96 });
  const hearthPad = new THREE.Mesh(new THREE.BoxGeometry(padW, padH, padD), stonePadMat);
  hearthPad.position.set(0, floorTop + padH * 0.5, (padD - fpD) * 0.5); hearthPad.receiveShadow = true; hearthPad.castShadow = true; fpGroup.add(hearthPad);
  const openW = C.fireboxWidthM || 0.72;
  const openH = C.fireboxHeightM || 0.62;
  const pierW = (fpW - openW) * 0.5;
  const bodyH = mantelH - 0.065 - padH;
  for (const sx of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(pierW, bodyH, fpD), brickMat);
    pier.position.set(sx * (openW * 0.5 + pierW * 0.5), floorTop + padH + bodyH * 0.5, 0);
    pier.castShadow = true; pier.receiveShadow = true; fpGroup.add(pier);
  }
  const lintelH = bodyH - openH;
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(openW, lintelH, fpD), brickMat);
  lintel.position.set(0, floorTop + padH + openH + lintelH * 0.5, 0); lintel.castShadow = true; fpGroup.add(lintel);
  const fireback = new THREE.Mesh(new THREE.BoxGeometry(openW + 0.02, openH + 0.02, 0.08), sootMat);
  fireback.position.set(0, floorTop + padH + openH * 0.5, -fpD * 0.5 + 0.05); fpGroup.add(fireback);
  const fireFloor = new THREE.Mesh(new THREE.BoxGeometry(openW, 0.02, fpD - 0.08), sootMat);
  fireFloor.position.set(0, floorTop + padH + 0.01, 0.02); fpGroup.add(fireFloor);
  const logMat = new THREE.MeshStandardMaterial({ color: 0x4f301e, roughness: 0.9, emissive: 0x6a2206, emissiveIntensity: 0.35 });
  const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.34, 8), logMat);
  log1.rotation.z = Math.PI / 2; log1.rotation.y = 0.22; log1.position.set(0, floorTop + padH + 0.055, -0.02); fpGroup.add(log1);
  const log2 = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.30, 8), logMat);
  log2.rotation.z = Math.PI / 2; log2.rotation.y = -0.34; log2.position.set(0.02, floorTop + padH + 0.085, -0.04); fpGroup.add(log2);
  const emberBed = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff6a1c }));
  emberBed.scale.set(1.3, 0.32, 0.75); emberBed.position.set(0, floorTop + padH + 0.032, -0.03); fpGroup.add(emberBed);
  const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.078, 0.21, 9), new THREE.MeshBasicMaterial({ color: 0xff7b22, transparent: true, opacity: 0.88 }));
  flameOuter.position.set(0, floorTop + padH + 0.17, -0.03); fpGroup.add(flameOuter);
  const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.14, 8), new THREE.MeshBasicMaterial({ color: 0xffe078, transparent: true, opacity: 0.94 }));
  flameInner.position.set(0.01, floorTop + padH + 0.14, -0.02); fpGroup.add(flameInner);
  const mantel = new THREE.Mesh(new THREE.BoxGeometry(fpW + 0.12, 0.068, fpD + 0.08), trimMat);
  mantel.name = "cabin_hearth_mantel"; mantel.position.set(0, floorTop + mantelH - 0.034, 0.03); mantel.castShadow = true; mantel.receiveShadow = true; fpGroup.add(mantel);
  for (const sx of [-0.38, 0.38]) {
    const corbel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.07), darkWoodMat);
    corbel.position.set(sx, floorTop + mantelH - 0.10, fpD * 0.5 + 0.02); fpGroup.add(corbel);
  }
  const seaBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.030, 0.11, 10), new THREE.MeshStandardMaterial({ color: 0x6ec6bd, roughness: 0.22, transparent: true, opacity: 0.82 }));
  seaBottle.position.set(-0.34, floorTop + mantelH + 0.055, 0.04); fpGroup.add(seaBottle);
  const candleStick = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, 0.024, 10), brassMat);
  candleStick.position.set(0.32, floorTop + mantelH + 0.012, 0.05); fpGroup.add(candleStick);
  const candleWax = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.015, 0.08, 10), new THREE.MeshStandardMaterial({ color: 0xf8f0dc, roughness: 0.7 }));
  candleWax.position.set(0.32, floorTop + mantelH + 0.062, 0.05); fpGroup.add(candleWax);
  const candleFlame = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd268 }));
  candleFlame.scale.set(0.7, 1.4, 0.7);
  candleFlame.position.set(0.32, floorTop + mantelH + 0.112, 0.05); fpGroup.add(candleFlame);
  const clockBody = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.06), darkWoodMat);
  clockBody.name = "cabin_mantel_clock";
  clockBody.position.set(0, floorTop + mantelH + 0.06, 0.04); clockBody.castShadow = true; fpGroup.add(clockBody);
  const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.008, 16), new THREE.MeshStandardMaterial({ color: 0xfaf2de, roughness: 0.5 }));
  clockFace.rotation.x = Math.PI * 0.5; clockFace.position.set(0, floorTop + mantelH + 0.062, 0.072); fpGroup.add(clockFace);
  const clockBezel = new THREE.Mesh(new THREE.TorusGeometry(0.043, 0.005, 8, 18), brassMat);
  clockBezel.position.set(0, floorTop + mantelH + 0.062, 0.075); fpGroup.add(clockBezel);
  const chimH = Math.max(0.4, roomH - mantelH);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(fpW * 0.74, chimH, fpD * 0.76), new THREE.MeshStandardMaterial({ color: 0xcbb89e, roughness: 0.92 }));
  chimney.position.set(0, floorTop + mantelH + chimH * 0.5, -fpD * 0.12); chimney.castShadow = true; chimney.receiveShadow = true; fpGroup.add(chimney);
  const hearthLight = new THREE.PointLight(0xff8e38, 2.05, 5.8, 1.55);
  hearthLight.position.set(0, floorTop + 0.38, fpD * 0.5 + 0.22);
  hearthLight.castShadow = true;
  hearthLight.shadow.mapSize.set(512, 512);
  hearthLight.shadow.bias = -0.0018;
  hearthLight.shadow.near = 0.12;
  hearthLight.shadow.far = 5.6;
  fpGroup.add(hearthLight);
  const hearthFloorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 1.15),
    new THREE.MeshBasicMaterial({
      map: makeSoftCircleTex("rgba(255, 148, 62, 0.30)", "rgba(255, 118, 42, 0.10)"),
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  hearthFloorGlow.name = "cabin_hearth_floor_glow";
  hearthFloorGlow.rotation.x = -Math.PI * 0.5;
  hearthFloorGlow.position.set(0, floorTop + 0.005, fpD * 0.5 + 0.42);
  fpGroup.add(hearthFloorGlow);
  fpGroup.position.set(L.hearthCenter.x, 0, L.hearthCenter.z);
  group.add(fpGroup);

  // 8. ZONE 4: REAL OPEN-SHELF WOODEN STORAGE CABINET (West-South, facing +X)
  const cabGroup = new THREE.Group();
  cabGroup.name = "cabin_shelf";
  const cabW = C.shelfWidthM;
  const cabH = C.shelfHeightM;
  const cabD = C.shelfDepthM;
  const boardT = 0.024;
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.02, 0.06, cabD - 0.02), darkWoodMat);
  plinth.position.set(0, floorTop + 0.03, 0); cabGroup.add(plinth);
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.02, cabH - 0.06, 0.018), darkWoodMat);
  backPanel.position.set(0, floorTop + 0.06 + (cabH - 0.06) * 0.5, -(cabD * 0.5 - 0.01)); cabGroup.add(backPanel);
  for (const sx of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(boardT, cabH - 0.03, cabD), medWoodMat);
    side.position.set(sx * (cabW * 0.5 - boardT * 0.5), floorTop + (cabH - 0.03) * 0.5, 0); side.castShadow = true; side.receiveShadow = true; cabGroup.add(side);
  }
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.04, 0.032, cabD + 0.04), trimMat);
  topCap.position.set(0, floorTop + cabH - 0.016, 0.01); topCap.castShadow = true; cabGroup.add(topCap);
  const lowerTopY = floorTop + cabH * 0.44;
  const midShelf = new THREE.Mesh(new THREE.BoxGeometry(cabW - boardT * 2, boardT, cabD - 0.02), warmWoodMat);
  midShelf.position.set(0, lowerTopY, 0); cabGroup.add(midShelf);
  const doorPanelW = (cabW - boardT * 2 - 0.018) * 0.5;
  const doorPanelH = cabH * 0.44 - 0.08;
  for (const sx of [-1, 1]) {
    const cDoor = new THREE.Mesh(new THREE.BoxGeometry(doorPanelW, doorPanelH, 0.020), warmWoodMat);
    cDoor.position.set(sx * (doorPanelW * 0.5 + 0.005), floorTop + 0.06 + doorPanelH * 0.5, cabD * 0.5 - 0.012); cDoor.castShadow = true; cabGroup.add(cDoor);
    const cKnob = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), brassMat);
    cKnob.position.set(sx * 0.048, floorTop + cabH * 0.30, cabD * 0.5 + 0.014); cabGroup.add(cKnob);
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(doorPanelW - 0.05, doorPanelH - 0.06, 0.008), trimMat);
    doorFrame.position.set(sx * (doorPanelW * 0.5 + 0.005), floorTop + 0.06 + doorPanelH * 0.5, cabD * 0.5 + 0.001);
    cabGroup.add(doorFrame);
  }
  const upperShelfY = floorTop + cabH * 0.72;
  const upperShelf = new THREE.Mesh(new THREE.BoxGeometry(cabW - boardT * 2, boardT, cabD - 0.02), warmWoodMat);
  upperShelf.position.set(0, upperShelfY, 0); cabGroup.add(upperShelf);
  const bookSpecs = [
    { x: -0.34, w: 0.042, h: 0.25, d: 0.18, c: 0xc25846, tilt: 0 },
    { x: -0.292, w: 0.038, h: 0.23, d: 0.175, c: 0x3f7f86, tilt: 0 },
    { x: -0.246, w: 0.044, h: 0.26, d: 0.18, c: 0xd4a24a, tilt: 0 },
    { x: -0.196, w: 0.036, h: 0.22, d: 0.17, c: 0x5c8550, tilt: 0 },
    { x: -0.132, w: 0.040, h: 0.24, d: 0.175, c: 0x865978, tilt: -0.20 },
  ];
  for (const bk of bookSpecs) {
    const bm = new THREE.Mesh(new THREE.BoxGeometry(bk.w, bk.h, bk.d), new THREE.MeshStandardMaterial({ color: bk.c, roughness: 0.78 }));
    bm.position.set(bk.x, lowerTopY + boardT * 0.5 + bk.h * 0.5, 0.02); bm.rotation.z = bk.tilt; bm.castShadow = true; cabGroup.add(bm);
  }
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.056, 0.13, 12), new THREE.MeshStandardMaterial({ color: 0x4b9490, roughness: 0.32 }));
  jar.position.set(0.20, lowerTopY + boardT * 0.5 + 0.065, 0.02); cabGroup.add(jar);
  const mapRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.24, 10), new THREE.MeshStandardMaterial({ color: 0xefe1be, roughness: 0.85 }));
  mapRoll.rotation.z = Math.PI / 2; mapRoll.rotation.y = 0.25; mapRoll.position.set(-0.14, upperShelfY + boardT * 0.5 + 0.024, 0.02); cabGroup.add(mapRoll);
  const spyglass = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.020, 0.18, 10), brassMat);
  spyglass.rotation.z = Math.PI / 2; spyglass.rotation.y = -0.18; spyglass.position.set(0.18, upperShelfY + boardT * 0.5 + 0.018, 0.03); cabGroup.add(spyglass);
  cabGroup.rotation.y = Math.PI / 2;
  cabGroup.position.set(L.shelfCenter.x, 0, L.shelfCenter.z);
  group.add(cabGroup);

  // 9. REFINED ROOM PROPS (Layered Leafy Terracotta Plant & Framed Watercolor)
  const plantGroup = new THREE.Group();
  plantGroup.name = "cabin_potted_plant";
  const potMat = new THREE.MeshStandardMaterial({ color: 0xb9643d, roughness: 0.80 });
  const potBody = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.105, 0.26, 14), potMat);
  potBody.position.y = floorTop + 0.13; potBody.castShadow = true; plantGroup.add(potBody);
  const potRim = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.152, 0.038, 14), potMat);
  potRim.position.y = floorTop + 0.272; plantGroup.add(potRim);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.018, 12), new THREE.MeshStandardMaterial({ color: 0x3f2b1d, roughness: 0.96 }));
  soil.position.y = floorTop + 0.264; plantGroup.add(soil);
  const leafCols = [0x3d8442, 0x4b994c, 0x326f39, 0x5aa653];
  for (let i = 0; i < 13; i++) {
    const ang = (i / 13) * Math.PI * 2 + (i % 2) * 0.25;
    const tier = i < 6 ? 0 : 1;
    const leafLen = tier === 0 ? 0.30 : 0.26;
    const leafW = tier === 0 ? 0.095 : 0.078;
    const leafMat = new THREE.MeshStandardMaterial({ color: leafCols[i % leafCols.length], roughness: 0.78, side: THREE.DoubleSide });
    const frond = new THREE.Group();
    frond.position.set(0, floorTop + 0.268, 0); frond.rotation.y = ang;
    const blade = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), leafMat);
    blade.scale.set(leafW * 0.5, 0.012, leafLen * 0.5);
    blade.position.set(0, tier === 0 ? 0.14 : 0.26, leafLen * 0.44);
    blade.rotation.x = tier === 0 ? 0.42 : 0.18; blade.castShadow = true;
    frond.add(blade); plantGroup.add(frond);
  }
  plantGroup.position.set(L.plantCenter.x, 0, L.plantCenter.z);
  group.add(plantGroup);

  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.34, 0.026), trimMat);
  frameOuter.position.set(-(innerHalfW - 0.015), floorTop + 1.08, L.bedCenter.z + 0.08); frameOuter.rotation.y = Math.PI / 2; group.add(frameOuter);
  const frameArt = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.28), new THREE.MeshStandardMaterial({ map: sketchTexture(), roughness: 0.85 }));
  frameArt.position.set(-(innerHalfW - 0.030), floorTop + 1.08, L.bedCenter.z + 0.08); frameArt.rotation.y = Math.PI / 2; group.add(frameArt);

  // 9b. BEDSIDE NIGHTSTAND (for removed straw hat during sleep) & WOODEN DESK FOOTREST
  const nightstandGroup = new THREE.Group();
  nightstandGroup.name = "cabin_bedside_nightstand";
  const nsW = 0.38, nsD = 0.36, nsH = 0.44;
  const nsX = L.bedCenter.x + B.frameWidthM * 0.5 + 0.24;
  const nsZ = L.bedCenter.z - B.frameLengthM * 0.5 + 0.24;
  const nsTop = new THREE.Mesh(new THREE.BoxGeometry(nsW + 0.03, 0.026, nsD + 0.03), trimMat);
  nsTop.position.set(0, floorTop + nsH - 0.013, 0); nsTop.castShadow = true; nsTop.receiveShadow = true; nightstandGroup.add(nsTop);
  const nsBody = new THREE.Mesh(new THREE.BoxGeometry(nsW, 0.14, nsD - 0.02), warmWoodMat);
  nsBody.position.set(0, floorTop + nsH - 0.095, 0); nsBody.castShadow = true; nsBody.receiveShadow = true; nightstandGroup.add(nsBody);
  const nsDrawer = new THREE.Mesh(new THREE.BoxGeometry(nsW - 0.04, 0.10, 0.018), medWoodMat);
  nsDrawer.position.set(0, floorTop + nsH - 0.095, nsD * 0.5 - 0.004); nightstandGroup.add(nsDrawer);
  const nsKnob = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), brassMat);
  nsKnob.position.set(0, floorTop + nsH - 0.095, nsD * 0.5 + 0.012); nightstandGroup.add(nsKnob);
  const nsShelf = new THREE.Mesh(new THREE.BoxGeometry(nsW - 0.04, 0.020, nsD - 0.04), warmWoodMat);
  nsShelf.position.set(0, floorTop + 0.12, 0); nsShelf.receiveShadow = true; nightstandGroup.add(nsShelf);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.032, nsH - 0.026, 0.032), darkWoodMat);
      leg.position.set(sx * (nsW * 0.5 - 0.022), floorTop + (nsH - 0.026) * 0.5, sz * (nsD * 0.5 - 0.022));
      leg.castShadow = true; nightstandGroup.add(leg);
    }
  }
  nightstandGroup.position.set(nsX, 0, nsZ);
  group.add(nightstandGroup);

  // Handcrafted wooden footrest under the 0.74 m adult desk (Section 4)
  const footrestGroup = new THREE.Group();
  footrestGroup.name = "cabin_desk_footrest";
  const frW = 0.44, frD = 0.22, frH = 0.155;
  for (const sx of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.028, frH, frD), darkWoodMat);
    side.position.set(sx * (frW * 0.5 - 0.018), floorTop + frH * 0.5, 0);
    side.castShadow = true; side.receiveShadow = true; footrestGroup.add(side);
  }
  for (let i = 0; i < 3; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(frW - 0.01, 0.018, 0.056), warmWoodMat);
    slat.position.set(0, floorTop + frH - 0.012 + (i - 1) * 0.008, (i - 1) * 0.064);
    slat.rotation.x = 0.12;
    slat.castShadow = true; slat.receiveShadow = true; footrestGroup.add(slat);
  }
  footrestGroup.position.set(L.tableCenter.x, 0, L.tableCenter.z + 0.29);
  group.add(footrestGroup);

  // Warm brass & linen desk lamp + stacked adult-scale books on the 0.74 m desk (Section 8)
  const lampGroup = new THREE.Group();
  lampGroup.name = "cabin_desk_lamp";
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.022, 16), brassMat);
  lampBase.position.y = tableTopY + 0.011; lampBase.castShadow = true; lampGroup.add(lampBase);
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.014, 0.22, 10), brassMat);
  lampStem.position.y = tableTopY + 0.12; lampGroup.add(lampStem);
  const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.062, 0.105, 0.13, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffc978, emissiveIntensity: 0.45, roughness: 0.85, side: THREE.DoubleSide })
  );
  lampShade.position.y = tableTopY + 0.255; lampGroup.add(lampShade);
  const deskLampLight = new THREE.PointLight(0xffcf88, 0.65, 2.4, 1.8);
  deskLampLight.position.set(0, tableTopY + 0.22, 0); lampGroup.add(deskLampLight);
  lampGroup.position.set(L.tableCenter.x - 0.40, 0, L.tableCenter.z - 0.16);
  group.add(lampGroup);

  // Stacked hardcover books with ivory page edges on the desk
  const deskBooks = [
    { x: L.tableCenter.x + 0.36, z: L.tableCenter.z - 0.14, y: tableTopY + 0.014, w: 0.18, d: 0.25, h: 0.028, rot: 0.12, c: 0x3b6f78 },
    { x: L.tableCenter.x + 0.35, z: L.tableCenter.z - 0.13, y: tableTopY + 0.041, w: 0.16, d: 0.22, h: 0.024, rot: -0.08, c: 0xb85a43 },
  ];
  for (const b of deskBooks) {
    const cover = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), new THREE.MeshStandardMaterial({ color: b.c, roughness: 0.78 }));
    cover.position.set(b.x, b.y, b.z); cover.rotation.y = b.rot; cover.castShadow = true; cover.receiveShadow = true; group.add(cover);
    const pages = new THREE.Mesh(new THREE.BoxGeometry(b.w - 0.012, b.h - 0.008, b.d - 0.014), new THREE.MeshStandardMaterial({ color: 0xf4ebd6, roughness: 0.92 }));
    pages.position.set(b.x + 0.003, b.y, b.z); pages.rotation.y = b.rot; group.add(pages);
  }

  // Glowing hearth embers bed under the fireplace logs
  const emberMat = new THREE.MeshStandardMaterial({ color: 0x3a180d, emissive: 0xff5a18, emissiveIntensity: 0.95, roughness: 0.95 });
  for (let i = 0; i < 9; i++) {
    const coal = new THREE.Mesh(new THREE.DodecahedronGeometry(0.028 + (i % 3) * 0.008, 0), emberMat);
    coal.position.set(L.hearthCenter.x + (i - 4) * 0.045, floorTop + 0.082, L.hearthCenter.z + 0.05 + ((i % 2) - 0.5) * 0.06);
    group.add(coal);
  }

  // 10. WARM COTTAGE LIGHTING (DEF-016: shadowed window key + dynamic hearth contrast)
  group.add(new THREE.HemisphereLight(0xffe6c2, 0x6b4222, 0.74));
  const sunIn = new THREE.DirectionalLight(0xffe0a8, 1.45);
  sunIn.position.set(winX + 0.35, 2.35, winZ - 1.35);
  sunIn.target.position.set(winX - 0.10, floorTop + 0.15, winZ + 1.45);
  sunIn.castShadow = true;
  sunIn.shadow.mapSize.set(1024, 1024);
  sunIn.shadow.camera.near = 0.2;
  sunIn.shadow.camera.far = 7.5;
  sunIn.shadow.camera.left = -3.2;
  sunIn.shadow.camera.right = 3.2;
  sunIn.shadow.camera.top = 2.8;
  sunIn.shadow.camera.bottom = -2.8;
  sunIn.shadow.bias = -0.0008;
  group.add(sunIn);
  group.add(sunIn.target);
  group.add(new THREE.AmbientLight(0xffe6c8, 0.26));
  const boyFill = new THREE.PointLight(0xffd6a8, 0.52, 4.4, 1.7);
  boyFill.position.set(0.0, 1.45, 0.85); group.add(boyFill);

  scene.add(group);

  // 11. ERGONOMIC INTERACTION SPOTS SYNCED TO ACTIVE LAYOUT
  const spots = {
    bedSit: new THREE.Vector3(L.bedCenter.x + B.frameWidthM * 0.5 - 0.13, floorTop, L.bedCenter.z + 0.12).add(CABIN_INTERIOR_ORIGIN),
    bedLie: new THREE.Vector3(L.bedCenter.x, floorTop, L.bedCenter.z - 0.22).add(CABIN_INTERIOR_ORIGIN),
    chair: new THREE.Vector3(L.chairCenter.x - 0.42, floorTop, L.chairCenter.z + 0.10).add(CABIN_INTERIOR_ORIGIN),
    stand: new THREE.Vector3(0.0, floorTop, Math.min(0.92, innerHalfD - 0.55)).add(CABIN_INTERIOR_ORIGIN),
    door: new THREE.Vector3(0.0, floorTop, innerHalfD - 0.28).add(CABIN_INTERIOR_ORIGIN),
    bedsideHat: new THREE.Vector3(nsX, floorTop + nsH, nsZ).add(CABIN_INTERIOR_ORIGIN),
    bedsideShoeL: new THREE.Vector3(L.bedCenter.x + B.frameWidthM * 0.5 + 0.20, floorTop, L.bedCenter.z + 0.06).add(CABIN_INTERIOR_ORIGIN),
    bedsideShoeR: new THREE.Vector3(L.bedCenter.x + B.frameWidthM * 0.5 + 0.20, floorTop, L.bedCenter.z + 0.21).add(CABIN_INTERIOR_ORIGIN),
  };

  let lastBedElapsed = 0;
  function isOnRug(worldX, worldZ) {
    const lx = worldX - CABIN_INTERIOR_ORIGIN.x;
    const lz = worldZ - CABIN_INTERIOR_ORIGIN.z;
    return (
      Math.abs(lx - L.rugCenter.x) <= L.rugWidthM * 0.52 &&
      Math.abs(lz - L.rugCenter.z) <= L.rugDepthM * 0.52
    );
  }

  function getCraftStats() {
    let meshCount = 0;
    let lightCount = 0;
    let warmPointLights = 0;
    group.traverse((o) => {
      if (o.isMesh) meshCount += 1;
      if (o.isLight) {
        lightCount += 1;
        if (o.isPointLight) warmPointLights += 1;
      }
    });
    return {
      roomDimensionsM: { width: roomW, depth: roomD, height: roomH },
      bedDimensionsM: { width: B.frameWidthM, length: B.frameLengthM, mattressTopH: B.mattressTopHeightM },
      deskDimensionsM: { width: T.widthM, depth: T.depthM, height: T.topHeightM },
      chairDimensionsM: { seatH: CH.seatHeightM, cushionH: CH.cushionThicknessM || 0 },
      fireplaceWidthM: C.fireplaceWidthM,
      cabinetDimensionsM: { width: C.shelfWidthM, depth: C.shelfDepthM, height: C.shelfHeightM },
      meshCount,
      lightCount,
      warmPointLights,
      features: {
        layeredFloorPlanks: true,
        wainscotingAndBaseboard: true,
        ceilingRafters: true,
        pleatedCurtainsWithBrassRings: true,
        fireplaceAnimatedEmbersAndMantelClock: true,
        deskLampBooksAndSteamMug: true,
        framedCabinetDoorsWithBrassPulls: true,
        xpbdSoftSurfaces: ["bed_mattress", "bed_pillow", "bed_quilt", "chair_cushion", "cabin_curtain_L", "cabin_curtain_R"],
      },
    };
  }

  return {
    group,
    ceilGroup,
    spots,
    origin: CABIN_INTERIOR_ORIGIN,
    layout: L,
    setBedLoad(on) { bedding.setLoad(on); },
    snapBedLoad(on) { bedding.snapLoad?.(on); },
    setBedBody(points) { bedding.setBody(points); },
    getBedLoad: () => bedding.getLoad(),
    setQuiltVisible(on) {
      const visible = Boolean(on);
      if (bedding.quilt) bedding.quilt.visible = visible;
      if (bedding.quiltProbe) bedding.quiltProbe.visible = visible;
    },
    setChairLoad(on) { chairLoadTarget = on ? 1 : 0; },
    isOnRug,
    getCraftStats,
    setQualityConfig(cfg) {
      if (!cfg) return;
      if (sunIn && sunIn.shadow && cfg.cabinShadowMapSize) {
        sunIn.shadow.mapSize.set(cfg.cabinShadowMapSize, cfg.cabinShadowMapSize);
        if (sunIn.shadow.map) { sunIn.shadow.map.dispose(); sunIn.shadow.map = null; }
      }
      if (hearthLight) {
        hearthLight.castShadow = Boolean(cfg.hearthCastShadow);
        if (hearthLight.shadow && cfg.hearthShadowMapSize) {
          hearthLight.shadow.mapSize.set(cfg.hearthShadowMapSize, cfg.hearthShadowMapSize);
          if (hearthLight.shadow.map) { hearthLight.shadow.map.dispose(); hearthLight.shadow.map = null; }
        }
      }
      if (moteGeo && cfg.particleScale != null) {
        moteGeo.setDrawRange(0, Math.max(4, Math.round(moteCount * cfg.particleScale)));
      }
    },
    supportRoot: group,
    update(elapsed) {
      const dt = Math.min(0.05, Math.max(0.001, elapsed - lastBedElapsed || 0.016));
      lastBedElapsed = elapsed;
      bedding.update(bed, elapsed, dt);
      steamBits.forEach((wisp, i) => {
        const t = (elapsed * 0.45 + i * 0.33) % 1;
        wisp.position.y = tableTopY + 0.09 + t * 0.20;
        wisp.position.x = cupX + Math.sin(elapsed * 1.6 + i) * 0.02;
        wisp.material.opacity = (1 - t) * 0.28;
      });
      const fireWave = Math.sin(elapsed * 7.4) * 0.24 + Math.sin(elapsed * 13.7 + 1.1) * 0.12 + Math.cos(elapsed * 19.3) * 0.06;
      lantern.intensity = 1.65 + Math.sin(elapsed * 4.8) * 0.12;
      hearthLight.intensity = 2.05 + fireWave;
      hearthLight.position.x = Math.sin(elapsed * 9.2) * 0.018;
      hearthLight.position.y = floorTop + 0.38 + Math.cos(elapsed * 11.6) * 0.014;
      hearthFloorGlow.material.opacity = 0.72 + fireWave * 0.22;
      flameOuter.scale.set(0.92 + Math.sin(elapsed * 9.5) * 0.10, 0.90 + Math.sin(elapsed * 12.1) * 0.16, 0.92 + Math.cos(elapsed * 8.4) * 0.10);
      flameInner.scale.set(0.90 + Math.cos(elapsed * 11.2) * 0.10, 0.88 + Math.sin(elapsed * 14.3) * 0.18, 0.90 + Math.sin(elapsed * 10.1) * 0.10);
      softBodyManager.stepSurface("cabin_curtain_L", dt, elapsed, true);
      softBodyManager.stepSurface("cabin_curtain_R", dt, elapsed + 0.9, true);
      if (chairCushionGrid) {
        chairLoad += (chairLoadTarget - chairLoad) * Math.min(1, dt * 8);
        chairCushionGrid.setColliders(
          chairLoad > 0.01 ? [{ x: 0, y: 0, z: 0.01, rx: 0.14, rz: 0.14, depth: 0.018 }] : [],
          chairLoad
        );
        softBodyManager.stepSurface("chair_cushion", dt, elapsed, true);
      }
      emberMat.emissiveIntensity = 0.92 + Math.sin(elapsed * 6.2) * 0.20 + Math.cos(elapsed * 11.4) * 0.10;
      sunShaftMat.opacity = 0.28 + Math.sin(elapsed * 0.55) * 0.032;
      floorSunPatch.material.opacity = 0.68 + Math.sin(elapsed * 0.55) * 0.06;
      const arr = moteGeo.attributes.position;
      for (let i = 0; i < moteCount; i++) {
        arr.setX(i, moteBaseX[i] + Math.sin(elapsed * 0.45 + i * 1.3) * 0.045);
        arr.setY(i, 0.36 + ((elapsed * 0.055 + i * 0.17) % 1.25));
        arr.setZ(i, moteBaseZ[i] + Math.cos(elapsed * 0.38 + i * 0.9) * 0.035);
      }
      arr.needsUpdate = true;
    },
  };
}
