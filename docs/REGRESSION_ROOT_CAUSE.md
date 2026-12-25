# Code-Level Regression & Clipping Root-Cause Audit (Step 3)

- **Audited Checkpoint**: `5a152b4` (`v-pre-regression-governance`)
- **Independent Evidence**: `/workspace/penetration_audit/dynamic_penetration_report.json` (1,431 simulation steps scanned via `SkinnedMesh.applyBoneTransform` across all 15 contact pairs) + 7 1080p heatmap captures in `/workspace/penetration_audit/heatmaps/`.

---

## Root Cause 1 — Stone Stairs Live Ascent `165.25 mm` Foot/Shin Burial (CRITICAL — P0)
- **Evidence**: `hm_02_stairs.png`, `2_stone_stairs`: `feet_vs_ground_treads` & `character_vs_stairs` peak **`165.25 mm`** (RED across 42 dynamic events during live `roamWalkTo(0.0, -3.9)`).
- **Exact Code Root Cause**:
  - In `src/roam.js`, during live walking on stairs, `boyPos.y` follows the continuous ramp `groundY(x, z)` while `stairWalker.update(boyPos, yaw, dt, moving)` derives `stanceStep` from `boyPos.z` using `Math.floor((startZ - z) / TREAD_D)`.
  - When `FootL` or `FootR` steps forward onto the next tread (`z` crosses a tread boundary by even 10 mm), the front half of the foot enters `stepIdx + 1` (whose stone tread is **`+153.6 mm`** higher!) while `childStairWalker.js` still solves `stanceY = stepTreadY(stanceStep)` (one full riser lower!).
  - **Test Blind Spot**: `debugStepStairs(-1.65, 'ascending')` froze `boyPos` centered on a single tread and never stepped continuously across riser boundaries.
- **Architectural Fix (Step 5)**:
  - Lock `boyPos.y` cleanly to `stairWalker`'s recommended step-aligned pelvis height on stairs, clamp stance foot `z` strictly behind the next riser face (`stepCenterZ(stanceStep) + 0.04 m`), and lift the swing foot vertically above `stepTreadY(targetSwingStep) + 0.045 m` BEFORE advancing `z` across the riser lip!

## Root Cause 2 — Bed Lie / Sleep `64–79 mm` Head-into-Pillow & `115.85 mm` Recline-into-Mattress Clipping + Misaligned Eyelids (CRITICAL — P0)
- **Evidence**: `hm_07_bed_sleep.png`, `7_cabin_bed_sleep`: settled `head_vs_pillow = 64.02 mm` (peak `78.91 mm` during wake), `back_vs_mattress = 115.85 mm` during `bed_sleep_transition` (frames 1156..1167), and Stage 12 eyelids visibly sitting on the boy's forehead/eyebrows.
- **Exact Code Root Cause**:
  - **Head vs Pillow (`64 mm`)**: In `src/roam.js` `applyLiePose()`, the supine character's root `boyPos.y` is placed at mattress surface height without accounting for the **thickness of the XPBD pillow** (`+0.075 m` above mattress) plus the rear skull radius (`~0.085 m` behind the `Head` bone origin), so the back of the head sits ~64 mm inside the pillow mesh!
  - **Recline vs Mattress (`115.85 mm`)**: During `bedPhase === "reclining"`, `applyLiePose()` rotates `Pelvis` and `boy.rotation.x` from seated to supine around the pelvis/root pivot while `boyPos.y` interpolates linearly from `bedSit` to `bedLie` — sweeping the lower back/pelvis downward through the mattress surface mid-rotation!
  - **Eyelid Overlay Regression (introduced in `5a152b4`)**: `src/physics/lifeSense.js` placed `EYE_L_POS` / `EYE_R_POS` using bind-pose `Head`-local coordinates without accounting for the GLB mesh's internal head-bone pivot offset, placing the two skin patches on the eyebrows/forehead.
- **Architectural Fix (Step 6)**:
  - Raise `applyLiePose()` supine `boyPos.y` and pitch `Neck`/`Head` slightly forward so the rear skull rests cleanly on top of `sampleSoftSurfaceHeight("bed_pillow", hx, hz)` (compression strictly `<= 16 mm`), add a parabolic lift arc (`+0.09 m * sin(recline * PI)`) during the supine swing/recline transition so pelvis/back NEVER dip below `bed_mattress`, and remove/disable the misaligned eyelid overlay until exact live-rendered eye-socket coordinates are verified in a dedicated close-up.

## Root Cause 3 — Cabin Desk Chair `25–40 mm` Hands-into-Desk & `53–65 mm` Climb-Up Seat Clipping (HIGH — P1)
- **Evidence**: `hm_06_cabin_chair.png`, `6_cabin_chair`: settled `hands_vs_desk = 24.89 mm` (peak `39.96 mm`), dynamic climb-up `thighs_vs_seat = 65.20 mm` & `hips_vs_seat = 53.51 mm` (frames 796..807).
- **Exact Code Root Cause**:
  - **Hands vs Desk**: In `src/physics/sitSolver.js` (`handStyle === "chair_table"`), the hand IK target `y` is placed at `tableSurface.topY` (the tabletop surface) using the wrist/hand bone origin without adding `SKIN_OFFSETS.palmThicknessM` + forearm radius (`~0.028 m`), so the underside of the hands/forearms sinks `25 mm` inside the wooden desk!
  - **Climb-Up Pelvis/Thigh Clip (`53–65 mm`)**: In `src/physics/sitStateMachine.js`, during the `climb_up` phase (`approach -> seat`), the pelvis trajectory interpolates from standing height near the chair side straight into `seatCenter` BEFORE lifting above `seatTopY + buttockBelowPelvisM`, cutting diagonally through the seat pan! (This SAME root cause also drives `bench` `44.32 mm` and `bed_sit` `51.60 mm` climb-up clips!)
- **Architectural Fix (Step 7)**:
  - Raise `chair_table` hand/forearm IK target by `+0.028 m` above `tableSurface.topY` so palms rest cleanly ON TOP of the notebook/desk (`0 mm` penetration).
  - Fix `sitStateMachine.js` climb-up trajectory globally for ALL seated furniture (`bench`, `chair`, `campfire`, `bed_sit`): enforce a clearance-first vertical lift (`pelvis.y >= seatTopY + buttockBelowPelvisM + 0.035 m`) BEFORE translating `pelvis` horizontally over the seat pan!

## Root Cause 4 — Beach Lounger `37.49 mm` Enter/Exit Wood Side-Rail Clipping (HIGH — P1)
- **Evidence**: `hm_05_lounger.png`, `5_beach_lounger`: settled rest has **`0 RED CLIPS`**, but `lounger_enter_and_recline` (frames 566..574) and `lounger_exit` (frames 675..685) clip `ThighL`/`Pelvis`/`FootL/R` **`37.49 mm`** through `lounge_wood_rail`.
- **Exact Code Root Cause**:
  - In `src/roam.js`, both lounge entry and 2-stage exit linearly interpolate `boyPos` horizontally from `loungeFrame.approachPoint` (`s = +0.84 m`) across the wooden side rail (`s = 0.27..0.345 m`) to `sitPoint` (`s = +0.06 m`) at ground/seat height without a step-over clearance arc!
- **Architectural Fix (Step 8)**:
  - Add a smooth vertical step-over clearance arc (`+0.11 m * sin(u * PI)`) whenever `|sLat|` crosses the wooden side rail band `[0.24, 0.38]` during both entry and StepOff exit so legs/pelvis clear the low wood rail cleanly with `0 mm` rail penetration.

## Root Cause 5 — Idle Stand `150.91 mm` & Campfire/Walk `15–117 mm` Foot-vs-Terrain Sinking + `17–26 mm` Hand-vs-Torso Self-Clip (HIGH — P1)
- **Evidence**: `hm_01_walk.png`, `hm_03_bench.png`, `hm_04_campfire.png`:
  - `1_beach_walk`: `walk_stand` (frames 0–7) `FootL = 150.91 mm`; `walk_straight` `15.19–47.10 mm`; `walk_stop` `48.44 mm`.
  - `4_campfire_log`: `campfire_enter_and_warm` & `campfire_exit` `FootL = 89.53–117.74 mm`.
  - `3_seaside_bench` & `4_campfire_log`: `arms_vs_torso` `HandR = 17.29–26.26 mm`.
- **Exact Code Root Cause**:
  - **Idle / Approach Foot Sinking**: When `AnimationMixer` idle clip runs (on `stand` or right after `roamTeleport` / `sitStateMachine` approach on sloped sand near the campfire), the idle clip's authored root offset drops the sandals below `groundY(footX, footZ)` (no ground-clamp on idle/transition feet!).
  - **Walk Mid-Stride Sole Dip (`15–47 mm`)**: In `src/physics/locomotion.js`, `BASE_PELVIS_DROP_M` + `ankleTargetFromPivot` targets `groundY` at the ball anchor without adding the sandal sole thickness margin (`+6 mm`) and samples terrain at the foot center rather than `max(groundY(heel), groundY(ball), groundY(toe))` over bumpy sand mounds!
  - **Hand vs Torso (`17–26 mm`)**: In `sitSolver.js` (`bench_cozy` & `campfire_warm`), the inward hand lap/warm target pulls `HandR` slightly inside the `0.068 m` torso core radius; widening lateral hand offset by `+0.025 m` eliminates self-clipping cleanly.
- **Architectural Fix (Step 9)**:
  - Add a sole-bottom ground clamp for idle & transition feet, sample `max(groundY(heel), groundY(ball), groundY(toe)) + 0.006 m` in `locomotion.js`, and widen `bench_cozy` / `campfire_warm` hand lateral clearance by `+0.025 m`.

---

## Ordered Surgical Remediation Roadmap (Steps 5–9, One Small Rollbackable Commit Each)
1. **Commit A (P0 — Stairs)**: Fix `childStairWalker.js` + `roam.js` live continuous stair ascent/descent riser clearance (`165.25 mm -> <= 5 mm`).
2. **Commit B (P0 — Bed & Eyelids)**: Fix `applyLiePose()` pillow clearance & recline lift arc (`115.85 mm / 64.02 mm -> <= 18 mm` legal soft compression) + remove/disable misaligned eyelid overlay until exact close-up calibration.
3. **Commit C (P1 — Sit Climb-Up & Desk Hands)**: Fix `sitStateMachine.js` clearance-first climb-up arc (fixes bench `44 mm`, chair `65 mm`, bed_sit `51 mm`) + raise `chair_table` hand target `+28 mm` above desk (`39.96 mm -> 0 mm`).
4. **Commit D (P1 — Lounger Rail Step-Over)**: Add smooth rail step-over clearance arc on lounger entry/exit (`37.49 mm -> 0 mm`).
5. **Commit E (P1 — Ground Sole Clamp & Arms-vs-Torso)**: Fix idle/campfire/walk foot sole ground clamp + widen `bench`/`campfire` hand lateral clearance.

Every single commit will be verified by re-running `npm run test:penetration` + visual heatmap inspection + full regression suite (`test:stage1`, `test:stage2_5`, `test:stage6_8`, `test:stage9`, `test:stage11`, `verify_stage11_adversarial.py`, `npm run build`).
