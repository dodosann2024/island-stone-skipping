# Full Repository & Cross-Branch Engineering Audit (Stage 1 — Section 06)

- **Audit Date**: 2026-12-25 (UTC+8)
- **Integration Branch**: `commercial-rebuild` (created from `59015ed`)
- **Backup Tag**: `v-pre-commercial-rebuild-59015ed` (annotated, pushed to `origin`)
- **Protected Branches (Untouched)**: `main` (`2e24b26`), `s0-world-scale` (`3717c1c`), `origin/cursor/locomotion-l1-foot-locking` (`9e3f484` / PR #6), `dodosann2024/courtyard-seasons`.

## 1. Cross-Branch Topology & Integration Deltas

| Branch | Head SHA | Role | Key Delta vs `commercial-rebuild` |
|---|---|---|---|
| `origin/main` | `2e24b26` | PR #5 physics contact base | `commercial-rebuild` is `+9,158 / -620` lines across 24 files ahead of `main`. |
| `origin/s0-world-scale` | `3717c1c` | Legacy miniature cabin M2 | `commercial-rebuild` is `+3,274 / -482` lines across 14 files ahead (Scheme C + child behaviors). |
| `origin/world-scale-human` | `a02d60c` | Scheme C locked baseline | Tagged `v-world-scale-scheme-c-a02d60c`; ancestor of `59015ed`. |
| `child-behavior-interactions` | `59015ed` | Phase A/B child behaviors | Exact base of `commercial-rebuild` (`v-pre-commercial-rebuild-59015ed`). |
| `origin/cursor/locomotion-l1-foot-locking` | `9e3f484` | **PR #6 / L1 Locomotion** | **CRITICAL UNMERGED DELTA**: Contains 8-phase biomechanical walk (`src/physics/locomotion.js`, 1,485 lines), 3-rocker Foot IK (`src/physics/legIk.js`, 457 lines), gait curves (`src/physics/gaitCurves.js`, 389 lines), `src/gaitArena.js` (139 lines), `three-mesh-bvh` in `contactWorld.js`, and expanded `jointHarness.js` (+513 lines). **None of these are in `commercial-rebuild` yet** (tracked as `DEF-001`, `DEF-004`, `DEF-023`). |

## 2. Source Module Audit (`src/` — 30 JS/CSS files)

### Core Gameplay & Scale
- `src/worldScaleConfig.js` (320 lines): Single source of truth for Scheme C (`BOY_SCALE = 1.1475`, `1.1244 m` with hat, `5.20 × 4.00 × 2.60 m` adult cabin, `1.95 × 1.00 m` bed, `0.44 m` seats, `0.154 m` stairs, `0.95 m` railing).
- `src/roam.js` (1,642 lines): Central roam loop, procedural `applyWalkPose` (sine-wave, pending L1 replacement in `DEF-001`), timer-based footstep audio (`DEF-005`), and collisionless follow camera (`DEF-003`).
- `src/main.js` (1,629 lines) & `src/skipping.js` (1,190 lines): Core stone-skipping gameplay (`?roam=0`) and Three.js lifecycle.
- `src/cabinInterior.js` (1,041 lines): 6-zone adult cottage; several props still use basic box/cylinder assemblies (`DEF-008`).
- `src/softSurfaces.js` (960 lines): Analytical mattress/pillow/quilt & lounge sling deformation; lacks unified XPBD solver (`DEF-006`).

### Physics & Child Interaction Layer (`src/physics/`)
- `bonePipeline.js` (113 lines): Enforces single-owner per-frame bone writes across `root, pelvis, spine, legs, arms`. Declares `L1_locomotion` placeholder while `roam.js` still runs `WalkProcedural` (`DEF-010`).
- `furnitureInterface.js` (379 lines): Unified 5-class contact descriptor (`load_bearing`, `auxiliary_support`, `free_moving`, `no_penetration`, `allowed_dangling`) covering all 6 furniture modes.
- `sitSolver.js` (1,296 lines) & `sitStateMachine.js` (861 lines): Climb-up/slide-down seating and bed-lie solver; 0 real skinned-mesh penetration verified in Phase B.
- `childAccessories.js` (285 lines): Non-destructive runtime GLB triangle splitting for straw hat & shoes; currently swaps visibility directly without hand-reach/grasp animation (`DEF-002`).
- `childStairWalker.js` (250 lines): Non-stretching stair climbing with railing reachability check; lacks Foot-IK tread locking & optional two-feet-per-step mode (`DEF-007`).
- `contactWorld.js` (600 lines), `bodyProxies.js` (622 lines), `contactStateManager.js` (314 lines), `jointHarness.js` (255 lines), `boneAudit.js` (135 lines): Unaccelerated raycasting pending BVH upgrade (`DEF-004`).

### Duplicate, Legacy & Non-Gameplay Code Identified
1. `src/restContact.js` (62 lines): Redundant raycast & 1-line sling wrapper overlapping `contactWorld.js` / `softSurfaces.js` (`DEF-013`).
2. `src/furniturePrototypes.js` (525 lines): Partially overlaps procedural furniture builders in `cabinInterior.js` (`DEF-019`).
3. `src/scaleLab.js` (1,537 lines), `src/scaleShowcase.js` (823 lines), `src/s0AuditRunner.js` (493 lines): 2,853 lines of calibration/audit harnesses in `src/` (`DEF-014`).

## 3. GLB Asset Audit (`public/models/` — 12 files)

| File | Size | Verts | Tris | Bones | Anims | Raw BBox (m) | Status |
|---|---:|---:|---:|---:|---:|---|---|
| `straw_hat_boy_rigged.glb` | 10.50 MB | 27,276 | 47,194 | 18 | 4 | `0.432 × 0.980 × 0.407` | Active protagonist (`DEF-018` size) |
| `island_base.glb` | 4.11 MB | 61,371 | 89,998 | 0 | 0 | `26.000 × 5.389 × 25.560` | Active terrain |
| `coconut_palm.glb` | 1.68 MB | 25,888 | 24,000 | 0 | 0 | `3.345 × 6.800 × 5.823` | Active foliage |
| `wooden_cabin.glb` | 1.61 MB | 22,308 | 27,997 | 0 | 0 | `3.631 × 4.604 × 4.800` | Active exterior cabin |
| `campfire_log.glb` | 1.48 MB | 12,904 | 13,996 | 0 | 0 | `2.300 × 0.594 × 0.688` | Active seating log |
| `wooden_pier.glb` | 1.48 MB | 19,377 | 23,999 | 0 | 0 | `3.365 × 2.042 × 7.600` | Active pier |
| `lighthouse.glb` | 1.45 MB | 24,441 | 27,999 | 0 | 0 | `4.771 × 8.200 × 4.848` | Active landmark |
| `bench.glb` | 1.12 MB | 10,564 | 13,998 | 0 | 0 | `2.000 × 1.206 × 0.948` | Active adult seaside bench |
| `bench_s0.glb` | 1.12 MB | 10,564 | 13,998 | 0 | 0 | `1.200 × 0.585 × 0.351` | **UNUSED (0 refs, `DEF-021`)** |
| `campfire.glb` | 0.97 MB | 12,547 | 15,998 | 0 | 0 | `1.824 × 0.367 × 1.850` | Active campfire |
| `lounge_chair_s0.glb` | 0.84 MB | 10,648 | 13,999 | 0 | 0 | `0.674 × 0.740 × 1.551` | Active gameplay beach lounger |
| `lounge_chair.glb` | 0.84 MB | 10,648 | 13,999 | 0 | 0 | `1.052 × 1.276 × 1.650` | Legacy harness-only (`DEF-022`) |
