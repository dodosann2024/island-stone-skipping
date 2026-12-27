import * as THREE from 'three';

// 木屋墙上的三幅手绘水彩：程序化生成，带纸纹、晕染与颜料沉积边
const W = 640, H = 480;

function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647); }
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

function painter(seed) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(seed);
  g.fillStyle = '#f7f0e0'; g.fillRect(0, 0, W, H);
  g.lineCap = 'round'; g.lineJoin = 'round';

  // 不规则水彩色块：多层半透明叠加，边缘略深
  function blob(x, y, rx, ry, col, a = 0.18, layers = 5, rough = 0.18) {
    const n = 18, base = Array.from({ length: n }, () => 1 + (r() - 0.5) * rough * 2);
    for (let l = 0; l < layers; l++) {
      const pts = base.map((k, i) => {
        const t = i / n * Math.PI * 2, j = k * (0.92 + r() * 0.16);
        return [x + Math.cos(t) * rx * j, y + Math.sin(t) * ry * j];
      });
      g.beginPath();
      for (let i = 0; i <= n; i++) {
        const p = pts[i % n], q = pts[(i + 1) % n];
        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        if (i === 0) g.moveTo(mx, my); else g.quadraticCurveTo(p[0], p[1], mx, my);
      }
      g.closePath();
      g.fillStyle = rgba(col, a); g.fill();
      g.strokeStyle = rgba(col, a * 0.7); g.lineWidth = 1.5; g.stroke();
    }
  }
  // 大面积湿画晕染
  function wash(y0, y1, top, bot, a = 0.85) {
    const gr = g.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, rgba(top, a)); gr.addColorStop(1, rgba(bot, a));
    g.save(); g.beginPath(); g.rect(0, y0, W, y1 - y0); g.clip();
    g.fillStyle = gr; g.fillRect(0, y0, W, y1 - y0);
    for (let i = 0; i < 26; i++) {
      const y = y0 + r() * (y1 - y0);
      blob(r() * W, y, 50 + r() * 110, 10 + r() * 26, r() < 0.5 ? top : bot, 0.06, 2, 0.3);
    }
    g.restore();
  }
  function poly(pts, col, a = 0.5, layers = 3, jit = 2) {
    for (let l = 0; l < layers; l++) {
      g.beginPath();
      pts.forEach(([x, y], i) => { const X = x + (r() - 0.5) * jit, Y = y + (r() - 0.5) * jit; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
      g.closePath();
      g.fillStyle = rgba(col, a); g.fill();
      g.strokeStyle = rgba(col, Math.min(1, a + 0.1)); g.lineWidth = 1.2; g.stroke();
    }
  }
  function stroke(x0, y0, cx, cy, x1, y1, col, w, a = 0.7) {
    g.strokeStyle = rgba(col, a); g.lineWidth = w;
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
  }
  function ink(pts, a = 0.35, w = 1.6) {
    g.strokeStyle = rgba('#4a3a34', a); g.lineWidth = w;
    g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x + (r() - .5), y + (r() - .5)) : g.moveTo(x, y)); g.stroke();
  }
  function ripples(y0, y1, col, n, a = 0.4) {
    for (let i = 0; i < n; i++) {
      const t = r(), y = y0 + t * (y1 - y0), x = r() * W, l = 8 + t * 40 * r() + 6;
      stroke(x, y, x + l / 2, y - 2, x + l, y, col, 1 + t * 2.2, a * (0.5 + r() * 0.5));
    }
  }
  function cloud(x, y, s, col = '#ffffff', a = 0.22) {
    for (let i = 0; i < 6; i++) blob(x + (i - 2.5) * 26 * s, y + Math.abs(i - 2.5) * 5 * s - r() * 8, 34 * s, 18 * s, col, a, 3, 0.25);
  }
  function gull(x, y, s, col = '#4a3a40') {
    stroke(x - 12 * s, y, x - 6 * s, y - 8 * s, x, y, col, 2.2 * s, 0.7);
    stroke(x, y, x + 6 * s, y - 8 * s, x + 12 * s, y, col, 2.2 * s, 0.7);
  }
  function finish() {
    // 水彩纸颗粒与四周留白
    const img = g.getImageData(0, 0, W, H), d = img.data;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const n = (r() - 0.5) * 14 + Math.sin(x * 0.9 + y * 0.3) * 2;
      d[i] += n; d[i + 1] += n; d[i + 2] += n;
    }
    g.putImageData(img, 0, 0);
    const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62);
    v.addColorStop(0, 'rgba(247,240,224,0)'); v.addColorStop(1, 'rgba(247,240,224,.15)');
    g.fillStyle = v; g.fillRect(0, 0, W, H);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  return { g, r, blob, wash, poly, stroke, ink, ripples, cloud, gull, finish };
}

// (a) 黄昏灯塔
function sunsetLighthouse() {
  const P = painter(11), { g, r, blob, wash, poly, stroke, ink, ripples, cloud, gull } = P;
  const hz = 300;
  wash(0, hz, '#6f5fa8', '#f58a3c', 0.95);
  blob(430, 280, 260, 90, '#ffcf70', 0.16, 4);
  cloud(150, 90, 1.1, '#e7a0a8', 0.16);
  cloud(500, 120, 0.9, '#f2b08a', 0.16);
  blob(440, 282, 70, 70, '#ffe6a0', 0.2, 4, 0.05);
  g.fillStyle = '#fff2c8'; g.beginPath(); g.arc(440, 284, 42, Math.PI, 0); g.fill();
  wash(hz, H, '#c07a78', '#3a4a80', 0.95);
  for (let i = 0; i < 22; i++) {
    const y = hz + 6 + i * 8, w = 70 - i * 2.2 + r() * 20;
    stroke(440 - w / 2 + (r() - .5) * 16, y, 440, y + 1, 440 + w / 2, y, '#ffd98a', 3.5, 0.75 - i * 0.025);
  }
  ripples(hz + 8, H, '#f3c6a8', 50, 0.35);
  // 礁石小岛
  const rock = [[0, 470], [0, 350], [60, 318], [120, 296], [190, 288], [250, 298], [300, 330], [330, 370], [300, 410], [200, 440], [100, 460]];
  poly(rock, '#5e4c60', 0.7, 3, 4);
  blob(150, 370, 110, 40, '#7a6270', 0.25, 3);
  blob(90, 420, 90, 30, '#3e3450', 0.25, 3);
  blob(185, 300, 105, 18, '#7f8f55', 0.45, 4);
  stroke(300, 400, 220, 440, 60, 465, '#f3c6a8', 4, 0.5);
  // 灯塔
  const x = 190, base = 296, top = 110;
  const tower = [[x - 30, base], [x + 30, base], [x + 18, top], [x - 18, top]];
  poly(tower, '#fbf1de', 0.85, 2, 1);
  for (const [a, b] of [[0.18, 0.34], [0.55, 0.71]]) {
    const y0 = base + (top - base) * a, y1 = base + (top - base) * b;
    const w0 = 30 - 12 * a, w1 = 30 - 12 * b;
    poly([[x - w0, y0], [x + w0, y0], [x + w1, y1], [x - w1, y1]], '#c4503e', 0.75, 2, 1);
  }
  poly([[x - 30, base], [x - 8, base], [x - 5, top], [x - 18, top]], '#6a5a80', 0.22, 2, 1);
  ink(tower.concat([tower[0]]), 0.4);
  poly([[x - 28, top], [x + 28, top], [x + 28, top - 10], [x - 28, top - 10]], '#3e3a4a', 0.85, 2, 1);
  // 光束
  poly([[x + 12, top - 26], [W, top - 70], [W, top + 10], [x + 12, top - 16]], '#ffe7a0', 0.16, 2, 0);
  blob(x, top - 22, 46, 40, '#ffd870', 0.2, 4, 0.08);
  poly([[x - 15, top - 10], [x + 15, top - 10], [x + 15, top - 36], [x - 15, top - 36]], '#ffe08a', 0.95, 2, 0.5);
  ink([[x, top - 10], [x, top - 36]], 0.5);
  poly([[x - 20, top - 36], [x + 20, top - 36], [x, top - 62]], '#b8443a', 0.85, 2, 1);
  poly([[x - 7, base], [x + 7, base], [x + 7, base - 20], [x - 7, base - 20]], '#4a3a40', 0.8, 1, 0.5);
  gull(330, 120, 1.1); gull(370, 100, 0.8); gull(300, 90, 0.7);
  return P.finish();
}

// (b) 碧海打水漂
function skippingStones() {
  const P = painter(23), { g, r, blob, wash, poly, stroke, ink, ripples, cloud, gull } = P;
  const hz = 130;
  wash(0, hz, '#5fa8d4', '#d8ecf0', 0.95);
  cloud(140, 50, 0.9); cloud(480, 70, 0.7);
  blob(90, hz + 4, 140, 22, '#7fa89a', 0.35, 3);
  blob(560, hz + 6, 110, 16, '#8fb3a8', 0.3, 3);
  wash(hz, H, '#1f7f9a', '#3fb8b0', 1);
  blob(320, 330, 300, 110, '#2a9aa8', 0.12, 3);
  ripples(hz + 6, H, '#e8fbf6', 70, 0.45);
  ripples(hz + 10, H, '#2f7f96', 30, 0.25);
  // 一串由近及远的涟漪与跳跃弧线
  const hits = [[120, 390, 1.5], [270, 320, 1.15], [385, 268, 0.9], [470, 230, 0.7], [535, 204, 0.55], [585, 186, 0.42]];
  for (const [x, y, s] of hits) {
    for (let k = 1; k <= 4; k++) {
      g.strokeStyle = rgba('#ffffff', 1 - k * 0.15); g.lineWidth = (5 - k * 0.7) * s + 0.8;
      g.beginPath(); g.ellipse(x, y, k * 20 * s, k * 7 * s, 0, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = rgba('#145a70', 0.45); g.lineWidth = 2 * s;
      g.beginPath(); g.ellipse(x, y + 2 * s, k * 20 * s + 2, k * 7 * s + 1, 0, 0.1, Math.PI - 0.1); g.stroke();
    }
    for (let k = 0; k < 6; k++) {
      g.fillStyle = rgba('#ffffff', 0.8); g.beginPath();
      g.arc(x + (r() - .5) * 30 * s, y - r() * 22 * s, (1.5 + r() * 2) * s, 0, 7); g.fill();
    }
  }
  g.setLineDash([6, 8]);
  for (let i = 0; i < hits.length - 1; i++) {
    const [x0, y0, s] = hits[i], [x1, y1] = hits[i + 1];
    stroke(x0, y0 - 4, (x0 + x1) / 2, Math.min(y0, y1) - 80 * s, x1, y1 - 4, '#fff6d8', 3.2 * s + 0.8, 0.95);
  }
  g.setLineDash([]);
  // 飞行中的石子
  // 前景一颗正在跃起的大石子
  const [sx, sy] = [195, 285];
  g.fillStyle = 'rgba(20,70,90,.35)'; g.beginPath(); g.ellipse(sx, 352, 26, 7, 0, 0, 7); g.fill();
  g.fillStyle = '#4f4c55'; g.beginPath(); g.ellipse(sx, sy, 30, 12, -0.18, 0, 7); g.fill();
  stroke(sx - 18, sy - 3, sx, sy - 11, sx + 18, sy - 8, '#b8b4c0', 3, 0.8);
  for (let i = 0; i < 3; i++) stroke(sx - 70, sy + 30 + i * 10, sx - 50, sy + 14 + i * 10, sx - 36, sy + 6 + i * 10, '#ffffff', 2.5, 0.7);
  // 前景沙滩与备用石子
  poly([[0, H], [0, 430], [90, 440], [200, 470], [260, H]], '#e6cc98', 0.8, 2, 3);
  for (const [x, y] of [[40, 456], [70, 462], [55, 448]]) {
    g.fillStyle = rgba('#6b6870', 0.9); g.beginPath(); g.ellipse(x, y, 14, 6, 0.1, 0, 7); g.fill();
    stroke(x - 8, y - 3, x, y - 5, x + 8, y - 3, '#c8c4c8', 1.5, 0.7);
  }
  ink([[0, hz], [W, hz]], 0.12, 1.2);
  gull(300, 70, 0.9, '#3a5060');
  return P.finish();
}

// (c) 椰林沙滩与远处帆船
function palmBeach() {
  const P = painter(37), { g, r, blob, wash, poly, stroke, ink, ripples, cloud, gull } = P;
  const hz = 230;
  wash(0, hz, '#4f9fd4', '#e6f0ec', 0.95);
  cloud(380, 70, 1.2); cloud(560, 130, 0.7);
  blob(520, 60, 30, 30, '#ffe7a0', 0.35, 4, 0.05);
  wash(hz, 420, '#2a78a8', '#5cc0c8', 1);
  ripples(hz + 6, 370, '#f4fbf8', 50, 0.45);
  // 远处帆船
  const bx = 480, by = hz + 18;
  g.save(); g.translate(bx, by); g.scale(1.5, 1.5); g.translate(-bx, -by);
  poly([[bx - 26, by], [bx + 26, by], [bx + 18, by + 10], [bx - 18, by + 10]], '#8a4a3a', 0.9, 2, 0.8);
  poly([[bx - 2, by - 4], [bx - 2, by - 62], [bx - 26, by - 6]], '#fffaf0', 0.95, 2, 0.8);
  poly([[bx + 3, by - 4], [bx + 3, by - 50], [bx + 24, by - 6]], '#f2e6d0', 0.95, 2, 0.8);
  ink([[bx, by], [bx, by - 64]], 0.6, 1.8);
  stroke(bx - 20, by + 16, bx, by + 18, bx + 20, by + 16, '#ffffff', 2, 0.6);
  g.restore();
  // 沙滩
  g.beginPath(); g.moveTo(0, 300); g.bezierCurveTo(180, 320, 360, 380, W, 400); g.lineTo(W, H); g.lineTo(0, H); g.closePath();
  const sg = g.createLinearGradient(0, 300, 0, H); sg.addColorStop(0, '#f0d49a'); sg.addColorStop(1, '#cf9f62');
  g.fillStyle = sg; g.fill();
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(0, 300); g.bezierCurveTo(180, 320, 360, 380, W, 400); g.stroke();
  for (let i = 0; i < 40; i++) { const x = r() * W, y = 410 + r() * 70; stroke(x, y, x + 8, y - 1, x + 16, y, '#b8925a', 1.5, 0.3); }
  // 椰子树
  const palm = (x, y, h, lean, s) => {
    const tx = x + lean, ty = y - h;
    for (let i = 0; i < 24; i++) {
      const t0 = i / 24, t1 = (i + 1) / 24;
      const at = (t) => [x + lean * t * t, y - h * t];
      const [a, b] = at(t0), [c, d] = at(t1);
      g.strokeStyle = i % 2 ? '#9a7048' : '#86603c'; g.lineWidth = (20 - 10 * t0) * s;
      g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const ang = -Math.PI + i / 7 * Math.PI, L = (95 + r() * 25) * s;
      const ex = tx + Math.cos(ang) * L, ey = ty + Math.sin(ang) * L * 0.5 + 45 * s;
      const cx = tx + Math.cos(ang) * L * 0.55, cy = ty - 50 * s + Math.sin(ang) * 20 * s;
      const col = i % 2 ? '#3f8a4e' : '#5aa05a';
      g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy - 16 * s, ex, ey); g.quadraticCurveTo(cx, cy + 14 * s, tx, ty + 4);
      g.fillStyle = rgba(col, 0.85); g.fill();
      stroke(tx, ty, cx, cy, ex, ey, '#2f6a3e', 2 * s, 0.6);
    }
    for (const [ox, oy] of [[-6, 8], [6, 9], [0, 14]]) { g.fillStyle = '#6a4a2a'; g.beginPath(); g.arc(tx + ox * s, ty + oy * s, 6 * s, 0, 7); g.fill(); }
  };
  blob(150, 410, 110, 16, '#a8845a', 0.2, 3);
  palm(110, 410, 290, 70, 1.15);
  palm(230, 400, 190, 50, 0.8);
  // 沙滩上的贝壳与海星
  g.fillStyle = '#e07a5a'; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, rr = i % 2 ? 5 : 12; g.lineTo(420 + Math.cos(a) * rr, 445 + Math.sin(a) * rr * 0.7); }
  g.fill();
  gull(330, 150, 0.9, '#3a5060'); gull(360, 135, 0.7, '#3a5060');
  return P.finish();
}

export const PAINTINGS = { sunsetLighthouse, skippingStones, palmBeach };
