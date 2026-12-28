import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintMaterial } from './painterly.js';

// 把许多小零件合并成一个带顶点色的网格，控制绘制次数
export class Craft {
  constructor() { this.parts = []; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));
    g.applyMatrix4(m);
    const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    this.parts.push(g);
    return this;
  }
  box(w, h, d, color, x, y, z, ry = 0, rx = 0, rz = 0) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz); }
  cyl(r0, r1, h, color, x, y, z, seg = 12, rx = 0, ry = 0, rz = 0) { return this.add(new THREE.CylinderGeometry(r0, r1, h, seg), color, x, y, z, rx, ry, rz); }
  ball(r, color, x, y, z, sx = 1, sy = 1, sz = 1, seg = 10) { return this.add(new THREE.SphereGeometry(r, seg, Math.max(4, seg >> 1)), color, x, y, z, 0, 0, 0, sx, sy, sz); }
  tube(points, r, color, seg = 16, rad = 5) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return this.add(new THREE.TubeGeometry(curve, seg, r, rad, false), color);
  }
  coil(cx, cy, cz, R, turns, pitch, r, color, wobble = 0) {
    const pts = [], n = Math.ceil(turns * 14);
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * turns * Math.PI * 2;
      const rr = R + Math.sin(a * 3) * wobble;
      pts.push([cx + Math.cos(a) * rr, cy + t * turns * pitch + Math.sin(a * 2) * wobble, cz + Math.sin(a) * rr]);
    }
    return this.tube(pts, r, color, n * 2, 5);
  }
  build(kind = 'soft', { cast = true, side = THREE.FrontSide } = {}) {
    const geo = mergeGeometries(this.parts);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side });
    paintMaterial(mat, kind);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = cast; mesh.receiveShadow = true;
    return mesh;
  }
}

export function softGlow() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,255,255,.55)');
  gr.addColorStop(0.4, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

let glowTex = null;
export function halo(color, size, opacity = 0.4) {
  glowTex ||= softGlow();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  s.scale.setScalar(size); s.renderOrder = 7;
  return s;
}

// 小灯笼：铁框 + 暖光玻璃
export function lantern(craft, x, y, z, s = 1) {
  const iron = 0x4a3a30, brass = 0x9a7444;
  craft.cyl(0.07 * s, 0.08 * s, 0.025 * s, iron, x, y, z, 8);
  craft.cyl(0.012 * s, 0.09 * s, 0.07 * s, iron, x, y + 0.21 * s, z, 8);
  craft.cyl(0.085 * s, 0.085 * s, 0.018 * s, brass, x, y + 0.17 * s, z, 8);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    craft.box(0.012 * s, 0.16 * s, 0.012 * s, iron, x + Math.cos(a) * 0.065 * s, y + 0.09 * s, z + Math.sin(a) * 0.065 * s);
  }
  craft.add(new THREE.TorusGeometry(0.025 * s, 0.006 * s, 5, 12), iron, x, y + 0.265 * s, z);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.055 * s, 0.055 * s, 0.15 * s, 8), new THREE.MeshBasicMaterial({ color: 0xffc070, toneMapped: false }));
  glass.position.set(x, y + 0.09 * s, z);
  return glass;
}
