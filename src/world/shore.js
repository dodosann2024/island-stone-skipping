
import * as THREE from 'three';

// 海岸共享数据：离岸距离、海床深度、潮汐时间
export const shoreU = {
  uShoreT: { value: 0 },
  uShoreSun: { value: new THREE.Vector3(-0.6, 0.3, 0.7).normalize() },
  uShoreSunC: { value: new THREE.Color(0xffd8ae) },
  uShoreSky: { value: new THREE.Color(0xe8dcd2) },
  uShoreDusk: { value: 0 },
  uShoreMap: { value: null },
  uShoreR: { value: 28 },
  uGroundAO: { value: null },
  uGroundR: { value: 16 },
};

export const SHORE_GLSL = /* glsl */`
uniform float uShoreT, uShoreR, uShoreDusk;
uniform vec3 uShoreSun, uShoreSunC, uShoreSky;
uniform sampler2D uShoreMap, uGroundAO;
uniform float uGroundR;
// 物体接地：R 接触阴影，G 草土过渡
vec2 groundAt(vec2 p){ vec2 uv = (p + uGroundR) / (2. * uGroundR); return texture2D(uGroundAO, uv).rg; }
float sHash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float sNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(sHash(i), sHash(i+vec2(1,0)), f.x), mix(sHash(i+vec2(0,1)), sHash(i+vec2(1,1)), f.x), f.y); }
// 有符号离岸距离（米，陆地为负）与水深
vec2 shoreAt(vec2 p){
  vec2 uv = (p + uShoreR) / (2. * uShoreR);
  if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return vec2(14., 4.);
  vec4 s = texture2D(uShoreMap, uv);
  return vec2(s.r * 20. - 6., s.g * 4.);
}
// 拍岸浪的进退：0 退潮 → 1 冲上沙滩
float swashPhase(vec2 p){ return fract(uShoreT * .13 + sNoise(p * .07) * 1.8 + sNoise(p * .3) * .12); }
float swashAt(vec2 p){
  float c = swashPhase(p);
  return c < .32 ? 1. - pow(1. - c / .32, 2.) : 1. - smoothstep(.32, 1., c);
}
// 浪舌：沿岸不规则地伸出
float tongue(vec2 p){ return (sNoise(p * .9 + 3.) - .5) * .55 + (sNoise(p * 2.7) - .5) * .22; }
// 泡沫蕾丝
float lace(vec2 p, float t){
  vec2 q = p * 3.2 + vec2(sNoise(p * 1.3 + t * .2), sNoise(p * 1.3 - t * .2 + 4.)) * 1.4;
  float a = abs(sNoise(q + t * .15) - .5);
  float b = abs(sNoise(q * 2.3 - t * .2) - .5);
  float c = abs(sNoise(q * 4.1 + 7. - t * .1) - .5);
  return 1. - smoothstep(.0, .1, min(min(a, b * 1.2), c * 1.8));
}
// 焦散
float caustic(vec2 p, float t){
  float c = 0.;
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    vec2 w = p * (1.7 + fi * .9) + vec2(t * (.35 - fi * .6), t * (.2 + fi * .15));
    w += vec2(sNoise(w * .7 + t * .3), sNoise(w * .7 - t * .25 + 7.)) * 1.2;
    float v = abs(sNoise(w) - sNoise(w * 1.13 + 3.1));
    c += 1. - smoothstep(0., .07, v);
  }
  return c * .5;
}
`;

function distField(mask, N, step, inside) {
  const D = new Float32Array(N * N).fill(1e6);
  for (let k = 0; k < N * N; k++) if (mask[k] === inside) D[k] = 0;
  for (let pass = 0; pass < 2; pass++) {
    const dir = pass ? -1 : 1;
    for (let jj = 0; jj < N; jj++) for (let ii = 0; ii < N; ii++) {
      const i = pass ? N - 1 - ii : ii, j = pass ? N - 1 - jj : jj, k = j * N + i;
      const nb = (a, b, w) => { if (a >= 0 && b >= 0 && a < N && b < N) D[k] = Math.min(D[k], D[b * N + a] + w); };
      nb(i - dir, j, step); nb(i, j - dir, step); nb(i - dir, j - dir, step * 1.414); nb(i + dir, j - dir, step * 1.414);
    }
  }
  return D;
}

function blur(src, N, r, passes) {
  let a = src;
  for (let p = 0; p < passes; p++) {
    const b = new Float32Array(N * N), c = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      let s = 0; for (let d = -r; d <= r; d++) s += a[j * N + Math.min(N - 1, Math.max(0, i + d))];
      b[j * N + i] = s / (2 * r + 1);
    }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      let s = 0; for (let d = -r; d <= r; d++) s += b[Math.min(N - 1, Math.max(0, j + d)) * N + i];
      c[j * N + i] = s / (2 * r + 1);
    }
    a = c;
  }
  return a;
}

// 在地表烘焙接触阴影与草土过渡
export function buildGroundAO(blobs) {
  const N = 512, R = shoreU.uGroundR.value, st = 2 * R / N;
  const ao = new Float32Array(N * N), soil = new Float32Array(N * N);
  for (const b of blobs) {
    const c = Math.cos(b.yaw || 0), s = Math.sin(b.yaw || 0);
    const hx = b.hx, hz = b.hz ?? b.hx, soft = b.soft ?? 0.5;
    const ext = Math.hypot(hx, hz) + soft * 2.2;
    const i0 = Math.max(0, Math.floor((b.x - ext + R) / st)), i1 = Math.min(N - 1, Math.ceil((b.x + ext + R) / st));
    const j0 = Math.max(0, Math.floor((b.z - ext + R) / st)), j1 = Math.min(N - 1, Math.ceil((b.z + ext + R) / st));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const dx = -R + (i + 0.5) * st - b.x, dz = -R + (j + 0.5) * st - b.z;
      const lx = Math.abs(dx * c - dz * s), lz = Math.abs(dx * s + dz * c);
      const d = b.round ? (Math.hypot(lx / hx, lz / hz) - 1) * Math.min(hx, hz) : Math.hypot(Math.max(lx - hx, 0), Math.max(lz - hz, 0));
      const k = j * N + i;
      const a = (1 - THREE.MathUtils.smoothstep(d, -0.05, soft)) * (b.k ?? 1);
      ao[k] = Math.max(ao[k], a);
      if (b.soil) soil[k] = Math.max(soil[k], (1 - THREE.MathUtils.smoothstep(d, 0, soft * 2)) * b.soil);
    }
  }
  const data = new Uint8Array(N * N * 4);
  for (let k = 0; k < N * N; k++) { data[k * 4] = ao[k] * 255; data[k * 4 + 1] = soil[k] * 255; data[k * 4 + 3] = 255; }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  shoreU.uGroundAO.value = tex;
}

export function buildShore(hf) {
  if (!shoreU.uGroundAO.value) buildGroundAO([]);
  const N = 512, R = shoreU.uShoreR.value, step = 2 * R / N;
  const mask = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = -R + (i + 0.5) * step, z = -R + (j + 0.5) * step;
    mask[j * N + i] = hf.at(x, z) > 0 ? 1 : 0;
  }
  const out = distField(mask, N, step, 1), inn = distField(mask, N, step, 0);
  const sd = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) sd[k] = mask[k] ? -inn[k] : out[k];
  const sm = blur(sd, N, 3, 3);
  // 海床：近岸平缓，向外逐渐加深
  const depthOf = (d) => d <= 0 ? 0 : 0.02 + 3.9 * (1 - Math.exp(-d * 0.075)) ;
  const data = new Uint8Array(N * N * 4);
  for (let k = 0; k < N * N; k++) {
    const d = sm[k];
    data[k * 4] = THREE.MathUtils.clamp(Math.round((d + 6) / 20 * 255), 0, 255);
    data[k * 4 + 1] = Math.round(depthOf(d) / 4 * 255);
    data[k * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  shoreU.uShoreMap.value = tex;
  const at = (x, z) => {
    const i = THREE.MathUtils.clamp(Math.floor((x + R) / step), 0, N - 1), j = THREE.MathUtils.clamp(Math.floor((z + R) / step), 0, N - 1);
    return sm[j * N + i];
  };
  return { at, depthOf };
}
