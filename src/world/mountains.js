import * as THREE from 'three';
import { fbm2, noise2, ss, lerp, rng } from './expansionLayout.js';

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
        vec3 V = normalize(cameraPosition - vW);
        if (dot(N, V) < 0.) N = -N;
        vec3 L = normalize(vec3(uSun.x, max(uSun.y, .35), uSun.z));
        float lit = smoothstep(-.15, .45, dot(N, L));
        vec2 q = vec2(atan(vW.x, vW.z) * 200., vW.y);
        float nz = n(q * .12) * .55 + n(q * .35 + 3.) * .3 + n(q * .9) * .15;
        float gully = n(vec2(q.x * .5, q.y * .08));
        vec3 rockD = vec3(.06, .08, .19), rockL = vec3(.22, .28, .46) + uLit * .04;
        vec3 rock = mix(rockD, rockL, lit) * (.82 + .36 * nz) * mix(1., .7, uDusk);
        rock = mix(rock, vec3(.06, .14, .14) * mix(1., .5, uDusk) * (.7 + .5 * lit), (1. - smoothstep(.15, .45, vH + (nz - .5) * .2)) * .7);
        float steep = 1. - clamp(N.y, 0., 1.);
        float snowLine = vH + (nz - .5) * .28 + (gully - .5) * .18 - steep * .22;
        float snow = smoothstep(.5, .55, snowLine);
        vec3 snowC = mix(vec3(.3, .38, .62), mix(vec3(.95, .93, .88), uLit, .35), lit);
        vec3 c = mix(rock, snowC, snow);
        vec3 hazeC = mix(uHaze, vec3(.4, .58, .85), .4 * (1. - uDusk));
        float haze = clamp(.1 + vL * .25 + (1. - smoothstep(0., .35, vH)) * .55, 0., .85);
        c = mix(c, hazeC, haze);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const ridged = (x, y, o = 4) => { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { const r = 1 - Math.abs(noise2(x, y) * 2 - 1); s += a * r * r; t += a; x = x * 2.07 + 5.3; y = y * 2.07 + 1.9; a *= 0.5; } return s / t; };
  const layer = (az0, az1, R, H, seed, depth, L, nPeaks) => {
    const NA = 420, ND = 40, pos = [], hh = [], ll = [], idx = [];
    const Rn = rng(seed * 31);
    const peaks = [];
    for (let i = 0; i < nPeaks; i++) peaks.push([az0 + (az1 - az0) * ((i + 0.2 + Rn() * 0.6) / nPeaks), 0.6 + Rn() * 0.45, 0.12 + Rn() * 0.1, 0.4 + Rn() * 0.2, (Rn() - 0.5) * 0.6]);
    for (let j = 0; j <= ND; j++) for (let i = 0; i <= NA; i++) {
      const t = i / NA, az = lerp(az0, az1, t), d = j / ND;
      const env = Math.pow(Math.sin(t * Math.PI), 0.5);
      const X = az * R, Z = d * depth;
      let pk = 0;
      for (const [pa, ph, pw, pd, sk] of peaks) {
        let da = (az - pa) / pw;
        da *= da > 0 ? 1 + sk : 1 - sk;
        const dd = (d - pd) * 2.2;
        const dist = Math.hypot(da, dd);
        const ang = Math.atan2(dd, da);
        // 放射状山脊
        const spur = 0.82 + 0.25 * Math.pow(Math.abs(Math.sin(ang * 3 + pa * 10)), 2);
        pk = Math.max(pk, ph * Math.pow(Math.max(0, 1 - dist / (1.4 * spur)), 1.1));
      }
      const base = 0.22 + 0.18 * fbm2(X * 0.02 + seed, seed, 3);
      const cross = Math.sin(d * Math.PI);
      const rg = ridged(X * 0.03 + seed, Z * 0.03 + seed * 2, 4);
      let y = Math.max(pk, base * cross);
      y = y * (0.8 + 0.4 * rg) + (rg - 0.3) * 0.08 * cross;
      y = Math.max(0, H * env * y * ss(cross, 0, 0.35));
      const r = R + (d - 0.5) * depth;
      pos.push(Math.sin(az) * r, y - 2, Math.cos(az) * r);
      hh.push(y / H); ll.push(L);
      if (i < NA && j < ND) { const k = j * (NA + 1) + i; idx.push(k, k + NA + 1, k + 1, k + 1, k + NA + 1, k + NA + 2); }
    }
    let g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aH', new THREE.Float32BufferAttribute(hh, 1));
    g.setAttribute('aL', new THREE.Float32BufferAttribute(ll, 1));
    g.setIndex(idx);
    g = g.toNonIndexed();
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = -9;
    group.add(m);
  };
  layer(Math.PI - 0.9, Math.PI + 1.4, 270, 72, 3, 110, 0.7, 8);
  layer(Math.PI - 0.8, Math.PI + 1.3, 225, 52, 5, 90, 0.3, 8);
  layer(Math.PI - 0.9, Math.PI + 1.3, 185, 22, 8, 60, 0.05, 10);
  return group;
}
