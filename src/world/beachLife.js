import * as THREE from 'three';
import { Craft } from './craft.js';
import { paintMaterial } from './painterly.js';
import { conchGeometry, scallopGeometry, sandDollarGeometry, clamGeometry } from './shells.js';
import { makeCrab, seaStarGeometry, creatureMaterial, blobTex } from './creatures.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Spots, groundNormal, hitsCollider } from './clearance.js';

let seed = 977;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function shellMaterial(rough = 0.7) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, side: THREE.DoubleSide });
  paintMaterial(m, 'soft');
  m.roughness = rough;
  return m;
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
    conch2: { geo: conchGeometry({ body: 0xf0e2d0, band: 0xc09080, lip: 0xe0a8a0, detail: 0.6 }), list: [], size: [0.04, 0.055] },
    scallop: { geo: scallopGeometry({ detail: 0.75 }), list: [], size: [0.04, 0.06] },
    scallop2: { geo: scallopGeometry({ base: 0xece0d8, band: 0xb8a0a0, detail: 0.75 }), list: [], size: [0.035, 0.055] },
    scallop3: { geo: scallopGeometry({ base: 0xf2e6d0, band: 0xd0a080, detail: 0.75 }), list: [], size: [0.035, 0.05] },
    star: { geo: seaStarGeometry(3, 0xb8684a, 0xe2b48e), list: [], size: [0.06, 0.08] },
    star2: { geo: seaStarGeometry(8, 0xa85e44, 0xd8a888), list: [], size: [0.055, 0.075] },
    star3: { geo: seaStarGeometry(14, 0xc4845a, 0xeccaa0), list: [], size: [0.055, 0.075] },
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
  // 按实际尺寸排布：互不重叠，避开螃蟹窝，并让小石子让位
  const homes = [[-2.3, 8.3], [-2.75, 8.05], [3.4, 9.0], [7.6, 7.9], [-7.2, 7.6], [-5.6, 8.1]];
  const spots = new Spots(0.4);
  const radiusOf = (K, k) => { const bb = K.geo.boundingBox; return Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) * 0.5 * k; };
  const all = [];
  for (const [name, K] of Object.entries(kinds)) for (const q of K.list) all.push([name, K, q, radiusOf(K, q[3])]);
  all.sort((a, b) => b[3] - a[3]);
  for (const K of Object.values(kinds)) K.list = [];
  for (const [, K, q, r] of all) {
    const [x, , z] = q;
    if (homes.some(([hx, hz]) => Math.hypot(hx - x, hz - z) < r + 0.16)) continue;
    if (hitsCollider(island.colliders, x, z, r + 0.03) || island.layerAt(x, z)) continue;
    if (spots.hit(x, z, r, 1.02)) continue;
    spots.add(x, z, r); q.push(r); K.list.push(q);
  }
  const scatter = island.beachScatter || [];
  const sm = new THREE.Matrix4(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (const im of scatter) {
    for (let i = 0; i < im.count; i++) {
      im.getMatrixAt(i, sm);
      const e = sm.elements, r = Math.hypot(e[0], e[1], e[2]) * 1.3;
      const rr = im.userData.len ? r * 0.5 : r;
      if (spots.hit(e[12], e[14], rr) || homes.some(([hx, hz]) => Math.hypot(hx - e[12], hz - e[14]) < rr + 0.15)) { im.setMatrixAt(i, zero); continue; }
      spots.add(e[12], e[14], rr);
    }
    im.instanceMatrix.needsUpdate = true;
  }
  const mat = shellMaterial();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3();
  const meshes = [];
  const starParts = [], shade = [], seaStars = [];
  for (const [name, K] of Object.entries(kinds)) {
    if (name.startsWith('star')) {
      // 海星逐顶点贴合沙面并微微陷入
      for (const [x, , z, k, r, rad] of K.list) {
        const g = K.geo.clone(), P = g.attributes.position, cs = Math.cos(r), sn = Math.sin(r);
        for (let i = 0; i < P.count; i++) {
          const lx = P.getX(i) * k, lz = P.getZ(i) * k, wx = x + lx * cs + lz * sn, wz = z - lx * sn + lz * cs;
          P.setXYZ(i, wx, terrain.at(wx, wz) + P.getY(i) * k - 0.001, wz);
        }
        g.computeVertexNormals();
        const Nn = g.attributes.normal;
        for (let i = 0; i < Nn.count; i++) { p.set(Nn.getX(i) * 0.5, Math.abs(Nn.getY(i)) + 0.6, Nn.getZ(i) * 0.5).normalize(); Nn.setXYZ(i, p.x, p.y, p.z); }
        starParts.push(g); shade.push([x, z, rad * 1.15]); seaStars.push([x, z, rad]);
      }
      continue;
    }
    for (const [x, , z, , , rad] of K.list) shade.push([x, z, rad * 1.3]);
    const im = new THREE.InstancedMesh(K.geo, mat, Math.max(1, K.list.length));
    im.count = K.list.length;
    const nrm = new THREE.Vector3(), tilt = new THREE.Quaternion();
    const bb = K.geo.boundingBox, hgt = bb.max.y - bb.min.y;
    K.list.forEach(([x, y, z, k, r, rad], i) => {
      groundNormal(terrain, x, z, Math.max(0.04, rad), nrm);
      tilt.setFromUnitVectors(up, nrm);
      q.setFromAxisAngle(up, r).premultiply(tilt);
      // 半埋进沙里，避免悬空
      const sink = name.startsWith('conch') ? 0.28 : name.startsWith('star') ? 0.2 : 0.3;
      m4.compose(p.set(x, y - hgt * k * sink - 0.002, z), q, s.setScalar(k)); im.setMatrixAt(i, m4);
    });
    im.castShadow = name.startsWith('conch') || name.startsWith('star');
    im.receiveShadow = true; im.computeBoundingSphere();
    im.name = 'shell_' + name;
    group.add(im); meshes.push(im);
  }

  const starMesh = new THREE.Mesh(mergeGeometries(starParts), creatureMaterial({ key: 'star', rim: 0.06 }));
  starMesh.name = 'seaStars'; starMesh.receiveShadow = true; group.add(starMesh);
  const shadeMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobTex(), color: 0x1a100a, transparent: true, opacity: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), Math.max(1, shade.length));
  shadeMesh.count = shade.length;
  const sn0 = new THREE.Vector3();
  shade.forEach(([x, z, r], i) => { groundNormal(terrain, x, z, r, sn0); m4.compose(p.set(x, terrain.at(x, z) + 0.003, z), q.setFromUnitVectors(up, sn0), s.set(r, 1, r)); shadeMesh.setMatrixAt(i, m4); });
  shadeMesh.renderOrder = 1; shadeMesh.computeBoundingSphere(); group.add(shadeMesh);

  // 螃蟹
  const crabs = homes.map(([hx, hz], i) => {
    let x = hx, z = hz;
    for (let t = 0; t < 200 && !sandy(x, z, 0.15); t++) { x = hx + (rnd() - 0.5) * 1.2; z = hz + (rnd() - 0.5) * 1.2; }
    const c = makeCrab(i);
    const k = 1.15 + (i % 3) * 0.1;
    c.root.scale.setScalar(k);
    group.add(c.root);
    const hole = burrow();
    hole.position.set(x + 0.3, terrain.at(x + 0.3, z - 0.22) - 0.004, z - 0.22);
    hole.scale.setScalar(1.0);
    group.add(hole);
    return { ...c, i, k, home: new THREE.Vector3(x, 0, z), pos: new THREE.Vector3(x, 0, z), hole, yaw: rnd() * 6.28, state: 'idle', t: rnd() * 2, target: new THREE.Vector3(x, 0, z), phase: 0, hide: 0, kick: 0, shy: i % 2 === 1 };
  });

  const ok = (x, z) => sandy(x, z, 0.05) && -shore.at(x, z) > 0.3;
  const crabR = (c) => 0.11 * c.k;
  const freeFor = (c, x, z) => {
    if (!ok(x, z) || spots.hit(x, z, crabR(c))) return false;
    for (const o of crabs) if (o !== c && o.hide < 0.5 && Math.hypot(o.pos.x - x, o.pos.z - z) < crabR(c) + crabR(o)) return false;
    return true;
  };
  function moveTo(c, tx, tz, sp, dt) {
    const dx = tx - c.pos.x, dz = tz - c.pos.z, d = Math.hypot(dx, dz);
    if (d < 0.02) return true;
    const st = Math.min(d, sp * dt);
    const nx = c.pos.x + dx / d * st, nz = c.pos.z + dz / d * st;
    if (!freeFor(c, nx, nz)) return true;
    c.pos.x = nx; c.pos.z = nz;
    // 横着走：身体侧面对准移动方向
    let want = Math.atan2(dx, dz) + Math.PI / 2;
    let diff = Math.atan2(Math.sin(want - c.yaw), Math.cos(want - c.yaw));
    if (Math.abs(diff) > Math.PI / 2) diff = Math.atan2(Math.sin(diff + Math.PI), Math.cos(diff + Math.PI));
    c.yaw += diff * Math.min(1, dt * 10);
    c.phase += st * 90;
    return false;
  }

  const cn = new THREE.Vector3(), cq = new THREE.Quaternion();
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
          if (freeFor(c, c.pos.x + dx * 0.15, c.pos.z + dz * 0.15)) { moveTo(c, c.pos.x + dx, c.pos.z + dz, 1.5, dt); moved = true; break; }
        }
        c.kick -= dt;
        if (c.kick <= 0) { c.kick = 0.12; dust?.puff(c.pos.x, c.pos.z, -ax / al, -az / al, 1, 0.35); }
        if (!moved) { c.state = 'burrow'; c.t = 0.5; }
        else if (c.t <= 0 && bd > 2.8) { c.state = 'idle'; c.t = 1.5; }
      } else if (c.state === 'idle') {
        if (c.t <= 0) {
          const a = rnd() * 6.28, r = 0.2 + rnd() * 0.6;
          c.target.set(c.home.x + Math.cos(a) * r, 0, c.home.z + Math.sin(a) * r);
          for (let n = 0; n < 8 && !freeFor(c, c.target.x, c.target.z); n++) { const a2 = rnd() * 6.28; c.target.set(c.home.x + Math.cos(a2) * r, 0, c.home.z + Math.sin(a2) * r); }
          c.state = 'walk'; c.t = 4;
        }
      } else if (c.state === 'walk') {
        if (moveTo(c, c.target.x, c.target.z, 0.28, dt) || c.t <= 0) { c.state = 'idle'; c.t = 0.8 + rnd() * 2.5; }
      }
      const moving = before.distanceToSquared(c.pos) > 1e-9 || c.frozen;
      c.hide += ((c.state === 'hide' ? 1 : 0) - c.hide) * Math.min(1, dt * (c.state === 'hide' ? 9 : 3));
      const y = terrain.at(c.pos.x, c.pos.z);
      c.root.position.set(c.pos.x, y - c.hide * 0.13 * c.k, c.pos.z);
      groundNormal(terrain, c.pos.x, c.pos.z, 0.08, cn);
      c.root.quaternion.setFromAxisAngle(up, c.yaw).premultiply(cq.setFromUnitVectors(up, cn));
      c.root.visible = c.hide < 0.97;
      c.shadow.visible = c.hide < 0.1;
      c.hole.visible = c.hide > 0.02 || c.state === 'burrow' || c.state === 'emerge';
      c.body.position.y = moving ? Math.abs(Math.sin(c.phase)) * 0.003 : Math.sin(t * 2 + c.i) * 0.0008;
      c.body.rotation.z = moving ? Math.sin(c.phase) * 0.04 : 0;
      for (const l of c.legs) {
        const ph = c.phase + l.i * 1.6 + (l.s > 0 ? 0 : Math.PI);
        const idle = Math.max(0, Math.sin(t * 0.7 + c.i * 3 + l.i * 2.1 + l.s) - 0.93) * 4;
        l.m.rotation.z = moving ? l.s * Math.max(0, Math.sin(ph)) * 0.14 : l.s * idle * 0.15;
        l.m.rotation.y = l.base + (moving ? Math.cos(ph) * 0.22 : idle * 0.1);
      }
      c.claws.forEach((m, j) => {
        const wave = c.state === 'flee' ? 0.45 : Math.max(0, Math.sin(t * 1.1 + c.i * 2 + j * 1.7)) * 0.25;
        m.rotation.x = -wave;
        m.rotation.y = (j ? 1 : -1) * Math.sin(t * 0.8 + c.i + j) * 0.08;
        m.userData.finger.rotation.z = (j ? -1 : 1) * Math.max(0, Math.sin(t * 2.2 + c.i + j)) * 0.35;
      });
    }
  }

  function reset() {
    for (const c of crabs) { c.pos.copy(c.home); c.state = 'idle'; c.t = 0.5; c.hide = 0; c.frozen = false; }
  }
  update(0, 0, null);
  return { group, crabs, meshes, seaStars, clusters, showcase, update, reset, count: placed.length, sandy, spots, freeFor };
}
