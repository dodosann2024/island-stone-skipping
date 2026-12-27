import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { loadModel, loadTexture } from '../world/assets.js';
import { Rig, blendPose, BRIM } from './rig.js';
import { gaitPose, aliveIdle, standOnSlope } from './gait.js';

function tuneMaterial(m) {
  m.metalness = 0;
  m.metalnessMap = null;
  m.roughness = 0.9;
  if (m.normalScale) m.normalScale.set(0.6, 0.6);
  return m;
}

export class CharacterController {
  static async create(scene) {
    const [shod, bare, sandals, sleepMap, sleepNormal, sleepRM] = await Promise.all([
      loadModel('straw_hat_boy_rigged'), loadModel('character_barefoot_welded'), loadModel('sandals_pair_opt'),
      loadTexture('straw_hat_boy_sleeping_basecolor.png'),
      loadTexture('straw_hat_boy_sleeping_normal.png', false),
      loadTexture('straw_hat_boy_sleeping_rm.png', false),
    ]);
    return new CharacterController(scene, { shod, bare, sandals, sleepMap, sleepNormal, sleepRM });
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
      for (const m of r.meshes) tuneMaterial(m.material);
      this.pivot.add(r.model);
    }
    this.rig = this.shod;
    this.bare.model.visible = false;

    // 独立的闭眼材质
    this.awakeMaterial = this.bare.body.material;
    this.sleepMaterial = this.awakeMaterial.clone();
    this.sleepMaterial.name = 'sleepMaterial';
    this.sleepMaterial.map = a.sleepMap;
    this.sleepMaterial.normalMap = a.sleepNormal;
    this.sleepMaterial.roughnessMap = a.sleepRM;
    this.sleepMaterial.needsUpdate = true;


    this.hatProp = this.makeHatProp();
    scene.add(this.hatProp);

    this.sandals = a.sandals.scene;
    const sb = new THREE.Box3().setFromObject(this.sandals);
    const len = sb.max.z - sb.min.z;
    this.sandals.scale.setScalar(0.19 / len);
    this.sandals.traverse((o) => { if (o.isMesh) { tuneMaterial(o.material); o.castShadow = o.receiveShadow = true; } });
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
    const m = this.shod.body.material.clone();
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
    this.root.position.copy(this.position);
    this.root.rotation.set(0, yaw, 0);
    this.pivot.position.set(0, 0, 0);
    this.pivot.rotation.set(0, 0, 0);
    this.root.updateMatrixWorld(true);
  }

  // 移动：input 为世界空间方向
  update(dt, move, world, run) {
    this.time += dt;
    if (this.locked) return;
    const mag = Math.min(1, move.length());
    const target = mag > 0.05 ? (run ? 1.9 : 1.0 * Math.max(0.45, mag)) : 0;
    this.speed += (target - this.speed) * Math.min(1, dt * 8);
    if (this.speed < 0.02 && !target) this.speed = 0;
    if (target) {
      const want = Math.atan2(move.x, move.z);
      let d = want - this.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * Math.min(1, dt * 10);
    }
    const step = this.speed * dt;
    if (step > 0) {
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
      const { x, z } = this.position;
      let moved = 0;
      // 被挡住时沿障碍滑动
      for (const a of [0, 0.5, -0.5, 1.0, -1.0, 1.35, -1.35]) {
        const s = step * Math.cos(a * 0.6), dx = Math.sin(this.yaw + a), dz = Math.cos(this.yaw + a);
        const nx = x + dx * s, nz = z + dz * s;
        if (world.canWalk(x, z, nx, nz)) {
          moved = s;
          this.position.x = nx; this.position.z = nz;
          break;
        }
      }
      this.blocked = moved === 0;
      if (this.blocked) this.speed *= 0.8;
      this.jog += ((run ? 1 : 0) - this.jog) * Math.min(1, dt * 5);
      this.stride = 0.42 + this.jog * 0.18;
      const prev = this.phase;
      this.phase = (this.phase + moved / this.stride) % 1;
      if ((prev < 0.5 && this.phase >= 0.5) || this.phase < prev) this.onStep?.(this.phase < prev ? 'L' : 'R');
    }
    let gy = world.getTerrainHeight(this.position.x, this.position.z);
    // 停下时落到脚下真实台阶面，避免悬空或陷进石阶
    if (world.surfaceAt) {
      const sy = world.surfaceAt(this.position.x, this.position.z);
      if (Math.abs(sy - gy) < 0.3) gy += (sy - gy) * (1 - THREE.MathUtils.smoothstep(this.speed, 0.1, 0.6));
    }
    this.position.y += (gy - this.position.y) * Math.min(1, dt * 18);
    if (Math.abs(gy - this.position.y) > 0.5) this.position.y = gy;
    this.root.position.copy(this.position);
    this.root.rotation.set(0, this.yaw, 0);

    this.gaitAmt += ((this.speed > 0.05 ? Math.min(1, this.speed / 0.8) : 0) - this.gaitAmt) * Math.min(1, dt * 10);
    // 左右脚按各自落点贴合坡面与台阶
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const surf = world.surfaceAt || world.getTerrainHeight;
    const rel = (side, d) => {
      const k = side === 'L' ? 0.07 : -0.07;
      const h = surf(this.position.x + fx * d + fz * k, this.position.z + fz * d - fx * k);
      return THREE.MathUtils.clamp(h - this.position.y, -0.1, 0.1);
    };
    // 站定片刻后才开始好奇张望
    this.idleT = this.speed > 0.05 || this.override ? 0 : (this.idleT || 0) + dt;
    this.lookAmt = (this.lookAmt || 0) + ((this.idleT > 1.2 ? 1 : 0) - (this.lookAmt || 0)) * Math.min(1, dt * 3);
    let pose = standOnSlope(aliveIdle(this.time, this.lookAmt), rel('L', 0), rel('R', 0));
    if (this.gaitAmt > 0.01) {
      pose = blendPose(pose, gaitPose(this.phase, this.stride || 0.42, this.gaitAmt, this.jog, rel), Math.min(1, this.gaitAmt * 2));
    }
    if (this.override) pose = this.override(pose, dt) || pose;
    this.setPose(pose);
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
