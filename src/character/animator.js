import * as THREE from 'three';
import { buildClips, GAITS, Pose } from './clips.js';
import { sitPose, seatedLife } from '../interactions/poses.js';
import { chargePose, whipPose, followPose } from './throwPose.js';
import { blendPose } from './rig.js';

// 基于 THREE.AnimationMixer 的动画状态机，移动与跳跃使用重定向后的 Mixamo 真人动捕
// 地面移动层：Idle / Walk / Jog / Sprint 按速度混合并共享步态相位
// 动作层：JumpStart → Airborne → Land、手势、投掷，通过交叉淡入淡出覆盖
export const LOCO = ['Walk', 'Jog', 'Sprint'];

export class Animator {
  constructor(rig) {
    this.rig = rig;
    this.mixer = new THREE.AnimationMixer(rig.model);
    const sit = sitPose(0.02);
    this.clips = buildClips({
      Sit: { dur: 3, fn: (t) => Pose.from(seatedLife(sit, t * Math.PI * 2 / 2.1 * 1)), samples: 24 },
      Throw: { dur: 0.6, loop: false, samples: 18, fn: (t) => Pose.from(t < 0.25 ? blendPose(chargePose(1), whipPose(1), t / 0.25) : blendPose(whipPose(1), followPose(1), Math.min(1, (t - 0.25) / 0.3))) },
    });
    this.actions = {};
    for (const [k, c] of Object.entries(this.clips)) {
      const a = this.mixer.clipAction(c);
      a.enabled = true; a.setEffectiveWeight(0); a.play();
      a.timeScale = 0;
      this.actions[k] = a;
    }
    this.w = { Idle: 1, Walk: 0, Jog: 0, Sprint: 0 };
    this.layer = {}; // 覆盖层权重
    this.time = { Idle: 0 };
    this.state = 'Idle';
    this.phase = 0;
    this.speed = 0;
  }

  // 速度 → 各步态权重
  static _blend = { Idle: 0, Walk: 0, Jog: 0, Sprint: 0 };
  static blendFor(speed) {
    const W = GAITS.Walk.speed, J = GAITS.Jog.speed, S = GAITS.Sprint.speed;
    const o = Animator._blend;
    o.Idle = 0; o.Walk = 0; o.Jog = 0; o.Sprint = 0;
    if (speed <= W) {
      const m = THREE.MathUtils.smoothstep(speed, 0.05, 0.9);
      o.Idle = 1 - m; o.Walk = m;
    } else if (speed <= J) {
      const m = THREE.MathUtils.smoothstep(speed, W + 0.25, J - 0.3);
      o.Walk = 1 - m; o.Jog = m;
    } else {
      const m = THREE.MathUtils.smoothstep(speed, J + 0.3, S - 0.3);
      o.Jog = 1 - m; o.Sprint = m;
    }
    return o;
  }

  get stride() {
    let s = 0, n = 0;
    for (const k of LOCO) { s += GAITS[k].stride * this.w[k]; n += this.w[k]; }
    const base = n > 1e-3 ? s / n : GAITS.Walk.stride;
    // 起步及慢走时按速度自然缩短步幅
    const slowK = this.speed < GAITS.Walk.speed
      ? THREE.MathUtils.lerp(0.62, 1, THREE.MathUtils.clamp(this.speed / GAITS.Walk.speed, 0, 1))
      : 1;
    return base * Math.max(0.35, 1 - this.w.Idle) * slowK * (this.strideK ?? 1);
  }
  get duty() {
    let s = 0, n = 0;
    for (const k of LOCO) { s += GAITS[k].duty * this.w[k]; n += this.w[k]; }
    return n > 1e-3 ? s / n : 1;
  }
  stance(side) {
    const u = (((side === 'Left' ? this.phase : this.phase + 0.5) % 1) + 1) % 1;
    return u < this.duty;
  }

  fade(name, target, dt, rate = 10) {
    const c = this.layer[name] || 0;
    const v = c + (target - c) * (1 - Math.exp(-dt * rate));
    this.layer[name] = Math.abs(v - target) < 0.002 ? target : v;
    return this.layer[name];
  }

  update(dt, speed, dist) {
    this.speed = speed;
    const want = Animator.blendFor(speed);
    const k = 1 - Math.exp(-dt * 12);
    let sum = 0;
    for (const n in this.w) { this.w[n] += (want[n] - this.w[n]) * k; sum += this.w[n]; }
    for (const n in this.w) this.w[n] /= sum;
    const prev = this.phase;
    this.phase = (this.phase + dist / this.stride) % 1;
    this.time.Idle = (this.time.Idle + dt) % this.clips.Idle.duration;
    let over = 0;
    for (const n in this.layer) over += this.layer[n];
    const scale = over > 1 ? 1 / over : 1;
    const base = Math.max(0, 1 - over);
    for (const [n, a] of Object.entries(this.actions)) {
      let w = 0;
      if (n in this.w) w = this.w[n] * base;
      else w = (this.layer[n] || 0) * scale;
      a.setEffectiveWeight(w);
      a.enabled = w > 1e-4;
      if (LOCO.includes(n)) a.time = this.phase * this.clips[n].duration;
      else a.time = Math.min(this.clips[n].duration, this.time[n] || 0);
    }
    this.mixer.update(0);
    // 混合器只在数值变化时写回骨骼；上一帧的 IK 修正需要被覆盖
    const acc = this.mixer._accuIndex;
    for (const pm of this.mixer._bindings) {
      if (!pm.useCount) continue;
      const st = pm.valueSize;
      pm.binding.setValue(pm.buffer, acc * st + st);
    }
    let top = 'Idle', tw = -1;
    for (const [n, a] of Object.entries(this.actions)) if (a.getEffectiveWeight() > tw) { tw = a.getEffectiveWeight(); top = n; }
    this.state = top;
    return prev;
  }

  reset() {
    this.w = { Idle: 1, Walk: 0, Jog: 0, Sprint: 0 };
    this.layer = {};
    this.phase = 0;
  }
}
