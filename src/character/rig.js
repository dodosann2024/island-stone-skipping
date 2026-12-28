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

// ---------------- Tripo / Mixamo 骨架 → 角色空间标准骨架 ----------------
// Mixamo 骨骼局部轴不与角色空间对齐（Hips 静止旋转为绕 Y 轴 -90°，骨骼 Y 轴沿骨长方向）。
// 这里按绑定时的关节世界位置重建一套静止旋转为单位四元数、局部轴与角色空间一致的骨架，
// 并用新的逆绑定矩阵重新绑定蒙皮，使原有的角色空间动画、姿态与 IK 数学保持成立。
export const MIXAMO_MAP = {
  mixamorigHips: 'Hips', mixamorigSpine: 'Spine', mixamorigSpine1: 'Spine1', mixamorigSpine2: 'Chest',
  mixamorigNeck: 'Neck', mixamorigHead: 'Head', mixamorigHeadTop_End: 'HeadTop',
};
for (const S of ['Left', 'Right']) {
  Object.assign(MIXAMO_MAP, {
    ['mixamorig' + S + 'Shoulder']: S + 'Shoulder', ['mixamorig' + S + 'Arm']: S + 'UpperArm',
    ['mixamorig' + S + 'ForeArm']: S + 'Forearm', ['mixamorig' + S + 'Hand']: S + 'Hand',
    ['mixamorig' + S + 'UpLeg']: S + 'UpLeg', ['mixamorig' + S + 'Leg']: S + 'Leg',
    ['mixamorig' + S + 'Foot']: S + 'Foot', ['mixamorig' + S + 'ToeBase']: S + 'ToeBase', ['mixamorig' + S + 'Toe_End']: S + 'ToeEnd',
  });
  for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']) for (let k = 1; k <= 4; k++) MIXAMO_MAP[`mixamorig${S}Hand${f}${k}`] = `${S}Hand${f}${k}`;
}
export const TARGET_HEIGHT = 1.52;
// 脚掌几何（相对踝关节），绑定时按网格实测更新
export const FOOT = { ankleH: RIG_REST.LeftFoot.y, heelZ: -0.062, ballZ: 0.11, toeZ: 0.185 };
export function setFootGeometry(ankleH, heelZ, ballZ, toeZ = ballZ * 1.55) { FOOT.ankleH = ankleH; FOOT.heelZ = heelZ; FOOT.ballZ = ballZ; FOOT.toeZ = toeZ; }
// 手指自然弯曲轴（角色空间），由绑定时手掌朝向计算
export const FINGER_CURL = { Left: null, Right: null };
export const FINGERS = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];
export let REST_ARM_OUT = 14 * Math.PI / 180;

function retargetMixamo(rig) {
  const model = rig.model;
  model.updateMatrixWorld(true);
  const mesh = rig.meshes[0];
  const old = mesh.skeleton;
  // 统一缩放到目标身高（缩放模型根节点，避免改写量化顶点属性），脚底落在 y = 0
  const bb = { min: { y: 0 } };
  const headTop = old.bones.find((b) => /HeadTop_End$/.test(b.name));
  const rawH = headTop ? headTop.getWorldPosition(new THREE.Vector3()).y : 0.965;
  const k = TARGET_HEIGHT / (rawH + 0.033); // 头顶骨骼之上还有头发
  rig.rawH = rawH;
  rig.scale = k;
  // 网格节点保持原变换：量化顶点的反量化包含在原逆绑定矩阵中，统一在新逆绑定矩阵里处理
  model.updateMatrixWorld(true);

  const root = new THREE.Bone();
  root.name = 'Root';
  const oldToNew = new Map();
  const worldOf = new Map();
  for (const ob of old.bones) {
    const nb = new THREE.Bone();
    nb.name = MIXAMO_MAP[ob.name] || ob.name;
    // 模型根节点局部空间中的绑定位置
    const w = ob.getWorldPosition(new THREE.Vector3()).multiplyScalar(k);
    if (bb.min.y < -1e-4) w.y -= bb.min.y * k;
    oldToNew.set(ob, nb); worldOf.set(nb, w);
  }
  const jointSet = new Set(old.bones);
  for (const ob of old.bones) {
    const nb = oldToNew.get(ob);
    const parent = jointSet.has(ob.parent) ? oldToNew.get(ob.parent) : root;
    parent.add(nb);
    const pw = parent === root ? new THREE.Vector3() : worldOf.get(parent);
    nb.position.copy(worldOf.get(nb)).sub(pw);
  }
  // 挂到模型根节点（与网格同一空间）
  model.add(root);
  model.updateMatrixWorld(true);
  const bones = old.bones.map((ob) => oldToNew.get(ob));
  // 绑定姿态下原蒙皮矩阵 D = 旧骨骼绑定世界矩阵 × 旧逆绑定矩阵（含量化反量化）
  const inverses = old.bones.map((ob, i) => {
    const D = ob.matrixWorld.clone().multiply(old.boneInverses[i]);
    D.premultiply(new THREE.Matrix4().makeScale(k, k, k));
    return bones[i].matrixWorld.clone().invert().multiply(D);
  });
  const skeleton = new THREE.Skeleton(bones, inverses);
  mesh.bind(skeleton, new THREE.Matrix4());
  rig.bones = { Root: root };
  root.traverse((o) => { if (o.isBone) rig.bones[o.name] = o; });
  rig.rootBone = root;

  // 更新角色空间静止关节位置
  for (const n of BONES) if (rig.bones[n] && worldOf.get(rig.bones[n])) RIG_REST[n].copy(worldOf.get(rig.bones[n]));
  for (const [a, b] of Object.entries(ALIAS)) RIG_REST[a] = RIG_REST[b];
  RIG_REST.Root = new THREE.Vector3();

  // 手臂静止外展角
  const ua = RIG_REST.LeftUpperArm, hd = RIG_REST.LeftHand;
  REST_ARM_OUT = Math.atan2(Math.abs(hd.x - ua.x), Math.abs(hd.y - ua.y));

  // 手掌坐标系：dir 由腕指向中指根，across 由小指指向食指，palm 为掌心法线
  for (const S of ['Left', 'Right']) {
    const at = (n) => worldOf.get(rig.bones[S + n]);
    const hand = at('Hand');
    const dir = at('HandMiddle1').clone().sub(hand).normalize();
    const across = at('HandIndex1').clone().sub(at('HandPinky1')).normalize();
    const palm = new THREE.Vector3().crossVectors(dir, across).normalize();
    if (S === 'Right') palm.negate();
    across.crossVectors(palm, dir).normalize();
    if (S === 'Right') across.negate();
    const segs = {};
    for (const f of FINGERS) for (let i = 1; i <= 3; i++) {
      const a = at('Hand' + f + i), b = at('Hand' + f + (i + 1));
      if (a && b) segs[f + i] = { p: a.clone().sub(hand), d: b.clone().sub(a).normalize(), len: a.distanceTo(b) };
    }
    // 绕 dir × palm 正向旋转时指尖朝掌心弯曲
    FINGER_CURL[S] = { dir, palm, across, axis: new THREE.Vector3().crossVectors(dir, palm).normalize(), segs };
  }
  // 脚掌尺寸：量化顶点不在米制空间，改由骨骼位置推算（模型原始尺寸：鞋跟 z≈-0.097，鞋尖 z≈0.125? 由脚趾末端推算）
  {
    const ankle = RIG_REST.LeftFoot;
    const toeEnd = worldOf.get(rig.bones.LeftToeEnd);
    const toeLen = toeEnd.z - ankle.z;
    const heelZ = -0.062, ballZ = toeLen * 0.62, toeZ = toeLen + 0.012;
    rig.footMeasure = { ankle: ankle.toArray(), toeEnd: toeEnd.toArray(), heelZ, ballZ, toeZ, k };
    setFootGeometry(ankle.y, heelZ, ballZ, toeZ);
  }
  rig.fingers = {};
  for (const S of ['Left', 'Right']) for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']) for (let i = 1; i <= 3; i++) {
    const b = rig.bones[`${S}Hand${f}${i}`];
    if (b) rig.fingers[`${S}Hand${f}${i}`] = b;
  }
}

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
    this.mixamo = !this.bones.Hips && !!this.bones.mixamorigHips;
    if (this.mixamo) retargetMixamo(this);
    for (const n of BONES) if (!this.bones[n]) throw new Error('缺少骨骼 ' + n);
    for (const [a, b] of Object.entries(ALIAS)) this.bones[a] = this.bones[b];
    this.body = this.parts.Body || this.meshes[0];
    this.rest = {};
    for (const n of BONES) this.rest[n] = { p: this.bones[n].position.clone() };
    if (this.parts.BareFeet) this.parts.BareFeet.visible = false;
    this.buildSamples();
  }

  setHat(on) { if (this.parts.Hat) this.parts.Hat.visible = on; }
  setBarefoot(on) { if (this.parts.Sandals) this.parts.Sandals.visible = !on; if (this.parts.BareFeet) this.parts.BareFeet.visible = on; }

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

  // 手指姿态：按手型混合各指节的弯曲
  setHand(S, shape, w = 1, other = null) {
    if (!this.fingers || !FINGER_CURL[S]) return;
    const A = handQuats(S, shape), B = other ? handQuats(S, other) : null;
    for (const k in A) {
      const b = this.fingers[S + 'Hand' + k];
      if (!b) continue;
      if (B) b.quaternion.slerpQuaternions(A[k], B[k], w);
      else b.quaternion.copy(A[k]);
    }
  }
  relaxFingers() { this.setHand('Left', 'relax'); this.setHand('Right', 'relax'); }

  bonePos(n, out = new THREE.Vector3()) {
 return this.bones[n].getWorldPosition(out); }
}
const _v = new THREE.Vector3();
const ALIAS_OF = Object.fromEntries(Object.entries(ALIAS).map(([a, b]) => [b, a]));

const _ba = new THREE.Quaternion(), _bb = new THREE.Quaternion();
export function blendPose(a, b, t) {
  const out = {};
  const na = norm(a), nb = norm(b);
  for (const k of new Set([...Object.keys(na), ...Object.keys(nb)])) {
    const p = na[k] || [0, 0, 0], q = nb[k] || [0, 0, 0];
    if (k === 'offset') { out[k] = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]; continue; }
    rigQuat(p, _ba); rigQuat(q, _bb);
    out[k] = rigEuler(_ba.slerp(_bb, t));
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

// 各指节弯曲角（度）：近节、中节、远节
export const HAND_SHAPES = {
  relax: { Index: [18, 22, 15], Middle: [24, 28, 18], Ring: [30, 34, 22], Pinky: [36, 40, 25], Thumb: [10, 14, 12], opp: 14, spread: 0 },
  fist: { Index: [52, 68, 42], Middle: [56, 72, 46], Ring: [58, 72, 46], Pinky: [60, 70, 44], Thumb: [18, 28, 22], opp: 34, spread: -4 },
  grip: { Index: [38, 48, 30], Middle: [42, 52, 32], Ring: [55, 65, 40], Pinky: [60, 68, 42], Thumb: [14, 20, 16], opp: 40, spread: -2 },
  rest: { Index: [10, 14, 10], Middle: [13, 17, 12], Ring: [16, 20, 14], Pinky: [20, 24, 16], Thumb: [6, 10, 8], opp: 8, spread: 2 },
  open: { Index: [8, 10, 8], Middle: [10, 12, 9], Ring: [13, 15, 11], Pinky: [16, 18, 13], Thumb: [4, 8, 6], opp: 6, spread: 6 },
};
const handCache = {};
export function handQuats(S, shape) {
  const key = S + shape;
  if (handCache[key]) return handCache[key];
  const c = FINGER_CURL[S], H = HAND_SHAPES[shape], out = {};
  const D = Math.PI / 180;
  const spreadSign = S === 'Left' ? 1 : -1;
  FINGERS.forEach((f, fi) => {
    for (let i = 1; i <= 3; i++) {
      const s = c.segs[f + i];
      if (!s) continue;
      const q = new THREE.Quaternion();
      if (f === 'Thumb') {
        // 拇指朝掌心与食指方向对掌
        const toward = c.palm.clone().addScaledVector(c.across, -0.8).normalize();
        const ax = new THREE.Vector3().crossVectors(s.d, toward).normalize();
        q.setFromAxisAngle(ax, H.Thumb[i - 1] * D);
        if (i === 1) q.premultiply(new THREE.Quaternion().setFromAxisAngle(c.dir, spreadSign * H.opp * D));
      } else {
        const ax = new THREE.Vector3().crossVectors(s.d, c.palm).normalize();
        q.setFromAxisAngle(ax, H[f][i - 1] * D);
        if (i === 1 && H.spread) q.premultiply(new THREE.Quaternion().setFromAxisAngle(c.palm, -spreadSign * (fi - 2.5) * H.spread * D));
      }
      out[f + i] = q;
    }
  });
  return (handCache[key] = out);
}
