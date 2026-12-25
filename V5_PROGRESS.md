# V5.0 Progress

## Current Git commit
- Branch: `cursor/v5-task0-task1-feet-c061`
- Starting checkpoint: `commercial-rebuild` `fd679ab1ecc18fc65b89781d91efc492c9e21425`
- Do not merge `main`, do not deploy live, do not touch `l1-review` / PR #6.

## Current task number
- Task 0 complete after this baseline commit. Next: Task 1.

## Passed tasks
- None yet. Task 0 is an audit/checkpoint, not a visual gameplay fix.

## Pending tasks
- Task 1: Fix character feet and shoes
- Task 2: Fix beach lounger pose
- Task 3: Fix bed poses
- Task 4: Fix quilt and sleep

## Current concrete errors
1. Beach lounger: body reads as a stiff floating plank; hips/back contact is not visually trustworthy. Deferred to Task 2.
2. Bed sit: feet look incomplete after shoes come off. Task 1.
3. Bed lie: head/pillow/body/mattress/quilt relationship is wrong. Deferred to Tasks 3–4.
4. Shoes appear on the cabin floor, but the character does not keep complete bare feet. Task 1.
5. Later edits left cream capsule “sleep socks” as a stand-in for missing feet.

## Task 0 git findings
History was inspected; the project was not rolled back.

| Feature | Last known stronger implementation | Notes vs current `fd679ab` |
|---|---|---|
| Lounger pose | `d0a27de` / `54cacac` visual polish; `6767de0` clearance | Current screenshot still shows floating/stiff lie. Numeric LKG is not visual proof. |
| Bed pose | `cb33405` pillow/mattress clearance; `3717c1c` cabin lie | Current sit/lie screenshots fail visual contact and feet. |
| Bench sit | `5c7f191` / `8fe155d` | Keep; do not regress in Task 1. |
| Campfire log sit | `8fe155d` | Keep. |
| Cabin desk-chair sit | `5aec0c3` | Keep. |
| Walking | `169734b` gait + `8fe155d` sole clamp | Keep. |
| Stairs | `eec7fa4` / `70b1563` | Keep. |
| Stone skipping | `db48242` / original `d3a8002` | Keep. |
| Shoe/hat sleep props | `39558fb` introduced runtime shoe split + cream socks; `f71e116` hand-owned transfer | Socks were a hole-cover, not real feet. |

Tags seen: `v-p1-sit-static-582bd6b`, `v-p2-outdoor-sit-d0a27de`, `v-phase1-stable`, `v-world-scale-scheme-c-a02d60c`, `v-stage10-baseline-09cd2bf`, `v-pre-regression-governance`, `v-cabin-miniature-3717c1c`, `v-pre-commercial-rebuild-59015ed`.

## Asset inspection for Task 1
- `public/models/straw_hat_boy_rigged.glb`: 1 watertight skinned mesh, 27,276 verts, 47,194 tris, 18 bones, 1 material.
- Shoes/sandals are the foot mesh. There is no separate inner bare-foot mesh.
- Runtime `src/physics/childAccessories.js` classifies `y < 0.072` as shoes, hides those triangles, and shows cream capsules (`0xf0e4cf`).
- After hiding shoe triangles, the left lower body remainder is a shin/ankle stump (`y ≈ 0.066–0.133`), not a complete foot.
- Reproduced in-game: shod sandals look intact; barefoot legs end in pale incomplete stubs while extracted sandals sit on the floor.

## Failed attempts
- None yet.

## Next concrete action
- Task 1: build complete skin-colored skinned bare feet, keep left/right shoes as independent props, preserve worn sandal appearance, then capture the 6 acceptance screenshots.

## Test commands
- `npm run build`
- `node skills/character-anatomy/scripts/audit_character_rig.mjs`
- `node skills/object-manipulation/scripts/verify_prop_ownership.mjs`
- `npm run test:stage1`

## Paths to acceptance screenshots/videos
- Reproduction (pre-fix): `/tmp/v5_repro/repro_shod_front.png`, `/tmp/v5_repro/repro_barefoot_cabin.png`, `/tmp/v5_repro/repro_barefoot_feet.png`
- Task 1 acceptance shots: pending
