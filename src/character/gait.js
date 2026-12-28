import { SCALE } from '../config/scale.js';

const S = SCALE.child.modelScale;
const THIGH = 0.1204 * S, SHIN = 0.1131 * S, HIP = 0.305 * S, ANKLE = 0.072 * S;
const TAU = Math.PI * 2;

// 8 相位步态：初始触地、承重反应、支撑中期、支撑末期、预摆、摆动初期、摆动中期、摆动末期
export const GAIT_PHASES = ['初始触地', '承重反应', '支撑中期', '支撑末期', '预摆', '摆动初期', '摆动中期', '摆动末期'];

const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// 走路与跑步的步幅、支撑占比
export const gaitDuty = (run) => mix(0.6, 0.36, run);
export const gaitStride = (run) => mix(0.34, 0.64, run);

function legIK(dz, dy) {
  // dz 向前，dy 向下（髋到踝）
  const maxR = (THIGH + SHIN) * 0.996;
  const d = Math.min(Math.max(Math.hypot(dz, dy), 0.07), maxR);
  const base = Math.atan2(dz, dy);
  const a = Math.acos(Math.min(1, Math.max(-1, (THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d))));
  const k = Math.acos(Math.min(1, Math.max(-1, (THIGH * THIGH + SHIN * SHIN - d * d) / (2 * THIGH * SHIN))));
  const thigh = -(base + a);
  const knee = Math.PI - k;
  return { thigh, knee };
}

// 把腿的 IK 结果写进姿态，并抵消骨盆俯仰，保证脚掌落点准确
function setLeg(pose, side, dz, dy, pitch, spread = 0) {
  const { thigh, knee } = legIK(dz, dy);
  const pel = pose.Pelvis ? pose.Pelvis[0] : 0;
  const sg = side === 'L' ? 1 : -1;
  pose['Thigh' + side] = [thigh - pel, 0, spread * sg];
  pose['Shin' + side] = [knee, 0, 0];
  pose['Foot' + side] = [-(thigh + knee) + pitch, 0, -spread * sg];
}

// 单脚轨迹：z 前向偏移、lift 抬脚高度、pitch 脚掌俯仰
function footTrack(p, duty, reach, run) {
  if (p < duty) {
    const u = p / duty;
    const z = reach * (0.5 - u);
    // 脚跟触地 → 全脚掌 → 蹬离
    const heel = (1 - smooth(u / 0.18)) * mix(-0.14, -0.08, run);
    const off = smooth((u - mix(0.62, 0.5, run)) / mix(0.38, 0.5, run));
    return { z, lift: off * mix(0.008, 0.03, run), pitch: heel + off * mix(0.26, 0.6, run) };
  }
  const u = (p - duty) / (1 - duty);
  // 走路：柔和抬脚前摆
  const wz = reach * (-0.5 + smooth(u));
  const wl = Math.sin(Math.PI * Math.pow(u, 0.8)) * 0.012 + 0.006 * (1 - smooth(u / 0.3));
  const wp = mix(0.26, -0.14, smooth((u - 0.1) / 0.85));
  // 跑步：后脚跟向上踢起 → 前膝高抬 → 向前伸出落地
  const rz = reach * (-0.5 + smooth((u - 0.15) / 0.75)) + 0.05 * Math.sin(Math.PI * smooth((u - 0.35) / 0.65));
  const kick = Math.sin(Math.PI * Math.min(1, u / 0.62)) ;
  const drive = Math.sin(Math.PI * smooth((u - 0.3) / 0.7));
  const rl = 0.03 * (1 - smooth(u / 0.25)) + Math.max(kick * 0.105, drive * 0.09);
  const rp = mix(0.6, -0.08, smooth((u - 0.35) / 0.6)) + kick * 0.25;
  return { z: mix(wz, rz, run), lift: mix(wl, rl, run), pitch: mix(wp, rp, run) };
}

// phase: 0..1 一个完整周期；stride: 一个周期前进距离；jog: 0 走路 → 1 跑步
export function gaitPose(phase, stride, amount, jog = 0, ground = null) {
  const pose = {};
  const run = jog;
  const duty = gaitDuty(run);
  const reach = stride * duty;
  const A = amount;
  const feet = {};
  const tracks = {};
  for (const [side, off] of [['L', 0], ['R', 0.5]]) {
    const t = footTrack((phase + off) % 1, duty, reach, run);
    tracks[side] = t;
    const z = t.z * A;
    const gh = !ground ? 0 : typeof ground === 'function' ? ground(side, z) : ground[side];
    // 行走时只轻微贴合地面起伏，避免膝盖被地形噪声压弯
    feet[side] = Math.max(-0.01, Math.min(0.01, gh)) * 0.3;
  }
  const low = Math.min(0, feet.L, feet.R);
  // 走路：支撑中期最高；跑步：腾空期最高、着地时下沉
  const c2 = Math.cos((phase - duty * 0.5) * TAU * 2);
  // 走路：支撑腿基本伸直，骨盆随步幅自然起伏约 2cm
  const legL = (THIGH + SHIN) * 0.99;
  let need = 0;
  for (const [side, off] of [['L', 0], ['R', 0.5]]) {
    if ((phase + off) % 1 >= duty) continue;
    const z = tracks[side].z * A;
    need = Math.max(need, (HIP - ANKLE) - Math.sqrt(Math.max(0, legL * legL - z * z)));
  }
  const walkY = -Math.min(0.018, Math.max(0.002, need));
  const runBob = -0.022 * c2;
  const pelvisY = low + mix(walkY, -0.026 + runBob, run) * A;
  const sway = Math.cos((phase - duty * 0.5) * TAU) * mix(0.01, 0.006, run) * A;
  pose.offset = [sway, pelvisY, 0];

  // 左脚在前时左髋前送，肩部反向扭转
  const ph = Math.cos(phase * TAU);
  const twist = ph * mix(0.07, 0.2, run) * A;
  const lean = mix(0.045, 0.3, run) * A; // 走路约 2.5°，跑步约 15°
  const roll = Math.cos((phase - duty * 0.5) * TAU) * mix(0.02, 0.03, run) * A;
  pose.Pelvis = [lean * 0.45, -twist * mix(1, 0.55, run), roll];
  pose.Spine = [lean * 0.35, twist * mix(0.9, 0.6, run), -roll * 0.6];
  pose.Chest = [lean * 0.2 + c2 * 0.012 * run * A, twist * mix(0.9, 0.85, run), -roll * 0.4];
  pose.Neck = [-lean * 0.25, -twist * 0.45, 0];
  pose.Head = [-lean * 0.3 - c2 * 0.02 * run * A, -twist * 0.4, 0];

  for (const [side, off, sg] of [['L', 0, 1], ['R', 0.5, -1]]) {
    const p = (phase + off) % 1;
    const t = tracks[side];
    const z = t.z * A, lift = t.lift * A, pitch = t.pitch * A;
    const dy = HIP + pelvisY - ANKLE - lift - feet[side];
    setLeg(pose, side, z, dy, pitch, 0.02 * A);
    if (run > 0 && p >= duty) {
      // 跑步摆动期：后脚跟踢起、前膝高抬
      const u = (p - duty) / (1 - duty);
      const w = run * A * smooth(u / 0.22) * (1 - smooth((u - 0.72) / 0.28));
      const th = mix(0.5, -1.2, smooth((u - 0.08) / 0.62));
      const kn = 0.35 + 1.13 * Math.sin(Math.PI * Math.min(1, u * 1.05 + 0.08));
      const pel = pose.Pelvis[0];
      const T = pose['Thigh' + side], K = pose['Shin' + side], F = pose['Foot' + side];
      const nt = mix(T[0] + pel, th, w), nk = mix(K[0], Math.min(1.48, kn), w);
      T[0] = nt - pel; K[0] = nk; F[0] = -(nt + nk) + pitch;
    }
    // 手臂与同侧腿反向摆动
    const s = Math.cos(p * TAU - mix(0.35, 0.25, run));
    const amp = mix(0.31, 0.78, run) * A;
    const bias = mix(0.0, 0.05, run) * A;
    pose['UpperArm' + side] = [s * amp + bias - lean * mix(1, 0.2, run), 0, (mix(-0.14, -0.02, run)) * sg];
    // 走路屈肘约 13°，跑步屈肘约 80°
    const elbow = mix(0.22 + 0.04 * -s, 1.4 + 0.12 * -s, run);
    pose['Forearm' + side] = [-mix(0.1, elbow, A), 0, -mix(0.0, 0.18, run) * sg * A];
    pose['Hand' + side] = [mix(0.02, 0.05, run) * A, 0, 0];
  }
  return pose;
}

// 跳跃姿态：t 为起跳后时间，vy 为竖直速度
export function jumpPose(t, vy, moving = 0) {
  const pose = {};
  const stretch = 1 - smooth(t / 0.12);
  const air = smooth(t / 0.16);
  const fall = smooth(-vy / 4);
  const tuck = air * (1 - fall * 0.55);
  pose.offset = [0, 0.01 * stretch, 0];
  pose.Pelvis = [mix(-0.06, 0.08, air), 0, 0];
  pose.Spine = [mix(-0.06, 0.06, air) + moving * 0.05, 0, 0];
  pose.Chest = [mix(-0.05, 0.02, air), 0, 0];
  pose.Neck = [-0.05, 0, 0];
  pose.Head = [mix(-0.12, -0.04, fall), 0, 0];
  // 双腿错开收起
  const pel = pose.Pelvis[0];
  pose.ThighL = [mix(-0.05, -1.15, tuck) - pel, 0, 0.08 * air];
  pose.ShinL = [mix(0.08, 1.45, tuck), 0, 0];
  pose.FootL = [mix(0.55, 0.3, tuck), 0, 0];
  pose.ThighR = [mix(0.1, -0.15, tuck) - pel, 0, -0.08 * air];
  pose.ShinR = [mix(0.08, 1.25, tuck), 0, 0];
  pose.FootR = [mix(0.6, 0.45, tuck), 0, 0];
  // 双臂向外张开保持平衡
  const up = air * (1 - fall * 0.3);
  pose.UpperArmL = [mix(-0.7, -0.45, air), 0, mix(0.2, 0.55, up)];
  pose.UpperArmR = [mix(-0.7, -0.22, air), 0, -mix(0.2, 0.6, up)];
  pose.ForearmL = [-0.75, 0, 0.35 * up];
  pose.ForearmR = [-0.6, 0, -0.4 * up];
  pose.HandL = [0, 0, 0.1];
  pose.HandR = [0, 0, -0.1];
  return pose;
}

// 落地缓冲：屈膝下蹲
export function landPose(k) {
  const pose = {};
  const drop = 0.075 * k;
  pose.offset = [0, -drop, 0];
  pose.Pelvis = [0.12 * k, 0, 0];
  pose.Spine = [0.14 * k, 0, 0];
  pose.Chest = [0.06 * k, 0, 0];
  pose.Neck = [-0.1 * k, 0, 0];
  pose.Head = [-0.1 * k, 0, 0];
  for (const [side, sg] of [['L', 1], ['R', -1]]) {
    setLeg(pose, side, 0.01 * k, HIP - drop - ANKLE, 0, 0.05 * k);
    pose['UpperArm' + side] = [-0.25 * k, 0, mix(-0.12, 0.3, k) * sg];
    pose['Forearm' + side] = [-mix(0.08, 0.45, k), 0, 0];
  }
  return pose;
}

// 弯腰拾取：屈膝前倾，右手探向地面
export function pickupPose(k) {
  const pose = {};
  const drop = 0.11 * k;
  pose.offset = [0, -drop, 0];
  pose.Pelvis = [0.22 * k, 0, 0];
  pose.Spine = [0.3 * k, 0, 0];
  pose.Chest = [0.16 * k, 0, 0];
  pose.Neck = [-0.12 * k, 0, 0];
  pose.Head = [-0.08 * k, 0, 0];
  for (const [side, sg] of [['L', 1], ['R', -1]]) setLeg(pose, side, 0.01 * k, HIP - drop - ANKLE, 0, 0.06 * k);
  pose.UpperArmR = [-0.85 * k, 0, 0.12 - 0.2 * k];
  pose.ForearmR = [-0.08 - 0.15 * k, 0, 0];
  pose.UpperArmL = [-0.3 * k, 0, -0.12 + 0.25 * k];
  pose.ForearmL = [-0.08 - 0.4 * k, 0, 0];
  return pose;
}

// 烤火：双手向前伸出取暖
export function warmPose(k, t = 0) {
  const pose = idlePose(t);
  const rub = Math.sin(t * 5) * 0.05 * k;
  pose.Spine = [0.08 * k, 0, 0];
  pose.Head = [0.06 * k, 0, 0.05 * k];
  for (const [side, sg] of [['L', 1], ['R', -1]]) {
    pose['UpperArm' + side] = [-1.05 * k + rub * sg, -0.25 * k * sg, -0.12 * sg];
    pose['Forearm' + side] = [-0.08 - 0.3 * k, 0, 0];
    pose['Hand' + side] = [-0.3 * k, 0, 0];
  }
  return pose;
}

// 抬手敲钟或吹海螺
export function reachPose(k, t = 0) {
  const pose = idlePose(t);
  pose.UpperArmR = [-1.5 * k, 0, 0.12 - 0.25 * k];
  pose.ForearmR = [-0.08 - 0.5 * k, 0, 0];
  pose.Head = [-0.1 * k, 0, 0];
  return pose;
}

// 站立时双脚贴合不平地面
export function standOnSlope(pose, L, R) {
  if (Math.abs(L) < 0.01 && Math.abs(R) < 0.01) return pose;
  // 起伏较大时只适度屈膝，避免单腿折起
  L = Math.max(-0.02, Math.min(0.02, L)); R = Math.max(-0.02, Math.min(0.02, R));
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
