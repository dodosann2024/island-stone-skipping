import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { loadModel, loadTexture } from '../world/assets.js';
import { Rig, blendPose, BRIM } from './rig.js';
import { gaitPose, idlePose } from './gait.js';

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
    const target = move.lengthSq() > 0 ? (run ? 1.9 : 1.0) : 0;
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
      for (const [nx, nz] of [[x + fx * step, z + fz * step], [x + fx * step, z], [x, z + fz * step]]) {
        if ((nx !== x || nz !== z) && world.canWalk(x, z, nx, nz)) {
          moved = Math.hypot(nx - x, nz - z);
          this.position.x = nx; this.position.z = nz;
          break;
        }
      }
      this.jog += ((run ? 1 : 0) - this.jog) * Math.min(1, dt * 5);
      this.stride = 0.42 + this.jog * 0.18;
      const prev = this.phase;
      this.phase = (this.phase + moved / this.stride) % 1;
      if ((prev < 0.5 && this.phase >= 0.5) || this.phase < prev) this.onStep?.();
    }
    const gy = world.getTerrainHeight(this.position.x, this.position.z);
    this.position.y += (gy - this.position.y) * Math.min(1, dt * 18);
    if (Math.abs(gy - this.position.y) > 0.5) this.position.y = gy;
    this.root.position.copy(this.position);
    this.root.rotation.set(0, this.yaw, 0);

    this.gaitAmt += ((this.speed > 0.05 ? Math.min(1, this.speed / 0.8) : 0) - this.gaitAmt) * Math.min(1, dt * 10);
    let pose = idlePose(this.time);
    if (this.gaitAmt > 0.01) {
      // 左右脚分别贴合坡面
      const sx = Math.cos(this.yaw) * 0.08, sz = -Math.sin(this.yaw) * 0.08;
      const rel = (k) => THREE.MathUtils.clamp(world.getTerrainHeight(this.position.x + sx * k, this.position.z + sz * k) - this.position.y, -0.05, 0.05);
      pose = blendPose(pose, gaitPose(this.phase, this.stride || 0.42, this.gaitAmt, this.jog, { L: rel(1), R: rel(-1) }), Math.min(1, this.gaitAmt * 2));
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
    dom.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
    window.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id || this.blockDrag) return;
      this.yaw -= (e.clientX - drag.x) * 0.006;
      this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - drag.y) * 0.005, -0.1, 1.35);
      drag.x = e.clientX; drag.y = e.clientY;
    });
    window.addEventListener('pointerup', () => { drag = null; });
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
    const cp = Math.cos(this.pitch);
    const pos = new THREE.Vector3(Math.sin(this.yaw) * cp, Math.sin(this.pitch), Math.cos(this.yaw) * cp).multiplyScalar(this.dist).add(this.target);
    if (this.clamp) this.clamp(pos);
    this.camera.position.copy(pos);
    this.camera.lookAt(this.target);
  }
  forward() { return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }
}
