# Island Stone-Skipping — Project Skills Library (`skills/`)

Maintainable, test-verified engineering skill domains for the commercial rebuild on branch `commercial-rebuild`.
Every core skill pairs a structured `SKILL.md` (all 11 required sections) with an executable verification script in `scripts/`.

## Skill Domain Index (21 / 21 Implemented & Test-Verified)

| # | Skill Directory | Stage | Status | Executable Verification Script |
|---:|---|---|---|---|
| 1 | `skills/game-architecture/` | Stage 1 | **Implemented & Test-Verified** | `scripts/audit_bone_ownership.mjs` |
| 2 | `skills/world-scale/` | Stage 1 | **Implemented & Test-Verified** | `scripts/audit_world_scale.mjs` |
| 3 | `skills/character-anatomy/` | Stage 1 | **Implemented & Test-Verified** | `scripts/audit_character_rig.mjs` |
| 4 | `skills/locomotion/` | Stage 1 | **Implemented & Test-Verified** | `scripts/audit_gait_metrics.mjs` |
| 5 | `skills/rigid-body-physics/` | Stage 1 | **Implemented & Test-Verified** | `scripts/benchmark_physics_routes.mjs` |
| 6 | `skills/furniture-interaction/` | Stage 1 | **Implemented & Test-Verified** | `scripts/audit_contact_classes.mjs` |
| 7 | `skills/automated-game-testing/` | Stage 1 | **Implemented & Test-Verified** | `scripts/run_negative_fault_tests.mjs` |
| 8 | `skills/visual-quality-review/` | Stage 1 | **Implemented & Test-Verified** | `scripts/check_video_and_frames.py` |
| 9 | `skills/character-rigging/` | Stage 14A | **Implemented & Test-Verified** | `scripts/verify_character_rigging.mjs` |
| 10 | `skills/character-animation/` | Stage 14A | **Implemented & Test-Verified** | `scripts/verify_character_animation.mjs` |
| 11 | `skills/motion-retargeting/` | Stage 14A | **Implemented & Test-Verified** | `scripts/verify_motion_retargeting.mjs` |
| 12 | `skills/full-body-ik/` | Stage 2–5 | **Implemented & Test-Verified** | `scripts/verify_leg_ik.mjs` |
| 13 | `skills/object-manipulation/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_prop_ownership.mjs` |
| 14 | `skills/soft-body-physics/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_xpbd_sync.mjs` |
| 15 | `skills/blender-modeling/` | Stage 14A | **Implemented & Test-Verified** | `scripts/verify_glb_pipeline.mjs` |
| 16 | `skills/environment-design/` | Stage 14A | **Implemented & Test-Verified** | `scripts/verify_environment_design.mjs` |
| 17 | `skills/interior-design/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_cabin_craft.mjs` |
| 18 | `skills/lighting-rendering/` | Stage 14A | **Implemented & Test-Verified** | `scripts/verify_lighting_rendering.mjs` |
| 19 | `skills/camera-control/` | Stage 2–5 | **Implemented & Test-Verified** | `scripts/verify_camera_collision.mjs` |
| 20 | `skills/spatial-audio/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_contact_audio.mjs` |
| 21 | `skills/performance-profiling/` | Stage 9/14A | **Implemented & Test-Verified** | `scripts/verify_stage9_browser.py` |

## Running Skill Verification Suites
```bash
npm run test:stage1       # Skills 1-8
npm run test:stage2_5     # Skills 1-8, 12, 19 + browser
npm run test:stage6_8     # Skills 13, 14, 17, 20 + browser
npm run test:stage9       # Skill 21 browser perf & controls
npm run test:skills14a    # Skills 9, 10, 11, 15, 16, 18 (completes 21/21)
npm run test:stage14a     # Full Stage 14A suite (21/21 skills + 3 quality tiers + screenshots)
```
