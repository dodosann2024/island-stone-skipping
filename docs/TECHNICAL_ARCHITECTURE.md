# Technical Architecture & Physics Route Evaluation (Stage 1 — Section 15)

- **Evaluation Script**: `skills/rigid-body-physics/scripts/benchmark_physics_routes.mjs`
- **Test Mesh**: 20,000-triangle procedural island terrain/furniture proxy (100×100 grid), 1,000 deterministic raycast queries, 1,000 analytical 2-bone IK solves, and 60-frame XPBD soft-body simulation (16×16 = 256 particles, 4 substeps/frame).

## 1. Real Measured Benchmark Results (This Linux Box, Node v24.24.0)

| Metric | Measured Value |
|---|---:|
| BVH one-time build time (20,000 tris) | **16.57 ms** |
| Native Three.js brute-force raycast (1,000 queries) | **1,735.21 ms** |
| `three-mesh-bvh` accelerated raycast (1,000 queries) | **7.82 ms** (**222.0× speedup**) |
| Analytical 2-bone limb IK (1,000 solves) | **0.234 ms** |
| Pure-JS XPBD soft-body solver (256 particles, 4 substeps) | **0.389 ms / frame** |

### Estimated Per-Frame Physics CPU Budget (12 contact queries + 4 limb IK + 1 active soft surface @ 60 Hz = 16.67 ms budget)
| Route | Estimated Frame CPU | Bundle / Memory Cost | Determinism | Verdict |
|---|---:|---|---|---|
| **Scheme A (Native Raycast, no BVH)** | **20.822 ms** | 0 KB extra | High | **REJECTED** — exceeds 16.67 ms 60 Hz frame budget on raycasts alone. |
| **Scheme A+ (`three-mesh-bvh` only)** | **0.094 ms** | ~45 KB min+gz (MIT) | High | Fast rigid queries, but lacks soft-body and biomechanical IK layers. |
| **Scheme B (Pure Rapier3D Rigid-Body)** | ~0.8–1.5 ms (+WASM sync) | ~2.1 MB WASM gz / 15.0 MB unpacked (Apache-2.0) | High | **NOT PRIMARY** — rigid capsule character physics fights anatomical 5-class child seating/climbing constraints and adds heavy WASM load on mobile browsers without dynamic prop-stacking gameplay. |
| **Scheme C (BVH/Rigid + Custom Biomechanical IK)** | **0.095 ms** | ~45 KB min+gz | High (fixed `1/60` dt) | Excellent rigid + character foundation, but leaves mattress/pillow/quilt/canvas/curtain as ad-hoc analytical formulas. |
| **Scheme D (Hybrid: `three-mesh-bvh` Rigid + Custom Biomechanical IK/5-Class Contact + Lightweight XPBD Soft-Body)** | **0.484 ms** (< 3% of 60 Hz budget) | ~45 KB min+gz (zero WASM overhead) | **Deterministic** (fixed `1/60` dt, 4 XPBD substeps) | **RECOMMENDED & SELECTED** |

## 2. Chosen Architecture: Scheme D (Pragmatic Hybrid)
1. **Rigid Collision & Terrain/Furniture/Camera Queries**: `three-mesh-bvh` (`0.10.1`, MIT) integrated into `src/physics/contactWorld.js` (proven 222× speedup, 16.57 ms startup build, zero WASM startup latency on mobile Safari/Chrome).
2. **Character Locomotion & Biomechanical IK**: Integrate PR #6 L1 (`locomotion.js`, `legIk.js`, `gaitCurves.js`) recalibrated to 85% child anthropometrics (`BOY_SCALE = 1.1475`) with fixed-timestep `FIXED_DT = 1/60` and unified `bonePipeline.js` single-owner frame arbitration.
3. **Furniture Interaction**: Unified 5-class contact solver (`load_bearing`, `auxiliary_support`, `free_moving`, `no_penetration`, `allowed_dangling`) verified directly against CPU-skinned visible vertices.
4. **Soft-Body Surfaces**: Deterministic pure-JS XPBD constraint solver (`0.389 ms/frame` for 256 particles) driving mattress depression, pillow cradling, quilt drape, beach lounger sling sag, and cabin curtain folds.
5. **Optional Escape Hatch**: `@dimforge/rapier3d-compat` (`0.21.0`, Apache-2.0) remains pre-vetted if future gameplay introduces multi-body dynamic prop stacking/throwing beyond stone-skipping.
