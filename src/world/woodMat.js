import * as THREE from 'three';
import { paintU, PAINT_GLSL, PAINT_LIGHT, matte, matteShader } from './painterly.js';
import { woodTexture } from './gouache.js';

// 风化手绘木料：木纹、裂纹、钉眼与近水处的潮湿苔色
export function woodify(mesh, { along = 'x', water = -100, nails = null, aged = 0 } = {}) {
  const m = matte(new THREE.MeshStandardMaterial({ vertexColors: true, side: mesh.material.side }));
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, paintU, { uWood: { value: woodTexture() }, uWaterY: { value: water }, uNail: { value: new THREE.Vector4(...(nails || [0, 0, 0, 0])) } });
    sh.vertexShader = 'varying vec3 vWd; varying vec3 vWdN;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWd = position; vWdN = normal;');
    sh.fragmentShader = 'uniform sampler2D uWood; uniform float uWaterY; uniform vec4 uNail; varying vec3 vWd; varying vec3 vWdN;\n' + PAINT_GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        {
          vec3 P = vWd; vec3 N = abs(normalize(vWdN));
          vec2 uv = ${along === 'x' ? 'vec2(P.x, P.z + P.y)' : along === 'z' ? 'vec2(P.z, P.x + P.y)' : 'vec2(P.y, P.x + P.z)'};
          vec2 wuv = uv * vec2(.6, 1.6);
          float gr = texture2D(uWood, wuv).r;
          float relief = gr - texture2D(uWood, wuv + vec2(.002, .006)).r;
          vec3 c = diffuseColor.rgb;
          c *= (.7 + .5 * smoothstep(.3, .9, gr)) * (1. + clamp(relief * 1.5, -.2, .2));
          float weather = pNoise(P * 2.5);
          c = mix(c, c * vec3(.9, .92, .95), smoothstep(.5, .8, weather) * .4);
          ${aged ? `
          float board = uNail.w > 0. ? floor(((${along === 'x' ? 'P.z' : 'P.x'}) - uNail.x) / uNail.w) : floor(P.x * 3. + P.z * 3.);
          float bh = fract(sin(board * 12.9898) * 43758.5453);
          float gr2 = texture2D(uWood, wuv * vec2(1.3, 1.) + bh * 7.).r;
          c *= .95 + .1 * bh;
          c *= .93 + .14 * gr2;
          float lum = dot(c, vec3(.299, .587, .114));
          float worn = smoothstep(.4, .8, pNoise(P * 1.6 + 2.));
          c = mix(c, vec3(lum) * vec3(1.25, 1.0, .78), worn * .25);
          float crack = 1. - smoothstep(0., .01, abs(fract(uv.y * 9. + pNoise(P * 3.) * .6 + bh) - .5));
          c *= 1. - crack * step(.65, pNoise(vec3(uv.x * 2., bh * 9., 1.))) * .22;
          float stain = smoothstep(.6, .85, pNoise(P * 4. + 3.));
          c *= 1. - stain * .1;
          float mossW = smoothstep(.65, .82, pNoise(P * 6. + 8.)) * (1. - smoothstep(.5, .9, N.y));
          c = mix(c, vec3(.12, .18, .06), mossW * .35);
          ` : ''}
          c *= mix(.82, 1.05, smoothstep(.3, .9, N.y));
          if (uNail.w > 0. && N.y > .7) {
            vec2 q = ${along === 'x' ? 'vec2(P.z, P.x)' : 'vec2(P.x, P.z)'};
            float k = fract((q.x - uNail.x) / uNail.w);
            float dn = min(abs(q.y - uNail.y), abs(q.y - uNail.z));
            float nail = 1. - smoothstep(.012, .018, length(vec2((k - .5) * uNail.w, dn)));
            c = mix(c, vec3(.08, .07, .07), nail * .85);
          }
          float damp = 1. - smoothstep(uWaterY, uWaterY + .35, P.y + (weather - .5) * .15);
          c = mix(c, c * vec3(.5, .62, .42), damp * .8);
          ${aged ? 'float soak = 1. - smoothstep(uWaterY - .02, uWaterY + .18, P.y + (pNoise(P * 12.) - .5) * .08); c = mix(c, c * vec3(.45, .5, .42), soak * .85);' : ''}
          diffuseColor.rgb = c;
        }`)
      
      .replace('#include <opaque_fragment>', PAINT_LIGHT + '\noutgoingLight *= mix(vec3(.94, .95, 1.08), vec3(1.04, 1.01, .95), smoothstep(.3, 1., dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .02)));\n#include <opaque_fragment>');
    matteShader(sh);
  };
  m.customProgramCacheKey = () => 'wood-v14-' + along + (aged ? '-aged' : '');
  mesh.material = m;
  return mesh;
}
