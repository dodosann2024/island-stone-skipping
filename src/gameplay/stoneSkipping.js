import * as THREE from 'three';
import { blendPose } from '../character/rig.js';
import { glowTexture } from '../world/island.js';
import { THROW_TIMELINE, sampleThrowClip, applyThrowRightHand, stoneGripTransform, STONE_THICKNESS } from '../character/throwPose.js';
import { createPebble } from './pebble.js';
import { GROTTO, CAVE, lakeD, onDock, lagoonWaterY } from '../world/expansionLayout.js';

const G = 9.8;

// 投掷参数：蓄力与角度决定初速度和入手角
export function launchParams(power, angle) {
  const speed = 4.5 + power * 13.5;
  // 物理上用于判定弹跳质量的参考抬升，与 v1.2 保持一致；飞行轨迹本身由 firstSegment 生成
  const lift = -0.06 + angle * 0.34;
  // 实际落水角约 12–22°：角度越高，轨迹越平
  const attack = THREE.MathUtils.degToRad(21 - 8 * angle);
  return { speed, lift, attack };
}

export const SWEET = [0.72, 0.9];
export const inSweet = (power) => power >= SWEET[0] && power <= SWEET[1];

// 首段“反向抛物线”：出手即向下，随后逐渐放平，贴上水面。全程不高于出手点。
function concave(h, dist, bend) {
  const mean = h / dist, k = (mean * bend) / dist;
  return { at: (s) => h - mean * (1 + bend) * s + k * s * s, entry: Math.atan(mean * (1 - bend)) };
}

function firstSegment(h0, power, angle, attack, minDist, clearance) {
  const bend = 0.2;
  // 蓄力越大首段越远；落水角随蓄力与角度在约 12–22° 之间变化
  const tanE = Math.tan(attack) * (1.1 - 0.25 * power);
  const free0 = Math.max(0.8, (h0 * (1 - bend)) / tanE);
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
export function simulate(origin, dir, power, angle, isWater, onEvent, minDist = 0, bonus = 0, waterY = 0, groundAt = null, clearAt = null) {
  const { speed, lift, attack } = launchParams(power, angle);
  const p = origin.clone();
  const h0 = Math.max(0.05, origin.y - waterY);
  const v = dir.clone().multiplyScalar(speed);
  // 弹跳判定沿用原先的参考入射角，保持各力度/角度下的跳数
  let vy0 = speed * lift;
  const fall = (vy) => (vy + Math.sqrt(vy * vy + 2 * G * h0)) / G;
  if (minDist > 0 && fall(vy0) * speed < minDist) {
    const T = minDist / speed;
    vy0 = (0.5 * G * T * T - h0) / T;
  }
  const refEntry = Math.atan2(Math.sqrt(vy0 * vy0 + 2 * G * h0), speed);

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

  const path = [p.clone()];
  const hits = [];
  const dt = 1 / 120;
  const steps = Math.max(4, Math.round(seg.dist / speed / dt));
  const hs0 = seg.dist / (steps * dt);
  v.set(dir.x * hs0, 0, dir.z * hs0);
  let skips = 0, t = 0, n = 0;
  while (t < 8) {
    n++;
    t += dt;
    if (n <= steps) {
      const s = seg.dist * (n / steps);
      p.set(origin.x + dir.x * s, waterY + (n === steps ? 0 : Math.max(1e-3, seg.height(s))), origin.z + dir.z * s);
      if (n === steps) v.set(dir.x * speed, -speed * Math.tan(refEntry), dir.z * speed);
    } else {
      v.y -= G * dt;
      p.addScaledVector(v, dt);
    }
    if (groundAt && p.y > waterY && p.y < groundAt(p.x, p.z)) {
      // 撞上对岸或崖壁
      p.y = groundAt(p.x, p.z);
      onEvent?.('land', p.clone(), t, 0); break;
    }
    if (p.y <= waterY) {
      p.y = waterY;
      if (!isWater(p.x, p.z)) { onEvent?.('land', p.clone(), t, 0); break; }
      const hs = Math.hypot(v.x, v.z);
      const entry = Math.atan2(-v.y, hs);
      // 入射角越小、速度越高越容易弹起
      const e = n === steps && minDist > 0 ? Math.min(entry, 0.22 + angle * 0.3) : entry;
      const quality = THREE.MathUtils.clamp(1 - (e - 0.14) / 0.5 + bonus, 0, 1);
      if (hs < 3.8 - bonus * 4 - (groundAt ? 0.8 : 0) || quality <= 0.02 || skips >= 16 || (skips === 0 && power < 0.15)) { onEvent?.('sink', p.clone(), t, hs); path.push(p.clone()); break; }
      skips++;
      hits.push(p.clone());
      onEvent?.('skip', p.clone(), t, hs);
      // 每次弹跳损失速度，入射越陡损失越大
      const aim = 1 - Math.min(1, Math.abs(angle - 0.2) / 0.6);
      const keep = 0.55 + 0.17 * quality + 0.12 * aim + (inSweet(power) ? 0.035 : 0) + bonus * 0.15;
      v.x *= keep; v.z *= keep;
      v.y = 0.5 + hs * 0.09 * (0.6 + 0.4 * quality);
      // 湖面较窄，弹跳弧线略低，让石子在湖内多跳几次
      if (groundAt) v.y *= 0.72;
    }
    path.push(p.clone());
  }
  return { path, hits, skips, time: t, first: steps, entry: seg.entry };
}


const easeOut = (t) => 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 3);
const _M = new THREE.Matrix4(), _q0 = new THREE.Vector3(), _q1 = new THREE.Vector3(), _dir = new THREE.Vector3(), _qt = new THREE.Quaternion(), _sc = new THREE.Vector3(), _Y = new THREE.Vector3(0, 1, 0), _stoneW = new THREE.Vector3();

function rippleMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uA: { value: 0 }, uC: { value: new THREE.Color(1, 1, 1) } },
    transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`,
  });
}

function crownMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uA: { value: 0 }, uS: { value: Math.random() * 10 }, uC: { value: new THREE.Color(0.85, 0.97, 1) } },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `uniform float uS; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position;
      float a=uv.x*6.2832; float sp=.6+.4*sin(a*9.+uS)*sin(a*5.+uS*2.);
      p.y*=mix(1., sp, uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `uniform float uA, uS; uniform vec3 uC; varying vec2 vUv;
      void main(){ float a=vUv.x*6.2832;
        float streak=.55+.45*sin(a*23.+uS);
        float al = (1.-vUv.y*.75)*streak*smoothstep(0.,.1,vUv.y);
        gl_FragColor=vec4(mix(uC, vec3(1.), vUv.y), al*uA);
        #include <colorspace_fragment>
      }`,
  });
}

class WaterFX {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.tex = glowTexture();
    this.ringGeo = new THREE.RingGeometry(0.68, 1, 72).rotateX(-Math.PI / 2);
    this.dropGeo = new THREE.SphereGeometry(0.02, 8, 6);
    this.dropMat = new THREE.MeshStandardMaterial({ color: 0xd8f0ff, emissive: 0x7fb0c8, emissiveIntensity: 0.6, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85 });
    this.crownGeo = new THREE.CylinderGeometry(1, 0.5, 1, 48, 4, true).translate(0, 0.5, 0);
    this.foamGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.colGeo = new THREE.CylinderGeometry(0.35, 1, 1, 24, 4, true).translate(0, 0.5, 0);
    this.tint = new THREE.Color(1, 1, 1);
    this.baseY = 0;
  }
  add(o, life, f, delay = 0, keep = false) {
    o.visible = false;
    if (!o.renderOrder) o.renderOrder = 3;
    this.scene.add(o);
    this.items.push({ o, t: -delay, life, f, keep });
    return o;
  }
  ring(p, size, delay = 0, life = 2.0, alpha = 1, color = null) {
    const m = new THREE.Mesh(this.ringGeo, rippleMaterial());
    m.material.uniforms.uC.value.copy(color || this.tint);
    m.position.set(p.x, this.baseY + 0.02, p.z);
    m.renderOrder = 3;
    this.add(m, life, (u) => { const s = 0.1 + size * (1 - Math.pow(1 - u, 2.2)); m.scale.set(s, 1, s); m.material.uniforms.uA.value = alpha * Math.pow(1 - u, 1.3) * Math.min(1, u * 10); }, delay);
  }
  crown(p, r0, r1, h, life, delay = 0, geo = this.crownGeo) {
    const c = new THREE.Mesh(geo, crownMaterial());
    c.material.uniforms.uC.value.copy(this.tint).multiply(new THREE.Color(0.75, 0.92, 1));
    c.position.set(p.x, this.baseY, p.z);
    c.renderOrder = 4;
    this.add(c, life, (u) => {
      const r = r0 + (r1 - r0) * easeOut(u);
      c.scale.set(r, h * Math.sin(Math.min(1, u * 1.15) * Math.PI) + 0.001, r);
      c.material.uniforms.uA.value = 0.85 * (1 - u * u);
    }, delay);
  }
  drops(p, n, spread, up, dir, push, life = 0.9, size = 1) {
    const im = new THREE.InstancedMesh(this.dropGeo, this.dropMat, n);
    im.frustumCulled = false;
    const ds = Array.from({ length: n }, () => {
      const a = Math.random() * Math.PI * 2, r = spread * (0.3 + Math.random());
      return { v: new THREE.Vector3(Math.cos(a) * r + dir.x * push * Math.random(), up * (0.5 + Math.random() * 0.8), Math.sin(a) * r + dir.z * push * Math.random()), s: size * (0.5 + Math.random()) };
    });
    const M = new THREE.Matrix4(), by = this.baseY;
    this.add(im, life, (u) => {
      const tt = u * life;
      ds.forEach((d, i) => {
        const y = d.v.y * tt - 4.9 * tt * tt;
        const s = y < 0 ? 0 : d.s * (1 - u * u);
        M.makeScale(s, s * 1.5, s).setPosition(p.x + d.v.x * tt, by + Math.max(0, y), p.z + d.v.z * tt);
        im.setMatrixAt(i, M);
      });
      im.instanceMatrix.needsUpdate = true;
    }, 0, true);
  }
  mist(p, size, life) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, color: this.tint, transparent: true, depthWrite: false, opacity: 0 }));
    const by = this.baseY;
    s.position.set(p.x, by + 0.15, p.z);
    this.add(s, life, (u) => { s.scale.setScalar(size * (0.5 + u)); s.position.y = by + 0.12 + u * 0.25; s.material.opacity = 0.45 * (1 - u); });
  }
  splash(p, power, dir) {
    const k = 1.05 + power * 0.9;
    this.drops(p, Math.round(22 + power * 20), 0.8 * k, 1.7 * k, dir, 1.0 * power, 0.7);
    this.drops(p, 10, 0.35 * k, 2.2 * k, dir, 0.4, 0.8, 0.8);
    this.crown(p, 0.08, 0.42 * k, 0.38 * k, 0.5);
    this.crown(p, 0.05, 0.26 * k, 0.55 * k, 0.42, 0.03);
    this.crown(p, 0.12, 0.6 * k, 0.18 * k, 0.6, 0.06);
    this.mist(p, 0.8 * k, 0.6);
    const foam = new THREE.Mesh(this.foamGeo, new THREE.MeshBasicMaterial({ map: this.tex, color: this.tint, transparent: true, depthWrite: false }));
    foam.position.set(p.x, this.baseY + 0.015, p.z);
    foam.renderOrder = 2;
    this.add(foam, 1.6, (u) => { const s = (0.5 + 0.9 * easeOut(u)) * k; foam.scale.set(s, 1, s); foam.material.opacity = 0.9 * (1 - u); });
    for (let i = 0; i < 4; i++) this.ring(p, (1.5 - i * 0.25) * k, i * 0.16, 2.2 - i * 0.2, 1 - i * 0.15);
  }
  plume(p) {
    this.splash(p, 1.1, new THREE.Vector3());
    this.crown(p, 0.12, 0.16, 1.0, 0.8, 0.08, this.colGeo);
    this.crown(p, 0.07, 0.1, 1.3, 0.7, 0.12, this.colGeo);
    this.drops(p, 30, 0.45, 3.8, new THREE.Vector3(), 0, 1.2, 1.1);
    this.mist(p, 1.3, 0.9);
    for (let i = 0; i < 3; i++) this.ring(p, 2.4 - i * 0.4, 0.3 + i * 0.25, 2.6);
  }
  update(dt) {
    this.items = this.items.filter((it) => {
      it.t += dt;
      if (it.t < 0) { it.o.visible = false; return true; }
      it.o.visible = true;
      const u = it.t / it.life;
      if (u >= 1) {
        this.scene.remove(it.o);
        if (!it.keep) it.o.material.dispose();
        else it.o.dispose();
        return false;
      }
      it.f(u);
      return true;
    });
  }
  clear() { this.update(100); }
}

export function skipPraise(n) {
  if (n >= 10) return `${n} 跳 · 绝佳！`;
  if (n >= 6) return `${n} 跳 · 漂亮！`;
  if (n >= 3) return `${n} 跳！`;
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
    this.angle = 0.2;
    this.aimYaw = 0;
    this.best = Number(localStorage.getItem('island.best') || 0);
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
    hud.setBest(this.best);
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
      for (let d = s0; d < s0 + 30; d += 0.5) { if (!this.lakeWater(x + dx * d, z + dz * d)) break; run = d - s0; }
      if (run < 6) continue;
      const sc = run - s0 * 2;
      if (sc > score) { score = sc; best = new THREE.Vector3(dx, 0, dz); }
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
    this.angle = 0.2;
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
    const feet = this.boy.position.y;
    const clearAt = (x, z) => {
      if (this.isWater(x, z)) return this.waterY - 1;
      const top = this.island.getTerrainHeight(x, z);
      return Math.max(this.island.terrain.at(x, z), top <= feet + 0.15 ? top : feet);
    };
    return simulate(o, d, this.power, this.angle, this.isWater, onEvent, this.minDist(o, d), this.special ? 0.08 : 0, this.waterY, this.lake ? this.lakeGround : null, clearAt);
  }

  poseFor(pose, dt = 1 / 60) {
    this.boy.grip = this.state === 'charge' || this.state === 'throw';
    const dur = THROW_TIMELINE.duration;
    const sample = sampleThrowClip(Math.min(this.animT || 0, dur));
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
        const from = sampleThrowClip(this.releaseFromT || 0);
        const to = sampleThrowClip(THROW_TIMELINE.stages.coil[1]);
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

  // 松手后需完整走完阶段四(1.05-1.20s 下肢腰胯发力) + 阶段五(1.20-1.40s 低位侧手横扫) 至阶段六(1.40s 释放)
  get throwTime() { return Math.max(0.28, THROW_TIMELINE.release - (this.releaseStartT ?? 1.05)); }

  // 卵石固定在右手局部空间的握持位置，蓄力与横扫全程不滑动
  holdStone() {
    const hand = this.boy.rig.bones.HandR;
    if (this.stone.parent !== hand) hand.add(this.stone);
    this.stone.scale.set(1, STONE_THICKNESS, 1);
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
    const sweet = inSweet(this.power);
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

  release() {
    if (this.state !== 'charge') return;
    this.power = Math.max(0.08, this.power);
    const coilEnd = THROW_TIMELINE.stages.coil[1];
    const now = this.animT || 0;
    this.releaseFromT = now;
    this.releaseStartT = now;
    if (now < coilEnd - 1e-4) {
      // 未蓄满就松手：从当前姿态平滑过渡到阶段四，而不是把 animT 直接跳到 1.05s
      this.earlyBlendDur = 0.34;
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
    const col = this.special ? this.special.trail : 0xffffff;
    this.trail.material.color.set(col);
    this.glint.material.color.set(col);
    this.glint.scale.setScalar((this.special ? 0.16 : 0.11) * (this.lake ? 2.2 : 1));
    this.trail.material.opacity = this.lake ? 0.8 : 0.55;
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
      const c = (this.t / 1.4) % 2;
      this.power = c < 1 ? c : 2 - c;
      // 蓄力期平滑推进阶段一(0.00-0.30s)→阶段二(0.30-0.60s)→阶段三(0.60-1.05s)，按力度自然调节蓄力深度且稳定保持不重播投掷
      const prepT = Math.min(0.30, this.t);
      const coilTarget = this.t < 0.30 ? prepT : 0.30 + this.power * (THROW_TIMELINE.stages.coil[1] - 0.30);
      this.animT = (this.animT || 0) + (coilTarget - (this.animT || 0)) * (1 - Math.exp(-dt * 12));
      const lim = this.pier ? 0.45 : 0.8;
      this.aimYaw = THREE.MathUtils.clamp(this.aimYaw + aimInput * dt * 1.2, -lim, lim);
      this.angle = THREE.MathUtils.clamp(this.angle + angleInput * dt * 0.8, 0, 1);
      this.boy.yaw = this.baseYaw + this.aimYaw;
      this.holdStone();
      this.preview();
      this.stone.visible = this.t > 0.08;
      this.hud.setCharge(this.power, this.angle, inSweet(this.power));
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
        this.animT = Math.min(THROW_TIMELINE.release, (this.animT || THROW_TIMELINE.stages.coil[1]) + dt);
        this.holdStone();
        if (this.animT >= THROW_TIMELINE.release - 1e-4) this.launch();
      }
    } else if (this.state === 'fly') {
      this.animT = (this.animT || THROW_TIMELINE.release) + dt;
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
      this.stone.rotation.set(0.15, this.t * 40, 0);
      // 脱手时从握持朝向平滑转入平飞
      const spin = THREE.MathUtils.smoothstep(this.t, 0, 0.12);
      if (spin < 1 && this.handOffQ) {
        _qt.copy(this.stone.quaternion);
        this.stone.quaternion.slerpQuaternions(this.handOffQ, _qt, spin);
      }
      this.glint.position.copy(this.stone.position);
      for (let k = 0; k < this.trailN; k++) {
        const st = this.lake ? 3 : 1;
        atF(Math.max(0, fIdx - k * st), _q0); atF(Math.max(0, fIdx - (k + 1) * st), _q1);
        _dir.subVectors(_q1, _q0);
        const len = _dir.length();
        const w = len > 1e-5 ? (this.special ? 0.013 : 0.007) * (this.lake ? 3 : 1) * (1 - k / this.trailN) : 0;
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
          this.fx.splash(e.p, THREE.MathUtils.clamp(e.s / 14, 0.35, 1.2), this.flyDir);
          if (this.special) this.fx.ring(e.p, 0.9, 0.05, 1.4, 0.8, this.trail.material.color);
          this.audio.skip(this.count);
          this.hud.setSkips(this.count, skipPraise(this.count), [3, 6, 10].includes(this.count));
        } else if (e.type === 'sink') {
          this.fx.plume(e.p);
          this.audio.sink();
        }
      }
      if (this.t >= this.sim.time) this.finish();
    } else if (this.state === 'done') {
      this.animT = (this.animT || THROW_TIMELINE.release) + dt;
      if (this.t > 1.8 && this.animT >= THROW_TIMELINE.duration + 0.25) {
        this.state = 'idle';
        this.boy.override = null; this.boy.rightHandPose = null;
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
    const record = n > this.best;
    if (record) { this.best = n; localStorage.setItem('island.best', String(n)); this.hud.setBest(n); }
    if (n === 0) this.hud.toast('扑通……石子沉下去了');
    else if (record) this.hud.pop('新纪录！', true);
    else if (n < 3) this.hud.toast('轻轻跳了几下，再试试吧');
    if (n >= 5 || (record && n > 0)) this.audio.chime();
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
