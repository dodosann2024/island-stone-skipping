import * as THREE from 'three';

// 标准人形骨架：所有骨骼的静止旋转为单位四元数，局部轴与角色空间一致
export const SKELETON = [
  ['Root', null, 0, 0, 0],
  ['Hips', 'Root', 0, 0.76, 0],
  ['Spine', 'Hips', 0, 0.84, 0],
  ['Spine1', 'Spine', 0, 0.93, 0],
  ['Chest', 'Spine1', 0, 1.02, 0],
  ['Neck', 'Chest', 0, 1.135, -0.005],
  ['Head', 'Neck', 0, 1.205, 0.0],
];
{
  const A = 14 * Math.PI / 180;
  for (const [S, s] of [['Left', 1], ['Right', -1]]) {
    const dx = s * Math.sin(A), dy = -Math.cos(A);
    const ua = [s * 0.148, 1.095, -0.008];
    const fa = [ua[0] + dx * 0.245, ua[1] + dy * 0.245, ua[2] - 0.012];
    const ha = [fa[0] + dx * 0.215, fa[1] + dy * 0.215, fa[2] + 0.03];
    SKELETON.push(
      [S + 'Shoulder', 'Chest', s * 0.035, 1.105, -0.005],
      [S + 'UpperArm', S + 'Shoulder', ...ua],
      [S + 'Forearm', S + 'UpperArm', ...fa],
      [S + 'Hand', S + 'Forearm', ...ha],
      [S + 'UpLeg', 'Hips', s * 0.082, 0.745, 0],
      [S + 'Leg', S + 'UpLeg', s * 0.082, 0.405, 0.012],
      [S + 'Foot', S + 'Leg', s * 0.082, 0.078, -0.012],
      [S + 'ToeBase', S + 'Foot', s * 0.082, 0.026, 0.095],
    );
  }
}
export const BONES = SKELETON.map((b) => b[0]);
export const PARENT = Object.fromEntries(SKELETON.map((b) => [b[0], b[1]]));

// 旧姿态命名的别名，供家具与投掷沿用
export const ALIAS = { Pelvis: 'Hips' };
for (const [s, S] of [['L', 'Left'], ['R', 'Right']]) {
  Object.assign(ALIAS, { ['UpperArm' + s]: S + 'UpperArm', ['Forearm' + s]: S + 'Forearm', ['Hand' + s]: S + 'Hand',
    ['Thigh' + s]: S + 'UpLeg', ['Shin' + s]: S + 'Leg', ['Foot' + s]: S + 'Foot', ['Toe' + s]: S + 'ToeBase' });
}
const LEGACY = Object.fromEntries(Object.entries(ALIAS).map(([a, b]) => [b, a]));
LEGACY.Spine1 = 'Spine'; LEGACY.LeftShoulder = 'Chest'; LEGACY.RightShoulder = 'Chest';
LEGACY.LeftToeBase = 'FootL'; LEGACY.RightToeBase = 'FootR';
export const canon = (n) => ALIAS[n] || n;
export const legacyName = (n) => LEGACY[n] || n;

// 旋转约定（角色空间，+X 为左手侧，+Y 向上，+Z 朝前）：
//   +X：向下的肢体向后摆（屈膝），向上的躯干前倾，脚尖下压
//   -X：大腿/上臂前摆，屈肘，脚尖上勾
//   +Y：朝左转；+Z：左侧抬起、躯干向右倾
export const RIG_REST = {};
for (const [n, , x, y, z] of SKELETON) RIG_REST[n] = new THREE.Vector3(x, y, z);
for (const [a, b] of Object.entries(ALIAS)) RIG_REST[a] = RIG_REST[b];

export const rigQuat = (e, out = new THREE.Quaternion()) => {
  out.setFromEuler(_e.set(e[0] || 0, e[1] || 0, e[2] || 0, 'YXZ'));
  if (e[3]) out.multiply(_r.setFromAxisAngle(_up, e[3]));
  return out;
};
export const rigEuler = (q) => { const e = new THREE.Euler().setFromQuaternion(q, 'YXZ'); return [e.x, e.y, e.z]; };
const _q = new THREE.Quaternion(), _r = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0), _e = new THREE.Euler();

export class Rig {
  constructor(gltf) {
    this.model = gltf.scene;
    this.bones = {};
    this.meshes = [];
    this.parts = {};
    this.model.traverse((o) => {
      if (o.isBone) this.bones[o.name] = o;
      if (o.isSkinnedMesh) {
        this.meshes.push(o); this.parts[o.name] = o;
        o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
      }
    });
    for (const n of BONES) if (!this.bones[n]) throw new Error('缺少骨骼 ' + n);
    for (const [a, b] of Object.entries(ALIAS)) this.bones[a] = this.bones[b];
    this.body = this.parts.Body;
    this.rest = {};
    for (const n of BONES) this.rest[n] = { p: this.bones[n].position.clone() };
    this.parts.BareFeet.visible = false;
    this.buildSamples();
  }

  setHat(on) { this.parts.Hat.visible = on; }
  setBarefoot(on) { this.parts.Sandals.visible = !on; this.parts.BareFeet.visible = on; }

  buildSamples() {
    this.samples = [];
    for (const m of this.meshes) {
      const g = m.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
      const stride = Math.max(1, Math.floor(g.attributes.position.count / (m === this.body ? 2200 : 300)));
      for (let i = 0; i < g.attributes.position.count; i += stride) {
        let best = 0, bw = -1;
        for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
        this.samples.push({ m, i, bone: legacyName(m.skeleton.bones[best].name) });
      }
    }
  }

  points(filter = null, hatOn = true) {
    this.model.updateMatrixWorld(true);
    for (const m of this.meshes) m.skeleton.update();
    const out = [];
    for (const s of this.samples) {
      if (s.m === this.parts.Hat ? !hatOn : !s.m.visible) continue;
      if (filter && !filter(s.bone)) continue;
      const v = new THREE.Vector3();
      s.m.getVertexPosition(s.i, v);
      s.m.localToWorld(v);
      v.bone = s.bone;
      out.push(v);
    }
    return out;
  }

  reset() {
    for (const n of BONES) { const b = this.bones[n]; b.quaternion.identity(); b.position.copy(this.rest[n].p); }
  }

  rot(n, x = 0, y = 0, z = 0, roll = 0) {
    if (!x && !y && !z && !roll) return;
    this.bones[canon(n)].quaternion.multiply(rigQuat([x, y, z, roll], _q));
  }

  pelvisOffset(x, y, z) { this.bones.Hips.position.copy(this.rest.Hips.p).add(_v.set(x, y, z)); }

  applyPose(pose) {
    this.reset();
    if (!pose) return;
    for (const [n, r] of Object.entries(pose)) {
      if (n === 'offset') this.pelvisOffset(...r);
      else if (this.bones[n]) this.rot(n, r[0], r[1], r[2], r[3] || 0);
    }
  }

  // 读回当前骨骼姿态（旧命名）
  readPose() {
    const p = {};
    for (const n of BONES) {
      if (n === 'Root') continue;
      const q = this.bones[n].quaternion;
      if (Math.abs(q.w) > 0.999999) continue;
      const key = ALIAS_OF[n] || n;
      p[key] = rigEuler(q);
    }
    const h = this.bones.Hips.position, r = this.rest.Hips.p;
    p.offset = [h.x - r.x, h.y - r.y, h.z - r.z];
    return p;
  }

  bonePos(n, out = new THREE.Vector3()) { return this.bones[n].getWorldPosition(out); }
}
const _v = new THREE.Vector3();
const ALIAS_OF = Object.fromEntries(Object.entries(ALIAS).map(([a, b]) => [b, a]));

export function blendPose(a, b, t) {
  const out = {};
  const na = norm(a), nb = norm(b);
  for (const k of new Set([...Object.keys(na), ...Object.keys(nb)])) {
    const p = na[k] || [0, 0, 0], q = nb[k] || [0, 0, 0];
    out[k] = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
    if (p[3] || q[3]) out[k][3] = (p[3] || 0) + ((q[3] || 0) - (p[3] || 0)) * t;
  }
  return out;
}
function norm(p) {
  let o = p;
  for (const k in p) {
    const a = ALIAS_OF[k];
    if (a) { if (o === p) o = { ...p }; o[a] = o[k]; delete o[k]; }
  }
  return o;
}

// 左右镜像写法：x 前后，y 扭转，z 外展（正值为向外）
export function sym(pose, part, x = 0, y = 0, z = 0) {
  pose[part + 'L'] = [x, y, z];
  pose[part + 'R'] = [x, -y, -z];
  return pose;
}

function limbFrame(dir, side) {
  const y = dir.clone().normalize();
  const x = side.clone().addScaledVector(y, -side.dot(y));
  if (x.lengthSq() < 1e-10) x.set(1, 0, 0).addScaledVector(y, -y.x);
  x.normalize();
  const z = new THREE.Vector3().crossVectors(x, y);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

// 两段式 IK：返回上段与下段在角色空间的累计旋转，关节朝 pole 方向弯折
export function solveLimb(a, b, c, root, target, pole, restBend) {
  const l1 = a.distanceTo(b), l2 = b.distanceTo(c);
  const to = target.clone().sub(root);
  const d = THREE.MathUtils.clamp(to.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998);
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
