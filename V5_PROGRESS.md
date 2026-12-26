# V5.0 Progress

## Current Git commit
- Branch: `cursor/v5-remodel-feet-sandals-c061`
- Starting checkpoint: `commercial-rebuild` `fd679ab1ecc18fc65b89781d91efc492c9e21425`
- Task 0 baseline: `2347920`
- Task 1 checkpoint (visual FAIL): `48daa5b`
- Task 2: pending this commit
- Do not merge `main`, do not deploy live, do not touch `l1-review` / PR #6.

## Current task number
- Task 2 visual acceptance: **PASS**. Next: Task 3.

## Passed tasks
- Task 0: audit/checkpoint only.
- Task 2: beach lounger recline. Body lies lengthwise on the striped canvas. Head rests on the backrest. Hips and thighs sit in the canvas. Feet hang at the foot end. No wood-rail clip in the acceptance views.

## Failed tasks
- Task 1: Fix character feet and shoes. Numeric checks passed. In-game bare feet and floor sandals did not.

## Pending tasks
- Task 3: Fix bed poses
- Task 4: Fix quilt and sleep
- Task 5: Bench, campfire-log, and cabin desk-chair sit contact (inferred; no separate V5 spec was found)
- Task 6: Walking and stairs (inferred)
- Task 7: Continuous island life-scene visual regression (inferred)

## Task 1 visual result
Shod views keep the original worn sandals and look intact.

Barefoot views still fail:
- Feet read as faceted tubes with blob toes, not the authored cartoon toes.
- A hard cylindrical cuff remains at the calf join.
- Side view is a sausage/clog silhouette with weak heel and instep.
- Close-up still shows the calf seam and missing artist toe shape.

Floor sandals are independent closed objects, but they are crude block shells with ribbon straps and cube buckles. They do not match the worn artist sandals.

## Task 2 visual result
The character reclines lengthwise on the vintage lounger canvas. Head and upper back rest on the backrest. Hips and thighs sit on the seat canvas. The pose is a simple recline with hands on the belly; it is no longer a stiff floating plank.

## Failed methods
- Calf-cut / seam patches and cream sock stand-ins.
- Procedural SDF / Surface Nets feet welded to leftover artist toes.
- Blender metaball / voxel remesh: boxy joins, swollen toes, thick generic sandals.
- Blender loft + voxel remesh with attached cartoon toes: current in-game checkpoint. Complete volumes, wrong anatomy and seam.
- Albedo extraction of original skin faces, then hole fill: artist toes survived, strap channels stayed open and jagged.
- Recolor the full original foot and deflate straps: melted blob feet, lost toes, sandals still holed.

## Current concrete errors
1. Task 1 bare feet are incomplete as authored cartoon feet.
2. Task 1 floor sandals are independent but not intact artist sandals.
3. Bed sit/lie: head/pillow/body/mattress/quilt relationship is wrong. Barefoot bed shots still inherit Task 1 feet.

## Next concrete action
- Capture Task 3 bed sit and bed lie views, then make one bounded contact fix if the visuals fail.

## Test commands
- `npm run build` — passed
- `npm run test:stage1` — passed
- `node skills/character-anatomy/scripts/audit_character_rig.mjs` — passed
- `node skills/object-manipulation/scripts/verify_prop_ownership.mjs` — passed
- `node skills/blender-modeling/scripts/verify_glb_pipeline.mjs` — passed

## Paths to acceptance screenshots/videos
- `/opt/cursor/artifacts/task1_01_shod_front.png`
- `/opt/cursor/artifacts/task1_02_shod_side.png`
- `/opt/cursor/artifacts/task1_03_barefoot_front.png`
- `/opt/cursor/artifacts/task1_04_barefoot_side.png`
- `/opt/cursor/artifacts/task1_05_barefoot_closeup.png`
- `/opt/cursor/artifacts/task1_06_shoes_floor_closeup.png`
- `/opt/cursor/artifacts/task2_01_lounger_34.png`
- `/opt/cursor/artifacts/task2_02_lounger_side.png`
- `/opt/cursor/artifacts/task2_03_lounger_front.png`
- `/opt/cursor/artifacts/task2_04_lounger_head.png`
- `/opt/cursor/artifacts/task2_05_lounger_hip_contact.png`
- `/opt/cursor/artifacts/task2_06_lounger_back_gap.png`
