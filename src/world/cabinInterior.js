import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SCALE } from '../config/scale.js';
import { glowTexture } from './island.js';
import { PAINTINGS } from './paintings.js';
import { CABIN_ORIGIN, CABIN_RIDGE, CABIN_WINDOWS, CABIN_DOOR_X, CABIN_DOOR } from './cabinLayout.js';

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


function timberTex(base, vertical, repeat) {
  return canvasTex(512, 512, (g, w, h) => {
    if (vertical) { g.translate(w, 0); g.rotate(Math.PI / 2); }
    const rows = 6, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const col = new THREE.Color(base).multiplyScalar(0.82 + rnd() * 0.3);
      const gr = g.createLinearGradient(0, r * rh, 0, (r + 1) * rh);
      gr.addColorStop(0, '#' + col.clone().multiplyScalar(1.12).getHexString());
      gr.addColorStop(0.5, '#' + col.getHexString());
      gr.addColorStop(1, '#' + col.clone().multiplyScalar(0.72).getHexString());
      g.fillStyle = gr; g.fillRect(0, r * rh, w, rh);
      for (let i = 0; i < 70; i++) {
        g.strokeStyle = rnd() < 0.7 ? `rgba(40,20,8,${0.08 + rnd() * 0.14})` : `rgba(255,220,170,${0.04 + rnd() * 0.06})`;
        g.lineWidth = 1 + rnd() * 2.5;
        const y = r * rh + rnd() * rh;
        g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 6, w * .6, y - 6, w, y + 2); g.stroke();
      }
      if (rnd() < 0.7) {
        const kx = rnd() * w, ky = r * rh + rh * (0.3 + rnd() * 0.4);
        for (let k = 4; k > 0; k--) { g.strokeStyle = 'rgba(40,20,8,.25)'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(kx, ky, k * 5, k * 2.2, 0, 0, 7); g.stroke(); }
      }
      g.fillStyle = 'rgba(25,12,4,.7)'; g.fillRect(0, r * rh, w, 4);
      g.fillStyle = 'rgba(255,220,170,.12)'; g.fillRect(0, r * rh + 4, w, 2);
    }
  }, repeat);
}

function stoneTex(repeat) {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#4a443c'; g.fillRect(0, 0, w, h);
    const rows = 3, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = -rnd() * 40;
      while (x < w) {
        const sw = 60 + rnd() * 50;
        const v = 120 + rnd() * 40;
        const cx = x + sw / 2, cy = r * rh + rh / 2;
        const gr = g.createRadialGradient(cx - sw * .15, cy - rh * .2, 2, cx, cy, sw * .6);
        gr.addColorStop(0, `rgb(${v + 30},${v + 22},${v + 8})`);
        gr.addColorStop(1, `rgb(${v - 35},${v - 40},${v - 46})`);
        g.fillStyle = gr;
        g.beginPath(); g.roundRect(x + 3, r * rh + 3, sw - 6, rh - 6, 16 + rnd() * 10); g.fill();
        for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(40,35,30,.15)'; g.fillRect(x + 8 + rnd() * (sw - 16), r * rh + 8 + rnd() * (rh - 16), 3, 3); }
        x += sw;
      }
    }
  }, repeat);
}


// 把一面墙按窗洞切成若干矩形
function splitWall(u0, u1, v0, v1, holes) {
  const us = [u0, u1], vs = [v0, v1];
  for (const h of holes) {
    for (const u of [h.u0, h.u1]) if (u > u0 && u < u1) us.push(u);
    for (const v of [h.v0, h.v1]) if (v > v0 && v < v1) vs.push(v);
  }
  const U = [...new Set(us)].sort((a, b) => a - b), Vv = [...new Set(vs)].sort((a, b) => a - b);
  const out = [];
  for (let j = 0; j < Vv.length - 1; j++) {
    let start = null;
    for (let i = 0; i <= U.length - 1; i++) {
      const cu = (U[i] + U[i + 1]) / 2, cv = (Vv[j] + Vv[j + 1]) / 2;
      const solid = i < U.length - 1 && !holes.some((h) => cu > h.u0 && cu < h.u1 && cv > h.v0 && cv < h.v1);
      if (solid && start === null) start = U[i];
      if (!solid && start !== null) { out.push([start, U[i], Vv[j], Vv[j + 1]]); start = null; }
    }
  }
  return out;
}

// 墙板：贴图按墙面坐标连续铺设
function panel(parent, u0, u1, v0, v1, depth, z, m, su = 2.4, sv = 1.6) {
  const geo = new THREE.BoxGeometry(u1 - u0, v1 - v0, depth);
  geo.translate((u0 + u1) / 2, (v0 + v1) / 2, z);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / su, p.getY(i) / sv);
  const mesh = new THREE.Mesh(geo, m);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

// 室内与室外木屋是同一座房子：+Z 为正面入口墙，-X 为左侧墙
export function createCabinInterior(scene, exterior) {
  const { width: W, depth: D, height: H } = SCALE.cabin;
  const RIDGE = CABIN_RIDGE;
  const roofY = (x) => RIDGE - (RIDGE - H) * Math.abs(x) / (W / 2);
  const room = new THREE.Group();
  room.name = 'cabinInterior';
  room.position.set(CABIN_ORIGIN.x, CABIN_ORIGIN.y, CABIN_ORIGIN.z);
  exterior.holder.add(room);
  const yaw = exterior.yaw;

  const floorM = mat(0xffffff, { map: woodTex(0x9a6c44, [1.5, 1.5]) });
  const darkWood = mat(0x5e3b22);
  const beamM = mat(0xffffff, { map: timberTex(0x5a3a22, false, [1, 1]) });
  const midWood = mat(0xffffff, { map: woodTex(0x9a6a42, [1, 1]) });
  const linen = mat(0xf4eee2, { roughness: 0.95 });
  const plankM = mat(0xffffff, { map: timberTex(0x8a5e3a, false, [1, 1]), roughness: 0.9 });
  const stoneM = mat(0xffffff, { map: stoneTex([1, 1]), roughness: 1 });

  box(room, W + 0.06, 0.1, D + 0.06, floorM, 0, -0.05, 0);
  const walls = new THREE.Group(); room.add(walls);
  const STONE = 0.5;
  const WIN = CABIN_WINDOWS;
  // 四面墙：下段石砌墙裙，上段木板，窗洞与外观一一对齐
  const wall = (len, x, z, ry, wins, low = []) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; walls.add(g);
    g.updateMatrix();
    const inv = g.matrix.clone().invert();
    const holes = wins.map((w) => {
      const c = new THREE.Vector3(w.ix, w.iy, w.iz).applyMatrix4(inv);
      return { u0: c.x - w.w / 2, u1: c.x + w.w / 2, v0: c.y - w.h / 2, v1: c.y + w.h / 2 };
    });
    for (const [a, b, c, d] of splitWall(-len / 2, len / 2, STONE, H, holes)) panel(g, a, b, c, d, 0.03, -0.015, plankM);
    const lowHoles = holes.slice(holes.length - low.length);
    for (const [a, b, c, d] of splitWall(-len / 2, len / 2, 0, STONE, lowHoles)) {
      panel(g, a, b, c, d, 0.06, 0.0, stoneM, 1.1, STONE);
      box(g, b - a, 0.05, 0.07, darkWood, (a + b) / 2, STONE + 0.025, 0.01);
    }
    box(g, len, 0.12, 0.1, beamM, 0, H - 0.06, 0.02);
    return g;
  };
  wall(W + 0.06, 0, -D / 2, 0, []);
  const DR = { x0: CABIN_DOOR.x0 - CABIN_ORIGIN.x, x1: CABIN_DOOR.x1 - CABIN_ORIGIN.x, y0: CABIN_DOOR.y0 - CABIN_ORIGIN.y, y1: CABIN_DOOR.y1 - CABIN_ORIGIN.y, z: CABIN_DOOR.z - CABIN_ORIGIN.z };
  const doorHole = { ix: (DR.x0 + DR.x1) / 2, iy: DR.y1 / 2, iz: D / 2, w: DR.x1 - DR.x0, h: DR.y1 };
  wall(W + 0.06, 0, D / 2, Math.PI, [WIN.front, doorHole], [doorHole]);
  wall(D, -W / 2, 0, Math.PI / 2, [WIN.left]);
  wall(D, W / 2, 0, -Math.PI / 2, [WIN.right]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(room, 0.12, H, 0.12, beamM, sx * (W / 2 - 0.05), H / 2, sz * (D / 2 - 0.05));

  // 山墙：前山墙留出阁楼窗洞
  const gableM = mat(0xffffff, { map: timberTex(0x8a5e3a, true, [1, 1]), roughness: 0.9 });
  for (const sz of [-1, 1]) {
    const s = new THREE.Shape();
    s.moveTo(-W / 2 - 0.03, H); s.lineTo(W / 2 + 0.03, H); s.lineTo(0, RIDGE + 0.03); s.closePath();
    if (sz > 0) {
      const w = WIN.attic, hp = new THREE.Path();
      hp.moveTo(w.ix - w.w / 2, w.iy - w.h / 2); hp.lineTo(w.ix - w.w / 2, w.iy + w.h / 2);
      hp.lineTo(w.ix + w.w / 2, w.iy + w.h / 2); hp.lineTo(w.ix + w.w / 2, w.iy - w.h / 2); hp.closePath();
      s.holes.push(hp);
    }
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false });
    const gp = geo.attributes.position, guv = geo.attributes.uv;
    for (let i = 0; i < gp.count; i++) guv.setXY(i, gp.getX(i) / 2.4, gp.getY(i) / 1.6);
    const m = new THREE.Mesh(geo, gableM);
    m.position.z = sz < 0 ? -D / 2 - 0.03 : D / 2;
    m.receiveShadow = true; m.castShadow = true; walls.add(m);
  }
  // 坡屋顶内衬 + 外露椽子 + 屋脊梁
  const slope = Math.atan2(RIDGE - H, W / 2), slen = Math.hypot(W / 2, RIDGE - H);
  const roofM = mat(0xffffff, { map: timberTex(0x7a5232, false, [D / 2, 1.6]), roughness: 0.95 });
  for (const sx of [-1, 1]) {
    const r = box(room, slen + 0.06, 0.04, D + 0.06, roofM, sx * W / 4, (H + RIDGE) / 2 + 0.02, 0);
    r.rotation.z = -sx * slope;
    for (let i = 0; i <= 5; i++) {
      const z = -D / 2 + 0.15 + i * (D - 0.3) / 5;
      const rf = box(room, slen, 0.11, 0.08, beamM, sx * (W / 4 - Math.sin(slope) * 0.06), (H + RIDGE) / 2 - Math.cos(slope) * 0.06, z);
      rf.rotation.z = -sx * slope;
    }
    const purlin = box(room, 0.08, 0.1, D, beamM, sx * W / 4, (H + RIDGE) / 2 - 0.13, 0);
    purlin.rotation.z = -sx * slope;
  }
  box(room, 0.14, 0.16, D, beamM, 0, RIDGE - 0.1, 0);
  for (const z of [-0.8, 0.5]) {
    const ty = H + 0.55, tw = W * (RIDGE - ty) / (RIDGE - H);
    box(room, tw, 0.1, 0.1, beamM, 0, ty, z);
    box(room, 0.08, RIDGE - ty - 0.08, 0.08, beamM, 0, (RIDGE + ty) / 2, z);
  }

  const glow = glowTexture();
  const glassM = new THREE.MeshPhysicalMaterial({
    color: 0xdff2ff, transparent: true, opacity: 0.14, roughness: 0.06, metalness: 0,
    clearcoat: 1, clearcoatRoughness: 0.05, specularIntensity: 1, reflectivity: 0.6,
    side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.2,
  });
  const revealM = mat(0x6e4a2c);
  // 真实窗洞：窗套贯通内外墙，玻璃两面通透
  const windows = {};
  const windowAt = (w) => {
    const win = new THREE.Group();
    const ry = w.wall === 'front' ? Math.PI : w.wall === 'left' ? Math.PI / 2 : -Math.PI / 2;
    // 以室内墙面为原点，+Z 朝室内
    const px = w.wall === 'front' ? w.ix : w.wall === 'left' ? -W / 2 : W / 2;
    const pz = w.wall === 'front' ? D / 2 : w.iz;
    win.position.set(px, w.iy, pz); win.rotation.y = ry; room.add(win);
    const depth = w.wall === 'front' ? w.iz - D / 2 : w.wall === 'left' ? -W / 2 - w.ix : w.ix - W / 2;
    const { w: ww, h } = w;
    const t = 0.025, dz = depth + 0.02, mz = -depth / 2;
    box(win, ww + t * 2, t, dz, revealM, 0, h / 2 + t / 2, mz);
    box(win, ww + t * 2, t, dz, revealM, 0, -h / 2 - t / 2, mz);
    for (const s of [-1, 1]) box(win, t, h, dz, revealM, s * (ww / 2 + t / 2), 0, mz);
    // 室内窗框
    box(win, ww + 0.12, 0.06, 0.05, darkWood, 0, h / 2 + 0.03, 0.025);
    box(win, ww + 0.18, 0.05, 0.12, darkWood, 0, -h / 2 - 0.025, 0.05);
    for (const s of [-1, 1]) box(win, 0.06, h, 0.05, darkWood, s * (ww / 2 + 0.03), 0, 0.025);
    // 十字窗棂与玻璃
    const gz = -depth + 0.015;
    box(win, 0.035, h, 0.035, darkWood, 0, 0, gz);
    box(win, ww, 0.035, 0.035, darkWood, 0, 0, gz);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(ww, h), glassM);
    glass.position.z = gz; glass.renderOrder = 3;
    win.add(glass);
    windows[w.name] = win;
    return win;
  };
  for (const w of Object.values(WIN)) if (w.name !== 'door') windowAt(w);

  // 前墙左侧木门（上部窗洞与外观对齐）
  const doorX = CABIN_DOOR_X - CABIN_ORIGIN.x;
  const DW = DR.x1 - DR.x0, DH = DR.y1;
  const frameG = new THREE.Group(); frameG.position.set(doorX, 0, D / 2); frameG.rotation.y = Math.PI; room.add(frameG);
  const fd = DR.z - D / 2 + 0.03;
  for (const s of [-1, 1]) {
    box(frameG, 0.08, DH + 0.08, 0.1, darkWood, s * (DW / 2 + 0.04), (DH + 0.08) / 2, 0.04);
    box(frameG, 0.08, DH + 0.04, fd, revealM, s * (DW / 2 + 0.035), (DH + 0.04) / 2, -fd / 2 + 0.01);
  }
  box(frameG, DW + 0.16, 0.08, 0.1, darkWood, 0, DH + 0.04, 0.04);
  box(frameG, DW + 0.1, 0.06, fd, revealM, 0, DH + 0.025, -fd / 2 + 0.01);
  box(frameG, DW, 0.04, fd + 0.04, darkWood, 0, -0.02, -fd / 2);
  // 可开合的门扇：外观门板与室内门板一起绕铰链转动
  const hinge = new THREE.Group(); hinge.position.set(DR.x1, 0, DR.z - 0.03); room.add(hinge);
  const leaf = new THREE.Group(); leaf.position.set(-DR.x1, 0, -(DR.z - 0.03)); hinge.add(leaf);
  const door = new THREE.Group(); door.position.set(doorX, 0, DR.z - 0.06); door.rotation.y = Math.PI; leaf.add(door);
  const w0 = WIN.door, wu = -(w0.ix - doorX);
  const dh = [{ u0: wu - w0.w / 2, u1: wu + w0.w / 2, v0: w0.iy - w0.h / 2, v1: w0.iy + w0.h / 2 }];
  const doorM = mat(0xffffff, { map: timberTex(0x7a4e2c, true, [1, 1]) });
  for (const [a, b, c, d] of splitWall(-DW / 2 - 0.01, DW / 2 + 0.01, DR.y0, DH + 0.01, dh)) panel(door, a, b, c, d, 0.05, -0.025, doorM, 1.2, 1.6);
  box(frameG, DW, DR.y0 + 0.01, fd, darkWood, 0, DR.y0 / 2 - 0.005, -fd / 2 + 0.01);
  for (const y of [0.35, 0.85]) box(door, DW - 0.12, 0.06, 0.03, darkWood, 0, y, 0.015);
  box(door, 0.04, 0.12, 0.05, mat(0x3a3430, { metalness: 0.4, roughness: 0.5 }), 0.26, 0.8, 0.03);
  const dg = new THREE.Group(); dg.position.set(w0.ix, w0.iy, DR.z - 0.03); leaf.add(dg);
  box(dg, 0.03, w0.h, 0.05, darkWood, 0, 0, 0);
  box(dg, w0.w, 0.03, 0.05, darkWood, 0, 0, 0);
  const dglass = new THREE.Mesh(new THREE.PlaneGeometry(w0.w, w0.h), glassM); dglass.renderOrder = 3; dg.add(dglass);
  windows.door = dg;
  const ext = exterior.inner.getObjectByName('cabin_door');
  if (ext) { room.updateMatrixWorld(true); leaf.attach(ext); }
  let doorOpen = 0;
  const setDoor = (v) => { doorOpen = v; hinge.rotation.y = -v * 1.65; };
  box(room, 0.8, 0.015, 0.4, mat(0x8a6a48, { roughness: 1 }), doorX, 0.008, D / 2 - 0.3).castShadow = false;

  const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, color: 0xffc880, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }));
  patch.position.set(WIN.front.ix - 0.1, 0.02, D / 2 - 0.9); patch.renderOrder = 4;
  room.add(patch);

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


  const rx = -0.15, rz = 0.75;
  box(room, 1.2, 0.012, 0.84, mat(0xffffff, { map: rugTex, roughness: 1 }), rx, 0.006, rz);
  const fringe = mat(0xefe0c0, { roughness: 1 });
  for (const s of [-1, 1]) for (let i = 0; i < 15; i++) box(room, 0.05, 0.006, 0.015, fringe, rx + s * 0.625, 0.003, rz - 0.39 + i * 0.055).castShadow = false;

  // 床：床头靠后墙，长边沿 Z
  const B = SCALE.bed;
  const bed = new THREE.Group();
  bed.position.set(W / 2 - B.width / 2 - 0.08, 0, -D / 2 + B.length / 2 + 0.08);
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



  // 床头柜在床的左侧
  const bedSide = -1;
  const ns = new THREE.Group();
  ns.position.set(bed.position.x + bedSide * (B.width / 2 + 0.32), 0, -D / 2 + 0.32);
  room.add(ns);
  box(ns, 0.5, 0.5, 0.46, midWood, 0, 0.25, 0, 0.015);
  box(ns, 0.54, 0.04, 0.5, darkWood, 0, 0.52, 0, 0.01);
  box(ns, 0.4, 0.14, 0.02, darkWood, 0, 0.36, 0.235);
  const hatAnchor = new THREE.Vector3(ns.position.x, 0.54, ns.position.z);
  const sandalAnchor = new THREE.Vector3(bed.position.x + bedSide * (B.width / 2 + 0.3), 0, bed.position.z + 0.55);

  // 左窗下的书桌与椅子
  const DK = SCALE.desk;
  const desk = new THREE.Group();
  desk.position.set(-W / 2 + DK.depth / 2 + 0.06, 0, WIN.left.iz - 0.25);
  desk.rotation.y = Math.PI / 2;
  room.add(desk);
  box(desk, DK.width, 0.04, DK.depth, midWood, 0, DK.height - 0.02, 0, 0.01);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(desk, 0.045, DK.height - 0.04, 0.045, darkWood, sx * (DK.width / 2 - 0.045), (DK.height - 0.04) / 2, sz * (DK.depth / 2 - 0.045));
  box(desk, 0.26, 0.035, 0.19, mat(0x4f7a8a), 0.28, DK.height + 0.018, -0.06, 0.005);
  box(desk, 0.21, 0.028, 0.16, mat(0xb85c48), 0.27, DK.height + 0.05, -0.06, 0.005);
  const lx = -0.33;
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.03, 16), darkWood);
  lampBase.position.set(lx, DK.height + 0.015, -0.1); desk.add(lampBase);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8), darkWood);
  stem.position.set(lx, DK.height + 0.14, -0.1); desk.add(stem);
  const shadeM = mat(0xf6dcaa, { emissive: 0xffb860, emissiveIntensity: 1.4, side: THREE.DoubleSide });
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.14, 20, 1, true), shadeM);
  shade.position.set(lx, DK.height + 0.3, -0.1); desk.add(shade);

  const C = SCALE.chair;
  const chair = new THREE.Group();
  chair.position.set(desk.position.x + DK.depth / 2 + 0.36, 0, desk.position.z);
  chair.rotation.y = -Math.PI / 2; // 面朝书桌 (-X)
  room.add(chair);
  box(chair, C.width, 0.035, C.depth, midWood, 0, C.seat - 0.0175, 0, 0.01);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const hh = sz < 0 ? C.back : C.seat - 0.035;
    box(chair, 0.035, hh, 0.035, darkWood, sx * (C.width / 2 - 0.025), hh / 2, sz * (C.depth / 2 - 0.025));
  }
  box(chair, C.width - 0.04, 0.1, 0.03, midWood, 0, C.back - 0.07, -C.depth / 2 + 0.025, 0.01);
  box(chair, C.width - 0.04, 0.07, 0.03, midWood, 0, C.seat + 0.12, -C.depth / 2 + 0.025, 0.01);

  // 后墙左侧书架
  const shelf = new THREE.Group(); shelf.position.set(-W / 2 + 0.62, 0, -D / 2 + 0.2); room.add(shelf);
  box(shelf, 0.7, 1.0, 0.03, midWood, 0, 0.5, -0.135);
  for (const s of [-1, 1]) box(shelf, 0.04, 1.0, 0.3, midWood, s * 0.33, 0.5, 0);
  for (let r = 0; r < 4; r++) box(shelf, 0.7, 0.04, 0.3, midWood, 0, 0.04 + r * 0.31, 0);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) {
    const bh = 0.18 + rnd() * 0.07;
    box(shelf, 0.07, bh, 0.2, mat([0x8c4a3c, 0x4d6f7a, 0xc9a24a, 0x5f7a4a][(i + r) % 4]), -0.22 + i * 0.1, 0.06 + r * 0.31 + bh / 2, 0.0);
  }
  // 前窗下的矮柜与绿植
  const chest = new THREE.Group(); chest.position.set(WIN.front.ix + 0.05, 0, D / 2 - 0.27); room.add(chest);
  box(chest, 0.8, 0.42, 0.4, midWood, 0, 0.21, 0, 0.015);
  box(chest, 0.84, 0.04, 0.44, darkWood, 0, 0.44, 0, 0.01);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.16, 16), mat(0xb86a48));
  pot.position.set(chest.position.x + 0.22, 0.54, chest.position.z); room.add(pot);
  const leafM = mat(0x5d8a4a);
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), leafM);
    const a = i * 0.9;
    leaf.scale.set(0.5, 1.6, 0.3);
    leaf.position.set(pot.position.x + Math.cos(a) * 0.05, 0.72 + (i % 3) * 0.04, pot.position.z + Math.sin(a) * 0.05);
    leaf.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * 0.5);
    room.add(leaf);
  }

  const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb050, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  lampGlow.position.set(lx, DK.height + 0.28, -0.1); lampGlow.scale.setScalar(0.6);
  desk.add(lampGlow);

  // 床头壁灯（不占用床头柜上放帽子的位置）
  const sconce = new THREE.Group(); sconce.position.set(ns.position.x, 1.2, -D / 2); room.add(sconce);
  box(sconce, 0.1, 0.16, 0.03, darkWood, 0, 0, 0.015, 0.01);
  box(sconce, 0.025, 0.025, 0.16, darkWood, 0, 0, 0.09);
  const sShade = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.14, 20, 1, true), shadeM);
  sShade.position.set(0, 0.06, 0.18); sconce.add(sShade);
  const sGlow = new THREE.Sprite(lampGlow.material);
  sGlow.position.set(0, 0.05, 0.22); sGlow.scale.setScalar(0.7); sconce.add(sGlow);

  // 吊灯
  const pendant = new THREE.Group(); pendant.position.set(0, H + 0.55, 0.5); room.add(pendant);
  box(pendant, 0.015, 0.4, 0.015, darkWood, 0, -0.22, 0);
  const pShade = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 0.16, 20, 1, true), shadeM);
  pShade.position.y = -0.48; pendant.add(pShade);
  const pGlow = new THREE.Sprite(lampGlow.material); pGlow.position.y = -0.52; pGlow.scale.setScalar(0.8); pendant.add(pGlow);

  // 海岛画框
  const frame = (x, y, z, ry, w, h, paint) => {
    const map = paint();
    const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; room.add(f);
    box(f, w + 0.08, h + 0.08, 0.04, darkWood, 0, 0, 0.02, 0.01);
    box(f, w, h, 0.01, mat(0xf6efe0), 0, 0, 0.042);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), mat(0xffffff, { map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.18, roughness: 0.9 }));
    pic.position.z = 0.049; f.add(pic);
  };
  frame(bed.position.x, 1.55, -D / 2, 0, 0.8, 0.62, PAINTINGS.sunsetLighthouse);
  frame(shelf.position.x, 1.55, -D / 2, 0, 0.76, 0.58, PAINTINGS.palmBeach);
  frame(W / 2, 1.45, -D / 2 + 0.62, -Math.PI / 2, 0.7, 0.54, PAINTINGS.skippingStones);

  // 室内暖光：范围限制在屋内，避免照亮屋外草地
  const key = new THREE.PointLight(0xffd2a0, 7, 4.2, 1.2);
  key.position.set(0, H - 0.15, 0.3);
  room.add(key);
  const fill = new THREE.PointLight(0xffc890, 3, 3.2, 1.3);
  fill.position.set(0.3, 1.5, -1.0);
  room.add(fill);
  const lampL = new THREE.PointLight(0xffb860, 2.2, 2.4, 1.5);
  lampL.position.set(desk.position.x + 0.1, DK.height + 0.35, desk.position.z - lx);
  room.add(lampL);

  room.updateMatrixWorld(true);
  const M = room.matrixWorld.clone(), MI = M.clone().invert();
  const O = room.getWorldPosition(new THREE.Vector3());
  const toWorld = (v) => v.clone().applyMatrix4(M);
  const _l = new THREE.Vector3();
  const toLocal = (v) => _l.copy(v).applyMatrix4(MI);

  const obstacles = [
    { x: bed.position.x, z: bed.position.z, hx: B.width / 2, hz: B.length / 2 },
    { x: ns.position.x, z: ns.position.z, hx: 0.27, hz: 0.25 },
    { x: desk.position.x, z: desk.position.z, hx: DK.depth / 2, hz: DK.width / 2 },
    { x: chair.position.x, z: chair.position.z, hx: C.depth / 2, hz: C.width / 2 },
    { x: shelf.position.x, z: shelf.position.z, hx: 0.35, hz: 0.16 },
    { x: chest.position.x, z: chest.position.z, hx: 0.42, hz: 0.22 },
  ];
  const _p = new THREE.Vector3();
  function canWalk(fx, fz, x, z) {
    const l = toLocal(_p.set(x, O.y, z)), r = SCALE.child.radius;
    if (Math.abs(l.x) > W / 2 - r - 0.05 || Math.abs(l.z) > D / 2 - r - 0.06) return false;
    return !obstacles.some((o) => Math.abs(l.x - o.x) < o.hx + r && Math.abs(l.z - o.z) < o.hz + r);
  }
  function clampCamera(p) {
    const l = toLocal(p);
    l.x = THREE.MathUtils.clamp(l.x, -W / 2 + 0.16, W / 2 - 0.16);
    l.z = THREE.MathUtils.clamp(l.z, -D / 2 + 0.16, D / 2 - 0.16);
    const top = Math.min(H + 0.3, roofY(l.x) - 0.3);
    l.y = THREE.MathUtils.clamp(l.y, 0.25, Math.max(H - 0.25, top));
    return p.copy(l).applyMatrix4(M);
  }
  function setTime(k) {
    const dusk = k === 'dusk';
    key.intensity = dusk ? 11 : 7;
    fill.intensity = dusk ? 4 : 3;
    patch.visible = !dusk;
  }

  return {
    room, bed, mattress, pillow, quilt, chair, desk, nightstand: ns, bedSide, chairSide: 0.5, yaw, windows, glassM,
    toWorld, toLocal: (v) => v.clone().applyMatrix4(MI), setTime,
    drapeQuilt, foldQuilt, canWalk, clampCamera, jumpV: 3.6, setDoor, get doorOpen() { return doorOpen; },
    getTerrainHeight: () => O.y,
    hatAnchor: toWorld(hatAnchor),
    sandalAnchor: toWorld(sandalAnchor),
    entry: toWorld(new THREE.Vector3(doorX + 0.15, 0, D / 2 - 0.8)),
    exit: toWorld(new THREE.Vector3(doorX, 0, D / 2 - 0.3)),
  };
}
