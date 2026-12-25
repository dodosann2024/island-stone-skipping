# Lighting, Watercolor Rendering & Quality Tiers Skill (`skills/lighting-rendering/`)

## 1. Domain & Scope
Stylized coastal PBR lighting, indoor warm hearth/sun-shaft discipline (`DEF-016`), watercolor post-processing, shadow map budgeting, and deterministic High / Medium / Low quality tiers (`src/qualityConfig.js`, `src/main.js`, `src/cabinInterior.js`).

## 2. Core Engineering Principles
- Balance outdoor sunlit coastal brightness with warm, intimate indoor cabin lighting (hearth firelight + angled window sun-shaft + soft fill) without overexposure or crushed black shadows.
- Provide deterministic **High / Medium / Low** quality tiers controlling DPR cap, shadow map sizes (power-of-two), secondary hearth shadows, ambient particles, and multi-pass watercolor/refraction toggles.
- Never alter default `high` tier appearance so golden visual baselines remain 100% reproducible.

## 3. Target Files & Modules
- `src/qualityConfig.js` — Locked `QUALITY_TIERS` (`high`, `medium`, `low`), URL `?quality=` resolver, and preset validator.
- `src/main.js` — Renderer setup, sun shadow frustum, watercolor post-processing pipeline, runtime `setQualityTier(tier)`.
- `src/cabinInterior.js` — Warm hearth point-light shadows, sun-shaft window light, `setQualityConfig(cfg)`.

## 4. Constraints & Contracts
- Shadow map sizes must be strictly power-of-two (`256, 512, 1024, 2048`) and monotonically non-increasing `high >= medium >= low`.
- DPR caps strictly `high (2.0) >= medium (1.5) >= low (1.0)`.
- Low tier skips extra depth pre-pass & watercolor post-pass to reduce full-frame draw calls by > 50%.

## 5. Architecture & Data Flow
`resolveInitialQualityTier() -> QUALITY_TIERS[tier] -> main.js(renderer/sun/post) + world.js(particles) + cabinInterior.js(shadows)`.

## 6. Diagnostics Contract
`window.__GAME__.getQualityTier()` & `getQualityConfig()` expose active tier and rendering budgets.

## 7. Failure Modes & Guards
- Invalid tier string or non-power-of-two shadow map causes WebGL warning/fallback -> guarded by `getQualityPreset()` throwing on invalid input.

## 8. Negative Fault Scenarios
- Passing `"ultra"` or `""` to `getQualityPreset()` must throw a clear validation error.

## 9. Legal & Technical References
- Three.js WebGLRenderer, PCFSoftShadowMap, ACESFilmicToneMapping (MIT License).

## 10. Executable Verification Script
```bash
node skills/lighting-rendering/scripts/verify_lighting_rendering.mjs
```

## 11. Pass Criteria
- All 3 tiers (`high`, `medium`, `low`) pass monotonic DPR, shadow map power-of-two, and particle scale assertions.
- Negative fault test catches invalid quality tier names.
