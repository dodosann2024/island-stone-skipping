import { climbFadeU } from '../world/natureKit.js';
import * as THREE from 'three';
import { loadModel } from '../world/assets.js';
import { rippleU } from '../world/ripples.js';
import { Rig, RIG_REST, rigQuat } from './rig.js';
import { gouacheCharacter, leatherMaterial, painterlyCharacter, charWetU } from './characterMaterial.js';
import { Expressions } from './expressions.js';
import { Animator } from './animator.js';
import { GAITS, footGeom, loadMocap } from './clips.js';

const JUMP_V = 5.6, GRAVITY = 15;
const legLen = () => RIG_REST.LeftUpLeg.distanceTo(RIG_REST.LeftLeg) + RIG_REST.LeftLeg.distanceTo(RIG_REST.LeftFoot);
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _m = new THREE.Matrix4();
const _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3(), _v5 = new THREE.Vector3(), _v6 = new THREE.Vector3();
const _q3 = new THREE.Quaternion(), _q4 = new THREE.Quaternion(), _q5 = new THREE.Quaternion(), _q6 = new THREE.Quaternion();
const _hq = new THREE.Quaternion(), _hqInv = new THREE.Quaternion(), _hp = new THREE.Vector3();
const _fwdFoot = new THREE.Vector3(), _hip0 = new THREE.Vector3(), _knee0 = new THREE.Vector3(), _hip = new THREE.Vector3();
const _tgt = new THREE.Vector3(), _to = new THREE.Vector3(), _old = new THREE.Vector3(), _pole = new THREE.Vector3();
const _mid = new THREE.Vector3(), _end = new THREE.Vector3(), _n1 = new THREE.Quaternion(), _n2 = new THREE.Quaternion(), _tilt = new THREE.Quaternion(), _fqOut = new THREE.Quaternion();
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
    this.waterDepth = 0;
    this.waterY = 0;
    this.wading = false;
    this.swimming = false;
    this.isLakeWater = false;
    this.wetLevel = 0;
    this.wetLineY = -10;
    this.wetSteps = 0;
    this.swimPhase = 0;
    this.swimSplashT = 0;
    this.offshoreWarnT = -10;
    this.climbing = false;
    this.climbKind = null;
    this.climbTree = null;
    this.climbNx = 0;
    this.climbNz = 1;
    this.climbPhase = 0;
    this.climbCooldown = 0;
    this.climbWallMiss = 0;
    this.mantleT = 0;
    this.mantleFrom = new THREE.Vector3();
    this.mantleTo = new THREE.Vector3();
    this.onBranch = false;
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
    const mk = () => ({
      lock: null, lockPos: new THREE.Vector3(), wasPlanted: false, lockW: 0,
      off: new THREE.Vector3(), g: 0, pullBack: 0, n: UP.clone(),
      w: new THREE.Vector3(), l: new THREE.Vector3(), fq: new THREE.Quaternion(),
    });
    this.feet = { Left: mk(), Right: mk() };
    this.hipDrop = 0;
    this.ikW = 0;
    this.slopeSigned = 0;
    this.onStair = 0;
  }
  resetGait() {
    this.anim.reset();
    this.resetFeet();
    this.bank = 0; this.yawVel = 0; this.lean = 0; this.turnRate = 0; this.speedVel = 0;
    this.velocity.set(0, 0, 0);
  }

  jump() { if (!this.locked) this.jumpBuffer = 0.12; }
  dropClimb() {
    if (!this.climbing) return;
    this.climbing = false;
    this.climbKind = null;
    this.climbTree = null;
    this.climbCooldown = 0.45;
    this.air = true;
    this.vy = 0;
    this.airT = 0.08;
    this.takeoff = this.position.y;
  }
  get airborne() { return this.air || this.windup > 0; }
  resetJump() { this.air = false; this.vy = 0; this.airT = 0; this.landT = 1; this.jumpBuffer = 0; this.coyote = 0.1; this.windup = 0; this.groundY = this.position.y; this.takeoff = this.position.y; }

  // mode: 'walk' | 'jog' | 'sprint'；兼容旧的布尔参数（false 走，true 慢跑）
  update(dt, move, world, mode) {
    this.time += dt;
    if (this.locked) return;
    if (typeof mode !== 'string') mode = mode ? 'jog' : 'walk';
    const mag = Math.min(1, move.length());
    this.climbCooldown = Math.max(0, this.climbCooldown - dt);
    const wantFade = (this.climbing || this.mantleT > 0 || this.onBranch) ? 1.0 : 0.0;
    climbFadeU.value.set(this.position.x, this.position.y + 0.95, this.position.z, damp(climbFadeU.value.w, wantFade, 10, dt));

    // 翻越崖顶/树枝过渡动画（0.28s 平滑登顶）
    if (this.mantleT > 0) {
      this.mantleT = Math.max(0, this.mantleT - dt);
      const u = 1 - this.mantleT / 0.28;
      const su = u * u * (3 - 2 * u);
      this.position.lerpVectors(this.mantleFrom, this.mantleTo, su);
      this.position.y += Math.sin(u * Math.PI) * 0.16;
      // 翻顶结束：落在 mantleTo，立刻贴地，避免下一帧被当成悬空坠落
      if (this.mantleT <= 0) {
        this.position.copy(this.mantleTo);
        this.air = false;
        this.vy = 0;
        this.airT = 0;
        this.groundY = this.mantleTo.y;
        this.takeoff = this.mantleTo.y;
        this.speed = 0;
        this.speedVel = 0;
      }
      this.root.position.copy(this.position);
      this.root.rotation.set(0, this.yaw, 0);
      this.climbPhase += dt * 4;
      this.animate(dt, 0.02, 0, world);
      return;
    }

    // BotW 风格攀爬状态（陡坡/悬崖/大树）
    if (this.climbing) {
      const nx = this.climbNx, nz = this.climbNz;
      // 将世界移动向量投影到“朝向岩壁/树干（上爬）”与“沿岩壁横向（左右横移）”
      const upDot = mag > 0.05 ? -(move.x * nx + move.z * nz) : 0;
      const sideDot = mag > 0.05 ? (move.x * (-nz) + move.z * nx) : 0;
      const cSpd = mode === 'sprint' ? 2.65 : 1.95;

      // 跳跃键：向上攀跳，或向后拉摇杆时蹬壁跳离
      if (this.jumpBuffer > 0) {
        this.jumpBuffer = 0;
        if (upDot < -0.35) {
          this.dropClimb();
          this.vy = 3.6;
          this.position.x += nx * 0.35;
          this.position.z += nz * 0.35;
          return;
        }
        // 向上攀跳一大步
        this.position.y += 0.72;
        if (this.climbKind === 'cliff') {
          this.position.x -= nx * 0.36;
          this.position.z -= nz * 0.36;
        }
        this.climbPhase += 1.4;
      }

      if (this.climbKind === 'tree' && this.climbTree) {
        const t = this.climbTree;
        const hFrac = THREE.MathUtils.clamp((this.position.y - t.y) / Math.max(1, t.topY - t.y), 0, 1);
        const barkR = t.rTop ? THREE.MathUtils.lerp(t.r * 1.02, t.rTop, hFrac) : t.r;
        const r = barkR + 0.30;
        let ang = Math.atan2(this.position.x - t.x, this.position.z - t.z);
        ang -= (sideDot * cSpd * dt) / Math.max(0.35, r);
        this.climbNx = Math.sin(ang);
        this.climbNz = Math.cos(ang);
        this.position.x = t.x + this.climbNx * r;
        this.position.z = t.z + this.climbNz * r;
        this.position.y += upDot * cSpd * dt;
        this.yaw = Math.atan2(-this.climbNx, -this.climbNz);
        this.climbPhase += Math.hypot(upDot, sideDot) * cSpd * dt * 3.1;

        const gHere = world.getTerrainHeight(this.position.x, this.position.z);
        if (upDot < -0.15 && this.position.y <= gHere + 0.14) {
          this.position.y = gHere;
          this.climbing = false; this.climbKind = null; this.climbTree = null; this.climbCooldown = 0.35;
        } else if (this.position.y >= t.topY - 0.12 && upDot >= 0) {
          // 登顶翻上枝干/树冠平台
          this.climbing = false; this.climbKind = null; this.climbTree = null; this.climbCooldown = 0.45;
          this.mantleFrom.copy(this.position);
          this.mantleTo.set(t.perch.x, t.perch.y, t.perch.z);
          this.mantleT = 0.34;
          this.onBranch = true;
          // 翻上观景枝后自然转身面向树外海景（不再面朝树干发僵）
          this.yaw = Math.atan2(t.perch.x - t.x, t.perch.z - t.z);
          this.speed = 0; this.speedVel = 0;
        }
      } else {
        // 悬崖攀爬：只贴合可见陡峭岩壁；竖直面上用树上爬同款的上下移动
        const tx = -nz, tz = nx;
        const dx = (tx * sideDot * 1.15) * cSpd * dt;
        const dz = (tz * sideDot * 1.15) * cSpd * dt;
        const nxPos = this.position.x + dx, nzPos = this.position.z + dz;
        if (world.inOuterBounds?.(nxPos, nzPos) && !world.solidBuilding?.(nxPos, nzPos)) {
          this.position.x = nxPos;
          this.position.z = nzPos;
        }
        const hFn = world.surfaceClimbHeight || world.getTerrainHeight;
        const groundY = hFn(this.position.x, this.position.z);
        const hit = world.cliffRaycast ? world.cliffRaycast(this.position.x, this.position.y, this.position.z, this.climbNx, this.climbNz) : null;
        if (hit && hit.wall === false) {
          this.climbWallMiss = (this.climbWallMiss || 0) + 1;
          if (this.climbWallMiss < 12) {
            this.position.y += upDot * cSpd * dt * 0.35;
            if (this.position.y < groundY + 0.02) this.position.y = groundY + 0.02;
          } else {
            const topX = this.position.x - this.climbNx * 0.75, topZ = this.position.z - this.climbNz * 0.75;
            const topY = world.cliffTopAt ? world.cliffTopAt(topX, this.position.y, topZ) : hFn(topX, topZ);
            if (upDot > 0.1 && topY >= this.position.y - 0.12 && topY < this.position.y + 1.65) {
              this.climbing = false; this.climbKind = null; this.climbCooldown = 0.4; this.climbWallMiss = 0;
              this.mantleFrom.copy(this.position);
              this.mantleTo.set(topX, topY, topZ);
              this.mantleT = 0.28;
            } else {
              this.climbing = false; this.climbKind = null; this.climbCooldown = 0.35; this.climbWallMiss = 0;
              this.air = this.position.y > groundY + 0.15;
              this.vy = Math.min(this.vy || 0, 0);
            }
            this.root.position.copy(this.position);
            this.animate(dt, 0, 0, world);
            return;
          }
        } else if (hit && hit.wall !== false) {
          this.climbWallMiss = 0;
        }
        if (hit && hit.wall !== false) {
          const steep = Math.abs(hit.normal.y) < 0.62;
          if (steep || hit.normal.y < 0.78) {
            const outX = hit.point.x + hit.normal.x * 0.44;
            const outZ = hit.point.z + hit.normal.z * 0.44;
            this.position.x = damp(this.position.x, outX, 18, dt);
            this.position.z = damp(this.position.z, outZ, 18, dt);
          }
          if (steep) {
            // 真·岩壁：像爬树一样上下移动，不贴着草坡高度场“走”
            this.position.y += upDot * cSpd * dt;
            const floorY = Math.max(groundY, hit.floorY) + 0.02;
            if (this.position.y < floorY) this.position.y = floorY;
          } else {
            const wantY = Math.max(groundY, hit.floorY + 0.04);
            this.position.y = damp(this.position.y, wantY, 18, dt);
          }
          const hnl = Math.hypot(hit.normal.x, hit.normal.z);
          if (hnl > 0.2) {
            this.climbNx = damp(this.climbNx, hit.normal.x / hnl, 12, dt);
            this.climbNz = damp(this.climbNz, hit.normal.z / hnl, 12, dt);
          }
        } else {
          this.position.y = damp(this.position.y, groundY + 0.04, 16, dt);
        }
        const nl = Math.hypot(this.climbNx, this.climbNz) || 1;
        this.climbNx /= nl; this.climbNz /= nl;
        this.yaw = Math.atan2(-this.climbNx, -this.climbNz);
        this.climbPhase += Math.hypot(upDot, sideDot) * cSpd * dt * 3.2;

        // 爬到岩壁顶端且前方有真实可站岩顶时翻上（不往下掉）
        const aheadX = this.position.x - this.climbNx * 0.72;
        const aheadZ = this.position.z - this.climbNz * 0.72;
        const aheadY = world.cliffTopAt ? world.cliffTopAt(aheadX, this.position.y, aheadZ) : hFn(aheadX, aheadZ);
        const stillWall = world.steepWallAhead
          ? world.steepWallAhead(this.position.x, this.position.y, this.position.z, -this.climbNx, -this.climbNz, 1.2, 1.15)
          : (hit && hit.wall);
        if (upDot > 0.15 && !stillWall && aheadY >= this.position.y - 0.12 && aheadY < this.position.y + 1.6) {
          this.climbing = false; this.climbKind = null; this.climbCooldown = 0.4;
          this.mantleFrom.copy(this.position);
          this.mantleTo.set(aheadX, aheadY, aheadZ);
          this.mantleT = 0.28;
        } else if (upDot < -0.3 && this.position.y <= groundY + 0.2) {
          this.climbing = false; this.climbKind = null; this.climbCooldown = 0.35;
          this.position.y = groundY;
        }
      }
      this.speed = mag * cSpd;
      this.root.position.copy(this.position);
      this.root.rotation.set(0, this.yaw, 0);
      this.animate(dt, mag * cSpd * dt, this.speed, world);
      return;
    }
    const wInfo = world.waterAt ? world.waterAt(this.position.x, this.position.z) : null;
    const rawDepth = wInfo && wInfo.inWater ? wInfo.depth : 0;
    this.waterDepth = rawDepth;
    this.waterY = wInfo ? wInfo.waterY : 0;
    this.isLakeWater = !!(wInfo && wInfo.isLake);
    // 迟滞阈值防止水深边界抖动
    if (!this.swimming && rawDepth >= 1.08) this.swimming = true;
    else if (this.swimming && rawDepth < 0.90) this.swimming = false;
    this.wading = !this.swimming && rawDepth > 0.05;

    // 涉水湿润追踪：水线下腿部浸湿，上岸后约 20 秒逐渐风干，并留下硬地湿脚印
    if (rawDepth > 0.05) {
      const wantLine = this.waterY + (this.swimming ? 0.14 : 0.08);
      this.wetLineY = Math.max(this.wetLineY, wantLine);
      this.wetLevel = 1.0;
      this.wetSteps = Math.max(this.wetSteps, this.swimming ? 16 : 12);
    } else if (this.wetLevel > 0) {
      this.wetLevel = Math.max(0, this.wetLevel - dt / 20);
      if (this.wetLevel <= 0.001) this.wetLineY = -10;
    }
    charWetU.value.set(this.wetLineY, this.wetLevel);
    if (rawDepth > 0.04) {
      rippleU.uWadePos.value.set(this.position.x, this.position.z, this.speed, Math.min(1, rawDepth / 1.1));
      rippleU.uWadeDir.value.set(Math.sin(this.yaw), Math.cos(this.yaw), this.time, 1);
    } else {
      rippleU.uWadeDir.value.w = 0;
    }

    const top = mode === 'sprint' ? GAITS.Sprint.speed : mode === 'jog' ? GAITS.Jog.speed : GAITS.Walk.speed;
    let speedMul = 1.0;
    if (this.swimming) speedMul = mode === 'sprint' ? 0.56 : 0.46;
    else if (this.wading) speedMul = THREE.MathUtils.lerp(0.92, 0.42, THREE.MathUtils.smoothstep(rawDepth, 0.06, 0.96));
    const target = mag > 0.05 ? top * speedMul * (mode === 'walk' ? THREE.MathUtils.clamp(mag / 0.5, 0.45, 1) : 1) : 0;
    const prevSpeed = this.speed;

    // 转向：步行时限制角速度避免原地陀螺滑步，急转先减速再踩步转身
    let turnErr = 0;
    if (target) {
      turnErr = wrap(Math.atan2(move.x, move.z) - this.yaw);
      const maxRate = this.air
        ? 4.0
        : this.speed < 2.0
          ? THREE.MathUtils.lerp(5.2, 6.2, this.speed / 2.0)
          : THREE.MathUtils.lerp(6.2, 7.2, THREE.MathUtils.smoothstep(this.speed, 2.0, 5.5));
      const want = THREE.MathUtils.clamp(turnErr * 8.5, -maxRate, maxRate);
      this.yawVel = damp(this.yawVel, want, 16, dt);
    } else this.yawVel = damp(this.yawVel, 0, 14, dt);
    if (this.override) this.yawVel = 0;
    this.yaw += this.yawVel * dt;

    // 加减速：真实人体起步加速度上限 ~8.5 m/s²，急停/180° 掉头自然制动
    let goal = target;
    if (target && Math.abs(turnErr) > 1.35 && this.speed > 0.5) goal *= 0.32;
    if (!this.air) {
      const maxAcc = goal > this.speed ? Math.min(8.5, Math.max(goal, 2.0) / 0.34) : Math.min(9.5, Math.max(this.speed, 2.0) / 0.28);
      const d = goal - this.speed;
      const want = THREE.MathUtils.clamp(d * 7.5, -maxAcc, maxAcc);
      this.speedVel = damp(this.speedVel, want, 18, dt);
      this.speed = Math.max(0, this.speed + this.speedVel * dt);
      if (!goal && this.speed < 0.04) { this.speed = 0; this.speedVel = 0; }
    } else if (target) this.speed = damp(this.speed, Math.max(target, 2), 3, dt);
    else this.speed *= Math.exp(-dt * 1.5);

    const ox = this.position.x, oz = this.position.z;
    const step = this.speed * dt;
    if (step > 0) this.moveBy(step, world);
    // 自动附着攀爬：正面走近可爬树干或陡峭岩壁时无缝切入攀爬（不被 slideAround 绕开）
    if (!this.swimming && !this.override && this.climbCooldown <= 0 && mag > 0.25 && world.climbTargetAt) {
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
      const ct = world.climbTargetAt(this.position.x, this.position.y, this.position.z, fx, fz);
      if (ct && (ct.kind === 'tree' || (ct.slope && ct.slope > 0.98))) {
        this.climbing = true;
        this.climbKind = ct.kind;
        this.climbTree = ct.tree || null;
        this.climbNx = ct.nx;
        this.climbNz = ct.nz;
        this.air = false; this.vy = 0; this.windup = 0;
        this.yaw = Math.atan2(-ct.nx, -ct.nz);
        this.onBranch = false;
      }
    }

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

    // 外海柔和水流：游得过远时轻轻推回小岛方向
    if (this.swimming && !this.isLakeWater) {
      const cx = 10, cz = -18;
      const dOut = Math.hypot(this.position.x - cx, this.position.z - cz);
      if (dOut > 52) {
        const push = Math.min(2.2, (dOut - 52) * 0.55) * dt;
        this.position.x -= ((this.position.x - cx) / dOut) * push;
        this.position.z -= ((this.position.z - cz) / dOut) * push;
        if (this.time - this.offshoreWarnT > 6) {
          this.offshoreWarnT = this.time;
          this.onOffshore?.();
        }
      }
    }
    let gy = world.getTerrainHeight(this.position.x, this.position.z);
    // 岩壁网格顶面：翻上崖顶后仍用 cliffTopAt 支撑，避免 getTerrainHeight 偏低导致坠崖
    if (world.cliffTopAt) {
      const probeY = Math.max(this.position.y, gy);
      const ct = world.cliffTopAt(this.position.x, probeY, this.position.z);
      if (ct > gy + 0.05 && this.position.y >= ct - 0.7) gy = Math.max(gy, ct);
    } else if (world.surfaceClimbHeight) {
      gy = Math.max(gy, world.surfaceClimbHeight(this.position.x, this.position.z));
    }
    const br = world.branchSurfaceAt ? world.branchSurfaceAt(this.position.x, this.position.y, this.position.z) : null;
    this.onBranch = !!br;
    if (br) gy = Math.max(gy, br.y);
    if (this.wading) gy = Math.max(gy, this.waterY - this.waterDepth);
    this.groundY = gy;

    if (this.swimming) {
      this.air = false; this.vy = 0; this.windup = 0; this.jumpBuffer = 0;
      const floatY = this.waterY - 1.06 + Math.sin(this.time * 2.5 + this.swimPhase) * 0.035;
      this.position.y = damp(this.position.y, Math.max(gy, floatY), 7, dt);
      this.swimPhase += dt * (1.8 + this.speed * 1.45);
      this.swimSplashT += dt;
      if (this.speed > 0.25 && this.swimSplashT > 0.44) {
        this.swimSplashT = 0;
        const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
        this.onWadeStep?.(this.position.x + fx * 0.25, this.position.z + fz * 0.25, this.waterY, this.waterDepth, fx, fz);
      }
      this.root.position.copy(this.position);
      this.root.rotation.set(0, this.yaw, 0);
      this.animate(dt, moved, prevSpeed, world);
      return;
    }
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
      const jDur = this.anim.clips.JumpStart.duration || 0.19;
      this.anim.time.JumpStart = Math.min(jDur, this.windup * 1.08);
      if (this.windup >= jDur / 1.08) { this.windup = 0; this.launch(world); }
    }
    if (!this.air && world.canAir && gy < this.position.y - 0.35) {
      this.air = true; this.vy = 0; this.airT = 0.15; this.coyote = 0.1; this.takeoff = this.position.y; this.windup = 0;
    }
    if (this.air) {
      this.airT += dt;
      this.coyote = Math.max(0, this.coyote - dt);
      this.vy -= GRAVITY * dt;
      this.position.y += this.vy * dt;
      if ((this.vy <= 0 || this.position.y < gy - 0.04) && this.position.y <= gy + 0.015) {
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
      if (Math.abs(gy - this.position.y) > 0.55) {
        this.position.y = gy;
      } else {
        const targetY = damp(this.position.y, gy, gy > this.position.y ? 14 : 13, dt);
        const maxDy = 1.65 * dt;
        this.position.y += THREE.MathUtils.clamp(targetY - this.position.y, -maxDy, maxDy);
      }
      this.position.y = Math.max(this.position.y, gy - 0.24);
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
    this.speed *= 0.55;
    if (this.speed < 0.15) this.speed = 0;
  }

  animate(dt, moved, prevSpeed, world) {
    const A = this.anim;
    // 动作层
    A.fade('JumpStart', this.windup ? 1 : 0, dt, this.windup ? 40 : 18);
    if (this.air) A.time.Airborne = Math.min(A.clips.Airborne.duration, this.airT * 1.05);
    A.fade('Airborne', this.air ? 1 : 0, dt, this.air ? 16 : 22);
    const landing = !this.air && this.landT < A.clips.Land.duration;
    if (landing) A.time.Land = this.landT;
    const landW = landing ? (1 - THREE.MathUtils.smoothstep(this.landT, 0.16, 0.34)) * (1 - 0.12 * THREE.MathUtils.smoothstep(this.speed, 2.0, 5.5)) : 0;
    A.layer.Land = landing && this.landT < 0.04 ? Math.max(A.layer.Land || 0, landW * 0.92) : damp(A.layer.Land || 0, landW, 34, dt);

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

    // 陡坡与台阶上动态收短步幅并计算有符号坡度
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const surfQ = world.surfaceAt || world.getTerrainHeight;
    const hF = surfQ(this.position.x + fx * 0.4, this.position.z + fz * 0.4);
    const hB = surfQ(this.position.x - fx * 0.4, this.position.z - fz * 0.4);
    const hM = surfQ(this.position.x, this.position.z);
    const signedSlope = THREE.MathUtils.clamp((hF - hB) / 0.8, -0.9, 0.9);
    const slope = Math.abs(signedSlope);
    const stairLike = (world.layerAt?.(this.position.x, this.position.z)?.tag === 'steps') ||
      Math.abs(hF - hM) > 0.09 && Math.abs(hM - hB) < 0.03 ||
      Math.abs(hB - hM) > 0.09 && Math.abs(hM - hF) < 0.03;
    this.slope = damp(this.slope || 0, Math.min(1, slope), 8, dt);
    this.slopeSigned = damp(this.slopeSigned || 0, signedSlope, 7, dt);
    this.onStair = damp(this.onStair || 0, stairLike ? 1 : 0, 10, dt);
    const slopeStride = THREE.MathUtils.lerp(1, 0.72, THREE.MathUtils.smoothstep(this.slope, 0.22, 0.55));
    const stairStride = THREE.MathUtils.lerp(1, 0.62, this.onStair);
    A.strideK = Math.min(slopeStride, stairStride);
    const isClimb = (this.climbing || this.mantleT > 0) && !this.override;
    const dist = (this.air || isClimb) ? 0 : moved;
    const animSpeed = (isClimb || (this.blocked && moved < 1e-4)) ? 0 : this.speed;
    const prev = A.update(dt, animSpeed, dist);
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
    const slopeLean = !this.air && this.speed > 0.2
      ? THREE.MathUtils.clamp(this.slopeSigned * 0.58, -0.16, 0.32)
      : 0;
    const accLean = THREE.MathUtils.clamp(acc * 0.016, -0.12, 0.10);
    this.lean = damp(this.lean, THREE.MathUtils.clamp(accLean + slopeLean, -0.16, 0.26), 7, dt);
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

    // BotW 风格四肢交替攀爬动作（基于静止中立姿态叠加，双臂前伸高举贴壁、双膝外展屈蹬岩面）
    if (isClimb) {
      const ph = this.climbPhase;
      const sA = Math.sin(ph), cA = Math.cos(ph);
      const reachL = 0.5 + 0.5 * sA, reachR = 0.5 - 0.5 * sA;
      // 躯干前倾贴近岩面/树干，抬头看上方抓点
      B.Hips.quaternion.premultiply(rigQuat([0.14, sA * 0.08, sA * 0.06], _q));
      B.Spine.quaternion.multiply(rigQuat([-0.08, -sA * 0.12, 0], _q));
      B.Head.quaternion.multiply(rigQuat([-0.46, 0, 0], _q));
      // 双臂高举贴壁交替抓握岩壁/树皮（微外展防穿入岩面）
      B.LeftUpperArm.quaternion.multiply(rigQuat([-1.62 - 0.56 * reachL, -0.22, 0.34 + 0.06 * cA], _q));
      B.LeftForearm.quaternion.multiply(rigQuat([-0.68 + 0.28 * reachL, 0, -0.20], _q));
      B.RightUpperArm.quaternion.multiply(rigQuat([-1.62 - 0.56 * reachR, 0.22, -0.34 - 0.06 * cA], _q));
      B.RightForearm.quaternion.multiply(rigQuat([-0.68 + 0.28 * reachR, 0, 0.20], _q));
      // 双腿交替屈膝外展蹬踏岩壁/树皮
      B.LeftUpLeg.quaternion.multiply(rigQuat([-0.72 - 0.52 * reachR, 0.12, 0.30], _q));
      B.LeftLeg.quaternion.multiply(rigQuat([1.02 + 0.36 * reachR, 0, 0], _q));
      B.RightUpLeg.quaternion.multiply(rigQuat([-0.72 - 0.52 * reachL, -0.12, -0.30], _q));
      B.RightLeg.quaternion.multiply(rigQuat([1.02 + 0.36 * reachL, 0, 0], _q));
    }

    // 淌水步态调整：随水深抬高膝盖、略微展开双臂保持平衡
    if (this.wading && !this.air && !this.override) {
      const wk = THREE.MathUtils.smoothstep(this.waterDepth, 0.10, 0.88);
      const ph = A.phase * Math.PI * 2;
      const moveK = THREE.MathUtils.clamp(this.gaitAmt, 0, 1);
      const liftL = Math.max(0, Math.sin(ph)) * wk * moveK;
      const liftR = Math.max(0, -Math.sin(ph)) * wk * moveK;
      B.LeftUpLeg.quaternion.multiply(rigQuat([-0.34 * liftL, 0, 0.06 * wk], _q));
      B.LeftLeg.quaternion.multiply(rigQuat([0.38 * liftL, 0, 0], _q));
      B.RightUpLeg.quaternion.multiply(rigQuat([-0.34 * liftR, 0, -0.06 * wk], _q));
      B.RightLeg.quaternion.multiply(rigQuat([0.38 * liftR, 0, 0], _q));
      // 水深及腰时双臂自然微抬离开水面
      const armLift = wk * (0.35 + 0.35 * moveK);
      B.LeftUpperArm.quaternion.multiply(rigQuat([-0.15 * armLift, 0, 0.42 * armLift], _q));
      B.RightUpperArm.quaternion.multiply(rigQuat([-0.15 * armLift, 0, -0.42 * armLift], _q));
      B.LeftForearm.quaternion.multiply(rigQuat([-0.25 * armLift, 0, 0], _q));
      B.RightForearm.quaternion.multiply(rigQuat([-0.25 * armLift, 0, 0], _q));
    }

    // 游泳动作：前倾俯泳划臂 + 交替打水；静止时直立踩水
    if (this.swimming && !this.override) {
      const spK = THREE.MathUtils.clamp(this.speed / 1.4, 0, 1);
      const ph = this.swimPhase;
      const bodyPitch = THREE.MathUtils.lerp(0.12, 0.68, spK);
      B.Hips.quaternion.premultiply(rigQuat([bodyPitch, 0, Math.sin(ph) * 0.12 * spK], _q));
      B.Spine.quaternion.multiply(rigQuat([0.12 * spK, Math.sin(ph) * 0.15 * spK, 0], _q));
      B.Head.quaternion.multiply(rigQuat([-bodyPitch * 0.82, 0, 0], _q));
      // 蛙泳/自由泳划臂
      const sL = Math.sin(ph), cL = Math.cos(ph);
      const sR = Math.sin(ph + (spK > 0.2 ? 0.0 : Math.PI)), cR = Math.cos(ph + (spK > 0.2 ? 0.0 : Math.PI));
      B.LeftUpperArm.quaternion.multiply(rigQuat([-1.35 * spK - 0.65 * cL, 0.55 * sL, 0.85 + 0.45 * sL], _q));
      B.RightUpperArm.quaternion.multiply(rigQuat([-1.35 * spK - 0.65 * cR, -0.55 * sR, -0.85 - 0.45 * sR], _q));
      B.LeftForearm.quaternion.multiply(rigQuat([-0.45 - 0.25 * Math.max(0, sL), 0, 0], _q));
      B.RightForearm.quaternion.multiply(rigQuat([-0.45 - 0.25 * Math.max(0, sR), 0, 0], _q));
      // 交替打水
      const kick = Math.sin(ph * 2.0);
      B.LeftUpLeg.quaternion.multiply(rigQuat([0.22 * spK + 0.28 * kick, 0, 0.08], _q));
      B.RightUpLeg.quaternion.multiply(rigQuat([0.22 * spK - 0.28 * kick, 0, -0.08], _q));
      B.LeftLeg.quaternion.multiply(rigQuat([0.32 + 0.22 * Math.max(0, -kick), 0, 0], _q));
      B.RightLeg.quaternion.multiply(rigQuat([0.32 + 0.22 * Math.max(0, kick), 0, 0], _q));
    }

    this.root.updateMatrixWorld(true);
    if (!this.air && !this.override && !this.swimming && !this.climbing && this.mantleT <= 0) this.footIK(dt, world);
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
      if (this.rightHandPose) this.rightHandPose(R);
      else R.setHand('Right', this.grip ? 'grip' : 'relax');
    } else {
      const run = THREE.MathUtils.clamp(this.jog, 0, 1) * (this.air ? 0.3 : 1);
      R.setHand('Left', 'relax', run, 'fist');
      R.setHand('Right', 'relax', run, 'fist');
    }
  }

  // 双脚地形 IK：3点脚掌采样（鞋跟/前掌/鞋尖）+ 台阶踢脚板回拉 + 摆动腿越阶抬高 + 平地支撑脚世界锁定（零每帧分配）
  footIK(dt, world, still = false) {
    const R = this.rig, B = R.bones, A = this.anim;
    const surf = world.surfaceAt || world.getTerrainHeight;
    const fg = footGeom();
    _m.copy(this.root.matrixWorld).invert();
    const invRoot = _q2.copy(this.root.quaternion).invert();
    const moving = A.w.Idle < 0.85 && !still && !this.gesture && !this.windup && this.landT > 0.28;
    const needLock = !still && !this.gesture && !this.windup && (
      this.speed < 2.2 || Math.abs(this.speedVel || 0) > 1.5 || Math.abs(this.yawVel || 0) > 1.2 || this.landT < 0.35
    );
    const fxRoot = Math.sin(this.yaw), fzRoot = Math.cos(this.yaw);
    let rough = 0;
    let maxLockW = 0;
    const sides = ['Left', 'Right'];

    for (let si = 0; si < 2; si++) {
      const S = sides[si];
      const f = this.feet[S];
      const F = B[S + 'Foot'];
      F.getWorldPosition(f.w);
      F.getWorldQuaternion(f.fq).premultiply(invRoot);
      f.l.copy(f.w).applyMatrix4(_m);
      const planted = moving ? A.stance(S) : true;

      // 计算脚掌世界朝向（用于 3 点采样：鞋跟、前掌、鞋尖）
      _fwdFoot.set(0, 0, 1).applyQuaternion(f.fq).applyQuaternion(this.root.quaternion);
      const fLen = Math.hypot(_fwdFoot.x, _fwdFoot.z) || 1;
      const dfx = _fwdFoot.x / fLen, dfz = _fwdFoot.z / fLen;

      const gAnk = surf(f.w.x, f.w.z);
      const gHeel = surf(f.w.x + dfx * fg.heelZ, f.w.z + dfz * fg.heelZ);
      const gBall = surf(f.w.x + dfx * fg.ballZ, f.w.z + dfz * fg.ballZ);
      const gToe = surf(f.w.x + dfx * (fg.toeZ ?? fg.ballZ * 1.55), f.w.z + dfz * (fg.toeZ ?? fg.ballZ * 1.55));

      let gBest = Math.max(gAnk, gHeel, gBall, gToe);
      let wantPull = 0;

      // 台阶踢脚板穿模防护：鞋尖触到比鞋跟高 4.5 cm 以上的台阶时
      const riserDiff = gToe - gHeel;
      if (riserDiff > 0.045 && riserDiff < 0.45) {
        if (gBall <= gHeel + 0.045) {
          // 脚主体还在下级台阶：把脚掌沿脚后跟方向回拉到下级踏面，绝不穿进踢脚板
          wantPull = -0.125;
          gBest = Math.max(gAnk, gHeel) + 0.012;
        } else {
          // 已踏上上级台阶：干净抬到上级踏面
          gBest = Math.max(gBall, gToe) + 0.015;
        }
      } else if (gHeel - gToe > 0.045 && gHeel - gToe < 0.45) {
        // 下楼梯时鞋跟贴在上一级台阶边缘：顺着踏面微往前放或落在最高支撑面
        if (gBall < gHeel - 0.045) {
          wantPull = 0.085;
          gBest = Math.max(gBall, gToe) + 0.012;
        }
      }
      if (this.onStair > 0.15) gBest += 0.012;

      // 摆动腿越阶抬高：防止摆动脚水平切过台阶踢脚板
      if (!planted) {
        const gAhead = surf(f.w.x + fxRoot * 0.16, f.w.z + fzRoot * 0.16);
        const gMid = surf(f.w.x + fxRoot * 0.08, f.w.z + fzRoot * 0.08);
        const stepTop = Math.max(gBest, gMid, gAhead);
        const clearY = stepTop - this.position.y + fg.ankleH + 0.04;
        if (f.l.y < clearY && stepTop - this.position.y > 0.03) {
          gBest = Math.max(gBest, stepTop + 0.04 - Math.max(0, f.l.y - fg.ankleH));
        }
      }

      const rel = gBest - this.position.y;
      const gRel = Math.abs(rel) > 0.55 ? 0 : THREE.MathUtils.clamp(rel, -0.35, 0.38);
      f.g = damp(f.g, gRel, planted ? 32 : 18, dt);
      f.pullBack = damp(f.pullBack || 0, wantPull, 22, dt);

      // 坡度法线采样
      const e = 0.06;
      const hx = surf(f.w.x + e, f.w.z) - surf(f.w.x - e, f.w.z);
      const hz = surf(f.w.x, f.w.z + e) - surf(f.w.x, f.w.z - e);
      _v2.set(-hx / (2 * e), 1, -hz / (2 * e));
      if (Math.abs(hx) > 0.08 || Math.abs(hz) > 0.08) _v2.set(0, 1, 0);
      _v2.normalize();
      const slopeDeg = Math.acos(THREE.MathUtils.clamp(_v2.y, -1, 1)) * THREE.MathUtils.RAD2DEG;
      _v2.applyQuaternion(invRoot);
      f.n.lerp(_v2, 1 - Math.exp(-dt * 12)).normalize();

      rough = Math.max(
        rough,
        THREE.MathUtils.smoothstep(Math.abs(gRel), 0.015, 0.055),
        THREE.MathUtils.smoothstep(Math.abs(f.pullBack), 0.01, 0.04),
        THREE.MathUtils.smoothstep(slopeDeg, 4, 10),
      );

      // 平地支撑脚世界锁定（消除起步/急停/180° 转身/落地滑步）
      if (planted && needLock && !this.override) {
        if (!f.wasPlanted || !f.lock) {
          f.lockPos.copy(f.w);
          f.lock = f.lockPos;
        }
        const err = Math.hypot(f.lockPos.x - f.w.x, f.lockPos.z - f.w.z);
        if (err > 0.24) {
          // 超出自然步幅后平滑释放并重新落脚
          f.lockPos.x = damp(f.lockPos.x, f.w.x, 14, dt);
          f.lockPos.z = damp(f.lockPos.z, f.w.z, 14, dt);
        }
        f.lockW = damp(f.lockW || 0, err < 0.26 ? 0.85 : 0, 22, dt);
      } else {
        f.lock = null;
        f.lockW = damp(f.lockW || 0, 0, 26, dt);
      }
      f.wasPlanted = planted;
      f.planted = planted;
      maxLockW = Math.max(maxLockW, f.lockW);
    }

    const wantW = Math.max(rough, maxLockW);
    this.ikW = damp(this.ikW || 0, wantW, wantW > (this.ikW || 0) ? 18 : 8, dt);
    if (this.ikW < 0.002 && wantW === 0) { this.ikW = 0; this.hipDrop = 0; return; }

    const W = this.ikW;
    const hips = B.Hips;
    _hq.copy(hips.quaternion);
    _hp.copy(hips.position);
    const L = legLen();
    let drop = Math.min(0, this.feet.Left.g + 0.008, this.feet.Right.g + 0.008);

    for (let si = 0; si < 2; si++) {
      const S = sides[si];
      const f = this.feet[S];
      _hip0.copy(B[S + 'UpLeg'].position).applyQuaternion(_hq).add(_hp);
      const orig = _hip0.distanceTo(f.l);
      _tgt.copy(f.l);
      _tgt.y += Math.sign(f.g) * Math.max(0, Math.abs(f.g) - 0.006);
      const reach = Math.max(orig, L * 0.995);
      const horiz = Math.hypot(_tgt.x - _hip0.x, _tgt.z - _hip0.z);
      const maxUp = Math.sqrt(Math.max(0, reach * reach - horiz * horiz));
      const need = _tgt.y + maxUp - _hip0.y;
      if (f.planted && need < drop) drop = Math.max(-0.36, need);
    }
    this.hipDrop = damp(this.hipDrop, drop * Math.max(rough, this.ikW * 0.4), 16, dt);
    _hqInv.copy(_hq).invert();

    for (let si = 0; si < 2; si++) {
      const S = sides[si];
      const f = this.feet[S];
      const T = B[S + 'UpLeg'], K = B[S + 'Leg'], F = B[S + 'Foot'];
      _q3.copy(_hq).multiply(T.quaternion);
      _q4.copy(_q3).multiply(K.quaternion);
      _hip0.copy(T.position).applyQuaternion(_hq).add(_hp);
      _knee0.copy(K.position).applyQuaternion(_q3).add(_hip0);
      _hip.copy(_hip0); _hip.y += this.hipDrop;
      const l1 = K.position.length(), l2 = F.position.length();
      _tgt.copy(f.l);
      // 地形高度补偿（陡坡/台阶死区极小以防陷脚）
      const dz = Math.sign(f.g) * Math.max(0, Math.abs(f.g) - 0.005);
      _tgt.y += dz * W;
      // 台阶踢脚板回拉（角色空间沿脚掌方向）
      if (Math.abs(f.pullBack) > 1e-4) {
        _v3.set(0, 0, 1).applyQuaternion(f.fq);
        const fl = Math.hypot(_v3.x, _v3.z) || 1;
        _tgt.x += (_v3.x / fl) * f.pullBack * W;
        _tgt.z += (_v3.z / fl) * f.pullBack * W;
      }
      // 平地支撑脚世界锁拉回
      if (f.lock && f.lockW > 0.01) {
        _v4.copy(f.lockPos).applyMatrix4(_m);
        _tgt.x = THREE.MathUtils.lerp(_tgt.x, _v4.x, f.lockW);
        _tgt.z = THREE.MathUtils.lerp(_tgt.z, _v4.z, f.lockW);
      }

      _to.copy(_tgt).sub(_hip);
      const d = THREE.MathUtils.clamp(_to.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.9995);
      _v2.copy(_to).normalize();
      const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
      _old.copy(f.l).sub(_hip0).normalize();
      _pole.copy(_knee0).sub(_hip0);
      _pole.addScaledVector(_old, -_pole.dot(_old));
      _v5.set(0, 0, 1).applyQuaternion(_q3);
      _v5.addScaledVector(_old, -_v5.dot(_old)).normalize();
      _pole.addScaledVector(_v5, 0.02);
      _pole.addScaledVector(_v2, -_pole.dot(_v2)).normalize();
      _mid.copy(_hip).addScaledVector(_v2, along).addScaledVector(_pole, h);
      _end.copy(_hip).addScaledVector(_v2, d);

      _v5.copy(_knee0).sub(_hip0).normalize();
      _v6.copy(_mid).sub(_hip).normalize();
      _n1.setFromUnitVectors(_v5, _v6).multiply(_q3);

      _v5.copy(f.l).sub(_knee0).normalize();
      _v6.copy(_end).sub(_mid).normalize();
      _n2.setFromUnitVectors(_v5, _v6).multiply(_q4);

      T.quaternion.copy(_hqInv).multiply(_n1);
      K.quaternion.copy(_n1).invert().multiply(_n2);
      _tilt.setFromUnitVectors(UP, f.n);
      const contact = f.planted ? 1 : 1 - THREE.MathUtils.smoothstep(f.l.y - fg.ankleH, 0.02, 0.12);
      _fqOut.identity().slerp(_tilt, contact * 0.85 * Math.max(rough, 0)).multiply(f.fq);
      F.quaternion.copy(_n2).invert().multiply(_fqOut);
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
    this.dragging = false;
    let drag = null;
    dom.addEventListener('pointerdown', (e) => {
      if (drag) return;
      const touch = e.pointerType === 'touch';
      // 触屏只在右半屏拖动旋转镜头，左半屏留给摇杆
      if (touch && e.clientX < innerWidth * 0.5) return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId, k: touch ? 1.2 : 1 };
      this.dragging = true;
      if (touch) { e.preventDefault(); try { dom.setPointerCapture(e.pointerId); } catch {} }
    });
    window.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id || this.blockDrag) return;
      this.yaw -= (e.clientX - drag.x) * 0.006 * drag.k;
      this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - drag.y) * 0.005 * drag.k, -0.1, 1.35);
      drag.x = e.clientX; drag.y = e.clientY;
    });
    const end = (e) => { if (drag && e.pointerId === drag.id) { drag = null; this.dragging = false; } };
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
      const need = Math.min(2.6, this.dist * 0.72);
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
  forward(out = new THREE.Vector3()) { return out.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }
}
