import { SCALE } from '../config/scale.js';

const S = SCALE.child.modelScale;
const THIGH = 0.1204 * S, SHIN = 0.1131 * S, HIP = 0.305 * S, ANKLE = 0.072 * S;

// 8 相位步态：初始触地、承重反应、支撑中期、支撑末期、预摆、摆动初期、摆动中期、摆动末期
export const GAIT_PHASES = ['初始触地', '承重反应', '支撑中期', '支撑末期', '预摆', '摆动初期', '摆动中期', '摆动末期'];

function legIK(dz, dy) {
  // dz 向前，dy 向下（髋到踝）
  const maxR = (THIGH + SHIN) * 0.995;
  const d = Math.min(Math.max(Math.hypot(dz, dy), 0.05), maxR);
  const base = Math.atan2(dz, dy);
  const a = Math.acos(Math.min(1, Math.max(-1, (THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d))));
  const k = Math.acos(Math.min(1, Math.max(-1, (THIGH * THIGH + SHIN * SHIN - d * d) / (2 * THIGH * SHIN))));
  const thigh = -(base + a);
  const knee = Math.PI - k;
  return { thigh, knee };
}

const smooth = (t) => t * t * (3 - 2 * t);

// phase: 0..1 一个完整周期；stride: 一个周期前进距离
export function gaitPose(phase, stride, amount, jog = 0, ground = null) {
  const pose = {};
  const duty = 0.62 - jog * 0.14;
  const reach = stride * duty; // 支撑期脚相对身体后退的距离
  const bob = (0.012 + jog * 0.012) * amount;
  const drop = 0.018 * amount + jog * 0.012 * amount;
  // ground 可以是函数 (side, z) => 相对高度，按每只脚的落点采样
  const feet = {};
  for (const [side, off] of [['L', 0], ['R', 0.5]]) {
    const p = (phase + off) % 1;
    const z = (p < duty ? reach * (0.5 - p / duty) : reach * (-0.5 + smooth((p - duty) / (1 - duty)))) * amount;
    feet[side] = !ground ? 0 : typeof ground === 'function' ? ground(side, z) : ground[side];
  }
  const low = Math.min(0, feet.L, feet.R);
  const pelvisY = low - drop + Math.cos(phase * Math.PI * 4) * -bob * 0.5 + bob * 0.5;
  const sway = Math.sin(phase * Math.PI * 2) * 0.012 * amount;
  pose.offset = [sway, pelvisY, 0];
  const twist = Math.sin(phase * Math.PI * 2) * 0.12 * amount;
  pose.Pelvis = [0.03 * amount, -twist * 0.6, Math.sin(phase * Math.PI * 2) * 0.04 * amount];
  pose.Spine = [(0.04 + jog * 0.08) * amount, twist * 0.5, 0];
  pose.Chest = [0.02 * amount, twist * 0.7, 0];
  pose.Head = [-0.04 * amount, -twist * 0.5, 0];

  for (const [side, off, sg] of [['L', 0, 1], ['R', 0.5, -1]]) {
    const p = (phase + off) % 1;
    let z, lift = 0, pitch = 0;
    if (p < duty) {
      const u = p / duty;
      z = reach * (0.5 - u);
      // 脚跟触地 → 全脚掌 → 蹬离
      if (u < 0.15) pitch = -0.25 * (1 - u / 0.15);
      else if (u > 0.7) { const k = (u - 0.7) / 0.3; pitch = 0.45 * k; lift = 0.02 * k; }
    } else {
      const u = (p - duty) / (1 - duty);
      z = reach * (-0.5 + smooth(u));
      lift = Math.sin(u * Math.PI) * (0.05 + jog * 0.04) + 0.02 * (1 - u);
      pitch = 0.45 * (1 - u) - 0.25 * u;
    }
    z *= amount; lift *= amount; pitch *= amount;
    const dy = HIP + pelvisY - ANKLE - lift - feet[side];
    const { thigh, knee } = amount > 0.001 ? legIK(z, dy) : { thigh: 0, knee: 0 };
    pose['Thigh' + side] = [thigh, 0, 0];
    pose['Shin' + side] = [knee, 0, 0];
    pose['Foot' + side] = [-(thigh + knee) + pitch, 0, 0];
    const swing = Math.cos(p * Math.PI * 2) * (0.35 + jog * 0.3) * amount;
    pose['UpperArm' + side] = [swing, 0, -0.12 * sg];
    pose['Forearm' + side] = [-(0.15 + jog * 0.7) * amount - 0.08, 0, 0];
  }
  return pose;
}

// 站立时双脚贴合不平地面
export function standOnSlope(pose, L, R) {
  if (Math.abs(L) < 0.01 && Math.abs(R) < 0.01) return pose;
  const low = Math.min(0, L, R);
  pose.offset = [0, low, 0];
  for (const [side, h] of [['L', L], ['R', R]]) {
    const { thigh, knee } = legIK(0, HIP + low - ANKLE - h);
    pose['Thigh' + side] = [thigh, 0, 0];
    pose['Shin' + side] = [knee, 0, 0];
    pose['Foot' + side] = [-(thigh + knee), 0, 0];
  }
  return pose;
}

export function idlePose(t) {
  const b = Math.sin(t * 1.8);
  return {
    Spine: [b * 0.012, 0, 0],
    Chest: [b * 0.01, 0, 0],
    Head: [0, Math.sin(t * 0.37) * 0.12, 0],
    UpperArmL: [0, 0, -0.12 + b * 0.01],
    UpperArmR: [0, 0, 0.12 - b * 0.01],
    ForearmL: [-0.08, 0, 0],
    ForearmR: [-0.08, 0, 0],
  };
}

// 待机时的呼吸与偶尔的好奇张望；look 为张望权重
export function aliveIdle(t, look = 1) {
  const pose = idlePose(t);
  const b = Math.sin(t * 1.6);
  // 每 7 秒一个片段：转向一侧、停留、回正
  const seg = 7, i = Math.floor(t / seg), u = (t % seg) / seg;
  const h = Math.sin(i * 12.9898) * 43758.5453, r = h - Math.floor(h);
  const side = r < 0.5 ? 1 : -1;
  const env = smooth(Math.min(1, Math.max(0, (u - 0.15) / 0.15))) * (1 - smooth(Math.min(1, Math.max(0, (u - 0.6) / 0.18))));
  const yaw = side * (0.35 + r * 0.25) * env * look;
  const tilt = (r > 0.6 ? -0.1 : 0.06) * env * look;
  pose.Spine = [b * 0.018, yaw * 0.12, Math.sin(t * 0.5) * 0.012];
  pose.Chest = [-b * 0.03, yaw * 0.2, 0];
  pose.Neck = [b * 0.01, yaw * 0.3, 0];
  pose.Head = [tilt + b * 0.01, yaw * 0.5 + Math.sin(t * 0.37) * 0.05, side * 0.06 * env * look];
  pose.UpperArmL = [b * 0.015, 0, -0.12 + b * 0.02];
  pose.UpperArmR = [b * 0.015, 0, 0.12 - b * 0.02];
  return pose;
}
