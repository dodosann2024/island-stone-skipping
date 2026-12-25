# Full-Body & 2-Bone Leg IK Skill (`skills/full-body-ik/`)

## 1. Purpose & Scope
Analytical 2-bone Foot IK, 3-rocker virtual sole anchoring (`heel`, `ball`, `toe`), and continuous stair tread locking for the 85% Scheme C child protagonist (`BOY_SCALE = 1.1475`).

## 2. Target Architecture & Files
- `src/physics/legIk.js` — Analytical 2-bone leg IK (`solveTwoBonePositions`, `solveLegIk`, `alignFootToPitch`, `ankleTargetFromPivot`, `measureBoneStretchMm`)
- `src/physics/gaitCurves.js` — 8-phase Perry & Winter periodic splines recalibrated for 85% child anatomy
- `src/physics/locomotion.js` — Fixed `1/60 s` L1 locomotion controller with world-space stance foot locking
- `src/physics/childStairWalker.js` — 15-step continuous ascent/descent using real 2-bone Foot IK

## 3. Hard Physical & Anatomical Constraints
- **Zero Bone Stretch**: `maxBoneStretchMm === 0.00 mm` (pure bone rotations only; `bone.position` never mutated on limb bones).
- **Zero Knee Hyperextension**: `2.0° <= kneeFlexDeg <= 145.0°` enforced by character-forward pole vector and anatomical knee clamp.
- **Zero Foot Flip**: Bind-pose sole normal tracked per side so left/right opposite mesh windings never invert.
- **3-Rocker Virtual Sole Anchors**: `heel` (IC/LR `0.00–0.12`), `full` (MSt `0.12–0.42`), `ball` (TSt/PSw `0.42–0.60`).
- **Stair Riser Clearance**: `riserClearanceMm >= 18 mm`, `riserClipCount === 0`, `boneStretchMm === 0.00 mm` across all 15 adult steps (`0.1536 m` riser, `0.320 m` tread).
- **Fixed-Timestep Determinism**: 30 Hz, 60 Hz, and 120 Hz runs diverge by `<= 1.0 mm`.

## 4. Reference Dimensions (85% Child — Scheme C)
- `thighLengthM = 0.1382 m`, `shinLengthM = 0.1298 m`, `totalLegLengthM = 0.2680 m`
- `pelvisHeightM = 0.3500 m`, `footLengthM = 0.1957 m`, `ankleHeightM = 0.0826 m`
- `CHILD_STRIDE_M = 0.357 m`, `WALK_SPEED = 1.83 m/s`

## 5. Solver Pipeline Order
1. Restore canonical bind pose (zero drift across frame rates).
2. Apply whole-body CoM bob/shift and upper-body counter-rotations under `L1_locomotion` single bone owner.
3. Align foot to desired world yaw and rocker pitch (`alignFootToPitch`).
4. Compute ankle target from active virtual sole anchor (`ankleTargetFromPivot`).
5. Solve 2-bone analytic IK (`solveLegIk`) + Pass-2 micro-correction (`<= 0.8 mm`) + 3-anchor penetration guard.
6. Verify live `measureBoneStretchMm(bones, bindLengths).maxStretchMm === 0`.

## 6. Failure Modes Prevented
- Knee backward bend / hyperextension (`DEF-001`)
- Limb bone stretching during stair climbing or adult railing reach (`DEF-007`)
- Stance foot sliding / ice skating (`DEF-001`)
- Frame-rate dependent stride drift between 30/60/120 Hz (`DEF-011`)

## 7. Diagnostics Contract
- `locomotion.getDiagnostics()`: `maxBoneStretchMm`, `maxStanceSlipMm`, `p95StanceSlipMm`, `kneeMinFlexDeg`, `kneeMaxFlexDeg`, `fixedDt`, `boneOwner`
- `stairWalker.getDiagnostics()`: `ikActive`, `riserClearanceMm`, `riserClipCount`, `stanceTreadErrorMm`, `boneStretchMm`, `cadenceMode`

## 8. Executable Verification Script
```bash
node skills/full-body-ik/scripts/verify_leg_ik.mjs
```

## 9. Pass Criteria
- `maxBoneStretchMm <= 0.05 mm` (exact `0.00 mm` expected)
- `0` knee hyperextensions across all tested walk & stair poses
- All 3 virtual sole anchors (`heel`, `ball`, `toe`) respond accurately to rocker pitch
- Stair ascent & descent across all 15 steps: `riserClipCount === 0`, `boneStretchMm === 0`
- 30 Hz vs 60 Hz vs 120 Hz endpoint delta `<= 1.0 mm`

## 10. Integration Points
Wired into `src/roam.js`, `src/physics/bonePipeline.js`, and `npm run test:stage2_5`.

## 11. Maintenance Notes
Never rewrite XYZ Euler angles directly after world-space quaternion IK; always use `rotateBoneWorld` to prevent Euler gimbal fold on the 18-bone rig.
