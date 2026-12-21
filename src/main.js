import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { SparkRenderer, SplatMesh } from "@sparkjsdev/spark";
import { createWaterShimmer, createPollenMotes } from "./water.js";
import { StoneSkippingSystem } from "./skipping.js";
import { WaterAudio } from "./audio.js";

// --- Exact Calibrated Hero Coordinates (Water Plane = Horizontal y = 0) ---
const HERO_CAM_POS = new THREE.Vector3(0.0, 4.560, 0.0);
const HERO_TARGET_DESKTOP = new THREE.Vector3(0.044, 0.0, -4.487);
// Gently shift target right on narrow portrait screens so the wooden pier & boy sit beautifully in frame
const HERO_TARGET_MOBILE = new THREE.Vector3(1.18, 0.0, -3.55);

// Visually fine-tuned pier tip center deck coordinates (both sandals planted squarely on wooden planks)
const BOY_POS = new THREE.Vector3(1.56, 0.342, -2.95);
const BOY_TARGET_HEIGHT = 0.62; // world units tall
const BOY_BASE_YAW = -0.58; // facing diagonally toward the open turquoise shallow water

const MAX_AZIMUTH_DELTA = THREE.MathUtils.degToRad(7);
const MAX_POLAR_DELTA = THREE.MathUtils.degToRad(5);

const container = document.getElementById("canvas-root");
const loadingVeil = document.getElementById("loading-veil");
const hintText = document.getElementById("hint-text");
const skipBadge = document.getElementById("skip-badge");
const skipCountEl = document.getElementById("skip-count");
const btnSound = document.getElementById("btn-sound");
const iconSoundOff = document.getElementById("icon-sound-off");
const iconSoundOn = document.getElementById("icon-sound-on");
const btnReset = document.getElementById("btn-reset");

function isMobilePortrait() {
  return window.innerWidth < window.innerHeight && window.innerWidth < 700;
}

function getHeroTarget() {
  return isMobilePortrait() ? HERO_TARGET_MOBILE.clone() : HERO_TARGET_DESKTOP.clone();
}

// --- Scene & Renderer ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdce8e4);

const camera = new THREE.PerspectiveCamera(
  40.5,
  window.innerWidth / window.innerHeight,
  0.08,
  120
);
camera.position.copy(HERO_CAM_POS);

const renderer = new THREE.WebGLRenderer({
  antialias: false,
  powerPreference: "high-performance",
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

// SparkRenderer added before SplatMesh
const spark = new SparkRenderer({ renderer });
scene.add(spark);

// --- Warm Watercolor Sunlight & Bounce Lighting (for GLB boy & pebbles) ---
const sunLight = new THREE.DirectionalLight(0xfff2d2, 1.62);
sunLight.position.set(-4.5, 8.5, -1.5); // Upper-left matching splat shadows
scene.add(sunLight);

const hemiLight = new THREE.HemisphereLight(0xf4f9f6, 0x7b9384, 1.05);
scene.add(hemiLight);

const waterBounceLight = new THREE.DirectionalLight(0x9ce2d8, 0.38);
waterBounceLight.position.set(1.5, -1.5, -1.0);
scene.add(waterBounceLight);

// --- Tightly Clamped OrbitControls + Gentle Ambient Parallax ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enablePan = false;
controls.enableZoom = false;
controls.rotateSpeed = 0.42;

const baseSpherical = new THREE.Spherical();
const baseTarget = new THREE.Vector3();

function applyHeroFraming(resetCamera = true) {
  baseTarget.copy(getHeroTarget());
  controls.target.copy(baseTarget);
  if (resetCamera) {
    camera.position.copy(HERO_CAM_POS);
  }
  const offset = HERO_CAM_POS.clone().sub(baseTarget);
  baseSpherical.setFromVector3(offset);

  controls.minAzimuthAngle = baseSpherical.theta - MAX_AZIMUTH_DELTA;
  controls.maxAzimuthAngle = baseSpherical.theta + MAX_AZIMUTH_DELTA;
  controls.minPolarAngle = Math.max(0.25, baseSpherical.phi - MAX_POLAR_DELTA);
  controls.maxPolarAngle = Math.min(Math.PI / 2 - 0.12, baseSpherical.phi + MAX_POLAR_DELTA);
  controls.minDistance = baseSpherical.radius;
  controls.maxDistance = baseSpherical.radius;
  controls.update();
}
applyHeroFraming(true);

const parallaxTarget = { x: 0, y: 0 };
const parallaxCurrent = { x: 0, y: 0 };
let isDragging = false;
let pointerDownPos = { x: 0, y: 0 };

// --- Gaussian Splat Island ---
let splatLoaded = false;
let boyLoaded = false;
let splatRendered = false;

const splat = new SplatMesh({
  url: "./splats/island.spz",
  onLoad: () => {
    splatLoaded = true;
  },
});
// Exact calibrated splat transform
splat.quaternion.set(0.922292, 0.008967, 0.0, 0.386389);
splat.position.set(0.0, 4.5595, 0.0);
scene.add(splat);

// --- Soft Radial Contact Shadow Texture ---
function createContactShadow() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, "rgba(42, 36, 24, 0.60)");
  grad.addColorStop(0.45, "rgba(42, 36, 24, 0.32)");
  grad.addColorStop(0.78, "rgba(42, 36, 24, 0.08)");
  grad.addColorStop(1.0, "rgba(42, 36, 24, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(0.40, 0.40);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    opacity: 0.9,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(BOY_POS.x, BOY_POS.y + 0.004, BOY_POS.z);
  mesh.renderOrder = 3;
  return mesh;
}

const contactShadow = createContactShadow();
scene.add(contactShadow);

// --- Straw-Hat Boy (straw_hat_boy.glb) ---
const boyRoot = new THREE.Group();
boyRoot.position.copy(BOY_POS);
boyRoot.rotation.y = BOY_BASE_YAW;
scene.add(boyRoot);

const boyAnimGroup = new THREE.Group();
boyRoot.add(boyAnimGroup);

let throwAnim = {
  active: false,
  age: 0,
  duration: 0.62,
  targetYaw: BOY_BASE_YAW,
};

const gltfLoader = new GLTFLoader();
gltfLoader.load(
  "./models/straw_hat_boy.glb",
  (gltf) => {
    const model = gltf.scene;

    const rawBox = new THREE.Box3().setFromObject(model);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    rawBox.getSize(rawSize);
    rawBox.getCenter(rawCenter);

    const scale = BOY_TARGET_HEIGHT / Math.max(rawSize.y, 0.001);
    model.scale.setScalar(scale);
    model.position.set(
      -rawCenter.x * scale,
      -rawBox.min.y * scale,
      -rawCenter.z * scale
    );

    // Watercolor blending: matte sunlit Ghibli paint finish
    model.traverse((child) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) {
          if ("roughness" in m) m.roughness = 0.92;
          if ("metalness" in m) m.metalness = 0.0;
          if ("envMapIntensity" in m) m.envMapIntensity = 0.18;
          if (m.color) {
            m.color.multiply(new THREE.Color(0xfff7ec));
          }
          if (m.emissive) {
            m.emissive.setHex(0x2d2419);
            m.emissiveIntensity = 0.24;
          }
          m.needsUpdate = true;
        }
      }
    });

    boyAnimGroup.add(model);
    boyLoaded = true;
    window.__boyInfo = {
      rawSize: rawSize.toArray(),
      scale,
      worldPos: BOY_POS.toArray(),
    };
    checkReady();
  },
  undefined,
  (err) => {
    console.error("Failed to load straw_hat_boy.glb:", err);
  }
);

function getBoyHandWorldPos() {
  const localHand = new THREE.Vector3(-0.15, BOY_TARGET_HEIGHT * 0.46, 0.16);
  boyRoot.updateMatrixWorld(true);
  return localHand.applyMatrix4(boyRoot.matrixWorld);
}

// --- Ultra-Subtle Water Shimmer & Sunlit Pollen ---
const waterShimmer = createWaterShimmer();
scene.add(waterShimmer.mesh);

const pollenMotes = createPollenMotes(44);
scene.add(pollenMotes.points);

// --- Audio & Interactive Stone-Skipping ---
const audio = new WaterAudio();
let badgeTimer = null;
let hasThrownOnce = false;

function showSkipCount(count) {
  skipCountEl.textContent = String(count);
  skipBadge.classList.add("visible");
  skipBadge.setAttribute("aria-hidden", "false");
  if (badgeTimer) clearTimeout(badgeTimer);
  badgeTimer = setTimeout(() => {
    skipBadge.classList.remove("visible");
    skipBadge.setAttribute("aria-hidden", "true");
  }, 3200);
}

const skipping = new StoneSkippingSystem(scene, {
  onThrow(dir) {
    if (!hasThrownOnce) {
      hasThrownOnce = true;
      hintText.classList.add("faded");
    }
    const yaw = Math.atan2(dir.x, dir.z);
    throwAnim.active = true;
    throwAnim.age = 0;
    throwAnim.targetYaw = yaw;
  },
  onBounce(count, _pos, isFinal) {
    showSkipCount(count);
    audio.playSkipPlop(count, isFinal);
  },
});

// --- Pointer Interaction ---
const raycaster = new THREE.Raycaster();
const waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const pointerNdc = new THREE.Vector2();
const hitPoint = new THREE.Vector3();

renderer.domElement.addEventListener("pointerdown", (e) => {
  isDragging = true;
  pointerDownPos.x = e.clientX;
  pointerDownPos.y = e.clientY;
});

window.addEventListener("pointermove", (e) => {
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = (e.clientY / window.innerHeight) * 2 - 1;
  parallaxTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
  parallaxTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
});

renderer.domElement.addEventListener("pointerup", (e) => {
  const dx = e.clientX - pointerDownPos.x;
  const dy = e.clientY - pointerDownPos.y;
  isDragging = false;

  if (dx * dx + dy * dy < 81) {
    pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    if (raycaster.ray.intersectPlane(waterPlane, hitPoint)) {
      hitPoint.x = THREE.MathUtils.clamp(hitPoint.x, -4.2, 4.2);
      hitPoint.z = THREE.MathUtils.clamp(hitPoint.z, -7.2, -0.6);
      const handPos = getBoyHandWorldPos();
      skipping.launchStone(handPos, hitPoint);
    }
  }
});

// --- UI Buttons ---
btnSound.addEventListener("click", () => {
  const on = audio.toggle();
  btnSound.setAttribute("aria-pressed", String(on));
  iconSoundOn.style.display = on ? "block" : "none";
  iconSoundOff.style.display = on ? "none" : "block";
});

btnReset.addEventListener("click", () => {
  parallaxTarget.x = 0;
  parallaxTarget.y = 0;
  applyHeroFraming(true);
});

// --- Resize ---
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  applyHeroFraming(false);
});

// --- Ready Detection (pixel-verified so splat sort is genuinely painted) ---
function checkReady() {
  if (splatLoaded && boyLoaded && splatRendered && !window.__islandReady) {
    window.__islandReady = true;
    loadingVeil.classList.add("hidden");
  }
}

let simTime = 0;
let paused = false;

function stepFrame(dt) {
  simTime += dt;

  if (!isDragging) {
    parallaxCurrent.x = THREE.MathUtils.lerp(parallaxCurrent.x, parallaxTarget.x, 0.04);
    parallaxCurrent.y = THREE.MathUtils.lerp(parallaxCurrent.y, parallaxTarget.y, 0.04);
    controls.target.set(
      baseTarget.x + parallaxCurrent.x * 0.08,
      baseTarget.y - parallaxCurrent.y * 0.04,
      baseTarget.z
    );
  }

  controls.update();

  const breathe = 1.0 + Math.sin(simTime * 2.1) * 0.011;
  boyAnimGroup.scale.set(1.0, breathe, 1.0);
  boyAnimGroup.rotation.z = Math.sin(simTime * 1.35) * 0.016;

  if (throwAnim.active) {
    throwAnim.age += dt;
    const t = Math.min(throwAnim.age / throwAnim.duration, 1.0);
    const swing = Math.sin(t * Math.PI);
    const windup = t < 0.25 ? -Math.sin((t / 0.25) * Math.PI) * 0.12 : 0;
    boyAnimGroup.rotation.x = swing * 0.16 + windup;
    boyAnimGroup.rotation.y = Math.sin(t * Math.PI * 1.2) * 0.24;
    boyRoot.rotation.y = THREE.MathUtils.lerp(boyRoot.rotation.y, throwAnim.targetYaw, 0.12);
    if (t >= 1.0) {
      throwAnim.active = false;
      boyAnimGroup.rotation.x = 0;
      boyAnimGroup.rotation.y = 0;
    }
  } else {
    boyAnimGroup.rotation.x = THREE.MathUtils.lerp(boyAnimGroup.rotation.x, 0, 0.08);
    boyAnimGroup.rotation.y = THREE.MathUtils.lerp(boyAnimGroup.rotation.y, 0, 0.08);
    boyRoot.rotation.y = THREE.MathUtils.lerp(boyRoot.rotation.y, BOY_BASE_YAW, 0.025);
  }

  waterShimmer.update(simTime);
  pollenMotes.update(simTime);
  skipping.update(dt);
}

const clock = new THREE.Clock();
const gl = renderer.getContext();
const px = new Uint8Array(4);
let nonBgFrames = 0;

function animate() {
  if (paused) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  stepFrame(dt);
  renderer.render(scene, camera);

  // Verify the Gaussian Splat has completed its first async sort & actually drawn non-bg pixels
  if (splatLoaded && !splatRendered) {
    const cx = Math.floor(renderer.domElement.width * 0.5);
    const cy = Math.floor(renderer.domElement.height * 0.5);
    gl.readPixels(cx, cy, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const diff = Math.abs(px[0] - 220) + Math.abs(px[1] - 232) + Math.abs(px[2] - 228);
    if (diff > 22) {
      nonBgFrames++;
      if (nonBgFrames >= 2) {
        splatRendered = true;
        checkReady();
      }
    }
  }
}

renderer.setAnimationLoop(animate);

window.__triggerDemoSkip = () => {
  const handPos = getBoyHandWorldPos();
  return skipping.triggerDemoSkip(handPos);
};

window.__setPaused = (p) => {
  paused = !!p;
  if (paused) {
    renderer.setAnimationLoop(null);
  } else {
    clock.getDelta();
    renderer.setAnimationLoop(animate);
  }
};

window.__stepSim = (seconds) => {
  const steps = Math.max(1, Math.round(seconds / (1 / 60)));
  const dt = seconds / steps;
  for (let i = 0; i < steps; i++) {
    stepFrame(dt);
  }
  renderer.render(scene, camera);
};

window.__sceneDebug = {
  scene,
  camera,
  controls,
  boyRoot,
  contactShadow,
  skipping,
};
