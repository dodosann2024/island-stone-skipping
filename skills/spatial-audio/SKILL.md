# Foot-Contact-Driven Spatial Audio Skill (`skills/spatial-audio/`)

## 1. Domain & Scope
Real foot-strike-driven procedural spatial audio for footsteps across 5 surface materials plus soft fabric/mattress rustle (`DEF-005`).

## 2. Core Engineering Principles
- Footsteps are triggered ONLY by real biomechanical heel-strike (IC) phase transitions in `locomotion.js` and tread touchdowns in `childStairWalker.js`.
- Blind distance/time timers (`stepTimer`) are permanently disabled and removed.

## 3. Target Files & Modules
- `src/audio.js` — `onFootStrike`, 5-material WebAudio procedural synthesizer, `playFabricRustle`, `getAudioDiagnostics`.
- `src/physics/locomotion.js` — Emits `onFootStrike` on L/R IC heel-strike transitions.
- `src/physics/childStairWalker.js` — Emits `onFootStrike` (`"stone_step"`) on stair tread touchdown.
- `src/roam.js` — Maps surface materials (`sand`, `pier_wood`, `stone_step`, `cabin_wood`, `cabin_rug`) and wires callbacks.

## 4. Physical & Acoustic Constraints
- 5 distinct surface material acoustics: `sand`, `pier_wood`, `stone_step`, `cabin_wood`, `cabin_rug`.
- Impact speed modulates acoustic gain and resonance.
- Soft fabric rustle triggers on bed and beach lounger settle.

## 5. Architecture & Data Flow
`locomotion IC heel-strike / stair tread touchdown -> onFootStrike({ side, surfaceMaterial, impactSpeed, worldPos }) -> GameAudio._synthesizeFootstep()`.

## 6. Diagnostics Contract
`getAudioDiagnostics()` returns `{ totalFootStrikes, strikesByMaterial, fabricRustles, lastStrikePhase, lastStrikeSource, lastStrikeMaterial, timerDrivenDisabled: true }`.

## 7. Failure Modes & Guards
- Re-introducing `stepTimer` in `src/roam.js` is immediately rejected by `verify_contact_audio.mjs`.

## 8. Negative Fault Scenarios
- Standing still for 10 seconds must emit 0 footsteps (no timer drift).

## 9. Spatial Ambience
Ocean waves, outdoor campfire crackle, and indoor hearth warmth attenuate smoothly with distance and cabin walls.

## 10. Executable Verification Script
```bash
node skills/spatial-audio/scripts/verify_contact_audio.mjs
```

## 11. Pass Criteria
- `timerDrivenDisabled === true` and zero `stepTimer` references in `src/roam.js`.
- All 5 surface materials receive real contact-driven foot strikes.
- Standing idle emits 0 foot strikes.
