import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { loadModel, styleObject } from './assets.js';
import { preloadWorldBark } from './natureKit.js';
import { Heightfield, SurfaceStack, CombinedField } from './heightfield.js';
import { createExpansionTerrain, buildExpansionMesh } from './expansionTerrain.js';
import { WORLD_BOUNDS, GROTTO, lakeD, onDock, DOCK } from './expansionLayout.js';
import { bakeColors } from './foliage.js';
import { despikeBase } from './despike.js';
import { createExpansion } from './expansion.js';
import { K, PORCH, CABIN_DOOR_X } from './cabinLayout.js';
import { createLighthouseGallery } from './lighthouseGallery.js';
import { buildNav, onPath } from './navgrid.js';
import { createBeach } from './sand.js';
import { buildGroundAO } from './shore.js';
import { paintObject, paintShader, paintMaterial } from './painterly.js';
import { canyonTextures } from './gouache.js';
import { dressPier } from './pier.js';
import { createCampfire } from './campfire.js';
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

const PALM_SWAY = `
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.16;
        float gust = sin(uWind*1.1 + ph) * .7 + sin(uWind*2.3 + ph*1.7) * .3;
        transformed.x += gust * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(3.8, 6.2, position.y) * smoothstep(.3, 1.8, length(position.xz - vec2(.45, .39)));
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7 + ph) * .07 * leaf;
        transformed.x += sin(uWind*2.1 + position.z*2.4 + ph) * .05 * leaf;
`;
function addPalmSway(palm, uniform) {
  palm.traverse((o) => {
    if (!o.isMesh) return;
    o.material = o.material.clone();
    o.material.userData = {};
    paintMaterial(o.material, 'palm');
    o.castShadow = true; o.receiveShadow = true;
    o.material.customProgramCacheKey = () => 'palm-v30b';
    o.material.onBeforeCompile = (sh) => {
      paintShader(sh, 'palm');
      sh.uniforms.uWind = uniform;
      sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + PALM_SWAY);
    };
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: o.material.alphaTest > 0 ? o.material.map : null, alphaTest: o.material.alphaTest, side: o.material.side });
    dm.onBeforeCompile = (sh) => { sh.uniforms.uWind = uniform; sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + PALM_SWAY); };
    dm.customProgramCacheKey = () => 'palm-depth-v9';
    o.customDepthMaterial = dm;
  });
}

export async function createIsland(scene) {
  const [gltfPairs] = await Promise.all([
    Promise.all(NAMES.map(async (n) => [n, await loadModel(n)])),
    preloadWorldBark(),
  ]);
  const gltfs = Object.fromEntries(gltfPairs);
  const group = new THREE.Group();
  group.name = 'island';
  scene.add(group);

  const base = styleObject(gltfs.island_base.scene);
  group.add(base);
  const bushSpots = despikeBase(base, new Heightfield(base, { cell: 0.08 }), bakeColors(base));
  const coreTerrain = new Heightfield(base, { cell: 0.08 });
  const ext = createExpansionTerrain(coreTerrain);
  const terrain = new CombinedField(coreTerrain, ext);
  const beach = createBeach(group, base, terrain, coreTerrain);
  const colorAt = bakeColors(base);
  group.add(buildExpansionMesh(ext, coreTerrain, colorAt));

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
      const h = coreTerrain.at(x + lx * c + lz * s, z - lx * s + lz * c);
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
  const deckY = coreTerrain.at(0, pierZ - 3.8) + 0.1;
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
  colliders.push(...pierSideColliders(pier, pierRect, deckY, (x, z) => coreTerrain.at(x, z)));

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
  cabin.holder.position.y = coreTerrain.at(foot.x, foot.z) - 0.1;
  cabin.holder.updateMatrixWorld(true);
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 256;
  const sg = sc.getContext('2d'); sg.fillStyle = '#6f645c'; sg.fillRect(0, 0, 512, 256);
  let ps = 409;
  const pr = () => ((ps = (ps * 16807) % 2147483647) / 2147483647);
  // 不规则干垒毛石墙面，带缝隙阴影、冷暖石色与苔痕
  const rowH = [52, 62, 56, 60, 44];
  let ry = 0;
  for (let r = 0; r < rowH.length; r++) {
    const h = rowH[r];
    let rx = -Math.floor(pr() * 32);
    while (rx < 512) {
      const w = 44 + Math.floor(pr() * 48);
      const tone = 148 + Math.floor(pr() * 54), warm = Math.floor((pr() - 0.35) * 26);
      const cr = Math.min(235, tone + warm), cg = Math.min(225, tone - 8 + warm * 0.4), cb = Math.min(215, tone - 24 - warm * 0.3);
      sg.fillStyle = `rgb(${cr|0},${cg|0},${cb|0})`;
      sg.beginPath();
      const pad = 3.5;
      const pts = [
        [rx + pad + pr() * 5, ry + pad + pr() * 4],
        [rx + w * 0.5, ry + pad + (pr() - 0.5) * 4],
        [rx + w - pad - pr() * 5, ry + pad + pr() * 5],
        [rx + w - pad + (pr() - 0.5) * 3, ry + h * 0.52],
        [rx + w - pad - pr() * 6, ry + h - pad - pr() * 4],
        [rx + w * 0.48, ry + h - pad + (pr() - 0.5) * 3],
        [rx + pad + pr() * 5, ry + h - pad - pr() * 5],
        [rx + pad + (pr() - 0.5) * 3, ry + h * 0.48],
      ];
      sg.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) sg.lineTo(pts[i][0], pts[i][1]);
      sg.closePath(); sg.fill();
      sg.strokeStyle = 'rgba(48,42,54,0.45)'; sg.lineWidth = 2.5; sg.stroke();
      // 石面顶部受光亮边
      sg.fillStyle = 'rgba(255,244,218,0.18)';
      sg.fillRect(rx + pad + 6, ry + pad + 3, Math.max(8, w - pad * 2 - 12), 5);
      // 缝隙零星苔藓
      if (pr() < 0.35) {
        sg.fillStyle = 'rgba(92,122,52,0.45)';
        sg.beginPath(); sg.ellipse(rx + w * (0.2 + pr() * 0.6), ry + h - 4, 8 + pr() * 12, 4 + pr() * 3, 0, 0, 7); sg.fill();
      }
      rx += w;
    }
    ry += h;
  }
  const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; st.wrapS = st.wrapT = THREE.RepeatWrapping; st.repeat.set(3, 1.15);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.5 * K, 1.4, 3.62 * K), new THREE.MeshStandardMaterial({ map: st, bumpMap: canyonTextures().bump, bumpScale: 0.08, roughness: 1 }));
  plinth.position.set(-0.03 * K, -0.66, -0.66 * K);
  plinth.scale.set(0.97, 1, 0.97);
  paintMaterial(plinth.material, 'stone');
  plinth.material.onBeforeCompile = (sh) => {
    paintShader(sh, 'stone');
    sh.fragmentShader = sh.fragmentShader.replace('diffuseColor.rgb = c;', 'c *= mix(vec3(.62, .66, .52), vec3(.9, .88, .84), smoothstep(-.3, .1, vPaintW.y - ' + cabin.holder.position.y.toFixed(3) + '));\ndiffuseColor.rgb = c;');
  };
  plinth.material.customProgramCacheKey = () => 'plinth-v30';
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
  const fire = createCampfire();
  fire.group.position.copy(campfire.holder.position);
  group.add(fire.group);

  // 篝火原木：面向篝火
  const logX = -5.9, logZ = 6.2;
  const logYaw = Math.atan2(campfire.x - logX, campfire.z - logZ);
  const log = prop('campfire_log', { x: logX, z: logZ, yaw: logYaw, scale: [0.76, 0.66, 0.66], sink: 0.01 });
  boxCollider(log, log.size.x / 2 + 0.03, log.size.z / 2 + 0.03, 0, 0, { standable: true });

  const bench = prop('bench', { x: 2.6, z: 7.4, yaw: -0.15, scale: [SCALE.bench.width / 2.0, SCALE.bench.height / 1.206, SCALE.bench.depth / 0.948], sink: 0.005 });
  boxCollider(bench, bench.size.x / 2 + 0.04, bench.size.z / 2 + 0.04, 0, 0, { standable: true });
  boxCollider(bench, bench.size.x / 2, 0.035, 0, -bench.size.z / 2 + 0.045, { low: true }); // 椅背
  const L = SCALE.lounger;
  const lounger = prop('lounge_chair', { x: 5.6, z: 7.0, yaw: -0.3, scale: [L.width / 1.052, L.height / 1.276, L.length / 1.65], sink: 0.005 });
  boxCollider(lounger, lounger.size.x / 2 + 0.05, lounger.size.z / 2 + 0.05);
  // 沙滩椅另一侧的小边桌，避开上下椅的一侧
  const sideTable = (() => {
    const lx = -0.78, lz = -0.12, c = Math.cos(lounger.yaw), s = Math.sin(lounger.yaw);
    const x = lounger.x + lx * c + lz * s, z = lounger.z - lx * s + lz * c;
    let y = Infinity;
    for (const [dx, dz] of [[0, 0], [0.18, 0.14], [-0.18, 0.14], [0.18, -0.14], [-0.18, -0.14]]) y = Math.min(y, coreTerrain.at(x + dx, z + dz));
    colliders.push({ type: 'circle', x, z, r: 0.24, tag: 'sideTable' });
    return { x, y, z };
  })();

  // 椰子树：以树干根部为锚点
  const wind = { value: 0 };
  const palms = [[9.6, 5.6, 0.95, 0.5], [9.3, -3.0, 0.9, 2.1], [-8.2, 4.8, 1.02, -0.8], [-7.4, -0.4, 0.9, 1.5], [4.2, -7.2, 0.9, -2.4], [-6.4, -5.6, 0.86, 0.9]];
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
    for (const [dx, dz] of [[0, 0], [0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25]]) lo = Math.min(lo, coreTerrain.at(x + dx, z + dz));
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
    blobs.push({ x: sideTable.x, z: sideTable.z, hx: 0.2, round: true, soft: 0.25, k: 0.6 });
    for (const [x, z, s] of palms) blobs.push({ x, z, hx: 0.3 * s, round: true, soft: 0.7, soil: 1 });
    for (const q of pierPosts) blobs.push({ x: q.x, z: q.z, hx: q.radius, round: true, soft: 0.35 });
    blobs.push({ x: 0, z: pierZ, hx: 1.0, hz: 3.6, soft: 0.5, k: 0.8 });
    // 礁石脚下
    for (let z = -11; z < 11; z += 0.5) for (let x = -11; x < 11; x += 0.5) {
      const h = coreTerrain.at(x, z);
      if (h < 0.1) continue;
      let hi = 0;
      for (const [dx, dz] of [[0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]]) hi = Math.max(hi, coreTerrain.at(x + dx, z + dz) - h);
      if (hi > 0.25 && coreTerrain.normalY(x, z, 0.12) > 0.8) blobs.push({ x, z, hx: 0.15, round: true, soft: 0.4, k: 0.45, soil: 0.5 });
    }
    buildGroundAO(blobs);
  }

  function onPier(x, z) { return x > pierRect.x0 && x < pierRect.x1 && z > pierRect.z0 && z < pierRect.z1; }

  // 石阶上用平滑坡道承载身体，避免每级台阶瞬间跳变
  const stairH = [];
  for (let z = -7.5; z <= 0.5; z += 0.1) {
    let s = 0, n = 0;
    for (let d = -0.3; d <= 0.31; d += 0.1) for (const x of [-0.6, -0.4, -0.2]) { s += coreTerrain.at(x, z + d); n++; }
    stairH.push(s / n);
  }
  function ramp(z) { const f = THREE.MathUtils.clamp((z + 7.5) / 0.1, 0, stairH.length - 1.001), i = Math.floor(f); return stairH[i] + (stairH[i + 1] - stairH[i]) * (f - i); }

  function baseHeight(x, z) {
    const g = terrain.at(x, z);
    if (onDock(x, z)) return Math.max(g, DOCK.y);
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
  surfaces.addBox({ x: bench.x, z: bench.z, yaw: bench.yaw, x0: -bench.size.x * 0.47, x1: bench.size.x * 0.47, z0: -bench.size.z * 0.28, z1: bench.size.z * 0.48, y: bench.holder.position.y + 0.41, tag: 'bench' });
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

  const hash = new Map(), HC = 4;
  let hashed = 0;
  function near(x, z) {
    if (hashed !== colliders.length) {
      hash.clear();
      for (const c of colliders) {
        const e = (c.type === 'circle' ? c.r : Math.hypot(Math.abs(c.ox) + c.hx, Math.abs(c.oz) + c.hz) + (c.pad || 0)) + 0.6;
        for (let i = Math.floor((c.x - e) / HC); i <= Math.floor((c.x + e) / HC); i++) for (let j = Math.floor((c.z - e) / HC); j <= Math.floor((c.z + e) / HC); j++) {
          const k = i * 1000 + j; let a = hash.get(k); if (!a) hash.set(k, (a = [])); a.push(c);
        }
      }
      hashed = colliders.length;
    }
    return hash.get(Math.floor(x / HC) * 1000 + Math.floor(z / HC));
  }
  function blocked(x, z, r = SCALE.child.radius, solidOnly = false) {
    const list = r <= 0.6 ? near(x, z) : colliders;
    if (!list) return false;
    for (const c of list) {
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
  // 泻湖深水不可行走，岸边浅滩可以踩水
  function inLagoon(x, z, h) {
    if (h > GROTTO.water + 0.05) return false;
    const [u, v] = GROTTO.l(x, z);
    return lakeD(u, v) < 2 && h < GROTTO.water - 0.06;
  }
  // 水深与水面查询：支持外海与山洞大湖（木栈桥/木栈道/道具顶面除外）
  function waterAt(x, z) {
    if (onPier(x, z) || onDock(x, z)) return { inWater: false, waterY: SCALE.sea, depth: 0, isLake: false };
    const L = layerAt(x, z);
    if (L) return { inWater: false, waterY: SCALE.sea, depth: 0, isLake: false };
    const h = terrain.at(x, z);
    const [u, v] = GROTTO.l(x, z);
    if (lakeD(u, v) < 2.8 && h < GROTTO.water) {
      return { inWater: true, waterY: GROTTO.water, depth: GROTTO.water - h, isLake: true };
    }
    if (h < SCALE.sea) {
      const sd = Math.max(0, (terrain.isNew(x, z) ? beach.shore : beach.coreShore).at(x, z));
      // 缓坡海床：离岸 0~4.5m 从脚踝平滑过渡到齐腰淌水，再进入深水游泳
      const raw = SCALE.sea - h;
      // 宽阔平缓的近岸浅水区：离岸 0~14.5m 保持直立淌水（脚踝0.10m→小腿0.24m→膝盖0.40m→大腿0.64m→齐腰0.94m），确保玩家可连续直立淌水 6~8 秒再自然过渡到深水游泳
      const shelf = sd < 14.5 ? (0.06 + Math.pow(sd / 14.5, 1.25) * 0.90) : (0.96 + (sd - 14.5) * 0.20);
      const depth = Math.min(raw, shelf);
      return { inWater: true, waterY: SCALE.sea, depth, isLake: false };
    }
    return { inWater: false, waterY: SCALE.sea, depth: 0, isLake: false };
  }
  // 允许自由淌水进入外海与大湖；外海在远离小岛 58m 处设柔和水流边界
  const OUTER_SWIM_R = 60;
  function inOuterBounds(x, z) {
    return Math.hypot(x - 10, z + 18) < OUTER_SWIM_R;
  }
  function dry(x, z, h = getTerrainHeight(x, z)) {
    if (onPier(x, z)) return h >= 0.03;
    if (onDock(x, z)) return true;
    const L = layerAt(x, z);
    if (L && L.tag === 'pier') return h >= 0.03;
    return inOuterBounds(x, z);
  }
  // 身体周围若有高出脚底的礁石或陡坎，不让脚边贴进去
  function rockNear(x, z, h = terrain.at(x, z)) {
    if (onDock(x, z, 0.25) && Math.abs(getTerrainHeight(x, z) - DOCK.y) < 0.2) return false;
    if (onPier(x, z) || onPier(x, z + 0.3) || onPath(x, z) || onStairs(x, z) || layerAt(x, z)) return false;
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const px = x + Math.cos(a) * 0.14, pz = z + Math.sin(a) * 0.14;
      if (onPath(px, pz) || onStairs(px, pz)) continue;
      if (terrain.at(px, pz) - h > 0.13) return true;
    }
    return false;
  }
  const expansion = createExpansion({ group, terrain, colliders, wind });
  // 泻湖岩块的实体高度场：身体胶囊不能穿进这些装饰岩石
  const rockField = new Heightfield(expansion.grotto.rockMesh, { cell: 0.1, floor: -5, maxY: GROTTO.water + 3.2, bounds: WORLD_BOUNDS });
  const rockTop = (x, z) => rockField.at(x, z);

  // 可攀爬树木注册表：山顶世界树（含可站立枝干）、核心岛椰子树、湖畔乔木
  const climbTrees = [];
  const wt = expansion.meadow.worldTree;
  if (wt) {
    // 选观景主枝远离树干的开阔外段作为站立落脚点（距树干中心约 3.1m，双脚稳稳站在枝干正上方）
    const bestBr = wt.branches.find(b => b.exposed && Math.hypot(b.bx - wt.x, b.bz - wt.z) > 3.0) || wt.branches[1] || wt.branches[0];
    const px = bestBr ? (bestBr.ax * 0.38 + bestBr.bx * 0.62) : wt.x + 2.6;
    const py = bestBr ? (bestBr.ay * 0.38 + bestBr.by * 0.62) : wt.y + 4.10;
    const pz = bestBr ? (bestBr.az * 0.38 + bestBr.bz * 0.62) : wt.z + 1.8;
    climbTrees.push({
      kind: 'worldTree', x: wt.x, y: wt.y, z: wt.z, r: wt.trunkR, rTop: wt.trunkR * 0.64, topY: py - 0.15,
      branches: wt.branches,
      perch: { x: px, y: py, z: pz },
    });
  }
  for (const h of palmHolders) {
    const px = h.position.x, pz = h.position.z, py = terrain.at(px, pz);
    climbTrees.push({
      kind: 'palm', x: px, y: py, z: pz, r: 0.28, topY: py + 4.8,
      branches: [{ ax: px - 0.35, ay: py + 4.85, az: pz, bx: px + 0.35, by: py + 4.85, bz: pz, r: 0.72 }],
      perch: { x: px, y: py + 4.85, z: pz },
    });
  }
  if (expansion.grotto?.layout?.ctrees) {
    for (const ct of expansion.grotto.layout.ctrees) {
      const [wx, wz] = GROTTO.w(ct[0], ct[2]);
      const wy = ct[1], sc = ct[3];
      climbTrees.push({
        kind: 'lakeTree', x: wx, y: wy, z: wz, r: 0.24 * sc + 0.08, topY: wy + 3.2 * sc,
        branches: [{ ax: wx - 0.4 * sc, ay: wy + 3.25 * sc, az: wz, bx: wx + 0.4 * sc, by: wy + 3.25 * sc, bz: wz, r: 0.85 * sc }],
        perch: { x: wx, y: wy + 3.25 * sc, z: wz },
      });
    }
  }

  // 查询角色脚下是否踩在可站立树枝/树冠平台上
  function branchSurfaceAt(x, y, z) {
    let best = null;
    for (const t of climbTrees) {
      if (Math.abs(x - t.x) > 8.5 || Math.abs(z - t.z) > 8.5) continue;
      for (const b of t.branches) {
        const dx = b.bx - b.ax, dz = b.bz - b.az;
        const l2 = dx * dx + dz * dz || 1e-4;
        const u = Math.max(0, Math.min(1, ((x - b.ax) * dx + (z - b.az) * dz) / l2));
        const cx = b.ax + dx * u, cy = b.ay + (b.by - b.ay) * u, cz = b.az + dz * u;
        const d = Math.hypot(x - cx, z - cz);
        if (d <= b.r && y >= cy - 0.65 && y <= cy + 0.75) {
          if (!best || cy > best.y) best = { y: cy, tree: t };
        }
      }
    }
    return best;
  }

  // 实体建筑判定：木屋墙体、灯塔塔身、篝火坑、木栈桥立柱等不可穿入，其余岩石/山崖/树木皆可攀爬
  const SOLID_BUILDING_TAGS = new Set(['cabin', 'lighthouse', 'fire', 'pierPost', 'oakBench', 'bench', 'lounger', 'table']);
  function solidBuilding(x, z) {
    for (const c of colliders) {
      if (!SOLID_BUILDING_TAGS.has(c.tag)) continue;
      if (c.type === 'circle') {
        if (Math.hypot(x - c.x, z - c.z) < c.r + 0.14) return true;
      } else if (c.type === 'box') {
        const dx = x - c.x, dz = z - c.z;
        const ca = Math.cos(-(c.yaw || 0)), sa = Math.sin(-(c.yaw || 0));
        const lx = dx * ca - dz * sa - (c.ox || 0);
        const lz = dx * sa + dz * ca - (c.oz || 0);
        if (Math.abs(lx) < c.hx + 0.14 && Math.abs(lz) < c.hz + 0.14) return true;
      }
    }
    return false;
  }

  // 判断前方是否存在可攀爬的树干或陡峭山崖/岩石
  function climbTargetAt(x, y, z, fx, fz) {
    // 1. 优先检测可攀爬树干
    for (const t of climbTrees) {
      const dx = x - t.x, dz = z - t.z;
      const dist = Math.hypot(dx, dz);
      if (dist < t.r + 0.48 && y < t.topY - 0.15) {
        const nx = dx / (dist || 1), nz = dz / (dist || 1);
        // 面向树干移动时才附着
        if (fx * (-nx) + fz * (-nz) > 0.25) {
          return { kind: 'tree', tree: t, nx, nz, maxY: t.topY };
        }
      }
    }
    // 2. 只附着可见的陡峭岩壁网格（海岸崖、溶洞岩等），不把草坡/高度场斜坡当成攀岩
    const step = 0.48;
    const ax = x + fx * step, az = z + fz * step;
    if (!inOuterBounds(ax, az) || solidBuilding(ax, az) || onPath(ax, az) || onStairs(ax, az) || isSand(ax, az)) return null;
    // 胸口与头顶都要命中陡峭岩面，避免路缘石/小坎误触发
    const wall = steepWallAhead(x, y, z, fx, fz, 1.65, 0.85);
    const wallHi = steepWallAhead(x, y, z, fx, fz, 1.65, 1.35);
    if (!wall || !wallHi) return null;
    if (Math.abs(wall.normal.y) > 0.5 || Math.abs(wallHi.normal.y) > 0.5) return null;
    if (wallHi.point.y < y + 0.55) return null;
    const h0 = Math.max(terrain.at(x, z), rockTop(x, z));
    const h1 = Math.max(terrain.at(ax, az), rockTop(ax, az));
    const slope = Math.max((h1 - h0) / step, 1.05);
    const nx = wall.normal.x, nz = wall.normal.z;
    const nl = Math.hypot(nx, nz) || 1;
    return { kind: 'cliff', nx: nx / nl, nz: nz / nl, slopeH: Math.max(h1, wallHi.point.y), slope, wallDist: wall.dist };
  }

  function surfaceClimbHeight(x, z) {
    return Math.max(getTerrainHeight(x, z), rockTop(x, z));
  }

  // 真实可见网格射线检测：攀岩只贴合岩石/悬崖材质网格，镜头遮挡另用实体网格
  const _rc = new THREE.Raycaster();
  const _ro = new THREE.Vector3(), _rd = new THREE.Vector3(), _rn = new THREE.Vector3();
  let _climbMeshes = null, _climbWallMeshes = null, _occludeMeshes = null;
  function matKey(mat) {
    if (!mat) return '';
    const m = Array.isArray(mat) ? mat[0] : mat;
    try { return m.customProgramCacheKey ? String(m.customProgramCacheKey()) : (m.type || ''); }
    catch { return m.type || ''; }
  }
  function isSolidMesh(o) {
    if (!o.isMesh || o.isInstancedMesh) return false;
    const mat = Array.isArray(o.material) ? o.material[0] : o.material;
    if (mat && (mat.transparent || mat.alphaTest > 0.1)) return false;
    return true;
  }
  function isClimbWallMesh(o) {
    if (!isSolidMesh(o)) return false;
    const key = matKey(o.material) + (o.name || '');
    // 只认可攀大岩壁：海岸崖、溶洞岩、岸礁。排除路标石/小石标等装饰
    if (/cairnRock|signRock/i.test(key)) return false;
    return /outerCoastCliff|grottoRock|shoreRock|Cliff|cliff/i.test(key);
  }
  function getClimbMeshes() {
    if (_climbMeshes) return _climbMeshes;
    _climbMeshes = [];
    group.traverse((o) => { if (isSolidMesh(o)) _climbMeshes.push(o); });
    return _climbMeshes;
  }
  function getClimbWallMeshes() {
    if (_climbWallMeshes) return _climbWallMeshes;
    _climbWallMeshes = [];
    group.traverse((o) => { if (isClimbWallMesh(o)) _climbWallMeshes.push(o); });
    return _climbWallMeshes;
  }
  function getOccludeMeshes() {
    if (_occludeMeshes) return _occludeMeshes;
    // 只用岩壁网格做视线遮挡；地形穿地已由 floorY 处理。大型地形网格射线会卡死镜头。
    _occludeMeshes = getClimbWallMeshes().slice();
    return _occludeMeshes;
  }
  function cliffTopAt(x, y, z) {
    const baseY = Math.max(getTerrainHeight(x, z), rockTop(x, z));
    _ro.set(x, y + 1.85, z);
    _rd.set(0, -1, 0);
    _rc.set(_ro, _rd);
    _rc.near = 0.05; _rc.far = 3.2;
    const hits = _rc.intersectObjects(getClimbWallMeshes(), false);
    for (const h of hits) {
      if (!h.face) continue;
      _rn.copy(h.face.normal).transformDirection(h.object.matrixWorld).normalize();
      if (_rn.y > 0.55) return Math.max(baseY, h.point.y);
    }
    return baseY;
  }
  // 从胸口高度沿 (dx,dz) 找可见陡峭岩面；返回 {dist, point, normal} 或 null
  function steepWallAhead(x, y, z, dx, dz, maxDist = 1.35, yOff = 0.9) {
    const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    let best = null;
    const walls = getClimbWallMeshes();
    for (const yo of [yOff, yOff - 0.4, yOff + 0.45]) {
      _ro.set(x, y + yo, z);
      _rd.set(dx, 0, dz);
      _rc.set(_ro, _rd);
      _rc.near = 0.02; _rc.far = maxDist;
      const hits = _rc.intersectObjects(walls, false);
      for (const h of hits) {
        if (!h.face) continue;
        _rn.copy(h.face.normal).transformDirection(h.object.matrixWorld).normalize();
        if (h.object.material && (Array.isArray(h.object.material) ? h.object.material[0] : h.object.material).side === THREE.DoubleSide && _rn.x * dx + _rn.z * dz > 0) _rn.negate();
        // 只要陡峭面：近似水平的缓坡/坡顶不要
        if (Math.abs(_rn.y) > 0.58) continue;
        // 法线应朝向角色（与前进方向相反）
        if (_rn.x * dx + _rn.z * dz > -0.12) continue;
        if (!best || h.distance < best.dist) best = { dist: h.distance, point: h.point.clone(), normal: _rn.clone() };
        break;
      }
    }
    return best;
  }
  function meshBetween(p, from) {
    if (!from) return false;
    _rd.set(p.x - from.x, p.y - from.y, p.z - from.z);
    const len = _rd.length();
    if (len < 0.1) return false;
    _rd.multiplyScalar(1 / len);
    _ro.copy(from);
    _rc.set(_ro, _rd);
    _rc.near = 0.06; _rc.far = Math.max(0.08, len - 0.12);
    return _rc.intersectObjects(getOccludeMeshes(), false).length > 0;
  }
  function cliffRaycast(x, y, z, nx, nz) {
    const visY = Math.max(getTerrainHeight(x, z), rockTop(x, z));
    // 身前没有可见陡峭岩壁：告知角色逻辑脱离或翻上
    const wall = steepWallAhead(x, y, z, -nx, -nz, 1.85);
    if (!wall) return { wall: false, point: new THREE.Vector3(x, Math.max(y, visY), z), normal: new THREE.Vector3(nx, 0.15, nz).normalize(), floorY: visY };
    // 从岩壁外侧向岩壁贴合，优先用墙面命中点
    _ro.set(x + nx * 1.5, Math.max(y, visY) + 0.7, z + nz * 1.5);
    _rd.set(-nx, -0.05, -nz).normalize();
    _rc.set(_ro, _rd);
    _rc.near = 0.05; _rc.far = 3.4;
    const hits = _rc.intersectObjects(getClimbWallMeshes(), false);
    if (!hits.length) return { wall: true, dist: wall.dist, point: wall.point, normal: wall.normal, floorY: visY };
    const h = hits[0];
    if (h.face) _rn.copy(h.face.normal).transformDirection(h.object.matrixWorld).normalize();
    else _rn.copy(wall.normal);
    if (Math.abs(_rn.y) > 0.7) _rn.copy(wall.normal);
    return { wall: true, dist: h.distance, point: h.point, normal: _rn, floorY: visY };
  }
  const inRock = (x, z, h = getTerrainHeight(x, z)) => {
    if (x < rockField.x0 || z < rockField.z0 || x > rockField.x0 + rockField.nx * rockField.cell || z > rockField.z0 + rockField.nz * rockField.cell) return false;
    return rockTop(x, z) > h + 0.22;
  };
  const rockBlocked = (x, z) => {
    const h = getTerrainHeight(x, z);
    if (inRock(x, z, h)) return true;
    for (let i = 0; i < 6; i++) { const a = i * 1.0472; if (inRock(x + Math.cos(a) * 0.14, z + Math.sin(a) * 0.14, h)) return true; }
    return false;
  };
  const nav = buildNav(getTerrainHeight, (x, z) => blocked(x, z) || (layerAt(x, z) && !onStairs(x, z)) || rockNear(x, z) || rockBlocked(x, z), [0, 7.5], {
    free: (x, z) => onPier(x, z) || onPier(x, z + 0.3) || onDock(x, z), stairs: (x, z) => onStairs(x, z) || (onDock(x, z, 0.25) && Math.abs(getTerrainHeight(x, z) - DOCK.y) < 0.2), solid: (x, z) => solid(x, z) || rockBlocked(x, z), dry, bounds: WORLD_BOUNDS,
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
  // 身体胶囊与周围岩壁的侵入量：半径内高出脚底的地形越多，侵入越深
  const BODY_R = 0.2;
  const DIRS = Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * Math.PI * 2), Math.sin(i / 12 * Math.PI * 2)]);
  const exempt = (x, z) => onPier(x, z) || onDock(x, z, 0.2) || onPath(x, z) || onPath(x + 0.3, z) || onPath(x - 0.3, z) || onStairs(x, z);
  function intrusion(x, z, y, out) {
    let sum = 0, px = 0, pz = 0;
    for (const [dx, dz] of DIRS) {
      for (const r of [0.1, BODY_R]) {
        const sx = x + dx * r, sz = z + dz * r;
        const t = Math.max(terrain.at(sx, sz), rockTop(sx, sz));
        // 允许缓坡：离身体越远，可容忍的抬升越高
        const over = t - y - (0.1 + r * 0.8);
        if (over > 0) { const w = Math.min(over, 0.6) * (r < BODY_R ? 1.5 : 1); sum += w; px -= dx * w; pz -= dz * w; }
      }
    }
    if (out) { out[0] = px; out[1] = pz; }
    return sum;
  }
  const _in = [0, 0];
  function pushOut(x, z, airY) {
    if (exempt(x, z) || layerAt(x, z) || waterAt(x, z).inWater) return null;
    const y = airY ?? getTerrainHeight(x, z);
    const s = intrusion(x, z, y, _in);
    if (s < 0.02) return null;
    const l = Math.hypot(_in[0], _in[1]);
    if (l < 1e-4) return null;
    const m = Math.min(0.12, 0.02 + s * 0.1);
    const nx = x + _in[0] / l * m, nz = z + _in[1] / l * m;
    const h1 = getTerrainHeight(nx, nz);
    if (!dry(nx, nz, h1) || blocked(nx, nz) || Math.abs(h1 - getTerrainHeight(x, z)) > 0.3) return null;
    if (intrusion(nx, nz, airY ?? h1) >= s) return null;
    return [nx - x, nz - z];
  }
  function wallHit(fx, fz, x, z, y0, y1) {
    if (exempt(x, z) || exempt(fx, fz) || layerAt(x, z) || layerAt(fx, fz)) return false;
    const a = intrusion(x, z, y1);
    if (a < 0.05) return false;
    return a > intrusion(fx, fz, y0) + 0.005;
  }
  function canWalk(fx, fz, x, z) {
    if (!inOuterBounds(x, z)) return false;
    if (solidBuilding(x, z) && !layerAt(x, z)) return false;
    const h0 = getTerrainHeight(fx, fz), h1 = getTerrainHeight(x, z);
    if (Math.hypot(x + 4.2, z - 22.5) < 0.95) return false;
    if (waterAt(x, z).inWater) return true;
    // 树干碰撞（攀爬模式会接管上树）
    for (const t of climbTrees) {
      if (Math.hypot(x - t.x, z - t.z) < t.r + 0.14 && h0 < t.topY - 0.5) return false;
    }
    if (onPier(x, z) && onPier(fx, fz) && Math.abs(h1 - h0) < 0.2) return true;
    if (onDock(x, z) && onDock(fx, fz) && Math.abs(h1 - h0) < 0.25) return true;
    const dh = h1 - h0;
    // 允许自然步行上 40° 左右山坡；更陡的悬崖交由自动攀爬接管，无空气墙
    if (dh > 0.46) return false;
    return true;
  }
  // 空中移动：全岛自由跳跃与下落，仅阻挡实体建筑与高于脚底的墙体
  function canAir(fx, fz, x, z, y, takeoff) {
    if (!inOuterBounds(x, z)) return false;
    if (solidBuilding(x, z) && !layerAt(x, z)) return false;
    if (Math.hypot(x + 4.2, z - 22.5) < 0.95) return false;
    if (waterAt(x, z).inWater) return true;
    const h1 = getTerrainHeight(x, z);
    if (h1 > y + 0.22) return false;
    return true;
  }

  const inLighthouse = (p) => { const ly = p.y - lighthouse.holder.position.y; return ly > -1 && ly < 9.2 && Math.hypot(p.x - lighthouse.x, p.z - lighthouse.z) < (ly < 2.2 ? 2.15 : ly > 5.0 && ly < 7.8 ? 2.15 : 1.45); };
  const inCabin = (p) => {
    const cy = p.y - cabin.holder.position.y;
    if (cy <= -1 || cy >= 5.3 * K) return false;
    const dx = p.x - cabin.x, dz = p.z - cabin.z, co = Math.cos(cabin.yaw), si = Math.sin(cabin.yaw);
    const lx = (dx * co - dz * si) / K, lz = (dx * si + dz * co) / K, roof = cy / K > 1.85;
    return Math.abs(lx) < (roof ? 2.65 : 2.15) && lz > (roof ? -3.2 : -2.75) && lz < (roof ? 2.75 : 1.45);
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
    const floorY = Math.max(terrain.at(p.x, p.z), rockTop(p.x, p.z));
    if (p.y < floorY + 0.42) return true;
    // 镜头到角色之间被地形/岩壁网格挡住
    if (meshBetween(p, from)) return true;
    // 防止镜头穿入世界树及其他可攀爬树干/粗树枝内部
    for (const t of climbTrees) {
      if (Math.abs(p.x - t.x) > 7.5 || Math.abs(p.z - t.z) > 7.5) continue;
      if (p.y >= t.y - 0.5 && p.y <= t.topY + 0.8) {
        const hFrac = Math.max(0, Math.min(1, (p.y - t.y) / Math.max(1, t.topY - t.y)));
        const tr = t.rTop ? (t.r * (1 - hFrac) + t.rTop * hFrac) : t.r;
        const dP = Math.hypot(p.x - t.x, p.z - t.z);
        const dF = from ? Math.hypot(from.x - t.x, from.z - t.z) : 99;
        if (dP < tr + 0.42 && dF >= tr + 0.1) return true;
      }
      if (t.kind === 'worldTree' && t.branches) {
        for (const b of t.branches) {
          const dx = b.bx - b.ax, dy = b.by - b.ay, dz = b.bz - b.az;
          const l2 = dx * dx + dy * dy + dz * dz || 1e-4;
          const u = Math.max(0, Math.min(1, ((p.x - b.ax) * dx + (p.y - b.ay) * dy + (p.z - b.az) * dz) / l2));
          const cx = b.ax + dx * u, cy = b.ay + dy * u, cz = b.az + dz * u;
          if (Math.hypot(p.x - cx, p.y - cy, p.z - cz) < (b.thick || 0.35) + 0.36) return true;
        }
      }
    }
    if (p.z < -6 && expansion.occludes(p, from)) return true;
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
    if (onDock(x, z)) return null;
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
    expansion.update(t);
    fire.update(t);
    lamp.material.opacity = (fire.dusk ? 0.95 : 0.4) + Math.sin(t * 1.5) * 0.1;
    lamp.scale.setScalar(fire.dusk ? 3.6 : 2.4);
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
  const surfaceAt = (x, z) => (onPier(x, z) || onDock(x, z) || layerAt(x, z) ? getTerrainHeight(x, z) : terrain.at(x, z));
  return { group, base, bushSpots, waterAt, inOuterBounds, climbTrees, branchSurfaceAt, climbTargetAt, surfaceClimbHeight, cliffTopAt, cliffRaycast, steepWallAhead, solidBuilding, terrain, expansion, coreTerrain, ext, colorAt, worldBounds: WORLD_BOUNDS, beach, props, palms, palmHolders, isSand, pier, pierRect, pierPosts, deckY, cabinDoor, cabinLocal, campfire, log, bench, lounger, sideTable, lamp, occludes, getTerrainHeight, baseHeight, surfaceAt, pushOut, intrusion, rockField, canWalk, canAir, onLanded, onGround, slideAround, dry, nav, colliders, surfaces, layerAt, solid, gallery, wind, fire, onPier, seaDirection, update };
}
