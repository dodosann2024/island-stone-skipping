import * as THREE from 'three';
import { fbm2, noise2, ss, lerp } from './expansionLayout.js';

// 北方远处的雪峰山脉，带大气透视
export function createMountains(parent, U) {
  const group = new THREE.Group(); group.name = 'mountains'; parent.add(group);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U }, fog: false, side: THREE.DoubleSide,
    vertexShader: `attribute float aH; attribute float aL; varying float vH; varying float vL; varying vec3 vN; varying vec3 vW;
      void main(){ vH = aH; vL = aL; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uHaze, uLand, uLit, uSun; uniform float uDusk; varying float vH; varying float vL; varying vec3 vN; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec3 N = normalize(vN);
        vec3 L = normalize(vec3(uSun.x, max(uSun.y, .35), uSun.z));
        float lit = smoothstep(-.2, .6, dot(N, L));
        float nz = n(vW.xz * .08 + vW.y * .05) * .6 + n(vW.xy * .2) * .4;
        vec3 rock = mix(vec3(.08, .12, .22) * mix(1., .7, uDusk), vec3(.18, .26, .44) + uLit * .05, lit);
        rock *= .85 + .3 * nz;
        rock = mix(rock, vec3(.1, .18, .14) * mix(1., .5, uDusk), (1. - smoothstep(.1, .4, vH)) * .6);
        float snow = smoothstep(.6, .68, vH + (nz - .5) * .3 + N.y * .06);
        vec3 snowC = mix(vec3(.32, .4, .6), mix(vec3(.85), uLit, .3), lit);
        vec3 c = mix(rock, snowC, snow);
        float haze = clamp(.18 + vL * .2 + (1. - smoothstep(0., .35, vH)) * .5, 0., .85);
        c = mix(c, mix(uHaze, vec3(.45, .62, .85), .35 * (1. - uDusk)), haze);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const layer = (az0, az1, R, H, seed, depth, L) => {
    const NA = 180, ND = 16, pos = [], hh = [], ll = [], idx = [];
    const peaks = [];
    for (let i = 0; i < 9; i++) peaks.push([az0 + (az1 - az0) * ((i + 0.5 + (noise2(i, seed) - 0.5) * 0.6) / 9), 0.55 + noise2(i * 3.1, seed + 4) * 0.6, 0.08 + noise2(i, seed + 9) * 0.08]);
    for (let j = 0; j <= ND; j++) for (let i = 0; i <= NA; i++) {
      const t = i / NA, az = lerp(az0, az1, t), d = j / ND;
      const env = Math.pow(Math.sin(t * Math.PI), 0.6);
      let pk = 0;
      for (const [pa, ph, pw] of peaks) pk = Math.max(pk, ph * Math.max(0, 1 - Math.abs(az - pa) / (pw * 1.6)));
      const ridge = 0.35 + 0.3 * fbm2(az * 6 + seed, seed, 3);
      const prof = Math.max(pk, ridge * 0.8);
      const cross = Math.sin(d * Math.PI);
      const rough = (fbm2(az * 30 + seed, d * 4, 3) - 0.5) * 0.3 + (Math.abs(noise2(az * 60 + seed, d * 6) - 0.5)) * -0.12;
      const y = Math.max(0, H * env * (prof + rough) * Math.pow(cross, 0.8));
      const r = R + (d - 0.5) * depth;
      pos.push(Math.sin(az) * r, y - 2, Math.cos(az) * r);
      hh.push(y / H); ll.push(L);
      if (i < NA && j < ND) { const k = j * (NA + 1) + i; idx.push(k, k + NA + 1, k + 1, k + 1, k + NA + 1, k + NA + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aH', new THREE.Float32BufferAttribute(hh, 1));
    g.setAttribute('aL', new THREE.Float32BufferAttribute(ll, 1));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = -9;
    group.add(m);
  };
  // 北（π）到西北
  layer(Math.PI - 0.5, Math.PI + 1.3, 230, 70, 3, 70, 0.5);
  layer(Math.PI - 0.6, Math.PI + 1.2, 190, 36, 8, 50, 0.1);
  return group;
}
