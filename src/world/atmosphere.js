import { K } from './cabinLayout.js';
import * as THREE from 'three';
import { glowTexture } from './island.js';
import { createHorizon } from './horizon.js';

function makeGull() {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xfbf8f2, roughness: 0.8, side: THREE.DoubleSide, emissive: 0x3a3a3a });
  const grey = new THREE.MeshStandardMaterial({ color: 0x8d98a3, roughness: 0.8, side: THREE.DoubleSide, emissive: 0x222222 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), white);
  body.scale.set(0.8, 0.7, 2.6);
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), white);
  head.position.set(0, 0.04, 0.24); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.08, 6).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe8a040 }));
  beak.position.set(0, 0.03, 0.33); g.add(beak);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.18, 4).rotateX(-Math.PI / 2), white);
  tail.scale.y = 0.3; tail.position.z = -0.3; g.add(tail);
  const wingShape = (len, w0, w1) => {
    const s = new THREE.Shape();
    s.moveTo(0, w0 * 0.5); s.lineTo(len, w1 * 0.4); s.lineTo(len, -w1 * 0.6); s.lineTo(0, -w0 * 0.5);
    return new THREE.ShapeGeometry(s).rotateX(Math.PI / 2);
  };
  const wings = [];
  for (const sd of [-1, 1]) {
    const mirror = new THREE.Group();
    mirror.position.set(sd * 0.05, 0.02, 0.03);
    mirror.scale.x = sd;
    g.add(mirror);
    const root = new THREE.Group();
    const inner = new THREE.Mesh(wingShape(0.32, 0.2, 0.15), white);
    root.add(inner);
    const tip = new THREE.Group(); tip.position.x = 0.32; root.add(tip);
    tip.add(new THREE.Mesh(wingShape(0.3, 0.15, 0.04), grey));
    mirror.add(root);
    wings.push({ root, tip });
  }
  g.scale.setScalar(1.25);
  return { g, wings };
}

function beamMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uA: { value: 0 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along = 1.-vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.1);
        float a = pow(1.-along, 1.4) * smoothstep(0., .04, along) * edge * uA;
        gl_FragColor = vec4(vec3(1., .82, .5) * a, a); }`,
  });
}

export function createAtmosphere(island) {
  const group = new THREE.Group();
  island.group.add(group);
  const tex = glowTexture();
  const horizon = createHorizon(group);

  // 海鸥
  const gulls = [];
  const orbits = [[2, 4, 9, 11.5, 0.12], [-3, 0, 12, 13, -0.1], [4, 14, 8, 8.5, 0.14], [-6, 12, 10, 10, 0.11], [-2, -8, 6, 11, -0.12], [10, 20, 9, 7.5, -0.1]];
  orbits.forEach(([cx, cz, r, y, sp], i) => {
    const b = makeGull();
    group.add(b.g);
    gulls.push({ ...b, cx, cz, r, y, sp, ph: i * 1.7 });
  });

  // 灯塔旋转光束
  const L = island.props.lighthouse;
  const beacon = new THREE.Group();
  beacon.position.set(L.x, L.holder.position.y + 6.55, L.z);
  group.add(beacon);
  const bm = beamMaterial();
  for (const s of [0, Math.PI]) {
    const len = 22;
    const geo = new THREE.CylinderGeometry(0.18, 2.6, len, 32, 1, true);
    geo.translate(0, -len / 2, 0);
    geo.rotateZ(Math.PI / 2);
    const m = new THREE.Mesh(geo, bm);
    m.rotation.y = s;
    m.rotation.z = -0.06;
    m.renderOrder = 5;
    beacon.add(m);
  }
  const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xffc070, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
  core.position.copy(beacon.position);
  core.scale.setScalar(3.6);
  core.renderOrder = 7;
  group.add(core);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.7, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }));
  lens.position.copy(beacon.position);
  lens.renderOrder = 6;
  group.add(lens);

  // 木屋门廊灯笼
  const C = island.props.wooden_cabin;
  const haloMat = new THREE.SpriteMaterial({ map: tex, color: 0xffa040, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const lantern = new THREE.Sprite(haloMat);
  lantern.position.set(-1.216 * K, 1.9 * K, 1.2 * K); lantern.scale.setScalar(0.9);
  C.holder.add(lantern);
  const porchLight = new THREE.PointLight(0xffa850, 0, 6, 1.5);
  porchLight.position.set(0.1 * K, 1.8 * K, 1.9 * K);
  C.holder.add(porchLight);

  // 黄昏萤火虫：在椰子树、木屋门廊和草地周围缓缓飘浮
  const flies = [];
  let seed = 91;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cluster = (cx, cz, r, n) => {
    for (let i = 0, tries = 0; i < n && tries < n * 6; tries++) {
      const a = rnd() * Math.PI * 2, d = 0.5 + rnd() * r;
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, gy = island.terrain.at(x, z);
      if (gy < 0.05 || island.onPier(x, z)) continue;
      flies.push({ x, y: gy + 0.35 + rnd() * 1.3, z, ph: rnd() * 6.28, sp: 0.4 + rnd() * 0.5, r: 0.25 + rnd() * 0.45 });
      i++;
    }
  };
  for (const [x, z] of island.palms) cluster(x, z, 2.4, 16);
  cluster(island.cabinDoor.x, island.cabinDoor.z, 2.0, 14);
  for (const [x, z] of [[-3, 2.5], [2.5, 3.5], [-1.5, 0.5], [4, -2.5], [-4.5, 0], [0.5, 4.5]]) cluster(x, z, 1.8, 8);
  const fPos = new Float32Array(flies.length * 3), fCol = new Float32Array(flies.length * 3);
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3).setUsage(THREE.DynamicDrawUsage));
  fGeo.setAttribute('color', new THREE.BufferAttribute(fCol, 3).setUsage(THREE.DynamicDrawUsage));
  const fireflies = new THREE.Points(fGeo, new THREE.PointsMaterial({ map: tex, size: 0.3, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
  fireflies.frustumCulled = false;
  fireflies.renderOrder = 6;
  group.add(fireflies);

  // 海风里缓缓飘浮的花粉与绒絮
  const MN = 160;
  const mPos = new Float32Array(MN * 3), mSeed = new Float32Array(MN);
  for (let i = 0; i < MN; i++) {
    const x = (rnd() * 2 - 1) * 13, z = -10 + rnd() * 24;
    const gy = Math.max(0, island.terrain.at(x, z));
    mPos.set([x, gy + 0.3 + rnd() * 2.6, z], i * 3);
    mSeed[i] = rnd();
  }
  const mGeo = new THREE.BufferGeometry();
  mGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
  mGeo.setAttribute('aSeed', new THREE.BufferAttribute(mSeed, 1));
  const moteMat = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(1, 0.95, 0.8) }, uA: { value: 0.7 }, uPx: { value: Math.min(devicePixelRatio, 2) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uT, uPx; attribute float aSeed; varying float vA;
      void main(){
        vec3 p = position;
        float t = uT * (.25 + aSeed * .2) + aSeed * 50.;
        float life = fract(t * .08);
        p.x += (life - .5) * 4.;
        p.z += (life - .5) * 2.5;
        p.y += sin(t * 1.3) * .25 + sin(t * .7 + aSeed * 9.) * .2;
        p.x += sin(t * 1.1 + aSeed * 3.) * .3;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        float d = -mv.z;
        vA = sin(life * 3.14159) * smoothstep(.6, 2., d) * (1. - smoothstep(14., 26., d)) * (.55 + .45 * sin(t * 2. + aSeed * 20.));
        gl_PointSize = clamp((8. + aSeed * 8.) * uPx * 3. / max(d, .5), 1., 10. * uPx);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform vec3 uC; uniform float uA; varying float vA;
      void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(0., 1., r)) * vA * uA;
        gl_FragColor = vec4(uC, a); }`,
  });
  const motes = new THREE.Points(mGeo, moteMat);
  motes.frustumCulled = false;
  motes.renderOrder = 6;
  group.add(motes);

  let dusk = 0;
  function setTime(key) {
    moteMat.uniforms.uC.value.set(key === 'dusk' ? 0xffc890 : key === 'noon' ? 0xfffbe8 : 0xfff0c8);
    moteMat.uniforms.uA.value = key === 'dusk' ? 0.25 : 0.4;
    dusk = key === 'dusk' ? 1 : 0;
    fireflies.visible = dusk > 0;
    bm.uniforms.uA.value = dusk * 1.1;
    beacon.visible = core.visible = lens.visible = dusk > 0;
    haloMat.opacity = dusk * 0.7;
    porchLight.intensity = dusk * 6;
    island.fire.dusk = dusk;
    horizon.setTime(key);
  }
  setTime('morning');

  const call = { at: -99, x: 0, y: 0, z: 0 };
  let now = 0;
  function callGulls(p) { call.at = now; call.x = p.x; call.y = Math.max(p.y, 3); call.z = p.z; }
  function update(t, camera) {
    now = t;
    horizon.update(t, camera);
    moteMat.uniforms.uT.value = t;
    const ct = t - call.at;
    const callK = ct < 0 ? 0 : THREE.MathUtils.smoothstep(ct, 0, 3) * (1 - THREE.MathUtils.smoothstep(ct, 9, 13));
    for (const b of gulls) {
      const a = b.ph + t * b.sp + callK * 0.8 * Math.sign(b.sp);
      const cx = THREE.MathUtils.lerp(b.cx, call.x, callK * 0.75), cz = THREE.MathUtils.lerp(b.cz, call.z, callK * 0.75);
      const r = b.r * (1 - callK * 0.45);
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      const y = THREE.MathUtils.lerp(b.y, call.y + 2.5 + (b.ph % 2), callK * 0.8) + Math.sin(t * 0.3 + b.ph) * 0.8;
      const lift = island.terrain.isNew?.(x, z) ? Math.max(0, island.terrain.at(x, z) + 9 - y) : 0;
      b.lift = (b.lift ?? lift) + (lift - (b.lift ?? lift)) * 0.02;
      b.g.position.set(x, y + b.lift, z);
      const dir = Math.sign(b.sp);
      b.g.rotation.set(0, Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir), 0);
      b.g.rotateZ(0.28 * dir);
      // 多数时间滑翔，偶尔扇翅
      const flapAmt = Math.max(callK * 0.8, THREE.MathUtils.smoothstep(Math.sin(t * 0.45 + b.ph * 2), 0.55, 0.9));
      const f = Math.sin(t * 7 + b.ph) * 0.55 * flapAmt;
      for (const w of b.wings) { w.root.rotation.z = 0.12 + f; w.tip.rotation.z = -0.22 + f * 0.6; }
    }
    if (dusk) {
      flies.forEach((f, i) => {
        const s = t * f.sp + f.ph;
        fPos[i * 3] = f.x + Math.sin(s * 0.7) * f.r;
        fPos[i * 3 + 1] = f.y + Math.sin(s * 1.3 + f.ph) * 0.18;
        fPos[i * 3 + 2] = f.z + Math.cos(s * 0.55) * f.r;
        const glow = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.4 * f.sp + f.ph * 3), 1.5);
        fCol[i * 3] = 1.6 * glow; fCol[i * 3 + 1] = 1.15 * glow; fCol[i * 3 + 2] = 0.4 * glow;
      });
      fGeo.attributes.position.needsUpdate = true;
      fGeo.attributes.color.needsUpdate = true;
    }
    beacon.rotation.y = t * 0.45;
    core.material.opacity = dusk * (0.8 + Math.sin(t * 2) * 0.1);
    if (camera && dusk) {
      core.position.copy(beacon.position);
      const dx = camera.position.x - beacon.position.x, dz = camera.position.z - beacon.position.z, dl = Math.hypot(dx, dz) || 1;
      core.position.x += dx / dl * 1.1; core.position.z += dz / dl * 1.1;
    }
  }
  return { group, horizon, beacon, gulls, fireflies, motes, setTime, update, callGulls, call };
}
