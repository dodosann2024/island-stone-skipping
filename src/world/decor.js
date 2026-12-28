import * as THREE from 'three';
import { Craft, halo, lantern } from './craft.js';
import { K, PORCH, CABIN_WINDOWS } from './cabinLayout.js';
import { paintShader } from './painterly.js';

const WOOD = 0xd2b48c, WOOD2 = 0xbf9e76, HEMP = 0xc9a878, HEMP2 = 0xb3925f;

function pot(c, x, y, z, s, blooms) {
  c.cyl(0.09 * s, 0.065 * s, 0.14 * s, 0xc4704a, x, y + 0.07 * s, z, 14);
  c.cyl(0.1 * s, 0.1 * s, 0.03 * s, 0xd0805a, x, y + 0.14 * s, z, 14);
  c.cyl(0.085 * s, 0.085 * s, 0.01 * s, 0x5a4030, x, y + 0.155 * s, z, 12);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.05 * s;
    c.add(new THREE.SphereGeometry(0.035 * s, 6, 4), i % 2 ? 0x5f8a3a : 0x76a046, x + Math.cos(a) * r, y + 0.19 * s + (i % 3) * 0.015 * s, z + Math.sin(a) * r, 0.4, a, 0, 1.4, 0.5, 0.8);
  }
  blooms.forEach((col, i) => {
    const a = i / blooms.length * 6.28 + 0.4, r = (i ? 0.06 : 0) * s;
    const bx = x + Math.cos(a) * r, bz = z + Math.sin(a) * r, by = y + (0.27 + (i % 2) * 0.04 + (i ? 0 : 0.05)) * s;
    c.tube([[x, y + 0.16 * s, z], [(x + bx) / 2, (y + 0.16 * s + by) / 2, (z + bz) / 2], [bx, by, bz]], 0.005 * s, 0x5e8236, 4, 3);
    for (let k = 0; k < 5; k++) {
      const b = k / 5 * 6.28;
      c.ball(0.018 * s, col, bx + Math.cos(b) * 0.018 * s, by, bz + Math.sin(b) * 0.018 * s, 1, 0.45, 1, 6);
    }
    c.ball(0.011 * s, 0xf2b632, bx, by + 0.006 * s, bz, 1, 0.7, 1, 6);
  });
}

function shell(c, x, y, z, s, col, ry) {
  c.add(new THREE.SphereGeometry(0.03 * s, 10, 4, 0, Math.PI, 0, Math.PI / 2), col, x, y, z, 0, ry, 0, 1, 0.45, 1);
}

export function createDecor(island) {
  const group = new THREE.Group(); group.name = 'decor';
  island.group.add(group);
  const lights = [];
  const glowLamp = (parent, glass, size, lightI = 0, dist = 5) => {
    parent.add(glass);
    const h = halo(0xffa850, size, 0.2);
    h.position.copy(glass.position);
    parent.add(h);
    let pl = null;
    if (lightI) { pl = new THREE.PointLight(0xffa850, 0, dist, 1.6); pl.position.copy(glass.position); parent.add(pl); }
    lights.push({ glass, h, pl, lightI, size });
    return h;
  };

  // ---------- 沙滩椅旁的小桌 ----------
  const st = island.sideTable;
  const table = new THREE.Group();
  table.position.set(st.x, st.y, st.z); table.rotation.y = island.lounger.yaw + 0.25;
  group.add(table);
  {
    const c = new Craft();
    const H = 0.4;
    // 圆形晒白木边桌
    c.cyl(0.21, 0.2, 0.03, WOOD, 0, H, 0, 24);
    c.cyl(0.17, 0.17, 0.02, WOOD2, 0, H - 0.025, 0, 20);
    for (let i = 0; i < 3; i++) {
      const an = i / 3 * Math.PI * 2 + 0.5;
      c.tube([[Math.cos(an) * 0.12, H - 0.02, Math.sin(an) * 0.12], [Math.cos(an) * 0.15, H * 0.5, Math.sin(an) * 0.15], [Math.cos(an) * 0.18, -0.05, Math.sin(an) * 0.18]], 0.018, WOOD2, 4, 6);
    }
    c.cyl(0.14, 0.14, 0.018, WOOD, 0, 0.14, 0, 18);
    // 叠好的条纹浴巾
    for (let i = 0; i < 3; i++) {
      const y = 0.158 + i * 0.017, r = 0.4 + i * 0.05;
      c.box(0.19, 0.016, 0.13, 0xfaf2e2, 0, y, 0, r);
      c.add(new THREE.CylinderGeometry(0.008, 0.008, 0.13, 8), 0xfaf2e2, Math.cos(r) * 0.095, y, -Math.sin(r) * 0.095, Math.PI / 2, r, 0);
      for (const sx of [-0.055, 0.0, 0.055]) c.box(0.018, 0.0175, 0.132, sx ? 0x6ab4c0 : 0xf0a088, Math.cos(r) * sx, y, -Math.sin(r) * sx, r);
    }
    const top = H + 0.015;
    // 椰子饮品
    const cx = 0.08, cz = -0.06;
    c.add(new THREE.SphereGeometry(0.055, 16, 12, 0, Math.PI * 2, 0.6, Math.PI - 0.6), 0x8f7a48, cx, top + 0.048, cz, 0, 0, 0, 1, 0.92, 1);
    c.cyl(0.032, 0.032, 0.004, 0xfbf4e0, cx, top + 0.089, cz, 14);
    c.tube([[cx, top + 0.08, cz], [cx + 0.015, top + 0.15, cz], [cx + 0.035, top + 0.17, cz]], 0.004, 0xf07a6a, 8, 5);
    for (let i = 0; i < 5; i++) { const an = i * 1.256; c.ball(0.01, 0xffc0cc, cx - 0.03 + Math.cos(an) * 0.01, top + 0.095, cz + 0.012 + Math.sin(an) * 0.01, 1, 0.4, 1, 5); }
    c.ball(0.006, 0xf2b632, cx - 0.03, top + 0.1, cz + 0.012, 1, 1, 1, 5);
    // 摊开的小书
    const bx = -0.07, bz = 0.03, br = 0.3;
    c.box(0.16, 0.006, 0.11, 0x3f7f8c, bx, top + 0.003, bz, br);
    for (const sg of [-1, 1]) {
      const ox = Math.cos(br) * sg * 0.038, oz = -Math.sin(br) * sg * 0.038;
      c.box(0.074, 0.01, 0.1, 0xfff8e8, bx + ox, top + 0.012, bz + oz, br, 0, sg * 0.08);
      for (let l = 0; l < 4; l++) {
        const lz = -0.03 + l * 0.02;
        c.box(0.046, 0.002, 0.003, 0xc4b8a4, bx + ox + Math.sin(br) * lz, top + 0.018, bz + oz + Math.cos(br) * lz, br);
      }
    }
    shell(c, 0.09, top, 0.08, 0.8, 0xf2c4a8, 0.6);
    shell(c, 0.13, top, 0.03, 0.6, 0xfaf4ea, 2.1);
    shell(c, -0.08, top, -0.11, 0.7, 0xe8d2b0, 1.2);
    table.add(c.build('soft', { side: THREE.DoubleSide }));
  }

  // ---------- 木屋门廊 ----------
  const cab = island.props.wooden_cabin;
  const porch = new THREE.Group();
  cab.holder.add(porch);
  const k = (v) => v * K;
  {
    const c = new Craft();
    // 栏杆上的陶土花盆
    pot(c, k(-0.85), k(1.205), k(2.065), 1.35, [0xf6a0b4, 0xfff6e8, 0xffd23e, 0xf6a0b4, 0x9cb8f4]);
    pot(c, k(-1.335), k(1.195), k(1.6), 1.25, [0xffd23e, 0xfff6e8, 0x9cb8f4, 0xffd23e]);
    // 台阶旁的木桶与盘绳
    const bx = k(0.8), bz = k(1.42), by = PORCH.deck.y;
    c.add(new THREE.CylinderGeometry(0.15, 0.12, 0.26, 14, 1, true), 0xa87a50, bx, by + 0.13, bz);
    c.cyl(0.12, 0.12, 0.02, 0x8a6040, bx, by + 0.01, bz, 14);
    c.cyl(0.135, 0.135, 0.01, 0x6aa8b8, bx, by + 0.2, bz, 14);
    for (const y of [0.06, 0.2]) c.add(new THREE.TorusGeometry(y < 0.1 ? 0.128 : 0.145, 0.01, 5, 16), 0x5a5048, bx, by + y, bz, Math.PI / 2);
    c.add(new THREE.TorusGeometry(0.15, 0.008, 5, 14, Math.PI), 0x5a5048, bx, by + 0.26, bz, 0, 0.5, 0);
    const rx = k(0.78), rz = k(1.72), ry = PORCH.deck.y;
    for (let i = 0; i < 4; i++) c.coil(rx, ry + 0.016 + i * 0.026, rz, 0.11 - i * 0.01, 1.05, 0.0, 0.016, i % 2 ? HEMP : HEMP2, 0.005);
    c.tube([[rx - 0.1, ry + 0.018, rz], [rx - 0.16, ry + 0.015, rz + 0.05], [rx - 0.18, ry + 0.015, rz + 0.12]], 0.014, HEMP, 8, 5);
    // 门廊灯笼的暖光灯芯
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 8), new THREE.MeshBasicMaterial({ color: 0xffc070, toneMapped: false }));
    glass.position.set(k(-1.175), k(1.9), k(1.24));
    porch.add(c.build('soft', { side: THREE.DoubleSide }));
    glowLamp(porch, glass, 1.4);
  }
  // 窗内暖光：只朝外可见
  const winMat = new THREE.ShaderMaterial({
    uniforms: { uA: { value: 0.1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uA; varying vec2 vUv;
      void main(){ vec2 q = vUv - .5; float r = length(q * vec2(1., 1.2));
        float a = (1. - smoothstep(.1, .75, r)) * .6 + .4;
        gl_FragColor = vec4(vec3(1.6, .85, .32) * a * uA, a * uA); }`,
  });
  const winHalos = [];
  for (const w of Object.values(CABIN_WINDOWS)) {
    if (w.name === 'door') continue;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w.w, w.h), winMat);
    const off = 0.03;
    if (w.wall === 'front') m.position.set(w.x, w.y, w.z + off);
    else if (w.wall === 'left') { m.position.set(w.x - off, w.y, w.z); m.rotation.y = -Math.PI / 2; }
    else { m.position.set(w.x + off, w.y, w.z); m.rotation.y = Math.PI / 2; }
    m.renderOrder = 4;
    porch.add(m);
    const h = halo(0xffa850, Math.max(w.w, w.h) * 1.8, 0);
    h.position.copy(m.position);
    const n = new THREE.Vector3(0, 0, 0.25).applyEuler(m.rotation);
    h.position.add(n);
    porch.add(h); winHalos.push(h);
  }

  // ---------- 栈桥 ----------
  const pierG = new THREE.Group(); group.add(pierG);
  {
    const c = new Craft();
    const posts = island.pierPosts;
    const deck = island.deckY;
    const sides = [posts.filter((q) => q.x < 0), posts.filter((q) => q.x > 0)];
    for (const side of sides) {
      side.forEach((q, i) => {
        const r = Math.min(0.23, q.radius) + 0.012;
        const y0 = deck + (q.topY - deck) * 0.55;
        c.coil(q.x, y0, q.z, r, 2.2, 0.035, 0.016, HEMP, 0.004);
        const n = side[i + 1];
        if (n && i > 0) {
          const sg = Math.sign(q.x);
          const rn = Math.min(0.23, n.radius) + 0.012;
          const y1 = deck + (n.topY - deck) * 0.55;
          const pts = [];
          for (let j = 0; j <= 10; j++) {
            const t = j / 10;
            const x = THREE.MathUtils.lerp(q.x + sg * r, n.x + sg * rn, t);
            const z = THREE.MathUtils.lerp(q.z, n.z, t);
            const y = THREE.MathUtils.lerp(y0, y1, t) - Math.sin(t * Math.PI) * 0.16;
            pts.push([x, y, z]);
          }
          c.tube(pts, 0.014, HEMP2, 20, 5);
        }
      });
    }
    // 挂在桥外的浮标
    const buoys = [[-1, 12.5, 0xf2a08a], [-1, 14.6, 0x8cc8c0], [1, 12.4, 0xe8c07a], [1, 14.6, 0xf4b8b0]];
    for (const [sg, z, colr] of buoys) {
      const x = sg * 1.42, y = Math.max(0.16, deck - 0.2);
      c.ball(0.1, colr, x, y, z, 1, 1.25, 1, 12);
      c.cyl(0.103, 0.103, 0.04, 0xfaf2e2, x, y, z, 12);
      c.cyl(0.03, 0.04, 0.04, 0x6a5a4a, x, y + 0.13, z, 8);
      c.tube([[x, y + 0.14, z], [x - sg * 0.06, deck - 0.02, z], [x - sg * 0.16, deck + 0.015, z + 0.02]], 0.012, HEMP, 8, 4);
    }
    // 桥头灯柱：立在尽头木桩顶上
    const end = sides[1][sides[1].length - 1];
    const lx = end.x, lz = end.z, ly = end.topY - 0.03;
    c.cyl(0.04, 0.055, 0.7, 0x8a6a4c, lx, ly + 0.35, lz, 8);
    c.cyl(0.06, 0.06, 0.04, 0x4a3a30, lx, ly + 0.04, lz, 8);
    const glass = lantern(c, lx, ly + 0.71, lz, 1.3);
    pierG.add(c.build('drift'));
    glowLamp(pierG, glass, 1.6, 4.5, 6.5);
  }
  // 桩脚潮线
  island.pier.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    m.onBeforeCompile = (sh) => {
      paintShader(sh, 'drift');
      sh.fragmentShader = sh.fragmentShader.replace('diffuseColor.rgb = c;', `
        float tide = 1. - smoothstep(.06, .2, vPaintW.y + (pNoise(vPaintW * 9.) - .5) * .08);
        c = mix(c, c * vec3(.5, .52, .46), tide * .85);
        c = mix(c, vec3(.16, .2, .1), (1. - smoothstep(-.02, .08, vPaintW.y)) * .35);
        diffuseColor.rgb = c;`);
    };
    m.customProgramCacheKey = () => 'pier-tide-v9';
    m.needsUpdate = true;
  });

  let dusk = 0;
  function setTime(key) {
    dusk = key === 'dusk' ? 1 : 0;
    const noon = key === 'noon';
    winMat.uniforms.uA.value = dusk ? 1.0 : noon ? 0.04 : 0.14;
    for (const h of winHalos) h.material.opacity = dusk ? 0.4 : 0;
    for (const l of lights) {
      l.glass.material.color.set(dusk ? 0xffc878 : noon ? 0xe8c8a0 : 0xffd090);
      l.h.material.opacity = dusk ? 0.85 : noon ? 0.08 : 0.32;
      l.h.scale.setScalar(l.size * (dusk ? 1.5 : 1));
      if (l.pl) l.pl.intensity = dusk ? l.lightI : 0;
    }
  }
  function update(t) {
    if (!dusk) return;
    lights.forEach((l, i) => { l.h.material.opacity = 0.85 + Math.sin(t * 5 + i) * 0.04; });
  }
  setTime('morning');
  return { group, table, porch, pierG, setTime, update };
}
