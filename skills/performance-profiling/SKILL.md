# Performance Profiling & Controls Skill (`skills/performance-profiling/`)

## 1. Domain & Scope
Live Three.js render performance profiling (draw calls, triangle count, geometry/texture memory, SwiftShader software-render frame timing), desktop keyboard & mobile touch/joystick input verification, spatial audio attenuation checks (`DEF-017`), module consolidation checks (`DEF-013`/`DEF-014`), and L1 6/6 live biomechanical negative-fault harness verification (`DEF-023`).

## 2. Core Engineering Principles
- Always measure real `renderer.info.render` and `renderer.info.memory` on the live Vite dev server.
- Explicitly label headless Chromium frame times as **SwiftShader software rendering** (CPU rasterizer, not hardware GPU) and never extrapolate GPU fps from SwiftShader timings.
- Verify both desktop keyboard controls (`KeyW/A/S/D`) and mobile virtual joystick controls (`setJoystick` / pointer events) move the character without errors.
- Keep calibration harnesses out of production `src/` (`tools/calibration/`) and consolidate rest-contact support into `src/physics/restSupport.js`.

## 3. Target Files & Modules
- `src/main.js` — Render loop, `renderer.info`, indoor/outdoor lighting & exposure balance, `window.__GAME__`, `window.__physicsDebug`.
- `src/audio.js` — Spatial attenuation for ocean waves, campfire crackle, and indoor cabin acoustic muffling (`DEF-017`).
- `src/physics/jointHarness.js` — L1 6/6 live biomechanical negative-fault harness (`DEF-023`).
- `src/physics/restSupport.js` — Consolidated rest-contact support module (`DEF-013`).
- `tools/calibration/` — Relocated calibration harnesses (`s0AuditRunner.js`, `scaleLab.js`, `scaleShowcase.js`, `DEF-014`).

## 4. Performance & Control Budgets
- Outdoor draw calls: measured & reported truthfully (`renderer.info.render.calls`).
- Indoor cabin draw calls: measured & reported truthfully.
- Zero WebGL/console/page errors during outdoor, indoor, keyboard, joystick, and fault-harness runs.
- L1 6/6 live biomechanical negative-fault harness must detect 6/6 injected faults.

## 5. Architecture & Data Flow
`Vite dev server -> Playwright Headless Chrome (SwiftShader) -> window.__GAME__.getAuditRefs().renderer.info + window.__physicsDebug.runJointNegativeFaultTests() + keyboard/joystick input -> JSON telemetry`.

## 6. Diagnostics Contract
Script emits a JSON report containing `outdoor`, `indoor`, `controls`, `spatialAudio`, `jointFaults`, `architecture`, and `rendererBackend: "SwiftShader software rendering (headless Chromium)"`.

## 7. Failure Modes & Guards
- Mislabeling SwiftShader fps as GPU fps is prohibited.
- Any console error, page error, broken keyboard/joystick movement, or < 6/6 joint negative fault detection fails the gate.

## 8. Negative Fault Scenarios
- L1 6/6 live biomechanical negative-fault tests: knee hyperextension, foot flip, bone stretch, foot ground penetration, stance foot slip, abnormal pelvis drop.

## 9. Asset & Memory Hygiene
- Reports `geometries`, `textures`, and `public/models/straw_hat_boy_rigged.glb` size honestly (notes `DEF-018` uncompressed GLB & `DEF-021`/`DEF-022` legacy GLBs kept untouched).

## 10. Executable Verification Script
```bash
/workspace/.pwvenv/bin/python skills/performance-profiling/scripts/verify_stage9_browser.py
```

## 11. Pass Criteria
- Live `renderer.info` captured for both outdoor and indoor scenes with 0 console/page errors.
- Desktop keyboard (`KeyW`) and mobile virtual joystick both displace the character > 0.25 m.
- `runJointNegativeFaultTests()` detects 6/6 faults.
- Spatial audio confirms indoor cabin muffling (`indoorMuffled === true`) and outdoor spatial attenuation.
- `src/physics/restSupport.js` exists, `src/restContact.js` removed, and calibration harnesses reside in `tools/calibration/`.
