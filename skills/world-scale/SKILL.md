# Skill: World Scale & Scheme C Anthropometric Locking

## 1. 适用范围
适用于全岛建筑、室内外家具、台阶栏杆、道具与 85% 儿童主角的统一世界尺度审计（`1 Three.js unit = 1.000 meter`）。

## 2. 专业技术知识
- **方案 C 锁定基准**：正常 `1.75 m` 成人世界 + 主角等比 `85%` 缩放（`BOY_SCALE = 1.1475`，含帽 `1.1244 m`，去帽 `0.9860 m`，骨盆 `0.3500 m`，腿长 `0.2680 m`）。
- **建筑与家具真实成人尺寸**：木屋室内 `5.20 × 4.00 × 2.60 m`、入户门 `0.85 × 2.05 m`、单人床 `1.95 × 1.00 × 0.45 m`、成人椅/长椅座高 `0.44 m`、沙滩躺椅长 `1.92 m`、石阶踏步高 `0.154 m`、成人栏杆 `0.95 m`。
- **核心红线**：严禁为了双脚触地或 IK 误差归零而缩小家具或拉伸骨骼。

## 3. 推荐技术路线
以 `src/worldScaleConfig.js` 作为全项目唯一尺度真相源（Single Source of Truth），所有模块通过 `BOY_SCALE`、`BOY_ANTHROPOMETRICS`、`CABIN_SCHEMES.adultHuman` 和 `ERGONOMIC_STANDARDS` 读取尺寸，禁止在业务代码中硬编码 100% 旧尺寸。

## 4. 实际操作流程
1. 新增或调整建筑/家具/GLB 资产时，先在 `worldScaleConfig.js` 登记标准尺寸。
2. 运行 `node skills/world-scale/scripts/audit_world_scale.mjs` 校验全部锁定常量和 `public/models/*.glb` 原始包围盒与引用状态。

## 5. 可执行代码或工具脚本
- `skills/world-scale/scripts/audit_world_scale.mjs`

## 6. 测试样例
- 校验 `BOY_SCALE === 1.1475`、`totalHeightWithHatM === 1.1244`、木屋 `5.20 × 4.00 × 2.60 m`、全部 12 个 GLB 文件头与包围盒，并自动识别零引用资产（如 `bench_s0.glb`）。

## 7. 常见失败案例
- 沿用历史 `100%` 人物半径、步幅或机位偏移。
- 资产替换后遗留未引用 GLB（`DEF-021`）或与旧测试模式混用（`DEF-022`）。

## 8. 验收标准
- `audit_world_scale.mjs` 退出码 0，所有 Scheme C 常量误差 `< 0.002 m`。

## 9. 官方参考资料
- glTF 2.0 Specification (Meters, Y-up): https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html

## 10. 适用限制
- GLB 原始包围盒反映未缩放的局部空间，需乘以场景实例化缩放系数后与成人标准比对。
