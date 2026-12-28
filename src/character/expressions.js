import * as THREE from 'three';

// 动态表情：在正面投影的脸部画布上重绘五官，再由材质着色器按绑定姿态坐标贴回脸部
const N = 640;
const EYES = [{ cx: 148, cy: 253, s: -1 }, { cx: 492, cy: 253, s: 1 }];
const BROWS = [{ cx: 135, cy: 88, s: -1 }, { cx: 505, cy: 88, s: 1 }];

// lid 上眼睑下压，low 下眼睑上抬，slant 眼睑倾斜（正值内低外高），arc 弯月笑眼
const BASE = { lid: 0, low: 0, slant: 0, arc: 0, scale: 1, browY: 0, browR: 0, browX: 0, mw: 100, mc: 34, mo: 0, my: 0, blush: 0.25, spark: 0 };
const E = (o) => ({ ...BASE, ...o });
export const EXPRESSIONS = {
  idle: E({ lid: 0.04, low: 0.06, mw: 104, mc: 40, blush: 0.3, spark: 0.4 }),
  blink: E({ lid: 1, low: 0.06, mw: 104, mc: 40, blush: 0.3 }),
  focus: E({ lid: 0.28, low: 0.14, slant: 0.6, browY: 24, browR: 0.36, browX: 12, mw: 58, mc: -10, mo: 0, my: 6, blush: 0.15, spark: 0.6 }),
  happy: E({ scale: 1.07, low: 0.1, browY: -3, browR: -0.1, mw: 96, mc: 28, mo: 0.5, my: -4, blush: 0.6, spark: 1 }),
  celebrate: E({ arc: 1, browY: -4, browR: -0.12, mw: 112, mc: 30, mo: 0.85, my: -6, blush: 0.9 }),
  cozy: E({ lid: 0.4, low: 0.1, slant: -0.15, browY: 6, browR: -0.12, mw: 92, mc: 42, blush: 0.5, spark: 0.3 }),
};

const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

export class Expressions {
  constructor(atlas) {
    const img = atlas.image;
    const src = canvas(N * 3, N), sg = src.getContext('2d', { willReadFrequently: true });
    sg.drawImage(img, 0, 0);
    // 图集：皮肤底 | 五官 | 覆盖遮罩
    const skin = sg.getImageData(0, 0, N, N);
    const cov = sg.getImageData(N * 2, 0, N, N);
    for (let i = 0; i < N * N; i++) {
      const k = i * 4;
      cov.data[k] = 0; cov.data[k + 2] = 0; cov.data[k + 3] = 255;
    }
    this.skin = canvas(N, N); this.skin.getContext('2d').putImageData(skin, 0, 0);
    this.cov = canvas(N, N); this.cov.getContext('2d').putImageData(cov, 0, 0);
    const cut = (x, y, w, h) => { const c = canvas(w, h); c.getContext('2d').drawImage(src, N + x, y, w, h, 0, 0, w, h); return c; };
    this.eyes = EYES.map((e) => cut(e.cx - 90, e.cy - 105, 180, 210));
    this.brows = BROWS.map((b) => cut(b.cx - 95, b.cy - 50, 190, 100));
    this.eyeMask = this.eyes.map((c) => {
      const m = canvas(c.width, c.height), g = m.getContext('2d');
      g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#f00'; g.fillRect(0, 0, c.width, c.height);
      return m;
    });
    this.browMask = this.brows.map((c) => {
      const m = canvas(c.width, c.height), g = m.getContext('2d');
      g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#0f0'; g.fillRect(0, 0, c.width, c.height);
      return m;
    });
    this.canvas = canvas(N * 2, N);
    this.g = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.flipY = false;
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    this.texture.generateMipmaps = true;
    this.uniform = { value: this.texture };

    this.cur = { ...EXPRESSIONS.idle };
    this.name = 'idle';
    this.base = 'idle';
    this.timed = null;
    this.forced = null;
    this.blinkT = 2.5;
    this.blinkU = -1;
    this.double = false;
    this.gaze = { x: 0, y: 0, tx: 0, ty: 0, t: 1 };
    this.key = '';
    this.draw(this.cur, 0);
  }

  // 给角色材质挂上表情层
  attach(mat) {
    const prev = mat.onBeforeCompile;
    const u = this.uniform;
    mat.onBeforeCompile = (sh, r) => {
      prev.call(mat, sh, r);
      sh.uniforms.uFace = u;
      sh.vertexShader = 'varying vec3 vFaceP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvFaceP = position;');
      sh.fragmentShader = 'uniform sampler2D uFace; varying vec3 vFaceP;\n' + sh.fragmentShader
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec2 fuv = vec2((vFaceP.x + .1) / .2, (.8 - vFaceP.y) / .16);
          float faceK = 0., faceG = 0.;
          vec2 fcl = clamp(fuv, .002, .998);
          vec3 fcol = texture2D(uFace, vec2(fcl.x * .5, fcl.y)).rgb;
          vec3 fdat = texture2D(uFace, vec2(.5 + fcl.x * .5, fcl.y)).rgb;
          if (fuv.x > 0. && fuv.x < 1. && fuv.y > 0. && fuv.y < 1. && vFaceP.z > .06) {
            // 数据通道经 sRGB 解码，还原为线性权重
            faceG = pow(fdat.r, 1. / 2.2);
            faceK = pow(fdat.g, 1. / 2.2) * smoothstep(.06, .075, vFaceP.z);
            diffuseColor.rgb = mix(diffuseColor.rgb, fcol * diffuse, faceK);
          }`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          #ifdef USE_ROUGHNESSMAP
            texelRoughness = mix(texelRoughness, mix(vec4(.25, .8, .25, 1.), vec4(.85, .3, 0., 1.), faceG), faceK);
            roughnessFactor = roughness * texelRoughness.g;
          #endif`)
        .replace('#include <normal_fragment_maps>', `vec3 faceN0 = normal;
          #include <normal_fragment_maps>
          float eyeR = min(length((fuv - vec2(.234, .4)) / vec2(.2, .22)), length((fuv - vec2(.766, .4)) / vec2(.2, .22)));
          float mouthR = length((fuv - vec2(.5, .79)) / vec2(.24, .1));
          float browR = min(length((fuv - vec2(.21, .14)) / vec2(.17, .1)), length((fuv - vec2(.79, .14)) / vec2(.17, .1)));
          float flatK = (1. - smoothstep(.8, 1.15, min(min(eyeR, mouthR), browR))) * smoothstep(.06, .075, vFaceP.z);
          normal = normalize(mix(normal, faceN0, max(faceK, flatK)));`);
    };
    mat.customProgramCacheKey = () => 'boy-matte-face-v10';
    mat.needsUpdate = true;
    return mat;
  }

  set(name) { if (EXPRESSIONS[name]) this.base = name; }
  flash(name, dur = 1.8) { this.timed = { name, t: dur }; }
  force(name) {
    this.forced = name;
    if (name) { this.cur = { ...EXPRESSIONS[name] }; this.blinkU = -1; this.gaze.x = this.gaze.y = 0; this.draw(this.cur, 0); }
  }

  update(dt) {
    if (this.forced) return;
    if (this.timed && (this.timed.t -= dt) <= 0) this.timed = null;
    this.name = this.timed ? this.timed.name : this.base;
    const to = EXPRESSIONS[this.name];
    const k = 1 - Math.exp(-dt * 11);
    for (const p in to) this.cur[p] += (to[p] - this.cur[p]) * k;
    // 眨眼
    let b = 0;
    if (this.blinkU < 0) {
      this.blinkT -= dt;
      if (this.blinkT <= 0) { this.blinkU = 0; this.double = Math.random() < 0.22; }
    } else {
      const dur = this.name === 'cozy' ? 0.34 : 0.17;
      this.blinkU += dt / dur;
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
    if (gz.t <= 0) { gz.t = 1.2 + Math.random() * 2.5; gz.tx = (Math.random() - 0.5) * 7; gz.ty = (Math.random() - 0.5) * 4; }
    gz.x += (gz.tx - gz.x) * Math.min(1, dt * 10); gz.y += (gz.ty - gz.y) * Math.min(1, dt * 10);
    const key = Object.values(this.cur).map((v) => Math.round(v * (Math.abs(v) > 3 ? 1 : 60))).join(',') + '|' + Math.round(b * 12) + '|' + Math.round(gz.x) + ',' + Math.round(gz.y);
    if (key === this.key) return;
    this.key = key;
    this.draw(this.cur, b);
  }

  draw(e, blink) {
    const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    g.drawImage(this.skin, 0, 0);
    g.drawImage(this.cov, N, 0);
    const both = (fn) => {
      g.save(); g.beginPath(); g.rect(0, 0, N, N); g.clip(); fn(false); g.restore();
      g.save(); g.beginPath(); g.rect(N, 0, N, N); g.clip(); g.translate(N, 0); g.globalCompositeOperation = 'lighter'; fn(true); g.restore();
    };
    // 腮红
    if (e.blush > 0.01) {
      for (const x of [128, 512]) {
        const gr = g.createRadialGradient(x, 405, 4, x, 405, 78);
        gr.addColorStop(0, `rgba(240,110,100,${0.32 * e.blush})`); gr.addColorStop(1, 'rgba(240,110,100,0)');
        g.fillStyle = gr; g.fillRect(x - 80, 325, 160, 160);
        both((m) => { if (!m) return; const q = g.createRadialGradient(x, 405, 4, x, 405, 78); q.addColorStop(0, 'rgba(0,255,0,.9)'); q.addColorStop(1, 'rgba(0,255,0,0)'); g.fillStyle = q; g.fillRect(x - 80, 325, 160, 160); });
      }
    }
    EYES.forEach((E0, i) => this.eye(g, both, E0, i, e, blink));
    BROWS.forEach((B, i) => {
      both((m) => {
        g.translate(B.cx - B.s * e.browX, B.cy + e.browY + blink * 4);
        g.rotate(-B.s * e.browR);
        g.drawImage(m ? this.browMask[i] : this.brows[i], -95, -50);
      });
    });
    this.mouth(g, both, e);
    this.texture.needsUpdate = true;
  }

  eye(g, both, E0, i, e, blink) {
    const { cx, cy, s } = E0;
    const arc = e.arc;
    const lid = Math.min(1, e.lid + (1 - e.lid) * blink);
    const open = 1 - arc;
    const sc = e.scale;
    const top = -96 * sc, bot = 94 * sc, hw = 82 * sc;
    const gx = this.gaze.x, gy = this.gaze.y;
    if (open > 0.02 && lid < 0.97) {
      const ly = top + (bot - top) * lid * 0.92;
      const by = bot - (bot - top) * e.low;
      const sl = e.slant * 46;
      // 内侧（靠鼻梁）为 -s 方向
      const inner = -s;
      const yIn = ly + sl, yOut = ly - sl * 0.6;
      const clip = () => {
        g.beginPath();
        const xo = cx + s * (hw + 14), xi = cx + inner * (hw + 14);
        g.moveTo(xo, cy + yOut);
        g.quadraticCurveTo(cx, cy + ly - 44 * (1 - lid * 0.6), xi, cy + yIn);
        g.lineTo(xi, cy + by + 10);
        g.quadraticCurveTo(cx, cy + by - 22 * Math.min(1, e.low * 5), xo, cy + by + 10);
        g.closePath();
      };
      both((m) => {
        g.globalAlpha = open;
        clip(); g.clip();
        g.translate(cx + gx, cy + gy); g.scale(sc, sc);
        g.drawImage(m ? this.eyeMask[i] : this.eyes[i], -90, -105);
        if (!m && e.spark > 0.05) {
          g.fillStyle = `rgba(255,255,255,${0.85 * e.spark})`;
          g.beginPath(); g.arc(s < 0 ? 38 : -6, 34, 5 + 4 * e.spark, 0, 7); g.fill();
        }
      });
      if (lid > 0.08 || e.slant > 0.1) {
        both((m) => {
          g.globalAlpha = open * Math.min(1, (lid + e.slant * 0.5) * 6);
          g.strokeStyle = m ? '#0f0' : '#3a1d12'; g.lineCap = 'round'; g.lineWidth = 10;
          g.beginPath();
          g.moveTo(cx + s * hw * 0.9, cy + yOut + 10);
          g.quadraticCurveTo(cx, cy + ly - 44 * (1 - lid * 0.6), cx + inner * hw * 0.86, cy + yIn + 10);
          g.stroke();
        });
      }
    }
    if (open > 0.02 && lid > 0.75) {
      const a = open * THREE.MathUtils.smoothstep(lid, 0.75, 1);
      both((m) => {
        g.globalAlpha = a; g.strokeStyle = m ? '#0f0' : '#3a1d12'; g.lineCap = 'round'; g.lineWidth = 11;
        g.beginPath(); g.moveTo(cx - hw * 0.85, cy + 40); g.quadraticCurveTo(cx, cy + 92, cx + hw * 0.85, cy + 40); g.stroke();
      });
    }
    if (arc > 0.02) {
      both((m) => {
        g.globalAlpha = arc; g.strokeStyle = m ? '#0f0' : '#3a1d12'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 17;
        g.beginPath(); g.moveTo(cx - 66, cy + 40); g.quadraticCurveTo(cx, cy - 78, cx + 66, cy + 40); g.stroke();
        g.lineWidth = 9;
        g.beginPath(); g.moveTo(cx + s * 62, cy + 30); g.lineTo(cx + s * 80, cy + 18); g.stroke();
      });
    }
  }

  mouth(g, both, e) {
    const cx = 320, cy = 488 + e.my, w = e.mw, c = e.mc, o = e.mo;
    if (o > 0.04) {
      const d = 16 + o * 80;
      const path = () => {
        g.beginPath();
        g.moveTo(cx - w, cy - 8);
        g.quadraticCurveTo(cx, cy + c * 0.7, cx + w, cy - 8);
        g.bezierCurveTo(cx + w * 0.85, cy + d * 0.9, cx + w * 0.4, cy + d, cx, cy + d);
        g.bezierCurveTo(cx - w * 0.4, cy + d, cx - w * 0.85, cy + d * 0.9, cx - w, cy - 8);
        g.closePath();
      };
      both((m) => {
        path();
        if (m) { g.fillStyle = '#0f0'; g.strokeStyle = '#0f0'; g.lineWidth = 12; g.fill(); g.stroke(); return; }
        g.fillStyle = '#8c3428'; g.fill();
        g.save(); path(); g.clip();
        g.fillStyle = '#e8807a';
        g.beginPath(); g.ellipse(cx, cy + d + 4, w * 0.6, d * 0.48, 0, 0, 7); g.fill();
        g.strokeStyle = '#fff4ea'; g.lineWidth = 10 + 8 * o;
        g.beginPath(); g.moveTo(cx - w * 0.8, cy - 4); g.quadraticCurveTo(cx, cy + c * 0.7 + 4, cx + w * 0.8, cy - 4); g.stroke();
        g.restore();
        path(); g.strokeStyle = '#9a4632'; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke();
      });
      return;
    }
    both((m) => {
      g.strokeStyle = m ? '#0f0' : '#a8503a'; g.lineCap = 'round'; g.lineWidth = m ? 14 : 8;
      g.beginPath(); g.moveTo(cx - w, cy - 6); g.quadraticCurveTo(cx, cy + c * 1.6, cx + w, cy - 6); g.stroke();
      if (!m && c > 10) {
        g.lineWidth = 5; g.globalAlpha = 0.6;
        for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * (w + 2), cy - 10, 7, s > 0 ? -1.2 : 2.2, s > 0 ? 0.9 : 4.3); g.stroke(); }
      }
    });
  }
}
