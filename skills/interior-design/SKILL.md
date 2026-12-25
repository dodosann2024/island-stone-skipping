# Cabin Interior Design & Craftsmanship Skill (`skills/interior-design/`)

## 1. Domain & Scope
Scheme C adult-scale coastal wooden cabin interior craftsmanship, warm lighting, and living details (`DEF-008`).

## 2. Core Engineering Principles
- Strictly preserve Scheme C architectural & furniture dimensions (`5.20 × 4.00 × 2.60 m` room, `1.95 × 1.00 × 0.45 m` bed, `1.20 × 0.70 × 0.74 m` desk, `0.44 m + 0.06 m` chair, `1.25 m` fireplace, `0.95 × 0.42 × 1.60 m` cabinet).
- Layer architectural trim (wainscoting, floorboards, ceiling rafters, brass hardware, fireplace embers, mantel clock, desk lamp & steam mug) with unified XPBD soft surfaces.

## 3. Target Files & Modules
- `src/cabinInterior.js` — Full procedural cabin architecture, furniture craftsmanship, warm lighting, XPBD curtains/chair cushion, `getCraftStats()`.
- `src/worldScaleConfig.js` — Locked Scheme C measurements.

## 4. Dimensional & Lighting Constraints
- Room shell: `5.20 × 4.00 × 2.60 m`.
- Warm point lights: `>= 3` (hearth firelight, desk lamp, lantern / fill).
- Rich multi-part craftsmanship: `>= 120` interior meshes.

## 5. Architecture & Data Flow
`createCabinInterior(scene) -> architectural shell + furniture zones + XPBD soft bodies -> update(elapsed)`.

## 6. Diagnostics Contract
`getCraftStats()` returns `{ roomDimensionsM, bedDimensionsM, deskDimensionsM, chairDimensionsM, fireplaceWidthM, cabinetDimensionsM, meshCount, lightCount, warmPointLights, features }`.

## 7. Failure Modes & Guards
- Accidental dimension drift breaks Scheme C furniture seating/collision -> guarded by `verify_cabin_craft.mjs`.

## 8. Negative Fault Scenarios
- Missing warm lights or flattened primitive count (< 120 meshes) fails craftsmanship gate.

## 9. Indoor Camera Compatibility
All interior furniture and walls register cleanly with `contactWorld` BVH so indoor camera `wallClipCount === 0`.

## 10. Executable Verification Script
```bash
node skills/interior-design/scripts/verify_cabin_craft.mjs
```

## 11. Pass Criteria
- Exact Scheme C dimensions verified.
- `meshCount >= 120`, `warmPointLights >= 3`.
- All 6 cabin XPBD soft surfaces registered and stepped cleanly.
