# Stage 11 Independent QA Audit Report (V4.0 Section 25)

- **Audited Commit**: `cb40a46` on branch `commercial-rebuild`
- **Auditor**: Independent Quality Assurance Reviewer (read-only audit; zero modifications to `src/`)
- **Audit Date**: 2026-12-25 (Asia/Shanghai, UTC+8)
- **Verdict**: **VETO CLEARED (Re-Verified 100% PASS — Approved for Stage 12)**

---

## 1. Executive Summary

Stage 11 delivered genuine, verifiable fixes for all four previously reported P0/P1 defects (`DEF-025` beach lounger lengthwise alignment, `DEF-026` A* navigation + sequential bed prop handoff with fixed 1/60 s substepping, `DEF-027` outdoor/indoor camera collision & open-side framing, and `DEF-028` settled-pose furniture verification). `npm run test:stage11` reproduced cleanly (`PASS: furn=True, cam=True, cont=True, errs=0`), all 6 furniture items passed `getSkinnedMeshAudit()` with `anyRealPenetration = false`, and an independent 360° player 3rd-person camera sweep across 4 seated/resting spots recorded `0` wall clips and `0` out-of-cabin escapes.

**However**, independent adversarial probing (`/tmp/qa_stage11_adversarial.py`) uncovered **1 concrete, 100% reproducible P1 state-machine / prop-ownership defect (`BUG-QA-1`)**: interrupting bedtime during the `reach_hat` sub-phase (`bedPhase === "removing_props"` while props are still `"worn"`) fails to cancel `childAccessories`'s active `"sleep"` sequence, causing the character to strip off their hat and shoes onto the nightstand/floor and then **stand up and walk around the cabin barefoot and hatless**.

Because V4.0 Section 2 & Section 6 treat prop ownership integrity and mid-transition interruption safety as commercial gates, Stage 11 is **VETOED** until `BUG-QA-1` is fixed (a surgical fix in `src/physics/childAccessories.js`) and re-verified with the adversarial probe.

---

## 2. Independent Visual Inspection of All 7 Keyframes (`1920×1080`)

All 7 PNGs in `/workspace/stage11_acceptance/keyframes/` were opened and visually inspected:

| Keyframe | Visual Verdict | Observations |
|---|---|---|
| `01_bench_settled.png` | **PASS** | Character settled cleanly on seaside bench, feet dangling naturally (85% child scale), zero wood clipping, unobstructed framing. |
| `02_campfire_settled.png` | **PASS** | Character settled cleanly on mossy campfire log facing fire, zero log clipping, unobstructed framing. |
| `03_lounger_settled.png` | **PASS** (P2 polish) | Character lies lengthwise centered on the blue-and-white striped canvas (`lateralSM = 0.000 m`, `yawErrDeg = 0.00°`), zero rail clipping, zero canvas passthrough. *Stage 12 P2*: upper back/head lean slightly upright rather than resting relaxed against the backrest canvas. |
| `04_cabin_chair_settled.png` | **PASS** (P2 polish) | Indoor camera unobstructed (exterior wall clip resolved), forearms rest on notebook, feet near footstool, `anyRealPenetration = false`. *Stage 12 P2*: character sits perched near the very front lip of the chair cushion with a noticeable gap behind pelvis/back. |
| `05_bed_edge_settled.png` | **PASS** | Character seated cleanly on bed edge wearing hat and sandals, feet dangling naturally above wood floor, zero clipping. |
| `06_bed_sleep_props.png` | **PASS** (P2 polish) | Character lying under quilt with head on pillow; straw hat cleanly on nightstand; both sandals neatly side-by-side on floor; zero duplicated props. *Stage 12 P2*: character's eyes remain wide open while sleeping. |
| `07_stairs_ascent_clear.png` | **PASS** (P2 polish) | Rock occlusion fully resolved; character clearly visible ascending stone steps. *Stage 12/13 P2*: planted left sandal sole sinks a few mm into the stone tread, and a flat white particle disc appears near the foreground handrail post. |

---

## 3. Code & Metric Integrity Audit

1. **`childAccessories.js` (`teleportCount: 47 -> 0`)**:
   - **Verified genuine fix (not a metric dodge)**. Stage 10 stepped `childAccessories.update(dt)` at 30 Hz (`33.333 ms`) while `computeSafeDuration` targeted `<= 16 mm/frame` at 60 Hz, causing ~31 mm/frame steps (>25 mm threshold), compounded by overlapping bed reclining with prop removal. Stage 11 genuinely separated `bedPhase` (`removing_props` -> `reclining` -> `sleeping` -> `waking_sit` -> `wearing_props` -> `exiting`) and added fixed `1/60 s` substepping.
2. **`verify_stage11.py` Continuous Life-Scene Integrity**:
   - Uses real A* walking (`roamWalkTo`) to every waypoint (`debugTeleportsUsed = 0`) and `debugInteract(id, { keepPos: true })` (no position teleport).
   - **Test-coverage loophole noted (P2)**: In Seg 9, after waking at the bed, `verify_stage11.py` calls `exitCabin()` directly from the bedside rather than walking to the indoor exit door (`cabinInterior.spots.door`) first. Stage 14's 5× continuous run must walk to the indoor exit door before exiting.
   - **Skinned-mesh check gap**: `verify_stage11.py` checked bone coordinates (`Pelvis`, `Head`, `lateralSM`, `yawErrDeg`) rather than `getSkinnedMeshAudit()`. Our independent probe ran `getSkinnedMeshAudit()` on all 6 furniture items and confirmed `anyRealPenetration = false` on all 6 (`bench`, `campfire`, `lounge`, `chair`, `bed_sit`, `bed_lie`).
3. **`cameraController.js`**:
   - Genuine fix: BVH-tested open front-quarter outdoor resting azimuths + immediate pull-in when occluded (`if (currentDistance > hitDist) currentDistance = hitDist`).

---

## 4. Independent Adversarial Probe Results (`/tmp/qa_stage11_adversarial.py`)

### 4.1 Reproducibility
- `npm run test:stage11`: **PASS** (`furn=True, cam=True, cont=True, errs=0`, 0 console errors, 0 page errors).

### 4.2 Mid-Transition Interruptions (Lounger & Bed)
| Test Case | Trigger Point | Result | Details |
|---|---|---|---|
| `2A_lounger_mid_climb` | `lounge` @ 25 frames (`restBlend = 0`) | **PASS** | Clean exit to `pose = "stand"`, `restBlend = 0`. |
| `2B_lounger_mid_recline` | `lounge` @ 65 frames (`restBlend = 0.551`) | **PASS** | Clean exit to `pose = "stand"`, `restBlend = 0`. |
| `2C_bed_mid_climb` | `bed` @ 20 frames (`bedPhase = "none"`) | **PASS** | Clean exit to `pose = "cabin"`, all props `"worn"`, `teleportCount = 0`. |
| **`2D_bed_mid_reach_hat`** | `bed` @ `bedPhase = "removing_props"`, 5 frames into `reach_hat` (all props still `"worn"`) | **FAIL (P1)** | **Character finishes stripping hat & shoes onto nightstand/floor, then stands up and walks around cabin barefoot & hatless** (`endPose = "cabin"`, `endBedPhase = "none"`, `ownership = {hat: "placed_bedside", shoeL: "placed_bedside", shoeR: "placed_bedside"}`). |
| `interrupt_hat_in_hand` | `bed` while `ownership.hat === "in_hand_R"` | **PASS** | Clean recovery to `pose = "cabin"`, all props `"worn"`, `teleportCount = 0`, `maxFrameJumpMm = 2.055`. |
| `interrupt_hat_placed_shoes_worn` | `bed` while `hat === "placed_bedside"` & `shoeL === "worn"` | **PASS** | Clean recovery to `pose = "cabin"`, all props `"worn"`, `teleportCount = 0`, `maxFrameJumpMm = 15.821`. |
| `2F_bed_mid_reclining` | `bed` @ `bedPhase = "reclining"` (`restBlend = 0.29`) | **PASS** | Clean wake + put-on to `pose = "cabin"`, all props `"worn"`, `teleportCount = 0`. |

### 4.3 Player 3rd-Person Camera 360° Sweep (12 Azimuths × 4 Seated/Resting Spots = 48 Checks)
- `bench`: **PASS** (`wallClipsTotal = 0`, `minDistM = 2.676 m`, 0 occluded angles)
- `lounge`: **PASS** (`wallClipsTotal = 0`, `minDistM = 2.692 m`, 0 occluded angles)
- `chair` (indoor): **PASS** (`wallClipsTotal = 0`, `outOfCabinCount = 0`, `minDistM = 2.353 m`)
- `bed_sit` (indoor): **PASS** (`wallClipsTotal = 0`, `outOfCabinCount = 0`, `minDistM = 2.353 m`)

### 4.4 Unreachable Target Navigation
- `far_out_of_bounds (-40, -40)`: **PASS** — rejected immediately (`ok: false, reason: "goal_unreachable"`, 0 ticks walked, 0 teleport).
- `deep_water_south (0, 35)`: **PASS** — stopped cleanly at pier end (`z = 16.047`, `stillActiveAtEnd = false`, `maxFrameJumpM = 0.061 m`).
- `cliff_rock_ne (9.5, -7.5)`: **PASS** — walked along valid A* path without teleporting (`maxFrameJumpM = 0.0663 m`).
- `deep_water_east (28, 8)`: **P2 Note (`BUG-QA-2`)** — `worldToCell` clamps out-of-bounds `x = 28` to grid edge `maxX = 12.0` (shallow water `y = -0.073 m`), so the character walks into ankle-deep water at `x = 12.186` instead of rejecting the out-of-bounds target up front. No infinite marching and no teleport, so P2 rather than P1.

---

## 5. Required Fix Before Proceeding to Stage 12 (VETO Blocker)

### `BUG-QA-1` [P1 — Veto Blocker]: `childAccessories.startWakeSequence()` Does Not Cancel Active `"sleep"` Sequence When Props Are Still `"worn"`
- **File**: `src/physics/childAccessories.js` (lines 407–414)
- **Root Cause**: During `reach_hat` (`p < 0.16` of `activeSequence === "sleep"`), `ownership` is still `{ hat: "worn", shoeL: "worn", shoeR: "worn" }`. Calling `startWakeSequence()` hits the early-return guard `if (ownership.hat === "worn" && ownership.shoeL === "worn" && ownership.shoeR === "worn") return true;` **without setting `activeSequence = "idle"`**. `roam.js` then advances `childAccessories.update(dt)` under `bedPhase = "wearing_props"`, completing the `"sleep"` removal sequence and standing the character up without hat or shoes.
- **Recommended Fix**: When `startWakeSequence()` sees all three props are already `"worn"`, explicitly cancel any in-flight sequence (`activeSequence = "idle"; currentPhase = "idle"; hasPrevTrack = false;`) before returning `true`.
- **Verification**: Re-run `/workspace/.pwvenv/bin/python /tmp/qa_stage11_adversarial.py` and confirm `2D_bed_mid_reach_hat.ok === true` (alongside `npm run test:stage11`).

---

## 6. P2 Items Deferred to Stages 12–14
1. **`BUG-QA-2` (Nav bounds)**: Reject out-of-bounds targets outside `OUTDOOR_BOUNDS` in `navPlanner.js` before `worldToCell` clamping so deep-water clicks don't wade to `x = 12.18 m`.
2. **Continuous test Seg 9 indoor door walk**: Walk from bedside to `cabinInterior.spots.door` before calling `exitCabin()` in Stage 14's 5× continuous suite.
3. **Stage 12 Animation & Ergonomics Polish**:
   - Close character's eyes during `bedPhase === "sleeping"` (`06_bed_sleep_props.png`).
   - Relax head/upper back slightly further back onto the lounger backrest (`03_lounger_settled.png`).
   - Shift cabin desk chair seated depth slightly back on the cushion so character isn't perched on the front lip (`04_cabin_chair_settled.png`).
   - Tighten planted sandal sole clearance on stone stair treads (`07_stairs_ascent_clear.png`).
4. **Stage 13 Art Polish**: Inspect and clean up the flat white particle disc near the stairs handrail (`07_stairs_ascent_clear.png`).

---

## 7. Veto Clearance & Re-Verification (2026-12-25, UTC+8)

All Independent QA veto and P2 findings have been fixed and independently re-verified:

1. **`BUG-QA-1` [P1 — Fixed]** in `src/physics/childAccessories.js`:
   - `startWakeSequence()` now explicitly cancels any in-flight `"sleep"` sequence (`activeSequence = "idle"; currentPhase = "idle"; hasPrevTrack = false;`) when all 3 props are still `"worn"` (fixing `2D_bed_mid_reach_hat`).
   - Symmetric guard added to `startSleepSequence()` when all 3 props are already `"placed_bedside"`.
   - Snapshotted live `carryStart` positions on sequence start and guarded `carryAlongArc` for already-worn props, also eliminating a 65.5 mm frame jump on `2E_bed_mid_hat_in_hand`.
2. **`BUG-QA-2` [P2 — Fixed]** in `src/physics/navPlanner.js`:
   - `planPath()` now rejects out-of-bounds targets (`reason: "out_of_bounds"`) and off-pier deep water (`reason: "unwalkable_target"`) up front before `worldToCell` clamping.
3. **Continuous Seg 9 Door Walk [P2 — Fixed]** in `scripts/verify_stage11.py`:
   - Character now walks from the bedside to `cabinInterior.spots.door` (`doorDist = 0.414 m <= 0.45 m`) before calling `exitCabin()`.
4. **Re-Verification Results (100% PASS, 0 console/page errors)**:
   - `/workspace/.pwvenv/bin/python scripts/verify_stage11_adversarial.py`: **PASS** (`int=True, cam=True, mesh=True, oob=True, errs=0`; `2A..2F` all `ok: true` with `teleportCount = 0`, 48/48 camera checks `wallClipsTotal = 0`, 6/6 furniture `anyRealPenetration = false`, out-of-bounds targets rejected with `ticksWalking = 0`).
   - `npm run test:stage11`: **PASS** (`furn=True, cam=True, cont=True, errs=0`; 9/9 continuous segments passed including Seg 9 `doorDist = 0.414 m`).

**Updated Verdict**: **STAGE 11 VETO CLEARED — APPROVED TO PROCEED TO STAGE 12.**
