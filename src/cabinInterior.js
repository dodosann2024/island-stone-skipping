import * as THREE from "three";

/**
 * Cozy enterable cabin interior, parked far above the island so outdoor lighting stays clean.
 */
export const CABIN_INTERIOR_ORIGIN = new THREE.Vector3(0, 48, 0);

function plankTexture(base, line, count = 10) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = line;
  ctx.lineWidth = 2;
  for (let i = 0; i <= count; i++) {
    const y = (i / count) * 256;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.12;
  for (let i = 0; i < 80; i++) {
    ctx.fillStyle = i % 2 ? "#000" : "#fff";
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 18, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(2.4, 2.4);
  return tex;
}

function makeWindowViewTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext("2d");
  const sky = ctx.createLinearGradient(0, 0, 0, 192);
  sky.addColorStop(0, "#7ec4e4");
  sky.addColorStop(0.42, "#d7eef0");
  sky.addColorStop(0.5, "#f3e2c0");
  sky.addColorStop(0.52, "#3cb8b0");
  sky.addColorStop(1, "#1d6f88");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 192);
  ctx.fillStyle = "rgba(255, 236, 190, 0.55)";
  ctx.beginPath();
  ctx.arc(188, 42, 18, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCabinInterior(scene) {
  const group = new THREE.Group();
  group.name = "CabinInterior";
  group.position.copy(CABIN_INTERIOR_ORIGIN);
  group.visible = false;

  const floorTex = plankTexture("#b88855", "rgba(92, 58, 28, 0.45)", 12);
  const wallTex = plankTexture("#c9a06a", "rgba(110, 72, 36, 0.38)", 9);

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.12, 5.4),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.88, metalness: 0 })
  );
  floor.position.y = 0;
  floor.receiveShadow = true;
  group.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.9, metalness: 0 });
  const back = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.15, 0.12), wallMat);
  back.position.set(0, 1.62, -2.64);
  group.add(back);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.15, 5.4), wallMat);
  left.position.set(-3.14, 1.62, 0);
  group.add(left);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.15, 5.4), wallMat);
  right.position.set(3.14, 1.62, 0);
  group.add(right);
  const frontL = new THREE.Mesh(new THREE.BoxGeometry(2.15, 3.15, 0.12), wallMat);
  frontL.position.set(-2.12, 1.62, 2.64);
  group.add(frontL);
  const frontR = new THREE.Mesh(new THREE.BoxGeometry(2.15, 3.15, 0.12), wallMat);
  frontR.position.set(2.12, 1.62, 2.64);
  group.add(frontR);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 0.12), wallMat);
  lintel.position.set(0, 2.78, 2.64);
  group.add(lintel);

  const ceil = new THREE.Mesh(
    new THREE.BoxGeometry(6.5, 0.1, 5.5),
    new THREE.MeshStandardMaterial({ color: 0xa97848, roughness: 0.92 })
  );
  ceil.position.y = 3.22;
  group.add(ceil);

  const beamMat = new THREE.MeshStandardMaterial({ color: 0x7a4e2c, roughness: 0.86 });
  for (const z of [-1.6, 0, 1.6]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.16, 0.18), beamMat);
    beam.position.set(0, 3.08, z);
    group.add(beam);
  }

  // Window with sunlit ocean view
  const windowFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.25, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x6d4528, roughness: 0.8 })
  );
  windowFrame.position.set(0.15, 1.85, -2.56);
  group.add(windowFrame);
  const view = new THREE.Mesh(
    new THREE.PlaneGeometry(1.32, 1.02),
    new THREE.MeshBasicMaterial({ map: makeWindowViewTexture() })
  );
  view.position.set(0.15, 1.85, -2.50);
  group.add(view);

  // Woven rug
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(1.15, 28),
    new THREE.MeshStandardMaterial({ color: 0xc45a48, roughness: 0.95 })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.1, 0.07, 0.15);
  group.add(rug);
  const rugInner = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.72, 28),
    new THREE.MeshStandardMaterial({ color: 0xe8c98a, roughness: 0.95 })
  );
  rugInner.rotation.x = -Math.PI / 2;
  rugInner.position.set(0.1, 0.075, 0.15);
  group.add(rugInner);

  // Bed with quilt
  const bed = new THREE.Group();
  const bedFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.28, 2.35),
    new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.84 })
  );
  bedFrame.position.y = 0.28;
  bed.add(bedFrame);
  const mattress = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.16, 2.18),
    new THREE.MeshStandardMaterial({ color: 0xf3ead8, roughness: 0.9 })
  );
  mattress.position.y = 0.48;
  bed.add(mattress);
  const quilt = new THREE.Mesh(
    new THREE.BoxGeometry(1.68, 0.08, 1.45),
    new THREE.MeshStandardMaterial({ color: 0x3f8f86, roughness: 0.88 })
  );
  quilt.position.set(0, 0.58, 0.28);
  bed.add(quilt);
  const pillow = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.14, 0.38),
    new THREE.MeshStandardMaterial({ color: 0xfff6e4, roughness: 0.9 })
  );
  pillow.position.set(0, 0.60, -0.82);
  bed.add(pillow);
  bed.position.set(-1.85, 0, -0.85);
  group.add(bed);

  // Table, tea, lantern
  const table = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.08, 0.78),
    new THREE.MeshStandardMaterial({ color: 0x9a6840, roughness: 0.82 })
  );
  table.position.set(1.35, 0.78, 0.35);
  group.add(table);
  for (const [x, z] of [[1.0, 0.08], [1.7, 0.08], [1.0, 0.62], [1.7, 0.62]]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.74, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x7a4e2c, roughness: 0.86 })
    );
    leg.position.set(x, 0.37, z);
    group.add(leg);
  }
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.06, 0.11, 12),
    new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.45 })
  );
  cup.position.set(1.22, 0.88, 0.32);
  group.add(cup);
  const steam = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28 })
  );
  steam.position.set(1.22, 1.02, 0.32);
  group.add(steam);

  const lantern = new THREE.PointLight(0xffc078, 2.4, 7.5, 1.6);
  lantern.position.set(1.55, 1.18, 0.48);
  group.add(lantern);
  const lanternBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.11, 0.22, 10),
    new THREE.MeshStandardMaterial({ color: 0xffd89a, emissive: 0xffb45a, emissiveIntensity: 0.85, roughness: 0.4 })
  );
  lanternBody.position.set(1.55, 0.96, 0.48);
  group.add(lanternBody);

  // Chair by the table
  const chair = new THREE.Group();
  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.07, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x8d5a34, roughness: 0.84 })
  );
  seat.position.y = 0.46;
  chair.add(seat);
  const chairBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.52, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x7a4c2a, roughness: 0.84 })
  );
  chairBack.position.set(0, 0.74, -0.22);
  chair.add(chairBack);
  chair.position.set(1.35, 0, 1.05);
  group.add(chair);

  // Bookshelf, plant, shell
  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 1.55, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x7c5230, roughness: 0.86 })
  );
  shelf.position.set(2.55, 0.84, -1.9);
  group.add(shelf);
  const bookCols = [0xc45a48, 0x3f7f86, 0xd4a24a, 0x6a8f4e];
  bookCols.forEach((col, i) => {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.38, 0.22),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 })
    );
    book.position.set(2.32 + i * 0.14, 1.18, -1.9);
    group.add(book);
  });

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.10, 0.18, 10),
    new THREE.MeshStandardMaterial({ color: 0xb86a42, roughness: 0.8 })
  );
  pot.position.set(-2.55, 0.16, 1.85);
  group.add(pot);
  const plant = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x4f9a4a, roughness: 0.85 })
  );
  plant.position.set(-2.55, 0.42, 1.85);
  group.add(plant);

  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xf0d8c0, roughness: 0.55 })
  );
  shell.scale.set(1.3, 0.55, 1.0);
  shell.position.set(1.55, 0.86, 0.18);
  group.add(shell);

  // Small hearth glow
  const hearth = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.72, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x6a5344, roughness: 0.9 })
  );
  hearth.position.set(-0.15, 0.42, -2.38);
  group.add(hearth);
  const hearthLight = new THREE.PointLight(0xff9a4a, 1.6, 5.5, 1.7);
  hearthLight.position.set(-0.15, 0.55, -2.15);
  group.add(hearthLight);

  const hemi = new THREE.HemisphereLight(0xffe6c4, 0x8a6238, 0.85);
  group.add(hemi);
  const sunIn = new THREE.DirectionalLight(0xffe2b0, 0.85);
  sunIn.position.set(1.5, 3.4, -1.2);
  group.add(sunIn);
  const fill = new THREE.AmbientLight(0xffe8cc, 0.42);
  group.add(fill);

  scene.add(group);

  const spots = {
    bedSit: new THREE.Vector3(-1.85, 0.62, -0.15).add(CABIN_INTERIOR_ORIGIN),
    bedLie: new THREE.Vector3(-1.85, 0.70, -0.55).add(CABIN_INTERIOR_ORIGIN),
    chair: new THREE.Vector3(1.35, 0.0, 1.05).add(CABIN_INTERIOR_ORIGIN),
    stand: new THREE.Vector3(0.0, 0.06, 1.55).add(CABIN_INTERIOR_ORIGIN),
    door: new THREE.Vector3(0.0, 0.06, 2.15).add(CABIN_INTERIOR_ORIGIN),
  };

  return {
    group,
    spots,
    origin: CABIN_INTERIOR_ORIGIN,
    update(elapsed) {
      steam.position.y = 1.02 + Math.sin(elapsed * 2.4) * 0.03;
      steam.material.opacity = 0.18 + Math.sin(elapsed * 2.1) * 0.08;
      lantern.intensity = 2.2 + Math.sin(elapsed * 5.2) * 0.18;
      hearthLight.intensity = 1.45 + Math.sin(elapsed * 7.4) * 0.22;
    },
  };
}
