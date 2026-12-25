# Last Known Good (LKG) Functional Baseline Matrix — Post-Remediation (Steps 5–9)

- **Branch**: `commercial-rebuild`
- **Rollback Checkpoint**: `v-pre-regression-governance` (`5a152b4`)
- **Remediation Commits**:
  - **Commit A (`eec7fa4`)**: Stone stairs continuous ascent/descent riser alignment & clearance-first swing arc (`165.25 mm -> 7.16 mm, 0 RED`)
  - **Commit B (`cb33405`)**: Bed lie/sleep live XPBD pillow & mattress clearance, recline parabolic lift arc & removal of misaligned forehead eyelid overlay (`115.85 mm / 79.23 mm -> 0 RED / 10.26 mm legal soft`)
  - **Commit C (`5aec0c3`)**: Sit climb-up/slide-down clearance-first arc, side desk approach & +34 mm desk hand clearance (`65.20 mm / 39.96 mm -> 0 RED`)
  - **Commit D (`6767de0`)**: Beach lounger 2-stage wood side-rail step-over clearance arc on enter & exit (`37.49 mm -> 0 RED`)
  - **Commit E (`8fe155d`)**: Real skinned-bottom foot sole ground clamp for idle/walk/sit + lateral hand clearance (`150.91 mm / 117.74 mm / 26.26 mm -> 0 RED`)
- **Independent Verification**: `npm run test:regression-gate` (1,400+ live simulation steps across 7 dynamic scenarios & 15 real skinned-mesh contact pairs: **0 RED penetrations**, **0 boneOwnershipViolations**, **0.00 mm bone stretch**).

| # | Core Feature | Post-Remediation Commit | Live Status | Key Modules | Test Command | Visual Evidence |
|---|---|---|---|---|---|---|
| 1 | **Character Standing (Idle)** | `8fe155d` | **PASS (0 RED)** — skinned-bottom sole ground clamp eliminates `150.91 mm` idle sink | `src/roam.js`, `src/physics/bodyProxies.js` | `npm run test:penetration` | `/workspace/golden_baselines/hm_01_walk.png` |
| 2 | **Character Walking** | `8fe155d` | **PASS (0 RED)** — peak `3.33 mm` across entire beach walk (down from `75.43 mm`) | `src/physics/locomotion.js`, `src/physics/legIk.js` | `npm run test:stage2_5 && npm run test:penetration` | `/workspace/golden_baselines/hm_01_walk.png` |
| 3 | **Start & Stop Transitions** | `8fe155d` | **PASS (0 RED)** — smooth acceleration lean-in & stop settle with 0 sole clip | `src/physics/locomotion.js` | `npm run test:penetration` | `/workspace/golden_baselines/hm_01_walk.png` |
| 4 | **Turning (In-Place & Moving)** | `db48242` | **PASS (0 RED)** — smooth yaw rate, turn banking & head-lead | `src/physics/locomotion.js`, `src/physics/lifeSense.js` | `npm run test:stage2_5 && npm run test:stage11` | `/workspace/golden_baselines/hm_01_walk.png` |
| 5 | **Stone Stairs Ascent & Descent** | `eec7fa4` | **PASS (0 RED)** — `stepTreadY` aligned to stone step tops, riser-safe stanceZ & clearance-first swing (`165.25 mm -> 7.16 mm`) | `src/physics/childStairWalker.js`, `src/roam.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_02_stairs.png` |
| 6 | **Slopes (Beach & Grass)** | `8fe155d` | **PASS (0 RED)** — 9-point footprint sole ground clamp handles sloped sand | `src/physics/locomotion.js`, `src/physics/contactWorld.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_01_walk.png` |
| 7 | **Seaside Bench Sit** | `8fe155d` | **PASS (0 RED)** — clearance-first climb-up & widened lateral hand clearance (`44.32 mm -> 9.27 mm`) | `src/physics/sitStateMachine.js`, `src/physics/sitSolver.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_03_bench.png` |
| 8 | **Campfire Log Sit** | `8fe155d` | **PASS (0 RED)** — sloped sand ground guard & widened hand clearance (`117.74 mm -> 8.96 mm`) | `src/physics/sitSolver.js`, `src/physics/sitStateMachine.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_04_campfire.png` |
| 9 | **Cabin Desk Chair Sit** | `5aec0c3` | **PASS (0 RED)** — side desk approach, +34 mm desk hand clearance & clearance-first climb-up (`65.20 mm / 39.96 mm -> 9.23 mm / 0 mm`) | `src/physics/sitSolver.js`, `src/physics/sitStateMachine.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_06_cabin_chair.png` |
| 10 | **Bed Edge Sit** | `5aec0c3` | **PASS (0 RED)** — clearance-first climb-up & widened lateral hand clearance during prop handoff | `src/physics/sitStateMachine.js`, `src/physics/sitSolver.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_07_bed_sleep.png` |
| 11 | **Bed Lie & Sleep** | `cb33405` | **PASS (0 RED)** — live XPBD pillow/mattress clearance (`10.26 mm` legal soft pillow, `0 mm` hard clip), recline parabolic lift arc & clean uncorrupted face | `src/roam.js`, `src/physics/lifeSense.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_07_bed_sleep.png` |
| 12 | **Beach Lounger Enter/Rest/Exit** | `6767de0` | **PASS (0 RED)** — 2-stage wood side-rail step-over clearance arc on enter & exit (`37.49 mm -> 8.04 mm`) | `src/roam.js`, `src/physics/furnitureInterface.js` | `npm run test:penetration && npm run test:stage11` | `/workspace/golden_baselines/hm_05_lounger.png` |
| 13 | **Hat Removal & Wearing** | `db48242` | **PASS (0 RED)** — unique instance, hand-owned transfer, `teleportCount = 0`, interrupt-safe | `src/physics/childAccessories.js`, `src/roam.js` | `npm run test:stage6_8 && npm run test:stage11` | `/workspace/golden_baselines/hm_07_bed_sleep.png` |
| 14 | **Shoes Removal & Wearing** | `db48242` | **PASS (0 RED)** — unique instances, hand-owned transfer, `teleportCount = 0`, interrupt-safe | `src/physics/childAccessories.js`, `src/roam.js` | `npm run test:stage6_8 && npm run test:stage11` | `/workspace/golden_baselines/hm_07_bed_sleep.png` |
| 15 | **Furniture Interaction Transitions** | `8fe155d` | **PASS (0 RED)** — full dynamic approach -> enter -> rest -> exit -> walk recovery verified at 0 RED across all 6 furniture types | `src/physics/sitStateMachine.js`, `src/roam.js`, `src/physics/bonePipeline.js` | `npm run test:regression-gate` | All 7 golden baselines |
| 16 | **Camera (Player 3rd-Person)** | `db48242` | **PASS** — 10/10 island spots + 48/48 360° seated azimuths, 0 wall clips | `src/physics/cameraController.js` | `npm run test:stage11 && /workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py` | `/workspace/stage11_acceptance/stage11_report.json` |
| 17 | **Stone-Skipping Gameplay** | `db48242` | **PASS** — 6 skips, 165 score inside continuous life-scene Seg 2 | `src/skipping.js`, `src/ocean.js`, `src/targets.js` | `npm run test:stage11` | `/workspace/stage11_acceptance/stage11_report.json` |
| 18 | **Architecture & Furniture Scale** | `a02d60c` | **PASS (FROZEN)** — Scheme C adult furniture + 85% child `1.124 m` untouched; `0.00 mm` bone stretch | `src/worldScaleConfig.js` | `npm run test:stage1` | `skills/world-scale/scripts/audit_world_scale.mjs` |
| 19 | **Soft-Body XPBD Deformation** | `cb33405` | **PASS (0 RED)** — `0.00 mm` visual/collision sync & legal soft-body compression (`<= 18 mm` pillow, `<= 24 mm` mattress) | `src/physics/softSurfaces.js`, `src/softSurfaces.js` | `npm run test:stage6_8 && npm run test:penetration` | `/workspace/golden_baselines/hm_05_lounger.png`, `hm_07_bed_sleep.png` |

---

## Summary Counts
- **PASS**: **19 / 19**
- **Severe / RED Penetrations**: **0** across all 7 dynamic scenarios & 15 real skinned-mesh contact pairs (down from **849 RED frames / 124 RED events**).
- **Bone Ownership Violations**: **0** runtime assertions triggered.
