import * as THREE from 'three';
import { BONES, PARENT, RIG_REST, rigQuat, rigEuler, solveLimb, canon, ALIAS, REST_ARM_OUT, FOOT } from './rig.js';

const D = Math.PI / 180;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0, r = 0) => rigQuat([x, y, z, r]);
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const ss = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const SIDES = [['Left', 1], ['Right', -1]];

// Catmull-Rom 关键帧曲线。keys: [[t, v], ...]，t ∈ [0,1]
export function curve(keys, t, loop = true) {
  const n = keys.length;
  if (loop) t = ((t % 1) + 1) % 1; else t = clamp01(t);
  let i = 0;
  if (loop) {
    i = n - 1;
    for (let k = 0; k < n; k++) if (keys[k][0] <= t) i = k;
    if (t < keys[0][0]) t += 1;
  } else {
    while (i < n - 2 && t > keys[i + 1][0]) i++;
  }
  const at = (k) => {
    if (!loop) return keys[Math.min(n - 1, Math.max(0, k))];
    const w = Math.floor(k / n), j = ((k % n) + n) % n;
    return [keys[j][0] + w, keys[j][1]];
  };
  const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
  const h = p2[0] - p1[0] || 1, u = clamp01((t - p1[0]) / h);
  const m1 = (p2[1] - p0[1]) / ((p2[0] - p0[0]) || 1) * h;
  const m2 = (p3[1] - p1[1]) / ((p3[0] - p1[0]) || 1) * h;
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * p1[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[1] + (u3 - u2) * m2;
}

// 角色空间的正向运动学姿态
export class Pose {
  constructor() { this.q = {}; for (const b of BONES) this.q[b] = new THREE.Quaternion(); this.off = V(); }
  set(b, x = 0, y = 0, z = 0, r = 0) { rigQuat([x, y, z, r], this.q[canon(b)]); return this; }
  wq(b) { const p = PARENT[b]; return p ? this.wq(p).multiply(this.q[b]) : this.q[b].clone(); }
  wp(b) {
    const p = PARENT[b];
    if (!p) return RIG_REST[b].clone();
    const o = RIG_REST[b].clone().sub(RIG_REST[p]);
    if (b === 'Hips') o.add(this.off);
    return o.applyQuaternion(this.wq(p)).add(this.wp(p));
  }
  // 让骨骼在角色空间朝向给定累计旋转
  setWorld(b, w) { this.q[b].copy(this.wq(PARENT[b]).invert().multiply(w)); }
  leg(S, ankle, footQ, pole) {
    const s = S === 'Left' ? 1 : -1;
    const T = S + 'UpLeg', K = S + 'Leg', F = S + 'Foot';
    const hip = this.wp(T);
    const ik = solveLimb(RIG_REST[T], RIG_REST[K], RIG_REST[F], hip, ankle, pole || V(s * 0.08, 0, 1), V(0, 0, 1));
    this.setWorld(T, ik.q1);
    this.q[K].copy(ik.q1.clone().invert().multiply(ik.q2));
    this.q[F].copy(ik.q2.clone().invert().multiply(footQ));
    return ik;
  }
  // 头部保持水平，抵消躯干的倾斜
  steadyHead(k = 0.8, extra = [0, 0, 0]) {
    const c = this.wq('Chest');
    const want = new THREE.Quaternion().slerp(c, 1 - k).multiply(Q(...extra));
    const rel = c.clone().invert().multiply(want);
    const half = new THREE.Quaternion().slerp(rel, 0.45);
    this.q.Neck.copy(half);
    this.q.Head.copy(half.clone().invert().multiply(rel));
  }
  arm(S, swing, out, flex, twist = 0, wrist = 0) {
    const s = S === 'Left' ? 1 : -1;
    // 静止姿态外展 14°，out 为相对竖直的外展角
    this.set(S + 'UpperArm', swing, s * twist, s * (out - REST_ARM_OUT));
    this.set(S + 'Forearm', -flex, 0, 0);
    this.set(S + 'Hand', wrist, 0, 0);
  }
  toDict() {
    const o = {};
    for (const b of BONES) {
      if (b === 'Root') continue;
      const q = this.q[b];
      if (Math.abs(q.w) > 0.999999) continue;
      o[KEY[b] || b] = rigEuler(q);
    }
    o.offset = this.off.toArray();
    return o;
  }
  static from(d) {
    const p = new Pose();
    for (const [k, v] of Object.entries(d)) {
      if (k === 'offset') p.off.set(v[0], v[1], v[2]);
      else if (p.q[canon(k)]) rigQuat(v, p.q[canon(k)]);
    }
    return p;
  }
}
const KEY = Object.fromEntries(Object.entries(ALIAS).map(([a, b]) => [b, a]));

// 脚掌几何（相对踝关节）
export const ANKLE_H = RIG_REST.LeftFoot.y; // 仅作兼容保留，实际取值见 footGeom()
const HEEL = { get z() { return FOOT.heelZ; } }, BALL = { get z() { return FOOT.ballZ; } };
export const footGeom = () => FOOT;
// 由平放时踝下地面点 ref 与脚掌俯仰求踝关节位置
export function ankleFor(ref, pitch, yaw = 0, out = V()) {
  const piv = V(0, -FOOT.ankleH, pitch > 0 ? BALL.z : HEEL.z);
  const q = Q(pitch, yaw, 0), qy = Q(0, yaw, 0);
  const base = V(ref.x, ref.y + FOOT.ankleH, ref.z);
  const pv = piv.clone().applyQuaternion(qy);
  const rel = piv.clone().negate().applyQuaternion(q);
  return out.copy(base).add(pv).add(rel);
}

// ---------------- 步态 ----------------
export const GAITS = {
  Walk: {
    speed: 1.7, stride: 1.2, duty: 0.6, front: 0.42, width: 0.075,
    lift: 0.07, heel: -0.25, toe: 0.55, drop: 0.055, bob: 0.016, lean: 3 * D,
    sway: 0.018, hipYaw: 7 * D, hipRoll: 3.5 * D, chestYaw: 9 * D,
    armSwing: 0.32, armOut: 7 * D, elbow: 0.22, elbowK: 0.25, swingPeak: 0.35, kick: 0.0,
  },
  Jog: {
    speed: 3.6, stride: 2.2, duty: 0.32, front: 0.45, width: 0.06,
    lift: 0.18, heel: -0.12, toe: 0.75, drop: 0.07, bob: 0.035, lean: 11 * D,
    sway: 0.012, hipYaw: 8 * D, hipRoll: 3 * D, chestYaw: 11 * D,
    armSwing: 0.55, armOut: 11 * D, elbow: 1.25, elbowK: 0.3, swingPeak: 0.3, kick: 0.12, drive: 0.7,
  },
  Sprint: {
    speed: 5.6, stride: 3.0, duty: 0.24, front: 0.45, width: 0.055,
    lift: 0.26, heel: -0.05, toe: 0.8, drop: 0.08, bob: 0.045, lean: 17 * D,
    sway: 0.01, hipYaw: 10 * D, hipRoll: 3 * D, chestYaw: 14 * D,
    armSwing: 0.95, armOut: 12 * D, elbow: 1.4, elbowK: 0.4, swingPeak: 0.3, kick: 0.18, drive: 0.85,
  },
};

// 单脚在周期中的状态：u=0 为着地
export function footCycle(G, u) {
  u = ((u % 1) + 1) % 1;
  const travel = G.stride * G.duty;
  const z0 = travel * G.front, z1 = z0 - travel;
  if (u < G.duty) {
    const t = u / G.duty;
    const pitch = curve([[0, G.heel], [0.18, 0], [0.55, 0], [0.8, G.toe * 0.45], [1, G.toe]], t, false);
    return { stance: true, t, z: mix(z0, z1, t), y: 0, pitch: t > 0.18 && t < 0.55 ? 0 : pitch };
  }
  const t = (u - G.duty) / (1 - G.duty);
  // 摆动：先向后上方收腿，再向前送出
  const z = curve([[0, z1], [0.2, z1 + travel * 0.12 - G.kick * 0.3], [0.55, mix(z1, z0, 0.65)], [0.85, z0 + 0.01], [1, z0]], t, false);
  const y = Math.max(0, curve([[0, 0], [0.12, G.lift * 0.55], [G.swingPeak + 0.08, G.lift], [0.7, G.lift * (G.drive || 0.6)], [0.9, G.lift * 0.22], [1, 0]], t, false));
  const pitch = curve([[0, G.toe], [0.25, G.toe * 0.9], [0.6, 0.05], [0.88, G.heel * 1.1], [1, G.heel]], t, false);
  return { stance: false, t, z, y, pitch };
}

export function gaitPoseAt(G, ph) {
  const p = new Pose();
  const run = G.duty < 0.5;
  // 骨盆起伏：走路在过中时最高，跑步在支撑中段最低、腾空时最高
  const half = (ph * 2) % 1;
  const lowAt = run ? G.duty : 0.08;
  const bob = run
    ? curve([[0, 0.1], [G.duty * 1.0, -1], [G.duty * 2 + 0.05, 0.6], [0.8, 1]], half)
    : curve([[0, -0.6], [0.12, -1], [0.5, 1], [0.8, 0.3]], half);
  const side = Math.sin(ph * Math.PI * 2); // + 左腿支撑中段
  const cyc = Math.cos(ph * Math.PI * 2); // + 左脚在前
  p.off.set(G.sway * Math.sin((ph - 0.05) * Math.PI * 2), -G.drop + G.bob * bob, run ? 0.02 : 0);
  const hy = -G.hipYaw * cyc; // 左脚在前时左髋前送（负 Y）
  const hr = G.hipRoll * side * (run ? 0.6 : 1);
  p.set('Hips', G.lean * 0.75, hy, hr);
  const cy = G.chestYaw * cyc;
  const twist = cy - hy;
  p.set('Spine', G.lean * 0.3, twist * 0.3, -hr * 0.5);
  p.set('Spine1', G.lean * 0.15, twist * 0.35, -hr * 0.3);
  p.set('Chest', G.lean * 0.05, twist * 0.35, -hr * 0.2);
  p.steadyHead(0.85, [run ? 0.03 : 0.02, 0, 0]);
  for (const [S, s] of SIDES) {
    const u = s > 0 ? ph : ph + 0.5;
    const f = footCycle(G, u);
    const yaw = s * 0.06;
    const ref = V(s * G.width, f.y, f.z);
    const ankle = ankleFor(ref, f.pitch, yaw);
    p.leg(S, ankle, Q(f.pitch, yaw, 0));
    // 蹬离时脚趾保持贴地
    p.set(S + 'ToeBase', f.stance && f.pitch > 0 ? -f.pitch : 0);
    // 手臂与同侧腿反向，略滞后
    const a = Math.cos((u - 0.06) * Math.PI * 2);
    const swing = G.armSwing * a + (run ? 0.08 : 0.02);
    const lag = Math.cos((u - 0.14) * Math.PI * 2);
    const flex = G.elbow + G.elbowK * Math.max(0, -lag) + (run ? 0 : 0.05);
    p.set(S + 'Shoulder', 0, -s * 0.06 * a * (run ? 1.5 : 1), s * (run ? 0.03 : 0));
    p.arm(S, swing, G.armOut + (run ? 0.03 * Math.abs(a) : 0), flex, run ? -0.18 : -0.05, 0.08 * lag);
    if (run) p.q[S + 'Forearm'].premultiply(Q(0, 0, -s * 0.12));
  }
  return p;
}

// ---------------- 待机 ----------------
export function idleAt(t) {
  const p = new Pose();
  const br = Math.sin(t * Math.PI * 2 * 2); // 每循环两次呼吸
  const sh = Math.sin(t * Math.PI * 2);
  p.off.set(0.022 + 0.006 * sh, -0.018 + 0.003 * br, 0);
  p.set('Hips', 0.01, 0.06, 0.045 + 0.008 * sh);
  p.set('Spine', 0.01 - 0.006 * br, -0.02, -0.03);
  p.set('Spine1', -0.01 - 0.008 * br, -0.02, -0.02);
  p.set('Chest', -0.02 - 0.012 * br, -0.03, -0.01);
  p.steadyHead(0.7, [0.03 + 0.01 * br, 0.12 * sh, 0.02 * sh]);
  // 重心落在左腿，右腿放松前伸
  const fw = Math.max(0.085, Math.abs(RIG_REST.LeftFoot.x) * 0.92);
  const L = V(fw, 0, -0.01), R = V(-fw - 0.025, 0, 0.07);
  p.leg('Left', ankleFor(L, 0, 0.1), Q(0, 0.1, 0));
  p.leg('Right', ankleFor(R, 0.04, -0.22), Q(0.04, -0.22, 0), V(-0.3, 0, 1));
  for (const [S, s] of SIDES) {
    p.set(S + 'Shoulder', 0, 0, s * 0.012 * br);
    p.arm(S, 0.03 + 0.015 * br * s, 8 * D + 0.01 * br, 0.2 + 0.02 * br, -0.08, 0.05);
  }
  return p;
}

// ---------------- 跳跃 ----------------
function crouch(k, lean = 0.25) {
  const p = new Pose();
  p.off.set(0, -0.24 * k, -0.04 * k);
  p.set('Hips', lean * k * 0.5, 0, 0);
  p.set('Spine', lean * k * 0.3, 0, 0);
  p.set('Spine1', lean * k * 0.2, 0, 0);
  p.steadyHead(0.8, [0, 0, 0]);
  for (const [S, s] of SIDES) p.leg(S, ankleFor(V(s * 0.1, 0, 0.0), 0, s * 0.1), Q(0, s * 0.1, 0), V(s * 0.2, 0, 1));
  return p;
}

// 起跳：下蹲蓄力 → 蹬伸
export function jumpStartAt(t) {
  const c = curve([[0, 0.15], [0.45, 1], [0.7, 0.4], [1, -0.1]], t, false);
  const p = crouch(Math.max(0, c), 0.4);
  if (c < 0) {
    p.off.y = 0.02;
    for (const [S, s] of SIDES) p.leg(S, ankleFor(V(s * 0.09, 0, 0), 0.6, s * 0.1), Q(0.6, s * 0.1, 0));
  }
  const sw = curve([[0, 0.2], [0.45, 0.75], [1, -1.1]], t, false);
  for (const [S] of SIDES) p.arm(S, sw, 14 * D, 0.35 + 0.3 * clamp01(t), -0.1, 0.1);
  return p;
}

// 腾空：一膝高抬，双臂张开保持平衡
export function airborneAt(t) {
  const p = new Pose();
  const w = Math.sin(t * Math.PI * 2);
  p.off.set(0, 0, 0);
  p.set('Hips', 0.08, -0.08, 0);
  p.set('Spine', 0.05, 0.04, 0);
  p.set('Chest', 0.02, 0.05, 0);
  p.steadyHead(0.8, [0.05, 0, 0]);
  p.set('LeftUpLeg', -1.15 + 0.05 * w, 0.05, 0.08);
  p.set('LeftLeg', 1.55 - 0.05 * w);
  p.set('LeftFoot', 0.35);
  p.set('RightUpLeg', 0.15 - 0.04 * w, -0.05, -0.08);
  p.set('RightLeg', 0.75 + 0.05 * w);
  p.set('RightFoot', 0.5);
  p.arm('Left', 0.35 + 0.05 * w, 48 * D, 0.55, -0.2, 0.1);
  p.arm('Right', -0.75 - 0.05 * w, 40 * D, 0.7, -0.2, -0.1);
  return p;
}

// 落地：屈膝缓冲 → 回正
export function landAt(t) {
  const k = curve([[0, 0.25], [0.18, 1], [0.5, 0.45], [1, 0]], t, false);
  const p = crouch(Math.max(0, k), 0.4);
  for (const [S] of SIDES) p.arm(S, -0.35 * k, mix(8, 28, clamp01(k)) * D, 0.25 + 0.35 * k, -0.1, 0.05);
  return p;
}

// ---------------- 手势 ----------------
export function pickupAt(k) {
  const p = new Pose();
  p.off.set(0, -0.36 * k, -0.06 * k);
  p.set('Hips', 0.35 * k); p.set('Spine', 0.25 * k); p.set('Spine1', 0.15 * k); p.set('Chest', 0.1 * k);
  p.set('Neck', -0.2 * k); p.set('Head', -0.15 * k);
  p.leg('Left', ankleFor(V(0.11, 0, 0.1), 0, 0.15), Q(0, 0.15, 0), V(0.3, 0, 1));
  p.leg('Right', ankleFor(V(-0.11, 0, -0.12), 0.5 * k, -0.15), Q(0.5 * k, -0.15, 0), V(-0.3, 0, 1));
  p.set('RightToeBase', -0.5 * k);
  p.arm('Right', -1.25 * k, 10 * D, 0.15, 0, 0.2);
  p.arm('Left', -0.5 * k, 12 * D, 0.6, 0, 0.1);
  return p;
}
export function warmAt(t) {
  const p = idleAt(0);
  const r = Math.sin(t * Math.PI * 2 * 2);
  p.set('Spine', 0.08); p.set('Chest', 0.05);
  p.steadyHead(0.6, [0.12, 0, 0]);
  for (const [S, s] of SIDES) p.arm(S, -0.95 + 0.04 * r * s, 6 * D, 0.45, -0.25, -0.4);
  return p;
}
export function reachAt(t) {
  const p = idleAt(0);
  const w = Math.sin(t * Math.PI * 2);
  p.set('Chest', -0.05, 0.1, 0);
  p.steadyHead(0.6, [-0.15, 0, 0]);
  p.arm('Right', -2.5 + 0.08 * w, 18 * D, 0.25 + 0.1 * w, 0, -0.1);
  return p;
}

// ---------------- 烘焙为 AnimationClip ----------------
export function bakeClip(name, dur, fn, { loop = true, samples = 48 } = {}) {
  const times = [];
  const tracks = Object.fromEntries(BONES.filter((b) => b !== 'Root').map((b) => [b, []]));
  const pos = [];
  const n = samples;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = fn(loop && i === n ? 0 : t);
    times.push(t * dur);
    for (const b in tracks) {
      const q = p.q[b], arr = tracks[b];
      // 保持四元数同半球
      const L = arr.length;
      if (L && arr[L - 4] * q.x + arr[L - 3] * q.y + arr[L - 2] * q.z + arr[L - 1] * q.w < 0) arr.push(-q.x, -q.y, -q.z, -q.w);
      else arr.push(q.x, q.y, q.z, q.w);
    }
    pos.push(RIG_REST.Hips.x + p.off.x, RIG_REST.Hips.y + p.off.y, RIG_REST.Hips.z + p.off.z);
  }
  const kt = Object.entries(tracks).map(([b, v]) => new THREE.QuaternionKeyframeTrack(b + '.quaternion', times, v));
  kt.push(new THREE.VectorKeyframeTrack('Hips.position', times, pos));
  return new THREE.AnimationClip(name, dur, kt);
}

export function buildClips(extra = {}) {
  const C = {
    Idle: bakeClip('Idle', 6, idleAt, { samples: 36 }),
    Walk: bakeClip('Walk', GAITS.Walk.stride / GAITS.Walk.speed, (t) => gaitPoseAt(GAITS.Walk, t), { samples: 60 }),
    Jog: bakeClip('Jog', GAITS.Jog.stride / GAITS.Jog.speed, (t) => gaitPoseAt(GAITS.Jog, t), { samples: 60 }),
    Sprint: bakeClip('Sprint', GAITS.Sprint.stride / GAITS.Sprint.speed, (t) => gaitPoseAt(GAITS.Sprint, t), { samples: 60 }),
    JumpStart: bakeClip('JumpStart', 0.16, jumpStartAt, { loop: false, samples: 12 }),
    Airborne: bakeClip('Airborne', 0.8, airborneAt, { samples: 16 }),
    Land: bakeClip('Land', 0.36, landAt, { loop: false, samples: 16 }),
    Pickup: bakeClip('Pickup', 1, (t) => pickupAt(t), { loop: false, samples: 10 }),
    Warm: bakeClip('Warm', 1.6, warmAt, { samples: 16 }),
    Reach: bakeClip('Reach', 1.2, reachAt, { samples: 12 }),
  };
  for (const [k, v] of Object.entries(extra)) C[k] = bakeClip(k, v.dur, v.fn, v);
  return C;
}
