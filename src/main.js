import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {
  createSkyDome,
  loadWatercolorSeaTexture,
  createAmbientLife,
  enhanceGhibliMaterial,
} from "./world.js";
import { createCoastalOcean, createSandySeabed, bakeShoreMaps } from "./ocean.js";
import { SkippingSystem } from "./skipping.js";
import { TargetRingManager } from "./targets.js";
import { loadModularIsland, MODULAR_PIER_SPOT } from "./islandModular.js";
import { GameAudio } from "./audio.js";
import { buildWalkMap } from "./walkmap.js";
import { createCabinInterior } from "./cabinInterior.js";
import { createRoamSystem } from "./roam.js";
import { createBodyProxies } from "./physics/bodyProxies.js";
import { createContactWorld } from "./physics/contactWorld.js";
import { auditBoyArmature } from "./physics/boneAudit.js";
import { createJointHarness } from "./physics/jointHarness.js";
import { createGaitArena } from "./gaitArena.js";

// --- Exact Pier Standing Coordinates on the 26m Modular Island Pier ---
const PIER_SPOT = MODULAR_PIER_SPOT.clone();
const BOY_SCALE = 1.35;
const AIM_YAW_LIMIT = 0.66; // ~38 deg
const SWEET_MIN = 0.68;
const SWEET_MAX = 0.86;
const RELEASE_TIME_IN_THROW = 0.34;

function getCamPreset(name) {
  const isPortrait = window.innerHeight > window.innerWidth;
  if (name === "aim") {
    return isPortrait
      ? { pos: new THREE.Vector3(-0.85, 2.85, 10.9), target: new THREE.Vector3(0.0, 0.65, 23.0) }
      : { pos: new THREE.Vector3(-1.45, 2.6, 11.6), target: new THREE.Vector3(0.0, 0.68, 23.2) };
  }
  if (name === "hero") {
    return isPortrait
      ? { pos: new THREE.Vector3(-22.5, 15.5, 31.0), target: new THREE.Vector3(0.0, 2.2, 2.2) }
      : { pos: new THREE.Vector3(-19.5, 12.2, 25.5), target: new THREE.Vector3(0.2, 2.1, 2.2) };
  }
  return isPortrait
    ? { pos: new THREE.Vector3(-3.5, 32.0, 29.0), target: new THREE.Vector3(0.0, 1.2, 2.5) }
    : { pos: new THREE.Vector3(-4.0, 26.5, 23.5), target: new THREE.Vector3(0.0, 1.2, 2.5) };
}

// --- DOM References ---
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
const roamUi = document.getElementById("roam-ui");
const joystickEl = document.getElementById("joystick");
const joystickKnob = document.getElementById("joystick-knob");
const interactPill = document.getElementById("interact-pill");
const interactPillMain = document.getElementById("interact-pill-main");
const interactPillSub = document.getElementById("interact-pill-sub");
const cabinExitBtn = document.getElementById("cabin-exit");
const fadeVeil = document.getElementById("fade-veil");
const hudBottom = document.querySelector(".hud-bottom");
const desktopHint = document.getElementById("desktop-hint");

// --- Audio & Persistent Scores ---
const audio = new GameAudio();
let bestSkips = Number(localStorage.getItem("island_skip_best_skips") || 0);
let bestDist = Number(localStorage.getItem("island_skip_best_dist") || 0);
let totalScore = 0;
let currentSkips = 0;
statBestEl.textContent = String(bestSkips);
statDistEl.textContent = `${Math.round(bestDist)}m`;

// --- Renderer, Scene, Camera, OrbitControls ---
const CAPTURE_MODE = new URLSearchParams(window.location.search).get("gaitArena") === "1" || new URLSearchParams(window.location.search).get("capture") === "1";
const renderer = new THREE.WebGLRenderer({
  preserveDrawingBuffer: CAPTURE_MODE,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
rootEl.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xccecf0);
scene.fog = new THREE.FogExp2(0xdcf1ef, 0.0044);

const camera = new THREE.PerspectiveCamera(
  window.innerWidth < 680 ? 54 : 46,
  window.innerWidth / window.innerHeight,
  0.1,
  360
);
const initAim = getCamPreset("aim");
camera.position.copy(initAim.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enablePan = false;
controls.minDistance = 2.6;
controls.maxDistance = 68.0;
controls.minPolarAngle = 0.14;
controls.maxPolarAngle = Math.PI * 0.485;
controls.rotateSpeed = 0.78;
controls.zoomSpeed = 0.85;
controls.target.copy(initAim.target);
controls.update();

// --- Warm Ghibli Summer Lighting ---
const sunDir = new THREE.Vector3(14, 19, 10).normalize();
const sunLight = new THREE.DirectionalLight(0xfff5e2, 2.05);
sunLight.position.copy(sunDir).multiplyScalar(38);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 96;
const sc = 22;
sunLight.shadow.camera.left = -sc;
sunLight.shadow.camera.right = sc;
sunLight.shadow.camera.top = sc;
sunLight.shadow.camera.bottom = -sc;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const hemiLight = new THREE.HemisphereLight(0xd4f2ff, 0x7ad0c2, 1.22);
scene.add(hemiLight);

const ambientLight = new THREE.AmbientLight(0xfff8ec, 0.54);
scene.add(ambientLight);

// --- Sky, Ocean, Ambient Life, Targets ---
const seaTex = loadWatercolorSeaTexture(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
const sky = createSkyDome(sunDir, seaTex);
scene.add(sky.mesh);

const seabed = createSandySeabed();
scene.add(seabed.mesh);
const ocean = createCoastalOcean(sunDir);
scene.add(ocean.mesh);

const ambientLife = createAmbientLife(scene);
const targetRings = new TargetRingManager(scene);

// --- Game & Character State ---
let boyRoot = null;
let modularIsland = null;
let handRBone = null;
let handPebble = null;
let mixer = null;
const actions = {};
const bones = {}; // Named bone references for power-scaled procedural coil & follow-through
let activeAction = null;
let roam = null;
let cabinInterior = null;
let walkMap = null;
let roamMode = false;
let bodyProxies = null;
let contactWorld = null;
let gaitArena = null;
const GAIT_ARENA_MODE = new URLSearchParams(window.location.search).get("gaitArena") === "1";
let fixedCamState = null;
let boneAudit = null;
let jointHarness = null;
let physicsHud = null;

let gameState = "idle"; // idle | charging | throwing | watching | celebrating
let aimYaw = 0.0;
let chargeTime = 0.0;
let chargePower = 0.0;
let smoothChargePower = 0.0;
let pendingThrow = null; // { power, aimYaw, released, timer, releaseDelay, timeScale, throwWeight }
let followThroughBoost = 0.0; // Procedural whip follow-through after high-power release
let followThroughPower = 0.0;
let camImpulse = 0.0;
let hitRingThisThrow = false;

// --- Camera Glide & Stone Follow-Cam State ---
let activePreset = "aim";
let camGlide = null;
let followStoneActive = false;
let userInterruptedFollow = false;
let returnPresetTimer = -1;

controls.addEventListener("start", () => {
  camGlide = null;
  if (followStoneActive) {
    followStoneActive = false;
    userInterruptedFollow = true;
  }
  returnPresetTimer = -1;
});

function setRoamUiVisible(on) {
  roamMode = on;
  document.body.classList.toggle("roam-mode", on);
  roamUi.hidden = !on;
  if (hudBottom) hudBottom.style.display = on ? "none" : "";
  if (desktopHint) desktopHint.style.display = on ? "none" : "";
  if (!on) {
    interactPill.hidden = true;
    cabinExitBtn.hidden = true;
  }
  syncHandPebble();
}

function syncHandPebble() {
  if (!handPebble) return;
  // Free-roam and rest poses keep empty hands; the pebble returns for 背后瞄准.
  handPebble.visible = !roamMode && gameState !== "throwing";
}

function fadeThen(fn) {
  fadeVeil.classList.add("show");
  setTimeout(() => {
    fn();
    setTimeout(() => fadeVeil.classList.remove("show"), 40);
  }, 280);
}

function setCameraPreset(name, instant = false) {
  if (name !== "aim" && name !== "hero" && name !== "top") return;
  activePreset = name;
  camPillBtns.forEach((b) => b.classList.toggle("active", b.dataset.cam === name));
  followStoneActive = false;
  returnPresetTimer = -1;

  if (name === "hero") {
    setRoamUiVisible(true);
    if (roam) roam.setEnabled(true);
    if (boyRoot) {
      const back = new THREE.Vector3(boyRoot.position.x - 3.6, boyRoot.position.y + 2.4, boyRoot.position.z - 4.4);
      camera.position.copy(back);
      controls.target.set(boyRoot.position.x, boyRoot.position.y + 1.15, boyRoot.position.z);
      controls.update();
    }
    camGlide = null;
    return;
  }

  if (roam) roam.setEnabled(false);
  setRoamUiVisible(false);
  if (name === "aim" && roam) roam.placeOnPier();
  if (name === "aim" && boyRoot) {
    boyRoot.position.copy(PIER_SPOT);
    boyRoot.rotation.y = 0;
    aimYaw = 0;
  }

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
      playClip("Celebrate", 0.16, THREE.LoopOnce, false, 1.0, 1.0);
      audio.playCelebrate();
      showBanner(`${skips} 连跳 · ${Math.round(dist)} 米！漂亮！`);
      gameState = "celebrating";
      syncHandPebble();
    } else {
      if (skips > 0) {
        showBanner(`${skips} 连跳 · ${Math.round(dist)} 米`);
      } else {
        showBanner("落水啦，再试一次！");
      }
      playClip("Idle", 0.25, THREE.LoopRepeat, false, 1.0, 1.0);
      gameState = "idle";
      syncHandPebble();
      updatePowerUI(0, false);
    }

    followStoneActive = false;
    if (!userInterruptedFollow) {
      returnPresetTimer = 1.2;
    }
  },
});

// --- Animation Helper (Supports Power-Scaled Weight & TimeScale!) ---
function playClip(
  name,
  fadeDuration = 0.18,
  loopMode = THREE.LoopRepeat,
  clamp = false,
  timeScale = 1.0,
  weight = 1.0
) {
  const next = actions[name];
  if (!next) return;
  next.paused = false;
  next.reset();
  next.setLoop(loopMode, loopMode === THREE.LoopRepeat ? Infinity : 1);
  next.clampWhenFinished = clamp;
  next.enabled = true;
  next.timeScale = timeScale;
  next.setEffectiveWeight(weight);

  // Stop other non-Idle actions cleanly
  for (const [k, act] of Object.entries(actions)) {
    if (act !== next && k !== "Idle") {
      act.fadeOut(fadeDuration);
    }
  }
  if (name === "Idle") {
    next.setEffectiveWeight(1.0);
    next.fadeIn(fadeDuration);
  } else if (weight < 0.99 && actions.Idle) {
    // Partial-weight Throw blends smoothly against Idle so light throws look casual!
    actions.Idle.enabled = true;
    actions.Idle.paused = false;
    actions.Idle.setEffectiveWeight(1.0 - weight);
    actions.Idle.play();
    next.fadeIn(fadeDuration);
  } else {
    if (actions.Idle && activeAction === actions.Idle) {
      actions.Idle.fadeOut(fadeDuration);
    }
    next.fadeIn(fadeDuration);
  }
  next.play();
  activeAction = next;
}

/**
 * Applies unmistakable procedural body-coil scaling during Charge (0..1)
 * and whip follow-through after high-power Throw release!
 * Runs right after mixer.update(dt) each frame.
 */
function applyPowerScaledPose(elapsed) {
  if (!boyRoot || !bones.Pelvis) return;

  if (gameState === "charging") {
    const p = THREE.MathUtils.clamp(smoothChargePower, 0, 1);
    const p2 = p * p; // non-linear crouch deepening at high power
    const breathe = p > 0.55 ? Math.sin(elapsed * 8.5) * 0.018 * (p - 0.45) : 0;

    // 1. Scrub Charge clip directly by power (live power-scrubbed animation!)
    if (actions.Charge) {
      const dur = actions.Charge.getClip().duration || 0.7;
      actions.Charge.time = THREE.MathUtils.clamp(p * dur * 0.96, 0.0, dur - 0.002);
      // Scale Charge weight smoothly against Idle so 15% power is barely crouched & 95% is full coil!
      const cWeight = THREE.MathUtils.clamp(0.18 + p * 0.82, 0.18, 1.0);
      actions.Charge.setEffectiveWeight(cWeight);
      if (actions.Idle) {
        actions.Idle.setEffectiveWeight(1.0 - cWeight);
      }
    }

    // 2. Procedural athletic crouch & torso coil scaled by power
    // Lower pelvis dramatically at high power (keeping feet grounded via knee bend)
    bones.Pelvis.position.y -= p2 * 0.15 + breathe * 0.35;
    if (bones.ThighL) bones.ThighL.rotation.x -= p2 * 0.36;
    if (bones.ThighR) bones.ThighR.rotation.x -= p2 * 0.42;
    if (bones.ShinL) bones.ShinL.rotation.x += p2 * 0.56;
    if (bones.ShinR) bones.ShinR.rotation.x += p2 * 0.62;

    // Torso lean forward + sidearm coil twist back to the right
    if (bones.Spine) {
      bones.Spine.rotation.x += p * 0.24 + breathe;
      bones.Spine.rotation.y -= p * 0.38;
      bones.Spine.rotation.z -= p * 0.12;
    }
    if (bones.Chest) {
      bones.Chest.rotation.x += p * 0.16;
      bones.Chest.rotation.y -= p * 0.34;
    }
    // Right throwing arm pulls further back & lower for sidearm stone-skipping whip
    if (bones.UpperArmR) {
      bones.UpperArmR.rotation.x -= p * 0.28;
      bones.UpperArmR.rotation.y -= p * 0.46;
      bones.UpperArmR.rotation.z += p * 0.24;
    }
    if (bones.ForearmR) {
      bones.ForearmR.rotation.x -= p * 0.25;
    }
    // Left balance arm extends forward/sideways at higher power
    if (bones.UpperArmL) {
      bones.UpperArmL.rotation.x += p * 0.22;
      bones.UpperArmL.rotation.z -= p * 0.28;
    }
  } else if (followThroughBoost > 0.001) {
    // Explosive sidearm whip follow-through on medium/full throws!
    const b = followThroughBoost * followThroughPower;
    if (bones.Spine) {
      bones.Spine.rotation.y += b * 0.42;
      bones.Spine.rotation.x += b * 0.14;
    }
    if (bones.Chest) {
      bones.Chest.rotation.y += b * 0.38;
    }
    if (bones.UpperArmR) {
      bones.UpperArmR.rotation.y += b * 0.52;
      bones.UpperArmR.rotation.x += b * 0.26;
    }
  }
}

// --- Charge & Throw State Machine ---
function startCharging() {
  if (gameState !== "idle" && gameState !== "celebrating") return;
  audio.unlock();
  gameState = "charging";
  chargeTime = 0;
  chargePower = 0.06;
  smoothChargePower = 0.06;
  followThroughBoost = 0;
  currentSkips = 0;
  hitRingThisThrow = false;
  statSkipsEl.textContent = "0";
  returnPresetTimer = -1;

  if (handPebble) handPebble.visible = true;

  // Prepare power-scrubbed paused Charge blended with Idle
  if (actions.Charge && actions.Idle) {
    for (const [k, act] of Object.entries(actions)) {
      if (k !== "Charge" && k !== "Idle") act.stop();
    }
    actions.Idle.enabled = true;
    actions.Idle.paused = false;
    actions.Idle.setEffectiveWeight(0.82);
    actions.Idle.play();

    actions.Charge.reset();
    actions.Charge.enabled = true;
    actions.Charge.paused = true; // Scrubbed live by smoothChargePower!
    actions.Charge.setLoop(THREE.LoopOnce, 1);
    actions.Charge.clampWhenFinished = true;
    actions.Charge.setEffectiveWeight(0.18);
    actions.Charge.play();
    activeAction = actions.Charge;
  }

  updatePowerUI(chargePower, true);
}

function releaseThrow() {
  if (gameState !== "charging") return;
  const finalPower = Math.max(0.12, chargePower);
  const finalYaw = aimYaw;
  const isSweet = finalPower >= SWEET_MIN && finalPower <= SWEET_MAX;

  // Power-scaled Throw amplitude (weight) & speed (timeScale)
  let throwWeight, throwTimeScale;
  if (finalPower < 0.35) {
    // Light throw: casual gentle underhand flick
    const f = THREE.MathUtils.clamp(finalPower / 0.35, 0, 1);
    throwWeight = 0.44 + f * 0.14;      // 0.44 .. 0.58
    throwTimeScale = 0.72 + f * 0.10;   // 0.72 .. 0.82
  } else if (finalPower < 0.72) {
    // Medium throw: crisp athletic sidearm toss
    const f = (finalPower - 0.35) / 0.37;
    throwWeight = 0.72 + f * 0.16;      // 0.72 .. 0.88
    throwTimeScale = 0.95 + f * 0.15;   // 0.95 .. 1.10
  } else {
    // Full / Sweet-spot throw: explosive full-body sidearm whip!
    const f = THREE.MathUtils.clamp((finalPower - 0.72) / 0.28, 0, 1);
    throwWeight = 1.0;
    throwTimeScale = 1.22 + f * 0.13;   // 1.22 .. 1.35
  }

  // Exact synced release timing with Hand.R forward whip!
  const releaseDelay = RELEASE_TIME_IN_THROW / throwTimeScale;

  gameState = "throwing";
  pendingThrow = {
    power: finalPower,
    aimYaw: finalYaw,
    released: false,
    timer: 0,
    releaseDelay,
    timeScale: throwTimeScale,
    throwWeight,
  };

  audio.playThrowWhoosh(isSweet);
  if (isSweet) showBanner("最佳力度出手！");
  playClip("Throw", 0.06, THREE.LoopOnce, true, throwTimeScale, throwWeight);
  updatePowerUI(finalPower, false);
}

// --- Throw Pad Pointer Events ---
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

// --- Desktop Keyboard Support ---
const keysDown = new Set();
window.addEventListener("keydown", (e) => {
  if (roamMode) return;
  if (e.code === "Space" && !e.repeat) {
    e.preventDefault();
    startCharging();
  }
  keysDown.add(e.code);
});

window.addEventListener("keyup", (e) => {
  keysDown.delete(e.code);
  if (roamMode) return;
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
  loadingText.textContent = pct < 50 ? `正在铺开手绘海岛… ${pct}%` : `正在请出草帽少年… ${pct}%`;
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
    const [loadedIsland, boyGltf] = await Promise.all([
      loadModularIsland(
        scene,
        sunDir,
        Math.min(8, renderer.capabilities.getMaxAnisotropy()),
        (p) => {
          islandLoaded = p;
          updateLoadProgress();
        }
      ),
      loadGLB("./models/straw_hat_boy_rigged.glb", (p) => {
        boyLoaded = p;
        updateLoadProgress();
      }),
    ]);
    modularIsland = loadedIsland;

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
          enhanceGhibliMaterial(obj.material, { sunDir, isCharacter: true });
        }
      }
      if (obj.isBone) {
        const boneKey = obj.name.replace(/\./g, "");
        if (boneKey === "HandR") handRBone = obj;
        if (boneKey === "Pelvis") bones.Pelvis = obj;
        if (boneKey === "Spine") bones.Spine = obj;
        if (boneKey === "Chest") bones.Chest = obj;
        if (boneKey === "Neck") bones.Neck = obj;
        if (boneKey === "Head") bones.Head = obj;
        if (boneKey === "UpperArmR") bones.UpperArmR = obj;
        if (boneKey === "ForearmR") bones.ForearmR = obj;
        if (boneKey === "HandR") bones.HandR = obj;
        if (boneKey === "UpperArmL") bones.UpperArmL = obj;
        if (boneKey === "ForearmL") bones.ForearmL = obj;
        if (boneKey === "HandL") bones.HandL = obj;
        if (boneKey === "ThighL") bones.ThighL = obj;
        if (boneKey === "ThighR") bones.ThighR = obj;
        if (boneKey === "ShinL") bones.ShinL = obj;
        if (boneKey === "ShinR") bones.ShinR = obj;
        if (boneKey === "FootL") bones.FootL = obj;
        if (boneKey === "FootR") bones.FootR = obj;
      }
    });
    boyRoot.add(boyScene);
    boyRoot.position.set(PIER_SPOT.x, PIER_SPOT.y, PIER_SPOT.z);
    scene.add(boyRoot);

    boyRoot.updateMatrixWorld(true);
    const boyBox = new THREE.Box3().setFromObject(boyScene);
    const footOffset = PIER_SPOT.y - boyBox.min.y;
    boyScene.position.y += footOffset;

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
        playClip("Idle", 0.25, THREE.LoopRepeat, false, 1.0, 1.0);
        gameState = "idle";
        syncHandPebble();
        updatePowerUI(0, false);
      }
    });
    playClip("Idle", 0.01, THREE.LoopRepeat, false, 1.0, 1.0);

    const shore = bakeShoreMaps(modularIsland.group);
    ocean.setShoreMaps(shore.sdfTex, shore.heightTex);
    walkMap = buildWalkMap(modularIsland.islandBase, modularIsland.pier);
    cabinInterior = createCabinInterior(scene);
    roam = createRoamSystem({
      scene,
      camera,
      controls,
      canvas: renderer.domElement,
      walkMap,
      cabinInterior,
      modularIsland,
      audio,
      pierSpot: PIER_SPOT,
      getBoy: () => boyRoot,
      getBones: () => bones,
      getMixer: () => mixer,
      getActions: () => actions,
      playClip,
      fadeThen,
      getBodyProxies: () => bodyProxies,
      getContactWorld: () => contactWorld,
      gaitArena: GAIT_ARENA_MODE,
      onPrompt(info) {
        if (!roamMode) {
          interactPill.hidden = true;
          return;
        }
        if (!info) {
          interactPill.hidden = true;
          return;
        }
        interactPill.hidden = false;
        interactPillMain.textContent = info.label;
        interactPillSub.textContent = info.hint || "点击互动";
      },
      onCabinChange(inside) {
        cabinExitBtn.hidden = !inside;
        modularIsland.group.visible = !inside;
        seabed.mesh.visible = !inside;
        ocean.mesh.visible = !inside;
        sky.mesh.visible = !inside;
        scene.background = new THREE.Color(inside ? 0xe8c89a : 0xccecf0);
        scene.fog = inside ? new THREE.FogExp2(0xe8c89a, 0.002) : new THREE.FogExp2(0xdcf1ef, 0.0044);
      },
      onStartSkipping() {
        setCameraPreset("aim");
      },
      onLookout() {},
      onEnabledChange() {},
      onPoseChange() {},
    });

    bodyProxies = createBodyProxies(boyScene, scene);
    boneAudit = auditBoyArmature(boyScene);
    jointHarness = createJointHarness({
      getBones: () => bones,
      getBoy: () => boyRoot,
      getMixer: () => mixer,
      bodyProxies,
    });
    contactWorld = createContactWorld({
      walkMap,
      modularIsland,
      cabinInterior,
      gaitArena: GAIT_ARENA_MODE,
      getRoamState: () => (roam ? roam.getState() : { pose: "stand", insideCabin: false }),
    });
    contactWorld.onContactShadowChange((on) => {
      roam?.setContactShadowsEnabled(on);
    });
    installPhysicsDebug();
    const bootParams = new URLSearchParams(window.location.search);
    if (GAIT_ARENA_MODE) {
      gaitArena = createGaitArena(scene);
      if (modularIsland?.group) modularIsland.group.visible = false;
      if (ocean?.mesh) ocean.mesh.visible = false;
      if (seabed?.mesh) seabed.mesh.visible = false;
      if (sky?.mesh) sky.mesh.visible = false;
      if (cabinInterior?.group) cabinInterior.group.visible = false;
      if (ambientLife?.group) ambientLife.group.visible = false;
      if (targetRings?.group) targetRings.group.visible = false;
      scene.background = new THREE.Color(0xf0f4f8);
      scene.fog = null;
      renderer.shadowMap.enabled = false;
      contactWorld.setContactShadows(false);
      // Hide mobile/roam HUD clutter in test arena
      if (roamUi) roamUi.style.display = "none";
      document.querySelectorAll(".hud, .hud-top, .top-bar, .cam-pills, .score-card, #hud, #top-bar, #cam-bar, header").forEach((el) => { el.style.display = "none"; });
    }
    if (bootParams.get("shadows") === "off") {
      contactWorld.setContactShadows(false);
    }
    if (bootParams.get("proxies") === "1") {
      bodyProxies.setShowProxies(true);
    }
    if (bootParams.get("roam") === "1" || GAIT_ARENA_MODE) {
      setCameraPreset("hero", true);
    }
    if (GAIT_ARENA_MODE && roam) {
      roam.debugTeleport(-1.5, 0, Math.PI / 2);
      roam.debugFollowCam(false);
      window.__GAME__.setFixedCamera("side", { origin: [0, 0, 0], walkYaw: Math.PI / 2 });
    }

    interactPill.addEventListener("click", () => {
      if (!roam) return;
      const st = roam.getState();
      if (st.pose === "sit" || st.pose === "warm" || st.pose === "lounge" || st.pose === "lie") {
        roam.standUp();
      } else {
        roam.interact();
      }
    });
    cabinExitBtn.addEventListener("click", () => {
      if (roam) roam.debugInteract("exitCabin");
    });

    loadingFill.style.width = "100%";
    loadingText.textContent = "准备就绪！";
    setTimeout(() => loadingVeil.classList.add("hidden"), 220);
  } catch (err) {
    console.error("Failed to load 3D assets:", err);
    loadingText.textContent = "模型加载失败，请刷新重试";
  }
}

initAssets();


// ---------------------------------------------------------------------------
// Full-screen Studio Ghibli watercolor post-processing
// One scene WebGLRenderTarget (linear HDR-ish, with DepthTexture) + one fullscreen pass:
//  - hair-thin warm sepia / teal hand-inked contours from linearized depth + luminance edges
//  - subtle cold-press cotton paper tooth unified across the whole frame
//  - gentle warm sunlit highlight lift + midtone pigment granulation
// The pass also applies the renderer's ACES filmic tone mapping + sRGB output encoding,
// because rendering into a render target skips both.
// ---------------------------------------------------------------------------
const paperTex = new THREE.TextureLoader().load("./textures/watercolor_paper.png");
paperTex.wrapS = THREE.RepeatWrapping;
paperTex.wrapT = THREE.RepeatWrapping;
paperTex.colorSpace = THREE.NoColorSpace;
paperTex.minFilter = THREE.LinearMipmapLinearFilter;
paperTex.magFilter = THREE.LinearFilter;

const postDepthTexture = new THREE.DepthTexture(1, 1);
postDepthTexture.type = THREE.UnsignedIntType;
postDepthTexture.minFilter = THREE.NearestFilter;
postDepthTexture.magFilter = THREE.NearestFilter;

// Display-referred copy of the fully tone-mapped + sRGB-encoded frame (see renderWatercolorFrame)
function makeScreenCopyTexture(w, h) {
  const tex = new THREE.FramebufferTexture(w, h);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}
let screenCopyTexture = makeScreenCopyTexture(1, 1);

const postTarget = new THREE.WebGLRenderTarget(1, 1, {
  type: THREE.HalfFloatType,
  depthBuffer: true,
  depthTexture: postDepthTexture,
  samples: 4, // MSAA color; depth is blitted to the depth texture on resolve
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
});
postTarget.texture.colorSpace = THREE.LinearSRGBColorSpace;

const postMaterial = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: {
    tDiffuse: { value: screenCopyTexture },
    tDepth: { value: postDepthTexture },
    tPaper: { value: paperTex },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uPixelRatio: { value: 1 },
    uNear: { value: camera.near },
    uFar: { value: camera.far },
    uExposure: { value: renderer.toneMappingExposure },
    uInkStrength: { value: 0.82 },
    uPaperStrength: { value: 0.07 },
    uPaperScale: { value: 1.0 },
    uInvViewProj: { value: new THREE.Matrix4() },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform sampler2D tPaper;
    uniform vec2 uResolution;
    uniform float uPixelRatio;
    uniform float uNear;
    uniform float uFar;
    uniform float uExposure;
    uniform float uInkStrength;
    uniform float uPaperStrength;
    uniform float uPaperScale;
    uniform mat4 uInvViewProj;
    varying vec2 vUv;

    float lumOf(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

    float linearDepth(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      float z = d * 2.0 - 1.0;
      return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
    }

    vec3 worldPosFromDepth(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      vec4 ndc = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vec4 wp = uInvViewProj * ndc;
      return wp.xyz / max(wp.w, 1e-5);
    }

    // --- three.js ACES Filmic tone mapping (kept identical to the direct-render path) ---
    vec3 postRRTAndODTFit(vec3 v) {
      vec3 a = v * (v + 0.0245786) - 0.000090537;
      vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
      return a / b;
    }
    vec3 postACES(vec3 color) {
      const mat3 ACESInputMat = mat3(
        vec3(0.59719, 0.07600, 0.02840),
        vec3(0.35458, 0.90834, 0.13383),
        vec3(0.04823, 0.01566, 0.83777)
      );
      const mat3 ACESOutputMat = mat3(
        vec3( 1.60475, -0.10208, -0.00327),
        vec3(-0.53108,  1.10813, -0.07276),
        vec3(-0.07367, -0.00605,  1.07602)
      );
      color *= uExposure / 0.6;
      color = ACESInputMat * color;
      color = postRRTAndODTFit(color);
      color = ACESOutputMat * color;
      return clamp(color, 0.0, 1.0);
    }
    vec3 linearToSRGB(vec3 c) {
      return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
    }
    vec3 sRGBToLinear(vec3 c) {
      return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
    }

    void main() {
      vec2 texel = 1.0 / uResolution;
      // ~1 CSS pixel wide sampling step => hair-thin lines on retina and non-retina alike
      vec2 px = texel * max(1.0, uPixelRatio);

      vec3 col = texture2D(tDiffuse, vUv).rgb;

      // ---------------- Depth contours (Roberts cross on linearized depth) ----------------
      float dC  = linearDepth(vUv);
      float dR  = linearDepth(vUv + vec2(px.x, 0.0));
      float dL  = linearDepth(vUv - vec2(px.x, 0.0));
      float dU  = linearDepth(vUv + vec2(0.0, px.y));
      float dD  = linearDepth(vUv - vec2(0.0, px.y));
      float dRU = linearDepth(vUv + px);
      float dLD = linearDepth(vUv - px);
      float dRD = linearDepth(vUv + vec2(px.x, -px.y));
      float dLU = linearDepth(vUv + vec2(-px.x, px.y));

      // relative depth differences: a step is an edge only if it is large vs. distance
      float g1 = abs(dRU - dLD) / max(dC, 0.001);
      float g2 = abs(dRD - dLU) / max(dC, 0.001);
      float depthGrad = sqrt(g1 * g1 + g2 * g2);
      // grazing surfaces (water seen at a distance, slopes) change depth smoothly: threshold adapts
      float slope = (abs(dR - dL) + abs(dU - dD)) / max(dC, 0.001);
      float depthEdge = smoothstep(0.035 + slope * 0.9, 0.11 + slope * 1.6, depthGrad);

      // ---------------- Subtle luminance edges (painted shapes, texture detail) ----------------
      float lC  = lumOf(col);
      float lRU = lumOf(texture2D(tDiffuse, vUv + px).rgb);
      float lLD = lumOf(texture2D(tDiffuse, vUv - px).rgb);
      float lRD = lumOf(texture2D(tDiffuse, vUv + vec2(px.x, -px.y)).rgb);
      float lLU = lumOf(texture2D(tDiffuse, vUv + vec2(-px.x, px.y)).rgb);
      float lumGrad = length(vec2(lRU - lLD, lRD - lLU)) / (lC + 0.18);
      float lumEdge = smoothstep(0.22, 0.62, lumGrad);

      // Eliminate submerged-stone depth-outline artifact at the waterline:
      // the ocean mesh has depthWrite=false, so submerged stones (worldY <= 0) write depth
      // next to the far sky dome. Mask depth contours cleanly above the waterline (y > 0.05).
      vec3 wpC = worldPosFromDepth(vUv);
      float aboveWater = smoothstep(0.03, 0.18, wpC.y);
      depthEdge *= aboveWater;

      // Keep watercolor ink off the water surface so reflections and sparkle stay clean
      float waterBand = 1.0 - smoothstep(0.02, 0.22, abs(wpC.y));
      float tealish = smoothstep(-0.02, 0.14, col.b - col.r * 0.85);
      float waterMask = waterBand * tealish;
      depthEdge *= 1.0 - waterMask;
      lumEdge *= 1.0 - waterMask * 0.92;

      // fade lines with distance: far ocean / horizon / sky never get noisy lines
      float distFade = 1.0 - smoothstep(26.0, 70.0, dC);
      float skyMask = step(dC, uFar * 0.5); // background (sky dome writes no depth => far) excluded
      float edge = max(depthEdge, (lumEdge * 0.50 * depthEdge + lumEdge * 0.34 * (1.0 - smoothstep(18.0, 45.0, dC))) * aboveWater);
      edge *= distFade * skyMask * uInkStrength;

      // delicate, tasteful line weight
      float inkAlpha = clamp(edge, 0.0, 1.0) * 0.34;

      // warm sepia ink on warm subjects, teal ink on cool (water-side / foliage shadow) subjects
      vec3 inkSepia = vec3(0.290, 0.239, 0.184); // #4a3d2f
      vec3 inkTeal  = vec3(0.173, 0.314, 0.337); // #2c5056
      float coolness = smoothstep(-0.02, 0.16, col.b - col.r * 0.92);
      vec3 ink = mix(inkSepia, inkTeal, coolness);
      // multiply-style ink so lines feel like pigment soaked into paper, not drawn black
      vec3 inked = mix(col, col * mix(vec3(1.0), ink, 0.85), inkAlpha);
      col = inked;

      // ---------------- Subtle watercolor pigment bloom & warm sunny lift ----------------
      float lum = lumOf(col);
      // warm sunlit highlight lift
      float hi = smoothstep(0.45, 1.3, lum);
      col *= mix(vec3(1.0), vec3(1.035, 1.012, 0.972), hi);
      // airy lift in the light mids (watercolor luminosity) without washing contrast
      col = mix(col, col * 1.03 + vec3(0.006, 0.006, 0.004), smoothstep(0.12, 0.6, lum) * (1.0 - hi));
      // gently deepen the deepest pigment pools for contrast retention
      col *= mix(vec3(1.0), vec3(0.975, 0.985, 1.0), (1.0 - smoothstep(0.02, 0.16, lum)) * 0.8);

      // tone map + encode exactly like the default renderer path
      // tDiffuse holds the display-referred frame (ACES + sRGB already applied by the
      // direct render), so custom ShaderMaterials (sky/sea) and lit materials match exactly.
      vec3 srgb = col;

      // ---------------- Cold-press watercolor paper grain unification ----------------
      vec2 paperUv = gl_FragCoord.xy / (512.0 * max(1.0, uPixelRatio) * uPaperScale);
      float paper = texture2D(tPaper, paperUv).r;          // ~0.5 centered
      float paper2 = texture2D(tPaper, paperUv * 2.37 + vec2(0.31, 0.67)).r;
      float tooth = (paper - 0.5) * 0.72 + (paper2 - 0.5) * 0.28;

      // soft-light style modulation
      vec3 soft = srgb + tooth * uPaperStrength * 2.0 * (srgb * (1.0 - srgb) * 1.6 + 0.08);
      // multiply style for pigment granulation: pigment settles in paper valleys (darker mids)
      float midtone = 4.0 * lumOf(srgb) * (1.0 - lumOf(srgb));
      float gran = min(tooth, 0.0) * 0.55 * midtone; // only darken in the tooth valleys
      soft *= 1.0 + gran * 0.9;
      srgb = clamp(soft, 0.0, 1.0);

      gl_FragColor = vec4(srgb, 1.0);
    }
  `,
});

const postScene = new THREE.Scene();
const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial);
postQuad.frustumCulled = false;
postScene.add(postQuad);

function resizePostTarget() {
  const pr = renderer.getPixelRatio();
  const w = Math.max(1, Math.floor(window.innerWidth * pr));
  const h = Math.max(1, Math.floor(window.innerHeight * pr));
  postTarget.setSize(w, h);
  if (screenCopyTexture.image.width !== w || screenCopyTexture.image.height !== h) {
    // FramebufferTexture storage is allocated once; recreate it so the copy matches the new size.
    screenCopyTexture.dispose();
    screenCopyTexture = makeScreenCopyTexture(w, h);
    postMaterial.uniforms.tDiffuse.value = screenCopyTexture;
  }
  postMaterial.uniforms.uResolution.value.set(w, h);
  postMaterial.uniforms.uPixelRatio.value = pr;
}

function renderWatercolorFrame() {
  camera.updateMatrixWorld();
  invViewProj.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  postMaterial.uniforms.uInvViewProj.value.copy(invViewProj);

  // Opaque refraction / depth pass for coastal water optics
  const oceanWasVisible = ocean.mesh.visible;
  if (oceanWasVisible) {
    ocean.mesh.visible = false;
    renderer.setRenderTarget(refractTarget);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    ocean.mesh.visible = true;
    ocean.setFrameState({
      camera,
      depthTex: refractDepthTexture,
      refractTex: refractTarget.texture,
      resolution: drawSize,
      invViewProj,
    });
  }

  // Pass A: scene into the linear RT purely to capture a clean depth texture.
  renderer.setRenderTarget(postTarget);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  // Pass B: normal direct render to the canvas => exact original tone mapping + sRGB output
  // (custom ShaderMaterials skip both, lit materials get both; identical to the pre-post look).
  renderer.render(scene, camera);
  // Copy the display-referred canvas pixels, then run the watercolor post pass over them.
  renderer.copyFramebufferToTexture(screenCopyTexture);
  renderer.render(postScene, postCamera);
}

const refractDepthTexture = new THREE.DepthTexture(1, 1);
refractDepthTexture.type = THREE.UnsignedIntType;
refractDepthTexture.minFilter = THREE.NearestFilter;
refractDepthTexture.magFilter = THREE.NearestFilter;
const refractTarget = new THREE.WebGLRenderTarget(1, 1, {
  type: THREE.HalfFloatType,
  depthBuffer: true,
  depthTexture: refractDepthTexture,
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
});
refractTarget.texture.colorSpace = THREE.LinearSRGBColorSpace;
const invViewProj = new THREE.Matrix4();
const drawSize = new THREE.Vector2(1, 1);

function resizeRefractTarget() {
  const pr = renderer.getPixelRatio();
  const w = Math.max(1, Math.floor(window.innerWidth * pr));
  const h = Math.max(1, Math.floor(window.innerHeight * pr));
  refractTarget.setSize(w, h);
  drawSize.set(w, h);
}

resizePostTarget();
resizeRefractTarget();

// --- Resize Handling ---
window.addEventListener("resize", () => {
  camera.fov = window.innerWidth < 680 ? 54 : 46;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  resizePostTarget();
  resizeRefractTarget();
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
  seabed.update(elapsed);
  ambientLife.update(elapsed);
  if (modularIsland) modularIsland.update(elapsed, dt);
  if (cabinInterior) cabinInterior.update(elapsed);
  targetRings.update(dt, elapsed);

  if (roamMode && roam) {
    roam.update(dt, elapsed);
    skipping.updateAimPreview(false, PIER_SPOT, aimYaw, 0, false, elapsed);
  } else {
    // Keyboard aiming while idle or charging
    if (keysDown.has("KeyA") || keysDown.has("ArrowLeft")) {
      aimYaw = THREE.MathUtils.clamp(aimYaw + 1.35 * dt, -AIM_YAW_LIMIT, AIM_YAW_LIMIT);
    }
    if (keysDown.has("KeyD") || keysDown.has("ArrowRight")) {
      aimYaw = THREE.MathUtils.clamp(aimYaw - 1.35 * dt, -AIM_YAW_LIMIT, AIM_YAW_LIMIT);
    }

    if (boyRoot) {
      boyRoot.rotation.y = THREE.MathUtils.lerp(boyRoot.rotation.y, aimYaw, Math.min(1, dt * 10));
    }
  }

  // Charging gauge progression (~1.1s to full, then gentle oscillation)
  if (!roamMode && gameState === "charging") {
    chargeTime += dt;
    if (chargeTime <= 1.1) {
      chargePower = THREE.MathUtils.clamp(chargeTime / 1.1, 0.06, 1.0);
    } else {
      const osc = Math.cos((chargeTime - 1.1) * 3.2);
      chargePower = 0.68 + osc * 0.32;
    }
    smoothChargePower = THREE.MathUtils.lerp(smoothChargePower, chargePower, Math.min(1, dt * 16));
    const isSweet = chargePower >= SWEET_MIN && chargePower <= SWEET_MAX;
    updatePowerUI(chargePower, true);
    skipping.updateAimPreview(true, getReleaseOrigin(), aimYaw, chargePower, isSweet, elapsed);
  } else if (!roamMode) {
    skipping.updateAimPreview(false, PIER_SPOT, aimYaw, 0, false, elapsed);
  }

  // Update AnimationMixer + apply power-scaled procedural coil / whip follow-through!
  if (mixer) mixer.update(dt);
  if (followThroughBoost > 0) {
    followThroughBoost = Math.max(0, followThroughBoost - dt * 2.4);
  }
  if (roamMode && roam && roam.applyPose(elapsed)) {
    // procedural free-roam pose owns the skeleton this frame
  } else {
    applyPowerScaledPose(elapsed);
  }

  if (boyRoot && bodyProxies && contactWorld) {
    boyRoot.updateMatrixWorld(true);
    const proxies = bodyProxies.update();
    const push = contactWorld.step(dt, {
      proxies,
      locomoting: Boolean(roamMode && roam?.isLocomoting()),
      insideCabin: Boolean(roam?.getState().insideCabin),
    });
    if (push.hits && (Math.abs(push.x) > 1e-5 || Math.abs(push.z) > 1e-5)) {
      roam.applyWorldPush(push.x, push.z);
      roam.replantFeet?.();
      boyRoot.updateMatrixWorld(true);
      bodyProxies.update();
    }
    if (bodyProxies.isShowing() && (refreshPhysicsHud._t || 0) + 180 < performance.now()) {
      refreshPhysicsHud._t = performance.now();
      refreshPhysicsHud();
    }
  }

  // Synced Throw release timing (adapts to power-scaled throwTimeScale!)
  if (gameState === "throwing" && pendingThrow) {
    pendingThrow.timer += dt;
    if (!pendingThrow.released && pendingThrow.timer >= pendingThrow.releaseDelay) {
      pendingThrow.released = true;
      if (handPebble) handPebble.visible = false;
      const origin = getReleaseOrigin();
      skipping.launchStone(origin, pendingThrow.aimYaw, pendingThrow.power);

      // High-power throw follow-through whip + subtle camera impulse!
      if (pendingThrow.power >= 0.45) {
        followThroughPower = (pendingThrow.power - 0.35) / 0.65;
        followThroughBoost = 1.0;
      }
      if (pendingThrow.power >= 0.70) {
        camImpulse = 0.22 * pendingThrow.power;
      }

      gameState = "watching";
      followStoneActive = true;
      userInterruptedFollow = false;
    }
  }

  skipping.update(dt, camera);

  // Dynamic Stone Follow-Cam (with crisp impulse on full throws)
  if (followStoneActive && skipping.activeStone && !skipping.activeStone.sinking) {
    const sp = skipping.activeStone.pos;
    const sv = skipping.activeStone.vel;
    const flatDir = new THREE.Vector3(sv.x, 0, sv.z);
    if (flatDir.lengthSq() > 0.01) flatDir.normalize();
    else flatDir.set(0, 0, 1);

    const side = new THREE.Vector3(-flatDir.z, 0, flatDir.x);
    tmpCamGoal
      .copy(sp)
      .addScaledVector(flatDir, -4.9)
      .addScaledVector(side, 2.1);
    tmpCamGoal.y = Math.max(1.28, sp.y + 1.38);

    tmpTargetGoal.copy(sp).addScaledVector(flatDir, 2.8);
    tmpTargetGoal.y = 0.24;

    camera.position.lerp(tmpCamGoal, Math.min(1, dt * 4.5));
    controls.target.lerp(tmpTargetGoal, Math.min(1, dt * 6.0));
  }

  if (camImpulse > 0.001) {
    camera.position.y -= camImpulse * 0.14;
    camImpulse = Math.max(0, camImpulse - dt * 1.4);
  }

  if (returnPresetTimer > 0) {
    returnPresetTimer -= dt;
    if (returnPresetTimer <= 0) {
      setCameraPreset(activePreset, false);
    }
  }

  if (camGlide) {
    camGlide.elapsed += dt;
    const t = Math.min(1, camGlide.elapsed / camGlide.duration);
    const ease = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(camGlide.fromPos, camGlide.toPos, ease);
    controls.target.lerpVectors(camGlide.fromTarget, camGlide.toTarget, ease);
    if (t >= 1) camGlide = null;
  }

  if (fixedCamState) {
    if (fixedCamState.track && roam) {
      const b = roam.getState().boy;
      const dx = b[0] - fixedCamState.anchor[0];
      const dz = b[2] - fixedCamState.anchor[2];
      camera.position.set(
        fixedCamState.basePos[0] + dx,
        fixedCamState.basePos[1],
        fixedCamState.basePos[2] + dz
      );
      controls.target.set(
        fixedCamState.baseTarget[0] + dx,
        fixedCamState.baseTarget[1],
        fixedCamState.baseTarget[2] + dz
      );
    } else {
      camera.position.set(fixedCamState.basePos[0], fixedCamState.basePos[1], fixedCamState.basePos[2]);
      controls.target.set(fixedCamState.baseTarget[0], fixedCamState.baseTarget[1], fixedCamState.baseTarget[2]);
    }
    camera.lookAt(controls.target);
  }
  controls.update();
  renderWatercolorFrame();
}

animate();

// --- Virtual joystick (mobile free-roam) ---
(() => {
  if (!joystickEl) return;
  let pid = null;
  const setKnob = (dx, dy) => {
    joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const updateJoy = (e) => {
    const rect = joystickEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const max = rect.width * 0.32;
    const len = Math.hypot(dx, dy) || 1;
    if (len > max) {
      dx = (dx / len) * max;
      dy = (dy / len) * max;
    }
    setKnob(dx, dy);
    if (roam) roam.setJoystick(dx / max, dy / max, true);
  };
  joystickEl.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    pid = e.pointerId;
    try { joystickEl.setPointerCapture(e.pointerId); } catch {}
    updateJoy(e);
  });
  joystickEl.addEventListener("pointermove", (e) => {
    if (pid !== e.pointerId) return;
    e.stopPropagation();
    updateJoy(e);
  });
  const endJoy = (e) => {
    if (pid !== e.pointerId) return;
    pid = null;
    setKnob(0, 0);
    if (roam) roam.setJoystick(0, 0, false);
  };
  joystickEl.addEventListener("pointerup", endJoy);
  joystickEl.addEventListener("pointercancel", endJoy);
})();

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
    gameState = "idle";
    startCharging();
    chargeTime = power * 1.1;
    chargePower = power;
    smoothChargePower = power;
    updatePowerUI(chargePower, true);
    if (mixer) mixer.update(0.016);
    applyPowerScaledPose(clock.elapsedTime);
    boyRoot.updateMatrixWorld(true);
    renderWatercolorFrame();
  },
  triggerSweetThrow: (yaw = 0.16, power = 0.78) => {
    aimYaw = yaw;
    if (boyRoot) boyRoot.rotation.y = yaw;
    gameState = "idle";
    startCharging();
    chargePower = power;
    smoothChargePower = power;
    releaseThrow();
  },
  getState: () => ({
    gameState,
    skips: currentSkips,
    score: totalScore,
    bestSkips,
    chargePower,
    hasStone: Boolean(skipping.activeStone),
    camPos: camera.position.toArray(),
    roam: roam ? roam.getState() : null,
    preset: activePreset,
  }),
  roamTeleport: (x, z, yaw = 0) => roam && roam.debugTeleport(x, z, yaw),
  roamInteract: (id) => roam && roam.debugInteract(id),
  roamStand: () => roam && roam.standUp(),
  roamWalkTo: (x, z) => roam && roam.debugWalkTo(x, z),
  roamFollowCam: (on) => {
    if (on) fixedCamState = null;
    return roam && roam.debugFollowCam(on);
  },
  setFixedCamera: (preset, opts = {}) => {
    if (!preset) {
      fixedCamState = null;
      camera.fov = window.innerWidth < 680 ? 54 : 46;
      camera.updateProjectionMatrix();
      return null;
    }
    camGlide = null;
    followStoneActive = false;
    if (roam) roam.debugFollowCam(false);
    const st = roam ? roam.getState() : { boy: [0, 0, 0], yaw: Math.PI / 2 };
    const origin = opts.origin || [st.boy[0], st.boy[1] || 0, st.boy[2]];
    const walkYaw = opts.walkYaw !== undefined ? opts.walkYaw : st.yaw;
    const fx = Math.sin(walkYaw);
    const fz = Math.cos(walkYaw);
    // Camera-side lateral vector: for walkYaw = PI/2 (+X), places camera at +Z looking toward -Z
    // so character walks cleanly left-to-right with reference poles behind him.
    const rx = -fz;
    const rz = fx;

    const fov = opts.fov || (preset === "closeup" ? 32 : 38);
    camera.fov = fov;
    camera.updateProjectionMatrix();

    let pos, target;
    const ox = origin[0], oy = origin[1], oz = origin[2];
    if (preset === "side") {
      // Fixed side camera perpendicular to walk path; character crosses full frame (3+ gait cycles)
      const dist = opts.dist || 2.70;
      pos = [ox + rx * dist, oy + 0.72, oz + rz * dist];
      target = [ox, oy + 0.64, oz];
    } else if (preset === "front") {
      // Fixed front camera ahead of walk path; character walks straight toward camera
      const dist = opts.dist || 2.40;
      pos = [ox + fx * dist, oy + 0.72, oz + fz * dist];
      target = [ox, oy + 0.64, oz];
    } else if (preset === "back") {
      // Fixed rear camera behind walk path; character walks straight away from camera
      const dist = opts.dist || 2.25;
      pos = [ox - fx * dist, oy + 0.76, oz - fz * dist];
      target = [ox + fx * 0.5, oy + 0.65, oz + fz * 0.5];
    } else if (preset === "angle45") {
      // Fixed 45-degree front-three-quarter camera
      const d = opts.dist || 2.65;
      const s = Math.SQRT1_2 * d;
      pos = [ox + (fx + rx) * s, oy + 0.86, oz + (fz + rz) * s];
      target = [ox, oy + 0.65, oz];
    } else if (preset === "closeup") {
      // Tight lower-body macro camera focused on feet, ankles, shins, knees & floor grid
      const dist = opts.dist || 1.18;
      pos = [ox + rx * dist, oy + 0.30, oz + rz * dist];
      target = [ox, oy + 0.27, oz];
    } else {
      throw new Error(`Unknown fixed camera preset: ${preset}`);
    }

    fixedCamState = {
      preset,
      basePos: pos,
      baseTarget: target,
      anchor: [st.boy[0], st.boy[1] || 0, st.boy[2]],
      track: Boolean(opts.track),
    };
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(target[0], target[1], target[2]);
    camera.lookAt(controls.target);
    controls.update();
    renderWatercolorFrame();
    return { preset, pos, target, fov, track: fixedCamState.track };
  },
  enterRoam: () => setCameraPreset("hero", true),
  debugSimSteps: (n = 1) => {
    if (!roam || !mixer) return null;
    const steps = Math.max(1, Math.min(7200, n | 0));
    for (let i = 0; i < steps; i++) {
      roam.update(1 / 60, clock.elapsedTime + i / 60);
      mixer.update(1 / 60);
      roam.applyPose(clock.elapsedTime + i / 60);
      if (boyRoot && bodyProxies && contactWorld) {
        boyRoot.updateMatrixWorld(true);
        const proxies = bodyProxies.update();
        const push = contactWorld.step(1 / 60, {
          proxies,
          locomoting: Boolean(roam.isLocomoting()),
          insideCabin: Boolean(roam.getState().insideCabin),
        });
        if (push.hits && (Math.abs(push.x) > 1e-5 || Math.abs(push.z) > 1e-5)) {
          roam.applyWorldPush(push.x, push.z);
          roam.replantFeet?.();
        }
        bodyProxies.update();
      }
    }
    return roam.locomotion?.getSummary?.() || null;
  },
  debugSimWithOuterDt: (outerDt, totalSec) => {
    if (!roam || !mixer) return null;
    const frames = Math.max(1, Math.round(totalSec / outerDt));
    let t = clock.elapsedTime;
    for (let i = 0; i < frames; i++) {
      t += outerDt;
      roam.update(outerDt, t);
      mixer.update(outerDt);
      roam.applyPose(t);
      if (boyRoot && bodyProxies && contactWorld) {
        boyRoot.updateMatrixWorld(true);
        const proxies = bodyProxies.update();
        const push = contactWorld.step(outerDt, {
          proxies,
          locomoting: Boolean(roam.isLocomoting()),
          insideCabin: Boolean(roam.getState().insideCabin),
        });
        if (push.hits && (Math.abs(push.x) > 1e-5 || Math.abs(push.z) > 1e-5)) {
          roam.applyWorldPush(push.x, push.z);
          roam.replantFeet?.();
          boyRoot.updateMatrixWorld(true);
          bodyProxies.update();
        }
      }
    }
    return { frames, outerDt, totalSec: +(frames * outerDt).toFixed(4), boy: roam.getState().boy, summary: roam.locomotion?.getSummary?.() || null };
  },
  debugSetMove: (x, z, speed01 = 1) => roam && roam.debugSetMove(x, z, speed01),
  debugClearMove: () => roam && roam.debugClearMove(),
  debugSuddenStop: () => roam && roam.debugSuddenStop(),
  debugTurnInPlace: (d = Math.PI) => roam && roam.debugTurnInPlace(d),
};

function formatContactTable(report) {
  const lines = [
    "part        gap_mm   state         surface",
    "----------------------------------------------",
  ];
  for (const row of report.parts) {
    const gap = row.signedGapMm == null ? "   n/a" : row.signedGapMm.toFixed(1).padStart(7);
    lines.push(
      `${row.part.padEnd(10)} ${gap}  ${String(row.state).padEnd(12)} ${row.surfaceId || "-"}`
    );
  }
  return lines.join("\n");
}

function ensurePhysicsHud() {
  if (physicsHud) return physicsHud;
  physicsHud = document.createElement("pre");
  physicsHud.id = "physics-contact-hud";
  physicsHud.setAttribute("aria-hidden", "true");
  document.body.appendChild(physicsHud);
  return physicsHud;
}

function refreshPhysicsHud() {
  if (!bodyProxies?.isShowing()) {
    if (physicsHud) physicsHud.hidden = true;
    return;
  }
  const hud = ensurePhysicsHud();
  hud.hidden = false;
  const report = window.__physicsDebug.getContactReport();
  const loco = window.__physicsDebug.getLocomotionState?.();
  const locoLine = loco
    ? `L1 ${loco.locoState}  spd=${loco.speed.toFixed(2)}  gait=${loco.gait.toFixed(2)}  L=${loco.feet.L.phase}${loco.feet.L.locked ? "*" : ""}  R=${loco.feet.R.phase}${loco.feet.R.locked ? "*" : ""}\n`
    : "";
  hud.textContent = `${locoLine}Phase 1 contact  shadows=${report.contactShadows ? "on" : "off"}\n${formatContactTable(report)}`;
}

function installPhysicsDebug() {
  ensurePhysicsHud().hidden = true;
  window.__physicsDebug = {
    getContactReport() {
      if (!bodyProxies || !contactWorld) return null;
      bodyProxies.update();
      const proxies = bodyProxies.getSnapshot();
      const parts = contactWorld.evaluateBodyContacts(proxies);
      const skinned = bodyProxies.measureSkinnedBottoms();
      const ids = contactWorld.defaultSurfaceIds();
      const skinnedParts = {};
      for (const [part, sample] of Object.entries(skinned)) {
        if (!sample.n) continue;
        const support = contactWorld.querySupportAt(sample.x, sample.z, sample.y + 1.6, ids);
        const gapMm = support ? (sample.y - support.y) * 1000 : null;
        skinnedParts[part] = {
          bottomY: sample.y,
          surfaceY: support?.y ?? null,
          signedGapMm: gapMm,
          surfaceId: support?.surfaceId ?? null,
          state: gapMm == null ? "floating" : gapMm > 8 ? "floating" : gapMm < -8 ? "penetrating" : "contact",
        };
      }
      return {
        pose: roam ? roam.getState() : null,
        surfaces: ids,
        contactShadows: contactWorld.getContactShadows(),
        showProxies: bodyProxies.isShowing(),
        calibration: bodyProxies.calibration,
        parts,
        skinned: skinnedParts,
        feet: contactWorld.queryFootContacts(proxies),
        soles: contactWorld.querySoleContacts(bodyProxies.getSoleAnchors()),
        stairs: roam && !roam.getState().insideCabin
          ? contactWorld.detectStairs(roam.getState().boy[0], roam.getState().boy[2])
          : null,
        physics: contactWorld.getLastStep(),
      };
    },
    setShowProxies(on) {
      bodyProxies?.setShowProxies(on);
      if (on) {
        bodyProxies.update();
        refreshPhysicsHud();
      } else if (physicsHud) {
        physicsHud.hidden = true;
      }
    },
    setContactShadows(on) {
      contactWorld?.setContactShadows(on);
    },
    querySupportAt(x, z, refY, filter) {
      return contactWorld?.querySupportAt(x, z, refY, filter) || null;
    },
    getProxies() {
      return bodyProxies?.getSnapshot() || null;
    },
    listSurfaces() {
      return contactWorld?.listSurfaceIds() || [];
    },
    profile7Parts(frames = 60, opts = {}) {
      if (!roam || !mixer || !boyRoot || !bodyProxies || !contactWorld) return null;
      const clearCache = Boolean(opts.clearCachePerFrame);
      const loco = roam.locomotion;
      contactWorld.setRaycastPerfEnabled(true);
      contactWorld.resetRaycastPerf();
      loco?.setPerfEnabled?.(true);
      loco?.resetPerf?.();

      let proxyUpdateMs = 0;
      let boneMatrixMs = 0;
      let gaitTotalMs = 0;
      let renderMs = 0;
      let debugTelemetryMs = 0;

      for (let i = 0; i < frames; i++) {
        if (clearCache) contactWorld.clearTerrainCache();
        const t = clock.elapsedTime + i / 60;

        // Gait + pose (includes internal IK + raycasts which we subtract cleanly below)
        const tg0 = performance.now();
        roam.update(1 / 60, t);
        mixer.update(1 / 60);
        roam.applyPose(t);
        gaitTotalMs += performance.now() - tg0;

        // Bone matrix update
        const tb0 = performance.now();
        boyRoot.updateMatrixWorld(true);
        boneMatrixMs += performance.now() - tb0;

        // Collision proxy update + contactWorld.step
        const tp0 = performance.now();
        const proxies = bodyProxies.update();
        const push = contactWorld.step(1 / 60, {
          proxies,
          locomoting: Boolean(roam.isLocomoting()),
          insideCabin: Boolean(roam.getState().insideCabin),
        });
        if (push.hits && (Math.abs(push.x) > 1e-5 || Math.abs(push.z) > 1e-5)) {
          roam.applyWorldPush(push.x, push.z);
          roam.replantFeet?.();
        }
        proxyUpdateMs += performance.now() - tp0;

        // Render
        const tr0 = performance.now();
        renderWatercolorFrame();
        renderMs += performance.now() - tr0;

        // Debug telemetry collection (paused raycastPerf so gameplay raycasts are not double-counted)
        contactWorld.setRaycastPerfEnabled(false);
        const td0 = performance.now();
        jointHarness?.measureCurrentPose("perf");
        contactWorld.querySoleContacts(bodyProxies.getSoleAnchors());
        debugTelemetryMs += performance.now() - td0;
        contactWorld.setRaycastPerfEnabled(true);
      }

      const rayPerf = contactWorld.getRaycastPerf();
      const locoPerf = loco?.getPerf?.() || { ikMs: 0 };
      contactWorld.setRaycastPerfEnabled(false);
      loco?.setPerfEnabled?.(false);

      // Isolate pure gait computation by subtracting IK & terrain raycast inside gait+pose
      // (Note: rayPerf also includes raycasts from debugTelemetry querySoleContacts; measure telemetry raycasts separately or note total raycast)
      const terrainRaycastMs = rayPerf.ms / frames;
      const ikSolveMs = locoPerf.ikMs / frames;
      const pureGaitMs = Math.max(0.01, (gaitTotalMs - locoPerf.ikMs - rayPerf.ms) / frames);
      return {
        frames,
        bvhEnabled: contactWorld.getBvhStats().enabled,
        clearCachePerFrame: clearCache,
        raycastCallsPerFrame: +(rayPerf.calls / frames).toFixed(2),
        terrainRaycastMs: +terrainRaycastMs.toFixed(3),
        collisionProxyUpdateMs: +(proxyUpdateMs / frames).toFixed(3),
        boneMatrixUpdateMs: +(boneMatrixMs / frames).toFixed(3),
        ikSolveMs: +ikSolveMs.toFixed(3),
        gaitComputationMs: +pureGaitMs.toFixed(3),
        renderMs: +(renderMs / frames).toFixed(3),
        debugTelemetryMs: +(debugTelemetryMs / frames).toFixed(3),
        totalNonRenderMs: +((gaitTotalMs + boneMatrixMs + proxyUpdateMs) / frames).toFixed(3),
      };
    },
    getBvhStats() {
      return contactWorld?.getBvhStats?.() || null;
    },
    setBvhEnabled(on) {
      contactWorld?.setBvhEnabled?.(on);
    },
    clearTerrainCache() {
      contactWorld?.clearTerrainCache?.();
    },
    sampleTerrainMesh(x, z, refY = 14) {
      return contactWorld?.sampleTerrainMesh?.(x, z, refY) || null;
    },
    getBoneAxes() {
      if (!bones) return null;
      boyRoot?.updateMatrixWorld(true);
      const out = {};
      for (const [k, bn] of Object.entries(bones)) {
        const wp = new THREE.Vector3();
        bn.getWorldPosition(wp);
        const m = bn.matrixWorld.elements;
        out[k] = {
          wp: wp.toArray().map((v) => +v.toFixed(4)),
          lx: [+m[0].toFixed(2), +m[1].toFixed(2), +m[2].toFixed(2)],
          ly: [+m[4].toFixed(2), +m[5].toFixed(2), +m[6].toFixed(2)],
          lz: [+m[8].toFixed(2), +m[9].toFixed(2), +m[10].toFixed(2)],
        };
      }
      return out;
    },
    getFootContacts() {
      if (!bodyProxies || !contactWorld) return null;
      return contactWorld.queryFootContacts(bodyProxies.update());
    },
    detectStairs(x, z) {
      return contactWorld?.detectStairs(x, z) || null;
    },
    getBoneAudit() {
      return boneAudit;
    },
    getSoleAnchors() {
      return bodyProxies?.getSoleAnchors() || null;
    },
    getSoleNormals() {
      return bodyProxies?.getSoleNormals() || null;
    },
    getSoleContacts() {
      if (!bodyProxies || !contactWorld) return null;
      bodyProxies.update();
      return contactWorld.querySoleContacts(bodyProxies.getSoleAnchors());
    },
    runJointCapabilityTests() {
      return jointHarness?.runCapabilityTests() || null;
    },
    runNegativeFaultTests() {
      if (!jointHarness) return null;
      const groundFn = contactWorld
        ? (x, z, y) => contactWorld.querySupportAt(x, z, y + 1.5)?.y ?? 0
        : () => 0;
      return jointHarness.runNegativeFaultTests(groundFn);
    },
    measureCurrentPose(label, opts) {
      return jointHarness?.measureCurrentPose(label, opts) || null;
    },
    getLocomotionState() {
      return roam?.locomotion?.getState?.() || null;
    },
    getLocomotionTelemetry() {
      return roam?.locomotion?.getTelemetry?.() || [];
    },
    getLocomotionSummary() {
      return roam?.locomotion?.getSummary?.() || null;
    },
    debugPlantReport() {
      return roam?.locomotion?.debugPlantReport?.() || null;
    },
    clearLocomotionTelemetry() {
      roam?.locomotion?.clearTelemetry?.();
    },
    getSeatedContactReport() {
      const report = window.__physicsDebug.getContactReport();
      const pose = jointHarness?.measureCurrentPose("seated");
      const seatIds = report?.pose?.insideCabin ? ["cabin_chair"] : ["bench"];
      const boy = report?.pose?.boy || [0, 0, 0];
      const seat = contactWorld?.sampleSeat(boy[0], boy[2], seatIds[0]);
      return {
        seatHeightM: seat?.y ?? null,
        seatSurface: seat?.surfaceId ?? null,
        pelvis: report.parts.find((p) => p.part === "pelvis"),
        thighL: report.parts.find((p) => p.part === "thighL"),
        thighR: report.parts.find((p) => p.part === "thighR"),
        calfL: report.parts.find((p) => p.part === "calfL"),
        calfR: report.parts.find((p) => p.part === "calfR"),
        footL: report.feet?.footL,
        footR: report.feet?.footR,
        soles: report.soles,
        pose,
      };
    },
  };
}
