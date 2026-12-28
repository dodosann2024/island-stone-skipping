import * as THREE from 'three';
import { loadModel } from '../world/assets.js';
import { Rig, RIG_REST, rigQuat } from './rig.js';
import { gouacheCharacter, leatherMaterial, painterlyCharacter } from './characterMaterial.js';
import { Expressions } from './expressions.js';
import { Animator } from './animator.js';
import { GAITS, footGeom, loadMocap } from './clips.js';

const JUMP_V = 5.6, GRAVITY = 15;
const legLen = () => RIG_REST.LeftUpLeg.distanceTo(RIG_REST.LeftLeg) + RIG_REST.LeftLeg.distanceTo(RIG_REST.LeftFoot);
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _m = new THREE.Matrix4();
const UP = new THREE.Vector3(0, 1, 0);
const heelBall = () => { const g = footGeom(); return [new THREE.Vector3(0, -g.ankleH, g.heelZ), new THREE.Vector3(0, -g.ankleH, g.ballZ)]; };
const _e2 = new THREE.Euler(), _qy = new THREE.Quaternion();
export function refOf(ankle, fq) {
  _e2.setFromQuaternion(fq, 'YXZ');
  const [HEEL, BALL] = heelBall();
  const piv = _e2.x > 0 ? BALL : HEEL;
  _qy.setFromAxisAngle(UP, _e2.y);
  return ankle.clone().add(piv.clone().applyQuaternion(fq)).sub(piv.clone().applyQuaternion(_qy));
}
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const damp = (a, b, r, dt) => a + (b - a) * (1 - Math.exp(-dt * r));

export class CharacterController {
  static async create(scene) {
    const [model, sandals, mocap] = await Promise.all([loadModel('botw_hero_v20'), loadModel('sandals_pair_opt'), loadModel('botw_mocap_clips')]);
    loadMocap(mocap);
    return new CharacterController(scene, { model, sandals });
  }

  constructor(scene, a) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.name = 'boy';
    this.pivot = new THREE.Group();
    this.root.add(this.pivot);
    scene.add(this.root);

    this.rig = new Rig(a.model);
    this.face = new Expressions();
    if (this.rig.mixamo) {
      for (const m of this.rig.meshes) m.material = painterlyCharacter(m.material);
    } else {
      const bodyMat = gouacheCharacter(this.rig.body.material);
      for (const m of this.rig.meshes) m.material = m.name === 'Face' ? gouacheCharacter(m.material, { face: this.face.uniform, key: 'face' }) : bodyMat;
    }
    this.pivot.add(this.rig.model);
    this.anim = new Animator(this.rig);
    this.gesture = null;
    this.lookTarget = null;
    this.look = { yaw: 0, pitch: 0, w: 0 };

    this.hatProp = this.makeHatProp();
    scene.add(this.hatProp);

    this.sandals = a.sandals.scene;
    const sb = new THREE.Box3().setFromObject(this.sandals);
    this.sandals.scale.setScalar(0.24 / (sb.max.z - sb.min.z));
    this.sandals.traverse((o) => { if (o.isMesh) { o.material = leatherMaterial(o.material); o.castShadow = o.receiveShadow = true; } });
    this.sandals.visible = false;
    scene.add(this.sandals);

    this.position = new THREE.Vector3();
    this.velocity = new THREE.Vector3();
    this.yaw = 0;
    this.speed = 0;
    this.gaitAmt = 0;
    this.jog = 0;
    this.locked = false;
    this.pose = {};
    this.override = null;
    this.onStep = null;
    this.time = 0;
    this.hatOn = true;
    this.resetGait();
    this.resetJump();
  }

  get phase() { return this.anim.phase; }
  set phase(v) { this.anim.phase = v; }
  get stride() { return this.anim.stride; }

  makeHatProp() {
    const src = this.rig.parts.Hat;
    if (!src) { const m = new THREE.Group(); m.visible = false; return m; }
    const geo = src.geometry.clone();
    geo.deleteAttribute('skinIndex'); geo.deleteAttribute('skinWeight');
    geo.computeBoundingBox();
    const c = geo.boundingBox.getCenter(new THREE.Vector3());
    geo.translate(-c.x, -c.y, -c.z);
    geo.rotateX(7 * Math.PI / 180);
    geo.computeBoundingBox();
    geo.translate(0, -geo.boundingBox.min.y, 0);
    const mesh = new THREE.Mesh(geo, src.material);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.visible = false;
    return mesh;
  }

  setBarefoot(on) { this.rig.setBarefoot(on); }
  setHatWorn(on) { this.rig.setHat(on); this.hatOn = on; }
  setEyesClosed(on) { this.face.setClosed(on); }
  get hatWorn() { return this.hatOn !== false; }

  setPose(pose) { this._pose = pose; this.rig.applyPose(pose); this.external = true; const h = this.handShape || 'relax'; this.rig.setHand('Left', h); this.rig.setHand('Right', h); }
  get pose() { return this.external || this.override ? this._pose : this.rig.readPose(); }
  set pose(v) { this._pose = v; }

  place(x, y, z, yaw = this.yaw) {
    this.position.set(x, y, z);
    this.yaw = yaw;
    this.yawVel = 0;
    this.resetJump();
    this.resetFeet();
    this.root.position.copy(this.position);
    this.root.rotation.set(0, yaw, 0);
    this.pivot.position.set(0, 0, 0);
    this.pivot.rotation.set(0, 0, 0);
    this.root.updateMatrixWorld(true);
  }

  resetFeet() {
    this.feet = { Left: { lock: null, off: new THREE.Vector3(), g: 0, n: UP.clone() }, Right: { lock: null, off: new THREE.Vector3(), g: 0, n: UP.clone() } };
    this.hipDrop = 0;
    this.ikW = 0;
  }
  resetGait() {
    this.anim.reset();
    this.resetFeet();
    this.bank = 0; this.yawVel = 0; this.lean = 0; this.turnRate = 0; this.speedVel = 0;
    this.velocity.set(0, 0, 0);
  }

  jump() { if (!this.locked) this.jumpBuffer = 0.12; }
  get airborne() { return this.air || this.windup > 0; }
  resetJump() { this.air = false; this.vy = 0; this.airT = 0; this.landT = 1; this.jumpBuffer = 0; this.coyote = 0.1; this.windup = 0; this.groundY = this.position.y; this.takeoff = this.position.y; }

  // mode: 'walk' | 'jog' | 'sprint'；兼容旧的布尔参数（false 走，true 慢跑）
  update(dt, move, world, mode) {
    this.time += dt;
    if (this.locked) return;
    if (typeof mode !== 'string') mode = mode ? 'jog' : 'walk';
    const mag = Math.min(1, move.length());
    const top = mode === 'sprint' ? GAITS.Sprint.speed : mode === 'jog' ? GAITS.Jog.speed : GAITS.Walk.speed;
    const target = mag > 0.05 ? top * (mode === 'walk' ? THREE.MathUtils.clamp(mag / 0.5, 0.45, 1) : 1) : 0;
    const prevSpeed = this.speed;

    // 转向：带角速度上限的平滑转身
    let turnErr = 0;
    if (target) {
      turnErr = wrap(Math.atan2(move.x, move.z) - this.yaw);
      const maxRate = this.air ? 4 : THREE.MathUtils.lerp(11, 7.5, THREE.MathUtils.smoothstep(this.speed, 1.5, 5.5));
      const want = THREE.MathUtils.clamp(turnErr * 10, -maxRate, maxRate);
      this.yawVel = damp(this.yawVel, want, 18, dt);
    } else this.yawVel = damp(this.yawVel, 0, 14, dt);
    if (this.override) this.yawVel = 0;
    this.yaw += this.yawVel * dt;

    // 加减速：约 0.2–0.3 秒的平滑斜坡
    let goal = target;
    if (target && Math.abs(turnErr) > 1.6 && this.speed > 1) goal *= 0.55;
    if (!this.air) {
      const acc = goal > this.speed ? Math.max(goal, 2) / 0.22 : Math.max(this.speed, 2) / 0.28;
      const d = goal - this.speed;
      const want = THREE.MathUtils.clamp(d * 9, -acc, acc);
      this.speedVel = damp(this.speedVel, want, 20, dt);
      this.speed = Math.max(0, this.speed + this.speedVel * dt);
      if (!goal && this.speed < 0.04) { this.speed = 0; this.speedVel = 0; }
    } else if (target) this.speed = damp(this.speed, Math.max(target, 2), 3, dt);
    else this.speed *= Math.exp(-dt * 1.5);

    const ox = this.position.x, oz = this.position.z;
    const step = this.speed * dt;
    if (step > 0) this.moveBy(step, world);
    const moved = Math.hypot(this.position.x - ox, this.position.z - oz);
    if (dt > 0) this.velocity.set((this.position.x - ox) / dt, 0, (this.position.z - oz) / dt);

    // 身体离岩壁保持胶囊间距
    if (world.pushOut) {
      const r = world.pushOut(this.position.x, this.position.z, this.air ? this.position.y : null);
      if (r) {
        const k = Math.min(1, dt * 20);
        const nx = this.position.x + r[0] * k, nz = this.position.z + r[1] * k;
        if (!world.solid?.(nx, nz)) { this.position.x = nx; this.position.z = nz; }
      }
    }

    const gy = world.getTerrainHeight(this.position.x, this.position.z);
    this.groundY = gy;

    // 跳跃：先短暂下蹲蓄力再离地
    if (this.jumpBuffer > 0 && !this.air && !this.windup && !this.override) {
      this.windup = 1e-4; this.jumpBuffer = 0;
      this.anim.time.JumpStart = 0;
    } else if (this.jumpBuffer > 0 && this.air && this.coyote > 0 && !this.override) {
      this.launch(world);
    }
    this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (this.windup) {
      this.windup += dt;
      this.anim.time.JumpStart = this.windup * 1.4;
      if (this.windup > 0.11) { this.windup = 0; this.launch(world); }
    }
    if (!this.air && world.canAir && gy < this.position.y - 0.35) {
      this.air = true; this.vy = 0; this.airT = 0.15; this.coyote = 0.1; this.takeoff = this.position.y; this.windup = 0;
    }
    if (this.air) {
      this.airT += dt;
      this.coyote = Math.max(0, this.coyote - dt);
      this.vy -= GRAVITY * dt;
      this.position.y += this.vy * dt;
      if ((this.vy <= 0 || this.position.y < gy - 0.05) && this.position.y <= gy) {
        this.position.y = gy;
        this.air = false; this.vy = 0; this.landT = 0; this.coyote = 0.1;
        this.resetFeet();
        world.onLanded?.(this.position.x, this.position.z, this.takeoff);
        this.onLand?.();
      }
    } else {
      this.coyote = 0.1;
      this.landT += dt;
      world.onGround?.(this.position.x, this.position.z);
      this.position.y = damp(this.position.y, gy, gy > this.position.y ? 22 : 16, dt);
      if (Math.abs(gy - this.position.y) > 0.5) this.position.y = gy;
      this.position.y = Math.max(this.position.y, gy - 0.1);
    }
    this.root.position.copy(this.position);
    this.root.rotation.set(0, this.yaw, 0);

    this.animate(dt, moved, prevSpeed, world);
  }

  launch(world) {
    this.air = true; this.vy = world.jumpV || JUMP_V; this.airT = 0; this.jumpBuffer = 0; this.coyote = 0; this.takeoff = this.position.y;
    this.onJump?.();
  }

  moveBy(step, world) {
    const { x, z } = this.position;
    const ok = (nx, nz) => (this.air && world.canAir
      ? world.canAir(x, z, nx, nz, this.position.y, this.takeoff)
      : world.canWalk(x, z, nx, nz) && (!this.air || world.getTerrainHeight(nx, nz) < this.position.y + 0.12));
    const around = world.slideAround?.(x, z, x + Math.sin(this.yaw) * step, z + Math.cos(this.yaw) * step);
    if (around && ok(around[0], around[1])) { this.position.x = around[0]; this.position.z = around[1]; this.blocked = false; return; }
    for (const a of [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.35, -1.35]) {
      const s = step * Math.cos(a * 0.7);
      const nx = x + Math.sin(this.yaw + a) * s, nz = z + Math.cos(this.yaw + a) * s;
      if (ok(nx, nz)) { this.position.x = nx; this.position.z = nz; this.blocked = false; return; }
    }
    this.blocked = true;
    this.speed *= 0.8;
  }

  animate(dt, moved, prevSpeed, world) {
    const A = this.anim;
    // 动作层
    A.fade('JumpStart', this.windup ? 1 : 0, dt, this.windup ? 40 : 18);
    if (this.air) A.time.Airborne = Math.min(A.clips.Airborne.duration, this.airT * 1.05);
    A.fade('Airborne', this.air ? 1 : 0, dt, this.air ? 16 : 22);
    const landing = !this.air && this.landT < A.clips.Land.duration;
    if (landing) A.time.Land = this.landT;
    const landW = landing ? (1 - THREE.MathUtils.smoothstep(this.landT, 0.18, 0.36)) * (1 - 0.55 * THREE.MathUtils.smoothstep(this.speed, 1, 3.5)) : 0;
    A.layer.Land = landing && this.landT < 0.03 ? Math.max(A.layer.Land || 0, landW * 0.8) : damp(A.layer.Land || 0, landW, 30, dt);

    let gname = null, gw = 0;
    if (this.gesture) {
      const g = this.gesture;
      g.t += dt;
      const u = g.t / g.dur;
      if (u >= 1 || this.override || this.air || this.speed > 0.6) this.gesture = null;
      else {
        gname = g.kind === 'pickup' ? 'Pickup' : g.kind === 'warm' ? 'Warm' : 'Reach';
        const k = THREE.MathUtils.smoothstep(u, 0, g.kind === 'pickup' ? 0.35 : 0.15) * (1 - THREE.MathUtils.smoothstep(u, g.kind === 'pickup' ? 0.5 : 0.8, 1));
        if (gname === 'Pickup') { A.time.Pickup = k; gw = Math.min(1, k * 4); }
        else { A.time[gname] = g.t % A.clips[gname].duration; gw = k; }
      }
    }
    for (const n of ['Pickup', 'Warm', 'Reach']) A.layer[n] = n === gname ? gw : damp(A.layer[n] || 0, 0, 15, dt);

    // 陡坡与台阶上收短步幅
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const slope = Math.abs(world.getTerrainHeight(this.position.x + fx * 0.4, this.position.z + fz * 0.4) - world.getTerrainHeight(this.position.x - fx * 0.4, this.position.z - fz * 0.4)) / 0.8;
    this.slope = damp(this.slope || 0, Math.min(1, slope), 6, dt);
    A.strideK = 1;
    // 停下时把迈出的脚收完
    let dist = this.air ? 0 : moved;
    if (!this.air && this.speed < 0.5 && A.w.Idle < 0.98 && A.w.Idle > 0.3) dist += dt * 0.6;
    const prev = A.update(dt, this.air ? this.speed : this.speed, dist);
    this.gaitAmt = 1 - A.w.Idle;
    this.jog = A.w.Jog + A.w.Sprint;
    this.sprint = A.w.Sprint;
    if (!this.air && this.gaitAmt > 0.3) {
      if (prev < 0.5 && A.phase >= 0.5) this.onStep?.('R');
      else if (A.phase < prev) this.onStep?.('L');
    }

    this.idleT = this.speed > 0.05 || this.override || this.air ? 0 : (this.idleT || 0) + dt;
    const R = this.rig, B = R.bones;

    // 转弯侧倾与起步前倾（叠加在动画之上）
    this.turnRate = damp(this.turnRate, this.override ? 0 : this.yawVel, 8, dt);
    const bankWant = -0.2 * Math.tanh(this.turnRate * this.speed * 0.09) * (this.air ? 0.3 : 1);
    this.bank = damp(this.bank, bankWant, 7, dt);
    const acc = dt > 0 ? (this.speed - prevSpeed) / dt : 0;
    this.lean = damp(this.lean, THREE.MathUtils.clamp(acc * 0.012, -0.08, 0.1), 6, dt);
    if (Math.abs(this.bank) > 1e-3 || Math.abs(this.lean) > 1e-3) {
      B.Hips.quaternion.premultiply(rigQuat([this.lean * 0.4, 0, this.bank * 0.55], _q));
      B.Spine.quaternion.multiply(rigQuat([this.lean * 0.6, 0, this.bank * 0.45], _q));
      B.Head.quaternion.multiply(rigQuat([0, THREE.MathUtils.clamp(this.turnRate * 0.06, -0.3, 0.3), -this.bank * 0.6], _q));
      // 转弯时内侧脚略向外踩
      const tb = Math.abs(this.bank);
      if (tb > 0.02) {
        const inner = this.bank < 0 ? 'Left' : 'Right';
        B[inner + 'UpLeg'].quaternion.multiply(rigQuat([0, 0, (inner === 'Left' ? 1 : -1) * tb * 0.25], _q));
      }
    }
    this.applyLook(dt);

    this.root.updateMatrixWorld(true);
    if (!this.air && !this.override) this.footIK(dt, world);
    else { this.hipDrop = damp(this.hipDrop, 0, 10, dt); for (const f of Object.values(this.feet)) f.lock = null; }

    if (this.override) {
      const base = R.readPose();
      const pose = this.override(base, dt) || base;
      this.pose = pose;
      R.applyPose(pose);
      this.root.updateMatrixWorld(true);
      if (!this.air) this.footIK(dt, world, true);
    } else this.external = false;
    // 手型：待机与行走自然微曲，奔跑握成松拳，蓄力投掷时右手捏住卵石
    if (this.override) {
      R.setHand('Left', 'relax');
      R.setHand('Right', this.grip ? 'grip' : 'relax');
    } else {
      const run = THREE.MathUtils.clamp(this.jog, 0, 1) * (this.air ? 0.3 : 1);
      R.setHand('Left', 'relax', run, 'fist');
      R.setHand('Right', 'relax', run, 'fist');
    }
  }

  // 双脚地形 IK：平地上完全保留动捕姿态；只在台阶或斜坡上平滑介入
  footIK(dt, world, still = false) {
    const R = this.rig, B = R.bones, A = this.anim;
    const surf = world.surfaceAt || world.getTerrainHeight;
    _m.copy(this.root.matrixWorld).invert();
    const toLocal = (v) => v.applyMatrix4(_m);
    const invRoot = _q2.copy(this.root.quaternion).invert();
    const moving = A.w.Idle < 0.85 && !still && !this.gesture && !this.windup && this.landT > 0.3;
    const info = [];
    let rough = 0;
    for (const S of ['Left', 'Right']) {
      const f = this.feet[S];
      const F = B[S + 'Foot'];
      const w = F.getWorldPosition(new THREE.Vector3());
      const fq = F.getWorldQuaternion(new THREE.Quaternion()).premultiply(invRoot);
      const l = toLocal(w.clone());
      const planted = moving ? A.stance(S) : true;
      const g = surf(w.x, w.z);
      const rel = g - this.position.y;
      const gRel = Math.abs(rel) > 0.55 ? 0 : THREE.MathUtils.clamp(rel, -0.35, 0.35);
      f.g = damp(f.g, gRel, planted ? 30 : 14, dt);
      const e = 0.06;
      const hx = surf(w.x + e, w.z) - surf(w.x - e, w.z), hz = surf(w.x, w.z + e) - surf(w.x, w.z - e);
      const n = new THREE.Vector3(-hx / (2 * e), 1, -hz / (2 * e));
      if (Math.abs(hx) > 0.08 || Math.abs(hz) > 0.08) n.set(0, 1, 0);
      n.normalize();
      const slope = Math.acos(THREE.MathUtils.clamp(n.y, -1, 1)) * THREE.MathUtils.RAD2DEG;
      n.applyQuaternion(invRoot);
      f.n.lerp(n, 1 - Math.exp(-dt * 12)).normalize();
      rough = Math.max(rough, THREE.MathUtils.smoothstep(Math.abs(gRel), 0.025, 0.07), THREE.MathUtils.smoothstep(slope, 4, 10));
      info.push({ S, f, l, fq, planted });
    }
    this.ikW = damp(this.ikW || 0, rough, rough > (this.ikW || 0) ? 14 : 6, dt);
    if (this.ikW < 0.002 && rough === 0) { this.ikW = 0; this.hipDrop = 0; return; }
    const W = this.ikW;
    const hips = B.Hips;
    const hq = hips.quaternion.clone();
    const hp = hips.position.clone();
    const L = legLen();
    let drop = Math.min(0, info[0].f.g + 0.01, info[1].f.g + 0.01);
    for (const it of info) {
      const hip = B[it.S + 'UpLeg'].position.clone().applyQuaternion(hq).add(hp);
      // 只补偿地形带来的额外伸展，不压缩动捕本身的腿长
      const orig = hip.distanceTo(it.l);
      const tgt = it.l.clone(); tgt.y += Math.sign(it.f.g) * Math.max(0, Math.abs(it.f.g) - 0.01);
      const reach = Math.max(orig, L * 0.995);
      const horiz = Math.hypot(tgt.x - hip.x, tgt.z - hip.z);
      const maxUp = Math.sqrt(Math.max(0, reach * reach - horiz * horiz));
      const need = tgt.y + maxUp - hip.y;
      if (it.planted && need < drop) drop = Math.max(-0.35, need);
    }
    this.hipDrop = damp(this.hipDrop, drop * W, 14, dt);
    const hqInv = hq.clone().invert();
    for (const it of info) {
      const S = it.S;
      const T = B[S + 'UpLeg'], K = B[S + 'Leg'], F = B[S + 'Foot'];
      const q1 = hq.clone().multiply(T.quaternion), q2 = q1.clone().multiply(K.quaternion);
      const hip0 = T.position.clone().applyQuaternion(hq).add(hp);
      const knee0 = K.position.clone().applyQuaternion(q1).add(hip0);
      const hip = hip0.clone(); hip.y += this.hipDrop;
      const l1 = K.position.length(), l2 = F.position.length();
      const tgt = it.l.clone();
      // 细小起伏留出死区，避免平缓沙地上也屈膝
      const dz = Math.sign(it.f.g) * Math.max(0, Math.abs(it.f.g) - 0.01);
      tgt.y += dz * W;
      const to = tgt.clone().sub(hip);
      const d = THREE.MathUtils.clamp(to.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.9995);
      const n = to.normalize();
      const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
      const old = it.l.clone().sub(hip0).normalize();
      const pole = knee0.clone().sub(hip0);
      pole.addScaledVector(old, -pole.dot(old));
      const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(q1);
      fwd.addScaledVector(old, -fwd.dot(old)).normalize();
      pole.addScaledVector(fwd, 0.02);
      pole.addScaledVector(n, -pole.dot(n)).normalize();
      const mid = hip.clone().addScaledVector(n, along).addScaledVector(pole, h);
      const end = hip.clone().addScaledVector(n, d);
      const n1 = new THREE.Quaternion().setFromUnitVectors(knee0.clone().sub(hip0).normalize(), mid.clone().sub(hip).normalize()).multiply(q1);
      const n2 = new THREE.Quaternion().setFromUnitVectors(it.l.clone().sub(knee0).normalize(), end.clone().sub(mid).normalize()).multiply(q2);
      T.quaternion.copy(hqInv).multiply(n1);
      K.quaternion.copy(n1).invert().multiply(n2);
      const tilt = new THREE.Quaternion().setFromUnitVectors(UP, it.f.n);
      const contact = it.planted ? 1 : 1 - THREE.MathUtils.smoothstep(it.l.y - footGeom().ankleH, 0.02, 0.12);
      const fq = new THREE.Quaternion().slerp(tilt, contact * 0.85 * W).multiply(it.fq);
      F.quaternion.copy(n2).invert().multiply(fq);
    }
    hips.position.y += this.hipDrop;
    this.root.updateMatrixWorld(true);
  }

  act(kind, dur, face = null) {
    if (face) this.yaw = Math.atan2(face.x - this.position.x, face.z - this.position.z);
    this.speed = 0;
    this.gesture = { kind, dur, t: 0 };
  }

  applyLook(dt) {
    const L = this.look, t = this.lookTarget;
    let yaw = 0, pitch = 0, w = 0;
    if (t && !this.override && !this.air && !this.gesture) {
      const dx = t.x - this.position.x, dz = t.z - this.position.z;
      const d = wrap(Math.atan2(dx, dz) - this.yaw);
      if (Math.abs(d) < 1.9) {
        yaw = THREE.MathUtils.clamp(d, -0.75, 0.75);
        pitch = THREE.MathUtils.clamp(Math.atan2(this.position.y + 1.3 - t.y, Math.max(0.4, Math.hypot(dx, dz))), -0.25, 0.4);
        w = 1;
      }
    }
    const k = 1 - Math.exp(-dt * 4);
    L.w += (w - L.w) * k;
    if (w) { L.yaw += (yaw - L.yaw) * k; L.pitch += (pitch - L.pitch) * k; }
    if (L.w < 0.01) return;
    const B = this.rig.bones;
    B.Chest.quaternion.multiply(rigQuat([0, L.yaw * 0.15 * L.w, 0], _q));
    B.Neck.quaternion.multiply(rigQuat([L.pitch * 0.4 * L.w, L.yaw * 0.35 * L.w, 0], _q));
    B.Head.quaternion.multiply(rigQuat([L.pitch * 0.6 * L.w, L.yaw * 0.5 * L.w, 0], _q));
  }
}

// 临界阻尼弹簧（SmoothDamp）
const _la = new THREE.Vector3(), _goal = new THREE.Vector3();
function springTo(cur, vel, goal, a, smooth, dt) {
  const o = 2 / smooth, x = o * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const ch = cur[a] - goal[a], tmp = (vel[a] + o * ch) * dt;
  vel[a] = (vel[a] - o * tmp) * e;
  cur[a] = goal[a] + (ch + tmp) * e;
}

export class OrbitCamera {
  constructor(camera, dom) {
    this.camera = camera;
    this.yaw = 0;
    this.pitch = 0.32;
    this.dist = 4.6;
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
  // 临界阻尼弹簧跟随：水平轻滞后并略向前看，竖直更柔和，镜头朝向不随角色转身硬切
  follow(p, dt, snap = false, vel = null) {
    if (this.fixed) {
      this.camera.position.copy(this.fixed.pos);
      this.camera.lookAt(this.fixed.look);
      return;
    }
    const v = this.vel || (this.vel = new THREE.Vector3());
    const la = this.ahead || (this.ahead = new THREE.Vector3());
    if (snap || this.target.distanceToSquared(p) > 64) {
      this.target.copy(p); v.set(0, 0, 0); la.set(0, 0, 0);
    } else if (dt > 0) {
      const want = vel ? _la.set(vel.x, 0, vel.z).multiplyScalar(0.12).clampLength(0, 0.6) : _la.set(0, 0, 0);
      la.lerp(want, 1 - Math.exp(-dt * 3));
      const goal = _goal.copy(p).add(la);
      springTo(this.target, v, goal, 'x', 0.11, dt);
      springTo(this.target, v, goal, 'z', 0.11, dt);
      springTo(this.target, v, goal, 'y', 0.22, dt);
    }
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
