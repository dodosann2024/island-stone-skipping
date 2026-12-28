import * as THREE from 'three';
import { Geo, M4 } from './natureKit.js';
import { GROTTO as G, DOCK, rng } from './expansionLayout.js';

const C = (h) => new THREE.Color(h);

function koiGeo(seed, base, patch) {
  const R = rng(seed), K = new Geo();
  const B = C(base), P = C(patch), ph = R() * 10;
  const body = new THREE.SphereGeometry(1, 16, 10);
  const pos = body.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i), taper = z < 0 ? 1 + z * 0.65 : 1 - z * 0.25;
    pos.setXYZ(i, pos.getX(i) * taper, pos.getY(i) * taper, z);
  }
  body.computeVertexNormals();
  K.add(body, M4(0, 0, 0, 0.075, 0.06, 0.24), (v, n, c) => {
    const k = Math.sin(v.z * 22 + ph) + Math.sin(v.x * 40 + ph * 2) * 0.6;
    c.copy(k > 0.2 ? P : B);
  });
  const o = new THREE.Vector3(), d = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const fin = B.clone().lerp(P, 0.4);
  for (const sg of [-1, 1]) {
    o.set(0, 0, -0.2); d.set(sg * 0.45, 0, -1).normalize(); s.set(-d.z, 0, d.x);
    K.leaf(o, d, s, 0.14, 0.045, fin, fin, up, 0);
    o.set(sg * 0.05, -0.01, 0.06); d.set(sg, 0, -0.6).normalize(); s.set(-d.z, 0, d.x);
    K.leaf(o, d, s, 0.08, 0.03, fin, fin, up, 0);
  }
  return K.build();
}

export function createLagoonLife({ frame, wind, hAt }) {
  // 锦鲤：贴近水面游动，叠在水面之上并带一点水色
  const kois = [];
  const kinds = [[0xfff4e8, 0xf06a2a], [0xf8a030, 0xffe0a0], [0xffffff, 0xe8502a], [0xffc040, 0xf08020], [0xfff0e0, 0xf08030], [0xf7f0e0, 0xff7a30]];
  const homes = [[-1.6, -8.6, 1.3], [0.6, -11.6, 1.4], [2.6, -10.2, 1.2], [-1.4, -4.6, 1.0], [4.0, -7.0, 1.3], [-0.4, -7.0, 1.5]];
  homes.forEach(([u, v, r], i) => {
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
    const ph = { value: i * 1.7 };
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uT = wind; sh.uniforms.uP = ph;
      sh.vertexShader = 'uniform float uT, uP;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float k = smoothstep(.15, -.35, position.z);
        transformed.x += sin(uT * 7. + uP + position.z * 14.) * .035 * k;`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(.15, .55, .4), .12);');
    };
    mat.customProgramCacheKey = () => 'koi-v13';
    const m = new THREE.Mesh(koiGeo(i + 3, ...kinds[i]), mat);
    m.scale.setScalar(1.5 + (i % 3) * 0.2);
    m.renderOrder = 2; frame.add(m);
    kois.push({ m, u, v, r, i, sp: 0.28 + (i % 3) * 0.06 });
  });

  // 翠鸟：停在栈道外侧的木桩上
  const [, Bd] = DOCK.rects;
  const bird = new THREE.Group();
  const bm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide });
  const teal = C(0x1aa8c8), blue = C(0x1470b0), orange = C(0xf08a3a), white = C(0xfff4e0), dark = C(0x2a2420);
  const sph = new THREE.SphereGeometry(1, 14, 10);
  const bodyG = new Geo();
  bodyG.add(sph, M4(0, 0.07, 0, 0.045, 0.06, 0.055, 0, -0.3), (v, n, c) => c.copy(n.z > 0.1 && n.y < 0.5 ? orange : teal));
  for (const sg of [-1, 1]) bodyG.add(sph, M4(sg * 0.038, 0.075, -0.01, 0.015, 0.045, 0.05, 0, -0.4), (v, n, c) => c.copy(blue));
  for (const sg of [-1, 1]) bodyG.add(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 4), M4(sg * 0.015, 0.012, 0), (v, n, c) => c.copy(orange));
  const body = new THREE.Mesh(bodyG.build(), bm); bird.add(body);
  const headG = new Geo();
  headG.add(sph, M4(0, 0.02, 0.01, 0.04, 0.038, 0.042), (v, n, c) => c.copy(n.y < -0.3 ? white : teal));
  headG.add(new THREE.ConeGeometry(0.012, 0.07, 6), M4(0, 0.015, 0.075, 1, 1, 1, 0, Math.PI / 2), (v, n, c) => c.copy(dark));
  for (const sg of [-1, 1]) {
    headG.add(sph, M4(sg * 0.033, 0.03, 0.03, 0.008), (v, n, c) => c.copy(dark));
    headG.add(sph, M4(sg * 0.03, 0.012, 0.012, 0.012, 0.01, 0.016), (v, n, c) => c.copy(orange));
  }
  const head = new THREE.Mesh(headG.build(), bm); head.position.set(0, 0.12, 0.02); bird.add(head);
  const tailG = new Geo();
  tailG.add(sph, M4(0, 0, -0.04, 0.022, 0.008, 0.05), (v, n, c) => c.copy(blue));
  const tail = new THREE.Mesh(tailG.build(), bm); tail.position.set(0, 0.05, -0.04); tail.rotation.x = -0.6; bird.add(tail);
  bird.scale.setScalar(1.5);
  bird.position.set(-(Bd.u1 - 0.04), DOCK.y + 0.45, Bd.v1 - 0.04);
  bird.rotation.y = 2.4;
  bird.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  frame.add(bird);

  const at = (K, t) => {
    const a = t * K.sp + K.i * 1.9;
    return [K.u + Math.sin(a) * K.r, K.v + Math.sin(a * 2) * K.r * 0.55];
  };
  function update(t) {
    for (const K of kois) {
      const [u, v] = at(K, t), [u2, v2] = at(K, t + 0.1);
      const y = Math.max(G.water - 0.06, hAt(u, v) + 0.08);
      K.m.position.set(-u, Math.min(y, G.water - 0.02), v);
      K.m.rotation.y = Math.atan2(-(u2 - u), v2 - v);
    }
    const bob = Math.max(0, Math.sin(t * 1.3)) ** 6;
    head.rotation.set(bob * 0.35 + Math.sin(t * 2.1) * 0.05, Math.sin(t * 0.7) * 0.5, 0);
    tail.rotation.x = -0.6 + Math.sin(t * 3) * 0.08 + bob * 0.3;
    body.position.y = Math.sin(t * 2) * 0.002;
  }
  return { update, kois, bird };
}
