# Skill: Furniture Interaction & Five-Class Contact Solver

## 1. 适用范围
适用于儿童主角与全部 6 组正常成人尺度家具（海边长椅、篝火横木、沙滩躺椅、木屋书桌椅、床边坐、床躺卧）的攀坐、休息、滑下起身与可见蒙皮零穿模验证。

## 2. 专业技术知识
- **五类统一接触分类 (`CONTACT_CLASSES`)**：
  1. `load_bearing`（必须承重，如臀部、大腿、卧姿头/背）
  2. `auxiliary_support`（辅助支撑，如攀坐时的双手撑面、脚踏）
  3. `free_moving`（允许自由放松的部位，如自然放置的双手与卧姿双脚）
  4. `no_penetration`（严格禁止穿透区，如小腿对长椅座面前缘、帽檐对躺椅木框）
  5. `allowed_dangling`（合理悬空区，如儿童坐 0.44 m 成人椅/长椅/0.45 m 床边时的自然悬空双脚）
- **不可解约束规避**：当成人座深超过儿童大腿长时，采用自然前坐，严禁同时强求“臀部贴死靠背 + 背部紧贴 + 膝盖越过前缘”。

## 3. 推荐技术路线
所有家具通过 `src/physics/furnitureInterface.js` 声明统一五类接触描述符，由 `sitSolver.js` 与 `sitStateMachine.js` 连续驱动攀坐/滑下，并以 CPU 蒙皮后的实际可见顶点进行穿模复检。

## 4. 实际操作流程
1. 新增或调整家具交互前，先在 `furnitureInterface.js` 明确每个身体部位的 `contactClass`。
2. 运行 `node skills/furniture-interaction/scripts/audit_contact_classes.mjs` 验证 5 类枚举与 6 组家具覆盖完整性。

## 5. 可执行代码或工具脚本
- `skills/furniture-interaction/scripts/audit_contact_classes.mjs`

## 6. 测试样例
- 验证 `CONTACT_CLASSES` 五个键值完整、`bench`, `campfire`, `lounge`, `chair`, `bed_sit`, `bed_lie` 全部注册，且显式使用 `ALLOWED_DANGLING` 与 `NO_PENETRATION`。

## 7. 常见失败案例
- 把儿童坐在成人高座上的自然悬脚误判为“悬浮故障”。
- 仅检查胶囊代理而忽略可见蒙皮网格，导致小腿边缘穿入座面前缘木条。

## 8. 验收标准
- `audit_contact_classes.mjs` 全部断言通过；实机 CPU 蒙皮可见顶点穿模数 = 0，骨骼拉伸 = 0.00 mm。

## 9. 官方参考资料
- Three.js `SkinnedMesh.applyBoneTransform`: https://threejs.org/docs/#api/en/objects/SkinnedMesh.applyBoneTransform

## 10. 适用限制
- 静态契约脚本校验描述符完整性；实际毫米级穿模数值仍需配合无头浏览器实机采样与人工视觉复核。
