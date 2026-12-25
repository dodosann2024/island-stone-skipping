# Character Rigging & 18-Bone Skinning Skill (`skills/character-rigging/`)

## 1. Domain & Scope
glTF 2.0 18-bone humanoid skeleton rigging, skinning weight integrity, inverse bind matrices, and single-writer bone ownership for the 85% child protagonist (`public/models/straw_hat_boy_rigged.glb`, `BOY_SCALE = 1.1475`).

## 2. Core Engineering Principles
- Preserve the exact 18-bone Mixamo-compatible humanoid hierarchy (`Hips -> Spine -> Spine1 -> Spine2 -> Neck -> Head`, `L/R_UpperArm -> Forearm -> Hand`, `L/R_Thigh -> Calf -> Foot`).
- Every skinned vertex must have normalized bone weights (`sum(WEIGHTS_0) ≈ 1.0 ± 1e-3`) referencing valid joint indices `0..17`.
- Never stretch bone lengths at runtime (`maxBoneStretch <= 1.0 mm`) and enforce strict single-writer bone ownership via `src/physics/bonePipeline.js`.

## 3. Target Files & Modules
- `public/models/straw_hat_boy_rigged.glb` — 18-bone rigged protagonist GLB (optimized in Stage 14A from 10.50 MB to 3.34 MB with 100% byte-identical geometry & skinning).
- `src/physics/bonePipeline.js` — Runtime bone ownership arbiter & single-writer assertion guard.
- `src/physics/boneAudit.js` — Continuous bone-length invariance monitor.

## 4. Constraints & Contracts
- `skin.joints.length === 18`, all `inverseBindMatrices` finite & invertible (`|det| > 1e-6`).
- Uniform root scale `1.1475` locked to `BOY_SCALE`; zero non-uniform bone scaling.

## 5. Architecture & Data Flow
`GLTFLoader -> SkinnedMesh(18 joints) -> BonePipeline(exclusive phase writer) -> BoneAudit(<= 1.0 mm stretch)`.

## 6. Diagnostics Contract
`bonePipeline.getDiagnostics()` reports `{ boneOwnershipViolations: 0, activeWriters, activePhase }`.

## 7. Failure Modes & Guards
- Unnormalized weights or NaN inverse bind matrices distort limbs -> caught by `verify_character_rigging.mjs`.
- Concurrent writers overwriting the same bone in one frame -> caught by `bonePipeline.js` runtime assertion.

## 8. Negative Fault Scenarios
- Injected weight sum drift (`sum = 1.35`) or out-of-range joint index (`joint = 22`) must be rejected by the validator.

## 9. Legal & Technical References
- Khronos glTF 2.0 Specification (Skinning & `inverseBindMatrices`, CC-BY-4.0 / Apache-2.0).
- Three.js `SkinnedMesh` & `Skeleton` (MIT License).

## 10. Executable Verification Script
```bash
node skills/character-rigging/scripts/verify_character_rigging.mjs
```

## 11. Pass Criteria
- Exactly 18 joints, valid parent chain, all 18 IBMs finite & non-singular.
- 100% sampled vertices have normalized `WEIGHTS_0` within `±0.005` and valid `JOINTS_0`.
- Negative fault test catches corrupted weights & illegal joint indices.
