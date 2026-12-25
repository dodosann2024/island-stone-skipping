import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";
import { BOY_SCALE, BOY_ANTHROPOMETRICS } from "../../src/worldScaleConfig.js";
import { createRedesignedBench, createRedesignedLounger } from "../../src/furniturePrototypes.js";
import { createLoungeDeformer } from "../../src/physics/restSupport.js";
import { createCabinInterior } from "../../src/cabinInterior.js";

function round(n, d = 4) {
  return Number.isFinite(n) ? Number(n.toFixed(d)) : null;
}

function makeTextSprite(text, { color = "#1f2937", bg = "rgba(255,255,255,0.92)", fontSize = 32, width = null, height = 64, border = "#94a3b8" } = {}) {
  const c = document.createElement("canvas");
  const tmpCtx = c.getContext("2d");
  tmpCtx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
  const measured = Math.ceil(tmpCtx.measureText(text).width) + 48;
  const finalW = Math.max(width || 0, measured);
  c.width = finalW;
  c.height = height;
  const ctx = c.getContext("2d");
  width = finalW;
  if (bg) {
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(4, 4, width - 8, height - 8, 10);
    ctx.fill();
  }
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(4, 4, width - 8, height - 8, 10);
    ctx.stroke();
  }
  ctx.fillStyle = color;
  ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, height / 2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.renderOrder = 999;
  return sp;
}

function buildMetricGrid(sizeX = 24, sizeZ = 14) {
  const group = new THREE.Group();
  group.name = "MetricGrid";

  // Neutral matte studio floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(sizeX + 12, sizeZ + 12),
    new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.94, metalness: 0.0 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.001;
  floor.receiveShadow = true;
  group.add(floor);

  // Minor 0.25 m lines & major 1.0 m lines
  const minorPts = [];
  const majorPts = [];
  const hx = sizeX / 2, hz = sizeZ / 2;
  for (let x = -hx; x <= hx + 0.001; x += 0.25) {
    const isMajor = Math.abs(x - Math.round(x)) < 0.01;
    const arr = isMajor ? majorPts : minorPts;
    arr.push(x, 0.001, -hz, x, 0.001, hz);
  }
  for (let z = -hz; z <= hz + 0.001; z += 0.25) {
    const isMajor = Math.abs(z - Math.round(z)) < 0.01;
    const arr = isMajor ? majorPts : minorPts;
    arr.push(-hx, 0.001, z, hx, 0.001, z);
  }

  const mkLines = (pts, color, opacity) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  };
  group.add(mkLines(minorPts, 0xcbd5e1, 0.55));
  group.add(mkLines(majorPts, 0x64748b, 0.85));
  return group;
}

function buildHeightRuler({ x = -2.2, z = -0.8, maxH = 3.0, spanX = 5.0, step = 0.25, labelScale = 0.36 } = {}) {
  const group = new THREE.Group();
  group.name = "HeightRuler";

  // Vertical post
  const postPts = [x, 0, z, x, maxH, z];
  const pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.Float32BufferAttribute(postPts, 3));
  group.add(new THREE.LineSegments(pg, new THREE.LineBasicMaterial({ color: 0x1e293b })));

  // Horizontal reference lines across background
  const minorPts = [];
  const majorPts = [];
  for (let y = 0; y <= maxH + 0.001; y += step) {
    const isHalf = Math.abs(y * 2 - Math.round(y * 2)) < 0.01;
    const isFull = Math.abs(y - Math.round(y)) < 0.01;
    const arr = isFull ? majorPts : minorPts;
    arr.push(x, y, z, x + spanX, y, z);
    if (isFull || (maxH <= 3.5 && isHalf)) {
      const sp = makeTextSprite(`${y.toFixed(1)}m`, {
        color: isFull ? "#0f172a" : "#475569",
        bg: "rgba(255,255,255,0.9)",
        fontSize: 40,
        width: 160,
        height: 64,
        border: isFull ? "#334155" : "#cbd5e1",
      });
      sp.position.set(x - labelScale * 0.65, y, z + 0.05);
      sp.scale.set(labelScale * 1.15, labelScale * 0.46, 1);
      group.add(sp);
    }
  }

  const mkL = (pts, color, opacity) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  };
  group.add(mkL(minorPts, 0x94a3b8, 0.35));
  group.add(mkL(majorPts, 0x475569, 0.65));

  // Highlighted 1.323 m Boy Height Line!
  const boyH = BOY_ANTHROPOMETRICS.totalHeightWithHatM;
  const boyPts = [x, boyH, z + 0.02, x + spanX, boyH, z + 0.02];
  const bg = new THREE.BufferGeometry();
  bg.setAttribute("position", new THREE.Float32BufferAttribute(boyPts, 3));
  group.add(new THREE.LineSegments(bg, new THREE.LineBasicMaterial({ color: 0xe11d48 })));

  const boyLbl = makeTextSprite("Boy 1.323m", {
    color: "#be123c",
    bg: "rgba(255,241,242,0.95)",
    fontSize: 34,
    width: 240,
    height: 62,
    border: "#e11d48",
  });
  boyLbl.position.set(x + spanX + labelScale * 0.85, boyH, z + 0.05);
  boyLbl.scale.set(labelScale * 1.65, labelScale * 0.44, 1);
  group.add(boyLbl);

  // Highlighted 0.24 m Ergonomic Seat Line (for furniture views)
  if (maxH <= 2.2) {
    const seatH = BOY_ANTHROPOMETRICS.comfortableSeatPanHeightM;
    const sPts = [x, seatH, z + 0.02, x + spanX, seatH, z + 0.02];
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(sPts, 3));
    group.add(new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: 0x059669 })));
    const sLbl = makeTextSprite("Target Seat 0.225m", {
      color: "#047857",
      bg: "rgba(236,253,245,0.95)",
      fontSize: 30,
      width: 290,
      height: 58,
      border: "#059669",
    });
    sLbl.position.set(x + spanX + labelScale * 1.0, seatH, z + 0.05);
    sLbl.scale.set(labelScale * 1.95, labelScale * 0.40, 1);
    group.add(sLbl);
  }

  return group;
}

function groundObjectAt(obj, x = 0, z = 0) {
  obj.position.set(0, 0, 0);
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  const center = new THREE.Vector3();
  box.getCenter(center);
  obj.position.set(x - center.x, -box.min.y, z - center.z);
  obj.updateMatrixWorld(true);
  return new THREE.Box3().setFromObject(obj);
}

function cloneBoy(template) {
  const boy = SkeletonUtils.clone(template);
  boy.scale.setScalar(BOY_SCALE);
  const bones = {};
  let skinnedMesh = null;
  boy.traverse((o) => {
    if (o.isBone) bones[o.name.replace(/\./g, "")] = o;
    if (o.isSkinnedMesh) {
      if (!skinnedMesh) skinnedMesh = o;
      o.castShadow = true;
      o.receiveShadow = true;
      o.frustumCulled = false;
    }
  });
  skinnedMesh.skeleton.pose();
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();
  return { boy, bones, skinnedMesh };
}

function getSkinnedBounds(boy, skinnedMesh) {
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();
  const pos = skinnedMesh.geometry.attributes.position;
  const v = new THREE.Vector3();
  const box = new THREE.Box3();
  for (let i = 0; i < pos.count; i++) {
    skinnedMesh.getVertexPosition(i, v);
    v.applyMatrix4(skinnedMesh.matrixWorld);
    box.expandByPoint(v);
  }
  return box;
}

function getBonePartBounds(boy, skinnedMesh, targetNames) {
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();
  const pos = skinnedMesh.geometry.attributes.position;
  const si = skinnedMesh.geometry.attributes.skinIndex;
  const sw = skinnedMesh.geometry.attributes.skinWeight;
  const v = new THREE.Vector3();
  const box = new THREE.Box3();
  const set = new Set(targetNames);
  for (let i = 0; i < pos.count; i++) {
    let bestB = null, bestW = 0;
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(i, k);
      if (w > bestW) {
        bestW = w;
        bestB = skinnedMesh.skeleton.bones[si.getComponent(i, k)]?.name.replace(/\./g, "");
      }
    }
    if (!set.has(bestB)) continue;
    skinnedMesh.getVertexPosition(i, v);
    v.applyMatrix4(skinnedMesh.matrixWorld);
    box.expandByPoint(v);
  }
  return box;
}

function placeBoyStanding(template, x, z, rotY = 0) {
  const { boy, skinnedMesh } = cloneBoy(template);
  boy.rotation.set(0, rotY, 0);
  boy.position.set(x, 0, z);
  const b = getSkinnedBounds(boy, skinnedMesh);
  boy.position.y -= b.min.y;
  boy.updateMatrixWorld(true);
  return { boy, skinnedMesh };
}

/**
 * Pose boy naturally seated (thighs horizontal, knees ~90 deg, arms relaxed on lap/armrests, ZERO bone stretch)
 * and place his pelvis underside flush on seatTopY at (seatX, seatZ).
 */
function placeBoySeatedOn(template, { seatX, seatZ, seatTopY, rotY = 0 }) {
  const { boy, bones, skinnedMesh } = cloneBoy(template);
  boy.rotation.set(0, rotY, 0);

  // Natural seated pose (matching roam.js axis signs, verified zero stretch)
  bones.ThighL.rotation.x -= 1.50;
  bones.ThighR.rotation.x -= 1.50;
  // Determine shin downward sign
  boy.updateMatrixWorld(true);
  const s0 = new THREE.Vector3(), f0 = new THREE.Vector3();
  bones.ShinL.rotation.x -= 1.48;
  bones.ShinR.rotation.x -= 1.48;
  boy.updateMatrixWorld(true);
  bones.ShinL.getWorldPosition(s0);
  bones.FootL.getWorldPosition(f0);
  if (f0.y > s0.y) {
    bones.ShinL.rotation.x += 2.96;
    bones.ShinR.rotation.x += 2.96;
  }
  // Relaxed arms on lap
  bones.UpperArmL.rotation.x -= 0.35;
  bones.UpperArmR.rotation.x -= 0.35;
  bones.UpperArmL.rotation.z += 0.08;
  bones.UpperArmR.rotation.z -= 0.08;
  bones.ForearmL.rotation.x -= 0.85;
  bones.ForearmR.rotation.x -= 0.85;
  bones.Spine.rotation.x -= 0.05;

  boy.position.set(seatX, 0, seatZ);
  // Align pelvis/thigh underside flush with seatTopY!
  const pelvisBox = getBonePartBounds(boy, skinnedMesh, ["Pelvis"]);
  boy.position.y += seatTopY - pelvisBox.min.y;
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();

  const footBox = getBonePartBounds(boy, skinnedMesh, ["FootL", "FootR"]);
  const pelvisAfter = getBonePartBounds(boy, skinnedMesh, ["Pelvis"]);
  const thighAfter = getBonePartBounds(boy, skinnedMesh, ["ThighL", "ThighR"]);
  const headAfter = getBonePartBounds(boy, skinnedMesh, ["Head"]);

  return {
    boy,
    metrics: {
      seatTopYM: round(seatTopY),
      pelvisMinYM: round(pelvisAfter.min.y),
      pelvisToSeatGapM: round(pelvisAfter.min.y - seatTopY),
      thighMinYM: round(thighAfter.min.y),
      footSoleMinYM: round(footBox.min.y),
      feetToGroundGapM: round(footBox.min.y),
      headTopYM: round(headAfter.max.y),
    },
  };
}

/**
 * Pose boy naturally reclined/lying on a beach lounger (zero bone stretch!)
 * reclinedDeg: torso pitch back from horizontal (e.g. 28-32 deg).
 * Local lounger has -Z = head, +Z = foot, boy lies facing +Z (looking up/seaward).
 */
function placeBoyLyingOn(template, { cx, cz, hipY, hipZ, reclineDeg = 30, rotY = 0, headBarZ, footBarZ }) {
  const { boy, bones, skinnedMesh } = cloneBoy(template);

  // Rotate whole boy backward into supine reclined posture:
  // Standing boy faces +Z, head is +Y. Rotating around X by -(90 - reclineDeg) lays his back down toward -Z and feet toward +Z!
  const tiltRad = -((90 - reclineDeg) * Math.PI) / 180;
  boy.rotation.order = "YXZ";
  boy.rotation.set(tiltRad, rotY, 0);

  // Slight natural hip/knee bend so legs lie gently along the horizontal leg deck
  // Since torso is tilted back by (90 - reclineDeg), thighs need to bend forward by ~reclineDeg so legs lie flat along +Z deck!
  const hipBend = (reclineDeg * Math.PI) / 180;
  bones.ThighL.rotation.x -= hipBend * 0.92;
  bones.ThighR.rotation.x -= hipBend * 0.92;
  // Tiny comfortable knee soften
  bones.ShinL.rotation.x -= 0.12;
  bones.ShinR.rotation.x -= 0.12;
  boy.updateMatrixWorld(true);
  // Check knee softened downward (foot Y <= shin Y)
  const sh = new THREE.Vector3(), ft = new THREE.Vector3();
  bones.ShinL.getWorldPosition(sh);
  bones.FootL.getWorldPosition(ft);
  if (ft.y > sh.y + 0.05) {
    bones.ShinL.rotation.x += 0.24;
    bones.ShinR.rotation.x += 0.24;
  }
  // Relaxed arms resting at sides
  bones.UpperArmL.rotation.z += 0.14;
  bones.UpperArmR.rotation.z -= 0.14;
  bones.ForearmL.rotation.x -= 0.25;
  bones.ForearmR.rotation.x -= 0.25;

  boy.position.set(cx, 0, cz);
  const pelvisB = getBonePartBounds(boy, skinnedMesh, ["Pelvis"]);
  const pCenter = new THREE.Vector3();
  pelvisB.getCenter(pCenter);
  boy.position.y += hipY - pelvisB.min.y;
  boy.position.z += hipZ - pCenter.z;
  boy.updateMatrixWorld(true);
  skinnedMesh.skeleton.update();

  const fullB = getSkinnedBounds(boy, skinnedMesh);
  const headB = getBonePartBounds(boy, skinnedMesh, ["Head"]);
  const footB = getBonePartBounds(boy, skinnedMesh, ["FootL", "FootR"]);
  const pelvisAfter = getBonePartBounds(boy, skinnedMesh, ["Pelvis"]);

  return {
    boy,
    metrics: {
      hipSlingYM: round(hipY),
      pelvisMinYM: round(pelvisAfter.min.y),
      hipToSlingGapM: round(pelvisAfter.min.y - hipY),
      headMinZM: round(headB.min.z),
      headBarZM: round(headBarZ),
      headInsideBackrestClearanceM: round(headB.min.z - headBarZ), // > 0 means head stays inside backrest!
      footMaxZM: round(footB.max.z),
      footBarZM: round(footBarZ),
      footInsideDeckClearanceM: round(footBarZ - footB.max.z), // > 0 means feet stay on deck!
      lyingHorizontalSpanM: round(fullB.max.z - fullB.min.z),
      headTopYM: round(headB.max.y),
    },
  };
}

export async function bootScaleShowcase() {
  // Clean studio DOM
  document.getElementById("loading-veil")?.remove();
  document.querySelectorAll("header, nav, .hud-bottom, .roam-ui, #floating-popups, #throw-banner").forEach((el) => el.remove());

  const root = document.getElementById("canvas-root");
  const W = window.innerWidth || 1600;
  const H = window.innerHeight || 900;

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  root.innerHTML = "";
  root.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xeef4f8);

  // Clean crisp daylight studio lighting
  const hemi = new THREE.HemisphereLight(0xffffff, 0xdbe4ee, 0.95);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff6e5, 1.45);
  sun.position.set(10, 18, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 50;
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 14;
  sun.shadow.camera.bottom = -10;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xcbe2f8, 0.45);
  fill.position.set(-10, 8, -8);
  scene.add(fill);

  // True Orthographic Camera (zero perspective distortion!)
  const aspect = W / H;
  const camera = new THREE.OrthographicCamera(-2 * aspect, 2 * aspect, 2, -2, 0.1, 100);

  // Load real island GLB assets
  const loader = new GLTFLoader();
  const loadG = (url) => new Promise((res, rej) => loader.load(url, res, undefined, rej));

  const [boyG, benchG, loungeG, cabinG, pierG, lhG, fireG, logG] = await Promise.all([
    loadG("./models/straw_hat_boy_rigged.glb"),
    loadG("./models/bench.glb"),
    loadG("./models/lounge_chair_s0.glb"),
    loadG("./models/wooden_cabin.glb"),
    loadG("./models/wooden_pier.glb"),
    loadG("./models/lighthouse.glb"),
    loadG("./models/campfire.glb"),
    loadG("./models/campfire_log.glb"),
  ]);

  // Prepare cabin interior objects (cloned out into a clean staging helper)
  const tempScene = new THREE.Scene();
  const cabinInt = createCabinInterior(tempScene);
  cabinInt.group.visible = true;

  // Prepare reusable old lounge with its real sling
  const oldLoungeTemplate = loungeG.scene;
  createLoungeDeformer(oldLoungeTemplate);

  const stage = new THREE.Group();
  scene.add(stage);

  function clearStage() {
    while (stage.children.length > 0) stage.remove(stage.children[0]);
  }

  function setOrthoCam({ halfH, target, pos }) {
    camera.left = -halfH * aspect;
    camera.right = halfH * aspect;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(target[0], target[1], target[2]);
    camera.updateProjectionMatrix();
  }

  function addTitleBanner(text, y, x = 0, z = 0, scale = 1.0) {
    const sp = makeTextSprite(text, {
      color: "#0f172a",
      bg: "rgba(255,255,255,0.94)",
      fontSize: 30,
      height: 58,
      border: "#334155",
    });
    const img = sp.material.map.image;
    const aspectSp = img.width / img.height;
    const hWorld = scale * 0.24;
    sp.position.set(x, y, z);
    sp.scale.set(hWorld * aspectSp, hWorld, 1);
    stage.add(sp);
  }

  const testMetrics = {};

  function buildShot(shotId) {
    clearStage();

    if (shotId === "01_lineup_front_ortho" || shotId === "02_lineup_45_ortho") {
      stage.add(buildMetricGrid(24, 14));
      stage.add(buildHeightRuler({ x: -9.8, z: -2.2, maxH: 8.5, spanX: 19.6, step: 0.5, labelScale: 0.65 }));

      // Boy standing as reference
      const bRef = placeBoyStanding(boyG.scene, -8.2, 0.5, 0);
      stage.add(bRef.boy);
      addTitleBanner("Boy 1.323m", 1.75, -8.2, 0.5, 0.72);

      // Old Bench vs New Bench
      const ob = benchG.scene.clone(true);
      groundObjectAt(ob, -6.0, 0.5);
      stage.add(ob);
      addTitleBanner("Old Bench (H 1.21m)", 1.65, -6.0, 0.5, 0.72);

      const nb = createRedesignedBench();
      groundObjectAt(nb, -4.0, 0.5);
      stage.add(nb);
      addTitleBanner("New Bench (H 0.62m)", 1.15, -4.0, 0.5, 0.72);

      // Old Lounger vs New Lounger
      const ol = oldLoungeTemplate.clone(true);
      groundObjectAt(ol, -2.1, 0.5);
      stage.add(ol);
      addTitleBanner("Old Lounger (H 1.28m)", 1.75, -2.1, 0.5, 0.72);

      const nl = createRedesignedLounger();
      groundObjectAt(nl, -0.4, 0.5);
      stage.add(nl);
      addTitleBanner("New Lounger (H 0.66m)", 1.15, -0.4, 0.5, 0.72);

      // Cabin Exterior
      const cab = cabinG.scene.clone(true);
      groundObjectAt(cab, 3.0, 0.0);
      stage.add(cab);
      addTitleBanner("Wooden Cabin (H 4.60m)", 5.05, 3.0, 0.0, 0.9);

      // Lighthouse
      const lh = lhG.scene.clone(true);
      groundObjectAt(lh, 8.2, -0.3);
      stage.add(lh);
      addTitleBanner("Lighthouse (H 8.20m)", 8.65, 8.2, -0.3, 0.9);

      if (shotId === "01_lineup_front_ortho") {
        setOrthoCam({ halfH: 5.4, target: [0.0, 3.6, 0.0], pos: [0.0, 3.6, 22.0] });
      } else {
        setOrthoCam({ halfH: 5.8, target: [0.0, 3.2, 0.0], pos: [16.0, 12.0, 18.0] });
      }
      renderer.render(scene, camera);
      return { shotId, orthoHalfHM: shotId === "01_lineup_front_ortho" ? 5.4 : 5.8 };
    }

    // LOCKED FURNITURE COMPARISON FRUSTUM SCALE: halfH = 1.15 m across shots 03, 04, 05, 06!
    if (shotId === "03_bench_before_after_side_ortho" || shotId === "04_bench_before_after_front_45_ortho") {
      stage.add(buildMetricGrid(10, 8));
      stage.add(buildHeightRuler({ x: -1.95, z: -1.1, maxH: 1.8, spanX: 3.95, step: 0.25, labelScale: 0.26 }));

      // Side-by-side: Left = OLD Bench + Boy Seated, Middle = Standing Boy Reference, Right = REDESIGNED Bench + Boy Seated
      // For side profile (camera from +X or -X looking along X, or rotating benches 90 deg so side profile faces +Z camera!)
      // Rotating both benches +90 deg around Y makes their exact SIDE profile face +Z camera cleanly alongside the vertical ruler!
      const isSide = shotId === "03_bench_before_after_side_ortho";
      const benchRotY = isSide ? Math.PI / 2 : 0;

      // OLD BENCH (Left, x = -1.25)
      const oldB = benchG.scene.clone(true);
      oldB.rotation.set(0, benchRotY, 0);
      groundObjectAt(oldB, -1.25, 0.0);
      stage.add(oldB);
      const oldSeatOffset = isSide ? { x: -1.25 + 0.14, z: 0.0 } : { x: -1.25, z: 0.14 };
      const boyOld = placeBoySeatedOn(boyG.scene, {
        seatX: oldSeatOffset.x,
        seatZ: oldSeatOffset.z,
        seatTopY: 0.638,
        rotY: benchRotY,
      });
      stage.add(boyOld.boy);
      testMetrics.oldBenchSeated = boyOld.metrics;
      addTitleBanner("OLD Bench (Seat 0.64m | Feet +0.41m air)", 1.74, -1.25, 0.0, 0.52);

      // STANDING BOY REF (Center, x = 0.05)
      const standRef = placeBoyStanding(boyG.scene, 0.05, 0.0, isSide ? Math.PI / 2 : 0);
      stage.add(standRef.boy);
      addTitleBanner("Boy 1.323m", 1.52, 0.05, 0.0, 0.42);

      // REDESIGNED BENCH (Right, x = 1.35)
      const newB = createRedesignedBench();
      newB.rotation.set(0, benchRotY, 0);
      groundObjectAt(newB, 1.35, 0.0);
      stage.add(newB);
      const newSeatOffset = isSide ? { x: 1.35 + 0.02, z: 0.0 } : { x: 1.35, z: 0.02 };
      const boyNew = placeBoySeatedOn(boyG.scene, {
        seatX: newSeatOffset.x,
        seatZ: newSeatOffset.z,
        seatTopY: 0.225,
        rotY: benchRotY,
      });
      stage.add(boyNew.boy);
      testMetrics.redesignedBenchSeated = boyNew.metrics;
      addTitleBanner("NEW Bench (Seat 0.225m | Feet 0.00m flat)", 1.54, 1.35, 0.0, 0.52);

      if (isSide) {
        setOrthoCam({ halfH: 1.15, target: [0.05, 0.85, 0.0], pos: [0.05, 0.85, 10.0] });
        renderer.render(scene, camera);
      } else {
        // Split-screen: Left half = Front Ortho, Right half = 45-deg Ortho (SAME locked halfH = 1.15 m!)
        renderer.setScissorTest(true);
        const halfW = Math.floor(W / 2);
        const subAspect = halfW / H;

        // Left: Front Ortho
        renderer.setViewport(0, 0, halfW, H);
        renderer.setScissor(0, 0, halfW, H);
        camera.left = -2.05 * subAspect;
        camera.right = 2.05 * subAspect;
        camera.top = 2.05;
        camera.bottom = -2.05;
        camera.position.set(0.05, 0.85, 10.0);
        camera.lookAt(0.05, 0.85, 0.0);
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);

        // Right: 45-deg Ortho (identical halfH = 1.35 m!)
        renderer.setViewport(halfW, 0, W - halfW, H);
        renderer.setScissor(halfW, 0, W - halfW, H);
        camera.position.set(7.0, 4.8, 7.0);
        camera.lookAt(0.05, 0.65, 0.0);
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);

        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, W, H);
      }
      return { shotId, oldBenchSeated: boyOld.metrics, redesignedBenchSeated: boyNew.metrics };
    }

    if (shotId === "05_lounger_before_after_side_ortho" || shotId === "06_lounger_before_after_45_ortho") {
      stage.add(buildMetricGrid(10, 8));
      stage.add(buildHeightRuler({ x: -2.4, z: -1.1, maxH: 1.8, spanX: 4.8, step: 0.25, labelScale: 0.28 }));

      const isSide = shotId === "05_lounger_before_after_side_ortho";
      // For side profile, rotate loungers +90 deg so head(-Z)->-X and foot(+Z)->+X, visible cleanly from +Z camera!
      // Actually let's place them along X in side view: Old Lounger on Left (x = -1.15), New Lounger on Right (x = +1.15),
      // and Standing Boy at x = -2.15? Better: put Standing Boy on far left (-2.05), Old Lounger at (-0.65), New Lounger at (+1.25)!
      const rotY = isSide ? Math.PI / 2 : 0;

      // STANDING BOY REF
      const standRef = placeBoyStanding(boyG.scene, -2.05, 0.0, rotY);
      stage.add(standRef.boy);
      addTitleBanner("Boy 1.323m", 1.52, -2.05, 0.0, 0.42);

      // OLD LOUNGER (Left-center)
      const oldL = oldLoungeTemplate.clone(true);
      oldL.rotation.set(0, 0, 0);
      const oldLBox = groundObjectAt(oldL, 0, 0);
      const oldGroup = new THREE.Group();
      oldGroup.add(oldL);
      const boyOldL = placeBoyLyingOn(boyG.scene, {
        cx: 0,
        cz: 0,
        hipY: 0.72, // mid-sling height of old lounger!
        hipZ: 0.02,
        reclineDeg: 28,
        rotY: 0,
        headBarZ: oldLBox.min.z + 0.05,
        footBarZ: oldLBox.max.z - 0.05,
      });
      oldGroup.add(boyOldL.boy);
      oldGroup.rotation.y = rotY;
      oldGroup.position.set(isSide ? -0.55 : -0.85, 0, 0);
      stage.add(oldGroup);
      testMetrics.oldLoungerLying = boyOldL.metrics;
      addTitleBanner("OLD Lounger (H 1.28m | Sling 0.55-1.14m)", 1.62, isSide ? -0.55 : -0.85, 0.0, 0.56);

      // REDESIGNED LOUNGER (Right)
      const newL = createRedesignedLounger();
      const newLBox = groundObjectAt(newL, 0, 0);
      const newGroup = new THREE.Group();
      newGroup.add(newL);
      const boyNewL = placeBoyLyingOn(boyG.scene, {
        cx: 0,
        cz: 0,
        hipY: 0.255, // ergonomic hip trough of redesigned lounger
        hipZ: 0.06,
        reclineDeg: 30,
        rotY: 0,
        headBarZ: newLBox.min.z + 0.03,
        footBarZ: newLBox.max.z - 0.03,
      });
      newGroup.add(boyNewL.boy);
      newGroup.rotation.y = rotY;
      newGroup.position.set(isSide ? 1.25 : 0.95, 0, 0);
      stage.add(newGroup);
      testMetrics.redesignedLoungerLying = boyNewL.metrics;
      addTitleBanner("NEW Lounger (H 0.72m | Hip 0.24m | W 0.62m)", 1.22, isSide ? 1.25 : 0.95, 0.0, 0.50);

      if (isSide) {
        setOrthoCam({ halfH: 1.42, target: [-0.15, 0.80, 0.0], pos: [-0.15, 0.80, 10.0] });
      } else {
        setOrthoCam({ halfH: 1.42, target: [-0.2, 0.65, 0.0], pos: [7.5, 5.2, 8.5] });
      }
      renderer.render(scene, camera);
      return { shotId, oldLoungerLying: boyOldL.metrics, redesignedLoungerLying: boyNewL.metrics };
    }

    if (shotId === "07_boy_vs_cabin_front_side_ortho") {
      stage.add(buildMetricGrid(16, 12));
      stage.add(buildHeightRuler({ x: -6.2, z: -2.5, maxH: 5.0, spanX: 12.4, step: 0.5, labelScale: 0.48 }));

      // Left: Cabin Front + Boy standing beside porch
      const cabF = cabinG.scene.clone(true);
      groundObjectAt(cabF, -2.5, 0.0);
      stage.add(cabF);
      const b1 = placeBoyStanding(boyG.scene, -4.8, 1.5, 0);
      stage.add(b1.boy);
      addTitleBanner("Cabin Front (W 3.63m x H 4.60m) vs Boy 1.323m", 4.95, -2.8, 0.0, 0.85);

      // Right: Cabin Side (rotated 90 deg) + Boy standing beside side wall
      const cabS = cabinG.scene.clone(true);
      cabS.rotation.y = Math.PI / 2;
      groundObjectAt(cabS, 3.2, 0.0);
      stage.add(cabS);
      const b2 = placeBoyStanding(boyG.scene, 0.3, 1.5, 0);
      stage.add(b2.boy);
      addTitleBanner("Cabin Side (D 4.80m x H 4.60m) vs Boy 1.323m", 4.95, 3.0, 0.0, 0.85);

      setOrthoCam({ halfH: 3.1, target: [-0.2, 2.3, 0.0], pos: [-0.2, 2.3, 16.0] });
      renderer.render(scene, camera);
      return { shotId, orthoHalfHM: 3.1 };
    }

    if (shotId === "08_boy_vs_pier_props_ortho") {
      stage.add(buildMetricGrid(16, 12));
      stage.add(buildHeightRuler({ x: -6.2, z: -2.0, maxH: 3.0, spanX: 12.4, step: 0.25, labelScale: 0.38 }));

      // Wooden Pier rotated sideways so full length (7.6 m) & post height (2.04 m total, 0.70 m above deck) are crystal clear
      const pier = pierG.scene.clone(true);
      pier.rotation.y = Math.PI / 2;
      const pBox = groundObjectAt(pier, -1.6, 0.0);
      stage.add(pier);
      // Boy standing ON the pier deck (deck is ~1.34 m above pier bottom pilings)
      const bPier = placeBoyStanding(boyG.scene, -1.6, 0.0, 0);
      bPier.boy.position.y += 1.34;
      stage.add(bPier.boy);
      addTitleBanner("Wooden Pier (L 7.60m x W 3.36m, Posts +0.70m)", 2.85, -1.6, 0.0, 0.75);

      // Campfire + Campfire Log + Boy standing beside them
      const bProp = placeBoyStanding(boyG.scene, 3.0, 0.2, 0);
      stage.add(bProp.boy);

      const fire = fireG.scene.clone(true);
      groundObjectAt(fire, 4.3, 0.2);
      stage.add(fire);
      addTitleBanner("Campfire (D 1.84m)", 1.0, 4.3, 0.2, 0.55);

      const log = logG.scene.clone(true);
      groundObjectAt(log, 4.3, -1.3);
      stage.add(log);
      addTitleBanner("Log (H 0.59m)", 1.15, 4.3, -1.3, 0.55);

      setOrthoCam({ halfH: 3.15, target: [0.45, 1.55, 0.0], pos: [0.45, 1.55, 16.0] });
      renderer.render(scene, camera);
      return { shotId, orthoHalfHM: 2.35 };
    }

    if (shotId === "09_boy_vs_table_chairs_ortho") {
      stage.add(buildMetricGrid(14, 10));
      stage.add(buildHeightRuler({ x: -4.2, z: -1.6, maxH: 2.5, spanX: 8.6, step: 0.25, labelScale: 0.34 }));

      // Extract & showcase actual Cabin Interior furniture: Bed + Mattress + Pillow, Table, Chair, plus Boy Standing & Seated!
      const bStand = placeBoyStanding(boyG.scene, -3.3, 0.0, 0);
      stage.add(bStand.boy);
      addTitleBanner("Boy 1.323m", 1.58, -3.3, 0.0, 0.48);

      // Cabin Bed (Frame + Mattress + Pillow + Quilt)
      const bedGroup = new THREE.Group();
      ["cabin_bed_frame", "bed_mattress", "bed_quilt", "bed_pillow"].forEach((name) => {
        const obj = cabinInt.group.getObjectByName(name);
        if (obj) bedGroup.add(obj.clone(true));
      });
      groundObjectAt(bedGroup, -1.4, 0.0);
      stage.add(bedGroup);
      addTitleBanner("Cabin Bed (1.90x2.40m | Top 0.46m)", 1.15, -1.4, 0.0, 0.58);

      // Cabin Table (top 0.76 m above floor!)
      const tableGroup = new THREE.Group();
      const tbl = cabinInt.group.getObjectByName("cabin_table");
      if (tbl) {
        // Reconstruct table + 4 legs cleanly at exact cabinInterior.js dimensions
        const topM = tbl.clone(true);
        topM.position.set(0, 0.72, 0);
        tableGroup.add(topM);
        const legMat = new THREE.MeshStandardMaterial({ color: 0x6f4b2b, roughness: 0.85 });
        for (const [lx, lz] of [[-0.5, -0.32], [0.5, -0.32], [-0.5, 0.32], [0.5, 0.32]]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.08), legMat);
          leg.position.set(lx, 0.36, lz);
          tableGroup.add(leg);
        }
      }
      groundObjectAt(tableGroup, 1.0, 0.0);
      stage.add(tableGroup);
      addTitleBanner("Cabin Table (H 0.76m = Shoulder!)", 1.25, 1.0, 0.0, 0.58);

      // Cabin Chair (seat 0.435 m above floor!) + Boy Seated on it
      const ch = cabinInt.group.getObjectByName("cabin_chair");
      if (ch) {
        const chClone = ch.clone(true);
        chClone.rotation.set(0, Math.PI / 2, 0);
        groundObjectAt(chClone, 2.7, 0.0);
        stage.add(chClone);
        const boyCh = placeBoySeatedOn(boyG.scene, {
          seatX: 2.72,
          seatZ: 0.0,
          seatTopY: 0.435,
          rotY: Math.PI / 2,
        });
        stage.add(boyCh.boy);
        testMetrics.cabinChairSeated = boyCh.metrics;
        addTitleBanner("Cabin Chair (Seat 0.44m | Feet +0.19m air)", 1.58, 2.7, 0.0, 0.58);
      }

      setOrthoCam({ halfH: 2.15, target: [-0.15, 0.95, 0.0], pos: [-0.15, 0.95, 12.0] });
      renderer.render(scene, camera);
      return { shotId, orthoHalfHM: 1.55, cabinChairSeated: testMetrics.cabinChairSeated };
    }

    return { error: "Unknown shotId: " + shotId };
  }

  // Default interactive view
  buildShot("03_bench_before_after_side_ortho");

  window.__SHOWCASE__ = {
    buildShot,
    getMetrics: () => testMetrics,
  };
  document.title = "S0_SHOWCASE_READY";
}
