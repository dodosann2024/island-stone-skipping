# Defect Database — Island Stone-Skipping Commercial Rebuild

- **Branch**: `commercial-rebuild`
- **Updated**: 2026-12-25 (Post Stages 6–8)
- **Totals**: **24** defects | **13 verified** | **11 open** (`P0 open: 0`, `P1 open: 1`, `P2 open: 7`, `P3 open: 3`)

| ID | Severity | Status | Title | Resolution / Notes |
|---|---|---|---|---|
| DEF-001 | P0 | **verified** | PR #6 L1 8-phase biomechanical gait, 3-rocker Foot IK & three-mesh-bvh not integrated into commercial-rebuild | — |
| DEF-002 | P0 | **verified** | Hat & shoe sleep removal swaps visibility/index-buffer directly without hand-reach, grasp, and placement ownership sequence | Closed in Stage 6-8: src/physics/childAccessories.js implements explicit per-prop ownership (worn \| in_hand_R \| in_hand_L \| placed_bedside) with 8-phase sleep & wake sequences, velocity-bounded arcs (maxFrameJumpMm = 15.605 mm <= 25 mm, teleports = 0), verified by verify_prop_ownership.mjs & verify_stage6_8_browser.py. |
| DEF-003 | P0 | **verified** | Third-person follow camera lacks wall/furniture collision raycast and occlusion avoidance | — |
| DEF-004 | P0 | **verified** | contactWorld.js on commercial-rebuild still uses unaccelerated Three.js Raycaster instead of three-mesh-bvh | — |
| DEF-005 | P1 | **verified** | Footstep audio is driven by distance timer (stepTimer) rather than real foot-strike contact events | Closed in Stage 6-8: Removed blind stepTimer from src/roam.js; locomotion.js (IC heel-strike) & childStairWalker.js (tread touchdown) emit real onFootStrike events across 5 surface materials (sand, pier_wood, stone_step, cabin_wood, cabin_rug) + fabric rustle in src/audio.js; verified by verify_contact_audio.mjs & verify_stage6_8_browser.py (timerDrivenDisabled === true). |
| DEF-006 | P1 | **verified** | Soft surfaces (mattress, pillow, quilt, lounge sling) use independent analytical displacement rather than unified XPBD/vertex-collision solver | Closed in Stage 6-8: Unified deterministic XPBD soft-body solver in src/physics/softSurfaces.js powers bed mattress, pillow, draped quilt, lounger sling, chair booster cushion, and window curtains from a single particle grid (avgStepMs = 0.1667 ms browser / 0.4903 ms Node, maxVisualCollisionErrorMm = 0.00 mm < 1.0 mm); verified by verify_xpbd_sync.mjs & verify_stage6_8_browser.py. |
| DEF-007 | P1 | **verified** | Child stair walking lacks two-feet-per-step child mode and true Foot-IK tread locking | — |
| DEF-008 | P1 | **verified** | Several cabin furniture and life props still rely on basic Three.js primitive BoxGeometry/CylinderGeometry assemblies | Closed in Stage 6-8: Elevated src/cabinInterior.js craftsmanship (238 meshes, 4 warm point lights, brass curtain rings + XPBD curtains, rounded XPBD chair cushion, desk brass drawer pulls, fireplace mantel clock + pulsing embers, framed cabinet doors) while locking exact Scheme C dimensions; verified by verify_cabin_craft.mjs & verify_stage6_8_browser.py. |
| DEF-009 | P1 | **open** | Acceptance video capture pipeline needs single-view 1080p 30fps + 0.25x slow-mo export with automated frame QA gate | — |
| DEF-010 | P1 | **verified** | bonePipeline.js declares 'L1_locomotion' owner name while roam.js still executes legacy 'WalkProcedural' | — |
| DEF-011 | P1 | **verified** | 30 Hz vs 60/120 Hz discrete endpoint delta (30.5 mm flat walk, 40.5 mm stairs) due to variable-dt movement integration in roam.js | — |
| DEF-012 | P1 | **verified** | Character idle/turn/stop transitions lack inertial blending and turn-in-place foot stepping | — |
| DEF-013 | P2 | **open** | Legacy src/restContact.js overlaps with contactWorld.js and softSurfaces.js | — |
| DEF-014 | P2 | **open** | Three large calibration/audit harnesses (scaleLab.js, scaleShowcase.js, s0AuditRunner.js = 2,853 lines) reside inside production src/ | — |
| DEF-015 | P2 | **open** | 0.95 m adult stair safety railing is 118.5 mm above 85% child comfortable reach without an optional lower child handrail or explicit posture note | — |
| DEF-016 | P2 | **open** | Cabin interior lighting lacks true window sun-shaft contrast, dynamic hearth flicker shadow, and unified tone-mapping exposure balance with outdoor beach | — |
| DEF-017 | P2 | **open** | Audio system lacks spatial attenuation for ocean waves, campfire crackle, and indoor cabin acoustic muffling | — |
| DEF-018 | P2 | **open** | straw_hat_boy_rigged.glb is 10.50 MB uncompressed (47,194 tris) with no Draco/KTX2 compression or LOD strategy | — |
| DEF-019 | P2 | **open** | src/furniturePrototypes.js (525 lines) duplicates procedural furniture builders alongside cabinInterior.js | — |
| DEF-020 | P2 | **verified** | No automated CI/npm test script previously existed to gate bone ownership, world scale, rig integrity, or negative fault tests | — |
| DEF-021 | P3 | **open** | Unreferenced dead GLB asset public/models/bench_s0.glb (1.12 MB) remains in repository | — |
| DEF-022 | P3 | **open** | Legacy public/models/lounge_chair.glb (838 KB) is only referenced by calibration harnesses while gameplay uses lounge_chair_s0.glb | — |
| DEF-023 | P3 | **open** | src/physics/jointHarness.js on commercial-rebuild (255 lines) lacks L1's expanded 6/6 biomechanical fault harness (+513 lines) | — |
| DEF-024 | P3 | **verified** | OpenCV (cv2) and Blender are not installed in the Linux execution environment | — |
