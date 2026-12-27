import * as THREE from 'three';
import { SCALE } from '../config/scale.js';

// 灯塔观景回廊：围绕灯室的环形木石平台
export function createLighthouseGallery(L, parent, groundAt, walkable) {
  const base = L.holder.position;
  const DECK = 5.8, RIN = 0.74, ROUT = 1.62;
  // 去掉原模型过窄的旧栏杆
  L.inner.traverse((o) => {
    if (!o.isMesh || !o.geometry.index) return;
    const p = o.geometry.attributes.position, idx = o.geometry.index.array, keep = [];
    for (let i = 0; i < idx.length; i += 3) {
      let x = 0, y = 0, z = 0;
      for (let k = 0; k < 3; k++) { x += p.getX(idx[i + k]); y += p.getY(idx[i + k]); z += p.getZ(idx[i + k]); }
      x /= 3; y /= 3; z /= 3;
      if (y > 5.8 && y < 6.36 && Math.hypot(x, z) > 0.78) continue;
      keep.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    o.geometry.setIndex(keep);
  });

  const g = new THREE.Group();
  g.name = 'lighthouseGallery';
  g.position.set(base.x, base.y + DECK, base.z);
  // 原灯塔门朝向局部 (0.7, 0.7)
  const doorYaw = L.yaw + Math.atan2(0.7, 0.72);
  g.rotation.y = doorYaw;
  parent.add(g);

  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x2 = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    const v = 0.85 + ((i * 37) % 10) / 40;
    x2.fillStyle = `rgb(${150 * v},${104 * v},${66 * v})`; x2.fillRect(0, i * 32, 256, 32);
    x2.fillStyle = 'rgba(50,28,12,.6)'; x2.fillRect(0, i * 32, 256, 2);
    for (let k = 0; k < 12; k++) { x2.fillStyle = 'rgba(60,30,10,.12)'; x2.fillRect(Math.random() * 256, i * 32 + Math.random() * 30, 60, 1.5); }
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 3);
  const wood = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x5a3e2a, roughness: 0.85 });
  const stone = new THREE.MeshStandardMaterial({ color: 0xb9ae9a, roughness: 1 });
  const red = new THREE.MeshStandardMaterial({ color: 0xa8483a, roughness: 0.8 });
  const add = (geo, m, x = 0, y = 0, z = 0, par = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par.add(o); return o; };

  // 平台
  const ring = new THREE.Shape(); ring.absarc(0, 0, ROUT + 0.06, 0, Math.PI * 2);
  const hole = new THREE.Path(); hole.absarc(0, 0, 0.6, 0, Math.PI * 2, true); ring.holes.push(hole);
  const deckGeo = new THREE.ExtrudeGeometry(ring, { depth: 0.1, bevelEnabled: false, curveSegments: 48 });
  deckGeo.rotateX(Math.PI / 2);
  add(deckGeo, wood);
  const under = new THREE.CylinderGeometry(ROUT + 0.02, 1.05, 0.32, 48, 1, true);
  add(under, stone, 0, -0.26, 0).material.side = THREE.DoubleSide;
  add(new THREE.TorusGeometry(ROUT + 0.06, 0.05, 8, 64).rotateX(Math.PI / 2), stone, 0, -0.05, 0);
  // 托架
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const b = add(new THREE.BoxGeometry(0.1, 0.1, 0.85), dark, Math.sin(a) * 1.3, -0.32, Math.cos(a) * 1.3);
    b.rotation.order = 'YXZ'; b.rotation.y = a; b.rotation.x = -0.55;
  }
  // 护栏
  const RH = 0.55;
  add(new THREE.TorusGeometry(ROUT, 0.04, 8, 72).rotateX(Math.PI / 2), dark, 0, RH, 0);
  add(new THREE.TorusGeometry(ROUT, 0.022, 6, 72).rotateX(Math.PI / 2), dark, 0, 0.16, 0);
  const N = 36;
  const bal = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.018, 0.018, RH, 6), dark, N);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; m4.makeTranslation(Math.sin(a) * ROUT, RH / 2, Math.cos(a) * ROUT); bal.setMatrixAt(i, m4); }
  bal.castShadow = true; g.add(bal);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    add(new THREE.CylinderGeometry(0.04, 0.045, RH + 0.06, 8), dark, Math.sin(a) * ROUT, (RH + 0.06) / 2, Math.cos(a) * ROUT);
    add(new THREE.SphereGeometry(0.055, 10, 8), red, Math.sin(a) * ROUT, RH + 0.08, Math.cos(a) * ROUT);
  }
  // 回廊门
  const door = new THREE.Group(); door.position.set(0, 0, 0.7); g.add(door);
  add(new THREE.BoxGeometry(0.5, 0.95, 0.06), dark, 0, 0.475, 0, door);
  add(new THREE.BoxGeometry(0.4, 0.86, 0.04), red, 0, 0.45, 0.03, door);
  add(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd8b060, roughness: 0.4 }), 0.13, 0.45, 0.07, door);
  g.updateMatrixWorld(true);

  const y = base.y + DECK;
  const dir = new THREE.Vector3(Math.sin(doorYaw), 0, Math.cos(doorYaw));
  const at = (r, a = 0) => new THREE.Vector3(base.x + Math.sin(doorYaw + a) * r, y, base.z + Math.cos(doorYaw + a) * r);
  const rMin = RIN + SCALE.child.radius + 0.04, rMax = ROUT - SCALE.child.radius - 0.06;

  // 塔底入口：沿门的方向找一块可走的地面
  let entry = null;
  for (let r = 1.9; r < 4.2 && !entry; r += 0.1) for (const a of [0, 0.15, -0.15, 0.3, -0.3, 0.45, -0.45, 0.6, -0.6]) {
    const px = base.x + Math.sin(doorYaw + a) * r, pz = base.z + Math.cos(doorYaw + a) * r;
    if (walkable(px, pz)) { entry = new THREE.Vector3(px, groundAt(px, pz), pz); break; }
  }
  if (!entry) entry = new THREE.Vector3(0.2, groundAt(0.2, -6.6), -6.6);

  return {
    group: g, y, doorYaw, dir, entry, at,
    top: at(1.3, 0.35),
    exit: at(1.05, 0),
    getTerrainHeight: () => y,
    canWalk(fx, fz, x, z) { const r = Math.hypot(x - base.x, z - base.z); return r >= rMin && r <= rMax; },
    // 镜头不穿进灯室
    occludes(p) {
      const r = Math.hypot(p.x - base.x, p.z - base.z), ly = p.y - y;
      if (ly > -0.4 && ly < 2.5 && r < 0.95) return true;
      if (ly < 0.15 && r < ROUT + 0.2) return true;
      return false;
    },
  };
}
