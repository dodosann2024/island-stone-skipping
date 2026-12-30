import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintU, PAINT_GLSL, PAINT_LIGHT, GOUACHE_GLSL, matte, matteShader } from './painterly.js';
import { canyonTextures, barkTexture, brushTexture } from './gouache.js';
import { noise2, fbm2, clamp, ss, rng, LAKE, FALLS } from './expansionLayout.js';

// 顶点色几何拼装
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.s = []; this.uv = []; this.hasUv = false; }
  v(x, y, z, nx, ny, nz, col, sway = 0) {
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(col.r, col.g, col.b); this.s.push(sway); this.uv.push(0.006, 0.976);
    return this.p.length / 3 - 1;
  }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  add(geo, m, colorFn, swayFn) {
    const g = geo;
    const P = g.attributes.position, N = g.attributes.normal;
    const nm = new THREE.Matrix3().getNormalMatrix(m);
    const base = this.p.length / 3, v = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Color();
    for (let k = 0; k < P.count; k++) {
      v.fromBufferAttribute(P, k).applyMatrix4(m);
      n.fromBufferAttribute(N, k).applyMatrix3(nm).normalize();
      colorFn(v, n, c);
      this.v(v.x, v.y, v.z, n.x, n.y, n.z, c, swayFn ? swayFn(v) : 0);
    }
    if (g.index) for (let k = 0; k < g.index.count; k++) this.i.push(base + g.index.getX(k));
    else for (let k = 0; k < P.count; k++) this.i.push(base + k);
  }
  // 渐细的弯曲枝干（支持沿枝干轴向连续 UV，用于手绘树皮防拉伸）
  limb(pts, r0, r1, col, seg = 8, rad = 7, colorFn, rFn = null, uvScale = 0) {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const fr = curve.computeFrenetFrames(seg, false);
    const len = curve.getLength();
    if (uvScale) this.hasUv = true;
    const base = this.p.length / 3, c = new THREE.Color(), P = new THREE.Vector3(), N = new THREE.Vector3();
    // 圆周 UV 用 [0,1) 不封口：闭合边单独复制顶点，避免整数环绕产生竖向接缝
    const radN = rad;
    for (let s = 0; s <= seg; s++) {
      const t = s / seg; curve.getPointAt(t, P);
      const r = r0 + (r1 - r0) * t;
      for (let k = 0; k <= radN; k++) {
        const a = (k / radN) * Math.PI * 2;
        N.copy(fr.normals[s]).multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[s], Math.sin(a));
        const rr = rFn ? r * rFn(t, a) : r;
        const x = P.x + N.x * rr, y = P.y + N.y * rr, z = P.z + N.z * rr;
        c.copy(col);
        if (colorFn) colorFn(c, t, a, x, y, z);
        this.v(x, y, z, N.x, N.y, N.z, c);
        if (uvScale) {
          // u 为圆周相位（0..1），v 为弧长；着色器里用世界坐标噪声打破接缝
          this.uv[this.uv.length - 2] = k / radN;
          this.uv[this.uv.length - 1] = t * len * 0.38 * uvScale;
        }
        if (s < seg && k < radN) { const i0 = base + s * (radN + 1) + k, i1 = i0 + radN + 1; this.i.push(i0, i0 + 1, i1, i0 + 1, i1 + 1, i1); }
      }
    }
  }
  // 一片叶子（菱形），法线沿树冠球面
  leaf(o, d, side, len, w, c0, c1, nrm, sway = 1) {
    const a = this.v(o.x, o.y, o.z, nrm.x, nrm.y, nrm.z, c0, sway * 0.6);
    const P = (t, s, k) => { _c.copy(c0).lerp(c1, k); return this.v(o.x + d.x * len * t + side.x * w * s, o.y + d.y * len * t + side.y * w * s, o.z + d.z * len * t + side.z * w * s, nrm.x, nrm.y, nrm.z, _c, sway); };
    const b = P(0.3, 0.9, 0.3), c = P(0.7, 0.75, 0.7), t = P(1, 0, 1), e = P(0.7, -0.75, 0.7), f = P(0.3, -0.9, 0.3);
    this.i.push(a, b, c, a, c, t, a, t, e, a, e, f);
  }
  // 叶簇贴片：中心 o，沿 a、b 两轴展开
  card(o, a, b, w, h, col, nrm, sway = 1, tile = 0, nrmFn = null) {
    this.hasUv = true;
    const u0 = tile * 0.25 + 0.014, u1 = tile * 0.25 + 0.248;
    const base = this.p.length / 3;
    const cs = [[-1, -1, u0, 0.004], [1, -1, u1, 0.004], [1, 1, u1, 0.996], [-1, 1, u0, 0.996]];
    for (const [sx, sy, tu, tv] of cs) {
      const x = o.x + a.x * w * 0.5 * sx + b.x * h * 0.5 * sy, y = o.y + a.y * w * 0.5 * sx + b.y * h * 0.5 * sy, z = o.z + a.z * w * 0.5 * sx + b.z * h * 0.5 * sy;
      const n = nrmFn ? nrmFn(x, y, z, _cn) : nrm;
      this.v(x, y, z, n.x, n.y, n.z, col, sway);
      this.uv[this.uv.length - 2] = tu; this.uv[this.uv.length - 1] = tv;
    }
    this.quad(base, base + 1, base + 2, base + 3);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSway', new THREE.Float32BufferAttribute(this.s, 1));
    if (this.hasUv) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.i);
    g.computeBoundingSphere();
    return g;
  }
}
const _c = new THREE.Color(), _cn = new THREE.Vector3();

export const M4 = (x, y, z, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));

// 圆润的手绘岩石
export function rockGeo(seed = 1, detail = 2, rough = 0.22) {
  let g = new THREE.IcosahedronGeometry(1, Math.max(detail, 2));
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = fbm2(v.x * 1.1 + seed * 3.1 + v.y * 0.6, v.z * 1.1 - v.y * 0.8 + seed, 2) - 0.5;
    v.multiplyScalar(1 + n * rough * 1.6);
    if (v.y < -0.3) v.y = -0.3 + (v.y + 0.3) * 0.5;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

// 凿刻的峡谷岩块：棱角分明的阶梯岩板，边缘带细微倒角
export function cragGeo(seed = 1) {
  const R = rng(seed * 977);
  const N = 6 + Math.floor(R() * 3);
  const ang = [], rad = [];
  for (let i = 0; i < N; i++) { ang.push(i / N * Math.PI * 2 + (R() - 0.5) * 0.35); rad.push(0.78 + R() * 0.22); }
  // 每层一个轮廓：[y, 缩放]
  const levels = [[-1, 0.95], [-0.55, 1.0], [-0.5, 0.93], [0.05, 0.95], [0.1, 0.86], [0.62, 0.86], [0.7, 0.78], [0.9, 0.74], [1.0, 0.62]];
  const rings = levels.map(([y, s], j) => ang.map((a, i) => {
    const k = rad[i] * s * (0.94 + R() * 0.1);
    const tilt = Math.cos(a + seed) * 0.06 * (j / levels.length);
    return new THREE.Vector3(Math.cos(a) * k, y + tilt + (R() - 0.5) * 0.03, Math.sin(a) * k);
  }));
  const pos = [];
  const tri = (a, b, c) => pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < N; i++) {
    const a = rings[j][i], b = rings[j][(i + 1) % N], c = rings[j + 1][(i + 1) % N], d = rings[j + 1][i];
    tri(a, c, b); tri(a, d, c);
  }
  const top = new THREE.Vector3(0, 1.04, 0), bot = new THREE.Vector3(0, -1, 0), L = rings[rings.length - 1];
  for (let i = 0; i < N; i++) { tri(L[i], top, L[(i + 1) % N]); tri(rings[0][i], rings[0][(i + 1) % N], bot); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  // 确保法线朝外
  const P = g.attributes.position, Nn = g.attributes.normal;
  for (let i = 0; i < P.count; i += 3) {
    const cx = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3, cy = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3, cz = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3;
    if (Nn.getX(i) * cx + Nn.getY(i) * cy + Nn.getZ(i) * cz < 0) {
      const x = P.getX(i + 1), y = P.getY(i + 1), z = P.getZ(i + 1);
      P.setXYZ(i + 1, P.getX(i + 2), P.getY(i + 2), P.getZ(i + 2)); P.setXYZ(i + 2, x, y, z);
    }
  }
  g.computeVertexNormals();
  return g;
}

// 圆润扁平的踏脚石
export function slabGeo(seed = 1) {
  let g = new THREE.IcosahedronGeometry(1, 4);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.atan2(v.z, v.x);
    const r = 1 + 0.1 * Math.sin(a * 2 + seed) + 0.06 * Math.sin(a * 3 + seed * 2.3);
    p.setXYZ(i, v.x * r, Math.sign(v.y) * Math.pow(Math.abs(v.y), 0.55), v.z * r);
  }
  g.computeVertexNormals();
  return g;
}

export function rockColor(base, moss = 0.4) {
  const B = new THREE.Color(base), Mo = new THREE.Color(0x6d8a3a);
  return (v, n, c) => {
    const k = fbm2(v.x * 1.7 + v.y, v.z * 1.7 - v.y * 0.6, 2);
    c.copy(B).multiplyScalar(0.9 + 0.2 * k);
    c.lerp(Mo, ss(n.y + (k - 0.5) * 0.6, 0.55, 0.9) * moss);
  };
}

// 手绘叶簇图集：0 阔叶簇，1 松针簇，2 垂柳叶串，3 棕榈/蕨叶
let _leafTex = null;
export function leafTexture() {
  if (_leafTex) return _leafTex;
  const S = 512, c = document.createElement('canvas'); c.width = S * 4; c.height = S;
  const g = c.getContext('2d');
  const R = rng(4321);
  const grey = (l, warm = 0) => { const v = Math.round(clamp(l, 0, 1) * 255); return 'rgb(' + Math.min(255, v + warm) + ',' + v + ',' + Math.max(0, v - warm) + ')'; };
  const leafShape = (x, y, len, w, ang, col) => {
    g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = col;
    g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(len * 0.25, -w, len * 0.7, -w * 0.8, len, 0);
    g.bezierCurveTo(len * 0.7, w * 0.8, len * 0.25, w, 0, 0);
    g.fill(); g.restore();
  };
  const tile = (i, fn) => { g.save(); g.beginPath(); g.rect(i * S + 30, 6, S - 36, S - 12); g.clip(); g.translate(i * S, 0); fn(); g.restore(); };
  tile(0, () => {
    const blobs = [[S / 2, S / 2, 80]];
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + R() * 0.4, d = 80 + R() * 50; blobs.push([S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, 40 + R() * 30]); }
    for (let layer = 0; layer < 3; layer++) {
      const cnt = [340, 260, 160][layer];
      for (let i = 0; i < cnt; i++) {
        const [bx, by, br] = blobs[Math.floor(R() * blobs.length)];
        const a = R() * 6.28, d = Math.pow(R(), 0.7) * br * (layer === 2 ? 0.8 : 1.15);
        const x = bx + Math.cos(a) * d, y = by + Math.sin(a) * d;
        if (Math.hypot(x - S / 2, y - S / 2) > S * 0.38) continue;
        const out = Math.atan2(y - S / 2, x - S / 2);
        leafShape(x, y, 18 + R() * 10, 7 + R() * 4, out + (R() - 0.5) * 1.8, grey(0.74 + layer * 0.11 + R() * 0.06, layer * 4));
      }
    }
  });
  tile(1, () => {
    const tufts = [];
    for (let i = 0; i < 14; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 130; tufts.push([S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d * 0.8, 45 + R() * 25]); }
    for (let layer = 0; layer < 3; layer++) for (const [tx, ty, tr] of tufts) {
      for (let k = 0; k < 18; k++) {
        const a = R() * 6.28, d = R() * tr * 0.4;
        leafShape(tx + Math.cos(a) * d, ty + Math.sin(a) * d, tr * (0.55 + R() * 0.4), 5 + R() * 3, a, grey(0.74 + layer * 0.11 + R() * 0.06, layer * 3));
      }
    }
  });
  tile(2, () => {
    for (let s = 0; s < 5; s++) {
      const x0 = S * (0.22 + s * 0.14) + (R() - 0.5) * 30, len = S * (0.35 + (1 - Math.abs(s - 2) / 2) * 0.3 + R() * 0.22), bend = (s - 2) * 14 + (R() - 0.5) * 30;
      g.strokeStyle = grey(0.72); g.lineWidth = 3; g.beginPath();
      for (let k = 0; k <= 20; k++) { const t = k / 20; g.lineTo(x0 + bend * t * t, 14 + len * t); }
      g.stroke();
      for (let k = 0; k < 16; k++) {
        const t = k / 16, x = x0 + bend * t * t, y = 20 + len * t, sg = k % 2 ? 1 : -1;
        leafShape(x, y, (44 + R() * 20) * (1 - t * 0.45), 8 + R() * 3, Math.PI / 2 + sg * (0.35 + R() * 0.45), grey(0.82 + R() * 0.18, 6));
      }
    }
  });
  tile(3, () => {
    const cx = S / 2;
    g.strokeStyle = grey(0.75); g.lineWidth = 5; g.beginPath(); g.moveTo(cx, S - 12); g.lineTo(cx, 16); g.stroke();
    for (let k = 0; k < 26; k++) {
      const t = k / 26, y = S - 40 - t * (S - 70);
      const len = S * 0.42 * Math.sin(Math.min(1, t * 1.15 + 0.12) * Math.PI) * 0.95 + 20;
      for (const sg of [-1, 1]) leafShape(cx, y, len, 9, -Math.PI / 2 + sg * (1.05 - t * 0.5), grey(0.82 + R() * 0.16, 4));
    }
  });
  g.fillStyle = '#fff'; g.fillRect(0, 0, 26, 26);
  const img = g.getImageData(0, 0, S * 4, S), D = img.data;
  for (let i = 0; i < D.length; i += 4) if (D[i + 3] < 8) { D[i] = D[i + 1] = D[i + 2] = 215; D[i + 3] = 0; }
  const tex = new THREE.DataTexture(new Uint8Array(D.buffer.slice(0)), S * 4, S, THREE.RGBAFormat);
  tex.flipY = true; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.needsUpdate = true;
  _leafTex = tex;
  return tex;
}

// 树冠叶团：柔和内核 + 外层手绘叶簇贴片，法线沿球面传递
const puffBase = (() => { let g = new THREE.IcosahedronGeometry(1, 1); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g); g.computeVertexNormals(); return g; })();
export function puff(G, R, cx, cy, cz, rx, ry, rz, pal, { leaves = 40, leafLen = 0.5, crown = null, core = true, sway = 1, tile = 0, card = 0, cards = 0, coreK = 0.4 } = {}) {
  G.hasUv = true;
  const [dark, mid, light] = pal;
  const C = crown || [cx, cy, cz, rx];
  const col = (ny, k, out) => {
    const t = clamp(ny * 0.5 + 0.5 + (k - 0.5) * 0.12, 0, 1);
    return t < 0.5 ? out.copy(dark).lerp(mid, t * 2) : out.copy(mid).lerp(light, (t - 0.5) * 2);
  };
  const nrmAt = (x, y, z, out) => {
    out.set((x - cx) / rx * 0.6 + (x - C[0]) / C[3] * 0.6, (y - cy) / ry * 0.6 + (y - C[1]) / C[3] * 0.6 + 0.3, (z - cz) / rz * 0.6 + (z - C[2]) / C[3] * 0.6);
    return out.normalize();
  };
  const n = new THREE.Vector3(), c0 = new THREE.Color();
  if (core) {
    const P = puffBase.attributes.position, base = G.p.length / 3;
    for (let i = 0; i < P.count; i++) {
      const x = cx + P.getX(i) * rx * coreK, y = cy + P.getY(i) * ry * coreK, z = cz + P.getZ(i) * rz * coreK;
      nrmAt(x, y, z, n);
      col(n.y * 1.3 - 0.5, 0.3, c0);
      G.v(x, y, z, n.x, n.y, n.z, c0, sway * 0.4);
    }
    for (let i = 0; i < puffBase.index.count; i++) G.i.push(base + puffBase.index.getX(i));
  }
  const o = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), f = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const size = card || Math.max(leafLen * 2.0, Math.min(rx, rz) * 0.75);
  const count = cards || Math.max(6, Math.round(leaves * 0.32));
  const inner = core ? Math.round(count * 0.3) : 0;
  for (let i = 0; i < count + inner; i++) {
    const u = R() * Math.PI * 2, w = Math.acos(1 - R() * 1.9);
    const dx = Math.sin(w) * Math.cos(u), dy = Math.cos(w), dz = Math.sin(w) * Math.sin(u);
    const rr = i >= count ? coreK + 0.05 + R() * 0.2 : 0.5 + R() * 0.5;
    o.set(cx + dx * rx * rr, cy + dy * ry * rr, cz + dz * rz * rr);
    f.set(dx + (R() - 0.5) * 1.2, dy * 0.6 + (R() - 0.5) * 1.0, dz + (R() - 0.5) * 1.2).normalize();
    a.crossVectors(up, f); if (a.lengthSq() < 1e-3) a.set(1, 0, 0); a.normalize();
    b.crossVectors(f, a).normalize();
    const rot = R() * 6.28; a.applyAxisAngle(f, rot); b.applyAxisAngle(f, rot);
    nrmAt(o.x, o.y, o.z, n);
    col(n.y * 1.4 - 0.25 - (1 - rr) * 0.4, R(), c0);
    const hv = R() - 0.5; c0.r *= 1 + hv * 0.18; c0.b *= 1 - hv * 0.2;
    const s = size * (0.75 + R() * 0.5);
    G.card(o, a, b, s, s, c0, n, sway, tile, nrmAt);
  }
}

export const palette = (a, b, c) => [new THREE.Color(a), new THREE.Color(b), new THREE.Color(c)];

// 植被材质：双面、柔和明暗、随风摆动
export const climbFadeU = { value: new THREE.Vector4(0, 0, 0, 0) };
export function leafMaterial(wind, { amp = 0.06, key = 'leaf', height = 0, side = THREE.DoubleSide, tintMask = false, cards = false, glow = 0, lake = 0, map = null } = {}) {
  const m = matte(new THREE.MeshStandardMaterial({ vertexColors: true, side }));
  if (cards) { m.map = map || leafTexture(); m.alphaTest = 0.42; }
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    sh.uniforms.uClimbFade = climbFadeU;
    Object.assign(sh.uniforms, paintU, { uBrush: { value: brushTexture() } });
    sh.vertexShader = 'uniform float uWind; attribute float aSway; varying vec3 vLW; varying vec3 vInstC;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n#ifdef USE_INSTANCING\nvLW = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;\n#else\nvLW = (modelMatrix * vec4(transformed, 1.)).xyz;\n#endif').replace('#include <begin_vertex>', `
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        mat3 fim = mat3(instanceMatrix);
        vec3 ip = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
      #else
        mat3 fim = mat3(1.);
        vec3 ip = (modelMatrix * vec4(position, 1.)).xyz;
      #endif
      float ph = ip.x * .35 + ip.z * .25;
      float gust = sin(uWind * 1.2 - ph) * .6 + sin(uWind * 2.7 + ph * 2.1 + position.x) * .25 + .35;
      float sw = aSway;
      ${height ? `sw *= clamp(position.y / ${height.toFixed(2)}, 0., 1.); sw *= sw;` : ''}
      vec3 wv = vec3(.8, .15 * sin(uWind * 3. + position.z * 2.), .6) * gust * ${amp.toFixed(3)} * sw;
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);`);
    if (lake === 2 || lake === 3) sh.vertexShader = sh.vertexShader.replace('#include <color_vertex>', 'vColor = color;\n#ifdef USE_INSTANCING_COLOR\nvInstC = instanceColor.xyz;\n#else\nvInstC = vec3(1.);\n#endif');
    else sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvInstC = vec3(1.);');
    if (tintMask) sh.vertexShader = sh.vertexShader.replace('#include <color_vertex>', `
        vColor = vec3(1.);
        vColor *= color;
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz *= mix(vec3(1.), instanceColor.xyz, step(.99, color.r) * step(.99, color.g));
        #endif`);
    sh.fragmentShader = 'uniform vec4 uClimbFade;\nuniform vec3 uPaintFill; uniform sampler2D uBrush; varying vec3 vLW; varying vec3 vInstC;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (uClimbFade.w > 0.02) {
          vec3 _ab = uClimbFade.xyz - cameraPosition;
          float _len = length(_ab);
          if (_len > 0.2) {
            vec3 _ap = vLW - cameraPosition;
            float _t = clamp(dot(_ap, _ab) / (_len * _len), 0.0, 1.0);
            float _d = length(_ap - _ab * _t);
            if ((_t > 0.0 && _t < 0.96 && _d < 2.05) || length(_ap) < 2.35) {
              float _k = (1.0 - smoothstep(0.55, 2.25, min(_d, length(_ap)))) * uClimbFade.w;
              if (_k > 0.16) discard;
            }
          }
        }
        diffuseColor.rgb *= .88 + .24 * texture2D(uBrush, vLW.xz * 1.3 + vLW.y * .9).r;`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);')
      .replace('#include <opaque_fragment>', PAINT_LIGHT + GOUACHE_GLSL + '\n#include <opaque_fragment>');
    matteShader(sh);
    if (cards) sh.fragmentShader = sh.fragmentShader
      .replace('#include <map_fragment>', `
        vec4 lc = texture2D(map, vMapUv);
        vec2 tdx = dFdx(vMapUv * vec2(2048., 512.)), tdy = dFdy(vMapUv * vec2(2048., 512.));
        float lod = max(0., .5 * log2(max(max(dot(tdx, tdx), dot(tdy, tdy)), 1e-6)));
        ${(lake === 2 || lake === 3) ? 'diffuseColor.rgb = vec3(.12, .25, .06);' : ''}
        diffuseColor.rgb *= mix(vec3(1.), lc.rgb * 1.2, .7);
        diffuseColor.a *= min(1., lc.a * (1. + lod * .22));
        ${lake ? `if (vMapUv.x < .01) { vec2 cu = vec2(vLW.x + vLW.z * .7, vLW.y + vLW.z * .4) * 1.6; vec4 cc = texture2D(map, vec2(.02 + fract(cu.x) * .22, .01 + fract(cu.y) * .98)); diffuseColor.rgb *= .8 + .35 * cc.a; diffuseColor.a = mix(1., cc.a, .5); }` : ''}`)
      .replace('#include <opaque_fragment>', `
        {
          vec3 L = vec3(0., 1., 0.); vec3 LC = vec3(2.3);
          #if NUM_DIR_LIGHTS > 0
            L = directionalLights[0].direction; LC = directionalLights[0].color;
          #endif
          float ndl = dot(normal, L);
          float al2 = max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
          float sh2 = clamp(dot(outgoingLight, vec3(.299, .587, .114)) / al2, 0., 2.);
          float t = clamp(ndl * .55 + .5, 0., 1.) * mix(.7, 1., smoothstep(.2, .8, sh2));
          float lo = smoothstep(.22, .42, t), hi = smoothstep(.52, .72, t);
          float ramp = .58 + .32 * lo + .34 * hi;
          vec3 tone = mix(vec3(.86, 1.0, 1.06), vec3(1.), lo);
          tone = mix(tone, vec3(1.1, 1.05, .84), hi);
          float li = clamp(dot(LC, vec3(.333)) / 2.0, .3, 1.3);
          vec3 lcN = LC / max(max(max(LC.r, LC.g), LC.b), 1e-3);
          vec3 cel = diffuseColor.rgb * ramp * tone * mix(vec3(1.), lcN, .6) * li;
          float hue = texture2D(uBrush, vLW.xz * .12 + vLW.y * .08).r;
          cel *= mix(vec3(.88, 1.02, 1.1), vec3(1.12, 1.04, .82), smoothstep(.38, .62, hue));
          float rim = pow(1. - abs(dot(normal, geometryViewDir)), 2.);
          cel += diffuseColor.rgb * lcN * rim * .12 * li * hi;
          outgoingLight = mix(outgoingLight, cel, ${lake ? '.65' : '.75'});
          ${lake === 2 ? `{
            // 整棵树分明暗两面，背光面映出天空的青色
            vec3 Nw = inverseTransformDirection(normal, viewMatrix);
            vec3 Lw = inverseTransformDirection(L, viewMatrix);
            vec3 fwd = -vec3(viewMatrix[0][2], 0., viewMatrix[2][2]);
            vec3 Lp = normalize(Lw - fwd * .75);
            float open = vColor.r, hs = vColor.g, hu = vColor.b;
            float lf = texture2D(map, vMapUv).b;
            if (vMapUv.x < .01) lf = texture2D(map, vec2(.03 + fract(vLW.x * .8 + vLW.z * .5) * .2, fract(vLW.y * .8))).b;
            float side = dot(Nw, Lp);
            float wrap = side * .5 + .5;
            float sun = 1. - lakeAO(vLW).b * .5;
            float v = (wrap * wrap * mix(.7, .95, sun) + .13 * (Nw.y * .5 + .5) + .03) * mix(.6, 1.05, smoothstep(.12, .7, open));
            float dr = lf, dg = fract(lf * 7.31 + hs * 3.1);
            v = (v - .42) * 1.3 + .38 + (hs - .5) * .12;
            hu = clamp(hu + (dg - .5) * .5 - .18 * smoothstep(.5, .85, v), 0., 1.);
            vec3 fL = lGreen(hu, vec3(.769, .749, .435), vec3(.663, .722, .42), vec3(.694, .741, .541));
            vec3 fM = mix(lGreen(hu, vec3(.486, .584, .275), vec3(.333, .529, .29), vec3(.4, .561, .439)), lGreen(hu, vec3(.635, .682, .333), vec3(.482, .639, .329), vec3(.541, .667, .471)), smoothstep(.46, .54, v + (dg - .5) * .4));
            vec3 fS = lGreen(hu, vec3(.353, .49, .275), vec3(.255, .451, .314), vec3(.314, .502, .431)) * (1. + (dg - .5) * .24);
            vec3 fD = lGreen(hu, vec3(.216, .357, .231), vec3(.165, .337, .275), vec3(.188, .369, .357));
            float vv = v + (dr - .5) * .32;
            vec3 fc = mix(mix(fS, fM, smoothstep(.29, .39, vv)), fL, smoothstep(.62, .74, vv));
            float cool = smoothstep(.12, -.42, side + (dr - .5) * .6) * smoothstep(.25, .55, open);
            fc = mix(fc, vec3(.33, .55, .53), cool * .7);
            fc = mix(fD, fc, smoothstep(.1, .17, v + (dg - .5) * .24 + cool * .14));
            fc *= 1. + (dr - .5) * .13;
            fc = clamp(mix(vec3(dot(fc, vec3(.3, .59, .11))), fc, 1.35) * vec3(.97, 1., .93), 0., 1.);
            outgoingLight = mix(outgoingLight, lakeLin(fc), 1. - uCaveDusk * .85);
          }` : ''}
          ${lake === 3 ? `{
            // 林间与草甸立体叶簇：深邃冷青底影 + 柔和自然暖绿受光 + 真实接收树木投影 + 单株色相差异
            vec3 Nw = inverseTransformDirection(normal, viewMatrix);
            vec3 Lw = inverseTransformDirection(L, viewMatrix);
            float open = vColor.r, hs = vColor.g, hu = vColor.b;
            float lf = texture2D(map, vMapUv).b;
            if (vMapUv.x < .01) lf = texture2D(map, vec2(.03 + fract(vLW.x * .8 + vLW.z * .5) * .2, fract(vLW.y * .8))).b;
            float side = dot(Nw, Lw);
            float shadowK = smoothstep(.12, .78, sh2);
            float upK = Nw.y * .5 + .5;
            // 底部与背光面明显压暗，形成立体冠层体积感
            float v = (clamp(side * .5 + .5, 0., 1.) * mix(.68, 1.0, shadowK) * .78 + upK * .22) * mix(.62, 1.04, smoothstep(.10, .75, open));
            float dr = lf, dg = fract(lf * 7.31 + hs * 3.1);
            float vv = clamp(v + (dr - .5) * .22 + (hs - .5) * .08, 0., 1.);
            vec3 cDeep = vec3(.20, .34, .26);
            vec3 cShade = vec3(.30, .46, .30);
            vec3 cMid = vec3(.40, .56, .30);
            vec3 cLit = vec3(.62, .72, .38);
            vec3 fc = mix(cDeep, cShade, smoothstep(.14, .34, vv));
            fc = mix(fc, cMid, smoothstep(.36, .58, vv));
            fc = mix(fc, cLit, smoothstep(.62, .84, vv));
            // 背光与底面补冷蓝青色阴影
            float cool = (1. - smoothstep(.15, .62, vv)) * (1. - upK * .55);
            fc = mix(fc, vec3(.22, .38, .36), cool * .32);
            fc *= vInstC * (.92 + .16 * dr);
            // 轻微受主光颜色影响（黄昏偏暖）
            vec3 lcN2 = LC / max(max(max(LC.r, LC.g), LC.b), 1e-3);
            fc *= mix(vec3(1.), lcN2, .45);
            outgoingLight = mix(outgoingLight, fc * fc, 1. - uCaveDusk * .55);
          }` : ''}
          ${glow ? 'float back = pow(max(dot(-geometryViewDir, L), 0.), 2.);\n          outgoingLight += diffuseColor.rgb * lcN * (' + glow.toFixed(2) + ' * (.6 + back)) * li;' : ''}
        }
        #include <opaque_fragment>`);
    if (lake === 3) {
      Object.assign(sh.uniforms, { uCaveDusk: caveU.uCaveDusk });
      sh.fragmentShader = 'uniform float uCaveDusk;\n' + sh.fragmentShader;
    } else if (lake) {
      Object.assign(sh.uniforms, { uCaveDusk: caveU.uCaveDusk, uCaveC: caveU.uCaveC, uCaveR: caveU.uCaveR, uCaveF: caveU.uCaveF, uLakeAO: { value: lakeAOTex }, uLakeFar: { value: lakeFarTex } });
      sh.fragmentShader = 'uniform float uCaveDusk; uniform vec2 uCaveC, uCaveR, uCaveF; uniform sampler2D uLakeAO;\nvec2 caveL(vec3 P){ vec2 d = P.xz - uCaveC; return vec2(dot(d, uCaveR), dot(d, uCaveF)); }\n' + LAKE_AO_GLSL + '\nvec4 lakeAO(vec3 P){ return lakeAOAt(caveL(P)); }\n' + (lake === 2 ? LAKE_LIN + '\nvec3 lGreen(float h, vec3 a, vec3 b, vec3 c){ return h < .5 ? mix(a, b, h * 2.) : mix(b, c, h * 2. - 1.); }\n' : '') + sh.fragmentShader.replace('#include <opaque_fragment>', (lake === 2 ? '' : lakeLight('vLW', 0.6, 0.25)) + LAKE_HAZE + '\n#include <opaque_fragment>');
    }
  };
  m.customProgramCacheKey = () => 'leaf-v14-' + key + (cards ? '-c' : '') + (lake ? '-l' + lake : '');
  return m;
}


// 叶影遮罩：阳光透过树叶投下的斑驳光点
let _dappleTex = null;
export function dappleTexture() {
  if (_dappleTex) return _dappleTex;
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), R = rng(99);
  g.fillStyle = '#fff'; g.fillRect(0, 0, S, S);
  g.filter = 'blur(7px)';
  const blob = (x, y, l, w, rot) => {
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      const X = x + ox, Y = y + oy; if (X < -l || X > S + l || Y < -l || Y > S + l) continue;
      g.beginPath(); g.ellipse(X, Y, l, w, rot, 0, 7); g.fill();
    }
  };
  g.fillStyle = '#000';
  for (let cl = 0; cl < 18; cl++) {
    const cx = R() * S, cy = R() * S, cr = 40 + R() * 50;
    for (let i = 0; i < 50; i++) {
      const a = R() * 6.28, d = Math.sqrt(R()) * cr, x = ((cx + Math.cos(a) * d) % S + S) % S, y = ((cy + Math.sin(a) * d) % S + S) % S, l = 9 + R() * 9;
      blob(x, y, l, l * 0.42, R() * 6.28);
    }
  }
  // 叶影间漏下的光斑
  g.fillStyle = '#fff';
  for (let i = 0; i < 160; i++) { const l = 3 + R() * 6; blob(R() * S, R() * S, l, l * 0.8, R() * 6.28); }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.NoColorSpace;
  _dappleTex = tex;
  return tex;
}

export const caveU = {
  uCaveC: { value: new THREE.Vector2() }, uCaveR: { value: new THREE.Vector2(1, 0) }, uCaveF: { value: new THREE.Vector2(0, 1) },
  uCaveT: { value: 0 }, uCaveDusk: { value: 0 }, uCaveSun: { value: new THREE.Color(1, 0.9, 0.7) },
  uLakeAO: { value: null }, uRockTex: { value: null }, uRockBump: { value: null }, uDapple: { value: null }, uBark: { value: null }, uBrush: { value: null },
};
export const LAKE_AO_N = 256;
export const lakeAOData = new Uint8Array(LAKE_AO_N * LAKE_AO_N * 4);
export const lakeAOTex = (() => { const t = new THREE.DataTexture(lakeAOData, LAKE_AO_N, LAKE_AO_N, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
// 覆盖整座大湖的粗略光影图
export const LAKE_FAR_N = 512, LAKE_FAR_S = 300;
export const lakeFarData = new Uint8Array(LAKE_FAR_N * LAKE_FAR_N * 4);
export const lakeFarTex = (() => { const t = new THREE.DataTexture(lakeFarData, LAKE_FAR_N, LAKE_FAR_N, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
export const LAKE_AO_GLSL = `uniform sampler2D uLakeFar;
vec4 lakeAOAt(vec2 L){
  vec2 uv = (L + 26.) / 52.;
  vec2 fv = (L - vec2(${LAKE.cu.toFixed(1)}, ${LAKE.cv.toFixed(1)})) / ${LAKE_FAR_S.toFixed(1)} + .5;
  vec4 f = texture2D(uLakeFar, fv); f.g = (f.g * 64. - 1. + 1.) / 20.;
  float e = min(min(uv.x, uv.y), min(1. - uv.x, 1. - uv.y));
  if (e <= 0.) return f;
  return mix(f, texture2D(uLakeAO, uv), smoothstep(0., .08, e));
}`;
export function caveUniforms() { caveU.uLakeAO.value = lakeAOTex; caveU.uLakeFar = { value: lakeFarTex }; const r = canyonTextures(); caveU.uRockTex.value = r.map; caveU.uRockBump.value = r.bump; caveU.uDapple.value = dappleTexture(); caveU.uBark.value = barkTexture(); caveU.uBrush.value = brushTexture(); return caveU; }

// 层状手绘岩壁：笔触岩面、竖向岩缝与苔藓
export const ROCK_GLSL = /* glsl */`
uniform sampler2D uRockTex, uRockBump, uDapple, uBark, uBrush;
uniform vec2 uCaveC, uCaveR, uCaveF; uniform float uCaveT, uCaveDusk; uniform vec3 uCaveSun;
float rH(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(rH(i), rH(i + vec2(1, 0)), f.x), mix(rH(i + vec2(0, 1)), rH(i + vec2(1, 1)), f.x), f.y); }
vec3 rCell(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 8., d2 = 8., id = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y)); vec2 h = vec2(rH(i + o), rH(i + o + 19.1));
    float d = length(o + .15 + h * .7 - f);
    if (d < d1) { d2 = d1; d1 = d; id = rH(i + o + 7.7); } else if (d < d2) d2 = d;
  }
  return vec3(d1, d2 - d1, id);
}
vec2 caveL(vec3 P){ vec2 d = P.xz - uCaveC; return vec2(dot(d, uCaveR), dot(d, uCaveF)); }
vec3 triW(vec3 N){ vec3 w = pow(abs(N), vec3(6.)); return w / (w.x + w.y + w.z + 1e-5); }
vec3 triS(sampler2D t, vec3 P, vec3 w, float s){
  return texture2D(t, P.zy * s).rgb * w.x + texture2D(t, P.xz * s).rgb * w.y + texture2D(t, P.xy * s).rgb * w.z;
}
vec4 rockShade(vec3 P, vec3 N, vec3 base, float mossK){
  vec3 w = triW(N);
  vec3 tex = triS(uRockTex, P, w, .2);
  float h = triS(uRockBump, P, w, .2).r;
  vec3 tex2 = triS(uRockTex, P + 7.3, w, .07);
  tex = mix(tex, tex2, .3);
  vec2 q = vec2(P.x + P.z * .6, P.y);
  float l = dot(base, vec3(.299, .587, .114));
  // 以贴图的颜料色为主，保留顶点色的明暗
  vec3 c = tex * (l / .27) * vec3(1.02, .97, .9);
  c = mix(c, c * (base / max(l, .02)) * .9, .15);
  float crev = 1. - smoothstep(.25, .5, h);
  c = mix(c, c * vec3(.55, .52, .72), crev * .6);
  c *= mix(.78, 1.04, smoothstep(-.6, .3, N.y));
  float mn = rN(q * 1.1 + 5.) * .65 + rN(q * 4. + P.z) * .35;
  float ledgeM = smoothstep(.5, .8, N.y) * smoothstep(.35, .55, mn);
  float drip = smoothstep(.66, .8, rN(vec2(q.x * 2.4, q.y * .3) + 9.)) * .4;
  float m = clamp((ledgeM + drip * mossK) * (.1 + mossK * 1.4), 0., 1.);
  c = mix(c, vec3(.16, .27, .06) * (.75 + .5 * mn + (h - .5) * .4), m * .8);
  return vec4(c, h);
}
vec4 coastalRockShade(vec3 P, vec3 N, vec3 base, float mossK){
  vec3 w = triW(N);
  vec3 tex = triS(uRockTex, P, w, .22);
  float h = triS(uRockBump, P, w, .22).r;
  vec3 tex2 = triS(uRockTex, P + 5.7, w, .08);
  tex = mix(tex, tex2, .35);
  float l = dot(base, vec3(.299, .587, .114));
  // 保留丰富手绘岩面肌理与层状明暗，但去除生硬黑裂纹（柔化凹槽对比）
  vec3 c = tex * (l / .27) * vec3(1.03, .98, .91);
  c = mix(c, base * 1.06, .34);
  float softGroove = 1. - smoothstep(.18, .55, h);
  c = mix(c, c * vec3(.84, .81, .86), softGroove * .26);
  // 水平岩层笔触感
  float strata = rN(vec2(P.x * .35 + P.z * .35, P.y * 2.2));
  c *= .91 + .18 * strata;
  c *= mix(.84, 1.05, smoothstep(-.5, .35, N.y));
  vec2 q = vec2(P.x + P.z * .6, P.y);
  float mn = rN(q * 1.1 + 5.) * .65 + rN(q * 3.8 + P.z) * .35;
  float ledgeM = smoothstep(.48, .80, N.y) * smoothstep(.35, .56, mn);
  float m = clamp(ledgeM * (.18 + mossK * 1.35), 0., 1.);
  c = mix(c, vec3(.19, .31, .08) * (.80 + .42 * mn), m * .78);
  return vec4(c, .5 + (h - .5) * .45);
}
// 泻湖的接触阴影与光影分组
uniform sampler2D uLakeAO;
${LAKE_AO_GLSL}
vec4 lakeAO(vec3 P){ return lakeAOAt(caveL(P)); }
// 泻湖崖壁：三平面岩面贴图叠加多尺度的断裂岩面
float rockF(vec3 P, vec3 w){
  return rN(P.zy) * w.x + rN(P.xz + 17.) * w.y + rN(P.xy + 31.) * w.z;
}
// 断裂面：x 为到裂缝的距离，y 为岩面编号，zw 为岩面倾斜
vec4 fracCell(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 8., d2 = 8.; vec2 id = vec2(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y)); vec2 h = vec2(rH(i + o), rH(i + o + 19.1));
    vec2 r = o + .1 + h * .8 - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = i + o; } else if (d < d2) d2 = d;
  }
  return vec4(sqrt(d2) - sqrt(d1), rH(id + 7.7), rH(id + 3.3) - .5, rH(id + 11.9) - .5);
}
vec4 triFrac(vec3 P, vec3 N, float s){
  vec3 a = abs(N);
  vec2 q = a.y > max(a.x, a.z) ? P.xz : (a.x > a.z ? P.zy : P.xy);
  q = mat2(.94, .34, -.34, .94) * q;
  return fracCell(q * vec2(.8, 1.15) * s);
}
vec4 lakeFace = vec4(.5, 0., 0., 1.); float lakeMoss = 0.; float lakeHue = .5;
vec4 lakeRock(vec3 P, vec3 N, vec3 base, float mossK){
  vec3 w = triW(N);
  float warp = rockF(P * .2, w);
  vec3 Q = P + vec3(warp * 1.6, warp * .7, -warp * 1.2);
  vec3 t1 = triS(uRockTex, Q, w, .16);
  vec3 t2 = triS(uRockTex, vec3(Q.z, Q.x * .8 + Q.y * .6, Q.y) + 3.1, w, .11);
  float blend = smoothstep(.35, .65, rockF(P * .3 + 2., w));
  vec3 tex = mix(t1, t2, .25 + blend * .45);
  float h = triS(uRockBump, Q, w, .16).r;
  // 裂缝只在部分岩面上出现
  float ck = smoothstep(.5, .75, rockF(P * .45 + 13., w));
  vec3 soft = triS(uRockTex, Q + 1.3, w, .09);
  float tl0 = dot(tex, vec3(.333)), sl0 = dot(soft, vec3(.333));
  float dark = clamp((sl0 - tl0) * 8., 0., 1.);
  tex = mix(tex, max(tex, soft), dark * (1. - ck * .55));
  h = mix(max(h, .5), h, ck);
  float l = dot(base, vec3(.299, .587, .114));
  vec3 c = tex * (l / .27) * vec3(1.1, 1.04, .94);
  c = mix(c, c * (base / max(l, .02)) * .9, .2);
  float f2 = rockF(Q * 1.3 + 3., w), f3 = rockF(Q * 4. + 7., w);
  vec3 F = P + (f2 - .5) * .35;
  vec4 cA = triFrac(F, N, .4);
  vec4 cB = triFrac(F + 5.3, N, 1.7);
  // 每块断裂面有自己的明暗与色调
  float faceA = cA.y * .6 + (cA.z + cA.w) * .5;
  c *= mix(vec3(.86, .84, .88), vec3(1.14, 1.08, .98), clamp(faceA, 0., 1.));
  c *= .96 + .08 * cB.y;
  float crackA = (1. - smoothstep(.0, .02, cA.x)) * smoothstep(.6, .78, f2) * ck;
  float crackB = (1. - smoothstep(.0, .04, cB.x)) * smoothstep(.62, .8, f3);
  float lipA = smoothstep(.03, .06, cA.x) * (1. - smoothstep(.06, .12, cA.x));
  c = mix(c, c * vec3(.7, .66, .68), crackA * .35);
  c *= 1. - crackB * .06;
  c *= 1. + lipA * .08 * smoothstep(.3, .55, f2 + .1);
  float crev = 1. - smoothstep(.25, .5, h);
  c = mix(c, c * vec3(.7, .64, .66), crev * .3);
  c *= mix(.76, 1.1, smoothstep(-.6, .4, N.y));
  c *= .9 + .22 * warp;
  float mn = f2 * .6 + f3 * .4;
  float ledgeM = smoothstep(.35, .7, N.y + (mn - .5) * .5);
  float hang = smoothstep(.58, .72, rockF(P * vec3(.6, .3, .6) + 9., w) * .7 + mn * .3);
  float foot = 1. - smoothstep(1.3, 2.8, P.y + (mn - .5) * 1.2);
  float m = clamp(ledgeM * smoothstep(.3, .48, mn) + hang * .6 + foot * smoothstep(.4, .6, mn) * .8, 0., 1.) * (.35 + mossK);
  vec3 mossC = mix(vec3(.1, .2, .05), vec3(.25, .37, .08), smoothstep(.3, .8, f3));
  c = mix(c, mossC * (.8 + .4 * h), clamp(m, 0., 1.) * .85);
  lakeFace = vec4(cA.y, cA.z, cA.w, cA.x);
  lakeMoss = clamp(m, 0., 1.);
  lakeHue = warp * .7 + f2 * .3;
  float wet = 1. - smoothstep(1.0, 1.6, P.y + (mn - .5) * .35);
  c *= mix(vec3(1.), vec3(.5, .54, .46), wet);
  float sub = 1. - smoothstep(.55, 1.0, P.y);
  c = mix(c, c * vec3(.55, .85, .85), sub);
  return vec4(c, h * .7 + cA.y * .25 - crackA * .3);
}
// 湖岸石：断裂的石面，苔藓只在顶面
vec4 shoreRockShade(vec3 P, vec3 N, vec3 base){
  vec3 w = triW(N);
  vec3 tex = mix(triS(uRockTex, P + 1.7, w, .3), triS(uRockTex, P.zyx + 4.1, w, .22), .5);
  float h = triS(uRockBump, P + 1.7, w, .3).r;
  vec3 soft = triS(uRockTex, P + 3.3, w, .15);
  tex = mix(tex, max(tex, soft * .95), clamp((dot(soft, vec3(.333)) - dot(tex, vec3(.333))) * 8., 0., 1.) * .6);
  float l = dot(base, vec3(.299, .587, .114));
  vec3 c = tex * (l / .27) * vec3(1.08, 1.02, .92);
  c = mix(c, c * (base / max(l, .02)) * .9, .35);
  float speck = rockF(P * 12., w);
  float n2 = rockF(P * 3. + 2., w);
  vec4 fc = triFrac(P + (n2 - .5) * .12, N, 2.6);
  c *= .9 + .2 * fc.y;
  float cr = (1. - smoothstep(.0, .03, fc.x)) * smoothstep(.55, .7, n2);
  c = mix(c, c * vec3(.68, .64, .64), cr * .25);
  c *= .92 + .16 * speck;
  c = mix(c, c * vec3(.72, .68, .7), (1. - smoothstep(.25, .5, h)) * .2);
  c *= mix(.85, 1.1, smoothstep(-.3, .6, N.y));
  float mn = rN(P.xz * 2.2 + 3.) * .65 + rN(P.xz * 8.) * .35;
  float m = smoothstep(.62, .78, N.y + (mn - .5) * .35) * smoothstep(.45, .58, mn);
  vec3 mossC = mix(vec3(.13, .24, .06), vec3(.27, .38, .1), smoothstep(.3, .8, speck));
  c = mix(c, mossC, m * .85);
  lakeFace = vec4(fc.y, fc.z * .6, fc.w * .6, fc.x);
  lakeMoss = m;
  lakeHue = n2 * .6 + clamp((l - .25) * 4., 0., 1.) * .4;
  float wet = 1. - smoothstep(1.0, 1.3, P.y + (mn - .5) * .15);
  c *= mix(vec3(1.), vec3(.56, .58, .52), wet);
  c = mix(c, c * vec3(.55, .85, .85), 1. - smoothstep(.6, 1.0, P.y));
  return vec4(c, h * .35 + fc.y * .2);
}

// 泻湖崖壁的岩柱与倾斜岩层（参考 Shadeland 的做法）
float iH(int a, int b){
  uint x = (uint(a) * 1597334677u) ^ (uint(b) * 3812015801u);
  x = (x ^ (x >> 16u)) * 0x7feb352du;
  x = (x ^ (x >> 15u)) * 0x846ca68bu;
  x ^= x >> 16u;
  return float(x & 0xffffffu) / 16777216.;
}
struct LBlock { float joint; float at; float f; float thick; vec3 col; vec3 rnd; };
LBlock lBlock(vec2 L, float y){
  LBlock b;
  vec2 Q = L - vec2(${LAKE.cu.toFixed(1)}, ${LAKE.cv.toFixed(1)});
  float s = (atan(Q.y, Q.x) * 60. + y * .22) / 2.6;
  float i0 = floor(s), d1 = 1e4, d2 = 1e4, c1 = 0.; int id = 0;
  for (int k = -1; k <= 1; k++) {
    int i = int(i0) + k; float c = float(i) + .15 + .7 * iH(i, 1);
    float d = abs(c - s);
    if (d < d1) { d2 = d1; d1 = d; id = i; c1 = c; } else if (d < d2) d2 = d;
  }
  b.joint = (d2 - d1) * .5 * 2.6; b.at = s - c1;
  b.col = vec3(iH(id, 2), iH(id, 3), iH(id, 4));
  b.thick = 2.2 + b.col.x * 2.6;
  float vv = (y + s * .5 + b.col.y * 5.) / b.thick;
  float layer = floor(vv); b.f = vv - layer;
  int key = id * 31 + int(layer);
  b.rnd = vec3(iH(key, 5), iH(key, 6), iH(key, 7));
  return b;
}
vec3 lakeLin(vec3 c){
  vec3 y = clamp(pow(max(c, vec3(0.)), vec3(2.2)), 0., .9);
  vec3 A = 1. - .983729 * y, B = .0245786 - .432951 * y, C = -.000090537 - .238081 * y;
  return (-B + sqrt(B * B - 4. * A * C)) / (2. * A) * .6;
}
// 手绘岩面：返回显示空间的颜色
vec3 paintRock(vec3 P, vec3 N, vec3 sunL, float lit, float mossK){
  vec2 L = caveL(P);
  LBlock b = lBlock(L, P.y);
  vec2 Q = L - vec2(${LAKE.cu.toFixed(1)}, ${LAKE.cv.toFixed(1)});
  vec2 rad = normalize(Q + 1e-4);
  // 世界空间的朝湖方向与切向
  vec2 inward = normalize(mix(-(uCaveR * rad.x + uCaveF * rad.y), N.xz + 1e-4, .5) + 1e-4);
  vec3 wall = vec3(inward.x, 0., inward.y), side = vec3(-wall.z, 0., wall.x);
  float lying = smoothstep(.6, .85, N.y);
  float upright = 1. - lying;
  vec2 at = vec2(b.at, b.f - .5);
  float an = b.rnd.y * 6.28;
  float cut = dot(at, vec2(cos(an), sin(an))) - (b.rnd.z - .5) * .3;
  vec2 k = fract(b.rnd.xz * 17.3 + step(0., cut) * .47);
  vec2 q = mix(vec2(atan(Q.y, Q.x) * 100., P.y), L * 1.6, step(.5, lying));
  // 多尺度的小碎面：大面平静，边缘碎裂（参考 Shadeland stoneMarks）
  vec2 wq = q + vec2(rN(q * .6) - .5, rN(q * .6 + 7.) - .5) * .5;
  vec4 f1 = fracCell(wq * vec2(.9, 1.6) + b.col.xy * 13.);
  vec4 f2 = fracCell(mat2(.92, .39, -.39, .92) * wq * vec2(2.6, 4.2) + 3.);
  vec4 f3 = fracCell(mat2(.6, .8, -.8, .6) * wq * vec2(7., 10.) + 9.);
  float busy = smoothstep(.15, .02, f1.x) + smoothstep(.62, .7, f1.y);
  vec3 n = wall + side * ((b.col.z - .5) * .7 + (k.x - .5) * .35 + f1.z * .6 + f2.z * .35 * busy + f3.z * .15) + vec3(0., (k.y - .3) * .3 + f1.w * .35 + f2.w * .25 * busy, 0.);
  n = normalize(mix(normalize(n), N, .3));
  float yb = b.f * b.thick;
  float ch = rN(q * .9 + 3.);
  float lip = step(fract(b.rnd.y * 7.3 + b.col.x), .4) * upright * smoothstep(.4, .5, ch) * smoothstep(b.thick - .3, b.thick - .22, yb) * smoothstep(.02, .1, b.joint);
  n = normalize(mix(n, vec3(0., 1., 0.), lip * .6));
  n = normalize(mix(n, N, lying));
  float d1 = rN(q * .7), d2 = rN(q * .5 + 11.), m1 = rN(q * .12 + 4.), m2 = rN(q * .1 + 9.);
  vec2 dq = mat2(.8, .6, -.6, .8) * q;
  float dab1 = rN(dq * vec2(1.2, 1.8) + b.col.xy * 9.) * .7 + rN(dq * 5.) * .3, dab2 = rN(dq * vec2(1.7, 2.3) + b.col.yz * 7.) * .7 + rN(dq * 6. + 3.) * .3;
  vec2 wq0 = (L - vec2(${FALLS.u.toFixed(2)}, ${FALLS.v.toFixed(2)})) / ${FALLS.s.toFixed(2)};
  float nearFall = 1. - smoothstep(12., 30., length(wq0));
  float key = dot(n, sunL) * lit + nearFall * .12;
  float fill = dot(n, normalize(vec3(-sunL.x * .3 + .5, .55, -sunL.z * .3 + .4)));
  float t = max(key + .1, fill * .7 * upright) + (d1 - .5) * .1 + (dab2 - .5) * .06;
  float hue = (d2 - .5) * .5 + (dab1 - .5) * .16 + b.col.x * .22 + (m2 - .5) * 1.4 + .4;
  vec3 light = mix(vec3(.945, .875, .725), vec3(.92, .77, .55), smoothstep(.47, .55, hue));
  light = mix(light, vec3(.87, .66, .45), smoothstep(.74, .8, hue) * .7);
  vec3 mid = mix(vec3(.735, .68, .6), vec3(.775, .625, .455), smoothstep(.45, .6, hue));
  vec3 dark = mix(vec3(.49, .485, .54), vec3(.52, .44, .4), smoothstep(.5, .8, hue));
  dark = mix(dark, mid, .5 * lying);
  vec3 c = mix(mix(dark, mid, smoothstep(.2, .25, t)), light, smoothstep(.46, .5, t));
  float lively = mix(.3, 1., smoothstep(.4, .6, m1));
  c = mix(c, c * vec3(.92, .89, .885), lively * smoothstep(.56, .62, dab1));
  c = mix(c, c * vec3(1.06, 1.05, 1.03), lively * smoothstep(.56, .62, dab2));
  // 层层套叠的薄岩层：每层带亮唇或暗凹
  float layer = 0., ledge = 0., lipL = 0.;
  {
    float y = P.y + b.col.y * 7. + b.rnd.x * 3. + q.x * (.05 + .12 * (b.col.z - .5)) + (d1 - .5) * .5 + (dab1 - .5) * .1;
    y += .25 * sin(y * 1.7 + b.col.x * 6.);
    float thick = .45 + .4 * b.rnd.y, open = upright * smoothstep(.42, .62, rN(q * vec2(.8, 1.6) + b.col.xy * 5.) + (d2 - .5) * .3);
    for (int i = 0; i < 3; i++) {
      float u = y / thick + float(i) * 3.7, f = fract(u), h = fract(sin(floor(u) * 12.9898 + float(i) * 78.23) * 43758.5);
      float seg = smoothstep(.4, .6, rN(vec2(q.x * (1.5 + float(i)), floor(u) * 3.1 + float(i))));
      layer += (h - .5) * open * seg;
      ledge = max(ledge, smoothstep(.82, .9, f + (dab2 - .5) * .2) * step(h, .35) * open * seg);
      lipL = max(lipL, smoothstep(.86, .92, f + (dab1 - .5) * .2) * step(.7, h) * open * seg);
      open *= step(.4, fract(h * 7.3));
      thick *= .33;
    }
  }
  // 碎面的明暗与亮边
  float tone = (f1.y - .5) * .5 + (f2.y - .5) * .35 * busy + (f3.y - .5) * .2;
  float sideS = dot(f2.zw, vec2(dot(side, sunL), sunL.y));
  float rimL = smoothstep(.05, .015, f2.x) * busy * smoothstep(.0, .1, sideS) * .6;
  float rimD = smoothstep(.05, .015, f2.x) * busy * smoothstep(.0, -.1, sideS) * .5 * smoothstep(.45, .6, f2.y);
  float value = clamp(tone * .45 + layer * .16, -.35, .35) * upright;
  c *= mix(vec3(1.), value > 0. ? vec3(1.3, 1.24, 1.12) : vec3(.5, .52, .64), abs(value));
  c = mix(c, c * vec3(1.14, 1.12, 1.08), max(rimL, lipL * .6) * .6);
  c *= 1. - vec3(.28, .26, .18) * max(rimD, ledge * .5) * .6 * upright;
  float bed = (P.y + q.x * .12) * .7 + m1 * 2., line = abs(fract(bed) - .5) / .7;
  c = mix(c, c * vec3(.86, .7, .56), .1 * (1. - smoothstep(.04, .16, line + (d1 - .5) * .3)) * smoothstep(.48, .6, m2 + d2 * .3 - .15) * upright);
  float kissed = smoothstep(.3, .5, t);
  c = mix(c, vec3(.985, .92, .78), .6 * lip * kissed);
  c *= 1. - vec3(.22, .21, .14) * upright * (1. - smoothstep(.15, .4, b.joint + (d1 - .5) * .3)) * (1. - .5 * step(.46, t));
  // 岩台顶上盖草，岩缝和崖脚长苔
  float mn = rN(q * 1.1 + 5.) * .6 + rN(q * 4.) * .4;
  float roofK = (1. - smoothstep(4., 6., abs(L.x))) * (1. - smoothstep(-17., -15., L.y)) * smoothstep(5., 6., P.y);
  float topG = max(smoothstep(.62, .85, N.y + (mn - .5) * .5) * smoothstep(.35, .55, mn + rN(q * .3) * .4 - .2), roofK * smoothstep(.1, .4, N.y + (mn - .5) * .4));
  float moss = clamp(max(topG, lip * .6 * smoothstep(.45, .6, mn) + (1. - smoothstep(1.3, 2.2, P.y + (mn - .5))) * smoothstep(.5, .65, mn) * .6) * mossK / .6, 0., 1.);
  vec3 mc = mix(vec3(.28, .44, .22), mix(vec3(.55, .66, .3), vec3(.72, .74, .4), smoothstep(.6, .8, t)), smoothstep(.25, .5, t + (mn - .5) * .3));
  mc *= .9 + .2 * rN(q * 9.);
  c = mix(c, mc, moss * .92);
  float wet = 1. - smoothstep(1.1, 1.8, P.y + (d1 - .5) * .4);
  c = mix(c, c * vec3(.58, .6, .5), wet);
  c = mix(c, c * vec3(.5, .8, .85), 1. - smoothstep(.6, 1., P.y));
  return c * mix(vec3(.86, .86, .94), vec3(1.02, 1., .96), smoothstep(-.02, .16, key));
}
// 洞壁上水面反射来的焦散光
float caveCaustic(vec3 P){
  vec2 L = caveL(P);
  float inC = (1. - smoothstep(3.2, 4.2, abs(L.x))) * smoothstep(-24.5, -22., L.y) * (1. - smoothstep(-15.5, -13.5, L.y)) * (1. - smoothstep(5.6, 6.6, P.y));
  if (inC <= 0.) return 0.;
  vec2 q = vec2(L.y + L.x * .7, P.y * 1.4 + L.x * .5) * 1.6;
  float t = uCaveT * .5;
  vec2 w = vec2(rN(q * .9 + t * .3), rN(q * .9 - t * .25 + 7.)) - .5;
  vec2 r = q + w * 1.8;
  float a = sin(r.x * 5. + sin(r.y * 3. + t) * 1.5 + t) * sin(r.y * 4. - t * .8 + sin(r.x * 2.5) * 1.2);
  float b = sin((r.x + r.y) * 3.7 - t * .7 + w.x * 4.) * sin((r.x - r.y) * 4.3 + t * .6);
  float ca = smoothstep(.35, 1., abs(a)) * .6 + smoothstep(.45, 1., abs(b)) * .35;
  ca *= smoothstep(.35, .8, rN(q * .5 + t * .1));
  float near = .5 + .5 * smoothstep(-23., -18., L.y);
  return ca * inC * near * (.5 + .5 * rN(q * .6 + t * .2));
}
// 洞底的斑驳叶影：1 为阳光
float caveDapple(vec3 P){
  vec2 q = P.xz * .3 + vec2(sin(uCaveT * .7), cos(uCaveT * .5)) * .01;
  return smoothstep(.0, 1., texture2D(uDapple, q).r);
}
vec3 caveFloorLight(vec3 P, vec3 albedo, vec3 lit0){
  vec2 L = caveL(P);
  float dk = (1. - smoothstep(2.8, 3.8, abs(L.x))) * smoothstep(-25., -23., L.y) * (1. - smoothstep(-16.5, -14.8, L.y)) * (1. - smoothstep(1.8, 2.3, P.y));
  if (dk <= 0.) return lit0;
  float dl = caveDapple(P);
  vec3 lit = albedo * uCaveSun * vec3(1.12, 1.02, .84);
  vec3 shd = albedo * vec3(.62, .6, .66);
  return mix(lit0, mix(shd, lit, dl), dk * .85 * (1. - uCaveDusk * .7));
}
`;

export const ROCK_BUMP = `
{
  vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
  float hx = dFdx(rockH), hy = dFdy(rockH);
  vec3 r1 = cross(dpdy, normal), r2 = cross(normal, dpdx);
  float det = dot(dpdx, r1) * faceDirection;
  vec3 grad = sign(det) * (hx * r1 + hy * r2);
  vec3 bn = abs(det) * normal - grad * .03;
  if (dot(bn, bn) > 0.) normal = normalize(bn);
}`;

export const LAKE_LIN = `vec3 lakeLin(vec3 c){
  vec3 y = clamp(pow(max(c, vec3(0.)), vec3(2.2)), 0., .9);
  vec3 A = 1. - .983729 * y, B = .0245786 - .432951 * y, C = -.000090537 - .238081 * y;
  return (-B + sqrt(B * B - 4. * A * C)) / (2. * A) * .6;
}`;
// 泻湖统一的光影：接触阴影、树冠投影与冷暖分组
export const lakeLight = (P, k = 1, s = 1) => `
{
  vec4 ao = lakeAO(${P});
  float gy = ao.g * 20. - 1.;
  float nearG = 1. - smoothstep(0., 1.2, ${P}.y - gy);
  float occ = ao.r * nearG * ${k.toFixed(2)};
  float shade = smoothstep(.2, .7, ao.b) * (1. - smoothstep(gy + 1.5, gy + 3., ${P}.y));
  outgoingLight *= mix(vec3(1.), vec3(.66, .68, .8), clamp(occ, 0., 1.));
  outgoingLight *= mix(vec3(1.), mix(vec3(1.22, 1.17, 1.06), vec3(.5, .56, .78), shade), ${s.toFixed(2)} * (1. - uCaveDusk * .7));
}`;
// 泻湖岩石暗部的暖色补光
export const LAKE_FILL = `
{
  float fl = dot(outgoingLight, vec3(.299, .587, .114)) / max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
  float fk = 1. - smoothstep(.3, .9, fl);
  outgoingLight += diffuseColor.rgb * vec3(.2, .17, .13) * fk * (1. - uCaveDusk * .6);
}`;
// 显示空间颜色换算到经过色调映射前的线性值
export const lakeRockPaint = (k, P = 'vSW', Nn = 'vSN', moss = 0.6) => `
{
  vec3 Ls = vec3(0., 1., 0.);
  #if NUM_DIR_LIGHTS > 0
    Ls = inverseTransformDirection(directionalLights[0].direction, viewMatrix);
  #endif
  vec4 lao = lakeAO(${P});
  float lit = 1. - smoothstep(.2, .7, lao.b) * (1. - smoothstep(lao.g * 20. + 1., lao.g * 20. + 3., ${P}.y)) * .85;
  vec3 pc = paintRock(${P}, normalize(${Nn}), Ls, lit, ${moss.toFixed(2)});
  vec3 lin = lakeLin(pc);
  vec2 lc = caveL(${P});
  float inC = (1. - smoothstep(3., 4.5, abs(lc.x))) * (1. - smoothstep(-17., -15., lc.y));
  float outerC = smoothstep(140., 150., length(lc - vec2(${LAKE.cu.toFixed(1)}, ${LAKE.cv.toFixed(1)})));
  float amt = (1. - uCaveDusk * .85) * (1. - inC * .7 * (1. - smoothstep(5.5, 6.5, ${P}.y))) * (1. - outerC) * ${typeof k === 'number' ? k.toFixed(2) : k};
  vec2 fd0 = lc - vec2(${FALLS.u.toFixed(2)}, ${FALLS.v.toFixed(2)});
  vec2 fq = vec2(dot(fd0, vec2(${FALLS.tu.toFixed(4)}, ${FALLS.tv.toFixed(4)})), dot(fd0, vec2(${FALLS.nu.toFixed(4)}, ${FALLS.nv.toFixed(4)}))) / ${FALLS.s.toFixed(2)};
  float behind = (1. - smoothstep(1.8, 3.2, abs(fq.x) + (rN(vec2(fq.x, ${P}.y * .2)) - .5) * .8)) * smoothstep(-1.2, -.4, fq.y) * (1. - smoothstep(1.0, 2.0, fq.y)) * (1. - smoothstep(${(FALLS.y(12.5) - 0.5).toFixed(2)}, ${(FALLS.y(12.5) + 0.5).toFixed(2)}, ${P}.y));
  vec3 wetB = lakeLin(mix(vec3(.26, .28, .3), vec3(.36, .35, .34), rN(vec2(lc.x * 4., ${P}.y * .6))));
  // 瀑布周围的崖面偏暖，贴近原来的色调
  float warmF = 1. - smoothstep(10., 30., length(fq - vec2(0., 6.)));
  vec3 warmL = lakeLin(mix(pc, vec3(.86, .7, .52), .18) * vec3(1.06, 1.02, .95));
  outgoingLight = mix(outgoingLight, mix(mix(lin, warmL, warmF), wetB, behind * .8), amt);
}`;
// 泻湖里随距离加深的淡蓝雾气
export const LAKE_HAZE = `
{
  float hd = length(vViewPosition);
  float hz = smoothstep(22., 60., hd) * .06 + smoothstep(60., 300., hd) * .2;
  outgoingLight = mix(outgoingLight, mix(vec3(.62, .72, .76), vec3(.7, .5, .45), uCaveDusk), hz);
}`;

// 岩石/树皮材质
export function solidMaterial(key = 'rock', { strata = 1, moss = 0, rock = 0, bark = 0, birch = 0, cave = 0, dapple = 0, lake = 0 } = {}) {
  const m = matte(new THREE.MeshStandardMaterial({ vertexColors: true }));
  if (bark === 2) {
    // 强制启用 UV 属性（无贴图时 Three 默认不声明 uv）
    const dt = new THREE.DataTexture(new Uint8Array([180, 140, 100, 255]), 1, 1);
    dt.needsUpdate = true;
    m.map = dt;
    m.defines = { ...(m.defines || {}), USE_UV: '' };
  }
  const useR = true;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, paintU);
    if (useR) Object.assign(sh.uniforms, caveUniforms());
    sh.vertexShader = 'varying vec3 vSW; varying vec3 vSN; varying vec3 vSL; varying float vSY; varying vec2 vSUv;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      #ifdef USE_INSTANCING
        mat4 sm = modelMatrix * instanceMatrix;
      #else
        mat4 sm = modelMatrix;
      #endif
      vSW = (sm * vec4(transformed, 1.)).xyz; vSN = normalize(mat3(sm) * objectNormal); vSL = transformed + vec3(0., sm[3].x * 1.7 + sm[3].z * 2.3, 0.); vSY = transformed.y;
      ${bark === 2 ? 'vSUv = uv;' : 'vSUv = vec2(0.);'}`);
    sh.fragmentShader = 'varying vec3 vSW; varying vec3 vSN; varying vec3 vSL; varying float vSY; varying vec2 vSUv;\n' + PAINT_GLSL + (useR ? ROCK_GLSL : '') + sh.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        float rockH = 0.;
        {
          float st = pNoise(vSW * vec3(1.2, 3.5, 1.2)) * .6 + pNoise(vSW * 4.) * .4;
          vec3 c = diffuseColor.rgb * (1. + (st - .5) * ${(0.35 * strata).toFixed(3)});
          c *= mix(vec3(1.), uPaintWarm, .3);
          ${moss ? `float mn = pNoise(vSW * 1.5) ; c = mix(c, vec3(.2, .32, .08), smoothstep(.5, .9, normalize(vSN).y) * smoothstep(.4, .7, mn) * ${moss.toFixed(2)});` : ''}
          ${rock ? `vec4 rs = ${lake === 2 ? 'shoreRockShade(vSW, normalize(vSN), diffuseColor.rgb)' : (rock === 2 ? 'coastalRockShade' : (lake ? 'lakeRock' : 'rockShade')) + '(vSW, normalize(vSN), diffuseColor.rgb, ' + (rock === 2 ? '0.45' : rock.toFixed(2)) + ')'}; c = rs.rgb; rockH = rs.a;` : ''}
          ${bark === 2 ? `// 手绘破碎树皮板块：强水平扭曲 + 双尺度 Worley，去桶状竖纹与绿色竖缝
            vec3 Lp = vSL;
            float uA = atan(Lp.x, Lp.z) / 6.2831853;
            float vA = Lp.y * 0.55 + length(Lp.xz) * 0.12;
            // 大幅水平/斜向扭曲，打断贯通竖条
            float warpU = (rN(vec2(vA * 1.35 + 1.7, Lp.y * 0.22)) - 0.5) * 2.4
                        + (rN(vec2(vA * 3.1 + 4.2, uA * 2.0)) - 0.5) * 1.1;
            float warpV = (rN(vec2(uA * 3.8 + 2.4, vA * 0.55)) - 0.5) * 1.35
                        + (rN(vec2(Lp.x * 0.4 + 6.1, Lp.z * 0.4)) - 0.5) * 0.55;
            vec2 q0 = vec2((uA + warpU * 0.12) * 7.2, (vA + warpV) * 2.55);
            vec2 q1 = vec2((uA + 1.0 + warpU * 0.12) * 7.2, (vA + warpV) * 2.55);
            // 再叠一层斜向剪切，板块呈菱形/破碎状而非竖列
            q0 += vec2(q0.y * 0.38, -q0.x * 0.18);
            q1 += vec2(q1.y * 0.38, -q1.x * 0.18);
            vec3 c0 = rCell(q0), c1 = rCell(q1);
            vec3 cA = rCell(q0 * 1.85 + 3.7), cB = rCell(q1 * 1.85 + 3.7);
            float seamBlend = 1.0 - smoothstep(0.28, 0.50, abs(uA));
            vec3 cell = mix(c0, c1, seamBlend * 0.55);
            vec3 cellF = mix(cA, cB, seamBlend * 0.55);
            float edge = smoothstep(0.01, 0.34, cell.x);
            float fine = smoothstep(0.02, 0.22, cellF.x);
            float plateId = mix(c0.z, c1.z, seamBlend * 0.55);
            float plateFill = rN(vec2(plateId * 19.3, vA * 3.1 + 2.2));
            float plateW = 0.35 + 0.65 * rN(vec2(plateId * 11.7, 4.4)); // 宽窄不一
            // 节疤：椭圆斑块，散布在板块内
            float knotN = rN(vec2(q0.x * 0.9 + 9.0, q0.y * 1.1 + 3.0));
            float knot = smoothstep(0.78, 0.96, knotN) * smoothstep(0.30, 0.02, cell.x);
            float knotRing = smoothstep(0.12, 0.02, abs(cell.x - 0.10 - knot * 0.08)) * knot * 0.85;
            float flake = rN(vSW.xz * 2.2 + vSW.y * 0.55);
            float ridgeBreak = step(0.38, rN(vec2(floor(q0.y * 2.2), plateId * 5.1))); // 部分脊线断开
            float gr = clamp(edge * plateW * (0.35 + 0.65 * plateFill) * ridgeBreak
                           + fine * 0.22 + knot * 0.55 + knotRing * 0.25 + flake * 0.06, 0.0, 1.0);
            // 更强色差：暖褐 / 灰褐 / 深褐板块
            vec3 toneA = c * vec3(0.78, 0.64, 0.50);
            vec3 toneB = c * vec3(1.28, 1.08, 0.82);
            vec3 toneC = c * vec3(0.62, 0.54, 0.46);
            vec3 toneD = c * vec3(0.95, 0.78, 0.58);
            float tonePick = fract(plateId * 13.7 + plateFill * 2.1);
            vec3 midC = mix(mix(toneA, toneB, plateFill), mix(toneC, toneD, flake), tonePick);
            vec3 creviceC = c * vec3(0.34, 0.28, 0.24);
            vec3 ridgeC = c * vec3(1.35, 1.15, 0.88);
            c = mix(creviceC, midC, smoothstep(0.05, 0.48, gr));
            c = mix(c, ridgeC, smoothstep(0.50, 0.90, gr) * (0.45 + 0.55 * flake) * ridgeBreak);
            c = mix(c, c * vec3(0.55, 0.42, 0.32), knot * 0.75);
            c = mix(c, c * vec3(0.72, 0.58, 0.44), knotRing * 0.5);
            // 仅树根贴地极淡苔，无圆周相位 → 无绿色竖缝
            float rootM = (1.0 - smoothstep(-0.2, 1.8, vSY)) * smoothstep(0.45, 0.9, normalize(vSN).y);
            c = mix(c, c * vec3(0.85, 0.92, 0.72), rootM * 0.16);
            rockH = gr;` : (bark ? `vec3 bw = triW(normalize(vSN));
            float gr = triS(uBark, vSW, bw, .9).r;
            vec3 ridge = c * vec3(1.35, 1.15, .9), groove = c * vec3(.42, .38, .45);
            c = mix(groove, ridge, smoothstep(.25, .8, gr));
            float lich = smoothstep(.7, .78, rN(vSW.xz * 3. + vSW.y * 2.));
            c = mix(c, vec3(.3, .32, .2), lich * .2);
            float rootM = (1. - smoothstep(.0, .7, vSY + (rN(vSW.xz * 4.) - .5) * .5)) * smoothstep(.3, .6, gr + .1);
            c = mix(c, vec3(.13, .22, .05), rootM * .7);
            rockH = gr;` : '')}
          ${birch ? `vec2 bq = vec2(vSL.x + vSL.z * .7, vSL.y);
            float warp = rN(bq * vec2(3., 2.)) * .5;
            float ry = bq.y * 5.5 + warp;
            float row = floor(ry);
            float rx = bq.x * 4. + rH(vec2(row, 3.1)) * 10.;
            vec2 cell = vec2(floor(rx), row); vec2 fc = vec2(fract(rx), fract(ry));
            float hh = rH(cell);
            float len = .35 + rH(cell + 5.) * .5;
            float cy = .25 + rH(cell + 9.) * .5;
            float th = .05 + rH(cell + 2.) * .08;
            float dx = abs(fc.x - .5) / (len * .5);
            float dash = step(.5, hh) * (1. - smoothstep(.7, 1., dx)) * (1. - smoothstep(th * .5, th * 1.4, abs(fc.y - cy)));
            float blot = smoothstep(.76, .84, rN(bq * vec2(5., 2.2)));
            c *= .88 + .14 * rN(bq * vec2(8., 30.));
            c = mix(c, vec3(.13, .22, .05), (1. - smoothstep(.0, .5, vSY + (rN(vSW.xz * 4.) - .5) * .4)) * .6);
            c = mix(c, vec3(.12, .1, .09), max(dash * .85, blot * .5));` : ''}
          c *= .9 + .2 * texture2D(uBrush, vSW.xz * .8 + vSW.y * .6).r;
          diffuseColor.rgb = c;
        }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + 'roughnessFactor = 1.;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (bark === 2 ? '{ vec3 _dx = dFdx(vSW), _dy = dFdy(vSW); float _hx = dFdx(rockH), _hy = dFdy(rockH); vec3 _g = normalize(cross(_dy, normal) * _hx + cross(normal, _dx) * _hy + 1e-6); normal = normalize(normal - _g * .34); }' : (rock || bark === 1 ? ROCK_BUMP : '')))
      .replace('#include <opaque_fragment>', PAINT_LIGHT + GOUACHE_GLSL
        + (cave ? '\noutgoingLight += (diffuseColor.rgb * .8 + .1) * mix(uCaveSun, vec3(.7, 1., .9), .35) * caveCaustic(vSW) * .45 * (1. - uCaveDusk * .6);' : '')
        + (dapple ? '\noutgoingLight = caveFloorLight(vSW, diffuseColor.rgb, outgoingLight);' : '')
        + (lake === 1 ? lakeRockPaint(1) : lake === 2 ? LAKE_FILL : '') + (lake ? lakeLight('vSW', lake === 2 ? 0.5 : 0.55, lake === 1 ? 0.25 : 0.8) + LAKE_HAZE : '')
        + '\n#include <opaque_fragment>');
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'solid-v20-' + key;
  return m;
}

export function instanced(geo, mat, list, fn, { cast = false, receive = true } = {}) {
  const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
  im.count = list.length;
  const m = new THREE.Matrix4();
  list.forEach((t, i) => { fn(t, i, m, im); im.setMatrixAt(i, m); });
  im.castShadow = cast; im.receiveShadow = receive;
  im.computeBoundingSphere();
  return im;
}

export function softTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
