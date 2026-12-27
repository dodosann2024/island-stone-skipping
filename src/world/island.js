import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { loadModel, styleObject } from './assets.js';
import { Heightfield, SurfaceStack } from './heightfield.js';
import { K, PORCH, CABIN_DOOR_X } from './cabinLayout.js';
import { createLighthouseGallery } from './lighthouseGallery.js';
import { buildNav, onPath } from './navgrid.js';
import { createBeach } from './sand.js';
import { buildGroundAO } from './shore.js';
import { paintObject, paintShader, paintMaterial } from './painterly.js';
import { dressPier } from './pier.js';
import { findPierPosts, plankHeight, pierSideColliders } from './pier.js';

const NAMES = ['island_base', 'coconut_palm', 'wooden_cabin_open', 'wooden_pier', 'lighthouse', 'bench', 'campfire', 'campfire_log', 'lounge_chair'];

function softDot(inner = 'rgba(255,255,255,1)') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, inner); gr.addColorStop(0.4, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const glowTexture = softDot;

function createFire() {
  const group = new THREE.Group();
  const tex = softDot();
  const flames = [];
  const flameMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vF=abs(dot(normalize(normalMatrix*normal), normalize(-mv.xyz))); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uTime; varying vec2 vUv; varying float vF;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec2 u=vUv; float y=u.y; float x=(u.x-.5)*2.;
        float w=n(vec2(u.x*3., y*3.-uTime*3.2));
        x += (w-.5)*.5*y;
        float shape = pow(1.-y,.7)*(.95+.3*w);
        float a = smoothstep(shape, shape*.35, abs(x)) * smoothstep(0.,.12,y) * (1.-smoothstep(.5,1.,y));
        a *= .75 + .35*n(vec2(u.x*7., y*5.-uTime*4.5));
        vec3 c = mix(vec3(1.,.22,.03), vec3(1.,.7,.18), smoothstep(.4,1.,a)*(1.-y*.8));
        a *= smoothstep(.15, .55, vF);
        gl_FragColor=vec4(c*1.1, min(.9, a*.95));
        #include <colorspace_fragment>
      }`,
  });
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.85), flameMat);
    f.position.y = 0.46; f.rotation.y = i * Math.PI / 4;
    group.add(f); flames.push(f);
  }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xff9a40, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.position.y = 0.62; glow.scale.set(1.0, 0.8, 1);
  group.add(glow);
  const N = 40, pos = new Float32Array(N * 3), seeds = Array.from({ length: N }, () => Math.random() * 10);
  const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const col = new Float32Array(N * 3); eg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const embers = new THREE.Points(eg, new THREE.PointsMaterial({ map: tex, vertexColors: true, size: 0.05, opacity: 0.95, transparent: true, depthWrite: false, toneMapped: false }));
  embers.frustumCulled = false;
  group.add(embers);
  const light = new THREE.PointLight(0xff8a3a, 3, 8, 1.4);

  light.position.y = 0.7; group.add(light);
  return {
    group, light, dusk: 0,
    update(t) {
      flameMat.uniforms.uTime.value = t;
      const fl = 1 + Math.sin(t * 11) * 0.1 + Math.sin(t * 7.3) * 0.08 + Math.sin(t * 17.1) * 0.05;
      flames.forEach((f, i) => { f.scale.y = 1 + Math.sin(t * (6 + i) + i * 2) * 0.12; f.position.y = 0.12 + 0.425 * f.scale.y; });
      light.intensity = (1.6 + this.dusk * 6.4) * fl;
      glow.material.opacity = (0.1 + this.dusk * 0.35) * fl;
      glow.scale.setScalar(1.1 + this.dusk * 0.8); glow.position.y = 0.25 + glow.scale.y * 0.42;
      embers.material.size = 0.05 + this.dusk * 0.025;
      for (let i = 0; i < N; i++) {
        const s = seeds[i], k = (t * 0.45 + s) % 1;
        pos[i * 3] = Math.sin(s * 3.1 + t) * 0.25 * (0.4 + k);
        pos[i * 3 + 1] = 0.35 + k * 1.3;
        pos[i * 3 + 2] = Math.cos(s * 1.7 + t * 0.8) * 0.25 * (0.4 + k);
        const on = i < 16 + this.dusk * 24 ? 1 : 0;
        const f = on * Math.min(1, k * 8) * (1 - k) * (0.75 + 0.25 * Math.sin(t * 13 + s));
        if (f < 0.12) pos[i * 3 + 1] = -50;
        col[i * 3] = 1; col[i * 3 + 1] = 0.55 + 0.2 * this.dusk - 0.3 * k; col[i * 3 + 2] = 0.06 + 0.08 * this.dusk;
      }
      eg.attributes.position.needsUpdate = true;
      eg.attributes.color.needsUpdate = true;
    },
  };
}

function addPalmSway(palm, uniform) {
  palm.traverse((o) => {
    if (!o.isMesh) return;
    o.material = o.material.clone();
    o.material.userData = {};
    paintMaterial(o.material, 'palm');
    o.material.customProgramCacheKey = () => 'palm-v8';
    o.material.onBeforeCompile = (sh) => {
      paintShader(sh, 'palm');
      sh.uniforms.uWind = uniform;
      sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.16;
        float gust = sin(uWind*1.1 + ph) * .7 + sin(uWind*2.3 + ph*1.7) * .3;
        transformed.x += gust * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(3.8, 6.2, position.y) * smoothstep(.3, 1.8, length(position.xz - vec2(.45, .39)));
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7 + ph) * .07 * leaf;
        transformed.x += sin(uWind*2.1 + position.z*2.4 + ph) * .05 * leaf;
      `);
    };
  });
}

export async function createIsland(scene) {
  const gltfs = Object.fromEntries(await Promise.all(NAMES.map(async (n) => [n, await loadModel(n)])));
  const group = new THREE.Group();
  group.name = 'island';
  scene.add(group);

  const base = styleObject(gltfs.island_base.scene);
  group.add(base);
  const terrain = new Heightfield(base, { cell: 0.08 });
  const beach = createBeach(group, base, terrain);

  const colliders = [];
  const props = {};

  // 生成一个缩放后、原点在底部中心的道具
  function prop(name, { x, z, yaw = 0, scale = 1, sink = 0.01, foot = 0.8 }) {
    const inner = styleObject(gltfs[name].scene);
    paintObject(inner, { wooden_cabin_open: 'wood', lighthouse: 'stone', bench: 'wood', campfire: 'stone', campfire_log: 'drift', lounge_chair: 'chair' }[name] || 'soft');
    const holder = new THREE.Group();
    holder.name = name;
    if (typeof scale === 'number') inner.scale.setScalar(scale); else inner.scale.set(...scale);
    holder.add(inner);
    holder.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(inner);
    inner.position.y -= box.min.y;
    const size = box.getSize(new THREE.Vector3());
    holder.rotation.y = yaw;
    // 取脚印范围内最低点，避免任何一角悬空
    const c = Math.cos(yaw), s = Math.sin(yaw);
    let lo = Infinity;
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      const lx = i / 2 * size.x / 2 * foot, lz = j / 2 * size.z / 2 * foot;
      const h = terrain.at(x + lx * c + lz * s, z - lx * s + lz * c);
      if (h > -1) lo = Math.min(lo, h);
    }
    holder.position.set(x, lo - sink, z);
    group.add(holder);
    holder.updateMatrixWorld(true);
    const p = { holder, inner, size, x, z, yaw };
    props[name] = p;
    return p;
  }
  const boxCollider = (p, hx, hz, ox = 0, oz = 0, extra = {}) => colliders.push({ type: 'box', x: p.x, z: p.z, yaw: p.yaw, hx, hz, ox, oz, ...extra });

  // 木栈桥
  const pierInner = dressPier(styleObject(gltfs.wooden_pier.scene));
  const pier = new THREE.Group();
  pier.add(pierInner);
  const deckLocal = 1.35;
  const pierZ = 12.4;
  const deckY = terrain.at(0, pierZ - 3.8) + 0.1;
  pier.position.set(0, deckY - deckLocal, pierZ);
  group.add(pier);
  pier.updateMatrixWorld(true);
  const pierField = new Heightfield(pier, { cell: 0.05 });
  const pierRect = { x0: -0.95, x1: 0.95, z0: pierZ - 3.75, z1: pierZ + 3.45 };
  // 两侧全部系缆木桩：实心圆柱碰撞，额外留出腿脚摆动的余量
  const pierPosts = findPierPosts(pier, deckY);
  const postPad = 0.24;
  for (const q of pierPosts) colliders.push({ type: 'circle', x: q.x, z: q.z, r: q.radius + postPad, topY: q.topY, tag: 'pierPost' });
  const deckAt = plankHeight(pierField, deckY);
  colliders.push(...pierSideColliders(pier, pierRect, deckY, (x, z) => terrain.at(x, z)));

  const lighthouse = prop('lighthouse', { x: -2.0, z: -8.0, yaw: 0.25, sink: 0.25, foot: 0.6 });
  // 灯塔塔身实心；石基与下层台阶可跳上去
  colliders.push({ type: 'circle', x: -2.0, z: -8.0, r: 1.12 });

  const cabin = prop('wooden_cabin_open', { x: 6.0, z: 0.9, yaw: -0.5, scale: SCALE.cabin.exteriorScale, sink: 0.08, foot: 0.75 });
  props.wooden_cabin = cabin;
  cabin.holder.name = 'wooden_cabin';
  const cabinLocal = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(cabin.holder.matrixWorld);
  // 抬高木屋，让门廊露出草坡、最下一级台阶贴地
  cabin.holder.updateMatrixWorld(true);
  const foot = cabinLocal(0.16 * K, 0, 2.8 * K);
  cabin.holder.position.y = terrain.at(foot.x, foot.z) - 0.1;
  cabin.holder.updateMatrixWorld(true);
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 256;
  const sg = sc.getContext('2d'); sg.fillStyle = '#9c8a72'; sg.fillRect(0, 0, 512, 256);
  for (let r = 0; r < 4; r++) for (let x = -(r % 2) * 40; x < 512; x += 80) {
    const v = 190 + ((x * 7 + r * 31) % 24);
    sg.fillStyle = `rgb(${v},${v - 22},${v - 50})`; sg.beginPath(); sg.roundRect(x + 4, r * 64 + 4, 72, 56, 18); sg.fill();
  }
  const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; st.wrapS = st.wrapT = THREE.RepeatWrapping; st.repeat.set(3, 1);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.5 * K, 1.4, 3.62 * K), new THREE.MeshStandardMaterial({ map: st, roughness: 1 }));
  plinth.position.set(-0.03 * K, -0.66, -0.66 * K);
  plinth.scale.set(0.97, 1, 0.97);
  paintMaterial(plinth.material, 'stone');
  plinth.receiveShadow = true;
  cabin.holder.add(plinth);
  const porchPlinth = new THREE.Mesh(new THREE.BoxGeometry(2.6 * K, 1.2, 0.95 * K), plinth.material);
  porchPlinth.position.set(-0.18 * K, -0.5, 1.58 * K);
  porchPlinth.receiveShadow = true;
  cabin.holder.add(porchPlinth);
  // 外观模型是单面壳，双面渲染避免从室内看到背面空洞
  cabin.inner.traverse((o) => { if (o.isMesh) o.material.side = THREE.DoubleSide; });
  for (const [x0, x1, z0, z1] of PORCH.walls) boxCollider(cabin, (x1 - x0) / 2, (z1 - z0) / 2, (x0 + x1) / 2, (z0 + z1) / 2);
  const cabinY = cabin.holder.position.y;
  const cabinDoor = cabinLocal(CABIN_DOOR_X, PORCH.deck.y, 1.5 * K);

  const campfire = prop('campfire', { x: -4.4, z: 7.2, scale: 0.74, sink: 0.02, foot: 0.7 });
  colliders.push({ type: 'circle', x: campfire.x, z: campfire.z, r: 0.7, tag: 'campfire' });
  // 去掉篝火模型自带的方形底片
  campfire.inner.traverse((o) => {
    if (!o.isMesh || !o.geometry.index) return;
    const p = o.geometry.attributes.position, idx = o.geometry.index.array, keep = [];
    for (let i = 0; i < idx.length; i += 3) {
      let x = 0, y = 0, z = 0;
      for (let k = 0; k < 3; k++) { x += p.getX(idx[i + k]); y += p.getY(idx[i + k]); z += p.getZ(idx[i + k]); }
      if (y / 3 < 0.03 && Math.hypot(x / 3, z / 3) > 0.62) continue;
      keep.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    o.geometry.setIndex(keep);
  });
  // 按石圈实际外沿收紧碰撞，并留出脚尖余量
  {
    const v = new THREE.Vector3(); let r = 0;
    campfire.inner.traverse((o) => {
      if (!o.isMesh || !o.geometry.index) return;
      const p = o.geometry.attributes.position, idx = o.geometry.index.array;
      for (let i = 0; i < idx.length; i += 3) { v.fromBufferAttribute(p, idx[i]).applyMatrix4(o.matrixWorld); r = Math.max(r, Math.hypot(v.x - campfire.x, v.z - campfire.z)); }
    });
    colliders.find((c) => c.tag === 'campfire').r = Math.max(0.7, r) + 0.06;
  }
  const fire = createFire();
  fire.group.position.copy(campfire.holder.position);
  group.add(fire.group);

  // 篝火原木：面向篝火
  const logX = -5.9, logZ = 6.2;
  const logYaw = Math.atan2(campfire.x - logX, campfire.z - logZ);
  const log = prop('campfire_log', { x: logX, z: logZ, yaw: logYaw, scale: [0.76, 0.66, 0.66], sink: 0.01 });
  boxCollider(log, log.size.x / 2 + 0.03, log.size.z / 2 + 0.03, 0, 0, { standable: true });

  const bench = prop('bench', { x: 2.6, z: 7.4, yaw: -0.15, scale: [SCALE.bench.width / 2.0, SCALE.bench.height / 1.206, SCALE.bench.depth / 0.948], sink: 0.005 });
  boxCollider(bench, bench.size.x / 2 + 0.04, bench.size.z / 2 + 0.04, 0, 0, { standable: true });
  boxCollider(bench, bench.size.x / 2, 0.03, 0, -0.13, { low: true }); // 椅背
  const L = SCALE.lounger;
  const lounger = prop('lounge_chair', { x: 5.6, z: 7.0, yaw: -0.3, scale: [L.width / 1.052, L.height / 1.276, L.length / 1.65], sink: 0.005 });
  boxCollider(lounger, lounger.size.x / 2 + 0.05, lounger.size.z / 2 + 0.05);

  // 椰子树：以树干根部为锚点
  const wind = { value: 0 };
  const palms = [[9.6, 5.6, 0.95, 0.5], [9.3, -3.0, 0.9, 2.1], [-8.2, 4.8, 1.02, -0.8], [-7.4, -0.4, 0.9, 1.5], [3.6, -5.4, 0.95, -2.2], [-6.4, -5.6, 0.86, 0.9]];
  styleObject(gltfs.coconut_palm.scene);
  const palmHolders = [];
  for (const [x, z, s, yaw] of palms) {
    const holder = new THREE.Group();
    const p = gltfs.coconut_palm.scene.clone(true);
    p.scale.setScalar(s);
    p.position.set(-0.45 * s, 0, -0.39 * s);
    holder.add(p);
    holder.rotation.y = yaw;
    let lo = Infinity;
    for (const [dx, dz] of [[0, 0], [0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25]]) lo = Math.min(lo, terrain.at(x + dx, z + dz));
    holder.position.set(x, lo - 0.08, z);
    addPalmSway(p, wind);
    group.add(holder);
    palmHolders.push(holder);
    // 树干根部向外张开，且树干向一侧弯曲：按身体高度范围内的实际树干截面放置碰撞
    holder.updateMatrixWorld(true);
    const tv = new THREE.Vector3();
    for (const [h0, h1] of [[0, 0.45], [0.45, 0.95]]) {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      p.traverse((o) => {
        if (!o.isMesh) return;
        const pa = o.geometry.attributes.position;
        for (let i = 0; i < pa.count; i++) {
          tv.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld);
          const ly = (tv.y - holder.position.y) / s;
          if (ly < h0 || ly >= h1 || Math.hypot(tv.x - x, tv.z - z) > 0.9 * s) continue;
          x0 = Math.min(x0, tv.x); x1 = Math.max(x1, tv.x); z0 = Math.min(z0, tv.z); z1 = Math.max(z1, tv.z);
        }
      });
      if (x0 === Infinity) continue;
      colliders.push({ type: 'circle', x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.max(x1 - x0, z1 - z0) / 2 + 0.04, tag: 'palm' });
    }
  }

  // 灯塔灯光
  const lamp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: 0xffe0a0, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
  lamp.position.set(lighthouse.x, lighthouse.holder.position.y + 6.7, lighthouse.z);
  lamp.scale.set(2.4, 2.4, 1);
  group.add(lamp);

  // 物体与地面的接触阴影和草土过渡
  {
    const blobs = [];
    const box = (p, hx, hz, o = {}) => blobs.push({ x: p.x, z: p.z, yaw: p.yaw, hx, hz, ...o });
    const cl = (lx, lz, hx, hz, o) => { const w = cabinLocal(lx, 0, lz); blobs.push({ x: w.x, z: w.z, yaw: cabin.yaw, hx, hz, ...o }); };
    cl(-0.03 * K, -0.66 * K, 1.8 * K, 1.85 * K, { soft: 0.8, soil: 1 });
    cl(-0.18 * K, 1.6 * K, 1.4 * K, 0.5 * K, { soft: 0.6, soil: 0.8 });
    cl(0.16 * K, 2.4 * K, 0.5 * K, 0.3 * K, { soft: 0.35, k: 0.7 });
    box(lighthouse, 1.6, 1.6, { round: true, soft: 0.8, soil: 1 });
    box(campfire, 0.6, 0.6, { round: true, soft: 0.45, k: 0.8 });
    box(log, log.size.x / 2, log.size.z / 2, { soft: 0.35 });
    box(bench, bench.size.x / 2, bench.size.z / 2, { soft: 0.3, k: 0.7 });
    box(lounger, lounger.size.x / 2, lounger.size.z / 2, { soft: 0.35, k: 0.65 });
    for (const [x, z, s] of palms) blobs.push({ x, z, hx: 0.3 * s, round: true, soft: 0.7, soil: 1 });
    for (const q of pierPosts) blobs.push({ x: q.x, z: q.z, hx: q.radius, round: true, soft: 0.35 });
    blobs.push({ x: 0, z: pierZ, hx: 1.0, hz: 3.6, soft: 0.5, k: 0.8 });
    // 礁石脚下
    for (let z = -11; z < 11; z += 0.5) for (let x = -11; x < 11; x += 0.5) {
      const h = terrain.at(x, z);
      if (h < 0.1) continue;
      let hi = 0;
      for (const [dx, dz] of [[0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]]) hi = Math.max(hi, terrain.at(x + dx, z + dz) - h);
      if (hi > 0.25 && terrain.normalY(x, z, 0.12) > 0.8) blobs.push({ x, z, hx: 0.15, round: true, soft: 0.4, k: 0.45, soil: 0.5 });
    }
    buildGroundAO(blobs);
  }

  function onPier(x, z) { return x > pierRect.x0 && x < pierRect.x1 && z > pierRect.z0 && z < pierRect.z1; }

  // 石阶上用平滑坡道承载身体，避免每级台阶瞬间跳变
  const stairH = [];
  for (let z = -7.5; z <= 0.5; z += 0.1) {
    let s = 0, n = 0;
    for (let d = -0.3; d <= 0.31; d += 0.1) for (const x of [-0.6, -0.4, -0.2]) { s += terrain.at(x, z + d); n++; }
    stairH.push(s / n);
  }
  function ramp(z) { const f = THREE.MathUtils.clamp((z + 7.5) / 0.1, 0, stairH.length - 1.001), i = Math.floor(f); return stairH[i] + (stairH[i + 1] - stairH[i]) * (f - i); }

  function baseHeight(x, z) {
    const g = terrain.at(x, z);
    if (z < -0.4 && z > -6.8 && onPath(x, z)) {
      const w = THREE.MathUtils.smoothstep(-z, 0.4, 0.9) * (1 - THREE.MathUtils.smoothstep(-z, 6.2, 6.8));
      return g + (ramp(z) - g) * w;
    }
    if (onPier(x, z)) {
      return Math.max(g, deckAt(x, z));
    }
    return g;
  }

  // 多层可站立表面
  const surfaces = new SurfaceStack(baseHeight);
  const cbox = (b, tag, walk) => surfaces.addBox({ x: cabin.x, z: cabin.z, yaw: cabin.yaw, x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1, y: cabinY + b.y, tag, walk });
  cbox(PORCH.deck, 'porch', true);
  for (const s of PORCH.steps) cbox(s, 'steps', true);
  const standable = (obj, tag, o = {}) => {
    obj.userData.standable = tag;
    const f = new Heightfield(obj, { cell: 0.04, floor: -5, maxY: o.maxY ?? Infinity });
    return surfaces.addField(f, { tag, accept: o.accept, cap: o.cap });
  };
  standable(log.holder, 'log');
  // 长椅：座面可站，椅背不作为落脚点
  bench.holder.userData.standable = 'bench';
  surfaces.addBox({ x: bench.x, z: bench.z, yaw: bench.yaw, x0: -0.62, x1: 0.62, z0: -0.08, z1: 0.14, y: bench.holder.position.y + 0.35, tag: 'bench' });
  standable(lighthouse.holder, 'lighthouseBase', { maxY: lighthouse.holder.position.y + 2.1, accept: (x, z) => Math.hypot(x - lighthouse.x, z - lighthouse.z) > 1.0 });
  // 栈桥边缘可落脚；木桩顶面不作为落脚点
  surfaces.addField(pierField, { tag: 'pier', cap: deckY + 0.06, accept: (x, z, y) => !onPier(x, z) && y > deckY - 0.12 && y < deckY + 0.1 && Math.abs(x) < 1.6 });

  const _s = {};
  function getTerrainHeight(x, z) { return surfaces.sample(x, z, Infinity, _s).y; }
  const layerAt = (x, z) => surfaces.sample(x, z, Infinity, _s).layer;
  const cco = Math.cos(cabin.yaw), csi = Math.sin(cabin.yaw);
  const apron = (x, z) => {
    const dx = x - cabin.x, dz = z - cabin.z, lx = dx * cco - dz * csi, lz = dx * csi + dz * cco;
    return lx > -0.9 * K && lx < 1.2 * K && lz > 2.6 * K && lz < 3.4 * K;
  };
  const onStairs = (x, z) => { const L = layerAt(x, z); return L ? L.walk : apron(x, z); };

  function blocked(x, z, r = SCALE.child.radius, solidOnly = false) {
    for (const c of colliders) {
      if (solidOnly && c.standable) continue;
      if (c.type === 'circle') {
        if (Math.hypot(x - c.x, z - c.z) < c.r + r) return true;
      } else {
        const dx = x - c.x, dz = z - c.z, co = Math.cos(c.yaw), si = Math.sin(c.yaw);
        const lx = dx * co - dz * si - c.ox, lz = dx * si + dz * co - c.oz;
        const rr = c.low ? Math.min(r, 0.06) : r;
        const pad = c.pad || 0;
        if (Math.abs(lx) < c.hx + rr + pad && Math.abs(lz) < c.hz + rr + pad) return true;
      }
    }
    return false;
  }

  const solid = (x, z) => blocked(x, z, SCALE.child.radius, true);
  // 撞上木桩时沿桩面切向滑开，并偏向桥面中央绕过去
  function slideAround(fx, fz, x, z) {
    for (const q of pierPosts) {
      const R = q.radius + postPad + SCALE.child.radius + 0.002;
      if (Math.hypot(x - q.x, z - q.z) >= R) continue;
      const step = Math.hypot(x - fx, z - fz);
      let nx = fx - q.x, nz = fz - q.z;
      const nl = Math.hypot(nx, nz) || 1; nx /= nl; nz /= nl;
      let tx = -nz, tz = nx;
      const mx = x - fx, mz = z - fz;
      let along = tx * mx + tz * mz;
      // 正对木桩时朝桥中线一侧绕行
      if (Math.abs(along) < step * 0.3) along = -Math.sign(q.x) * tx;
      if (along < 0) { tx = -tx; tz = -tz; }
      let sx = fx + tx * step - q.x, sz = fz + tz * step - q.z;
      const sl = Math.hypot(sx, sz) || 1;
      const rr = Math.max(R, sl);
      return [q.x + sx / sl * rr, q.z + sz / sl * rr];
    }
    return null;
  }
  // 沙滩可行走范围止于冲滩浪最高处之上，栈桥桥面除外
  const SHORE_MIN = SCALE.sea + 0.14, SHORE_INLAND = 1.15;
  function dry(x, z, h = getTerrainHeight(x, z)) {
    if (onPier(x, z)) return h >= 0.03;
    const L = layerAt(x, z);
    if (L && L.tag === 'pier') return h >= 0.03;
    if (h < SHORE_MIN) return false;
    if (h < 0.4 && -beach.shore.at(x, z) < SHORE_INLAND) return false;
    return true;
  }
  // 身体周围若有高出脚底的礁石或陡坎，不让脚边贴进去
  function rockNear(x, z, h = terrain.at(x, z)) {
    if (onPier(x, z) || onPier(x, z + 0.3) || onPath(x, z) || onStairs(x, z) || layerAt(x, z)) return false;
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const px = x + Math.cos(a) * 0.14, pz = z + Math.sin(a) * 0.14;
      if (onPath(px, pz) || onStairs(px, pz)) continue;
      if (terrain.at(px, pz) - h > 0.13) return true;
    }
    return false;
  }
  const nav = buildNav(getTerrainHeight, (x, z) => blocked(x, z) || (layerAt(x, z) && !onStairs(x, z)) || rockNear(x, z), [0, 7.5], {
    free: (x, z) => onPier(x, z) || onPier(x, z + 0.3), stairs: onStairs, solid, dry,
  });
  const REACH = 0.85;
  // 身体半径内的最高表面，防止脚边穿进台阶或石块
  function footTop(x, z) {
    let h = getTerrainHeight(x, z);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      const v = getTerrainHeight(x + Math.cos(a) * 0.1, z + Math.sin(a) * 0.1);
      if (v > h) h = v;
    }
    return h;
  }
  function canWalk(fx, fz, x, z) {
    const h0 = getTerrainHeight(fx, fz), h1 = getTerrainHeight(x, z);
    if (!dry(x, z, h1) && (dry(fx, fz, h0) || h1 <= h0)) return false;
    if (solid(x, z)) return false;
    // 桥面上按精确碰撞判定，绕过木桩时不受粗网格限制
    if (onPier(x, z) && onPier(fx, fz) && Math.abs(h1 - h0) < 0.15) return true;
    const stairs = onStairs(x, z) || onStairs(fx, fz);
    const path = onPath(x, z) || onPath(fx, fz) || stairs;
    const dh = h1 - h0;
    const stepUp = stairs ? 0.26 : path ? 0.55 : SCALE.step + 0.06;
    if (dh > stepUp) return false;
    const L1 = layerAt(x, z), L0 = layerAt(fx, fz);
    // 道具表面只能跳上去
    if (L1 && !L1.walk && (!L0 || L0 !== L1) && dh > 0.05) return false;
    if (blocked(x, z) && !(L0 && L1 === L0) && !(L0 && !L1) && !blocked(fx, fz)) return false;
    if (nav.at(x, z)) return dh > -(path ? 0.55 : 0.3) || ((!!L0 || !nav.at(fx, fz) || nav.climber) && dh > -2.5);
    // 站在攀上的高处：可以在顶面走动，也可以走下去
    const fromNav = nav.at(fx, fz);
    const free = !fromNav || !!L0 || blocked(fx, fz) || nav.climber;
    if (!nav.canStand(x, z)) {
      // 陡峭边缘：允许向下迈过，落到下方可站立处
      if (!free) return false;
      if (!nav.canStand(fx, fz) && nav.nearStand(x, z) && dh < 0.1) return true;
      if (dh > 0.04 || dh < -2.5) return false;
      const dx = x - fx, dz = z - fz, l = Math.hypot(dx, dz) || 1;
      for (const t of [0.1, 0.2, 0.3, 0.4, 0.5]) {
        const ax = x + dx / l * t, az = z + dz / l * t;
        if (solid(ax, az)) return false;
        if (nav.canStand(ax, az)) { const ah = getTerrainHeight(ax, az); return dry(ax, az, ah) && ah <= h0 + 0.2 && ah > h0 - 2.5; }
      }
      return false;
    }
    if (!free && !stairs) return false;
    return dh > -2.5;
  }
  // 空中移动：可越过不高于脚底 +0.15 的障碍，并落在合理的高处
  function canAir(fx, fz, x, z, y, takeoff) {
    if (solid(x, z)) return false;
    const h1 = getTerrainHeight(x, z);
    if (onPier(x, z) && onPier(fx, fz) && h1 <= y + 0.15) return true;
    if (!dry(x, z, h1)) return false;
    if (!nav.at(x, z) && !nav.canStand(x, z)) {
      // 空中可以掠过狭窄的陡边
      if (h1 > y + 0.05 || h1 < takeoff - 2.5 || blocked(x, z)) return false;
      return nav.nearStand(x, z);
    }
    if (h1 > y + 0.15) return false;
    if (h1 > takeoff + REACH) return false;
    // 道具碰撞盒边缘：身体不能擦进道具
    if (blocked(x, z) && footTop(x, z) > y + 0.15) return false;
    if (h1 < takeoff - (nav.climber ? 2.5 : 1.6)) return false;
    // 道具碰撞盒内部若没有可站立的面，不允许穿进去
    if (blocked(x, z, 0) && !layerAt(x, z) && !blocked(fx, fz, 0)) return false;
    return true;
  }

  const inLighthouse = (p) => { const ly = p.y - lighthouse.holder.position.y; return ly > -1 && ly < 8.3 && Math.hypot(p.x - lighthouse.x, p.z - lighthouse.z) < (ly < 2 ? 1.9 : ly > 5.4 && ly < 6.6 ? 1.9 : 1.2); };
  const inCabin = (p) => {
    const cy = p.y - cabin.holder.position.y;
    if (cy <= -1 || cy >= 4.8 * K) return false;
    const dx = p.x - cabin.x, dz = p.z - cabin.z, co = Math.cos(cabin.yaw), si = Math.sin(cabin.yaw);
    const lx = (dx * co - dz * si) / K, lz = (dx * si + dz * co) / K, roof = cy / K > 2.2;
    return Math.abs(lx) < (roof ? 2.2 : 1.95) && lz > (roof ? -2.9 : -2.55) && lz < (roof ? 2.45 : 1.25);
  };
  // 椰子树干的实际弯曲中心线（模型局部坐标，每 0.5m 一档：x, z, 半径）
  const TRUNK = [[0.02, 0, 0.42], [0.01, -0.11, 0.33], [-0.02, -0.33, 0.27], [-0.07, -0.48, 0.24], [-0.13, -0.6, 0.22], [-0.19, -0.62, 0.2], [-0.26, -0.58, 0.19], [-0.4, -0.5, 0.3], [-0.3, -0.5, 0.4], [-0.2, -0.46, 0.4]];
  const trunks = palms.map(([x, z, s, yaw], i) => ({ x, z, s, y: palmHolders[i].position.y, c: Math.cos(yaw), n: Math.sin(yaw) }));
  // 到树干表面的距离（负值在树干内）
  function trunkGap(p, t) {
    const ly = (p.y - t.y) / t.s;
    if (ly < -1 || ly > 7.2) return Infinity;
    const f = THREE.MathUtils.clamp(ly / 0.5 - 0.25, 0, TRUNK.length - 1.001), k = Math.floor(f), u = f - k;
    const a = TRUNK[k], b = TRUNK[k + 1];
    const lx = (a[0] + (b[0] - a[0]) * u) * t.s, lz = (a[1] + (b[1] - a[1]) * u) * t.s;
    const cx = t.x + lx * t.c + lz * t.n, cz = t.z - lx * t.n + lz * t.c;
    const d = Math.hypot(p.x - cx, p.z - cz);
    const r = (a[2] + (b[2] - a[2]) * u) * t.s + 0.12;
    if (ly > 4.0 && ly < 6.6) return d - 1.6 * t.s;
    return d - r;
  }
  // from：视线起点；起点本身所在的遮挡体不计入
  function occludes(p, from) {
    if (p.y < terrain.at(p.x, p.z) + 0.2) return true;
    if (inLighthouse(p) && !(from && inLighthouse(from))) return true;
    if (inCabin(p) && !(from && inCabin(from))) return true;
    for (const t of trunks) {
      if (Math.abs(p.x - t.x) > 3 || Math.abs(p.z - t.z) > 3) continue;
      const gap = trunkGap(p, t);
      if (gap >= 0) continue;
      // 起点贴着树干时，只允许镜头朝远离树干的方向退出
      if (from) { const g0 = trunkGap(from, t); if (g0 < 0 && gap >= g0 - 0.01) continue; }
      return true;
    }
    return false;
  }

  // 沙滩：低处平缓沙地，排除栈桥与石径
  function isSand(x, z) {
    if (onPier(x, z) || onPath(x, z)) return false;
    const h = terrain.at(x, z);
    return h > 0.02 && h < 0.42 && z > 3.5;
  }

  // 朝海方向：找最近的水域
  function seaDirection(x, z) {
    if (onPier(x, z) && z > pierZ) return new THREE.Vector3(0, 0, 1);
    if (terrain.at(x, z) > 1.0) return null; // 悬崖上不能打水漂
    let best = null, bd = 99;
    for (let i = 0; i < 32; i++) {
      const a = i / 32 * Math.PI * 2, dx = Math.sin(a), dz = Math.cos(a);
      for (let d = 0.3; d < 3.0; d += 0.15) {
        if (terrain.at(x + dx * d, z + dz * d) < -0.02) {
          if (d < bd && terrain.at(x + dx * (d + 4), z + dz * (d + 4)) < -0.02) { bd = d; best = new THREE.Vector3(dx, 0, dz); }
          break;
        }
      }
    }
    return best;
  }

  const gallery = createLighthouseGallery(lighthouse, group, (x, z) => getTerrainHeight(x, z), (x, z) => !!nav.at(x, z));

  function update(t) {
    wind.value = t;
    fire.update(t);
    lamp.material.opacity = 0.4 + Math.sin(t * 1.5) * 0.1;
  }

  // 跳上高处后，在回到平地前允许在相邻的高台面之间走动
  function onLanded(x, z, takeoff) {
    if (!nav.at(x, z) || getTerrainHeight(x, z) > takeoff + 0.15) {
      if (!nav.climber) nav.climbBase = takeoff;
      nav.climber = true;
    }
  }
  function onGround(x, z) {
    if (!nav.climber || !nav.at(x, z)) return;
    if (getTerrainHeight(x, z) < nav.climbBase + 0.12) { nav.climber = false; return; }
    // 周围都是平地时恢复普通行走
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; if (!nav.at(x + Math.cos(a) * 0.6, z + Math.sin(a) * 0.6)) return; }
    nav.climber = false;
  }
  const surfaceAt = (x, z) => (onPier(x, z) || layerAt(x, z) ? getTerrainHeight(x, z) : terrain.at(x, z));
  return { group, base, terrain, beach, props, palms, palmHolders, isSand, pier, pierRect, pierPosts, deckY, cabinDoor, cabinLocal, campfire, log, bench, lounger, occludes, getTerrainHeight, baseHeight, surfaceAt, canWalk, canAir, onLanded, onGround, slideAround, dry, nav, colliders, surfaces, layerAt, solid, gallery, wind, fire, onPier, seaDirection, update };
}
