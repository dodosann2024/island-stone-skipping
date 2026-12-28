import * as THREE from 'three';
import { sym, RIG_REST, rigQuat } from '../character/rig.js';
import { Pose, sampleClip, MOCAP } from '../character/clips.js';

const D = Math.PI / 180;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0) => rigQuat([x, y, z]);
const SIDES = [['Left', 1], ['Right', -1]];

// 腿部：大腿与小腿方向（角色空间）
export function legDirs(p, S, thigh, shin, footQ) {
  const T = S + 'UpLeg', K = S + 'Leg', F = S + 'Foot';
  const hip = p.wp(T);
  const l1 = RIG_REST[T].distanceTo(RIG_REST[K]), l2 = RIG_REST[K].distanceTo(RIG_REST[F]);
  const knee = hip.clone().addScaledVector(thigh.clone().normalize(), l1);
  const ank = knee.clone().addScaledVector(shin.clone().normalize(), l2);
  const n = ank.clone().sub(hip).normalize();
  const pole = knee.clone().sub(hip); pole.addScaledVector(n, -pole.dot(n));
  if (pole.lengthSq() < 1e-6) pole.set(0, 1, 1);
  p.leg(S, ank, footQ, pole.normalize());
}

// 双手搭在大腿上
export function handsOnThighs(p, along = 0.7, lift = 0.075, out = 0.01) {
  for (const [S, s] of SIDES) {
    const hip = p.wp(S + 'UpLeg'), knee = p.wp(S + 'Leg');
    const th = knee.clone().sub(hip).normalize();
    const up = V().crossVectors(th, V(1, 0, 0)).normalize();
    if (up.y < 0) up.negate();
    const sh = p.wp(S + 'UpperArm');
    const arm = RIG_REST[S + 'UpperArm'].distanceTo(RIG_REST[S + 'Forearm']) + RIG_REST[S + 'Forearm'].distanceTo(RIG_REST[S + 'Hand']);
    // 在手臂够得到的范围内尽量靠近膝盖，保持肘部自然弯曲
    let tgt;
    for (let a = along; a >= 0.1; a -= 0.02) {
      tgt = hip.clone().lerp(knee, a).addScaledVector(up, lift).add(V(s * out, 0, 0));
      if (tgt.distanceTo(sh) < arm * 0.93) break;
    }
    const pole = V(s * 0.45, -0.3, -1);
    const hd = th.clone().addScaledVector(up, -0.3).add(V(-s * 0.3, 0, 0)).normalize();
    p.armIK(S, tgt, pole, up.clone().negate().add(V(-s * 0.25, 0, 0)), hd);
  }
}

// 坐姿：以 Mixamo 坐姿动捕为底，大腿平贴座面，髋膝约 92°
// lean 为负时上身后仰靠向椅背
export function sitPose(lean = -0.08) {
  const p = sampleClip(MOCAP.SitRef, 0);
  p.off.set(0, 0, 0);
  const pel = lean * 0.5;
  p.setWorld('Hips', Q(pel));
  p.setWorld('Spine', Q(lean * 0.75 + 0.08));
  p.setWorld('Spine1', Q(lean * 0.9 + 0.14));
  p.setWorld('Chest', Q(lean + 0.2));
  p.steadyHead(0.75, [0.04, 0, 0]);
  for (const [S, s] of SIDES) {
    p.set(S + 'Shoulder', 0, -s * 0.2, -s * 0.1);
    const thigh = V(s * 0.14, -0.04, 1).normalize();
    const shin = V(s * 0.06, -1, 0.06).normalize();
    legDirs(p, S, thigh, shin, Q(0, s * 0.12, 0));
    p.q[S + 'ToeBase'].identity();
  }
  handsOnThighs(p);
  return p.toDict();
}

// 坐着时的呼吸与轻轻晃脚
export function seatedLife(base, t, planted = false) {
  const p = { ...base };
  const br = Math.sin(t * 1.7);
  const add = (n, x, y = 0, z = 0) => { const v = base[n] || [0, 0, 0]; p[n] = [v[0] + x, (v[1] || 0) + y, (v[2] || 0) + z, v[3] || 0]; };
  add('Chest', -br * 0.02);
  add('Spine', br * 0.008);
  add('Head', br * 0.01, Math.sin(t * 0.4) * 0.1);
  if (planted) return p;
  const sw = Math.sin(t * 2.1);
  add('ShinL', -0.12 * Math.max(0, sw) - 0.02);
  add('ShinR', -0.12 * Math.max(0, -sw) - 0.02);
  add('FootL', 0.06 * sw);
  add('FootR', -0.06 * sw);
  return p;
}

// 爬上座椅的过渡：双手撑住，抬腿
export function climbPose() {
  const p = new Pose();
  p.set('Spine', 0.25); p.set('Chest', 0.1); p.set('Head', -0.2);
  legDirs(p, 'Left', V(0.1, -0.45, 1), V(0, -1, -0.1), Q(0.2));
  legDirs(p, 'Right', V(-0.05, -1, 0.3), V(0, -1, -0.2), Q(0.2));
  for (const [S, s] of SIDES) p.armDirs(S, V(s * 0.3, -0.8, 0.5), V(s * 0.1, -0.6, 0.8), V(-s * 0.3, -1, 0));
  return p.toDict();
}

// 盘坐
export function crossLegPose() {
  const d = { Spine: [0.08, 0, 0], Head: [-0.05, 0, 0] };
  d.ThighL = [-1.5, 0.7, 0, 1.35];
  d.ThighR = [-1.62, -0.7, 0, -1.35];
  sym(d, 'Shin', 1.9, 0, 0);
  sym(d, 'Foot', 0.5, 0, 0);
  const p = Pose.from(d);
  for (const [S, s] of SIDES) {
    const k = p.wp(S + 'Leg');
    p.armIK(S, k.clone().add(V(-s * 0.03, 0.08, -0.02)), V(s * 0.6, 0, -1), V(0, -1, 0), V(-s * 0.3, -0.3, 1));
  }
  return p.toDict();
}

// 仰卧
export function supinePose() {
  const p = new Pose();
  p.set('Neck', 0.12); p.set('Head', 0.08);
  for (const [S, s] of SIDES) {
    legDirs(p, S, V(s * 0.06, -1, 0.06), V(s * 0.03, -1, -0.04), Q(0.75, s * 0.2, 0));
    p.armDirs(S, V(s * 0.18, -1, -0.02), V(s * 0.05, -1, 0.12), V(-s, 0, 0));
  }
  return p.toDict();
}

// 躺椅斜靠：髋部弯曲，膝盖微屈，双手放松搭在腿上
export function loungePose(hipBend) {
  const p = new Pose();
  p.set('Spine', 0.05); p.set('Chest', 0.04); p.set('Neck', 0.1); p.set('Head', 0.08);
  for (const [S, s] of SIDES) {
    const a = hipBend + 6 * D;
    const thigh = V(s * 0.07, -Math.cos(a), Math.sin(a));
    const b = a - 18 * D;
    const shin = V(s * 0.03, -Math.cos(b), Math.sin(b));
    legDirs(p, S, thigh, shin, Q(-b + 0.45, s * 0.15, 0));
  }
  loungeArms(p);
  return p.toDict();
}
export function loungeArms(p) {
  for (const [S, s] of SIDES) {
    // 上臂贴着身侧，前臂弯向腹部，双手轻搭在小腹与腿根上
    const belly = p.wp('Spine');
    const tgt = V(s * 0.08, belly.y + 0.04, belly.z + 0.16);
    p.armIK(S, tgt, V(s * 1, -0.6, -0.3), V(-s * 0.2, 0, -1), V(-s * 0.9, -0.35, -0.1));
  }
}
