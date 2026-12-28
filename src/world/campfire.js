import * as THREE from 'three';
import { Craft, halo } from './craft.js';

const NOISE = `
float fh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(fh(i), fh(i+vec2(1,0)), f.x), mix(fh(i+vec2(0,1)), fh(i+vec2(1,1)), f.x), f.y); }
float ff(vec2 p){ return fn(p)*.55 + fn(p*2.1+3.)*.3 + fn(p*4.3+7.)*.15; }
`;

// 面向镜头的粒子四边形
function quads(n, fill) {
  const g = new THREE.InstancedBufferGeometry();
  const base = new THREE.PlaneGeometry(1, 1);
  g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv);
  const a = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) a.set(fill(i), i * 4);
  g.setAttribute('aI', new THREE.InstancedBufferAttribute(a, 4));
  g.instanceCount = n;
  return g;
}

export function createCampfire() {
  const group = new THREE.Group(); group.name = 'campfireFx';
  let s = 31; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const U = { uT: { value: 0 }, uDusk: { value: 0 }, uBoost: { value: 0 }, uBurst: { value: 9 } };

  // 炭床与烧焦的柴
  const bedMat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uT, uDusk; varying vec3 vP; varying vec3 vN; ${NOISE}
      void main(){
        vec2 q = vP.xz * 22. + vP.y * 10.;
        float n = ff(q);
        float pulse = .65 + .35 * fn(vP.xz * 6. + uT * 1.3);
        float hot = smoothstep(.45, .7, n) * pulse;
        float r = 1. - smoothstep(.1, .36, length(vP.xz));
        vec3 c = mix(vec3(.06, .035, .03), vec3(1.6, .38, .06), hot * (.35 + .65 * r));
        c += vec3(1., .6, .2) * smoothstep(.65, .85, n) * r * .6;
        gl_FragColor = vec4(c * (.8 + .3 * max(vN.y, 0.)), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const coal = new Craft();
  for (let i = 0; i < 46; i++) {
    const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 0.3;
    coal.add(new THREE.IcosahedronGeometry(0.03 + rnd() * 0.025, 0), 0xffffff, Math.cos(a) * d, 0.15 + (0.3 - d) * 0.2 + rnd() * 0.02, Math.sin(a) * d, rnd() * 3, rnd() * 3, 0, 1.2, 0.7, 1);
  }
  const coals = coal.build(); coals.material = bedMat; coals.castShadow = false;
  group.add(coals);
  const logs = new Craft();
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + 0.3;
    const geo = new THREE.CylinderGeometry(0.03, 0.038, 0.32, 8);
    geo.translate(0, 0.16, 0);
    logs.add(geo, i % 2 ? 0x4a362a : 0x5a4030, Math.cos(a) * 0.26, 0.17, Math.sin(a) * 0.26, 0, -a + Math.PI, -1.15);
  }
  const logMesh = logs.build('drift');
  group.add(logMesh);

  // 多层火舌
  const flameMat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 aI; uniform float uT, uBoost; varying vec2 vUv; varying vec4 vI;
      void main(){
        vUv = uv; vI = aI;
        vec3 c = vec3(cos(aI.x) * aI.y, .15, sin(aI.x) * aI.y);
        vec4 mv = modelViewMatrix * vec4(c, 1.);
        float h = aI.z * (.88 + .12 * sin(uT * 7. + aI.x * 3.) + .06 * sin(uT * 13. + aI.w));
        h *= 1. + uBoost * .55;
        float w = aI.z * .42 * (1. + uBoost * .25);
        vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
        mv.xyz += vec3(position.x * w, 0., 0.) + up * (position.y + .5) * h;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform float uT, uDusk; varying vec2 vUv; varying vec4 vI; ${NOISE}
      void main(){
        float y = vUv.y, x = (vUv.x - .5) * 2.;
        float sd = vI.w;
        float n = ff(vec2(vUv.x * 2.5 + sd, y * 2.2 - uT * 2.6));
        float n2 = ff(vec2(vUv.x * 5. + sd * 2., y * 4. - uT * 3.8));
        x += (n - .5) * 1.1 * y + sin(uT * 3. + sd) * .12 * y;
        float width = pow(1. - y, .7) * (.7 + .3 * n) * smoothstep(-.1, .18, y);
        float body = 1. - smoothstep(width * .35, width + .03, abs(x));
        float lick = smoothstep(.28, .6, n2 + (1. - y) * .5);
        float a = body * lick * smoothstep(0., .18, y) * (1. - smoothstep(.7, 1., y));
        float core = smoothstep(.35, 1., body) * (1. - smoothstep(.1, .7, y));
        vec3 c = mix(vec3(1.1, .22, .03), vec3(1.4, .62, .12), smoothstep(.15, .7, core + (1. - y) * .25));
        c = mix(c, vec3(1.6, 1.2, .6), smoothstep(.7, 1., core) * .5);
        gl_FragColor = vec4(c, a * .62);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const flames = new THREE.Mesh(quads(11, (i) => [i * 2.4, i === 0 ? 0 : 0.05 + rnd() * 0.14, i === 0 ? 0.8 : 0.38 + rnd() * 0.32, rnd() * 20]), flameMat);
  flames.frustumCulled = false; flames.renderOrder = 4;
  group.add(flames);

  // 火星
  const sparkMat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 aI; uniform float uT, uDusk, uBoost, uBurst; varying vec2 vUv; varying float vA;
      void main(){
        vUv = uv;
        float k = fract(uT * (.28 + aI.y * .25) + aI.x);
        vec3 p = vec3(cos(aI.z) * .15, .3, sin(aI.z) * .15);
        p.y += k * (1.0 + aI.w * 1.1) * (1. + uBoost * .6);
        p.x += k * k * .7 + sin(k * 9. + aI.x * 30.) * .08 * k;
        p.z += k * k * .45 + cos(k * 7. + aI.z) * .07 * k;
        vA = smoothstep(0., .08, k) * (1. - k) * (.6 + .4 * sin(uT * 17. + aI.x * 50.)) * mix(.75, 1.3, uDusk) * (1. + uBoost * .8);
        if (uBurst < 1.6) {
          float bt = uBurst * (.7 + aI.y * .6);
          vec3 bp = vec3(cos(aI.z) * bt * .45, .3 + bt * (1.6 + aI.w) - bt * bt * .9, sin(aI.z) * bt * .45);
          float bw = 1. - smoothstep(.8, 1.6, uBurst);
          p = mix(p, bp, bw);
          vA = max(vA, bw * 1.4);
        }
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        mv.xy += position.xy * (.05 + aI.y * .03) * (1. - k * .5);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying vec2 vUv; varying float vA;
      void main(){ float r = length(vUv - .5) * 2.; float a = pow(max(0., 1. - r), 1.5) * vA; gl_FragColor = vec4(vec3(3., 1.3, .4) * a, a);
        #include <colorspace_fragment>
      }`,
  });
  const sparks = new THREE.Mesh(quads(40, () => [rnd(), rnd(), rnd() * 6.28, rnd()]), sparkMat);
  sparks.frustumCulled = false; sparks.renderOrder = 6;
  group.add(sparks);

  // 轻烟：一缕缕随风卷起的柔烟
  const sc = document.createElement('canvas'); sc.width = sc.height = 64;
  const sg = sc.getContext('2d');
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4, d = i ? 9 : 0, x = 32 + Math.cos(a) * d, y = 32 + Math.sin(a) * d, r = i ? 16 : 22;
    const gr = sg.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    sg.fillStyle = gr; sg.fillRect(0, 0, 64, 64);
  }
  const smokeTex = new THREE.CanvasTexture(sc); smokeTex.colorSpace = THREE.SRGBColorSpace;
  const smoke = [];
  for (let i = 0; i < 12; i++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, color: 0xd8d4d0, transparent: true, depthWrite: false, opacity: 0, fog: false }));
    m.renderOrder = 5; group.add(m);
    smoke.push({ m, o: i / 12, a: rnd() * 6.28, b: rnd() });
  }

  const glow = halo(0xff8a3a, 1.6, 0.3);
  glow.position.y = 0.4;
  group.add(glow);
  // 地面暖光
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow.material.map, color: 0xff8a3a, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
  pool.position.y = 0.06; pool.renderOrder = 3;
  group.add(pool);
  const light = new THREE.PointLight(0xff8a3a, 3, 7, 1.5);
  light.position.y = 0.75; group.add(light);

  return {
    group, light, dusk: 0, stoked: -99,
    stoke() { this.stoked = U.uT.value; },
    get boost() { return U.uBoost.value; },
    update(t) {
      U.uT.value = t; U.uDusk.value = this.dusk;
      const st = t - this.stoked;
      const bo = st < 0 ? 0 : THREE.MathUtils.smoothstep(st, 0, 0.4) * (1 - THREE.MathUtils.smoothstep(st, 6, 8.5));
      U.uBoost.value = bo; U.uBurst.value = st < 0 ? 9 : st;
      const fl = 1 + Math.sin(t * 11) * 0.08 + Math.sin(t * 7.3) * 0.07 + Math.sin(t * 17.1) * 0.04;
      light.intensity = (1.4 + this.dusk * 7 + bo * 3) * fl;
      glow.material.opacity = (0.16 + this.dusk * 0.4 + bo * 0.2) * fl;
      glow.scale.setScalar(1.3 + this.dusk * 1.4 + bo * 0.6);
      pool.material.opacity = (0.08 + this.dusk * 0.3 + bo * 0.12) * fl;
      for (const s of smoke) {
        const k = (t * 0.12 + s.o) % 1;
        s.m.position.set(k * k * 1.2 + Math.sin(k * 7 + t * 0.6) * 0.12 * k, 0.85 + k * 1.8, k * k * 0.8 + Math.cos(k * 6 + t * 0.5) * 0.1 * k);
        s.m.scale.setScalar(0.22 + k * 0.6);
        s.m.material.rotation = s.a + t * 0.2;
        s.m.material.opacity = THREE.MathUtils.smoothstep(k, 0, 0.12) * (1 - THREE.MathUtils.smoothstep(k, 0.4, 1)) * (this.dusk ? 0.22 : 0.26);
        s.m.material.color.setHex(this.dusk ? 0xe0b0a8 : 0xdcd8d4);
      }
    },
  };
}
