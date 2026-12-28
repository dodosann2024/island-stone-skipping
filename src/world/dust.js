import * as THREE from 'three';
import { glowTexture } from './island.js';

// 沙滩上跑步、落地时扬起的细沙
const MAX = 48;

export function createDust(island) {
  const pos = new Float32Array(MAX * 3).fill(-100);
  const size = new Float32Array(MAX), alpha = new Float32Array(MAX);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: glowTexture() }, uColor: { value: new THREE.Color(0xe8cfa4) }, uScale: { value: 600 } },
    vertexShader: `attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uScale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 uColor; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 3;
  pts.name = 'sandDust';
  pts.onBeforeRender = (r, s, cam) => { mat.uniforms.uScale.value = r.domElement.height * 0.5 * cam.projectionMatrix.elements[5]; };
  island.group.add(pts);
  const P = Array.from({ length: MAX }, () => ({ age: 9, life: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0.1 }));
  let next = 0;

  function puff(x, z, dx, dz, n = 3, strength = 1, anywhere = false) {
    if (!anywhere && !island.isSand(x, z)) return;
    const y = island.terrain.at(x, z);
    for (let i = 0; i < n; i++) {
      const p = P[next]; next = (next + 1) % MAX;
      const a = Math.random() * Math.PI * 2, r = 0.15 + Math.random() * 0.2;
      p.age = 0; p.life = 0.55 + Math.random() * 0.35;
      p.x = x + (Math.random() - 0.5) * 0.06; p.y = y + 0.05; p.z = z + (Math.random() - 0.5) * 0.06;
      p.vx = (dx * 0.35 + Math.cos(a) * r) * strength;
      p.vz = (dz * 0.35 + Math.sin(a) * r) * strength;
      p.vy = (0.18 + Math.random() * 0.22) * strength;
      p.s = (0.12 + Math.random() * 0.07) * (0.8 + strength * 0.3);
    }
  }
  function burst(x, z) {
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; puff(x + Math.cos(a) * 0.08, z + Math.sin(a) * 0.08, Math.cos(a), Math.sin(a), 1, 1.2); }
  }
  function update(dt) {
    for (let i = 0; i < MAX; i++) {
      const p = P[i];
      if (p.age >= p.life) { alpha[i] = 0; size[i] = 0; continue; }
      p.age += dt;
      const u = Math.min(1, p.age / p.life), drag = Math.exp(-dt * 3.5);
      p.vx *= drag; p.vz *= drag; p.vy *= Math.exp(-dt * 2.5);
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      size[i] = p.s * (0.7 + u * 1.5);
      alpha[i] = 0.7 * Math.min(1, u * 8) * (1 - u) * (1 - u * 0.5);
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aSize.needsUpdate = true;
    geo.attributes.aAlpha.needsUpdate = true;
  }
  function clear() { for (const p of P) p.age = 9; update(0); }
  function setTime(k) { mat.uniforms.uColor.value.set(k === 'dusk' ? 0xc08a68 : 0xe6cda2); }
  return { pts, puff, burst, update, clear, setTime };
}
