# V5.0 Progress

## Current Git commit
- Branch: `cursor/v5-remodel-feet-sandals-c061`
- Starting checkpoint: `commercial-rebuild` `fd679ab1ecc18fc65b89781d91efc492c9e21425`
- Task 0 baseline: `2347920`
- Task 1 first checkpoint (visual FAIL): `48daa5b`
- Task 2: `8c2f0ad`
- Task 3 checkpoint (visual FAIL): `a8dae02`
- Task 4 checkpoint (visual FAIL): `235c664`
- Task 5: `4088796`
- Task 6: `53e6dd6`
- Task 7 checkpoint (visual FAIL): `915f4ad`
- Task 1 Tripo follow-up checkpoint (visual FAIL): this commit
- Do not merge `main`, do not deploy live, do not touch `l1-review` / PR #6.

## Current task number
- Task 1 Tripo follow-up visual acceptance: **FAIL**. Ankle join still reads as a seam in close-up.

## Passed tasks
- Task 0: audit/checkpoint only.
- Task 2: beach lounger recline. Body lies lengthwise on the striped canvas. Head rests on the backrest. Hips and thighs sit in the canvas. Feet hang at the foot end. No wood-rail clip in the acceptance views.
- Task 5: bench, campfire-log, and cabin desk-chair sit contact. All three seats show a settled child sit. Thighs rest on the seat. Calves clear the front edge. Feet dangle, which is allowed on adult-height seats. Skinned penetration audit reported `anyRealPenetration === false` for bench, campfire, and chair.
- Task 6: walking and stairs. Beach walk shows a natural stride with grounded worn sandals. Stair ascent and descent plant the stance sandal on the tread and lift the swing sandal clear of the riser. Live diagnostics: `maxStanceSlipMm = 0.271`, `riserClipCount = 0`, `boneStretchMm ≈ 0.0004`, `riserClearanceMm = 48` during climb. `audit_gait_metrics.mjs` and `npm run test:stage1` passed.

## Failed tasks
- Task 1: Fix character feet and shoes. Numeric checks passed. Tripo bare feet and floor sandals are integrated. Close-up ankle join still fails.
- Task 3: Fix bed poses. Bed-edge sit is visually seated. Bed lie still fails head/pillow contact.
- Task 4: Fix quilt and sleep. Hat and shoes leave the body. Sleep visuals still fail.
- Task 7: Continuous island life-scene. Navigation, sits, stairs, stone skipping, and prop ownership completed. Sleep visuals still fail from inherited Task 3 / Task 4 defects.

## Pending tasks
- None. Tasks 0 through 7 have a recorded visual result.

## Task 1 visual result
The Tripo/Blender store at `/cursor/stores/store-8ee03582-9e58-483f-98e3-64a21b5dadbd/tripo-v5/` was readable. The six optimized GLBs were copied into `public/remodel/` and match the store hashes.

Shod views keep the original worn sandals and look intact.

Barefoot views now use the Tripo feet:
- Front and side views show cartoon toes, a heel, and an instep. The old faceted-tube / blob-toe feet are gone.
- Feet sit on the cabin floor with no visible float.
- Close-up still shows a horizontal seam where the Tripo ankle meets the cut calf. Color is closer to the calf than the first Tripo pass, but the join is not seamless.

Floor sandals are the independent Tripo leather sandals, placed beside the bed. They are closed, buckled, and seated on the floor. Worn sandals remain the original artist pair, so shod and floor sandals are similar beach sandals rather than the same mesh.

Bed-sleep and lounger regression shots still run. Sleep keeps the inherited Task 3 / Task 4 defects. Lounger recline stays intact.

Task 1 remains a visual FAIL because the required barefoot close-up still shows the ankle seam.

## Task 2 visual result
The character reclines lengthwise on the vintage lounger canvas. Head and upper back rest on the backrest. Hips and thighs sit on the seat canvas. The pose is a simple recline with hands on the belly; it is no longer a stiff floating plank.

## Task 3 visual result
Bed-edge sit passes the acceptance views:
- The child sits on the mattress edge facing into the room.
- Thighs rest on the mattress. Calves and sandals hang over the wood side frame.
- No visible mattress or frame penetration in the sit views.

Bed lie fails:
- The head stays lifted and looks toward the camera. It does not rest on the pillow.
- A clear gap remains between the back of the head/hat and the pillow in the head close-up and side view.
- The body is under the quilt with the feet poking out. Quilt drape and hat/shoe removal belong to Task 4, but the lie pose itself is not a resting sleep pose.
- Instant `debugInteract('bed')` skips the hat/shoe removal sequence, so the straw hat is still worn during these Task 3 lie shots.

## Task 4 visual result
Sleep sequence handoff:
- Straw hat is off the head and sits on the bedside nightstand.
- Both sandals are off the feet and sit on the cabin floor beside the bed.
- Floor sandals are now the Tripo leather pair from the Task 1 follow-up.

Sleep visuals fail:
- Eyes stay open and the face looks toward the camera.
- The head is lifted off the pillow. A clear air gap remains under the hair and neck.
- Bare feet poke up through the quilt at the foot end. The quilt does not cover the feet.
- Quilt covers the torso and legs, but the drape over the feet is incomplete.

## Task 5 visual result
Bench sit passes:
- The child sits on the weathered bench seat with hands on the thighs.
- Side and front views show the seat under the hips and thighs.
- Sandals hang above the sand. Calves clear the front seat edge.
- Contact close-up shows intact worn sandals and no bench clip.

Campfire-log sit passes:
- The child sits on the mossy log with hands on the thighs.
- Side view shows the log supporting the seat.
- Feet hang in front of the log. No log penetration is visible.

Cabin desk-chair sit passes:
- Indoor Stage 11 camera shows the child seated on the striped chair at the desk, facing the open book, with sandals hanging above the floor.
- Contact close-up shows the thighs on the striped cushion and the calves/sandals clear of the seat and the wooden footrest.
- The 3/4, side, and front desk cameras crop the legs behind the tabletop. Those shots still show a seated torso and arms at the desk. Full-body confirmation is `/opt/cursor/artifacts/task5_chair_stage11.png`.
- First chair capture used outdoor camera offsets and photographed the cabin wall. That was a camera placement error. Indoor recapture is the acceptance set.

## Task 6 visual result
Beach walk passes:
- Side, front, and 3/4 views show a walking child with a lifted swing foot and a planted stance foot.
- Worn sandals stay intact. The close-up shows the swing sandal above the sand with a contact shadow under the stance side.
- No sole clip into the sand and no floating stance in the walk views.

Stair ascent passes:
- 3/4 and recaptured side views show the child climbing the stone steps with the body between the railings.
- Feet close-up shows the stance sandal flat on a tread and the swing sandal lifted over the next riser.
- Top-of-stairs view shows the child still on the upper treads.

Stair descent passes:
- Recaptured 3/4 and feet views show the child stepping down with one sandal planted on a tread.
- Bottom view shows the child leaving the last steps onto the sand with a lifted swing foot.

Capture notes:
- First ascent-side, descent-3/4, and descent-feet cameras were blocked by foreground leaves or a mossy rock. Those were camera placement errors. Recapture from the open beach-side of the stairs is the acceptance set. No locomotion code change was required.
- Mid-stair diagnostic `stanceTreadErrorMm` can read high during swing. Acceptance used the rendered foot contact, `riserClipCount = 0`, and stance slip `0.271 mm`.

## Task 7 visual result
Continuous 9-segment life-scene navigation completed with 0 console errors, 0 page errors, 0 bone-ownership violations, and `teleportCount = 0`.

These segments read correctly in the keyframes:
- Pier stone skipping reached 6 skips and score 165. The child stands on the pier in worn hat and sandals.
- Bench sit, campfire-log sit, and beach lounger recline match the Task 2 / Task 5 poses.
- Stair ascent shows the child on the stone treads between the railings.
- Cabin desk-chair sit shows the child seated at the desk.
- Wake stand shows the child upright beside the bed with hat and both sandals worn again.
- Stair descent and return-to-beach show the child back on the island in worn clothes.

Task 7 still fails visual acceptance:
- Bed sleep inherits Task 3 / Task 4. Eyes stay open. The head stays lifted toward the camera with a gap above the pillow. Bare feet poke up through the quilt. Floor sandals are the Tripo pair, but the barefoot ankle seam remains.
- Segment 1 keyframe was taken at walk target `(0.0, 9.2)`, which is the pier boards, so `/opt/cursor/artifacts/task7_01_beach_walk.png` shows pier planks rather than open sand. The later return shot `/opt/cursor/artifacts/task7_09b_return_beach.png` is on sand.
- Porch keyframe `/opt/cursor/artifacts/task7_06b_cabin_porch.png` has a foreground bush covering the lower body and feet.
- Original numeric report marked segment 8 `ok: false` because wake pose read `stand` after `roamStand()`. Recapture later observed wake pose `cabin` with hat and sandals worn and `teleportCount = 0`. Sleep visuals remain the acceptance failure.

No Task 7 pose or quilt code change was attempted. The remaining sleep defects are the same Task 3 / Task 4 failures already checkpointed after bounded attempts.

## Failed methods
- Calf-cut / seam patches and cream sock stand-ins.
- Procedural SDF / Surface Nets feet welded to leftover artist toes.
- Blender metaball / voxel remesh: boxy joins, swollen toes, thick generic sandals.
- Blender loft + voxel remesh with attached cartoon toes: current in-game checkpoint. Complete volumes, wrong anatomy and seam.
- Albedo extraction of original skin faces, then hole fill: artist toes survived, strap channels stayed open and jagged.
- Recolor the full original foot and deflate straps: melted blob feet, lost toes, sandals still holed.
- Tripo ankle collar with per-angle calf UVs: vertical atlas stripes on the join. Reverted to a hidden collar.
- Overlay collar with a single calf UV: printed a visible cuff ring. Left hidden.
- Task 3 lie attempt A: pitch neck/head backward and lower the pillow keep-out height. The hat brim cut through the head, and the head still did not rest on the pillow. Reverted.
- Task 3 lie attempt B: keep the original head pitch and only lower the pillow keep-out height. Recaptured lie views still showed the same head/pillow gap. Reverted. No further Task 3 parameter tuning.
- Task 4 attempt A: add `footL` / `footR` quilt colliders so the drape would rise over the feet. Recaptured sleep views still showed bare feet poking through the quilt. No further Task 4 collider-depth tuning.
- Task 5 first chair capture: outdoor boy-relative camera offsets placed the camera inside the cabin wall. Recapture used indoor cameras. No pose code change was required.
- Task 6 first stair cameras: foreground foliage and a mossy rock blocked three stair views. Recapture used open-side cameras. No locomotion code change was required.
- Task 7 first cabin sleep/wake cameras: boy-relative offsets clipped through exterior cabin walls. Indoor recapture is the acceptance set. No sleep-pose code change was required.

## Current concrete errors
1. Task 1 barefoot close-up still shows a calf/ankle seam.
2. Task 3 / Task 4 / Task 7 bed lie: head does not rest on the pillow; the face stays lifted toward the camera with eyes open.
3. Task 4 / Task 7 quilt does not cover the bare feet.
4. Barefoot bed shots still inherit the Task 1 ankle seam.

## Next concrete action
- Stop. Task 1 Tripo assets are integrated and checkpointed without a visual pass. Do not merge `main` or deploy live.

## Test commands
- `npm run build` — passed
- `npm run test:stage1` — passed
- `node skills/character-anatomy/scripts/audit_character_rig.mjs` — passed
- `node skills/object-manipulation/scripts/verify_prop_ownership.mjs` — passed
- `node skills/blender-modeling/scripts/verify_glb_pipeline.mjs` — passed
- `node skills/locomotion/scripts/audit_gait_metrics.mjs` — passed
- Task 7 keyframes: `check_video_and_frames.py` reported 0 blue flashes, 0 black frames, 0 frozen runs
- Task 1 Tripo follow-up screenshots: `check_video_and_frames.py` reported 0 blue flashes, 0 black frames, 0 frozen runs

## Paths to acceptance screenshots/videos
- `/opt/cursor/artifacts/task1_01_shod_front_tripo.png`
- `/opt/cursor/artifacts/task1_02_shod_side_tripo.png`
- `/opt/cursor/artifacts/task1_03_barefoot_front_tripo.png`
- `/opt/cursor/artifacts/task1_04_barefoot_side_tripo.png`
- `/opt/cursor/artifacts/task1_05_barefoot_closeup_tripo.png`
- `/opt/cursor/artifacts/task1_06_shoes_floor_closeup_tripo.png`
- `/opt/cursor/artifacts/task1_reg_bed_sleep_tripo.png`
- `/opt/cursor/artifacts/task1_reg_lounger_tripo.png`
- `/opt/cursor/artifacts/task2_01_lounger_34.png`
- `/opt/cursor/artifacts/task2_02_lounger_side.png`
- `/opt/cursor/artifacts/task2_03_lounger_front.png`
- `/opt/cursor/artifacts/task2_04_lounger_head.png`
- `/opt/cursor/artifacts/task2_05_lounger_hip_contact.png`
- `/opt/cursor/artifacts/task2_06_lounger_back_gap.png`
- `/opt/cursor/artifacts/task3_01_bed_sit_34.png`
- `/opt/cursor/artifacts/task3_02_bed_sit_side.png`
- `/opt/cursor/artifacts/task3_03_bed_sit_front.png`
- `/opt/cursor/artifacts/task3_04_bed_sit_contact.png`
- `/opt/cursor/artifacts/task3_05_bed_lie_34.png`
- `/opt/cursor/artifacts/task3_06_bed_lie_side.png`
- `/opt/cursor/artifacts/task3_07_bed_lie_head.png`
- `/opt/cursor/artifacts/task3_08_bed_lie_hip.png`
- `/opt/cursor/artifacts/task3_09_bed_lie_top.png`
- `/opt/cursor/artifacts/task4_01_sleep_34.png`
- `/opt/cursor/artifacts/task4_02_sleep_side.png`
- `/opt/cursor/artifacts/task4_03_sleep_head.png`
- `/opt/cursor/artifacts/task4_04_quilt_drape.png`
- `/opt/cursor/artifacts/task4_05_sleep_top.png`
- `/opt/cursor/artifacts/task4_06_hat_nightstand.png`
- `/opt/cursor/artifacts/task4_07_shoes_floor.png`
- `/opt/cursor/artifacts/task4b_01_sleep_34.png`
- `/opt/cursor/artifacts/task4b_02_sleep_side.png`
- `/opt/cursor/artifacts/task4b_03_sleep_head.png`
- `/opt/cursor/artifacts/task4b_04_quilt_drape.png`
- `/opt/cursor/artifacts/task4b_05_sleep_top.png`
- `/opt/cursor/artifacts/task4b_06_hat_nightstand.png`
- `/opt/cursor/artifacts/task4b_07_shoes_floor.png`
- `/opt/cursor/artifacts/task5_bench_34.png`
- `/opt/cursor/artifacts/task5_bench_side.png`
- `/opt/cursor/artifacts/task5_bench_front.png`
- `/opt/cursor/artifacts/task5_bench_contact.png`
- `/opt/cursor/artifacts/task5_campfire_34.png`
- `/opt/cursor/artifacts/task5_campfire_side.png`
- `/opt/cursor/artifacts/task5_campfire_front.png`
- `/opt/cursor/artifacts/task5_campfire_contact.png`
- `/opt/cursor/artifacts/task5_chair_34.png`
- `/opt/cursor/artifacts/task5_chair_side.png`
- `/opt/cursor/artifacts/task5_chair_front.png`
- `/opt/cursor/artifacts/task5_chair_contact.png`
- `/opt/cursor/artifacts/task5_chair_stage11.png`
- `/opt/cursor/artifacts/task6_walk_side.png`
- `/opt/cursor/artifacts/task6_walk_feet.png`
- `/opt/cursor/artifacts/task6_walk_front.png`
- `/opt/cursor/artifacts/task6_walk_34.png`
- `/opt/cursor/artifacts/task6_stairs_ascent_34.png`
- `/opt/cursor/artifacts/task6_stairs_ascent_side.png`
- `/opt/cursor/artifacts/task6_stairs_ascent_feet.png`
- `/opt/cursor/artifacts/task6_stairs_top.png`
- `/opt/cursor/artifacts/task6_stairs_descent_34.png`
- `/opt/cursor/artifacts/task6_stairs_descent_feet.png`
- `/opt/cursor/artifacts/task6_stairs_bottom.png`
- `/opt/cursor/artifacts/task6_report.json`
- `/opt/cursor/artifacts/task7_01_beach_walk.png`
- `/opt/cursor/artifacts/task7_02_pier_skip.png`
- `/opt/cursor/artifacts/task7_03_bench_sit.png`
- `/opt/cursor/artifacts/task7_04_campfire_sit.png`
- `/opt/cursor/artifacts/task7_05_lounger.png`
- `/opt/cursor/artifacts/task7_06_stairs_ascent.png`
- `/opt/cursor/artifacts/task7_06b_cabin_porch.png`
- `/opt/cursor/artifacts/task7_07_cabin_chair.png`
- `/opt/cursor/artifacts/task7_08_bed_sleep.png`
- `/opt/cursor/artifacts/task7_08b_sleep_head.png`
- `/opt/cursor/artifacts/task7_08c_wake_stand.png`
- `/opt/cursor/artifacts/task7_09_stairs_descent.png`
- `/opt/cursor/artifacts/task7_09b_return_beach.png`
- `/opt/cursor/artifacts/task7_report.json`
- `/opt/cursor/artifacts/task7_recapture.json`
