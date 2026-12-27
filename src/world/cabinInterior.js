import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SCALE } from '../config/scale.js';
import { glowTexture } from './island.js';
import { PAINTINGS } from './paintings.js';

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

function viewTexture(kind) {
  return canvasTex(256, 256, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, '#86bfe0'); sky.addColorStop(1, '#fbe8c8');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(40 + i * 60, 40 + (i % 2) * 22, 34, 10, 0, 0, 7); g.fill(); }
    if (kind === 'sea') {
      const sea = g.createLinearGradient(0, h * 0.55, 0, h);
      sea.addColorStop(0, '#4f8fbf'); sea.addColorStop(0.6, '#7fd0c8'); sea.addColorStop(1, '#e8cf9e');
      g.fillStyle = sea; g.fillRect(0, h * 0.55, w, h * 0.45);
      g.fillStyle = 'rgba(255,255,255,.6)';
      for (let i = 0; i < 14; i++) g.fillRect(rnd() * w, h * 0.6 + rnd() * 50, 12 + rnd() * 18, 2);
      g.fillStyle = '#e6c896'; g.beginPath(); g.ellipse(w * 0.5, h * 1.02, w * 0.7, 34, 0, Math.PI, 0); g.fill();
    } else if (kind === 'hill') {
      g.fillStyle = '#7f9a5a'; g.beginPath(); g.moveTo(0, h * 0.62); g.quadraticCurveTo(w * 0.4, h * 0.4, w, h * 0.6); g.lineTo(w, h); g.lineTo(0, h); g.fill();
      // 灯塔
      g.fillStyle = '#f2ece0'; g.fillRect(w * 0.62, h * 0.18, 22, h * 0.34);
      g.fillStyle = '#c0503e'; g.fillRect(w * 0.62, h * 0.28, 22, 10); g.fillRect(w * 0.62, h * 0.4, 22, 10);
      g.fillStyle = '#ffd27a'; g.fillRect(w * 0.62 + 4, h * 0.13, 14, 12);
      g.fillStyle = '#5a4a40'; g.beginPath(); g.moveTo(w * 0.62 - 2, h * 0.13); g.lineTo(w * 0.62 + 11, h * 0.08); g.lineTo(w * 0.62 + 24, h * 0.13); g.fill();
      for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#a89c88' : '#8e8474'; g.beginPath(); g.ellipse(rnd() * w, h * 0.7 + rnd() * 60, 22 + rnd() * 16, 12, 0, 0, 7); g.fill(); }
      g.fillStyle = '#c8b48e';
      for (let i = 0; i < 6; i++) g.fillRect(w * 0.3 + i * 6, h - 14 - i * 16, 46 - i * 4, 8);
    } else if (kind === 'palm') {
      g.fillStyle = '#5a9cc4'; g.fillRect(0, h * 0.6, w, h * 0.4);
      g.fillStyle = '#6f8f4a'; g.fillRect(0, h * 0.82, w, h * 0.2);
      g.strokeStyle = '#7a5a3a'; g.lineWidth = 10; g.beginPath(); g.moveTo(w * 0.3, h); g.quadraticCurveTo(w * 0.4, h * 0.5, w * 0.45, h * 0.25); g.stroke();
      g.strokeStyle = '#3f7a3a'; g.lineWidth = 9;
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; g.beginPath(); g.moveTo(w * 0.45, h * 0.25); g.quadraticCurveTo(w * 0.45 + Math.cos(a) * 40, h * 0.25 + Math.sin(a) * 20 - 15, w * 0.45 + Math.cos(a) * 70, h * 0.25 + Math.sin(a) * 30 + 15); g.stroke(); }
    }
    // 暖色玻璃光晕
    const warm = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7);
    warm.addColorStop(0, 'rgba(255,220,140,.18)'); warm.addColorStop(1, 'rgba(255,180,90,.38)');
    g.fillStyle = warm; g.fillRect(0, 0, w, h);
  });
}

// 室内与室外木屋同向：+Z 为正面入口墙，-X 为左侧墙
export function createCabinInterior(scene) {
  const { width: W, depth: D, height: H } = SCALE.cabin;
  const RIDGE = H + 2.1;
  const roofY = (x) => RIDGE - (RIDGE - H) * Math.abs(x) / (W / 2);
  const room = new THREE.Group();
  room.name = 'cabinInterior';
  room.position.set(0, 60, 0);
  room.visible = false;
  scene.add(room);

  const floorM = mat(0xffffff, { map: woodTex(0x9a6c44, [2, 2]) });
  const darkWood = mat(0x5e3b22);
  const beamM = mat(0xffffff, { map: timberTex(0x5a3a22, false, [1, 1]) });
  const midWood = mat(0xffffff, { map: woodTex(0x9a6a42, [1, 1]) });
  const linen = mat(0xf4eee2, { roughness: 0.95 });
  const plank = (len, vertical = false) => mat(0xffffff, { map: timberTex(0x8a5e3a, vertical, [len / 2.4, 1.4]), roughness: 0.9 });

  box(room, W, 0.1, D, floorM, 0, -0.05, 0);
  const walls = new THREE.Group(); room.add(walls);
  const STONE = 0.55;
  // 四面墙：下段石砌墙裙，上段风化木板
  const wall = (len, x, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; walls.add(g);
    box(g, len, H - STONE, 0.1, plank(len), 0, STONE + (H - STONE) / 2, -0.05);
    box(g, len, STONE, 0.14, mat(0xffffff, { map: stoneTex([len / 1.1, 1]), roughness: 1 }), 0, STONE / 2, -0.04);
    box(g, len, 0.06, 0.1, darkWood, 0, STONE + 0.03, 0.0);
    box(g, len, 0.14, 0.12, beamM, 0, H - 0.07, 0.02);
    return g;
  };
  wall(W + 0.2, 0, -D / 2, 0);            // 后墙
  wall(W + 0.2, 0, D / 2, Math.PI);       // 前墙
  wall(D, -W / 2, 0, Math.PI / 2);        // 左墙
  wall(D, W / 2, 0, -Math.PI / 2);        // 右墙
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(room, 0.16, H, 0.16, beamM, sx * (W / 2 - 0.06), H / 2, sz * (D / 2 - 0.06));

  // 山墙
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-W / 2 - 0.1, H); gableShape.lineTo(W / 2 + 0.1, H); gableShape.lineTo(0, RIDGE + 0.08); gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.1, bevelEnabled: false });
  const gp = gableGeo.attributes.position, guv = gableGeo.attributes.uv;
  for (let i = 0; i < gp.count; i++) guv.setXY(i, gp.getX(i) / 2.4, gp.getY(i) / 1.6);
  const gableM = mat(0xffffff, { map: timberTex(0x8a5e3a, true, [1, 1]), roughness: 0.9 });
  for (const sz of [-1, 1]) {
    const m = new THREE.Mesh(gableGeo, gableM);
    m.position.z = sz < 0 ? -D / 2 - 0.1 : D / 2;
    m.receiveShadow = true; walls.add(m);
  }
  // 坡屋顶：木板 + 外露椽子 + 屋脊梁
  const slope = Math.atan2(RIDGE - H, W / 2), slen = Math.hypot(W / 2, RIDGE - H);
  const roofM = mat(0xffffff, { map: timberTex(0x7a5232, false, [D / 2, 1.6]), roughness: 0.95 });
  for (const sx of [-1, 1]) {
    const r = box(room, slen + 0.2, 0.08, D + 0.2, roofM, sx * W / 4, (H + RIDGE) / 2 + 0.04, 0);
    r.rotation.z = -sx * slope; r.castShadow = false;
    for (let i = 0; i <= 5; i++) {
      const z = -D / 2 + 0.15 + i * (D - 0.3) / 5;
      const rf = box(room, slen, 0.14, 0.1, beamM, sx * (W / 4 - Math.sin(slope) * 0.07), (H + RIDGE) / 2 - Math.cos(slope) * 0.07, z);
      rf.rotation.z = -sx * slope;
    }
    const purlin = box(room, 0.1, 0.12, D, beamM, sx * W / 4, (H + RIDGE) / 2 - 0.16, 0);
    purlin.rotation.z = -sx * slope;
  }
  box(room, 0.18, 0.2, D, beamM, 0, RIDGE - 0.12, 0);
  // 系梁
  for (const z of [-0.7, 0.7]) {
    const ty = H + 0.75, tw = W * (RIDGE - ty) / (RIDGE - H);
    box(room, tw, 0.12, 0.12, beamM, 0, ty, z);
    box(room, 0.1, RIDGE - ty - 0.1, 0.1, beamM, 0, (RIDGE + ty) / 2, z);
  }

  const glow = glowTexture();
  const shaftMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vUv; void main(){ float a = sin(vUv.x*3.1416) * smoothstep(0., .12, vUv.y) * pow(1.-vUv.y, 1.3) * .2; gl_FragColor=vec4(vec3(1.,.82,.55), a); }',
  });

  const views = { sea: viewTexture('sea'), hill: viewTexture('hill'), palm: viewTexture('palm'), sky: viewTexture('sky') };
  // 四格窗，局部 +Z 朝向室内
  const windowAt = (x, y, z, ry, w, h, kind) => {
    const win = new THREE.Group(); win.position.set(x, y, z); win.rotation.y = ry; room.add(win);
    const glass = new THREE.MeshBasicMaterial({ map: views[kind], color: 0xfff2dc });
    box(win, w, h, 0.02, glass, 0, 0, 0.01).castShadow = false;
    box(win, w + 0.16, 0.08, 0.1, darkWood, 0, h / 2 + 0.04, 0.04);
    box(win, w + 0.24, 0.07, 0.18, darkWood, 0, -h / 2 - 0.035, 0.07);
    for (const s of [-1, 1]) box(win, 0.08, h, 0.1, darkWood, s * (w / 2 + 0.04), 0, 0.04);
    box(win, 0.04, h, 0.05, darkWood, 0, 0, 0.03);
    box(win, w, 0.04, 0.05, darkWood, 0, 0, 0.03);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffd9a0, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.position.set(0, 0, 0.12); sp.scale.set(w * 1.8, h * 1.8, 1);
    win.add(sp);
    return win;
  };
  const beam = (win, w, h, len, drop, drift = 0) => {
    for (const [ax, ay] of [[1, 0], [0, 1], [0.7, 0.7], [0.7, -0.7]]) {
      const x = ax * w / 2, y = ay * h / 2;
      const P = [[-x, -y, 0.05], [x, y, 0.05], [x * 1.8 + drift, y * 1.8 - drop, len], [-x * 1.8 + drift, -y * 1.8 - drop, len]];
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
      geo.setIndex([0, 1, 2, 0, 2, 3]);
      const m = new THREE.Mesh(geo, shaftMat); m.renderOrder = 5; win.add(m);
    }
  };

  // 前墙：左侧木门（上部四格玻璃），右侧四格窗
  const doorX = -1.05;
  const door = new THREE.Group(); door.position.set(doorX, 0, D / 2); door.rotation.y = Math.PI; room.add(door);
  const DW = 0.95, DH = 2.0;
  box(door, DW, DH, 0.06, mat(0xffffff, { map: timberTex(0x7a4e2c, true, [0.6, 1]) }), 0, DH / 2, 0.04);
  for (const s of [-1, 1]) box(door, 0.1, DH + 0.1, 0.14, darkWood, s * (DW / 2 + 0.05), (DH + 0.1) / 2, 0.05);
  box(door, DW + 0.2, 0.1, 0.14, darkWood, 0, DH + 0.05, 0.05);
  const dg = new THREE.Group(); dg.position.set(0, 1.55, 0.07); door.add(dg);
  box(dg, 0.46, 0.42, 0.02, new THREE.MeshBasicMaterial({ map: views.sea, color: 0xfff2dc }), 0, 0, 0).castShadow = false;
  box(dg, 0.54, 0.04, 0.04, darkWood, 0, 0.23, 0.01); box(dg, 0.54, 0.04, 0.04, darkWood, 0, -0.23, 0.01);
  for (const s of [-1, 1]) box(dg, 0.04, 0.46, 0.04, darkWood, s * 0.25, 0, 0.01);
  box(dg, 0.03, 0.42, 0.04, darkWood, 0, 0, 0.01); box(dg, 0.46, 0.03, 0.04, darkWood, 0, 0, 0.01);
  for (const y of [0.35, 1.05]) box(door, DW - 0.12, 0.07, 0.03, darkWood, 0, y, 0.08);
  box(door, 0.04, 0.14, 0.05, mat(0x3a3430, { metalness: 0.4, roughness: 0.5 }), -0.34, 0.95, 0.1);
  box(room, 0.9, 0.015, 0.45, mat(0x8a6a48, { roughness: 1 }), doorX, 0.008, D / 2 - 0.35).castShadow = false;

  const frontWin = windowAt(1.15, 1.45, D / 2, Math.PI, 0.9, 0.8, 'sea');
  beam(frontWin, 0.9, 0.8, 1.6, 1.0, 0.3);
  const gableWin = windowAt(0, H + 0.75, D / 2, Math.PI, 0.62, 0.62, 'sky');
  beam(gableWin, 0.62, 0.62, 2.8, 2.9, 0.4);
  const skyL = new THREE.SpotLight(0xffd49a, 6, 7, 0.32, 0.7, 1.2);
  skyL.position.set(0, H + 0.75, D / 2 - 0.1);
  skyL.target.position.set(-0.3, 0, -0.6);
  room.add(skyL, skyL.target);
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, color: 0xffc880, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }));
  patch.position.set(0.85, 0.02, 0.55); patch.renderOrder = 4;
  room.add(patch);

  // 左墙窗：望向石阶与灯塔
  const leftZ = -0.35;
  const leftWin = windowAt(-W / 2, 1.5, leftZ, Math.PI / 2, 0.9, 0.8, 'hill');
  beam(leftWin, 0.9, 0.8, 1.5, 1.0, -0.2);
  // 右墙窗：室外右侧同样有一扇四格窗
  const rightZ = 0;
  windowAt(W / 2, 1.5, rightZ, -Math.PI / 2, 0.9, 0.8, 'palm');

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

  const rx = -0.1, rz = 0.55;
  box(room, 1.7, 0.012, 1.2, mat(0xffffff, { map: rugTex, roughness: 1 }), rx, 0.006, rz);
  const fringe = mat(0xefe0c0, { roughness: 1 });
  for (const s of [-1, 1]) for (let i = 0; i < 22; i++) box(room, 0.06, 0.006, 0.015, fringe, rx + s * 0.88, 0.003, rz - 0.56 + i * 0.053).castShadow = false;

  // 床：床头靠后墙，长边沿 Z
  const B = SCALE.bed;
  const bed = new THREE.Group();
  bed.position.set(W / 2 - B.width / 2 - 0.12, 0, -D / 2 + B.length / 2 + 0.08);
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
  ns.position.set(bed.position.x + bedSide * (B.width / 2 + 0.36), 0, -D / 2 + 0.36);
  room.add(ns);
  box(ns, 0.54, 0.5, 0.5, midWood, 0, 0.25, 0, 0.015);
  box(ns, 0.58, 0.04, 0.54, darkWood, 0, 0.52, 0, 0.01);
  box(ns, 0.42, 0.14, 0.02, darkWood, 0, 0.36, 0.255);
  const hatAnchor = new THREE.Vector3(ns.position.x, 0.54, ns.position.z);
  const sandalAnchor = new THREE.Vector3(bed.position.x + bedSide * (B.width / 2 + 0.32), 0, bed.position.z + 0.55);

  // 左窗下的书桌与椅子
  const DK = SCALE.desk;
  const desk = new THREE.Group();
  desk.position.set(-W / 2 + DK.depth / 2 + 0.06, 0, leftZ);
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
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.14, 20, 1, true), mat(0xf6dcaa, { emissive: 0xffb860, emissiveIntensity: 1.1, side: THREE.DoubleSide }));
  shade.position.set(lx, DK.height + 0.3, -0.1); desk.add(shade);

  const C = SCALE.chair;
  const chair = new THREE.Group();
  chair.position.set(desk.position.x + DK.depth / 2 + 0.3, 0, desk.position.z);
  chair.rotation.y = -Math.PI / 2; // 面朝书桌 (-X)
  room.add(chair);
  box(chair, C.width, 0.035, C.depth, midWood, 0, C.seat - 0.0175, 0, 0.01);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const hh = sz < 0 ? C.back : C.seat - 0.035;
    box(chair, 0.035, hh, 0.035, darkWood, sx * (C.width / 2 - 0.025), hh / 2, sz * (C.depth / 2 - 0.025));
  }
  box(chair, C.width - 0.04, 0.1, 0.03, midWood, 0, C.back - 0.07, -C.depth / 2 + 0.025, 0.01);
  box(chair, C.width - 0.04, 0.07, 0.03, midWood, 0, C.seat + 0.12, -C.depth / 2 + 0.025, 0.01);

  // 后墙左侧书架与绿植
  const shelf = new THREE.Group(); shelf.position.set(-0.75, 0, -D / 2 + 0.22); room.add(shelf);
  box(shelf, 0.8, 1.1, 0.03, midWood, 0, 0.55, -0.145);
  for (const s of [-1, 1]) box(shelf, 0.04, 1.1, 0.32, midWood, s * 0.38, 0.55, 0);
  for (let r = 0; r < 4; r++) box(shelf, 0.8, 0.04, 0.32, midWood, 0, 0.04 + r * 0.35, 0);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
    const bh = 0.2 + rnd() * 0.08;
    box(shelf, 0.07, bh, 0.22, mat([0x8c4a3c, 0x4d6f7a, 0xc9a24a, 0x5f7a4a][(i + r) % 4]), -0.27 + i * 0.1, 0.06 + r * 0.35 + bh / 2, 0.0);
  }
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.26, 16), mat(0xb86a48));
  pot.position.set(-W / 2 + 0.32, 0.13, -D / 2 + 0.35); room.add(pot);
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat(0x5d8a4a));
    const a = i * 0.9;
    leaf.scale.set(0.5, 1.6, 0.3);
    leaf.position.set(pot.position.x + Math.cos(a) * 0.08, 0.42 + (i % 3) * 0.06, pot.position.z + Math.sin(a) * 0.08);
    leaf.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * 0.5);
    room.add(leaf);
  }
  // 前窗下的矮柜
  const chest = new THREE.Group(); chest.position.set(1.15, 0, D / 2 - 0.28); room.add(chest);
  box(chest, 0.8, 0.42, 0.4, midWood, 0, 0.21, 0, 0.015);
  box(chest, 0.84, 0.04, 0.44, darkWood, 0, 0.44, 0, 0.01);

  const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb050, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  lampGlow.position.set(lx, DK.height + 0.28, -0.1); lampGlow.scale.setScalar(0.6);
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
  const frame = (x, y, z, ry, w, h, paint) => {
    const map = paint();
    const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; room.add(f);
    box(f, w + 0.08, h + 0.08, 0.04, darkWood, 0, 0, 0.02, 0.01);
    box(f, w, h, 0.01, mat(0xf6efe0), 0, 0, 0.042);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), mat(0xffffff, { map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.12, roughness: 0.9 }));
    pic.position.z = 0.049; f.add(pic);
  };
  frame(bed.position.x, 1.62, -D / 2, 0, 0.9, 0.7, PAINTINGS.sunsetLighthouse);
  frame(-0.75, 1.72, -D / 2, 0, 0.86, 0.66, PAINTINGS.palmBeach);
  frame(W / 2, 1.55, -1.22, -Math.PI / 2, 0.8, 0.62, PAINTINGS.skippingStones);

  // 室内灯光
  const key = new THREE.PointLight(0xffdcb0, 11, 10, 1.3);
  key.position.set(0, 2.5, 0.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.01;
  room.add(key);
  const fill = new THREE.PointLight(0xffe0b0, 4, 8, 1.3);
  fill.position.set(0.6, 1.8, 1.3);
  room.add(fill);
  const loft = new THREE.PointLight(0xffd8a8, 3, 6, 1.3);
  loft.position.set(0, H + 0.6, -0.8);
  room.add(loft);
  const lampL = new THREE.PointLight(0xffb860, 2.2, 3.2, 1.5);
  lampL.position.set(desk.position.x + 0.1, DK.height + 0.35, desk.position.z - lx);
  room.add(lampL);

  room.updateMatrixWorld(true);
  const O = room.position;
  const toWorld = (v) => v.clone().add(O);

  const obstacles = [
    { x: bed.position.x, z: bed.position.z, hx: B.width / 2, hz: B.length / 2 },
    { x: ns.position.x, z: ns.position.z, hx: 0.29, hz: 0.27 },
    { x: desk.position.x, z: desk.position.z, hx: DK.depth / 2, hz: DK.width / 2 },
    { x: chair.position.x, z: chair.position.z, hx: C.depth / 2, hz: C.width / 2 },
    { x: shelf.position.x, z: shelf.position.z, hx: 0.4, hz: 0.18 },
    { x: pot.position.x, z: pot.position.z, hx: 0.15, hz: 0.15 },
    { x: chest.position.x, z: chest.position.z, hx: 0.42, hz: 0.22 },
  ];
  function canWalk(fx, fz, x, z) {
    const lx = x - O.x, lz = z - O.z, r = SCALE.child.radius;
    if (Math.abs(lx) > W / 2 - r - 0.03 || Math.abs(lz) > D / 2 - r - 0.03) return false;
    return !obstacles.some((o) => Math.abs(lx - o.x) < o.hx + r && Math.abs(lz - o.z) < o.hz + r);
  }
  function clampCamera(p) {
    p.x = THREE.MathUtils.clamp(p.x, O.x - W / 2 + 0.15, O.x + W / 2 - 0.15);
    p.z = THREE.MathUtils.clamp(p.z, O.z - D / 2 + 0.15, O.z + D / 2 - 0.15);
    const top = Math.min(H + 0.5, roofY(p.x - O.x) - 0.3);
    p.y = THREE.MathUtils.clamp(p.y, O.y + 0.25, O.y + Math.max(H - 0.25, top));
    return p;
  }

  return {
    room, bed, mattress, pillow, quilt, chair, desk, nightstand: ns, bedSide, chairSide: 0.5,
    drapeQuilt, foldQuilt, canWalk, clampCamera,
    getTerrainHeight: () => O.y,
    hatAnchor: toWorld(hatAnchor),
    sandalAnchor: toWorld(sandalAnchor),
    entry: toWorld(new THREE.Vector3(doorX, 0, D / 2 - 1.1)),
    exit: toWorld(new THREE.Vector3(doorX, 0, D / 2 - 0.3)),
  };
}
