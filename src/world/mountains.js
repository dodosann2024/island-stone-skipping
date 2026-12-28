import * as THREE from 'three';
import { fbm2, noise2, ss, lerp, rng } from './expansionLayout.js';

// 北方远处的雪峰山脉与雾蓝林丘
export function createMountains(parent, U) {
  const group = new THREE.Group(); group.name = 'mountains'; parent.add(group);
  const col = (h) => ({ value: new THREE.Color(h) });
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U, uSnow: col(0xf8f4e8), uRockL: col(0x5d719c), uRockD: col(0x4b5d86), uFootA: col(0x3b6982), uFootB: col(0x59879e) },
    fog: false, side: THREE.DoubleSide,
    vertexShader: `attribute float aH; attribute float aL; varying float vH; varying float vL; varying vec3 vN; varying vec3 vW;
      void main(){ vH = aH; vL = aL; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uHaze, uLand, uLit, uSun, uSnow, uRockL, uRockD, uFootA, uFootB; uniform float uDusk; varying float vH; varying float vL; varying vec3 vN; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec3 N = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        if (dot(N, V) < 0.) N = -N;
        // 固定的侧光，让山体左右分明
        vec3 L = normalize(vec3(-.75, .45, .5));
        vec2 q = vec2(atan(vW.x, vW.z) * 220., vW.y);
        float nz = n(q * .1) * .6 + n(q * .3 + 3.) * .4;
        float gully = n(vec2(q.x * .35 + q.y * .15, q.y * .06));
        float ndl = dot(N, L) + (nz - .5) * .25;
        float lit = smoothstep(.05, .18, ndl);
        vec3 c;
        if (vL > 1.5) {
          // 雾蓝林丘
          float trees = n(vec2(q.x * .5, q.y * .5)) * .6 + n(vec2(q.x * 1.4, q.y * 1.4)) * .4;
          c = mix(uFootA, uFootB, clamp(smoothstep(.0, .9, vH) * .5 + (vL - 2.) * .6 + (trees - .5) * .2, 0., 1.));
          c *= .9 + .15 * lit;
          c = mix(c, uFootB, (1. - smoothstep(.0, .35, vH)) * .5);
        } else {
          vec3 rock = mix(uRockD, uRockL, lit);
          float steep = 1. - clamp(N.y, 0., 1.);
          float snowLine = vH + (nz - .5) * .2 + (gully - .5) * .25 - steep * .15 + lit * .18 - .04;
          float snow = smoothstep(.48, .51, snowLine);
          vec3 snowC = mix(mix(uRockL, uSnow, .3), uSnow * 1.05, lit);
          c = mix(rock, snowC, snow);
          c = mix(c, uFootB, (1. - smoothstep(.15, .45, vH)) * .6);
          c = mix(c, mix(uHaze, uFootB, .5), vL * .15);
        }
        vec3 duskC = c * vec3(1.1, .7, .75) + uLit * .05;
        c = mix(c, duskC, uDusk * .8);
        c = mix(c, uHaze, (1. - smoothstep(0., 6., vW.y)) * .7);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const ridged = (x, y, o = 4) => { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { const r = 1 - Math.abs(noise2(x, y) * 2 - 1); s += a * r * r; t += a; x = x * 2.07 + 5.3; y = y * 2.07 + 1.9; a *= 0.5; } return s / t; };
  const layer = (az0, az1, R, H, seed, depth, L, nPeaks, foot = false) => {
    const NA = 480, ND = 36, pos = [], hh = [], ll = [], idx = [];
    const Rn = rng(seed * 31);
    const peaks = [];
    for (let i = 0; i < nPeaks; i++) peaks.push([az0 + (az1 - az0) * ((i + 0.2 + Rn() * 0.6) / nPeaks), 0.55 + Rn() * 0.5, 0.14 + Rn() * 0.12, 0.45 + Rn() * 0.15, (Rn() - 0.5) * 0.6]);
    for (let j = 0; j <= ND; j++) for (let i = 0; i <= NA; i++) {
      const t = i / NA, az = lerp(az0, az1, t), d = j / ND;
      const env = Math.pow(Math.sin(t * Math.PI), 0.5);
      const X = az * R, Z = d * depth;
      const cross = Math.sin(d * Math.PI);
      let y;
      if (foot) {
        const ridge = 0.35 + 0.75 * fbm2(X * 0.03 + seed, seed * 3, 3);
        const tree = Math.abs(Math.sin(X * 1.3 + noise2(X * 0.2, seed) * 6)) * 0.06;
        y = (ridge + tree) * Math.pow(cross, 0.7);
      } else {
        let pk = 0;
        for (const [pa, ph, pw, pd, sk] of peaks) {
          let da = (az - pa) / pw;
          da *= da > 0 ? 1 + sk : 1 - sk;
          const dd = (d - pd) * 2.2;
          const dist = Math.hypot(da, dd);
          const ang = Math.atan2(dd, da);
          const spur = 0.85 + 0.22 * Math.pow(Math.abs(Math.sin(ang * 2.5 + pa * 10)), 2);
          pk = Math.max(pk, ph * Math.pow(Math.max(0, 1 - dist / (1.4 * spur)), 1.05));
        }
        const base = 0.25 + 0.15 * fbm2(X * 0.02 + seed, seed, 3);
        const rg = ridged(X * 0.025 + seed, Z * 0.025 + seed * 2, 3);
        y = Math.max(pk, base * cross);
        y = y * (0.85 + 0.3 * rg);
      }
      y = Math.max(0, H * env * y * ss(cross, 0, 0.35));
      const r = R + (d - 0.5) * depth;
      pos.push(Math.sin(az) * r, y - 2, Math.cos(az) * r);
      hh.push(y / H); ll.push(L);
      if (i < NA && j < ND) { const k = j * (NA + 1) + i; idx.push(k, k + NA + 1, k + 1, k + 1, k + NA + 1, k + NA + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aH', new THREE.Float32BufferAttribute(hh, 1));
    g.setAttribute('aL', new THREE.Float32BufferAttribute(ll, 1));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = -9;
    group.add(m);
  };
  layer(Math.PI - 0.9, Math.PI + 1.4, 260, 110, 3, 110, 0.6, 7);
  layer(Math.PI - 0.8, Math.PI + 1.3, 220, 82, 5, 90, 0.2, 7);
  layer(Math.PI - 0.9, Math.PI + 1.3, 185, 26, 8, 50, 2.6, 0, true);
  layer(Math.PI - 0.95, Math.PI + 1.35, 160, 16, 12, 40, 2.0, 0, true);
  return group;
}
