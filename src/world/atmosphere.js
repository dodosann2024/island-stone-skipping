import * as THREE from 'three';
import { glowTexture } from './island.js';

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

  // 海鸥
  const gulls = [];
  const orbits = [[2, 4, 9, 11.5, 0.16], [-3, 0, 12, 13, -0.12], [4, 10, 7, 9.5, 0.2], [-6, 6, 10, 12, 0.14], [0, -4, 14, 15, -0.1]];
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
  core.scale.setScalar(3.2);
  group.add(core);

  // 木屋暖窗
  const C = island.props.wooden_cabin;
  const wc = document.createElement('canvas'); wc.width = wc.height = 64;
  const wg = wc.getContext('2d');
  const gr = wg.createRadialGradient(32, 36, 2, 32, 32, 40);
  gr.addColorStop(0, '#ffe0a0'); gr.addColorStop(0.6, '#ff9a40'); gr.addColorStop(1, '#c85a20');
  wg.fillStyle = gr; wg.fillRect(0, 0, 64, 64);
  wg.fillStyle = '#000'; wg.fillRect(29, 0, 6, 64); wg.fillRect(0, 29, 64, 6);
  const wt = new THREE.CanvasTexture(wc); wt.colorSpace = THREE.SRGBColorSpace;
  const winMat = new THREE.MeshBasicMaterial({ map: wt, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const haloMat = new THREE.SpriteMaterial({ map: tex, color: 0xffa040, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const windows = [
    // [x, y, z, w, h, ry]
    [-0.07, 3.46, 1.12, 0.44, 0.36, 0],
    [-0.515, 1.75, 1.05, 0.32, 0.33, 0],
    [0.69, 1.74, 1.03, 0.43, 0.46, 0],
    [-1.66, 1.77, -0.57, 0.66, 0.58, -Math.PI / 2],
    [1.57, 1.77, -0.58, 0.66, 0.58, Math.PI / 2],
  ];
  for (const [x, y, z, w, h, ry] of windows) {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), winMat);
    pane.position.set(x, y, z); pane.rotation.y = ry;
    C.holder.add(pane);
    const halo = new THREE.Sprite(haloMat);
    halo.position.set(x + Math.sin(ry) * 0.12, y, z + Math.cos(ry) * 0.12);
    halo.scale.setScalar(Math.max(w, h) * 2.6);
    C.holder.add(halo);
  }
  const lantern = new THREE.Sprite(haloMat);
  lantern.position.set(-1.216, 1.9, 1.2); lantern.scale.setScalar(0.9);
  C.holder.add(lantern);
  const porchLight = new THREE.PointLight(0xffa850, 0, 6, 1.5);
  porchLight.position.set(0.1, 1.8, 1.9);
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

  let dusk = 0;
  function setTime(key) {
    dusk = key === 'dusk' ? 1 : 0;
    fireflies.visible = dusk > 0;
    bm.uniforms.uA.value = dusk * 0.85;
    beacon.visible = core.visible = dusk > 0;
    winMat.opacity = dusk * 0.7;
    haloMat.opacity = dusk * 0.5;
    porchLight.intensity = dusk * 4;
    island.fire.dusk = dusk;
  }
  setTime('morning');

  function update(t) {
    for (const b of gulls) {
      const a = b.ph + t * b.sp;
      const x = b.cx + Math.cos(a) * b.r, z = b.cz + Math.sin(a) * b.r;
      const y = b.y + Math.sin(t * 0.3 + b.ph) * 0.8;
      b.g.position.set(x, y, z);
      const dir = Math.sign(b.sp);
      b.g.rotation.set(0, Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir), 0);
      b.g.rotateZ(0.28 * dir);
      // 多数时间滑翔，偶尔扇翅
      const flapAmt = THREE.MathUtils.smoothstep(Math.sin(t * 0.45 + b.ph * 2), 0.55, 0.9);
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
    core.material.opacity = dusk * (0.75 + Math.sin(t * 2) * 0.1);
  }
  return { group, beacon, gulls, fireflies, setTime, update };
}
