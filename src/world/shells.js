import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// 雕塑感的海滨贝壳与海星，单位尺寸约 1，带顶点色
const C = (h) => new THREE.Color(h);

function grid(nu, nv, fn, { closeU = false, flip = false } = {}) {
  const pos = [], col = [], idx = [];
  const out = { p: new THREE.Vector3(), c: new THREE.Color() };
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    fn(i / nu, j / nv, out);
    pos.push(out.p.x, out.p.y, out.p.z); col.push(out.c.r, out.c.g, out.c.b);
  }
  const W = nu + 1;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
    if (flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (closeU) {
    const n = g.attributes.normal;
    for (let j = 0; j <= nv; j++) {
      const a = j * W, b = a + nu;
      const v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize();
      n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z);
    }
  }
  return g;
}

function merge(list) {
  const parts = list.map((g) => {
    const q = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'color'].includes(k)) q.deleteAttribute(k);
    return q;
  });
  return mergeGeometries(parts);
}

function tint(g, color, m) {
  const q = g.index ? g.toNonIndexed() : g.clone();
  if (m) q.applyMatrix4(m);
  const c = C(color), n = q.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  q.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return q;
}

function ground(g) {
  g.computeBoundingBox();
  const b = g.boundingBox;
  g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
  g.computeBoundingBox(); g.computeBoundingSphere();
  return g;
}

// 螺旋海螺：锥形螺塔、带棱的体螺层与外翻的珊瑚粉壳口
export function conchGeometry({ body = 0xf3e2c8, band = 0xc98a62, lip = 0xf2a0a0, detail = 1 } = {}) {
  const B = C(body), D = C(band), L = C(lip);
  const nu = Math.round(28 * detail), nv = Math.round(48 * detail);
  // 沿 y 轴：0 为螺尖，1 为前水管
  const prof = (v) => {
    const spire = 0.03 + 0.5 * Math.pow(Math.min(1, v / 0.62), 1.15);
    const taper = v > 0.62 ? Math.pow(1 - (v - 0.62) / 0.38, 0.75) : 1;
    return spire * taper + 0.015;
  };
  const shell = grid(nu, nv, (u, v, o) => {
    const a = u * Math.PI * 2;
    const whorl = v * 6.5 - u;
    const wf = whorl - Math.floor(whorl);
    const bulge = Math.sin(wf * Math.PI);
    const spireK = 1 - THREE.MathUtils.smoothstep(v, 0.55, 0.7);
    const ribs = Math.sin(a * 12) * 0.04 * (1 - spireK * 0.5);
    const knob = Math.pow(Math.max(0, Math.sin(a * 8)), 4) * Math.exp(-Math.pow((v - 0.6) / 0.04, 2)) * 0.16;
    const r = prof(v) * (1 + spireK * (bulge * 0.22 - 0.08) + ribs + knob);
    o.p.set(Math.cos(a) * r, 1.8 * (1 - v), Math.sin(a) * r);
    const seam = (1 - THREE.MathUtils.smoothstep(Math.min(wf, 1 - wf), 0, 0.12)) * spireK;
    const stripe = THREE.MathUtils.smoothstep(0.5 + 0.5 * Math.sin(v * 40 + a * 2), 0.55, 0.9);
    const fleck = THREE.MathUtils.smoothstep(Math.sin(a * 7 + v * 23) * Math.sin(v * 31 - a * 3), 0.3, 0.7);
    o.c.copy(B).lerp(D, Math.min(1, stripe * 0.55 + fleck * 0.5 + seam * 0.6));
  }, { closeU: true });
  // 壳口与外唇
  const mouth = grid(Math.round(20 * detail), 8, (u, v, o) => {
    const t = u * Math.PI * 2;
    const cy = 1.8 * (1 - 0.74);
    const rx = 0.2, ry = 0.36;
    const k = 1.25 - v * 1.2;
    const x = Math.cos(t) * rx * k, y = cy + Math.sin(t) * ry * k;
    const surf = prof(1 - y / 1.8);
    const zz = Math.sqrt(Math.max(0.002, surf * surf - x * x)) + 0.03 - v * 0.08;
    o.p.set(x, y, zz);
    o.c.copy(L).lerp(C(0x9a4050), THREE.MathUtils.smoothstep(v, 0.2, 1) * 0.85);
  }, { closeU: true, flip: true });
  const g = merge([shell, mouth]);
  // 侧躺：螺尖略低，壳口朝向斜上方
  g.rotateZ(Math.PI / 2 + 0.12);
  g.rotateX(-0.9);
  return ground(g);
}

// 扇贝：放射状棱脊的扇形壳
export function scallopGeometry({ base = 0xf6e4cc, band = 0xe8a088, detail = 1 } = {}) {
  const B = C(base), D = C(band);
  const ribs = 11;
  const nu = Math.round(ribs * 4 * detail), nv = Math.round(10 * detail);
  const span = 1.15;
  const fan = grid(nu, nv, (u, v, o) => {
    const a = (u - 0.5) * 2 * span;
    const rib = Math.cos(u * ribs * Math.PI * 2);
    const R = 1 - 0.18 * Math.pow(Math.abs(u - 0.5) * 2, 2) + rib * 0.025;
    const r = 0.04 + v * R;
    const dome = Math.sin(Math.min(1, v) * Math.PI * 0.92) * 0.32 * (1 - Math.pow(Math.abs(u - 0.5) * 2, 3) * 0.7);
    const h = dome + rib * 0.05 * v + 0.02;
    o.p.set(Math.sin(a) * r, Math.max(0, h) * (1 - THREE.MathUtils.smoothstep(v, 0.94, 1) * 0.8), Math.cos(a) * r);
    const ring = 0.5 + 0.5 * Math.sin(v * 16);
    o.c.copy(B).lerp(D, (0.25 + 0.45 * THREE.MathUtils.smoothstep(ring, 0.4, 0.9)) * (0.5 + 0.5 * v));
    o.c.multiplyScalar(0.86 + 0.14 * (rib * 0.5 + 0.5));
  }, { flip: true });
  const ear = new THREE.CylinderGeometry(0.16, 0.2, 0.06, 3);
  const ears = [-1, 1].map((s) => tint(ear, base, new THREE.Matrix4().compose(new THREE.Vector3(s * 0.16, 0.04, -0.02), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s * 0.5, 0)), new THREE.Vector3(1.3, 1, 0.8))));
  return ground(merge([fan, ...ears]));
}

// 海星：五条圆润渐细、微微弯曲的腕，表面带小凸点
export function starfishGeometry({ base = 0xe0644a, bump = 0xffc49a, detail = 1 } = {}) {
  const B = C(base), P = C(bump), Dk = B.clone().multiplyScalar(0.7);
  const nu = Math.round(80 * detail), nv = Math.round(12 * detail);
  const armR = (a) => {
    const k = Math.pow(Math.abs(Math.cos(a * 2.5)), 1.6);
    return 0.36 + 0.64 * k;
  };
  const curl = (a, r) => a + 0.18 * r * r;
  const top = grid(nu, nv, (u, v, o) => {
    const a = u * Math.PI * 2;
    const R = armR(a);
    const r = v * R;
    const aa = curl(a, r);
    const thick = 0.36 * Math.pow(1 - v * 0.8, 0.7);
    const y = 0.02 + thick * Math.sqrt(Math.max(0, 1 - v * v)) + 0.03 * Math.sin(v * Math.PI);
    o.p.set(Math.cos(aa) * r, y, Math.sin(aa) * r);
    const mid = Math.pow(Math.abs(Math.cos(a * 2.5)), 8);
    o.c.copy(Dk).lerp(B, 0.55 + 0.45 * (1 - v * 0.6)).lerp(P, mid * 0.25 * (1 - v));
  }, { closeU: true });
  const parts = [top];
  const dot = new THREE.IcosahedronGeometry(1, 0);
  for (let i = 0; i < 5; i++) {
    const a0 = i / 5 * Math.PI * 2;
    for (let k = 0; k < 6; k++) {
      const v = 0.18 + k * 0.13;
      for (const off of k < 4 ? [-0.16, 0, 0.16] : [0]) {
        const a = a0 + off * (1 - v * 0.6);
        const R = armR(a), r = v * R, aa = curl(a, r);
        const thick = 0.36 * Math.pow(1 - v * 0.8, 0.7);
        const y = 0.02 + thick * Math.sqrt(Math.max(0, 1 - v * v)) + 0.03 * Math.sin(v * Math.PI);
        const s = 0.045 * (1 - v * 0.55);
        parts.push(tint(dot, bump, new THREE.Matrix4().compose(new THREE.Vector3(Math.cos(aa) * r, y, Math.sin(aa) * r), new THREE.Quaternion(), new THREE.Vector3(s, s * 0.7, s))));
      }
    }
  }
  return ground(merge(parts));
}

// 沙钱：扁平圆盘与五瓣花纹
export function sandDollarGeometry({ base = 0xefe4d0, mark = 0xb89a7a } = {}) {
  const B = C(base), M = C(mark);
  return ground(merge([grid(60, 12, (u, v, o) => {
    const a = u * Math.PI * 2;
    const r = v * (1 + 0.03 * Math.cos(a * 5));
    o.p.set(Math.cos(a) * r, 0.01 + 0.12 * Math.sqrt(Math.max(0, 1 - v * v)), Math.sin(a) * r);
    const petal = Math.pow(Math.abs(Math.cos(a * 2.5)), 6) * THREE.MathUtils.smoothstep(v, 0.08, 0.2) * (1 - THREE.MathUtils.smoothstep(v, 0.5, 0.62));
    o.c.copy(B).lerp(M, petal * 0.8 + THREE.MathUtils.smoothstep(v, 0.85, 1) * 0.3);
  }, { closeU: true })]));
}

// 珍珠蛤：椭圆拱壳与同心生长纹
export function clamGeometry({ base = 0xf4ece6, band = 0xc8b8d8, detail = 1 } = {}) {
  const B = C(base), D = C(band);
  return ground(merge([grid(Math.round(32 * detail), Math.round(10 * detail), (u, v, o) => {
    const a = u * Math.PI * 2;
    const r = Math.sin(v * Math.PI / 2);
    o.p.set(Math.cos(a) * r, 0.01 + 0.32 * Math.cos(v * Math.PI / 2) * (1 + 0.15 * Math.sin(a)), Math.sin(a) * r * 0.78);
    const ring = 0.5 + 0.5 * Math.sin(v * 22);
    o.c.copy(B).lerp(D, ring * 0.45 * v + 0.1);
  }, { closeU: true })]));
}
