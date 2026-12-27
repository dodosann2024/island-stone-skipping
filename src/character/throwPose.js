import * as THREE from 'three';
import { SCALE } from '../config/scale.js';

const S = SCALE.child.modelScale;
const D = Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };

// 静止骨架（米，角色空间：+X 左手侧，+Z 朝前）
const R = {
  Pelvis: V(0, 0.305, -0.01), Spine: V(0, 0.39, -0.008), Chest: V(0, 0.485, -0.005),
  UpperArmR: V(-0.095, 0.56, -0.01), ForearmR: V(-0.138, 0.455, -0.016), HandR: V(-0.16, 0.36, -0.006),
  ThighR: V(-0.062, 0.305, -0.012), ShinR: V(-0.065, 0.185, -0.022), FootR: V(-0.07, 0.072, -0.024),
};
for (const k of Object.keys(R)) {
  R[k].multiplyScalar(S);
  if (k.endsWith('R')) R[k.slice(0, -1) + 'L'] = V(-R[k].x, R[k].y, R[k].z);
}

const quat = (e) => new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2], 'YXZ'));
const euler = (q) => { const e = new THREE.Euler().setFromQuaternion(q, 'YXZ'); return [e.x, e.y, e.z]; };

// 由两段骨骼方向求旋转：把静止方向对齐到目标方向，并用弯曲平面约束扭转
function frame(dir, side) {
  const y = dir.clone().normalize();
  let x = side.clone().addScaledVector(y, -side.dot(y));
  if (x.lengthSq() < 1e-8) x = V(1, 0, 0).addScaledVector(y, -y.x);
  x.normalize();
  const z = new THREE.Vector3().crossVectors(x, y);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function align(restDir, restSide, dir, side) {
  return frame(dir, side).multiply(frame(restDir, restSide).invert());
}

// 两段式 IK：返回上段与下段在角色空间的累计旋转
function twoBone(a, b, c, root, target, pole, restBend, base = null) {
  const l1 = a.distanceTo(b), l2 = b.distanceTo(c);
  const to = target.clone().sub(root);
  const d = THREE.MathUtils.clamp(to.length(), Math.abs(l1 - l2) + 0.01, (l1 + l2) * 0.995);
  const n = to.normalize();
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  const p = pole.clone().addScaledVector(n, -pole.dot(n)).normalize();
  const mid = root.clone().addScaledVector(n, along).addScaledVector(p, h);
  const end = root.clone().addScaledVector(n, d);
  const hinge = new THREE.Vector3().crossVectors(n, p).normalize();
  const r1 = b.clone().sub(a).normalize(), r2 = c.clone().sub(b).normalize();
  const restHinge = new THREE.Vector3().crossVectors(r1, restBend).normalize();
  let q1 = align(r1, restHinge, mid.clone().sub(root), hinge);
  let q2 = align(r2, restHinge, end.clone().sub(mid), hinge);
  if (base) {
    // 手臂取最小扭转，避免肩部蒙皮被拧皱
    const swing = (from, to, q) => new THREE.Quaternion().setFromUnitVectors(from.clone().applyQuaternion(q), to.clone().normalize()).multiply(q);
    q1 = swing(r1, mid.clone().sub(root), base);
    q2 = swing(r2, end.clone().sub(mid), q1);
  }
  return { q1, q2, mid, end };
}

// 蓄力关键帧：0 → 低 → 中 → 高
const KEYS = [
  { p: 0.0, knee: 8, coil: 10, lean: 4, dip: 2, spread: 0.02, stride: 0.03,
    r: [-0.25, 0.42, -0.05], l: [0.22, 0.42, 0.05] },
  { p: 0.25, knee: 13, coil: 19, lean: 7, dip: 4, spread: 0.03, stride: 0.05,
    r: [-0.28, 0.44, -0.1], l: [0.21, 0.47, 0.15] },
  { p: 0.5, knee: 28, coil: 42, lean: 14, dip: 9, spread: 0.05, stride: 0.08,
    r: [-0.3, 0.46, -0.2], l: [0.14, 0.52, 0.27] },
  { p: 0.85, knee: 62, coil: 67, lean: 26, dip: 18, spread: 0.08, stride: 0.1,
    r: [-0.3, 0.47, -0.27], l: [0.1, 0.54, 0.33] },
  { p: 1.0, knee: 66, coil: 72, lean: 28, dip: 20, spread: 0.085, stride: 0.1,
    r: [-0.29, 0.47, -0.29], l: [0.09, 0.54, 0.34] },
];

function sample(power) {
  const p = clamp01(power);
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = clamp01((p - a.p) / (b.p - a.p));
  const o = {};
  for (const k of Object.keys(a)) o[k] = Array.isArray(a[k]) ? a[k].map((v, j) => mix(v, b[k][j], t)) : mix(a[k], b[k], t);
  return o;
}

// 静止时上臂已外展约 22°，再摆 50° 即约 72° 的总外展
const ARM_LIMIT = 50 * D;

// 组装整身姿态
function build(k) {
  const pose = {};
  const coil = k.coil * D, lean = k.lean * D, dip = k.dip * D;
  // 屈膝决定髋部下沉
  const L1 = R.ThighL.distanceTo(R.ShinL), L2 = R.ShinL.distanceTo(R.FootL);
  const kneeA = k.knee * D;
  const reach = Math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(kneeA));
  const restLen = R.ThighL.distanceTo(R.FootL);
  const drop = Math.max(0, restLen - Math.sqrt(Math.max(0.01, reach * reach - k.stride * k.stride - k.spread * k.spread)));
  const off = V(k.shiftX || 0, -drop, k.shiftZ || 0);
  pose.offset = off.toArray();

  // 负的 Y 旋转让右肩后撤
  const pel = [lean * 0.3, -coil * 0.35, 0];
  const spi = [lean * 0.4, -coil * 0.35, dip * 0.55];
  const che = [lean * 0.3, -coil * 0.3, dip * 0.45];
  pose.Pelvis = pel; pose.Spine = spi; pose.Chest = che;
  const qP = quat(pel);
  const qS = qP.clone().multiply(quat(spi));
  const qC = qS.clone().multiply(quat(che));
  const pP = R.Pelvis.clone().add(off);
  const pS = R.Spine.clone().sub(R.Pelvis).applyQuaternion(qP).add(pP);
  const pC = R.Chest.clone().sub(R.Spine).applyQuaternion(qS).add(pS);

  // 头部始终望向水面
  const look = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.06, 0, 0, 'YXZ'));
  const rel = qC.clone().invert().multiply(look);
  const half = new THREE.Quaternion().slerp(rel, 0.45);
  pose.Neck = euler(half);
  pose.Head = euler(half.clone().invert().multiply(rel));

  // 双腿：左脚在前，右脚在后，脚掌贴地
  for (const [s, sg] of [['L', 1], ['R', -1]]) {
    const hip = R['Thigh' + s].clone().sub(R.Pelvis).applyQuaternion(qP).add(pP);
    const foot = R['Foot' + s].clone();
    foot.x += sg * k.spread;
    foot.z += sg * k.stride;
    if (s === 'R' && k.heel) foot.y += k.heel;
    const pole = V(sg * 0.2, 0, 1);
    const ik = twoBone(R['Thigh' + s], R['Shin' + s], R['Foot' + s], hip, foot, pole, V(0, 0, 1));
    pose['Thigh' + s] = euler(qP.clone().invert().multiply(ik.q1));
    pose['Shin' + s] = euler(ik.q1.clone().invert().multiply(ik.q2));
    const fq = new THREE.Quaternion().setFromEuler(new THREE.Euler(s === 'R' && k.heel ? k.heel * 8 : 0, sg * 0.1, 0, 'YXZ'));
    pose['Foot' + s] = euler(ik.q2.clone().invert().multiply(fq));
  }

  // 双臂：目标点在角色空间
  for (const [s, sg, t, pole] of [['R', -1, k.r, k.rp || [-0.7, 0.1, -0.7]], ['L', 1, k.l, k.lp || [0.5, -1, -0.2]]]) {
    const sh = R['UpperArm' + s].clone().sub(R.Chest).applyQuaternion(qC).add(pC);
    const target = V(t[0], t[1] - drop * (k.armDrop ?? 0.6), t[2]);
    const ik = twoBone(R['UpperArm' + s], R['Forearm' + s], R['Hand' + s], sh, target, V(...pole), V(0, 0, -1), qC);
    // 上臂相对躯干的摆动限制在自然范围内，超出部分交给前臂补足
    const inv = qC.clone().invert();
    let up = inv.clone().multiply(ik.q1);
    const ang = 2 * Math.acos(Math.min(1, Math.abs(up.w)));
    if (ang > ARM_LIMIT) {
      up = new THREE.Quaternion().slerp(up, ARM_LIMIT / ang);
      const q1 = qC.clone().multiply(up);
      const mid = R['Forearm' + s].clone().sub(R['UpperArm' + s]).applyQuaternion(q1).add(sh);
      const r2 = R['Hand' + s].clone().sub(R['Forearm' + s]).normalize();
      const q2 = new THREE.Quaternion().setFromUnitVectors(r2.applyQuaternion(q1), ik.end.clone().sub(mid).normalize()).multiply(q1);
      ik.q1 = q1; ik.q2 = q2;
    }
    pose['UpperArm' + s] = euler(up);
    pose['Forearm' + s] = euler(ik.q1.clone().invert().multiply(ik.q2));
  }
  pose.HandR = k.handR || [0, 0, 0];
  pose.HandL = [-0.1, 0, 0];
  return pose;
}

export function chargePose(power, t = 0) {
  const k = sample(power);
  k.shiftZ = -0.03 * clamp01(power);
  k.handR = [-0.2 - 0.12 * power, -0.8, 0.1];
  // 高蓄力时手臂微微绷紧颤动
  const q = smooth((power - 0.65) / 0.3);
  if (q > 0) {
    const j = Math.sin(t * 38) * 0.004 * q, j2 = Math.sin(t * 29 + 1) * 0.003 * q;
    k.r = [k.r[0] + j, k.r[1] + j2, k.r[2]];
    k.coil += Math.sin(t * 31) * 0.6 * q;
  }
  return build(k);
}

// 出手瞬间：右臂甩到身前侧方
export function whipPose(power) {
  const p = clamp01(power), k = sample(power);
  k.coil = mix(2, -8, p);
  k.knee = mix(10, 34, p);
  k.lean = mix(6, 18, p);
  k.dip = mix(2, 12, p);
  k.shiftZ = mix(0.01, 0.05, p);
  k.r = [mix(-0.26, -0.3, p), mix(0.44, 0.46, p), mix(0.12, 0.16, p)];
  k.rp = [-0.3, -1, -0.3];
  k.l = [0.26, 0.48, mix(0.08, -0.02, p)];
  k.handR = [0.1, -0.6, 0];
  k.heel = 0.01 * p;
  return build(k);
}

// 随挥：轻抛只是手腕轻抖，满力则髋肩反向甩过，右臂横扫胸前
export function followPose(power) {
  const p = clamp01(power), k = sample(power);
  const e = smooth((p - 0.1) / 0.8);
  k.coil = -mix(6, 45, e);
  k.knee = mix(10, 30, e);
  k.lean = mix(6, 20, e);
  k.dip = mix(0, -6, e);
  k.shiftZ = mix(0.01, 0.07, e);
  k.r = [mix(-0.14, 0.16, e), mix(0.46, 0.5, e), mix(0.24, 0.3, e)];
  k.rp = [-0.4, -1, 0.2];
  k.l = [mix(0.24, 0.24, e), mix(0.42, 0.44, e), mix(0.04, -0.12, e)];
  k.handR = [mix(0.35, 0.25, e), 0, 0];
  k.heel = 0.025 * e;
  return build(k);
}
