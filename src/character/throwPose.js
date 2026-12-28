import * as THREE from 'three';
import { RIG_REST, rigQuat } from './rig.js';
import { Pose, ankleFor } from './clips.js';

const D = Math.PI / 180;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0) => rigQuat([x, y, z]);
const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };

// 真实低姿弯腰侧甩打水漂（人体力学）：
// 侧身垂直水面、宽大前后错步、深屈膝压低重心（75°–88°）、躯干大幅前倾+右侧倾压低右肩，
// 让右手贴近水面高度（<= 0.42 m）水平甩出；出手阶段持续加速并在 u=1 达到最高手速。
// 角色空间：+X 左手侧，+Y 上，+Z 朝水面
const READY = {
  knee: 56, hip: -22, chest: -34, lean: 26, side: 12, shift: -0.04, stride: 0.22, wide: 0.12,
  ru: [-0.40, -0.86, -0.30], rf: [-0.18, -0.78, 0.56],
  lu: [0.34, -0.74, 0.58], lf: [0.08, -0.36, 0.94], heel: 0,
};
const COIL = {
  knee: 86, hip: -50, chest: -78, lean: 44, side: 22, shift: -0.10, stride: 0.27, wide: 0.15,
  ru: [-0.40, -0.80, -0.68], rf: [-0.22, -0.74, -0.46],
  lu: [0.34, -0.66, 0.72], lf: [0.06, -0.34, 0.96], heel: 0.05,
};
const WHIP = {
  knee: 84, hip: 16, chest: 4, lean: 46, side: 28, shift: 0.06, stride: 0.27, wide: 0.15,
  ru: [-0.46, -0.88, 0.28], rf: [0.06, -0.68, 0.74],
  lu: [0.50, -0.80, 0.10], lf: [0.14, -0.52, 0.84], heel: 0.36,
};
const FOLLOW = {
  knee: 62, hip: 28, chest: 46, lean: 30, side: 10, shift: 0.10, stride: 0.27, wide: 0.15,
  ru: [0.22, -0.74, 0.66], rf: [0.85, -0.22, 0.48],
  lu: [0.46, -0.82, -0.36], lf: [0.16, -0.62, 0.74], heel: 0.58,
};

function lerpK(a, b, t) {
  const o = {};
  for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => mix(v, b[k][i], t)) : mix(a[k], b[k], t);
  return o;
}

function build(k) {
  const p = new Pose();
  const R = RIG_REST;
  const L1 = R.LeftUpLeg.distanceTo(R.LeftLeg), L2 = R.LeftLeg.distanceTo(R.LeftFoot);
  const reach = Math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(k.knee * D));
  const body = (lean, yaw, side) => Q(lean * D, 0, side * D).multiply(Q(0, yaw * D, 0));
  const hipY = body(k.lean * 0.38, k.hip, k.side * 0.22);
  p.setWorld('Hips', hipY);
  // 宽大前后错步：左脚踏前指向水面，右脚在后外旋蹬地
  const feet = {
    Left: { x: R.LeftUpLeg.x + k.wide, z: k.stride, yaw: -0.18, pitch: 0 },
    Right: { x: R.RightUpLeg.x - k.wide, z: -k.stride, yaw: -0.82 + k.heel * 0.48, pitch: k.heel },
  };
  const ank = {};
  for (const S of ['Left', 'Right']) { const f = feet[S]; ank[S] = ankleFor(V(f.x, 0, f.z), f.pitch, f.yaw); }
  p.off.set(0, 0, k.shift);
  // 由深屈膝角确定骨盆下沉量（低蹲压重心）
  let drop = 0;
  for (const S of ['Left', 'Right']) {
    const h = p.wp(S + 'UpLeg');
    const hz = Math.hypot(ank[S].x - h.x, ank[S].z - h.z);
    const want = ank[S].y + Math.sqrt(Math.max(0.01, reach * reach - hz * hz));
    drop = Math.min(drop, want - h.y);
  }
  p.off.y = drop;
  // 脊柱逐节前倾、拧转与右侧倾，把右肩压低靠近水面
  const chain = [['Spine', 0.32], ['Spine1', 0.68], ['Chest', 1]];
  for (const [b, t] of chain) {
    p.setWorld(b, body(k.lean * mix(0.38, 1, t), mix(k.hip, k.chest, t), k.side * mix(0.22, 1, t)));
  }
  // 头部稳稳盯向水面落点
  const look = Q(0.10, 0, 0);
  const c = p.wq('Chest');
  const rel = c.clone().invert().multiply(look);
  const half = new THREE.Quaternion().slerp(rel, 0.5);
  p.q.Neck.copy(half);
  p.q.Head.copy(half.clone().invert().multiply(rel));
  for (const [S, s] of [['Left', 1], ['Right', -1]]) {
    const f = feet[S];
    const pole = V(Math.sin(f.yaw) + s * 0.22, 0, Math.cos(f.yaw));
    p.leg(S, ank[S], Q(f.pitch, f.yaw, 0), pole);
    p.set(S + 'ToeBase', -f.pitch);
  }
  // 右臂：低位贴水水平侧甩，掌心朝下偏内
  p.armDirs('Right', V(...k.ru), V(...k.rf), V(0.55, -1, 0));
  // 左臂：低姿前伸瞄准并保持平衡
  p.armDirs('Left', V(...k.lu), V(...k.lf), V(-1, -0.5, 0));
  return p;
}

const chargeKey = (power) => lerpK(READY, COIL, smooth(power));

export function chargePose(power, t = 0) {
  const k = chargeKey(power);
  const q = smooth((power - 0.65) / 0.3);
  if (q > 0) { k.chest += Math.sin(t * 31) * 0.6 * q; k.rf[1] += Math.sin(t * 38) * 0.02 * q; }
  return build(k).toDict();
}

const scaleTo = (power, K) => lerpK(chargeKey(power), K, mix(0.45, 1, clamp01(power)));

export function whipPose(power) {
  const k = scaleTo(power, WHIP);
  const c = chargeKey(power);
  k.stride = c.stride; k.wide = c.wide;
  return build(k).toDict();
}

export function followPose(power) {
  const k = scaleTo(power, FOLLOW);
  const c = chargeKey(power);
  k.stride = c.stride; k.wide = c.wide;
  return build(k).toDict();
}

// 连续动力链加速出手：髋先蹬转 → 胸腔跟进 → 手臂鞭打在 u=1 达到峰值手速（无末尾减速停顿）
export function throwPose(power, u) {
  u = clamp01(u);
  const c = chargeKey(power), w = scaleTo(power, WHIP);
  w.stride = c.stride; w.wide = c.wide;
  // 整体重心与下肢沿加速曲线前移
  const bodyT = Math.pow(u, 1.15);
  const k = lerpK(c, w, bodyT);
  // 髋部率先启动并持续加速
  k.hip = mix(c.hip, w.hip, clamp01(Math.pow(u, 0.8) * 1.08));
  // 胸腔滞后于髋部形成拉弓蓄能
  k.chest = mix(c.chest, w.chest, Math.pow(u, 1.35));
  // 手臂最后鞭打甩出：u=1 时导数最大（最高手速出手！）
  const a = Math.pow(u, 1.75);
  k.ru = c.ru.map((v, i) => mix(v, w.ru[i], a));
  k.rf = c.rf.map((v, i) => mix(v, w.rf[i], a));
  // 侧甩弧线低平向外展开
  k.ru[0] -= Math.sin(Math.PI * a) * 0.22;
  k.rf[1] -= Math.sin(Math.PI * a) * 0.08;
  return build(k).toDict();
}
