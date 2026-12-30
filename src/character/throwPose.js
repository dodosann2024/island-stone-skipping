import * as THREE from 'three';
import { BONES, RIG_REST, rigQuat, FINGER_CURL, FINGERS } from './rig.js';
import { Pose, ankleFor, curve } from './clips.js';

const D = Math.PI / 180;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0) => rigQuat([x, y, z]);
const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };

// 八阶段打水漂动作时间轴（参考真人视频 2.27s 基准）
// 蓄力慢、释放快、随动与恢复自然；实际挥臂速度随力度连续缩放
export const THROW_TIMELINE = {
  duration: 2.27,
  fps: 60,
  stages: {
    prep: [0.00, 0.30],      // 阶段一：准备（侧身宽站距微屈膝）
    lower: [0.30, 0.60],     // 阶段二：降低重心（双膝屈曲+前倾侧倾）
    coil: [0.60, 1.05],      // 阶段三：侧身蓄力（右肩后拉低位蓄力，重心偏右脚）
    drive: [1.05, 1.20],     // 阶段四：下肢与腰胯发力（后脚蹬地，骨盆先转，重心前移）
    sweep: [1.20, 1.40],     // 阶段五：低位侧手横扫（肩带臂沿低位水平弧线外侧甩出）
    release: 1.40,           // 阶段六：石片释放事件（手腕快拨+食指弹出，低位脱手）
    follow: [1.40, 1.75],    // 阶段七：自然随动（右臂惯性扫向体前，后脚跟抬起）
    recover: [1.75, 2.27],   // 阶段八：恢复平衡（自然起身看水漂，无缝衔接 Idle）
  },
  release: 1.40,
};

// 挥臂速率随力度连续变化：轻抛舒缓、满力爆发甩鞭
export function throwRate(power = 1, tSec = 1.25) {
  const pf = clamp01(power);
  // 轻抛保持正常节奏（不做慢动作），力度越大挥臂越快
  if (tSec >= THROW_TIMELINE.stages.drive[0] - 1e-4 && tSec < THROW_TIMELINE.release) {
    return mix(1.0, 2.1, pf);
  }
  if (tSec >= THROW_TIMELINE.release && tSec < THROW_TIMELINE.stages.follow[1]) {
    return mix(1.0, 1.6, pf);
  }
  return 1.0;
}

// 满力（power = 1）八阶段关键姿态：更深蓄力、更大挥臂弧度、更充分转体与随动
const KEYFRAMES_FULL = [
  {
    t: 0.00,
    knee: 34, hip: -26, chest: -32, lean: 14, side: 5, shift: -0.02, heel: 0.0,
    shR: [0, 0, 0.04],
    ru: [-0.34, -0.90, -0.18], rf: [-0.14, -0.82, 0.50],
    lu: [0.34, -0.86, 0.34], lf: [0.16, -0.62, 0.74],
    palmR: [0.30, 0.55, 0.10], handDirR: [-0.10, -0.55, 0.82],
    headYaw: 0, headPitch: 0.08,
  },
  {
    t: 0.30,
    knee: 50, hip: -36, chest: -46, lean: 24, side: 10, shift: -0.04, heel: 0.0,
    shR: [0.02, -0.06, 0.08],
    ru: [-0.44, -0.83, -0.30], rf: [-0.24, -0.77, 0.46],
    lu: [0.38, -0.76, 0.50], lf: [0.14, -0.44, 0.88],
    palmR: [0.22, 0.78, 0.05], handDirR: [-0.16, -0.45, 0.88],
    headYaw: 0, headPitch: 0.10,
  },
  {
    t: 0.60,
    knee: 84, hip: -46, chest: -62, lean: 40, side: 20, shift: -0.08, heel: 0.02,
    shR: [0.04, -0.12, 0.15],
    ru: [-0.52, -0.74, -0.48], rf: [-0.38, -0.72, 0.14],
    lu: [0.36, -0.66, 0.66], lf: [0.10, -0.32, 0.94],
    palmR: [0.12, 0.90, -0.05], handDirR: [-0.32, -0.36, 0.87],
    headYaw: 0, headPitch: 0.12,
  },
  {
    t: 1.05,
    knee: 96, hip: -52, chest: -76, lean: 46, side: 26, shift: -0.12, heel: 0.06,
    shR: [0.06, -0.26, 0.20],
    ru: [-0.58, -0.66, -0.64], rf: [-0.48, -0.64, -0.38],
    lu: [0.30, -0.58, 0.76], lf: [0.02, -0.22, 0.97],
    palmR: [0.04, 0.95, -0.12], handDirR: [-0.48, -0.32, 0.82],
    headYaw: 0, headPitch: 0.14,
  },
  {
    t: 1.20,
    knee: 98, hip: 8, chest: -42, lean: 50, side: 32, shift: 0.02, heel: 0.26,
    shR: [0.05, -0.16, 0.27],
    ru: [-0.58, -0.74, -0.46], rf: [-0.48, -0.72, -0.14],
    lu: [0.50, -0.66, 0.42], lf: [0.24, -0.42, 0.83],
    palmR: [0.02, 0.97, -0.05], handDirR: [-0.46, -0.26, 0.85],
    headYaw: 0, headPitch: 0.15,
  },
  {
    t: 1.32,
    knee: 95, hip: 20, chest: -4, lean: 52, side: 35, shift: 0.07, heel: 0.36,
    shR: [0.07, 0.08, 0.29],
    ru: [-0.62, -0.74, 0.20], rf: [-0.50, -0.58, 0.64],
    lu: [0.58, -0.72, -0.08], lf: [0.28, -0.56, 0.74],
    palmR: [0.00, 0.98, 0.05], handDirR: [-0.50, -0.28, 0.82],
    headYaw: 0, headPitch: 0.14,
  },
  {
    t: 1.40,
    knee: 90, hip: 26, chest: 20, lean: 48, side: 33, shift: 0.10, heel: 0.44,
    shR: [0.08, 0.20, 0.25],
    ru: [-0.58, -0.74, 0.34], rf: [-0.46, -0.40, 0.79],
    lu: [0.54, -0.76, -0.30], lf: [0.24, -0.60, 0.72],
    palmR: [0.00, 0.99, 0.05], handDirR: [0.16, -0.08, 0.98],
    headYaw: 0, headPitch: 0.12,
  },
  {
    t: 1.56,
    knee: 64, hip: 32, chest: 36, lean: 30, side: 14, shift: 0.13, heel: 0.58,
    shR: [0.08, 0.28, 0.06],
    ru: [-0.10, -0.50, 0.86], rf: [0.58, -0.10, 0.81],
    lu: [0.50, -0.80, -0.38], lf: [0.20, -0.64, 0.70],
    palmR: [-0.34, 0.88, 0.22], handDirR: [0.74, 0.08, 0.67],
    headYaw: 0, headPitch: 0.08,
  },
  {
    t: 1.75,
    knee: 50, hip: 26, chest: 32, lean: 20, side: 5, shift: 0.10, heel: 0.46,
    shR: [0.04, 0.16, 0.02],
    ru: [0.06, -0.54, 0.84], rf: [0.70, -0.14, 0.70],
    lu: [0.44, -0.84, -0.28], lf: [0.18, -0.72, 0.65],
    palmR: [-0.48, 0.78, 0.26], handDirR: [0.80, -0.08, 0.59],
    headYaw: 0, headPitch: 0.06,
  },
  {
    t: 2.02,
    knee: 24, hip: 10, chest: 14, lean: 9, side: 2, shift: 0.04, heel: 0.10,
    shR: [0, 0.04, 0],
    ru: [-0.16, -0.94, 0.28], rf: [-0.04, -0.92, 0.38],
    lu: [0.24, -0.95, 0.06], lf: [0.12, -0.92, 0.34],
    palmR: [0.82, -0.50, 0.25], handDirR: [-0.05, -0.92, 0.38],
    headYaw: 0, headPitch: 0.04,
  },
  {
    t: 2.27,
    knee: 12, hip: 0, chest: 0, lean: 3, side: 0, shift: 0.0, heel: 0.0,
    shR: [0, 0, 0],
    ru: [-0.22, -0.97, 0.04], rf: [-0.14, -0.97, 0.18],
    lu: [0.22, -0.97, 0.04], lf: [0.14, -0.97, 0.18],
    palmR: [0.95, -0.25, 0.10], handDirR: [-0.10, -0.98, 0.16],
    headYaw: 0, headPitch: 0.03,
  },
];

// 轻抛（power = 0）八阶段关键姿态：短促放松、轻微屈膝转体、紧凑小弧度前送与轻缓随动
const KEYFRAMES_LIGHT = [
  {
    t: 0.00,
    knee: 22, hip: -14, chest: -18, lean: 8, side: 3, shift: -0.01, heel: 0.0,
    shR: [0, 0, 0.02],
    ru: [-0.28, -0.94, -0.06], rf: [-0.14, -0.84, 0.52],
    lu: [0.28, -0.92, 0.22], lf: [0.14, -0.78, 0.60],
    palmR: [0.28, 0.65, 0.10], handDirR: [-0.08, -0.52, 0.85],
    headYaw: 0, headPitch: 0.08,
  },
  {
    t: 0.30,
    knee: 28, hip: -18, chest: -24, lean: 12, side: 5, shift: -0.02, heel: 0.0,
    shR: [0.01, -0.02, 0.04],
    ru: [-0.30, -0.93, -0.10], rf: [-0.16, -0.84, 0.46],
    lu: [0.28, -0.90, 0.28], lf: [0.14, -0.72, 0.66],
    palmR: [0.20, 0.82, 0.05], handDirR: [-0.12, -0.44, 0.89],
    headYaw: 0, headPitch: 0.09,
  },
  {
    t: 0.60,
    knee: 36, hip: -22, chest: -28, lean: 16, side: 8, shift: -0.03, heel: 0.0,
    shR: [0.02, -0.04, 0.06],
    ru: [-0.32, -0.92, -0.16], rf: [-0.20, -0.84, 0.34],
    lu: [0.28, -0.88, 0.34], lf: [0.14, -0.68, 0.70],
    palmR: [0.12, 0.90, 0.00], handDirR: [-0.18, -0.36, 0.92],
    headYaw: 0, headPitch: 0.10,
  },
  {
    t: 1.05,
    knee: 40, hip: -24, chest: -32, lean: 18, side: 10, shift: -0.03, heel: 0.02,
    shR: [0.02, -0.06, 0.08],
    ru: [-0.35, -0.91, -0.20], rf: [-0.24, -0.85, 0.24],
    lu: [0.28, -0.86, 0.38], lf: [0.12, -0.64, 0.74],
    palmR: [0.08, 0.95, -0.04], handDirR: [-0.22, -0.32, 0.92],
    headYaw: 0, headPitch: 0.11,
  },
  {
    t: 1.20,
    knee: 42, hip: -6, chest: -16, lean: 20, side: 11, shift: 0.00, heel: 0.06,
    shR: [0.02, -0.02, 0.10],
    ru: [-0.34, -0.92, -0.08], rf: [-0.20, -0.82, 0.44],
    lu: [0.30, -0.88, 0.26], lf: [0.14, -0.72, 0.66],
    palmR: [0.04, 0.97, 0.00], handDirR: [-0.18, -0.26, 0.95],
    headYaw: 0, headPitch: 0.11,
  },
  {
    t: 1.32,
    knee: 40, hip: 2, chest: -2, lean: 20, side: 12, shift: 0.02, heel: 0.08,
    shR: [0.03, 0.02, 0.10],
    ru: [-0.32, -0.92, 0.10], rf: [-0.12, -0.72, 0.68],
    lu: [0.30, -0.90, 0.12], lf: [0.16, -0.78, 0.60],
    palmR: [0.02, 0.98, 0.04], handDirR: [-0.16, -0.22, 0.96],
    headYaw: 0, headPitch: 0.10,
  },
  {
    t: 1.40,
    knee: 38, hip: 8, chest: 8, lean: 18, side: 10, shift: 0.03, heel: 0.10,
    shR: [0.03, 0.05, 0.08],
    ru: [-0.26, -0.91, 0.24], rf: [-0.02, -0.58, 0.81],
    lu: [0.28, -0.92, 0.04], lf: [0.14, -0.82, 0.56],
    palmR: [0.00, 0.99, 0.05], handDirR: [0.12, -0.08, 0.99],
    headYaw: 0, headPitch: 0.09,
  },
  {
    t: 1.56,
    knee: 30, hip: 12, chest: 16, lean: 12, side: 5, shift: 0.04, heel: 0.12,
    shR: [0.02, 0.06, 0.03],
    ru: [-0.16, -0.86, 0.44], rf: [0.16, -0.60, 0.78],
    lu: [0.26, -0.94, -0.02], lf: [0.14, -0.86, 0.48],
    palmR: [-0.12, 0.92, 0.18], handDirR: [0.24, -0.14, 0.96],
    headYaw: 0, headPitch: 0.06,
  },
  {
    t: 1.75,
    knee: 24, hip: 8, chest: 10, lean: 8, side: 2, shift: 0.03, heel: 0.08,
    shR: [0.01, 0.04, 0.01],
    ru: [-0.14, -0.90, 0.36], rf: [0.10, -0.74, 0.66],
    lu: [0.24, -0.95, 0.00], lf: [0.14, -0.88, 0.44],
    palmR: [-0.10, 0.78, 0.20], handDirR: [0.16, -0.42, 0.89],
    headYaw: 0, headPitch: 0.05,
  },
  {
    t: 2.02,
    knee: 16, hip: 4, chest: 5, lean: 5, side: 1, shift: 0.01, heel: 0.03,
    shR: [0, 0.02, 0],
    ru: [-0.18, -0.95, 0.18], rf: [-0.08, -0.94, 0.30],
    lu: [0.23, -0.96, 0.04], lf: [0.13, -0.94, 0.28],
    palmR: [0.82, -0.45, 0.20], handDirR: [-0.06, -0.94, 0.30],
    headYaw: 0, headPitch: 0.04,
  },
  {
    t: 2.27,
    knee: 12, hip: 0, chest: 0, lean: 3, side: 0, shift: 0.0, heel: 0.0,
    shR: [0, 0, 0],
    ru: [-0.22, -0.97, 0.04], rf: [-0.14, -0.97, 0.18],
    lu: [0.22, -0.97, 0.04], lf: [0.14, -0.97, 0.18],
    palmR: [0.95, -0.25, 0.10], handDirR: [-0.10, -0.98, 0.16],
    headYaw: 0, headPitch: 0.03,
  },
];

// 固定栈桥双脚站位（宽大前后错步，整个投掷过程双脚贴地零滑动）
const STANCE = { stride: 0.27, wide: 0.15 };

const SCALAR_KEYS = ['knee', 'hip', 'chest', 'lean', 'side', 'shift', 'heel', 'headYaw', 'headPitch'];
const VEC_KEYS = ['shR', 'ru', 'rf', 'lu', 'lf', 'palmR', 'handDirR'];

function buildCurves(kfs) {
  const dur = THROW_TIMELINE.duration;
  const out = {};
  for (const name of SCALAR_KEYS) out[name] = kfs.map((k) => [k.t / dur, k[name]]);
  for (const name of VEC_KEYS) out[name] = [0, 1, 2].map((i) => kfs.map((k) => [k.t / dur, k[name][i]]));
  return out;
}

const CURVES_LIGHT = buildCurves(KEYFRAMES_LIGHT);
const CURVES_FULL = buildCurves(KEYFRAMES_FULL);

function evalParamsAt(tSec, power = 1) {
  const u = clamp01(tSec / THROW_TIMELINE.duration);
  const pf = smooth(clamp01(power));
  const k = {};
  for (const name of SCALAR_KEYS) {
    k[name] = mix(curve(CURVES_LIGHT[name], u, false), curve(CURVES_FULL[name], u, false), pf);
  }
  for (const name of VEC_KEYS) {
    k[name] = [0, 1, 2].map((i) => mix(curve(CURVES_LIGHT[name][i], u, false), curve(CURVES_FULL[name][i], u, false), pf));
  }
  k.knee = Math.max(8, Math.min(104, k.knee));
  k.heel = Math.max(0, Math.min(0.65, k.heel));
  // 手指释放精确时间窗：1.37s 开始快速拨指，约 1.44s 完全展开，随后过渡到放松
  if (tSec < 1.37) k.finger = 0;
  else if (tSec < 1.44) k.finger = smooth((tSec - 1.37) / 0.07);
  else if (tSec < 1.75) k.finger = 1 + smooth((tSec - 1.44) / 0.31);
  else k.finger = 2;
  // 蓄腕保持到横扫末段，再在释放前约 80ms 内快速摔腕（力度越大，后扣越深、甩腕越干脆）
  {
    const cock = [mix(-0.42, -0.96, pf), mix(-0.24, -0.26, pf), mix(0.86, 0.12, pf)];
    const snap = [0.16, -0.06, 0.98];
    const hold = (a, b, s) => a.map((v, i) => v + (b[i] - v) * s);
    if (tSec >= 1.02 && tSec < 1.33) {
      const w = smooth((tSec - 1.02) / 0.05);
      k.handDirR = hold(k.handDirR, cock, w);
    } else if (tSec >= 1.33 && tSec < 1.42) {
      const w = smooth((tSec - 1.33) / 0.09);
      k.handDirR = hold(cock, snap, w);
    } else if (tSec >= 1.42 && tSec < 1.56) {
      const w = smooth((tSec - 1.42) / 0.14);
      k.handDirR = hold(snap, k.handDirR, w);
    }
  }
  return k;
}

// 构造单帧全身骨骼姿态（仅修改骨骼四元数与骨盆位移，绝不改变骨骼长度）
function buildPose(k) {
  const p = new Pose();
  const R = RIG_REST;
  const L1 = R.LeftUpLeg.distanceTo(R.LeftLeg);
  const L2 = R.LeftLeg.distanceTo(R.LeftFoot);
  const reach = Math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(k.knee * D));
  const body = (lean, yaw, side) => Q(lean * D, 0, side * D).multiply(Q(0, yaw * D, 0));

  p.setWorld('Hips', body(k.lean * 0.36, k.hip, k.side * 0.22));

  // 固定双脚落点：左脚在前指向水面，右脚在后近垂直，后脚跟抬起时绕前脚掌旋转，鞋底零滑动
  const feet = {
    Left: { x: R.LeftUpLeg.x + STANCE.wide, z: STANCE.stride, yaw: -0.20, pitch: 0 },
    Right: { x: R.RightUpLeg.x - STANCE.wide, z: -STANCE.stride, yaw: -0.90 + k.heel * 0.50, pitch: k.heel },
  };
  const ank = {};
  for (const S of ['Left', 'Right']) {
    const f = feet[S];
    ank[S] = ankleFor(V(f.x, 0, f.z), f.pitch, f.yaw);
  }
  p.off.set(0, 0, k.shift);

  let drop = 0;
  for (const S of ['Left', 'Right']) {
    const h = p.wp(S + 'UpLeg');
    const hz = Math.hypot(ank[S].x - h.x, ank[S].z - h.z);
    const want = ank[S].y + Math.sqrt(Math.max(0.015, reach * reach - hz * hz));
    drop = Math.min(drop, want - h.y);
  }
  p.off.y = drop;

  const chain = [['Spine', 0.30], ['Spine1', 0.66], ['Chest', 1.0]];
  for (const [b, frac] of chain) {
    p.setWorld(
      b,
      body(
        k.lean * mix(0.36, 1.0, frac),
        mix(k.hip, k.chest, frac),
        k.side * mix(0.22, 1.0, frac),
      ),
    );
  }

  p.q.RightShoulder.copy(Q(k.shR[0], k.shR[1], k.shR[2]));

  const look = Q(k.headPitch, k.headYaw, 0);
  const c = p.wq('Chest');
  const rel = c.clone().invert().multiply(look);
  const half = new THREE.Quaternion().slerp(rel, 0.48);
  p.q.Neck.copy(half);
  p.q.Head.copy(half.clone().invert().multiply(rel));

  for (const [S, s] of [['Left', 1], ['Right', -1]]) {
    const f = feet[S];
    const pole = V(Math.sin(f.yaw) + s * 0.24, 0, Math.cos(f.yaw));
    p.leg(S, ank[S], Q(f.pitch, f.yaw, 0), pole);
    p.set(S + 'ToeBase', -f.pitch * 0.85);
  }

  p.armDirs('Right', V(...k.ru), V(...k.rf), V(...k.palmR), V(...k.handDirR));
  p.armDirs('Left', V(...k.lu), V(...k.lf), V(-1, -0.45, 0));

  return p;
}

// 右手打水漂三指握持 + 食指弹出释放（中指托底、拇指压顶、食指包边并在释放瞬间弹开）
const FINGER_SHAPES = {
  stoneGrip: {
    Index: [24.3, 66.1, 46],
    Middle: [26.5, 15, 19.2],
    Ring: [42.6, 55.4, 34.1],
    Pinky: [46.9, 59.7, 35.8],
    Thumb: [3.5, 0, 5],
    opp: 10,
    spread: 0,
    abd: { Thumb: 4.9, Index: 10, Middle: -14, Ring: 4, Pinky: 6 },
    twist: { Thumb: 0.4, Index: -10 },
  },
  stoneRelease: {
    Index: [4, 6, 4],
    Middle: [14, 18, 12],
    Ring: [28, 34, 22],
    Pinky: [34, 40, 26],
    Thumb: [4, 6, 5],
    opp: 12,
    spread: 6,
  },
  stoneRelax: {
    Index: [18, 22, 15],
    Middle: [24, 28, 18],
    Ring: [30, 34, 22],
    Pinky: [36, 40, 25],
    Thumb: [10, 14, 12],
    opp: 14,
    spread: 0,
  },
};

const about = (axis, deg) => new THREE.Quaternion().setFromAxisAngle(axis, deg * D);

function buildFingerQuats(shapeName) {
  const c = FINGER_CURL.Right;
  if (!c) return null;
  const H = FINGER_SHAPES[shapeName];
  const out = {};
  FINGERS.forEach((f, fi) => {
    for (let i = 1; i <= 3; i++) {
      const s = c.segs[f + i];
      if (!s) continue;
      const toward = f === 'Thumb' ? c.palm.clone().addScaledVector(c.across, -0.8).normalize() : c.palm;
      const ax = new THREE.Vector3().crossVectors(s.d, toward).normalize();
      const q = about(ax, H[f][i - 1]);
      if (i === 1) {
        if (H.twist?.[f]) q.premultiply(about(s.d, H.twist[f]));
        if (H.abd?.[f]) q.premultiply(about(c.palm, H.abd[f]));
        if (f === 'Thumb') q.premultiply(about(c.dir, -H.opp));
        else if (H.spread) q.premultiply(about(c.palm, (fi - 2.5) * H.spread));
      }
      out['RightHand' + f + i] = q;
    }
  });
  return out;
}

const GRIP_CENTER = [0.0228, 0.0573, 0.119];
const GRIP_NORMAL = [0.8, 1, -0.4945];
const GRIP_ROLL = 0.5684;
export const STONE_THICKNESS = 0.68;
let _grip = null;
export function stoneGripTransform() {
  const c = FINGER_CURL.Right;
  if (!c) return null;
  if (_grip) return _grip;
  const local = ([a, p, d]) => V().addScaledVector(c.across, a).addScaledVector(c.palm, p).addScaledVector(c.dir, d);
  const n = V(...GRIP_NORMAL).normalize();
  const N = local([n.x, n.y, n.z]).normalize();
  const X = c.dir.clone().addScaledVector(N, -c.dir.dot(N)).normalize().applyAxisAngle(N, GRIP_ROLL);
  const Z = V().crossVectors(X, N).normalize();
  const quaternion = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, N, Z));
  return (_grip = { position: local(GRIP_CENTER), quaternion });
}

// 按 5 档力度烘焙 60 Hz THREE.AnimationClip，运行时按连续 power 在相邻档间平滑球面插值
const POWER_BANDS = [0, 0.25, 0.5, 0.75, 1.0];
let _bandCache = null;

function bakeBand(power) {
  const dur = THROW_TIMELINE.duration;
  const steps = Math.round(dur * THROW_TIMELINE.fps);
  const times = [];
  const bodyBones = BONES.filter((b) => b !== 'Root');
  const qTracks = Object.fromEntries(bodyBones.map((b) => [b, []]));
  const hipPos = [];

  const qGrip = buildFingerQuats('stoneGrip');
  const qRel = buildFingerQuats('stoneRelease');
  const qRelax = buildFingerQuats('stoneRelax');
  const fingerBones = qGrip ? Object.keys(qGrip) : [];
  const fTracks = Object.fromEntries(fingerBones.map((b) => [b, []]));
  const tmpQ = new THREE.Quaternion();

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * dur;
    times.push(t);
    const k = evalParamsAt(t, power);
    const p = buildPose(k);

    for (const b of bodyBones) {
      const q = p.q[b];
      qTracks[b].push(q.x, q.y, q.z, q.w);
    }
    hipPos.push(
      RIG_REST.Hips.x + p.off.x,
      RIG_REST.Hips.y + p.off.y,
      RIG_REST.Hips.z + p.off.z,
    );

    for (const fb of fingerBones) {
      if (k.finger <= 1) tmpQ.slerpQuaternions(qGrip[fb], qRel[fb], k.finger);
      else tmpQ.slerpQuaternions(qRel[fb], qRelax[fb], k.finger - 1);
      fTracks[fb].push(tmpQ.x, tmpQ.y, tmpQ.z, tmpQ.w);
    }
  }

  const tracks = [new THREE.VectorKeyframeTrack('Hips.position', times, hipPos)];
  for (const b of bodyBones) {
    tracks.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', times, qTracks[b]));
  }
  for (const fb of fingerBones) {
    tracks.push(new THREE.QuaternionKeyframeTrack(fb + '.quaternion', times, fTracks[fb]));
  }

  const clip = new THREE.AnimationClip(`StoneSkipThrow_${Math.round(power * 100)}`, dur, tracks);
  const samplers = tracks.map((tr) => {
    const [bone, prop] = tr.name.split('.');
    return { bone, prop, isFinger: bone.startsWith('RightHand') && bone !== 'RightHand', interp: tr.createInterpolant() };
  });
  return { power, clip, samplers };
}

function ensureBands() {
  if (!_bandCache) _bandCache = POWER_BANDS.map((p) => bakeBand(p));
  return _bandCache;
}

export function getThrowClip(power = 1) {
  const bands = ensureBands();
  const idx = Math.round(clamp01(power) * (bands.length - 1));
  return bands[idx].clip;
}

function sampleBand(band, t) {
  const p = new Pose();
  const fingers = {};
  for (const s of band.samplers) {
    const v = s.interp.evaluate(t);
    if (s.prop === 'position') {
      p.off.set(v[0] - RIG_REST.Hips.x, v[1] - RIG_REST.Hips.y, v[2] - RIG_REST.Hips.z);
    } else if (s.isFinger) {
      fingers[s.bone] = new THREE.Quaternion(v[0], v[1], v[2], v[3]).normalize();
    } else if (p.q[s.bone]) {
      p.q[s.bone].set(v[0], v[1], v[2], v[3]).normalize();
    }
  }
  return { pose: p, fingers };
}

// 从烘焙的 THREE.AnimationClip 按秒与连续力度采样身体姿态与右手手指四元数
export function sampleThrowClip(tSec, power = 1) {
  const bands = ensureBands();
  const t = Math.max(0, Math.min(THROW_TIMELINE.duration, tSec));
  const f = clamp01(power) * (bands.length - 1);
  const i0 = Math.floor(f);
  const i1 = Math.min(bands.length - 1, i0 + 1);
  const a = sampleBand(bands[i0], t);
  const w = f - i0;
  if (i0 === i1 || w < 1e-4) {
    return { pose: a.pose, dict: a.pose.toDict(), fingers: a.fingers };
  }
  const b = sampleBand(bands[i1], t);
  const p = new Pose();
  p.off.copy(a.pose.off).lerp(b.pose.off, w);
  for (const bn of Object.keys(a.pose.q)) {
    p.q[bn].copy(a.pose.q[bn]).slerp(b.pose.q[bn], w).normalize();
  }
  const fingers = {};
  for (const fn of Object.keys(a.fingers)) {
    fingers[fn] = a.fingers[fn].clone().slerp(b.fingers[fn], w).normalize();
  }
  return { pose: p, dict: p.toDict(), fingers };
}

export function applyThrowRightHand(rig, fingers) {
  if (!rig?.fingers || !fingers) return;
  for (const [name, q] of Object.entries(fingers)) {
    const b = rig.fingers[name];
    if (b) b.quaternion.copy(q);
  }
}

export function chargePose(power, t = 0) {
  const tSec = mix(0.30, 1.05, smooth(power));
  return sampleThrowClip(tSec, power).dict;
}
export function whipPose(power) {
  return sampleThrowClip(THROW_TIMELINE.release, power).dict;
}
export function followPose(power) {
  return sampleThrowClip(1.65, power).dict;
}
export function throwPose(power, u) {
  const tSec = mix(1.05, THROW_TIMELINE.release, clamp01(u));
  return sampleThrowClip(tSec, power).dict;
}
