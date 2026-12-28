import { sym } from '../character/rig.js';

// 坐姿：大腿平贴座面，膝盖约 90° 自然下垂，双手放松搭在腿上
// lean 为负时上身后仰靠向椅背
export function sitPose(lean = -0.08) {
  const pel = lean * 0.5;
  const p = { Pelvis: [pel, 0, 0], Spine: [lean * 0.35, 0, 0], Chest: [lean * 0.15, 0, 0], Neck: [-lean * 0.45, 0, 0], Head: [-lean * 0.4 + 0.03, 0, 0] };
  sym(p, 'Thigh', -1.55 - pel, 0, 0.08);
  sym(p, 'Shin', 1.48, 0, 0);
  sym(p, 'Foot', 0.18, 0, 0);
  sym(p, 'UpperArm', -0.12 - lean, 0, -0.1);
  sym(p, 'Forearm', -0.55, 0, -0.12);
  sym(p, 'Hand', 0.15, 0, 0);
  return p;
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
  const p = { Spine: [0.25, 0, 0], Chest: [0.1, 0, 0], Head: [-0.2, 0, 0] };
  p.ThighL = [-1.1, 0, 0.1]; p.ShinL = [1.2, 0, 0];
  p.ThighR = [-0.3, 0, -0.05]; p.ShinR = [0.5, 0, 0];
  sym(p, 'UpperArm', -0.6, 0, 0.15);
  sym(p, 'Forearm', -0.4, 0, 0);
  return p;
}

// 盘坐
export function crossLegPose() {
  const p = { Spine: [0.08, 0, 0], Head: [-0.05, 0, 0] };
  p.ThighL = [-1.5, 0.7, 0, 1.35];
  p.ThighR = [-1.62, -0.7, 0, -1.35];
  sym(p, 'Shin', 1.9, 0, 0);
  sym(p, 'Foot', 0.5, 0, 0);
  sym(p, 'UpperArm', -0.4, 0, -0.05);
  sym(p, 'Forearm', -0.6, 0, 0);
  return p;
}

// 仰卧
export function supinePose() {
  const p = { Neck: [0.12, 0, 0], Head: [0.08, 0, 0] };
  sym(p, 'UpperArm', 0, 0, -0.12);
  sym(p, 'Forearm', -0.15, 0, 0);
  sym(p, 'Thigh', -0.04, 0, 0.02);
  sym(p, 'Shin', 0.06, 0, 0);
  sym(p, 'Foot', 0.75, 0, 0);
  return p;
}

// 躺椅斜靠：髋部弯曲，腿沿椅面伸展
export function loungePose(hipBend) {
  const p = { Spine: [0.05, 0, 0], Chest: [0.04, 0, 0], Neck: [0.1, 0, 0], Head: [0.08, 0, 0] };
  sym(p, 'Thigh', -hipBend, 0, 0.04);
  sym(p, 'Shin', 0.08, 0, 0);
  sym(p, 'Foot', 0.3, 0, 0);
  sym(p, 'UpperArm', 0.05, 0, -0.05);
  sym(p, 'Forearm', -0.25, 0, 0);
  return p;
}
