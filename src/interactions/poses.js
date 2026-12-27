import { sym } from '../character/rig.js';

// 坐姿：大腿水平前伸，小腿自然下垂，双手放在腿上
export function sitPose(lean = 0.06) {
  const p = { Pelvis: [-0.05, 0, 0], Spine: [lean, 0, 0], Chest: [lean * 0.6, 0, 0], Neck: [-lean * 0.5, 0, 0], Head: [-0.04, 0, 0] };
  sym(p, 'Thigh', -1.48, 0, 0.06);
  sym(p, 'Shin', 1.38, 0, 0);
  sym(p, 'Foot', 0.25, 0, 0);
  sym(p, 'UpperArm', -0.35, 0, -0.08);
  sym(p, 'Forearm', -0.75, 0, -0.1);
  sym(p, 'Hand', 0.2, 0, 0);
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
  sym(p, 'UpperArm', 0, 0, -0.2);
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
