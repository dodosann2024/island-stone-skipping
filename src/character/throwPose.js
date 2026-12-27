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
// 手臂在胸腔坐标系中描述：up 为上臂方向（x 向外为正），bend 为前臂弯向，flex 为屈肘角度
const KEYS = [
  { p: 0.0, knee: 8, coil: 10, lean: 4, dip: 2, spread: 0.02, stride: 0.03,
    r: [0.55, -0.8, -0.2], rb: [0.1, -0.6, 0.8], rf: 36, l: [0.5, -0.8, 0.3], lb: [-0.3, 0.4, 0.8], lf: 30 },
  { p: 0.3, knee: 18, coil: 22, lean: 8, dip: 4, spread: 0.035, stride: 0.05,
    r: [0.68, -0.66, -0.3], rb: [0.1, -0.65, 0.75], rf: 44, l: [0.48, -0.66, 0.58], lb: [-0.4, 0.5, 0.75], lf: 36 },
  { p: 0.6, knee: 34, coil: 40, lean: 14, dip: 8, spread: 0.05, stride: 0.08,
    r: [0.78, -0.54, -0.32], rb: [0.1, -0.7, 0.7], rf: 50, l: [0.44, -0.6, 0.68], lb: [-0.4, 0.55, 0.7], lf: 42 },
  { p: 0.9, knee: 52, coil: 54, lean: 19, dip: 11, spread: 0.07, stride: 0.1,
    r: [0.85, -0.45, -0.28], rb: [0.1, -0.7, 0.7], rf: 55, l: [0.4, -0.55, 0.75], lb: [-0.4, 0.6, 0.7], lf: 45 },
  { p: 1.0, knee: 56, coil: 58, lean: 21, dip: 12, spread: 0.075, stride: 0.1,
    r: [0.86, -0.42, -0.3], rb: [0.1, -0.7, 0.7], rf: 58, l: [0.4, -0.53, 0.76], lb: [-0.4, 0.6, 0.7], lf: 46 },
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

// 胸腔空间内的手臂：上臂最小扭转摆到目标方向，前臂绕肘关节铰链弯折固定角度
function arm(pose, s, sg, up, bend, flex, toChest) {
  const r1 = R['Forearm' + s].clone().sub(R['UpperArm' + s]).normalize();
  const r2 = R['Hand' + s].clone().sub(R['Forearm' + s]).normalize();
  const d1 = V(up[0] * sg, up[1], up[2]).normalize().applyQuaternion(toChest);
  const b = V(bend[0] * sg, bend[1], bend[2]).applyQuaternion(toChest);
  b.addScaledVector(d1, -b.dot(d1)).normalize();
  const f = flex * D;
  const d2 = d1.clone().multiplyScalar(Math.cos(f)).addScaledVector(b, Math.sin(f)).normalize();
  const q1 = new THREE.Quaternion().setFromUnitVectors(r1, d1);
  // 把前臂自然屈曲方向（朝前）转到弯折方向的一部分，让肘尖朝外
  const fwd = V(0, 0, 1).applyQuaternion(q1);
  fwd.addScaledVector(d1, -fwd.dot(d1)).normalize();
  const twist = Math.atan2(new THREE.Vector3().crossVectors(fwd, b).dot(d1), fwd.dot(b));
  q1.premultiply(new THREE.Quaternion().setFromAxisAngle(d1, THREE.MathUtils.clamp(twist * 0.6, -0.9, 0.9)));
  const q2 = new THREE.Quaternion().setFromUnitVectors(r2.clone().applyQuaternion(q1), d2).multiply(q1);
  pose['UpperArm' + s] = euler(q1);
  pose['Forearm' + s] = euler(q1.clone().invert().multiply(q2));
}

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

  // 手臂方向部分跟随躯干扭转，部分朝向水面
  const into = (f) => qC.clone().invert().multiply(new THREE.Quaternion().slerp(qC, f));
  arm(pose, 'R', -1, k.r, k.rb, k.rf, into(k.rFollow ?? 0.6));
  arm(pose, 'L', 1, k.l, k.lb, k.lf, into(k.lFollow ?? 0.35));
  pose.HandR = k.handR || [0, 0, 0];
  pose.HandL = k.handL || [-0.05, 0, 0];
  return pose;
}

const lerp3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

export function chargePose(power, t = 0) {
  const k = sample(power);
  k.shiftZ = -0.03 * clamp01(power);
  k.handR = [-0.1 - 0.08 * power, -0.15, 0];
  // 高蓄力时手臂微微绷紧颤动
  const q = smooth((power - 0.65) / 0.3);
  if (q > 0) {
    k.rf += Math.sin(t * 38) * 1.2 * q;
    k.coil += Math.sin(t * 31) * 0.6 * q;
  }
  return build(k);
}

// 出手瞬间：右臂甩到身前侧方
export function whipPose(power) {
  const p = clamp01(power), k = sample(power);
  k.coil = mix(2, -8, p);
  k.knee = mix(10, 32, p);
  k.lean = mix(6, 16, p);
  k.dip = mix(2, 10, p);
  k.shiftZ = mix(0.01, 0.05, p);
  k.r = [0.75, -0.5, 0.42]; k.rb = [-0.3, 0.15, 1]; k.rf = mix(35, 30, p); k.rFollow = 1; k.lFollow = 1;
  k.l = [0.6, -0.75, 0.1]; k.lb = [-0.2, 0.1, 1]; k.lf = 40;
  k.handR = [0.1, -0.3, 0];
  k.heel = 0.01 * p;
  return build(k);
}

// 随挥：轻抛只是手腕轻抖，满力则髋肩反向甩过，右臂横扫胸前
export function followPose(power) {
  const p = clamp01(power), k = sample(power);
  const e = smooth((p - 0.1) / 0.8);
  k.coil = -mix(6, 40, e);
  k.knee = mix(10, 28, e);
  k.lean = mix(6, 18, e);
  k.dip = mix(0, -5, e);
  k.shiftZ = mix(0.01, 0.07, e);
  k.r = lerp3([0.4, -0.75, 0.52], [0.05, -0.55, 0.83], e);
  k.rb = [-1, 0.15, 0.3]; k.rf = mix(35, 50, e); k.rFollow = 1; k.lFollow = 1;
  k.l = lerp3([0.5, -0.85, 0.05], [0.6, -0.75, -0.3], e);
  k.lb = [-0.1, 0, 1]; k.lf = mix(30, 42, e);
  k.handR = [mix(0.3, 0.22, e), 0, 0];
  k.heel = 0.025 * e;
  return build(k);
}
