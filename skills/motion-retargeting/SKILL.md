# Motion Retargeting (Adult World <-> 85% Child) Skill (`skills/motion-retargeting/`)

## 1. Domain & Scope
Proportion-preserving motion retargeting between Scheme C adult-scale architecture/furniture (`1.75 m` adult reference) and the 85% child protagonist (`0.986 m` barefoot, `1.124 m` with straw hat, `BOY_SCALE = 1.1475`).

## 2. Core Engineering Principles
- NEVER scale down furniture or stretch child bones to force adult foot-to-floor contact.
- Retarget adult sit/lie/stair/handrail targets into child-biomechanical equivalents: natural dangling legs on `0.44 m` adult seats, two-stage climb-up arcs, two-step stair cadence, and comfortable `0.62 m` child lower handrail (`DEF-015`).
- Preserve exact bone lengths (`maxBoneStretch <= 1.0 mm`) across every retargeted pose.

## 3. Target Files & Modules
- `src/worldScaleConfig.js` — Locked `ADULT_REFERENCE_HEIGHT_M = 1.75`, `BOY_SCALE_FACTOR = 0.85`, `BOY_ANTHROPOMETRICS`, `ERGONOMIC_STANDARDS`.
- `src/physics/sitSolver.js` — Child hip/thigh/calf retargeting onto adult seats & loungers.
- `src/physics/childStairWalker.js` — Child stair ascent/descent & lower child handrail ergonomics.

## 4. Constraints & Contracts
- Child thigh+calf length < adult `0.44 m` seat height => natural dangling calves on adult bench/chair.
- Child comfortable handrail reach (`~0.83 m`) comfortably grasps secondary `0.62 m` wooden handrail without bone stretch.

## 5. Architecture & Data Flow
`AdultFurnitureAnchor -> RetargetToChildAnthropometrics(BOY_ANTHROPOMETRICS) -> LegIK/SitSolver -> BoneAudit(<= 1.0 mm)`.

## 6. Diagnostics Contract
`childStairWalker.getDiagnostics()` reports `childHandrailHeightM: 0.62` and `childHandrailReachableWithoutStretch: true`.

## 7. Failure Modes & Guards
- Forcing child feet to floor from a `0.44 m` seat stretches thighs/calves -> caught by `boneAudit.js` & `verify_motion_retargeting.mjs`.

## 8. Negative Fault Scenarios
- Injecting an un-retargeted `0.95 m` reach target that requires > 50 mm arm stretch is rejected.

## 9. Legal & Technical References
- Gleicher (1998), *Retargetting Motion to New Characters* (SIGGRAPH).
- Scheme C locked world-scale standard (`docs/LKG_BASELINE_MATRIX.md`).

## 10. Executable Verification Script
```bash
node skills/motion-retargeting/scripts/verify_motion_retargeting.mjs
```

## 11. Pass Criteria
- Scheme C scale ratio `0.85` and child anthropometrics verified.
- Secondary child handrail `0.62 m` verified within child comfortable reach without bone stretch.
- Negative fault test catches illegal bone-stretch retargeting.
