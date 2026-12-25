# Collision-Aware Camera Control Skill (`skills/camera-control/`)

## 1. Purpose & Scope
Third-person collision-aware camera controller using `three-mesh-bvh` raycasts, sphere-margin probes, indoor cabin safety bounds, and asymmetric spring damping (`DEF-003`).

## 2. Target Architecture & Files
- `src/physics/cameraController.js` — BVH-accelerated collision-aware 3rd-person camera controller
- `src/physics/contactWorld.js` — `raycastSegment()` and `getCameraObstacleRoots()` backed by `MeshBVH`
- `src/roam.js` — Wires `cameraController.update()` for indoor cabin, outdoor roam, resting, and lookout views

## 3. Hard Physical Constraints
- **Zero Wall Clipping**: `wallClipCount === 0` across full 360° indoor cabin orbits.
- **Sphere Margin**: `0.18 m` probe radius (center + 4 orthogonal rays) and `0.22 m` indoor wall/ceiling clearance.
- **Asymmetric Spring Damping**: Fast pull-in (`18.0/s`) on obstruction, slower release (`4.5/s`) when clear to prevent jitter.
- **Terrain Clearance**: Camera never dips below outdoor island terrain (`y >= groundY + 0.35 m`).
- **BVH Budget**: Camera occlusion raycasts stay well under `< 1.0 ms/frame`.

## 4. Diagnostics Contract
`cameraController.getCameraDiagnostics()` returns:
- `wallClipCount`, `currentDistance`, `desiredDistance`, `occluded`, `insideCabin`, `marginM`, `indoorWallMarginM`, `lastHitSurface`, `bvhAccelerated`.

## 5. Executable Verification Script
```bash
node skills/camera-control/scripts/verify_camera_collision.mjs
```

## 6. Pass Criteria
- `wallClipCount === 0` across 72 indoor 360° orbit angles (including extreme desired distances `4.5 m`)
- Outdoor obstacle occlusion pulls camera strictly in front of blocking wall with `>= 0.17 m` margin
- Pull-in damping speed > release damping speed (zero jitter)
- 1,000 BVH camera segment raycasts complete well within frame budget (`< 1 ms` per 5-ray frame)
