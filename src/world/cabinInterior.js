import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SCALE } from '../config/scale.js';
import { glowTexture } from './island.js';

function canvasTex(w, h, draw, repeat = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(...repeat);
  t.anisotropy = 4;
  return t;
}
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function woodTex(base, repeat) {
  return canvasTex(512, 512, (g, w, h) => {
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      const k = 0.88 + rnd() * 0.2;
      const col = new THREE.Color(base).multiplyScalar(k);
      g.fillStyle = '#' + col.getHexString();
      g.fillRect(0, r * h / rows, w, h / rows);
      for (let i = 0; i < 40; i++) {
        g.strokeStyle = `rgba(60,30,10,${0.05 + rnd() * 0.08})`;
        g.lineWidth = 1 + rnd() * 2;
        const y = r * h / rows + rnd() * h / rows;
        g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 4, w * .6, y - 4, w, y); g.stroke();
      }
      g.fillStyle = 'rgba(50,25,10,.45)';
      g.fillRect(0, r * h / rows, w, 2);
      g.fillRect(rnd() * w, r * h / rows, 2, h / rows);
    }
  }, repeat);
}

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o });

function box(parent, w, h, d, m, x, y, z, r = 0) {
  const geo = r > 0 ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)) : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, m);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

// 柔软枕头：圆角鼓起
function pillowGeometry(w, h, d) {
  const g = new THREE.SphereGeometry(1, 40, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const sx = Math.sign(x) * Math.pow(Math.abs(x), 0.45), sz = Math.sign(z) * Math.pow(Math.abs(z), 0.45);
    p.setXYZ(i, sx * w / 2, y * h / 2 * (1 - 0.25 * Math.abs(x) * Math.abs(z)), sz * d / 2);
  }
  g.computeVertexNormals();
  return g;
}

export function createCabinInterior(scene) {
  const { width: W, depth: D, height: H } = SCALE.cabin;
  const room = new THREE.Group();
  room.name = 'cabinInterior';
  room.position.set(0, 60, 0);
  room.visible = false;
  scene.add(room);

  const floorM = mat(0xffffff, { map: woodTex(0xb98a5c, [2, 2]) });
  const wallM = mat(0xffffff, { map: woodTex(0xd2a878, [2, 1]) });
  const darkWood = mat(0x8a5a36);
  const midWood = mat(0xffffff, { map: woodTex(0xa8744a, [1, 1]) });
  const linen = mat(0xf4eee2, { roughness: 0.95 });

  box(room, W, 0.1, D, floorM, 0, -0.05, 0);
  const walls = new THREE.Group(); room.add(walls);
  box(walls, W + 0.2, H, 0.1, wallM, 0, H / 2, -D / 2 - 0.05);
  box(walls, W + 0.2, H, 0.1, wallM, 0, H / 2, D / 2 + 0.05);
  box(walls, 0.1, H, D, wallM, -W / 2 - 0.05, H / 2, 0);
  box(walls, 0.1, H, D, wallM, W / 2 + 0.05, H / 2, 0);
  const ceiling = box(room, W + 0.2, 0.1, D + 0.2, mat(0xc9a27a), 0, H + 0.05, 0);
  ceiling.castShadow = false;
  for (let i = -2; i <= 2; i++) box(room, 0.12, 0.14, D, darkWood, i * 1.1, H - 0.07, 0);

  // 窗户
  const viewTex = canvasTex(256, 208, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h * 0.6);
    sky.addColorStop(0, '#8cc4e0'); sky.addColorStop(1, '#fbe6c4');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const sun = g.createRadialGradient(w * 0.7, h * 0.32, 2, w * 0.7, h * 0.32, 70);
    sun.addColorStop(0, 'rgba(255,250,225,1)'); sun.addColorStop(0.2, 'rgba(255,230,170,.8)'); sun.addColorStop(1, 'rgba(255,220,160,0)');
    g.fillStyle = sun; g.fillRect(0, 0, w, h);
    const sea = g.createLinearGradient(0, h * 0.6, 0, h);
    sea.addColorStop(0, '#6aa8c0'); sea.addColorStop(1, '#8fd0c8');
    g.fillStyle = sea; g.fillRect(0, h * 0.6, w, h * 0.4);
    g.fillStyle = 'rgba(255,240,200,.7)';
    for (let i = 0; i < 18; i++) g.fillRect(w * 0.62 + rnd() * 40, h * 0.63 + i * 4, 10 + rnd() * 20, 2);
    g.fillStyle = '#7fa070'; g.beginPath(); g.ellipse(w * 0.2, h * 0.6, 40, 12, 0, Math.PI, 0); g.fill();
  });
  const glass = new THREE.MeshBasicMaterial({ map: viewTex, color: 0xfff4e0 });
  const win = new THREE.Group(); win.position.set(0.9, 1.45, -D / 2 + 0.01); room.add(win);
  box(win, 1.3, 1.05, 0.02, glass, 0, 0, 0).castShadow = false;
  box(win, 1.42, 0.07, 0.08, darkWood, 0, 0.55, 0.02);
  box(win, 1.5, 0.08, 0.14, darkWood, 0, -0.55, 0.04);
  box(win, 0.07, 1.1, 0.08, darkWood, -0.68, 0, 0.02);
  box(win, 0.07, 1.1, 0.08, darkWood, 0.68, 0, 0.02);
  box(win, 0.04, 1.05, 0.05, darkWood, 0, 0, 0.02);
  box(win, 1.3, 0.04, 0.05, darkWood, 0, 0, 0.02);
  const curtain = mat(0x6f9fb0, { roughness: 1 });
  box(win, 0.28, 1.3, 0.05, curtain, -0.9, 0, 0.06, 0.02);
  box(win, 0.28, 1.3, 0.05, curtain, 0.9, 0, 0.06, 0.02);
  box(win, 2.2, 0.04, 0.04, darkWood, 0, 0.68, 0.08);
  const glow = glowTexture();
  const winGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffd9a0, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  winGlow.position.set(0, 0, 0.15); winGlow.scale.set(2.4, 2.0, 1);
  win.add(winGlow);
  // 斜射进屋的光束与地面光斑
  const shaftMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vUv; void main(){ float a = sin(vUv.x*3.1416) * (1.-vUv.y) * .3; gl_FragColor=vec4(vec3(1.,.82,.55)*a, a); }',
  });
  const shaft = (x0, x1, y0, y1) => {
    const z0 = -D / 2 + 0.05, dz = 1.9, dx = -0.5;
    const P = [[x0, y1, z0], [x1, y1, z0], [x1 + dx, 0.02, z0 + dz], [x0 + dx, 0.02, z0 + dz]];
    const Q = [[x0, y0, z0], [x1, y0, z0], [x1 + dx, 0.02, z0 + dz * 0.55], [x0 + dx, 0.02, z0 + dz * 0.55]];
    for (const quad of [P, Q]) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(quad.flat(), 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
      geo.setIndex([0, 1, 2, 0, 2, 3]);
      const m = new THREE.Mesh(geo, shaftMat); m.renderOrder = 5; room.add(m);
    }
  };
  shaft(0.3, 1.5, 1.0, 1.9);
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, color: 0xffc880, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
  patch.position.set(0.45, 0.02, -0.6); patch.renderOrder = 4;
  room.add(patch);

  // 门
  const door = new THREE.Group(); door.position.set(0.6, 0, D / 2 - 0.02); room.add(door);
  box(door, 0.9, 2.05, 0.05, midWood, 0, 1.025, 0);
  box(door, 0.05, 0.05, 0.06, mat(0xd8b060, { metalness: 0.5, roughness: 0.4 }), -0.33, 0.98, -0.05);

  // 地毯
  const rugTex = canvasTex(512, 360, (g, w, h) => {
    g.fillStyle = '#b9604a'; g.fillRect(0, 0, w, h);
    const bands = ['#e9d3a8', '#4f7f8a', '#e9d3a8', '#d9a24a'];
    bands.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = i % 2 ? 12 : 8; g.strokeRect(16 + i * 16, 16 + i * 16, w - 32 - i * 32, h - 32 - i * 32); });
    for (let i = 0; i < 5; i++) {
      const cx = 120 + i * 68, cy = h / 2;
      g.fillStyle = i % 2 ? '#4f7f8a' : '#e9d3a8';
      g.beginPath(); g.moveTo(cx, cy - 46); g.lineTo(cx + 30, cy); g.lineTo(cx, cy + 46); g.lineTo(cx - 30, cy); g.fill();
      g.fillStyle = '#d9a24a'; g.beginPath(); g.arc(cx, cy, 9, 0, 7); g.fill();
    }
    for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(40,20,10,${0.06 + rnd() * 0.08})`; g.fillRect(0, y, w, 1.5); }
    for (let x = 0; x < w; x += 4) { g.fillStyle = 'rgba(255,240,220,.06)'; g.fillRect(x, 0, 2, h); }
  });
  box(room, 1.8, 0.012, 1.26, mat(0xffffff, { map: rugTex, roughness: 1 }), 0.5, 0.006, 0.45);
  const fringe = mat(0xefe0c0, { roughness: 1 });
  for (const s of [-1, 1]) for (let i = 0; i < 24; i++) box(room, 0.06, 0.006, 0.015, fringe, 0.5 + s * 0.93, 0.003, 0.45 - 0.6 + i * 0.052).castShadow = false;

  // 床：床头靠后墙，长边沿 Z
  const B = SCALE.bed;
  const bed = new THREE.Group();
  bed.position.set(-1.75, 0, -D / 2 + B.length / 2 + 0.06);
  room.add(bed);
  const top = B.mattressTop;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const hh = sz < 0 ? 1.0 : 0.55;
    box(bed, 0.07, hh, 0.07, darkWood, sx * (B.width / 2 - 0.035), hh / 2, sz * (B.length / 2 - 0.035), 0.01);
  }
  box(bed, B.width - 0.04, 0.1, B.length - 0.04, midWood, 0, 0.22, 0);
  box(bed, B.width - 0.1, 0.55, 0.04, midWood, 0, 0.68, -B.length / 2 + 0.035, 0.01);
  box(bed, B.width - 0.1, 0.2, 0.04, midWood, 0, 0.42, B.length / 2 - 0.035, 0.01);
  const mattress = box(bed, B.width - 0.08, top - 0.27, B.length - 0.12, linen, 0, (top + 0.27) / 2, 0, 0.05);
  const pillow = new THREE.Mesh(pillowGeometry(0.68, 0.13, 0.4), mat(0xfffaf0, { roughness: 1 }));
  pillow.position.set(0, top + 0.06, -B.length / 2 + 0.3);
  pillow.castShadow = pillow.receiveShadow = true;
  bed.add(pillow);

  // 独立格子被
  const quiltTex = canvasTex(256, 256, (g, w, h) => {
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      g.fillStyle = (i + j) % 2 ? '#efe4cc' : '#c9705c';
      g.fillRect(i * s, j * s, s, s);
      if ((i + j) % 2 === 0) { g.fillStyle = 'rgba(255,240,220,.25)'; g.fillRect(i * s + s * .4, j * s, s * .2, s); g.fillRect(i * s, j * s + s * .4, s, s * .2); }
    }
  }, [1.5, 2.2]);
  const quiltMat = mat(0xffffff, { map: quiltTex, roughness: 1, side: THREE.DoubleSide });
  const QX = 48, QZ = 64;
  const quiltGeo = new THREE.PlaneGeometry(1, 1, QX, QZ);
  quiltGeo.rotateX(-Math.PI / 2);
  const quilt = new THREE.Mesh(quiltGeo, quiltMat);
  quilt.castShadow = quilt.receiveShadow = true;
  quilt.frustumCulled = false;
  bed.add(quilt);
  const quiltBase = Float32Array.from(quiltGeo.attributes.position.array);

  // 折叠状态
  const foldedTex = quiltTex.clone();
  foldedTex.repeat.set(1.2, 0.6);
  foldedTex.needsUpdate = true;
  const folded = box(bed, B.width - 0.12, 0.1, 0.42, mat(0xffffff, { map: foldedTex, roughness: 1 }), 0, top + 0.05, B.length / 2 - 0.32, 0.04);

  // 根据身体高度场铺被子
  const quiltUV = Float32Array.from(quiltGeo.attributes.uv.array);
  function drapeQuilt(heightAt, z0, z1) {
    const p = quiltGeo.attributes.position, uv = quiltGeo.attributes.uv;
    const halfW = B.width / 2 - 0.02;
    for (let i = 0; i < p.count; i++) {
      const u = quiltBase[i * 3], v = quiltBase[i * 3 + 2];
      const x = u * 2 * halfW;
      const z = z0 + (v + 0.5) * (z1 - z0);
      const puff = 0.012 * Math.sin(x * 9 + z * 5) * 0.5 + 0.006 * Math.sin(z * 17 + x * 3);
      let y = Math.max(top + 0.04, heightAt(x, z)) + puff + 0.012;
      const edge = Math.max(0, (Math.abs(u) - 0.43) / 0.07);
      y -= edge * edge * 0.14;
      const foot = Math.max(0, (v - 0.46) / 0.04);
      y -= foot * 0.06;
      p.setXYZ(i, x, y, z);
      // 垂边按弧长展开贴图，避免拉伸
      uv.setXY(i, quiltUV[i * 2] + Math.sign(u) * edge * edge * 0.14 / (2 * halfW), quiltUV[i * 2 + 1] - foot * 0.06 / (z1 - z0));
    }
    uv.needsUpdate = true;
    p.needsUpdate = true;
    quiltGeo.computeVertexNormals();
    quilt.visible = true;
    folded.visible = false;
  }
  function foldQuilt() { quilt.visible = false; folded.visible = true; }
  foldQuilt();

  // 床头柜
  const ns = new THREE.Group();
  ns.position.set(bed.position.x + B.width / 2 + 0.36, 0, -D / 2 + 0.34);
  room.add(ns);
  box(ns, 0.54, 0.5, 0.5, midWood, 0, 0.25, 0, 0.015);
  box(ns, 0.58, 0.04, 0.54, darkWood, 0, 0.52, 0, 0.01);
  box(ns, 0.42, 0.14, 0.02, darkWood, 0, 0.36, 0.255);
  const hatAnchor = new THREE.Vector3(ns.position.x, 0.54, ns.position.z);
  const sandalAnchor = new THREE.Vector3(bed.position.x + B.width / 2 + 0.32, 0, bed.position.z + 0.55);

  // 书桌与椅子
  const DK = SCALE.desk;
  const desk = new THREE.Group();
  desk.position.set(W / 2 - DK.depth / 2 - 0.05, 0, -0.9);
  desk.rotation.y = -Math.PI / 2;
  room.add(desk);
  box(desk, DK.width, 0.05, DK.depth, midWood, 0, DK.height - 0.025, 0, 0.01);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(desk, 0.05, DK.height - 0.05, 0.05, darkWood, sx * (DK.width / 2 - 0.05), (DK.height - 0.05) / 2, sz * (DK.depth / 2 - 0.05));
  box(desk, 0.3, 0.04, 0.22, mat(0x4f7a8a), 0.3, DK.height + 0.02, -0.05, 0.005);
  box(desk, 0.24, 0.03, 0.18, mat(0xb85c48), 0.29, DK.height + 0.055, -0.05, 0.005);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.03, 16), darkWood);
  lampBase.position.set(-0.38, DK.height + 0.015, -0.12); desk.add(lampBase);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8), darkWood);
  stem.position.set(-0.38, DK.height + 0.17, -0.12); desk.add(stem);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.16, 20, 1, true), mat(0xf6dcaa, { emissive: 0xffb860, emissiveIntensity: 1.1, side: THREE.DoubleSide }));
  shade.position.set(-0.38, DK.height + 0.36, -0.12); desk.add(shade);

  const C = SCALE.chair;
  const chair = new THREE.Group();
  chair.position.set(desk.position.x - 0.72, 0, desk.position.z);
  chair.rotation.y = Math.PI / 2; // 面朝书桌 (+X)
  room.add(chair);
  box(chair, C.width, 0.04, C.width, midWood, 0, C.seat - 0.02, 0, 0.01);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const hh = sz < 0 ? 0.88 : C.seat - 0.04;
    box(chair, 0.04, hh, 0.04, darkWood, sx * (C.width / 2 - 0.03), hh / 2, sz * (C.width / 2 - 0.03));
  }
  box(chair, C.width - 0.04, 0.12, 0.03, midWood, 0, 0.78, -C.width / 2 + 0.03, 0.01);
  box(chair, C.width - 0.04, 0.06, 0.03, midWood, 0, 0.6, -C.width / 2 + 0.03, 0.01);

  // 书架与绿植
  const shelf = new THREE.Group(); shelf.position.set(-W / 2 + 0.2, 0, 1.1); shelf.rotation.y = Math.PI / 2; room.add(shelf);
  box(shelf, 0.9, 1.4, 0.03, midWood, 0, 0.7, -0.145);
  for (const s of [-1, 1]) box(shelf, 0.04, 1.4, 0.32, midWood, s * 0.43, 0.7, 0);
  for (let r = 0; r < 4; r++) box(shelf, 0.9, 0.04, 0.32, midWood, 0, 0.04 + r * 0.44, 0);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
    const bh = 0.22 + rnd() * 0.1;
    box(shelf, 0.07, bh, 0.22, mat([0x8c4a3c, 0x4d6f7a, 0xc9a24a, 0x5f7a4a][(i + r) % 4]), -0.32 + i * 0.1, 0.06 + r * 0.44 + bh / 2, 0.0);
  }
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.28, 16), mat(0xb86a48));
  pot.position.set(W / 2 - 0.3, 0.14, D / 2 - 0.35); room.add(pot);
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat(0x5d8a4a));
    const a = i * 0.9;
    leaf.scale.set(0.5, 1.6, 0.3);
    leaf.position.set(pot.position.x + Math.cos(a) * 0.08, 0.45 + (i % 3) * 0.06, pot.position.z + Math.sin(a) * 0.08);
    leaf.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * 0.5);
    room.add(leaf);
  }

  // 台灯暖光
  const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb050, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  lampGlow.position.set(-0.38, DK.height + 0.34, -0.12); lampGlow.scale.setScalar(0.7);
  desk.add(lampGlow);

  // 床头壁灯（不占用床头柜上放帽子的位置）
  const sconce = new THREE.Group(); sconce.position.set(ns.position.x, 1.25, -D / 2); room.add(sconce);
  box(sconce, 0.1, 0.16, 0.03, darkWood, 0, 0, 0.015, 0.01);
  box(sconce, 0.025, 0.025, 0.16, darkWood, 0, 0, 0.09);
  const sShade = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.14, 20, 1, true), mat(0xf6dcaa, { emissive: 0xffb860, emissiveIntensity: 1.1, side: THREE.DoubleSide }));
  sShade.position.set(0, 0.06, 0.18); sconce.add(sShade);
  const sGlow = new THREE.Sprite(lampGlow.material);
  sGlow.position.set(0, 0.05, 0.22); sGlow.scale.setScalar(0.8); sconce.add(sGlow);
  const sL = new THREE.PointLight(0xffb060, 1.6, 2.8, 1.5);
  sL.position.set(0, 0.05, 0.35); sconce.add(sL);

  // 海岛画框
  const art = (variant) => canvasTex(320, 240, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, variant ? '#e89a78' : '#9ccbe0'); sky.addColorStop(1, variant ? '#fbd49a' : '#f4ecd8');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = variant ? '#fff0c0' : '#fffbe8'; g.beginPath(); g.arc(w * 0.72, h * (variant ? 0.5 : 0.25), 22, 0, 7); g.fill();
    g.fillStyle = variant ? '#5a6f9a' : '#4f9ab8'; g.fillRect(0, h * 0.62, w, h * 0.38);
    g.fillStyle = '#e8cf98'; g.beginPath(); g.ellipse(w * 0.4, h * 0.7, 90, 16, 0, 0, 7); g.fill();
    g.fillStyle = '#6f9a58'; g.beginPath(); g.ellipse(w * 0.38, h * 0.66, 60, 22, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#f4efe4'; g.fillRect(w * 0.33, h * 0.32, 14, 70);
    g.fillStyle = '#c85a48'; g.fillRect(w * 0.33, h * 0.42, 14, 8); g.fillRect(w * 0.33 - 2, h * 0.28, 18, 10);
    g.strokeStyle = '#7a5a3a'; g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.5, h * 0.66); g.quadraticCurveTo(w * 0.55, h * 0.5, w * 0.52, h * 0.42); g.stroke();
    g.strokeStyle = '#3f7a48'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(w * 0.52, h * 0.42); g.quadraticCurveTo(w * 0.52 + (i - 2) * 12, h * 0.36, w * 0.52 + (i - 2) * 18, h * 0.48); g.stroke(); }
  });
  const frame = (x, y, z, ry, w, h, v) => {
    const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; room.add(f);
    box(f, w + 0.08, h + 0.08, 0.04, darkWood, 0, 0, 0.02, 0.01);
    box(f, w, h, 0.01, mat(0xf6efe0), 0, 0, 0.042);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), mat(0xffffff, { map: art(v), roughness: 0.9 }));
    pic.position.z = 0.049; f.add(pic);
  };
  frame(bed.position.x, 1.6, -D / 2, 0, 0.72, 0.54, 0);
  frame(W / 2, 1.6, desk.position.z, -Math.PI / 2, 0.8, 0.6, 1);
  frame(-W / 2, 1.55, -0.9, Math.PI / 2, 0.6, 0.45, 1);

  // 室内灯光
  const key = new THREE.PointLight(0xffe2b8, 9, 9, 1.4);
  key.position.set(0.2, 2.2, 0.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.01;
  room.add(key);
  const fill = new THREE.PointLight(0xffe0b0, 3.5, 7, 1.4);
  fill.position.set(0.9, 1.6, -1.4);
  room.add(fill);
  const lampL = new THREE.PointLight(0xffb860, 2.4, 3.2, 1.5);
  lampL.position.set(desk.position.x, DK.height + 0.4, desk.position.z - 0.38);
  room.add(lampL);

  room.updateMatrixWorld(true);
  const O = room.position;
  const toWorld = (v) => v.clone().add(O);

  const obstacles = [
    { x: bed.position.x, z: bed.position.z, hx: B.width / 2, hz: B.length / 2 },
    { x: ns.position.x, z: ns.position.z, hx: 0.29, hz: 0.27 },
    { x: desk.position.x, z: desk.position.z, hx: DK.depth / 2, hz: DK.width / 2 },
    { x: chair.position.x, z: chair.position.z, hx: C.width / 2, hz: C.width / 2 },
    { x: shelf.position.x, z: shelf.position.z, hx: 0.18, hz: 0.45 },
    { x: pot.position.x, z: pot.position.z, hx: 0.16, hz: 0.16 },
  ];
  function canWalk(fx, fz, x, z) {
    const lx = x - O.x, lz = z - O.z, r = SCALE.child.radius;
    if (Math.abs(lx) > W / 2 - r || Math.abs(lz) > D / 2 - r) return false;
    return !obstacles.some((o) => Math.abs(lx - o.x) < o.hx + r && Math.abs(lz - o.z) < o.hz + r);
  }
  function clampCamera(p) {
    p.x = THREE.MathUtils.clamp(p.x, O.x - W / 2 + 0.12, O.x + W / 2 - 0.12);
    p.z = THREE.MathUtils.clamp(p.z, O.z - D / 2 + 0.12, O.z + D / 2 - 0.12);
    p.y = THREE.MathUtils.clamp(p.y, O.y + 0.25, O.y + H - 0.2);
    return p;
  }

  return {
    room, bed, mattress, pillow, quilt, chair, desk, nightstand: ns,
    drapeQuilt, foldQuilt, canWalk, clampCamera,
    getTerrainHeight: () => O.y,
    hatAnchor: toWorld(hatAnchor),
    sandalAnchor: toWorld(sandalAnchor),
    entry: toWorld(new THREE.Vector3(0.4, 0, D / 2 - 1.15)),
    exit: toWorld(new THREE.Vector3(0.6, 0, D / 2 - 0.25)),
  };
}
