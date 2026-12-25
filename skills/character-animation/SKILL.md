# Character Animation & Life-Sense Skill (`skills/character-animation/`)

## 1. Domain & Scope
Biomechanically grounded procedural character animation, anticipation/follow-through, weight shift, stair cadence, seated transitions, and restrained natural life-sense (breathing, blinking, gaze, posture micro-shifts).

## 2. Core Engineering Principles
- Every action (idle, walk, stair climb, bench/log/chair/lounger/bed sit & lie, hat/shoe removal, stone-skipping) has explicit entry, active, and exit phases — never raw linear interpolation between static poses.
- Life-sense (`src/physics/lifeSense.js`) adds subtle breathing, gaze interest, and resting micro-motion without overriding primary contact solvers or causing mechanical loops.
- All gait curves (`src/physics/gaitCurves.js`) must be C0/C1 periodic and NaN-free across `phase ∈ [0, 1]`.

## 3. Target Files & Modules
- `src/physics/gaitCurves.js` — Periodic bipedal gait trajectories & foot lift/pitch curves.
- `src/physics/locomotion.js` — Start/stop inertia, lean, stride cadence, and ground sole clamping.
- `src/physics/lifeSense.js` — Subtle breathing, gaze tracking, and sleeping breath cycles.
- `src/physics/sitStateMachine.js` — Multi-phase approach -> align -> climb -> settle -> rest -> stand -> walk transitions.

## 4. Constraints & Contracts
- Gait phase `0.0` and `1.0` must wrap smoothly (`|f(0) - f(1)| < 1e-4`).
- Life-sense breathing amplitude bounded `<= 0.04 rad` on spine so seated/lying contacts never drift.

## 5. Architecture & Data Flow
`StateMachine(phase) -> PrimarySolver(locomotion/sit/stair) -> LifeSense(additive bounded micro-motion) -> BonePipeline`.

## 6. Diagnostics Contract
`lifeSense.getDiagnostics()` and `sitStateMachine.getState()` expose active animation phase, transition progress, and breathing cycle.

## 7. Failure Modes & Guards
- Discontinuous gait curves cause foot popping -> guarded by `verify_character_animation.mjs`.
- Unbounded idle overlay during sleep/sit breaks furniture contact -> guarded by `bonePipeline.js`.

## 8. Negative Fault Scenarios
- Discontinuous jump in gait phase wrap or NaN output fails animation verification.

## 9. Legal & Technical References
- Richard Williams, *The Animator's Survival Kit* (timing, weight, anticipation, follow-through).
- Three.js `AnimationMixer` & Quaternion SLERP (MIT License).

## 10. Executable Verification Script
```bash
node skills/character-animation/scripts/verify_character_animation.mjs
```

## 11. Pass Criteria
- All gait curves finite & periodic across 100 samples.
- `lifeSense.js` and `sitStateMachine.js` export required lifecycle methods.
- Negative fault test rejects discontinuous phase wrap.
