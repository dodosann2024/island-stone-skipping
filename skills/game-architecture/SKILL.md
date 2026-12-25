# Skill: Game Architecture & Single Bone Ownership Pipeline

## 1. 适用范围
适用于《海岛打水漂》漫游模式 (`?roam=1`)、打水漂模式 (`?roam=0`)、物理接触层、动画混合器与家具状态机之间的模块边界与每帧骨骼控制权仲裁。

## 2. 专业技术知识
- **单一控制权原则 (Single Bone Ownership)**：同一帧内，`root`、`pelvis`、`spine`、`legs`、`arms` 五组骨骼中任意一组只能由一个系统写入，杜绝 `AnimationMixer`、程序化步态、`SitSolver`、`Foot IK` 互相覆盖导致抽搐或骨骼漂移。
- **固定时间步长 (Fixed Timestep)**：物理与运动学统一采用 `FIXED_DT = 1/60` 累加器，确保 30/60/120 Hz 帧率下运动轨迹一致（参见 `DEF-011`）。
- **单向依赖分层**：`worldScaleConfig` -> `contactWorld` / `bodyProxies` -> `locomotion` / `sitSolver` -> `bonePipeline` -> `roam` / `main`。

## 3. 推荐技术路线
采用 `src/physics/bonePipeline.js` 作为全局帧级仲裁器：每帧入口调用 `beginFrame(stage)`，通过 `shouldMixerRun()` 抑制冲突的 `AnimationMixer` 更新，所有写入者调用 `recordWrite(group, writer)`，帧尾 `endFrame()` 校验 `conflictCount === 0`。

## 4. 实际操作流程
1. 新增或修改任何骨骼驱动模块前，先在 `bonePipeline.js` 中注册明确 stage 与 5 组归属。
2. 在写入骨骼前检查授权归属并调用 `recordWrite`。
3. 运行 `node skills/game-architecture/scripts/audit_bone_ownership.mjs` 验证零冲突及负向双写告警。

## 5. 可执行代码或工具脚本
- `skills/game-architecture/scripts/audit_bone_ownership.mjs`

## 6. 测试样例
- 正向样例：遍历 `idle`, `walk`, `sit_approach`, `sit_ik`, `seated`, `stand_ik`, `legacy_rest` 全部 7 个阶段，单写入者均返回 `conflictCount === 0`。
- 负向样例：在 `sit_ik` 阶段向 `legs` 同时记录 `SitSolver_2BoneLegIK` 与 `WalkProcedural`，必须报出 `conflictCount >= 1`。

## 7. 常见失败案例
- 在坐姿或行走阶段忘记抑制 `AnimationMixer.update(dt)`，导致骨盆高度每帧叠加漂移。
- 占位归属名与实际执行模块不一致（如当前 `DEF-010` 中 `L1_locomotion` 与 `WalkProcedural` 尚未合并）。

## 8. 验收标准
- `audit_bone_ownership.mjs` 全部断言通过（退出码 0）。
- 运行态所有交互阶段 `getDiagnostics().conflictCount === 0`。

## 9. 官方参考资料
- Three.js `AnimationMixer` & `Skeleton` 文档：https://threejs.org/docs/#api/en/animation/AnimationMixer
- Glenn Fiedler, *Fix Your Timestep*: https://gafferongames.com/post/fix_your_timestep/

## 10. 适用限制
- 本脚本进行静态代码检查与管线单元测试；完整运行态多帧冲突仍需结合 Playwright 实机回归验证。
