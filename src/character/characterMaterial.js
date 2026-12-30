import * as THREE from 'three';
import { brushTexture } from '../world/gouache.js';

// 角色涉水湿润线：x = 世界空间湿润高度，y = 湿润强度 (0..1)
export const charWetU = { value: new THREE.Vector2(-10, 0) };

// 角色哑光水粉材质：顶点色 + 柔和包裹光 + 冷紫暗部 + 细微笔触
export function gouacheCharacter(src, { face = null, key = 'body' } = {}) {
  const m = new THREE.MeshLambertMaterial({ name: src.name, vertexColors: true, side: THREE.DoubleSide });
  const brush = brushTexture();
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uBrush = { value: brush };
    if (face) sh.uniforms.uFace = face;
    sh.vertexShader = 'varying vec3 vBind; varying vec3 vBindN;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = position; vBindN = normal;');
    sh.fragmentShader = 'uniform sampler2D uBrush; varying vec3 vBind; varying vec3 vBindN;\n' + (face ? 'uniform sampler2D uFace;\n' : '') + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 bw = abs(normalize(vBindN)); bw /= (bw.x + bw.y + bw.z + 1e-4);
        float br = texture2D(uBrush, vBind.zy * 5.0).r * bw.x + texture2D(uBrush, vBind.xz * 5.0).r * bw.y + texture2D(uBrush, vBind.xy * 5.0).r * bw.z;
        diffuseColor.rgb *= 0.93 + br * 0.14;
        ${face ? `
        vec2 fuv = vec2((vBind.x + 0.1) / 0.2, (1.405 - vBind.y) / 0.2);
        if (fuv.x > 0.0 && fuv.x < 1.0 && fuv.y > 0.0 && fuv.y < 1.0) {
          vec4 fc = texture2D(uFace, fuv);
          float fk = fc.a * smoothstep(0.03, 0.06, vBind.z);
          diffuseColor.rgb = mix(diffuseColor.rgb, fc.rgb, fk);
        }` : ''}`)
      .replace('#include <lights_lambert_pars_fragment>', THREE.ShaderChunk.lights_lambert_pars_fragment.replace(
        'vec3 irradiance = dotNL * directLight.color;',
        'float wrapL = saturate(dot(geometryNormal, directLight.direction) * 0.62 + 0.38);\n vec3 irradiance = smoothstep(0.0, 1.0, wrapL) * directLight.color * 0.92;'))
      .replace('#include <opaque_fragment>', `
        float lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
        float alb = max(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)), 0.02);
        float shade = 1.0 - smoothstep(0.25, 0.9, lum / alb);
        outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.92, 0.9, 1.12), shade * 0.6);
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * 0.55, 0.12);
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'boy-gouache-v19-' + key;
  return m;
}

export function leatherMaterial(src) {
  return new THREE.MeshLambertMaterial({ name: src.name, map: src.map, color: src.color, side: src.side });
}

// Tripo 旷野之息风格主角：保留手绘固有色，哑光、无塑料高光
export function painterlyCharacter(src) {
  const m = new THREE.MeshStandardMaterial({
    name: src.name,
    map: src.map,
    normalMap: src.normalMap,
    roughness: 0.93,
    metalness: 0.0,
    envMapIntensity: 0.3,
    side: THREE.FrontSide,
  });
  if (m.map) { m.map.colorSpace = THREE.SRGBColorSpace; m.map.anisotropy = 8; }
  if (m.normalMap) { m.normalMap.anisotropy = 4; m.normalScale.set(0.6, 0.6); }
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCharWet = charWetU;
    sh.vertexShader = 'varying vec3 vCharW;\n' + sh.vertexShader.replace(
      '#include <worldpos_vertex>',
      '#include <worldpos_vertex>\nvCharW = (modelMatrix * vec4(transformed, 1.0)).xyz;'
    );
    sh.fragmentShader = 'uniform vec2 uCharWet; varying vec3 vCharW;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float _wetM = 0.0;
        if (uCharWet.y > 0.005) {
          float menis = sin(vCharW.x * 16.0 + vCharW.z * 14.0) * 0.025;
          _wetM = smoothstep(uCharWet.x + 0.07, uCharWet.x - 0.06, vCharW.y + menis) * uCharWet.y;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.54, 0.57, 0.62), _wetM * 0.82);
        }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.34, _wetM * 0.85);`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      {
        float lum = dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3(0.299, 0.587, 0.114));
        float alb = max(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)), 0.02);
        float shade = 1.0 - smoothstep(0.2, 0.85, lum / alb);
        reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, reflectedLight.directDiffuse * vec3(0.93, 0.91, 1.1), shade * 0.45);
      }`);
  };
  m.customProgramCacheKey = () => 'botw-hero-painterly-v32-wet';
  return m;
}
