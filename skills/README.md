# Island Stone-Skipping — Project Skills Library (`skills/`)

Maintainable, test-verified engineering skill domains for the commercial rebuild on branch `commercial-rebuild`.
Every core skill pairs a structured `SKILL.md` (all 11 required sections) with an executable verification script in `scripts/` wired into `npm run test:stage1`.

## Skill Domain Index (21 Planned Domains)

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
| 9 | `skills/character-rigging/` | Stage 2 | Planned | — |
| 10 | `skills/character-animation/` | Stage 3 | Planned | — |
| 11 | `skills/motion-retargeting/` | Stage 3 | Planned | — |
| 12 | `skills/full-body-ik/` | Stage 2–5 | **Implemented & Test-Verified** | `scripts/verify_leg_ik.mjs` |
| 13 | `skills/object-manipulation/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_prop_ownership.mjs` |
| 14 | `skills/soft-body-physics/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_xpbd_sync.mjs` |
| 15 | `skills/blender-modeling/` | Stage 6/8 | Planned (note: Blender CLI not installed on this box) | — |
| 16 | `skills/environment-design/` | Stage 8 | Planned | — |
| 17 | `skills/interior-design/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_cabin_craft.mjs` |
| 18 | `skills/lighting-rendering/` | Stage 8 | Planned | — |
| 19 | `skills/camera-control/` | Stage 2–5 | **Implemented & Test-Verified** | `scripts/verify_camera_collision.mjs` |
| 20 | `skills/spatial-audio/` | Stage 6–8 | **Implemented & Test-Verified** | `scripts/verify_contact_audio.mjs` |
| 21 | `skills/performance-profiling/` | Stage 9 | **Implemented & Test-Verified** | `scripts/verify_stage9_browser.py` |

## Running All Stage 1 Skill Tests
```bash
npm run test:stage1
```

## Running Stage 2–5 Verification Suite
```bash
npm run test:stage2_5
```

## Running Stage 6–8 Verification Suite (14/21 Skills Implemented & Verified)
```bash
npm run test:stage6_8
```

## Running Stage 9 Performance, Controls & Audio Suite (15/21 Skills Implemented & Verified)
```bash
npm run test:stage9
```
