# Skill: Visual Quality Review & Automated Frame/Video QA

## 1. 适用范围
适用于验收截图与单视角 1080p 30fps 常速 / 0.25× 慢动作验收视频的自动画面质检（纯蓝天空闪帧、黑屏帧、画面冻结检测）及人工视觉复核流程。

## 2. 专业技术知识
- **环境真实工具链**：本机已安装 `Python 3.13.5`、`PIL 13.0.0`、`numpy 2.5.5`、`FFmpeg 7.1.6`、`FFprobe 7.1.6`（注：本机**未安装** `cv2/OpenCV` 与 `Blender`，严格使用已验证的 PIL + numpy + FFmpeg 工具链）。
- **三类自动画质缺陷**：
  - **纯蓝天空闪帧**：高蓝色通道、低红蓝差、极低空间亮度方差（`std_luma < 14`）。
  - **黑屏帧**：平均亮度 `< 8` 且方差 `< 5`。
  - **静态冻结段**：连续 `>= 5` 帧平均像素绝对差 `< 0.25`。

## 3. 推荐技术路线
所有录制脚本在编码 MP4 后必须自动调用 `check_video_and_frames.py --input <video_or_dir>`，仅当 `blue_flashes == []`、`black_frames == []` 且无异常冻结段时才允许进入人工看图/看片复核。

## 4. 实际操作流程
1. 运行自检确认检测器有效：`python3 skills/visual-quality-review/scripts/check_video_and_frames.py --self-test`。
2. 对实际录制目录或 MP4 运行质检：`python3 skills/visual-quality-review/scripts/check_video_and_frames.py --input <path>`。

## 5. 可执行代码或工具脚本
- `skills/visual-quality-review/scripts/check_video_and_frames.py`

## 6. 测试样例
- `--self-test` 构造 12 帧合成序列，在第 3 帧注入纯蓝闪帧、第 5 帧注入黑屏帧、第 7–11 帧注入 5 帧静态冻结，验证 100% 精准检出。

## 7. 常见失败案例
- 录制机位切换时未等渲染完成即截帧导致 1–3 帧纯蓝天空闪帧。
- 未运行自动检测直接交付视频。

## 8. 验收标准
- `check_video_and_frames.py --self-test` 退出码 0；正式验收视频 0 闪帧、0 黑帧、0 异常冻结，并通过人工视觉审查。

## 9. 官方参考资料
- Pillow (PIL) Documentation: https://pillow.readthedocs.io/
- FFmpeg Documentation: https://ffmpeg.org/documentation.html

## 10. 适用限制
- 本机未安装 `cv2/OpenCV`，故不依赖 `cv2`；自动脚本能可靠拦截闪帧/黑帧/冻结，但穿模、构图美感与动作自然度仍必须由人工视觉复核最终把关。
