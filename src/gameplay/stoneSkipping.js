import * as THREE from 'three';
import { blendPose } from '../character/rig.js';
import { glowTexture } from '../world/island.js';
import { THROW_TIMELINE, sampleThrowClip, applyThrowRightHand, stoneGripTransform, STONE_THICKNESS, throwRate } from '../character/throwPose.js';
import { createPebble } from './pebble.js';
import { WaterFX } from './waterFX.js';
import { GROTTO, CAVE, lakeD, onDock, lagoonWaterY, LAKE, LANE } from '../world/expansionLayout.js';

const G = 9.8;
export const LAUNCH_H = 0.95;

// 投掷参数：力度决定出手速度，角度决定入水角与石片倾角
// 参考 Clanet 等 (Nature 2004)：石片与水面约 20° 时弹跳最多
export function launchParams(power, angle) {
  // 高力度段略微放缓增速，使 90%–100% 力度在最佳角度都能超过 100 米，满力约 123 米
  const speed = 4 + 12.4 * Math.pow(power, 0.68);
  // 入水角 6°–40°
  const entryDeg = 6 + angle * 34;
  // 石片倾角随角度联动，8°–48°
  const tiltDeg = 8 + angle * 40;
  return { speed, entryDeg, tiltDeg, attack: THREE.MathUtils.degToRad(entryDeg), tilt: THREE.MathUtils.degToRad(tiltDeg) };
}

export const SWEET = [0.85, 1.0];
export const ANGLE_SWEET = [0.25, 0.45];
export const inSweet = (power, angle = 0.35) => power >= SWEET[0] && angle >= ANGLE_SWEET[0] && angle <= ANGLE_SWEET[1];
export const DEFAULT_ANGLE = 0.5;
// 按住蓄力：比原来更慢，高力度段再放缓，便于把握
export const CHARGE_TIME = 2.6;
export function chargeAt(t) {
  const c = (t / CHARGE_TIME) % 2, x = c < 1 ? c : 2 - c;
  return x < 0.6 ? x * 1.15 : 0.69 + (x - 0.6) / 0.4 * 0.31;
}
export function chargeTime(p) {
  const x = p < 0.69 ? p / 1.15 : 0.6 + (p - 0.69) / 0.31 * 0.4;
  return x * CHARGE_TIME;
}

// 首段“反向抛物线”：出手即向下，随后逐渐放平，贴上水面。全程不高于出手点。
function concave(h, dist, bend) {
  const mean = h / dist, k = (mean * bend) / dist;
  return { at: (s) => h - mean * (1 + bend) * s + k * s * s, entry: Math.atan(mean * (1 - bend)) };
}

function firstSegment(h0, power, angle, attack, minDist, clearance) {
  const bend = 0.2;
  // 首段长度由入水角决定，过平的出手也保持在近处入水
  const tanE = Math.tan(attack) * (1.08 - 0.16 * power);
  const free0 = THREE.MathUtils.clamp((h0 * (1 - bend)) / tanE, 0.8, 4.6);
  // 需要越过障碍时，落点仍随蓄力和角度略微外推
  const dist = minDist > 0 ? Math.max(free0, minDist + 0.7 * power + 0.4 * angle) : free0;
  const free = concave(h0, dist, bend);
  if (!clearance) return { dist, height: free.at, entry: free.entry };
  // 逐渐收小下凹，尽量用一条曲线越过桥面或岸坡
  const clears = (f) => {
    for (let s = 0.05; s < dist; s += 0.05) if (clearance(s) > f(s)) return false;
    return true;
  };
  for (let b = bend; b >= -1e-6; b -= 0.05) {
    const c = concave(h0, dist, Math.max(0, b));
    if (clears(c.at)) return { dist, height: c.at, entry: c.entry };
  }
  // 桥面或岸坡过高：先低缓掠过障碍，再从障碍末端以同样的下凹曲线入水
  let lip = 0.05, slope = Infinity;
  for (let s = 0.05; s < dist; s += 0.05) {
    const y = Math.min(clearance(s), h0);
    if (y <= 0) continue;
    slope = Math.min(slope, (h0 - y) / s);
    if (h0 * (1 - s / dist) < y) lip = s;
  }
  lip = Math.min(lip, dist - 0.3);
  const yLip = h0 - Math.max(0, slope) * lip;
  const tail = concave(yLip, dist - lip, bend);
  return { dist, height: (s) => (s <= lip ? h0 - Math.max(0, slope) * s : tail.at(s - lip)), entry: tail.entry };
}

// 纯物理模拟，预览与实际共用
// 参考 Bocquet (Am. J. Phys. 2003)：每次碰撞损失近似恒定的动能，v² 随跳数线性下降，
// 因此跳距先缓慢缩短、末段迅速变密。
export function simulate(origin, dir, power, angle, isWater, onEvent, minDist = 0, bonus = 0, waterY = 0, groundAt = null, clearAt = null, preview = false) {
  const { speed, entryDeg, tiltDeg, attack } = launchParams(power, angle);
  const p = origin.clone();
  const h0 = Math.max(0.05, origin.y - waterY);
  const v = dir.clone().multiplyScalar(speed);

  const surf = clearAt || (groundAt ? (x, z) => (isWater(x, z) ? -1 : groundAt(x, z)) : null);
  const cache = new Map();
  const clearance = surf ? (s) => {
    const key = Math.round(s * 20);
    if (!cache.has(key)) {
      const y = surf(origin.x + dir.x * key / 20, origin.z + dir.z * key / 20);
      cache.set(key, y > waterY ? y - waterY + 0.03 : -1);
    }
    return cache.get(key);
  } : null;
  const seg = firstSegment(h0, power, angle, attack, minDist, clearance);

  // 石片倾角偏离 20° 越多，每次碰撞损失越大
  const te = (tiltDeg - 20) / 14.5;
  const tiltQ = Math.exp(-te * te);
  // 出手角越大，反弹弧线越高、单跳远，但损失也更大
  const rebound = THREE.MathUtils.degToRad(1.4 + 0.47 * entryDeg);
  const path = [p.clone()];
  const hits = [];
  const dt = 1 / 120;
  const steps = Math.max(4, Math.round(seg.dist / speed / dt));
  let skips = 0, t = 0, n = 0;
  // 海面有浪，碰撞损失略大
  const chop = groundAt ? 1 : 1.08;
  while (t < 20) {
    n++;
    t += dt;
    if (n <= steps) {
      const s = seg.dist * (n / steps);
      p.set(origin.x + dir.x * s, waterY + (n === steps ? 0 : Math.max(1e-3, seg.height(s))), origin.z + dir.z * s);
      if (n === steps) v.set(dir.x * speed, -speed * Math.tan(attack), dir.z * speed);
    } else {
      v.y -= G * dt;
      p.addScaledVector(v, dt);
    }
    if (groundAt && n > steps && p.y > waterY && p.y < groundAt(p.x, p.z)) {
      // 撞上对岸或崖壁
      p.y = groundAt(p.x, p.z);
      onEvent?.('land', p.clone(), t, 0); path.push(p.clone()); break;
    }
    if (p.y <= waterY) {
      p.y = waterY;
      if (!isWater(p.x, p.z)) { onEvent?.('land', p.clone(), t, 0); path.push(p.clone()); break; }
      const hs = Math.hypot(v.x, v.z);
      const eDeg = THREE.MathUtils.radToDeg(Math.atan2(-v.y, hs));
      // 入水过陡直接沉没
      const steep = 1 - THREE.MathUtils.smoothstep(eDeg, 24, 34);
      const quality = THREE.MathUtils.clamp(tiltQ * steep + bonus * steep, 0, 1);
      // 首次入水越陡，额外损失越多
      const plunge = 1 + THREE.MathUtils.smoothstep(eDeg, 18, 34) * 3;
      const loss = 9.7 * (1 + 2.0 * (1 - quality)) * chop * plunge * (1 - bonus);
      const v2 = hs * hs - loss;
      if (quality < 0.08 || hs < 3.2 || v2 <= 0 || skips >= 60) { onEvent?.('sink', p.clone(), t, hs); path.push(p.clone()); break; }
      skips++;
      hits.push(p.clone());
      onEvent?.('skip', p.clone(), t, hs);
      if (preview) { path.push(p.clone()); break; }
      const nv = Math.sqrt(v2);
      v.set(dir.x * nv, nv * Math.tan(rebound), dir.z * nv);
    }
    path.push(p.clone());
  }
  const end = path[path.length - 1];
  return { path, hits, skips, time: t, first: steps, entry: seg.entry, dist: Math.hypot(end.x - origin.x, end.z - origin.z) };
}


const easeOut = (t) => 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 3);
const _M = new THREE.Matrix4(), _q0 = new THREE.Vector3(), _q1 = new THREE.Vector3(), _dir = new THREE.Vector3(), _qt = new THREE.Quaternion(), _sc = new THREE.Vector3(), _Y = new THREE.Vector3(0, 1, 0), _stoneW = new THREE.Vector3();

export function skipPraise(n) {
  if (n >= 25) return `${n} 跳 · 绝佳！`;
  if (n >= 15) return `${n} 跳 · 漂亮！`;
  if (n >= 6) return `${n} 跳！`;
  return `${n} 跳`;
}

function blendFingers(a, b, t) {
  if (!a) return b;
  if (!b) return a;
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const qa = a[k], qb = b[k];
    if (qa && qb) out[k] = qa.clone().slerp(qb, t);
    else out[k] = (qa || qb).clone();
  }
  return out;
}

export class StoneSkipping {
  constructor({ scene, boy, island, hud, audio }) {
    Object.assign(this, { scene, boy, island, hud, audio });
    this.state = 'idle';
    this.power = 0;
    this.angle = DEFAULT_ANGLE;
    this.aimYaw = 0;
    this.best = Number(localStorage.getItem('island.best') || 0);
    this.bestDist = Number(localStorage.getItem('island.bestDist') || 0);
    this.cam = null;
    this.fx = new WaterFX(scene);
    this.stone = createPebble();
    this.stone.scale.set(1, STONE_THICKNESS, 1);
    this.stone.visible = false;
    scene.add(this.stone);
    // 飞行时的细白拖尾与闪光，远处也看得清
    this.glint = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    this.glint.scale.setScalar(0.11);
    this.glint.visible = false; this.glint.renderOrder = 5;
    scene.add(this.glint);
    this.trailN = 6;
    const seg = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true).translate(0, 0.5, 0);
    this.trail = new THREE.InstancedMesh(seg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide }), this.trailN);
    this.trail.frustumCulled = false; this.trail.visible = false; this.trail.renderOrder = 5;
    scene.add(this.trail);

    this.arcN = 18;
    this.arc = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }), this.arcN);
    const glowMat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Color(0xffc860) }, uA: { value: 0.5 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vU; void main(){ vU=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0,0,0,1); float s=length(instanceMatrix[0].xyz); c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float r=length(vU-.5)*2.; float a=pow(max(0.,1.-r),2.)*uA; gl_FragColor=vec4(uC*a,a); }`,
    });
    this.arcGlow = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.2, 0.2), glowMat, this.arcN);
    for (const a of [this.arc, this.arcGlow]) { a.frustumCulled = false; a.visible = false; a.renderOrder = 6; scene.add(a); }
    this.marker = new THREE.Group();
    const mm = new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
    this.marker.add(new THREE.Mesh(new THREE.RingGeometry(0.3, 0.38, 48).rotateX(-Math.PI / 2), mm));
    this.marker.add(new THREE.Mesh(new THREE.RingGeometry(0.1, 0.15, 32).rotateX(-Math.PI / 2), mm));
    this.markerGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: this.fx.tex, color: 0xffc860, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.marker.add(this.markerGlow);
    this.marker.visible = false;
    for (const c of this.marker.children) c.renderOrder = 6;
    scene.add(this.marker);
    const pr = island.pierRect;
    this.pierEnd = pr.z1 + 0.35;
    this.isWater = (x, z) => island.terrain.at(x, z) < -0.01 && !(Math.abs(x) < 1.75 && z > pr.z0 - 0.1 && z < this.pierEnd);
    this.seaWater = this.isWater;
    this.lakeWater = (x, z) => {
      const [u, v] = GROTTO.l(x, z);
      return lakeD(u, v) < 0.3 && island.terrain.at(x, z) < lagoonWaterY - 0.01 && !onDock(x, z);
    };
    this.lakeGround = (x, z) => island.terrain.at(x, z);
    this.waterY = 0;
    this.lake = false;
    this.forced = false;
    hud.setBest(this.best, this.bestDist);
  }

  onPier() { const p = this.boy.position; return this.island.onPier(p.x, p.z) && p.z > this.pierEnd - 4.5; }

  // 湖边或湖上栈道：朝向开阔湖面
  lakeDirection(x, z) {
    const [u, v] = GROTTO.l(x, z);
    if (lakeD(u, v) > 3.2 || v < CAVE.v1 - 0.5) return null;
    if (!onDock(x, z) && this.island.terrain.at(x, z) > GROTTO.shore + 0.4) return null;
    const key = Math.round(x * 10) * 100000 + Math.round(z * 10);
    if (this._lk === key) return this._ld && this._ld.clone();
    this._lk = key;
    const dock = onDock(x, z);
    let best = null, score = -1;
    for (let i = 0; i < 48; i++) {
      const a = i / 48 * Math.PI * 2, dx = Math.sin(a), dz = Math.cos(a);
      let s0 = -1;
      for (let d = 0.2; d < (dock ? 5 : 3.4); d += 0.15) if (this.lakeWater(x + dx * d, z + dz * d)) { s0 = d; break; }
      if (s0 < 0) continue;
      let run = 0;
      for (let d = s0; d < s0 + 220; d += d < s0 + 8 ? 0.5 : 3) { if (!this.lakeWater(x + dx * d, z + dz * d)) break; run = d - s0; }
      if (run < 6) continue;
      // 偏向湖心，保证开阔的投掷通道
      const [cx, cz] = dock ? GROTTO.w(LANE.u0 + LANE.du * 100, LANE.v0 + LANE.dv * 100) : GROTTO.w(LAKE.cu, LAKE.cv);
      const cl = Math.hypot(cx - x, cz - z) || 1;
      const toward = ((cx - x) * dx + (cz - z) * dz) / cl;
      const sc = Math.min(run, 190) - s0 * 2 + toward * (dock ? 80 : 25);
      if (sc > score) { score = sc; best = new THREE.Vector3(dx, 0, dz); }
    }
    if (dock && best) {
      const [lx, lz] = GROTTO.w(LANE.u0 + LANE.du * 100, LANE.v0 + LANE.dv * 100);
      const l = Math.hypot(lx - x, lz - z), dx = (lx - x) / l, dz = (lz - z) / l;
      let ok = true;
      for (let d = 6; d < 170; d += 3) if (!this.lakeWater(x + dx * d, z + dz * d)) { ok = false; break; }
      if (ok) best = new THREE.Vector3(dx, 0, dz);
    }
    this._ld = best;
    return best && best.clone();
  }

  zone() {
    const p = this.boy.position;
    const lake = this.lakeDirection(p.x, p.z);
    if (lake) return lake;
    if (this.onPier()) return new THREE.Vector3(0, 0, 1);
    if (this.island.onPier(p.x, p.z)) return this.forced ? new THREE.Vector3(0, 0, 1) : null;
    const d = this.island.seaDirection(p.x, p.z);
    if (d) return d;
    if (this.forced) { const o = new THREE.Vector3(p.x, 0, p.z); return o.lengthSq() > 0.01 ? o.normalize() : new THREE.Vector3(0, 0, 1); }
    return null;
  }

  get busy() { return this.state !== 'idle'; }

  begin() {
    if (this.state !== 'idle' || this.boy.locked) return false;
    const d = this.zone();
    if (!d) return false;
    this.pier = this.island.onPier(this.boy.position.x, this.boy.position.z);
    this.lake = !!this.lakeDirection(this.boy.position.x, this.boy.position.z);
    this.waterY = this.lake ? lagoonWaterY : 0;
    this.fx.baseY = this.waterY;
    this.isWater = this.lake ? this.lakeWater : this.seaWater;
    this.baseYaw = Math.atan2(d.x, d.z);
    this.aimYaw = 0;
    this.state = 'charge';
    this.t = 0;
    this.animT = 0;
    this.enterT = 0;
    this.releaseStartT = THROW_TIMELINE.stages.coil[1];
    this.earlyBlendDur = 0;
    this.earlyBlendT = 0;
    this.releaseFromT = 0;
    this.releaseFromFingers = null;
    this.lastFingers = null;
    this.power = 0;
    this.throwPower = 0;
    this.boy.yaw = this.baseYaw;
    this.boy.speed = 0;
    this.boy.override = (pose, dt) => this.poseFor(pose, dt);
    this.boy.rightHandPose = (rig) => {
      if (this.lastFingers) applyThrowRightHand(rig, this.lastFingers);
      else rig.setHand('Right', this.boy.grip ? 'grip' : 'relax');
    };
    return true;
  }

  dir() { const y = this.baseYaw + this.aimYaw; return new THREE.Vector3(Math.sin(y), 0, Math.cos(y)); }
  origin(exact = false) {
    if (exact && this.stone.parent && this.stone.parent !== this.scene) {
      this.boy.root.updateMatrixWorld(true);
      return this.stone.getWorldPosition(new THREE.Vector3());
    }
    const d = this.dir();
    const r = new THREE.Vector3(-d.z, 0, d.x);
    // 石子不在手中时使用预计脱手点
    return this.boy.position.clone().addScaledVector(d, 0.56).addScaledVector(r, 0.35).add(new THREE.Vector3(0, 0.45, 0));
  }

  // 第一跳必须越过栈桥尽头或岸线，落在开阔水面
  minDist(o, d) {
    let need = 0;
    for (let s = 0; s < 14; s += 0.1) {
      const x = o.x + d.x * s, z = o.z + d.z * s;
      if (!this.isWater(x, z)) need = s;
      else if (s > need + 1.2) break;
    }
    if (this.pier) {
      // 栈桥上始终越过桥头
      const toEnd = (this.pierEnd + 0.8 - o.z) / Math.max(0.5, d.z);
      return Math.max(toEnd, need + 0.7);
    }
    return need > 0 ? need + 0.7 : 0;
  }

  run(onEvent, exactOrigin = false) {
    const o = this.origin(exactOrigin), d = this.dir();
    // 弹跳结果按固定出手高度计算，不随下蹲深度变化；可见轨迹仍从手中石子出发，首次入水前平滑接入
    let dy = 0;
    if (exactOrigin) { dy = o.y - (this.boy.position.y + LAUNCH_H); o.y -= dy; }
    const feet = this.boy.position.y;
    const clearAt = (x, z) => {
      if (this.isWater(x, z)) return this.waterY - 1;
      const top = this.island.getTerrainHeight(x, z);
      return Math.max(this.island.terrain.at(x, z), top <= feet + 0.15 ? top : feet);
    };
    const sim = simulate(o, d, this.power, this.angle, this.isWater, onEvent, this.minDist(o, d), this.special ? 0.08 : 0, this.waterY, this.lake ? this.lakeGround : null, clearAt, !onEvent);
    if (Math.abs(dy) > 1e-6) {
      const n = Math.max(1, Math.min(sim.first, sim.path.length - 1));
      for (let i = 0; i < n; i++) sim.path[i].y += dy * (1 - i / n);
    }
    return sim;
  }

  poseFor(pose, dt = 1 / 60) {
    this.boy.grip = this.state === 'charge' || this.state === 'throw';
    const dur = THROW_TIMELINE.duration;
    const animPower = this.state === 'charge' ? this.power : (this.throwPower || this.power);
    const sample = sampleThrowClip(Math.min(this.animT || 0, dur), animPower);
    this.lastFingers = sample.fingers;
    if (this.state === 'charge') {
      // 平滑从 Idle 过渡进入阶段一准备姿态，避免切入跳变
      const enterW = easeOut((this.t || 0) / 0.18);
      return blendPose(pose, sample.dict, enterW);
    }
    if (this.state === 'throw') {
      if (this.earlyBlendDur > 0 && this.earlyBlendT < this.earlyBlendDur) {
        const u = Math.min(1, Math.max(0, this.earlyBlendT / this.earlyBlendDur));
        const w = u * u * (3 - 2 * u);
        const from = sampleThrowClip(this.releaseFromT || 0, animPower);
        const to = sampleThrowClip(THROW_TIMELINE.stages.coil[1], animPower);
        this.lastFingers = blendFingers(from.fingers, to.fingers, w);
        return blendPose(from.dict, to.dict, w);
      }
      return sample.dict;
    }
    if (this.state === 'fly' || this.state === 'done') {
      // 阶段七(1.40-1.75s)随动 + 阶段八(1.75-2.27s)恢复平衡，2.15-2.50s 无缝淡回 Idle
      const recoverBlend = THREE.MathUtils.smoothstep(this.animT || 0, dur - 0.12, dur + 0.25);
      if (recoverBlend >= 1) {
        this.lastFingers = null;
        return pose;
      }
      return blendPose(sample.dict, pose, recoverBlend);
    }
    this.lastFingers = null;
    return pose;
  }

  // 松手后需完整走完阶段四(1.05-1.20s 下肢腰胯发力) + 阶段五(1.20-1.40s 低位侧手横扫) 至阶段六(1.40s 释放)，时长随力度缩放
  get throwTime() {
    const rate = throwRate(this.throwPower || this.power || 1, 1.25);
    return Math.max(0.22, (THROW_TIMELINE.release - (this.releaseStartT ?? 1.05)) / rate);
  }

  // 卵石固定在右手局部空间的握持位置，蓄力与横扫全程不滑动
  holdStone() {
    const hand = this.boy.rig.bones.HandR;
    if (this.stone.parent !== hand) { this.stone.rotation.order = 'XYZ'; hand.add(this.stone); }
    this.stone.scale.set(1, STONE_THICKNESS, 1);
    if (!this.special) this.stone.material.emissive.set(0x000000);
    const grip = stoneGripTransform();
    if (grip) {
      this.stone.position.copy(grip.position);
      this.stone.quaternion.copy(grip.quaternion);
    } else {
      this.stone.position.set(0.0, -0.1, 0.02);
      this.stone.rotation.set(0, 0.3, Math.PI / 2);
    }
    this.stone.visible = true;
  }

  freeStone() {
    if (this.stone.parent !== this.scene) this.scene.add(this.stone);
    this.stone.scale.set(1, STONE_THICKNESS, 1);
  }

  showArc(on) { this.arc.visible = this.arcGlow.visible = on; if (!on) this.marker.visible = false; }

  preview() {
    // 瞄准点从手中石子出发，与飞行使用同一模拟
    const sim = this.run(null, true);
    const first = sim.hits[0];
    const end = Math.max(1, Math.min(sim.first, sim.path.length - 1));
    const M = _M;
    const sweet = inSweet(this.power, this.angle);
    this.arc.material.color.set(sweet ? 0xfff6c8 : 0xffe2a0);
    this.arcGlow.material.uniforms.uC.value.set(sweet ? 0xffb040 : 0xffd890);
    this.arcGlow.material.uniforms.uA.value = sweet ? 0.9 : 0.6;
    const flow = (this.t * 2.5) % 1;
    for (let i = 0; i < this.arcN; i++) {
      const u = (i + flow) / this.arcN;
      const f = u * end, j = Math.floor(f);
      const q = sim.path[j].clone().lerp(sim.path[Math.min(end, j + 1)], f - j);
      const s = 0.8 + u * 1.1;
      M.makeScale(s, s, s).setPosition(q);
      this.arc.setMatrixAt(i, M);
      this.arcGlow.setMatrixAt(i, M);
    }
    this.arc.instanceMatrix.needsUpdate = this.arcGlow.instanceMatrix.needsUpdate = true;
    this.showArc(true);
    this.marker.visible = !!first;
    if (first) {
      this.marker.position.set(first.x, this.waterY + 0.03, first.z);
      this.marker.scale.setScalar(1 + Math.sin(this.t * 8) * 0.12);
    }
  }

  // 触屏拖动瞄准（弧度 / 角度增量）
  nudgeAim(dYaw, dAngle) {
    if (this.state !== 'charge') return;
    const lim = this.pier ? 0.45 : 0.8;
    this.aimYaw = THREE.MathUtils.clamp(this.aimYaw + dYaw, -lim, lim);
    this.angle = THREE.MathUtils.clamp(this.angle + dAngle, 0, 1);
    this.boy.yaw = this.baseYaw + this.aimYaw;
  }

  setTune(power, angle) {
    if (angle != null) this.angle = THREE.MathUtils.clamp(angle, 0, 1);
    if (power != null && this.state === 'charge') { this.t = chargeTime(THREE.MathUtils.clamp(power, 0, 1)); this.power = chargeAt(this.t); }
  }

  release() {
    if (this.state !== 'charge') return;
    this.power = Math.max(0.08, this.power);
    this.throwPower = this.power;
    const coilEnd = THROW_TIMELINE.stages.coil[1];
    const now = this.animT || 0;
    this.releaseFromT = now;
    this.releaseStartT = now;
    if (now < coilEnd - 1e-4) {
      // 未蓄满就松手：从当前姿态平滑过渡到阶段四，轻抛过渡更短促自然
      this.earlyBlendDur = 0.16;
      this.earlyBlendT = 0;
      this.releaseFromFingers = this.lastFingers;
      this.animT = now;
    } else {
      this.earlyBlendDur = 0;
      this.earlyBlendT = 0;
      this.animT = Math.max(now, coilEnd);
      this.releaseStartT = this.animT;
    }
    this.state = 'throw';
    this.t = 0;
    this.showArc(false);
    this.hud.setCharge(null);
  }

  launch() {
    this.events = [];
    this.flyDir = this.dir();
    this.boy.root.updateMatrixWorld(true);
    this.sim = this.run((type, p, t, s) => this.events.push({ type, p, t, s }), true);
    this.state = 'fly';
    this.t = 0;
    this.count = 0;
    // 从指尖平滑接入飞行轨迹
    this.boy.root.updateMatrixWorld(true);
    this.handOff = this.stone.parent !== this.scene ? this.stone.getWorldPosition(new THREE.Vector3()).sub(this.sim.path[0]) : new THREE.Vector3();
    this.handOffQ = this.stone.getWorldQuaternion(new THREE.Quaternion());
    this.freeStone();
    this.stone.position.copy(this.sim.path[0]).add(this.handOff);
    this.glint.position.copy(this.stone.position);
    const M0 = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let k = 0; k < this.trailN; k++) this.trail.setMatrixAt(k, M0);
    this.trail.instanceMatrix.needsUpdate = true;
    this.stone.visible = true;
    this.trail.visible = true;
    this.glint.visible = true;
    this.hud.setSkips(0);
    this.buoyHit = false;
    this.lastI = 0;
    const col = this.special ? this.special.trail : 0xe6d6b8;
    this.trail.material.color.set(col);
    this.glint.material.color.set(col);
    this.glintBase = this.special ? 0.16 : 0.14;
    this.glint.material.opacity = this.special ? 0.5 : 0.38;
    this.glint.scale.setScalar(this.glintBase);
    this.tilt = launchParams(this.power, this.angle).tilt;
    this.dist = 0;
    this.lastSplash = -1;
    this.trail.material.opacity = this.special ? 0.4 : 0.22;
    if (!this.special) { this.stone.material.emissive.set(0x8a7458); this.stone.material.emissiveIntensity = 0.7; }
  }

  setSpecial(s) {
    this.special = s;
    const m = this.stone.material;
    if (s) { m.color.set(s.tint); m.emissive.set(s.trail); m.emissiveIntensity = 0.25; }
    else { m.color.set(0xffffff); m.emissive.set(0x000000); m.emissiveIntensity = 1; }
  }

  update(dt, aimInput = 0, angleInput = 0) {
    this.fx.update(dt);
    if (this.state === 'idle') return;
    this.t += dt;
    if (this.state === 'charge') {
      this.power = chargeAt(this.t);
      // 蓄力期平滑推进阶段一(0.00-0.30s)→阶段二(0.30-0.60s)→阶段三(0.60-1.05s)，按力度自然调节蓄力深度且稳定保持不重播投掷
      const prepT = Math.min(0.30, this.t);
      const coilTarget = this.t < 0.30 ? prepT : 0.30 + this.power * (THROW_TIMELINE.stages.coil[1] - 0.30);
      this.animT = (this.animT || 0) + (coilTarget - (this.animT || 0)) * (1 - Math.exp(-dt * 12));
      const lim = this.pier ? 0.45 : 0.8;
      this.aimYaw = THREE.MathUtils.clamp(this.aimYaw + aimInput * dt * 1.2, -lim, lim);
      this.angle = THREE.MathUtils.clamp(this.angle + angleInput * dt * 0.22, 0, 1);
      this.boy.yaw = this.baseYaw + this.aimYaw;
      this.holdStone();
      this.preview();
      this.stone.visible = this.t > 0.08;
      this.hud.setCharge(this.power, this.angle, inSweet(this.power, this.angle), launchParams(this.power, this.angle));
    } else if (this.state === 'throw') {
      // 阶段四+五真实播放至阶段六(1.40s)精确释放事件；释放前石片严格绑定右手
      if (this.earlyBlendDur > 0 && this.earlyBlendT < this.earlyBlendDur) {
        this.earlyBlendT = Math.min(this.earlyBlendDur, this.earlyBlendT + dt);
        if (this.earlyBlendT >= this.earlyBlendDur - 1e-6) {
          this.animT = THROW_TIMELINE.stages.coil[1];
          this.earlyBlendDur = 0;
        }
        this.holdStone();
      } else {
        const rate = throwRate(this.throwPower, this.animT || THROW_TIMELINE.stages.coil[1]);
        this.animT = Math.min(THROW_TIMELINE.release, (this.animT || THROW_TIMELINE.stages.coil[1]) + dt * rate);
        this.holdStone();
        if (this.animT >= THROW_TIMELINE.release - 1e-4) this.launch();
      }
    } else if (this.state === 'fly') {
      const rate = throwRate(this.throwPower, this.animT || THROW_TIMELINE.release);
      this.animT = (this.animT || THROW_TIMELINE.release) + dt * rate;
      const maxI = this.sim.path.length - 1;
      const fIdx = Math.min(maxI, this.t * 120);
      const i = Math.floor(fIdx);
      const atF = (f, out) => {
        const j0 = Math.max(0, Math.min(maxI, Math.floor(f)));
        const j1 = Math.min(maxI, j0 + 1);
        out.copy(this.sim.path[j0]).lerp(this.sim.path[j1], f - j0);
        const blend = 1 - THREE.MathUtils.smoothstep(f / 120, 0, 0.12);
        if (blend > 1e-4) out.addScaledVector(this.handOff, blend);
        return out;
      };
      atF(fIdx, this.stone.position);
      // 石片前缘按倾角抬起，并绕自身法线旋转
      this.stone.rotation.set(0, Math.atan2(this.flyDir.x, this.flyDir.z), 0, 'YXZ');
      this.stone.rotateX(-this.tilt);
      this.stone.rotateY(this.t * 40);
      const far = this.cam ? Math.max(1, this.cam.position.distanceTo(this.stone.position) / 8) : 1;
      this.glint.scale.setScalar(this.glintBase * far);
      // 飞行中略放大石子，远处仍能看出是一颗石子
      const sk = THREE.MathUtils.lerp(1, 4.0 * far, THREE.MathUtils.smoothstep(this.t, 0, 0.25));
      this.stone.scale.set(sk, STONE_THICKNESS * sk, sk);
      const o0 = this.sim.path[0];
      this.dist = Math.hypot(this.stone.position.x - o0.x, this.stone.position.z - o0.z);
      if (this.count) this.hud.setDist(this.dist);
      // 脱手时从握持朝向平滑转入平飞
      const spin = THREE.MathUtils.smoothstep(this.t, 0, 0.12);
      if (spin < 1 && this.handOffQ) {
        _qt.copy(this.stone.quaternion);
        this.stone.quaternion.slerpQuaternions(this.handOffQ, _qt, spin);
      }
      this.glint.position.copy(this.stone.position);
      for (let k = 0; k < this.trailN; k++) {
        const st = this.special ? 2 : 1.5;
        atF(Math.max(0, fIdx - k * st), _q0); atF(Math.max(0, fIdx - (k + 1) * st), _q1);
        _dir.subVectors(_q1, _q0);
        const len = _dir.length();
        const w = len > 1e-5 ? (this.special ? 0.014 : 0.012) * (1 - k / this.trailN) * far : 0;
        _qt.setFromUnitVectors(_Y, len > 1e-5 ? _dir.divideScalar(len) : _Y);
        _M.compose(_q0, _qt, _sc.set(w, len, w));
        this.trail.setMatrixAt(k, _M);
      }
      this.trail.instanceMatrix.needsUpdate = true;
      if (this.special?.rainbow) { this.trail.material.color.setHSL((this.t * 0.8) % 1, 0.7, 0.7); this.glint.material.color.copy(this.trail.material.color); }
      const tg = this.lake && this.island.expansion?.grotto.target;
      if (tg && !this.buoyHit) {
        for (let j = this.lastI; j <= i; j++) {
          const q = this.sim.path[j];
          if (Math.hypot(q.x - tg.position.x, q.z - tg.position.z) < 1.1) {
            this.buoyHit = true;
            this.island.expansion.grotto.hitTarget();
            this.fx.ring(new THREE.Vector3(tg.position.x, this.waterY, tg.position.z), 1.6, 0, 1.6, 1, new THREE.Color(0xffd070));
            this.audio.chime();
            this.hud.pop('点亮了湖心莲灯！', true);
            this.boy.face?.flash?.('celebrate', 2.0);
            break;
          }
        }
      }
      if (!this.lake && this.buoy && !this.buoyHit) {
        for (let j = this.lastI; j <= i; j++) {
          const q = this.sim.path[j];
          if (Math.hypot(q.x - this.buoy.x, q.z - this.buoy.z) < 1.4) { this.buoyHit = true; this.onBuoy?.(this.buoy); break; }
        }
      }
      this.lastI = i;
      while (this.events.length && this.events[0].t <= this.t) {
        const e = this.events.shift();
        if (e.type === 'skip') {
          this.count++;
          // 末段密集的小跳降低水花，避免特效池被挤占
          if (e.t - this.lastSplash > 0.09) { this.fx.splash(e.p, THREE.MathUtils.clamp(e.s / 12, 0.4, 1.3), this.flyDir); this.lastSplash = e.t; }
          else this.fx.addRipple(e.p, this.flyDir.x, this.flyDir.z, 0.9, 0, this.count % 64);
          if (this.special) this.fx.ring(e.p, 0.9, 0.05, 1.4, 0.8, this.trail.material.color);
          this.audio.skip(this.count);
          this.hud.setSkips(this.count, skipPraise(this.count), [6, 15, 25].includes(this.count), this.dist);
        } else if (e.type === 'sink') {
          this.fx.plume(e.p, e.s, this.flyDir);
          this.audio.sink();
        }
      }
      if (this.t >= this.sim.time) this.finish();
    } else if (this.state === 'done') {
      this.animT = (this.animT || THROW_TIMELINE.release) + dt;
      if (this.t > 1.8 && this.animT >= THROW_TIMELINE.duration + 0.25) {
        this.state = 'idle';
        this.boy.override = null;
        this.boy.rightHandPose = null;
        this.boy.rightHandPose = null;
        this.lastFingers = null;
        this.hud.setSkips(null);
      }
    }
  }

  finish() {
    this.endPos = this.stone.position.clone();
    this.stone.visible = this.trail.visible = this.glint.visible = false;
    this.state = 'done';
    this.t = 0;
    const n = this.count;
    const dist = Math.round(this.sim.dist);
    if (n) this.hud.setDist(dist);
    const record = n > this.best;
    const far = n > 0 && dist > this.bestDist;
    if (record) { this.best = n; localStorage.setItem('island.best', String(n)); }
    if (far) { this.bestDist = dist; localStorage.setItem('island.bestDist', String(dist)); }
    if (record || far) this.hud.setBest(this.best, this.bestDist);
    if (n === 0) this.hud.toast(this.angle > 0.6 ? '扑通……角度太陡，石子沉下去了' : '扑通……石子沉下去了');
    else if (record) this.hud.pop('新纪录！', true);
    else if (far) this.hud.pop('最远纪录！', true);
    else if (n < 5) this.hud.toast('轻轻跳了几下，调调力度和角度再试试吧');
    if (n >= 12 || ((record || far) && n > 0)) this.audio.chime();
    this.onFinish?.(n, record);
  }

  cancel() {
    this.state = 'idle';
    this.boy.override = null; this.boy.rightHandPose = null;
    this.showArc(false);
    this.freeStone();
    this.stone.visible = this.trail.visible = this.glint.visible = false;
    this.hud.setCharge(null); this.hud.setSkips(null);
  }
}
