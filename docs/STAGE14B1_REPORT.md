# Stage 14B-1 Report — 5× Continuous Marathon, 10-Seed Randomized Stress & 1080p Acceptance Videos

- **Branch**: `commercial-rebuild`
- **Base Commit Audited**: `4aa7479`
- **Environment**: Headless Chromium + SwiftShader WebGL (software rendering; real hardware GPU validation still pending)
- **Artifacts Directory**: `/workspace/stage14b_acceptance/`

---

## 1. 5× Consecutive Full Island Life-Scene Marathon (`npm run test:marathon`)
- **Script**: `scripts/verify_stage14b_marathon.py`
- **Raw Report**: `/workspace/stage14b_acceptance/marathon_5x_report.json`
- **Result**: **PASS (5 / 5 consecutive loops in a single browser session, zero page reload)**
- **Key Metrics**:
  - Total simulation ticks: `14,551` (`485.03 s` simulated time; `107.74 s` wall time)
  - Segments completed per loop: `9 / 9` (beach walk → pier stone-skipping → seaside bench → campfire log → beach lounger → stone stairs & cabin porch → cabin desk chair → bed sleep/wake with hat & shoes handoff → cabin exit, stair descent, beach return)
  - `debugTeleportsUsed`: `0`
  - `propTeleportCount`: `0`
  - `boneOwnershipViolations`: `0`
  - `nanPositionsDetected`: `0`
  - `consoleErrors`: `0`, `pageErrors`: `0`
  - JS Heap trajectory: baseline `22.59 MB` → loop ends `42.16 / 35.39 / 32.07 / 27.56 / 34.89 MB` (bounded GC oscillation, no monotonic leak)

---

## 2. 10-Seed Randomized Player Stress Test (`npm run test:stress10`)
- **Script**: `scripts/verify_stage14b_stress.py`
- **Raw Report**: `/workspace/stage14b_acceptance/stress_10seed_report.json`
- **Result**: **PASS (10 / 10 seeds: `1001..1010`, `totalFailures = 0`)**
- **Coverage**: Mid-walk direction reversals, abrupt stops, mid-sit stand interrupts, mid-stand move interrupts, repeated furniture clicks, unreachable target clicks, tight indoor turns, mid-stair stops & turnarounds, repeated cabin enter/exit, repeated hat/shoe handoffs, repeated bed cycles, and repeated stone-skipping throws.
- **Key Metrics**: `255.76 s` wall time, `0` failures, `0` console/page errors, `0` bone ownership violations, `0` prop teleports across all 10 seeds.

---

## 3. 1080p Normal (30 fps) & 0.25× Slow-Motion Acceptance Videos (`scripts/record_stage14b_videos.py`)
Independent `ffprobe` and frame-by-frame visual inspection of `/workspace/stage14b_acceptance/videos/` uncovered **critical integrity and visual defects**:

| Video File | Size (bytes) | `ffprobe` Status | Resolution / FPS / Frames | Visual QA Finding |
|---|---|---|---|---|
| `walk_side_normal_1080p.mp4` | 1,846,314 | Valid H.264 | 1920×1080, 30 fps, 105 frames (3.50 s) | Clean side-profile walk, grounded sandals, no clipping |
| `walk_side_slowmo_025x_1080p.mp4` | 2,045,203 | Valid H.264 | 1920×1080, 30 fps, 150 frames (5.00 s) | Smooth 0.25× walk cycle, natural swing/stance |
| `stairs_45deg_normal_1080p.mp4` | 981,798 | Valid H.264 | 1920×1080, 30 fps, 60 frames (2.00 s) | Clean stair ascent with `0.62 m` child handrail, no tread clipping |
| `stairs_45deg_slowmo_025x_1080p.mp4` | 721,597 | Valid H.264 | 1920×1080, 30 fps, 62 frames (2.07 s) | Clean 0.25× stair ascent |
| `lounger_45deg_normal_1080p.mp4` | 524,336 | **INVALID (`moov atom not found`)** | — | Truncated / incomplete file |
| `lounger_45deg_slowmo_025x_1080p.mp4` | 2,336,828 | Valid H.264 | 1920×1080, 30 fps, 180 frames (6.00 s) | **P0 VETO**: Boy somersaults upside-down and submerges through lounger canvas & wood rail (first-visit `sitSolver.captureRestPose()` missing in `applyLoungePose`) |
| `bed_props_closeup_normal_1080p.mp4` | 9,004,833 | Valid H.264 | 1920×1080, 30 fps, 524 frames (17.47 s) | **P0 VETO**: At t=8–10 s during sit→lie transition, both legs straighten downward and plunge through the bed mattress; **P2**: thin residual straw ring remains on hair when hat is placed on nightstand |
| `bed_props_closeup_slowmo_025x_1080p.mp4` | 1,572,912 | **INVALID (`moov atom not found`)** | — | Still being actively overwritten by background `record_stage14b_videos.py` process |
| `continuous_life_scene_1080p.mp4` | 27,787,312 | **INVALID (`moov atom not found`)** | — | Incomplete / actively overwritten |

See `docs/FINAL_INDEPENDENT_QA_VERDICT.md` for full root-cause diagnosis and remediation checklist.
