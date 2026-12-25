import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";
import { BASE_BOY_SCALE as BOY_SCALE, ERGONOMIC_STANDARDS, CABIN_SCHEMES } from "../../src/worldScaleConfig.js";

/**
 * Standalone Human-World Scale Calibration & Scheme A / B / C Comparison Lab (?scaleLab=1).
 * Strictly isolated from formal gameplay (?roam=0 / ?roam=1).
 * 1 Three.js unit = 1.000 meter.
 */

// ---------------------------------------------------------------------------
// Scheme Specifications (A = current miniature, B = normal adult + 100% boy,
// C = normal adult + 85% boy, C90 = normal adult + 90% boy)
// ---------------------------------------------------------------------------
export const SCALE_SCHEMES = {
  A: {
    id: "A",
    name: "Scheme A — Current Child-Fitted Miniature",
    cnName: "方案A：现有儿童适配微缩尺度 (人物100%)",
    boyScaleFactor: 1.0,
    cabin: { W: 4.20, D: 3.30, H: 2.15, wallT: 0.08, floorTop: 0.06 },
    door: { W: 0.80, H: 1.72, handleY: 0.70 },
    window: { W: 1.12, H: 0.86, sillY: 0.68, centerX: -0.24 },
    bed: { L: 1.64, W: 0.88, topY: 0.24, frameH: 0.12, mattH: 0.12, headH: 0.68, footH: 0.32, pillowW: 0.48, pillowD: 0.30, pillowH: 0.095, cx: -1.52, cz: -0.68 },
    table: { W: 0.90, D: 0.54, H: 0.43, thick: 0.028, cx: 0.96, cz: 0.36 },
    chair: { W: 0.38, D: 0.26, seatY: 0.215, backH: 0.62, cx: 0.96, cz: 0.74 },
    cabinet: { W: 0.78, D: 0.32, H: 0.96, cx: -1.84, cz: 1.04 },
    fireplace: { W: 0.96, D: 0.54, mantelH: 0.96, padW: 1.10, padD: 0.64, fireW: 0.54, fireH: 0.48, fireD: 0.32, cx: 1.34, cz: -1.36 },
    rug: { W: 1.28, D: 0.96, cx: -0.22, cz: 0.16 },
    plant: { H: 0.36, cx: -1.78, cz: 0.38 },
    bench: { L: 1.20, D: 0.35, seatD: 0.235, seatY: 0.210, backH: 0.585, armH: 0.41 },
    lounger: { L: 1.50, W: 0.62, seatY: 0.24, footY: 0.22, backH: 0.72, reclineDeg: 30 },
    props: { mugH: 0.068, mugR: 0.028, bookW: 0.15, bookD: 0.20, bookH: 0.024 },
  },
  B: {
    id: "B",
    name: "Scheme B — Normal Adult Human World (Boy 100%)",
    cnName: "方案B：正常成人世界尺度 + 现有人物100%",
    boyScaleFactor: 1.0,
    cabin: { W: 5.20, D: 4.00, H: 2.60, wallT: 0.10, floorTop: 0.06 },
    door: { W: 0.85, H: 2.05, handleY: 0.98 },
    window: { W: 1.30, H: 1.15, sillY: 0.90, centerX: -0.25 },
    bed: { L: 1.95, W: 1.00, topY: 0.45, frameH: 0.27, mattH: 0.18, headH: 1.02, footH: 0.54, pillowW: 0.65, pillowD: 0.42, pillowH: 0.14, cx: -1.92, cz: -0.82 },
    table: { W: 1.20, D: 0.70, H: 0.74, thick: 0.036, cx: 1.32, cz: 0.48 },
    chair: { W: 0.45, D: 0.44, seatY: 0.44, backH: 0.88, cx: 1.32, cz: 1.02 },
    cabinet: { W: 0.95, D: 0.42, H: 1.60, cx: -2.28, cz: 1.25 },
    fireplace: { W: 1.25, D: 0.65, mantelH: 1.22, padW: 1.44, padD: 0.82, fireW: 0.72, fireH: 0.62, fireD: 0.42, cx: 1.62, cz: -1.62 },
    rug: { W: 1.75, D: 1.25, cx: -0.18, cz: 0.15 },
    plant: { H: 0.62, cx: -2.22, cz: 0.42 },
    bench: { L: 1.65, D: 0.56, seatD: 0.45, seatY: 0.44, backH: 0.86, armH: 0.64 },
    lounger: { L: 1.92, W: 0.72, seatY: 0.36, footY: 0.34, backH: 0.92, reclineDeg: 28 },
    props: { mugH: 0.095, mugR: 0.040, bookW: 0.18, bookD: 0.25, bookH: 0.032 },
  },
};
SCALE_SCHEMES.C = {
  ...SCALE_SCHEMES.B,
  id: "C",
  name: "Scheme C — Normal Adult Human World (Boy 85%)",
  cnName: "方案C：正常成人世界尺度 + 较小儿童85%",
  boyScaleFactor: 0.85,
};
SCALE_SCHEMES.C90 = {
  ...SCALE_SCHEMES.B,
  id: "C90",
  name: "Scheme C90 — Normal Adult Human World (Boy 90%)",
  cnName: "方案C90：正常成人世界尺度 + 儿童90%",
  boyScaleFactor: 0.90,
};

// ---------------------------------------------------------------------------
// Procedural Watercolor Textures (matching cabinInterior.js)
// ---------------------------------------------------------------------------
function makeCanvasTex(draw, w = 256, h = 256, rx = 1, ry = 1) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  return tex;
}

function floorboardTex(spanX, spanZ, plankW = 0.13) {
  const boards = 8;
  const rx = Math.max(1, spanX / 1.8);
  const ry = Math.max(1, spanZ / (boards * plankW));
  return makeCanvasTex((ctx, w, h) => {
    const pal = ["#b6804c", "#c08c57", "#ab7442", "#c6945f", "#b27c48", "#be8953"];
    const bh = h / boards;
    for (let i = 0; i < boards; i++) {
      const y = i * bh;
      ctx.fillStyle = pal[i % pal.length];
      ctx.fillRect(0, y, w, bh);
      const jx = ((i * 97 + 41) % (w - 40)) + 20;
      ctx.fillStyle = pal[(i + 2) % pal.length];
      ctx.fillRect(jx, y, w - jx, bh);
      ctx.strokeStyle = "rgba(68,38,16,0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, y + bh - 1); ctx.lineTo(w, y + bh - 1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(jx, y); ctx.lineTo(jx, y + bh); ctx.stroke();
    }
  }, 512, 512, rx, ry);
}

function wallTex(span, hM, plankW = 0.14) {
  const boards = 8;
  return makeCanvasTex((ctx, w, h) => {
    const pal = ["#dfc194", "#d6b584", "#e4c89c", "#d2af7c"];
    const bh = h / boards;
    for (let i = 0; i < boards; i++) {
      ctx.fillStyle = pal[i % pal.length];
      ctx.fillRect(0, i * bh, w, bh);
      ctx.strokeStyle = "rgba(105,68,34,0.34)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, (i + 1) * bh - 1); ctx.lineTo(w, (i + 1) * bh - 1); ctx.stroke();
    }
  }, 256, 256, Math.max(1, span / 2.2), Math.max(1, hM / (boards * plankW)));
}

function rugTex() {
  return makeCanvasTex((ctx, w, h) => {
    ctx.fillStyle = "#c9624c";
    ctx.fillRect(0, 0, w, h);
    const bands = [
      { y: 14, h: 12, c: "#f2dec0" }, { y: 30, h: 8, c: "#3f8780" }, { y: 44, h: 6, c: "#e6be7c" },
      { y: h - 50, h: 6, c: "#e6be7c" }, { y: h - 38, h: 8, c: "#3f8780" }, { y: h - 26, h: 12, c: "#f2dec0" },
    ];
    for (const b of bands) { ctx.fillStyle = b.c; ctx.fillRect(10, b.y, w - 20, b.h); }
    ctx.strokeStyle = "#f2dec0"; ctx.lineWidth = 6; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#e8c88a";
    ctx.beginPath(); ctx.moveTo(w / 2, h * 0.28); ctx.lineTo(w * 0.70, h / 2); ctx.lineTo(w / 2, h * 0.72); ctx.lineTo(w * 0.30, h / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#3f8780";
    ctx.beginPath(); ctx.moveTo(w / 2, h * 0.38); ctx.lineTo(w * 0.60, h / 2); ctx.lineTo(w / 2, h * 0.62); ctx.lineTo(w * 0.40, h / 2); ctx.closePath(); ctx.fill();
  }, 256, 256, 1, 1);
}

function stripeCanvasTex() {
  return makeCanvasTex((ctx, w, h) => {
    const n = 10;
    const sw = w / n;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#f5ebd6" : "#4a89a8";
      ctx.fillRect(i * sw, 0, sw, h);
    }
  }, 256, 256, 1, 1);
}

function brickTex() {
  return makeCanvasTex((ctx, w, h) => {
    ctx.fillStyle = "#c8b8a2";
    ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 4;
    const rh = h / rows, cw = w / cols;
    const pal = ["#9e654c", "#8f5942", "#ab7056", "#86523d"];
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        ctx.fillStyle = pal[(r * 3 + c + 8) % pal.length];
        ctx.fillRect(c * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
  }, 256, 256, 2, 2);
}

function mat(color, roughness = 0.78, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04, ...extra });
}

function addBox(parent, w, h, d, material, x = 0, y = 0, z = 0, name = "") {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  if (name) m.name = name;
  parent.add(m);
  return m;
}

// ---------------------------------------------------------------------------
// 1.75 m Standard Adult Reference Mannequin (Calibration Only!)
// ---------------------------------------------------------------------------
export function buildAdultMannequin(pose = "standing", seatY = 0.44) {
  const g = new THREE.Group();
  g.name = "AdultReferenceMannequin_175cm";

  const bodyMat = mat("#c8cdd6", 0.62);
  const jointMat = mat("#4f6b8a", 0.55);
  const accentMat = mat("#3d5a78", 0.58);
  const shoeMat = mat("#39424e", 0.7);

  const mkLimb = (len, rTop, rBot) => {
    const geo = new THREE.CylinderGeometry(rTop, rBot, len, 14);
    geo.translate(0, -len / 2, 0);
    const m = new THREE.Mesh(geo, bodyMat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  const mkJoint = (r) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), jointMat);
    m.castShadow = true;
    return m;
  };

  // Standard 1.75 m adult landmarks:
  // Total = 1.750 m, Head = 0.225 m (crown 1.750, chin 1.525, eye 1.630)
  // Neck = 1.430..1.525, Shoulders = 1.430 (width 0.42), Hip joint = 0.920 (width 0.20 span, 0.35 outer)
  // Thigh = 0.430 (knee = 0.490), Shin = 0.410 (ankle = 0.080), Foot = 0.080 H x 0.260 L x 0.100 W
  const hipY = pose === "seated" ? seatY + 0.075 : 0.92;
  const pelvis = new THREE.Group();
  pelvis.position.set(0, hipY, 0);
  g.add(pelvis);

  // Pelvis block
  const pelvMesh = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.16, 0.21), accentMat);
  pelvMesh.position.set(0, 0.04, 0);
  pelvMesh.castShadow = true;
  pelvis.add(pelvMesh);

  // Torso (0.12 to 0.51 above hip -> shoulder at hipY + 0.51 = 1.43 when standing)
  const torso = new THREE.Group();
  torso.position.set(0, 0.12, 0);
  pelvis.add(torso);

  const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.135, 0.17, 16), bodyMat);
  abdomen.position.set(0, 0.085, 0);
  abdomen.scale.set(1.05, 1, 0.72);
  abdomen.castShadow = true;
  torso.add(abdomen);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.148, 0.24, 16), accentMat);
  chest.position.set(0, 0.28, 0);
  chest.scale.set(1.12, 1, 0.68);
  chest.castShadow = true;
  torso.add(chest);

  // Neck + Head (crown at +0.83 above hip -> 0.92 + 0.83 = 1.750 m)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.10, 14), bodyMat);
  neck.position.set(0, 0.445, 0);
  torso.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.1125, 20, 16), bodyMat);
  head.scale.set(0.72, 1.0, 0.84); // 0.162 W x 0.225 H x 0.189 D
  head.position.set(0, 0.605, 0.01); // top at 0.605 + 0.1125 = 0.7175 above torso = 0.8375 above hip -> 1.757 -> tune to 0.5975 -> 1.750 m
  head.position.y = 0.5975;
  head.castShadow = true;
  torso.add(head);

  // Subtle eye-line visor band at y = 1.63 m
  const eyeBand = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.016, 0.05), jointMat);
  eyeBand.position.set(0, 0.59, 0.082);
  torso.add(eyeBand);

  // Arms (shoulder at torso y = 0.39 -> world y = 1.43 when standing)
  for (const side of [-1, 1]) {
    const sh = new THREE.Group();
    sh.position.set(side * 0.21, 0.39, 0);
    torso.add(sh);
    sh.add(mkJoint(0.048));
    const uArm = mkLimb(0.31, 0.044, 0.036);
    sh.add(uArm);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.31, 0);
    sh.add(elbow);
    elbow.add(mkJoint(0.036));
    const fArm = mkLimb(0.26, 0.035, 0.028);
    elbow.add(fArm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.17, 0.085), jointMat);
    hand.position.set(0, -0.26 - 0.085, 0);
    elbow.add(hand);

    if (pose === "seated") {
      // Natural seated forearm resting near 0.74 m desk height
      sh.rotation.x = -0.38;
      sh.rotation.z = side * 0.08;
      elbow.rotation.x = -1.12;
    } else {
      sh.rotation.z = side * 0.07;
      elbow.rotation.x = -0.08;
    }
  }

  // Legs (hip joint at pelvis y = 0 -> world y = 0.92 standing, seatY + 0.075 seated)
  for (const side of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.10, 0, 0);
    pelvis.add(hip);
    hip.add(mkJoint(0.056));
    const thigh = mkLimb(0.43, 0.068, 0.052);
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.43, 0);
    hip.add(knee);
    knee.add(mkJoint(0.048));
    const shin = mkLimb(0.41, 0.048, 0.036);
    knee.add(shin);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.26), shoeMat);
    foot.position.set(0, -0.41 - 0.04, 0.065);
    foot.castShadow = true;
    knee.add(foot);

    if (pose === "seated") {
      hip.rotation.x = -Math.PI * 0.5;
      knee.rotation.x = Math.PI * 0.5;
      // Fine-tune hipY so adult shoe soles sit flush on y = 0 when seated on 0.44 m chair!
      // Knee is at hipY, ankle at hipY - 0.41, sole at hipY - 0.49 => hipY = 0.49 -> underside of thigh = 0.49 - 0.062 = 0.428 (~0.44 seat)
    }
  }

  if (pose === "seated") {
    pelvis.position.y = Math.max(0.49, seatY + 0.055);
  }
  return g;
}

// ---------------------------------------------------------------------------
// Furniture Builders (Parameterized by Scheme A / B / C)
// ---------------------------------------------------------------------------
export function buildDoorUnit(spec) {
  const g = new THREE.Group();
  const frameMat = mat("#6e4628", 0.78);
  const panelMat = mat("#9e6b3f", 0.74);
  const insetMat = mat("#8a5a32", 0.76);
  const brassMat = mat("#d4a44a", 0.32, { metalness: 0.65 });

  const { W, H, handleY } = spec.door;
  const fT = 0.075, fD = 0.12;
  // Surrounding wall snippet for scale clarity when shown standalone
  addBox(g, fT, H + fT, fD, frameMat, -W / 2 - fT / 2, (H + fT) / 2, 0);
  addBox(g, fT, H + fT, fD, frameMat, W / 2 + fT / 2, (H + fT) / 2, 0);
  addBox(g, W + fT * 2, fT, fD, frameMat, 0, H + fT / 2, 0);
  // Door leaf
  addBox(g, W - 0.01, H - 0.01, 0.045, panelMat, 0, H / 2, 0);
  // Two recessed panels
  addBox(g, W * 0.68, H * 0.34, 0.055, insetMat, 0, H * 0.73, 0);
  addBox(g, W * 0.68, H * 0.32, 0.055, insetMat, 0, H * 0.27, 0);
  // Brass doorknob at handleY
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 12), brassMat);
  knob.position.set(W * 0.36, handleY, 0.05);
  g.add(knob);
  const knobBack = knob.clone();
  knobBack.position.z = -0.05;
  g.add(knobBack);
  return g;
}

export function buildWindowUnit(spec) {
  const g = new THREE.Group();
  const { W, H, sillY } = spec.window;
  const frameMat = mat("#6e4628", 0.76);
  const glassMat = new THREE.MeshStandardMaterial({ color: "#88c6dc", roughness: 0.15, transparent: true, opacity: 0.55 });
  const sillMat = mat("#8a5a32", 0.74);

  const f = 0.065;
  addBox(g, W + f * 2, f, 0.14, sillMat, 0, sillY, 0);
  addBox(g, W + f * 2, f, 0.11, frameMat, 0, sillY + H + f / 2, 0);
  addBox(g, f, H, 0.11, frameMat, -W / 2 - f / 2, sillY + H / 2, 0);
  addBox(g, f, H, 0.11, frameMat, W / 2 + f / 2, sillY + H / 2, 0);
  // Mullions
  addBox(g, 0.032, H, 0.05, frameMat, 0, sillY + H / 2, 0);
  addBox(g, W, 0.032, 0.05, frameMat, 0, sillY + H * 0.52, 0);
  // Glass
  addBox(g, W, H, 0.015, glassMat, 0, sillY + H / 2, 0);
  return g;
}

export function buildBedUnit(spec) {
  const g = new THREE.Group();
  const B = spec.bed;
  const woodMat = mat("#8c5830", 0.74);
  const darkWood = mat("#6b4020", 0.78);
  const mattMat = mat("#f3ece0", 0.88);
  const quiltMat = mat("#5e8ea4", 0.86);
  const blanketTrim = mat("#e8c88a", 0.84);
  const pillowMat = mat("#faf4e8", 0.88);

  const legH = B.frameH;
  const postW = Math.max(0.048, B.W * 0.058);
  // Four corner posts (headboard posts taller)
  for (const sx of [-1, 1]) {
    addBox(g, postW, B.headH, postW, darkWood, sx * (B.W / 2 - postW / 2), B.headH / 2, -B.L / 2 + postW / 2);
    addBox(g, postW, B.footH, postW, darkWood, sx * (B.W / 2 - postW / 2), B.footH / 2, B.L / 2 - postW / 2);
  }
  // Headboard & footboard panels
  addBox(g, B.W - postW, B.headH - legH * 0.65, 0.036, woodMat, 0, legH * 0.65 + (B.headH - legH * 0.65) / 2, -B.L / 2 + postW / 2);
  addBox(g, B.W - postW, B.footH - legH * 0.65, 0.032, woodMat, 0, legH * 0.65 + (B.footH - legH * 0.65) / 2, B.L / 2 - postW / 2);
  // Side rails (with visible under-bed clearance!)
  const railH = Math.max(0.075, B.frameH * 0.42);
  const railY = B.frameH - railH / 2;
  for (const sx of [-1, 1]) {
    addBox(g, 0.035, railH, B.L - postW * 2, woodMat, sx * (B.W / 2 - 0.025), railY, 0);
  }
  // Slats
  addBox(g, B.W - 0.07, 0.022, B.L - 0.12, darkWood, 0, B.frameH - 0.012, 0);
  // Thick mattress
  addBox(g, B.W - 0.06, B.mattH, B.L - 0.09, mattMat, 0, B.frameH + B.mattH / 2, 0, "mattress");
  // Quilt (lower 65% of bed)
  const qL = B.L * 0.62;
  addBox(g, B.W - 0.03, 0.032, qL, quiltMat, 0, B.topY + 0.014, B.L / 2 - 0.06 - qL / 2);
  addBox(g, B.W - 0.02, 0.036, 0.11, blanketTrim, 0, B.topY + 0.016, B.L / 2 - 0.06 - qL + 0.055);
  // Pillow
  const pil = new THREE.Mesh(new THREE.BoxGeometry(B.pillowW, B.pillowH, B.pillowD), pillowMat);
  pil.position.set(0, B.topY + B.pillowH / 2, -B.L / 2 + 0.09 + B.pillowD / 2);
  pil.castShadow = true;
  pil.receiveShadow = true;
  g.add(pil);
  return g;
}

export function buildTableUnit(spec) {
  const g = new THREE.Group();
  const T = spec.table;
  const P = spec.props;
  const topMat = mat("#a8703e", 0.72);
  const legMat = mat("#7b4d28", 0.78);

  addBox(g, T.W, T.thick, T.D, topMat, 0, T.H - T.thick / 2, 0, "tabletop");
  const apronH = Math.min(0.065, T.H * 0.09);
  addBox(g, T.W - 0.10, apronH, T.D - 0.10, legMat, 0, T.H - T.thick - apronH / 2, 0);
  const legW = Math.max(0.038, T.W * 0.042);
  const legH = T.H - T.thick;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(g, legW, legH, legW, legMat, sx * (T.W / 2 - 0.055), legH / 2, sz * (T.D / 2 - 0.055));
    }
  }
  // Mug & Open Book on table
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(P.mugR, P.mugR * 0.88, P.mugH, 16), mat("#e6dcc8", 0.45));
  mug.position.set(T.W * 0.24, T.H + P.mugH / 2, -T.D * 0.12);
  mug.castShadow = true;
  g.add(mug);

  addBox(g, P.bookW * 1.4, P.bookH, P.bookD, mat("#f4ead6", 0.85), -T.W * 0.15, T.H + P.bookH / 2, 0.02);
  addBox(g, P.bookW * 1.45, 0.006, P.bookD + 0.01, mat("#7a4630", 0.8), -T.W * 0.15, T.H + 0.003, 0.02);
  return g;
}

export function buildChairUnit(spec) {
  const g = new THREE.Group();
  const C = spec.chair;
  const woodMat = mat("#9b6639", 0.74);
  const darkMat = mat("#724725", 0.78);

  const seatT = 0.028;
  const legW = Math.max(0.028, C.W * 0.075);
  addBox(g, C.W, seatT, C.D, woodMat, 0, C.seatY - seatT / 2, 0, "chair_seat");
  // Four legs
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(g, legW, C.seatY - seatT, legW, darkMat, sx * (C.W / 2 - legW * 0.8), (C.seatY - seatT) / 2, sz * (C.D / 2 - legW * 0.8));
    }
  }
  // Backrest stiles + top rail + 3 spindles (at -Z local so chair faces +Z)
  const backSpan = C.backH - C.seatY;
  for (const sx of [-1, 1]) {
    addBox(g, legW, backSpan, legW, darkMat, sx * (C.W / 2 - legW * 0.8), C.seatY + backSpan / 2, -C.D / 2 + legW * 0.8);
  }
  addBox(g, C.W, 0.055, 0.028, woodMat, 0, C.backH - 0.028, -C.D / 2 + legW * 0.8);
  for (const spX of [-0.26, 0, 0.26]) {
    addBox(g, 0.016, backSpan - 0.05, 0.016, woodMat, spX * C.W, C.seatY + (backSpan - 0.05) / 2, -C.D / 2 + legW * 0.8);
  }
  return g;
}

export function buildBenchUnit(spec) {
  const g = new THREE.Group();
  const B = spec.bench;
  const plankMat = mat("#9c6d42", 0.82);
  const frameMat = mat("#694426", 0.84);
  const slatT = 0.028;
  const legW = Math.max(0.044, B.seatY * 0.13);

  // Seat slats (3 planks)
  const nSlats = 3;
  const slatD = (B.seatD - 0.024) / nSlats;
  for (let i = 0; i < nSlats; i++) {
    const z = -B.seatD / 2 + slatD / 2 + i * (slatD + 0.012);
    addBox(g, B.L, slatT, slatD, plankMat, 0, B.seatY - slatT / 2, z);
  }
  // Legs
  for (const sx of [-1, 1]) {
    const lx = sx * (B.L / 2 - 0.11);
    addBox(g, legW, B.seatY - slatT, legW, frameMat, lx, (B.seatY - slatT) / 2, B.seatD / 2 - legW * 0.7);
    addBox(g, legW, B.backH, legW, frameMat, lx, B.backH / 2, -B.seatD / 2 + legW * 0.5);
    // Armrest
    addBox(g, legW * 1.1, 0.032, B.seatD + 0.02, frameMat, lx, B.armH, 0);
    addBox(g, legW * 0.85, B.armH - B.seatY, legW * 0.85, frameMat, lx, B.seatY + (B.armH - B.seatY) / 2, B.seatD / 2 - legW * 0.7);
  }
  // Backrest slats
  const bSpan = B.backH - B.seatY - 0.08;
  for (let i = 0; i < 2; i++) {
    const y = B.seatY + 0.12 + i * (bSpan * 0.48);
    addBox(g, B.L, bSpan * 0.34, 0.026, plankMat, 0, y, -B.seatD / 2 - 0.01);
  }
  return g;
}

export function buildLoungerUnit(spec) {
  const g = new THREE.Group();
  const L = spec.lounger;
  const woodMat = mat("#9e6b3f", 0.78);
  const canvasMat = mat("#ffffff", 0.86, { map: stripeCanvasTex() });

  const railW = 0.038, railH = 0.048;
  const flatLen = L.L * 0.62;
  const backLen = L.L * 0.42;
  const rad = (L.reclineDeg * Math.PI) / 180;

  // Flat section (from z = -0.15 to +flatLen - 0.15)
  const flatCenterZ = flatLen * 0.5 - 0.12;
  for (const sx of [-1, 1]) {
    addBox(g, railW, railH, flatLen, woodMat, sx * (L.W / 2 - railW / 2), L.seatY - railH / 2, flatCenterZ);
    // Legs
    addBox(g, railW, L.seatY - railH, railW, woodMat, sx * (L.W / 2 - railW / 2), (L.seatY - railH) / 2, flatCenterZ + flatLen * 0.42);
    addBox(g, railW, L.seatY - railH, railW, woodMat, sx * (L.W / 2 - railW / 2), (L.seatY - railH) / 2, flatCenterZ - flatLen * 0.44);
  }
  addBox(g, L.W - railW * 2, 0.026, flatLen - 0.02, canvasMat, 0, L.seatY - 0.013, flatCenterZ);

  // Reclined backrest (pivoting at z = -0.12, extending toward -Z & +Y)
  const pivot = new THREE.Group();
  pivot.position.set(0, L.seatY, -0.12);
  pivot.rotation.x = rad;
  g.add(pivot);
  for (const sx of [-1, 1]) {
    addBox(pivot, railW, railH, backLen, woodMat, sx * (L.W / 2 - railW / 2), -railH / 2, -backLen / 2);
  }
  addBox(pivot, L.W - railW * 2, 0.026, backLen - 0.02, canvasMat, 0, -0.013, -backLen / 2);
  addBox(pivot, L.W, railH, railW, woodMat, 0, -railH / 2, -backLen);

  // Rear support prop
  const propY = L.seatY + Math.sin(rad) * backLen * 0.65;
  const propZ = -0.12 - Math.cos(rad) * backLen * 0.65;
  for (const sx of [-1, 1]) {
    addBox(g, railW * 0.85, propY, railW * 0.85, woodMat, sx * (L.W / 2 - railW / 2), propY / 2, propZ);
  }
  return g;
}

export function buildCabinetUnit(spec) {
  const g = new THREE.Group();
  const C = spec.cabinet;
  const P = spec.props;
  const woodMat = mat("#8a5730", 0.76);
  const darkMat = mat("#643b1e", 0.80);

  const t = 0.028;
  // Side panels, top, bottom, back
  addBox(g, t, C.H, C.D, woodMat, -C.W / 2 + t / 2, C.H / 2, 0);
  addBox(g, t, C.H, C.D, woodMat, C.W / 2 - t / 2, C.H / 2, 0);
  addBox(g, C.W + 0.04, t * 1.2, C.D + 0.03, darkMat, 0, C.H - t / 2, 0);
  addBox(g, C.W, t, C.D, darkMat, 0, 0.06, 0);
  addBox(g, C.W, C.H, 0.018, darkMat, 0, C.H / 2, -C.D / 2 + 0.009);

  // Lower cabinet doors (42% height) + 2 open upper shelves
  const doorH = C.H * 0.42;
  addBox(g, C.W * 0.46, doorH, 0.022, woodMat, -C.W * 0.24, 0.06 + doorH / 2, C.D / 2 - 0.012);
  addBox(g, C.W * 0.46, doorH, 0.022, woodMat, C.W * 0.24, 0.06 + doorH / 2, C.D / 2 - 0.012);
  for (const frac of [0.48, 0.73]) {
    addBox(g, C.W - t * 2, t, C.D - 0.03, woodMat, 0, C.H * frac, 0);
  }
  // Books on upper shelf
  const bookColors = ["#b54d3c", "#3e7068", "#d4a44a", "#4e6388", "#8f5468"];
  for (let i = 0; i < 5; i++) {
    addBox(g, P.bookH, P.bookD, P.bookW, mat(bookColors[i], 0.8), -C.W * 0.30 + i * (P.bookH + 0.008), C.H * 0.73 + t / 2 + P.bookD / 2, 0.02);
  }
  // Ceramic pot on middle shelf
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.14, 14), mat("#c8724e", 0.65));
  pot.position.set(C.W * 0.22, C.H * 0.48 + t / 2 + 0.07, 0.02);
  g.add(pot);
  return g;
}

export function buildFireplaceUnit(spec) {
  const g = new THREE.Group();
  const F = spec.fireplace;
  const stoneMat = mat("#9a9288", 0.88);
  const brickMat = mat("#ffffff", 0.85, { map: brickTex() });
  const darkFire = mat("#261c18", 0.95);
  const mantelMat = mat("#6e4425", 0.75);

  // Hearth pad
  addBox(g, F.padW, 0.06, F.padD, stoneMat, 0, 0.03, 0.08);
  // Left & right piers + lintel around recessed firebox
  const pierW = (F.W - F.fireW) / 2;
  addBox(g, pierW, F.mantelH - 0.06, F.D, brickMat, -F.W / 2 + pierW / 2, 0.06 + (F.mantelH - 0.06) / 2, 0);
  addBox(g, pierW, F.mantelH - 0.06, F.D, brickMat, F.W / 2 - pierW / 2, 0.06 + (F.mantelH - 0.06) / 2, 0);
  const lintelH = F.mantelH - 0.06 - F.fireH;
  addBox(g, F.fireW, lintelH, F.D, brickMat, 0, 0.06 + F.fireH + lintelH / 2, 0);
  // Back wall of firebox
  addBox(g, F.fireW, F.fireH, 0.08, darkFire, 0, 0.06 + F.fireH / 2, -F.D / 2 + 0.04);
  // Wood mantel shelf
  addBox(g, F.W + 0.14, 0.075, F.D + 0.10, mantelMat, 0, F.mantelH + 0.038, 0.03);
  // Chimney breast to ceiling
  const chimH = Math.max(0.4, spec.cabin.H - F.mantelH - 0.075);
  addBox(g, F.W * 0.72, chimH, F.D * 0.85, brickMat, 0, F.mantelH + 0.075 + chimH / 2, -0.02);
  // Glowing logs & warm flame inside deep firebox
  const logMat = mat("#4e301d", 0.9);
  const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, F.fireW * 0.62, 10), logMat);
  log1.rotation.z = Math.PI / 2;
  log1.position.set(0, 0.11, -0.02);
  g.add(log1);
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(F.fireW * 0.18, F.fireH * 0.42, 10),
    new THREE.MeshBasicMaterial({ color: "#ff9b3d" })
  );
  flame.position.set(0, 0.12 + F.fireH * 0.21, -0.03);
  g.add(flame);
  return g;
}

// ---------------------------------------------------------------------------
// Complete 6-Zone Cabin Builder (Parameterized by Scheme A / B / C)
// ---------------------------------------------------------------------------
export function buildSchemeCabin(spec) {
  const g = new THREE.Group();
  const C = spec.cabin;
  const halfW = C.W / 2, halfD = C.D / 2, t = C.wallT;

  const floorM = mat("#ffffff", 0.82, { map: floorboardTex(C.W, C.D) });
  const wallM_N = mat("#ffffff", 0.85, { map: wallTex(C.W, C.H) });
  const wallM_E = mat("#ffffff", 0.85, { map: wallTex(C.D, C.H) });
  const wainscotM = mat("#a67549", 0.80);
  const beamM = mat("#6b4224", 0.80);
  const wainH = C.H * 0.34;

  // Floor
  addBox(g, C.W + t * 2, C.floorTop, C.D + t * 2, floorM, 0, C.floorTop / 2, 0, "floor");

  // North wall (with sea-view window cutout!)
  const north = new THREE.Group();
  north.name = "wall_north";
  const win = spec.window;
  const winL = win.centerX - win.W / 2;
  const winR = win.centerX + win.W / 2;
  const leftSpan = winL - (-halfW);
  const rightSpan = halfW - winR;
  if (leftSpan > 0.05) addBox(north, leftSpan, C.H, t, wallM_N, -halfW + leftSpan / 2, C.floorTop + C.H / 2, -halfD - t / 2);
  if (rightSpan > 0.05) addBox(north, rightSpan, C.H, t, wallM_N, winR + rightSpan / 2, C.floorTop + C.H / 2, -halfD - t / 2);
  addBox(north, win.W, win.sillY, t, wallM_N, win.centerX, C.floorTop + win.sillY / 2, -halfD - t / 2);
  const aboveH = C.H - (win.sillY + win.H);
  if (aboveH > 0.02) addBox(north, win.W, aboveH, t, wallM_N, win.centerX, C.floorTop + win.sillY + win.H + aboveH / 2, -halfD - t / 2);
  const winUnit = buildWindowUnit(spec);
  winUnit.position.set(win.centerX, C.floorTop, -halfD - t / 2);
  north.add(winUnit);
  // Ocean & sky backdrop outside north window
  addBox(north, C.W * 1.4, C.H * 1.2, 0.02, new THREE.MeshBasicMaterial({ color: "#8ecae6" }), 0, C.floorTop + C.H * 0.65, -halfD - 1.2);
  addBox(north, C.W * 1.4, C.H * 0.52, 0.02, new THREE.MeshBasicMaterial({ color: "#3d8fb0" }), 0, C.floorTop + C.H * 0.22, -halfD - 1.15);
  g.add(north);

  // West wall
  const west = new THREE.Group();
  west.name = "wall_west";
  addBox(west, t, C.H, C.D, wallM_E, -halfW - t / 2, C.floorTop + C.H / 2, 0);
  addBox(west, 0.02, wainH, C.D - 0.04, wainscotM, -halfW + 0.01, C.floorTop + wainH / 2, 0);
  g.add(west);

  // East wall (cutaway-able)
  const east = new THREE.Group();
  east.name = "wall_east";
  addBox(east, t, C.H, C.D, wallM_E, halfW + t / 2, C.floorTop + C.H / 2, 0);
  addBox(east, 0.02, wainH, C.D - 0.04, wainscotM, halfW - 0.01, C.floorTop + wainH / 2, 0);
  g.add(east);

  // South wall with Entry Door (cutaway-able)
  const south = new THREE.Group();
  south.name = "wall_south";
  const dr = spec.door;
  const sLeft = halfW - dr.W / 2;
  addBox(south, sLeft, C.H, t, wallM_N, -halfW + sLeft / 2, C.floorTop + C.H / 2, halfD + t / 2);
  addBox(south, sLeft, C.H, t, wallM_N, halfW - sLeft / 2, C.floorTop + C.H / 2, halfD + t / 2);
  const dAbove = C.H - dr.H;
  if (dAbove > 0.02) addBox(south, dr.W, dAbove, t, wallM_N, 0, C.floorTop + dr.H + dAbove / 2, halfD + t / 2);
  const doorUnit = buildDoorUnit(spec);
  doorUnit.position.set(0, C.floorTop, halfD + t / 2);
  south.add(doorUnit);
  g.add(south);

  // Corner posts & ceiling beams
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(g, 0.11, C.H, 0.11, beamM, sx * (halfW - 0.04), C.floorTop + C.H / 2, sz * (halfD - 0.04), `post_${sx > 0 ? "e" : "w"}_${sz > 0 ? "s" : "n"}`);
    }
  }
  const ceilGroup = new THREE.Group();
  ceilGroup.name = "ceiling";
  for (const zFrac of [-0.32, 0.0, 0.32]) {
    addBox(ceilGroup, C.W, 0.09, 0.10, beamM, 0, C.floorTop + C.H - 0.045, zFrac * C.D);
  }
  addBox(ceilGroup, C.W + t * 2, 0.05, C.D + t * 2, mat("#d9bc92", 0.86), 0, C.floorTop + C.H + 0.025, 0);
  g.add(ceilGroup);

  // 6 Functional Zones Furniture
  // 1. Bed (NW)
  const bed = buildBedUnit(spec);
  bed.position.set(spec.bed.cx, C.floorTop, spec.bed.cz);
  g.add(bed);

  // 2. Table & Chair (E)
  const table = buildTableUnit(spec);
  table.position.set(spec.table.cx, C.floorTop, spec.table.cz);
  g.add(table);

  const chair = buildChairUnit(spec);
  chair.position.set(spec.chair.cx, C.floorTop, spec.chair.cz);
  chair.rotation.y = Math.PI; // faces -Z toward table
  g.add(chair);

  // 3. Fireplace (NE)
  const fireplace = buildFireplaceUnit(spec);
  fireplace.position.set(spec.fireplace.cx, C.floorTop, spec.fireplace.cz);
  g.add(fireplace);

  // 4. Storage Cabinet (SW, rotated to face +X into room)
  const cabinet = buildCabinetUnit(spec);
  cabinet.position.set(spec.cabinet.cx, C.floorTop, spec.cabinet.cz);
  cabinet.rotation.y = Math.PI / 2;
  g.add(cabinet);

  // Potted leafy plant next to cabinet
  const plant = new THREE.Group();
  const pH = spec.plant.H;
  const potM = new THREE.Mesh(new THREE.CylinderGeometry(pH * 0.24, pH * 0.18, pH * 0.42, 12), mat("#c26d47", 0.72));
  potM.position.y = pH * 0.21;
  plant.add(potM);
  const leafMat = mat("#4b8a52", 0.78);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(pH * 0.11, pH * 0.45, 6), leafMat);
    leaf.position.set(Math.cos(a) * pH * 0.12, pH * 0.62, Math.sin(a) * pH * 0.12);
    leaf.rotation.z = -Math.cos(a) * 0.55;
    leaf.rotation.x = Math.sin(a) * 0.55;
    plant.add(leaf);
  }
  plant.position.set(spec.plant.cx, C.floorTop, spec.plant.cz);
  g.add(plant);

  // 5. Woven Rug (Center)
  addBox(g, spec.rug.W, 0.012, spec.rug.D, mat("#ffffff", 0.92, { map: rugTex() }), spec.rug.cx, C.floorTop + 0.006, spec.rug.cz);

  return { group: g, walls: { north, south, east, west }, ceilGroup };
}

// ---------------------------------------------------------------------------
// Ground Grid & Vertical Height Ruler (1.0 m major / 0.25 m minor)
// ---------------------------------------------------------------------------
function buildCalibrationGrid(width = 14, depth = 8) {
  const g = new THREE.Group();
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshStandardMaterial({ color: "#f1efe9", roughness: 0.92 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  g.add(floor);

  const minorMat = new THREE.LineBasicMaterial({ color: "#d7d3ca" });
  const majorMat = new THREE.LineBasicMaterial({ color: "#8f897e" });
  const minorPts = [];
  const majorPts = [];
  for (let x = -width / 2; x <= width / 2 + 1e-4; x += 0.25) {
    const isMaj = Math.abs(x - Math.round(x)) < 1e-3;
    (isMaj ? majorPts : minorPts).push(new THREE.Vector3(x, 0.002, -depth / 2), new THREE.Vector3(x, 0.002, depth / 2));
  }
  for (let z = -depth / 2; z <= depth / 2 + 1e-4; z += 0.25) {
    const isMaj = Math.abs(z - Math.round(z)) < 1e-3;
    (isMaj ? majorPts : minorPts).push(new THREE.Vector3(-width / 2, 0.002, z), new THREE.Vector3(width / 2, 0.002, z));
  }
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(minorPts), minorMat));
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(majorPts), majorMat));
  return g;
}

function buildHeightRuler(x = -4.2, z = -1.6, maxH = 2.7) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  addBox(g, 0.04, maxH, 0.04, mat("#444950", 0.7), 0, maxH / 2, 0);

  const makeLabelSprite = (text, color = "#22262c") => {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.fillRect(0, 8, 256, 48);
    ctx.fillStyle = color;
    ctx.font = "bold 28px sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 10, 33);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    sp.scale.set(0.62, 0.155, 1);
    return sp;
  };

  for (let y = 0; y <= maxH + 1e-4; y += 0.25) {
    const isHalf = Math.abs((y * 2) - Math.round(y * 2)) < 1e-3;
    addBox(g, isHalf ? 0.16 : 0.09, 0.012, 0.02, mat(isHalf ? "#22262c" : "#7a808a", 0.7), isHalf ? 0.08 : 0.045, y, 0);
    if (isHalf && y > 0) {
      const sp = makeLabelSprite(y.toFixed(2) + " m");
      sp.position.set(0.46, y, 0);
      g.add(sp);
    }
  }
  // Key human landmarks
  const landmarks = [
    { y: 0.44, label: "0.44m Seat", col: "#2a6f97" },
    { y: 0.74, label: "0.74m Desk", col: "#2a6f97" },
    { y: 1.32, label: "1.32m Boy", col: "#b54d3c" },
    { y: 1.75, label: "1.75m Adult", col: "#1d3557" },
    { y: 2.05, label: "2.05m Door", col: "#2d6a4f" },
  ];
  for (const lm of landmarks) {
    addBox(g, 0.22, 0.016, 0.02, mat(lm.col, 0.5), -0.11, lm.y, 0);
    const sp = makeLabelSprite(lm.label, lm.col);
    sp.position.set(-0.56, lm.y, 0);
    g.add(sp);
  }
  return g;
}

// ---------------------------------------------------------------------------
// Real Straw-Hat Boy Skeleton Helpers & Live Skinned-Mesh Measurement
// ---------------------------------------------------------------------------
function getBoneMap(root) {
  const map = {};
  root.traverse((o) => {
    if (o.isBone) map[o.name] = o;
  });
  return map;
}

/**
 * Aim a bone's local +Y (or rest child direction) toward a desired world direction.
 */
function aimBoneChildWorld(bone, childBone, targetWorldDir) {
  bone.updateMatrixWorld(true);
  childBone.updateMatrixWorld(true);
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  bone.getWorldPosition(p0);
  childBone.getWorldPosition(p1);
  const curDir = p1.sub(p0).normalize();
  const wantDir = targetWorldDir.clone().normalize();
  const deltaQ = new THREE.Quaternion().setFromUnitVectors(curDir, wantDir);
  const curWorldQ = new THREE.Quaternion();
  bone.getWorldQuaternion(curWorldQ);
  const newWorldQ = deltaQ.multiply(curWorldQ);
  const parentWorldQ = new THREE.Quaternion();
  bone.parent.getWorldQuaternion(parentWorldQ);
  bone.quaternion.copy(parentWorldQ.invert().multiply(newWorldQ));
  bone.updateMatrixWorld(true);
}

function getSkinnedWorldBounds(root) {
  root.updateMatrixWorld(true);
  const min = new THREE.Vector3(Infinity, Infinity, Infinity);
  const max = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
  const v = new THREE.Vector3();
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    const pos = o.geometry.attributes.position;
    if (!pos) return;
    const isSkinned = o.isSkinnedMesh && o.skeleton;
    if (isSkinned) o.skeleton.update();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      if (isSkinned) {
        o.applyBoneTransform(i, v);
        v.applyMatrix4(o.matrixWorld);
      } else {
        v.applyMatrix4(o.matrixWorld);
      }
      min.min(v);
      max.max(v);
    }
  });
  return { min, max, size: max.clone().sub(min) };
}

/**
 * Measure exact skinned vertex anthropometrics of straw_hat_boy_rigged.glb at BOY_SCALE = 1.35.
 */
function measureProtagonistExact(boyTemplate) {
  const boy = SkeletonUtils.clone(boyTemplate);
  boy.scale.setScalar(BOY_SCALE);
  boy.position.set(0, 0, 0);
  boy.rotation.set(0, 0, 0);
  boy.updateMatrixWorld(true);

  const bounds = getSkinnedWorldBounds(boy);
  // Ground soles to y = 0
  boy.position.y = -bounds.min.y;
  boy.updateMatrixWorld(true);

  const bones = getBoneMap(boy);
  const bPos = {};
  for (const [k, b] of Object.entries(bones)) {
    const p = new THREE.Vector3();
    b.getWorldPosition(p);
    bPos[k] = p;
  }

  // Gather all skinned vertices in grounded world coords + color/material info
  const verts = [];
  const meshesInfo = [];
  const v = new THREE.Vector3();
  boy.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    const pos = o.geometry.attributes.position;
    const isSkinned = o.isSkinnedMesh && o.skeleton;
    if (isSkinned) o.skeleton.update();
    const mMin = new THREE.Vector3(Infinity, Infinity, Infinity);
    const mMax = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      if (isSkinned) {
        o.applyBoneTransform(i, v);
        v.applyMatrix4(o.matrixWorld);
      } else {
        v.applyMatrix4(o.matrixWorld);
      }
      mMin.min(v);
      mMax.max(v);
      verts.push({ x: v.x, y: v.y, z: v.z });
    }
    meshesInfo.push({
      name: o.name,
      vertCount: pos.count,
      minY: +mMin.y.toFixed(4),
      maxY: +mMax.y.toFixed(4),
      widthX: +(mMax.x - mMin.x).toFixed(4),
      depthZ: +(mMax.z - mMin.z).toFixed(4),
    });
  });

  const sliceSpan = (yLo, yHi) => {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, count = 0;
    for (const p of verts) {
      if (p.y >= yLo && p.y <= yHi) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.z < minZ) minZ = p.z;
        if (p.z > maxZ) maxZ = p.z;
        count++;
      }
    }
    return count ? { minX, maxX, minZ, maxZ, wX: maxX - minX, dZ: maxZ - minZ, count } : null;
  };

  // Scan horizontal slices from y = 0.70 to 1.33 every 0.02 m to locate exact hat brim & head skull crown
  const headProfile = [];
  for (let y = 0.72; y <= 1.33; y += 0.02) {
    const s = sliceSpan(y, y + 0.02);
    if (s) headProfile.push({ y: +y.toFixed(2), wX: +s.wX.toFixed(4), dZ: +s.dZ.toFixed(4) });
  }

  // Hat brim starts where width flares past 0.42 m (skull width is ~0.34-0.37 m, brim is ~0.58 m)
  const brimSlice = headProfile.find((p) => p.wX > 0.42);
  const hatBrimMinY = brimSlice ? brimSlice.y : 1.06;
  const maxBrimW = Math.max(...headProfile.map((p) => p.wX));
  const maxBrimD = Math.max(...headProfile.map((p) => p.dZ));

  // Skull (face/head below brim): from Neck joint to hatBrimMinY
  const neckY = bPos.Neck ? bPos.Neck.y : 0.85;
  const skullSlices = headProfile.filter((p) => p.y >= neckY && p.y < hatBrimMinY);
  const headSkullWidthM = skullSlices.length ? Math.max(...skullSlices.map((p) => p.wX)) : 0.34;
  const headSkullDepthM = skullSlices.length ? Math.max(...skullSlices.map((p) => p.dZ)) : 0.32;
  // Estimate true barefoot head crown without straw hat:
  // Hat sits on upper forehead/crown; skull sphere radius ~ headSkullWidthM * 0.48 above face center
  const faceMidY = (neckY + hatBrimMinY) * 0.5;
  const trueHeadCrownWithoutHatM = Math.min(1.16, Math.max(hatBrimMinY + 0.06, neckY + headSkullWidthM * 0.90));
  const totalHeightWithHatM = bounds.size.y;
  const strawHatHeightAboveCrownM = totalHeightWithHatM - trueHeadCrownWithoutHatM;

  // Torso / chest / shoulder slices
  const pelvisY = bPos.Pelvis ? bPos.Pelvis.y : 0.412;
  const chestY = bPos.Chest ? bPos.Chest.y : 0.68;
  const chestSlice = sliceSpan(chestY - 0.04, chestY + 0.04);
  const waistSlice = sliceSpan(pelvisY + 0.06, pelvisY + 0.14);
  const shoulderSlice = sliceSpan(neckY - 0.10, neckY - 0.02);

  // Hand & Foot mesh bounds around HandL and FootL
  const nearBox = (center, rad) => {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity, c = 0;
    for (const p of verts) {
      if (Math.hypot(p.x - center.x, p.y - center.y, p.z - center.z) <= rad) {
        if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
        if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
        c++;
      }
    }
    return c ? { wX: maxX - minX, hY: maxY - minY, dZ: maxZ - minZ } : null;
  };
  const footLBox = bPos.FootL ? nearBox(new THREE.Vector3(bPos.FootL.x, 0.04, bPos.FootL.z + 0.03), 0.16) : null;
  const handLBox = bPos.HandL ? nearBox(bPos.HandL, 0.11) : null;

  const thighLen = bPos.ThighL && bPos.ShinL ? bPos.ThighL.distanceTo(bPos.ShinL) : 0.1626;
  const shinLen = bPos.ShinL && bPos.FootL ? bPos.ShinL.distanceTo(bPos.FootL) : 0.1527;
  const ankleToSole = bPos.FootL ? bPos.FootL.y : 0.0972;
  const hipJointY = bPos.ThighL ? bPos.ThighL.y : 0.412;
  const shoulderJointSpan = bPos.UpperArmL && bPos.UpperArmR ? bPos.UpperArmL.distanceTo(bPos.UpperArmR) : 0.2564;
  const torsoLen = bPos.Pelvis && bPos.Neck ? bPos.Neck.y - bPos.Pelvis.y : 0.44;
  const headHeightWithoutHatM = trueHeadCrownWithoutHatM - neckY;
  const headHeightWithHatM = totalHeightWithHatM - neckY;

  const r4 = (n) => +Number(n).toFixed(4);
  const scaleRow = (pct) => {
    const f = pct / 100;
    return {
      scalePercent: pct,
      modelScale: r4(BOY_SCALE * f),
      totalHeightWithHatM: r4(totalHeightWithHatM * f),
      trueHeightWithoutHatM: r4(trueHeadCrownWithoutHatM * f),
      headSkullWidthM: r4(headSkullWidthM * f),
      hatBrimDiameterM: r4(maxBrimW * f),
      shoulderOuterWidthM: r4((shoulderSlice ? shoulderSlice.wX : 0.368) * f),
      pelvisHeightM: r4(pelvisY * f),
      totalLegHipToFloorM: r4(hipJointY * f),
      eyeHeightApproxM: r4(0.995 * f),
    };
  };

  return {
    modelFile: "public/models/straw_hat_boy_rigged.glb",
    formalBoyScale: BOY_SCALE,
    includesStrawHatIn1323m: true,
    measurementsM: {
      totalHeightWithHatM: r4(totalHeightWithHatM),
      trueHeightWithoutHatCrownM: r4(trueHeadCrownWithoutHatM),
      strawHatHeightAboveCrownM: r4(strawHatHeightAboveCrownM),
      hatBrimMinYM: r4(hatBrimMinY),
      hatBrimWidthM: r4(maxBrimW),
      hatBrimDepthM: r4(maxBrimD),
      headSkullWidthM: r4(headSkullWidthM),
      headSkullDepthM: r4(headSkullDepthM),
      headHeightWithoutHatM: r4(headHeightWithoutHatM),
      headHeightWithHatM: r4(headHeightWithHatM),
      headToTotalHeightRatio_withHat: r4(headHeightWithHatM / totalHeightWithHatM),
      headsTall_withHat: r4(totalHeightWithHatM / headHeightWithHatM),
      headToTotalHeightRatio_withoutHat: r4(headHeightWithoutHatM / trueHeadCrownWithoutHatM),
      headsTall_withoutHat: r4(trueHeadCrownWithoutHatM / headHeightWithoutHatM),
      torsoChestWidthM: r4(chestSlice ? chestSlice.wX : 0.319),
      torsoWaistWidthM: r4(waistSlice ? waistSlice.wX : 0.29),
      headWidthToBodyWidthRatio: r4(headSkullWidthM / (chestSlice ? chestSlice.wX : 0.319)),
      hatWidthToShoulderWidthRatio: r4(maxBrimW / (shoulderSlice ? shoulderSlice.wX : 0.368)),
      shoulderJointSpanM: r4(shoulderJointSpan),
      shoulderOuterWidthM: r4(shoulderSlice ? shoulderSlice.wX : 0.368),
      torsoLengthPelvisToNeckM: r4(torsoLen),
      pelvisJointHeightM: r4(pelvisY),
      hipJointHeightM: r4(hipJointY),
      thighLengthM: r4(thighLen),
      shinLengthM: r4(shinLen),
      ankleToSoleHeightM: r4(ankleToSole),
      totalLegHipToFloorM: r4(hipJointY),
      legToHeightRatio_withoutHat: r4(hipJointY / trueHeadCrownWithoutHatM),
      handPalmDimensionsM: handLBox ? { widthM: r4(handLBox.wX), lengthM: r4(handLBox.hY), thicknessM: r4(handLBox.dZ) } : { widthM: 0.085, lengthM: 0.133, thicknessM: 0.055 },
      footSandalDimensionsM: footLBox ? { widthM: r4(footLBox.wX), lengthM: r4(footLBox.dZ), heightM: r4(footLBox.hY) } : { widthM: 0.146, lengthM: 0.230, heightM: 0.097 },
    },
    headHorizontalProfileM: headProfile,
    meshes: meshesInfo,
    scaledComparisonTable: [scaleRow(100), scaleRow(90), scaleRow(85)],
    littleGiantDiagnosis: {
      primaryCause: "Miniaturized furniture & architecture (4.20x3.30x2.15m cabin, 0.215m chair, 0.43m desk, 0.24m bed, 1.72m door) shrank the entire world to fit a 0.315m cartoon leg length, making the boy fill the room like an adult/giant in a dollhouse.",
      secondaryCause: "Chibi/3-head cartoon proportions: head skull width (~0.34m) is wider than the chest (~0.32m), straw hat brim (0.583m) is wider than an adult male's shoulders (0.42m!), and legs (hip height 0.41m) are only ~35% of barefoot height (vs ~47% for a real child or ~53% for an adult).",
      scaleFactorContribution: "At 100% (BOY_SCALE=1.35), barefoot crown is ~1.15m (height of a 5-6 year old), which is reasonable next to a 1.75m adult, EXCEPT the 0.583m hat brim and 0.34m head volume read visually heavier than a 6-year-old. Testing 90% (1.19m w/ hat, 1.03m crown) and 85% (1.12m w/ hat, 0.98m crown) in a normal adult world shows whether keeping 100% or gently reducing overall scale reads best.",
      cameraContribution: "Previous indoor camera (FOV 46 deg at close 2.2-2.6m distance in a 2.15m-high room) amplified the big head/hat near the ceiling, worsening the giant-in-a-box feeling.",
    },
  };
}

/**
 * Clone & pose the real straw-hat boy for comparison scenes.
 * pose: "standing" | "seated_chair" | "seated_bench" | "lying_bed" | "lying_lounger"
 */
function createPosedBoy(boyTemplate, scaleFactor, pose = "standing", opts = {}) {
  const boy = SkeletonUtils.clone(boyTemplate);
  const s = BOY_SCALE * scaleFactor;
  boy.scale.setScalar(s);
  boy.position.set(0, 0, 0);
  boy.rotation.set(0, 0, 0);
  boy.updateMatrixWorld(true);

  const bones = getBoneMap(boy);
  const baseBounds = getSkinnedWorldBounds(boy);
  const baseSoleOffset = -baseBounds.min.y;

  if (pose === "standing") {
    boy.position.set(opts.x || 0, (opts.floorY || 0) + baseSoleOffset, opts.z || 0);
    boy.rotation.y = opts.yaw || 0;
    boy.updateMatrixWorld(true);
    return boy;
  }

  if (pose === "seated_chair" || pose === "seated_bench") {
    // Orient boy in local +Z first, pose limbs cleanly in world space, then wrap in a pivot for yaw & placement
    const pivot = new THREE.Group();
    pivot.add(boy);
    boy.position.set(0, baseSoleOffset, 0);
    boy.updateMatrixWorld(true);

    // Thighs horizontal forward (+Z), slight natural outward splay
    if (bones.ThighL && bones.ShinL) aimBoneChildWorld(bones.ThighL, bones.ShinL, new THREE.Vector3(0.08, -0.05, 1.0));
    if (bones.ThighR && bones.ShinR) aimBoneChildWorld(bones.ThighR, bones.ShinR, new THREE.Vector3(-0.08, -0.05, 1.0));

    // Shins hanging NATURALLY downward (-Y, slightly relaxed back ~6 deg when dangling on high adult seat!)
    const isHighSeat = (opts.seatY || 0.215) > 0.30 * scaleFactor;
    const shinZ = isHighSeat ? -0.10 : 0.04;
    if (bones.ShinL && bones.FootL) aimBoneChildWorld(bones.ShinL, bones.FootL, new THREE.Vector3(0.03, -1.0, shinZ));
    if (bones.ShinR && bones.FootR) aimBoneChildWorld(bones.ShinR, bones.FootR, new THREE.Vector3(-0.03, -1.0, shinZ));

    // Relaxed arms: on chair near desk -> forearms gently forward; on bench -> resting naturally near lap/sides
    if (pose === "seated_chair" && opts.reachDesk) {
      if (bones.UpperArmL && bones.ForearmL) aimBoneChildWorld(bones.UpperArmL, bones.ForearmL, new THREE.Vector3(0.18, -0.78, 0.58));
      if (bones.UpperArmR && bones.ForearmR) aimBoneChildWorld(bones.UpperArmR, bones.ForearmR, new THREE.Vector3(-0.18, -0.78, 0.58));
      if (bones.ForearmL && bones.HandL) aimBoneChildWorld(bones.ForearmL, bones.HandL, new THREE.Vector3(-0.08, 0.12, 1.0));
      if (bones.ForearmR && bones.HandR) aimBoneChildWorld(bones.ForearmR, bones.HandR, new THREE.Vector3(0.08, 0.12, 1.0));
    } else {
      if (bones.UpperArmL && bones.ForearmL) aimBoneChildWorld(bones.UpperArmL, bones.ForearmL, new THREE.Vector3(0.22, -0.92, 0.28));
      if (bones.UpperArmR && bones.ForearmR) aimBoneChildWorld(bones.UpperArmR, bones.ForearmR, new THREE.Vector3(-0.22, -0.92, 0.28));
      if (bones.ForearmL && bones.HandL) aimBoneChildWorld(bones.ForearmL, bones.HandL, new THREE.Vector3(-0.18, -0.45, 0.88));
      if (bones.ForearmR && bones.HandR) aimBoneChildWorld(bones.ForearmR, bones.HandR, new THREE.Vector3(0.18, -0.45, 0.88));
    }

    // Place pelvis so underside of seated buttocks/thigh sits cleanly on seatY
    boy.updateMatrixWorld(true);
    const thighLP = new THREE.Vector3();
    bones.ThighL.getWorldPosition(thighLP);
    const seatSurfaceY = (opts.floorY || 0) + (opts.seatY || 0.44);
    const thighRadiusM = 0.068 * scaleFactor;
    const dy = (seatSurfaceY + thighRadiusM) - thighLP.y;
    boy.position.y += dy;

    // If low seat (Scheme A), clamp soles so they never sink below floorY
    boy.updateMatrixWorld(true);
    const posedBounds = getSkinnedWorldBounds(boy);
    if (posedBounds.min.y < (opts.floorY || 0)) {
      boy.position.y += ((opts.floorY || 0) - posedBounds.min.y);
    }

    pivot.position.set(opts.x || 0, 0, opts.z || 0);
    pivot.rotation.y = opts.yaw || 0;
    pivot.updateMatrixWorld(true);
    return pivot;
  }

  if (pose === "lying_bed" || pose === "lying_lounger") {
    const pivot = new THREE.Group();
    pivot.add(boy);
    boy.position.set(0, baseSoleOffset, 0);
    boy.updateMatrixWorld(true);

    // Relaxed supine arms by sides
    if (bones.UpperArmL && bones.ForearmL) aimBoneChildWorld(bones.UpperArmL, bones.ForearmL, new THREE.Vector3(0.24, -0.96, 0.08));
    if (bones.UpperArmR && bones.ForearmR) aimBoneChildWorld(bones.UpperArmR, bones.ForearmR, new THREE.Vector3(-0.24, -0.96, 0.08));
    if (bones.ForearmL && bones.HandL) aimBoneChildWorld(bones.ForearmL, bones.HandL, new THREE.Vector3(0.10, -0.98, 0.16));
    if (bones.ForearmR && bones.HandR) aimBoneChildWorld(bones.ForearmR, bones.HandR, new THREE.Vector3(-0.10, -0.98, 0.16));

    if (pose === "lying_bed") {
      // Lay supine along +Z (head toward -Z pillow, feet toward +Z)
      boy.rotation.x = -Math.PI / 2;
      boy.updateMatrixWorld(true);
      const b = getSkinnedWorldBounds(boy);
      const surfaceY = (opts.floorY || 0) + (opts.topY || 0.45);
      boy.position.y += (surfaceY - b.min.y) - 0.015;
      // Align head near pillow (-Z)
      const headEndZ = opts.headZ !== undefined ? opts.headZ : -0.55;
      boy.position.z += (headEndZ - b.min.z);
    } else {
      // Reclined lounger: torso reclined to match backrest, legs resting on flat section
      const rad = ((opts.reclineDeg || 28) * Math.PI) / 180;
      boy.rotation.x = -(Math.PI / 2 - rad * 0.55);
      boy.updateMatrixWorld(true);
      const b = getSkinnedWorldBounds(boy);
      const surfaceY = (opts.floorY || 0) + (opts.seatY || 0.36);
      boy.position.y += (surfaceY - b.min.y) + 0.01;
      boy.position.z += ((opts.centerZ || 0.0) - (b.min.z + b.max.z) * 0.5);
    }

    pivot.position.set(opts.x || 0, 0, opts.z || 0);
    pivot.rotation.y = opts.yaw || 0;
    pivot.updateMatrixWorld(true);
    return pivot;
  }

  return boy;
}

// ---------------------------------------------------------------------------
// Live Island GLB Measurement Helper (for island_human_scale_audit.json)
// ---------------------------------------------------------------------------
async function measureIslandGlbs(loader) {
  const assets = [
    { key: "wooden_cabin", url: "/models/wooden_cabin.glb", curScale: [0.84, 0.84, 0.84] },
    { key: "bench", url: "/models/bench.glb", curScale: [1, 1, 1] },
    { key: "lounge_chair", url: "/models/lounge_chair_s0.glb", curScale: [1, 1, 1] },
    { key: "campfire", url: "/models/campfire.glb", curScale: [0.68, 0.68, 0.68] },
    { key: "campfire_log", url: "/models/campfire_log.glb", curScale: [0.62, 0.36, 0.62] },
    { key: "wooden_pier", url: "/models/wooden_pier.glb", curScale: [0.84, 0.88, 1.0] },
    { key: "lighthouse", url: "/models/lighthouse.glb", curScale: [1, 1, 1] },
  ];
  const out = {};
  for (const a of assets) {
    try {
      const gltf = await loader.loadAsync(a.url);
      const sc = gltf.scene;
      sc.scale.set(1, 1, 1);
      sc.updateMatrixWorld(true);
      const raw = new THREE.Box3().setFromObject(sc).getSize(new THREE.Vector3());
      sc.scale.set(...a.curScale);
      sc.updateMatrixWorld(true);
      const cur = new THREE.Box3().setFromObject(sc).getSize(new THREE.Vector3());
      out[a.key] = {
        rawSizeM: { x: +raw.x.toFixed(3), y: +raw.y.toFixed(3), z: +raw.z.toFixed(3) },
        currentScale: a.curScale,
        currentSizeM: { x: +cur.x.toFixed(3), y: +cur.y.toFixed(3), z: +cur.z.toFixed(3) },
      };
    } catch (e) {
      out[a.key] = { error: String(e) };
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Main Boot Function (?scaleLab=1)
// ---------------------------------------------------------------------------
export async function bootScaleLab() {
  document.body.style.margin = "0";
  document.body.style.overflow = "hidden";
  document.body.style.background = "#e9e6de";
  // Hide any formal game HUD elements if present
  for (const el of Array.from(document.body.children)) {
    el.style.display = "none";
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e8eff5");

  // Warm coastal studio lighting
  const hemi = new THREE.HemisphereLight("#fff8ec", "#8da4b8", 1.15);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff1d6", 1.85);
  sun.position.set(6, 11, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 35;
  sun.shadow.camera.left = -10;
  sun.shadow.camera.right = 10;
  sun.shadow.camera.top = 10;
  sun.shadow.camera.bottom = -10;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#cfe4f7", 0.55);
  fill.position.set(-7, 5, -5);
  scene.add(fill);

  let activeCamera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.05, 100);
  const stageRoot = new THREE.Group();
  scene.add(stageRoot);

  const loader = new GLTFLoader();
  const boyGltf = await loader.loadAsync("/models/straw_hat_boy_rigged.glb");
  const boyTemplate = boyGltf.scene;
  boyTemplate.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  // Compute exact audits once
  const protagonistAudit = measureProtagonistExact(boyTemplate);
  const islandGlbAudit = await measureIslandGlbs(loader);

  function clearStage() {
    while (stageRoot.children.length) {
      stageRoot.remove(stageRoot.children[0]);
    }
  }

  function renderNow() {
    renderer.render(scene, activeCamera);
  }

  function setPerspectiveCamera(pos, target, fov = 46) {
    const cam = new THREE.PerspectiveCamera(fov, window.innerWidth / window.innerHeight, 0.05, 100);
    cam.position.set(pos[0], pos[1], pos[2]);
    cam.lookAt(target[0], target[1], target[2]);
    cam.updateMatrixWorld(true);
    activeCamera = cam;
    renderNow();
  }

  function setOrthoCamera(pos, target, halfH = 1.65) {
    const aspect = window.innerWidth / window.innerHeight;
    const cam = new THREE.OrthographicCamera(-halfH * aspect, halfH * aspect, halfH, -halfH, 0.05, 100);
    cam.position.set(pos[0], pos[1], pos[2]);
    cam.lookAt(target[0], target[1], target[2]);
    cam.updateMatrixWorld(true);
    activeCamera = cam;
    renderNow();
  }

  // Stage 1: Unified Calibration Lineup (1.75m adult standing & seated + 100%/90%/85% boy + adult furniture)
  function showCalibrationLineup() {
    clearStage();
    scene.background = new THREE.Color("#ecefe8");
    stageRoot.add(buildCalibrationGrid(16, 8));
    stageRoot.add(buildHeightRuler(-5.6, -1.3, 2.7));

    const B = SCALE_SCHEMES.B;

    // 1.75 m Adult Standing
    const adultStand = buildAdultMannequin("standing");
    adultStand.position.set(-4.3, 0, 0.4);
    stageRoot.add(adultStand);

    // Straw-hat Boy at 100%, 90%, 85%
    stageRoot.add(createPosedBoy(boyTemplate, 1.0, "standing", { x: -3.35, z: 0.4 }));
    stageRoot.add(createPosedBoy(boyTemplate, 0.90, "standing", { x: -2.55, z: 0.4 }));
    stageRoot.add(createPosedBoy(boyTemplate, 0.85, "standing", { x: -1.80, z: 0.4 }));

    // Adult Door (0.85 x 2.05 m) & Window (sill 0.90 m)
    const door = buildDoorUnit(B);
    door.position.set(-0.55, 0, -1.1);
    stageRoot.add(door);

    const win = buildWindowUnit(B);
    win.position.set(0.95, 0, -1.1);
    stageRoot.add(win);

    // Adult Table + Chair with 1.75 m Adult SEATED (proving normal adult ergonomics!)
    const tbl = buildTableUnit(B);
    tbl.position.set(0.35, 0, 0.55);
    stageRoot.add(tbl);
    const chr = buildChairUnit(B);
    chr.position.set(0.35, 0, 1.15);
    chr.rotation.y = Math.PI;
    stageRoot.add(chr);
    const adultSeated = buildAdultMannequin("seated", B.chair.seatY);
    adultSeated.position.set(0.35, 0, 1.15);
    adultSeated.rotation.y = Math.PI;
    stageRoot.add(adultSeated);

    // Adult Storage Cabinet (1.60 m H)
    const cab = buildCabinetUnit(B);
    cab.position.set(2.45, 0, -1.0);
    stageRoot.add(cab);

    // Adult Single Bed (1.95 x 1.00 x 0.45 m)
    const bed = buildBedUnit(B);
    bed.position.set(2.65, 0, 0.65);
    bed.rotation.y = Math.PI / 2;
    stageRoot.add(bed);

    // Adult Seaside Bench (0.44 m seat)
    const bench = buildBenchUnit(B);
    bench.position.set(4.55, 0, -0.65);
    stageRoot.add(bench);

    // Adult Beach Lounger (1.92 m L)
    const lounger = buildLoungerUnit(B);
    lounger.position.set(4.65, 0, 0.95);
    lounger.rotation.y = Math.PI / 2;
    stageRoot.add(lounger);

    renderNow();
  }

  // Stage 2: Isolated Single-Furniture Comparison (door | bed | table_chair | bench | lounger)
  function showFurnitureCompare(item, schemeId) {
    clearStage();
    scene.background = new THREE.Color("#edf2f6");
    const spec = SCALE_SCHEMES[schemeId] || SCALE_SCHEMES.B;
    const sf = spec.boyScaleFactor;

    stageRoot.add(buildCalibrationGrid(8, 8));
    stageRoot.add(buildHeightRuler(-1.65, -0.6, 2.5));

    if (item === "door") {
      const door = buildDoorUnit(spec);
      door.position.set(0, 0, 0);
      stageRoot.add(door);
      stageRoot.add(createPosedBoy(boyTemplate, sf, "standing", { x: 0.0, z: 0.42 }));
      // Subtle translucent 1.75m adult reference beside door on right for B/C
      const adult = buildAdultMannequin("standing");
      adult.position.set(0.88, 0, 0.35);
      stageRoot.add(adult);
    } else if (item === "bed") {
      const bed = buildBedUnit(spec);
      bed.position.set(0, 0, 0);
      stageRoot.add(bed);
      // Standing boy beside bed (left) + lying boy on bed
      stageRoot.add(createPosedBoy(boyTemplate, sf, "standing", { x: spec.bed.W / 2 + 0.42, z: 0.15, yaw: -0.35 }));
      stageRoot.add(createPosedBoy(boyTemplate, sf, "lying_bed", {
        x: 0, z: 0, topY: spec.bed.topY,
        headZ: -spec.bed.L / 2 + 0.14 + spec.bed.pillowD * 0.25,
      }));
    } else if (item === "table_chair") {
      const tbl = buildTableUnit(spec);
      tbl.position.set(0, 0, -0.32);
      stageRoot.add(tbl);
      const chr = buildChairUnit(spec);
      chr.position.set(0, 0, 0.26);
      chr.rotation.y = Math.PI;
      stageRoot.add(chr);
      // Seated boy on chair facing table (with natural dangling feet in B/C!)
      stageRoot.add(createPosedBoy(boyTemplate, sf, "seated_chair", {
        x: 0, z: 0.26, yaw: Math.PI, seatY: spec.chair.seatY, reachDesk: true,
      }));
      // Standing boy beside table on left for clear height reference
      stageRoot.add(createPosedBoy(boyTemplate, sf, "standing", {
        x: -spec.table.W / 2 - 0.44, z: -0.10, yaw: 0.35,
      }));
    } else if (item === "bench") {
      const bench = buildBenchUnit(spec);
      bench.position.set(0, 0, 0);
      stageRoot.add(bench);
      // Seated boy on left-center of bench (natural dangling feet in B/C!)
      stageRoot.add(createPosedBoy(boyTemplate, sf, "seated_bench", {
        x: -0.25, z: 0.02, yaw: 0, seatY: spec.bench.seatY,
      }));
      // 1.75 m adult seated on right side of bench in B/C to prove normal adult bench fit
      if (schemeId !== "A") {
        const adultS = buildAdultMannequin("seated", spec.bench.seatY);
        adultS.position.set(0.38, 0, 0.04);
        stageRoot.add(adultS);
      } else {
        const adultStand = buildAdultMannequin("standing");
        adultStand.position.set(0.95, 0, 0.15);
        stageRoot.add(adultStand);
      }
    } else if (item === "lounger") {
      const lounger = buildLoungerUnit(spec);
      lounger.position.set(0, 0, 0);
      lounger.rotation.y = Math.PI / 2;
      stageRoot.add(lounger);
      stageRoot.add(createPosedBoy(boyTemplate, sf, "lying_lounger", {
        x: 0, z: 0, yaw: Math.PI / 2, seatY: spec.lounger.seatY, reclineDeg: spec.lounger.reclineDeg, centerZ: 0.12,
      }));
      const adult = buildAdultMannequin("standing");
      adult.position.set(-1.30, 0, -0.35);
      stageRoot.add(adult);
    }

    renderNow();
  }

  // Stage 3: Full Cabin Interior (Scheme A / B / C) with cutaway & First/Third-Person Views
  let activeCabin = null;
  function showCabinScheme(schemeId, boyPose = "standing") {
    clearStage();
    scene.background = new THREE.Color("#dce8f0");
    const spec = SCALE_SCHEMES[schemeId] || SCALE_SCHEMES.B;
    const sf = spec.boyScaleFactor;

    activeCabin = buildSchemeCabin(spec);
    stageRoot.add(activeCabin.group);

    // Place boy standing in central passage facing the sea-view window / room
    if (boyPose === "standing") {
      stageRoot.add(createPosedBoy(boyTemplate, sf, "standing", {
        x: -0.10, z: 0.25, floorY: spec.cabin.floorTop, yaw: 0.35,
      }));
    } else if (boyPose === "seated") {
      stageRoot.add(createPosedBoy(boyTemplate, sf, "seated_chair", {
        x: spec.chair.cx, z: spec.chair.cz, floorY: spec.cabin.floorTop,
        yaw: Math.PI, seatY: spec.chair.seatY, reachDesk: true,
      }));
    }
    renderNow();
    return spec;
  }

  function setCabinCutaway({ hideSouth = false, hideEast = false, hideWest = false, hideNorth = false, hideCeil = false } = {}) {
    if (!activeCabin) return;
    activeCabin.walls.south.visible = !hideSouth;
    activeCabin.walls.east.visible = !hideEast;
    activeCabin.walls.west.visible = !hideWest;
    activeCabin.walls.north.visible = !hideNorth;
    activeCabin.ceilGroup.visible = !hideCeil;
    const sePost = activeCabin.group.getObjectByName("post_e_s");
    if (sePost) sePost.visible = !(hideSouth && hideEast);
    const swPost = activeCabin.group.getObjectByName("post_w_s");
    if (swPost) swPost.visible = !(hideSouth && hideWest);
    renderNow();
  }

  window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (activeCamera.isPerspectiveCamera) {
      activeCamera.aspect = window.innerWidth / window.innerHeight;
      activeCamera.updateProjectionMatrix();
    }
    renderNow();
  });

  window.__SCALE_LAB__ = {
    ready: true,
    schemes: SCALE_SCHEMES,
    protagonistAudit,
    islandGlbAudit,
    showCalibrationLineup,
    showFurnitureCompare,
    showCabinScheme,
    setCabinCutaway,
    setPerspectiveCamera,
    setOrthoCamera,
    renderNow,
  };

  // Default view if opened manually in browser
  showCalibrationLineup();
  setOrthoCamera([0.2, 1.35, 9.0], [0.2, 1.15, 0.0], 2.1);
}
