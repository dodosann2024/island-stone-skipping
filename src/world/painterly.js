import * as THREE from 'three';

// 手绘海岸调色：提亮暗部、压低贴图噪点、统一暖色调，并在阴影里补一层天光
export const paintU = {
  uPaintFill: { value: new THREE.Color(0.05, 0.07, 0.09) },
  uPaintWarm: { value: new THREE.Color(1, 0.95, 0.86) },
  uLakeLook: { value: 0 },
};

export const PAINT_GLSL = /* glsl */`
uniform vec3 uPaintFill, uPaintWarm;
float pHash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float pNoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(pHash(i), pHash(i+vec3(1,0,0)), f.x), mix(pHash(i+vec3(0,1,0)), pHash(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(pHash(i+vec3(0,0,1)), pHash(i+vec3(1,0,1)), f.x), mix(pHash(i+vec3(0,1,1)), pHash(i+vec3(1,1,1)), f.x), f.y), f.z); }
vec3 paintGrade(vec3 c, vec3 tint, float tintK, float lift, float sat){
  float l = dot(c, vec3(.299, .587, .114));
  vec3 g = mix(vec3(l), c, sat);
  g = max(g, 0.);
  // 抬升暗部并压缩对比
  float nl = lift + (1. - lift) * pow(clamp(l, 0., 1.), .9);
  g *= nl / max(l, .004);
  g = mix(g, tint * nl / max(dot(tint, vec3(.299,.587,.114)), .01), tintK);
  return min(g, vec3(1.2));
}
`

// 哑光水粉：去掉塑料高光，暗部偏冷紫、亮部偏暖
export const MATTE_GLSL = /* glsl */`
#include <lights_fragment_end>
reflectedLight.directSpecular *= .04;
reflectedLight.indirectSpecular *= .04;
`;
export const GOUACHE_GLSL = /* glsl */`
{
  float gl0 = dot(outgoingLight, vec3(.299, .587, .114));
  float ga0 = max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
  float gk = gl0 / ga0;
  float lkLook = uLakeLook;
  // 岛上：保留冷暖分离，但抬高暗部，保持通透治愈
  float gLitA = smoothstep(.22, .92, gk);
  float gBandA = .42 * smoothstep(.16, .42, gk) + .58 * smoothstep(.54, .86, gk);
  float gNewA = mix(gk, mix(.34, max(gk, .95), gBandA), .22 * smoothstep(.06, .26, gk));
  vec3 outA = outgoingLight * clamp(gNewA / max(gk, .05), .82, 1.26);
  outA *= mix(vec3(.86, .90, 1.12), vec3(1.06, 1.02, .92), gLitA);
  float gRim = pow(1. - clamp(abs(dot(normalize(normal), normalize(geometryViewDir))), 0., 1.), 2.8);
  outA += diffuseColor.rgb * mix(vec3(.05, .07, .11), vec3(.12, .10, .07), gLitA) * gRim * (.45 + .55 * gLitA);
  // 大湖：恢复 v29 的柔和分段明暗
  float gLitB = smoothstep(.25, .95, gk);
  float gBandB = .45 * smoothstep(.2, .42, gk) + .55 * smoothstep(.55, .85, gk);
  float gNewB = mix(gk, mix(.35, max(gk, .9), gBandB), .2 * smoothstep(.1, .3, gk));
  vec3 outB = outgoingLight * clamp(gNewB / max(gk, .05), .8, 1.25);
  outB *= mix(vec3(.9, .92, 1.12), vec3(1.05, 1.01, .93), gLitB);
  outgoingLight = mix(outA, outB, lkLook);
}
`;
export function matte(m) {
  m.roughness = 1; m.metalness = 0; m.envMapIntensity = 0.15;
  return m;
}
export function matteShader(sh) {
  sh.fragmentShader = 'uniform float uLakeLook;\n' + sh.fragmentShader.replace('#include <lights_fragment_end>', MATTE_GLSL);
}

export const PAINT_LIGHT = /* glsl */`
{
  float pl = dot(outgoingLight, vec3(.299, .587, .114));
  float al = max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
  float shade = 1. - smoothstep(.15, .9, pl / al);
  outgoingLight += diffuseColor.rgb * uPaintFill * (.35 + shade);
}
`

const PRESETS = {
  wood: { tint: 0xb88a62, tintK: 0.22, lift: 0.045, sat: 1.0, blur: 0.7 },
  drift: { tint: 0xb48c66, tintK: 0.25, lift: 0.04, sat: 1.0, blur: 0.6 },
  stone: { tint: 0xcbb89a, tintK: 0.22, lift: 0.045, sat: 1.0, blur: 0.6 },
  palm: { tint: 0xbca676, tintK: 0.18, lift: 0.025, sat: 0.72, blur: 0.55 },
  chair: { tint: 0xe0c8a8, tintK: 0.14, lift: 0.04, sat: 0.9, blur: 0.5 },
  soft: { tint: 0xd8c0a0, tintK: 0.15, lift: 0.05, sat: 0.95, blur: 0.8 },
};

export function paintShader(sh, kind) {
  const P = PRESETS[kind] || PRESETS.soft;
  Object.assign(sh.uniforms, paintU, {
    uTint: { value: new THREE.Color(P.tint) },
    uGrade: { value: new THREE.Vector4(P.tintK, P.lift, P.sat, P.blur) },
  });
  sh.vertexShader = 'varying vec3 vPaintW; varying vec3 vPaintL; varying float vPaintSeed;\n' + sh.vertexShader.replace('#include <project_vertex>', `
    #include <project_vertex>
    vPaintL = position;
    vPaintW = (modelMatrix * vec4(transformed, 1.)).xyz;
    vPaintSeed = fract(sin(dot(floor(modelMatrix[3].xz * 2. + .5), vec2(127.1, 311.7))) * 43758.5453);`);
  sh.fragmentShader = 'varying vec3 vPaintW; varying vec3 vPaintL; varying float vPaintSeed; uniform vec3 uTint; uniform vec4 uGrade;\n' + PAINT_GLSL + sh.fragmentShader
    .replace('#include <map_fragment>', `
      #ifdef USE_MAP
        vec4 sampledDiffuseColor = texture2D(map, vMapUv, uGrade.w);
        diffuseColor *= sampledDiffuseColor;
      #endif
      {
        vec3 c = paintGrade(diffuseColor.rgb, uTint, uGrade.x, uGrade.y, uGrade.z);
        float br = pNoise(vPaintW * vec3(3., 5., 3.)) * .6 + pNoise(vPaintW * 11.) * .4;
        c *= .93 + .14 * br;
        c *= mix(vec3(1.), uPaintWarm, .35);
        ${kind === 'wood' ? 'float grey = 1. - smoothstep(.02, .12, c.r - c.b); c = mix(c, c * vec3(1.12, 1.02, .86), grey * .8);' : ''}
        ${kind === 'palm' ? `float isFrond = smoothstep(.02, .12, diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * smoothstep(2.8, 4.4, vPaintL.y);
          float tipK = smoothstep(.6, 2.2, length(vPaintL.xz - vec2(.45, .39)));
          vec3 olive = mix(vec3(.38, .48, .22), vec3(.56, .58, .28), vPaintSeed * .7 + tipK * .3);
          c = mix(c, mix(c * vec3(.95, .86, .74), olive, .38), isFrond);
          c *= mix(1., .76 + .32 * tipK, isFrond);
          c *= mix(1., .92 + .18 * vPaintSeed, isFrond);` : ''}
        diffuseColor.rgb = c;
      }
    `)
    .replace('#include <opaque_fragment>', (kind === 'palm' ? `{
      float isF = smoothstep(.02, .12, diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * smoothstep(2.8, 4.4, vPaintL.y);
      float tip = smoothstep(.5, 2.1, length(vPaintL.xz - vec2(.45, .39)));
      float back = pow(clamp(1. - abs(dot(normalize(normal), normalize(geometryViewDir))), 0., 1.), 1.6);
      outgoingLight += diffuseColor.rgb * vec3(1.18, 1.12, .52) * (.16 + .28 * back) * (.45 + .55 * tip) * isF;
    }\n` : '') + PAINT_LIGHT + GOUACHE_GLSL + '\n#include <opaque_fragment>');
  matteShader(sh);
}

export function paintMaterial(m, kind) {
  if (!m.isMeshStandardMaterial || m.userData.painted) return m;
  m.userData.painted = kind;
  m.roughnessMap = null;
  matte(m);
  if (m.normalScale) m.normalScale.set(0.3, 0.3);
  if (m.aoMap) m.aoMapIntensity = 0.5;
  m.onBeforeCompile = (sh) => paintShader(sh, kind);
  m.customProgramCacheKey = () => 'paint-v15-' + kind;
  m.needsUpdate = true;
  return m;
}

export function paintObject(root, kind) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) paintMaterial(m, kind);
  });
  return root;
}
