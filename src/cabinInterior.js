import * as THREE from "three";
import { createBedSoftBodies } from "./softSurfaces.js";
import { ERGONOMIC_STANDARDS, CABIN_LAYOUT } from "./worldScaleConfig.js";

/**
 * Cozy enterable cabin interior, parked far above the island so outdoor lighting stays clean.
 * All architectural and furniture dimensions derive from ERGONOMIC_STANDARDS & CABIN_LAYOUT (S0).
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

function plankTexture(base, dark, light, boards = 8) {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    const bh = h / boards;
    for (let i = 0; i < boards; i++) {
      const y = i * bh;
      ctx.fillStyle = i % 2 ? light : base;
      ctx.fillRect(0, y, w, bh - 1);
      ctx.strokeStyle = dark;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y + bh - 1);
      ctx.lineTo(w, y + bh - 1);
      ctx.stroke();
      ctx.globalAlpha = 0.16;
      for (let g = 0; g < 7; g++) {
        ctx.strokeStyle = g % 2 ? dark : light;
        ctx.beginPath();
        const gy = y + 4 + g * (bh / 8);
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.3, gy + 2, w * 0.7, gy - 2, w, gy + 1);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }, 256, 256, 2.2, 2.2);
}

function rugTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#c45b48";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#f0d7a2";
    ctx.lineWidth = 10;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.strokeStyle = "#3f7f78";
    ctx.lineWidth = 6;
    ctx.strokeRect(34, 34, w - 68, h - 68);
    ctx.fillStyle = "#e7c98a";
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(90, 40, 28, 0.25)";
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.moveTo(20, 24 + i * 12);
      ctx.lineTo(w - 20, 28 + i * 12);
      ctx.stroke();
    }
  }, 256, 256, 1, 1);
}

function fabricTexture(base, stripe) {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = stripe;
    for (let x = 0; x < w; x += 18) ctx.fillRect(x, 0, 7, h);
  });
}

function makeWindowViewTexture() {
  return canvasTex((ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#8fd0ef");
    sky.addColorStop(0.38, "#f7e7c0");
    sky.addColorStop(0.5, "#5ecfc4");
    sky.addColorStop(1, "#1a7f96");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 236, 186, 0.7)";
    ctx.beginPath();
    ctx.arc(w * 0.74, h * 0.24, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.ellipse(w * 0.28, h * 0.22, 28, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }, 256, 192);
}

function sketchTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#f6edd8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#6a4a30";
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = "#7eb7c8";
    ctx.fillRect(18, h * 0.55, w - 36, h * 0.32);
    ctx.fillStyle = "#efe2c4";
    ctx.beginPath();
    ctx.moveTo(28, h * 0.62);
    ctx.lineTo(w * 0.42, h * 0.38);
    ctx.lineTo(w * 0.7, h * 0.66);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f4f0e4";
    ctx.fillRect(w * 0.62, h * 0.28, 16, 42);
    ctx.fillStyle = "#3f8f86";
    ctx.fillRect(w * 0.60, h * 0.24, 20, 8);
  }, 128, 128);
}

export function createCabinInterior(scene) {
  const C = ERGONOMIC_STANDARDS.cabin;
  const B = ERGONOMIC_STANDARDS.bed;
  const T = ERGONOMIC_STANDARDS.table;
  const CH = ERGONOMIC_STANDARDS.chair;
  const L = CABIN_LAYOUT;

  const floorTop = L.floorTopY;        // 0.06 m
  const roomW = C.interiorWidthM;      // 4.80 m
  const roomD = C.interiorDepthM;      // 4.20 m
  const roomH = C.interiorCeilingHeightM; // 2.35 m
  const halfW = L.halfW;               // 2.40 m
  const halfD = L.halfD;               // 2.10 m
  const wallT = L.wallT;               // 0.10 m

  const group = new THREE.Group();
  group.name = "CabinInterior";
  group.position.copy(CABIN_INTERIOR_ORIGIN);
  group.visible = false;

  const floorTex = plankTexture("#b07a48", "rgba(78, 46, 22, 0.55)", "#c4925c", 10);
  const wallTex = plankTexture("#d2ae78", "rgba(112, 72, 36, 0.42)", "#e0c090", 9);
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x8a5732, roughness: 0.78 });
  const woodMat = new THREE.MeshStandardMaterial({ map: plankTexture("#9a6438", "rgba(70, 40, 18, 0.5)", "#b57a48", 6), roughness: 0.82 });

  // Floor (top surface at y = floorTop = 0.06 m)
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(roomW, 0.12, roomD),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.86 })
  );
  floor.name = "cabin_floor";
  floor.position.y = floorTop - 0.06;
  floor.receiveShadow = true;
  group.add(floor);

  // Walls (4.80 x 4.20 x 2.35 m)
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.88 });
  const addWall = (geo, pos, name = "") => {
    const m = new THREE.Mesh(geo, wallMat);
    m.position.set(...pos);
    if (name) m.name = name;
    group.add(m);
    return m;
  };
  const wallCenterY = floorTop + roomH * 0.5;
  addWall(new THREE.BoxGeometry(roomW, roomH, wallT), [0, wallCenterY, -(halfD - wallT * 0.5)], "cabin_wall_north");
  addWall(new THREE.BoxGeometry(wallT, roomH, roomD), [-(halfW - wallT * 0.5), wallCenterY, 0], "cabin_wall_west");
  addWall(new THREE.BoxGeometry(wallT, roomH, roomD), [halfW - wallT * 0.5, wallCenterY, 0], "cabin_wall_east");

  // South wall split around ergonomic door (0.85 W x 1.68 H)
  const doorW = C.doorClearWidthM;   // 0.85 m
  const doorH = C.doorClearHeightM;  // 1.68 m
  const sideWallW = (roomW - doorW) * 0.5;
  const southZ = halfD - wallT * 0.5;
  addWall(new THREE.BoxGeometry(sideWallW, roomH, wallT), [-(doorW * 0.5 + sideWallW * 0.5), wallCenterY, southZ], "cabin_wall_south_L");
  addWall(new THREE.BoxGeometry(sideWallW, roomH, wallT), [doorW * 0.5 + sideWallW * 0.5, wallCenterY, southZ], "cabin_wall_south_R");
  const transomH = Math.max(0.1, roomH - doorH);
  addWall(new THREE.BoxGeometry(doorW + 0.08, transomH, wallT), [0, floorTop + doorH + transomH * 0.5, southZ], "cabin_wall_south_top");

  // Wainscoting and trim (proportionate to 2.35 m wall height)
  const wainMat = new THREE.MeshStandardMaterial({ color: 0xa56b3c, roughness: 0.8 });
  const wainH = 0.62;
  const wainSpecs = [
    [0, floorTop + wainH * 0.5, -(halfD - wallT - 0.025), roomW - wallT * 2, wainH, 0.05],
    [-(halfW - wallT - 0.025), floorTop + wainH * 0.5, 0, 0.05, wainH, roomD - wallT * 2],
    [halfW - wallT - 0.025, floorTop + wainH * 0.5, 0, 0.05, wainH, roomD - wallT * 2],
  ];
  for (const [x, y, z, sx, sy, sz] of wainSpecs) {
    const wain = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), wainMat);
    wain.position.set(x, y, z);
    group.add(wain);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(roomW - wallT * 2, 0.05, 0.06), trimMat);
  rail.position.set(0, floorTop + wainH + 0.02, -(halfD - wallT - 0.03));
  group.add(rail);

  // Ceiling & exposed wooden beams
  const ceilY = floorTop + roomH + 0.05;
  const ceil = new THREE.Mesh(
    new THREE.BoxGeometry(roomW + 0.1, 0.1, roomD + 0.1),
    new THREE.MeshStandardMaterial({ map: plankTexture("#c4a06e", "rgba(90, 58, 28, 0.35)", "#d8b888", 7), roughness: 0.9 })
  );
  ceil.position.y = ceilY;
  group.add(ceil);

  const beamMat = new THREE.MeshStandardMaterial({ color: 0x6e4528, roughness: 0.84 });
  for (const z of [-1.35, -0.45, 0.45, 1.35]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(roomW - 0.08, 0.13, 0.15), beamMat);
    beam.position.set(0, floorTop + roomH - 0.065, z);
    group.add(beam);
  }
  for (const x of [-1.6, 0, 1.6]) {
    const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, roomD - 0.1), beamMat);
    rafter.position.set(x, floorTop + roomH - 0.04, 0);
    group.add(rafter);
  }

  // Ergonomic Entrance Door (0.85 W x 1.68 H, knob at natural 0.68 m boy hand height)
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(doorW, doorH, 0.07),
    new THREE.MeshStandardMaterial({ map: plankTexture("#8d542c", "rgba(60, 32, 14, 0.55)", "#a86838", 6), roughness: 0.8 })
  );
  door.name = "cabin_door";
  door.position.set(0, floorTop + doorH * 0.5, southZ - 0.02);
  group.add(door);
  const handle = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xd4b06a, metalness: 0.7, roughness: 0.28 })
  );
  handle.position.set(doorW * 0.36, floorTop + 0.68, southZ + 0.03);
  group.add(handle);
  const hook = new THREE.Mesh(
    new THREE.TorusGeometry(0.04, 0.01, 6, 12, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 0.65, roughness: 0.3 })
  );
  hook.position.set(-0.62, floorTop + 1.15, southZ - 0.06);
  hook.rotation.z = Math.PI;
  group.add(hook);

  // Lowered Ergonomic Window (1.25 W x 0.90 H, sill at 0.68 m — below boy's 0.995 m eye height!)
  const winW = C.windowWidthM;       // 1.25 m
  const winH = C.windowHeightM;      // 0.90 m
  const winSillY = floorTop + C.windowSillHeightM; // 0.06 + 0.68 = 0.74 m
  const winCenterY = winSillY + winH * 0.5;        // 1.19 m
  const winX = L.windowCenterX;                    // +0.68 m
  const winZ = -(halfD - wallT - 0.01);            // -1.99 m

  const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.14, winH + 0.14, 0.07), trimMat);
  windowFrame.name = "cabin_window_frame";
  windowFrame.position.set(winX, winCenterY, winZ);
  group.add(windowFrame);
  const windowSill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.22, 0.045, 0.13), trimMat);
  windowSill.name = "cabin_window_sill";
  windowSill.position.set(winX, winSillY - 0.02, winZ + 0.03);
  group.add(windowSill);
  const view = new THREE.Mesh(
    new THREE.PlaneGeometry(winW, winH),
    new THREE.MeshBasicMaterial({ map: makeWindowViewTexture() })
  );
  view.name = "cabin_window_view";
  view.position.set(winX, winCenterY, winZ + 0.045);
  group.add(view);
  const muntinV = new THREE.Mesh(new THREE.BoxGeometry(0.03, winH, 0.025), trimMat);
  muntinV.position.set(winX, winCenterY, winZ + 0.06);
  group.add(muntinV);
  const muntinH = new THREE.Mesh(new THREE.BoxGeometry(winW, 0.03, 0.025), trimMat);
  muntinH.position.set(winX, winCenterY, winZ + 0.06);
  group.add(muntinH);

  const curtainMat = new THREE.MeshStandardMaterial({
    map: fabricTexture("#f7f1e4", "rgba(232, 214, 180, 0.55)"),
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    roughness: 0.9,
  });
  const curtainL = new THREE.Mesh(new THREE.PlaneGeometry(0.30, winH + 0.06), curtainMat);
  curtainL.position.set(winX - winW * 0.44, winCenterY, winZ + 0.07);
  group.add(curtainL);
  const curtainR = new THREE.Mesh(new THREE.PlaneGeometry(0.30, winH + 0.06), curtainMat);
  curtainR.position.set(winX + winW * 0.44, winCenterY, winZ + 0.07);
  group.add(curtainR);

  // Sunbeam angled from lowered window onto floor
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 1.9),
    new THREE.MeshBasicMaterial({
      color: 0xffe2a8,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })
  );
  beam.position.set(winX, winCenterY - 0.35, -1.05);
  beam.rotation.x = -0.58;
  group.add(beam);

  // Dust motes
  const moteCount = 24;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = winX - 0.55 + Math.random() * 1.1;
    motePos[i * 3 + 1] = 0.45 + Math.random() * 1.3;
    motePos[i * 3 + 2] = -1.75 + Math.random() * 1.4;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({ color: 0xfff1cc, size: 0.03, transparent: true, opacity: 0.7, depthWrite: false })
  );
  group.add(motes);

  // Cozy Rug
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(0.92, 32),
    new THREE.MeshStandardMaterial({ map: rugTexture(), roughness: 0.95 })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.05, floorTop + 0.008, 0.15);
  group.add(rug);

  // Ergonomic Bed (Frame 1.05 x 1.60 x 0.16 H; Mattress Top 0.28 m above floor; Pillow 0.46 x 0.28 x 0.11; Quilt 0.96 x 1.08)
  const bed = new THREE.Group();
  bed.name = "cabin_bed";
  const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(B.frameWidthM, B.frameHeightM, B.frameLengthM), woodMat);
  bedFrame.name = "cabin_bed_frame";
  bedFrame.position.y = floorTop + B.frameHeightM * 0.5;
  bedFrame.castShadow = true;
  bedFrame.receiveShadow = true;
  bed.add(bedFrame);

  // Subtle low wooden headboard proportional to 1.323 m boy
  const headboard = new THREE.Mesh(new THREE.BoxGeometry(B.frameWidthM, 0.42, 0.05), trimMat);
  headboard.name = "cabin_bed_headboard";
  headboard.position.set(0, floorTop + 0.21, -B.frameLengthM * 0.5 + 0.025);
  headboard.castShadow = true;
  bed.add(headboard);

  const bedding = createBedSoftBodies();
  bed.add(
    bedding.mattress,
    bedding.quilt,
    bedding.pillow,
    bedding.mattressProbe,
    bedding.quiltProbe,
    bedding.pillowProbe
  );
  bed.position.set(L.bedCenter.x, 0, L.bedCenter.z);
  group.add(bed);

  // Ergonomic Table (0.95 W x 0.62 D, top surface at floorTop + 0.46 m = 0.52 m, apron clearance 0.41 m >= 0.39 m)
  const tableTopY = floorTop + T.topHeightM; // 0.52 m
  const tableThick = T.topThicknessM;        // 0.05 m
  const table = new THREE.Mesh(new THREE.BoxGeometry(T.widthM, tableThick, T.depthM), woodMat);
  table.name = "cabin_table";
  table.position.set(L.tableCenter.x, tableTopY - tableThick * 0.5, L.tableCenter.z);
  table.castShadow = true;
  table.receiveShadow = true;
  group.add(table);

  const legH = T.topHeightM - tableThick; // 0.41 m
  const legOffX = T.widthM * 0.5 - 0.07;
  const legOffZ = T.depthM * 0.5 - 0.07;
  for (const [dx, dz] of [[-legOffX, -legOffZ], [legOffX, -legOffZ], [-legOffX, legOffZ], [legOffX, legOffZ]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, legH, 0.05), trimMat);
    leg.position.set(L.tableCenter.x + dx, floorTop + legH * 0.5, L.tableCenter.z + dz);
    leg.castShadow = true;
    group.add(leg);
  }

  // Scaled tabletop props (mug, notebook, warm lantern)
  const cupX = L.tableCenter.x - 0.18;
  const cupZ = L.tableCenter.z - 0.05;
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.038, 0.085, 14),
    new THREE.MeshStandardMaterial({ color: 0xf7f1e6, roughness: 0.35 })
  );
  cup.position.set(cupX, tableTopY + 0.0425, cupZ);
  group.add(cup);
  const steamBits = [];
  for (let i = 0; i < 3; i++) {
    const wisp = new THREE.Mesh(
      new THREE.SphereGeometry(0.024, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, depthWrite: false })
    );
    wisp.position.set(cupX, tableTopY + 0.12 + i * 0.045, cupZ);
    group.add(wisp);
    steamBits.push(wisp);
  }
  const notebook = new THREE.Mesh(
    new THREE.BoxGeometry(0.20, 0.016, 0.26),
    new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.85 })
  );
  notebook.position.set(L.tableCenter.x + 0.14, tableTopY + 0.008, L.tableCenter.z + 0.06);
  notebook.rotation.y = 0.28;
  group.add(notebook);

  const lanternX = L.tableCenter.x + 0.28;
  const lanternZ = L.tableCenter.z - 0.12;
  const lantern = new THREE.PointLight(0xffc078, 2.0, 6.2, 1.55);
  lantern.position.set(lanternX, tableTopY + 0.32, lanternZ);
  group.add(lantern);
  const lanternGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.062, 0.14, 12),
    new THREE.MeshStandardMaterial({
      color: 0xffe2a8,
      emissive: 0xffb45a,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      transparent: true,
      opacity: 0.85,
    })
  );
  lanternGlass.position.set(lanternX, tableTopY + 0.07, lanternZ);
  group.add(lanternGlass);
  const lanternCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.028, 10),
    new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 0.6, roughness: 0.3 })
  );
  lanternCap.position.set(lanternX, tableTopY + 0.15, lanternZ);
  group.add(lanternCap);

  // Vintage Old-World Cottage Spindle-Back Chair (seat 0.38 W x 0.30 D at 0.24 m, backrest top 0.62 m)
  const chair = new THREE.Group();
  chair.name = "cabin_chair";
  const vintageChairMat = new THREE.MeshStandardMaterial({
    map: plankTexture("#7b4d2b", "rgba(44, 24, 12, 0.65)", "#9b653c", 7),
    roughness: 0.78,
    metalness: 0.04,
  });
  const vintageDarkMat = new THREE.MeshStandardMaterial({
    map: plankTexture("#5e391f", "rgba(32, 16, 8, 0.72)", "#7a4c2b", 6),
    roughness: 0.82,
    metalness: 0.04,
  });
  const seatThick = 0.034;
  const seatTopY = floorTop + CH.seatHeightM; // 0.06 + 0.24 = 0.30 m

  // Chamfered vintage wooden saddle seat (layered bevel)
  const seat = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM, seatThick * 0.68, CH.seatDepthM), vintageChairMat);
  seat.name = "cabin_chair_seat";
  seat.position.y = seatTopY - seatThick * 0.34;
  seat.castShadow = true;
  seat.receiveShadow = true;
  chair.add(seat);
  const seatUnder = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM - 0.024, seatThick * 0.42, CH.seatDepthM - 0.024), vintageDarkMat);
  seatUnder.position.y = seatTopY - seatThick * 0.82;
  seatUnder.userData.skipSupport = true;
  chair.add(seatUnder);

  // Turned tapered cylindrical legs with subtle splay & H-stretchers
  const chairLegH = CH.seatHeightM - seatThick; // 0.206 m
  const clx = CH.seatWidthM * 0.5 - 0.042;
  const clz = CH.seatDepthM * 0.5 - 0.042;
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.012, chairLegH + 0.008, 10), vintageDarkMat);
    leg.position.set(sx * clx, floorTop + chairLegH * 0.5, sz * clz);
    leg.rotation.z = -sx * 0.045;
    leg.rotation.x = sz * 0.045;
    leg.castShadow = true;
    leg.userData.skipSupport = true;
    chair.add(leg);
    // Decorative turned lathe collar ring near mid-leg
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.019, 0.018, 10), vintageChairMat);
    collar.position.set(sx * clx, floorTop + chairLegH * 0.46, sz * clz);
    collar.userData.skipSupport = true;
    chair.add(collar);
  }
  // H-stretcher rungs between turned legs
  const rungY = floorTop + 0.075;
  for (const sx of [-1, 1]) {
    const sideRung = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, clz * 2, 8), vintageDarkMat);
    sideRung.rotation.x = Math.PI / 2;
    sideRung.position.set(sx * clx, rungY, 0);
    sideRung.userData.skipSupport = true;
    chair.add(sideRung);
  }
  const crossRung = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, clx * 2, 8), vintageDarkMat);
  crossRung.rotation.z = Math.PI / 2;
  crossRung.position.set(0, rungY, 0);
  crossRung.userData.skipSupport = true;
  chair.add(crossRung);

  // Vintage reclined spindle-backrest (top at floorTop + 0.62 m)
  const backGroup = new THREE.Group();
  backGroup.name = "cabin_chair_back";
  backGroup.position.set(0, seatTopY, -(CH.seatDepthM * 0.5 - 0.022));
  backGroup.rotation.x = -0.14; // gentle vintage ~8 deg recline
  const backH = CH.backrestTopHeightM - CH.seatHeightM; // 0.38 m

  // Two turned outer stiles with acorn finials
  for (const sx of [-1, 1]) {
    const stile = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.017, backH - 0.02, 10), vintageDarkMat);
    stile.position.set(sx * (CH.seatWidthM * 0.5 - 0.028), (backH - 0.02) * 0.5, 0);
    stile.castShadow = true;
    stile.userData.skipSupport = true;
    backGroup.add(stile);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 8), vintageChairMat);
    finial.scale.set(1, 1.35, 1);
    finial.position.set(sx * (CH.seatWidthM * 0.5 - 0.028), backH - 0.01, 0);
    finial.userData.skipSupport = true;
    backGroup.add(finial);
  }
  // Curved arched vintage top crest rail + lower lumbar rail
  const crestRail = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM - 0.03, 0.068, 0.024), vintageChairMat);
  crestRail.position.set(0, backH - 0.055, 0.004);
  crestRail.castShadow = true;
  crestRail.userData.skipSupport = true;
  backGroup.add(crestRail);
  const crestArch = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.024, 16, 1, false, 0, Math.PI), vintageChairMat);
  crestArch.rotation.x = Math.PI / 2;
  crestArch.rotation.y = Math.PI / 2;
  crestArch.scale.set(1.0, 1.0, 0.35);
  crestArch.position.set(0, backH - 0.026, 0.004);
  crestArch.userData.skipSupport = true;
  backGroup.add(crestArch);

  const midRail = new THREE.Mesh(new THREE.BoxGeometry(CH.seatWidthM - 0.04, 0.030, 0.018), vintageDarkMat);
  midRail.position.set(0, 0.095, 0);
  midRail.userData.skipSupport = true;
  backGroup.add(midRail);

  // 4 slender turned vertical spindles
  for (const xOff of [-0.105, -0.035, 0.035, 0.105]) {
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.008, backH - 0.08, 8), vintageChairMat);
    spindle.position.set(xOff, (backH - 0.08) * 0.5 + 0.01, 0);
    spindle.castShadow = true;
    spindle.userData.skipSupport = true;
    backGroup.add(spindle);
  }
  chair.add(backGroup);

  chair.rotation.y = Math.PI;
  chair.position.set(L.chairCenter.x, 0, L.chairCenter.z);
  group.add(chair);

  // Ergonomic Shelf (total height 1.15 m above floor — reachable by 1.323 m boy)
  const shelfH = C.shelfHeightM; // 1.15 m
  const shelfW = 0.72;
  const shelfD = 0.26;
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(shelfW, shelfH, shelfD), woodMat);
  shelf.name = "cabin_shelf";
  shelf.position.set(L.shelfCenter.x, floorTop + shelfH * 0.5, L.shelfCenter.z);
  shelf.castShadow = true;
  group.add(shelf);
  const bookCols = [0xc45a48, 0x3f7f86, 0xd4a24a, 0x6a8f4e, 0x8a5a78];
  bookCols.forEach((col, i) => {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.22, 0.16),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 })
    );
    book.position.set(L.shelfCenter.x - 0.20 + i * 0.095, floorTop + shelfH + 0.11, L.shelfCenter.z);
    group.add(book);
  });
  const bottleCols = [0x7ec8c0, 0xd7e8f0, 0xe7c98a];
  bottleCols.forEach((col, i) => {
    const bottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.03, 0.12, 8),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, transparent: true, opacity: 0.75 })
    );
    bottle.position.set(L.shelfCenter.x - 0.14 + i * 0.13, floorTop + shelfH * 0.68, L.shelfCenter.z + 0.04);
    group.add(bottle);
  });

  // Wall sketch at boy eye height (~1.05 m above floor)
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.28, 0.03),
    new THREE.MeshStandardMaterial({ map: sketchTexture(), roughness: 0.8 })
  );
  frame.position.set(-(halfW - wallT - 0.02), floorTop + 1.12, -0.30);
  frame.rotation.y = Math.PI / 2;
  group.add(frame);

  // Potted corner plant
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.10, 0.08, 0.15, 10),
    new THREE.MeshStandardMaterial({ color: 0xb86a42, roughness: 0.8 })
  );
  pot.position.set(-(halfW - 0.42), floorTop + 0.075, halfD - 0.48);
  group.add(pot);
  const plant = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x4f9a4a, roughness: 0.85 })
  );
  plant.position.set(-(halfW - 0.42), floorTop + 0.26, halfD - 0.48);
  group.add(plant);

  // Ergonomic Stone Hearth / Stove (mantel top 0.68 m above floor)
  const brickTex = canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#8d5a45";
    ctx.fillRect(0, 0, w, h);
    const bh = 28;
    const bw = 52;
    for (let y = 0, row = 0; y < h; y += bh, row++) {
      const ox = row % 2 ? bw / 2 : 0;
      for (let x = -bw; x < w; x += bw) {
        ctx.fillStyle = row % 2 ? "#9a6550" : "#7d4e3c";
        ctx.fillRect(x + ox + 2, y + 2, bw - 4, bh - 4);
      }
    }
  }, 256, 256, 2, 1.4);

  const hearthH = C.hearthHeightM; // 0.68 m
  const hearthW = 0.86;
  const hearthD = 0.40;
  const hearth = new THREE.Mesh(
    new THREE.BoxGeometry(hearthW, hearthH - 0.06, hearthD),
    new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9 })
  );
  hearth.name = "cabin_hearth";
  hearth.position.set(L.hearthCenter.x, floorTop + (hearthH - 0.06) * 0.5, L.hearthCenter.z);
  group.add(hearth);
  const mantel = new THREE.Mesh(new THREE.BoxGeometry(hearthW + 0.10, 0.06, hearthD + 0.05), trimMat);
  mantel.name = "cabin_hearth_mantel";
  mantel.position.set(L.hearthCenter.x, floorTop + hearthH - 0.03, L.hearthCenter.z + 0.01);
  group.add(mantel);
  const firebox = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.30, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x1c1410, roughness: 0.72, emissive: 0xff6a22, emissiveIntensity: 0.7 })
  );
  firebox.position.set(L.hearthCenter.x, floorTop + 0.26, L.hearthCenter.z + hearthD * 0.5 + 0.01);
  group.add(firebox);
  const logA = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.038, 0.32, 8),
    new THREE.MeshStandardMaterial({ color: 0x5a3824, roughness: 0.86, emissive: 0x6a2208, emissiveIntensity: 0.25 })
  );
  logA.rotation.z = Math.PI / 2;
  logA.position.set(L.hearthCenter.x, floorTop + 0.18, L.hearthCenter.z + hearthD * 0.5 + 0.03);
  group.add(logA);
  const ember = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffb15a })
  );
  ember.position.set(L.hearthCenter.x, floorTop + 0.21, L.hearthCenter.z + hearthD * 0.5 + 0.04);
  group.add(ember);
  const hearthLight = new THREE.PointLight(0xff9a4a, 1.5, 5.0, 1.65);
  hearthLight.position.set(L.hearthCenter.x, floorTop + 0.40, L.hearthCenter.z + 0.32);
  group.add(hearthLight);

  // Cozy cottage interior lighting
  const hemi = new THREE.HemisphereLight(0xffe6c4, 0x8a5a32, 1.1);
  group.add(hemi);
  const sunIn = new THREE.DirectionalLight(0xffe0b0, 1.05);
  sunIn.position.set(0.4, 2.5, -1.2);
  group.add(sunIn);
  const fill = new THREE.AmbientLight(0xffe6cc, 0.42);
  group.add(fill);
  const boyFill = new THREE.PointLight(0xffd2a0, 0.75, 4.2, 1.8);
  boyFill.position.set(0.1, 1.4, 0.9);
  group.add(boyFill);

  scene.add(group);

  // Ergonomic interaction spots synced to CABIN_LAYOUT
  const spots = {
    bedSit: new THREE.Vector3(L.bedCenter.x, floorTop, L.bedCenter.z + B.frameLengthM * 0.5 - 0.12).add(CABIN_INTERIOR_ORIGIN),
    bedLie: new THREE.Vector3(L.bedCenter.x, floorTop, L.bedCenter.z - 0.08).add(CABIN_INTERIOR_ORIGIN),
    chair: new THREE.Vector3(L.chairCenter.x, floorTop, L.chairCenter.z - 0.04).add(CABIN_INTERIOR_ORIGIN),
    stand: new THREE.Vector3(0.0, floorTop, 1.05).add(CABIN_INTERIOR_ORIGIN),
    door: new THREE.Vector3(0.0, floorTop, 1.55).add(CABIN_INTERIOR_ORIGIN),
  };

  let lastBedElapsed = 0;

  return {
    group,
    spots,
    origin: CABIN_INTERIOR_ORIGIN,
    setBedLoad(on) {
      bedding.setLoad(on);
    },
    setBedBody(points) {
      bedding.setBody(points);
    },
    getBedLoad: () => bedding.getLoad(),
    supportRoot: group,
    update(elapsed) {
      const dt = Math.min(0.05, Math.max(0.001, elapsed - lastBedElapsed || 0.016));
      lastBedElapsed = elapsed;
      bedding.update(bed, elapsed, dt);
      steamBits.forEach((wisp, i) => {
        const t = (elapsed * 0.45 + i * 0.33) % 1;
        wisp.position.y = tableTopY + 0.10 + t * 0.22;
        wisp.position.x = cupX + Math.sin(elapsed * 1.6 + i) * 0.025;
        wisp.material.opacity = (1 - t) * 0.32;
      });
      lantern.intensity = 1.9 + Math.sin(elapsed * 5.2) * 0.16;
      hearthLight.intensity = 1.4 + Math.sin(elapsed * 7.4) * 0.20;
      firebox.material.emissiveIntensity = 0.55 + Math.sin(elapsed * 8.1) * 0.16;
      ember.scale.setScalar(0.9 + Math.sin(elapsed * 9.2) * 0.12);
      curtainL.rotation.y = Math.sin(elapsed * 0.8) * 0.08;
      curtainR.rotation.y = Math.sin(elapsed * 0.8 + 1.2) * 0.08;
      beam.material.opacity = 0.11 + Math.sin(elapsed * 0.6) * 0.025;
      const arr = moteGeo.attributes.position;
      for (let i = 0; i < moteCount; i++) {
        arr.setY(i, 0.45 + ((elapsed * 0.08 + i * 0.17) % 1.35));
      }
      arr.needsUpdate = true;
    },
  };
}
