import * as THREE from 'three';
import { paintU, PAINT_LIGHT, GOUACHE_GLSL, matte, matteShader } from './painterly.js';
import { rng, fbm2, noise2, ss, clamp, lerp } from './expansionLayout.js';
import { softTexture } from './natureKit.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = (h) => new THREE.Color(h);
const mix = (a, b, t) => a.clone().lerp(b, clamp(t, 0, 1));

// 连续有机网格：沿脊线放样的截面环，带 UV 与顶点色
export class Skin {
  constructor() { this.p = []; this.c = []; this.uv = []; this.i = []; this.w = []; this.seams = []; }
  loft(rings, rad, colFn, { u0 = 0, u1 = 1, v0 = 0, v1 = 1, cap0 = true, cap1 = true, w = 0 } = {}) {
    const base = this.p.length / 3, n = rings.length;
    const pos = V(), col = new THREE.Color();
    for (let s = 0; s < n; s++) {
      const R = rings[s], t = s / (n - 1);
      for (let k = 0; k <= rad; k++) {
        const a = k / rad * Math.PI * 2;
        let cx = Math.cos(a), cy = Math.sin(a);
        if (R.shape) [cx, cy] = R.shape(cx, cy, a, t);
        pos.copy(R.c).addScaledVector(R.x, cx * R.rx).addScaledVector(R.y, cy * R.ry);
        colFn(col, t, a, pos, cx, cy);
        this.p.push(pos.x, pos.y, pos.z); this.c.push(col.r, col.g, col.b);
        this.uv.push(lerp(u0, u1, k / rad), lerp(v0, v1, t));
        this.w.push(typeof w === 'function' ? w(t, pos) : w);
        if (s < n - 1 && k < rad) { const i0 = base + s * (rad + 1) + k, i1 = i0 + rad + 1; this.i.push(i0, i0 + 1, i1, i0 + 1, i1 + 1, i1); }
      }
      this.seams.push([base + s * (rad + 1), base + s * (rad + 1) + rad]);
    }
    const cap = (s, flip) => {
      const R = rings[s], t = s / (n - 1), ci = this.p.length / 3;
      colFn(col, t, 0, R.c, 0, 0);
      this.p.push(R.c.x, R.c.y, R.c.z); this.c.push(col.r, col.g, col.b); this.uv.push((u0 + u1) / 2, lerp(v0, v1, t));
      this.w.push(typeof w === 'function' ? w(t, R.c) : w);
      for (let k = 0; k < rad; k++) { const i0 = base + s * (rad + 1) + k; flip ? this.i.push(ci, i0, i0 + 1) : this.i.push(ci, i0 + 1, i0); }
    };
    if (cap0) cap(0, false);
    if (cap1) cap(n - 1, true);
    return this;
  }
  limb(pts, rFn, colFn, { seg = 10, rad = 8, flat = 1, up = V(0, 1, 0), ...o } = {}) {
    const curve = new THREE.CatmullRomCurve3(pts.map((q) => (q.isVector3 ? q : V(...q))));
    const rings = [];
    for (let s = 0; s <= seg; s++) {
      const t = s / seg, c = curve.getPointAt(t), T = curve.getTangentAt(t);
      const x = V().crossVectors(up, T); if (x.lengthSq() < 1e-6) x.set(1, 0, 0); x.normalize();
      const y = V().crossVectors(T, x).normalize();
      const r = rFn(t);
      const fl = typeof flat === 'function' ? flat(t) : flat;
      rings.push({ c, x, y, rx: r, ry: r * fl });
    }
    return this.loft(rings, rad, colFn, o);
  }
  sheet(nu, nv, fn, colFn, { u0 = 0, u1 = 1, v0 = 0, v1 = 1, w = 0 } = {}) {
    const base = this.p.length / 3, col = new THREE.Color();
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, q = fn(u, v);
      colFn(col, u, v, q);
      this.p.push(q.x, q.y, q.z); this.c.push(col.r, col.g, col.b); this.uv.push(lerp(u0, u1, u), lerp(v0, v1, v));
      this.w.push(typeof w === 'function' ? w(v, q) : w);
      if (i < nu && j < nv) { const a = base + j * (nu + 1) + i, b = a + nu + 1; this.i.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    return this;
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aW', new THREE.Float32BufferAttribute(this.w, 1));
    g.setIndex(this.i);
    g.computeVertexNormals();
    const N = g.attributes.normal, a = V(), b = V();
    for (const [i, j] of this.seams) { a.fromBufferAttribute(N, i); b.fromBufferAttribute(N, j); a.add(b).normalize(); N.setXYZ(i, a.x, a.y, a.z); N.setXYZ(j, a.x, a.y, a.z); }
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}

export function profile(keys) {
  return (t) => {
    for (let i = 0; i < keys.length - 1; i++) {
      const [t0, a] = keys[i], [t1, b] = keys[i + 1];
      if (t <= t1) { const f = clamp((t - t0) / (t1 - t0), 0, 1); return lerp(a, b, f * f * (3 - 2 * f)); }
    }
    return keys[keys.length - 1][1];
  };
}

function canvasTex(w, h, draw, { repeat = false } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// 哑光生物材质：柔和光、轻微轮廓透光、无塑料高光
export function creatureMaterial({ map = null, key = 'c', side = THREE.DoubleSide, rim = 0.12, vertex = '', uniforms = {}, alphaTest = 0 } = {}) {
  const m = matte(new THREE.MeshStandardMaterial({ vertexColors: true, map, side, alphaTest }));
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, paintU, uniforms);
    if (vertex) {
      const decl = Object.entries(uniforms).map(([k, u]) => 'uniform ' + (u.value.isVector3 ? 'vec3' : u.value.isVector4 ? 'vec4' : 'float') + ' ' + k + ';').join('\n');
      sh.vertexShader = decl + '\nattribute float aW;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vertex);
    }
    sh.fragmentShader = 'uniform vec3 uPaintFill;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `
      {
        float fr = pow(1. - clamp(abs(dot(normal, geometryViewDir)), 0., 1.), 2.5);
        outgoingLight += diffuseColor.rgb * fr * ${rim.toFixed(3)};
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * 0.95, 0.12);
      }
      ` + PAINT_LIGHT + GOUACHE_GLSL + '\n#include <opaque_fragment>');
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'creature-v24-' + key;
  return m;
}

let _blobTex;
export function blobTex() {
  return _blobTex ||= canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.8)'); gr.addColorStop(0.75, 'rgba(255,255,255,.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}
let _shadowTex;
export function contactShadow(w, l, opacity = 0.32) {
  _shadowTex ||= softTexture();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: _shadowTex, color: 0x2a1c12, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.renderOrder = 1; m.name = 'contactShadow';
  return m;
}

// ---------------- 螃蟹 ----------------
let _crabTex;
function crabTex() {
  return _crabTex ||= canvasTex(256, 256, (g, w, h) => {
    const R = rng(11);
    g.fillStyle = '#f0f0f0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const x = R() * w, y = R() * h, r = 3 + R() * 14, v = 150 + R() * 105;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(' + v + ',' + v * 0.95 + ',' + v * 0.9 + ',.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 900; i++) { const v = R() < 0.5 ? 120 : 255; g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.35)'; g.beginPath(); g.arc(R() * w, R() * h, 0.6 + R() * 1.4, 0, 6.3); g.fill(); }
  }, { repeat: true });
}

let _crabMat;
export function makeCrab(variant) {
  const pal = [[0xc06a42, 0x82402a, 0xe6c8a4], [0xb0784e, 0x744a32, 0xe0ccac], [0xc8764c, 0x8a4430, 0xeacfae]][variant % 3];
  const top = C(pal[0]), dark = C(pal[1]), belly = C(pal[2]), tipC = C(0x4a2e22);
  const mat = _crabMat ||= creatureMaterial({ map: crabTex(), key: 'crab', rim: 0.1 });
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const S = new Skin();
  const rings = [];
  const N = 22;
  const wP = profile([[0, 0.012], [0.12, 0.03], [0.4, 0.05], [0.65, 0.058], [0.85, 0.05], [1, 0.03]]);
  const hP = profile([[0, 0.007], [0.15, 0.016], [0.5, 0.021], [0.85, 0.016], [1, 0.008]]);
  for (let i = 0; i <= N; i++) {
    const t = i / N, z = lerp(-0.04, 0.038, t);
    rings.push({ c: V(0, 0.019 + Math.sin(t * Math.PI) * 0.002, z), x: V(1, 0, 0), y: V(0, 1, 0), rx: wP(t), ry: hP(t),
      shape: (cx, cy) => {
        const e = Math.sign(cx) * Math.pow(Math.abs(cx), 0.8);
        let yy = cy > 0 ? Math.pow(cy, 0.8) : -Math.pow(-cy, 1.3) * 0.75;
        if (cy > 0) yy += 0.08 * Math.sin(cx * 7 + t * 5) * cy;
        return [e, yy];
      } });
  }
  S.loft(rings, 28, (c, t, a, p, cx, cy) => {
    const n = fbm2(p.x * 60 + variant * 7, p.z * 60, 3);
    c.copy(top).lerp(dark, ss(n, 0.45, 0.7) * 0.7);
    const groove = Math.exp(-Math.pow((Math.abs(p.x) - 0.012 - 0.006 * Math.sin(p.z * 80)) / 0.003, 2)) * ss(t, 0.2, 0.4) * (1 - ss(t, 0.7, 0.9));
    c.lerp(dark, groove * 0.6);
    c.lerp(belly, ss(-cy, -0.05, 0.5));
    c.lerp(belly, ss(Math.abs(cx), 0.93, 1) * 0.35);
  }, { u1: 2, v1: 1.5 });
  for (const s of [-1, 1]) {
    S.limb([[s * 0.014, 0.025, 0.032], [s * 0.016, 0.033, 0.036], [s * 0.017, 0.04, 0.037]], (t) => 0.0026 + ss(t, 0.6, 0.85) * 0.0012 - ss(t, 0.92, 1) * 0.002,
      (c, t) => c.copy(top).lerp(C(0x1c1612), ss(t, 0.55, 0.7)), { seg: 6, rad: 6, up: V(0, 0, 1) });
  }
  body.add(new THREE.Mesh(S.build(), mat));

  const claws = [-1, 1].map((s) => {
    const K = new Skin();
    const big = s > 0 && variant % 2 === 0 ? 1.25 : 1;
    K.limb([[0, 0, 0], [s * 0.012, 0.002, 0.012], [s * 0.01, 0.004, 0.024], [-s * 0.004, 0.003, 0.034], [-s * 0.018, 0.0, 0.038], [-s * 0.028, -0.002, 0.037]],
      profile([[0, 0.004], [0.25, 0.005], [0.38, 0.0045], [0.5, 0.0085 * big], [0.68, 0.0095 * big], [0.8, 0.005], [1, 0.001]]),
      (c, t, a, p, cx, cy) => { c.copy(top).lerp(dark, fbm2(p.x * 90, p.z * 90, 2) * 0.4); c.lerp(belly, ss(-cy, 0.1, 0.8) * 0.7); c.lerp(tipC, ss(t, 0.86, 1)); },
      { seg: 16, rad: 10, flat: (t) => (t > 0.4 ? 1.25 : 0.9) });
    const m = new THREE.Mesh(K.build(), mat);
    m.position.set(s * 0.036, 0.016, 0.024);
    const F = new Skin();
    F.limb([[0, 0, 0], [-s * 0.01, 0.002, 0.002], [-s * 0.018, -0.002, 0.0]], (t) => 0.004 * (1 - t) + 0.0008, (c, t) => c.copy(top).lerp(tipC, ss(t, 0.5, 1)), { seg: 6, rad: 6 });
    const finger = new THREE.Mesh(F.build(), mat); finger.position.set(-s * 0.012, 0.009, 0.037); m.add(finger);
    m.userData.finger = finger;
    body.add(m);
    return m;
  });

  const legs = [];
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const K = new Skin();
    const L = [0.058, 0.064, 0.062, 0.052][i];
    const pts = [[0, 0, 0], [s * L * 0.3, 0.006, 0], [s * L * 0.55, 0.009, 0], [s * L * 0.8, 0.001, 0], [s * L * 1.08, -0.014, 0]];
    K.limb(pts, (t) => (0.0052 * (1 - t * 0.78) + 0.0005) * (1 - 0.25 * Math.exp(-Math.pow((t - 0.45) / 0.04, 2)) - 0.2 * Math.exp(-Math.pow((t - 0.72) / 0.04, 2))),
      (c, t, a, p, cx, cy) => { c.copy(top).lerp(dark, 0.25 + 0.3 * Math.max(0, Math.sin(t * 14))); c.lerp(belly, ss(-cy, 0.3, 0.9) * 0.3); c.lerp(tipC, ss(t, 0.85, 1)); },
      { seg: 12, rad: 6, flat: 0.8, up: V(0, 0, 1) });
    const m = new THREE.Mesh(K.build(), mat);
    m.position.set(s * (0.042 - Math.max(0, i - 1) * 0.004), 0.014, 0.016 - i * 0.013);
    m.rotation.y = -s * (0.75 - i * 0.5);
    root.add(m);
    legs.push({ m, s, i, base: m.rotation.y });
  }
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const shadow = contactShadow(0.26, 0.19, 0.8); shadow.material.map = blobTex(); shadow.material.color.set(0x1a100a); shadow.position.y = 0.004; root.add(shadow);
  return { root, body, claws, legs, shadow };
}

// ---------------- 海星 ----------------
export function seaStarGeometry(seed = 1, base = 0xb86a48, light = 0xe0b08a) {
  const R = rng(seed), B = C(base), L = C(light), D = B.clone().multiplyScalar(0.62);
  const S = new Skin();
  const arms = Array.from({ length: 5 }, (_, i) => ({ a: i / 5 * Math.PI * 2 + (R() - 0.5) * 0.25, len: 0.85 + R() * 0.2, bend: (R() - 0.5) * 0.5 }));
  const radius = (a) => {
    let best = 0.34;
    for (const A of arms) {
      const d = Math.atan2(Math.sin(a - A.a), Math.cos(a - A.a));
      const k = Math.exp(-Math.pow(Math.abs(d) / 0.26, 1.8));
      best = Math.max(best, 0.34 + (A.len - 0.34) * k);
    }
    return best;
  };
  const near = (a) => { let b = arms[0], bd = 9; for (const A of arms) { const d = Math.abs(Math.atan2(Math.sin(a - A.a), Math.cos(a - A.a))); if (d < bd) { bd = d; b = A; } } return [b, bd]; };
  const nu = 120, nv = 14;
  const bendAt = (a) => { let s = 0, w = 0; for (const A of arms) { const d = Math.atan2(Math.sin(a - A.a), Math.cos(a - A.a)), k = Math.exp(-d * d / 0.2); s += A.bend * k; w += k; } return s / w; };
  S.sheet(nu, nv, (u, v) => {
    const a = u * Math.PI * 2, r = v * radius(a);
    const aa = a + bendAt(a) * r * r * 0.6;
    const h = 0.12 * Math.pow(Math.max(0, 1 - v * v), 0.7) * (1 - 0.45 * ss(r, 0.2, 1));
    return V(Math.cos(aa) * r, h - 0.025, Math.sin(aa) * r);
  }, (c, u, v, q) => {
    const a = u * Math.PI * 2, [, d] = near(a);
    const n = fbm2(q.x * 5 + seed, q.z * 5, 3), sp = noise2(q.x * 28 + seed, q.z * 28);
    c.copy(B).lerp(D, ss(n, 0.5, 0.75) * 0.6 + ss(v, 0.85, 1) * 0.4);
    c.lerp(L, (1 - ss(d, 0, 0.08)) * 0.25 + ss(sp, 0.7, 0.85) * 0.4);
    c.multiplyScalar(1 - 0.35 * ss(v, 0.7, 1));
  });
  const g = S.build();
  if (g.attributes.normal.getY(nu + 5) < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; g.computeVertexNormals(); }
  return g;
}

// ---------------- 锦鲤 ----------------
function koiTexture(seed, base, patch) {
  return canvasTex(512, 256, (g, w, h) => {
    const R = rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const blob = (x, y, r, col) => {
      g.fillStyle = col; g.beginPath();
      for (let k = 0; k <= 24; k++) { const a = k / 24 * 6.283, rr = r * (0.75 + 0.35 * noise2(k * 0.7 + x, y)); g.lineTo(x + Math.cos(a) * rr * 1.2, y + Math.sin(a) * rr); }
      g.fill();
    };
    for (let i = 0; i < 7; i++) blob(w * (0.17 + R() * 0.16), h * (0.12 + i * 0.12 + R() * 0.05), 30 + R() * 28, patch);
    g.lineWidth = 1.2;
    for (let y = 0; y < h; y += 9) for (let x = (y / 9) % 2 ? 6 : 0; x < w; x += 12) {
      g.strokeStyle = 'rgba(60,40,30,.16)'; g.beginPath(); g.arc(x, y, 6, 0.1, Math.PI - 0.1); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(x, y - 2, 4, 0.3, Math.PI - 0.3); g.stroke();
    }
    const gr = g.createLinearGradient(w * 0.5, 0, w, 0);
    gr.addColorStop(0, 'rgba(255,248,235,0)'); gr.addColorStop(0.5, 'rgba(255,248,235,.7)'); gr.addColorStop(1, 'rgba(255,248,235,0)');
    g.fillStyle = gr; g.fillRect(w * 0.5, 0, w / 2, h);
  });
}

export function fishGeometry({ len = 0.48, wid = 0.068, hgt = 0.062, fin = 0xf2d8c0, body = 0xffffff, finK = 1, seg = 26, rad = 18 } = {}) {
  const S = new Skin(), B = C(body), F = C(fin);
  const wP = profile([[0, 0.18], [0.06, 0.55], [0.2, 0.92], [0.32, 1], [0.55, 0.82], [0.8, 0.42], [0.95, 0.2], [1, 0.16]]);
  const hP = profile([[0, 0.2], [0.07, 0.6], [0.25, 1], [0.45, 0.95], [0.75, 0.55], [0.95, 0.3], [1, 0.28]]);
  const z0 = len * 0.5, rings = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    rings.push({ c: V(0, Math.sin(t * 3) * 0.004, z0 - t * len), x: V(-1, 0, 0), y: V(0, 1, 0), rx: wid * wP(t), ry: hgt * hP(t),
      shape: (cx, cy) => [cx * (cy < 0 ? 1.05 : 0.95), cy < 0 ? cy * 0.85 : cy] });
  }
  S.loft(rings, rad, (c, t, a, p, cx, cy) => {
    c.copy(B);
    const e = Math.hypot((t - 0.1) * len, (cy - 0.25) * hgt * 0.8);
    if (Math.abs(cx) > 0.7 && e < len * 0.02) c.setRGB(0.12, 0.1, 0.09);
    if (t > 0.17 && t < 0.2 && Math.abs(cx) > 0.5) c.multiplyScalar(0.8);
  });
  const finCol = (c, u, v) => { c.copy(F).multiplyScalar(0.8 + 0.1 * Math.sin(u * 30) - v * 0.15); };
  const fo = { u0: 0.74, u1: 0.76, v0: 0.5, v1: 0.52, w: (v) => 0.6 + v * 0.4 };
  const finStart = S.i.length, finV = S.p.length / 3;
  const zt = z0 - len;
  S.sheet(10, 6, (u, v) => {
    const s = u * 2 - 1, L = len * 0.32 * finK * (0.65 + 0.35 * Math.abs(s));
    const sp = s * lerp(len * 0.025, len * 0.16 * finK, v);
    return V(sp * 0.55 * v + Math.sin(v * 3) * 0.004, sp * (1 - 0.25 * v), zt + 0.01 - v * L);
  }, finCol, fo);
  S.sheet(16, 4, (u, v) => {
    const t = lerp(0.32, 0.7, u), y0 = hgt * hP(t) * 0.95;
    const f = Math.sin(Math.PI * Math.pow(u, 0.7));
    return V(v * len * 0.02 * f, y0 - len * 0.004 + v * len * 0.09 * f * finK, z0 - t * len - v * len * 0.05);
  }, finCol, fo);
  for (const sg of [-1, 1]) for (const [t, k] of [[0.24, 1], [0.52, 0.6]]) {
    const x0 = wid * wP(t) * 0.8, zz = z0 - t * len, L = len * 0.2 * k * finK;
    S.sheet(6, 4, (u, v) => {
      const ang = lerp(0.2, 1.3, u);
      return V(sg * (x0 + Math.cos(ang) * L * v), -hgt * 0.35 - v * len * 0.025, zz - Math.sin(ang) * L * v);
    }, finCol, fo);
  }
  // 鳍补上背面，身体只画正面，避免透明叠加出碎片
  const finEnd = S.i.length, off = S.p.length / 3 - finV;
  S.p.push(...S.p.slice(finV * 3)); S.c.push(...S.c.slice(finV * 3)); S.uv.push(...S.uv.slice(finV * 2)); S.w.push(...S.w.slice(finV));
  for (let i = finStart; i < finEnd; i += 3) S.i.push(S.i[i] + off, S.i[i + 2] + off, S.i[i + 1] + off);
  return S.build();
}

export function koiMaterial(seed, base, patch, ink, wind, phase) {
  const map = koiTexture(seed, base, patch, ink);
  const m = new THREE.MeshBasicMaterial({ map, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: true, side: THREE.FrontSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uT = wind; sh.uniforms.uP = phase;
    sh.vertexShader = 'uniform float uT, uP; attribute float aW; varying vec3 vKN; varying float vFin;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float k = smoothstep(.18, -.4, position.z);
      transformed.x += sin(uT * 5.5 + uP + position.z * 11.) * .04 * k * k + sin(uT * 1.3 + uP) * .012 * k;
      vKN = normal; vFin = aW;`);
    sh.fragmentShader = 'varying vec3 vKN; varying float vFin;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb *= vFin > .1 ? .8 : .55 + .42 * clamp(vKN.y * .8 + .3, 0., 1.);
      float kl = dot(diffuseColor.rgb, vec3(.299, .587, .114));
      diffuseColor.rgb = max(mix(vec3(kl), diffuseColor.rgb, 1.35), 0.);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12, .46, .42), .16 + vFin * .15);
      diffuseColor.a *= 1. - vFin * .5;`);
  };
  m.customProgramCacheKey = () => 'koi-v25';
  return m;
}

// ---------------- 翠鸟 ----------------
function featherTex() {
  return canvasTex(512, 512, (g, w, h) => {
    const R = rng(77);
    g.fillStyle = '#e0e0e0'; g.fillRect(0, 0, w, h);
    for (let y = -10; y < h + 20; y += 11) for (let x = -10 + (Math.round(y / 11) % 2) * 8; x < w + 20; x += 16) {
      const v = 190 + R() * 65, jx = x + (R() - 0.5) * 5;
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.55)';
      g.beginPath(); g.ellipse(jx, y, 8, 12, (R() - 0.5) * 0.3, 0, 6.3); g.fill();
      g.strokeStyle = 'rgba(90,90,90,.18)'; g.lineWidth = 1; g.beginPath(); g.arc(jx, y, 8, 0.2, Math.PI - 0.2); g.stroke();
    }
    for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(R() * w, R() * h, 2, 3); }
  }, { repeat: true });
}

export function makeKingfisher() {
  const bird = new THREE.Group(); bird.name = 'kingfisher';
  const tex = featherTex();
  const back = C(0x2f6f86), backL = C(0x4f9aa8), wingC = C(0x2c5a6e), chest = C(0xc27a48), chestD = C(0x9a5a36), throat = C(0xece2cc), beak = C(0x2a2624), foot = C(0xb0603e);
  const headU = { uHead: { value: new THREE.Vector4(0, 0, 0, 0) }, uBreath: { value: 0 } };
  const pivot = V(0, 0.088, 0.018);
  const vertex = `
    {
      vec3 pv = vec3(${pivot.x.toFixed(4)}, ${pivot.y.toFixed(4)}, ${pivot.z.toFixed(4)});
      float hw = aW;
      vec3 q = transformed - pv;
      float ya = uHead.x * hw, pa = uHead.y * hw;
      float cy = cos(ya), sy = sin(ya), cp = cos(pa), sp = sin(pa);
      q = vec3(q.x, q.y * cp - q.z * sp, q.y * sp + q.z * cp);
      q = vec3(q.x * cy + q.z * sy, q.y, -q.x * sy + q.z * cy);
      transformed = pv + q;
      transformed += normal * uBreath * (1. - hw) * .0012;
    }`;
  const mat = creatureMaterial({ map: tex, key: 'bird', rim: 0.14, vertex, uniforms: headU });
  const S = new Skin();
  const spine = new THREE.CatmullRomCurve3([V(0, 0.03, -0.05), V(0, 0.045, -0.025), V(0, 0.065, 0.0), V(0, 0.088, 0.014), V(0, 0.108, 0.02), V(0, 0.122, 0.03), V(0, 0.124, 0.048), V(0, 0.12, 0.058)]);
  const rxP = profile([[0, 0.008], [0.12, 0.022], [0.3, 0.031], [0.45, 0.029], [0.58, 0.024], [0.7, 0.026], [0.82, 0.026], [0.93, 0.017], [1, 0.008]]);
  const ryP = profile([[0, 0.008], [0.12, 0.02], [0.3, 0.03], [0.45, 0.03], [0.58, 0.025], [0.7, 0.027], [0.82, 0.026], [0.93, 0.016], [1, 0.008]]);
  const rings = [], N = 40;
  for (let i = 0; i <= N; i++) {
    const t = i / N, c = spine.getPointAt(t), T = spine.getTangentAt(t);
    const x = V(1, 0, 0), y = V().crossVectors(T, x).normalize();
    rings.push({ c, x, y, rx: rxP(t), ry: ryP(t) });
  }
  const hw = (t) => ss(t, 0.5, 0.66);
  S.loft(rings, 28, (c, t, a, p, cx, cy) => {
    const n = fbm2(p.x * 80 + p.y * 30, p.z * 80 + p.y * 50, 2);
    if (t < 0.6) {
      const dorsal = ss(cy + (n - 0.5) * 0.3, -0.05, 0.35);
      c.copy(chest).lerp(chestD, n * 0.5);
      c.lerp(mix(back, backL, ss(cy, 0.6, 1) * 0.8 + n * 0.2), dorsal);
      c.lerp(throat, ss(t, 0.5, 0.6) * ss(-cy, 0.3, 0.8));
    } else {
      c.copy(back).lerp(backL, n * 0.4);
      const side = Math.abs(cx);
      c.lerp(chest, ss(side, 0.55, 0.8) * (1 - ss(cy, 0.05, 0.3)) * ss(t, 0.66, 0.72) * (1 - ss(t, 0.9, 0.97)));
      c.lerp(throat, ss(-cy, 0.45, 0.8) * (1 - ss(t, 0.88, 0.98)));
      c.lerp(throat, ss(side, 0.6, 0.85) * (1 - ss(Math.abs(t - 0.64), 0.01, 0.04)) * (1 - ss(Math.abs(cy), 0.2, 0.5)));
    }
  }, { u1: 1.5, v1: 2, w: hw });
  S.limb([[0, 0.12, 0.05], [0, 0.119, 0.075], [0, 0.117, 0.1], [0, 0.115, 0.112]], profile([[0, 0.0095], [0.2, 0.0075], [0.7, 0.0035], [1, 0.0006]]),
    (c, t, a, p, cx, cy) => { c.copy(beak); if (cy < -0.3 && t < 0.5) c.lerp(chestD, 0.6); }, { seg: 10, rad: 10, flat: 1.15, w: 1 });
  for (const s of [-1, 1]) {
    S.limb([[s * 0.0225, 0.128, 0.04], [s * 0.0255, 0.128, 0.04]], (t) => 0.0042 * Math.sin(Math.PI * (0.15 + t * 0.8)) + 0.0003,
      (c) => c.setRGB(0.05, 0.04, 0.035), { seg: 4, rad: 8, w: 1 });
    S.limb([[s * 0.0256, 0.1295, 0.0412], [s * 0.0262, 0.1295, 0.0412]], () => 0.0009, (c) => c.setRGB(1, 1, 1), { seg: 1, rad: 4, w: 1 });
  }
  for (const s of [-1, 1]) {
    S.sheet(8, 14, (u, v) => {
      const t = lerp(0.5, 0.02, v);
      const c = spine.getPointAt(t), T = spine.getTangentAt(t), y = V().crossVectors(T, V(1, 0, 0)).normalize();
      const ang = lerp(0.15, 1.35, u) * (1 - v * 0.35) + v * 0.25;
      const rr = 1.07 + 0.04 * Math.sin(u * Math.PI);
      const q = c.clone().addScaledVector(V(s, 0, 0), Math.sin(ang) * rxP(t) * rr).addScaledVector(y, Math.cos(ang) * ryP(t) * rr);
      q.z -= ss(v, 0.7, 1) * 0.025; q.y -= ss(v, 0.7, 1) * 0.008;
      q.x *= 1 - ss(v, 0.75, 1) * 0.5;
      return q;
    }, (c, u, v) => {
      c.copy(wingC).lerp(backL, (1 - ss(v, 0.2, 0.5)) * 0.35 + 0.08 * Math.max(0, Math.sin(u * 18)));
      c.lerp(C(0x1f3440), ss(v, 0.6, 1) * 0.6);
      c.multiplyScalar(1 - 0.15 * Math.exp(-Math.pow((v - 0.45) / 0.06, 2)));
    }, { u1: 0.5, v1: 1 });
  }
  for (const s of [-1, 1]) {
    S.limb([[s * 0.01, 0.03, 0.0], [s * 0.011, 0.015, 0.004], [s * 0.011, 0.004, 0.006]], () => 0.0022, (c) => c.copy(foot), { seg: 4, rad: 5, up: V(0, 0, 1) });
    for (const dz of [[0.004, 0.016], [-0.003, 0.015], [0.0, -0.012], [0.009, 0.01]]) {
      S.limb([[s * 0.011, 0.004, 0.006], [s * (0.011 + dz[0] * 0.5), 0.0025, 0.006 + dz[1] * 0.5], [s * (0.011 + dz[0]), 0.001, 0.006 + dz[1]]], (t) => 0.0016 * (1 - t * 0.6), (c, t) => c.copy(foot).lerp(beak, ss(t, 0.8, 1)), { seg: 4, rad: 4 });
    }
  }
  const bg = S.build();
  { const P = bg.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setY(i, y - 0.01 * ss(y, 0.004, 0.03)); } }
  const body = new THREE.Mesh(bg, mat); bird.add(body);
  const T = new Skin();
  for (let k = -2; k <= 2; k++) {
    T.sheet(2, 6, (u, v) => {
      const wd = 0.0065 * Math.sin(Math.PI * Math.min(1, 0.3 + v * 0.8)) + 0.001;
      return V(k * 0.004 * (1 + v) + (u - 0.5) * 2 * wd, Math.abs(k) * -0.0008 + Math.sin(v * 3) * 0.002, -v * (0.058 - Math.abs(k) * 0.004));
    }, (c, u, v) => c.copy(back).lerp(C(0x1f3440), v * 0.6 + (u === 0.5 ? 0 : 0.1)));
  }
  const tail = new THREE.Mesh(T.build(), creatureMaterial({ map: tex, key: 'birdtail', rim: 0.12 })); tail.position.set(0, 0.023, -0.042); tail.rotation.x = -0.35; bird.add(tail);
  bird.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const shadow = contactShadow(0.1, 0.1, 0.4); shadow.position.y = 0.0015; bird.add(shadow);
  function update(t) {
    // 翠鸟式的顿挫转头，由时间直接求出
    const slot = Math.floor(t / 1.7), f = ss(t - slot * 1.7, 0, 0.18);
    const Y = (k) => (noise2(k * 3.1, 1.7) - 0.5) * 1.6, P = (k) => (noise2(k * 1.3, 8.2) - 0.4) * 0.5;
    const yaw = lerp(Y(slot - 1), Y(slot), f), pitch = lerp(P(slot - 1), P(slot), f);
    const bob = Math.pow(Math.max(0, Math.sin(t * 0.9)), 12);
    headU.uHead.value.set(yaw, pitch + bob * 0.3, 0, 0);
    headU.uBreath.value = Math.sin(t * 3);
    tail.rotation.x = -0.35 + bob * 0.25 + Math.sin(t * 2.3) * 0.03;
    body.rotation.x = bob * 0.06;
  }
  return { bird, update };
}

// ---------------- 蝴蝶 ----------------
const _bfly = {};
function bflyTex(kind) {
  if (_bfly[kind]) return _bfly[kind];
  const P = {
    yellow: ['#e9c860', '#f3dc8a', '#3a2e24', '#f6efd8'],
    orange: ['#d98a48', '#e8a868', '#3a2a22', '#f4ead8'],
    blue: ['#5f86b8', '#8fb0d0', '#2a2c38', '#e8eef4'],
    white: ['#eeeae0', '#f8f6f0', '#4a4640', '#ffffff'],
    pink: ['#d8a0a0', '#ecc4bc', '#4a3434', '#fbf0ea'],
    morpho: ['#3f78b0', '#78b0d8', '#1e2430', '#dfeaf4'],
  }[kind];
  return _bfly[kind] = canvasTex(256, 256, (g, w, h) => {
    const R = rng(kind.length * 13 + 5);
    const fore = () => { g.beginPath(); g.moveTo(4, 118); g.bezierCurveTo(40, 40, 150, 8, 236, 18); g.bezierCurveTo(250, 50, 220, 110, 190, 128); g.bezierCurveTo(130, 140, 60, 136, 4, 128); g.closePath(); };
    const hind = () => { g.beginPath(); g.moveTo(4, 124); g.bezierCurveTo(80, 118, 170, 130, 176, 170); g.bezierCurveTo(180, 215, 120, 246, 70, 236); g.bezierCurveTo(30, 228, 10, 180, 4, 140); g.closePath(); };
    for (const f of [hind, fore]) {
      f(); const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, P[0]); gr.addColorStop(0.6, P[1]); gr.addColorStop(1, P[0]);
      g.fillStyle = gr; g.fill();
      g.save(); f(); g.clip();
      g.strokeStyle = P[2]; g.lineWidth = 22; f(); g.stroke();
      g.globalAlpha = 0.35; g.lineWidth = 2;
      for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(6, 128); const a = (f === fore ? -0.9 : 0.1) + i * 0.16; g.quadraticCurveTo(80, 128 + Math.sin(a) * 60, 260 * Math.cos(a), 128 + Math.sin(a) * 260); g.stroke(); }
      g.globalAlpha = 1;
      g.fillStyle = 'rgba(40,30,25,.35)'; g.beginPath(); g.ellipse(0, 130, 50, 70, 0, 0, 6.3); g.fill();
      g.fillStyle = P[3];
      for (let i = 0; i < 6; i++) { const a = (f === fore ? -0.55 : 0.35) + i * 0.1; const r = f === fore ? 205 : 150; g.beginPath(); g.arc(Math.cos(a) * r, 128 + Math.sin(a) * r * 0.8, 4, 0, 6.3); g.fill(); }
      for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(255,255,255,' + R() * 0.12 + ')'; g.fillRect(R() * w, R() * h, 2, 2); }
      g.restore();
    }
    g.fillStyle = '#fff'; g.fillRect(0, 248, 8, 8);
  });
}

export function makeButterfly(kind, wind, phase) {
  const S = new Skin();
  const span = 0.05, W1 = C(0xffffff);
  for (const s of [-1, 1]) {
    const base = S.uv.length;
    S.sheet(6, 4, (u, v) => V(s * (0.002 + u * span), Math.sin(u * Math.PI) * 0.002, lerp(0.026, -0.024, v)), (c) => c.copy(W1), { w: 1 });
    for (let j = 0, k = base; j <= 4; j++) for (let i = 0; i <= 6; i++, k += 2) { S.uv[k] = i / 6; S.uv[k + 1] = 1 - j / 4; }
  }
  const bodyC = C(0x2e2620);
  S.limb([[0, 0, 0.016], [0, 0.001, 0.006], [0, 0, -0.008], [0, -0.001, -0.022]], profile([[0, 0.001], [0.12, 0.0032], [0.25, 0.0022], [0.4, 0.0036], [0.6, 0.0026], [1, 0.0008]]),
    (c, t) => c.copy(bodyC).multiplyScalar(0.8 + 0.4 * Math.max(0, Math.sin(t * 30))), { seg: 10, rad: 6, u0: 0.008, u1: 0.02, v0: 0.008, v1: 0.02 });
  for (const s of [-1, 1]) S.limb([[s * 0.001, 0.002, 0.015], [s * 0.006, 0.006, 0.024], [s * 0.011, 0.007, 0.03]], (t) => 0.0004 + ss(t, 0.85, 1) * 0.0006, (c) => c.copy(bodyC), { seg: 4, rad: 3, u0: 0.008, u1: 0.02, v0: 0.008, v1: 0.02 });
  const U = { uT: wind, uP: { value: phase }, uFlap: { value: 1 } };
  const mat = creatureMaterial({ map: bflyTex(kind), key: 'bfly', alphaTest: 0.5, rim: 0.05, uniforms: U, vertex: `
    if (aW > .5) {
      float ph = uT * 16. + uP;
      float beat = .5 + .5 * sin(ph + .6 * sin(ph * .5));
      float fl = mix(.35, .15 + 1.05 * beat, uFlap);
      float ax = abs(position.x);
      float bend = fl + ax * 4. * (beat - .5) * uFlap;
      transformed.x = sign(position.x) * ax * cos(bend);
      transformed.y = position.y + ax * sin(bend);
    }` });
  const m = new THREE.Mesh(S.build(), mat);
  m.castShadow = true;
  return { m, U };
}

// ---------------- 海鸥 ----------------
let _gullMat;
export function makeGull() {
  const g = new THREE.Group();
  const white = C(0xf2efe8), grey = C(0x9aa4ac), black = C(0x2a2c30), yel = C(0xd8a040);
  const mat = _gullMat ||= creatureMaterial({ key: 'gull', rim: 0.1 });
  const S = new Skin();
  const rP = profile([[0, 0.015], [0.15, 0.05], [0.4, 0.075], [0.6, 0.07], [0.72, 0.045], [0.82, 0.048], [0.92, 0.04], [1, 0.012]]);
  const rings = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; rings.push({ c: V(0, ss(t, 0.6, 0.85) * 0.03, lerp(-0.28, 0.28, t)), x: V(1, 0, 0), y: V(0, 1, 0), rx: rP(t), ry: rP(t) * 0.9 }); }
  S.loft(rings, 14, (c, t, a, p, cx, cy) => c.copy(white).lerp(grey, ss(cy, 0.4, 0.9) * (1 - ss(t, 0.6, 0.7)) * 0.8));
  S.limb([[0, 0.025, 0.27], [0, 0.02, 0.35]], (t) => 0.014 * (1 - t) + 0.002, (c) => c.copy(yel), { seg: 3, rad: 6 });
  S.sheet(4, 3, (u, v) => V((u - 0.5) * lerp(0.06, 0.14, v), 0, -0.24 - v * 0.14), (c) => c.copy(white));
  g.add(new THREE.Mesh(S.build(), mat));
  const wings = [];
  const wingPart = (len, c0, c1, sweep, outer) => {
    const K = new Skin();
    K.sheet(8, 3, (u, v) => {
      const ch = lerp(c0, c1, u);
      return V(u * len, Math.sin(v * Math.PI) * 0.012, ch * 0.4 - v * ch - sweep * u * u);
    }, (c, u, v) => { c.copy(grey).lerp(white, ss(v, 0.75, 1) * 0.8); if (outer) c.lerp(black, ss(u, 0.45, 0.75)); });
    return new THREE.Mesh(K.build(), mat);
  };
  for (const sd of [-1, 1]) {
    const mirror = new THREE.Group(); mirror.position.set(sd * 0.05, 0.02, 0.03); mirror.scale.x = sd; g.add(mirror);
    const root = new THREE.Group(); root.add(wingPart(0.32, 0.2, 0.16, 0.0, false));
    const tip = new THREE.Group(); tip.position.x = 0.32; root.add(tip); tip.add(wingPart(0.32, 0.16, 0.03, 0.12, true));
    mirror.add(root); wings.push({ root, tip });
  }
  g.scale.setScalar(1.25);
  return { g, wings };
}
