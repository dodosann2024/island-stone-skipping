import * as THREE from 'three';

// 石子落水激起的波纹：由水面着色器直接扰动法线，与海浪共用反射、折射和闪光。
export const RIPPLE_MAX = 12;
export const DROP_MAX = 16;
export const rippleU = {
  uRipN: { value: 0 },
  uRipT: { value: 0 },
  uRipA: { value: Array.from({ length: RIPPLE_MAX }, () => new THREE.Vector4(0, 0, -100, 0)) },
  uRipB: { value: Array.from({ length: RIPPLE_MAX }, () => new THREE.Vector4(1, 0, 0, 0)) },
  uRipBox: { value: new THREE.Vector4(0, 0, 0, 0) },
  uDropN: { value: 0 },
  uDropA: { value: Array.from({ length: DROP_MAX }, () => new THREE.Vector4(0, 0, -100, 0)) },
};

export const swellSrc = { glsl: '' };

export const RIPPLE_GLSL = /* glsl */`
uniform int uRipN, uDropN; uniform float uRipT; uniform vec4 uRipA[${RIPPLE_MAX}], uRipB[${RIPPLE_MAX}], uDropA[${DROP_MAX}]; uniform vec4 uRipBox;
// 柔和、斑驳的充气白沫
float ripFoam(vec2 p, float t, float d){
  vec2 q = p + (vec2(sNoise(p * 6. + t), sNoise(p * 6. - t + 4.)) - .5) * .08;
  float froth = sNoise(q * 22. + t * .8) * .5 + sNoise(q * 48. - t) * .3 + sNoise(q * 95.) * .2;
  float soft = smoothstep(.62 - d * .45, .95 - d * .3, froth) * d;
  float bub = smoothstep(.55, .8, sNoise(q * 70. + 3.)) * d * .25;
  return clamp(soft * .95 + bub, 0., .75);
}
// 返回 xy 斜率，z 高度，w 泡沫密度；fine 为波长缩放
vec4 ripplesK(vec2 p, float dist, float fine){
  vec4 acc = vec4(0.);
  if (uRipN + uDropN == 0 || p.x < uRipBox.x || p.y < uRipBox.y || p.x > uRipBox.z || p.y > uRipBox.w) return acc;
  float lod = 1. - smoothstep(12., 30., dist);
  float farK = smoothstep(4., 14., dist);
  for (int i = 0; i < ${RIPPLE_MAX}; i++) {
    if (i >= uRipN) break;
    vec4 A = uRipA[i]; vec4 B = uRipB[i];
    float t = uRipT - A.z;
    if (t <= 0. || t > 4.5) continue;
    float S = A.w;
    float sink = step(.5, B.z);
    vec2 f = B.xy, sd = vec2(-f.y, f.x);
    vec2 q = p - A.xy;
    float reach = (0.35 + 1.25 * t) * S + .6;
    if (dot(q, q) > reach * reach) continue;
    float along = dot(q, f), across = dot(q, sd);
    float drift = (1. - sink) * .28 * S * (1. - exp(-t * 2.5));
    float stretch = 1. + (1. - sink) * .45 * exp(-t * 1.1);
    vec2 e = vec2((along - drift) / stretch, across);
    float r = length(e);
    vec2 ed = e / max(r, 1e-4);
    vec2 wd = normalize(f * ed.x / stretch + sd * ed.y + 1e-5);
    float seed = B.w;
    // 平缓的不规则波前
    float wob = (sNoise(ed * 1.2 + seed + t * .12) - .5) * .12 + (sNoise(p * 1.8 + seed) - .5) * .03;
    float rr = max(r + wob * smoothstep(0., 1.2, t) * smoothstep(.1, .6, r), 0.);
    float dirK = mix(mix(.6, 1.15, smoothstep(-1., 1., ed.x)), 1., sink);
    float life = exp(-t * .55) * (1. - smoothstep(3., 4.5, t)) * smoothstep(0., .04, t);
    float h = 0., dh = 0.;
    // 色散波列：长波领先，短波跟随，波列随时间拉长
    for (int j = 0; j < 7; j++) {
      float fj = float(j);
      float k = (15. * fine * pow(1.24, fj)) / S;
      float om = sqrt(9.8 * k * .6);
      float cg = .5 * om / k * 1.45;
      float front = cg * t + .04 * S;
      float width = (.12 + .34 * t) * S * (1. + fj * .08);
      float x = (rr - front) / width;
      float env = exp(-x * x * (x > 0. ? .8 : .6));
      float ph = k * rr - om * t + seed + fj * 1.7 + (sNoise(ed * 1.1 + seed + fj) - .5) * 1.2;
      float slope = (.25 - fj * .02) * exp(-t * (.1 + fj * .08));
      float amp = slope / k * env / sqrt(1. + rr * 1.1);
      amp *= mix(1., lod, fj / 6.);
      h += amp * sin(ph);
      dh += amp * k * cos(ph);
    }
    // 波列过后中心恢复平静，消除原点处的奇点
    float core = smoothstep(.04 * S, (.2 + .34 * t) * S, r);
    float modu = .45 + 1.05 * sNoise(ed * 1.4 + seed * 1.7 + rr * 1.6 - t * .25);
    modu *= .75 + .5 * sNoise(p * 2.2 + seed * 3.1 + t * .2);
    h *= modu * core; dh *= modu * core;
    // 落点处短暂的凹坑与回弹
    float cr = .1 * S + .05;
    float cav = exp(-r * r / (cr * cr)) * exp(-t * 7.);
    dh += (2. * r / (cr * cr)) * cav * .02 * S * cos(t * 14.);
    h -= cav * .015;
    float churn = exp(-r * r / (.1 * S + .05 * t)) * exp(-t * 5.);
    vec2 cq = p * 9. + seed + t * 2.;
    float c0 = sNoise(cq);
    vec2 cg2 = vec2(sNoise(cq + vec2(.2, 0.)) - c0, sNoise(cq + vec2(0., .2)) - c0) * 5.;
    float amp0 = dirK * life * mix(1., 1.5, farK);
    acc.xy += wd * dh * amp0 + cg2 * churn * .1 * S;
    acc.z += h * amp0;
    if (t < 1.0) {
      float c1 = mix(.16 * S + .22 * S * (1. - exp(-t * 5.)), 0., sink);
      float len = mix(.16, .0, sink) * S;
      float fa = clamp(along - c1, -len * .6, len);
      vec2 fq = vec2(along - c1 - fa, across);
      float rad = mix(.1, .16, sink) * S * (1. + .4 * farK) + t * .08;
      float fd = length(fq) / rad;
      float n1 = sNoise(p * 7. + seed), n2 = sNoise(p * 16. + seed * 2. + t);
      float dens = (1. - smoothstep(.0, 1.25, fd + (n1 - .5) * .9)) * exp(-t * 3.2) * smoothstep(0., .03, t) * (1. - smoothstep(.55, .9, t));
      dens *= .45 + .9 * n2;
      acc.w = max(acc.w, clamp(dens * (.8 + .2 * farK), 0., 1.));
    }
  }
  // 较大水滴回落激起的细小涟漪
  if (dist < 12.) for (int i = 0; i < ${DROP_MAX}; i++) {
    if (i >= uDropN) break;
    vec4 D = uDropA[i];
    float t = uRipT - D.z;
    if (t <= 0. || t > 1.1) continue;
    vec2 q = p - D.xy;
    float r2 = dot(q, q);
    float R = .03 + .2 * t;
    if (r2 > (R + .08) * (R + .08)) continue;
    float r = sqrt(r2);
    float x = (r - R) / (.025 + .03 * t);
    float env = exp(-x * x) * exp(-t * 4.) * smoothstep(0., .05, t) * (1. - smoothstep(6., 12., dist));
    float irr = .5 + sNoise(q / max(r, 1e-4) * 1.5 + D.xy);
    acc.xy += q / max(r, 1e-4) * cos((r - R) * 90. - t * 20.) * env * irr * .16 * D.w;
  }
  return acc;
}
vec4 ripples(vec2 p, float dist){ return ripplesK(p, dist, 1.); }
`;
