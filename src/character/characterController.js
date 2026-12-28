import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { loadModel, loadTexture } from '../world/assets.js';
import { Rig, blendPose, BRIM } from './rig.js';
import { matteMaterial, cloneMatte, leatherMaterial } from './characterMaterial.js';
import { gaitPose, gaitStride, gaitContact, settlePose, aliveIdle, standOnSlope, jumpPose, landPose, pickupPose, warmPose, reachPose } from './gait.js';
import { Expressions } from './expressions.js';

const JUMP_V = 5.0, GRAVITY = 14;

export class CharacterController {
  static async create(scene) {
    const [shod, bare, sandals, sleepMap, sleepNormal, sleepRM, faceAtlas] = await Promise.all([
      loadModel('straw_hat_boy_rigged'), loadModel('character_barefoot_welded'), loadModel('sandals_pair_opt'),
      loadTexture('straw_hat_boy_sleeping_basecolor.png'),
      loadTexture('straw_hat_boy_sleeping_normal.png', false),
      loadTexture('straw_hat_boy_sleeping_rm.png', false),
      loadTexture('boy_face_atlas.png'),
    ]);
    return new CharacterController(scene, { shod, bare, sandals, sleepMap, sleepNormal, sleepRM, faceAtlas });
  }

  constructor(scene, a) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.name = 'boy';
    this.pivot = new THREE.Group(); // 以骨盆为中心的姿态枢轴
    this.root.add(this.pivot);
    scene.add(this.root);

    this.shod = new Rig(a.shod);
    this.bare = new Rig(a.bare);
    for (const r of [this.shod, this.bare]) {
      for (const m of r.meshes) m.material = matteMaterial(m.material);
      if (r.crown) r.crown.material = matteMaterial(r.crown.material, { sheen: 0xb87a50, sheenRoughness: 0.8, normal: 0.7 });
      this.pivot.add(r.model);
    }
    this.rig = this.shod;
    this.bare.model.visible = false;

    // 独立的闭眼材质
    this.awakeMaterial = this.bare.body.material;
    this.sleepMaterial = cloneMatte(this.awakeMaterial);
    this.sleepMaterial.name = 'sleepMaterial';
    this.sleepMaterial.map = a.sleepMap;
    this.sleepMaterial.normalMap = a.sleepNormal;
    this.sleepMaterial.roughnessMap = a.sleepRM;
    this.sleepMaterial.needsUpdate = true;
    this.face = new Expressions(a.faceAtlas);
    this.face.attach(this.shod.body.material);
    this.face.attach(this.awakeMaterial);
    this.gesture = null;
    this.lookTarget = null;
    this.look = { yaw: 0, pitch: 0, w: 0 };


    this.hatProp = this.makeHatProp();
    scene.add(this.hatProp);

    this.sandals = a.sandals.scene;
    const sb = new THREE.Box3().setFromObject(this.sandals);
    const len = sb.max.z - sb.min.z;
    this.sandals.scale.setScalar(0.19 / len);
    this.sandals.traverse((o) => { if (o.isMesh) { o.material = leatherMaterial(o.material); o.castShadow = o.receiveShadow = true; } });
    this.sandals.visible = false;
    scene.add(this.sandals);

    this.position = new THREE.Vector3();
    this.yaw = 0;
    this.speed = 0;
    this.phase = 0;
    this.gaitAmt = 0;
    this.jog = 0;
    this.locked = false;
    this.pose = {};
    this.override = null; // 投掷等临时姿态
    this.onStep = null;
    this.time = 0;
    this.stride = gaitStride(0);
    this.resetGait();
    this.resetJump();
  }

  makeHatProp() {
    const g = this.shod.body.geometry, s = SCALE.child.modelScale;
    const tris = this.shod.hatTris;
    const map = new Map(), pos = [], nor = [], uv = [], idx = [];
    for (const t of tris) {
      let k = map.get(t);
      if (k === undefined) {
        k = pos.length / 3; map.set(t, k);
        pos.push(g.attributes.position.getX(t) * s, g.attributes.position.getY(t) * s, g.attributes.position.getZ(t) * s);
        nor.push(g.attributes.normal.getX(t), g.attributes.normal.getY(t), g.attributes.normal.getZ(t));
        uv.push(g.attributes.uv.getX(t), g.attributes.uv.getY(t));
      }
      idx.push(k);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    // 放平帽檐
    geo.rotateX(Math.atan(BRIM.slope));
    geo.computeBoundingBox();
    const bb = geo.boundingBox, c = bb.getCenter(new THREE.Vector3());
    geo.translate(-c.x, -bb.min.y, -c.z);
    const m = cloneMatte(this.shod.body.material);
    m.side = THREE.DoubleSide;
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = mesh.receiveShadow = true;
    // 帽内衬，遮住切口
    const liner = new THREE.Mesh(new THREE.CircleGeometry(0.15 * s, 32).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x8a6a40, roughness: 1, side: THREE.DoubleSide }));
    liner.position.y = 0.012;
    mesh.add(liner);
    mesh.visible = false;
    return mesh;
  }

  setBarefoot(on) {
    const next = on ? this.bare : this.shod;
    if (next === this.rig) return;
    this.rig.model.visible = false;
    next.model.visible = true;
    this.rig = next;
    this.rig.applyPose(this.pose);
  }
  setHatWorn(on) {
    this.bare.setHat(on);
    this.shod.setHat(on);
    this.hatOn = on;
    if (this.rig && this.pose) this.rig.applyPose(this.pose);
  }
  setEyesClosed(on) {
    this.bare.body.material = on ? this.sleepMaterial : this.awakeMaterial;
  }
  get hatWorn() { return this.hatOn !== false; }

  setPose(pose) { this.pose = pose; this.rig.applyPose(pose); }

  place(x, y, z, yaw = this.yaw) {
    this.position.set(x, y, z);
    this.yaw = yaw;
    this.lastYaw = yaw;
    this.turnRate = 0;
    this.feet = { L: null, R: null };
    this.resetJump();
    this.root.position.copy(this.position);
    this.root.rotation.set(0, yaw, 0);
    this.pivot.position.set(0, 0, 0);
    this.pivot.rotation.set(0, 0, 0);
    this.root.updateMatrixWorld(true);
  }

  resetGait() {
    this.motion = { locked: true, accel: 0, bank: 0, dip: 0, nod: 0, tilt: 0, look: 0, slope: 0, gather: 1, lock: {} };
    this.gather = 0; this.slopeS = 0; this.footG = { L: 0, R: 0 };
    this.turnRate = 0; this.accelS = 0; this.settle = 0; this.settleV = 0; this.wasMoving = false; this.peak = 0;
    this.feet = { L: null, R: null }; this.brake = 0;
    this.head = { p: 0, pv: 0, r: 0, rv: 0, y: 0, yv: 0, lastY: 0 };
    this.gaitSpeed = 0; this.lastYaw = this.yaw;
  }

  // 请求跳跃；落地前 0.1 秒内按下也会被缓存
  jump() { if (!this.locked) this.jumpBuffer = 0.1; }
  get airborne() { return this.air; }
  resetJump() { this.air = false; this.vy = 0; this.airT = 0; this.landT = 1; this.jumpBuffer = 0; this.coyote = 0.1; this.airBlend = 0; this.groundY = this.position.y; this.takeoff = this.position.y; }

  // 移动：input 为世界空间方向
  update(dt, move, world, run) {
    this.time += dt;
    if (this.locked) return;
    const mag = Math.min(1, move.length());
    const target = mag > 0.05 ? (run ? 2.1 : 0.74 * Math.max(0.5, Math.min(1, mag / 0.6))) : 0;
    const prevSpeed = this.speed;
    if (!this.air) {
      // 起步稍缓、停下柔和减速
      const rate = target > this.speed ? (run ? 3.6 : 5) : target ? 4 : 6;
      this.speed += (target - this.speed) * (1 - Math.exp(-dt * rate));
      if (!target) this.speed = Math.max(0, this.speed - dt * 0.35);
      if (this.speed < 0.03 && !target) this.speed = 0;
    } else if (target) this.speed += (Math.max(target, 1.3) - this.speed) * (1 - Math.exp(-dt * 5));
    else this.speed *= Math.exp(-dt * 4);
    if (target) {
      const want = Math.atan2(move.x, move.z);
      let d = want - this.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * (1 - Math.exp(-dt * (this.air ? 5 : 9.5)));
    }
    // 走跑混合由平滑后的速度驱动，停下时随减速自然回到走路
    if (!this.air) {
      this.gaitSpeed += (this.speed - this.gaitSpeed) * (1 - Math.exp(-dt * 10));
      const bySpeed = THREE.MathUtils.smoothstep(this.gaitSpeed, 0.8, 1.85);
      const wantRun = run && target ? Math.max(bySpeed, 0.15 * THREE.MathUtils.smoothstep(this.speed, 0.4, 1.0)) : bySpeed;
      this.jog += (wantRun - this.jog) * (1 - Math.exp(-dt * 5));
      const wantAmt = this.speed > 0.04 || target ? THREE.MathUtils.smoothstep(this.speed, 0.03, 0.55) : 0;
      this.gaitAmt += (wantAmt - this.gaitAmt) * (1 - Math.exp(-dt * (wantAmt > this.gaitAmt ? 8 : 7)));
      if (this.gaitAmt < 0.002 && !wantAmt) this.gaitAmt = 0;
      // 收步：减速时双脚逐渐并回身体下方
      const wantG = target ? THREE.MathUtils.smoothstep(this.speed, 0.02, 0.4) : THREE.MathUtils.smoothstep(this.speed, 0.05, 0.5);
      this.gather += (wantG - this.gather) * (1 - Math.exp(-dt * (wantG > this.gather ? 10 : 6)));
      if (this.gather < 0.002 && !wantG) this.gather = 0;
      this.motion.gather = this.gather;
    }
    // 有效步幅随速度伸缩，相位与脚的落点共用同一个步幅，支撑脚不打滑
    const len = THREE.MathUtils.lerp(0.7, 1, THREE.MathUtils.smoothstep(this.gaitSpeed, 0.15, 0.7));
    // 上坡时步子略收短
    this.stride = gaitStride(this.jog) * len * (1 - Math.max(0, this.slopeS) * 0.4);
    const step = this.speed * dt;
    if (step > 0) {
      const { x, z } = this.position;
      let moved = 0;
      const around = world.slideAround?.(x, z, x + Math.sin(this.yaw) * step, z + Math.cos(this.yaw) * step);
      if (around && (this.air && world.canAir ? world.canAir(x, z, around[0], around[1], this.position.y, this.takeoff) : world.canWalk(x, z, around[0], around[1]))) {
        moved = step; this.position.x = around[0]; this.position.z = around[1];
      }
      // 被挡住时沿障碍滑动；空中同样遵守可行走范围
      for (const a of moved ? [] : [0, 0.5, -0.5, 1.0, -1.0, 1.35, -1.35]) {
        const s = step * Math.cos(a * 0.6), dx = Math.sin(this.yaw + a), dz = Math.cos(this.yaw + a);
        const nx = x + dx * s, nz = z + dz * s;
        const ok = this.air && world.canAir
          ? world.canAir(x, z, nx, nz, this.position.y, this.takeoff)
          : world.canWalk(x, z, nx, nz) && (!this.air || world.getTerrainHeight(nx, nz) < this.position.y + 0.12);
        if (ok) {
          moved = s;
          this.position.x = nx; this.position.z = nz;
          break;
        }
      }
      this.blocked = moved === 0;
      if (this.blocked) this.speed *= 0.8;
      if (!this.air) {
        const prev = this.phase;
        const ds = Math.hypot(this.position.x - x, this.position.z - z);
        this.phase = (this.phase + ds / this.stride) % 1;
        if ((prev < 0.5 && this.phase >= 0.5) || this.phase < prev) this.onStep?.(this.phase < prev ? 'L' : 'R');
      }
    }
    let gy = world.getTerrainHeight(this.position.x, this.position.z);
    // 停下时落到脚下真实台阶面，避免悬空或陷进石阶
    if (world.surfaceAt) {
      const sy = world.surfaceAt(this.position.x, this.position.z);
      if (Math.abs(sy - gy) < 0.3) gy += (sy - gy) * (1 - THREE.MathUtils.smoothstep(this.speed, 0.1, 0.6));
    }
    // 沙滩上以双脚落点中较高的一侧托住身体，避免脚掌陷进起伏的沙面
    if (!this.air && world.isSand?.(this.position.x, this.position.z) && world.surfaceAt) {
      let top = gy;
      const cx = Math.cos(this.yaw), cz = Math.sin(this.yaw);
      for (const k of [-0.07, 0.07]) top = Math.max(top, world.surfaceAt(this.position.x + cx * k, this.position.z - cz * k));
      gy += Math.min(0.03, top - gy) * 0.5;
    }
    this.groundY = gy;

    // 跳跃物理：土狼时间 + 输入缓存
    if (this.jumpBuffer > 0 && this.coyote > 0 && !this.override) {
      this.air = true; this.vy = world.jumpV || JUMP_V; this.airT = 0; this.jumpBuffer = 0; this.coyote = 0; this.takeoff = this.position.y;
      this.onJump?.();
    }
    this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    // 走出高台边缘时自然下落
    if (!this.air && world.canAir && gy < this.position.y - 0.3) {
      this.air = true; this.vy = 0; this.airT = 0.15; this.coyote = 0.1; this.takeoff = this.position.y;
    }
    if (this.air) {
      this.airT += dt;
      this.coyote = Math.max(0, this.coyote - dt);
      this.vy -= GRAVITY * dt;
      this.position.y += this.vy * dt;
      if ((this.vy <= 0 || this.position.y < gy - 0.05) && this.position.y <= gy) {
        this.position.y = gy;
        this.air = false; this.vy = 0; this.landT = 0; this.coyote = 0.1;
        world.onLanded?.(this.position.x, this.position.z, this.takeoff);
        this.onLand?.();
      }
    } else {
      this.coyote = 0.1;
      this.landT += dt;
      world.onGround?.(this.position.x, this.position.z);
      this.position.y += (gy - this.position.y) * Math.min(1, dt * 18);
      if (Math.abs(gy - this.position.y) > 0.5) this.position.y = gy;
    }
    this.root.position.copy(this.position);
    this.root.rotation.set(0, this.yaw, 0);

    // 停下时把迈出的那只脚收完，不让它停在半空
    if (!this.air && !target && this.gather > 0.01 && this.speed < 0.35) {
      const half = (this.phase * 2) % 1;
      const close = Math.max(0, 1.4 - this.speed / this.stride) * dt * (1 - this.speed / 0.35);
      if (half > 0.02) this.phase = (this.phase + Math.min(close, (1 - half) / 2 + 0.001)) % 1;
    }
    {
      const fx0 = Math.sin(this.yaw), fz0 = Math.cos(this.yaw), d = 0.3;
      const hA = world.getTerrainHeight(this.position.x + fx0 * d, this.position.z + fz0 * d);
      const hB = world.getTerrainHeight(this.position.x - fx0 * d, this.position.z - fz0 * d);
      const raw = Math.atan2(hA - hB, 2 * d);
      // 台阶或断崖边缘不算作坡度
      const sl = this.air || Math.abs(raw) > 0.45 ? 0 : THREE.MathUtils.clamp(raw, -0.22, 0.22);
      this.slopeS += (sl - this.slopeS) * (1 - Math.exp(-dt * 5));
      this.motion.slope = this.slopeS;
    }
    this.updateMotion(dt, prevSpeed, target);
    // 左右脚按各自落点贴合坡面与台阶
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const surf = world.surfaceAt || world.getTerrainHeight;
    const rel = (side, d) => {
      const k = side === 'L' ? 0.07 : -0.07;
      const h = surf(this.position.x + fx * d + fz * k, this.position.z + fz * d - fx * k);
      return THREE.MathUtils.clamp(h - this.position.y, -0.05, 0.05);
    };
    // 站定片刻后才开始好奇张望
    this.idleT = this.speed > 0.05 || this.override || this.air ? 0 : (this.idleT || 0) + dt;
    this.lookAmt = (this.lookAmt || 0) + ((this.idleT > 1.2 ? 1 : 0) - (this.lookAmt || 0)) * Math.min(1, dt * 3);
    let pose = standOnSlope(aliveIdle(this.time, this.lookAmt * (1 - this.look.w * 0.8)), this.air ? 0 : rel('L', 0), this.air ? 0 : rel('R', 0));
    this.lockFeet();
    if (this.settle > 0.001) {
      const sl = this.air ? 0 : rel('L', 0), sr = this.air ? 0 : rel('R', 0);
      const sloped = Math.abs(sl) >= 0.004 || Math.abs(sr) >= 0.004;
      const gnd = sloped ? { L: THREE.MathUtils.clamp(sl, -0.02, 0.02), R: THREE.MathUtils.clamp(sr, -0.02, 0.02) } : null;
      pose = settlePose(pose, this.settle, gnd);
    }
    const live = Math.max(this.gaitAmt, this.gather);
    if (live > 0.002) {
      // 脚下高度平滑跟随，跨过台阶边缘时腿不会突然一跳
      const kg = 1 - Math.exp(-dt * 14);
      for (const sd of ['L', 'R']) {
        const c = gaitContact(sd, this.phase, this.stride * this.gather, this.jog);
        const ahead = c.stance ? c.z : this.stride * this.gather * c.duty * 0.3;
        this.footG[sd] += ((this.air ? 0 : rel(sd, ahead)) - this.footG[sd]) * kg;
      }
      const gp = gaitPose(this.phase, this.stride, this.gaitAmt, this.jog, this.air ? null : this.footG, this.motion);
      this.springHead(dt, gp);
      pose = blendPose(pose, gp, THREE.MathUtils.smoothstep(live, 0, 0.25));
    }
    this.applyLook(pose, dt);
    if (this.air) this.lastAir = jumpPose(this.airT, this.vy, this.gaitAmt);
    this.airBlend += ((this.air ? 1 : 0) - this.airBlend) * (1 - Math.exp(-dt * (this.air ? 22 : 16)));
    if (this.lastAir && this.airBlend > 0.01) pose = blendPose(pose, this.lastAir, this.airBlend);
    if (!this.air && this.landT < 0.3) {
      const u = this.landT / 0.3;
      const k = Math.sin(Math.min(1, u * 3.5) * Math.PI / 2) * (1 - THREE.MathUtils.smoothstep(u, 0.25, 1));
      pose = blendPose(pose, landPose(k), Math.min(1, k * 1.4) * (1 - this.gaitAmt * 0.45));
    }
    if (this.gesture) {
      const g = this.gesture;
      g.t += dt;
      const u = g.t / g.dur;
      if (u >= 1 || this.override || this.air || this.speed > 0.4) this.gesture = null;
      else {
        const k = THREE.MathUtils.smoothstep(u, 0, g.kind === 'pickup' ? 0.35 : 0.15) * (1 - THREE.MathUtils.smoothstep(u, g.kind === 'pickup' ? 0.5 : 0.8, 1));
        const fn = g.kind === 'pickup' ? pickupPose : g.kind === 'warm' ? warmPose : reachPose;
        pose = blendPose(pose, fn(k, this.time), Math.min(1, k * 3));
      }
    }
    if (this.override) pose = this.override(pose, dt) || pose;
    this.setPose(pose);
  }

  // 支撑脚锁定在世界坐标上，转弯和变速时也不打滑
  lockFeet() {
    const L = this.motion.lock;
    const cs = Math.cos(this.yaw), sn = Math.sin(this.yaw);
    const g = this.gather;
    for (const side of ['L', 'R']) {
      const c = gaitContact(side, this.phase, this.stride * g, this.jog);
      let f = this.feet[side];
      if (this.air || g < 0.05) { this.feet[side] = null; L[side] = null; continue; }
      if (c.stance && (!f || !f.down)) {
        f = this.feet[side] = { down: true, x: this.position.x + c.x * cs + c.z * sn, z: this.position.z - c.x * sn + c.z * cs, yaw: this.yaw, off: { x: 0, z: 0, yaw: 0 } };
      }
      if (!f) { L[side] = null; continue; }
      if (c.stance) {
        const dx = f.x - this.position.x, dz = f.z - this.position.z;
        const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs;
        let ox = lx - c.x, oz = lz - c.z;
        // 偏离过大时柔和放行，避免腿被拽直
        const d = Math.hypot(ox, oz), max = 0.035;
        if (d > max) {
          ox *= max / d; oz *= max / d;
          const nx = c.x + ox, nz = c.z + oz;
          f.x = this.position.x + nx * cs + nz * sn; f.z = this.position.z - nx * sn + nz * cs;
        }
        let dyaw = f.yaw - this.yaw; dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw));
        f.raw = { x: ox, z: oz, yaw: THREE.MathUtils.clamp(dyaw, -0.3, 0.3) };
      } else f.down = false;
      const w = THREE.MathUtils.smoothstep(g, 0.05, 0.9);
      f.off = { x: f.raw.x * w, z: f.raw.z * w, yaw: f.raw.yaw * w };
      L[side] = f.off;
    }
  }

  // 头部保持平稳，只在转弯时稍稍先望向转弯方向
  springHead(dt) {
    if (dt <= 0) return;
    const H = this.head, M = this.motion;
    const want = THREE.MathUtils.clamp(this.turnRate * 0.05, -0.22, 0.22);
    H.y += (want - H.y) * (1 - Math.exp(-dt * 6));
    M.nod = 0;
    M.tilt = 0;
    M.look = H.y * this.gaitAmt;
  }

  // 起步前倾、转弯侧倾与停步回稳
  updateMotion(dt, prevSpeed, target) {
    const M = this.motion;
    if (dt <= 0) return;
    let dy = this.yaw - this.lastYaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this.lastYaw = this.yaw;
    const rate = this.override || this.speed < 0.1 ? 0 : THREE.MathUtils.clamp(dy / dt, -6, 6);
    this.turnRate += (rate - this.turnRate) * (1 - Math.exp(-dt * 7));
    const acc = THREE.MathUtils.clamp((this.speed - prevSpeed) / dt, -10, 10);
    this.accelS += (acc - this.accelS) * (1 - Math.exp(-dt * 6));
    if (target && this.speed > 0.3) { this.wasMoving = true; this.peak = Math.max(this.peak, this.speed); }
    if (this.wasMoving && !target && this.speed < 0.35) {
      this.settleV = 6 + 8 * THREE.MathUtils.clamp(this.peak / 2.1, 0, 1);
      this.wasMoving = false; this.peak = 0;
    }
    if (target && this.speed > 0.5) { this.settle *= Math.exp(-dt * 10); this.settleV *= Math.exp(-dt * 10); }
    // 临界阻尼，轻轻一沉后平稳回正，不来回弹
    const n = Math.ceil(dt / (1 / 120));
    for (let i = 0; i < n; i++) { const h = dt / n; this.settleV += (-90 * this.settle - 19 * this.settleV) * h; this.settle += this.settleV * h; }
    if (Math.abs(this.settle) < 0.0005 && Math.abs(this.settleV) < 0.005) { this.settle = 0; this.settleV = 0; }
    // 向左转（yaw 增大）时身体向左侧倾，即负的 Z 旋转
    const bank = -0.21 * Math.tanh(this.turnRate * this.speed * 0.22);
    M.bank += (bank - M.bank) * (1 - Math.exp(-dt * 6));
    // 起步时顺势前倾，减速时只略微收直
    const lean = this.accelS > 0 ? Math.min(0.09, this.accelS * 0.018) : Math.max(-0.04, this.accelS * 0.006);
    M.accel += (lean * this.gaitAmt - M.accel) * (1 - Math.exp(-dt * 8));
    M.dip = Math.max(0, this.settle) * 0.012;
  }

  act(kind, dur, face = null) {
    if (face) this.yaw = Math.atan2(face.x - this.position.x, face.z - this.position.z);
    this.speed = 0;
    this.gesture = { kind, dur, t: 0 };
  }

  // 头部微微转向附近的螃蟹、宝物或海面
  applyLook(pose, dt) {
    const L = this.look, t = this.lookTarget;
    let yaw = 0, pitch = 0, w = 0;
    if (t && !this.override && !this.air && !this.gesture) {
      const dx = t.x - this.position.x, dz = t.z - this.position.z;
      let d = Math.atan2(dx, dz) - this.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      if (Math.abs(d) < 1.9) {
        yaw = THREE.MathUtils.clamp(d, -0.75, 0.75);
        pitch = THREE.MathUtils.clamp(Math.atan2(this.position.y + 0.85 - t.y, Math.max(0.4, Math.hypot(dx, dz))), -0.25, 0.4);
        w = 1;
      }
    }
    const k = 1 - Math.exp(-dt * 4);
    L.w += (w - L.w) * k;
    if (w) { L.yaw += (yaw - L.yaw) * k; L.pitch += (pitch - L.pitch) * k; }
    if (L.w < 0.01) return;
    const add = (n, x, y) => { const r = pose[n] || [0, 0, 0]; pose[n] = [r[0] + x, r[1] + y, r[2], r[3] || 0]; };
    add('Chest', 0, L.yaw * 0.15 * L.w);
    add('Neck', L.pitch * 0.4 * L.w, L.yaw * 0.35 * L.w);
    add('Head', L.pitch * 0.6 * L.w, L.yaw * 0.5 * L.w);
  }
}

export class OrbitCamera {
  constructor(camera, dom) {
    this.camera = camera;
    this.yaw = 0;
    this.pitch = 0.32;
    this.dist = 4.2;
    this.target = new THREE.Vector3();
    this.fixed = null;
    this.clamp = null;
    let drag = null;
    dom.addEventListener('pointerdown', (e) => {
      if (drag) return;
      const touch = e.pointerType === 'touch';
      // 触屏只在右半屏拖动旋转镜头，左半屏留给摇杆
      if (touch && e.clientX < innerWidth * 0.5) return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId, k: touch ? 1.2 : 1 };
      if (touch) { e.preventDefault(); try { dom.setPointerCapture(e.pointerId); } catch {} }
    });
    window.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id || this.blockDrag) return;
      this.yaw -= (e.clientX - drag.x) * 0.006 * drag.k;
      this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - drag.y) * 0.005 * drag.k, -0.1, 1.35);
      drag.x = e.clientX; drag.y = e.clientY;
    });
    const end = (e) => { if (drag && e.pointerId === drag.id) drag = null; };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    dom.addEventListener('wheel', (e) => { e.preventDefault(); this.dist = THREE.MathUtils.clamp(this.dist * (1 + Math.sign(e.deltaY) * 0.1), 1.4, 14); }, { passive: false });
  }
  follow(p, dt, snap = false) {
    if (this.fixed) {
      this.camera.position.copy(this.fixed.pos);
      this.camera.lookAt(this.fixed.look);
      return;
    }
    const k = snap ? 1 : 1 - Math.exp(-dt * 8);
    this.target.lerp(p, k);
    const dirAt = (yaw, pitch) => { const c = Math.cos(pitch); return new THREE.Vector3(Math.sin(yaw) * c, Math.sin(pitch), Math.cos(yaw) * c); };
    let dir = dirAt(this.yaw, this.pitch);
    let d = this.dist;
    if (this.occlude) {
      // 沿视线回缩，避免镜头穿进木屋、灯塔、树干或山体
      const probe = new THREE.Vector3();
      const cast = (dv) => {
        for (let s = 0.05; s < this.dist + 0.08; s += 0.08) {
          probe.copy(this.target).addScaledVector(dv, Math.min(s, this.dist));
          if (this.occlude(probe, this.target)) return Math.max(0, s - 0.2);
        }
        return this.dist;
      };
      d = cast(dir);
      // 太贴近时绕开障碍：优先侧向绕过树干，其次抬高越过
      const need = Math.min(1.8, this.dist);
      let wy = 0, wp = 0;
      if (d < need) {
        let best = d;
        const tries = [];
        for (const a of [0.35, 0.7, 1.05, 1.4, 1.8]) for (const sg of [1, -1]) tries.push([a * sg, 0], [a * sg, 0.3]);
        for (const l of [0.3, 0.6, 0.9, 1.1]) tries.push([0, l]);
        tries.sort((p, q) => Math.abs(p[0]) + p[1] * 1.2 - Math.abs(q[0]) - q[1] * 1.2);
        for (const [a, l] of tries) {
          const d2 = cast(dirAt(this.yaw + a, Math.min(1.4, this.pitch + l)));
          if (d2 > best + 0.25) { best = d2; wy = a; wp = l; if (d2 >= need) break; }
        }
      }
      const av = this.avoid || (this.avoid = { y: 0, p: 0 });
      if (snap) { av.y = wy; av.p = wp; }
      else {
        const kk = 1 - Math.exp(-dt * 6);
        av.y += (wy - av.y) * kk; av.p += (wp - av.p) * kk;
      }
      if (av.y || av.p) {
        dir = dirAt(this.yaw + av.y, Math.min(1.4, this.pitch + av.p));
        d = cast(dir);
        // 过渡途中若仍被卡住，直接切到可用方向
        if (d < 0.4 && (wy !== av.y || wp !== av.p)) {
          const alt = dirAt(this.yaw + wy, Math.min(1.4, this.pitch + wp)), d2 = cast(alt);
          if (d2 > d) { av.y = wy; av.p = wp; dir = alt; d = d2; }
        }
      }
    } else if (this.avoid) { this.avoid.y = this.avoid.p = 0; }
    if (snap || this.cur == null || d < this.cur) this.cur = d;
    else this.cur += (d - this.cur) * Math.min(1, dt * 3);
    const pos = dir.multiplyScalar(Math.max(this.cur, 0.01)).add(this.target);
    if (this.clamp) {
      const before = pos.clone();
      this.clamp(pos);
      if (this.occlude && this.occlude(pos, this.target)) pos.copy(before);
    }
    this.camera.position.copy(pos);
    this.camera.lookAt(this.target);
  }
  forward() { return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }
}
