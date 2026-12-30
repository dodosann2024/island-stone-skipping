import * as THREE from 'three';
import { Geo, M4, rockColor, solidMaterial, leafMaterial, instanced } from './natureKit.js';
import { shoreRockGeo } from './lakeKit.js';
import { meadowBushGeo, dabTexture } from './lakeCanopy.js';
import { fernGeo } from './trees.js';
import { flowerCluster } from './plants.js';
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

  // ---------- 篝火、木屋与灯塔岬角的生活化与海岸细节 ----------
  {
    const gt = (x, z) => island.coreTerrain.at(x, z);
    const dress = new THREE.Group();
    dress.name = 'islandDress';
    group.add(dress);
    const dc = new Craft();

    // 1. 篝火区：对侧浮木坐凳、劈柴堆、沙滩浮木与海边细石（不移动原有交互物体）
    const fx = island.campfire.x, fz = island.campfire.z;
    const slx = fx + 1.48, slz = fz - 0.72, sly = gt(slx, slz);
    // 不规则变径风化灰褐浮木（Geo.limb 扭曲枝干 + 树皮纹路，非光滑圆柱）
    const driftG = new Geo();
    const dGrey = new THREE.Color(0x887f74), dDark = new THREE.Color(0x6c635a), dPale = new THREE.Color(0x9c9387);
    const barkColor = (c, t, a) => { const f = 0.84 + 0.24 * Math.sin(t * 17 + a * 3) + 0.12 * Math.cos(a * 5 - t * 9); c.multiplyScalar(f); };
    const knotR = (t, a) => 1 + 0.16 * Math.sin(t * 14 + 0.7) * Math.cos(a * 2) + 0.1 * Math.cos(a * 3 + t * 8);
    // 篝火旁主浮木坐凳（粗根渐细、微弯分杈）
    driftG.limb([
      [slx - 0.62, sly + 0.06, slz - 0.42],
      [slx - 0.22, sly + 0.14, slz - 0.14],
      [slx + 0.22, sly + 0.12, slz + 0.18],
      [slx + 0.58, sly + 0.08, slz + 0.44],
      [slx + 0.84, sly + 0.02, slz + 0.62],
    ], 0.15, 0.045, dGrey, 10, 7, barkColor, knotR);
    driftG.limb([
      [slx + 0.18, sly + 0.11, slz + 0.15],
      [slx + 0.46, sly + 0.09, slz - 0.06],
      [slx + 0.74, sly + 0.03, slz - 0.16],
    ], 0.068, 0.018, dPale, 8, 6, barkColor, knotR);
    driftG.limb([
      [slx - 0.34, sly + 0.11, slz - 0.22],
      [slx - 0.56, sly + 0.06, slz - 0.02],
      [slx - 0.72, sly + 0.01, slz + 0.12],
    ], 0.055, 0.016, dDark, 7, 6, barkColor, knotR);
    island.colliders.push({ type: 'circle', x: slx, z: slz, r: 0.38, tag: 'driftSeat' });

    // 沙滩散落的扭曲风化枯枝浮木
    const branches = [
      [[-6.9, 8.0], [-6.45, 8.28], [-6.02, 8.42], [-5.68, 8.62], 0.075, 0.018, dPale],
      [[-2.55, 8.55], [-2.18, 8.66], [-1.76, 8.52], [-1.45, 8.40], 0.062, 0.015, dGrey],
      [[-7.35, 6.2], [-7.12, 6.62], [-6.88, 6.95], [-6.70, 7.22], 0.068, 0.016, dDark],
    ];
    for (const [p1, p2, p3, p4, r0, r1, col] of branches) {
      const pts = [p1, p2, p3, p4].map(([x, z], idx) => [x, gt(x, z) + (idx === 1 || idx === 2 ? 0.055 : 0.02), z]);
      driftG.limb(pts, r0, r1, col, 8, 6, barkColor, knotR);
    }

    // 篝火原木旁不规则劈柴小堆（灰褐深木色，非亮橙圆柱）
    const wx = fx - 1.15, wz = fz + 0.85, wy = gt(wx, wz);
    const sticks = [
      [[-0.22, 0.04, -0.06], [0.24, 0.045, 0.05], 0.052, 0.036, dDark],
      [[-0.20, 0.04, 0.08], [0.22, 0.042, 0.14], 0.048, 0.034, dGrey],
      [[-0.18, 0.04, -0.14], [0.21, 0.04, -0.10], 0.045, 0.032, dPale],
      [[-0.16, 0.105, -0.02], [0.20, 0.11, 0.08], 0.046, 0.030, dGrey],
      [[-0.14, 0.105, -0.09], [0.19, 0.10, -0.03], 0.042, 0.028, dDark],
    ];
    for (const [a, b, r0, r1, col] of sticks) {
      const mid = [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5 + 0.01, (a[2] + b[2]) * 0.5];
      driftG.limb([[wx + a[0], wy + a[1], wz + a[2]], [wx + mid[0], wy + mid[1], wz + mid[2]], [wx + b[0], wy + b[1], wz + b[2]]], r0, r1, col, 6, 6, barkColor, knotR);
    }
    const driftMesh = new THREE.Mesh(driftG.build(), solidMaterial('driftBark', { strata: 0.9, bark: 1 }));
    driftMesh.castShadow = driftMesh.receiveShadow = true;
    dress.add(driftMesh);

    // 2. 木屋前院：门廊台阶侧的旧木箱与陶罐
    const cratePos = island.cabinLocal(1.42 * K, 0, 2.05 * K);
    const cy0 = gt(cratePos.x, cratePos.z);
    dc.box(0.56, 0.42, 0.44, 0x986e48, cratePos.x, cy0 + 0.19, cratePos.z, 0, -0.35, 0);
    dc.box(0.58, 0.05, 0.46, 0x7e5a3a, cratePos.x, cy0 + 0.39, cratePos.z, 0, -0.35, 0);
    dc.cyl(0.11, 0.13, 0.24, 0xc87450, cratePos.x - 0.12, cy0 + 0.53, cratePos.z + 0.05, 10);
    island.colliders.push({ type: 'circle', x: cratePos.x, z: cratePos.z, r: 0.38, tag: 'cabinCrate' });

    // 3. 灯塔岬角崖边：风化海岸木桩与垂坠麻绳栏杆
    const railPts = [[1.5, -5.6], [2.75, -6.1], [3.85, -6.8], [4.65, -7.8]];
    const postTops = [];
    for (const [px, pz] of railPts) {
      const py = gt(px, pz);
      dc.cyl(0.055, 0.072, 0.96, 0x86684e, px, py + 0.42, pz, 8);
      dc.coil(px, py + 0.72, pz, 0.068, 2.0, 0.02, 0.014, HEMP, 0.003);
      postTops.push([px, py + 0.72, pz]);
    }
    for (let i = 0; i < postTops.length - 1; i++) {
      const a = postTops[i], b = postTops[i + 1], pts = [];
      for (let j = 0; j <= 8; j++) {
        const t = j / 8;
        pts.push([THREE.MathUtils.lerp(a[0], b[0], t), THREE.MathUtils.lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * 0.14, THREE.MathUtils.lerp(a[2], b[2], t)]);
      }
      dc.tube(pts, 0.015, HEMP2, 16, 5);
    }

    const propMesh = dc.build('drift');
    propMesh.castShadow = propMesh.receiveShadow = true;
    dress.add(propMesh);

    // 4. 苔石花坛镶边（柔化木屋前草坡硬边、篝火后方沙草交界、灯塔岩脚修补）
    const stoneG = new Geo();
    const sCol = rockColor(0xa69884, 0.32);
    const addRock = (x, z, sx, sy, sz, ry) => {
      const y = gt(x, z);
      stoneG.add(shoreRockGeo(17, 2), M4(x, y - sy * 0.28, z, sx, sy, sz, ry), sCol);
    };
    for (const [lx, lz, sx, sy, sz, ry] of [
      [-1.7, 2.2, 0.42, 0.24, 0.34, 0.3], [-1.1, 2.45, 0.38, 0.22, 0.32, 1.1], [-0.5, 2.55, 0.34, 0.18, 0.28, 2.2],
      [1.0, 2.45, 0.38, 0.22, 0.32, 0.8], [1.65, 2.3, 0.44, 0.26, 0.36, 1.7], [2.1, 1.6, 0.42, 0.24, 0.34, 2.6],
      [0.15, 3.15, 0.38, 0.09, 0.30, 0.2], [0.05, 3.85, 0.40, 0.09, 0.32, 1.3], [-0.15, 4.55, 0.36, 0.08, 0.28, 2.5],
    ]) {
      const w = island.cabinLocal(lx * K, 0, lz * K);
      addRock(w.x, w.z, sx, sy, sz, ry);
    }
    for (const [x, z, sx, sy, sz, ry] of [
      [-5.6, 5.1, 0.62, 0.38, 0.52, 0.5], [-4.3, 4.9, 0.55, 0.34, 0.46, 1.8], [-3.1, 5.2, 0.58, 0.36, 0.48, 2.9],
      [-6.8, 5.8, 0.50, 0.30, 0.44, 1.2], [-2.2, 5.6, 0.42, 0.26, 0.38, 0.4],
    ]) addRock(x, z, sx, sy, sz, ry);
    for (const [x, z, sx, sy, sz, ry] of [
      [3.6, -5.2, 0.95, 0.65, 0.85, 0.7], [4.2, -5.6, 0.78, 0.52, 0.72, 1.9], [2.9, -4.7, 0.68, 0.44, 0.62, 2.8],
      [-0.2, -6.5, 0.62, 0.40, 0.54, 1.1], [-3.9, -7.2, 0.75, 0.48, 0.66, 0.3],
    ]) addRock(x, z, sx, sy, sz, ry);
    const stoneM = new THREE.Mesh(stoneG.build(), solidMaterial('dressStone', { strata: 0.7, rock: 0.4 }));
    stoneM.castShadow = stoneM.receiveShadow = true;
    dress.add(stoneM);

    // 5. 灯塔岬角、木屋花园与篝火后坡的饱满灌木与海岸蕨类
    const q0 = new THREE.Quaternion(), p0 = new THREE.Vector3(), sc0 = new THREE.Vector3(), Y0 = new THREE.Vector3(0, 1, 0), c0 = new THREE.Color();
    const bushSpots = [
      [3.7, -5.5, 0.78], [4.6, -6.2, 0.85], [-4.3, -7.6, 0.92], [-4.8, -6.4, 0.75], [0.8, -5.4, 0.68],
      [3.2, 2.9, 0.72], [8.5, 1.8, 0.82], [8.2, -0.6, 0.78],
      [-6.4, 5.1, 0.82], [-3.6, 4.7, 0.72],
    ];
    const bMat = leafMaterial(island.wind, { amp: 0.04, key: 'dbush', cards: true, lake: 3, map: dabTexture() });
    dress.add(instanced(meadowBushGeo(2, 313), bMat, bushSpots, ([x, z, sc], i, m, im) => {
      q0.setFromAxisAngle(Y0, i * 1.7);
      m.compose(p0.set(x, gt(x, z) - 0.1, z), q0, sc0.set(sc * 1.15, sc * 0.8, sc));
      im.setColorAt(i, c0.setRGB(0.94 + (i % 3) * 0.05, 1.0, 0.88));
    }, { cast: true }));

    const fernPts = [
      [-5.1, 5.4, 0.78], [-3.8, 5.3, 0.72], [-6.1, 5.6, 0.70], [-2.8, 5.5, 0.66],
      [3.4, -4.9, 0.82], [4.1, -5.3, 0.74], [2.4, -5.1, 0.70], [-3.5, -6.9, 0.76],
      [4.2, 3.6, 0.75], [7.6, 2.8, 0.78], [5.1, 4.1, 0.68], [6.8, 3.5, 0.72],
    ];
    dress.add(instanced(fernGeo(97, 1.0), leafMaterial(island.wind, { amp: 0.05, key: 'dfern', cards: true }), fernPts, ([x, z, sc], i, m) => {
      q0.setFromAxisAngle(Y0, i * 2.1);
      m.compose(p0.set(x, gt(x, z) - 0.03, z), q0, sc0.setScalar(sc));
    }, { cast: false }));

    const fPts = [];
    const fCenters = [
      [4.6, 3.6, 0xf2d048], [6.4, 3.3, 0xfff6dc], [3.6, 3.2, 0xea947e], [7.3, 2.5, 0xa8b8e8],
      [2.6, -5.6, 0xf2d048], [3.5, -6.3, 0xfff6dc], [-0.4, -6.2, 0xf0cc50], [-3.4, -7.1, 0xa8b8e8],
    ];
    for (const [cx, cz, colHex] of fCenters) {
      for (let k = 0; k < 6; k++) {
        const a = k * 1.05 + cx, r = 0.25 + (k % 3) * 0.22;
        const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
        const y = gt(x, z);
        if (y > 0.6) fPts.push([x, y - 0.02, z, colHex]);
      }
    }
    const fMat = leafMaterial(island.wind, { amp: 0.1, key: 'dflower', tintMask: true });
    dress.add(instanced(flowerCluster('wild', { seed: 11, h: 0.36, pr: 0.048, n: 2, spread: 0.13 }), fMat, fPts, ([x, y, z, h], i, m, im) => {
      q0.setFromAxisAngle(Y0, i * 1.3);
      m.compose(p0.set(x, y, z), q0, sc0.setScalar(0.85 + (i % 4) * 0.12));
      im.setColorAt(i, c0.set(h));
    }, { cast: false }));
  }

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
