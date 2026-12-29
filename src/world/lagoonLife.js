import * as THREE from 'three';
import { GROTTO as G, DOCK, lakeD } from './expansionLayout.js';
import { fishGeometry, koiMaterial, makeKingfisher } from './creatures.js';

export function createLagoonLife({ frame, wind, hAt, pads = [], rocks = [] }) {
  // 锦鲤：贴近水面游动，叠在水面之上并带一点水色
  const kois = [];
  const kinds = [['#f3ece0', '#d0603a', null], ['#e8b060', '#f2dcb0', null], ['#f4efe6', '#c8503a', null], ['#e6b45a', '#d8783a', null], ['#f2e8da', '#d87848', null], ['#efe6d6', '#e08048', null]];
  const homes = [[-1.6, -8.6, 1.3], [0.6, -11.6, 1.4], [2.6, -10.2, 1.2], [-1.4, -4.6, 1.0], [4.0, -7.0, 1.3], [-0.4, -7.0, 1.5]];
  const at = (K, t) => {
    const a = t * K.sp + K.i * 1.9;
    return [K.u + Math.sin(a) * K.r + Math.sin(a * 0.37) * 0.1, K.v + Math.sin(a * 2) * K.r * 0.55];
  };
  // 路线避开栈道、荷叶、浅滩与其他锦鲤
  const clearAt = (u, v) => {
    if (lakeD(u, v) > -1.0 || G.water - hAt(u, v) < 0.3) return false;
    for (const r of DOCK.rects) if (u > r.u0 - 0.6 && u < r.u1 + 0.6 && v > r.v0 - 0.6 && v < r.v1 + 0.6) return false;
    for (const [ru, rv, r] of rocks) if (Math.hypot(u - ru, v - rv) < r + 0.5) return false;
    for (const [pu, pv, s] of pads) if (Math.hypot(u - pu, v - pv) < 0.3 * s + 0.45) return false;
    return true;
  };
  homes.forEach(([u, v, r], i) => {
    const K = { u, v, r, i, sp: 0.28 + (i % 3) * 0.06 };
    const ok = () => {
      for (let k = 0; k < 64; k++) {
        const [a, b] = at(K, k / 64 * (Math.PI * 2 / K.sp));
        if (!clearAt(a, b)) return false;
        for (const o of kois) if (Math.abs(a - o.u) < o.r + 0.5 && Math.abs(b - o.v) < o.r * 0.55 + 0.5) return false;
      }
      return true;
    };
    search: for (let ring = 0; ring < 30; ring++) for (let k = 0; k < (ring ? 12 : 1); k++) {
      const ang = k / 12 * 6.283;
      K.u = u + Math.cos(ang) * ring * 0.25; K.v = v + Math.sin(ang) * ring * 0.25;
      for (const rr of [r, r * 0.8, r * 0.6]) { K.r = rr; if (ok()) break search; }
      if (ring === 29 && k === 11) { K.u = u; K.v = v; K.r = r * 0.6; }
    }
    const ph = { value: i * 1.7 };
    const mat = koiMaterial(i + 3, ...kinds[i], wind, ph);
    const m = new THREE.Mesh(fishGeometry({ fin: i % 2 ? 0xd8b898 : 0xd8c8b8 }), mat);
    m.name = 'koi';
    m.scale.setScalar(1.15 + (i % 3) * 0.15);
    m.renderOrder = 2; frame.add(m);
    K.m = m;
    kois.push(K);
  });

  // 翠鸟：停在栈道外侧的木桩上
  const [, Bd] = DOCK.rects;
  const kf = makeKingfisher(), bird = kf.bird;
  bird.scale.setScalar(1.25);
  bird.position.set(-(Bd.u1 - 0.04), DOCK.y + 0.45, Bd.v1 - 0.04);
  bird.rotation.y = 2.4;
  frame.add(bird);

  function update(t) {
    for (const K of kois) {
      const [u, v] = at(K, t), [u2, v2] = at(K, t + 0.15), [u3, v3] = at(K, t + 0.6);
      const y = Math.max(G.water - 0.07, hAt(u, v) + 0.1);
      K.m.position.set(-u, Math.min(y, G.water - 0.05), v);
      const h1 = Math.atan2(-(u2 - u), v2 - v), h2 = Math.atan2(-(u3 - u2), v3 - v2);
      const turn = Math.atan2(Math.sin(h2 - h1), Math.cos(h2 - h1));
      K.m.rotation.set(0, h1, -turn * 0.4, 'YXZ');
    }
    kf.update(t);
  }
  return { update, kois, bird };
}
