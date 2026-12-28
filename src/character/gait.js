import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { RIG_REST, rigQuat, rigEuler, solveLimb } from './rig.js';

const S = SCALE.child.modelScale;
const THIGH = 0.1204 * S, SHIN = 0.1131 * S, HIP = 0.305 * S, ANKLE = 0.072 * S;
const TAU = Math.PI * 2;
const D = Math.PI / 180;

// 8 相位步态：初始触地、承重反应、支撑中期、支撑末期、预摆、摆动初期、摆动中期、摆动末期
export const GAIT_PHASES = ['初始触地', '承重反应', '支撑中期', '支撑末期', '预摆', '摆动初期', '摆动中期', '摆动末期'];

const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const frac = (t) => t - Math.floor(t);

// 走路与跑步的步幅、支撑占比（按真实腿长标定）
export const gaitDuty = (run) => mix(0.6, 0.28, run);
export const gaitStride = (run) => mix(0.41, 0.7, run);
// 触地点相对髋部的前移比例
export const gaitFront = (run) => mix(0.5, 0.45, run);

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

const R = RIG_REST;
const L1 = R.ThighL.distanceTo(R.ShinL), L2 = R.ShinL.distanceTo(R.FootL);
const LEG = L1 + L2;
const HEEL = 0.02 * S, TOE = 0.035 * S;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const reachFor = (knee) => Math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(knee));

// 周期关键帧曲线（Catmull-Rom），keys: [[t, v], ...]，t 在 0..1
function curve(keys, t) {
  const n = keys.length;
  let i = 0;
  while (i < n - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  const p0 = keys[Math.max(0, i - 1)], p3 = keys[Math.min(n - 1, i + 2)];
  const u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
  const m1 = i === 0 ? 0 : (b[1] - p0[1]) / (b[0] - p0[0]) * (b[0] - a[0]);
  const m2 = i + 1 === n - 1 ? 0 : (p3[1] - a[1]) / (p3[0] - a[0]) * (b[0] - a[0]);
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * b[1] + (u3 - u2) * m2;
}

// 支撑期脚掌俯仰（度，负为勾脚尖）
const WALK_PITCH = [[0, -18], [0.16, 0], [0.58, 0], [0.8, 10], [1, 24]];
const RUN_PITCH = [[0, -7], [0.12, 0], [0.45, 0], [0.75, 12], [1, 26]];
// 摆动期膝屈曲（度）
const WALK_SWING_KNEE = [[0, 18], [0.12, 38], [0.3, 48], [0.52, 40], [0.78, 16], [1, 7]];
const RUN_SWING_KNEE = [[0, 10], [0.1, 54], [0.26, 90], [0.4, 94], [0.58, 78], [0.74, 52], [0.88, 26], [1, 10]];
// 摆动期大腿前摆（度，正为向前）
const WALK_SWING_THIGH = [[0, -14], [0.2, -2], [0.45, 14], [0.7, 26], [0.88, 25], [1, 21]];
const RUN_SWING_THIGH = [[0, -14], [0.15, -2], [0.35, 24], [0.52, 52], [0.66, 58], [0.82, 40], [1, 16]];
// 摆动期踝关节相对小腿的角度（度，正为绷脚）
const WALK_SWING_ANKLE = [[0, 4], [0.2, -4], [0.5, -14], [0.85, -12], [1, -6]];
const RUN_SWING_ANKLE = [[0, 14], [0.25, 8], [0.55, -8], [0.85, -12], [1, -4]];

// 支撑脚：落点固定在地面上，脚踝绕脚跟或脚尖翻转
function stanceFoot(u, reach, front, run, out) {
  const pitch = mix(curve(WALK_PITCH, u), curve(RUN_PITCH, u), run) * D;
  const z0 = reach * (front - u);
  const pivot = pitch < 0 ? -HEEL : TOE;
  // 脚踝相对支点的位置旋转后的新位置
  const c = Math.cos(pitch), s = Math.sin(pitch);
  const ry = ANKLE, rz = -pivot;
  const ny = ry * c - rz * s, nz = ry * s + rz * c;
  out.z = z0 + pivot + nz;
  out.y = ny;
  out.pitch = pitch;
  return out;
}

function torso(phase, duty, A, run, m) {
  const ph = Math.cos(phase * TAU);
  const mid = Math.cos((phase - duty * 0.5) * TAU);
  const c2 = Math.cos((phase - duty * 0.5) * TAU * 2);
  const twist = ph * mix(0.11, 0.2, run) * A;
  const lean = mix(5.5 * D, 16 * D, run) * A + (m.accel || 0);
  const roll = mid * mix(0.035, 0.03, run) * A;
  const bank = m.bank || 0;
  const bobPitch = c2 * mix(0.012, 0.03, run) * A;
  const Pelvis = [lean * 0.3 + bobPitch * 0.5, -twist, roll + bank * 0.45];
  const Spine = [lean * 0.4, twist * 0.95, -roll * 0.55 + bank * 0.3];
  const Chest = [lean * 0.3 + bobPitch * mix(-0.5, 0.6, run), twist * 0.95, -roll * 0.45 + bank * 0.25];
  return { Pelvis, Spine, Chest, twist, lean, roll, bank };
}

// 支撑期期望膝角（度）
const WALK_STANCE_KNEE = [[0, 5], [0.1, 12], [0.3, 6], [0.55, 5], [0.8, 9], [1, 20]];
const RUN_STANCE_KNEE = [[0, 12], [0.35, 25], [0.6, 18], [1, 8]];
const swayOf = (phase, duty, run) => Math.cos((phase - duty * 0.5) * TAU) * mix(0.012, 0.007, run);
const footX = (side, run) => R['Foot' + side].x * mix(0.92, 0.8, run);

// 骨盆高度曲线：按支撑腿期望膝角求出，腾空段接抛物线，再平滑
const heightCache = new Map();
function heightTable(duty, reach, front, run) {
  const key = [duty, reach, front, run].map((v) => v.toFixed(3)).join();
  let tab = heightCache.get(key);
  if (tab) return tab;
  const N = 64, sf = {};
  const want = new Float32Array(N), lim = new Float32Array(N).fill(Infinity);
  const hipH = (phase, side, u, knee) => {
    const qP = rigQuat(torso(phase, duty, 1, run, {}).Pelvis);
    const h = R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(qP).add(R.Pelvis);
    stanceFoot(u, reach, front, run, sf);
    const dx = footX(side, run) - (h.x + swayOf(phase, duty, run)), dz = R['Foot' + side].z + sf.z - h.z;
    const d = reachFor(knee);
    return sf.y + Math.sqrt(Math.max(0.0004, d * d - dx * dx - dz * dz)) - h.y;
  };
  const kneeAt = (u) => mix(curve(WALK_STANCE_KNEE, u), curve(RUN_STANCE_KNEE, u), run) * D;
  const off = hipH(duty, 'L', 1, kneeAt(1)), on = hipH(0.5, 'R', 0, kneeAt(0));
  for (let i = 0; i < N; i++) {
    const p = (i / N) * 0.5;
    let h = Infinity;
    for (const [side, q] of [['L', p], ['R', p + 0.5]]) {
      if (q >= duty) continue;
      const u = q / duty;
      h = Math.min(h, hipH(p, side, u, kneeAt(u)));
      lim[i] = Math.min(lim[i], hipH(p, side, u, 2 * D));
    }
    if (h === Infinity) {
      const u = (p - duty) / (0.5 - duty);
      h = mix(off, on, u) + Math.sin(Math.PI * u) * 0.026 * run;
    }
    want[i] = h;
  }
  // 谐波低通，得到圆润的起伏，并整体压到可达范围内
  const fit = (src, K) => {
    const out = new Float32Array(N);
    for (let k = 0; k <= K; k++) {
      let a = 0, b = 0;
      for (let i = 0; i < N; i++) { const t = (i / N) * TAU * k; a += src[i] * Math.cos(t); b += src[i] * Math.sin(t); }
      const s = (k ? 2 : 1) / N;
      for (let i = 0; i < N; i++) { const t = (i / N) * TAU * k; out[i] += s * (a * Math.cos(t) + b * Math.sin(t)); }
    }
    return out;
  };
  tab = fit(want, 2);
  let over = 0;
  for (let i = 0; i < N; i++) over = Math.max(over, tab[i] - lim[i]);
  for (let i = 0; i < N; i++) tab[i] -= over;
  if (heightCache.size > 128) heightCache.clear();
  heightCache.set(key, tab);
  return tab;
}
function pelvisY(phase, duty, reach, front, run) {
  const tab = heightTable(duty, reach, front, run);
  const x = frac(phase * 2) * tab.length, i = Math.floor(x);
  return mix(tab[i], tab[(i + 1) % tab.length], x - i);
}

const _q = new THREE.Quaternion();
function local(parent, child) { return rigEuler(_q.copy(parent).invert().multiply(child)); }

// 手臂：在胸腔空间给出上臂方向与屈肘角
function armPose(pose, side, sg, swing, out, flex, inward) {
  const r1 = R['Forearm' + side].clone().sub(R['UpperArm' + side]).normalize();
  const r2 = R['Hand' + side].clone().sub(R['Forearm' + side]).normalize();
  const d1 = V3(out * sg, -Math.cos(swing), Math.sin(swing)).normalize();
  const bend = V3(-inward * sg, Math.sin(swing), Math.cos(swing));
  bend.addScaledVector(d1, -bend.dot(d1)).normalize();
  const d2 = d1.clone().multiplyScalar(Math.cos(flex)).addScaledVector(bend, Math.sin(flex)).normalize();
  const q1 = new THREE.Quaternion().setFromUnitVectors(r1, d1);
  const fwd = V3(0, 0, 1).applyQuaternion(q1);
  fwd.addScaledVector(d1, -fwd.dot(d1)).normalize();
  const tw = Math.atan2(V3().crossVectors(fwd, bend).dot(d1), fwd.dot(bend));
  q1.premultiply(new THREE.Quaternion().setFromAxisAngle(d1, clamp(tw * 0.7, -0.6, 0.6)));
  const q2 = new THREE.Quaternion().setFromUnitVectors(r2.clone().applyQuaternion(q1), d2).multiply(q1);
  pose['UpperArm' + side] = rigEuler(q1);
  pose['Forearm' + side] = local(q1, q2);
}

// phase: 0..1 一个完整周期；stride: 一个周期前进距离；jog: 0 走路 → 1 跑步
// motion: { locked, accel, bank, dip, nod } 由控制器传入的实时运动状态
export function gaitPose(phase, stride, amount, jog = 0, ground = null, motion = null) {
  const pose = {};
  const run = clamp(jog, 0, 1);
  const A = clamp(amount, 0, 1);
  const m = motion || {};
  const duty = gaitDuty(run);
  const front = gaitFront(run);
  const reach = stride * duty * (m.locked ? 1 : A);
  const T = torso(phase, duty, A, run, m);
  pose.Pelvis = T.Pelvis; pose.Spine = T.Spine; pose.Chest = T.Chest;
  const qP = rigQuat(T.Pelvis);
  const qC = qP.clone().multiply(rigQuat(T.Spine)).multiply(rigQuat(T.Chest));

  // 头部反向稳定：抵消躯干扭转与前倾，并带一点滞后的点头
  const lag = Math.cos((phase - duty * 0.5 - 0.06) * TAU * 2);
  const nod = lag * mix(-0.03, 0.055, run) * A + (m.nod || 0);
  const headWant = rigQuat([T.lean * mix(0.2, 0.35, run) + nod, T.twist * 0.12 + (m.look || 0), T.bank * 0.55 + T.roll * 0.15]);
  const rel = qC.clone().invert().multiply(headWant);
  const half = new THREE.Quaternion().slerp(rel, 0.45);
  pose.Neck = rigEuler(half);
  pose.Head = local(half, rel);

  const sway = swayOf(phase, duty, run) * A + (m.bank || 0) * 0.04;
  let py = pelvisY(phase, duty, reach, front, run) * (m.locked ? 1 : A) - (m.dip || 0);

  const feet = [];
  for (const [side, off, sg] of [['L', 0, 1], ['R', 0.5, -1]]) {
    const p = frac(phase + off);
    const rest = R['Foot' + side];
    const f = { side, sg, p, x: mix(rest.x, footX(side, run), A), restZ: rest.z };
    const sf = stanceFoot(Math.min(1, p / duty), reach, front, run, {});
    const gz = rest.z + sf.z;
    const gh = !ground ? 0 : typeof ground === 'function' ? ground(side, gz) : ground[side];
    f.g = clamp(gh, -0.015, 0.015) * 0.5;
    f.stance = p < duty;
    f.sf = sf;
    feet.push(f);
  }
  const low = Math.min(0, feet[0].g, feet[1].g);
  py += low;

  // 保证支撑腿够得着地面
  const hipOf = (side, y) => R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(qP).add(V3(R.Pelvis.x + sway, R.Pelvis.y + y, R.Pelvis.z));
  for (const f of feet) {
    if (!f.stance) continue;
    const hip = hipOf(f.side, py);
    const ax = f.x - hip.x, az = f.restZ + f.sf.z - hip.z;
    const ay = f.sf.y + f.g;
    const maxD = reachFor(2 * D);
    const h2 = ax * ax + az * az;
    const lim = ay + Math.sqrt(Math.max(0, maxD * maxD - h2));
    if (hip.y > lim) py -= hip.y - lim;
  }
  pose.offset = [sway, py, 0];

  for (const f of feet) {
    const { side, sg, p } = f;
    const hip = hipOf(side, py);
    const pole = V3(sg * 0.12, 0, 1);
    const solveAt = (sf, h) => {
      const tgt = V3(f.x, sf.y + f.g, f.restZ + sf.z);
      return solveLimb(R['Thigh' + side], R['Shin' + side], R['Foot' + side], h, tgt, pole, V3(0, 0, 1));
    };
    let q1, q2, fq;
    if (f.stance) {
      ({ q1, q2 } = solveAt(f.sf, hip));
      fq = rigQuat([f.sf.pitch, 0, 0]);
    } else {
      const u = (p - duty) / (1 - duty);
      // 摆动起点与终点都取自支撑期 IK，保证衔接无跳变
      const endS = stanceFoot(1, reach, front, run, {});
      const begS = stanceFoot(0, reach, front, run, {});
      const a = solveAt(endS, hip), b = solveAt(begS, hip);
      // 用角度曲线驱动摆动腿
      const ang = (s) => {
        const t = s.mid.clone().sub(hip), k = s.end.clone().sub(s.mid);
        const th = Math.atan2(t.z, -t.y);
        const sh = Math.atan2(k.z, -k.y);
        return { th, kn: th - sh };
      };
      const A0 = ang(a), A1 = ang(b);
      const thC = (v) => mix(curve(WALK_SWING_THIGH, v), curve(RUN_SWING_THIGH, v), run) * D;
      const knC = (v) => mix(curve(WALK_SWING_KNEE, v), curve(RUN_SWING_KNEE, v), run) * D;
      const amp = m.locked ? clamp(stride / gaitStride(run), 0.3, 1) : A;
      const e = smooth(u);
      const th = mix(mix(A0.th, A1.th, e), thC(u) + (A0.th - thC(0)) * (1 - smooth(u / 0.5)) + (A1.th - thC(1)) * smooth((u - 0.5) / 0.5), amp);
      const kn = Math.max(0.06, mix(mix(A0.kn, A1.kn, e), knC(u) + (A0.kn - knC(0)) * (1 - smooth(u / 0.3)) + (A1.kn - knC(1)) * smooth((u - 0.7) / 0.3), amp));
      const lx = (f.x - hip.x) / LEG;
      const tdir = V3(lx, -Math.cos(th), Math.sin(th)).normalize();
      const kdir = V3(lx, -Math.cos(th - kn), Math.sin(th - kn)).normalize();
      const mid = hip.clone().addScaledVector(tdir, L1);
      const end = mid.clone().addScaledVector(kdir, L2);
      // 脚掌不能穿进地面
      const floor = ANKLE + f.g + mix(0.012, 0.02, run) * Math.sin(Math.PI * u) * amp;
      if (end.y < floor) end.y = floor;
      const s = solveLimb(R['Thigh' + side], R['Shin' + side], R['Foot' + side], hip, end, pole, V3(0, 0, 1));
      q1 = s.q1; q2 = s.q2;
      // 两端平滑过渡到 IK 解
      const w0 = 1 - smooth(u / 0.06), w1 = smooth((u - 0.92) / 0.08);
      if (w0 > 0) { q1 = q1.clone().slerp(a.q1, w0); q2 = q2.clone().slerp(a.q2, w0); }
      if (w1 > 0) { q1 = q1.clone().slerp(b.q1, w1); q2 = q2.clone().slerp(b.q2, w1); }
      const ank = mix(curve(WALK_SWING_ANKLE, u), curve(RUN_SWING_ANKLE, u), run) * D;
      const relF = q2.clone().multiply(rigQuat([ank, 0, 0]));
      const f0 = rigQuat([endS.pitch, 0, 0]), f1 = rigQuat([begS.pitch, 0, 0]);
      fq = f0.slerp(relF, smooth(u / 0.25)).slerp(f1, smooth((u - 0.7) / 0.3));
    }
    pose['Thigh' + side] = local(qP, q1);
    pose['Shin' + side] = local(q1, q2);
    pose['Foot' + side] = local(q2, fq);

    // 手臂与同侧腿反向摆动
    const s = -Math.cos(p * TAU - mix(0.3, 0.2, run)); // 正为向前
    const fwdK = s * 0.5 + 0.5;
    const swing = (s * mix(23, 44, run) + mix(3, 6, run)) * D * A + T.lean * mix(0.8, 0.5, run);
    const out = mix(0.26, mix(0.2, 0.2, run) + (1 - fwdK) * mix(0.02, 0.08, run), A);
    const flex = mix(6 * D, mix(mix(10, 26, fwdK), mix(64, 90, fwdK), run) * D, A);
    const inward = mix(0.1, mix(0.15 + 0.15 * fwdK, 0.12 + 0.22 * fwdK, run), A);
    armPose(pose, side, sg, swing, out, flex, inward);
    pose['Hand' + side] = [mix(0, mix(0.08, 0.12, run) + 0.08 * s, A), -sg * 0.15 * A, -sg * 0.1 * A];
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
