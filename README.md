# 海岛打水漂

基于 Vite + Three.js 的海岛漫游与打水漂小游戏。

## 运行

```bash
npm install
npm run dev
npm run build
```

## 操作

- WASD / 方向键：慢跑，Shift 冲刺，按住 C 慢走（手机摇杆轻推慢走、推满慢跑、推出摇杆外圈冲刺）
- 空格：跳跃
- 鼠标拖动：环视，滚轮：缩放
- F / 屏幕「投掷」按钮 / 水边按住鼠标左键（按住蓄力，松开投掷）：打水漂；蓄力时 A/D 瞄准、W/S 调整角度
- E：互动（长椅、原木、躺椅、进出木屋、书桌椅、上床睡觉）

## 结构

- `src/config` 世界尺度
- `src/world` 海岛、海面、木屋室内
- `src/character` 角色骨骼、步态与镜头
- `src/gameplay` 打水漂
- `src/interactions` 家具交互
- `src/ui`、`src/audio` 界面与程序化音效
