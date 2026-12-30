import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { paintU } from './painterly.js';

// 纸纹与冷暖统一的手绘调色
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uDusk: { value: 0 }, uLakeLook: paintU.uLakeLook },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uDusk; uniform float uLakeLook; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    void main(){
      vec3 c0 = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c0, vec3(.299, .587, .114));
      vec2 px = vUv * uRes;
      vec2 d = vUv - .5;
      // 岛上调色
      vec3 shMul = mix(vec3(.93, .96, 1.07), vec3(.95, .90, 1.08), uDusk);
      vec3 shAdd = mix(vec3(.012, .014, .026), vec3(.022, .012, .028), uDusk);
      vec3 hiMul = mix(vec3(1.04, 1.01, .95), vec3(1.06, .99, .92), uDusk);
      vec3 cA = mix(c0, c0 * shMul + shAdd, 1. - smoothstep(.08, .48, l));
      cA *= mix(vec3(1.), hiMul, smoothstep(.48, .94, l));
      float l2 = dot(cA, vec3(.299, .587, .114));
      cA = mix(vec3(l2), cA, 1.05);
      float gA = (h(floor(px)) - .5) * .45 + (n(px * .32) - .5) * .75;
      cA += gA * .024;
      cA *= 1. - smoothstep(.38, .88, length(d)) * .11;
      // 大湖区域恢复 v29 原色调与纸纹
      vec3 cB = mix(c0, c0 * vec3(.96, .98, 1.05) + vec3(.012, .012, .022), 1. - smoothstep(.1, .5, l));
      cB *= mix(vec3(1.), vec3(1.03, 1.01, .96), smoothstep(.5, .95, l));
      float gB = (h(floor(px)) - .5) * .6 + (n(px * .35) - .5) * .8;
      cB += gB * .035;
      cB *= 1. - smoothstep(.35, .85, length(d)) * .12;
      gl_FragColor = vec4(mix(cA, cB, uLakeLook), 1.);
    }`,
};

// 柔和的日光泛光：多重采样渲染目标保持边缘锐利
export function createPost(renderer, scene, camera) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1024);
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: isMobile ? 2 : 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(innerWidth, innerHeight);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.16, 0.6, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GradeShader);
  grade.uniforms.uLakeLook = paintU.uLakeLook;
  grade.uniforms.uRes.value.copy(size);
  composer.addPass(grade);
  return {
    composer, bloom,
    render() { composer.render(); },
    resize(w, h) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); renderer.getDrawingBufferSize(grade.uniforms.uRes.value); },
    setTime(k) {
      bloom.strength = k === 'dusk' ? 0.22 : 0.15;
      bloom.threshold = k === 'dusk' ? 0.85 : 0.9;
      grade.uniforms.uDusk.value = k === 'dusk' ? 1 : 0;
    },
  };
}
