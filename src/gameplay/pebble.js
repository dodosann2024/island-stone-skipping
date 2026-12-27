import * as THREE from 'three';

// 河水磨圆的扁卵石：直径约 5.5cm，厚约 1.6cm
export const PEBBLE = { diameter: 0.055, thickness: 0.016 };

export function createPebble() {
  const g = new THREE.SphereGeometry(1, 28, 16);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const base = new THREE.Color(0x9a8c7c), dark = new THREE.Color(0x756a60), light = new THREE.Color(0xb8ab9a);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const a = Math.atan2(z, x);
    const edge = 1 + 0.07 * Math.sin(a * 2 + 0.4) + 0.04 * Math.sin(a * 3 + 1.7);
    // 扁平圆润的截面
    const yy = Math.sign(y) * Math.pow(Math.abs(y), 0.8);
    const r = PEBBLE.diameter / 2;
    p.setXYZ(i, x * r * edge, yy * PEBBLE.thickness / 2 + 0.0008 * x, z * r * 0.84 * edge);
    const n = 0.5 + 0.5 * Math.sin(x * 9.1 + z * 7.3 + y * 5.0) * Math.sin(z * 13.0 - x * 4.0);
    c.copy(dark).lerp(base, 0.55 + 0.45 * n).lerp(light, Math.max(0, y) * 0.25);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0 }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
