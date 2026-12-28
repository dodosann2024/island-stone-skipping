import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintU, PAINT_GLSL, PAINT_LIGHT } from './painterly.js';
import { noise2, fbm2, clamp, ss, rng } from './expansionLayout.js';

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
  // 渐细的弯曲枝干
  limb(pts, r0, r1, col, seg = 8, rad = 7, colorFn, rFn = null) {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const fr = curve.computeFrenetFrames(seg, false);
    const base = this.p.length / 3, c = new THREE.Color(), P = new THREE.Vector3(), N = new THREE.Vector3();
    for (let s = 0; s <= seg; s++) {
      const t = s / seg; curve.getPointAt(t, P);
      const r = r0 + (r1 - r0) * t;
      for (let k = 0; k <= rad; k++) {
        const a = k / rad * Math.PI * 2;
        N.copy(fr.normals[s]).multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[s], Math.sin(a));
        const rr = rFn ? r * rFn(t, a) : r;
        const x = P.x + N.x * rr, y = P.y + N.y * rr, z = P.z + N.z * rr;
        c.copy(col);
        if (colorFn) colorFn(c, t, a, x, y, z);
        this.v(x, y, z, N.x, N.y, N.z, c);
        if (s < seg && k < rad) { const i0 = base + s * (rad + 1) + k, i1 = i0 + rad + 1; this.i.push(i0, i0 + 1, i1, i0 + 1, i1 + 1, i1); }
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

// 平滑雕刻的峡谷岩柱：圆角块体 + 柔和的竖向沟槽与层理
export function cragGeo(seed = 1, detail = 3) {
  let g = new THREE.IcosahedronGeometry(1, Math.max(detail, 4));
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position, v = new THREE.Vector3();
  const sq = (c) => Math.sign(c) * Math.pow(Math.abs(c), 0.42);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let x = sq(v.x) * 0.8, y = sq(v.y) * 0.85, z = sq(v.z) * 0.8;
    const a = Math.atan2(z, x);
    // 竖向岩柱沟槽与阶梯状层理
    const flute = Math.sin(a * 5 + seed * 2.1 + y * 0.5) * 0.07 + Math.sin(a * 9 + seed) * 0.03;
    const n = (fbm2(x * 1.4 + seed * 4.3 + y * 0.4, z * 1.4 - y * 0.6 + seed, 3) - 0.5) * 0.32;
    const st = (y + 1) * 2.2 + seed * 0.37 + n * 1.5;
    const f = st - Math.floor(st);
    const ledge = (ss(f, 0.0, 0.25) - ss(f, 0.7, 1.0)) * 0.07 - 0.03;
    const taper = 1 - (y + 1) * 0.06;
    const k = (1 + flute + n + ledge) * taper;
    p.setXYZ(i, x * k, y * (1 + n * 0.5), z * k);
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
      const cnt = [230, 180, 110][layer];
      for (let i = 0; i < cnt; i++) {
        const [bx, by, br] = blobs[Math.floor(R() * blobs.length)];
        const a = R() * 6.28, d = Math.pow(R(), 0.7) * br * (layer === 2 ? 0.8 : 1.15);
        const x = bx + Math.cos(a) * d, y = by + Math.sin(a) * d;
        if (Math.hypot(x - S / 2, y - S / 2) > S * 0.38) continue;
        const out = Math.atan2(y - S / 2, x - S / 2);
        leafShape(x, y, 20 + R() * 12, 7.5 + R() * 4.5, out + (R() - 0.5) * 1.8, grey(0.74 + layer * 0.11 + R() * 0.06, layer * 4));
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
      col(n.y * 1.3 - 0.9, 0.3, c0);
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
    const s = size * (0.75 + R() * 0.5);
    G.card(o, a, b, s, s, c0, n, sway, tile, nrmAt);
  }
}

export const palette = (a, b, c) => [new THREE.Color(a), new THREE.Color(b), new THREE.Color(c)];

// 植被材质：双面、柔和明暗、随风摆动
export function leafMaterial(wind, { amp = 0.06, key = 'leaf', height = 0, side = THREE.DoubleSide, tintMask = false, cards = false, glow = 0, rough = 0.92 } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: 0, side });
  if (cards) { m.map = leafTexture(); m.alphaTest = 0.42; }
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    Object.assign(sh.uniforms, paintU);
    sh.vertexShader = 'uniform float uWind; attribute float aSway;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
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
    if (tintMask) sh.vertexShader = sh.vertexShader.replace('#include <color_vertex>', `
        vColor = vec3(1.);
        vColor *= color;
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz *= mix(vec3(1.), instanceColor.xyz, step(.99, color.r) * step(.99, color.g));
        #endif`);
    sh.fragmentShader = 'uniform vec3 uPaintFill;\n' + sh.fragmentShader
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);')
      .replace('#include <opaque_fragment>', PAINT_LIGHT + '\n#include <opaque_fragment>');
    if (cards) sh.fragmentShader = sh.fragmentShader
      .replace('#include <map_fragment>', `
        vec4 lc = texture2D(map, vMapUv);
        vec2 tdx = dFdx(vMapUv * vec2(2048., 512.)), tdy = dFdy(vMapUv * vec2(2048., 512.));
        float lod = max(0., .5 * log2(max(max(dot(tdx, tdx), dot(tdy, tdy)), 1e-6)));
        diffuseColor.rgb *= mix(vec3(1.), lc.rgb * 1.2, .7);
        diffuseColor.a *= min(1., lc.a * (1. + lod * .22));`)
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
          float ramp = .62 + .3 * lo + .32 * hi;
          vec3 tone = mix(vec3(.86, 1.0, 1.06), vec3(1.), lo);
          tone = mix(tone, vec3(1.1, 1.05, .84), hi);
          float li = clamp(dot(LC, vec3(.333)) / 2.0, .3, 1.3);
          vec3 lcN = LC / max(max(max(LC.r, LC.g), LC.b), 1e-3);
          vec3 cel = diffuseColor.rgb * ramp * tone * mix(vec3(1.), lcN, .6) * li;
          outgoingLight = mix(outgoingLight, cel, .7);
          ${glow ? 'float back = pow(max(dot(-geometryViewDir, L), 0.), 2.);\n          outgoingLight += diffuseColor.rgb * lcN * (' + glow.toFixed(2) + ' * (.6 + back)) * li;' : ''}
        }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'leaf-v13-' + key + (cards ? '-c' : '');
  return m;
}


// 手绘岩壁贴图：可平铺的笔触岩层
let _rockTex = null;
export function rockTexture() {
  if (_rockTex) return _rockTex;
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), R = rng(808);
  g.fillStyle = 'rgb(150,150,150)'; g.fillRect(0, 0, S, S);
  const wrap = (x, y, r, fn) => {
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      if (x + ox < -r || x + ox > S + r || y + oy < -r || y + oy > S + r) continue;
      g.save(); g.translate(x + ox, y + oy); fn(); g.restore();
    }
  };
  const stroke = (x, y, w, h, v, a, rot) => wrap(x, y, Math.max(w, h), () => {
    g.rotate(rot); g.globalAlpha = a; g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
    g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, 7); g.fill();
  });
  for (let i = 0; i < 80; i++) stroke(R() * S, R() * S, 25 + R() * 45, 40 + R() * 80, Math.round(105 + R() * 100), 0.3, (R() - 0.5) * 0.3);
  for (let i = 0; i < 500; i++) stroke(R() * S, R() * S, 3 + R() * 8, 18 + R() * 55, Math.round(95 + R() * 130), 0.2, (R() - 0.5) * 0.25);
  for (let i = 0; i < 90; i++) stroke(R() * S, R() * S, 30 + R() * 60, 2 + R() * 4, R() < 0.5 ? 90 : 215, 0.22, (R() - 0.5) * 0.15);
  for (let i = 0; i < 900; i++) stroke(R() * S, R() * S, 1 + R() * 3, 1 + R() * 4, Math.round(90 + R() * 140), 0.16, R() * 3);
  for (let i = 0; i < 12; i++) {
    const x0 = R() * S, y0 = R() * S; let x = 0, y = 0; const pts = [[0, 0]];
    for (let k = 0; k < 8; k++) { x += (R() - 0.5) * 14; y += 14 + R() * 14; pts.push([x, y]); }
    wrap(x0, y0, 260, () => {
      for (const [o, col, al, lw] of [[0, 70, 0.4, 2.5], [3, 230, 0.25, 2]]) {
        g.globalAlpha = al; g.strokeStyle = 'rgb(' + col + ',' + col + ',' + col + ')'; g.lineWidth = lw; g.beginPath();
        pts.forEach(([a, b], k) => k ? g.lineTo(a + o, b) : g.moveTo(a + o, b)); g.stroke();
      }
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4; tex.colorSpace = THREE.NoColorSpace;
  _rockTex = tex;
  return tex;
}

// 叶影遮罩：阳光透过树叶投下的斑驳光点
let _dappleTex = null;
export function dappleTexture() {
  if (_dappleTex) return _dappleTex;
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), R = rng(99);
  g.fillStyle = '#fff'; g.fillRect(0, 0, S, S);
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
  uRockTex: { value: null }, uDapple: { value: null },
};
export function caveUniforms() { caveU.uRockTex.value = rockTexture(); caveU.uDapple.value = dappleTexture(); return caveU; }

// 层状手绘岩壁：笔触岩面、竖向岩缝与苔藓
export const ROCK_GLSL = /* glsl */`
uniform sampler2D uRockTex, uDapple;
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
float rockTex(vec3 P, vec3 N){
  vec3 w = pow(abs(N), vec3(4.)); w /= (w.x + w.y + w.z + 1e-5);
  float s = .16;
  return texture2D(uRockTex, P.zy * s).r * w.x + texture2D(uRockTex, P.xz * s).r * w.y + texture2D(uRockTex, P.xy * s).r * w.z;
}
vec4 rockShade(vec3 P, vec3 N, vec3 base, float mossK){
  float t = rockTex(P, N) * .72 + rockTex(P * 2.7 + 3.1, N) * .28;
  vec2 q = vec2(P.x + P.z * .6, P.y);
  float warp = rN(q * .5) * .8;
  float strata = sin((P.y + warp) * 2.6) * .5 + .5;
  float l = dot(base, vec3(.299, .587, .114));
  vec3 stone = mix(vec3(l), base, .6);
  vec3 warm = stone * vec3(1.3, 1.14, .96);
  vec3 cool = stone * vec3(.55, .52, .66);
  vec3 c = mix(cool, warm, smoothstep(.42, .7, t));
  c *= .9 + .16 * strata;
  float seam = smoothstep(.78, .9, rN(vec2(q.x * 1.8 + warp, q.y * .25)));
  c = mix(c, cool * .8, seam * .45);
  c *= mix(.82, 1., smoothstep(-.6, .2, N.y));
  float mn = rN(q * 1.1 + 5.) * .65 + rN(q * 4. + P.z) * .35;
  float ledgeM = smoothstep(.45, .85, N.y) * smoothstep(.35, .6, mn);
  float drip = smoothstep(.62, .82, rN(vec2(q.x * 2.4, q.y * .3) + 9.)) * .5;
  float m = clamp((ledgeM + drip * mossK) * (.35 + mossK), 0., 1.);
  c = mix(c, vec3(.17, .3, .07) * (.8 + .45 * mn), m * .8);
  return vec4(c, t);
}
// 洞壁上水面反射来的焦散光
float caveCaustic(vec3 P){
  vec2 L = caveL(P);
  float inC = (1. - smoothstep(3.2, 4.2, abs(L.x))) * smoothstep(-24.5, -22., L.y) * (1. - smoothstep(-15.5, -13.5, L.y)) * (1. - smoothstep(5.6, 6.6, P.y));
  if (inC <= 0.) return 0.;
  vec2 q = vec2(L.y + L.x * .7, P.y * 1.3 + L.x * .5) * 2.4;
  float t = uCaveT * .6;
  vec2 w = vec2(rN(q * 1.1 + t * .4), rN(q * 1.1 - t * .35 + 7.)) - .5;
  float a = rCell(q * 1.7 + w * 2.2 + vec2(t * .15, t * .05)).y;
  float b = rCell(q * 2.4 - w * 2.0 - vec2(t * .1, t * .12) + 4.).y;
  float ca = (exp(-a * 7.) * .55 + exp(-b * 8.) * .3) * smoothstep(.4, .75, rN(q * .4 + t * .15));
  float near = .5 + .5 * smoothstep(-23., -18., L.y);
  return ca * inC * near * (.5 + .5 * rN(q * .6 + t * .2));
}
// 洞底的斑驳叶影：1 为阳光
float caveDapple(vec3 P){
  vec2 q = P.xz * .42 + vec2(sin(uCaveT * .7), cos(uCaveT * .5)) * .01;
  return smoothstep(.35, .65, texture2D(uDapple, q).r);
}
vec3 caveFloorLight(vec3 P, vec3 albedo, vec3 lit0){
  vec2 L = caveL(P);
  float dk = (1. - smoothstep(2.8, 3.8, abs(L.x))) * smoothstep(-25., -23., L.y) * (1. - smoothstep(-16.5, -14.8, L.y)) * (1. - smoothstep(1.8, 2.3, P.y));
  if (dk <= 0.) return lit0;
  float dl = caveDapple(P);
  vec3 lit = albedo * uCaveSun * 1.15;
  vec3 shd = albedo * vec3(.45, .46, .52);
  return mix(lit0, mix(shd, lit, dl), dk * .9 * (1. - uCaveDusk * .7));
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

// 岩石/树皮材质
export function solidMaterial(key = 'rock', { strata = 1, moss = 0, rock = 0, bark = 0, birch = 0, cave = 0, dapple = 0 } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  const useR = !!(rock || bark || birch || cave || dapple);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, paintU);
    if (useR) Object.assign(sh.uniforms, caveUniforms());
    sh.vertexShader = 'varying vec3 vSW; varying vec3 vSN; varying vec3 vSL;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      #ifdef USE_INSTANCING
        mat4 sm = modelMatrix * instanceMatrix;
      #else
        mat4 sm = modelMatrix;
      #endif
      vSW = (sm * vec4(transformed, 1.)).xyz; vSN = normalize(mat3(sm) * objectNormal); vSL = transformed + vec3(0., sm[3].x * 1.7 + sm[3].z * 2.3, 0.);`);
    sh.fragmentShader = 'varying vec3 vSW; varying vec3 vSN; varying vec3 vSL;\n' + PAINT_GLSL + (useR ? ROCK_GLSL : '') + sh.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        float rockH = 0.;
        {
          float st = pNoise(vSW * vec3(1.2, 3.5, 1.2)) * .6 + pNoise(vSW * 4.) * .4;
          vec3 c = diffuseColor.rgb * (1. + (st - .5) * ${(0.35 * strata).toFixed(3)});
          c *= mix(vec3(1.), uPaintWarm, .3);
          ${moss ? `float mn = pNoise(vSW * 1.5) ; c = mix(c, vec3(.2, .32, .08), smoothstep(.5, .9, normalize(vSN).y) * smoothstep(.4, .7, mn) * ${moss.toFixed(2)});` : ''}
          ${rock ? `vec4 rs = rockShade(vSW, normalize(vSN), diffuseColor.rgb, ${rock.toFixed(2)}); c = rs.rgb; rockH = rs.a;` : ''}
          ${bark ? `vec2 bq = vec2(vSL.x * 2. + vSL.z * 1.3, vSL.y);
            float gr = rN(vec2(bq.x * 6., bq.y * .7)) * .6 + rN(vec2(bq.x * 16., bq.y * 1.8)) * .4;
            c *= .72 + .5 * smoothstep(.3, .7, gr);` : ''}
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
            c *= .93 + .1 * rN(bq * vec2(8., 30.));
            c = mix(c, vec3(.12, .1, .09), max(dash * .85, blot * .5));` : ''}
          diffuseColor.rgb = c;
        }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (rock ? 'roughnessFactor = mix(.98, .8, rockH);' : ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (rock ? ROCK_BUMP : ''))
      .replace('#include <opaque_fragment>', PAINT_LIGHT
        + (cave ? '\noutgoingLight += (diffuseColor.rgb * .8 + .1) * mix(uCaveSun, vec3(.7, 1., .9), .35) * caveCaustic(vSW) * .5 * (1. - uCaveDusk * .6);' : '')
        + (dapple ? '\noutgoingLight = caveFloorLight(vSW, diffuseColor.rgb, outgoingLight);' : '')
        + '\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'solid-v13-' + key;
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
