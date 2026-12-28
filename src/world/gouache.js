import * as THREE from 'three';
import { rng, clamp } from './expansionLayout.js';

// 可平铺的手绘贴图画布
function canvas(S) {
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  const wrap = (x, y, r, fn) => {
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      if (x + ox < -r || x + ox > S + r || y + oy < -r || y + oy > S + r) continue;
      g.save(); g.translate(x + ox, y + oy); fn(); g.restore();
    }
  };
  return { c, g, wrap };
}
const rgb = (r, g, b) => 'rgb(' + Math.round(clamp(r, 0, 255)) + ',' + Math.round(clamp(g, 0, 255)) + ',' + Math.round(clamp(b, 0, 255)) + ')';
const grey = (v) => rgb(v, v, v);
function finish(c, srgb) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return t;
}
// 调色刀笔触：不规则的扁多边形
function knife(g, R, w, h, col, a, rot) {
  g.rotate(rot); g.globalAlpha = a; g.fillStyle = col;
  g.beginPath();
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = i / n * Math.PI * 2, k = 0.75 + R() * 0.35;
    g.lineTo(Math.cos(t) * w * k, Math.sin(t) * h * k);
  }
  g.closePath(); g.fill();
}
function grain(g, S, R, amt) {
  const img = g.getImageData(0, 0, S, S), D = img.data;
  for (let i = 0; i < D.length; i += 4) { const n = (R() - 0.5) * amt; D[i] += n; D[i + 1] += n; D[i + 2] += n; }
  g.putImageData(img, 0, 0);
}

// 峡谷岩壁：颜色 + 高度
let _rock = null;
export function canyonTextures() {
  if (_rock) return _rock;
  const S = 1024, R = rng(1414);
  const A = canvas(S), B = canvas(S);
  A.g.fillStyle = rgb(150, 136, 122); A.g.fillRect(0, 0, S, S);
  B.g.fillStyle = grey(128); B.g.fillRect(0, 0, S, S);
  const both = (x, y, r, fa, fb) => { A.wrap(x, y, r, fa); B.wrap(x, y, r, fb); };
  const pal = [[196, 170, 134], [168, 150, 130], [138, 126, 118], [112, 104, 112], [178, 146, 108]];
  // 大块岩面
  for (let i = 0; i < 160; i++) {
    const x = R() * S, y = R() * S, w = 40 + R() * 90, h = 60 + R() * 140, p = pal[Math.floor(R() * pal.length)], rot = (R() - 0.5) * 0.4, s = R() * 1e6;
    both(x, y, 240, () => knife(A.g, rng(s | 0), w, h, rgb(...p), 0.35, rot), () => knife(B.g, rng(s | 0), w, h, grey(p[0] * 0.85), 0.35, rot));
  }
  // 水平岩层
  for (let i = 0; i < 14; i++) {
    const y0 = R() * S, amp = 6 + R() * 10, ph = R() * 6, k = 1 + Math.floor(R() * 3);
    const line = (g, off, col, lw, a) => {
      g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw;
      for (const oy of [-S, 0, S]) {
        g.beginPath();
        for (let x = 0; x <= S; x += 16) g.lineTo(x, y0 + off + oy + Math.sin(x / S * Math.PI * 2 * k + ph) * amp);
        g.stroke();
      }
      g.globalAlpha = 1;
    };
    line(A.g, 0, rgb(78, 72, 92), 5, 0.35); line(A.g, 7, rgb(214, 190, 150), 6, 0.3);
    line(B.g, 0, grey(40), 6, 0.6); line(B.g, 8, grey(210), 8, 0.4);
  }
  // 中小笔触
  for (let i = 0; i < 1400; i++) {
    const x = R() * S, y = R() * S, vert = R() < 0.7;
    const w = vert ? 4 + R() * 14 : 20 + R() * 50, h = vert ? 20 + R() * 60 : 3 + R() * 8;
    const p = pal[Math.floor(R() * pal.length)], rot = (R() - 0.5) * 0.5, s = (R() * 1e6) | 0;
    both(x, y, 90, () => knife(A.g, rng(s), w, h, rgb(...p), 0.28, rot), () => knife(B.g, rng(s), w, h, grey(p[0] * 0.85), 0.25, rot));
  }
  // 竖向裂缝
  for (let i = 0; i < 26; i++) {
    const x0 = R() * S, y0 = R() * S, pts = [[0, 0]];
    let x = 0, y = 0; const n = 6 + Math.floor(R() * 8);
    for (let k = 0; k < n; k++) { x += (R() - 0.5) * 22; y += 18 + R() * 20; pts.push([x, y]); }
    const draw = (g, o, col, lw, a) => { g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([a1, b1]) => g.lineTo(a1 + o, b1)); g.stroke(); };
    both(x0, y0, 500, () => { draw(A.g, 0, rgb(66, 60, 84), 4, 0.6); draw(A.g, 5, rgb(220, 196, 156), 3, 0.35); },
      () => { draw(B.g, 0, grey(20), 5, 0.8); draw(B.g, 6, grey(220), 5, 0.4); });
  }
  // 地衣与苔点
  for (let i = 0; i < 220; i++) {
    const x = R() * S, y = R() * S, r = 3 + R() * 10, col = R() < 0.6 ? rgb(118, 132, 70) : rgb(176, 170, 120), s = (R() * 1e6) | 0;
    A.wrap(x, y, 20, () => knife(A.g, rng(s), r, r * 0.7, col, 0.3, 0));
  }
  grain(A.g, S, R, 14); grain(B.g, S, R, 10);
  _rock = { map: finish(A.c, true), bump: finish(B.c, false) };
  return _rock;
}

// 树皮：纵向深沟
let _bark = null;
export function barkTexture() {
  if (_bark) return _bark;
  const S = 512, R = rng(515);
  const { c, g, wrap } = canvas(S);
  g.fillStyle = grey(150); g.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) {
    const x = R() * S, y = R() * S, w = 5 + R() * 12, h = 40 + R() * 90, v = 120 + R() * 110, s = (R() * 1e6) | 0, rot = (R() - 0.5) * 0.15;
    wrap(x, y, 140, () => knife(g, rng(s), w, h, grey(v), 0.45, rot));
  }
  for (let i = 0; i < 46; i++) {
    const x0 = R() * S, y0 = R() * S, len = 80 + R() * 200, ph = R() * 6;
    wrap(x0, y0, 300, () => {
      g.globalAlpha = 0.75; g.strokeStyle = grey(30); g.lineWidth = 3 + (i % 3) * 2; g.lineCap = 'round';
      g.beginPath();
      for (let y = 0; y <= len; y += 10) g.lineTo(Math.sin(y * 0.05 + ph) * 5, y);
      g.stroke();
      g.globalAlpha = 0.4; g.strokeStyle = grey(240); g.lineWidth = 2; g.beginPath();
      for (let y = 0; y <= len; y += 10) g.lineTo(Math.sin(y * 0.05 + ph) * 5 + 6, y);
      g.stroke();
    });
  }
  grain(g, S, R, 16);
  _bark = finish(c, false);
  return _bark;
}

// 风化木纹：沿 x 方向
let _wood = null;
export function woodTexture() {
  if (_wood) return _wood;
  const S = 512, R = rng(616);
  const { c, g, wrap } = canvas(S);
  g.fillStyle = grey(170); g.fillRect(0, 0, S, S);
  for (let i = 0; i < 500; i++) {
    const x = R() * S, y = R() * S, w = 40 + R() * 120, h = 1 + R() * 4, v = 110 + R() * 120, s = (R() * 1e6) | 0;
    wrap(x, y, 170, () => knife(g, rng(s), w, h, grey(v), 0.35, 0));
  }
  for (let i = 0; i < 30; i++) {
    const x = R() * S, y = R() * S, len = 40 + R() * 120;
    wrap(x, y, 170, () => { g.globalAlpha = 0.7; g.strokeStyle = grey(40); g.lineWidth = 1.8; g.beginPath(); g.moveTo(0, 0); g.lineTo(len * 0.5, 2); g.lineTo(len, -1); g.stroke(); });
  }
  for (let i = 0; i < 5; i++) {
    const x = R() * S, y = R() * S;
    wrap(x, y, 30, () => { g.globalAlpha = 0.5; g.strokeStyle = grey(70); g.lineWidth = 2; for (let k = 1; k < 4; k++) { g.beginPath(); g.ellipse(0, 0, k * 6, k * 2.5, 0, 0, 7); g.stroke(); } });
  }
  grain(g, S, R, 14);
  _wood = finish(c, false);
  return _wood;
}

// 通用颜料笔触
let _brush = null;
export function brushTexture() {
  if (_brush) return _brush;
  const S = 256, R = rng(717);
  const { c, g, wrap } = canvas(S);
  g.fillStyle = grey(128); g.fillRect(0, 0, S, S);
  for (let i = 0; i < 500; i++) {
    const x = R() * S, y = R() * S, w = 6 + R() * 16, h = 2 + R() * 5, v = 60 + R() * 140, s = (R() * 1e6) | 0, rot = R() * 3.14;
    wrap(x, y, 24, () => knife(g, rng(s), w, h, grey(v), 0.3, rot));
  }
  _brush = finish(c, false);
  return _brush;
}
