import * as THREE from 'three';
import { SCALE } from '../config/scale.js';

export const BONES = ['Root', 'Pelvis', 'Spine', 'Chest', 'Neck', 'Head',
  'UpperArmL', 'ForearmL', 'HandL', 'UpperArmR', 'ForearmR', 'HandR',
  'ThighL', 'ShinL', 'FootL', 'ThighR', 'ShinR', 'FootR'];

const _q = new THREE.Quaternion(), _r = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0), _e = new THREE.Euler(), _v = new THREE.Vector3();

// 帽檐下沿平面（模型空间）：y = 0.3136 z + 0.791
export const BRIM = { slope: 0.3136, offset: 0.791, cut: -0.008 };
function isHat(x, y, z) {
  return y > BRIM.slope * z + BRIM.offset + BRIM.cut || (y > 0.72 && Math.hypot(x, z) > 0.165);
}

// 摘帽后补全头顶的发冠
export function createHairCrown() {
  const g = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const a = Math.atan2(z, x);
    const lock = 1 + 0.018 * Math.sin(a * 14) * (1 - Math.max(y, 0));
    const px = x * 0.142 * lock, pz = z * 0.136 * lock + 0.01;
    const base = BRIM.slope * pz + BRIM.offset + BRIM.cut - 0.004;
    p.setXYZ(i, px, base + y * 0.085, pz);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x5a3418, roughness: 0.85 }));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

export class Rig {
  constructor(gltf) {
    this.model = gltf.scene;
    this.model.scale.setScalar(SCALE.child.modelScale);
    this.bones = {};
    this.meshes = [];
    this.model.traverse((o) => {
      if (o.isBone) this.bones[o.name] = o;
      if (o.isSkinnedMesh) { this.meshes.push(o); o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; }
    });
    for (const n of BONES) if (!this.bones[n]) throw new Error('缺少骨骼 ' + n);
    this.body = this.meshes.reduce((a, b) => (a.geometry.attributes.position.count > b.geometry.attributes.position.count ? a : b));
    this.model.updateMatrixWorld(true);
    const inv = this.model.getWorldQuaternion(new THREE.Quaternion()).invert();
    this.rest = {};
    for (const n of BONES) {
      const b = this.bones[n];
      const w = b.getWorldQuaternion(new THREE.Quaternion()).premultiply(inv);
      this.rest[n] = { q: b.quaternion.clone(), p: b.position.clone(), s: b.scale.clone(), w, wi: w.clone().invert() };
    }
    this.restPos = {};
    for (const n of BONES) this.restPos[n] = this.bones[n].getWorldPosition(new THREE.Vector3());
    this.clips = Object.fromEntries(gltf.animations.map((c) => [c.name, c]));
    this.splitHat();
    this.buildSamples();
  }

  splitHat() {
    const g = this.body.geometry, p = g.attributes.position, idx = g.index.array;
    const hat = [], body = [];
    for (let i = 0; i < idx.length; i += 3) {
      let x = 0, y = 0, z = 0;
      for (let k = 0; k < 3; k++) { const v = idx[i + k]; x += p.getX(v); y += p.getY(v); z += p.getZ(v); }
      (isHat(x / 3, y / 3, z / 3) ? hat : body).push(idx[i], idx[i + 1], idx[i + 2]);
    }
    this.fullIndex = g.index;
    this.hatlessIndex = new THREE.BufferAttribute(new idx.constructor(body), 1);
    this.hatTris = hat;
    this.bodyVerts = new Set(body);
  }

  setHat(on) {
    this.body.geometry.setIndex(on ? this.fullIndex : this.hatlessIndex);
    if (!this.crown) {
      this.crown = createHairCrown();
      // 发冠在模型空间建模，换算到头骨局部空间
      this.reset();
      this.model.updateMatrixWorld(true);
      const head = this.bones.Head;
      const rel = new THREE.Matrix4().copy(head.matrixWorld).invert().multiply(this.model.matrixWorld);
      this.crown.geometry.applyMatrix4(rel);
      head.add(this.crown);
    }
    this.crown.visible = !on;
  }

  // 每个骨骼主导的采样顶点，用于接触解算
  buildSamples() {
    this.samples = [];
    for (const m of this.meshes) {
      const g = m.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
      const stride = Math.max(1, Math.floor(g.attributes.position.count / 2500));
      for (let i = 0; i < g.attributes.position.count; i += stride) {
        let best = 0, bw = -1;
        for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
        const hat = m === this.body && !this.bodyVerts.has(i);
        this.samples.push({ m, i, bone: m.skeleton.bones[best].name, hat });
      }
    }
  }

  // 世界坐标下的蒙皮采样点
  points(filter = null, hatOn = true) {
    this.model.updateMatrixWorld(true);
    for (const m of this.meshes) m.skeleton.update();
    const out = [];
    for (const s of this.samples) {
      if (s.hat && !hatOn) continue;
      if (filter && !filter(s.bone)) continue;
      const v = new THREE.Vector3();
      s.m.getVertexPosition(s.i, v);
      s.m.localToWorld(v);
      v.bone = s.bone;
      out.push(v);
    }
    if (!hatOn && this.crown && (!filter || filter('Head'))) {
      const p = this.crown.geometry.attributes.position;
      for (let i = 0; i < p.count; i += 7) {
        const v = new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(this.crown.matrixWorld);
        v.bone = 'Head';
        out.push(v);
      }
    }
    return out;
  }

  reset() {
    for (const n of BONES) {
      const b = this.bones[n], r = this.rest[n];
      b.quaternion.copy(r.q); b.position.copy(r.p); b.scale.copy(r.s);
    }
  }

  // 在角色坐标系下旋转骨骼（不改变骨骼长度）
  rot(n, x = 0, y = 0, z = 0, roll = 0) {
    if (!x && !y && !z && !roll) return;
    const r = this.rest[n];
    _q.setFromEuler(_e.set(x, y, z, 'YXZ'));
    if (roll) _q.multiply(_r.setFromAxisAngle(_up, roll));
    const d = r.wi.clone().multiply(_q).multiply(r.w);
    this.bones[n].quaternion.multiply(d);
  }

  // 骨盆整体位移（米），仅根部平移
  pelvisOffset(x, y, z) {
    const s = SCALE.child.modelScale;
    this.bones.Pelvis.position.copy(this.rest.Pelvis.p).add(_v.set(x / s, y / s, z / s));
  }

  applyPose(pose) {
    this.reset();
    if (!pose) return;
    for (const [n, r] of Object.entries(pose)) {
      if (n === 'offset') this.pelvisOffset(...r);
      else this.rot(n, r[0], r[1], r[2], r[3] || 0);
    }
  }

  bonePos(n, out = new THREE.Vector3()) { return this.bones[n].getWorldPosition(out); }
}

export function blendPose(a, b, t) {
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const p = a[k] || [0, 0, 0], q = b[k] || [0, 0, 0];
    out[k] = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
    if (p[3] || q[3]) out[k][3] = (p[3] || 0) + ((q[3] || 0) - (p[3] || 0)) * t;
  }
  return out;
}

// 左右镜像写法：x 前后，y 扭转，z 外展（正值为向外）
export function sym(pose, part, x = 0, y = 0, z = 0) {
  pose[part + 'L'] = [x, y, z];
  pose[part + 'R'] = [x, -y, -z];
  return pose;
}
