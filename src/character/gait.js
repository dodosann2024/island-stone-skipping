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

// 走路与跑步的步幅、支撑占比（按真实腿长标定，避免步子过大把身体压成半蹲）
export const gaitDuty = (run) => mix(0.5, 0.28, run);
export const gaitStride = (run) => mix(0.4, 0.86, run);
// 触地点相对髋部的前移比例
export const gaitFront = (run) => mix(0.48, 0.4, run);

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
// 凉鞋脚跟与前脚掌支点（相对脚踝）
const HEEL = 0.044, TOE = 0.118;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const reachFor = (knee) => Math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(knee));

const hermite = (a, b, ma, mb, u) => {
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * ma + (-2 * u3 + 3 * u2) * b + (u3 - u2) * mb;
};

// 单段关键帧曲线（三次 Hermite），keys: [[t, v], ...]，t 在 0..1
function curve(keys, t) {
  const n = keys.length;
  let i = 0;
  while (i < n - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  const p0 = keys[Math.max(0, i - 1)], p3 = keys[Math.min(n - 1, i + 2)];
  const w = b[0] - a[0];
  const u = clamp((t - a[0]) / w, 0, 1);
  const m1 = i === 0 ? 0 : (b[1] - p0[1]) / (b[0] - p0[0]) * w;
  const m2 = i + 1 === n - 1 ? 0 : (p3[1] - a[1]) / (p3[0] - a[0]) * w;
  return hermite(a[1], b[1], m1, m2, u);
}
// 循环关键帧曲线（首尾相接的 Catmull-Rom），keys 的 t 在 [0, 1)
function cycle(keys, t) {
  t = frac(t);
  const n = keys.length;
  let i = n - 1;
  for (let k = 0; k < n; k++) if (keys[k][0] <= t) i = k;
  if (t < keys[0][0]) { i = n - 1; t += 1; }
  const at = (k) => { const q = ((k % n) + n) % n; return [keys[q][0] + Math.floor(k / n), keys[q][1]]; };
  const p0 = at(i - 1), a = at(i), b = at(i + 1), p3 = at(i + 2);
  const w = b[0] - a[0];
  return hermite(a[1], b[1], (b[1] - p0[1]) / (b[0] - p0[0]) * w, (p3[1] - a[1]) / (p3[0] - a[0]) * w, (t - a[0]) / w);
}
const both = (w, r, t, run) => mix(curve(w, t), curve(r, t), run);
const bothC = (w, r, t, run) => mix(cycle(w, t), cycle(r, t), run);
// 半周期对称的关键帧：后半周期取反
const mirror = (half) => [...half, ...half.map(([t, v]) => [t + 0.5, -v])];

// 支撑期脚掌俯仰（度，负为勾脚尖/背屈，正为绷脚/跖屈）
// 支撑期脚掌滚动：脚跟落地 → 踩平 → 提跟蹬离，踩平段两端速度为零
function stancePitch(u, run) {
  const heel = mix(-11, -5, run), toe = mix(17, 22, run);
  const flat = mix(0.22, 0.3, run), rise = mix(0.5, 0.42, run);
  if (u < flat) return heel * (1 - smooth(u / flat));
  if (u < rise) return 0;
  const v = (u - rise) / (1 - rise);
  return toe * v * v * (1.6 - 0.6 * v);
}

// 脚踝绕支点翻转后的偏移
function rollAnkle(pitch, out) {
  const pivot = pitch < 0 ? -HEEL : TOE;
  const c = Math.cos(pitch), s = Math.sin(pitch);
  const ry = ANKLE, rz = -pivot;
  out.dy = ry * c - rz * s;
  out.dz = pivot + ry * s + rz * c;
  return out;
}
function stanceFoot(u, reach, front, run, out, k = 1) {
  out.pitch = stancePitch(u, run) * D * k;
  out.base = reach * (front - u);
  rollAnkle(out.pitch, out);
  out.z = out.base + out.dz;
  out.y = out.dy;
  return out;
}

// 身体关键帧（0 触地，0.125 下沉承重，0.25 交错，0.375 蹬起，0.5 对侧触地）
const PELVIS_TWIST = mirror([[0, 1], [0.08, 0.92], [0.22, 0.3], [0.36, -0.45]]);
const CHEST_TWIST = mirror([[0.05, 1], [0.14, 0.9], [0.28, 0.25], [0.42, -0.5]]);
const WALK_ROLL = mirror([[0, 0.35], [0.14, 1], [0.28, 0.85], [0.42, 0.1]]);
const RUN_ROLL = mirror([[0, 0.4], [0.1, 1], [0.25, 0.6], [0.4, -0.1]]);
const WALK_BOB = [[0, 0.4], [0.12, 1], [0.25, 0], [0.38, -0.8], [0.5, 0.4], [0.62, 1], [0.75, 0], [0.88, -0.8]];
const RUN_BOB = [[0, 0.2], [0.1, 1], [0.22, 0.1], [0.36, -1], [0.5, 0.2], [0.6, 1], [0.72, 0.1], [0.86, -1]];
const swayOf = (phase, run) => bothC(WALK_ROLL, RUN_ROLL, phase - 0.04, run) * mix(0.011, 0.006, run);
const footX = (side, run) => R['Foot' + side].x * mix(0.94, 0.86, run);

function torso(phase, A, run, m) {
  const twist = cycle(PELVIS_TWIST, phase) * mix(7, 11, run) * D * A;
  const chest = cycle(CHEST_TWIST, phase) * mix(8, 13, run) * D * A;
  const slope = m.slope || 0;
  const lean = mix(2.5, 12.5, run) * D * A + (m.accel || 0) + slope * 0.3 * A;
  const roll = bothC(WALK_ROLL, RUN_ROLL, phase, run) * mix(1.6, 1.8, run) * D * A;
  const bank = m.bank || 0;
  const bob = bothC(WALK_BOB, RUN_BOB, phase, run) * mix(0.6, 1.2, run) * D * A;
  const pel = -twist;
  const rel = chest - pel;
  const Pelvis = [lean * 0.4, pel, roll + bank * 0.55];
  const Spine = [lean * 0.36 + bob * 0.5, rel * 0.5, -roll * 0.7 + bank * 0.27];
  const Chest = [lean * 0.24 + bob * 0.5, rel * 0.5, -roll * 0.45 + bank * 0.18];
  return { Pelvis, Spine, Chest, twist, chest, lean, roll, bank };
}

// 骨盆起伏形状（一个单步，0 触地）
const WALK_HEIGHT = [[0, -0.7], [0.14, -1], [0.32, -0.2], [0.52, 1], [0.72, 0.7], [0.88, -0.1]];
const RUN_HEIGHT = [[0, -0.15], [0.15, -0.6], [0.3, -1], [0.48, -0.45], [0.66, 0.55], [0.8, 1], [0.92, 0.4]];
const heightCache = new Map();
function heightTable(duty, reach, front, run) {
  const key = [duty, reach, front, run].map((v) => v.toFixed(3)).join();
  let tab = heightCache.get(key);
  if (tab) return tab;
  const N = 64, sf = {};
  const k = clamp(reach / (gaitStride(run) * duty), 0, 1);
  const amp = mix(0.0045, 0.021, run) * k;
  const shape = new Float32Array(N), lim = new Float32Array(N).fill(Infinity);
  const knee = mix(6, 18, run) * D;
  for (let i = 0; i < N; i++) {
    const p = (i / N) * 0.5;
    shape[i] = bothC(WALK_HEIGHT, RUN_HEIGHT, i / N, run) * amp;
    const qP = rigQuat(torso(p, 1, run, {}).Pelvis);
    for (const [side, q] of [['L', p], ['R', p + 0.5]]) {
      // 离地后一小段也计入可达范围，保证蹬离瞬间不把腿拉直
      if (q > duty + 0.03) continue;
      const h = R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(qP).add(R.Pelvis);
      stanceFoot(Math.min(1, q / duty), reach, front, run, sf, k);
      const dx = footX(side, run) - (h.x + swayOf(p, run)), dz = R['Foot' + side].z + sf.z - h.z;
      const d = reachFor(knee);
      lim[i] = Math.min(lim[i], sf.y + Math.sqrt(Math.max(0.0004, d * d - dx * dx - dz * dz)) - h.y);
    }
  }
  let base = -0.002;
  for (let i = 0; i < N; i++) base = Math.min(base, lim[i] - shape[i]);
  // 让骨盆在支撑中段回升一些，避免整步都半蹲；只保留平滑的低频起伏
  const lift = mix(0.003, 0.003, run) * k;
  tab = new Float32Array(N);
  for (let i = 0; i < N; i++) tab[i] = base + lift + shape[i];
  const ex = new Float32Array(N);
  for (let i = 0; i < N; i++) ex[i] = Math.max(0, tab[i] - lim[i]);
  for (let i = 0; i < N; i++) {
    let v = 0;
    for (let o = -12; o <= 12; o++) v = Math.max(v, ex[(i + o + N) % N] * (0.5 + 0.5 * Math.cos(o / 13 * Math.PI)));
    tab[i] -= v;
  }
  // 循环平滑
  for (let it = 0; it < 3; it++) {
    const src = tab.slice();
    for (let i = 0; i < N; i++) tab[i] = (src[(i + N - 1) % N] + 2 * src[i] + src[(i + 1) % N]) / 4;
  }
  let over = 0;
  for (let i = 0; i < N; i++) over = Math.max(over, tab[i] - lim[i]);
  for (let i = 0; i < N; i++) tab[i] -= over;
  if (heightCache.size > 160) heightCache.clear();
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

// 手臂：在给定参考系里给出上臂方向与屈肘角，再换算回胸腔局部
// swing 前摆，abd 外展角，flex 屈肘，inward 前臂内收
function armPose(pose, side, sg, swing, abd, flex, inward, frame = null, chestQ = null) {
  const r1 = R['Forearm' + side].clone().sub(R['UpperArm' + side]).normalize();
  const r2 = R['Hand' + side].clone().sub(R['Forearm' + side]).normalize();
  const ca = Math.cos(abd);
  const d1 = V3(Math.sin(abd) * sg, -Math.cos(swing) * ca, Math.sin(swing) * ca).normalize();
  const bend = V3(-inward * sg, Math.sin(swing), Math.cos(swing));
  bend.addScaledVector(d1, -bend.dot(d1)).normalize();
  const d2 = d1.clone().multiplyScalar(Math.cos(flex)).addScaledVector(bend, Math.sin(flex)).normalize();
  if (frame) { d1.applyQuaternion(frame); d2.applyQuaternion(frame); bend.applyQuaternion(frame); }
  const q1 = new THREE.Quaternion().setFromUnitVectors(r1, d1);
  const fwd = V3(0, 0, 1).applyQuaternion(q1);
  fwd.addScaledVector(d1, -fwd.dot(d1)).normalize();
  const tw = Math.atan2(V3().crossVectors(fwd, bend).dot(d1), fwd.dot(bend));
  q1.premultiply(new THREE.Quaternion().setFromAxisAngle(d1, clamp(tw * 0.6, -0.6, 0.6)));
  const q2 = new THREE.Quaternion().setFromUnitVectors(r2.clone().applyQuaternion(q1), d2).multiply(q1);
  pose['UpperArm' + side] = chestQ ? local(chestQ, q1) : rigEuler(q1);
  pose['Forearm' + side] = local(q1, q2);
}
const IDLE_ABD = 24.5 * D, IDLE_FLEX = 10 * D, IDLE_SWING = 2 * D;

// 摆臂关键帧：同侧腿触地后稍晚摆到最后，前摆稍快、回摆稍缓
const ARM_SWING = [[0.06, -1], [0.19, -0.7], [0.33, 0.05], [0.47, 0.8], [0.58, 1], [0.72, 0.62], [0.88, -0.3]];
const ELBOW = [[0.14, -1], [0.3, -0.5], [0.48, 0.55], [0.64, 1], [0.8, 0.35], [0.98, -0.6]];

// 摆动期腿形（度）：大腿前摆与屈膝
const WALK_SWING_KNEE = [[0, 45], [0.2, 58], [0.38, 56], [0.58, 44], [0.8, 28], [0.9, 24], [1, 26]];
const RUN_SWING_KNEE = [[0, 24], [0.14, 58], [0.3, 84], [0.46, 90], [0.62, 78], [0.78, 52], [0.9, 32], [1, 24]];
const WALK_SWING_THIGH = [[0, 2], [0.2, 10], [0.45, 20], [0.7, 27], [0.88, 27], [1, 25]];
const RUN_SWING_THIGH = [[0, -14], [0.16, -4], [0.36, 18], [0.56, 38], [0.72, 40], [0.86, 30], [1, 20]];
// 摆动期脚掌在角色空间的俯仰（度）
const WALK_SWING_PITCH = [[0, 17], [0.12, 22], [0.3, 12], [0.5, 0], [0.75, -8], [0.9, -12], [1, -11]];
const RUN_SWING_PITCH = [[0, 22], [0.12, 34], [0.3, 46], [0.5, 24], [0.7, 4], [0.88, -5], [1, -5]];

// 当前支撑脚的落点（角色空间），供控制器做世界坐标锁定
export function gaitContact(side, phase, stride, jog) {
  const run = clamp(jog, 0, 1), duty = gaitDuty(run);
  const p = frac(phase + (side === 'L' ? 0 : 0.5));
  const rest = R['Foot' + side];
  return { p, duty, stance: p < duty, x: footX(side, run), z: rest.z + stride * duty * (gaitFront(run) - Math.min(1, p / duty)) };
}

// phase: 0..1 一个完整周期；stride: 一个周期前进距离；jog: 0 走路 → 1 跑步
// motion: 控制器传入的实时运动状态
export function gaitPose(phase, stride, amount, jog = 0, ground = null, motion = null) {
  const pose = {};
  const run = clamp(jog, 0, 1);
  const A = clamp(amount, 0, 1);
  const m = motion || {};
  const duty = gaitDuty(run);
  const front = gaitFront(run);
  // 步幅比例：收步时双脚回到身体正下方
  const reach = stride * duty * (m.locked ? (m.gather ?? 1) : A);
  const amp = clamp(reach / (gaitStride(run) * duty), 0, 1);
  const T = torso(phase, A, run, m);
  pose.Pelvis = T.Pelvis; pose.Spine = T.Spine; pose.Chest = T.Chest;
  const qP = rigQuat(T.Pelvis);
  const qC = qP.clone().multiply(rigQuat(T.Spine)).multiply(rigQuat(T.Chest));

  // 头部保持平稳，望向前方；转弯时反向回正
  const headWant = rigQuat([T.lean * 0.12 + (m.nod || 0), T.chest * 0.1 + (m.look || 0), T.bank * 0.12 + (m.tilt || 0)]);
  const rel = qC.clone().invert().multiply(headWant);
  const half = new THREE.Quaternion().slerp(rel, 0.45);
  pose.Neck = rigEuler(half);
  pose.Head = local(half, rel);

  const sway = swayOf(phase, run) * A;
  const baseY = (ph) => pelvisY(frac(ph), duty, reach, front, run) - (m.dip || 0);
  let py = baseY(phase);

  const gAt = (side, z) => {
    const gh = !ground ? 0 : typeof ground === 'function' ? ground(side, z) : ground[side];
    return clamp(gh, -0.045, 0.045);
  };
  const slope = m.slope || 0;
  const feet = [];
  for (const [side, off, sg] of [['L', 0, 1], ['R', 0.5, -1]]) {
    const p = frac(phase + off);
    const rest = R['Foot' + side];
    const f = { side, sg, p, off, x: mix(rest.x, footX(side, run), amp), restZ: rest.z, stance: p < duty };
    f.end = stanceFoot(1, reach, front, run, {}, amp);
    f.beg = stanceFoot(0, reach, front, run, {}, amp);
    f.sf = f.stance ? stanceFoot(p / duty, reach, front, run, {}, amp) : f.end;
    const lk = m.lock && m.lock[side];
    f.lx = lk ? lk.x : 0; f.lz = lk ? lk.z : 0; f.lyaw = lk ? lk.yaw : 0;
    f.g0 = gAt(side, rest.z + f.sf.base + f.lz);
    f.g1 = f.stance ? f.g0 : gAt(side, rest.z + f.beg.base);
    f.u = f.stance ? 0 : (p - duty) / (1 - duty);
    f.g = f.stance ? f.g0 : mix(f.g0, f.g1, smooth(f.u));
    feet.push(f);
  }
  const low = Math.min(0, feet[0].g, feet[1].g);
  py += low;

  const hipOf = (side, y, q = qP) => R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(q).add(V3(R.Pelvis.x + sway, R.Pelvis.y + y, R.Pelvis.z));
  const ankleOf = (f, sf, w = 1, g = f.g) => {
    const yaw = f.lyaw * w;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return V3(f.x + f.lx * w + sf.dz * s, sf.y + g, f.restZ + sf.base + f.lz * w + sf.dz * c);
  };
  // 够不着时柔和压低骨盆；摆动脚在落地前、离地后也渐入渐出，避免交接时突降
  let drop = 0;
  for (const f of feet) {
    const w = f.stance ? 1 : Math.max(1 - smooth(f.u / 0.25), smooth((f.u - 0.7) / 0.3));
    if (w <= 0) continue;
    const late = !f.stance && f.u > 0.5;
    const an = f.stance ? ankleOf(f, f.sf) : late ? ankleOf(f, f.beg, 0, f.g1) : ankleOf(f, f.end, 1, f.g0);
    const hip = hipOf(f.side, py);
    const h2 = (an.x - hip.x) ** 2 + (an.z - hip.z) ** 2;
    const maxD = reachFor(6 * D);
    const lim = an.y + Math.sqrt(Math.max(0, maxD * maxD - h2));
    drop = Math.max(drop, (hip.y - lim) * w);
  }
  py -= drop;
  pose.offset = [sway, py, 0];

  const cE = rigEuler(qC);
  const armFrame = rigQuat([cE[0] * mix(0.15, 0.5, run), cE[1] * 0.2, cE[2] * 0.85]);

  for (const f of feet) {
    const { side, sg, p } = f;
    const hip = hipOf(side, py);
    const pole = V3(sg * 0.06, 0, 1);
    const ikAt = (h, t) => solveLimb(R['Thigh' + side], R['Shin' + side], R['Foot' + side], h, t, pole, V3(0, 0, 1));
    let s, fq;
    if (f.stance) {
      s = ikAt(hip, ankleOf(f, f.sf));
      fq = rigQuat([f.sf.pitch - slope * 0.4, f.lyaw, 0]);
    } else {
      const u = f.u;
      const t0 = ankleOf(f, f.end, 1, f.g0), t1 = ankleOf(f, f.beg, 0, f.g1);
      const hipAt = (ph) => {
        const q = rigQuat(torso(frac(ph), A, run, m).Pelvis);
        return hipOf(side, baseY(ph) + low, q);
      };
      const h0 = hipAt(duty - f.off), h1 = hipAt(-f.off);
      const ang = (q, hh) => {
        const t = q.mid.clone().sub(hh), k = q.end.clone().sub(q.mid);
        const th = Math.atan2(t.z, -t.y);
        return { th, kn: th - Math.atan2(k.z, -k.y) };
      };
      const A0 = ang(ikAt(h0, t0), h0), A1 = ang(ikAt(h1, t1), h1);
      const thC = (v) => both(WALK_SWING_THIGH, RUN_SWING_THIGH, v, run) * D;
      const knC = (v) => both(WALK_SWING_KNEE, RUN_SWING_KNEE, v, run) * D;
      const e = smooth(u);
      // 关键帧腿形叠加两端修正，修正量沿整段平滑过渡
      const shape = (c, a0, a1) => c(u) + (a0 - c(0)) * (1 - u) ** 2 + (a1 - c(1)) * u * u;
      const k = smooth(amp);
      const th = mix(mix(A0.th, A1.th, e) + 0.25 * Math.sin(Math.PI * u) * amp, shape(thC, A0.th, A1.th), k);
      const kn = Math.max(0.08, mix(mix(A0.kn, A1.kn, e) + 0.5 * Math.sin(Math.PI * u) * Math.min(1, amp * 2), shape(knC, A0.kn, A1.kn), k));
      const pitch = mix(mix(f.end.pitch, f.beg.pitch, e), both(WALK_SWING_PITCH, RUN_SWING_PITCH, u, run) * D * amp, k);
      const o0 = t0.clone().sub(h0), o1 = t1.clone().sub(h1);
      const off = V3(mix(o0.x, o1.x, e), -(L1 * Math.cos(th) + L2 * Math.cos(th - kn)), L1 * Math.sin(th) + L2 * Math.sin(th - kn));
      // 用两端残差保证与支撑期严格衔接
      const r0 = o0.clone().sub(V3(o0.x, -(L1 * Math.cos(A0.th) + L2 * Math.cos(A0.th - A0.kn)), L1 * Math.sin(A0.th) + L2 * Math.sin(A0.th - A0.kn)));
      const r1 = o1.clone().sub(V3(o1.x, -(L1 * Math.cos(A1.th) + L2 * Math.cos(A1.th - A1.kn)), L1 * Math.sin(A1.th) + L2 * Math.sin(A1.th - A1.kn)));
      off.add(r0.lerp(r1, e));
      const tgt = hip.clone().add(off);
      // 两端与当前髋高的偏差平滑抵消，保证交接处位置连续
      tgt.y += drop * Math.min(1, 1 - smooth(u / 0.3) + smooth((u - 0.7) / 0.3));
      // 鞋底离地余量
      const ro = rollAnkle(pitch, {});
      const clear = mix(0.008, 0.012, run) * Math.sin(Math.PI * u) * Math.min(1, amp * 1.5);
      const floor = ro.dy + f.g + clear;
      if (tgt.y < floor) tgt.y = floor;
      s = ikAt(hip, tgt);
      fq = rigQuat([pitch - slope * 0.4 * (1 - Math.sin(Math.PI * u)), f.lyaw * (1 - e), 0]);
    }
    pose['Thigh' + side] = local(qP, s.q1);
    pose['Shin' + side] = local(s.q1, s.q2);
    pose['Foot' + side] = local(s.q2, fq);

    // 手臂与同侧腿反向摆动；肘与腕依次滞后
    const sw = cycle(ARM_SWING, p);
    const el = cycle(ELBOW, p);
    const elK = el * 0.5 + 0.5;
    const swing = mix(IDLE_SWING, (sw * mix(15, 27, run) + mix(0, -8, run)) * D, A);
    const abd = mix(IDLE_ABD, (mix(23.5, 26, run) + 1.5 * (1 - Math.abs(sw))) * D + Math.abs(T.bank) * 0.35, A);
    const flex = mix(IDLE_FLEX, mix(mix(12, 24, elK), mix(68, 90, elK), run) * D, A);
    const inward = mix(0.02, mix(0.02 + 0.04 * elK, 0.06 + 0.05 * elK, run), A);
    armPose(pose, side, sg, swing, abd, flex, inward, armFrame, qC);
    const vel = cycle(ELBOW, p + 0.03) - cycle(ELBOW, p - 0.03);
    pose['Hand' + side] = [(0.04 + vel * mix(0.35, 0.4, run)) * A, -sg * 0.08 * A, sg * 0.04 * A];
  }
  return pose;
}

// 站立双腿：按骨盆位移与脚下高度解算，脚掌始终贴地
function standLegs(pose, gl = 0, gr = 0) {
  const o = pose.offset || [0, 0, 0];
  const qP = rigQuat(pose.Pelvis || [0, 0, 0]);
  const pp = R.Pelvis.clone().add(V3(o[0], o[1], o[2]));
  for (const [side, sg, g] of [['L', 1, gl], ['R', -1, gr]]) {
    const hip = R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(qP).add(pp);
    const ft = R['Foot' + side].clone();
    ft.y += g;
    const s = solveLimb(R['Thigh' + side], R['Shin' + side], R['Foot' + side], hip, ft, V3(sg * 0.06, 0, 1), V3(0, 0, 1));
    pose['Thigh' + side] = local(qP, s.q1);
    pose['Shin' + side] = local(s.q1, s.q2);
    pose['Foot' + side] = local(s.q2, new THREE.Quaternion());
  }
  return pose;
}

// 停步回稳：膝盖轻轻一软，吸收余下的惯性
export function settlePose(pose, k, ground = null) {
  const o = pose.offset || [0, 0, 0];
  const v = Math.max(0, k);
  pose.offset = [o[0], o[1] - v * 0.012, o[2]];
  standLegs(pose, ground ? ground.L : 0, ground ? ground.R : 0);
  const add = (n, x) => { const r = pose[n] || [0, 0, 0]; pose[n] = [r[0] + x, r[1], r[2], r[3] || 0]; };
  add('Spine', v * 0.025); add('Chest', v * 0.012); add('Head', -v * 0.03);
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
  if (Math.abs(L) < 0.004 && Math.abs(R) < 0.004) return pose;
  // 起伏较大时只适度屈膝，避免单腿折起
  L = clamp(L, -0.02, 0.02); R = clamp(R, -0.02, 0.02);
  const low = Math.min(0, L, R);
  const o = pose.offset || [0, 0, 0];
  pose.offset = [o[0], o[1] + low, o[2]];
  return standLegs(pose, L, R);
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
  const env = smooth((u - 0.15) / 0.15) * (1 - smooth((u - 0.6) / 0.18));
  const yaw = side * (0.35 + r * 0.25) * env * look;
  const tilt = (r > 0.6 ? -0.1 : 0.06) * env * look;
  // 放松的对立式站姿：重心缓缓落在一侧腿上
  const c = 0.75 + 0.25 * Math.sin(t * 0.31);
  pose.offset = [0.005 * c, -0.002, 0];
  pose.Pelvis = [0, 0.03 * c, 0.025 * c];
  pose.Spine = [b * 0.012, yaw * 0.12 - 0.015 * c, -0.022 * c];
  pose.Chest = [-b * 0.022, yaw * 0.2 - 0.02 * c, -0.014 * c];
  pose.Neck = [b * 0.008, yaw * 0.3, 0.01 * c];
  pose.Head = [tilt + b * 0.008, yaw * 0.5 + Math.sin(t * 0.37) * 0.05, side * 0.06 * env * look + 0.01 * c];
  standLegs(pose);
  const qC = rigQuat(pose.Pelvis).multiply(rigQuat(pose.Spine)).multiply(rigQuat(pose.Chest));
  const cE = rigEuler(qC);
  const frame = rigQuat([cE[0] * 0.15, cE[1] * 0.2, cE[2] * 0.6]);
  for (const [sd, sg] of [['L', 1], ['R', -1]]) {
    armPose(pose, sd, sg, IDLE_SWING + b * 0.01, IDLE_ABD + b * 0.012, IDLE_FLEX + (sg < 0 ? 0.04 : 0), 0.02, frame, qC);
  }
  return pose;
}
