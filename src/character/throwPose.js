import * as THREE from 'three';
import { RIG_REST, rigQuat } from './rig.js';
import { Pose, ankleFor } from './clips.js';

const D = Math.PI / 180;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0) => rigQuat([x, y, z]);
const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };

// 低姿侧甩打水漂。手臂以角色空间方向描述：+X 左手侧，+Y 上，+Z 朝水面
// hip/chest：骨盆与胸腔的扭转（负值右肩后撤）；ru/rf、lu/lf：上臂与前臂方向
const READY = { knee: 24, hip: -14, chest: -24, lean: 12, side: 5, shift: -0.02, stride: 0.13, wide: 0.05,
  ru: [-0.35, -0.9, -0.25], rf: [-0.1, -0.75, 0.6], lu: [0.3, -0.8, 0.5], lf: [0.05, -0.3, 1], heel: 0 };
const COIL = { knee: 50, hip: -32, chest: -58, lean: 28, side: 14, shift: -0.08, stride: 0.2, wide: 0.08,
  ru: [-0.4, -0.8, -0.45], rf: [-0.25, -0.9, 0.3], lu: [0.2, -0.7, 0.7], lf: [0.0, -0.35, 1], heel: 0 };
const WHIP = { knee: 44, hip: 10, chest: -4, lean: 26, side: 16, shift: 0.06, stride: 0.2, wide: 0.08,
  ru: [-0.65, -0.75, 0.1], rf: [-0.3, -0.55, 0.8], lu: [0.45, -0.85, 0.1], lf: [0.1, -0.5, 0.85], heel: 0.35 };
const FOLLOW = { knee: 38, hip: 24, chest: 45, lean: 22, side: 6, shift: 0.09, stride: 0.2, wide: 0.08,
  ru: [0.15, -0.8, 0.6], rf: [0.8, -0.3, 0.5], lu: [0.4, -0.85, -0.35], lf: [0.15, -0.6, 0.75], heel: 0.6 };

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
  const hipY = body(k.lean * 0.35, k.hip, 0);
  p.setWorld('Hips', hipY);
  // 双脚前后错开：左脚在前，右脚在后并外旋
  const feet = {
    Left: { x: R.LeftUpLeg.x + k.wide, z: k.stride, yaw: -0.15, pitch: 0 },
    Right: { x: R.RightUpLeg.x - k.wide, z: -k.stride, yaw: -0.75 + k.heel * 0.5, pitch: k.heel },
  };
  const ank = {};
  for (const S of ['Left', 'Right']) { const f = feet[S]; ank[S] = ankleFor(V(f.x, 0, f.z), f.pitch, f.yaw); }
  p.off.set(0, 0, k.shift);
  // 由屈膝角确定髋高
  let drop = 0;
  for (const S of ['Left', 'Right']) {
    const h = p.wp(S + 'UpLeg');
    const hz = Math.hypot(ank[S].x - h.x, ank[S].z - h.z);
    const want = ank[S].y + Math.sqrt(Math.max(0.01, reach * reach - hz * hz));
    drop = Math.min(drop, want - h.y);
  }
  p.off.y = drop;
  // 脊柱逐节扭转，侧倾压低右肩
  const chain = [['Spine', 0.3], ['Spine1', 0.65], ['Chest', 1]];
  for (const [b, t] of chain) {
    p.setWorld(b, body(k.lean * mix(0.35, 1, t), mix(k.hip, k.chest, t), k.side * t));
  }
  // 头部望向水面
  const look = Q(0.12, 0, 0);
  const c = p.wq('Chest');
  const rel = c.clone().invert().multiply(look);
  const half = new THREE.Quaternion().slerp(rel, 0.5);
  p.q.Neck.copy(half);
  p.q.Head.copy(half.clone().invert().multiply(rel));
  for (const [S, s] of [['Left', 1], ['Right', -1]]) {
    const f = feet[S];
    const pole = V(Math.sin(f.yaw) + s * 0.15, 0, Math.cos(f.yaw));
    p.leg(S, ank[S], Q(f.pitch, f.yaw, 0), pole);
    p.set(S + 'ToeBase', -f.pitch);
  }
  // 右臂：低位侧甩，掌心朝下偏内
  p.armDirs('Right', V(...k.ru), V(...k.rf), V(0.5, -1, 0));
  // 左臂：指向水面瞄准与平衡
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

const scaleTo = (power, K) => lerpK(chargeKey(power), K, mix(0.35, 1, clamp01(power)));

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

// 出手过程：髋先转，胸腔随后，手臂最后甩出
export function throwPose(power, u) {
  const c = chargeKey(power), w = scaleTo(power, WHIP);
  w.stride = c.stride; w.wide = c.wide;
  const k = lerpK(c, w, smooth(u));
  k.hip = mix(c.hip, w.hip, smooth(u * 1.6));
  k.chest = mix(c.chest, w.chest, smooth(u * 1.25 - 0.1));
  const a = smooth(u * 1.15 - 0.15);
  k.ru = c.ru.map((v, i) => mix(v, w.ru[i], a));
  k.rf = c.rf.map((v, i) => mix(v, w.rf[i], a));
  // 侧甩弧线向外鼓出
  k.ru[0] -= Math.sin(Math.PI * a) * 0.2;
  return build(k).toDict();
}
