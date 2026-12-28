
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
// 细胞噪声：x 最近距离，y 胞壁距离
vec2 sCell(vec2 p, float t){
  vec2 i = floor(p), f = fract(p);
  float d1 = 8., d2 = 8.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    vec2 h = vec2(sHash(i + o), sHash(i + o + 17.3));
    h = .5 + .4 * sin(t + 6.2831 * h);
    float d = length(o + h - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return vec2(d1, d2 - d1);
}
// 泡沫蕾丝：域扭曲的多层细胞网
float lace(vec2 p, float t){
  vec2 w = vec2(sNoise(p * 1.4 + t * .15), sNoise(p * 1.4 - t * .12 + 4.)) - .5;
  vec2 q = p + w * .45;
  vec2 c1 = sCell(q * 4.2, t * .5);
  vec2 c2 = sCell(q * 9.5 + 3.1, t * .7);
  float a = 1. - smoothstep(.0, .16, c1.y);
  float b = 1. - smoothstep(.0, .2, c2.y);
  float fine = sNoise(q * 28. + t * .3);
  float web = max(a * .9, b * .55 * (.4 + .6 * a + .3));
  return clamp(web * (.7 + .5 * fine), 0., 1.);
}
// 按密度消散的泡沫：density 越高越密实
float foamWeb(vec2 p, float t, float density){
  vec2 w = vec2(sNoise(p * 1.7 + t * .1), sNoise(p * 1.7 - t * .1 + 7.)) - .5;
  vec2 w2 = vec2(sNoise(p * 5.3 + 3.), sNoise(p * 5.3 + 11.)) - .5;
  vec2 q = p + w * .7 + w2 * .12;
  vec2 c1 = sCell(q * 6.5, t * .35);
  vec2 c2 = sCell(q * 14. + 5.2, t * .5);
  float patchy = sNoise(q * 2.4 + 1.3);
  float d = density * (.65 + .7 * patchy);
  float th = .02 + d * .4;
  float a = 1. - smoothstep(th * .3, th, c1.y);
  float b = (1. - smoothstep(th * .3, th, c2.y)) * .6;
  float bub = sNoise(q * 40.);
  float froth = sNoise(q * 18. + 2.) * .6 + bub * .4;
  float solid = smoothstep(.55, .95, d) * smoothstep(.2, .55, froth + (d - .8) * .6);
  return clamp(max(max(a, b * smoothstep(.1, .4, d)), solid) * (.7 + .4 * bub) * smoothstep(.02, .15, d), 0., 1.);
}
// 焦散：两层交错的细胞光网
float caustic(vec2 p, float t){
  vec2 w = vec2(sNoise(p * 1.3 + t * .25), sNoise(p * 1.3 - t * .2 + 5.)) - .5;
  vec2 w2 = vec2(sNoise(p * 3.7 - t * .3), sNoise(p * 3.7 + t * .3 + 2.)) - .5;
  vec2 q = p + w * .8 + w2 * .18;
  float a = sCell(q * 2.6 + vec2(t * .12, t * .05), t * .9).y;
  float b = sCell(mat2(.6, .8, -.8, .6) * q * 3.7 - vec2(t * .1, -t * .08), t * 1.1).y;
  float ca = exp(-a * 16.), cb = exp(-b * 14.);
  float vary = .45 + .9 * sNoise(p * .9 + t * .1);
  return clamp((ca * .7 + cb * .35 + ca * cb * 1.2) * vary, 0., 1.4);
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

export function buildShore(hf, { N = 512, R = shoreU.uShoreR.value, upload = true } = {}) {
  if (!shoreU.uGroundAO.value) buildGroundAO([]);
  const step = 2 * R / N;
  const mask = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = -R + (i + 0.5) * step, z = -R + (j + 0.5) * step;
    mask[j * N + i] = hf.at(x, z) > 0 ? 1 : 0;
  }
  const out = distField(mask, N, step, 1), inn = distField(mask, N, step, 0);
  const sd = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) sd[k] = mask[k] ? -inn[k] : out[k];
  const sm = blur(sd, N, Math.max(1, Math.round(3 * (56 / 512) / step)), 3);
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
  if (upload) { shoreU.uShoreMap.value = tex; shoreU.uShoreR.value = R; }
  const at = (x, z) => {
    const i = THREE.MathUtils.clamp(Math.floor((x + R) / step), 0, N - 1), j = THREE.MathUtils.clamp(Math.floor((z + R) / step), 0, N - 1);
    return sm[j * N + i];
  };
  return { at, depthOf };
}
