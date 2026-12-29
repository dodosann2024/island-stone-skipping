import * as THREE from 'three';
import { idlePose } from './character/gait.js';
import { GROTTO as G, CAVE, FALLS, DOCK, lakePt, lakeD } from './world/expansionLayout.js';
import { chargeTime } from './gameplay/stoneSkipping.js';

// 验收钩子：全部走与真实游玩相同的姿态与锚点函数
export function installQA(game) {
  const { boy, island, cabin, furniture, skip, orbit, ocean, hud } = game;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  function clear(space = 'island') {
    skip.cancel(); skip.fx.clear(); skip.setSpecial(null); game.onDockCam = false; game.camTween = null;
    game.prints.clear(); game.dust.clear(); boy.speed = 0; boy.gaitAmt = 0; boy.jog = 0; boy.resetGait();
    furniture.reset();
    orbit.fixed = null;
    game.camera.fov = game.camera.aspect < 1 ? 68 : 50; game.camera.updateProjectionMatrix();
    game.setSpace(space);
    game.setTime('morning');
    hud.toastEl.classList.add('hidden');
    game.zones.add('grotto'); game.zones.add('meadow');
    hud.pops.replaceChildren();
    boy.setPose(idlePose(0));
    boy.face.force(null); boy.face.timed = null; boy.gesture = null; boy.lookTarget = null; boy.look.w = 0;
    game.explore.reset(); game.life.reset(); island.fire.stoked = -99; game.atmo.call.at = -99;
    hud.root.style.visibility = '';
  }
  function cam(pos, look) { orbit.fixed = { pos, look }; orbit.follow(look, 0, true); }
  function settle(n = 2) { for (let i = 0; i < n; i++) game.step(1 / 60); game.render(); }
  function use(id) { const it = furniture.get(id); furniture.enter(it, true); return it; }

  function travel(x, z, dx, dz, n, run) {
    boy.place(x, island.getTerrainHeight(x, z), z, Math.atan2(dx, dz));
    const m = V(dx, 0, dz).normalize();
    for (let i = 0; i < n; i++) {
      game.time += 1 / 60;
      boy.update(1 / 60, m, island, run);
      game.prints.update(game.time);
      game.dust.update(1 / 60);
    }
    ocean.update(game.time, camera(), boy.position);
    return m;
  }
  const camera = () => game.camera;

  const walkTo = (tx, tz, n, run = false) => {
    for (let i = 0; i < n; i++) {
      const d = V(tx - boy.position.x, 0, tz - boy.position.z);
      if (d.length() < 0.05) break;
      boy.update(1 / 60, d.normalize(), island, run);
    }
  };
  const up = V(0, 1, 0);
  const rel = (x, y, z) => boy.position.clone().add(V(x, y, z).applyAxisAngle(up, boy.yaw));
  function chargeAt(power, back = 1.2) {
    clear();
    const z = island.pierRect.z1 - back;
    boy.place(0, island.getTerrainHeight(0, z), z, 0);
    skip.begin();
    skip.t = chargeTime(power);
    game.step(0);
    skip.showArc(false);
    hud.setCharge(null);
  }
  const at = (x, z, yaw) => boy.place(x, island.getTerrainHeight(x, z), z, yaw);
  const gl = (u, v, yaw) => { const [x, z] = G.w(u, v); at(x, z, yaw); };
  const shotEnd = (pos, look, fov = 50) => {
    game.camera.fov = fov; game.camera.updateProjectionMatrix();
    cam(pos, look); settle(); hud.setPrompt(null); hud.setThrow(false); hud.toastEl.classList.add('hidden');
    ocean.update(game.time, game.camera, look);
    game.render();
  };
  const shots = {
    v15_oak() { shots.v13_oak(); },
    v15_meadow() { shots.v13_meadow(); },
    v15_overview() { shots.v13_overview(); },
    v15_cave() { shots.v13_cave(); },
    v15_beach() { shots.v13_beach(); },
    v14_cave() { shots.v13_cave(); },
    v14_skip() { shots.v13_skip(); },
    v14_oak() { shots.v13_oak(); },
    v14_meadow() { shots.v13_meadow(); },
    v14_overview() { shots.v13_overview(); },
    v14_beach() { shots.v13_beach(); },
    v13_cave() {
      clear(); game.time = 6.2;
      gl(-6.5, -10.3, G.yaw + 0.6);
      shotEnd(G.v3(0.0, CAVE.floor + 1.9, CAVE.v0 + 2.8), G.v3(0.8, 4.2, 6), 70);
    },
    v13_skip() {
      shots.v12_skip();
      const d = skip.flyDir, r = V(-d.z, 0, d.x);
      const pos = boy.position.clone().addScaledVector(d, -2.6).addScaledVector(r, 1.2).add(V(0, 1.9, 0));
      const look = skip.stone.position.clone().lerp(boy.position, 0.5).add(V(0, 0.3, 0));
      game.camera.fov = 62; game.camera.updateProjectionMatrix();
      cam(pos, look); ocean.update(game.time, game.camera, boy.position); game.render();
    },
    v13_oak() {
      clear(); game.time = 5;
      const h = island.expansion.meadow.hero;
      at(h.x + 3.4, h.z + 1.0, Math.PI * 0.8);
      const cx = h.x + 2.5, cz = h.z + 9.5;
      const y = island.getTerrainHeight(cx, cz);
      shotEnd(V(cx, y + 1.6, cz), V(h.x, h.y + 3.4, h.z), 58);
    },
    v13_meadow() {
      clear(); game.time = 5;
      at(-5.0, -19.0, Math.PI * 0.9);
      const y = island.getTerrainHeight(-1.5, -14.0);
      shotEnd(V(-1.5, y + 2.2, -14.0), V(-6.5, y + 4.0, -27), 62);
    },
    v13_overview() { shots.v12_overview(); },
    v13_beach() { shots.v11_beach(); },
    v12_cave() { shots.v11_cave(); },
    v12_skip() {
      clear(); game.time = 3;
      gl(-4.0, -6.2, G.yaw);
      skip.setSpecial({ tint: 0xfff6e0, trail: 0xffd27a });
      skip.begin();
      // 朝瀑布方向
      const [tx, tz] = G.w(FALLS.u, FALLS.v);
      const want = Math.atan2(tx - boy.position.x, tz - boy.position.z);
      skip.aimYaw = THREE.MathUtils.clamp(Math.atan2(Math.sin(want - skip.baseYaw), Math.cos(want - skip.baseYaw)), -0.8, 0.8);
      boy.yaw = skip.baseYaw + skip.aimYaw;
      skip.power = 0.8; skip.angle = 0.2;
      skip.release();
      skip.launch();
      const hits = skip.events.filter((e) => e.type === 'skip');
      const k = Math.min(1, hits.length - 2);
      const until = hits[k].t + (hits[k + 1].t - hits[k].t) * 0.6;
      while (skip.t < until) game.step(1 / 120);
      const d = skip.flyDir, r = V(-d.z, 0, d.x);
      const pos = boy.position.clone().addScaledVector(d, -2.0).addScaledVector(r, 2.0).add(V(0, 1.7, 0));
      const look = skip.stone.position.clone().lerp(boy.position, 0.45).add(V(0, 0.5, 0));
      game.camera.fov = 58; game.camera.updateProjectionMatrix();
      cam(pos, look);
      hud.setPrompt(null); hud.setThrow(false); hud.toastEl.classList.add('hidden');
      ocean.update(game.time, game.camera, boy.position);
      game.render();
    },
    v12_meadow() {
      clear(); game.time = 5;
      at(-4.6, -18.0, Math.PI * 0.8);
      const y = island.getTerrainHeight(-1.0, -14.0);
      shotEnd(V(-1.0, y + 1.4, -14.0), V(-8, island.getTerrainHeight(-8, -22) + 0.9, -22), 58);
    },
    v12_trees() {
      clear(); game.time = 5;
      at(-5.0, -18.4, Math.PI * 0.85);
      const y = island.getTerrainHeight(-2.6, -14.6);
      shotEnd(V(-2.6, y + 2.6, -14.6), V(-7.5, 9.2, -26), 64);
    },
    v12_overview() {
      clear(); game.time = 5;
      at(0, 8, 0);
      shotEnd(V(34, 40, 40), V(12, 2, -20), 60);
    },
    v12_beach() { shots.v11_beach(); },
    v11_cave() {
      clear(); game.time = 6.2;
      gl(-4.2, -6.5, G.yaw + 0.6);
      shotEnd(G.v3(0.0, CAVE.floor + 1.6, CAVE.v0 + 2.6), G.v3(0.8, 4.4, 6), 68);
    },
    v11_dock() {
      clear(); game.time = 2.1;
      gl(-4.2, -6.8, G.yaw + 0.6);
      shotEnd(G.v3(-1.0, 3.3, -14.5), G.v3(-3.0, 2.6, -5), 66);
    },
    v11_meadow() {
      clear(); game.time = 5;
      at(-4.6, -18.0, Math.PI * 0.8);
      const y = island.getTerrainHeight(-1.0, -14.0);
      shotEnd(V(-1.0, y + 1.6, -14.0), V(-8, island.getTerrainHeight(-8, -22) + 0.8, -22), 58);
    },
    v11_forest() {
      clear(); game.time = 5;
      at(-4.4, -17.6, Math.PI * 0.85);
      const y = island.getTerrainHeight(-1.2, -13.2);
      shotEnd(V(-1.2, y + 3.4, -13.2), V(-6.5, 8.6, -26), 66);
    },
    v11_overview() {
      clear(); game.time = 5;
      at(0, 8, 0);
      shotEnd(V(22, 22, 38), V(4, 6, -14), 58);
    },
    v11_seat() {
      clear(); game.time = 3;
      const it = use('dockEdge');
      shotEnd(it.f.toWorld(V(1.8, 1.6, 1.6)), it.f.toWorld(V(0, 0.8, 0)), 50);
    },
    v11_bench() {
      clear(); game.time = 3;
      const it = use('oakBench');
      shotEnd(it.f.toWorld(V(1.6, 1.3, 2.2)), it.f.toWorld(V(0, 0.6, 0)), 50);
    },
    v11_beach() {
      clear(); game.time = 4;
      at(1.2, 7.4, 0.4);
      shotEnd(V(-7.5, 2.6, 13.5), V(2.5, 1.0, 4.5), 55);
    },
    v10_face(name = 'celebrate') {
      clear();
      game.setTime('morning');
      boy.place(1.2, island.getTerrainHeight(1.2, 7.6), 7.6, -0.7);
      game.time = 3;
      settle();
      boy.setPose(idlePose(0));
      boy.face.force(name);
      const h = boy.rig.bonePos('Head').add(V(0, 0.1, 0));
      cam(h.clone().add(rel(0.06, -0.02, 0.62).sub(boy.position)), h);
      ocean.update(game.time, game.camera, boy.position);
      hud.setPrompt(null);
      game.render();
    },
    v10_beach() {
      clear();
      boy.place(0, island.getTerrainHeight(0, 5), 5, 0);
      const c = game.life.crabs[0], d = game.life.crabs[1];
      c.frozen = d.frozen = true; c.phase = 1.2; d.phase = 2.4;
      d.pos.set(c.pos.x - 0.3, 0, c.pos.z - 0.22);
      c.yaw = 0.35; d.yaw = -0.5;
      const o = c.pos.clone(); o.y = island.terrain.at(o.x, o.z);
      cam(o.clone().add(V(0.05, 0.42, 0.78)), o.clone().add(V(0, 0.0, 0.08)));
      settle(); hud.setPrompt(null);
    },
    v10_water() {
      clear();
      boy.place(0, island.getTerrainHeight(0, 5), 5, 0);
      game.time = 4.0;
      cam(V(-6.4, 1.7, 7.6), V(-9.6, -0.15, 11.2));
      settle(); hud.setPrompt(null);
    },
    v10_explore() {
      clear();
      const b = game.explore.bottles[0];
      const bx = b.pos.x + 1.0, bz = b.pos.z - 0.2;
      boy.place(bx, island.getTerrainHeight(bx, bz), bz, -1.2);
      game.time = 0.55;
      cam(b.pos.clone().add(V(0.3, 1.45, -2.4)), b.pos.clone().add(V(-0.35, 0.15, 2.2)));
      settle();
    },
    v10_card() {
      shots.v10_explore();
      game.explore.read(game.explore.bottles[0]);
      hud.setPrompt(null);
    },
    v10_pickup() {
      shots.v10_explore();
      const it = game.explore.items[0];
      boy.place(it.pos.x + 0.35, island.getTerrainHeight(it.pos.x + 0.35, it.pos.z), it.pos.z, 0);
      game.explore.pick(it);
      for (let i = 0; i < 20; i++) game.step(1 / 60);
      cam(boy.position.clone().add(V(0.3, 0.8, 1.3)), boy.position.clone().add(V(0, 0.4, 0)));
      game.render();
    },
    v10_fire() {
      clear();
      const f = island.campfire;
      boy.place(f.x + 1.3, island.getTerrainHeight(f.x + 1.3, f.z), f.z, 0);
      game.explore.stoke();
      for (let i = 0; i < 40; i++) game.step(1 / 60);
      cam(V(f.x + 0.6, boy.position.y + 1.1, f.z + 2.4), V(f.x + 0.6, boy.position.y + 0.5, f.z));
      game.render();
    },
    v10_bell() {
      clear('lighthouse');
      const p = game.explore.bellPos;
      boy.place(p.x, p.y, p.z, 0);
      game.explore.ringBell();
      for (let i = 0; i < 30; i++) game.step(1 / 60);
      const o = island.gallery.at(3.6, 2.0); o.y += 1.0;
      cam(o, p.clone().add(V(0, 0.7, 0)));
      game.render();
    },
    v10_bare() {
      shots.v10_face('happy');
      boy.setBarefoot(true); boy.setHatWorn(false);
      game.render();
    },
    v10_journal() {
      shots.v10_explore();
      for (const i of [0, 1, 4, 6]) game.explore.items[i].found = true;
      game.explore.bottles[0].found = true;
      game.explore.equip(game.explore.items[4], true);
      game.explore.refresh();
      game.explore.ui.openJournal();
    },
    v9_beach() {
      clear();
      boy.place(-2.6, island.getTerrainHeight(-2.6, 8.4), 8.4, 0.6);
      game.time = 4.6;
      cam(V(-9.6, 2.4, 5.6), V(-1.2, 1.3, 11.6));
      settle(); hud.setPrompt(null);
    },
    v9_chair() {
      clear();
      const l = island.lounger;
      boy.place(0, island.getTerrainHeight(0, 4), 4, 0);
      game.time = 5.0;
      const y = island.terrain.at(l.x, l.z);
      const cp = V(l.x - 2.3, 0, l.z + 1.3); cp.y = island.terrain.at(cp.x, cp.z) + 1.15;
      cam(cp, V(l.x + 0.3, y + 0.4, l.z - 0.2));
      settle(); hud.setPrompt(null);
    },
    v9_cabin() {
      clear();
      const s = island.cabinLocal(-1.9, 0, 4.4);
      boy.place(s.x, island.getTerrainHeight(s.x, s.z), s.z, cabin.yaw + 0.5);
      game.time = 6.0;
      const cp = island.cabinLocal(-3.0, 0, 8.4);
      cp.y = Math.max(island.terrain.at(cp.x, cp.z), 0) + 1.9;
      cam(cp, island.cabinLocal(0.3, 1.2, 1.4));
      settle(); hud.setPrompt(null);
    },
    v9_dusk() {
      clear();
      game.setTime('dusk');
      boy.place(-1.5, island.getTerrainHeight(-1.5, 8.0), 8.0, -1.4);
      game.time = 7.0;
      game.camera.fov = 58; game.camera.updateProjectionMatrix();
      cam(V(15.5, 6.0, 17.5), V(-1.5, 2.6, 3.0));
      settle(); hud.setPrompt(null);
    },
    v9_pier() {
      clear();
      const z = island.pierRect.z1 - 1.6;
      boy.place(-0.25, island.getTerrainHeight(-0.25, z), z, -2.5);
      game.time = 3.4;
      cam(V(-2.2, 1.5, z - 3.2), V(0.4, 0.8, z + 0.5));
      settle(); hud.setPrompt(null);
    },
    v8_throw() { shots.v7_throw(); },
    v8_noon() { shots.v8_beach(); game.setTime('noon'); game.render(); },
    v8_dusk() { shots.v8_beach(); game.setTime('dusk'); game.render(); },
    v8_throw30() { chargeAt(0.3); const c = boy.rig.bonePos('Chest').add(V(0, 0.08, 0)); cam(c.clone().add(rel(-0.85, 0.12, 0.45).sub(boy.position)), c); ocean.update(game.time, game.camera, boy.position); game.render(); hud.setPrompt(null); },
    v8_throwback() { chargeAt(0.9); const c = boy.rig.bonePos('Chest'); cam(c.clone().add(rel(0.9, 0.5, -1.4).sub(boy.position)), c); ocean.update(game.time, game.camera, boy.position); game.render(); hud.setPrompt(null); },
    v8_beach() {
      clear();
      boy.place(-3.2, island.getTerrainHeight(-3.2, 8.6), 8.6, 0.4);
      game.time = 4.2;
      cam(V(-9.8, 2.6, 6.2), V(-1.5, 1.0, 12.0));
      settle(); hud.setPrompt(null);
    },
    v8_chair() {
      clear();
      const l = island.lounger;
      boy.place(0, island.getTerrainHeight(0, 6), 6, 0);
      game.time = 5.0;
      const y = island.terrain.at(l.x, l.z);
      const cp = V(l.x - 2.8, 0, l.z - 0.9); cp.y = island.terrain.at(cp.x, cp.z) + 1.45;
      cam(cp, V(l.x + 2.0, y + 0.45, l.z + 1.7));
      settle(); hud.setPrompt(null);
    },
    v8_cabin() {
      clear();
      const s = island.cabinLocal(-1.2, 0, 4.6);
      boy.place(s.x, island.getTerrainHeight(s.x, s.z), s.z, cabin.yaw + 0.4);
      game.time = 6.0;
      const cp = island.cabinLocal(-4.0, 0, 7.8);
      cp.y = Math.max(island.terrain.at(cp.x, cp.z), 0) + 2.0;
      cam(cp, island.cabinLocal(0.3, 1.5, 0.8));
      settle(); hud.setPrompt(null);
    },
    v7_walk() {
      clear();
      const m = travel(-6.6, 8.7, 1, 0, 45, true);
      for (let i = 0; i < 80 && Math.abs(boy.phase - 0.02) > 0.02; i++) {
        game.time += 1 / 120; boy.update(1 / 120, m, island, true); game.prints.update(game.time);
      }
      game.dust.clear();
      const c = boy.rig.bonePos('Chest').add(V(0, 0.06, 0));
      cam(c.clone().add(rel(-0.95, 0.18, 0.35).sub(boy.position)), c);
      ocean.update(game.time, game.camera, boy.position);
      game.render(); hud.setPrompt(null);
    },
    v7_wide() {
      clear();
      const z = island.pierRect.z1 - 1.6;
      boy.place(0, island.getTerrainHeight(0, z), z, 0);
      boy.jump();
      for (let i = 0; i < 18; i++) boy.update(1 / 60, V(0, 0, 0), island, false);
      const c = boy.rig.bonePos('Chest').add(V(0, 0.08, 0));
      cam(c.clone().add(rel(-0.6, 0.1, 0.85).sub(boy.position)), c);
      ocean.update(game.time, game.camera, boy.position);
      game.render(); hud.setPrompt(null);
    },
    v7_cabin() { shots.v5_head(); },
    v7_throw() {
      chargeAt(0.9);
      const c = boy.rig.bonePos('Chest').add(V(0, 0.08, 0));
      cam(c.clone().add(rel(-0.85, 0.12, 0.45).sub(boy.position)), c);
      ocean.update(game.time, game.camera, boy.position);
      game.render(); hud.setPrompt(null);
    },
    v5_head() {
      clear('cabin');
      const it = use('bed');
      furniture.sleep(it, false);
      furniture.active.i = 3; furniture.active.t = 0;
      furniture.stage(it, it.edge);
      settle(1);
      furniture.stage(it, it.edge);
      boy.root.updateMatrixWorld(true);
      const h = boy.rig.bonePos('Head').add(V(0, 0.1, 0));
      const yaw = boy.root.rotation.y + boy.pivot.rotation.y + 1.15;
      cam(h.clone().add(V(Math.sin(yaw) * 0.85, 0.06, Math.cos(yaw) * 0.85)), h);
      game.render(); hud.setPrompt(null);
    },
    v5_pier() {
      clear();
      const q = island.pierPosts[island.pierPosts.length - 2];
      boy.place(0, island.getTerrainHeight(0, q.z), q.z, Math.sign(q.x) * Math.PI / 2);
      for (let i = 0; i < 120; i++) boy.update(1 / 60, V(Math.sign(q.x), 0, 0), island, false);
      for (let i = 0; i < 40; i++) boy.update(1 / 60, V(0, 0, 0), island, false);
      const c = boy.position.clone().lerp(V(q.x, boy.position.y, q.z), 0.4).add(V(0, 0.45, 0));
      cam(c.clone().add(V(-Math.sign(q.x) * 0.4, 0.45, -1.6)), c);
      ocean.update(game.time, game.camera, boy.position);
      game.render(); hud.setPrompt(null);
    },
    v5_low() { chargeAt(0.25); cam(rel(-1.45, 0.7, 0.45), rel(-0.05, 0.48, -0.03)); ocean.update(game.time, game.camera, boy.position); game.render(); hud.setPrompt(null); },
    v5_high() { chargeAt(0.9); cam(rel(-1.3, 0.68, 0.42), rel(-0.1, 0.5, -0.06)); ocean.update(game.time, game.camera, boy.position); game.render(); hud.setPrompt(null); },
    v5_follow() {
      clear();
      boy.place(-6.5, island.getTerrainHeight(-6.5, 9.6), 9.6, 0);
      const was = skip.forced; skip.forced = true; skip.begin(); skip.forced = was;
      skip.t = chargeTime(0.85); game.step(0);
      skip.release();
      while (skip.state === 'throw') game.step(1 / 120);
      while (skip.t < 0.1) game.step(1 / 120);
      hud.setSkips(null);
      cam(rel(-2.0, 1.15, 1.25), rel(-0.1, 0.42, 0.85));
      ocean.update(game.time, game.camera, boy.position);
      game.render(); hud.setPrompt(null);
    },
    v4_porch() {
      clear();
      const s = island.cabinLocal(0.19, 0, 3.9), t = island.cabinLocal(0.19, 0, 2.0);
      boy.place(s.x, island.getTerrainHeight(s.x, s.z), s.z, cabin.yaw + Math.PI);
      walkTo(t.x, t.z, 240);
      for (let i = 0; i < 40; i++) boy.update(1 / 60, V(0, 0, 0), island, false);
      boy.place(boy.position.x, boy.position.y, boy.position.z, cabin.yaw + 0.3);
      for (let i = 0; i < 30; i++) boy.update(1 / 60, V(0, 0, 0), island, false);
      cam(island.cabinLocal(1.6, 2.3, 6.4), island.cabinLocal(0.1, 1.2, 2.1));
      ocean.update(game.time, game.camera, boy.position);
      game.render(); hud.setPrompt(null);
    },
    v4_jump() {
      clear();
      const L = island.log, tx = L.x, tz = L.z;
      const fx = tx + Math.sin(L.yaw) * 0.75, fz = tz + Math.cos(L.yaw) * 0.75;
      boy.place(fx, island.getTerrainHeight(fx, fz), fz, L.yaw + Math.PI);
      boy.speed = 1.0; boy.jump();
      for (let i = 0; i < 100; i++) {
        const d = V(tx - boy.position.x, 0, tz - boy.position.z);
        boy.update(1 / 60, d.length() > 0.05 ? d.normalize() : V(0, 0, 0), island, false);
      }
      boy.place(boy.position.x, boy.position.y, boy.position.z, L.yaw + 0.5);
      for (let i = 0; i < 30; i++) boy.update(1 / 60, V(0, 0, 0), island, false);
      const p = boy.position.clone();
      cam(p.clone().add(V(0.9, 0.75, 2.3)), p.clone().add(V(0, 0.3, 0)));
      ocean.update(game.time, game.camera, p);
      game.render(); hud.setPrompt(null);
    },
    v4_inside() {
      clear('cabin');
      const b = cabin.toWorld(V(0.05, 0, 1.25));
      boy.place(b.x, b.y, b.z, cabin.yaw + 0.7);
      game.camera.fov = 60; game.camera.updateProjectionMatrix();
      cam(cabin.toWorld(V(1.5, 1.4, 0.6)), cabin.toWorld(V(0.6, 1.2, 1.87)));
      settle(); hud.setPrompt(null);
    },
    v4_outside() {
      clear();
      game.camera.fov = 55; game.camera.updateProjectionMatrix();
      cam(cabin.toWorld(V(-3.0, 1.8, 0.6)), cabin.toWorld(V(0.0, 0.7, -0.6)));
      settle(); hud.setPrompt(null);
    },
    v4_lighthouse() {
      clear('lighthouse');
      const G = island.gallery;
      const p = G.at(1.25, 0.6);
      boy.place(p.x, p.y, p.z, G.doorYaw + 0.6);
      const c = G.at(3.6, 1.5); c.y += 1.7;
      const l = p.clone().add(V(0.6, 0.2, 1.2));
      cam(c, l);
      settle(); hud.setPrompt(null);
    },
    v4_grass() {
      clear();
      const T = island.terrain;
      cam(V(1.2, T.at(1.2, 2.6) + 0.75, 2.6), V(3.2, T.at(3.2, 4.6) - 0.2, 4.8));
      settle(); hud.setPrompt(null);
    },
    v4_walk() {
      clear();
      const m = travel(-6.4, 8.6, 1, 0, 60, false);
      for (let i = 0; i < 80 && Math.abs(boy.phase - 0.04) > 0.015; i++) {
        game.time += 1 / 120; boy.update(1 / 120, m, island, false); game.prints.update(game.time);
      }
      const p = boy.position.clone();
      cam(p.clone().add(V(0.7, 0.65, 1.7)), p.clone().add(V(0, 0.55, 0)));
      ocean.update(game.time, game.camera, p);
      game.render(); hud.setPrompt(null);
    },
    v3_shore() {
      clear();
      boy.place(0, island.getTerrainHeight(0, 6), 6, 0);
      game.time = 3.1;
      cam(V(-6.2, 2.3, 5.4), V(-9.6, 0, 8.6));
      settle(1);
      hud.setPrompt(null);
    },
    v3_run() {
      clear();
      const m = travel(-6.6, 8.7, 1, 0.0, 45, true);
      // 停在摆腿最舒展的一帧
      for (let i = 0; i < 40 && ((boy.phase + 0.5) % 0.5) > 0.04; i++) {
        game.time += 1 / 120; boy.update(1 / 120, m, island, true); game.dust.update(1 / 120); game.prints.update(game.time);
      }
      const p = boy.position.clone();
      cam(p.clone().add(V(0.45, 0.7, 1.75)), p.clone().add(V(-0.15, 0.52, 0)));
      ocean.update(game.time, game.camera, p);
      game.render();
      hud.setPrompt(null);
    },
    v3_jump() {
      clear();
      const x = -7.0, z = 8.6;
      boy.place(x, island.getTerrainHeight(x, z), z, 0.9);
      boy.jump();
      for (let i = 0; i < 17; i++) boy.update(1 / 60, V(0, 0, 0), island, false);
      const p = boy.position.clone();
      cam(V(p.x + 2.3, boy.groundY + 1.05, p.z + 0.9), V(p.x, boy.groundY + 0.95, p.z));
      ocean.update(game.time, game.camera, p);
      game.render();
      hud.setPrompt(null);
    },
    v3_bench() {
      clear();
      const it = use('bench');
      cam(it.f.toWorld(V(0.85, 0.8, 1.55)), it.f.toWorld(V(0, 0.48, 0)));
      settle();
      hud.setPrompt(null);
    },
    v3_cabin() {
      clear('cabin');
      game.camera.fov = 78; game.camera.updateProjectionMatrix();
      cam(cabin.toWorld(V(1.5, 1.8, -1.6)), cabin.toWorld(V(-0.8, 1.4, 1.6)));
      settle();
      hud.setPrompt(null);
    },
    dusk_overview() {
      clear();
      game.setTime('dusk');
      const it = furniture.get('log');
      boy.place(it.approach.x + 0.2, island.getTerrainHeight(it.approach.x + 0.2, it.approach.z + 1.2), it.approach.z + 1.2, 0.6);
      cam(V(17, 7.2, 19), V(-2.5, 3.4, 0.5));
      game.time = 3.2;
      settle();
      game.atmo.beacon.rotation.y = 1.1;
      game.render();
      hud.setPrompt(null);
    },
    skip_charge() {
      clear();
      const z = island.pierRect.z1 - 0.6;
      boy.place(0, island.getTerrainHeight(0, z), z, 0);
      skip.begin();
      while (skip.power < 0.8) game.step(1 / 60);
      cam(V(-2.3, boy.position.y + 1.45, z - 1.6), V(0.1, 0.55, z + 2.6));
      game.step(0);
      game.render();
    },
    skip_splash() {
      clear();
      const z = island.pierRect.z1 - 0.6;
      boy.place(0, island.getTerrainHeight(0, z), z, 0);
      skip.begin();
      skip.power = 0.8; skip.angle = 0.2;
      skip.release();
      skip.launch();
      const hits = skip.events.filter((e) => e.type === 'skip');
      const until = hits[5].t + (hits[6].t - hits[5].t) * 0.6;
      while (skip.t < until) game.step(1 / 120);
      const h = hits[5].p, h0 = hits[4].p;
      cam(V(h0.x - 3.0, 1.8, h0.z - 2.2), V(h.x - 0.1, 0.25, h.z - 0.9));
      game.render();
    },
    cabin_cozy() {
      clear('cabin');
      use('bed');
      game.camera.fov = 64; game.camera.updateProjectionMatrix();
      cam(cabin.toWorld(V(-0.5, 1.9, 1.6)), cabin.toWorld(V(0.6, 0.7, -1.0)));
      settle();
    },
    cabin_paintings() {
      clear('cabin');
      use('bed');
      game.camera.fov = 66; game.camera.updateProjectionMatrix();
      cam(cabin.toWorld(V(0.0, 1.6, 1.6)), cabin.toWorld(V(0.0, 1.2, -1.2)));
      settle();
      hud.setPrompt(null);
    },
    footprints_fireflies() {
      clear();
      game.setTime('dusk');
      const sx = -6.2, sz = 9.0;
      boy.place(sx, island.getTerrainHeight(sx, sz), sz, Math.atan2(-0.3, -0.95));
      const move = V(-0.3, 0, -0.95).normalize();
      for (let i = 0; i < 150; i++) {
        game.time += 1 / 60;
        boy.update(1 / 60, move, island, false);
        game.prints.update(game.time);
      }
      const p = boy.position.clone();
      cam(p.clone().add(V(-1.6, 1.6, 2.6)), p.clone().add(V(0.3, 0.5, -0.4)));
      settle(1);
      hud.setPrompt(null);
    },
    overview() {
      clear();
      boy.place(0.4, island.getTerrainHeight(0.4, 9.0), 9.0, 0.3);
      cam(V(14, 7.5, 25), V(0, 2.6, 1));
      settle();
    },
    skipping() {
      clear();
      const z = island.pierRect.z1 - 0.35;
      boy.place(0, island.getTerrainHeight(0, z), z, 0);
      skip.begin();
      skip.power = 0.6; skip.angle = 0.2;
      skip.release();
      skip.launch();
      const hits = skip.events.filter((e) => e.type === 'skip');
      const until = hits[2].t + 0.08;
      while (skip.t < until) game.step(1 / 60);
      const h = hits[1].p;
      cam(V(-1.6, boy.position.y + 1.7, z - 2.8), V(0.15, 0.3, (z + h.z) / 2 + 0.3));
      game.render();
    },
    barefoot_closeup() {
      clear('cabin');
      const it = furniture.get('bed');
      boy.place(it.approach.x, it.approach.y, it.approach.z, it.f.yaw + Math.PI / 2);
      furniture.enter(it);
      while (furniture.active.i < 1) furniture.update(1 / 60);
      furniture.active.t = 0;
      const feet = it.approach.clone();
      const mid = feet.clone().lerp(cabin.sandalAnchor, 0.5);
      cam(mid.clone().add(V(0.75 * cabin.bedSide, 0.38, 0.55).applyAxisAngle(V(0, 1, 0), cabin.yaw)), mid.clone().add(V(0, 0.06, 0)));
      settle();
    },
    bed_sleep_closeup() {
      clear('cabin');
      use('bed');
      const up = V(0, 1, 0);
      const h = boy.rig.bonePos('Head').add(V(0, 0.1, -0.08).applyAxisAngle(up, cabin.yaw));
      cam(h.clone().add(V(0.18, 0.62, 0.32).applyAxisAngle(up, cabin.yaw)), h);
      settle();
    },
    bed_sleep_full() {
      clear('cabin');
      const it = use('bed');
      const c = it.f.toWorld(V(0.3, 0.45, -0.1));
      cam(it.f.toWorld(V(1.9 * cabin.bedSide, 1.8, 1.4)), c);
      settle();
    },
    lounger() {
      clear();
      const it = use('lounger');
      cam(it.f.toWorld(V(1.7, 1.15, 1.3)), it.f.toWorld(V(0, 0.45, 0)));
      settle();
    },
    bench() {
      clear();
      const it = use('bench');
      // 长椅与远处的篝火同框
      const b = it.f.pos, c = island.campfire.holder.position;
      const pos = b.clone().addScaledVector(b.clone().sub(c).setY(0).normalize(), 2.2).add(V(0, 1.0, 1.3));
      cam(pos, b.clone().lerp(c, 0.18).add(V(0, 0.5, 0)));
      settle();
    },
    campfire() {
      clear();
      const it = use('log');
      cam(it.f.toWorld(V(2.3, 1.2, 1.9)), it.f.toWorld(V(0, 0.4, 0.8)));
      settle();
    },
    chair() {
      clear('cabin');
      const it = use('chair');
      cam(it.f.toWorld(V(1.3, 0.95, -0.5)), it.f.toWorld(V(0, 0.4, 0.1)));
      settle();
    },
  };

  window.__ISLAND_QA__ = {
    ready: true,
    layout: { G, CAVE, FALLS, DOCK, lakePt, lakeD },
    shots: Object.keys(shots),
    shot(name) { game.paused = true; shots[name](); return name; },
    resume() { clear(); game.paused = false; },
    game,
  };
}
