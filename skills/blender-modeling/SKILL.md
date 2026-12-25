# Blender & glTF 2.0 Asset Pipeline Skill (`skills/blender-modeling/`)

## 1. Domain & Scope
3D asset preparation, glTF 2.0 binary (`.glb`) validation, coordinate conventions (+Y up, +Z forward, meters), texture resolution budgeting, and lossless-geometry / visually-identical texture optimization (`DEF-018`).

## 2. Core Engineering Principles
- All production GLBs live in `public/models/` and match `CANONICAL_GLB_ASSETS` in `src/worldScaleConfig.js`.
- When Blender CLI is available locally, export with glTF 2.0 binary, +Y Up, Apply Modifiers, Normals & Tangents, and baked PBR textures (BaseColor 2048px max for hero, 1024px for props).
- On headless Linux CI boxes without Blender CLI, run `scripts/optimize_hero_glb.py` (Python/Pillow) to optimize embedded GLB textures while preserving 100% byte-identical vertex buffers, UVs, and 18-bone skinning.

## 3. Target Files & Modules
- `public/models/*.glb` — 10 canonical production GLBs (zero unused dead GLBs).
- `scripts/optimize_hero_glb.py` — Lossless-geometry GLB texture optimizer (reduced hero GLB from 10.50 MB to 3.34 MB).
- `src/worldScaleConfig.js` — `CANONICAL_GLB_ASSETS` registry.

## 4. Constraints & Contracts
- Every GLB must pass glTF 2.0 header, 4-byte chunk alignment, JSON parse, and finite accessor bounds.
- Hero GLB size `<= 4.0 MB` with 2048×2048 4:4:4 BaseColor and 1024×1024 lossless PNG Normal map.
- Total `public/models/` footprint `<= 20 MB` (reduced from 26 MB).

## 5. Architecture & Data Flow
`Blender/Tripo Source GLB -> optimize_hero_glb.py -> public/models/*.glb -> verify_glb_pipeline.mjs -> Three.js GLTFLoader`.

## 6. Diagnostics Contract
`verify_glb_pipeline.mjs` reports exact byte size, mesh count, embedded image count, and canonical registry sync for every GLB.

## 7. Failure Modes & Guards
- Misaligned BIN chunk padding or orphaned unreferenced GLBs -> caught by `verify_glb_pipeline.mjs`.
- Aggressive JPEG compression on normal maps causes shading banding -> prevented by keeping normal maps lossless PNG.

## 8. Negative Fault Scenarios
- Corrupted magic bytes or unaligned chunk length is rejected by the validator.

## 9. Legal & Technical References
- Blender Foundation glTF 2.0 I/O Exporter (GPL/Apache-2.0); Khronos glTF 2.0 Binary Specification.
- Pillow (PIL) Imaging Library (HPND License).
- Technical limit: Blender CLI is not installed on this headless box; binary glTF validation & texture re-packing run natively via Node.js & Python Pillow.

## 10. Executable Verification Script
```bash
node skills/blender-modeling/scripts/verify_glb_pipeline.mjs
```

## 11. Pass Criteria
- All 10 canonical GLBs present, valid glTF 2.0, 4-byte aligned.
- Zero unreferenced GLBs in `public/models/`.
- Hero GLB `<= 4.0 MB` with intact 18-bone skinning.
