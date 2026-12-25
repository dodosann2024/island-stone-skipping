# Skill: Character Anatomy & Rig Integrity Audit

## 1. 适用范围
适用于主角模型 `public/models/straw_hat_boy_rigged.glb` 的 18 骨骼层级、蒙皮权重归一化、零拉伸约束及无损运行时配饰（草帽/鞋子）拆装审计。

## 2. 专业技术知识
- **骨骼拓扑 (18 Joints)**：`Root -> Pelvis -> Spine -> Chest -> Neck -> Head`，双臂 `UpperArm / Forearm / Hand (.L/.R)`，双腿 `Thigh / Shin / Foot (.L/.R)`。
- **蒙皮质量**：`27,276` 顶点、`47,194` 三角面、单材质水密网格；每顶点 4 骨骼 `WEIGHTS_0` 之和必须等于 `1.0 ± 0.02`。
- **零拉伸红线**：任何 IK 或动作求解不得改变骨骼段长度（`|len - restLen| <= 0.5 mm`）。

## 3. 推荐技术路线
直接解析 GLB 二进制 JSON 与 bufferView 校验骨骼数、权重归一化和缩放高度；配饰拆装使用索引缓冲区无损分拆（`childAccessories.js`）而非破坏原 GLB 资产。

## 4. 实际操作流程
1. 每次修改或替换角色 GLB、修改 `BOY_SCALE` 或改动配饰拆分逻辑后，运行 `audit_character_rig.mjs`。
2. 结合 `run_negative_fault_tests.mjs` 验证骨骼拉伸与膝盖反折检测器保持有效。

## 5. 可执行代码或工具脚本
- `skills/character-anatomy/scripts/audit_character_rig.mjs`

## 6. 测试样例
- 自动解析 `straw_hat_boy_rigged.glb`：验证 18 骨骼命名完整、27,276 顶点、47,194 三角面、采样 5,000 顶点蒙皮权重全部归一化、乘以 `BOY_SCALE = 1.1475` 后身高精准匹配 `1.1244 m`。

## 7. 常见失败案例
- 骨骼权重未归一化导致蒙皮塌陷或尖刺。
- 为触及 0.95 m 成人栏杆或桌面而拉伸手臂/大腿骨骼。

## 8. 验收标准
- `audit_character_rig.mjs` 全部断言通过，`badWeights === 0`，高度偏差 `< 5 mm`。

## 9. 官方参考资料
- glTF 2.0 Skinning Specification: https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#skins
- Three.js `SkinnedMesh` & `Skeleton`: https://threejs.org/docs/#api/en/objects/SkinnedMesh

## 10. 适用限制
- 当前静态脚本检查绑定姿态与权重；动态极限姿态下的局部自穿插需配合 CPU 蒙皮顶点采样验证。
