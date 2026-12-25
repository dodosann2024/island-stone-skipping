# Final Independent QA Verdict (V4.0 Section 25 & Section VI)

- **Reviewer Role**: Fresh Independent Final Quality Assurance Reviewer (Full Veto Authority)
- **Branch**: `commercial-rebuild` (NOT merged to `main`, NOT deployed live)
- **Audited Codebase**: `4aa7479` + Stage 14B archival commit
- **Runtime Environment**: Headless Chromium + SwiftShader WebGL (**软件环境验收候选版本 — 待真机硬件 GPU 实测**)
- **Formal Verdict**: **`VETO — Commercial Delivery Blocked (5 Actionable Blockers; Score 85.8 / 100 < 95.0 Threshold)`**

---

## 1. Executive Summary
Independent re-execution of the automated suites (`npm run build`, `npm run test:penetration`, `npm run test:stage11`, `verify_stage11_adversarial.py`, `npm run test:stage14a`) passed with `0` console/page errors and `totalRedFrames = 0`. **However, independent `ffprobe` checks and direct frame-by-frame visual inspection of the 1080p acceptance videos exposed two real P0 dynamic transition clipping bugs, two penetration-auditor blind spots that hid them, one P2 prop-partition visual artifact, and three corrupted/incomplete MP4 files.**

Under V4.0 Section VI ("任何一项硬性条件未通过，即使综合评分超过95分，也不得宣布商业级验收通过"), this build is **FORMALLY VETOED** until all 5 blockers below are fixed, independently re-verified with full-body transition audits, and accompanied by 9/9 valid, visually verified 1080p videos.

---

## 2. Exact Veto Blocker List (Root-Cause & Surgical Fix Guide)

### Blocker 1 — [P0] Beach Lounger First-Visit Bone Accumulation & Catastrophic Canvas/Frame Submersion
- **Visual Evidence**: `/workspace/stage14b_acceptance/keyframes/lounger_45deg_slowmo_025x_1080p_kf.png` and `lounger_45deg_slowmo_025x_1080p.mp4` (t = 2–5 s). The child somersaults upside-down, head-first through the blue-and-white canvas and front wood rail, with shorts and sandals protruding above the backrest.
- **Code Root Cause**: In `src/roam.js:498-501`, `applyLoungePose(elapsed, blend)` calls `sitSolver.resetToRest?.()` **without** first calling `sitSolver.captureRestPose?.()` (unlike `applyLiePose` at `src/roam.js:608`). When a real player (or isolated video clip) visits the beach lounger *before* sitting on any other furniture, `resetToRest()` is a no-op and `pelvis.rotation.x -= 0.18 * sit + 0.62 * recline` accumulates additively every frame.
- **Why Automated Tests Missed It**: `verify_stage11.py`, `verify_penetration_heatmap.py`, and `verify_stage14b_marathon.py` always visited the seaside bench *before* the lounger, masking the uninitialized rest pose.
- **Required Fix**: Add `sitSolver.captureRestPose?.();` at the top of `applyLoungePose()` (and initialize `captureRestPose()` eagerly once the character rig loads), and add an isolated fresh-session lounger-first regression test.

### Blocker 2 — [P0] Bed Sit→Lie Mid-Transition Legs Plunging Through Mattress
- **Visual Evidence**: `/workspace/stage14b_acceptance/keyframes/bed_props_closeup_normal_1080p_kf.png` and `bed_props_closeup_normal_1080p.mp4` (t = 8–10 s). While transitioning from sitting on the bed edge to lying down, the child stands/tilts upright over the mattress center with both legs from the thighs/knees down buried ~200–350 mm inside the mattress and quilt.
- **Code Root Cause**: In `src/roam.js:610-628`, `applyLiePose()` schedules `swing = clamp((blend - 0.22) / 0.34, 0, 1)` *before* `recline = clamp((blend - 0.48) / 0.52, 0, 1)`. At `blend ≈ 0.45–0.65`, the thighs and shins straighten downward while the pelvis is still upright (`-0.26 rad`) above the mattress center.
- **Required Fix**: Keep knees/hips flexed and lifted above `bed_mattress` during the lateral swing onto the bed, only extending the legs along the mattress longitudinal axis *in sync with* (or after) `recline` rotates the pelvis horizontal, and enforce skinned-bottom clearance for `thighL/R`, `calfL/R`, and `footL/R` against `bed_mattress`.

### Blocker 3 — [P1] Skinned Penetration Auditor Blind Spots (Masked Both P0 Bugs)
- **Code Root Cause**:
  1. `src/physics/skinnedPenetrationAudit.js:450`: `if (dMm > 0 && dMm < 180)` silently **drops** any lounger canvas penetration deeper than `180 mm`.
  2. `src/physics/skinnedPenetrationAudit.js:324-345`: `back_vs_mattress` only checks `upperBack | lowerBack | pelvis`, while `thighs_vs_seat` is skipped whenever `activeDesc.isLying` is true — so `thighL/R`, `calfL/R`, and `footL/R` penetrating the bed mattress during `reclining` / `waking_sit` are **never scanned**.
- **Required Fix**: Remove the `< 180` upper cap on `body_vs_lounger_canvas` (log ALL positive penetration depths), and scan all body regions (`head`, `upperBack`, `lowerBack`, `pelvis`, `thighL/R`, `calfL/R`, `footL/R`) against `bed_mattress` throughout the entire bed enter/recline/sleep/wake/exit transition.

### Blocker 4 — [P2] Residual Straw Hat Ring Artifact on Hair When Hat Is Removed
- **Visual Evidence**: `bed_props_closeup_normal_1080p_kf.png` and `bed_props_closeup_normal_1080p.mp4` (t = 5 s, 10 s, 14 s). A thin ring of straw-colored brim/crown triangles remains floating around the boy's hair while the hat prop sits on the nightstand.
- **Code Root Cause**: Runtime triangle partition thresholds in `src/physics/childAccessories.js:234-263` miss a narrow band of border triangles along the hat-to-hair seam.
- **Required Fix**: Expand/refine the hat triangle classification band (and/or connected-component flood-fill on straw-colored UV/material triangles) so 100% of hat triangles hide cleanly when `ownership.hat !== "worn"`.

### Blocker 5 — [P1] Incomplete / Corrupted 1080p Acceptance Video Evidence
- **Evidence**: `ffprobe` on `/workspace/stage14b_acceptance/videos/` showed 3 of 9 MP4s fail with `moov atom not found` (`lounger_45deg_normal_1080p.mp4`, `bed_props_closeup_slowmo_025x_1080p.mp4`, `continuous_life_scene_1080p.mp4`) because a background `record_stage14b_videos.py` process was still overwriting them, and `videos_report.json` only recorded 1 clip.
- **Required Fix**: After fixing Blockers 1–4, cleanly re-record all 9 1080p MP4s to completion, verify 9/9 with `ffprobe`, extract & visually inspect mid-transition + settled keyframes for every clip, and write a complete 9-clip `videos_report.json`.

---

## 3. Independent Re-Verification Command Results (Executed on `4aa7479`)
- `npm run build`: **PASS** (exit 0, `built in 588ms`)
- `npm run test:stage14a`: **PASS** (exit 0, 21/21 skills, 3 quality tiers, hero GLB & child handrail checks)
- `npm run test:penetration`: **PASS** (exit 0, `totalRedFrames=0`, `boneOwnershipViolations=0` — *caveat: subject to Blocker 3 blind spots*)
- `npm run test:stage11`: **PASS** (exit 0, 6/6 furniture settled, 10/10 camera, 9/9 continuous life-scene, `teleportCount=0`, `errs=0`)
- `/workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py`: **PASS** (exit 0, `int=True, cam=True, mesh=True, oob=True, errs=0`)

---

## 4. All 16 Hard Commercial Veto Gates (V4.0 Section VI)

| # | Hard Gate | Result | Independent Evidence |
|---|---|---|---|
| 1 | P0 & P1 defects = 0 | **FAIL (VETO)** | Prior 28/28 closed in `docs/defect_database.json`, but independent QA discovered **2 new P0s** (Blockers 1 & 2) and **2 new P1s** (Blockers 3 & 5) |
| 2 | All core actions completed | **PASS** | `test:stage11` (9/9), `marathon_5x_report.json` (5/5 loops), `stress_10seed_report.json` (10/10 seeds) |
| 3 | All 6 furniture full interactions passed | **FAIL (VETO)** | Settled poses pass, but full dynamic transitions fail on **beach lounger** (first-visit bone spin, Blocker 1) and **cabin bed** (sit→lie legs through mattress, Blocker 2) |
| 4 | No obvious character clipping | **FAIL (VETO)** | Severe visual clipping proven in `lounger_45deg_slowmo_025x_1080p_kf.png` and `bed_props_closeup_normal_1080p_kf.png` (t=10 s) |
| 5 | No abnormal floating | **PASS** | Grounded soles on beach/stairs (`3.33–7.16 mm`), valid adult-scale child dangling feet on bench/chair/bed-edge |
| 6 | No illegal teleportation | **PASS** | `debugTeleportsUsed = 0`, `propTeleportCount = 0` across `test:stage11`, `marathon_5x`, `stress_10seed`, and `soak_30min` |
| 7 | No obvious mechanical human motion | **PASS (with Blocker 1/2 caveat)** | Walk, stairs, bench, campfire, chair, and settled rest/sleep look natural with breathing/gaze micro-motion; lounger & bed transitions blocked by Blockers 1–2 |
| 8 | No abnormal bone deformation | **FAIL (VETO)** | `applyLoungePose` uninitialized `resetToRest` causes runaway additive bone rotation on first-visit lounger entry (Blocker 1) |
| 9 | No severe camera occlusion | **PASS** | 10/10 island spots (`test:stage11`) + 48/48 360° seated camera sweep (`verify_stage11_adversarial.py`, `0` wall clips) |
| 10 | Full continuous island life-scene passed 5× consecutively | **PASS** | `/workspace/stage14b_acceptance/marathon_5x_report.json`: 5/5 loops, 485.03 s sim, 0 errors/teleports/leaks |
| 11 | 10-seed randomized stress test passed | **PASS** | `/workspace/stage14b_acceptance/stress_10seed_report.json`: 10/10 seeds (`1001..1010`), 0 failures |
| 12 | 30-minute continuous soak stability passed | **PASS (Software WebGL)** | `/workspace/stage14b_acceptance/soak_30min_report.json`: 1,864.29 s, 0 errors/stuck, heap slope `-0.0783 MB/min`, steady-state `394` geo / `104` tex (`Δ=0` across checkpoints 10–25) |
| 13 | Stone-skipping core gameplay intact | **PASS** | Verified in every continuous run (`skips=6, score=165` in `test:stage11`; passed 5/5 in marathon & 2/2 loops in soak) |
| 14 | Cohesive commercial art quality | **PASS (Minor P2)** | `DEF-016` cabin sun-shafts/shadows, clean stairs/ocean, `3.34 MB` hero GLB, 0 dead assets; P2 hat-seam ring (Blocker 4) should be cleaned up |
| 15 | Reasonable world scale | **PASS** | Scheme C adult world + 85% child (`1.124 m`) + `0.62 m` child stair handrail; zero scale/bone hacks |
| 16 | All test evidence genuine & independently reproducible | **FAIL (VETO)** | 3 of 9 MP4s fail `ffprobe` (`moov atom not found`) and `videos_report.json` only lists 1 clip (Blocker 5); auditor blind spots hid Blockers 1 & 2 (Blocker 3) |

**Hard Gates Summary**: **11 / 16 PASS, 5 / 16 FAIL (VETO)** (Gates #1, #3, #4, #8, #16).

---

## 5. Strict Section 41 Rubric Breakdown (Exact Original Weights: 20/20/10/15/10/10/10/5 = 100)

| Dimension | Weight | Score | Honest Evidence & Deductions |
|---|---:|---:|---|
| 1. 人物动画与生物力学 | 20 | **16.2** | Walk, stairs, bench, campfire, chair, and settled rest/sleep + `lifeSense.js` breathing/gaze are solid; **-3.8** for P0 lounger first-visit runaway rotation (Blocker 1) and P0 bed sit→lie premature leg extension (Blocker 2). |
| 2. 人物与物体物理交互 | 20 | **15.5** | Settled poses, 6 XPBD soft surfaces (`0.00 mm` visual-collision delta), and 6-transition hat/shoe handoffs pass; **-4.5** for P0 bed & lounger mid-transition clipping and P1 auditor blind spots (Blockers 1–3). |
| 3. 世界尺度与建筑结构 | 10 | **9.5** | Scheme C adult world + 85% child (`1.124 m`) + `0.62 m` child stair handrail cleanly validated. |
| 4. 3D模型与美术质量 | 15 | **13.4** | Cohesive stylized look, lossless `3.34 MB` hero GLB (-68.2%), zero unused GLBs; **-1.6** for P2 residual straw ring on hair when hat removed (Blocker 4) and minor indoor prop simplicity. |
| 5. 环境、光照与音频 | 10 | **9.2** | `DEF-016` feathered cabin sun-shafts, window PCF shadows, hearth warm flicker, clean stair corridor, ocean & spatial audio polish verified. |
| 6. 游戏操作与摄像机 | 10 | **9.4** | 10/10 island camera audit, 48/48 360° seated sweep (`0` wall clips), stone-skipping & navigation verified. |
| 7. 性能与稳定性 | 10 | **8.8** | 5/5 marathon, 10/10 stress, 31.1-min soak (`-0.0783 MB/min`, flat `394/104` steady-state), 3 quality tiers; capped below 9.5 pending **real hardware GPU** validation. |
| 8. 工程质量与可维护性 | 5 | **3.8** | 21/21 executable skills, `bonePipeline.js` single-writer assertions, golden baselines; **-1.2** for penetration-auditor blind spots (Blocker 3) and 3 invalid MP4s (Blocker 5). |
| **Total** | **100** | **85.8** | **VETO (< 95.0 threshold AND 5 hard gates failed)** |

---

## 6. Path to Approval
Once Blockers 1–5 are fixed in small, rollback-safe commits on `commercial-rebuild`, re-run:
1. Upgraded `npm run test:penetration` (including fresh-session lounger-first AND full-body bed-mattress transition scans with no `< 180 mm` cap) → must hit `totalRedFrames = 0`
2. `npm run test:stage11`, `verify_stage11_adversarial.py`, `npm run test:stage14a`, `npm run build`
3. Clean re-recording & `ffprobe` + visual keyframe verification of all 9/9 1080p MP4s

Then submit for Final Independent QA Re-Audit to issue **`APPROVE — Software-Environment Commercial Acceptance Candidate (Pending Real Hardware GPU Validation)`**.
