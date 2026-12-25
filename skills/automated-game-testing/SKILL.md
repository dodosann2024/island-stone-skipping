# Skill: Automated Game Testing & Negative Fault Injection

## 1. 适用范围
适用于商业级质量门禁中的负向故障注入测试（Section 36）、回归测试套件编排（`npm run test:stage1`）以及防止测试假通过。

## 2. 专业技术知识
- **负向故障证明原则**：如果一个检测器无法识别故意制造的错误，就绝对不能用该检测器证明游戏正确。
- **10 项必测注入故障**：
  1. 膝盖反折（`kneeFlexDeg < 0°`）
  2. 脚掌翻转（`footUpNormal.y < 0.2`）
  3. 骨骼拉伸（`|len - restLen| > 0.5 mm`）
  4. 脚底滑动（`stanceSlip > 10 mm`）
  5. 身体穿入家具（`no_penetration < -2 mm`）
  6. 人物无支撑悬浮（站立 `soleGap > 15 mm`）
  7. 无支撑坐姿（`load_bearing` 骨盆间隙 `> 8 mm`）
  8. 姿态/道具瞬移（单帧位移超过物理极限）
  9. 摄像机穿墙（视线与木屋墙面相交）
  10. 状态机非法跳变（如 `bed_lie -> walk` 跳过唤醒/起身）

## 3. 推荐技术路线
独立编写无副作用的量化故障检测函数，在每次构建前对全部 10 项故障同时执行“正常基线必须 PASS + 注入故障必须 FAIL”的双重验证，并纳入 `npm run test:stage1`。

## 4. 实际操作流程
1. 运行 `node skills/automated-game-testing/scripts/run_negative_fault_tests.mjs`。
2. 任意新增物理/动作/状态机规则时，同步补充对应的正向基线与负向故障注入用例。

## 5. 可执行代码或工具脚本
- `skills/automated-game-testing/scripts/run_negative_fault_tests.mjs`

## 6. 测试样例
- 10 组正向基线全部通过（`10/10`）且 10 组故意注入的故障全部被精准捕获（`10/10`）。

## 7. 常见失败案例
- 检测阈值过宽或条件写反导致“怎么测都 PASS”的假绿灯。
- 状态机允许从卧姿直接切入行走导致角色瞬移穿床。

## 8. 验收标准
- `run_negative_fault_tests.mjs` 输出 `Baselines passed: 10/10 | Injected faults caught: 10/10`，退出码 0。

## 9. 官方参考资料
- Playwright Test & Browser Automation: https://playwright.dev/docs/intro

## 10. 适用限制
- 单元测试验证检测器本身的灵敏度与零误报；完整端到端场景故障捕获还需在 Stage 3–10 接入 Playwright 实时运行态指标流。
