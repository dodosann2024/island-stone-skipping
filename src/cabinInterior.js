import * as THREE from "three";

/**
 * Cozy enterable cabin interior, parked far above the island so outdoor lighting stays clean.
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

function quiltTexture() {
  return canvasTex((ctx, w, h) => {
    const colors = ["#d96b5c", "#f0d7a4", "#3f8f86", "#f7efe0", "#c9844a"];
    const cell = 32;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        ctx.fillStyle = colors[((x + y) / cell) % colors.length];
        ctx.fillRect(x, y, cell, cell);
        ctx.strokeStyle = "rgba(90, 52, 28, 0.28)";
        ctx.strokeRect(x + 1, y + 1, cell - 2, cell - 2);
      }
    }
  }, 256, 256, 2, 2);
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
  const group = new THREE.Group();
  group.name = "CabinInterior";
  group.position.copy(CABIN_INTERIOR_ORIGIN);
  group.visible = false;

  const floorTex = plankTexture("#b07a48", "rgba(78, 46, 22, 0.55)", "#c4925c", 10);
  const wallTex = plankTexture("#d2ae78", "rgba(112, 72, 36, 0.42)", "#e0c090", 9);
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x8a5732, roughness: 0.78 });
  const woodMat = new THREE.MeshStandardMaterial({ map: plankTexture("#9a6438", "rgba(70, 40, 18, 0.5)", "#b57a48", 6), roughness: 0.82 });

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.12, 5.4),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.86 })
  );
  floor.receiveShadow = true;
  group.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.88 });
  const addWall = (geo, pos) => {
    const m = new THREE.Mesh(geo, wallMat);
    m.position.set(...pos);
    group.add(m);
    return m;
  };
  addWall(new THREE.BoxGeometry(6.4, 3.15, 0.12), [0, 1.62, -2.64]);
  addWall(new THREE.BoxGeometry(0.12, 3.15, 5.4), [-3.14, 1.62, 0]);
  addWall(new THREE.BoxGeometry(0.12, 3.15, 5.4), [3.14, 1.62, 0]);
  addWall(new THREE.BoxGeometry(2.15, 3.15, 0.12), [-2.12, 1.62, 2.64]);
  addWall(new THREE.BoxGeometry(2.15, 3.15, 0.12), [2.12, 1.62, 2.64]);
  addWall(new THREE.BoxGeometry(2.1, 0.85, 0.12), [0, 2.78, 2.64]);

  // Wainscoting and trim
  const wainMat = new THREE.MeshStandardMaterial({ color: 0xa56b3c, roughness: 0.8 });
  const wainSpecs = [
    [0, 0.48, -2.56, 6.2, 0.84, 0.06],
    [-3.06, 0.48, 0, 0.06, 0.84, 5.2],
    [3.06, 0.48, 0, 0.06, 0.84, 5.2],
  ];
  for (const [x, y, z, sx, sy, sz] of wainSpecs) {
    const wain = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), wainMat);
    wain.position.set(x, y, z);
    group.add(wain);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.06, 0.08), trimMat);
  rail.position.set(0, 0.92, -2.54);
  group.add(rail);

  const ceil = new THREE.Mesh(
    new THREE.BoxGeometry(6.5, 0.1, 5.5),
    new THREE.MeshStandardMaterial({ map: plankTexture("#c4a06e", "rgba(90, 58, 28, 0.35)", "#d8b888", 7), roughness: 0.9 })
  );
  ceil.position.y = 3.22;
  group.add(ceil);

  const beamMat = new THREE.MeshStandardMaterial({ color: 0x6e4528, roughness: 0.84 });
  for (const z of [-1.7, -0.55, 0.6, 1.75]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.18, 0.2), beamMat);
    beam.position.set(0, 3.06, z);
    group.add(beam);
  }
  for (const x of [-2.2, 0, 2.2]) {
    const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 5.2), beamMat);
    rafter.position.set(x, 3.12, 0);
    group.add(rafter);
  }

  // Entrance door
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 2.15, 0.08),
    new THREE.MeshStandardMaterial({ map: plankTexture("#8d542c", "rgba(60, 32, 14, 0.55)", "#a86838", 6), roughness: 0.8 })
  );
  door.position.set(0, 1.14, 2.58);
  group.add(door);
  const handle = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xd4b06a, metalness: 0.7, roughness: 0.28 })
  );
  handle.position.set(0.42, 1.12, 2.64);
  group.add(handle);
  const hook = new THREE.Mesh(
    new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 0.65, roughness: 0.3 })
  );
  hook.position.set(-0.72, 1.85, 2.56);
  hook.rotation.z = Math.PI;
  group.add(hook);

  // Window, curtains, ocean view
  const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(1.62, 1.28, 0.08), trimMat);
  windowFrame.position.set(0.2, 1.88, -2.56);
  group.add(windowFrame);
  const view = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 1.04),
    new THREE.MeshBasicMaterial({ map: makeWindowViewTexture() })
  );
  view.position.set(0.2, 1.88, -2.50);
  group.add(view);
  const muntinV = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.04, 0.03), trimMat);
  muntinV.position.set(0.2, 1.88, -2.47);
  group.add(muntinV);
  const muntinH = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.035, 0.03), trimMat);
  muntinH.position.set(0.2, 1.88, -2.47);
  group.add(muntinH);
  const curtainMat = new THREE.MeshStandardMaterial({
    map: fabricTexture("#f7f1e4", "rgba(232, 214, 180, 0.55)"),
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    roughness: 0.9,
  });
  const curtainL = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 1.12), curtainMat);
  curtainL.position.set(-0.42, 1.86, -2.46);
  group.add(curtainL);
  const curtainR = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 1.12), curtainMat);
  curtainR.position.set(0.82, 1.86, -2.46);
  group.add(curtainR);

  // Sunbeam
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 2.4),
    new THREE.MeshBasicMaterial({
      color: 0xffe2a8,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })
  );
  beam.position.set(0.15, 1.35, -1.35);
  beam.rotation.x = -0.55;
  group.add(beam);

  // Dust motes
  const moteCount = 28;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = -0.4 + Math.random() * 1.3;
    motePos[i * 3 + 1] = 0.6 + Math.random() * 1.6;
    motePos[i * 3 + 2] = -2.2 + Math.random() * 1.6;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({ color: 0xfff1cc, size: 0.035, transparent: true, opacity: 0.7, depthWrite: false })
  );
  group.add(motes);

  // Rug
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(1.2, 32),
    new THREE.MeshStandardMaterial({ map: rugTexture(), roughness: 0.95 })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.15, 0.07, 0.2);
  group.add(rug);

  // Bed
  const bed = new THREE.Group();
  const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.26, 2.4), woodMat);
  bedFrame.position.y = 0.22;
  bed.add(bedFrame);
  const mattress = new THREE.Mesh(
    new THREE.BoxGeometry(1.76, 0.16, 2.22),
    new THREE.MeshStandardMaterial({ color: 0xf4ecdc, roughness: 0.92 })
  );
  mattress.position.y = 0.42;
  mattress.name = "bed_mattress";
  bed.add(mattress);
  const quilt = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.07, 1.5),
    new THREE.MeshStandardMaterial({ map: quiltTexture(), roughness: 0.9 })
  );
  quilt.position.set(0, 0.53, 0.28);
  quilt.name = "bed_quilt";
  bed.add(quilt);
  const blanket = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.08, 0.42),
    new THREE.MeshStandardMaterial({ color: 0xf3e2c4, roughness: 0.92 })
  );
  blanket.position.set(0.42, 0.58, 0.72);
  blanket.name = "bed_blanket";
  bed.add(blanket);
  const pillowMat = new THREE.MeshStandardMaterial({ color: 0xfff7ea, roughness: 0.9 });
  const pillowA = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.36), pillowMat);
  pillowA.position.set(-0.28, 0.54, -0.82);
  pillowA.name = "bed_pillow_a";
  bed.add(pillowA);
  const pillowB = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.13, 0.34), pillowMat);
  pillowB.position.set(0.32, 0.53, -0.8);
  pillowB.name = "bed_pillow_b";
  bed.add(pillowB);
  bed.position.set(-1.85, 0, -0.85);
  group.add(bed);

  // Table setting
  const table = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.82), woodMat);
  table.position.set(1.35, 0.78, 0.18);
  group.add(table);
  for (const [x, z] of [[0.88, -0.10], [1.82, -0.10], [0.88, 0.46], [1.82, 0.46]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), trimMat);
    leg.position.set(x, 0.37, z);
    group.add(leg);
  }
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.055, 0.12, 14),
    new THREE.MeshStandardMaterial({ color: 0xf7f1e6, roughness: 0.35 })
  );
  cup.position.set(1.12, 0.88, 0.12);
  group.add(cup);
  const steamBits = [];
  for (let i = 0; i < 3; i++) {
    const wisp = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, depthWrite: false })
    );
    wisp.position.set(1.12, 1.0 + i * 0.06, 0.12);
    group.add(wisp);
    steamBits.push(wisp);
  }
  const notebook = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.02, 0.36),
    new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.85 })
  );
  notebook.position.set(1.52, 0.83, 0.24);
  notebook.rotation.y = 0.3;
  group.add(notebook);

  const lantern = new THREE.PointLight(0xffc078, 2.2, 7.2, 1.55);
  lantern.position.set(1.7, 1.2, 0.02);
  group.add(lantern);
  const lanternGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.09, 0.2, 12),
    new THREE.MeshStandardMaterial({
      color: 0xffe2a8,
      emissive: 0xffb45a,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      transparent: true,
      opacity: 0.85,
    })
  );
  lanternGlass.position.set(1.7, 0.96, 0.02);
  group.add(lanternGlass);
  const lanternCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 0.04, 10),
    new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 0.6, roughness: 0.3 })
  );
  lanternCap.position.set(1.7, 1.08, 0.02);
  group.add(lanternCap);

  // Chair
  const chair = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.5), woodMat);
  seat.position.y = 0.46;
  chair.add(seat);
  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.07), trimMat);
  chairBack.position.set(0, 0.74, -0.22);
  chair.add(chairBack);
  for (const [x, z] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.05), trimMat);
    leg.position.set(x, 0.22, z);
    chair.add(leg);
  }
  chair.rotation.y = Math.PI;
  chair.position.set(1.35, 0, 1.08);
  group.add(chair);

  // Shelves and cabinet
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.45, 0.32), woodMat);
  shelf.position.set(2.52, 1.15, -1.85);
  group.add(shelf);
  const bookCols = [0xc45a48, 0x3f7f86, 0xd4a24a, 0x6a8f4e, 0x8a5a78];
  bookCols.forEach((col, i) => {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.32, 0.2),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 })
    );
    book.position.set(2.22 + i * 0.12, 1.42, -1.85);
    group.add(book);
  });
  const bottleCols = [0x7ec8c0, 0xd7e8f0, 0xe7c98a];
  bottleCols.forEach((col, i) => {
    const bottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.04, 0.16, 8),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, transparent: true, opacity: 0.75 })
    );
    bottle.position.set(2.28 + i * 0.16, 0.95, -1.85);
    group.add(bottle);
  });
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xf0d8c0, roughness: 0.5 })
  );
  shell.scale.set(1.4, 0.5, 1);
  shell.position.set(2.7, 0.78, -1.78);
  group.add(shell);
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.34, 0.04),
    new THREE.MeshStandardMaterial({ map: sketchTexture(), roughness: 0.8 })
  );
  frame.position.set(-2.95, 1.85, -0.4);
  frame.rotation.y = Math.PI / 2;
  group.add(frame);

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.1, 0.18, 10),
    new THREE.MeshStandardMaterial({ color: 0xb86a42, roughness: 0.8 })
  );
  pot.position.set(-2.55, 0.16, 1.85);
  group.add(pot);
  const plant = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x4f9a4a, roughness: 0.85 })
  );
  plant.position.set(-2.55, 0.4, 1.85);
  group.add(plant);
  const trail = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0x3f8a42, roughness: 0.85 })
  );
  trail.position.set(-2.42, 0.22, 1.95);
  group.add(trail);

  // Stone hearth / stove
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
  const hearth = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.92, 0.52),
    new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9 })
  );
  hearth.position.set(-0.2, 0.52, -2.32);
  group.add(hearth);
  const mantel = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.08, 0.58), trimMat);
  mantel.position.set(-0.2, 1.0, -2.3);
  group.add(mantel);
  const firebox = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.42, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x1c1410, roughness: 0.72, emissive: 0xff6a22, emissiveIntensity: 0.7 })
  );
  firebox.position.set(-0.2, 0.42, -2.04);
  group.add(firebox);
  const logA = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.05, 0.42, 8),
    new THREE.MeshStandardMaterial({ color: 0x5a3824, roughness: 0.86, emissive: 0x6a2208, emissiveIntensity: 0.25 })
  );
  logA.rotation.z = Math.PI / 2;
  logA.position.set(-0.2, 0.3, -2.0);
  group.add(logA);
  const ember = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffb15a })
  );
  ember.position.set(-0.2, 0.34, -1.98);
  group.add(ember);
  const hearthLight = new THREE.PointLight(0xff9a4a, 1.7, 5.8, 1.65);
  hearthLight.position.set(-0.2, 0.55, -1.95);
  group.add(hearthLight);

  const hemi = new THREE.HemisphereLight(0xffe6c4, 0x8a5a32, 1.05);
  group.add(hemi);
  const sunIn = new THREE.DirectionalLight(0xffe0b0, 1.05);
  sunIn.position.set(0.4, 3.2, -1.6);
  group.add(sunIn);
  const fill = new THREE.AmbientLight(0xffe6cc, 0.38);
  group.add(fill);
  const boyFill = new THREE.PointLight(0xffd2a0, 0.7, 4.5, 1.8);
  boyFill.position.set(0.1, 1.6, 1.2);
  group.add(boyFill);

  scene.add(group);

  const spots = {
    bedSit: new THREE.Vector3(-1.85, 0.08, 0.18).add(CABIN_INTERIOR_ORIGIN),
    bedLie: new THREE.Vector3(-1.85, 0.118, -0.96).add(CABIN_INTERIOR_ORIGIN),
    chair: new THREE.Vector3(1.35, 0.08, 0.93).add(CABIN_INTERIOR_ORIGIN),
    stand: new THREE.Vector3(0.0, 0.06, 1.45).add(CABIN_INTERIOR_ORIGIN),
    door: new THREE.Vector3(0.0, 0.06, 2.05).add(CABIN_INTERIOR_ORIGIN),
  };

  const softRest = {
    mattress: { y: mattress.position.y, sy: 1 },
    quilt: { y: quilt.position.y, sy: 1 },
    blanket: { y: blanket.position.y, sy: 1 },
    pillowA: { y: pillowA.position.y, sy: 1 },
    pillowB: { y: pillowB.position.y, sy: 1 },
  };
  let bedLoad = 0;
  let bedLoadTarget = 0;

  function applyBedLoad(amount) {
    const a = THREE.MathUtils.clamp(amount, 0, 1);
    mattress.scale.y = 1 - 0.16 * a;
    mattress.position.y = softRest.mattress.y - 0.012 * a;
    quilt.scale.y = 1 - 0.46 * a;
    quilt.position.y = softRest.quilt.y - 0.024 * a;
    blanket.scale.y = 1 - 0.22 * a;
    blanket.position.y = softRest.blanket.y - 0.012 * a;
    pillowA.scale.y = 1 - 0.42 * a;
    pillowA.position.y = softRest.pillowA.y - 0.028 * a;
    pillowB.scale.y = 1 - 0.36 * a;
    pillowB.position.y = softRest.pillowB.y - 0.024 * a;
  }

  return {
    group,
    spots,
    origin: CABIN_INTERIOR_ORIGIN,
    setBedLoad(on) {
      bedLoadTarget = on ? 1 : 0;
    },
    getBedLoad: () => bedLoad,
    supportRoot: group,
    update(elapsed) {
      bedLoad = THREE.MathUtils.lerp(bedLoad, bedLoadTarget, 0.12);
      if (Math.abs(bedLoad - bedLoadTarget) < 0.01) bedLoad = bedLoadTarget;
      applyBedLoad(bedLoad);
      steamBits.forEach((wisp, i) => {
        const t = (elapsed * 0.45 + i * 0.33) % 1;
        wisp.position.y = 0.98 + t * 0.28;
        wisp.position.x = 1.12 + Math.sin(elapsed * 1.6 + i) * 0.03;
        wisp.material.opacity = (1 - t) * 0.32;
      });
      lantern.intensity = 2.05 + Math.sin(elapsed * 5.2) * 0.16;
      hearthLight.intensity = 1.5 + Math.sin(elapsed * 7.4) * 0.22;
      firebox.material.emissiveIntensity = 0.55 + Math.sin(elapsed * 8.1) * 0.16;
      ember.scale.setScalar(0.9 + Math.sin(elapsed * 9.2) * 0.12);
      curtainL.rotation.y = Math.sin(elapsed * 0.8) * 0.08;
      curtainR.rotation.y = Math.sin(elapsed * 0.8 + 1.2) * 0.08;
      beam.material.opacity = 0.11 + Math.sin(elapsed * 0.6) * 0.025;
      const arr = moteGeo.attributes.position;
      for (let i = 0; i < moteCount; i++) {
        arr.setY(i, 0.55 + ((elapsed * 0.08 + i * 0.17) % 1.7));
      }
      arr.needsUpdate = true;
    },
  };
}
