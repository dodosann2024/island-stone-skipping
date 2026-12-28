import * as THREE from 'three';

// 手绘吉卜力风格表情：在透明画布上绘制五官，由头部材质按绑定坐标投影
const N = 512;
const BASE = { lid: 0, low: 0, slant: 0, arc: 0, scale: 1, browY: 0, browR: 0, mw: 34, mc: 12, mo: 0, blush: 0.3, spark: 0.4 };
const E = (o) => ({ ...BASE, ...o });
export const EXPRESSIONS = {
  idle: E({ lid: 0.05, low: 0.05 }),
  blink: E({ lid: 1 }),
  focus: E({ lid: 0.25, low: 0.12, slant: 0.6, browY: 8, browR: 0.3, mw: 22, mc: -4, blush: 0.15, spark: 0.6 }),
  happy: E({ scale: 1.06, low: 0.12, browY: -4, browR: -0.1, mw: 36, mc: 12, mo: 0.5, blush: 0.6, spark: 1 }),
  celebrate: E({ arc: 1, browY: -5, browR: -0.12, mw: 42, mc: 12, mo: 0.85, blush: 0.9 }),
  cozy: E({ lid: 0.4, low: 0.1, slant: -0.15, browY: 3, browR: -0.12, mw: 32, mc: 14, blush: 0.5 }),
};

// 画布坐标：x = (X + 0.1) / 0.2 * N，y = (1.405 - Y) / 0.2 * N
const px = (x) => (x + 0.1) / 0.2 * N, py = (y) => (1.405 - y) / 0.2 * N;
const EYE_Y = py(1.322), EYE_X = 0.041;
const INK = '#2e1c16';

export class Expressions {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvas.height = N;
    this.g = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.flipY = false;
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    this.uniform = { value: this.texture };
    this.cur = { ...EXPRESSIONS.idle };
    this.name = 'idle'; this.base = 'idle'; this.timed = null; this.forced = null; this.closed = false;
    this.blinkT = 2.5; this.blinkU = -1; this.double = false;
    this.gaze = { x: 0, y: 0, tx: 0, ty: 0, t: 1 };
    this.key = '';
    this.draw(this.cur, 0);
  }
  set(name) { if (EXPRESSIONS[name]) this.base = name; }
  flash(name, dur = 1.8) { this.timed = { name, t: dur }; }
  force(name) {
    this.forced = name;
    if (name) { this.cur = { ...EXPRESSIONS[name] }; this.blinkU = -1; this.gaze.x = this.gaze.y = 0; this.draw(this.cur, 0); }
  }
  setClosed(on) { this.closed = on; this.key = ''; this.draw(this.cur, on ? 1 : 0); }
  update(dt) {
    if (this.forced || this.closed) return;
    if (this.timed && (this.timed.t -= dt) <= 0) this.timed = null;
    this.name = this.timed ? this.timed.name : this.base;
    const to = EXPRESSIONS[this.name];
    const k = 1 - Math.exp(-dt * 11);
    for (const p in to) this.cur[p] += (to[p] - this.cur[p]) * k;
    let b = 0;
    if (this.blinkU < 0) {
      this.blinkT -= dt;
      if (this.blinkT <= 0) { this.blinkU = 0; this.double = Math.random() < 0.22; }
    } else {
      this.blinkU += dt / (this.name === 'cozy' ? 0.34 : 0.17);
      const u = this.blinkU;
      b = u < 0.4 ? u / 0.4 : Math.max(0, 1 - (u - 0.4) / 0.6);
      b = b * b * (3 - 2 * b);
      if (u >= 1.3) {
        if (this.double) { this.double = false; this.blinkU = 0; }
        else { this.blinkU = -1; this.blinkT = 3.2 + Math.random() * 2.3; }
        b = 0;
      }
    }
    const gz = this.gaze;
    gz.t -= dt;
    if (gz.t <= 0) { gz.t = 1.2 + Math.random() * 2.5; gz.tx = (Math.random() - 0.5) * 5; gz.ty = (Math.random() - 0.5) * 3; }
    gz.x += (gz.tx - gz.x) * Math.min(1, dt * 10); gz.y += (gz.ty - gz.y) * Math.min(1, dt * 10);
    const key = Object.values(this.cur).map((v) => Math.round(v * (Math.abs(v) > 3 ? 1 : 60))).join(',') + '|' + Math.round(b * 12) + '|' + Math.round(gz.x) + ',' + Math.round(gz.y);
    if (key === this.key) return;
    this.key = key;
    this.draw(this.cur, b);
  }

  draw(e, blink) {
    const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    g.clearRect(0, 0, N, N);
    for (const s of [-1, 1]) {
      const x = px(s * 0.055), y = py(1.285);
      const gr = g.createRadialGradient(x, y, 2, x, y, 46);
      gr.addColorStop(0, `rgba(236,110,96,${0.42 * e.blush})`); gr.addColorStop(1, 'rgba(236,110,96,0)');
      g.fillStyle = gr; g.fillRect(x - 50, y - 50, 100, 100);
    }
    for (const s of [-1, 1]) { this.eye(g, s, e, blink); this.brow(g, s, e, blink); }
    // 鼻下淡影
    g.strokeStyle = 'rgba(170,90,60,0.45)'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.arc(px(0.002), py(1.286), 9, 0.3, 2.6); g.stroke();
    this.mouth(g, e);
    this.texture.needsUpdate = true;
  }

  eye(g, s, e, blink) {
    const cx = px(s * EYE_X), cy = EYE_Y, sc = e.scale;
    const hw = 36 * sc, top = -44 * sc, bot = 40 * sc;
    const lid = Math.min(1, e.lid + (1 - e.lid) * blink);
    const open = 1 - e.arc;
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (open > 0.02 && lid < 0.95) {
      const ly = top + (bot - top) * lid * 0.9, by = bot - (bot - top) * e.low;
      const sl = e.slant * 18;
      const xi = cx - s * hw, xo = cx + s * hw;
      const yi = cy + ly + 14 + sl, yo = cy + ly + 10 - sl * 0.6;
      const path = () => {
        g.beginPath(); g.moveTo(xi, yi);
        g.bezierCurveTo(cx - s * hw * 0.6, cy + ly - 16, cx + s * hw * 0.7, cy + ly - 14, xo, yo);
        g.bezierCurveTo(cx + s * hw * 1.02, cy + by * 0.6, cx + s * hw * 0.5, cy + by + 4, cx, cy + by);
        g.bezierCurveTo(cx - s * hw * 0.6, cy + by, xi, cy + by * 0.5, xi, yi);
        g.closePath();
      };
      g.save(); g.globalAlpha = open; path(); g.fillStyle = '#fffaf2'; g.fill(); g.clip();
      const ix = cx + this.gaze.x - s * 3, iy = cy + this.gaze.y + 2;
      const gr = g.createLinearGradient(0, iy - 40, 0, iy + 40);
      gr.addColorStop(0, '#2a1a14'); gr.addColorStop(0.55, '#5a3622'); gr.addColorStop(1, '#a8743e');
      g.fillStyle = gr; g.beginPath(); g.ellipse(ix, iy, 25 * sc, 38 * sc, 0, 0, 7); g.fill();
      g.fillStyle = '#1e120e'; g.beginPath(); g.ellipse(ix, iy - 2, 12 * sc, 20 * sc, 0, 0, 7); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.ellipse(ix - 9, iy - 15, 8, 10, -0.3, 0, 7); g.fill();
      g.globalAlpha = open * (0.5 + 0.5 * e.spark);
      g.beginPath(); g.arc(ix + 10, iy + 16, 4 + 2 * e.spark, 0, 7); g.fill();
      g.globalAlpha = open * 0.25; g.fillStyle = '#7a4a3a';
      g.fillRect(cx - hw - 4, cy + ly - 20, hw * 2 + 8, 26);
      g.restore();
      g.save(); g.globalAlpha = open; g.strokeStyle = INK; g.lineWidth = 9;
      g.beginPath(); g.moveTo(xi, yi);
      g.bezierCurveTo(cx - s * hw * 0.6, cy + ly - 16, cx + s * hw * 0.7, cy + ly - 14, xo + s * 4, yo);
      g.stroke();
      g.lineWidth = 3; g.globalAlpha = open * 0.5;
      g.beginPath(); g.moveTo(cx - s * 8, cy + by + 3); g.quadraticCurveTo(cx + s * 14, cy + by + 5, cx + s * hw * 0.8, cy + by * 0.7); g.stroke();
      g.restore();
    }
    if (open > 0.02 && lid > 0.75) {
      g.save(); g.globalAlpha = open * THREE.MathUtils.smoothstep(lid, 0.75, 1);
      g.strokeStyle = INK; g.lineWidth = 8;
      g.beginPath(); g.moveTo(cx - hw * 0.9, cy + 14); g.quadraticCurveTo(cx, cy + 34, cx + hw * 0.9, cy + 14); g.stroke();
      g.restore();
    }
    if (e.arc > 0.02) {
      g.save(); g.globalAlpha = e.arc; g.strokeStyle = INK; g.lineWidth = 10;
      g.beginPath(); g.moveTo(cx - hw * 0.9, cy + 16); g.quadraticCurveTo(cx, cy - 36, cx + hw * 0.9, cy + 16); g.stroke();
      g.restore();
    }
  }

  brow(g, s, e, blink) {
    g.save();
    g.translate(px(s * 0.043), py(1.362) + e.browY + blink * 3);
    g.rotate(-s * e.browR);
    g.strokeStyle = '#3a2620'; g.lineCap = 'round'; g.lineWidth = 8;
    g.beginPath(); g.moveTo(-s * 28, 4); g.quadraticCurveTo(0, -10, s * 30, 2); g.stroke();
    g.restore();
  }

  mouth(g, e) {
    const cx = N / 2, cy = py(1.252), w = e.mw, c = e.mc, o = e.mo;
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (o > 0.04) {
      const d = 8 + o * 34;
      const path = () => {
        g.beginPath(); g.moveTo(cx - w, cy - 4);
        g.quadraticCurveTo(cx, cy + c * 0.6, cx + w, cy - 4);
        g.bezierCurveTo(cx + w * 0.85, cy + d, cx - w * 0.85, cy + d, cx - w, cy - 4);
        g.closePath();
      };
      path(); g.fillStyle = '#8a3428'; g.fill();
      g.save(); path(); g.clip();
      g.fillStyle = '#e8807a'; g.beginPath(); g.ellipse(cx, cy + d * 0.8, w * 0.6, d * 0.4, 0, 0, 7); g.fill();
      g.fillStyle = '#fff6ee'; g.fillRect(cx - w, cy - 10, w * 2, 10 + c * 0.3);
      g.restore();
      path(); g.strokeStyle = '#7a3426'; g.lineWidth = 4; g.stroke();
      return;
    }
    g.strokeStyle = '#8e4434'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx - w, cy - 3); g.quadraticCurveTo(cx, cy + c * 1.4, cx + w, cy - 3); g.stroke();
  }
}
