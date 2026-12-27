import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { loadModel, styleObject } from './assets.js';
import { Heightfield } from './heightfield.js';
import { buildNav, onPath } from './navgrid.js';
import { createBeach } from './sand.js';

const NAMES = ['island_base', 'coconut_palm', 'wooden_cabin', 'wooden_pier', 'lighthouse', 'bench', 'campfire', 'campfire_log', 'lounge_chair'];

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
    o.material.onBeforeCompile = (sh) => {
      sh.uniforms.uWind = uniform;
      sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.12;
        transformed.x += sin(uWind*1.1 + ph) * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(4.2, 6.5, position.y);
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7) * .025 * leaf;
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
  const boxCollider = (p, hx, hz, ox = 0, oz = 0) => colliders.push({ type: 'box', x: p.x, z: p.z, yaw: p.yaw, hx, hz, ox, oz });

  // 木栈桥
  const pierInner = styleObject(gltfs.wooden_pier.scene);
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

  const lighthouse = prop('lighthouse', { x: -2.0, z: -8.0, yaw: 0.25, sink: 0.25, foot: 0.6 });
  colliders.push({ type: 'circle', x: -2.0, z: -8.0, r: 1.9 });

  const cabin = prop('wooden_cabin', { x: 6.0, z: 1.0, yaw: -0.38, scale: SCALE.cabin.exteriorScale, sink: 0.08, foot: 0.75 });
  // 抬高木屋，让门廊露出草坡，并用石基补齐低处缝隙
  cabin.holder.position.y += 0.32;
  cabin.holder.updateMatrixWorld(true);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.8, 3.6), new THREE.MeshStandardMaterial({ color: 0x7d776c, roughness: 1 }));
  plinth.position.set(-0.05, -0.2, -0.55);
  plinth.receiveShadow = true;
  cabin.holder.add(plinth);
  boxCollider(cabin, 1.8, 2.35, 0, -0.05);
  const cabinDoor = new THREE.Vector3(0.15, 0, 2.95).applyMatrix4(cabin.holder.matrixWorld);
  cabinDoor.y = terrain.at(cabinDoor.x, cabinDoor.z);

  const campfire = prop('campfire', { x: -4.4, z: 7.2, scale: 0.74, sink: 0.02, foot: 0.7 });
  colliders.push({ type: 'circle', x: campfire.x, z: campfire.z, r: 0.7 });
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
  const fire = createFire();
  fire.group.position.copy(campfire.holder.position);
  group.add(fire.group);

  // 篝火原木：面向篝火
  const logX = -5.9, logZ = 6.2;
  const logYaw = Math.atan2(campfire.x - logX, campfire.z - logZ);
  const log = prop('campfire_log', { x: logX, z: logZ, yaw: logYaw, scale: [0.76, 0.66, 0.66], sink: 0.01 });
  boxCollider(log, log.size.x / 2, log.size.z / 2);

  const bench = prop('bench', { x: 2.6, z: 7.4, yaw: -0.15, scale: [SCALE.bench.width / 2.0, SCALE.bench.height / 1.206, SCALE.bench.depth / 0.948], sink: 0.005 });
  boxCollider(bench, bench.size.x / 2, bench.size.z / 2);
  const L = SCALE.lounger;
  const lounger = prop('lounge_chair', { x: 5.6, z: 7.0, yaw: -0.3, scale: [L.width / 1.052, L.height / 1.276, L.length / 1.65], sink: 0.005 });
  boxCollider(lounger, lounger.size.x / 2, lounger.size.z / 2);

  // 椰子树：以树干根部为锚点
  const wind = { value: 0 };
  const palms = [[8.6, 4.6, 1.0, 0.5], [8.6, -1.8, 0.92, 2.1], [-8.2, 4.8, 1.02, -0.8], [-7.4, -0.4, 0.9, 1.5], [3.6, -5.4, 0.95, -2.2], [-6.4, -5.6, 0.86, 0.9]];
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
    colliders.push({ type: 'circle', x, z, r: 0.3 * s });
  }

  // 灯塔灯光
  const lamp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: 0xffe0a0, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
  lamp.position.set(lighthouse.x, lighthouse.holder.position.y + 6.7, lighthouse.z);
  lamp.scale.set(2.4, 2.4, 1);
  group.add(lamp);

  function onPier(x, z) { return x > pierRect.x0 && x < pierRect.x1 && z > pierRect.z0 && z < pierRect.z1; }

  // 石阶上用平滑坡道承载身体，避免每级台阶瞬间跳变
  const stairH = [];
  for (let z = -7.5; z <= 0.5; z += 0.1) {
    let s = 0, n = 0;
    for (let d = -0.3; d <= 0.31; d += 0.1) for (const x of [-0.6, -0.4, -0.2]) { s += terrain.at(x, z + d); n++; }
    stairH.push(s / n);
  }
  function ramp(z) { const f = THREE.MathUtils.clamp((z + 7.5) / 0.1, 0, stairH.length - 1.001), i = Math.floor(f); return stairH[i] + (stairH[i + 1] - stairH[i]) * (f - i); }

  function getTerrainHeight(x, z) {
    const g = terrain.at(x, z);
    if (z < -0.4 && z > -6.8 && onPath(x, z)) {
      const w = THREE.MathUtils.smoothstep(-z, 0.4, 0.9) * (1 - THREE.MathUtils.smoothstep(-z, 6.2, 6.8));
      return g + (ramp(z) - g) * w;
    }
    if (onPier(x, z)) {
      const d = pierField.at(x, z);
      return Math.max(g, d > deckY - 0.2 ? Math.min(d, deckY + 0.05) : deckY);
    }
    return g;
  }

  function blocked(x, z, r = SCALE.child.radius) {
    for (const c of colliders) {
      if (c.type === 'circle') {
        if (Math.hypot(x - c.x, z - c.z) < c.r + r) return true;
      } else {
        const dx = x - c.x, dz = z - c.z, co = Math.cos(c.yaw), si = Math.sin(c.yaw);
        const lx = dx * co - dz * si - c.ox, lz = dx * si + dz * co - c.oz;
        if (Math.abs(lx) < c.hx + r && Math.abs(lz) < c.hz + r) return true;
      }
    }
    return false;
  }

  const nav = buildNav(getTerrainHeight, (x, z) => blocked(x, z), [0, 7.5], { free: (x, z) => onPier(x, z) || onPier(x, z + 0.3) });
  function canWalk(fx, fz, x, z) {
    const h0 = getTerrainHeight(fx, fz), h1 = getTerrainHeight(x, z);
    if (h1 < 0.03) return false;
    const path = onPath(x, z) || onPath(fx, fz);
    if (Math.abs(h1 - h0) > (path ? 0.55 : SCALE.step + 0.06)) return false;
    if (!nav.at(x, z)) return false;
    return !blocked(x, z);
  }

  const inLighthouse = (p) => { const ly = p.y - lighthouse.holder.position.y; return ly > -1 && ly < 8.3 && Math.hypot(p.x - lighthouse.x, p.z - lighthouse.z) < (ly < 2 ? 2.0 : 1.4); };
  const inCabin = (p) => {
    const cy = p.y - cabin.holder.position.y;
    if (cy <= -1 || cy >= 4.8) return false;
    const dx = p.x - cabin.x, dz = p.z - cabin.z, co = Math.cos(cabin.yaw), si = Math.sin(cabin.yaw);
    const lx = dx * co - dz * si, lz = dx * si + dz * co, roof = cy > 2.4;
    return Math.abs(lx) < (roof ? 2.25 : 2.0) && lz > (roof ? -2.95 : -2.6) && lz < (roof ? 2.5 : 2.3);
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
      for (let d = 0.3; d < 2.2; d += 0.15) {
        if (terrain.at(x + dx * d, z + dz * d) < -0.02) {
          if (d < bd && terrain.at(x + dx * (d + 4), z + dz * (d + 4)) < -0.02) { bd = d; best = new THREE.Vector3(dx, 0, dz); }
          break;
        }
      }
    }
    return best;
  }

  function update(t) {
    wind.value = t;
    fire.update(t);
    lamp.material.opacity = 0.4 + Math.sin(t * 1.5) * 0.1;
  }

  return { group, terrain, beach, props, palms, isSand, pier, pierRect, deckY, cabinDoor, campfire, log, bench, lounger, occludes, getTerrainHeight, surfaceAt: (x, z) => (onPier(x, z) ? getTerrainHeight(x, z) : terrain.at(x, z)), canWalk, nav, colliders, fire, onPier, seaDirection, update };
}
