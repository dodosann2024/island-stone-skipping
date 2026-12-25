import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { enhanceGhibliMaterial } from "./world.js";
import { ERGONOMIC_STANDARDS } from "./worldScaleConfig.js";
import { createRedesignedBench, createRedesignedLounger, createErgonomicStoneSteps } from "./furniturePrototypes.js";

/**
 * Exact modular layout for the 26m hand-painted watercolor island.
 * All coordinates are grounded to the raycasted island_base heightmap.
 */
export const MODULAR_PIER_SPOT = new THREE.Vector3(0.0, 0.51, 15.25);

const MODULAR_ASSETS = [
  { key: "island_base", url: "./models/island_base.glb", weight: 0.28 },
  { key: "wooden_pier", url: "./models/wooden_pier.glb", weight: 0.10 },
  { key: "coconut_palm", url: "./models/coconut_palm.glb", weight: 0.11 },
  { key: "lighthouse", url: "./models/lighthouse.glb", weight: 0.10 },
  { key: "wooden_cabin", url: "./models/wooden_cabin.glb", weight: 0.11 },
  { key: "bench", url: "./models/bench.glb", weight: 0.08 },
  { key: "lounge_chair", url: "./models/lounge_chair_s0.glb", weight: 0.06 },
  { key: "campfire", url: "./models/campfire.glb", weight: 0.07 },
  { key: "campfire_log", url: "./models/campfire_log.glb", weight: 0.09 },
];

function createSoftGlowTexture(innerRgba, midRgba, outerRgba) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0.0, innerRgba);
  g.addColorStop(0.38, midRgba);
  g.addColorStop(1.0, outerRgba);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSmokePuffTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(60, 62, 8, 64, 64, 58);
  g.addColorStop(0.0, "rgba(246, 243, 236, 0.50)");
  g.addColorStop(0.55, "rgba(226, 230, 232, 0.22)");
  g.addColorStop(1.0, "rgba(218, 226, 230, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function stylePiece(root, { sunDir, maxAnisotropy, isPalm = false, castShadow = true }) {
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.castShadow = castShadow;
    obj.receiveShadow = true;
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (mat.normalMap && mat.normalScale) {
          mat.normalScale.set(0.52, 0.52);
        }
        if (mat.map) {
          mat.map.anisotropy = maxAnisotropy;
        }
        enhanceGhibliMaterial(mat, {
          sunDir,
          isFoliage: false,
          isPalm,
          isPaintedIsland: true,
        });
      });
    }
  });
}

function createFlameTexture(innerCol, midCol, outerCol) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 192;
  const ctx = c.getContext("2d");
  // Warm amber/gold teardrop flame — core stays golden, never clipped white
  const drawLobe = (cx, cy, rx, ry, col, blurPx) => {
    ctx.save();
    ctx.filter = `blur(${blurPx}px)`;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry);
    ctx.bezierCurveTo(cx + rx * 0.95, cy - ry * 0.15, cx + rx, cy + ry * 0.65, cx, cy + ry);
    ctx.bezierCurveTo(cx - rx, cy + ry * 0.65, cx - rx * 0.95, cy - ry * 0.15, cx, cy - ry);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  drawLobe(64, 108, 42, 74, outerCol, 11);
  drawLobe(62, 118, 30, 54, midCol, 8);
  drawLobe(64, 130, 16, 30, innerCol, 6);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCampfireFX(pos) {
  const group = new THREE.Group();
  group.position.copy(pos);

  // Layered warm amber / orange / gold flame sprites — no overbright white core
  const flameTexA = createFlameTexture("rgba(255,196,78,0.78)", "rgba(255,132,36,0.82)", "rgba(214,72,18,0.50)");
  const flameTexB = createFlameTexture("rgba(255,176,58,0.74)", "rgba(242,112,28,0.78)", "rgba(196,62,16,0.44)");
  const flameTexC = createFlameTexture("rgba(255,210,96,0.62)", "rgba(255,148,42,0.70)", "rgba(220,84,22,0.36)");

  const flameConfigs = [
    { tex: flameTexA, sx: 0.88, sy: 1.22, offset: [0.0, 0.54, 0.0], speed: 5.8, phase: 0.0 },
    { tex: flameTexB, sx: 0.64, sy: 0.96, offset: [0.16, 0.46, -0.08], speed: 7.1, phase: 1.8 },
    { tex: flameTexB, sx: 0.58, sy: 0.88, offset: [-0.15, 0.44, 0.09], speed: 6.6, phase: 3.4 },
    { tex: flameTexC, sx: 0.38, sy: 0.72, offset: [0.04, 0.78, 0.02], speed: 8.4, phase: 0.9 },
    { tex: flameTexC, sx: 0.32, sy: 0.62, offset: [-0.08, 0.72, -0.04], speed: 9.1, phase: 2.6 },
  ];

  const flames = flameConfigs.map((cfg) => {
    const mat = new THREE.SpriteMaterial({
      map: cfg.tex,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(cfg.offset[0], cfg.offset[1], cfg.offset[2]);
    sp.scale.set(cfg.sx, cfg.sy, 1);
    group.add(sp);
    return { sp, cfg };
  });

  // Warm painterly glow halo over the firewood
  const glowTex = createSoftGlowTexture(
    "rgba(255, 168, 72, 0.38)",
    "rgba(232, 108, 36, 0.16)",
    "rgba(196, 78, 24, 0.0)"
  );
  const glowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.72,
    })
  );
  glowSprite.position.set(0, 0.52, 0);
  glowSprite.scale.set(2.05, 1.75, 1);
  group.add(glowSprite);

  // Rising warm ember sparks
  const sparkCount = 34;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkMeta = [];
  for (let i = 0; i < sparkCount; i++) {
    sparkMeta.push({
      angle: Math.random() * Math.PI * 2,
      radius: 0.08 + Math.random() * 0.28,
      speed: 0.55 + Math.random() * 0.55,
      phase: Math.random() * 3.0,
      height: 1.5 + Math.random() * 1.4,
    });
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkTex = createSoftGlowTexture(
    "rgba(255, 196, 92, 0.95)",
    "rgba(255, 132, 42, 0.58)",
    "rgba(220, 78, 22, 0.0)"
  );
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 0.12,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  group.add(sparks);

  // Gentle translucent watercolor smoke wisps
  const smokeTex = createSmokePuffTexture();
  const smokePuffs = [];
  for (let i = 0; i < 8; i++) {
    const smMat = new THREE.SpriteMaterial({
      map: smokeTex,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(smMat);
    group.add(sp);
    smokePuffs.push({
      sprite: sp,
      mat: smMat,
      phase: i / 8,
      driftX: (Math.random() - 0.5) * 0.35 + 0.32,
      driftZ: (Math.random() - 0.5) * 0.35 - 0.18,
    });
  }

  // Warm flickering campfire point light
  const fireLight = new THREE.PointLight(0xff8a38, 2.55, 11.5, 1.7);
  fireLight.position.set(0, 0.72, 0);
  group.add(fireLight);

  return {
    group,
    update(elapsed) {
      const flicker =
        1.0 +
        Math.sin(elapsed * 9.5) * 0.11 +
        Math.sin(elapsed * 16.3 + 1.2) * 0.07 +
        Math.cos(elapsed * 5.1) * 0.06;

      fireLight.intensity = 2.45 * flicker;
      glowSprite.scale.set(2.0 * flicker, 1.72 * flicker, 1);

      for (const f of flames) {
        const w = Math.sin(elapsed * f.cfg.speed + f.cfg.phase);
        const w2 = Math.cos(elapsed * (f.cfg.speed * 0.73) + f.cfg.phase * 1.3);
        f.sp.scale.set(
          f.cfg.sx * (0.94 + w2 * 0.10),
          f.cfg.sy * (0.90 + w * 0.16),
          1
        );
        f.sp.position.x = f.cfg.offset[0] + w2 * 0.04;
      }

      const attr = sparkGeo.attributes.position;
      for (let i = 0; i < sparkCount; i++) {
        const m = sparkMeta[i];
        const t = ((elapsed * m.speed + m.phase) % 2.4) / 2.4;
        const swirl = m.angle + elapsed * 1.4 + t * 2.5;
        const r = m.radius * (1.0 + t * 1.15);
        attr.setXYZ(
          i,
          Math.cos(swirl) * r + t * 0.24,
          0.28 + t * m.height,
          Math.sin(swirl) * r - t * 0.12
        );
      }
      attr.needsUpdate = true;

      for (const s of smokePuffs) {
        const t = (elapsed * 0.16 + s.phase) % 1.0;
        s.sprite.position.set(
          s.driftX * t * 1.8 + Math.sin(elapsed * 0.9 + s.phase * 6.0) * 0.18,
          0.95 + t * 3.1,
          s.driftZ * t * 1.8 + Math.cos(elapsed * 0.8 + s.phase * 6.0) * 0.15
        );
        const sc = 0.65 + t * 1.55;
        s.sprite.scale.set(sc, sc, 1);
        s.mat.opacity = Math.sin(t * Math.PI) * 0.30;
      }
    },
  };
}

function createLighthouseFX(pos) {
  const group = new THREE.Group();
  // Lantern glass room sits near y_local ~6.75 of the 8.2m lighthouse
  group.position.set(pos.x, pos.y + 6.72, pos.z);

  // Warm golden core inside the glass lantern room
  const coreGeo = new THREE.SphereGeometry(0.42, 16, 12);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xffe6a3,
    transparent: true,
    opacity: 0.88,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Soft painterly golden halo (no harsh white cone clipping against daytime sky)
  const haloTex = createSoftGlowTexture(
    "rgba(255, 236, 168, 0.68)",
    "rgba(255, 205, 118, 0.24)",
    "rgba(255, 190, 95, 0.0)"
  );
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    })
  );
  halo.scale.set(3.1, 3.1, 1);
  group.add(halo);

  const lanternLight = new THREE.PointLight(0xffdf94, 2.2, 14.0, 1.5);
  group.add(lanternLight);

  // Soft rotating beacon shaft, toggled from free-roam lighthouse interaction
  const beamGeo = new THREE.ConeGeometry(1.15, 9.5, 18, 1, true);
  beamGeo.rotateX(Math.PI / 2);
  beamGeo.translate(0, 0, 4.6);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffe2a0,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  group.add(beam);

  let beaconOn = true;

  return {
    group,
    setEnabled(on) {
      beaconOn = on;
      beam.visible = on;
      lanternLight.intensity = on ? 2.2 : 0.35;
      coreMat.opacity = on ? 0.88 : 0.28;
    },
    isEnabled() {
      return beaconOn;
    },
    update(elapsed) {
      const pulse = beaconOn
        ? 0.88 + 0.24 * (0.5 + 0.5 * Math.sin(elapsed * 1.45))
        : 0.42;
      halo.scale.set(3.0 * pulse, 3.0 * pulse, 1);
      coreMat.opacity = beaconOn ? 0.72 + 0.22 * (0.5 + 0.5 * Math.sin(elapsed * 1.45)) : 0.28;
      lanternLight.intensity = beaconOn ? 2.1 * pulse : 0.28;
      beam.rotation.y = elapsed * 0.55;
      beamMat.opacity = beaconOn ? 0.12 + 0.06 * pulse : 0.0;
    },
  };
}

function createCabinWarmthFX(cabinPos, cabinRotY, cabinScale = 1) {
  const group = new THREE.Group();
  group.position.copy(cabinPos);
  group.rotation.y = cabinRotY;

  const glowTex = createSoftGlowTexture(
    "rgba(255, 226, 152, 0.72)",
    "rgba(255, 184, 92, 0.25)",
    "rgba(255, 158, 60, 0.0)"
  );

  // Subtle warm halos near the front porch lantern & side glowing windows
  const spots = [
    { pos: [0.55 * cabinScale, 1.95 * cabinScale, 2.05 * cabinScale], scale: 1.45 * cabinScale }, // porch lantern
    { pos: [-1.75 * cabinScale, 1.65 * cabinScale, 0.2 * cabinScale], scale: 1.35 * cabinScale }, // left window
    { pos: [1.75 * cabinScale, 1.65 * cabinScale, 0.2 * cabinScale], scale: 1.35 * cabinScale },  // right window
  ];
  const sprites = spots.map((s) => {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    sp.position.set(s.pos[0], s.pos[1], s.pos[2]);
    sp.scale.set(s.scale, s.scale, 1);
    group.add(sp);
    return { sp, baseScale: s.scale };
  });

  const cabinLight = new THREE.PointLight(0xffc26b, 1.85, 8.5, 1.6);
  cabinLight.position.set(0.0, 2.0 * cabinScale, 2.2 * cabinScale);
  group.add(cabinLight);

  return {
    group,
    update(elapsed) {
      const w = 1.0 + Math.sin(elapsed * 3.1) * 0.05 + Math.cos(elapsed * 5.7) * 0.03;
      cabinLight.intensity = 1.85 * w;
      for (let i = 0; i < sprites.length; i++) {
        const sc = sprites[i].baseScale * (1.0 + Math.sin(elapsed * 2.8 + i * 1.4) * 0.06);
        sprites[i].sp.scale.set(sc, sc, 1);
      }
    },
  };
}

/**
 * Loads all 9 modular Tripo watercolor GLBs in parallel and assembles the 26m island.
 */
export async function loadModularIsland(scene, sunDir, maxAnisotropy, onProgress) {
  const loader = new GLTFLoader();
  const progressMap = new Map();
  const report = () => {
    let sum = 0;
    for (const a of MODULAR_ASSETS) {
      sum += (progressMap.get(a.key) || 0) * a.weight;
    }
    if (onProgress) onProgress(Math.min(1, sum));
  };

  const loadOne = (asset) =>
    new Promise((resolve, reject) => {
      loader.load(
        asset.url,
        (gltf) => {
          progressMap.set(asset.key, 1);
          report();
          resolve([asset.key, gltf]);
        },
        (evt) => {
          if (evt.total > 0) {
            progressMap.set(asset.key, Math.min(1, evt.loaded / evt.total));
            report();
          }
        },
        reject
      );
    });

  const loadedEntries = await Promise.all(MODULAR_ASSETS.map(loadOne));
  const gltfs = Object.fromEntries(loadedEntries);

  const islandGroup = new THREE.Group();
  islandGroup.name = "ModularWatercolorIsland";

  // 1. Island Base (26m terrain with sandy beach, stone stairs, grassy terraces, rocky cliffs)
  const islandBase = gltfs.island_base.scene;
  islandBase.name = "island_base";
  stylePiece(islandBase, { sunDir, maxAnisotropy, castShadow: true });
  islandGroup.add(islandBase);

  // Grounding helper: raycast island_base at (x, z) so every object sits flush on terrain
  islandBase.updateMatrixWorld(true);
  const _gRay = new THREE.Raycaster();
  const _gDown = new THREE.Vector3(0, -1, 0);
  const sampleGroundY = (x, z, fallback = 0.2) => {
    _gRay.set(new THREE.Vector3(x, 16, z), _gDown);
    const hits = _gRay.intersectObject(islandBase, true);
    for (const h of hits) {
      if (h.object.isMesh) return h.point.y;
    }
    return fallback;
  };
  const groundByBBox = (obj, x, z, sinkM = 0) => {
    obj.position.set(x, 0, z);
    obj.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(obj);
    const gy = sampleGroundY(x, z, 0.18);
    obj.position.y = gy - box.min.y - sinkM;
    obj.updateMatrixWorld(true);
    return gy;
  };

  // 2. Wooden Pier (S0 scaled to ~2.18 m walkable width, preserved 7.6 m length, <= 0.14 m beach transition)
  const P = ERGONOMIC_STANDARDS.pier;
  const pier = gltfs.wooden_pier.scene;
  pier.name = "wooden_pier";
  pier.scale.set(P.scaleX, P.scaleY, P.scaleZ);
  pier.position.set(0.0, -0.82 * P.scaleY, 12.2);
  pier.updateMatrixWorld(true);
  // Adjust pier vertical height so beach-to-pier step at z=8.45 is <= 0.14 m while staying clear of ocean (y=0)
  const beachAtPier = sampleGroundY(0.0, 8.45, 0.20);
  _gRay.set(new THREE.Vector3(0.0, 5.0, 9.0), _gDown);
  const pierStartHit = _gRay.intersectObject(pier, true).find((h) => h.object.isMesh);
  if (pierStartHit) {
    const desiredDeckY = Math.max(0.32, beachAtPier + 0.11);
    pier.position.y += desiredDeckY - pierStartHit.point.y;
    pier.updateMatrixWorld(true);
  }
  // Sync MODULAR_PIER_SPOT to exact top of scaled pier deck at tip
  _gRay.set(new THREE.Vector3(0.0, 5.0, 15.25), _gDown);
  const pierTipHit = _gRay.intersectObject(pier, true).find((h) => h.object.isMesh);
  if (pierTipHit) {
    MODULAR_PIER_SPOT.set(0.0, pierTipHit.point.y, 15.25);
  }
  stylePiece(pier, { sunDir, maxAnisotropy, castShadow: true });
  islandGroup.add(pier);

  // 3. Lighthouse crowning the upper rocky plateau (kept at 1.0x landmark scale)
  const lighthouse = gltfs.lighthouse.scene;
  lighthouse.name = "lighthouse";
  lighthouse.position.set(-2.0, 4.42, -8.0);
  lighthouse.rotation.y = 0.25;
  stylePiece(lighthouse, { sunDir, maxAnisotropy, castShadow: true });
  islandGroup.add(lighthouse);

  // 4. Wooden Cabin Exterior (S0 scaled to 0.84x -> ~3.05 W x 4.03 D x 3.87 H, door ~1.65 m)
  const cabinScale = ERGONOMIC_STANDARDS.cabin.exteriorScaleRecommendation;
  const cabin = gltfs.wooden_cabin.scene;
  cabin.name = "wooden_cabin";
  cabin.scale.setScalar(cabinScale);
  cabin.rotation.y = -0.38;
  // Ground cleanly onto grassy terrace (embed slightly on sloped terrace so no corner floats)
  const cabinTerraceMinY = Math.min(
    sampleGroundY(6.0, 1.0, 1.65),
    sampleGroundY(5.2, 2.5, 1.65),
    sampleGroundY(6.8, -0.4, 1.65)
  );
  cabin.position.set(6.0, 0, 1.0);
  cabin.updateMatrixWorld(true);
  const cabinBox = new THREE.Box3().setFromObject(cabin);
  cabin.position.y = Math.min(1.65, cabinTerraceMinY) - cabinBox.min.y - 0.04;
  stylePiece(cabin, { sunDir, maxAnisotropy, castShadow: true });
  islandGroup.add(cabin);

  // 5. Campfire Stone Ring (S0 scaled to 0.68x -> ~1.25 m dia, ~0.25 m H)
  const CF = ERGONOMIC_STANDARDS.campfire;
  const campfire = gltfs.campfire.scene;
  campfire.name = "campfire";
  campfire.scale.setScalar(CF.stoneRingScale);
  groundByBBox(campfire, -4.2, 7.0, 0.02);
  stylePiece(campfire, { sunDir, maxAnisotropy, castShadow: true });
  islandGroup.add(campfire);

  // 6. Campfire Horizontal Log (Scheme C adult cylindrical timber log: ~1.75 m L, ~0.36 m round dia)
  const campfireLog = gltfs.campfire_log.scene;
  campfireLog.name = "campfire_log";
  campfireLog.scale.set(CF.logScaleX, CF.logScaleY, CF.logScaleZ);
  campfireLog.rotation.y = 0.58;
  groundByBBox(campfireLog, -6.1, 5.75, 0.01);
  stylePiece(campfireLog, { sunDir, maxAnisotropy, castShadow: true });
  islandGroup.add(campfireLog);

  // 7. Vintage Beach Lounge Chair (Scheme C adult coastal lounger: 0.72 W x 1.92 L x 1.02 H, seat ~0.36 m)
  const LC = ERGONOMIC_STANDARDS.loungeChair;
  const loungeChair = gltfs.lounge_chair.scene;
  loungeChair.name = "lounge_chair";
  loungeChair.userData.isVintageGlbLounger = true;
  loungeChair.scale.set(LC.glbScale[0], LC.glbScale[1], LC.glbScale[2]);
  loungeChair.rotation.y = -0.28;
  groundByBBox(loungeChair, 5.4, 6.9, 0.008);
  stylePiece(loungeChair, { sunDir, maxAnisotropy, castShadow: true });
  loungeChair.traverse((o) => {
    if (o.isMesh) o.userData.skipSupport = true; // raycasts use the smooth lounge_canvas_probe
  });
  islandGroup.add(loungeChair);

  // 8. Vintage Mossy Wooden Bench (Scheme C adult bench: 1.65 W x 0.64 D x 0.87 H, seat ~0.44 m)
  const BN = ERGONOMIC_STANDARDS.bench;
  const bench = gltfs.bench.scene;
  bench.name = "bench";
  bench.scale.set(BN.glbScale[0], BN.glbScale[1], BN.glbScale[2]);
  bench.rotation.y = -0.18;
  groundByBBox(bench, 2.75, 7.55, 0.006);
  stylePiece(bench, { sunDir, maxAnisotropy, castShadow: true });
  // Measure live seat surface Y via vertical raycast on scaled bench mesh so seat probe & solver match to 0.0 mm
  bench.updateMatrixWorld(true);
  let measuredSeatWorldY = bench.position.y + BN.seatHeightM;
  const seatSamples = [];
  for (const lx of [-0.30, 0.0, 0.30]) {
    for (const lz of [0.02, 0.08, 0.14]) {
      const wp = new THREE.Vector3(lx, 1.5, lz).applyMatrix4(bench.matrixWorld);
      _gRay.set(new THREE.Vector3(wp.x, bench.position.y + 1.2, wp.z), _gDown);
      const hits = _gRay.intersectObject(bench, true);
      for (const h of hits) {
        const relY = h.point.y - bench.position.y;
        if (h.object.isMesh && relY > 0.32 && relY < 0.56) {
          seatSamples.push(h.point.y);
          break;
        }
      }
    }
  }
  if (seatSamples.length > 0) {
    seatSamples.sort((a, b) => a - b);
    measuredSeatWorldY = seatSamples[Math.floor(seatSamples.length * 0.5)];
  }
  bench.userData.measuredSeatHeightM = measuredSeatWorldY - bench.position.y;
  // Also measure exact seat front edge Z in bench-local scaled meters so child knees clear the real wood plank
  let maxSeatFrontLocalZ = 0.312;
  const invBenchMat = bench.matrixWorld.clone().invert();
  const _bv = new THREE.Vector3();
  let foundFront = -Infinity;
  bench.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const pa = o.geometry.attributes.position;
    for (let i = 0; i < pa.count; i += 2) {
      _bv.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld);
      const relY = _bv.y - bench.position.y;
      if (relY > 0.36 && relY < 0.48) {
        _bv.applyMatrix4(invBenchMat);
        const sx = _bv.x * BN.glbScale[0];
        const sz = _bv.z * BN.glbScale[2];
        if (Math.abs(sx) < 0.55 && sz > foundFront) foundFront = sz;
      }
    }
  });
  if (foundFront > 0.18 && foundFront < 0.42) maxSeatFrontLocalZ = foundFront;
  bench.userData.measuredSeatFrontZM = +maxSeatFrontLocalZ.toFixed(4);
  bench.traverse((o) => {
    if (o.isMesh) o.userData.skipSupport = true;
  });
  const benchSeatProbe = new THREE.Mesh(
    new THREE.PlaneGeometry(1.48 / BN.glbScale[0], 0.44 / BN.glbScale[2]),
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  );
  benchSeatProbe.name = "bench_seat_probe";
  benchSeatProbe.rotation.x = -Math.PI / 2;
  benchSeatProbe.position.set(0, bench.userData.measuredSeatHeightM / BN.glbScale[1], 0.06);
  benchSeatProbe.userData.skipSupport = false;
  bench.add(benchSeatProbe);
  islandGroup.add(bench);

  // 8b. Ergonomic Coastal Stone Steps (S0: 17 steps, riser ~0.1355 m, tread ~0.30 m, width 1.25 m)
  const stoneSteps = createErgonomicStoneSteps();
  stoneSteps.name = "stone_steps";
  islandGroup.add(stoneSteps);

  // 9. Coconut Palm Grove (6 varied scale/rotation palms with gentle frond sway)
  const palmTemplate = gltfs.coconut_palm.scene;
  stylePiece(palmTemplate, { sunDir, maxAnisotropy, isPalm: true, castShadow: true });

  const palmPlacements = [
    { pos: [8.2, 0.18, 5.1], scale: 1.05, rotY: 0.45, leanZ: -0.05 },
    { pos: [8.4, 1.38, -1.2], scale: 0.94, rotY: 2.15, leanZ: 0.04 },
    { pos: [-8.0, 0.18, 5.2], scale: 1.08, rotY: -0.75, leanZ: 0.06 },
    { pos: [-7.0, 1.32, 0.0], scale: 0.90, rotY: 1.55, leanZ: -0.04 },
    { pos: [3.8, 3.12, -4.8], scale: 0.96, rotY: -2.20, leanZ: 0.03 },
    { pos: [-6.1, 2.38, -5.8], scale: 0.86, rotY: 0.95, leanZ: 0.05 },
  ];

  palmPlacements.forEach((p, idx) => {
    const palm = idx === 0 ? palmTemplate : palmTemplate.clone(true);
    palm.name = `coconut_palm_${idx + 1}`;
    palm.position.set(p.pos[0], p.pos[1], p.pos[2]);
    palm.scale.setScalar(p.scale);
    palm.rotation.set(0, p.rotY, p.leanZ);
    islandGroup.add(palm);
  });

  // 10. Tasteful Watercolor Animations: Campfire FX, Lighthouse Glow/Beam, Cabin Warmth
  const campfireFX = createCampfireFX(campfire.position);
  campfireFX.group.scale.setScalar(0.82);
  const lighthouseFX = createLighthouseFX(lighthouse.position);
  const cabinFX = createCabinWarmthFX(cabin.position, cabin.rotation.y, cabinScale);
  islandGroup.add(campfireFX.group, lighthouseFX.group, cabinFX.group);

  scene.add(islandGroup);

  return {
    group: islandGroup,
    islandBase,
    pier,
    lighthouse,
    cabin,
    campfire,
    campfireLog,
    loungeChair,
    bench,
    stoneSteps,
    campfireFX,
    lighthouseFX,
    cabinFX,
    setBeaconEnabled(on) {
      lighthouseFX.setEnabled(on);
    },
    update(elapsed) {
      campfireFX.update(elapsed);
      lighthouseFX.update(elapsed);
      cabinFX.update(elapsed);
    },
  };
}
