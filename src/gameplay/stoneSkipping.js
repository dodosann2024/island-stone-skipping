import * as THREE from 'three';
import { blendPose } from '../character/rig.js';
import { glowTexture } from '../world/island.js';

const G = 9.8;

// 投掷参数：蓄力与角度决定初速度和入射角
export function launchParams(power, angle) {
  const speed = 4.5 + power * 13.5;
  const lift = -0.06 + angle * 0.34;
  return { speed, lift };
}

// 纯物理模拟，预览与实际共用
export function simulate(origin, dir, power, angle, isWater, onEvent) {
  const { speed, lift } = launchParams(power, angle);
  const p = origin.clone();
  const v = dir.clone().multiplyScalar(speed);
  v.y = speed * lift;
  const path = [p.clone()];
  const hits = [];
  const dt = 1 / 120;
  let skips = 0, t = 0;
  while (t < 8) {
    v.y -= G * dt;
    p.addScaledVector(v, dt);
    t += dt;
    if (p.y <= 0) {
      p.y = 0;
      if (!isWater(p.x, p.z)) { onEvent?.('land', p.clone(), t, 0); break; }
      const hs = Math.hypot(v.x, v.z);
      const entry = Math.atan2(-v.y, hs);
      // 入射角越小、速度越高越容易弹起
      const quality = THREE.MathUtils.clamp(1 - (entry - 0.14) / 0.5, 0, 1);
      if (hs < 3.8 || quality <= 0.02 || skips >= 16) { onEvent?.('sink', p.clone(), t, hs); break; }
      skips++;
      hits.push(p.clone());
      onEvent?.('skip', p.clone(), t, hs);
      // 每次弹跳损失速度，入射越陡损失越大
      const aim = 1 - Math.min(1, Math.abs(angle - 0.2) / 0.6);
      const keep = 0.58 + 0.18 * quality + 0.12 * aim;
      v.x *= keep; v.z *= keep;
      v.y = 0.5 + hs * 0.09 * (0.6 + 0.4 * quality);
    }
    path.push(p.clone());
  }
  return { path, hits, skips, time: t };
}

function throwPose(k, phase) {
  // phase: charge 0..1, release 0..1
  if (phase === 'charge') {
    return {
      offset: [0, -0.03 * k, 0],
      Pelvis: [0.05 * k, -0.35 * k, 0],
      Spine: [0.12 * k, -0.25 * k, -0.08 * k],
      Chest: [0.05 * k, -0.2 * k, 0],
      Head: [-0.1 * k, 0.6 * k, 0],
      UpperArmR: [0.7 * k, -0.3 * k, -1.1 * k],
      ForearmR: [-0.7 * k, 0, 0],
      UpperArmL: [-0.6 * k, 0, 0.2 * k],
      ForearmL: [-0.3 * k, 0, 0],
      ThighL: [-0.25 * k, 0, 0.05], ShinL: [0.35 * k, 0, 0], FootL: [-0.1 * k, 0, 0],
      ThighR: [0.1 * k, 0, -0.05], ShinR: [0.25 * k, 0, 0], FootR: [-0.35 * k, 0, 0],
    };
  }
  return {
    offset: [0, -0.03, 0],
    Pelvis: [0.08, 0.3, 0],
    Spine: [0.18, 0.3, 0.1],
    Chest: [0.05, 0.25, 0],
    Head: [-0.15, -0.6, 0],
    UpperArmR: [-1.2, 0.4, -0.6],
    ForearmR: [-0.2, 0, 0],
    UpperArmL: [0.3, 0, 0.3],
    ForearmL: [-0.3, 0, 0],
    ThighL: [-0.3, 0, 0.05], ShinL: [0.4, 0, 0], FootL: [-0.1, 0, 0],
    ThighR: [0.2, 0, -0.05], ShinR: [0.3, 0, 0], FootR: [-0.2, 0, 0],
  };
}

class WaterFX {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.tex = glowTexture();
    this.ringGeo = new THREE.RingGeometry(0.8, 1, 64).rotateX(-Math.PI / 2);
    this.dropGeo = new THREE.SphereGeometry(0.028, 6, 4);
    this.dropMat = new THREE.MeshBasicMaterial({ color: 0xeaf8ff, transparent: true, opacity: 0.9 });
    this.crownGeo = new THREE.CylinderGeometry(1, 0.55, 1, 24, 1, true).translate(0, 0.5, 0);
  }
  ring(p, size, delay = 0, life = 1.6) {
    const m = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
    m.position.set(p.x, 0.015, p.z);
    this.scene.add(m);
    this.items.push({ o: m, t: -delay, life, f: (u) => { const s = 0.08 + size * Math.sqrt(u); m.scale.set(s, 1, s); m.material.opacity = 0.9 * (1 - u * u) * Math.min(1, u * 8); } });
  }
  splash(p, power, dir) {
    const n = Math.round(14 + power * 18);
    const im = new THREE.InstancedMesh(this.dropGeo, this.dropMat, n);
    im.frustumCulled = false;
    const drops = Array.from({ length: n }, () => {
      const a = Math.random() * Math.PI * 2, r = 0.4 + Math.random() * 0.9 * power;
      return { v: new THREE.Vector3(Math.cos(a) * r + dir.x * power, 1.2 + Math.random() * 1.8 * power, Math.sin(a) * r + dir.z * power), s: 0.6 + Math.random() };
    });
    const M = new THREE.Matrix4();
    this.scene.add(im);
    this.items.push({ o: im, t: 0, life: 0.7, keep: true, f: (u) => {
      const tt = u * 0.7;
      drops.forEach((d, i) => {
        const y = d.v.y * tt - 4.9 * tt * tt;
        const s = y < 0 ? 0 : d.s * (1 - u * 0.5);
        M.makeScale(s, s * 1.4, s).setPosition(p.x + d.v.x * tt, Math.max(0, y), p.z + d.v.z * tt);
        im.setMatrixAt(i, M);
      });
      im.instanceMatrix.needsUpdate = true;
    } });
    const crown = new THREE.Mesh(this.crownGeo, new THREE.MeshBasicMaterial({ color: 0xf2fbff, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
    crown.position.set(p.x, 0, p.z);
    this.scene.add(crown);
    this.items.push({ o: crown, t: 0, life: 0.35, f: (u) => { const r = 0.06 + 0.16 * power * u; crown.scale.set(r, 0.2 * power * Math.sin(u * Math.PI) + 0.001, r); crown.material.opacity = 0.55 * (1 - u); } });
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false }));
    foam.position.set(p.x, 0.012, p.z);
    this.scene.add(foam);
    this.items.push({ o: foam, t: 0, life: 1.2, own: true, f: (u) => { const s = 0.4 + 0.7 * power * u; foam.scale.set(s, 1, s); foam.material.opacity = 0.95 * (1 - u); } });
    this.ring(p, 0.7 + power * 0.6);
    this.ring(p, 0.5 + power * 0.4, 0.18);
    this.ring(p, 0.35 + power * 0.3, 0.36);
  }
  plume(p) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 1, 12, 1, true).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: 0xf4fcff, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }));
    col.position.set(p.x, 0, p.z);
    this.scene.add(col);
    this.items.push({ o: col, t: 0, life: 0.6, own: true, f: (u) => { col.scale.set(1 + u, 0.35 * Math.sin(u * Math.PI) + 0.001, 1 + u); col.material.opacity = 0.7 * (1 - u); } });
    this.splash(p, 0.8, new THREE.Vector3());
  }
  update(dt) {
    this.items = this.items.filter((it) => {
      it.t += dt;
      if (it.t < 0) { it.o.visible = false; return true; }
      it.o.visible = true;
      const u = it.t / it.life;
      if (u >= 1) {
        this.scene.remove(it.o);
        if (!it.keep) it.o.material.dispose();
        if (it.own) it.o.geometry.dispose();
        return false;
      }
      it.f(u);
      return true;
    });
  }
  clear() { this.update(100); }
}

export class StoneSkipping {
  constructor({ scene, boy, island, hud, audio }) {
    Object.assign(this, { scene, boy, island, hud, audio });
    this.state = 'idle';
    this.power = 0;
    this.angle = 0.2;
    this.aimYaw = 0;
    this.best = Number(localStorage.getItem('island.best') || 0);
    this.fx = new WaterFX(scene);
    const g = new THREE.SphereGeometry(0.07, 16, 8);
    g.scale(1, 0.28, 0.8);
    this.stone = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x8d8a84, roughness: 0.6 }));
    this.stone.castShadow = true;
    this.stone.visible = false;
    scene.add(this.stone);
    this.arcN = 40;
    this.arc = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }), this.arcN);
    this.arc.frustumCulled = false;
    this.arc.visible = false;
    scene.add(this.arc);
    this.marker = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.24, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 0.8, depthWrite: false }));
    this.marker.visible = false;
    scene.add(this.marker);
    this.isWater = (x, z) => island.terrain.at(x, z) < -0.01 && !island.onPier(x, z);
    this.forced = false;
    hud.setBest(this.best);
  }

  zone() {
    const p = this.boy.position;
    if (this.island.onPier(p.x, p.z) && this.island.terrain.at(p.x, p.z) < 0) return new THREE.Vector3(0, 0, 1);
    const d = this.island.seaDirection(p.x, p.z);
    if (d) return d;
    if (this.forced) { const o = new THREE.Vector3(p.x, 0, p.z); return o.lengthSq() > 0.01 ? o.normalize() : new THREE.Vector3(0, 0, 1); }
    return null;
  }

  get busy() { return this.state !== 'idle'; }

  begin() {
    if (this.state !== 'idle' || this.boy.locked) return false;
    const d = this.zone();
    if (!d) return false;
    this.baseYaw = Math.atan2(d.x, d.z);
    this.aimYaw = 0;
    this.state = 'charge';
    this.t = 0;
    this.power = 0;
    this.boy.yaw = this.baseYaw;
    this.boy.speed = 0;
    this.boy.override = (pose) => this.poseFor(pose);
    return true;
  }

  dir() { const y = this.baseYaw + this.aimYaw; return new THREE.Vector3(Math.sin(y), 0, Math.cos(y)); }
  origin() {
    const d = this.dir();
    const r = new THREE.Vector3(-d.z, 0, d.x);
    return this.boy.position.clone().addScaledVector(d, 0.25).addScaledVector(r, 0.15).add(new THREE.Vector3(0, 0.5, 0));
  }

  poseFor(pose) {
    if (this.state === 'charge') return blendPose(pose, throwPose(Math.min(1, this.t * 3) * (0.5 + this.power * 0.5), 'charge'), Math.min(1, this.t * 5));
    if (this.state === 'throw') {
      const u = Math.min(1, this.t / 0.18);
      return blendPose(throwPose(0.5 + this.power * 0.5, 'charge'), throwPose(1, 'release'), u);
    }
    if (this.state === 'fly') return blendPose(throwPose(1, 'release'), pose, THREE.MathUtils.clamp((this.t - 0.3) / 0.6, 0, 1));
    return pose;
  }

  preview() {
    const o = this.origin(), d = this.dir();
    const sim = simulate(o, d, this.power, this.angle, this.isWater);
    const first = sim.hits[0];
    let end = sim.path.length - 1;
    if (first) end = sim.path.findIndex((q, i) => i > 0 && q.y <= 0.0001);
    if (end < 1) end = sim.path.length - 1;
    const M = new THREE.Matrix4();
    for (let i = 0; i < this.arcN; i++) {
      const q = sim.path[Math.floor(i / (this.arcN - 1) * end)];
      const s = 1 - i / this.arcN * 0.5;
      M.makeScale(s, s, s).setPosition(q);
      this.arc.setMatrixAt(i, M);
    }
    this.arc.instanceMatrix.needsUpdate = true;
    this.arc.visible = true;
    this.marker.visible = !!first;
    if (first) this.marker.position.set(first.x, 0.02, first.z);
  }

  release() {
    if (this.state !== 'charge') return;
    this.power = Math.max(0.08, this.power);
    this.state = 'throw';
    this.t = 0;
    this.arc.visible = this.marker.visible = false;
    this.hud.setCharge(null);
  }

  launch() {
    this.events = [];
    this.flyDir = this.dir();
    this.sim = simulate(this.origin(), this.flyDir, this.power, this.angle, this.isWater, (type, p, t, s) => this.events.push({ type, p, t, s }));
    this.state = 'fly';
    this.t = 0;
    this.count = 0;
    this.stone.visible = true;
    this.hud.setSkips(0);
  }

  update(dt, aimInput = 0, angleInput = 0) {
    this.fx.update(dt);
    if (this.state === 'idle') return;
    this.t += dt;
    if (this.state === 'charge') {
      // 往返蓄力
      const c = (this.t / 1.3) % 2;
      this.power = c < 1 ? c : 2 - c;
      this.aimYaw = THREE.MathUtils.clamp(this.aimYaw + aimInput * dt * 1.2, -0.8, 0.8);
      this.angle = THREE.MathUtils.clamp(this.angle + angleInput * dt * 0.8, 0, 1);
      this.boy.yaw = this.baseYaw + this.aimYaw;
      this.preview();
      this.stone.visible = true;
      this.boy.rig.bonePos('HandR', this.stone.position);
      this.hud.setCharge(this.power, this.angle);
    } else if (this.state === 'throw') {
      this.boy.rig.bonePos('HandR', this.stone.position);
      if (this.t >= 0.12) this.launch();
    } else if (this.state === 'fly') {
      const i = Math.min(this.sim.path.length - 1, Math.floor(this.t * 120));
      this.stone.position.copy(this.sim.path[i]);
      this.stone.rotation.set(0.15, this.t * 40, 0);
      while (this.events.length && this.events[0].t <= this.t) {
        const e = this.events.shift();
        if (e.type === 'skip') {
          this.count++;
          this.fx.splash(e.p, THREE.MathUtils.clamp(e.s / 14, 0.3, 1.2), this.flyDir);
          this.audio.skip(this.count);
          this.hud.setSkips(this.count);
        } else if (e.type === 'sink') {
          this.fx.plume(e.p);
          this.audio.sink();
        }
      }
      if (this.t >= this.sim.time) this.finish();
    } else if (this.state === 'done') {
      if (this.t > 1.6) { this.state = 'idle'; this.boy.override = null; this.hud.setSkips(null); }
    }
  }

  finish() {
    this.stone.visible = false;
    this.state = 'done';
    this.t = 0;
    const n = this.count;
    const record = n > this.best;
    if (record) { this.best = n; localStorage.setItem('island.best', String(n)); this.hud.setBest(n); }
    const msg = n === 0 ? '扑通……石子沉下去了' : n < 3 ? '轻轻跳了几下' : n < 6 ? '不错的水漂！' : n < 10 ? '漂亮的连跳！' : '水漂大师！';
    this.hud.toast(record && n > 0 ? `新纪录！${msg}` : msg);
    if (n >= 5) this.audio.chime();
  }

  cancel() {
    this.state = 'idle';
    this.boy.override = null;
    this.arc.visible = this.marker.visible = this.stone.visible = false;
    this.hud.setCharge(null); this.hud.setSkips(null);
  }
}
