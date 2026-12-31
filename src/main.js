import * as THREE from 'three';
import { createIsland } from './world/island.js';
import { createOcean, TIME_PRESETS } from './world/ocean.js';
import { createCabinInterior } from './world/cabinInterior.js';
import { CharacterController, OrbitCamera } from './character/characterController.js';
import { StoneSkipping, launchParams } from './gameplay/stoneSkipping.js';
import { FurnitureSystem } from './interactions/furnitureSystem.js';
import { SoundEngine } from './audio/soundEngine.js';
import { Hud } from './ui/hud.js';
import { installQA } from './qa.js';
import { createAtmosphere } from './world/atmosphere.js';
import { TouchControls } from './ui/touchControls.js';
import { createFootprints } from './world/footprints.js';
import { createDust } from './world/dust.js';
import { createFoliage } from './world/foliage.js';
import { createDecor } from './world/decor.js';
import { createPost } from './world/post.js';
import { gaitPose } from './character/gait.js';
import { createBeachLife } from './world/beachLife.js';
import { Exploration } from './gameplay/exploration.js';
import { onDock, GROTTO } from './world/expansionLayout.js';
import { rippleU } from './world/ripples.js';

const loading = document.createElement('div');
loading.className = 'loading';
loading.textContent = '正在登上小岛……';
document.body.append(loading);

async function boot() {
  const app = document.getElementById('app');
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1024);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  app.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.05, 900);
  const orbit = new OrbitCamera(camera, renderer.domElement);
  const audio = new SoundEngine();

  const [island, boy] = await Promise.all([createIsland(scene), CharacterController.create(scene)]);
  const ocean = createOcean(scene, renderer);
  const cabin = createCabinInterior(scene, island.props.wooden_cabin);
  const foliage = createFoliage(island);
  const atmo = createAtmosphere(island);
  const prints = createFootprints(island);
  const dust = createDust(island);
  const decor = createDecor(island);
  const post = createPost(renderer, scene, camera);

  const game = { renderer, scene, camera, orbit, island, ocean, cabin, foliage, atmo, prints, dust, decor, post, boy, audio, space: 'island', time: 0, paused: false };
  const hud = new Hud({
    times: TIME_PRESETS,
    onTime: (k) => game.setTime(k),
    onMute: (m) => audio.setMuted(m),
    onAction: () => { if (boy.climbing) boy.dropClimb(); else game.action(); },
    onSkipToggle: () => (game.skip.forced = !game.skip.forced),
    onThrowStart: () => { audio.init(); game.throwStart(); },
    onThrowEnd: () => game.skip.release(),
    onTune: (k, v) => { if (k === 'angle') game.skip.setTune(null, v); },
  });
  game.hud = hud;
  game.setTime = (k) => {
    ocean.setTime(k); atmo.setTime(k); prints.setTime(k); dust.setTime(k); hud.setTime(k);
    cabin.setTime(k); decor.setTime(k); post.setTime(k); island.expansion.setTime(k);
    if (game.skip) game.skip.fx.tint.set(k === 'dusk' ? 0xffd8b0 : 0xffffff);
  };
  hud.setTime(ocean.time);
  const furniture = game.furniture = new FurnitureSystem({ boy, island, cabin, hud });
  const skip = game.skip = new StoneSkipping({ scene, boy, island, hud, audio });
  skip.cam = camera;
  const life = game.life = createBeachLife(island, dust);
  const explore = game.explore = new Exploration(game);
  const foot = new THREE.Vector3();
  boy.onStep = (side) => {
    const lay = island.layerAt(boy.position.x, boy.position.z);
    const inWater = (boy.waterDepth || 0) > 0.05;
    if (inWater) {
      audio.splash?.(boy.waterDepth);
    } else {
      audio.step(game.space !== 'island' || island.onPier(boy.position.x, boy.position.z) || onDock(boy.position.x, boy.position.z) || !!lay);
    }
    if (game.space !== 'island' || boy.gaitAmt < 0.25) return;
    const fx = Math.sin(boy.yaw), fz = Math.cos(boy.yaw);
    boy.root.updateMatrixWorld(true);
    boy.rig.bonePos('Foot' + side, foot);
    if (inWater) {
      boy.onWadeStep?.(foot.x, foot.z, boy.waterY, boy.waterDepth, fx, fz);
      return;
    }
    const wetHard = boy.wetSteps > 0 ? Math.min(1, boy.wetSteps / 12) : 0;
    if (wetHard > 0) boy.wetSteps = Math.max(0, boy.wetSteps - 1);
    if (!lay || wetHard > 0 || island.onPier(foot.x, foot.z) || onDock(foot.x, foot.z)) {
      prints.add(foot.x + fx * 0.04, foot.z + fz * 0.04, boy.yaw, side, 1, wetHard);
    }
    if (boy.jog > 0.45 && !lay) {
      // 蹬地的后脚扬起细沙，冲刺时更明显
      const o = boy.rig.bonePos('Foot' + (side === 'L' ? 'R' : 'L'));
      const sp = boy.sprint > 0.4, wood = island.onPier(o.x, o.z) || onDock(o.x, o.z);
      if (!wood) dust.puff(o.x, o.z, -fx, -fz, sp ? 6 : 3, sp ? 1.3 : 0.7, sp);
    }
  };
  boy.onWadeStep = (x, z, waterY, depth, fx, fz) => {
    skip.fx.wadeSplash(x, z, waterY, fx, fz, Math.min(1.0, 0.35 + depth * 0.7));
  };
  boy.onOffshore = () => {
    hud.toast('外海风浪渐大，顺着海流游回小岛吧');
  };
  boy.onLand = () => {
    const p = boy.position;
    const lay = island.layerAt(p.x, p.z);
    audio.step(game.space !== 'island' || island.onPier(p.x, p.z) || onDock(p.x, p.z) || !!lay);
    if (game.space === 'island' && !lay) dust.burst(p.x, p.z);
  };

  const gallery = island.gallery;
  game.world = () => (game.space === 'cabin' ? cabin : game.space === 'lighthouse' ? gallery : island);

  game.setSpace = (space, smooth = false) => {
    const prev = game.space;
    game.space = space;
    game.camTween = null;
    if (!smooth) { game.doorWalk = null; game.busy = false; cabin.setDoor(0); }
    island.nav.climber = false;
    const inside = space === 'cabin', tower = space === 'lighthouse';
    orbit.clamp = inside ? (p) => cabin.clampCamera(p) : tower ? null : (p) => { const g = island.getTerrainHeight(p.x, p.z); p.y = Math.max(p.y, Math.max(g, 0) + 0.3); };
    orbit.occlude = inside ? null : tower ? (p) => gallery.occludes(p) : (p, from) => island.occludes(p, from);
    const cam0 = { yaw: orbit.yaw, dist: orbit.dist, pitch: orbit.pitch };
    let want;
    if (inside) {
      boy.place(cabin.entry.x, cabin.entry.y, cabin.entry.z, cabin.yaw + Math.PI);
      // 镜头放在房间内侧回望门口，避免被前墙挤到男孩头顶
      want = { yaw: cabin.yaw + Math.PI - 0.35, dist: 2.2, pitch: 0.42 };
    } else if (tower) {
      boy.place(gallery.top.x, gallery.top.y, gallery.top.z, gallery.doorYaw + 0.35);
      want = { yaw: gallery.doorYaw + 0.35 + 1.25, dist: 3.0, pitch: 0.3 };
    } else if (prev === 'lighthouse') {
      const e = gallery.entry;
      boy.place(e.x, e.y, e.z, gallery.doorYaw);
      want = { yaw: boy.yaw - Math.PI * 0.5, dist: 4.2, pitch: 0.32 };
    } else {
      const d = island.cabinDoor;
      boy.place(d.x, d.y, d.z, cabin.yaw);
      want = { yaw: boy.yaw + 0.35, dist: 3.6, pitch: 0.3 };
    }
    if (smooth) {
      want.yaw = cam0.yaw + Math.atan2(Math.sin(want.yaw - cam0.yaw), Math.cos(want.yaw - cam0.yaw));
      game.camTween = { from: cam0, to: want, t: 0 };
    } else {
      Object.assign(orbit, want);
      orbit.follow(boy.position.clone().add(new THREE.Vector3(0, 1.05, 0)), 0, true);
    }
  };

  // 木屋进出：无黑屏，男孩穿过门口，镜头平滑跟随
  const transition = (space) => {
    if (game.busy) return;
    const tower = space === 'lighthouse' || game.space === 'lighthouse';
    game.busy = true;
    if (tower) {
      hud.setFade(true);
      setTimeout(() => { game.setSpace(space); hud.setFade(false); game.busy = false; }, 220);
      return;
    }
    const from = boy.position.clone();
    const to = (space === 'cabin' ? cabin.entry : island.cabinDoor).clone();
    const via = space === 'cabin' ? [island.cabinDoor.clone(), to] : [cabin.exit.clone(), to];
    game.doorWalk = { path: [from, ...via], space, t: 0 };
  };
  game.transition = transition;

  game.context = () => {
    if (game.busy || explore.modal) return null;
    if (furniture.active) return furniture.active.i === furniture.active.seq.length - 1 ? { key: 'E', text: furniture.active.it.kind === 'bed' ? '起床' : '起身', fn: () => furniture.exit() } : null;
    if (skip.busy) return null;
    const p = boy.position;
    if (game.space === 'cabin' && Math.hypot(p.x - cabin.exit.x, p.z - cabin.exit.z) < 0.6) return { key: 'E', text: '走出木屋', fn: () => transition('island') };
    const ex = explore.context(game.space);
    if (ex?.d != null) return ex;
    const it = furniture.nearest(game.space);
    if (it) return { key: 'E', text: it.label, fn: () => furniture.enter(it) };
    if (game.space === 'lighthouse') return Math.hypot(p.x - gallery.exit.x, p.z - gallery.exit.z) < 0.75 ? { key: 'E', text: '下灯塔', fn: () => transition('island') } : ex;
    if (ex) return ex;
    if (game.space === 'island' && Math.hypot(p.x - island.cabinDoor.x, p.z - island.cabinDoor.z) < 1.1 && Math.abs(p.y - island.cabinDoor.y) < 0.3) return { key: 'E', text: '进入木屋', fn: () => transition('cabin') };
    if (game.space === 'island' && Math.hypot(p.x - gallery.entry.x, p.z - gallery.entry.z) < 1.5) return { key: 'E', text: '登塔观景', fn: () => transition('lighthouse') };
    if (game.space === 'island' && skip.zone()) return { key: 'F', text: '按住蓄力打水漂', fn: () => { if (skip.begin()) setTimeout(() => skip.release(), 1500); } };
    return null;
  };
  game.action = () => game.context()?.fn();

  const keys = new Set();
  addEventListener('keydown', (e) => {
    audio.init();
    if (explore.modal) {
      if ((e.code === 'Escape' || e.code === 'KeyE') && !e.repeat) explore.ui.close();
      return;
    }
    keys.add(e.code);
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) game.jump(); }
    if (e.code === 'KeyF' && !e.repeat) game.throwStart();
    if (skip.state === 'charge' || game.canThrow()) {
      const st = e.shiftKey ? 0.05 : 0.01;
      if (e.code === 'Minus') skip.setTune(null, skip.angle - st);
      if (e.code === 'Equal') skip.setTune(null, skip.angle + st);
    }
    if (e.code === 'KeyE' && !e.repeat) { const c = game.context(); if (c?.key === 'E') c.fn(); }
  });
  addEventListener('keyup', (e) => { keys.delete(e.code); if (e.code === 'KeyF') skip.release(); });
  addEventListener('blur', () => { keys.clear(); skip.release(); });
  game.canThrow = () => !explore.modal && game.space === 'island' && !furniture.active && !game.busy && !skip.busy && !boy.airborne && !!skip.zone();
  game.throwStart = () => { if (game.canThrow()) skip.begin(); };
  game.canJump = () => !explore.modal && !furniture.active && !game.busy && !skip.busy && !boy.locked;
  game.jump = () => { if (game.canJump()) boy.jump(); };
  const touch = game.touch = new TouchControls({
    onWake: () => audio.init(),
    onAction: () => { const c = game.context(); if (c?.key === 'E') c.fn(); },
    onThrowStart: () => { if (game.canThrow()) skip.begin(); else if (game.space === 'island' && !skip.busy && !furniture.active) hud.toast('走到海边、栈桥尽头或湖边再打水漂吧'); },
    onThrowEnd: () => skip.release(),
    onThrowAim: (dx, dy) => skip.nudgeAim(-dx * 0.006, -dy * 0.0025),
    onJump: () => game.jump(),
  });
  // 鼠标左键：打水漂模式下立即蓄力；水边按住不动蓄力，拖动仍可环视
  let hold = null;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    audio.init();
    if (e.button !== 0 || e.pointerType !== 'mouse' || !game.canThrow()) return;
    if (skip.forced) { if (skip.begin()) orbit.blockDrag = true; return; }
    hold = { x: e.clientX, y: e.clientY, t: setTimeout(() => { hold = null; if (game.canThrow() && skip.begin()) orbit.blockDrag = true; }, 220) };
  });
  addEventListener('pointermove', (e) => { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 6) { clearTimeout(hold.t); hold = null; } });
  addEventListener('pointerup', () => { if (hold) { clearTimeout(hold.t); hold = null; } if (orbit.blockDrag) { orbit.blockDrag = false; skip.release(); } });
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight);
    post.resize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.fov = camera.aspect < 1 ? 68 : 50;
    camera.updateProjectionMatrix();
  };
  addEventListener('resize', resize);
  resize();

  const k = (...c) => c.some((x) => keys.has(x)) ? 1 : 0;
  const _move = new THREE.Vector3(), _fwdV = new THREE.Vector3(), _rightV = new THREE.Vector3();
  game.zones = new Set();
  game.step = (dt) => {
    game.time += dt;
    const fwd = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') || touch.y;
    const side = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') || touch.x;
    const move = _move.set(0, 0, 0);
    if (!skip.busy && !game.busy && !explore.modal && (fwd || side)) {
      const f = orbit.forward(_fwdV);
      _rightV.set(-f.z, 0, f.x);
      move.addScaledVector(f, fwd).addScaledVector(_rightV, side);
      if (move.lengthSq() > 1) move.normalize();
    }
    skip.update(dt, skip.state === 'charge' ? -side : 0, skip.state === 'charge' ? fwd : 0);
    // 默认慢跑，Shift 冲刺，C 慢走；触屏摇杆轻推慢走、推满慢跑、推出摇杆外圈冲刺
    const tm = Math.hypot(touch.x, touch.y);
    let run = k('ShiftLeft', 'ShiftRight') ? 'sprint' : k('KeyC', 'ControlLeft') ? 'walk' : 'jog';
    if (tm > 0) run = touch.sprint ? 'sprint' : tm < 0.55 ? 'walk' : 'jog';
    if (game.space !== 'island' && run !== 'sprint') run = 'walk';
    if (game.doorWalk) {
      const w = game.doorWalk;
      w.t = Math.min(1, w.t + dt / 1.1);
      const [a, b, c] = w.path;
      const l0 = a.distanceTo(b), l1 = b.distanceTo(c), L = l0 + l1 || 1;
      const u = THREE.MathUtils.smoothstep(w.t, 0.12, 1);
      const s = u * L;
      const [p0, p1, f] = s < l0 ? [a, b, s / (l0 || 1)] : [b, c, (s - l0) / (l1 || 1)];
      const pos = p0.clone().lerp(p1, f);
      const heading = Math.atan2(p1.x - p0.x, p1.z - p0.z);
      boy.place(pos.x, pos.y, pos.z, heading);
      boy.phase = (boy.phase + dt * 1.1) % 1;
      boy.setPose(gaitPose(boy.phase, 1.2, 0.3 + 0.7 * Math.sin(Math.PI * u)));
      cabin.setDoor(THREE.MathUtils.smoothstep(w.t, 0, 0.3));
      if (w.t >= 1) { game.doorWalk = null; game.setSpace(w.space, true); game.busy = false; }
    } else {
      if (cabin.doorOpen > 0) cabin.setDoor(Math.max(0, cabin.doorOpen - dt * 2.2));
      boy.update(dt, move, game.world(), run);
    }
    if (game.camTween) {
      const c = game.camTween;
      c.t = Math.min(1, c.t + dt / 0.8);
      const u = c.t * c.t * (3 - 2 * c.t);
      for (const k of ['yaw', 'dist', 'pitch']) orbit[k] = c.from[k] + (c.to[k] - c.from[k]) * u;
      if (c.t >= 1) game.camTween = null;
    }
    furniture.update(dt);
    island.update(game.time);
    life.update(dt, game.time, game.space === 'island' ? boy.position : null);
    explore.update(dt, game.time);
    if (game.space === 'island') {
      const zn = island.expansion.zoneAt(boy.position.x, boy.position.z);
      if (zn && !game.zones.has(zn)) { game.zones.add(zn); hud.toast(zn === 'grotto' ? '发现了「秘境瀑布泻湖」· 湖边也能打水漂' : '发现了「风吹丘陵草甸」'); }
    }
    atmo.update(game.time, camera);
    foliage.flora.update(game.time);
    decor.update(game.time);
    atmo.motes.visible = game.space !== 'cabin';
    prints.update(game.time);
    dust.update(dt);
    const focus = furniture.active ? furniture.focus() : boy.position.clone().add(new THREE.Vector3(0, 1.05, 0));
    if (!furniture.active && boy.airborne) focus.y = boy.groundY + 1.05 + (boy.position.y - boy.groundY) * 0.45;
    if (skip.busy && !orbit.fixed) {
      // 打水漂时镜头转到身后侧上方，看清出手与水面
      const d = skip.state === 'fly' || skip.state === 'done' ? skip.flyDir : skip.dir();
      const chargeSide = skip.lake ? (camera.aspect < 1 ? 0.16 : 0.26) : (camera.aspect < 1 ? 0.25 : 0.55);
      const want = Math.atan2(-d.x, -d.z) + chargeSide;
      const dy = Math.atan2(Math.sin(want - orbit.yaw), Math.cos(want - orbit.yaw));
      if (skip.state === 'charge' || skip.state === 'throw') {
        const chargePitch = skip.lake ? (camera.aspect > 1.85 ? 0.08 : 0.14) : 0.38;
        orbit.yaw += dy * Math.min(1, dt * 4);
        orbit.pitch += (chargePitch - orbit.pitch) * Math.min(1, dt * 3);
        orbit.dist += (4.6 - orbit.dist) * Math.min(1, dt * 3);
      }
      focus.addScaledVector(d, 0.8);
      if (skip.state === 'fly' || skip.state === 'done') {
        // 镜头跟随石子滑向海面，看清水花与涟漪，结束后再回到男孩身边
        const sp = skip.state === 'fly' ? skip.stone.position : skip.endPos;
        const w = skip.state === 'fly' ? THREE.MathUtils.smoothstep(skip.t, 0.25, 1.1) : 1 - THREE.MathUtils.smoothstep(skip.t, 0.7, 1.8);
        // 远距离投掷时镜头紧跟石子，并略微前探抵消弹簧滞后
        const chase = sp.clone().addScaledVector(d, skip.state === 'fly' ? 0.4 : -1.0).setY(skip.waterY + 0.6);
        focus.lerp(chase, w);
        // 跟拍时更靠近石子正后方，镜头放低放宽，带出远景
        const cy = Math.atan2(-d.x, -d.z) + (camera.aspect < 1 ? 0.18 : 0.32);
        const dyc = Math.atan2(Math.sin(cy - orbit.yaw), Math.cos(cy - orbit.yaw));
        orbit.yaw += (w > 0.3 ? dyc : dy) * Math.min(1, dt * 2);
        orbit.pitch += ((w > 0.3 ? 0.17 : skip.lake ? 0.2 : 0.38) - orbit.pitch) * Math.min(1, dt * 2);
        orbit.dist += ((w > 0.3 ? 6.2 + Math.min(1.8, (skip.dist || 0) / 50) : 4.6) - orbit.dist) * Math.min(1, dt * 2);
      }
    }
    // 走上湖边栈道时把镜头放平，完整看到瀑布
    const dockOn = game.space === 'island' && !orbit.fixed && onDock(boy.position.x, boy.position.z, 0.3);
    if (dockOn && !game.onDockCam && !skip.busy && !furniture.active) {
      const want = GROTTO.yaw + Math.PI;
      const yaw = orbit.yaw + Math.atan2(Math.sin(want - orbit.yaw), Math.cos(want - orbit.yaw));
      const dockPitch = camera.aspect > 1.85 ? 0.05 : 0.11;
      const dockDist = camera.aspect > 1.85 ? 4.85 : 4.6;
      game.camTween = { from: { yaw: orbit.yaw, dist: orbit.dist, pitch: orbit.pitch }, to: { yaw, dist: dockDist, pitch: dockPitch }, t: 0 };
    }
    game.onDockCam = dockOn;
    const baseFov = camera.aspect < 1 ? 68 : 50;
    const chaseK = skip.state === 'fly' && !orbit.fixed ? THREE.MathUtils.smoothstep(skip.t, 0.3, 1.5) : skip.state === 'done' && !orbit.fixed ? 1 - THREE.MathUtils.smoothstep(skip.t, 0.5, 1.6) : 0;
    const fov = baseFov + 8 * chaseK;
    if (!orbit.fixed && Math.abs(camera.fov - fov) > 0.01 && (chaseK > 0 || game.fovChase)) { camera.fov = fov; camera.updateProjectionMatrix(); }
    game.fovChase = chaseK > 0;
    // 攀爬树干/岩壁及翻上、站立树枝时，自动将镜头平滑摆向开阔外侧（无需手动转视角，角色全程清晰可见）
    if (game.space === 'island' && !orbit.fixed && !orbit.dragging && !skip.busy && !furniture.active && !game.camTween) {
      let wantYaw = null, wantPitch = null, rate = 4.2;
      if (boy.climbing) {
        wantYaw = Math.atan2(boy.climbNx, boy.climbNz) + (boy.climbKind === 'tree' ? 0.24 : 0.22);
        wantPitch = boy.climbKind === 'tree' ? 0.16 : 0.22;
        rate = boy.climbKind === 'cliff' ? 8.5 : 4.8;
      } else if (boy.mantleT > 0 || boy.onBranch) {
        let nearT = null, nearD = 8.5;
        for (const t of island.climbTrees) {
          const td = Math.hypot(boy.position.x - t.x, boy.position.z - t.z);
          if (td < nearD) { nearD = td; nearT = t; }
        }
        if (nearT) {
          // 3/4 侧后方视角：清晰展示人物稳稳站在观景枝上、面向海面远景，且无前景树枝挡镜
          const ox = boy.position.x - nearT.x, oz = boy.position.z - nearT.z;
          wantYaw = Math.atan2(ox, oz) - 0.92;
          wantPitch = 0.12;
          rate = 6.2;
        }
      }
      if (wantYaw !== null && dt > 0) {
        const dy = Math.atan2(Math.sin(wantYaw - orbit.yaw), Math.cos(wantYaw - orbit.yaw));
        orbit.yaw += dy * (1 - Math.exp(-dt * rate));
        if (wantPitch !== null) orbit.pitch += (wantPitch - orbit.pitch) * (1 - Math.exp(-dt * rate));
      }
    }
    if (boy.climbing && boy.climbKind === 'cliff') {
      focus.x += boy.climbNx * 0.22;
      focus.z += boy.climbNz * 0.22;
    }
    orbit.follow(focus, dt, false, !furniture.active && !skip.busy ? boy.velocity : null);
    const shadowFocus = (orbit.fixed && (orbit.fixed.target || orbit.fixed.look)) || boy.position;
  ocean.update(game.time, camera, shadowFocus);
    atmo.horizon.update(game.time, camera);
    const c = game.context();
    const shown = touch.active && c?.key === 'F' ? null : c;
    hud.setPrompt(shown?.key, shown?.text);
    const canT = skip.state === 'charge' || game.canThrow();
    hud.setThrow(canT, skip.state === 'charge');
    hud.setTune(canT && skip.state !== 'charge', skip.angle, launchParams(1, skip.angle));
    touch.update(boy.climbing || c?.key === 'E', canT, boy.climbing ? '松手' : (c?.key === 'E' ? c.text : ''), game.canJump() || boy.climbing);
    const fd = Math.hypot(boy.position.x - island.campfire.x, boy.position.z - island.campfire.z);
    audio.update(dt, game.space === 'cabin' ? 0.35 : 1, game.space === 'cabin' ? 0 : Math.max(0, 1 - fd / 6) * (1 + island.fire.boost));
  };
  game.render = () => post.render();

  const start = new THREE.Vector3(0, 0, 8.0);
  game.setSpace('island');
  boy.place(start.x, island.getTerrainHeight(start.x, start.z), start.z, 0);
  orbit.yaw = Math.PI;
  orbit.follow(boy.position.clone().add(new THREE.Vector3(0, 1.05, 0)), 0, true);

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
