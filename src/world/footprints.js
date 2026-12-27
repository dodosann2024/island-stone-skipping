import * as THREE from 'three';

// 沙滩脚印：左右脚交替留下柔和的暖色椭圆，约 12 秒后淡去
const MAX = 64, LIFE = 12;

function printTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  const oval = (x, y, rx, ry, a) => {
    g.save(); g.translate(x, y); g.scale(rx / 32, ry / 32);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 32);
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(0.6, `rgba(255,255,255,${a * 0.8})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.fill(); g.restore();
  };
  oval(32, 44, 28, 38, 1);
  oval(32, 96, 22, 26, 0.9);
  oval(30, 70, 16, 22, 0.6);
  const t = new THREE.CanvasTexture(c);
  return t;
}

export function createFootprints(island) {
  const geo = new THREE.PlaneGeometry(0.1, 0.18).rotateX(-Math.PI / 2);
  const alpha = new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1);
  alpha.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aAlpha', alpha);
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: printTexture() }, uColor: { value: new THREE.Color(0x6b4a2c) } },
    vertexShader: `attribute float aAlpha; varying vec2 vUv; varying float vA;
      void main(){ vUv = uv; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; varying float vA;
      void main(){ float a = texture2D(map, vUv).a * vA; if (a < .003) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, MAX);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  mesh.name = 'footprints';
  island.group.add(mesh);
  const born = new Float32Array(MAX).fill(-1e9);
  let next = 0, now = 0;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const qy = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
  for (let i = 0; i < MAX; i++) mesh.setMatrixAt(i, m.makeScale(0, 0, 0));

  function add(x, z, yaw, side, weight = 1) {
    if (!island.isSand(x, z)) return;
    const T = island.terrain, e = 0.1;
    const y = T.at(x, z);
    n.set(T.at(x - e, z) - T.at(x + e, z), 2 * e, T.at(x, z - e) - T.at(x, z + e)).normalize();
    if (n.y < 0.85) return;
    q.setFromUnitVectors(up, n);
    // 脚尖略微外八
    qy.setFromAxisAngle(up, yaw + Math.PI + (side === 'L' ? 0.08 : -0.08));
    q.multiply(qy);
    p.set(x, y + 0.012, z);
    s.set(side === 'L' ? 1 : -1, 1, 1);
    m.compose(p, q, s);
    mesh.setMatrixAt(next, m);
    mesh.instanceMatrix.needsUpdate = true;
    born[next] = now - (1 - weight) * 3;
    next = (next + 1) % MAX;
  }
  function update(t) {
    now = t;
    for (let i = 0; i < MAX; i++) {
      const age = t - born[i];
      const a = age < 0 || age > LIFE ? 0 : Math.min(1, age / 0.12) * (1 - THREE.MathUtils.smoothstep(age, 2, LIFE));
      alpha.setX(i, a * 0.5);
    }
    alpha.needsUpdate = true;
  }
  function clear() { born.fill(-1e9); alpha.array.fill(0); alpha.needsUpdate = true; }
  function setTime(key) { mat.uniforms.uColor.value.set(key === 'dusk' ? 0x3a2016 : 0x5e3f24); }
  return { mesh, add, update, clear, setTime };
}
