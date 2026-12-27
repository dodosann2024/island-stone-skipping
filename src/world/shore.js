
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
};

export const SHORE_GLSL = /* glsl */`
uniform float uShoreT, uShoreR, uShoreDusk;
uniform vec3 uShoreSun, uShoreSunC, uShoreSky;
uniform sampler2D uShoreMap;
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
float swashAt(vec2 p){
  float c = fract(uShoreT * .16 + sNoise(p * .08) * 1.6);
  return c < .35 ? smoothstep(0., .35, c) : 1. - smoothstep(.35, 1., c);
}
// 泡沫蕾丝
float lace(vec2 p, float t){
  vec2 q = p * 3.2 + vec2(sNoise(p * 1.3 + t * .2), sNoise(p * 1.3 - t * .2 + 4.)) * 1.4;
  float a = abs(sNoise(q + t * .15) - .5);
  float b = abs(sNoise(q * 2.3 - t * .2) - .5);
  return 1. - smoothstep(.0, .09, min(a, b * 1.3));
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

export function buildShore(hf) {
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
