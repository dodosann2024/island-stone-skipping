# Unified XPBD Soft-Body Physics Skill (`skills/soft-body-physics/`)

## 1. Domain & Scope
Deterministic Extended Position Based Dynamics (XPBD) soft-body simulation powering cabin mattress, pillow, draped quilt, beach lounger canvas sling, desk chair booster cushion, and pleated window curtains (`DEF-006`).

## 2. Core Engineering Principles
- Single unified XPBD particle grid per soft surface — visual mesh vertices and physical height queries read the EXACT SAME grid.
- Fixed `1/60 s` deterministic sub-stepping with Gauss-Seidel distance, bending, and elastic foundation anchor constraints.

## 3. Target Files & Modules
- `src/physics/softSurfaces.js` — `XPBDClothGrid`, `createUnifiedSoftBodyManager`, `sampleSoftSurfaceHeight`, `getSoftBodyDiagnostics`.
- `src/softSurfaces.js` — Connects bed mattress/pillow/quilt & beach lounger sling meshes to the unified XPBD manager.
- `src/cabinInterior.js` — Connects chair booster cushion & window curtains to the unified XPBD manager.

## 4. Physical & Kinematic Constraints
- Visual-to-collision height discrepancy: `maxVisualCollisionErrorMm < 1.0 mm` (typically `< 0.05 mm`).
- Total CPU step budget across all registered soft surfaces: `< 1.0 ms/frame`.
- Rigid frames (bedstead, lounger driftwood rails, curtain rod) remain 100% rigid.

## 5. Architecture & Data Flow
`Body colliders -> XPBDClothGrid.step(1/60) -> sampleDisplacementLocal() -> BOTH syncToMesh() AND sampleSoftSurfaceHeight()`.

## 6. Diagnostics Contract
`getSoftBodyDiagnostics()` returns `{ solver: "XPBD", surfaceCount, totalParticles, totalConstraints, lastStepMs, avgStepMs, maxVisualCollisionErrorMm, surfaces }`.

## 7. Failure Modes & Guards
- Divergent analytical vs. collision displacement -> prevented by shared `sampleDisplacementLocal` query.
- Unstable cloth blow-up -> prevented by XPBD compliance regularization and displacement clamps.

## 8. Negative Fault Scenarios
- Mutating a mesh vertex outside XPBD immediately surfaces in `measureVisualCollisionErrorMm()`.

## 9. Determinism
Two managers initialized with identical grids and colliders produce bit-identical particle positions across 60 Hz steps.

## 10. Executable Verification Script
```bash
node skills/soft-body-physics/scripts/verify_xpbd_sync.mjs
```

## 11. Pass Criteria
- All 7 soft surfaces registered and stepped in `< 1.0 ms/frame`.
- `maxVisualCollisionErrorMm < 1.0 mm`.
- Deterministic repeatability delta === `0.0000 mm`.
