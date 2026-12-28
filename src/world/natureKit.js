import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintU, PAINT_GLSL, PAINT_LIGHT } from './painterly.js';
import { noise2, fbm2, clamp, ss } from './expansionLayout.js';

// 顶点色几何拼装
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.s = []; }
  v(x, y, z, nx, ny, nz, col, sway = 0) {
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(col.r, col.g, col.b); this.s.push(sway);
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
  limb(pts, r0, r1, col, seg = 8, rad = 7, colorFn) {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const fr = curve.computeFrenetFrames(seg, false);
    const base = this.p.length / 3, c = new THREE.Color(), P = new THREE.Vector3(), N = new THREE.Vector3();
    for (let s = 0; s <= seg; s++) {
      const t = s / seg; curve.getPointAt(t, P);
      const r = r0 + (r1 - r0) * t;
      for (let k = 0; k <= rad; k++) {
        const a = k / rad * Math.PI * 2;
        N.copy(fr.normals[s]).multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[s], Math.sin(a));
        const x = P.x + N.x * r, y = P.y + N.y * r, z = P.z + N.z * r;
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
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSway', new THREE.Float32BufferAttribute(this.s, 1));
    g.setIndex(this.i);
    g.computeBoundingSphere();
    return g;
  }
}
const _c = new THREE.Color();

export const M4 = (x, y, z, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));

// 圆润的手绘岩石
const _n = new THREE.Vector3();
export function rockGeo(seed = 1, detail = 2, rough = 0.22) {
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = fbm2(v.x * 1.3 + seed * 3.1 + v.y * 0.7, v.z * 1.3 - v.y * 0.9 + seed, 3) - 0.5;
    const n2 = noise2(v.x * 3 + seed + v.y * 2, v.z * 3 - v.y) - 0.5;
    v.multiplyScalar(1 + n * rough * 2 + n2 * rough * 0.5);
    // 削出几块平整的岩面
    for (let k = 0; k < 5; k++) {
      const a = seed * 1.7 + k * 1.3, nx = Math.cos(a), nz = Math.sin(a), ny = (k % 2 ? 0.4 : -0.1);
      const l = Math.hypot(nx, ny, nz), dd = (v.x * nx + v.y * ny + v.z * nz) / l;
      if (dd > 0.72) v.addScaledVector(_n.set(nx / l, ny / l, nz / l), -(dd - 0.72) * 0.7);
    }
    v.x *= 1 + Math.sin(v.y * 9 + seed) * 0.03; v.z *= 1 + Math.sin(v.y * 9 + seed) * 0.03;
    if (v.y < -0.3) v.y = -0.3 + (v.y + 0.3) * 0.5;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export function rockColor(base, moss = 0.4) {
  const B = new THREE.Color(base), Mo = new THREE.Color(0x6d8a3a);
  return (v, n, c) => {
    const k = fbm2(v.x * 1.7 + v.y, v.z * 1.7 - v.y * 0.6, 2);
    c.copy(B).multiplyScalar(0.85 + 0.3 * k);
    c.lerp(Mo, ss(n.y + (k - 0.5) * 0.6, 0.55, 0.9) * moss);
  };
}

// 树冠叶团：柔和内核 + 外层叶片
const puffBase = (() => { let g = new THREE.IcosahedronGeometry(1, 1); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g); g.computeVertexNormals(); return g; })();
export function puff(G, R, cx, cy, cz, rx, ry, rz, pal, { leaves = 40, leafLen = 0.5, crown = null, core = true, sway = 1 } = {}) {
  const [dark, mid, light] = pal;
  const C = crown || [cx, cy, cz, rx];
  const col = (ny, k, out) => {
    const t = clamp(ny * 0.55 + 0.45 + (k - 0.5) * 0.35, 0, 1);
    return t < 0.5 ? out.copy(dark).lerp(mid, t * 2) : out.copy(mid).lerp(light, (t - 0.5) * 2);
  };
  const nrmAt = (x, y, z, out) => {
    out.set((x - cx) / rx * 0.6 + (x - C[0]) / C[3] * 0.5, (y - cy) / ry * 0.6 + (y - C[1]) / C[3] * 0.5 + 0.35, (z - cz) / rz * 0.6 + (z - C[2]) / C[3] * 0.5);
    return out.normalize();
  };
  const n = new THREE.Vector3(), c0 = new THREE.Color(), c1 = new THREE.Color();
  if (core) {
    const P = puffBase.attributes.position, base = G.p.length / 3;
    for (let i = 0; i < P.count; i++) {
      const x = cx + P.getX(i) * rx * 0.82, y = cy + P.getY(i) * ry * 0.82, z = cz + P.getZ(i) * rz * 0.82;
      nrmAt(x, y, z, n);
      col(P.getY(i) - 0.25, 0.4, c0);
      G.v(x, y, z, n.x, n.y, n.z, c0, sway * 0.5);
    }
    for (let i = 0; i < puffBase.index.count; i++) G.i.push(base + puffBase.index.getX(i));
  }
  const o = new THREE.Vector3(), d = new THREE.Vector3(), s = new THREE.Vector3(), t = new THREE.Vector3();
  for (let i = 0; i < leaves; i++) {
    const u = R() * Math.PI * 2, w = Math.acos(1 - R() * 1.75);
    const dx = Math.sin(w) * Math.cos(u), dy = Math.cos(w), dz = Math.sin(w) * Math.sin(u);
    const rr = 0.72 + R() * 0.22;
    o.set(cx + dx * rx * rr, cy + dy * ry * rr, cz + dz * rz * rr);
    nrmAt(o.x, o.y, o.z, n);
    const a = R() * Math.PI * 2;
    t.set(Math.cos(a), (R() - 0.5) * 0.8, Math.sin(a));
    d.set(dx, dy, dz).multiplyScalar(0.45).addScaledVector(t, 0.8).normalize();
    s.crossVectors(d, n).normalize();
    if (s.lengthSq() < 0.1) s.set(1, 0, 0);
    const k = R();
    col(dy * 0.7 + (o.y - C[1]) / C[3] * 0.4, k, c1);
    c0.copy(c1).multiplyScalar(0.82);
    const L = leafLen * (0.75 + R() * 0.5);
    G.leaf(o, d, s, L, L * 0.42, c0, c1, n, sway);
  }
}

export const palette = (a, b, c) => [new THREE.Color(a), new THREE.Color(b), new THREE.Color(c)];

// 植被材质：双面、柔和明暗、随风摆动
export function leafMaterial(wind, { amp = 0.06, key = 'leaf', height = 0, side = THREE.DoubleSide, tintMask = false } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, side });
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
  };
  m.customProgramCacheKey = () => 'leaf-v11-' + key;
  return m;
}


// 岩石/树皮材质
export function solidMaterial(key = 'rock', { strata = 1, moss = 0 } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, paintU);
    sh.vertexShader = 'varying vec3 vSW; varying vec3 vSN;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      #ifdef USE_INSTANCING
        mat4 sm = modelMatrix * instanceMatrix;
      #else
        mat4 sm = modelMatrix;
      #endif
      vSW = (sm * vec4(transformed, 1.)).xyz; vSN = normalize(mat3(sm) * objectNormal);`);
    sh.fragmentShader = 'varying vec3 vSW; varying vec3 vSN;\n' + PAINT_GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        {
          float st = pNoise(vSW * vec3(1.2, 3.5, 1.2)) * .6 + pNoise(vSW * 4.) * .4;
          vec3 c = diffuseColor.rgb * (1. + (st - .5) * ${(0.35 * strata).toFixed(3)});
          c *= mix(vec3(1.), uPaintWarm, .3);
          ${moss ? `float mn = pNoise(vSW * 1.5) ; c = mix(c, vec3(.2, .32, .08), smoothstep(.5, .9, normalize(vSN).y) * smoothstep(.4, .7, mn) * ${moss.toFixed(2)});` : ''}
          diffuseColor.rgb = c;
        }`)
      .replace('#include <opaque_fragment>', PAINT_LIGHT + '\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'solid-v11-' + key;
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
