import { createMeadow, meadowWeight } from './meadow.js';
import { createGrotto } from './grotto.js';
import { GROTTO, CAVE, lakeD } from './expansionLayout.js';

export function createExpansion(ctx) {
  const occluders = [];
  const c = { ...ctx, occluders };
  const meadow = createMeadow(c);
  const grotto = createGrotto(c);
  meadow.cull();
  function occludes(p, from) {
    if (grotto.occludes(p)) return true;
    for (const o of occluders) {
      if (Math.abs(p.x - o.x) > o.r || Math.abs(p.z - o.z) > o.r || p.y < o.y0 || p.y > o.y1) continue;
      const d = Math.hypot(p.x - o.x, p.z - o.z);
      if (d >= o.r) continue;
      if (from && Math.hypot(from.x - o.x, from.z - o.z) < o.r && d >= Math.hypot(from.x - o.x, from.z - o.z) - 0.01) continue;
      return true;
    }
    return false;
  }
  function zoneAt(x, z) {
    const [u, v] = GROTTO.l(x, z);
    if (lakeD(u, v) < 5 && v > CAVE.v1 - 0.5) return 'grotto';
    if (meadowWeight(x, z) > 0.6 && z < -15) return 'meadow';
    return null;
  }
  const seats = [
    { id: 'dockEdge', label: '坐在栈道边看瀑布', obj: grotto.seat, probe: -0.25, approachZ: -0.55 },
    { id: 'oakBench', label: '在大橡树下歇歇脚', obj: meadow.bench, probe: 0 },
  ];
  return { meadow, grotto, seats, occludes, zoneAt, update: (t) => grotto.update(t), setTime: (k) => grotto.setTime(k) };
}
