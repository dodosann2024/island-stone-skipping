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
  cabin: { width: 5.2, depth: 4.0, height: 2.6, exteriorScale: 1.15 },
  bed: { length: 1.95, width: 1.0, mattressTop: 0.45 },
  lounger: { length: 1.92, width: 0.72, height: 1.02 },
  bench: { width: 1.65, height: 0.87, depth: 0.64 },
  desk: { height: 0.74, width: 1.2, depth: 0.6 },
  chair: { seat: 0.44, width: 0.45 },
  step: 0.154,
  railing: 0.95,
  sea: 0,
});
