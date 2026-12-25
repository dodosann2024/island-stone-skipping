# Automated Dependency Regression Matrix (Step 7)

Every modification to a core module MUST execute all mandatory regression tests listed below before the commit is accepted. Never test only the feature currently being modified.

| Core Module | Direct Dependents | Mandatory Regression Tests | Visual Checks |
|---|---|---|---|
| `src/physics/sitSolver.js` | `sitStateMachine.js`, `roam.js`, `skinnedPenetrationAudit.js` | `npm run test:stage1 && npm run test:penetration && npm run test:stage2_5 && npm run test:stage11` | `hm_03_bench`, `hm_04_campfire`, `hm_06_cabin_chair`, `hm_07_bed_sleep` |
| `src/physics/sitStateMachine.js` | `roam.js`, `contactStateManager.js`, `bonePipeline.js` | `npm run test:stage1 && npm run test:penetration && npm run test:stage11 && /workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py` | `hm_03_bench`, `hm_04_campfire`, `hm_06_cabin_chair`, `hm_07_bed_sleep` |
| `src/physics/locomotion.js` | `roam.js`, `legIk.js`, `gaitCurves.js`, `bodyProxies.js` | `npm run test:stage1 && npm run test:stage2_5 && npm run test:penetration && npm run test:stage11` | `hm_01_walk`, `hm_04_campfire` |
| `src/physics/childStairWalker.js` | `roam.js`, `legIk.js`, `worldScaleConfig.js` | `npm run test:stage1 && npm run test:penetration && npm run test:stage11` | `hm_02_stairs` |
| `src/physics/softSurfaces.js` | `softSurfaces.js`, `cabinInterior.js`, `roam.js`, `skinnedPenetrationAudit.js` | `npm run test:stage6_8 && npm run test:penetration && npm run test:stage11` | `hm_05_lounger`, `hm_07_bed_sleep` |
| `src/roam.js` | All locomotion, furniture, bed, lounger, cabin, prop & camera flows | `npm run test:regression-gate && npm run test:stage11 && /workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py` | ALL 7 heatmaps + golden baselines |
| `src/worldScaleConfig.js` | ALL geometry, furniture, stairs, cabin, IK, proxies & camera | **FROZEN SCALE** — requires full `npm run test:stage1 && npm run test:stage2_5 && npm run test:stage6_8 && npm run test:penetration && npm run test:stage11` | ALL 7 heatmaps + golden baselines |
| `src/physics/childAccessories.js` | `roam.js`, `cabinInterior.js`, `skinnedPenetrationAudit.js` | `npm run test:stage6_8 && npm run test:penetration && npm run test:stage11 && /workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py` | `hm_07_bed_sleep` |
| `src/physics/cameraController.js` | `roam.js`, `contactWorld.js` | `npm run test:stage2_5 && npm run test:stage11 && /workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py` | 10-spot & 48-azimuth occlusion audit |
| `src/physics/navPlanner.js` | `roam.js`, `walkmap.js` | `npm run test:stage11 && /workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py` | Full 9-segment continuous island life-scene |
| `src/physics/bonePipeline.js` | `roam.js`, `locomotion.js`, `sitStateMachine.js`, `main.js` | `npm run test:stage1 && npm run test:penetration && npm run test:stage11` | `boneOwnershipViolations === 0` |

## Mandatory Pre-Commit Gate
```bash
npm run build && npm run test:regression-gate
```
Runs:
1. `npm run test:stage1` (bone ownership, world scale, rig anatomy, gait metrics, negative fault tests)
2. `npm run test:penetration` (1,400+ simulation steps across all 7 dynamic scenarios & 15 real skinned-mesh contact pairs; asserts `0 RED` penetrations & `boneOwnershipViolations === 0`)
3. `/workspace/.pwvenv/bin/python scripts/verify_golden_baselines.py` (fixed-camera pixel-diff comparison against `/workspace/golden_baselines/`)
