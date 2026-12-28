import * as THREE from 'three';
import { BONES, PARENT, RIG_REST, rigQuat, rigEuler, solveLimb, canon, ALIAS, FOOT, FINGER_CURL } from './rig.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0, r = 0) => rigQuat([x, y, z, r]);
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const ss = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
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


export function frameQ(dir, side) {
  const y = dir.clone().normalize();
  const x = side.clone().addScaledVector(y, -side.dot(y));
  if (x.lengthSq() < 1e-10) x.set(1, 0, 0).addScaledVector(y, -y.x);
  if (x.lengthSq() < 1e-10) x.set(0, 0, 1).addScaledVector(y, -y.z);
  x.normalize();
  const z = new THREE.Vector3().crossVectors(x, y);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
export const alignQ = (rd, rs, d, s) => frameQ(d, s).multiply(frameQ(rd, rs).invert());
const perp = (v, n) => v.clone().addScaledVector(n, -v.dot(n)).normalize();

// 角色空间的正向运动学姿态
export class Pose {
  constructor() { this.q = {}; for (const b of BONES) this.q[b] = new THREE.Quaternion(); this.off = V(); }
  clone() { const p = new Pose(); for (const b of BONES) p.q[b].copy(this.q[b]); p.off.copy(this.off); return p; }
  set(b, x = 0, y = 0, z = 0, r = 0) { rigQuat([x, y, z, r], this.q[canon(b)]); return this; }
  wq(b) { const p = PARENT[b]; return p ? this.wq(p).multiply(this.q[b]) : this.q[b].clone(); }
  wp(b) {
    const p = PARENT[b];
    if (!p) return RIG_REST[b].clone();
    const o = RIG_REST[b].clone().sub(RIG_REST[p]);
    if (b === 'Hips') o.add(this.off);
    return o.applyQuaternion(this.wq(p)).add(this.wp(p));
  }
  setWorld(b, w) { this.q[b].copy(this.wq(PARENT[b]).invert().multiply(w)); }
  // 旋转骨骼并保持其子骨骼的世界朝向
  turnKeep(b, dq, keep = []) {
    const saved = keep.map((k) => [k, this.wq(k)]);
    this.setWorld(b, dq.clone().multiply(this.wq(b)));
    for (const [k, w] of saved) this.setWorld(k, w);
  }
  dirOf(a, b) { return this.wp(b).sub(this.wp(a)).normalize(); }
  bend(a, b, c) { return this.dirOf(a, b).angleTo(this.dirOf(b, c)); }
  // 以最小摆动把骨段指向新方向
  aim(a, b, dir) {
    const cur = this.dirOf(a, b);
    const dq = new THREE.Quaternion().setFromUnitVectors(cur, dir.clone().normalize());
    this.setWorld(a, dq.multiply(this.wq(a)));
  }
  // 改变关节屈曲角，保持弯曲平面
  flex(a, b, c, ang, fallback) {
    const d1 = this.dirOf(a, b), d2 = this.dirOf(b, c);
    let n = new THREE.Vector3().crossVectors(d1, d2);
    if (n.lengthSq() < 1e-3) n.crossVectors(d1, fallback);
    n.normalize();
    const cur = d1.angleTo(d2);
    const dq = new THREE.Quaternion().setFromAxisAngle(n, ang - cur);
    this.setWorld(b, dq.multiply(this.wq(b)));
  }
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
  // 保持动捕扭转的两段腿 IK
  reachLeg(S, ankle) {
    const T = S + 'UpLeg', K = S + 'Leg', F = S + 'Foot';
    const hip = this.wp(T), knee = this.wp(K), foot = this.wp(F);
    const q1 = this.wq(T), q2 = this.wq(K), q3 = this.wq(F);
    const l1 = hip.distanceTo(knee), l2 = knee.distanceTo(foot);
    const to = ankle.clone().sub(hip);
    const d = THREE.MathUtils.clamp(to.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.9995);
    const n = to.normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    const old = foot.clone().sub(hip).normalize();
    let pole = knee.clone().sub(hip); pole.addScaledVector(old, -pole.dot(old));
    const fwd = V(0, 0, 1).applyQuaternion(q1);
    pole.addScaledVector(perp(fwd, old), 0.01);
    pole = perp(pole, n);
    const mid = hip.clone().addScaledVector(n, along).addScaledVector(pole, h);
    const end = hip.clone().addScaledVector(n, d);
    const n1 = new THREE.Quaternion().setFromUnitVectors(knee.clone().sub(hip).normalize(), mid.clone().sub(hip).normalize()).multiply(q1);
    const n2 = new THREE.Quaternion().setFromUnitVectors(foot.clone().sub(knee).normalize(), end.clone().sub(mid).normalize()).multiply(q2);
    this.setWorld(T, n1); this.setWorld(K, n2); this.setWorld(F, q3);
  }
  steadyHead(k = 0.8, extra = [0, 0, 0]) {
    const c = this.wq('Chest');
    const want = new THREE.Quaternion().slerp(c, 1 - k).multiply(Q(...extra));
    const rel = c.clone().invert().multiply(want);
    const half = new THREE.Quaternion().slerp(rel, 0.45);
    this.q.Neck.copy(half);
    this.q.Head.copy(half.clone().invert().multiply(rel));
  }
  // 手臂：上臂方向与前臂方向（角色空间），肘关节铰链约束扭转
  armDirs(S, up, fore, palm = null, handDir = null) {
    const U = S + 'UpperArm', F = S + 'Forearm', H = S + 'Hand';
    const r1 = RIG_REST[F].clone().sub(RIG_REST[U]).normalize();
    const r2 = RIG_REST[H].clone().sub(RIG_REST[F]).normalize();
    const d1 = up.clone().normalize(), d2 = fore.clone().normalize();
    let hinge = new THREE.Vector3().crossVectors(d1, d2);
    if (hinge.lengthSq() < 4e-3) hinge = new THREE.Vector3().crossVectors(d1, V(0, 0, 1).applyQuaternion(this.wq('Chest')));
    hinge.normalize();
    // 静止时前臂向前屈曲
    const restHinge = new THREE.Vector3().crossVectors(r1, V(0, 0, 1)).normalize();
    const q1 = alignQ(r1, restHinge, d1, hinge);
    const q2 = alignQ(r2, restHinge, d2, hinge);
    this.setWorld(U, q1);
    this.setWorld(F, q2);
    this.q[H].identity();
    if (palm) this.hand(S, handDir || d2, palm);
  }
  // 两段手臂 IK：腕部到达 target，肘尖朝 pole
  armIK(S, target, pole, palm = null, handDir = null) {
    const U = S + 'UpperArm', F = S + 'Forearm', H = S + 'Hand';
    const root = this.wp(U);
    const l1 = RIG_REST[U].distanceTo(RIG_REST[F]), l2 = RIG_REST[F].distanceTo(RIG_REST[H]);
    const to = target.clone().sub(root);
    const d = THREE.MathUtils.clamp(to.length(), Math.abs(l1 - l2) + 0.03, (l1 + l2) * 0.995);
    const n = to.normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    const mid = root.clone().addScaledVector(n, along).addScaledVector(perp(pole, n), h);
    const end = root.clone().addScaledVector(n, d);
    this.armDirs(S, mid.clone().sub(root), end.clone().sub(mid), palm, handDir);
    return end;
  }
  // 手掌朝向：dir 为手指方向，palm 为掌心法线；扭转的一部分交给前臂
  hand(S, dir, palm, share = 0.6) {
    const c = FINGER_CURL[S];
    const F = S + 'Forearm', H = S + 'Hand';
    if (!c) return;
    const want = alignQ(c.dir, c.palm, dir, palm);
    const fq = this.wq(F);
    const ax = this.dirOf(F, H);
    const cur = perp(c.palm.clone().applyQuaternion(fq), ax);
    const tgt = perp(c.palm.clone().applyQuaternion(want), ax);
    const tw = Math.atan2(new THREE.Vector3().crossVectors(cur, tgt).dot(ax), cur.dot(tgt));
    this.setWorld(F, new THREE.Quaternion().setFromAxisAngle(ax, tw * share).multiply(fq));
    this.setWorld(H, want);
  }
  palmOf(S) { return FINGER_CURL[S].palm.clone().applyQuaternion(this.wq(S + 'Hand')); }
  handDirOf(S) { return FINGER_CURL[S].dir.clone().applyQuaternion(this.wq(S + 'Hand')); }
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

export function mixPose(a, b, t) {
  const p = new Pose();
  for (const n of BONES) p.q[n].slerpQuaternions(a.q[n], b.q[n], t);
  p.off.lerpVectors(a.off, b.off, t);
  return p;
}

export const ANKLE_H = RIG_REST.LeftFoot.y;
const HEEL = { get z() { return FOOT.heelZ; } }, BALL = { get z() { return FOOT.ballZ; } };
export const footGeom = () => FOOT;
export function ankleFor(ref, pitch, yaw = 0, out = V()) {
  const piv = V(0, -FOOT.ankleH, pitch > 0 ? BALL.z : HEEL.z);
  const q = Q(pitch, yaw, 0), qy = Q(0, yaw, 0);
  const base = V(ref.x, ref.y + FOOT.ankleH, ref.z);
  const pv = piv.clone().applyQuaternion(qy);
  const rel = piv.clone().negate().applyQuaternion(q);
  return out.copy(base).add(pv).add(rel);
}
export const legLength = () => RIG_REST.LeftUpLeg.distanceTo(RIG_REST.LeftLeg) + RIG_REST.LeftLeg.distanceTo(RIG_REST.LeftFoot);

// ---------------- 动捕片段 ----------------
// 由 tools/bake_mocap.mjs 从 Mixamo 真人动捕重定向烘焙，stride/duty 为实测值
export const GAITS = {
  Walk: { speed: 1.7, stride: 1.3, duty: 0.6 },
  Jog: { speed: 3.6, stride: 2.3, duty: 0.3 },
  Sprint: { speed: 5.6, stride: 3.0, duty: 0.25 },
};
export const MOCAP = {};
export function loadMocap(gltf) {
  for (const c of gltf.animations) {
    MOCAP[c.name] = c;
    const ex = c.userData || {};
    if (GAITS[c.name]) Object.assign(GAITS[c.name], { stride: ex.stride ?? GAITS[c.name].stride, duty: ex.duty ?? GAITS[c.name].duty });
  }
}
const samplers = new WeakMap();
export function sampleClip(clip, u) {
  let S = samplers.get(clip);
  if (!S) {
    S = clip.tracks.map((t) => { const [b, prop] = t.name.split('.'); return { b, prop, I: t.createInterpolant() }; });
    samplers.set(clip, S);
  }
  const p = new Pose();
  const t = clamp01(u) * clip.duration;
  for (const s of S) {
    const v = s.I.evaluate(t);
    if (s.prop === 'quaternion') p.q[s.b].fromArray(v).normalize();
    else p.off.set(v[0] - RIG_REST.Hips.x, v[1] - RIG_REST.Hips.y, v[2] - RIG_REST.Hips.z);
  }
  return p;
}
export const idleAt = (t) => sampleClip(MOCAP.Idle, t);
export const gaitPoseAt = (name, t) => sampleClip(MOCAP[name], t);

// ---------------- 手势 ----------------
function grounded(p, feet) {
  for (const [S, s] of SIDES) {
    const f = feet[S];
    p.leg(S, ankleFor(V(f.x, 0, f.z), f.pitch || 0, f.yaw ?? s * 0.1), Q(f.pitch || 0, f.yaw ?? s * 0.1, 0), V(s * 0.25, 0, 1));
  }
}
export function pickupAt(k) {
  const base = idleAt(0);
  const p = base.clone();
  const feet = {};
  for (const [S] of SIDES) { const f = base.wp(S + 'Foot'); feet[S] = { x: f.x, z: f.z }; }
  p.off.y -= 0.3 * k; p.off.z -= 0.05 * k;
  p.q.Hips.premultiply(Q(0.35 * k));
  p.q.Spine.multiply(Q(0.25 * k)); p.q.Spine1.multiply(Q(0.15 * k)); p.q.Chest.multiply(Q(0.1 * k));
  p.steadyHead(0.5, [0.3 * k, 0, 0]);
  grounded(p, feet);
  const sh = p.wp('RightUpperArm');
  const tgt = V(sh.x + 0.04, Math.max(0.12, sh.y - 0.4), sh.z + 0.22);
  const arm = p.clone();
  arm.armIK('Right', tgt, V(-0.6, 0, -1), V(0.3, -1, 0.2));
  const ls = p.wp('LeftUpperArm');
  arm.armIK('Left', V(ls.x + 0.02, ls.y - 0.3, ls.z + 0.18), V(0.6, 0, -1), V(-1, -0.3, 0));
  return mixPose(p, arm, ss(k * 1.5));
}
export function warmAt(t) {
  const p = idleAt(0);
  const r = Math.sin(t * Math.PI * 2 * 2);
  p.q.Spine.multiply(Q(0.08)); p.q.Chest.multiply(Q(0.05));
  p.steadyHead(0.6, [0.12, 0, 0]);
  for (const [S, s] of SIDES) {
    const sh = p.wp(S + 'UpperArm');
    p.armIK(S, V(s * 0.13, sh.y - 0.2 + 0.01 * r * s, sh.z + 0.3), V(s * 0.5, -1, -0.3), V(-s * 0.2, -0.2, 1), V(-s * 0.1, 1, 0.3));
  }
  return p;
}
export function reachAt(t) {
  const p = idleAt(0);
  const w = Math.sin(t * Math.PI * 2);
  p.q.Chest.multiply(Q(-0.05, 0.1, 0));
  p.steadyHead(0.6, [-0.15, 0, 0]);
  const sh = p.wp('RightUpperArm');
  p.armIK('Right', V(sh.x - 0.06, sh.y + 0.36 + 0.015 * w, sh.z + 0.16), V(-0.8, -0.4, -0.2), V(0.6, 0, 1));
  return p;
}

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
  const C = {};
  for (const n of ['Idle', 'Walk', 'Jog', 'Sprint', 'JumpStart', 'Airborne', 'Land']) {
    if (!MOCAP[n]) throw new Error('缺少动捕片段 ' + n);
    C[n] = MOCAP[n];
  }
  C.Pickup = bakeClip('Pickup', 1, (t) => pickupAt(t), { loop: false, samples: 10 });
  C.Warm = bakeClip('Warm', 1.6, warmAt, { samples: 16 });
  C.Reach = bakeClip('Reach', 1.2, reachAt, { samples: 12 });
  for (const [k, v] of Object.entries(extra)) C[k] = bakeClip(k, v.dur, v.fn, v);
  return C;
}
