# Skill: Child Locomotion, Biomechanical Gait & Stair Climbing

## 1. 适用范围
适用于平地行走、启停转弯、斜坡适配、连续上下 0.154 m 石阶以及 PR #6 L1 八相生物力学步态与足底锁定的集成验证。

## 2. 专业技术知识
- **步幅-速度耦合**：85% 儿童腿长 `0.2680 m`，步幅与移动速度必须严格匹配，防止支撑脚滑步（滑步阈值 `<= 10 mm`）。
- **八相步态与三摇臂足部 IK (L1)**：脚跟着地 -> 承重反应 -> 支撑中期 -> 支撑末期 -> 摆动前期 -> 摆动初期 -> 摆动中期 -> 摆动末期；支撑脚在世界空间锁定。
- **台阶攀登**：`0.154 m` 踏步高约为儿童腿长 `57.5%`，可在零拉伸条件下通过屈膝抬腿跨立面完成；`0.95 m` 成人栏杆超出舒适触及 `+118.5 mm`，严禁拉伸手臂硬抓。

## 3. 推荐技术路线
在 Stage 3/4 将 `origin/cursor/locomotion-l1-foot-locking` 中的 `locomotion.js`、`legIk.js`、`gaitCurves.js` 合并至 `commercial-rebuild`，按 85% 儿童参数重标定，并与 `childStairWalker.js`、`FIXED_DT = 1/60` 及真实足底触地音效事件对接。

## 4. 实际操作流程
1. 运行 `node skills/locomotion/scripts/audit_gait_metrics.mjs` 检查 85% 缩放引用、台阶/腿长比值与 L1 集成状态。
2. 合并 L1 后执行 30/60/120 Hz 一致性与足底滑步回归测试。

## 5. 可执行代码或工具脚本
- `skills/locomotion/scripts/audit_gait_metrics.mjs`

## 6. 测试样例
- 验证 `src/roam.js` 使用 `BOY_SCALE_FACTOR`、台阶/腿长比值 `57.5% < 65%`、栏杆可达性无拉伸判定，并如实输出 L1 集成待办状态（`DEF-001`）与计时器音效待办状态（`DEF-005`）。

## 7. 常见失败案例
- 正弦波程序化行走导致脚底滑步与悬空。
- 可变 `dt` 直接积分导致 30 Hz 与 60/120 Hz 终点出现 30–40 mm 偏差（`DEF-011`）。

## 8. 验收标准
- `audit_gait_metrics.mjs` 通过；L1 集成后满足支撑脚滑步 `<= 10 mm`、零膝盖反折、零骨骼拉伸。

## 9. 官方参考资料
- Perry & Burnfield, *Gait Analysis: Normal and Pathological Function* (8-phase gait model)
- Three.js Quaternion & Matrix4 Kinematics: https://threejs.org/docs/#api/en/math/Quaternion

## 10. 适用限制
- 本脚本负责参数与集成前置审计；实际足底锁定精度需在 Stage 3/4 合并 L1 后以无头浏览器 30/60/120 Hz 实测验收。
