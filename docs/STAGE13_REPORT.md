# V4.0 Stage 13 Report — Commercial Art, Cabin Craft, Outdoor Environment, Lighting (DEF-016), Soft-Body & Spatial Audio Polish

- **Branch**: `commercial-rebuild`
- **Date**: 2026-12-26 (UTC+8)
- **Status**: Stage 13 Complete — Ready for Stage 14 (Remaining Skills, Asset Optimization, 5x Consecutive Life-Scene & Random/Soak Stress Tests)
- **Non-Regression Iron Law**: Verified **0 RED frames**, `boneOwnershipViolations === 0`, `maxBoneStretch <= 0.0005 mm`, `npm run build` 0 errors, zero changes to world scale, furniture bounding boxes, or interaction anchors.

## 1. Key Deliverables Completed

### 1.1 `DEF-016` Resolved — Cabin Interior Lighting, Volumetric Sun Shafts & Hearth Contrast
- **`src/cabinInterior.js`**:
  - Removed the flat rectangular `PlaneGeometry` sunbeam card and unmapped square `GL_POINTS` dust motes.
  - Added 3 layered, soft-feathered volumetric-style window sun-shaft planes (`cabin_sun_shaft_main`, `cabin_sun_shaft_cross_l`, `cabin_sun_shaft_cross_r`) using a procedural 4-edge feathered `CanvasTexture`, plus a warm elliptical `cabin_window_sun_patch` on the hardwood floor.
  - Upgraded dust motes (`cabin_sun_motes`) to circular radial-gradient golden sprites drifting gently inside the sunlit window cone.
  - Enabled shadow-casting window key light (`sunIn`, 1024x1024 PCF soft shadow map) casting real window-mullion shadows across the hardwood floor, bed pillow, and woven rug.
  - Upgraded `hearthLight` to a shadow-casting warm fireplace light (512x512 shadow map) with multi-harmonic organic fire flicker (intensity + subtle XY jitter) and a warm `cabin_hearth_floor_glow` pool.
  - Rebalanced `HemisphereLight` (`0.74`) and `AmbientLight` (`0.26`) so wainscoting and corners have cozy tonal depth instead of flat fill.
- **`src/main.js`**:
  - Balanced `ACESFilmicToneMapping` exposure (`1.00` outdoor / `1.06` indoor, synced with `inkUniforms.uExposure`) and dimmed outdoor fills cleanly indoors (`sunLight=0.18`, `hemiLight=0.22`, `ambientLight=0.10`).

### 1.2 Outdoor Environment & Stair Visual Cleanup
- **`src/world.js`**:
  - Eliminated the stray flat white particle discs/ellipses near the stone stair handrail flagged by Stage 11 QA (`07_stairs_ascent_clear.png`): softened blossom petals to radial-feathered `0.068 x 0.042 m` sprites (`opacity: 0.58`), refined sea-air dust motes to delicate `0.052 m` soft radial sprites (`opacity: 0.36`), and kept both clear of the stone stair handrail corridor.
- **`src/ocean.js`**:
  - Refined shallow turquoise-to-deep Pacific sapphire water absorption gradient, softened lacy shoreline foam blending (`foam * 0.86`), and balanced wave-crest specular sparkle to prevent highlight clipping under ACESFilmic.

### 1.3 Soft-Body Visual-vs-Contact Verification & Spatial Audio Polish
- **XPBD Soft Bodies**: Verified all 6 cabin soft surfaces (`bed_mattress`, `bed_pillow`, `bed_quilt`, `chair_cushion`, `cabin_curtain_L`, `cabin_curtain_R`, 756 particles / 3,248 constraints) with `maxVisualCollisionErrorMm = 0.00 mm` and **0 RED penetration frames** during live sleep & chair sit.
- **`src/audio.js`**:
  - Added organic 0.11 Hz ocean wave-swell LFO modulating the surf lowpass cutoff and 0.42 Hz hearth warmth modulation.
  - Added subtle playback-rate and amplitude micro-variation across all 5 contact-driven footstep materials (`sand`, `pier_wood`, `stone_step`, `cabin_wood`, `cabin_rug`) so consecutive footsteps never sound mechanical.
  - Added crisp water-droplet harmonic overtone plink to `playSkipPlop()` for non-final stone skips.

## 2. Visual Verification Evidence (1920x1080, Inspected via `Read`)
- `/workspace/stage13_acceptance/01_cabin_interior_lighting.png` — Cozy cabin interior with crisp window-mullion shadows, feathered sun shafts, golden circular dust motes, warm hearth glow pool, and boy seated cleanly at desk.
- `/workspace/stage13_acceptance/02_bed_xpbd_closeup.png` — Sleeping boy resting cleanly on deformed XPBD pillow & mattress with sunlit shadows, hat on nightstand, sandals paired on floor, clean face.
- `/workspace/stage13_acceptance/03_outdoor_beach_ocean.png` — Crystal turquoise shallows with caustics, soft lacy shoreline foam, deep blue horizon, grounded palms/rocks/campfire/pier/cabin, balanced exposure.
- `/workspace/stage13_acceptance/04_stairs_handrail_clean.png` — Boy ascending crisp stone treads with zero stray white particle discs near handrail.

## 3. Full Regression Verification Results
| Suite | Result | Key Metrics |
|---|---|---|
| `npm run build` | **PASS** | 0 errors, 105 modules transformed |
| `npm run test:stage1` | **PASS** | 10/10 negative fault tests caught |
| `npm run test:penetration` | **PASS** | `totalRedFrames = 0`, `boneOwnershipViolations = 0` across all 7 dynamic full-transition scenarios |
| `npm run test:stage6_8` | **PASS** | 242 cabin meshes, 6 XPBD surfaces (`maxVisualCollisionErrorMm = 0`), 61 contact footsteps across 5 surfaces |
| `npm run test:stage11` | **PASS** | 6/6 furniture, 10/10 camera audit, 9/9 continuous life-scene segments, `teleportCount = 0`, `errs = 0` |
| `scripts/verify_stage13.py` | **PASS** | 4/4 1080p screenshots captured, 2 indoor shadow lights verified, 0 console/page errors |

## 4. Honest Section 41 Unified Score Update (Strict Original Weights)
| Dimension | Weight | Previous (Post-Gov) | Stage 13 Score | Honest Basis & Remaining Gaps |
|---|---:|---:|---:|---|
| 1. Character Animation & Biomechanics | 20 | 17.5 | **17.5** | Natural gait, stairs, life-sense, 0 bone stretch; full slow-mo video polish & extended idle micro-behaviors remain for Stage 14 |
| 2. Character-Object Physical Interaction | 20 | 18.5 | **18.5** | 0 RED frames across all 7 full-transition dynamic skinned-mesh scenarios, 0 bone ownership violations, 0mm XPBD sync error |
| 3. World Scale & Architecture | 10 | 9.5 | **9.5** | Locked 85% child / adult Scheme C architecture; DEF-015 child stair handrail note open for Stage 14 |
| 4. 3D Models & Art Quality | 15 | 12.5 | **13.5** | Stray stair particles eliminated, ocean/foam/cabin lighting & prop presentation cohesive; uncompressed 10.5 MB hero GLB (DEF-018) remains |
| 5. Environment, Lighting & Audio | 10 | 7.5 | **9.2** | `DEF-016` closed (shadowed window sun shafts, flickering hearth shadow, balanced ACESFilmic exposure), LFO ocean/hearth & varied footsteps/skips |
| 6. Controls & Camera | 10 | 9.0 | **9.0** | 10/10 camera audit + 48/48 360-deg seated checks `wallClipCount = 0` |
| 7. Performance & Stability | 10 | 7.5 | **7.5** | 664k outdoor tris / 199 draw calls / 10.5 MB GLB + 30-min soak & real GPU testing still pending Stage 14 |
| 8. Engineering Quality & Maintainability | 5 | 4.2 | **4.2** | Runtime bone-ownership assertions + golden baselines + dependency matrix active; DEF-019/021/022 cleanup & 6 remaining skills pending Stage 14 |
| **Total** | **100** | **86.2** | **88.9** | Honest software-rendered score; Stage 14 required to clear >=95 commercial threshold & hard gates (5x life-scene, 10-seed stress, 30-min soak, asset optimization) |
