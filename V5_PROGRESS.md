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
- Task 1 Tripo follow-up checkpoint (visual FAIL): `ac8c800`
- V5.0 wrap-up: welded barefoot swap + bed sleep fixes. This commit.
- Do not merge `main`, do not deploy live, do not touch `l1-review` / PR #6.

## Current task number
- V5.0 wrap-up visual acceptance: **FAIL**. Barefoot seam, floor sandals, head-on-pillow, quilt coverage, and lounger regression pass. Closed sleeping eyes still fail.

## Passed tasks
- Task 0: audit/checkpoint only.
- Task 1: seamless welded barefoot character. Close-up ankles have no calf/ankle seam. Floor sandals remain the independent Tripo pair beside the bed.
- Task 2: beach lounger recline. Body lies lengthwise on the striped canvas. Head rests on the backrest. Hips and thighs sit in the canvas. Feet hang at the foot end. Wrap-up regression shot stays intact, with hat and worn sandals.
- Task 3: bed-edge sit and bed lie head/pillow contact. The supine head rests on the pillow. Eyes remain a Task 4 sleep-visual defect.
- Task 5: bench, campfire-log, and cabin desk-chair sit contact. All three seats show a settled child sit. Thighs rest on the seat. Calves clear the front edge. Feet dangle, which is allowed on adult-height seats. Skinned penetration audit reported `anyRealPenetration === false` for bench, campfire, and chair.
- Task 6: walking and stairs. Beach walk shows a natural stride with grounded worn sandals. Stair ascent and descent plant the stance sandal on the tread and lift the swing sandal clear of the riser. Live diagnostics: `maxStanceSlipMm = 0.271`, `riserClipCount = 0`, `boneStretchMm ≈ 0.0004`, `riserClearanceMm = 48` during climb. `audit_gait_metrics.mjs` and `npm run test:stage1` passed.

## Failed tasks
- Task 4: Fix quilt and sleep. Hat and shoes leave the body. Quilt covers the legs and bare feet. Closed sleeping eyes still fail.
- Task 7: Continuous island life-scene. Navigation, sits, stairs, stone skipping, and prop ownership completed. Sleep still fails because the closed-eye overlays do not hide the painted eyes.

## Pending tasks
- None. Tasks 0 through 7 have a recorded visual result.

## Task 1 visual result
The Blender-welded barefoot character `character_barefoot_welded.glb` is in `public/remodel/` and bound to the live 18-bone skeleton.

Barefoot views now swap the original shod `StrawHatBoy` mesh for `StrawHatBoyBarefoot`:
- Front view shows a standing barefoot child with cartoon toes and grounded soles.
- Close-up of both ankles and toes shows a continuous calf-to-foot mesh. The old horizontal Tripo ankle join is gone.
- Hat removal still hides the straw hat on the welded mesh.
- Awake eyes stay open on the barefoot mesh.

Floor sandals remain the independent Tripo leather pair beside the bed. Worn sandals stay the original artist pair on the shod mesh.

Lounger regression keeps the shod mesh, hat, and worn sandals. No lounger pose change was made.

Task 1 is a visual PASS.

## Task 2 visual result
The character reclines lengthwise on the vintage lounger canvas. Head and upper back rest on the backrest. Hips and thighs sit on the seat canvas. The pose is a simple recline with hands on the belly. Wrap-up shot `/opt/cursor/artifacts/v5_final_06_lounger_reg.png` shows the same recline, open awake eyes, hat, and worn sandals.

## Task 3 visual result
Bed-edge sit passes the earlier acceptance views:
- The child sits on the mattress edge facing into the room.
- Thighs rest on the mattress. Calves and sandals hang over the wood side frame.
- No visible mattress or frame penetration in the sit views.

Bed lie head contact passes:
- The supine head rests on the pillow with the face upward.
- The no-quilt sleep shot shows the occiput on the pillow surface, with no large air gap under the head and no headboard clip.

Bed lie still inherits the Task 4 closed-eye fail. The painted eyes remain visible under the sleep overlays.

## Task 4 visual result
Sleep sequence handoff:
- Straw hat is off the head and sits on the bedside nightstand.
- Both sandals are off the feet and sit on the cabin floor beside the bed.
- Floor sandals are the independent Tripo leather pair.

Sleep visuals:
- Head rests on the pillow. PASS.
- Quilt drapes over the torso, legs, and bare feet. No toes poke through. PASS.
- Closed eyes FAIL. Sleep turns on Head-bone overlays, but the overlays read as beige oval patches. The original cartoon eye outlines and white sclera still show around the patches. The lids do not match the painted face.

Three visual tweak iterations were already used on the eyelid overlays. No further eyelid retune was made in this wrap-up.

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
- Bed sleep now uses the welded barefoot mesh, pillow contact, and quilt coverage. Closed eyes still fail: the painted eyes remain visible under beige overlay patches.
- Segment 1 keyframe was taken at walk target `(0.0, 9.2)`, which is the pier boards, so `/opt/cursor/artifacts/task7_01_beach_walk.png` shows pier planks rather than open sand. The later return shot `/opt/cursor/artifacts/task7_09b_return_beach.png` is on sand.
- Porch keyframe `/opt/cursor/artifacts/task7_06b_cabin_porch.png` has a foreground bush covering the lower body and feet.
- Original numeric report marked segment 8 `ok: false` because wake pose read `stand` after `roamStand()`. Recapture later observed wake pose `cabin` with hat and sandals worn and `teleportCount = 0`.

## Failed methods
- Calf-cut / seam patches and cream sock stand-ins.
- Procedural SDF / Surface Nets feet welded to leftover artist toes.
- Blender metaball / voxel remesh: boxy joins, swollen toes, thick generic sandals.
- Blender loft + voxel remesh with attached cartoon toes: current in-game checkpoint. Complete volumes, wrong anatomy and seam.
- Albedo extraction of original skin faces, then hole fill: artist toes survived, strap channels stayed open and jagged.
- Recolor the full original foot and deflate straps: melted blob feet, lost toes, sandals still holed.
- Tripo ankle collar with per-angle calf UVs: vertical atlas stripes on the join. Reverted to a hidden collar.
- Overlay collar with a single calf UV: printed a visible cuff ring. Left hidden.
- Bone-attached Tripo foot meshes (`bare_foot_left_opt.glb` / `bare_foot_right_opt.glb`): cartoon feet, visible ankle seam. Replaced by the welded full-character swap.
- Task 3 lie attempt A: pitch neck/head backward and lower the pillow keep-out height. The hat brim cut through the head, and the head still did not rest on the pillow. Reverted.
- Task 3 lie attempt B: keep the original head pitch and only lower the pillow keep-out height. Recaptured lie views still showed the same head/pillow gap. Reverted.
- Task 3 wrap-up over-pitch: neck/head pitched too far back into the pillow. Recaptured with a milder recline so the face stays upward on the pillow.
- Task 4 attempt A: add `footL` / `footR` quilt colliders so the drape would rise over the feet. Recaptured sleep views still showed bare feet poking through the quilt.
- Sleeping eyelid overlays: Head-bone skin patches and lash curves. After three visual tweaks the patches still leave the painted eyes visible. Stopped at the iteration cap.
- Task 5 first chair capture: outdoor boy-relative camera offsets placed the camera inside the cabin wall. Recapture used indoor cameras. No pose code change was required.
- Task 6 first stair cameras: foreground foliage and a mossy rock blocked three stair views. Recapture used open-side cameras. No locomotion code change was required.
- Task 7 first cabin sleep/wake cameras: boy-relative offsets clipped through exterior cabin walls. Indoor recapture is the acceptance set. No sleep-pose code change was required.

## Current concrete errors
1. Task 4 / Task 7 closed sleeping eyes: beige oval overlays do not hide the painted cartoon eyes. White sclera and original eye outlines remain visible.

## Next concrete action
- Stop. Do not merge `main` or deploy live. Closed-eye sleep still needs a later visual pass after the three-iteration cap.

## Test commands
- `npm run build` — passed
- `npm run test:stage1` — passed
- `node skills/character-anatomy/scripts/audit_character_rig.mjs` — passed
- `node skills/object-manipulation/scripts/verify_prop_ownership.mjs` — passed
- `node skills/blender-modeling/scripts/verify_glb_pipeline.mjs` — passed
- `node skills/locomotion/scripts/audit_gait_metrics.mjs` — passed
- Task 7 keyframes: `check_video_and_frames.py` reported 0 blue flashes, 0 black frames, 0 frozen runs
- V5.0 wrap-up screenshots: `check_video_and_frames.py` reported 0 blue flashes, 0 black frames, 0 frozen runs

## Paths to acceptance screenshots/videos
- `/opt/cursor/artifacts/v5_final_01_barefoot_front.png`
- `/opt/cursor/artifacts/v5_final_02_barefoot_closeup.png`
- `/opt/cursor/artifacts/v5_final_03_floor_sandals.png`
- `/opt/cursor/artifacts/v5_final_04_bed_supine_no_quilt.png`
- `/opt/cursor/artifacts/v5_final_05_bed_sleep_quilt.png`
- `/opt/cursor/artifacts/v5_final_06_lounger_reg.png`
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
