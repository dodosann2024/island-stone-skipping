# Object Manipulation & Hand-Owned Props Skill (`skills/object-manipulation/`)

## 1. Domain & Scope
Continuous, hand-owned prop manipulation for the 85% child character's straw hat and shoes during cabin bed sleep preparation and wake-up (`DEF-002`).

## 2. Core Engineering Principles
- Props NEVER vanish or teleport via instantaneous visibility/index-buffer swaps.
- Every prop tracks explicit ownership: `"worn" | "in_hand_R" | "in_hand_L" | "placed_bedside"`.
- Handoffs initialize from the exact current world anchor position (0.00 mm discontinuity).

## 3. Target Files & Modules
- `src/physics/childAccessories.js` — 8-mask non-destructive GLB index partitioning, hand-owned sleep/wake state machine, velocity-bounded arc carry, arm reach overlay, diagnostics.
- `src/roam.js` — Integrates `startSleepSequence`, `startWakeSequence`, `update(dt)`, and `applyReachOverlay(bones)`.

## 4. Physical & Kinematic Constraints
- Sleep sequence phases: `reach_hat -> remove_and_place_hat -> remove_shoes -> climb_and_lie`.
- Wake sequence phases: `wake_sit_up -> put_on_shoes -> put_on_hat -> wake_stand`.
- Maximum allowed frame-to-frame jump at 60 Hz: `<= 25.0 mm` (`teleportCount === 0`).
- Bone reach overlay is rotation-only (`0.00 mm` bone stretch, 0 bone pipeline conflicts).

## 5. Architecture & Data Flow
`Bed sit-to-lie trigger -> startSleepSequence(bedside) -> update(dt) per 60 Hz frame -> switchOwnership(prop, in_hand_*) -> carryAlongArc -> placed_bedside`.

## 6. Diagnostics Contract
`getAccessoryDiagnostics()` returns `{ ownership, activeSequence, currentPhase, progress, maxFrameJumpMm, teleportCount, handOwnedTransitions, sequencePhasesCompleted, propWorldPositions }`.

## 7. Failure Modes & Guards
- Instantaneous index swap without `in_hand_*` state -> caught by `handOwnedTransitions` check.
- Handoff position mismatch -> caught by `maxFrameJumpMm > 25.0` and `teleportCount > 0`.

## 8. Negative Fault Scenarios
- Teleporting hat directly from Head to nightstand (> 400 mm in 1 frame) fails `teleportCount === 0`.

## 9. Integration with Bone Pipeline
Arm/torso reach overlay runs strictly inside the active single bone owner (`SitSolver` / `RoamRest`).

## 10. Executable Verification Script
```bash
node skills/object-manipulation/scripts/verify_prop_ownership.mjs
```

## 11. Pass Criteria
- All 4 sleep phases & all 4 wake phases complete in order.
- `handOwnedTransitions >= 6`, `maxFrameJumpMm <= 25.0`, `teleportCount === 0`.
