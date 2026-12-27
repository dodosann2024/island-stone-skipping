// 方案 C：1 单位 = 1 米。成人尺度世界 + 85% 儿童主角。永久锁定。
const freeze = (o) => { Object.values(o).forEach((v) => v && typeof v === 'object' && freeze(v)); return Object.freeze(o); };

export const SCALE = freeze({
  unit: 1,
  child: {
    factor: 0.85,
    heightWithHat: 1.124,
    modelScale: 1.1475, // 原模型高 0.98 → 1.124 m
    radius: 0.16,
  },
  // 室内外同一座木屋：尺寸按外观模型实测，随 exteriorScale 同步
  cabin: { width: 3.02 * 1.2, depth: 3.12 * 1.2, height: 2.09 * 1.2, exteriorScale: 1.15 * 1.2 },
  bed: { length: 1.95, width: 1.0, mattressTop: 0.45 },
  lounger: { length: 1.62, width: 0.62, height: 0.86 },
  bench: { width: 1.3, height: 0.66, depth: 0.29 },
  desk: { height: 0.56, width: 1.0, depth: 0.5 },
  chair: { seat: 0.3, width: 0.38, depth: 0.26, back: 0.62 },
  step: 0.154,
  railing: 0.95,
  sea: 0,
});
