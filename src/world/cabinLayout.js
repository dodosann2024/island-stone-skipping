import { SCALE } from '../config/scale.js';

// 木屋外观实测数据（在 1.15 倍模型坐标下量取），统一换算到当前比例
export const K = SCALE.cabin.exteriorScale / 1.15;
const k = (v) => v * K;

// 室内地面原点在木屋局部坐标中的位置
export const CABIN_ORIGIN = { x: k(-0.04), y: k(0.66), z: k(-0.64) };
export const CABIN_RIDGE = k(4.22) - CABIN_ORIGIN.y;

const PAD = 0.008;
// a0..a1 为沿墙方向（前墙为 x，侧墙为 z），d 为窗洞所在墙面深度
const RAW = {
  front: { wall: 'front', a0: 0.466, a1: 0.91, y0: 1.504, y1: 1.984, d: 0.982 },
  door: { wall: 'front', a0: -0.68, a1: -0.356, y0: 1.582, y1: 1.924, d: 0.998 },
  attic: { wall: 'front', a0: -0.284, a1: 0.146, y0: 3.268, y1: 3.638, d: 1.043 },
  left: { wall: 'left', a0: -0.906, a1: -0.25, y0: 1.472, y1: 2.07, d: -1.593 },
  right: { wall: 'right', a0: -0.902, a1: -0.246, y0: 1.468, y1: 2.058, d: 1.515 },
};
export const CABIN_WINDOWS = Object.fromEntries(Object.entries(RAW).map(([n, w]) => {
  const a0 = k(w.a0 - PAD), a1 = k(w.a1 + PAD), y0 = k(w.y0 - PAD), y1 = k(w.y1 + PAD), d = k(w.d);
  const side = w.wall !== 'front';
  const cx = side ? d : (a0 + a1) / 2, cz = side ? (a0 + a1) / 2 : d, cy = (y0 + y1) / 2;
  return [n, { name: n, wall: w.wall, w: a1 - a0, h: y1 - y0, x: cx, y: cy, z: cz,
    // 室内坐标
    ix: cx - CABIN_ORIGIN.x, iy: cy - CABIN_ORIGIN.y, iz: cz - CABIN_ORIGIN.z }];
}));

export const CABIN_DOOR_X = k(-0.495);
export const CABIN_DOOR = { x0: k(-0.815), x1: k(-0.175), y0: k(0.72), y1: k(2.17), z: k(1.03) };

// 门廊与台阶（木屋局部坐标）
export const PORCH = {
  deck: { x0: k(-1.55), x1: k(1.22), z0: k(1.1), z1: k(2.12), y: k(0.66) },
  steps: [
    { x0: k(-0.26), x1: k(0.58), z0: k(2.08), z1: k(2.3), y: k(0.495) },
    { x0: k(-0.26), x1: k(0.58), z0: k(2.3), z1: k(2.48), y: k(0.33) },
    { x0: k(-0.26), x1: k(0.58), z0: k(2.48), z1: k(2.68), y: k(0.165) },
  ],
  // 实心碰撞：[x0, x1, z0, z1]
  walls: [
    [k(-1.86), k(1.8), k(-2.46), k(1.14)], // 木屋主体与石基
    [k(-1.42), k(-1.26), k(1.1), k(2.12)], // 左侧栏杆
    [k(0.98), k(1.16), k(1.1), k(2.02)], // 右侧栏杆
    [k(-1.56), k(-0.38), k(2.0), k(2.16)], // 前左栏杆
    [k(0.74), k(1.22), k(1.86), k(2.04)], // 前右栏杆
    [k(-1.38), k(-1.23), k(1.9), k(2.04)], // 左角柱
    [k(0.97), k(1.2), k(1.87), k(2.03)], // 右角柱
    [k(-0.4), k(-0.27), k(2.14), k(2.7)], // 左梯梁
    [k(0.59), k(0.73), k(2.1), k(2.7)], // 右梯梁
  ],
};
