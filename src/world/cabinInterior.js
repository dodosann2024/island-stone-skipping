import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SCALE } from '../config/scale.js';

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
  const glass = new THREE.MeshBasicMaterial({ color: 0xbfe4f2 });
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

  // 门
  const door = new THREE.Group(); door.position.set(0.6, 0, D / 2 - 0.02); room.add(door);
  box(door, 0.9, 2.05, 0.05, midWood, 0, 1.025, 0);
  box(door, 0.05, 0.05, 0.06, mat(0xd8b060, { metalness: 0.5, roughness: 0.4 }), -0.33, 0.98, -0.04);

  // 地毯
  const rugTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#c96f55'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f0d9b0'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36);
    g.lineWidth = 4; g.strokeRect(40, 40, w - 80, h - 80);
  });
  box(room, 1.7, 0.012, 1.2, mat(0xffffff, { map: rugTex, roughness: 1 }), 0.5, 0.006, 0.5);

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
  box(desk, 0.3, 0.04, 0.22, mat(0x4f7a8a), -0.25, DK.height + 0.02, -0.05, 0.005);
  box(desk, 0.24, 0.03, 0.18, mat(0xb85c48), -0.24, DK.height + 0.055, -0.05, 0.005);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.03, 16), darkWood);
  lampBase.position.set(0.38, DK.height + 0.015, -0.12); desk.add(lampBase);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8), darkWood);
  stem.position.set(0.38, DK.height + 0.17, -0.12); desk.add(stem);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.16, 20, 1, true), mat(0xf3d9a4, { emissive: 0xffc070, emissiveIntensity: 0.6, side: THREE.DoubleSide }));
  shade.position.set(0.38, DK.height + 0.36, -0.12); desk.add(shade);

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
  box(shelf, 0.9, 1.4, 0.32, midWood, 0, 0.7, 0, 0.01);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) box(shelf, 0.08, 0.22 + rnd() * 0.06, 0.04, mat([0x8c4a3c, 0x4d6f7a, 0xc9a24a, 0x5f7a4a][(i + r) % 4]), -0.3 + i * 0.12, 0.3 + r * 0.42, 0.17);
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

  // 室内灯光
  const key = new THREE.PointLight(0xffe2b8, 9, 9, 1.4);
  key.position.set(0.2, 2.2, 0.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.01;
  room.add(key);
  const fill = new THREE.PointLight(0xcfe6ff, 3, 7, 1.4);
  fill.position.set(0.9, 1.6, -1.4);
  room.add(fill);
  const lampL = new THREE.PointLight(0xffb860, 1.5, 3, 1.5);
  lampL.position.set(desk.position.x, DK.height + 0.4, desk.position.z + 0.38);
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
    entry: toWorld(new THREE.Vector3(0.6, 0, D / 2 - 0.55)),
    exit: toWorld(new THREE.Vector3(0.6, 0, D / 2 - 0.3)),
  };
}
