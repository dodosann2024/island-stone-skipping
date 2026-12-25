import * as THREE from "three";
import { ERGONOMIC_STANDARDS } from "./worldScaleConfig.js";
import { stripeCanvasTexture } from "./softSurfaces.js";

export function makeWarmWoodTexture(baseHex = "#b98552", grainHex = "#8c5c32", hiHex = "#d8ab7a") {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Hand-painted watercolor wood grain streaks
  for (let i = 0; i < 42; i++) {
    const y = (i / 42) * 256;
    ctx.strokeStyle = i % 3 === 0 ? hiHex : grainHex;
    ctx.globalAlpha = i % 3 === 0 ? 0.22 : 0.28;
    ctx.lineWidth = 1.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + Math.sin(i * 1.7) * 5, 170, y - Math.cos(i * 1.3) * 5, 256, y + Math.sin(i) * 3);
    ctx.stroke();
  }
  // Subtle wood knots
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = grainHex;
  ctx.beginPath();
  ctx.ellipse(90, 74, 14, 5, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(190, 186, 11, 4, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function makeRoundedBox(w, h, d, r = 0.006) {
  const geo = new THREE.BoxGeometry(w, h, d, 3, 2, 3);
  const pos = geo.attributes.position;
  const hx = w * 0.5, hy = h * 0.5, hz = d * 0.5;
  const rr = Math.min(r, hx * 0.45, hy * 0.45, hz * 0.45);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const ix = Math.max(-(hx - rr), Math.min(hx - rr, x));
    const iy = Math.max(-(hy - rr), Math.min(hy - rr, y));
    const iz = Math.max(-(hz - rr), Math.min(hz - rr, z));
    let dx = x - ix, dy = y - iy, dz = z - iz;
    const l = Math.hypot(dx, dy, dz);
    if (l > 1e-6) {
      dx = (dx / l) * rr;
      dy = (dy / l) * rr;
      dz = (dz / l) * rr;
    }
    pos.setXYZ(i, ix + dx, iy + dy, iz + dz);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Redesigned Ergonomic Wooden Bench Prototype (S0)
 * Sized strictly to BOY_ANTHROPOMETRICS (height 1.323 m):
 * - Seat top: 0.24 m (boy's soles rest flat on y = 0, knees ~90 deg)
 * - Seat depth: 0.30 m (full thigh support without forcing calves forward)
 * - Width: 1.18 m overall (1.06 m clear between armrests)
 * - Backrest top: 0.62 m (matches seated shoulder height, clears straw hat brim)
 * - Armrest top: 0.41 m (natural forearm support)
 * Local +Z = front (facing forward), ground at y = 0.
 */
export function createRedesignedBench() {
  const S = ERGONOMIC_STANDARDS.bench;
  const group = new THREE.Group();
  group.name = "bench_redesigned_s0";

  const woodTex = makeWarmWoodTexture("#c08b57", "#85552c", "#dfb382");
  const darkWoodTex = makeWarmWoodTexture("#9f6c3e", "#6d4421", "#be8a58");
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.78, metalness: 0.04 });
  const frameMat = new THREE.MeshStandardMaterial({ map: darkWoodTex, roughness: 0.82, metalness: 0.04 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29a4b, roughness: 0.42, metalness: 0.62 });

  const addPart = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, name = "") => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.proceduralFrame = true;
    m.userData.skipSupport = true;
    if (name) m.name = name;
    group.add(m);
    return m;
  };

  const W = S.overallWidthM;          // 1.18 m
  const seatH = S.seatHeightM;        // 0.24 m
  const seatD = S.seatDepthM;         // 0.30 m
  const backTop = S.backrestTopHeightM; // 0.62 m
  const armTop = S.armrestTopHeightM; // 0.41 m
  const legS = S.legSectionM;         // 0.042 m
  const slatT = 0.020;

  const sideX = W * 0.5 - legS * 0.5 - 0.015; // ±0.554 m
  const frontZ = seatD * 0.5 - 0.022;         // +0.128 m
  const rearZ = -seatD * 0.5 + 0.018;         // -0.132 m
  const backTilt = (S.backrestAngleDeg * Math.PI) / 180; // 11 deg

  // 1. Four vertical legs + angled backrest uprights (left & right frames)
  for (const sx of [-1, 1]) {
    const x = sx * sideX;
    // Front leg rises from y=0 up to armrest underside
    const frontLegH = armTop - 0.022;
    addPart(makeRoundedBox(legS, frontLegH, legS, 0.006), frameMat, x, frontLegH * 0.5, frontZ, 0, 0, 0, "bench_front_leg");

    // Rear leg (lower vertical section y=0..seatH)
    addPart(makeRoundedBox(legS, seatH, legS, 0.006), frameMat, x, seatH * 0.5, rearZ, 0, 0, 0, "bench_rear_leg");

    // Rear backrest upright rising from seatH to backTop at 11 deg recline
    const backLen = (backTop - seatH + 0.03) / Math.cos(backTilt);
    const midY = seatH - 0.01 + (backLen * 0.5) * Math.cos(backTilt);
    const midZ = rearZ - (backLen * 0.5) * Math.sin(backTilt);
    const bp = addPart(makeRoundedBox(legS * 0.92, backLen, legS * 0.88, 0.006), frameMat, x, midY, midZ, -backTilt, 0, 0, "bench_back_post");
    bp.userData.skipSupport = true;

    // Side seat rail connecting front & rear legs
    addPart(makeRoundedBox(legS * 0.78, 0.036, seatD + 0.01, 0.005), frameMat, x, seatH - slatT - 0.018, 0, 0, 0, 0, "bench_side_rail");

    // Lower side stretcher for structural rigidity
    addPart(makeRoundedBox(legS * 0.65, 0.026, seatD - 0.02, 0.004), frameMat, x, 0.075, 0, 0, 0, 0, "bench_side_stretcher");

    // Contoured Armrest (top at armTop = 0.41 m)
    const armLen = seatD + 0.075;
    const ar = addPart(makeRoundedBox(0.052, 0.024, armLen, 0.008), woodMat, x, armTop - 0.012, -0.015, 0, 0, 0, "bench_armrest");
    ar.userData.skipSupport = true;

    // Brass joinery pins
    addPart(new THREE.CylinderGeometry(0.005, 0.005, legS + 0.004, 8), brassMat, x, seatH - 0.038, frontZ, 0, 0, Math.PI / 2);
    addPart(new THREE.CylinderGeometry(0.005, 0.005, legS + 0.004, 8), brassMat, x, seatH - 0.038, rearZ, 0, 0, Math.PI / 2);
  }

  // 2. Under-seat front & rear apron beams + central support rib
  const spanW = sideX * 2 - legS;
  addPart(makeRoundedBox(spanW, 0.034, 0.024, 0.004), frameMat, 0, seatH - slatT - 0.017, frontZ - 0.01, 0, 0, 0, "bench_front_apron");
  addPart(makeRoundedBox(spanW, 0.034, 0.024, 0.004), frameMat, 0, seatH - slatT - 0.017, rearZ + 0.01, 0, 0, 0, "bench_rear_apron");
  addPart(makeRoundedBox(0.032, 0.034, seatD - 0.04, 0.004), frameMat, 0, seatH - slatT - 0.017, 0, 0, 0, 0, "bench_center_rib");

  // 3. Four contoured wooden seat slats (top surface exactly at y = seatH = 0.24 m)
  const slatW = sideX * 2 - legS * 0.6; // ~1.08 m
  const slatCount = 4;
  const slatD = 0.064;
  const slatGap = 0.011;
  const totalSeatD = slatCount * slatD + (slatCount - 1) * slatGap;
  const startZ = -totalSeatD * 0.5 + slatD * 0.5;
  for (let i = 0; i < slatCount; i++) {
    const z = startZ + i * (slatD + slatGap);
    // Subtle ergonomic contour: front slat slightly rounded/lowered 2 mm, rear slat 2 mm
    const yTop = seatH - (i === 0 ? 0.003 : 0);
    addPart(makeRoundedBox(slatW, slatT, slatD, 0.006), woodMat, 0, yTop - slatT * 0.5, z, 0, 0, 0, `bench_seat_slat_${i}`);
  }

  // 4. Three reclined backrest slats (rising smoothly from y = 0.33 m to y = 0.61 m)
  const backSlatHeights = [0.36, 0.465, 0.57];
  const backSlatH = 0.072;
  for (let i = 0; i < backSlatHeights.length; i++) {
    const h = backSlatHeights[i];
    const dy = h - seatH;
    const z = rearZ - dy * Math.tan(backTilt) + 0.014;
    const bs = addPart(makeRoundedBox(slatW, backSlatH, 0.018, 0.005), woodMat, 0, h, z, -backTilt, 0, 0, `bench_back_slat_${i}`);
    bs.userData.skipSupport = true;
  }

  const seatProbe = new THREE.Mesh(
    new THREE.PlaneGeometry(slatW, seatD),
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  );
  seatProbe.name = "bench_seat_probe";
  seatProbe.rotation.x = -Math.PI / 2;
  seatProbe.position.set(0, seatH, 0);
  seatProbe.userData.skipSupport = false;
  group.add(seatProbe);

  group.userData.ergonomics = {
    seatHeightM: seatH,
    seatDepthM: seatD,
    clearSeatWidthM: slatW - 0.02,
    backrestTopM: backTop,
    armrestTopM: armTop,
  };
  return group;
}

/**
 * Redesigned Ergonomic Beach Lounge Chair Prototype (S0)
 * Sized strictly to BOY_ANTHROPOMETRICS (height 1.323 m, shoulder 0.368 m):
 * - Overall width: 0.62 m (usable striped canvas sling width: 0.52 m)
 * - Overall horizontal length: 1.38 m (sling contour length: ~1.42 m -> head & feet well inside)
 * - Hip / seat height: 0.24 m above sand (authentic low beach lounger, easy step-in)
 * - Foot end height: 0.22 m, backrest top: 0.66 m (~30 deg recline)
 * - Slender teak wood rails (0.034 x 0.044 m) with brass pivot hardware & soft headrest cushion.
 * Local -Z = head/backrest end, +Z = foot end, ground at y = 0.
 */
export function createRedesignedLounger() {
  const S = ERGONOMIC_STANDARDS.loungeChair;
  const group = new THREE.Group();
  group.name = "lounge_chair_redesigned_s0";

  const woodTex = makeWarmWoodTexture("#c48f5a", "#8a5a30", "#e2b786");
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.76, metalness: 0.04 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc8a252, roughness: 0.38, metalness: 0.68 });
  const canvasMat = new THREE.MeshStandardMaterial({
    map: stripeCanvasTexture(),
    roughness: 0.88,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const pillowMat = new THREE.MeshStandardMaterial({ color: 0xf4ecdc, roughness: 0.9, metalness: 0.0 });

  const addPart = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, name = "") => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    if (name) m.name = name;
    group.add(m);
    return m;
  };

  const W = S.overallWidthM;        // 0.62 m
  const slingW = S.usableSlingWidthM; // 0.52 m
  const railW = S.railWidthM;       // 0.034 m
  const railH = S.railHeightM;      // 0.044 m
  const sideX = W * 0.5 - railW * 0.5; // ±0.293 m

  // Key 2D profile points in (z, y): -Z = head, +Z = feet
  // Base horizontal deck frame from hip hinge (z = -0.08, y = 0.24) to foot end (z = +0.69, y = 0.22)
  // Reclined backrest frame from hip hinge (z = -0.08, y = 0.24) to head bar (z = -0.68, y = 0.64)
  const zHead = -0.84, yHead = 0.72;
  const zHip = 0.02,   yHip = 0.24;
  const zFoot = 0.66,  yFoot = 0.22;

  const backVec = new THREE.Vector2(zHead - zHip, yHead - yHip);
  const backLen = backVec.length(); // ~0.733 m
  const backAngle = Math.atan2(yHead - yHip, zHip - zHead); // ~32 deg

  const deckVec = new THREE.Vector2(zFoot - zHip, yFoot - yHip);
  const deckLen = deckVec.length(); // ~0.740 m
  const deckAngle = Math.atan2(yHip - yFoot, zFoot - zHip);

  // Build slender left & right wood rails + folding legs
  for (const sx of [-1, 1]) {
    const x = sx * sideX;

    // 1. Horizontal-ish leg deck side rail
    addPart(
      makeRoundedBox(railW, railH, deckLen + 0.06, 0.006),
      woodMat,
      x,
      (yHip + yFoot) * 0.5,
      (zHip + zFoot) * 0.5,
      deckAngle,
      0,
      0,
      "lounger_deck_rail"
    );

    // 2. Reclined backrest side rail
    addPart(
      makeRoundedBox(railW, railH, backLen + 0.06, 0.006),
      woodMat,
      x,
      (yHip + yHead) * 0.5,
      (zHip + zHead) * 0.5,
      backAngle,
      0,
      0,
      "lounger_back_rail"
    );

    // 3. Lower base runner resting on sand (connects front & rear legs cleanly so chair sits flat on y = 0)
    const runnerZ0 = -0.64, runnerZ1 = 0.54;
    const runnerL = runnerZ1 - runnerZ0;
    addPart(
      makeRoundedBox(railW * 0.9, 0.028, runnerL, 0.005),
      woodMat,
      x,
      0.014,
      (runnerZ0 + runnerZ1) * 0.5,
      0,
      0,
      0,
      "lounger_base_runner"
    );

    // 4. Angled front & middle support legs from base runner to deck rail
    const addStrut = (z0, y0, z1, y1, name) => {
      const dz = z1 - z0, dy = y1 - y0;
      const len = Math.hypot(dz, dy);
      const ang = Math.atan2(dz, dy);
      addPart(makeRoundedBox(railW * 0.85, len, 0.030, 0.004), woodMat, x, (y0 + y1) * 0.5, (z0 + z1) * 0.5, ang, 0, 0, name);
    };
    addStrut(0.48, 0.02, 0.54, yFoot, "lounger_front_leg");
    addStrut(-0.08, 0.02, 0.02, yHip, "lounger_mid_leg");
    // 5. Rear backrest prop strut (from notched base runner to mid-backrest)
    addStrut(-0.60, 0.02, -0.58, 0.56, "lounger_back_prop");

    // Brass hinge bolts at hip & backrest prop
    addPart(new THREE.CylinderGeometry(0.006, 0.006, railW + 0.008, 10), brassMat, x, yHip, zHip, 0, 0, Math.PI / 2);
    addPart(new THREE.CylinderGeometry(0.005, 0.005, railW + 0.008, 10), brassMat, x, 0.56, -0.58, 0, 0, Math.PI / 2);
  }

  // 6. Cross dowels (head bar, hip bar, foot bar, lower stretchers)
  const dowelSpan = sideX * 2 + 0.01;
  const addDowel = (z, y, r = 0.016, name = "") => {
    addPart(new THREE.CylinderGeometry(r, r, dowelSpan, 14), woodMat, 0, y, z, 0, 0, Math.PI / 2, name);
  };
  addDowel(zHead, yHead, 0.017, "lounger_head_bar");
  addDowel(zFoot, yFoot, 0.017, "lounger_foot_bar");
  addDowel(zHip, yHip - 0.025, 0.014, "lounger_hip_stretcher");
  addDowel(-0.60, 0.024, 0.013, "lounger_rear_stretcher");
  addDowel(0.48, 0.024, 0.013, "lounger_front_stretcher");

  // 7. Continuous contoured striped canvas sling (from head bar -> smooth hip scoop -> foot bar)
  // Sample 32 longitudinal stations along a smooth quadratic curve with slight ergonomic hammock sag
  const segU = 12, segV = 32;
  const slingGeo = new THREE.PlaneGeometry(slingW, 1, segU, segV);
  const pos = slingGeo.attributes.position;

  // Profile function t in [0, 1]: 0 = head bar, 0.48 = hip scoop, 1 = foot bar
  function profileZY(t) {
    if (t <= 0.58) {
      const s = t / 0.58;
      // Smooth curve from head bar into hip trough
      const z = THREE.MathUtils.lerp(zHead, zHip, s);
      const y = THREE.MathUtils.lerp(yHead, yHip, s) - Math.sin(Math.PI * s) * 0.025;
      return [z, y];
    } else {
      const s = (t - 0.58) / 0.42;
      const z = THREE.MathUtils.lerp(zHip, zFoot, s);
      const y = THREE.MathUtils.lerp(yHip, yFoot, s) - Math.sin(Math.PI * s) * 0.018;
      return [z, y];
    }
  }

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); // [-slingW/2, +slingW/2]
    const v = 0.5 - pos.getY(i); // 0 at head, 1 at foot
    const uNorm = x / (slingW * 0.5); // -1..1
    const [z, yBase] = profileZY(v);
    // Gentle transverse cradle (sags 12 mm in center, taut at edges)
    const transverseSag = (1 - uNorm * uNorm) * 0.012 * Math.sin(Math.PI * v);
    pos.setXYZ(i, x, yBase - transverseSag + 0.012, z);
  }
  slingGeo.computeVertexNormals();
  const slingMesh = new THREE.Mesh(slingGeo, canvasMat);
  slingMesh.name = "lounger_redesigned_sling";
  slingMesh.userData.softSling = true;
  slingMesh.userData.skipSupport = true;
  slingMesh.castShadow = true;
  slingMesh.receiveShadow = true;
  group.add(slingMesh);

  // 8. Soft coastal linen headrest pillow tied near top of backrest
  const pillowGeo = makeRoundedBox(0.32, 0.065, 0.16, 0.028);
  addPart(pillowGeo, pillowMat, 0, yHead - 0.105, zHead + 0.18, backAngle, 0, 0, "lounger_head_pillow");

  group.userData.isErgonomicLounger = true;
  group.userData.ergonomics = {
    overallWidthM: W,
    usableSlingWidthM: slingW,
    overallLengthM: zFoot - zHead + 0.04,
    slingContourLengthM: backLen + deckLen,
    hipHeightM: yHip,
    footHeightM: yFoot,
    headTopHeightM: yHead,
    zHead, yHead, zHip, yHip, zFoot, yFoot,
    profileZY,
  };
  return group;
}

function makeCoastalStoneTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#b8b09c";
  ctx.fillRect(0, 0, 256, 256);
  const tones = ["#c2baa6", "#aba390", "#cbc3b0", "#9e9684", "#b5ae9a"];
  const rows = 4;
  const rh = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 42;
    for (let x = -48; x < 256; x += 86) {
      ctx.fillStyle = tones[(r * 3 + Math.abs(x)) % tones.length];
      ctx.fillRect(x + offset + 2, r * rh + 2, 82, rh - 4);
      ctx.strokeStyle = "rgba(82, 76, 62, 0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x + offset + 2, r * rh + 2, 82, rh - 4);
    }
  }
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = i % 5 === 0 ? "rgba(116, 134, 88, 0.22)" : i % 2 === 0 ? "rgba(240, 232, 214, 0.18)" : "rgba(92, 84, 70, 0.16)";
    ctx.beginPath();
    ctx.arc((i * 73) % 256, (i * 131) % 256, 2 + (i % 4), 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1.0);
  return tex;
}

export function createErgonomicStoneSteps() {
  const S = ERGONOMIC_STANDARDS.stairs;
  const group = new THREE.Group();
  group.name = "stone_steps_s0";
  const stoneTex = makeCoastalStoneTexture();
  const treadMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xe6dfd0, roughness: 0.9, metalness: 0.02 });
  const curbMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xc8c0ae, roughness: 0.92, metalness: 0.02 });

  const stepCount = S.stepCount;
  const totalRise = S.endY - S.startY;
  const riser = totalRise / stepCount;
  const totalRun = S.startZ - S.endZ;
  const treadPitch = totalRun / stepCount;
  const treadDepth = S.targetTreadDepthM;
  const width = S.comfortableWidthM;

  for (let i = 0; i < stepCount; i++) {
    const topY = S.startY + (i + 1) * riser;
    const zCenter = S.startZ - (i + 0.5) * treadPitch;
    const baseY = Math.max(0.55, S.startY + i * riser - 0.55);
    const blockH = topY - baseY;
    const tread = new THREE.Mesh(makeRoundedBox(width, blockH, treadDepth, 0.012), treadMat);
    tread.name = `stone_step_${i + 1}`;
    tread.position.set(0, baseY + blockH * 0.5, zCenter);
    tread.castShadow = true;
    tread.receiveShadow = true;
    tread.userData.isStoneStep = true;
    group.add(tread);
  }

  const curbW = 0.16;
  const curbOffsetX = width * 0.5 + curbW * 0.5 - 0.01;
  for (const sx of [-1, 1]) {
    for (let i = 0; i < stepCount; i++) {
      const topY = S.startY + (i + 1) * riser + 0.06;
      const zCenter = S.startZ - (i + 0.5) * treadPitch;
      const baseY = Math.max(0.50, S.startY + i * riser - 0.65);
      const curbH = topY - baseY;
      const curb = new THREE.Mesh(makeRoundedBox(curbW, curbH, treadPitch + 0.03, 0.014), curbMat);
      curb.name = `stone_step_curb_${sx < 0 ? "L" : "R"}_${i + 1}`;
      curb.position.set(sx * curbOffsetX, baseY + curbH * 0.5, zCenter);
      curb.castShadow = true;
      curb.receiveShadow = true;
      curb.userData.isStoneStep = true;
      group.add(curb);
    }
  }

  // Adult-scale coastal timber safety railings (handrail height = 0.95 m above step nosing)
  const railH = ERGONOMIC_STANDARDS.railing?.handrailHeightM || 0.95;
  const railWoodTex = makeWarmWoodTexture("#9e6f44", "#6e4826", "#be8e5e");
  const railMat = new THREE.MeshStandardMaterial({ map: railWoodTex, roughness: 0.84, metalness: 0.04 });
  const postOffsetX = width * 0.5 + curbW * 0.5;
  const postSteps = [0, 4, 8, 12, stepCount - 1];
  for (const sx of [-1, 1]) {
    const px = sx * postOffsetX;
    for (const idx of postSteps) {
      const topY = S.startY + (idx + 1) * riser;
      const zCenter = S.startZ - (idx + 0.5) * treadPitch;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, railH + 0.06, 10), railMat);
      post.name = `stone_step_rail_post_${sx < 0 ? "L" : "R"}_${idx}`;
      post.position.set(px, topY + railH * 0.5, zCenter);
      post.castShadow = true;
      post.receiveShadow = true;
      post.userData.skipSupport = true;
      group.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 8), railMat);
      cap.position.set(px, topY + railH + 0.03, zCenter);
      cap.userData.skipSupport = true;
      group.add(cap);
    }
    // Sloped continuous handrail & mid-rail connecting bottom post to top post
    const z0 = S.startZ - 0.5 * treadPitch;
    const z1 = S.startZ - (stepCount - 0.5) * treadPitch;
    const y0 = S.startY + riser;
    const y1 = S.startY + stepCount * riser;
    const railLen = Math.hypot(z1 - z0, y1 - y0) + 0.14;
    const slopeAngle = Math.atan2(y1 - y0, z0 - z1);
    // Adult top safety handrail (0.95 m) + secondary child-ergonomic wooden handrail (0.62 m, DEF-015)
    const childRailH = ERGONOMIC_STANDARDS.railing?.childHandrailHeightM || 0.62;
    const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, railLen, 10), railMat);
    topRail.name = `stone_step_handrail_top_${sx < 0 ? "L" : "R"}`;
    topRail.position.set(px, (y0 + y1) * 0.5 + railH, (z0 + z1) * 0.5);
    topRail.rotation.x = Math.PI * 0.5 + slopeAngle;
    topRail.castShadow = true;
    topRail.receiveShadow = true;
    topRail.userData.skipSupport = true;
    group.add(topRail);

    const childRailX = px - sx * 0.045; // Inner edge at |x| = 0.690 m > 0.675 m stair corridor half-width (zero clipping)
    const childRail = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, railLen, 10), railMat);
    childRail.name = `stone_step_handrail_child_${sx < 0 ? "L" : "R"}`;
    childRail.position.set(childRailX, (y0 + y1) * 0.5 + childRailH, (z0 + z1) * 0.5);
    childRail.rotation.x = Math.PI * 0.5 + slopeAngle;
    childRail.castShadow = true;
    childRail.receiveShadow = true;
    childRail.userData.skipSupport = true;
    group.add(childRail);

    // Warm brass mounting brackets connecting the child handrail cleanly to each timber post
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0xb68b4c, roughness: 0.42, metalness: 0.68 });
    for (const idx of postSteps) {
      const topY = S.startY + (idx + 1) * riser;
      const zCenter = S.startZ - (idx + 0.5) * treadPitch;
      const brk = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.022, 0.026), bracketMat);
      brk.name = `stone_step_child_rail_bracket_${sx < 0 ? "L" : "R"}_${idx}`;
      brk.position.set(px - sx * 0.024, topY + childRailH, zCenter);
      brk.userData.skipSupport = true;
      group.add(brk);
    }
  }

  group.userData.ergonomics = {
    stepCount,
    riserM: riser,
    treadDepthM: treadDepth,
    treadPitchM: treadPitch,
    widthM: width,
    railingHeightM: railH,
    childHandrailHeightM: ERGONOMIC_STANDARDS.railing?.childHandrailHeightM || 0.62,
    startZ: S.startZ,
    endZ: S.endZ,
    startY: S.startY,
    endY: S.endY,
  };
  return group;
}

