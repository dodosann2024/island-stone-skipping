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
export const gaitDuty = (run) => mix(0.55, 0.25, run);
export const gaitStride = (run) => mix(0.52, 1.0, run);
// 触地点相对髋部的前移比例
export const gaitFront = (run) => mix(0.52, 0.42, run);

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
// 凉鞋脚跟与前脚掌支点（相对脚踝）
const HEEL = 0.044, TOE = 0.118;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const reachFor = (knee) => Math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(knee));

// 关键帧曲线（Catmull-Rom），keys: [[t, v], ...]，t 在 0..1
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
const both = (w, r, t, run) => mix(curve(w, t), curve(r, t), run);

// 支撑期脚掌俯仰（度，负为勾脚尖/背屈，正为绷脚/跖屈）
const WALK_PITCH = [[0, -20], [0.15, 0], [0.3, 0], [0.55, 0], [0.7, 0], [0.88, 10], [1, 22]];
const RUN_PITCH = [[0, -18], [0.18, 0], [0.3, 0], [0.45, 0], [0.75, 14], [1, 30]];

// 脚踝绕支点翻转后的偏移
function rollAnkle(pitch, out) {
  const pivot = pitch < 0 ? -HEEL : TOE;
  const c = Math.cos(pitch), s = Math.sin(pitch);
  const ry = ANKLE, rz = -pivot;
  out.dy = ry * c - rz * s;
  out.dz = pivot + ry * s + rz * c;
  return out;
}
function stanceFoot(u, reach, front, run, out) {
  out.pitch = both(WALK_PITCH, RUN_PITCH, u, run) * D;
  out.base = reach * (front - u);
  rollAnkle(out.pitch, out);
  out.z = out.base + out.dz;
  out.y = out.dy;
  return out;
}

const swayOf = (phase, duty, run) => Math.cos((phase - duty * 0.5) * TAU) * mix(0.02, 0.012, run);
const footX = (side, run) => R['Foot' + side].x * mix(0.9, 0.78, run);

function torso(phase, duty, A, run, m) {
  const ph = Math.cos(phase * TAU);
  const mid = Math.cos((phase - duty * 0.5) * TAU);
  const c2 = Math.cos((phase - duty * 0.5) * TAU * 2);
  const twist = ph * mix(11, 17, run) * D * A;
  // 胸腔在角色空间里的反向扭转
  const chest = -Math.cos(phase * TAU - 0.25) * mix(14, 21, run) * D * A;
  const lean = mix(6.5, 22, run) * D * A + (m.accel || 0);
  const roll = mid * mix(5, 5, run) * D * A;
  const bank = m.bank || 0;
  const bob = c2 * mix(-1.5, 3, run) * D * A;
  const pel = -twist;
  const rel = -chest - pel; // chest 与骨盆反向
  const Pelvis = [lean * 0.35 + bob * 0.4, pel, roll + bank * 0.5];
  const Spine = [lean * 0.38, rel * 0.5, -roll * 0.75 + bank * 0.28];
  const Chest = [lean * 0.27 + bob * 0.6, rel * 0.5, -roll * 0.6 + bank * 0.22];
  return { Pelvis, Spine, Chest, twist, chest: -chest, lean, roll, bank };
}

// 骨盆高度曲线：支撑期由期望膝角决定，腾空期弹起
const WALK_STANCE_KNEE = [[0, 8], [0.15, 18], [0.4, 8], [0.6, 6], [0.8, 10], [1, 22]];
const RUN_STANCE_KNEE = [[0, 20], [0.35, 36], [0.6, 26], [1, 12]];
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
  const kneeAt = (u) => both(WALK_STANCE_KNEE, RUN_STANCE_KNEE, u, run) * D;
  const off = hipH(duty, 'L', 1, kneeAt(1)), on = hipH(0.5, 'R', 0, kneeAt(0));
  const k = clamp(reach / (gaitStride(run) * duty), 0.3, 1);
  for (let i = 0; i < N; i++) {
    const p = (i / N) * 0.5;
    let h = Infinity;
    for (const [side, q] of [['L', p], ['R', p + 0.5]]) {
      if (q >= duty) continue;
      const u = q / duty;
      h = Math.min(h, hipH(p, side, u, kneeAt(u)));
      lim[i] = Math.min(lim[i], hipH(p, side, u, 3 * D));
    }
    if (h === Infinity) {
      const u = (p - duty) / (0.5 - duty);
      h = mix(off, on, u) + 4 * u * (1 - u) * 0.05 * run * k;
    }
    want[i] = h;
  }
  const fit = (src, K) => {
    const out = new Float32Array(N);
    for (let j = 0; j <= K; j++) {
      let a = 0, b = 0;
      for (let i = 0; i < N; i++) { const t = (i / N) * TAU * j; a += src[i] * Math.cos(t); b += src[i] * Math.sin(t); }
      const s = (j ? 2 : 1) / N;
      for (let i = 0; i < N; i++) { const t = (i / N) * TAU * j; out[i] += s * (a * Math.cos(t) + b * Math.sin(t)); }
    }
    return out;
  };
  tab = fit(want, 3);
  if (run > 0) {
    // 落地时膝盖留一点缓冲，避免伸直锁死
    for (let i = 0; i < N; i++) tab[i] -= 0.006 * run * k * Math.pow(0.5 + 0.5 * Math.cos((i / N) * TAU), 2);
  }
  if (run < 1) {
    // 走路：支撑中期最高、触地后最低的倒钟摆起伏
    const wb = new Float32Array(N);
    const ampW = 0.0095 * k;
    for (let i = 0; i < N; i++) wb[i] = ampW * Math.cos(((i / N) * 0.5 - duty * 0.5) * TAU * 2);
    let base = Infinity;
    for (let i = 0; i < N; i++) base = Math.min(base, lim[i] - wb[i]);
    for (let i = 0; i < N; i++) tab[i] = mix(base + wb[i], tab[i], run);
  }
  // 只在够不着的地方柔和压低，保留起伏幅度
  for (let it = 0; it < 4; it++) {
    const ex = new Float32Array(N);
    for (let i = 0; i < N; i++) ex[i] = Math.max(0, tab[i] - lim[i]);
    const sm = new Float32Array(N);
    for (let i = 0; i < N; i++) { let v = 0; for (let o = -6; o <= 6; o++) v = Math.max(v, ex[(i + o + N) % N] * (1 - Math.abs(o) / 7)); sm[i] = v; }
    for (let i = 0; i < N; i++) tab[i] -= sm[i];
  }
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
function armPose(pose, side, sg, swing, out, flex, inward, twistK = 0.7) {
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
  q1.premultiply(new THREE.Quaternion().setFromAxisAngle(d1, clamp(tw * twistK, -0.7, 0.7)));
  const q2 = new THREE.Quaternion().setFromUnitVectors(r2.clone().applyQuaternion(q1), d2).multiply(q1);
  pose['UpperArm' + side] = rigEuler(q1);
  pose['Forearm' + side] = local(q1, q2);
}

// 摆动期腿形（度）：大腿前摆与屈膝
const WALK_SWING_KNEE = [[0, 55], [0.15, 66], [0.32, 62], [0.55, 46], [0.8, 30], [1, 38]];
const RUN_SWING_KNEE = [[0, 8], [0.08, 50], [0.16, 90], [0.28, 112], [0.42, 112], [0.58, 94], [0.74, 64], [0.88, 32], [1, 14]];
const WALK_SWING_THIGH = [[0, 0], [0.2, 12], [0.45, 24], [0.7, 38], [0.88, 42], [1, 42]];
const RUN_SWING_THIGH = [[0, -18], [0.14, -6], [0.34, 30], [0.52, 66], [0.66, 72], [0.82, 48], [1, 20]];
// 摆动期脚掌在角色空间的俯仰（度）
const WALK_SWING_PITCH = [[0, 22], [0.1, 32], [0.2, 28], [0.45, 2], [0.75, -18], [0.9, -23], [1, -20]];
const RUN_SWING_PITCH = [[0, 30], [0.08, 42], [0.2, 62], [0.45, 40], [0.7, 0], [0.88, -20], [1, -18]];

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
  const reach = stride * duty * (m.locked ? 1 : A);
  const amp = m.locked ? clamp(stride / gaitStride(run), 0.3, 1) : A;
  const T = torso(phase, duty, A, run, m);
  pose.Pelvis = T.Pelvis; pose.Spine = T.Spine; pose.Chest = T.Chest;
  const qP = rigQuat(T.Pelvis);
  const qC = qP.clone().multiply(rigQuat(T.Spine)).multiply(rigQuat(T.Chest));

  // 头部：望向前方，滞后于脚步的点头与侧摆
  const lagPh = phase - duty * 0.5 - mix(0.12, 0.12, run);
  const lag = Math.cos(lagPh * TAU * 2);
  const nod = lag * mix(-4, 5, run) * D * A + (m.nod || 0);
  const tilt = Math.cos(lagPh * TAU) * mix(2.5, 3.5, run) * D * A + (m.tilt || 0);
  const headWant = rigQuat([T.lean * mix(0.25, 0.3, run) + nod, T.chest * 0.15 + (m.look || 0), T.bank * 0.35 + tilt]);
  const rel = qC.clone().invert().multiply(headWant);
  const half = new THREE.Quaternion().slerp(rel, 0.45);
  pose.Neck = rigEuler(half);
  pose.Head = local(half, rel);

  const sway = swayOf(phase, duty, run) * A + (m.bank || 0) * 0.06;
  let py = pelvisY(phase, duty, reach, front, run) * (m.locked ? 1 : A) - (m.dip || 0);

  const gAt = (side, z) => {
    const gh = !ground ? 0 : typeof ground === 'function' ? ground(side, z) : ground[side];
    return clamp(gh, -0.04, 0.04);
  };
  const feet = [];
  for (const [side, off, sg] of [['L', 0, 1], ['R', 0.5, -1]]) {
    const p = frac(phase + off);
    const rest = R['Foot' + side];
    const f = { side, sg, p, x: mix(rest.x, footX(side, run), A), restZ: rest.z, stance: p < duty };
    f.sf = stanceFoot(Math.min(1, p / duty), reach, front, run, {});
    const lk = m.lock && m.lock[side];
    f.lx = lk ? lk.x : 0; f.lz = lk ? lk.z : 0; f.lyaw = lk ? lk.yaw : 0;
    f.g = gAt(side, rest.z + f.sf.base + f.lz);
    feet.push(f);
  }
  const low = Math.min(0, feet[0].g, feet[1].g);
  py += low;

  const hipOf = (side, y) => R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(qP).add(V3(R.Pelvis.x + sway, R.Pelvis.y + y, R.Pelvis.z));
  const ankleOf = (f, sf, w = 1) => {
    const yaw = f.lyaw * w;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return V3(f.x + f.lx * w + sf.dz * s, sf.y + f.g, f.restZ + sf.base + f.lz * w + sf.dz * c);
  };
  for (const f of feet) {
    if (!f.stance) continue;
    const hip = hipOf(f.side, py), an = ankleOf(f, f.sf);
    const h2 = (an.x - hip.x) ** 2 + (an.z - hip.z) ** 2;
    const maxD = reachFor(2 * D);
    const lim = an.y + Math.sqrt(Math.max(0, maxD * maxD - h2));
    if (hip.y > lim) py -= hip.y - lim;
  }
  pose.offset = [sway, py, 0];

  for (const f of feet) {
    const { side, sg, p } = f;
    const hip = hipOf(side, py);
    const pole = V3(sg * 0.08, 0, 1);
    const ik = (t) => solveLimb(R['Thigh' + side], R['Shin' + side], R['Foot' + side], hip, t, pole, V3(0, 0, 1));
    let s, fq;
    if (f.stance) {
      s = ik(ankleOf(f, f.sf));
      fq = rigQuat([f.sf.pitch, f.lyaw, 0]);
    } else {
      const u = (p - duty) / (1 - duty);
      const endS = stanceFoot(1, reach, front, run, {});
      const begS = stanceFoot(0, reach, front, run, {});
      const t0 = ankleOf(f, endS, 1), t1 = ankleOf(f, begS, 0);
      // 两端腿形按离地、落地时刻的髋高计算，避免落地前膝盖被拉直
      const hipAt = (ph) => {
        const q = rigQuat(torso(frac(ph), duty, A, run, m).Pelvis);
        const y = pelvisY(frac(ph), duty, reach, front, run) * (m.locked ? 1 : A) - (m.dip || 0) + low;
        return R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(q).add(V3(R.Pelvis.x + sway, R.Pelvis.y + y, R.Pelvis.z));
      };
      const offPh = side === 'L' ? 0 : 0.5;
      const h0 = hipAt(duty - offPh), h1 = hipAt(-offPh);
      const ikAt = (h, t) => solveLimb(R['Thigh' + side], R['Shin' + side], R['Foot' + side], h, t, pole, V3(0, 0, 1));
      const a = ikAt(h0, t0), b = ikAt(h1, t1);
      const ang = (q, hh) => {
        const t = q.mid.clone().sub(hh), k = q.end.clone().sub(q.mid);
        const th = Math.atan2(t.z, -t.y);
        return { th, kn: th - Math.atan2(k.z, -k.y) };
      };
      const A0 = ang(a, h0), A1 = ang(b, h1);
      const thC = (v) => both(WALK_SWING_THIGH, RUN_SWING_THIGH, v, run) * D;
      const knC = (v) => both(WALK_SWING_KNEE, RUN_SWING_KNEE, v, run) * D;
      const e = smooth(u);
      const th = mix(mix(A0.th, A1.th, e), thC(u) + (A0.th - thC(0)) * (1 - smooth(u / 0.45)) + (A1.th - thC(1)) * smooth((u - 0.55) / 0.45), amp);
      const kn = Math.max(0.06, mix(mix(A0.kn, A1.kn, e), knC(u) + (A0.kn - knC(0)) * (1 - smooth(u / mix(0.25, 0.12, run))) + (A1.kn - knC(1)) * smooth((u - 0.75) / 0.25), amp));
      const pitch = mix(mix(endS.pitch, begS.pitch, e), both(WALK_SWING_PITCH, RUN_SWING_PITCH, u, run) * D, amp);
      // 由腿形得到脚的目标点，再交给 IK
      const tz = L1 * Math.sin(th) + L2 * Math.sin(th - kn);
      const ty = -(L1 * Math.cos(th) + L2 * Math.cos(th - kn));
      const tx = mix(t0.x, t1.x, e);
      const tgt = V3(tx, hip.y + ty, hip.z + tz);
      // 两端贴合支撑落点
      const w0 = 1 - smooth(u / mix(0.12, 0.06, run)), w1 = smooth((u - 0.85) / 0.15);
      // 离地、落地两端平滑贴合支撑落点
      tgt.addScaledVector(t0.clone().sub(h0).add(hip).sub(tgt), w0);
      tgt.addScaledVector(t1.clone().sub(h1).add(hip).sub(tgt), w1);
      tgt.lerp(t0, 1 - smooth(u / 0.03)).lerp(t1, smooth((u - 0.97) / 0.03));
      // 鞋底离地余量
      const ro = rollAnkle(pitch, {});
      const clear = mix(0.01, 0.03, run) * Math.sin(Math.PI * u) * amp;
      const floor = ro.dy + f.g + clear;
      if (tgt.y < floor) tgt.y = floor;
      s = ik(tgt);
      fq = rigQuat([pitch, f.lyaw * (1 - e), 0]);
    }
    pose['Thigh' + side] = local(qP, s.q1);
    pose['Shin' + side] = local(s.q1, s.q2);
    pose['Foot' + side] = local(s.q2, fq);

    // 手臂与同侧腿反向摆动；肘与腕依次滞后
    const ph = p * TAU - mix(0.25, 0.15, run);
    const sw = -Math.cos(ph); // 正为向前
    const el = -Math.cos(ph - 50 * D);
    const fwdK = sw * 0.5 + 0.5, elK = el * 0.5 + 0.5;
    const swing = (sw * mix(32, 48, run) + mix(4, 0, run)) * D * A + T.lean * mix(0.75, 0.6, run);
    const out = mix(0.26, mix(0.22, 0.24, run) + (1 - fwdK) * mix(0.03, 0.1, run), A);
    const flex = mix(6 * D, mix(mix(8, 33, elK), mix(52, 108, elK), run) * D, A);
    const inward = mix(0.1, mix(0.1 + 0.12 * elK, 0.05 + 0.15 * elK, run), A);
    armPose(pose, side, sg, swing, out, flex, inward, mix(0.6, 0.8, run));
    // 手腕拖拽：与前臂速度反向
    const vel = Math.sin(ph - 50 * D);
    pose['Hand' + side] = [(0.06 + vel * mix(15, 18, run) * D) * A, -sg * 0.15 * A, -sg * (0.08 + 0.06 * vel) * A];
  }
  return pose;
}

// 停步回稳：屈膝下沉、身体后仰再回弹
export function settlePose(pose, k, lean, ground = null) {
  const o = pose.offset || [0, 0, 0];
  const w = smooth(Math.abs(k) / 0.25);
  const blend = (n, v) => { const c = pose[n] || [0, 0, 0]; pose[n] = [mix(c[0], v[0], w), mix(c[1], v[1], w), mix(c[2], v[2], w)]; };
  const drop = Math.max(0, k) * 0.035;
  const P = pose.Pelvis || [0, 0, 0];
  const pel = [P[0] + lean * 0.3, P[1], P[2]];
  const qP = rigQuat(pel);
  const off = V3(o[0], o[1] - drop, o[2]);
  const pp = R.Pelvis.clone().add(off);
  pose.offset = off.toArray();
  pose.Pelvis = pel;
  for (const [side, sg] of [['L', 1], ['R', -1]]) {
    const hip = R['Thigh' + side].clone().sub(R.Pelvis).applyQuaternion(qP).add(pp);
    const ft = R['Foot' + side].clone();
    if (ground) ft.y += ground[side];
    const s = solveLimb(R['Thigh' + side], R['Shin' + side], R['Foot' + side], hip, ft, V3(sg * 0.1, 0, 1), V3(0, 0, 1));
    blend('Thigh' + side, local(qP, s.q1));
    blend('Shin' + side, local(s.q1, s.q2));
    blend('Foot' + side, local(s.q2, new THREE.Quaternion()));
    const ua = pose['UpperArm' + side] || [0, 0, 0];
    pose['UpperArm' + side] = [ua[0] - k * 0.4, ua[1], ua[2] + sg * Math.max(0, k) * 0.18];
    const fa = pose['Forearm' + side] || [0, 0, 0];
    pose['Forearm' + side] = [fa[0] - Math.max(0, k) * 0.25, fa[1], fa[2]];
  }
  const add = (n, x) => { const r = pose[n] || [0, 0, 0]; pose[n] = [r[0] + x, r[1], r[2], r[3] || 0]; };
  add('Spine', lean * 0.45); add('Chest', lean * 0.25); add('Head', -lean * 0.4 + k * 0.08);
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
