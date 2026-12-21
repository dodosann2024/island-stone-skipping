import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { createSkyDome, createWatercolorOcean, createAmbientLife } from "./world.js";
import { TargetRingManager } from "./targets.js";
import { SkippingSystem } from "./skipping.js";
import { GameAudio } from "./audio.js";

// --- Constants ---
const PIER_SPOT = new THREE.Vector3(0.0, 0.46, 4.55);
const BOY_SCALE = 1.35;
const AIM_YAW_LIMIT = 0.66; // ~38 deg
const SWEET_MIN = 0.68;
const SWEET_MAX = 0.86;
const RELEASE_TIME_IN_THROW = 0.34;

function getCamPreset(name) {
  const isPortrait = window.innerHeight > window.innerWidth;
  if (name === "aim") {
    return isPortrait
      ? {
          pos: new THREE.Vector3(-1.05, 2.85, 0.35),
          target: new THREE.Vector3(0.05, 0.88, 11.8),
        }
      : {
          pos: new THREE.Vector3(-1.55, 2.38, 1.32),
          target: new THREE.Vector3(0.35, 0.92, 11.8),
        };
  }
  if (name === "hero") {
    return isPortrait
      ? {
          pos: new THREE.Vector3(13.2, 7.6, 14.2),
          target: new THREE.Vector3(0.0, 1.1, 1.5),
        }
      : {
          pos: new THREE.Vector3(10.6, 6.1, 11.4),
          target: new THREE.Vector3(0.0, 1.25, 1.4),
        };
  }
  return {
    pos: new THREE.Vector3(0.0, isPortrait ? 18.0 : 14.5, isPortrait ? 14.5 : 12.2),
    target: new THREE.Vector3(0.0, 0.5, 4.0),
  };
}

// --- DOM Elements ---
const rootEl = document.getElementById("canvas-root");
const loadingVeil = document.getElementById("loading-veil");
const loadingText = document.getElementById("loading-text");
const loadingFill = document.getElementById("loading-fill");
const popupsEl = document.getElementById("floating-popups");
const bannerEl = document.getElementById("throw-banner");

const statSkipsEl = document.getElementById("stat-skips");
const statScoreEl = document.getElementById("stat-score");
const statBestEl = document.getElementById("stat-best");
const statDistEl = document.getElementById("stat-dist");

const powerWrap = document.getElementById("power-wrap");
const powerFill = document.getElementById("power-fill");
const powerThumb = document.getElementById("power-thumb");
const powerPct = document.getElementById("power-pct");
const throwPad = document.getElementById("throw-pad");
const throwPadMain = document.getElementById("throw-pad-main");
const throwPadSub = document.getElementById("throw-pad-sub");

const btnSound = document.getElementById("btn-sound");
const iconSoundOn = document.getElementById("icon-sound-on");
const iconSoundOff = document.getElementById("icon-sound-off");
const camPillBtns = Array.from(document.querySelectorAll(".pill-btn"));

// --- Audio & Persistent Best ---
const audio = new GameAudio();
let bestSkips = Number(localStorage.getItem("island_skip_best_skips") || "0");
let bestDist = Number(localStorage.getItem("island_skip_best_dist") || "0");
let totalScore = 0;
let currentSkips = 0;
statBestEl.textContent = String(bestSkips);
statDistEl.textContent = bestDist > 0 ? `${Math.round(bestDist)}m` : "0m";

// --- Three.js Scene Setup ---
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
rootEl.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xbce4ec);
scene.fog = new THREE.FogExp2(0xdaf0f0, 0.0046);

const camera = new THREE.PerspectiveCamera(
  window.innerWidth < 680 ? 54 : 46,
  window.innerWidth / window.innerHeight,
  0.15,
  400
);
const initAim = getCamPreset("aim");
camera.position.copy(initAim.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(initAim.target);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enablePan = false;
controls.minDistance = 4.2;
controls.maxDistance = 26.0;
controls.minPolarAngle = 0.16;
controls.maxPolarAngle = 1.44;
controls.rotateSpeed = 0.72;
controls.zoomSpeed = 0.85;
controls.update();

// --- Lighting (Warm Ghibli Afternoon Sunlight) ---
const sunDir = new THREE.Vector3(14, 19, 10).normalize();
const sunLight = new THREE.DirectionalLight(0xfff4df, 2.05);
sunLight.position.copy(sunDir).multiplyScalar(28);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 4;
sunLight.shadow.camera.far = 65;
sunLight.shadow.camera.left = -12;
sunLight.shadow.camera.right = 12;
sunLight.shadow.camera.top = 12;
sunLight.shadow.camera.bottom = -12;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.025;
scene.add(sunLight);

const hemiLight = new THREE.HemisphereLight(0xbce8ff, 0x5cc5bc, 0.95);
scene.add(hemiLight);

const ambientLight = new THREE.AmbientLight(0xfff7ea, 0.35);
scene.add(ambientLight);

// --- World, Ocean, Ambient Life, Targets, Skipping ---
const sky = createSkyDome(sunDir);
scene.add(sky.mesh);

const ocean = createWatercolorOcean(sunDir);
scene.add(ocean.mesh);

const ambientLife = createAmbientLife(scene);
const targetRings = new TargetRingManager(scene);

// --- Game & Character State ---
let boyRoot = null;
let handRBone = null;
let handPebble = null;
let mixer = null;
const actions = {};
let activeAction = null;

let gameState = "idle"; // idle | charging | throwing | watching | celebrating
let aimYaw = 0.0;
let chargeTime = 0.0;
let chargePower = 0.0;
let pendingThrow = null; // { power, aimYaw, released, timer }
let hitRingThisThrow = false;

// --- Camera Glide & Stone Follow-Cam State ---
let activePreset = "aim";
let camGlide = null; // { fromPos, fromTarget, toPos, toTarget, elapsed, duration }
let followStoneActive = false;
let userInterruptedFollow = false;
let returnPresetTimer = -1;

controls.addEventListener("start", () => {
  // User grabbed the canvas -> immediately respect manual 360° orbit!
  camGlide = null;
  if (followStoneActive) {
    followStoneActive = false;
    userInterruptedFollow = true;
  }
  returnPresetTimer = -1;
});

function setCameraPreset(name, instant = false) {
  if (name !== "aim" && name !== "hero" && name !== "top") return;
  activePreset = name;
  camPillBtns.forEach((b) => b.classList.toggle("active", b.dataset.cam === name));
  followStoneActive = false;
  returnPresetTimer = -1;

  const p = getCamPreset(name);
  if (instant) {
    camGlide = null;
    camera.position.copy(p.pos);
    controls.target.copy(p.target);
    controls.update();
  } else {
    camGlide = {
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: p.pos.clone(),
      toTarget: p.target.clone(),
      elapsed: 0,
      duration: 0.72,
    };
  }
}

camPillBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    audio.unlock();
    setCameraPreset(btn.dataset.cam);
  });
});

btnSound.addEventListener("click", () => {
  const on = audio.toggle();
  btnSound.setAttribute("aria-pressed", String(on));
  iconSoundOn.style.display = on ? "" : "none";
  iconSoundOff.style.display = on ? "none" : "";
});

// --- UI Helpers ---
let bannerTimer = null;
function showBanner(text) {
  bannerEl.textContent = text;
  bannerEl.classList.add("show");
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => {
    bannerEl.classList.remove("show");
  }, 1900);
}

function spawnWorldPopup(worldPos, text, kind = "") {
  const v = worldPos.clone().project(camera);
  if (v.z > 1) return;
  const x = (v.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
  const el = document.createElement("div");
  el.className = "bounce-popup" + (kind ? " " + kind : "");
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  popupsEl.appendChild(el);
  setTimeout(() => el.remove(), 980);
}

function updatePowerUI(power, isCharging) {
  const pct = Math.round(power * 100);
  const isSweet = isCharging && power >= SWEET_MIN && power <= SWEET_MAX;
  powerFill.style.width = `${pct}%`;
  powerThumb.style.left = `${pct}%`;
  powerPct.textContent = `${pct}%`;

  powerWrap.classList.toggle("charging", isCharging);
  powerWrap.classList.toggle("sweet", isSweet);
  throwPad.classList.toggle("charging", isCharging);
  throwPad.classList.toggle("sweet", isSweet);

  if (isCharging) {
    throwPadMain.textContent = isSweet ? "最佳力度！松手甩石" : "左右滑瞄准 · 松手抛石";
    throwPadSub.textContent = `偏角 ${Math.round(THREE.MathUtils.radToDeg(aimYaw))}°`;
  } else if (gameState === "throwing" || gameState === "watching") {
    throwPadMain.textContent = "扁石飞跃中…";
    throwPadSub.textContent = "拖拽画面可自由切视角";
  } else {
    throwPadMain.textContent = "按住蓄力 · 左右滑瞄准";
    throwPadSub.textContent = "松手甩出扁石";
  }
  throwPad.classList.toggle("disabled", gameState === "throwing" || gameState === "watching");
}

// --- Skipping System ---
const skipping = new SkippingSystem(scene, {
  onStoneMove(pos, prevPos) {
    const hit = targetRings.checkStonePass(pos, prevPos, false);
    if (hit) {
      hitRingThisThrow = true;
      totalScore += hit.points;
      statScoreEl.textContent = String(totalScore);
      audio.playRingHit();
      spawnWorldPopup(hit.worldPos, `穿环 +${hit.points}!`, "ring");
      showBanner(`命中浮环！+${hit.points} 分`);
    }
  },
  onBounce({ skips, pos, prevPos, dist, isSweet }) {
    currentSkips = skips;
    statSkipsEl.textContent = String(skips);

    const pts = isSweet ? 15 : 10;
    totalScore += pts;
    statScoreEl.textContent = String(totalScore);

    if (skips > bestSkips) {
      bestSkips = skips;
      statBestEl.textContent = String(bestSkips);
      localStorage.setItem("island_skip_best_skips", String(bestSkips));
    }
    if (dist > bestDist) {
      bestDist = dist;
      statDistEl.textContent = `${Math.round(bestDist)}m`;
      localStorage.setItem("island_skip_best_dist", String(Math.round(bestDist)));
    }

    audio.playSkipPlop(skips, false);
    const label = skips === 1 && isSweet ? "完美! +1" : `+${skips}`;
    spawnWorldPopup(pos.clone().setY(0.45), label, isSweet && skips >= 5 ? "perfect" : "");

    const hit = targetRings.checkStonePass(pos, prevPos, true);
    if (hit) {
      hitRingThisThrow = true;
      totalScore += hit.points;
      statScoreEl.textContent = String(totalScore);
      audio.playRingHit();
      spawnWorldPopup(hit.worldPos, `穿环 +${hit.points}!`, "ring");
      showBanner(`命中浮环！+${hit.points} 分`);
    }
  },
  onSink({ skips, dist }) {
    audio.playSkipPlop(skips + 1, true);
    if (dist > bestDist) {
      bestDist = dist;
      statDistEl.textContent = `${Math.round(bestDist)}m`;
      localStorage.setItem("island_skip_best_dist", String(Math.round(bestDist)));
    }

    if (skips >= 5 || hitRingThisThrow) {
      playClip("Celebrate", 0.15, THREE.LoopOnce, false);
      audio.playCelebrate();
      showBanner(`${skips} 连跳 · ${Math.round(dist)} 米！漂亮！`);
      gameState = "celebrating";
    } else {
      if (skips > 0) {
        showBanner(`${skips} 连跳 · ${Math.round(dist)} 米`);
      } else {
        showBanner("落水啦，再试一次！");
      }
      playClip("Idle", 0.25, THREE.LoopRepeat, false);
      if (handPebble) handPebble.visible = true;
      gameState = "idle";
      updatePowerUI(0, false);
    }

    followStoneActive = false;
    if (!userInterruptedFollow) {
      returnPresetTimer = 1.2;
    }
  },
});

// --- Animation Helper ---
function playClip(name, fadeDuration = 0.18, loopMode = THREE.LoopRepeat, clamp = false) {
  const next = actions[name];
  if (!next) return;
  next.reset();
  next.setLoop(loopMode, loopMode === THREE.LoopRepeat ? Infinity : 1);
  next.clampWhenFinished = clamp;
  next.enabled = true;
  if (activeAction && activeAction !== next) {
    next.crossFadeFrom(activeAction, fadeDuration, false);
  }
  next.play();
  activeAction = next;
}

// --- Charge & Throw State Machine ---
function startCharging() {
  if (gameState !== "idle" && gameState !== "celebrating") return;
  audio.unlock();
  gameState = "charging";
  chargeTime = 0;
  chargePower = 0.05;
  currentSkips = 0;
  hitRingThisThrow = false;
  statSkipsEl.textContent = "0";
  returnPresetTimer = -1;

  if (handPebble) handPebble.visible = true;
  playClip("Charge", 0.18, THREE.LoopOnce, true);
  updatePowerUI(chargePower, true);
}

function releaseThrow() {
  if (gameState !== "charging") return;
  const finalPower = Math.max(0.12, chargePower);
  const finalYaw = aimYaw;
  const isSweet = finalPower >= SWEET_MIN && finalPower <= SWEET_MAX;

  gameState = "throwing";
  pendingThrow = {
    power: finalPower,
    aimYaw: finalYaw,
    released: false,
    timer: 0,
  };

  audio.playThrowWhoosh(isSweet);
  if (isSweet) showBanner("最佳力度出手！");
  playClip("Throw", 0.08, THREE.LoopOnce, true);
  updatePowerUI(finalPower, false);
}

// --- Throw Pad Pointer Events (Zero-Conflict with OrbitControls) ---
let padPointerId = null;
let padStartX = 0;
let padStartYaw = 0;

throwPad.addEventListener("pointerdown", (e) => {
  e.stopPropagation();
  if (gameState !== "idle" && gameState !== "celebrating") return;
  padPointerId = e.pointerId;
  padStartX = e.clientX;
  padStartYaw = aimYaw;
  try {
    throwPad.setPointerCapture(e.pointerId);
  } catch {}
  startCharging();
});

throwPad.addEventListener("pointermove", (e) => {
  if (padPointerId !== e.pointerId || gameState !== "charging") return;
  e.stopPropagation();
  const dx = e.clientX - padStartX;
  // Dragging right aims right (-yaw in Three.js +Z forward where +X is left when looking +Z? Wait:
  // In Three.js looking toward +Z from behind (z=1.3 -> z=11.8), screen-right is -X, screen-left is +X!
  // Let's verify: forward = (0,0,1), up = (0,1,0), right = forward × up = (-1, 0, 0)!
  // So dragging right should decrease aimYaw (move toward -X), dragging left increases aimYaw (+X)!
  aimYaw = THREE.MathUtils.clamp(padStartYaw - dx * 0.0055, -AIM_YAW_LIMIT, AIM_YAW_LIMIT);
});

function handlePadEnd(e) {
  if (padPointerId !== e.pointerId) return;
  e.stopPropagation();
  padPointerId = null;
  if (gameState === "charging") {
    releaseThrow();
  }
}

throwPad.addEventListener("pointerup", handlePadEnd);
throwPad.addEventListener("pointercancel", handlePadEnd);

// --- Desktop Keyboard Support (Space to charge/throw, A/D or ArrowLeft/Right to aim) ---
const keysDown = new Set();
window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !e.repeat) {
    e.preventDefault();
    startCharging();
  }
  keysDown.add(e.code);
});

window.addEventListener("keyup", (e) => {
  keysDown.delete(e.code);
  if (e.code === "Space") {
    e.preventDefault();
    releaseThrow();
  }
});

// --- Load 360° Island & Rigged Straw-Hat Boy ---
const loader = new GLTFLoader();
let islandLoaded = 0;
let boyLoaded = 0;

function updateLoadProgress() {
  const pct = Math.min(99, Math.round((islandLoaded * 0.35 + boyLoaded * 0.65) * 100));
  loadingFill.style.width = `${Math.max(8, pct)}%`;
  loadingText.textContent = pct < 50 ? `正在铺开夏日海岛… ${pct}%` : `正在请出草帽少年… ${pct}%`;
}

function loadGLB(url, onProgress) {
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (gltf) => resolve(gltf),
      (evt) => {
        if (evt.total > 0) onProgress(evt.loaded / evt.total);
      },
      (err) => reject(err)
    );
  });
}

async function initAssets() {
  try {
    const [islandGltf, boyGltf] = await Promise.all([
      loadGLB("./models/island_360.glb", (p) => {
        islandLoaded = p;
        updateLoadProgress();
      }),
      loadGLB("./models/straw_hat_boy_rigged.glb", (p) => {
        boyLoaded = p;
        updateLoadProgress();
      }),
    ]);

    // 1. Place 360° watercolor island
    const island = islandGltf.scene;
    island.position.set(0, 0, 0);
    island.scale.setScalar(1.0);
    island.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        if (obj.material) {
          obj.material.roughness = Math.max(0.82, obj.material.roughness ?? 0.88);
          obj.material.metalness = 0.0;
        }
      }
    });
    scene.add(island);

    // 2. Place rigged straw-hat boy squarely on pier tip (0.0, 0.46, 4.55)
    boyRoot = new THREE.Group();
    const boyScene = boyGltf.scene;
    boyScene.scale.setScalar(BOY_SCALE);
    boyScene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
        if (obj.material) {
          obj.material.roughness = Math.max(0.75, obj.material.roughness ?? 0.82);
          obj.material.metalness = 0.0;
        }
      }
      if (obj.isBone && obj.name === "Hand.R") {
        handRBone = obj;
      }
    });
    boyRoot.add(boyScene);
    boyRoot.position.set(PIER_SPOT.x, PIER_SPOT.y, PIER_SPOT.z);
    scene.add(boyRoot);

    // Exact Box3 grounding so feet rest solidly on y = 0.46
    boyRoot.updateMatrixWorld(true);
    const boyBox = new THREE.Box3().setFromObject(boyScene);
    const footOffset = PIER_SPOT.y - boyBox.min.y;
    boyScene.position.y += footOffset;

    // Attach flat skipping pebble to Hand.R bone
    if (handRBone) {
      handPebble = skipping.createHandPebble();
      handPebble.position.set(0.0, 0.04, 0.02);
      handRBone.add(handPebble);
    }

    // 3. Setup AnimationMixer with all 4 clips
    mixer = new THREE.AnimationMixer(boyScene);
    boyGltf.animations.forEach((clip) => {
      actions[clip.name] = mixer.clipAction(clip);
    });
    mixer.addEventListener("finished", (e) => {
      if (e.action === actions.Celebrate) {
        playClip("Idle", 0.25, THREE.LoopRepeat, false);
        if (handPebble) handPebble.visible = true;
        gameState = "idle";
        updatePowerUI(0, false);
      }
    });
    playClip("Idle", 0.01, THREE.LoopRepeat, false);

    loadingFill.style.width = "100%";
    loadingText.textContent = "准备就绪！";
    setTimeout(() => loadingVeil.classList.add("hidden"), 220);
  } catch (err) {
    console.error("Failed to load 3D assets:", err);
    loadingText.textContent = "模型加载失败，请刷新重试";
  }
}

initAssets();

// --- Resize Handling ---
window.addEventListener("resize", () => {
  camera.fov = window.innerWidth < 680 ? 54 : 46;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- Main Loop ---
const clock = new THREE.Clock();
const tmpHandPos = new THREE.Vector3();
const tmpCamGoal = new THREE.Vector3();
const tmpTargetGoal = new THREE.Vector3();

function getReleaseOrigin() {
  if (handRBone) {
    handRBone.getWorldPosition(tmpHandPos);
    return tmpHandPos.clone();
  }
  return new THREE.Vector3(
    PIER_SPOT.x - Math.cos(aimYaw) * 0.35,
    PIER_SPOT.y + 0.85,
    PIER_SPOT.z + Math.sin(aimYaw) * 0.35 + 0.35
  );
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  sky.update(elapsed);
  ocean.update(elapsed);
  ambientLife.update(elapsed);
  targetRings.update(dt, elapsed);

  if (mixer) mixer.update(dt);

  // Keyboard aiming while idle or charging
  if (keysDown.has("KeyA") || keysDown.has("ArrowLeft")) {
    aimYaw = THREE.MathUtils.clamp(aimYaw + 1.35 * dt, -AIM_YAW_LIMIT, AIM_YAW_LIMIT);
  }
  if (keysDown.has("KeyD") || keysDown.has("ArrowRight")) {
    aimYaw = THREE.MathUtils.clamp(aimYaw - 1.35 * dt, -AIM_YAW_LIMIT, AIM_YAW_LIMIT);
  }

  // Smoothly rotate boy toward aimYaw
  if (boyRoot) {
    boyRoot.rotation.y = THREE.MathUtils.lerp(boyRoot.rotation.y, aimYaw, Math.min(1, dt * 10));
  }

  // Charging gauge progression (~1.1s to full, then gentle oscillation)
  if (gameState === "charging") {
    chargeTime += dt;
    if (chargeTime <= 1.1) {
      chargePower = THREE.MathUtils.clamp(chargeTime / 1.1, 0.05, 1.0);
    } else {
      const osc = Math.cos((chargeTime - 1.1) * 3.2);
      chargePower = 0.68 + osc * 0.32;
    }
    const isSweet = chargePower >= SWEET_MIN && chargePower <= SWEET_MAX;
    updatePowerUI(chargePower, true);
    skipping.updateAimPreview(true, getReleaseOrigin(), aimYaw, chargePower, isSweet, elapsed);
  } else {
    skipping.updateAimPreview(false, PIER_SPOT, aimYaw, 0, false, elapsed);
  }

  // Throw release timing synchronized with Throw clip (~0.34s into 0.80s clip)
  if (gameState === "throwing" && pendingThrow) {
    pendingThrow.timer += dt;
    if (!pendingThrow.released && pendingThrow.timer >= RELEASE_TIME_IN_THROW) {
      pendingThrow.released = true;
      if (handPebble) handPebble.visible = false;
      const origin = getReleaseOrigin();
      skipping.launchStone(origin, pendingThrow.aimYaw, pendingThrow.power);
      gameState = "watching";
      followStoneActive = true;
      userInterruptedFollow = false;
    }
  }

  skipping.update(dt);

  // Dynamic Stone Follow-Cam
  if (followStoneActive && skipping.activeStone && !skipping.activeStone.sinking) {
    const sp = skipping.activeStone.pos;
    const sv = skipping.activeStone.vel;
    const flatDir = new THREE.Vector3(sv.x, 0, sv.z);
    if (flatDir.lengthSq() > 0.01) flatDir.normalize();
    else flatDir.set(0, 0, 1);

    // Low dramatic follow angle behind & slightly beside the skipping stone
    const side = new THREE.Vector3(-flatDir.z, 0, flatDir.x);
    tmpCamGoal
      .copy(sp)
      .addScaledVector(flatDir, -5.2)
      .addScaledVector(side, 2.2);
    tmpCamGoal.y = Math.max(1.35, sp.y + 1.45);

    tmpTargetGoal.copy(sp).addScaledVector(flatDir, 3.0);
    tmpTargetGoal.y = 0.25;

    camera.position.lerp(tmpCamGoal, Math.min(1, dt * 4.2));
    controls.target.lerp(tmpTargetGoal, Math.min(1, dt * 5.8));
  }

  // Auto-return to active preset 1.2s after stone sinks
  if (returnPresetTimer > 0) {
    returnPresetTimer -= dt;
    if (returnPresetTimer <= 0) {
      setCameraPreset(activePreset, false);
    }
  }

  // Smooth preset camera glide
  if (camGlide) {
    camGlide.elapsed += dt;
    const t = Math.min(1, camGlide.elapsed / camGlide.duration);
    const ease = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(camGlide.fromPos, camGlide.toPos, ease);
    controls.target.lerpVectors(camGlide.fromTarget, camGlide.toTarget, ease);
    if (t >= 1) camGlide = null;
  }

  controls.update();
  renderer.render(scene, camera);
}

animate();

// --- Debug / Verification Hook ---
window.__GAME__ = {
  isReady: () => Boolean(boyRoot && mixer && loadingVeil.classList.contains("hidden")),
  setPreset: (name, instant = true) => setCameraPreset(name, instant),
  orbitTo: (pos, target) => {
    camGlide = null;
    followStoneActive = false;
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(target[0], target[1], target[2]);
    controls.update();
  },
  setAimCharge: (yaw, power) => {
    aimYaw = yaw;
    if (boyRoot) boyRoot.rotation.y = yaw;
    startCharging();
    chargeTime = power * 1.1;
    chargePower = power;
    updatePowerUI(chargePower, true);
    if (mixer) mixer.update(0.45);
  },
  triggerSweetThrow: (yaw = 0.16) => {
    aimYaw = yaw;
    if (boyRoot) boyRoot.rotation.y = yaw;
    startCharging();
    chargePower = 0.78;
    releaseThrow();
  },
  getState: () => ({
    gameState,
    skips: currentSkips,
    score: totalScore,
    bestSkips,
    hasStone: Boolean(skipping.activeStone),
    camPos: camera.position.toArray(),
  }),
};
