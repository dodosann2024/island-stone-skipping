# Full-Project Defect Database (Stages 1–5 Audit & Verification)

- **Branch**: `commercial-rebuild` (branched from `59015ed`, backup tag `v-pre-commercial-rebuild-59015ed`)
- **Audit Date**: 2026-12-25 (UTC+8)
- **Total Logged Defects**: **24** — **P0**: 4 | **P1**: 8 | **P2**: 8 | **P3**: 4
- **Machine-Readable Source**: `docs/defect_database.json`
- **Commercial Release Gate**: All **P0** and **P1** defects must reach `verified` status before declaring commercial-grade completion.

| ID | Sev | Module | Status | Title | Target Files |
|---|---|---|---|---|---|
| DEF-001 | **P0** | `locomotion` | `verified` | PR #6 L1 8-phase biomechanical gait, 3-rocker Foot IK & three-mesh-bvh not integrated into commercial-rebuild | `src/physics/locomotion.js`, `src/physics/legIk.js`, `src/physics/gaitCurves.js`, `src/physics/contactWorld.js`, `src/roam.js`, `package.json` |
| DEF-002 | **P0** | `object-manipulation` | `open` | Hat & shoe sleep removal swaps visibility/index-buffer directly without hand-reach, grasp, and placement ownership sequence | `src/physics/childAccessories.js`, `src/physics/sitStateMachine.js`, `src/physics/sitSolver.js` |
| DEF-003 | **P0** | `camera-control` | `verified` | Third-person follow camera lacks wall/furniture collision raycast and occlusion avoidance | `src/roam.js`, `src/physics/contactWorld.js` |
| DEF-004 | **P0** | `rigid-body-physics` | `verified` | contactWorld.js on commercial-rebuild still uses unaccelerated Three.js Raycaster instead of three-mesh-bvh | `package.json`, `src/physics/contactWorld.js` |
| DEF-005 | **P1** | `spatial-audio` | `open` | Footstep audio is driven by distance timer (stepTimer) rather than real foot-strike contact events | `src/roam.js`, `src/audio.js`, `src/physics/locomotion.js` |
| DEF-006 | **P1** | `soft-body-physics` | `open` | Soft surfaces (mattress, pillow, quilt, lounge sling) use independent analytical displacement rather than unified XPBD/vertex-collision solver | `src/softSurfaces.js`, `src/cabinInterior.js` |
| DEF-007 | **P1** | `locomotion` | `verified` | Child stair walking lacks two-feet-per-step child mode and true Foot-IK tread locking | `src/physics/childStairWalker.js`, `src/physics/legIk.js`, `src/physics/locomotion.js` |
| DEF-008 | **P1** | `interior-design` | `open` | Several cabin furniture and life props still rely on basic Three.js primitive BoxGeometry/CylinderGeometry assemblies | `src/cabinInterior.js`, `src/softSurfaces.js` |
| DEF-009 | **P1** | `automated-game-testing` | `open` | Acceptance video capture pipeline needs single-view 1080p 30fps + 0.25x slow-mo export with automated frame QA gate | `skills/visual-quality-review/scripts/check_video_and_frames.py` |
| DEF-010 | **P1** | `game-architecture` | `verified` | bonePipeline.js declares 'L1_locomotion' owner name while roam.js still executes legacy 'WalkProcedural' | `src/physics/bonePipeline.js`, `src/roam.js` |
| DEF-011 | **P1** | `locomotion` | `verified` | 30 Hz vs 60/120 Hz discrete endpoint delta (30.5 mm flat walk, 40.5 mm stairs) due to variable-dt movement integration in roam.js | `src/roam.js`, `src/physics/locomotion.js` |
| DEF-012 | **P1** | `character-animation` | `verified` | Character idle/turn/stop transitions lack inertial blending and turn-in-place foot stepping | `src/roam.js`, `src/physics/locomotion.js` |
| DEF-013 | **P2** | `game-architecture` | `open` | Legacy src/restContact.js overlaps with contactWorld.js and softSurfaces.js | `src/restContact.js`, `src/roam.js`, `src/physics/contactWorld.js` |
| DEF-014 | **P2** | `game-architecture` | `open` | Three large calibration/audit harnesses (scaleLab.js, scaleShowcase.js, s0AuditRunner.js = 2,853 lines) reside inside production src/ | `src/boot.js`, `src/scaleLab.js`, `src/scaleShowcase.js`, `src/s0AuditRunner.js` |
| DEF-015 | **P2** | `environment-design` | `open` | 0.95 m adult stair safety railing is 118.5 mm above 85% child comfortable reach without an optional lower child handrail or explicit posture note | `src/islandModular.js`, `src/physics/childStairWalker.js` |
| DEF-016 | **P2** | `lighting-rendering` | `open` | Cabin interior lighting lacks true window sun-shaft contrast, dynamic hearth flicker shadow, and unified tone-mapping exposure balance with outdoor beach | `src/cabinInterior.js`, `src/world.js`, `src/main.js` |
| DEF-017 | **P2** | `spatial-audio` | `open` | Audio system lacks spatial attenuation for ocean waves, campfire crackle, and indoor cabin acoustic muffling | `src/audio.js`, `src/roam.js` |
| DEF-018 | **P2** | `performance-profiling` | `open` | straw_hat_boy_rigged.glb is 10.50 MB uncompressed (47,194 tris) with no Draco/KTX2 compression or LOD strategy | `public/models/`, `src/main.js` |
| DEF-019 | **P2** | `furniture-interaction` | `open` | src/furniturePrototypes.js (525 lines) duplicates procedural furniture builders alongside cabinInterior.js | `src/furniturePrototypes.js`, `src/cabinInterior.js`, `src/islandModular.js` |
| DEF-020 | **P2** | `automated-game-testing` | `verified` | No automated CI/npm test script previously existed to gate bone ownership, world scale, rig integrity, or negative fault tests | `package.json`, `skills/` |
| DEF-021 | **P3** | `world-scale` | `open` | Unreferenced dead GLB asset public/models/bench_s0.glb (1.12 MB) remains in repository | `public/models/bench_s0.glb` |
| DEF-022 | **P3** | `world-scale` | `open` | Legacy public/models/lounge_chair.glb (838 KB) is only referenced by calibration harnesses while gameplay uses lounge_chair_s0.glb | `src/worldScaleConfig.js`, `src/scaleLab.js` |
| DEF-023 | **P3** | `game-architecture` | `open` | src/physics/jointHarness.js on commercial-rebuild (255 lines) lacks L1's expanded 6/6 biomechanical fault harness (+513 lines) | `src/physics/jointHarness.js`, `skills/automated-game-testing/scripts/run_negative_fault_tests.mjs` |
| DEF-024 | **P3** | `visual-quality-review` | `verified` | OpenCV (cv2) and Blender are not installed in the Linux execution environment | `docs/ENVIRONMENT_AND_TOOLING_AUDIT.md`, `skills/visual-quality-review/scripts/check_video_and_frames.py` |

## Detailed Records

### DEF-001 [P0] PR #6 L1 8-phase biomechanical gait, 3-rocker Foot IK & three-mesh-bvh not integrated into commercial-rebuild
- **Module**: `locomotion` | **Status**: `open`
- **Repro Steps**: Inspect src/physics/ on commercial-rebuild (59015ed) vs origin/cursor/locomotion-l1-foot-locking (9e3f484); observe src/roam.js:252 still runs procedural sine-wave applyWalkPose().
- **Evidence**: `src/roam.js:252; git diff HEAD..origin/cursor/locomotion-l1-foot-locking`
- **Root Cause**: L1 (9e3f484) and Scheme C / child-behavior-interactions (59015ed) diverged from main (2e24b26) on separate branches and were never merged.
- **Fix Plan**: Integrate L1 locomotion.js, legIk.js, gaitCurves.js, and BVH-accelerated contactWorld.js into commercial-rebuild, recalibrated to 85% child anthropometrics (BOY_SCALE = 1.1475) and wired through bonePipeline.js.
- **Target Files**: `src/physics/locomotion.js`, `src/physics/legIk.js`, `src/physics/gaitCurves.js`, `src/physics/contactWorld.js`, `src/roam.js`, `package.json`
- **Test Result**: open — verified missing via audit_gait_metrics.mjs

### DEF-002 [P0] Hat & shoe sleep removal swaps visibility/index-buffer directly without hand-reach, grasp, and placement ownership sequence
- **Module**: `object-manipulation` | **Status**: `open`
- **Repro Steps**: Trigger bed_lie inside cabin; observe hat and shoes immediately switch from worn to static nightstand/floor props without hand reach, grasp, transfer, or release animation.
- **Evidence**: `src/physics/childAccessories.js:99-185`
- **Root Cause**: Phase A prioritized non-destructive GLB triangle extraction and static prop placement; full multi-stage hand-IK prop ownership state machine was deferred.
- **Fix Plan**: Implement staged prop ownership (worn -> hand_reach -> hand_attached -> placed_on_support) with 2-bone arm IK and wrist socket attachment for hat and shoes.
- **Target Files**: `src/physics/childAccessories.js`, `src/physics/sitStateMachine.js`, `src/physics/sitSolver.js`
- **Test Result**: open — code audit confirmed instant visibility swap

### DEF-003 [P0] Third-person follow camera lacks wall/furniture collision raycast and occlusion avoidance
- **Module**: `camera-control` | **Status**: `open`
- **Repro Steps**: Walk inside the 5.20 x 4.00 x 2.60 m cabin near walls or orbit camera; observe camera.position lerping directly through cabin walls or furniture.
- **Evidence**: `src/roam.js:1414-1442`
- **Root Cause**: Camera controller only applies exponential position lerp toward camGoal without sphere/ray occlusion tests against cabin walls, ceiling, or outdoor obstacles.
- **Fix Plan**: Add BVH-accelerated sphere-cast / raycast camera spring-arm with smooth pull-in, hysteresis recovery, and indoor FOV/height adaptation.
- **Target Files**: `src/roam.js`, `src/physics/contactWorld.js`
- **Test Result**: open — code audit confirmed zero camera collision queries

### DEF-004 [P0] contactWorld.js on commercial-rebuild still uses unaccelerated Three.js Raycaster instead of three-mesh-bvh
- **Module**: `rigid-body-physics` | **Status**: `open`
- **Repro Steps**: Inspect src/physics/contactWorld.js and package.json on commercial-rebuild; three-mesh-bvh is missing from package.json and raycast is brute-force.
- **Evidence**: `src/physics/contactWorld.js; benchmark_physics_routes.mjs (1735.21 ms vs 7.82 ms per 1,000 queries = 222x slower)`
- **Root Cause**: three-mesh-bvh acceleration was only added on the L1 branch (9e3f484) and not yet declared in commercial-rebuild package.json.
- **Fix Plan**: Declare three-mesh-bvh in package.json and enable computeBoundsTree / acceleratedRaycast across terrain, cabin, pier, and furniture meshes in contactWorld.js.
- **Target Files**: `package.json`, `src/physics/contactWorld.js`
- **Test Result**: open — benchmark confirmed 222x speedup available

### DEF-005 [P1] Footstep audio is driven by distance timer (stepTimer) rather than real foot-strike contact events
- **Module**: `spatial-audio` | **Status**: `open`
- **Repro Steps**: Walk at varying speeds or start/stop rapidly; audio.playFootstep() fires when stepTimer > CHILD_STRIDE_M rather than when heel/sole contacts ground.
- **Evidence**: `src/roam.js:1366-1370`
- **Root Cause**: Procedural walk lacked heel-strike phase events from a biomechanical gait controller.
- **Fix Plan**: Trigger audio.playFootstep(surface, impactVelocity) directly from L1 heel-strike contact events with material surface tagging (sand, wood, stone, grass).
- **Target Files**: `src/roam.js`, `src/audio.js`, `src/physics/locomotion.js`
- **Test Result**: open — verified via audit_gait_metrics.mjs

### DEF-006 [P1] Soft surfaces (mattress, pillow, quilt, lounge sling) use independent analytical displacement rather than unified XPBD/vertex-collision solver
- **Module**: `soft-body-physics` | **Status**: `open`
- **Repro Steps**: Inspect src/softSurfaces.js; mattress/pillow/quilt and lounge sling use separate parametric depression formulas with no unified constraint solver or curtain cloth dynamics.
- **Evidence**: `src/softSurfaces.js:335-960`
- **Root Cause**: Analytical depressions were built incrementally per furniture item before selecting the unified Scheme D XPBD architecture.
- **Fix Plan**: Introduce lightweight deterministic XPBD soft-body solver (0.389 ms/frame benchmarked for 256 particles) unified across mattress, pillow, quilt, lounge canvas, and cabin curtains.
- **Target Files**: `src/softSurfaces.js`, `src/cabinInterior.js`
- **Test Result**: open — XPBD feasibility benchmarked in Stage 1

### DEF-007 [P1] Child stair walking lacks two-feet-per-step child mode and true Foot-IK tread locking
- **Module**: `locomotion` | **Status**: `open`
- **Repro Steps**: Walk up/down the 15 stone steps (0.154 m riser); childStairWalker applies procedural pose blend without locking planted sole to exact tread plane via 2-bone leg IK.
- **Evidence**: `src/physics/childStairWalker.js`
- **Root Cause**: Phase A implemented non-stretching stair clearance heuristics prior to L1 Foot-IK integration.
- **Fix Plan**: Couple childStairWalker with L1 legIk.js for exact tread locking, weight shift, and optional child two-feet-per-step cadence on steep risers.
- **Target Files**: `src/physics/childStairWalker.js`, `src/physics/legIk.js`, `src/physics/locomotion.js`
- **Test Result**: open — code audit confirmed

### DEF-008 [P1] Several cabin furniture and life props still rely on basic Three.js primitive BoxGeometry/CylinderGeometry assemblies
- **Module**: `interior-design` | **Status**: `open`
- **Repro Steps**: Inspect src/cabinInterior.js; storage cabinet, books, lamp parts, and frame trims use simple box/cylinder primitives lacking beveled joinery and multi-layer PBR detail.
- **Evidence**: `src/cabinInterior.js`
- **Root Cause**: Rapid procedural layout iteration prioritized Scheme C adult dimensions over commercial-grade bevels, joinery, and rich PBR normal/roughness maps.
- **Fix Plan**: Upgrade cabin furniture geometry with chamfered profiles, realistic wood joinery, multi-channel PBR textures (albedo/roughness/bump), and organic prop silhouettes.
- **Target Files**: `src/cabinInterior.js`, `src/softSurfaces.js`
- **Test Result**: open — code & visual audit confirmed

### DEF-009 [P1] Acceptance video capture pipeline needs single-view 1080p 30fps + 0.25x slow-mo export with automated frame QA gate
- **Module**: `automated-game-testing` | **Status**: `open`
- **Repro Steps**: Review Directive Section 35 vs Phase B triptych scripts; Phase B used 0.35x triptychs without standalone 1080p 30fps single-view clips and automated Python QA gate.
- **Evidence**: `Directive Section 35; skills/visual-quality-review/scripts/check_video_and_frames.py`
- **Root Cause**: Phase B script was tailored for compact 3-panel review rather than full commercial-grade 1080p single-view + 0.25x slow-mo deliverables.
- **Fix Plan**: Wire check_video_and_frames.py into Stage 9/10 Playwright recorder producing 1920x1080 30fps normal + 0.25x slow-mo clips per action with automated 0-flash/0-black/0-freeze gate.
- **Target Files**: `skills/visual-quality-review/scripts/check_video_and_frames.py`
- **Test Result**: open — detector script built & self-tested in Stage 1

### DEF-010 [P1] bonePipeline.js declares 'L1_locomotion' owner name while roam.js still executes legacy 'WalkProcedural'
- **Module**: `game-architecture` | **Status**: `open`
- **Repro Steps**: Read src/physics/bonePipeline.js:48-55; root owner is labeled 'L1_locomotion' even though L1 is absent from commercial-rebuild.
- **Evidence**: `src/physics/bonePipeline.js:48-55`
- **Root Cause**: Placeholder ownership string anticipated L1 merge that has not yet occurred.
- **Fix Plan**: Unify bonePipeline ownership stages with actual integrated L1 locomotion, Foot-IK, Arm-IK, and SitSolver stages in Stage 3/4.
- **Target Files**: `src/physics/bonePipeline.js`, `src/roam.js`
- **Test Result**: open — confirmed by audit_bone_ownership.mjs & code inspection

### DEF-011 [P1] 30 Hz vs 60/120 Hz discrete endpoint delta (30.5 mm flat walk, 40.5 mm stairs) due to variable-dt movement integration in roam.js
- **Module**: `locomotion` | **Status**: `open`
- **Repro Steps**: Run 30/60/120 Hz motion consistency test on flat walk and stone stairs; 30 Hz stops 30-40 mm from 60/120 Hz endpoint.
- **Evidence**: `Phase B 30/60/120 Hz consistency report; src/roam.js`
- **Root Cause**: roam.js integrates movement using raw frame dt rather than a fixed-timestep accumulator (FIXED_DT = 1/60) with render interpolation.
- **Fix Plan**: Adopt L1's fixed-timestep accumulator (FIXED_DT = 1/60) for all locomotion, stair, and physics updates in Stage 3/4.
- **Target Files**: `src/roam.js`, `src/physics/locomotion.js`
- **Test Result**: open — measured in Phase B

### DEF-012 [P1] Character idle/turn/stop transitions lack inertial blending and turn-in-place foot stepping
- **Module**: `character-animation` | **Status**: `open`
- **Repro Steps**: Rotate character heading sharply in roam mode; character pivots root instantaneously without foot lift/replant step.
- **Evidence**: `src/roam.js`
- **Root Cause**: Procedural walk only animates forward translation; yaw rotation directly sets boy.rotation.y.
- **Fix Plan**: Add turn-in-place stepping, start/stop deceleration blend, and breathing/weight-shift micro-motion in Stage 3.
- **Target Files**: `src/roam.js`, `src/physics/locomotion.js`
- **Test Result**: open — code audit confirmed

### DEF-013 [P2] Legacy src/restContact.js overlaps with contactWorld.js and softSurfaces.js
- **Module**: `game-architecture` | **Status**: `open`
- **Repro Steps**: Inspect src/restContact.js (62 lines); sampleSupportY duplicates contactWorld raycasting and createLoungeDeformer is a 1-line wrapper around createLoungeSling.
- **Evidence**: `src/restContact.js:1-62`
- **Root Cause**: Retained for backward compatibility with scaleShowcase.js and s0AuditRunner.js during iterative refactors.
- **Fix Plan**: Route all support queries through BVH-backed contactWorld.js and deprecate/remove redundant wrappers in restContact.js.
- **Target Files**: `src/restContact.js`, `src/roam.js`, `src/physics/contactWorld.js`
- **Test Result**: open — confirmed by import graph audit

### DEF-014 [P2] Three large calibration/audit harnesses (scaleLab.js, scaleShowcase.js, s0AuditRunner.js = 2,853 lines) reside inside production src/
- **Module**: `game-architecture` | **Status**: `open`
- **Repro Steps**: Count lines in src/scaleLab.js (1,537), src/scaleShowcase.js (823), src/s0AuditRunner.js (493) loaded via src/boot.js.
- **Evidence**: `src/boot.js; src/scaleLab.js; src/scaleShowcase.js; src/s0AuditRunner.js`
- **Root Cause**: Historical S0/Scheme-C calibration UIs were kept alongside gameplay entrypoints.
- **Fix Plan**: Keep lazy-imported via dynamic import() so production bundle size for roam=0 / roam=1 is not bloated, and prune obsolete S0 miniature paths.
- **Target Files**: `src/boot.js`, `src/scaleLab.js`, `src/scaleShowcase.js`, `src/s0AuditRunner.js`
- **Test Result**: open — confirmed by import graph audit

### DEF-015 [P2] 0.95 m adult stair safety railing is 118.5 mm above 85% child comfortable reach without an optional lower child handrail or explicit posture note
- **Module**: `environment-design` | **Status**: `open`
- **Repro Steps**: Inspect src/physics/childStairWalker.js:230-234; railingHeightM=0.95 m vs comfortableReach=0.8315 m (max reach 0.9433 m).
- **Evidence**: `src/physics/childStairWalker.js:35-36, 230-234`
- **Root Cause**: Normal adult building code railing is 0.95 m and bone stretching is strictly forbidden.
- **Fix Plan**: Keep 0.95 m main adult railing locked; optionally add a realistic lower secondary wooden rail (0.68 m) or natural open-arm balance posture when ascending steps.
- **Target Files**: `src/islandModular.js`, `src/physics/childStairWalker.js`
- **Test Result**: open — measured in Phase A/B

### DEF-016 [P2] Cabin interior lighting lacks true window sun-shaft contrast, dynamic hearth flicker shadow, and unified tone-mapping exposure balance with outdoor beach
- **Module**: `lighting-rendering` | **Status**: `open`
- **Repro Steps**: Walk from bright coastal beach through cabin doorway into interior; exposure and shadow contrast shift abruptly without adaptation.
- **Evidence**: `src/cabinInterior.js; src/world.js`
- **Root Cause**: Fixed renderer toneMappingExposure and static point lights without smooth indoor/outdoor exposure adaptation.
- **Fix Plan**: Implement smooth indoor/outdoor exposure transition, animated warm fireplace light flicker, and soft window bounce fill in Stage 8.
- **Target Files**: `src/cabinInterior.js`, `src/world.js`, `src/main.js`
- **Test Result**: open — visual audit confirmed

### DEF-017 [P2] Audio system lacks spatial attenuation for ocean waves, campfire crackle, and indoor cabin acoustic muffling
- **Module**: `spatial-audio` | **Status**: `open`
- **Repro Steps**: Inspect src/audio.js (299 lines); ocean/ambient sounds do not attenuate by distance or apply low-pass filtering when entering the enclosed wooden cabin.
- **Evidence**: `src/audio.js`
- **Root Cause**: Procedural Web Audio synthesizer was built for outdoor stone-skipping first.
- **Fix Plan**: Add distance-based gain curves for ocean/campfire/fireplace and gentle low-pass filter transition when inside cabin.
- **Target Files**: `src/audio.js`, `src/roam.js`
- **Test Result**: open — code audit confirmed

### DEF-018 [P2] straw_hat_boy_rigged.glb is 10.50 MB uncompressed (47,194 tris) with no Draco/KTX2 compression or LOD strategy
- **Module**: `performance-profiling` | **Status**: `open`
- **Repro Steps**: Check public/models/straw_hat_boy_rigged.glb file size (10,496,828 bytes) and island_base.glb (4.11 MB, 89,998 tris).
- **Evidence**: `public/models/straw_hat_boy_rigged.glb; public/models/island_base.glb`
- **Root Cause**: Raw Tripo-exported GLB assets with embedded uncompressed textures.
- **Fix Plan**: Profile draw calls, GPU memory, and mobile load time in Stage 9; evaluate lossless/visually-identical texture compression while preserving original asset backups.
- **Target Files**: `public/models/`, `src/main.js`
- **Test Result**: open — measured via audit_world_scale.mjs

### DEF-019 [P2] src/furniturePrototypes.js (525 lines) duplicates procedural furniture builders alongside cabinInterior.js
- **Module**: `furniture-interaction` | **Status**: `open`
- **Repro Steps**: Inspect src/furniturePrototypes.js usage (islandModular.js & scaleShowcase.js) vs cabinInterior.js.
- **Evidence**: `src/furniturePrototypes.js`
- **Root Cause**: Prototype furniture generators were created during S0 before Scheme C cabin consolidation.
- **Fix Plan**: Audit and consolidate shared furniture geometry builders so indoor and outdoor wood/fabric shaders stay visually unified.
- **Target Files**: `src/furniturePrototypes.js`, `src/cabinInterior.js`, `src/islandModular.js`
- **Test Result**: open — confirmed by import graph audit

### DEF-020 [P2] No automated CI/npm test script previously existed to gate bone ownership, world scale, rig integrity, or negative fault tests
- **Module**: `automated-game-testing` | **Status**: `verified`
- **Repro Steps**: Inspect package.json scripts prior to Stage 1; only dev, build, preview existed.
- **Evidence**: `package.json`
- **Root Cause**: Verification scripts were run ad-hoc during earlier phases rather than registered as a reproducible npm test suite.
- **Fix Plan**: Add npm run test:stage1 executing all 8 core skill verification scripts and 10/10 negative fault tests.
- **Target Files**: `package.json`, `skills/`
- **Test Result**: verified — implemented & passing in Stage 1

### DEF-021 [P3] Unreferenced dead GLB asset public/models/bench_s0.glb (1.12 MB) remains in repository
- **Module**: `world-scale` | **Status**: `open`
- **Repro Steps**: Search all src/*.js for 'bench_s0.glb'; 0 references found.
- **Evidence**: `public/models/bench_s0.glb; audit_world_scale.mjs output`
- **Root Cause**: Replaced by Scheme C adult-scaled bench.glb during world-scale-human migration.
- **Fix Plan**: Archive or remove after verifying no external/historical link requires it (do not delete original assets without explicit archival).
- **Target Files**: `public/models/bench_s0.glb`
- **Test Result**: open — flagged by audit_world_scale.mjs

### DEF-022 [P3] Legacy public/models/lounge_chair.glb (838 KB) is only referenced by calibration harnesses while gameplay uses lounge_chair_s0.glb
- **Module**: `world-scale` | **Status**: `open`
- **Repro Steps**: Check references to lounge_chair.glb vs lounge_chair_s0.glb across src/.
- **Evidence**: `public/models/lounge_chair.glb; public/models/lounge_chair_s0.glb`
- **Root Cause**: S0 sling replacement introduced lounge_chair_s0.glb while keeping lounge_chair.glb for side-by-side scaleLab comparison.
- **Fix Plan**: Document canonical asset mapping in worldScaleConfig.js and avoid shipping unused GLBs in production deploys.
- **Target Files**: `src/worldScaleConfig.js`, `src/scaleLab.js`
- **Test Result**: open — confirmed by GLB asset audit

### DEF-023 [P3] src/physics/jointHarness.js on commercial-rebuild (255 lines) lacks L1's expanded 6/6 biomechanical fault harness (+513 lines)
- **Module**: `game-architecture` | **Status**: `open`
- **Repro Steps**: Compare src/physics/jointHarness.js between HEAD and origin/cursor/locomotion-l1-foot-locking.
- **Evidence**: `git diff HEAD..origin/cursor/locomotion-l1-foot-locking -- src/physics/jointHarness.js`
- **Root Cause**: L1 branch expanded jointHarness independently.
- **Fix Plan**: Merge L1 jointHarness fault checks with Stage 1's 10/10 negative fault suite during Stage 3/4 L1 integration.
- **Target Files**: `src/physics/jointHarness.js`, `skills/automated-game-testing/scripts/run_negative_fault_tests.mjs`
- **Test Result**: open — confirmed by cross-branch diff

### DEF-024 [P3] OpenCV (cv2) and Blender are not installed in the Linux execution environment
- **Module**: `visual-quality-review` | **Status**: `verified`
- **Repro Steps**: Run blender --version and python3 -c 'import cv2' on box.
- **Evidence**: `docs/ENVIRONMENT_AND_TOOLING_AUDIT.md`
- **Root Cause**: Base Linux container ships Python 3.13 + PIL 13.0.0 + numpy 2.5.5 + FFmpeg 7.1.6 + Chrome 157 + Playwright 1.64.1 without Blender or OpenCV.
- **Fix Plan**: Use PIL + numpy + FFmpeg/ffprobe for automated visual QA (already verified in check_video_and_frames.py) and Three.js procedural/GLB tooling or Tripo when 3D assets are needed; never claim Blender/cv2 usage.
- **Target Files**: `docs/ENVIRONMENT_AND_TOOLING_AUDIT.md`, `skills/visual-quality-review/scripts/check_video_and_frames.py`
- **Test Result**: verified — documented honestly and fallback verified



## Stage 2–5 Verification Closure Summary (2026-12-25 UTC+8)
- **Verified Defects**: **9 / 24** (**15** remaining `open` for Stages 6–10)
- **DEF-001** (`verified`): Verified in Stage 2–5 (npm run test:stage2_5): Integrated L1 8-phase gait (gaitCurves.js), 2-bone 3-rocker Foot IK (legIk.js), and stance foot locking (locomotion.js) recalibrated for 85% Scheme C child scale. Live Chromium metrics: maxBoneStretchMm=0.0005 mm, meanStanceSlipMm=0.441 mm, p95StanceSlipMm=6.003 mm, maxStanceSlipMm=7.827 mm (<=8 mm), kneeMinFlexDeg=10.17 deg (0 hyperextension).
- **DEF-003** (`verified`): Verified in Stage 2–5 (verify_camera_collision.mjs + verify_stage2_5_browser.py): Implemented BVH-accelerated collision-aware 3rd-person cameraController.js with 0.18 m sphere margin, 0.22 m indoor cabin safety box, and asymmetric spring damping (18/s pull-in, 4.5/s release). Indoor 360-deg orbit sweep: wallClipCount=0, 0/72 margin violations, 0.18 ms/frame query.
- **DEF-004** (`verified`): Verified in Stage 2–5 (verify_stage2_5_browser.py): Integrated three-mesh-bvh ^0.10.1 into contactWorld.js (computeBoundsTree + acceleratedRaycast). Active on 298 static meshes (248,352 triangles, built in 110 ms); live terrain raycast = 0.129 ms/ray (< 1 ms budget).
- **DEF-007** (`verified`): Verified in Stage 2–5 (verify_leg_ik.mjs + verify_stage2_5_browser.py): Upgraded childStairWalker.js to real 2-bone Foot IK (legIk.js) with alternating & step-by-step child cadence, stance tread locking, and smooth bottom/top landing blends across all 15 stone steps (0.1536 m riser, 0.320 m tread). Metrics: riserClipCount=0, minRiserClearance=32.0 mm, maxBoneStretchMm=0.0004 mm, out-of-reach 0.95 m adult railing honestly flagged without arm stretch.
- **DEF-010** (`verified`): Verified in Stage 2–5 (audit_bone_ownership.mjs + verify_stage2_5_browser.py): Replaced legacy WalkProcedural with L1_locomotion single bone owner in bonePipeline.js and roam.js. Live walk & stair boneConflicts = 0.
- **DEF-011** (`verified`): Verified in Stage 2–5 (verify_leg_ik.mjs + verify_stage2_5_browser.py): Added deterministic fixed 1/60 s (FIXED_DT = 1/60) accumulator in locomotion.js. 30 Hz vs 60 Hz vs 120 Hz endpoint delta = 0.0000 mm (<= 1.0 mm).
- **DEF-012** (`verified`): Verified in Stage 2–5 (verify_leg_ik.mjs + verify_stage2_5_browser.py): Added velocity-ramped acceleration/deceleration inertia (ACCEL=5.4 m/s^2, DECEL=7.2 m/s^2), turn-rate limiting with cornering speed modulation & pelvis bank, locked stance-foot yaw during turns, and smooth stop-settle in locomotion.js.
