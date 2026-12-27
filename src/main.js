import * as THREE from 'three';
import { createIsland } from './world/island.js';
import { createOcean, TIME_PRESETS } from './world/ocean.js';
import { createCabinInterior } from './world/cabinInterior.js';
import { CharacterController, OrbitCamera } from './character/characterController.js';
import { StoneSkipping } from './gameplay/stoneSkipping.js';
import { FurnitureSystem } from './interactions/furnitureSystem.js';
import { SoundEngine } from './audio/soundEngine.js';
import { Hud } from './ui/hud.js';
import { installQA } from './qa.js';

const loading = document.createElement('div');
loading.className = 'loading';
loading.textContent = '正在登上小岛……';
document.body.append(loading);

async function boot() {
  const app = document.getElementById('app');
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  app.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.05, 900);
  const orbit = new OrbitCamera(camera, renderer.domElement);
  const audio = new SoundEngine();

  const [island, boy] = await Promise.all([createIsland(scene), CharacterController.create(scene)]);
  const ocean = createOcean(scene, renderer, island.terrain);
  const cabin = createCabinInterior(scene);

  const game = { renderer, scene, camera, orbit, island, ocean, cabin, boy, audio, space: 'island', time: 0, paused: false };
  const hud = new Hud({
    times: TIME_PRESETS,
    onTime: (k) => { ocean.setTime(k); if (game.space === 'cabin') ocean.hemi.intensity = 0.9; },
    onMute: (m) => audio.setMuted(m),
    onAction: () => game.action(),
    onSkipToggle: () => (game.skip.forced = !game.skip.forced),
  });
  game.hud = hud;
  hud.setTime(ocean.time);
  const furniture = game.furniture = new FurnitureSystem({ boy, island, cabin, hud });
  const skip = game.skip = new StoneSkipping({ scene, boy, island, hud, audio });
  boy.onStep = () => audio.step(game.space === 'cabin' || island.onPier(boy.position.x, boy.position.z));

  game.world = () => (game.space === 'cabin' ? cabin : island);

  game.setSpace = (space) => {
    game.space = space;
    const inside = space === 'cabin';
    cabin.room.visible = inside;
    island.group.visible = !inside;
    ocean.water.visible = !inside;
    ocean.sun.visible = !inside;
    scene.fog.near = inside ? 1000 : 60; scene.fog.far = inside ? 2000 : 260;
    scene.background = inside ? new THREE.Color(0x3a2e26) : null;
    ocean.sky.visible = !inside;
    ocean.hemi.intensity = inside ? 0.9 : TIME_PRESETS[ocean.time].hemiI;
    orbit.clamp = inside ? (p) => cabin.clampCamera(p) : (p) => { const g = island.getTerrainHeight(p.x, p.z); p.y = Math.max(p.y, Math.max(g, 0) + 0.3); };
    if (inside) { boy.place(cabin.entry.x, cabin.entry.y, cabin.entry.z, Math.PI); orbit.yaw = 0; orbit.dist = 3; orbit.pitch = 0.35; }
    else { const d = island.cabinDoor; boy.place(d.x, d.y, d.z, island.props.wooden_cabin.yaw); orbit.yaw = boy.yaw + Math.PI; orbit.dist = 4.2; }
    orbit.follow(boy.position.clone().add(new THREE.Vector3(0, 0.7, 0)), 0, true);
  };

  const transition = (space) => {
    if (game.busy) return;
    game.busy = true; hud.setFade(true);
    setTimeout(() => { game.setSpace(space); hud.setFade(false); game.busy = false; }, 260);
  };

  game.context = () => {
    if (furniture.active) return furniture.active.i === furniture.active.seq.length - 1 ? { key: 'E', text: furniture.active.it.kind === 'bed' ? '起床' : '起身', fn: () => furniture.exit() } : null;
    if (skip.busy) return null;
    const p = boy.position;
    const it = furniture.nearest(game.space);
    if (it) return { key: 'E', text: it.label, fn: () => furniture.enter(it) };
    if (game.space === 'island' && Math.hypot(p.x - island.cabinDoor.x, p.z - island.cabinDoor.z) < 1.0) return { key: 'E', text: '进入木屋', fn: () => transition('cabin') };
    if (game.space === 'cabin' && Math.hypot(p.x - cabin.exit.x, p.z - cabin.exit.z) < 0.8) return { key: 'E', text: '走出木屋', fn: () => transition('island') };
    if (game.space === 'island' && skip.zone()) return { key: '空格', text: '按住蓄力打水漂', fn: () => { if (skip.begin()) setTimeout(() => skip.release(), 900); } };
    return null;
  };
  game.action = () => game.context()?.fn();

  const keys = new Set();
  addEventListener('keydown', (e) => {
    audio.init();
    keys.add(e.code);
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat && game.space === 'island' && !furniture.active) skip.begin(); }
    if (e.code === 'KeyE' && !e.repeat) { const c = game.context(); if (c?.key === 'E') c.fn(); }
  });
  addEventListener('keyup', (e) => { keys.delete(e.code); if (e.code === 'Space') skip.release(); });
  addEventListener('blur', () => keys.clear());
  renderer.domElement.addEventListener('pointerdown', (e) => {
    audio.init();
    if (e.button === 0 && skip.forced && game.space === 'island' && !furniture.active && skip.begin()) orbit.blockDrag = true;
  });
  addEventListener('pointerup', () => { if (orbit.blockDrag) { orbit.blockDrag = false; skip.release(); } });
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

  const k = (...c) => c.some((x) => keys.has(x)) ? 1 : 0;
  game.step = (dt) => {
    game.time += dt;
    const fwd = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown');
    const side = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft');
    const move = new THREE.Vector3();
    if (!skip.busy && !game.busy && (fwd || side)) {
      const f = orbit.forward(), r = new THREE.Vector3(-f.z, 0, f.x);
      move.addScaledVector(f, fwd).addScaledVector(r, side).normalize();
    }
    skip.update(dt, skip.state === 'charge' ? -side : 0, skip.state === 'charge' ? fwd : 0);
    boy.update(dt, move, game.world(), !!k('ShiftLeft', 'ShiftRight'));
    furniture.update(dt);
    island.update(game.time);
    const focus = furniture.active ? furniture.focus() : boy.position.clone().add(new THREE.Vector3(0, 0.7, 0));
    if (skip.state === 'fly') focus.lerp(skip.stone.position, 0.35);
    orbit.follow(focus, dt);
    ocean.update(game.time, camera, boy.position);
    const c = game.context();
    hud.setPrompt(c?.key, c?.text);
    const fd = Math.hypot(boy.position.x - island.campfire.x, boy.position.z - island.campfire.z);
    audio.update(dt, game.space === 'cabin' ? 0.35 : 1, game.space === 'cabin' ? 0 : Math.max(0, 1 - fd / 6));
  };
  game.render = () => renderer.render(scene, camera);

  const start = new THREE.Vector3(0, 0, 8.0);
  game.setSpace('island');
  boy.place(start.x, island.getTerrainHeight(start.x, start.z), start.z, 0);
  orbit.yaw = Math.PI;
  orbit.follow(boy.position.clone().add(new THREE.Vector3(0, 0.7, 0)), 0, true);

  installQA(game);
  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (game.paused) return;
    game.step(dt);
    game.render();
  });
  loading.style.opacity = 0;
  setTimeout(() => loading.remove(), 700);
}

boot().catch((e) => { console.error(e); loading.textContent = '加载失败：' + e.message; });
