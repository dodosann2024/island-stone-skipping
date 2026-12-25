# Skill: Rigid-Body Collision & Physics Technology Route Evaluation

## 1. 适用范围
适用于地形/建筑/家具刚体碰撞查询、摄像机遮挡射线、物理技术路线 A/B/C/D 性能基准评估与 `three-mesh-bvh` / Rapier 选型决策。

## 2. 专业技术知识
- **空间加速 (BVH)**：未加速的 Three.js `Raycaster` 对 20,000 面网格执行 1,000 次射线查询耗时 `1,735.21 ms`（单帧 12 次即消耗 `20.82 ms`，超过 60 Hz 预算）；启用 `three-mesh-bvh` 后降至 `7.82 ms`（**222× 加速**），一次性建树仅 `16.57 ms`。
- **混合架构选型 (Scheme D)**：`three-mesh-bvh` 刚体查询（`0.094 ms/帧`）+ 解析两骨 IK（`0.234 ms / 1,000 次`）+ 纯 JS 确定性 XPBD 柔性求解（256 粒子 4 子步 `0.389 ms/帧`），总计 **`0.484 ms/帧`**（< 3% 60 Hz 帧预算），且零 WASM 启动包体开销。

## 3. 推荐技术路线
采用 **Scheme D**（`three-mesh-bvh` MIT + 自定义生物力学 IK/五类接触 + 轻量 XPBD 柔性求解器）；保留 `@dimforge/rapier3d-compat`（Apache-2.0, `0.21.0`）作为未来多刚体动态堆叠的可选扩展。

## 4. 实际操作流程
1. 运行 `node skills/rigid-body-physics/scripts/benchmark_physics_routes.mjs` 复测当前机器上的四路线耗时。
2. 在 `src/physics/contactWorld.js` 接入 `computeBoundsTree` / `acceleratedRaycast` 覆盖全部静态地形、木屋、栈桥与家具网格。

## 5. 可执行代码或工具脚本
- `skills/rigid-body-physics/scripts/benchmark_physics_routes.mjs`

## 6. 测试样例
- 在 20,000 三角面岛屿网格上对比原生 `Raycaster` 与 `three-mesh-bvh`（验证 100% 命中一致、加速比 >= 5×），并验证 Scheme D 估算单帧 CPU < 5 ms（实测 `0.484 ms`）。

## 7. 常见失败案例
- 动态形变后的柔性网格忘记更新或重建 BVH，导致射线命中旧顶点。
- 为简单静物碰撞盲目引入 2+ MB WASM 刚体引擎拖慢移动端首屏加载。

## 8. 验收标准
- `benchmark_physics_routes.mjs` 退出码 0，命中率 100%，Scheme D 单帧估算 CPU < 5 ms。

## 9. 官方参考资料
- `three-mesh-bvh` (MIT): https://github.com/gkjohnson/three-mesh-bvh
- Rapier Physics (Apache-2.0): https://rapier.rs/docs/
- Macklin et al., *XPBD: Position-Based Simulation of Compliant Constrained Dynamics* (MIG 2016)

## 10. 适用限制
- 本基准运行在 Node.js V8 CPU 端，反映纯 JS/BVH 算力；真实手机 GPU/CPU 性能需在 Stage 9 单独标定并明确区分软件渲染与真机硬件数据。
