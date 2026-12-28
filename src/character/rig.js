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

export class Rig {
  constructor(gltf) {
    this.model = gltf.scene;
    this.model.scale.setScalar(SCALE.child.modelScale);
    this.bones = {};
    this.meshes = [];
    this.model.traverse((o) => {
      if (o.isBone) this.bones[o.name] = o;
      // Blender 重塑的摘帽发冠，蒙皮在 Head 上
      if (o.isSkinnedMesh && o.name === 'HairCrown') {
        this.crown = o; o.visible = false; o.castShadow = o.receiveShadow = true; o.frustumCulled = false;
        return;
      }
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
    // 被新发冠替换掉的外翻后脑发片
    const hide = new Set(this.crown?.userData.hide || []);
    for (let i = 0; i < idx.length; i += 3) {
      let x = 0, y = 0, z = 0;
      for (let k = 0; k < 3; k++) { const v = idx[i + k]; x += p.getX(v); y += p.getY(v); z += p.getZ(v); }
      if (isHat(x / 3, y / 3, z / 3)) hat.push(idx[i], idx[i + 1], idx[i + 2]);
      else if (!hide.has(i / 3)) body.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    this.fullIndex = g.index;
    this.hatlessIndex = new THREE.BufferAttribute(new idx.constructor(body), 1);
    this.hatTris = hat;
    this.bodyVerts = new Set(body);
  }

  setHat(on) {
    this.body.geometry.setIndex(on ? this.fullIndex : this.hatlessIndex);
    if (this.crown) this.crown.visible = !on;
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
      this.crown.skeleton.update();
      for (let i = 0; i < p.count; i += 23) {
        const v = new THREE.Vector3();
        this.crown.getVertexPosition(i, v);
        this.crown.localToWorld(v);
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

// 静止骨架（米，角色空间：+X 为左手侧，+Y 向上，+Z 朝前）
// 旋转约定（Rig.rot 在角色空间施加）：
//   +X：向下的肢体向后摆（屈膝），向上的躯干前倾，脚尖下压（跖屈）
//   -X：大腿/上臂前摆，屈肘，脚尖上勾（背屈）
//   +Y：朝左转；+Z：左侧抬起、躯干向右倾
export const RIG_REST = (() => {
  const s = SCALE.child.modelScale;
  const t = {
    Pelvis: [0, 0.305, -0.01], Spine: [0, 0.39, -0.008], Chest: [0, 0.485, -0.005], Neck: [0, 0.6, -0.005], Head: [0, 0.652, 0],
    UpperArmL: [0.095, 0.56, -0.01], ForearmL: [0.138, 0.455, -0.016], HandL: [0.16, 0.36, -0.006],
    ThighL: [0.062, 0.305, -0.012], ShinL: [0.065, 0.185, -0.022], FootL: [0.07, 0.072, -0.024],
  };
  const o = {};
  for (const [k, v] of Object.entries(t)) {
    o[k] = new THREE.Vector3(...v).multiplyScalar(s);
    if (k.endsWith('L')) o[k.slice(0, -1) + 'R'] = new THREE.Vector3(-v[0], v[1], v[2]).multiplyScalar(s);
  }
  return o;
})();

export const rigQuat = (e) => new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2], 'YXZ'));
export const rigEuler = (q) => { const e = new THREE.Euler().setFromQuaternion(q, 'YXZ'); return [e.x, e.y, e.z]; };

function limbFrame(dir, side) {
  const y = dir.clone().normalize();
  const x = side.clone().addScaledVector(y, -side.dot(y)).normalize();
  const z = new THREE.Vector3().crossVectors(x, y);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

// 两段式 IK：返回上段与下段在角色空间的累计旋转，关节朝 pole 方向弯折
export function solveLimb(a, b, c, root, target, pole, restBend) {
  const l1 = a.distanceTo(b), l2 = b.distanceTo(c);
  const to = target.clone().sub(root);
  const d = THREE.MathUtils.clamp(to.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.999);
  const n = to.normalize();
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  const p = pole.clone().addScaledVector(n, -pole.dot(n)).normalize();
  const mid = root.clone().addScaledVector(n, along).addScaledVector(p, h);
  const end = root.clone().addScaledVector(n, d);
  const hinge = new THREE.Vector3().crossVectors(n, p).normalize();
  const r1 = b.clone().sub(a).normalize(), r2 = c.clone().sub(b).normalize();
  const restHinge = new THREE.Vector3().crossVectors(r1, restBend).normalize();
  const q1 = limbFrame(mid.clone().sub(root), hinge).multiply(limbFrame(r1, restHinge).invert());
  const q2 = limbFrame(end.clone().sub(mid), hinge).multiply(limbFrame(r2, restHinge).invert());
  return { q1, q2, mid, end };
}
