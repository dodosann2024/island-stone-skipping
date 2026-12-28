// 把 Mixamo 真人动捕（T-pose）重定向到 botw_hero_v20（A-pose）的角色空间骨架，
// 输出只含动画的轻量 GLB。
// 用法：node tools/bake_mocap.mjs <Mixamo GLB 目录>
import fs from 'fs';
import { loadGLB, THREE } from './glb_reader.mjs';
import { BONES, PARENT, RIG_REST, MIXAMO_MAP, TARGET_HEIGHT, FINGER_CURL, FINGERS, rigQuat, setFootGeometry } from '../src/character/rig.js';
import { Pose, mixPose, alignQ, curve } from '../src/character/clips.js';

const SRC = process.argv[2] || 'mocap_src';
const OUT = new URL('../public/models/botw_mocap_clips.glb', import.meta.url);
const D = Math.PI / 180;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0) => rigQuat([x, y, z]);
const ss = (a, b, t) => THREE.MathUtils.smoothstep(t, a, b);
const SIDES = [['Left', 1], ['Right', -1]];
const perp = (v, n) => v.clone().addScaledVector(n, -v.dot(n)).normalize();

// ---- 目标骨架静止姿态（与 rig.js 的 retargetMixamo 一致）----
const tgt = loadGLB(new URL('../public/models/botw_hero_v20.glb', import.meta.url).pathname);
const wpos = (o) => o.getWorldPosition(V());
const k = TARGET_HEIGHT / (wpos(tgt.byName.HeadTopEnd).y + 0.033);
const SRCNAME = {};
for (const [m, n] of Object.entries(MIXAMO_MAP)) SRCNAME[n] = m.replace(/^mixamorig/, '').replace(/_/g, '');
const T = (n) => wpos(tgt.byName[n]).multiplyScalar(k);
for (const b of BONES) if (b !== 'Root') RIG_REST[b].copy(T(SRCNAME[b]));
for (const [S] of SIDES) {
  const hand = T(S + 'Hand');
  const dir = T(S + 'HandMiddle1').sub(hand).normalize();
  const across = T(S + 'HandIndex1').sub(T(S + 'HandPinky1')).normalize();
  const palm = V().crossVectors(dir, across).normalize();
  if (S === 'Right') palm.negate();
  FINGER_CURL[S] = { dir, palm, across };
}
const ankleH = RIG_REST.LeftFoot.y;
const toeOff = RIG_REST.LeftToeBase.clone().sub(RIG_REST.LeftFoot);
const toeLen = T('LeftToeEnd').z - RIG_REST.LeftFoot.z;
const heelZ = -0.062, ballZ = toeLen * 0.62, toeZ = toeLen + 0.012;
setFootGeometry(ankleH, heelZ, ballZ, toeZ);
const len = (a, b) => RIG_REST[a].distanceTo(RIG_REST[b]);
const tgtLeg = len('LeftUpLeg', 'LeftLeg') + len('LeftLeg', 'LeftFoot');

// ---- 重定向 ----
function source(name) {
  const g = loadGLB(SRC + '/' + name + '.glb');
  const a = g.anims[0];
  const t0 = Math.min(...a.tracks.map((t) => t.times[0]));
  const dur = a.dur - t0;
  const P = (n) => wpos(g.byName[n]);
  const W = (n) => g.byName[n].getWorldQuaternion(new THREE.Quaternion());
  const bind = {}, C = {};
  for (const b of BONES) if (b !== 'Root') { bind[b] = W(SRCNAME[b]).invert(); C[b] = new THREE.Quaternion(); }
  // 四肢：把目标 A-pose 骨段方向对齐到源 T-pose 方向
  const limb = (b, c) => {
    const sd = P(SRCNAME[c]).sub(P(SRCNAME[b])).normalize();
    const td = RIG_REST[c].clone().sub(RIG_REST[b]).normalize();
    C[b].setFromUnitVectors(td, sd);
  };
  for (const [S] of SIDES) {
    limb(S + 'UpperArm', S + 'Forearm');
    limb(S + 'Forearm', S + 'Hand');
    limb(S + 'UpLeg', S + 'Leg');
    limb(S + 'Leg', S + 'Foot');
    // 手：同时对齐手指方向与掌心法线
    const h = P(S + 'Hand');
    const sd = P(S + 'HandMiddle1').sub(h).normalize();
    const sa = P(S + 'HandIndex1').sub(P(S + 'HandPinky1')).normalize();
    const sp = V().crossVectors(sd, sa).normalize();
    if (S === 'Right') sp.negate();
    C[S + 'Hand'] = alignQ(FINGER_CURL[S].dir, FINGER_CURL[S].palm, sd, sp);
    // 前臂扭转跟随手掌的一部分，避免腕部拧麻花
    const fa = P(S + 'Hand').sub(P(S + 'ForeArm')).normalize();
    const cur = perp(FINGER_CURL[S].palm.clone().applyQuaternion(C[S + 'Forearm']), fa);
    const want = perp(sp, fa);
    const tw = Math.atan2(V().crossVectors(cur, want).dot(fa), cur.dot(want));
    C[S + 'Forearm'].premultiply(new THREE.Quaternion().setFromAxisAngle(fa, tw * 0.5));
    // 脚：只对齐水平朝向，保持脚底平贴
    const sf = P(S + 'ToeBase').sub(P(S + 'Foot'));
    const tf = RIG_REST[S + 'ToeBase'].clone().sub(RIG_REST[S + 'Foot']);
    const yaw = Math.atan2(sf.x, sf.z) - Math.atan2(tf.x, tf.z);
    C[S + 'Foot'].setFromAxisAngle(V(0, 1, 0), yaw);
    C[S + 'ToeBase'].copy(C[S + 'Foot']);
  }
  const hip0 = P('Hips');
  const srcLeg = P('LeftUpLeg').distanceTo(P('LeftLeg')) + P('LeftLeg').distanceTo(P('LeftFoot'));
  const ratio = tgtLeg / srcLeg;
  const at = (u) => {
    g.pose(a, t0 + u * dur);
    const p = new Pose();
    const world = { Root: new THREE.Quaternion() };
    for (const b of BONES) {
      if (b === 'Root') continue;
      const w = W(SRCNAME[b]).multiply(bind[b]).multiply(C[b]);
      world[b] = w;
      p.q[b].copy(world[PARENT[b]].clone().invert().multiply(w));
    }
    const hp = P('Hips');
    p.off.copy(hp).sub(hip0).multiplyScalar(ratio);
    p.raw = hp.clone();
    return p;
  };
  return { at, dur, ratio, hip0, name };
}

// 脚底最低点
function soleY(p, S) {
  const f = p.wp(S + 'Foot'), q = p.wq(S + 'Foot');
  const heel = V(0, -ankleH, heelZ).applyQuaternion(q).add(f);
  const ball = V(toeOff.x, -ankleH, toeOff.z).applyQuaternion(q).add(f);
  return Math.min(heel.y, ball.y);
}
const lowest = (p) => Math.min(soleY(p, 'Left'), soleY(p, 'Right'));

function sampleLoop(src, n, shift = 0) {
  const out = [];
  const z0 = src.at(0).raw.z, z1 = src.at(1).raw.z;
  const x0 = src.at(0).raw.x, x1 = src.at(1).raw.x;
  let mx = 0, mz = 0;
  for (let i = 0; i < n; i++) {
    const u = ((i / n + shift) % 1 + 1) % 1;
    const p = src.at(u);
    p.off.z -= (z1 - z0) * u * src.ratio;
    p.off.x -= (x1 - x0) * u * src.ratio;
    mx += p.off.x / n; mz += p.off.z / n;
    out.push(p);
  }
  for (const p of out) { p.off.x -= mx; p.off.z -= mz; }
  return out;
}

// 找出左脚着地相位
function contactPhase(src) {
  const n = 120, fr = sampleLoop(src, n);
  const ys = fr.map((p) => soleY(p, 'Left'));
  const lo = Math.min(...ys);
  const on = ys.map((y) => y < lo + 0.025);
  let start = 0, best = -1;
  for (let i = 0; i < n; i++) if (on[i] && !on[(i - 1 + n) % n]) {
    let L = 0; while (on[(i + L) % n] && L < n) L++;
    if (L > best) { best = L; start = i; }
  }
  return { start: start / n, duty: best / n };
}

// 姿态修饰工具
const torsoLean = (p) => { const t = p.wp('Neck').sub(p.wp('Hips')); return Math.atan2(t.z, t.y); };
function addLean(p, ang) {
  // 前倾由髋与脊柱分担，腿保持原世界朝向
  p.turnKeep('Hips', Q(ang * 0.45), ['LeftUpLeg', 'RightUpLeg']);
  p.turnKeep('Spine', Q(ang * 0.25));
  p.turnKeep('Spine1', Q(ang * 0.2));
  p.turnKeep('Chest', Q(ang * 0.1));
}
function levelHead(p, k = 0.6) {
  const h = p.wq('Head');
  const e = new THREE.Euler().setFromQuaternion(h, 'YXZ');
  const want = Q(e.x * (1 - k), e.y * (1 - k * 0.5), e.z * (1 - k));
  const nq = p.wq('Neck');
  const d = want.clone().multiply(h.clone().invert());
  p.setWorld('Neck', new THREE.Quaternion().slerp(d, 0.5).multiply(nq));
  p.setWorld('Head', want);
}
// 收拢手臂：限制上臂与前臂的侧向分量
function tuckArms(p, keep = 0.6, minOut = 0.08) {
  for (const [S, s] of SIDES) {
    const U = S + 'UpperArm', F = S + 'Forearm', H = S + 'Hand';
    const d1 = p.dirOf(U, F), d2 = p.dirOf(F, H);
    const n1 = d1.clone(); n1.x = s * THREE.MathUtils.clamp(d1.x * s * keep, minOut, 0.22);
    const n2 = d2.clone(); n2.x = s * THREE.MathUtils.clamp(d2.x * s * keep, -0.3, 0.15);
    p.aim(U, F, n1.normalize());
    p.aim(F, H, n2.normalize());
  }
}
function elbows(p, fn) {
  for (const [S] of SIDES) {
    const U = S + 'UpperArm', F = S + 'Forearm', H = S + 'Hand';
    const cur = p.bend(U, F, H);
    const fwd = V(0, 0, 1).applyQuaternion(p.wq('Chest'));
    p.flex(U, F, H, fn(cur), fwd);
  }
}
// 掌心朝向身体内侧
function palmsIn(p, w = 1, back = 0.15) {
  for (const [S, s] of SIDES) {
    const H = S + 'Hand', F = S + 'Forearm';
    const dir = p.dirOf(F, H);
    const chest = p.wq('Chest');
    const want = V(-s, 0, -back).applyQuaternion(chest);
    const cur = p.palmOf(S);
    const palm = cur.clone().lerp(perp(want, dir), w).normalize();
    const hd = p.handDirOf(S).lerp(dir, 0.5).normalize();
    p.hand(S, hd, palm);
  }
}
function knees(p, fn) {
  for (const [S] of SIDES) {
    const a = S + 'UpLeg', b = S + 'Leg', c = S + 'Foot';
    const fq = p.wq(c);
    const cur = p.bend(a, b, c);
    const back = V(0, 0, -1).applyQuaternion(p.wq(a));
    p.flex(a, b, c, fn(cur, S), back);
    p.setWorld(c, fq);
  }
}
// 抬高骨盆并保持双脚位置，使支撑腿伸直
function liftHips(p, dy, feet) {
  p.off.y += dy;
  for (const [S] of SIDES) p.reachLeg(S, feet[S]);
}
const feetOf = (p) => ({ Left: p.wp('LeftFoot'), Right: p.wp('RightFoot') });

// 循环平滑
function smooth(arr, r) {
  const n = arr.length;
  return arr.map((_, i) => { let s = 0, w = 0; for (let j = -r; j <= r; j++) { const g = Math.exp(-(j * j) / (r * r * 0.5 + 1e-6)); s += arr[(i + j + n) % n] * g; w += g; } return s / w; });
}

const clips = [];
function smoothTwistPops(frames, loop) {
  const n = frames.length;
  if (n < 4) return;
  const checkBones = ['LeftUpperArm', 'LeftForearm', 'LeftHand', 'RightUpperArm', 'RightForearm', 'RightHand'];
  for (const b of checkBones) {
    // Sign-align sequence first
    for (let i = 1; i < n; i++) {
      if (frames[i - 1].q[b].dot(frames[i].q[b]) < 0) frames[i].q[b].set(-frames[i].q[b].x, -frames[i].q[b].y, -frames[i].q[b].z, -frames[i].q[b].w);
    }
    // Smooth any single-frame angular spike > 30 deg
    for (let pass = 0; pass < 3; pass++) {
      const next = frames.map((f) => f.q[b].clone());
      for (let i = 0; i < n; i++) {
        if (!loop && (i === 0 || i === n - 1)) continue;
        const p = frames[(i - 1 + n) % n].q[b];
        const c = frames[i].q[b];
        const nx = frames[(i + 1) % n].q[b];
        const aPrev = c.angleTo(p), aNext = c.angleTo(nx);
        if (aPrev > 28 * D || aNext > 28 * D) {
          const mid = p.clone();
          if (mid.dot(nx) < 0) nx.set(-nx.x, -nx.y, -nx.z, -nx.w);
          mid.slerp(nx, 0.5);
          next[i].copy(c).slerp(mid, 0.65).normalize();
        }
      }
      for (let i = 0; i < n; i++) frames[i].q[b].copy(next[i]);
    }
  }
}

function emit(name, frames, dur, { loop = true, extras = {} } = {}) {
  smoothTwistPops(frames, loop);
  clips.push({ name, frames, dur, loop, extras });
}

// ---------- Idle ----------
{
  const src = source('Idle_14');
  const fr = sampleLoop(src, 60);
  for (const [i, p] of fr.entries()) {
    const t = i / fr.length;
    // 呼吸与轻微重心转移
    const br = Math.sin(t * Math.PI * 4), sh = Math.sin(t * Math.PI * 2);
    p.off.x += 0.008 * sh;
    p.turnKeep('Hips', Q(0, 0, 0.012 * sh), ['LeftUpLeg', 'RightUpLeg']);
    p.turnKeep('Spine1', Q(-0.012 * br, 0, -0.01 * sh));
    p.turnKeep('Chest', Q(-0.015 * br));
    for (const [S, s] of SIDES) p.turnKeep(S + 'Shoulder', Q(0, 0, s * 0.015 * br), [S + 'UpperArm']);
    elbows(p, (c) => c + 12 * D + 1.5 * D * br);
    // 手臂略离身体，避免贴进衣摆
    for (const [S, s] of SIDES) {
      const d = p.dirOf(S + 'UpperArm', S + 'Forearm');
      d.x += s * 0.04; p.aim(S + 'UpperArm', S + 'Forearm', d);
    }
    palmsIn(p, 1, 0.2);
    levelHead(p, 0.5);
  }
  // 双脚固定，抬高骨盆让膝盖接近伸直
  const base = feetOf(fr[0]);
  for (const p of fr) {
    const feet = { Left: base.Left.clone(), Right: base.Right.clone() };
    // 收窄站距
    feet.Left.x -= 0.025;
    let lo = -0.05, hi = 0.08;
    const y0 = p.off.y;
    for (let it = 0; it < 18; it++) {
      const m = (lo + hi) / 2;
      const q = p.clone(); q.off.y = y0 + m;
      for (const [S] of SIDES) q.reachLeg(S, feet[S]);
      const kn = Math.min(q.bend('LeftUpLeg', 'LeftLeg', 'LeftFoot'), q.bend('RightUpLeg', 'RightLeg', 'RightFoot'));
      if (kn > 3 * D) lo = m; else hi = m;
    }
    liftHips(p, lo, feet);
  }
  const g = Math.min(...fr.map(lowest));
  for (const p of fr) p.off.y -= g;
  emit('Idle', fr, src.dur, { extras: { source: 'Mixamo Idle_14' } });
}

// ---------- 步态 ----------
function gait(name, srcName, speed, mod, opts = {}) {
  const src = source(srcName);
  const c = contactPhase(src);
  const n = 40;
  const fr = sampleLoop(src, n, c.start);
  fr.forEach((p, i) => mod(p, i / n, c.duty));
  // 落地：以支撑中段的脚底高度为准，穿地的脚用 IK 抬回地面
  const lows = fr.map(lowest).sort((a, b) => a - b);
  const g = opts.groundQ ? lows[Math.floor(lows.length * opts.groundQ)] : lows[0];
  for (const p of fr) {
    p.off.y -= g;
    for (const [S] of SIDES) {
      const y = soleY(p, S);
      if (y < -0.002) { const f = p.wp(S + 'Foot'); f.y -= y; p.reachLeg(S, f); }
    }
  }
  if (opts.straighten) {
    // 支撑期抬升骨盆，伸直支撑腿
    const lifts = fr.map((p, i) => {
      const u = i / n;
      const S = u < 0.5 ? 'Left' : 'Right';
      const ph = (u * 2) % 1;
      const w = Math.sin(Math.PI * Math.min(1, Math.max(0, (ph - 0.15) / 0.85)));
      const kn = p.bend(S + 'UpLeg', S + 'Leg', S + 'Foot');
      const target = opts.straighten * D;
      if (kn <= target) return 0;
      const hip = p.wp(S + 'UpLeg'), f = p.wp(S + 'Foot');
      const l1 = len(S + 'UpLeg', S + 'Leg'), l2 = len(S + 'Leg', S + 'Foot');
      const want = Math.sqrt(l1 * l1 + l2 * l2 + 2 * l1 * l2 * Math.cos(target));
      const hz = Math.hypot(f.x - hip.x, f.z - hip.z);
      const up = Math.sqrt(Math.max(0, want * want - hz * hz)) - (hip.y - f.y);
      return Math.max(0, up) * w;
    });
    const sm = smooth(lifts, 3);
    fr.forEach((p, i) => liftHips(p, sm[i], feetOf(p)));
  }
  // 实测步幅：支撑脚向后移动的速度
  const zs = fr.map((p) => p.wp('LeftFoot').z);
  const ys = fr.map((p) => soleY(p, 'Left'));
  const lo = Math.min(...ys);
  const vel = [];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    if (ys[i] < lo + 0.02 && ys[j] < lo + 0.02) vel.push((zs[i] - zs[j]) * n);
  }
  vel.sort((a, b) => a - b);
  const measured = vel[Math.floor(vel.length / 2)];
  const root = (src.at(1).raw.z - src.at(0).raw.z) * src.ratio;
  const stride = opts.stride || measured;
  const duty = fr.filter((p, i) => ys[i] < lo + 0.03).length / n;
  // 支撑期锁定脚掌：让着地的前脚掌以恒定速度后移，消除滑步
  for (const [S] of SIDES) {
    const y = fr.map((p) => soleY(p, S));
    const m0 = Math.min(...y);
    const on = y.map((v) => v < m0 + 0.02);
    let i0 = 0, L = 0;
    for (let i = 0; i < n; i++) if (on[i] && !on[(i - 1 + n) % n]) { let c = 0; while (on[(i + c) % n] && c < n) c++; if (c > L) { L = c; i0 = i; } }
    const h = Math.floor(L / 2);
    const ref = fr[(i0 + h) % n].wp(S + 'ToeBase');
    for (let j = -2; j < L + 2; j++) {
      const p = fr[(i0 + j + n) % n];
      const w = ss(-2, 2, j) * (1 - ss(L - 3, L + 2, j));
      const dz = THREE.MathUtils.clamp(ref.z - ((j - h) / n) * stride - p.wp(S + 'ToeBase').z, -0.04, 0.04);
      const f = p.wp(S + 'Foot');
      f.z += dz * w;
      p.reachLeg(S, f);
    }
  }
  console.log(name, srcName, 'measured', measured.toFixed(3), 'root', root.toFixed(3), 'duty', duty.toFixed(2), 'cadence', (speed / stride).toFixed(2), 'srcDur', src.dur.toFixed(2));
  emit(name, fr, stride / speed, { extras: { stride: +stride.toFixed(4), duty: +duty.toFixed(3), source: 'Mixamo ' + srcName } });
  return fr;
}

gait('Walk', 'Standard_Walk', 1.7, (p) => {
  addLean(p, 3 * D);
  elbows(p, (c) => c + 8 * D);
  for (const [S, s] of SIDES) { const d = p.dirOf(S + 'UpperArm', S + 'Forearm'); d.x += s * 0.05; p.aim(S + 'UpperArm', S + 'Forearm', d); }
  palmsIn(p, 1, 0.15);
  levelHead(p, 0.5);
}, { straighten: 6 });

gait('Jog', 'Running_4', 3.6, (p) => {
  addLean(p, 2 * D);
  tuckArms(p, 0.55, 0.1);
  elbows(p, (c) => 92 * D + (c - 95 * D) * 0.4);
  palmsIn(p, 0.8, 0.1);
  levelHead(p, 0.6);
});

gait('Sprint', 'Sprint', 5.6, (p, u) => {
  addLean(p, -7 * D);
  tuckArms(p, 0.5, 0.1);
  elbows(p, (c) => 95 * D + (c - 100 * D) * 0.35);
  // 加大步幅：放大髋关节前后摆动，蹬离时伸展髋膝踝
  for (const [S, s] of SIDES) {
    const a = S + 'UpLeg', b = S + 'Leg', c = S + 'Foot';
    const ph = (u + (s > 0 ? 0 : 0.5)) % 1;
    const th = p.dirOf(a, b);
    const ang = Math.atan2(th.z, -th.y);
    const fq = p.wq(c);
    p.turnKeep(a, Q(-(ang - 15 * D) * 0.3));
    p.setWorld(c, fq);
    const push = Math.exp(-(((ph - 0.3) / 0.07) ** 2));
    const cur = p.bend(a, b, c);
    let want = cur > 90 * D ? 90 * D + (cur - 90 * D) * 0.6 : cur;
    want = want + (Math.min(want, 8 * D) - want) * push;
    const back = V(0, 0, -1).applyQuaternion(p.wq(a));
    p.flex(a, b, c, want, back);
    p.setWorld(c, Q(0.25 * push).multiply(fq));
  }
  palmsIn(p, 0.8, 0.1);
  levelHead(p, 0.7);
}, { groundQ: 0.0 });

// ---------- 跳跃 ----------
{
  const src = source('Jump_4');
  const idle0 = clips[0].frames[0];
  const ref = src.at(0);
  const grab = (u) => {
    const p = src.at(u);
    p.off.x -= ref.off.x; p.off.z -= ref.off.z;
    levelHead(p, 0.4);
    palmsIn(p, 0.5, 0.1);
    return p;
  };
  // 起跳：下蹲蓄力 → 蹬伸离地
  const js = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const u = curve([[0, 0.08], [0.45, 0.2], [1, 0.37]], t, false);
    const p = grab(u);
    p.off.x *= 0.3;
    p.off.y = Math.min(p.off.y, 0.02);
    elbows(p, (c) => Math.max(c, 25 * D));
    const q = mixPose(idle0, p, 0.78);
    q.off.y -= lowest(q) * (1 - ss(0.9, 1, t));
    js.push(q);
  }
  emit('JumpStart', js, 0.19, { loop: false, extras: { source: 'Mixamo Jump_4' } });
  // 腾空：分膝收腿
  const air = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const u = curve([[0, 0.39], [0.3, 0.425], [0.75, 0.455], [1, 0.5]], t, false);
    const p = grab(u);
    p.off.set(0, 0, 0);
    // 双臂一前一后保持平衡
    const arm = p.clone();
    arm.armDirs('Right', V(-0.35, -0.55, 0.75), V(-0.1, 0.15, 1), V(1, -0.3, 0));
    arm.armDirs('Left', V(0.4, -0.8, -0.45), V(0.2, -0.85, 0.45), V(-1, 0, 0));
    for (const [S] of SIDES) for (const b of ['UpperArm', 'Forearm', 'Hand']) p.q[S + b].slerp(arm.q[S + b], 0.7);
    addLean(p, 6 * D);
    air.push(p);
  }
  emit('Airborne', air, 0.8, { loop: false, extras: { source: 'Mixamo Jump_4' } });
  // 落地：屈膝缓冲 → 回到待机
  const land = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const u = curve([[0, 0.67], [0.2, 0.74], [1, 0.95]], t, false);
    const p = grab(u);
    p.off.x *= 0.3;
    elbows(p, (c) => Math.max(c, 25 * D));
    const q = mixPose(p, idle0, ss(0.3, 1, t));
    q.off.y -= lowest(q);
    land.push(q);
  }
  emit('Land', land, 0.36, { loop: false, extras: { source: 'Mixamo Jump_4' } });
}

// ---------- 坐姿参考 ----------
{
  const src = source('Sitting_Idle_5');
  const fr = sampleLoop(src, 16);
  for (const p of fr) { p.off.set(0, 0, 0); levelHead(p, 0.6); }
  emit('SitRef', fr, src.dur, { extras: { source: 'Mixamo Sitting_Idle_5' } });
}

// ---------- 写出 GLB ----------
const bones = BONES.filter((b) => b !== 'Root');
const nodes = bones.map((b) => ({ name: b, translation: RIG_REST[b].clone().sub(RIG_REST[PARENT[b]]).toArray() }));
const idx = Object.fromEntries(bones.map((b, i) => [b, i]));
for (const b of bones) if (PARENT[b] !== 'Root') (nodes[idx[PARENT[b]]].children ||= []).push(idx[b]);
const chunks = [], views = [], accs = [];
let off = 0;
function push(arr, type, comp, normalized, minmax) {
  const buf = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength);
  const pad = (4 - (buf.length % 4)) % 4;
  views.push({ buffer: 0, byteOffset: off, byteLength: buf.length });
  chunks.push(buf, Buffer.alloc(pad)); off += buf.length + pad;
  const nc = { SCALAR: 1, VEC3: 3, VEC4: 4 }[type];
  const a = { bufferView: views.length - 1, componentType: comp, count: arr.length / nc, type };
  if (normalized) a.normalized = true;
  if (minmax) { a.min = [arr[0]]; a.max = [arr[arr.length - 1]]; }
  accs.push(a);
  return accs.length - 1;
}
const animations = clips.map((c) => {
  const fr = c.loop ? [...c.frames, c.frames[0]] : c.frames;
  const n = fr.length;
  const times = push(Float32Array.from(fr, (_, i) => (i / (n - 1)) * c.dur), 'SCALAR', 5126, false, true);
  const samplers = [], channels = [];
  const add = (b, path, out) => { channels.push({ sampler: samplers.length, target: { node: idx[b], path } }); samplers.push({ input: times, output: out, interpolation: 'LINEAR' }); };
  for (const b of bones) {
    const v = new Int16Array(n * 4);
    let prev = null;
    fr.forEach((p, i) => {
      const q = p.q[b].clone().normalize();
      if (prev && prev.dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w);
      prev = q;
      [q.x, q.y, q.z, q.w].forEach((x, j) => (v[i * 4 + j] = Math.round(x * 32767)));
    });
    add(b, 'rotation', push(v, 'VEC4', 5122, true));
  }
  const pos = new Float32Array(n * 3);
  fr.forEach((p, i) => pos.set(RIG_REST.Hips.clone().add(p.off).toArray(), i * 3));
  add('Hips', 'translation', push(pos, 'VEC3', 5126));
  return { name: c.name, samplers, channels, extras: c.extras };
});
const json = { asset: { version: '2.0', generator: 'bake_mocap' }, scene: 0, scenes: [{ nodes: [idx.Hips] }], nodes, animations, accessors: accs, bufferViews: views, buffers: [{ byteLength: off }] };
let js = Buffer.from(JSON.stringify(json)); js = Buffer.concat([js, Buffer.alloc((4 - (js.length % 4)) % 4, 32)]);
const bin = Buffer.concat(chunks);
const h = Buffer.alloc(12); h.writeUInt32LE(0x46546c67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + js.length + bin.length, 8);
const c1 = Buffer.alloc(8); c1.writeUInt32LE(js.length, 0); c1.writeUInt32LE(0x4e4f534a, 4);
const c2 = Buffer.alloc(8); c2.writeUInt32LE(bin.length, 0); c2.writeUInt32LE(0x004e4942, 4);
fs.writeFileSync(OUT, Buffer.concat([h, c1, js, c2, bin]));
console.log('wrote', fs.statSync(OUT).size);

// 诊断
for (const c of clips) {
  const deg = (r) => Math.round(r / D);
  const row = (p) => `k${deg(p.bend('LeftUpLeg', 'LeftLeg', 'LeftFoot'))}/${deg(p.bend('RightUpLeg', 'RightLeg', 'RightFoot'))} e${deg(p.bend('LeftUpperArm', 'LeftForearm', 'LeftHand'))}/${deg(p.bend('RightUpperArm', 'RightForearm', 'RightHand'))} l${deg(torsoLean(p))} y${p.off.y.toFixed(3)} s${lowest(p).toFixed(3)}`;
  const step = Math.max(1, Math.floor(c.frames.length / 8));
  console.log(c.name, c.frames.filter((_, i) => i % step === 0).map(row).join(' | '));
}
