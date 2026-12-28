import * as THREE from 'three';
import { Craft } from './craft.js';
import { paintMaterial } from './painterly.js';
import { conchGeometry, scallopGeometry, starfishGeometry, sandDollarGeometry, clamGeometry } from './shells.js';

let seed = 977;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function shellMaterial(rough = 0.7) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, side: THREE.DoubleSide });
  paintMaterial(m, 'soft');
  m.roughness = rough;
  return m;
}

// 小沙蟹：圆润甲壳、眼柄、双螯与八条步足
function makeCrab(hue) {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const shellC = new THREE.Color(0xf08a5a).offsetHSL(hue, 0, 0);
  const dark = shellC.clone().offsetHSL(-0.01, 0.05, -0.1);
  const pale = new THREE.Color(0xfbe0c0);
  const c = new Craft();
  c.ball(0.05, shellC, 0, 0.032, 0, 1.35, 0.62, 1.0, 16);
  c.ball(0.044, pale, 0, 0.022, 0.004, 1.25, 0.45, 0.95, 12);
  for (const [x, z, r] of [[-0.025, -0.01, 0.008], [0.022, -0.014, 0.007], [0, 0.008, 0.006], [-0.04, 0.01, 0.005], [0.042, 0.008, 0.005]]) c.ball(r, dark, x, 0.06 - Math.abs(x) * 0.3, z, 1, 0.5, 1, 6);
  for (const s of [-1, 1]) {
    c.cyl(0.004, 0.005, 0.026, shellC, s * 0.018, 0.064, 0.032, 6, 0.2, 0, -s * 0.15);
    c.ball(0.011, 0xfffaf0, s * 0.02, 0.08, 0.035, 1, 1, 1, 10);
    c.ball(0.0065, 0x1e1410, s * 0.021, 0.081, 0.044, 1, 1.1, 0.7, 8);
    c.ball(0.0022, 0xffffff, s * 0.021 + 0.002, 0.084, 0.049, 1, 1, 1, 4);
    c.ball(0.007, 0xff9a8a, s * 0.036, 0.036, 0.04, 1, 0.6, 0.5, 6);
  }
  c.box(0.012, 0.003, 0.003, 0x6a2a1a, 0, 0.03, 0.05);
  body.add(c.build('soft'));
  const claws = [-1, 1].map((s) => {
    const k = new Craft();
    k.cyl(0.006, 0.007, 0.03, shellC, 0, 0, 0.012, 6, Math.PI / 2);
    k.ball(0.016, shellC, s * 0.004, 0.004, 0.034, 1.0, 0.85, 1.25, 10);
    k.ball(0.007, dark, s * 0.004, 0.011, 0.054, 0.8, 0.7, 1.5, 6);
    k.ball(0.006, dark, s * 0.004, -0.002, 0.052, 0.8, 0.7, 1.4, 6);
    const m = k.build('soft');
    m.position.set(s * 0.045, 0.03, 0.03);
    m.rotation.y = s * 0.35;
    body.add(m);
    return m;
  });
  const legs = [];
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const k = new Craft();
    k.tube([[0, 0, 0], [s * 0.022, 0.012, 0], [s * 0.04, -0.004, 0], [s * 0.046, -0.026, 0]], 0.0042, i % 2 ? shellC : dark, 6, 4);
    const m = k.build('soft', { cast: false });
    m.position.set(s * 0.05, 0.026, 0.022 - i * 0.016);
    m.rotation.y = s * (0.5 - i * 0.33);
    body.add(m);
    legs.push({ m, s, i, base: m.rotation.y });
  }
  root.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
  return { root, body, claws, legs };
}

function burrow() {
  const c = new Craft();
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2, r = 0.07 + ((i * 7) % 3) * 0.006;
    c.ball(0.02 + (i % 4) * 0.004, 0xd6b48c, Math.cos(a) * r, 0.0, Math.sin(a) * r, 1.2, 0.35, 1.1, 6);
  }
  c.add(new THREE.CircleGeometry(0.06, 18).rotateX(-Math.PI / 2), 0x9a7a58, 0, 0.004, 0);
  const m = c.build('soft', { cast: false });
  return m;
}

export function createBeachLife(island, dust) {
  seed = 977;
  const { terrain } = island;
  const shore = island.beach.coreShore;
  const group = new THREE.Group(); group.name = 'beachLife';
  island.group.add(group);

  const clear = (x, z, r = 0) => {
    if (Math.abs(x) < 1.9 + r && z > island.pierRect.z0 - 0.6) return false;
    for (const c of island.colliders) {
      const rr = c.type === 'circle' ? c.r : Math.hypot(c.hx, c.hz);
      if (Math.hypot(x - c.x, z - c.z) < rr + 0.1 + r) return false;
    }
    return true;
  };
  const sandy = (x, z, r = 0) => island.isSand(x, z) && terrain.normalY(x, z, 0.12) > 0.88 && clear(x, z, r) && -shore.at(x, z) > 0.25;

  // 贝壳群落：沿潮线成簇散落
  const kinds = {
    conch: { geo: conchGeometry({ detail: 0.6 }), list: [], size: [0.045, 0.065] },
    conch2: { geo: conchGeometry({ body: 0xf8e8d8, band: 0xd88a8a, lip: 0xff9aa8, detail: 0.6 }), list: [], size: [0.04, 0.055] },
    scallop: { geo: scallopGeometry({ detail: 0.75 }), list: [], size: [0.04, 0.06] },
    scallop2: { geo: scallopGeometry({ base: 0xf2dcea, band: 0xc89ac8, detail: 0.75 }), list: [], size: [0.035, 0.055] },
    scallop3: { geo: scallopGeometry({ base: 0xfff0d8, band: 0xf0b080, detail: 0.75 }), list: [], size: [0.035, 0.05] },
    star: { geo: starfishGeometry({ detail: 0.7 }), list: [], size: [0.06, 0.085] },
    star2: { geo: starfishGeometry({ base: 0xc8603a, bump: 0xf0b088, detail: 0.7 }), list: [], size: [0.055, 0.075] },
    star3: { geo: starfishGeometry({ base: 0xf29a5a, bump: 0xffe0b0, detail: 0.7 }), list: [], size: [0.055, 0.08] },
    dollar: { geo: sandDollarGeometry(), list: [], size: [0.03, 0.042] },
    clam: { geo: clamGeometry({ detail: 0.7 }), list: [], size: [0.022, 0.034] },
    clam2: { geo: clamGeometry({ base: 0xf8ece0, band: 0xe0a890, detail: 0.7 }), list: [], size: [0.022, 0.032] },
  };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const placed = [];
  const put = (k, x, z, s) => {
    if (!sandy(x, z)) return false;
    if (placed.some((p) => Math.hypot(p[0] - x, p[1] - z) < 0.11)) return false;
    const K = kinds[k];
    K.list.push([x, terrain.at(x, z), z, s ?? K.size[0] + rnd() * (K.size[1] - K.size[0]), rnd() * 6.28]);
    placed.push([x, z]);
    return true;
  };
  const clusters = [];
  for (let t = 0; t < 4000 && clusters.length < 26; t++) {
    const x = (rnd() * 2 - 1) * 11, z = 4 + rnd() * 7;
    const sd = -shore.at(x, z);
    if (sd < 0.4 || sd > 2.4 || !sandy(x, z, 0.1)) continue;
    if (clusters.some((c) => Math.hypot(c[0] - x, c[1] - z) < 1.1)) continue;
    clusters.push([x, z]);
  }
  for (const [cx, cz] of clusters) {
    const n = 4 + Math.floor(rnd() * 5);
    for (let i = 0; i < n; i++) {
      const a = rnd() * 6.28, d = 0.08 + rnd() * 0.45;
      put(pick(['conch', 'conch2', 'scallop', 'scallop', 'scallop2', 'scallop3', 'clam', 'clam2', 'dollar']), cx + Math.cos(a) * d, cz + Math.sin(a) * d);
    }
    if (rnd() < 0.6) put(pick(['star', 'star2', 'star3']), cx + (rnd() - 0.5) * 0.6, cz + (rnd() - 0.5) * 0.6);
  }
  for (let t = 0; t < 3000; t++) {
    const x = (rnd() * 2 - 1) * 11, z = 4 + rnd() * 7;
    const sd = -shore.at(x, z);
    if (sd > 0.3 && sd < 1.1 && rnd() < 0.08) put(pick(['dollar', 'clam', 'clam2', 'scallop']), x, z);
  }
  // 螃蟹窝旁的一小簇贝壳
  const showcase = { x: -2.3, z: 8.3 };
  const ring = [['conch', -0.28, 0.12, 0.07], ['scallop', 0.22, 0.22, 0.065], ['star', -0.12, 0.32, 0.09], ['scallop2', 0.34, -0.02, 0.055], ['dollar', 0.08, 0.36, 0.045], ['clam', -0.36, 0.3, 0.035], ['conch2', 0.42, 0.3, 0.055], ['scallop3', -0.42, -0.05, 0.055], ['clam2', 0.2, 0.42, 0.03]];
  ring.forEach(([k, dx, dz, s], ri) => {
    const x = showcase.x + dx, z = showcase.z + dz;
    for (const K of Object.values(kinds)) K.list = K.list.filter((q) => Math.hypot(q[0] - x, q[2] - z) > 0.1);
    kinds[k].list.push([x, terrain.at(x, z), z, s, k.startsWith('conch') ? 0.5 + ri * 0.4 : rnd() * 6.28]);
  });
  for (const K of Object.values(kinds)) K.list = K.list.filter((q) => Math.hypot(q[0] - showcase.x, q[2] - showcase.z) > 0.16);
  const mat = shellMaterial();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3();
  const meshes = [];
  for (const [name, K] of Object.entries(kinds)) {
    const im = new THREE.InstancedMesh(K.geo, mat, Math.max(1, K.list.length));
    im.count = K.list.length;
    K.list.forEach(([x, y, z, k, r], i) => { m4.compose(p.set(x, y - k * 0.04, z), q.setFromAxisAngle(up, r), s.setScalar(k)); im.setMatrixAt(i, m4); });
    im.castShadow = name.startsWith('conch') || name.startsWith('star');
    im.receiveShadow = true; im.computeBoundingSphere();
    im.name = 'shell_' + name;
    group.add(im); meshes.push(im);
  }

  // 螃蟹
  const homes = [[-2.3, 8.3], [-2.75, 8.05], [3.4, 9.0], [7.6, 7.9], [-7.2, 7.6], [-5.6, 8.1]];
  const crabs = homes.map(([hx, hz], i) => {
    let x = hx, z = hz;
    for (let t = 0; t < 200 && !sandy(x, z, 0.15); t++) { x = hx + (rnd() - 0.5) * 1.2; z = hz + (rnd() - 0.5) * 1.2; }
    const c = makeCrab((i % 3 - 1) * 0.012);
    const k = 1.25 + (i % 3) * 0.12;
    c.root.scale.setScalar(k);
    group.add(c.root);
    const hole = burrow();
    hole.position.set(x + 0.3, terrain.at(x + 0.3, z - 0.22) - 0.004, z - 0.22);
    hole.scale.setScalar(1.0);
    group.add(hole);
    return { ...c, i, k, home: new THREE.Vector3(x, 0, z), pos: new THREE.Vector3(x, 0, z), hole, yaw: rnd() * 6.28, state: 'idle', t: rnd() * 2, target: new THREE.Vector3(x, 0, z), phase: 0, hide: 0, kick: 0, shy: i % 2 === 1 };
  });

  const ok = (x, z) => sandy(x, z, 0.05) && -shore.at(x, z) > 0.3;
  function moveTo(c, tx, tz, sp, dt) {
    const dx = tx - c.pos.x, dz = tz - c.pos.z, d = Math.hypot(dx, dz);
    if (d < 0.02) return true;
    const st = Math.min(d, sp * dt);
    const nx = c.pos.x + dx / d * st, nz = c.pos.z + dz / d * st;
    if (!ok(nx, nz)) return true;
    c.pos.x = nx; c.pos.z = nz;
    // 横着走：身体侧面对准移动方向
    let want = Math.atan2(dx, dz) + Math.PI / 2;
    let diff = Math.atan2(Math.sin(want - c.yaw), Math.cos(want - c.yaw));
    if (Math.abs(diff) > Math.PI / 2) diff = Math.atan2(Math.sin(diff + Math.PI), Math.cos(diff + Math.PI));
    c.yaw += diff * Math.min(1, dt * 10);
    c.phase += st * 90;
    return false;
  }

  function update(dt, t, boy) {
    for (const c of crabs) {
      const bd = boy ? Math.hypot(boy.x - c.pos.x, boy.z - c.pos.z) : 99;
      const before = c.pos.clone();
      c.t -= dt;
      if (c.frozen) { /* 验收时定格 */ }
      else if (c.state === 'hide') {
        const hd = boy ? Math.hypot(boy.x - c.hole.position.x, boy.z - c.hole.position.z) : 99;
        if (hd > 2.8 && c.t <= 0) { c.state = 'emerge'; c.t = 0.8; }
      } else if (c.state === 'emerge') {
        if (bd < 2.2) { c.state = 'hide'; c.t = 1.5; }
        else if (c.t <= 0) { c.state = 'idle'; c.t = 0.6; }
      } else if (bd < 2.2 && c.state !== 'flee' && c.state !== 'burrow') {
        const hd = Math.hypot(c.hole.position.x - c.pos.x, c.hole.position.z - c.pos.z);
        c.state = c.shy && hd < 1.6 ? 'burrow' : 'flee';
        c.t = 1.2;
      } else if (c.state === 'burrow') {
        if (moveTo(c, c.hole.position.x, c.hole.position.z, 1.5, dt) || c.t < -1) {
          if (Math.hypot(c.hole.position.x - c.pos.x, c.hole.position.z - c.pos.z) < 0.06) { c.state = 'hide'; c.t = 1.8; dust?.puff(c.pos.x, c.pos.z, 0, 0, 3, 0.4); }
          else { c.state = 'flee'; c.t = 1; }
        }
      } else if (c.state === 'flee') {
        const ax = c.pos.x - boy.x, az = c.pos.z - boy.z, al = Math.hypot(ax, az) || 1;
        let moved = false;
        for (const a of [0, 0.6, -0.6, 1.2, -1.2]) {
          const ca = Math.cos(a), sa = Math.sin(a);
          const dx = (ax * ca - az * sa) / al, dz = (ax * sa + az * ca) / al;
          if (ok(c.pos.x + dx * 0.15, c.pos.z + dz * 0.15)) { moveTo(c, c.pos.x + dx, c.pos.z + dz, 1.5, dt); moved = true; break; }
        }
        c.kick -= dt;
        if (c.kick <= 0) { c.kick = 0.12; dust?.puff(c.pos.x, c.pos.z, -ax / al, -az / al, 1, 0.35); }
        if (!moved) { c.state = 'burrow'; c.t = 0.5; }
        else if (c.t <= 0 && bd > 2.8) { c.state = 'idle'; c.t = 1.5; }
      } else if (c.state === 'idle') {
        if (c.t <= 0) {
          const a = rnd() * 6.28, r = 0.2 + rnd() * 0.6;
          c.target.set(c.home.x + Math.cos(a) * r, 0, c.home.z + Math.sin(a) * r);
          c.state = 'walk'; c.t = 4;
        }
      } else if (c.state === 'walk') {
        if (moveTo(c, c.target.x, c.target.z, 0.28, dt) || c.t <= 0) { c.state = 'idle'; c.t = 0.8 + rnd() * 2.5; }
      }
      const moving = before.distanceToSquared(c.pos) > 1e-9 || c.frozen;
      c.hide += ((c.state === 'hide' ? 1 : 0) - c.hide) * Math.min(1, dt * (c.state === 'hide' ? 9 : 3));
      const y = terrain.at(c.pos.x, c.pos.z);
      c.root.position.set(c.pos.x, y - c.hide * 0.13 * c.k, c.pos.z);
      c.root.rotation.y = c.yaw;
      c.root.visible = c.hide < 0.97;
    c.hole.visible = c.hide > 0.02 || c.state === 'burrow' || c.state === 'emerge';
      c.body.position.y = moving ? Math.abs(Math.sin(c.phase)) * 0.004 : Math.sin(t * 2 + c.i) * 0.001;
      for (const l of c.legs) {
        const ph = c.phase + l.i * 1.6 + (l.s > 0 ? 0 : Math.PI);
        l.m.rotation.z = moving ? l.s * Math.max(0, Math.sin(ph)) * 0.35 : 0;
        l.m.rotation.y = l.base + (moving ? Math.cos(ph) * 0.25 : 0);
      }
      c.claws.forEach((m, j) => {
        const wave = c.state === 'flee' ? 0.5 : Math.max(0, Math.sin(t * 1.3 + c.i * 2 + j)) * 0.35;
        m.rotation.x = -wave;
      });
    }
  }

  function reset() {
    for (const c of crabs) { c.pos.copy(c.home); c.state = 'idle'; c.t = 0.5; c.hide = 0; c.frozen = false; }
  }
  update(0, 0, null);
  return { group, crabs, meshes, clusters, showcase, update, reset, count: placed.length, sandy };
}
