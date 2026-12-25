# Coastal Island Environment Design Skill (`skills/environment-design/`)

## 1. Domain & Scope
Stylized cartoon-realistic coastal island layout, terrain-to-ocean shoreline transition, landmark placement, walkable navigation boundaries, and modular outdoor storytelling props (`src/islandModular.js`, `src/world.js`, `src/ocean.js`, `src/walkmap.js`).

## 2. Core Engineering Principles
- Preserve cohesive coastal watercolor-realism art direction: shallow turquoise water over sandy seabed blending into deep ocean, animated shoreline foam, warm timber structures, and non-repetitive palm/rock placement.
- Keep walkable corridors (beach, pier, stone staircase `1.35 m` wide with adult `0.95 m` + child `0.62 m` rails, cabin terrace) unobstructed by floating props or stray particles.
- Every outdoor landmark (cabin, pier, lighthouse, bench, lounger, campfire, stone steps) must be grounded cleanly on terrain height with zero floating gaps.

## 3. Target Files & Modules
- `src/islandModular.js` — Modular island assembly, landmark coordinates, and stone staircase placement.
- `src/world.js` — Sky dome, sandy seabed, koi, drifting petals, and sea-air dust motes (with quality tier scaling).
- `src/ocean.js` — Coastal wave displacement, depth-based absorption, and shoreline foam shader.
- `src/walkmap.js` — Walkable terrain height sampler & obstacle clearance map.

## 4. Constraints & Contracts
- Stone staircase corridor `|x| < 0.675 m` kept 100% clear of particles, rocks, and stray foliage.
- All outdoor interactive spots (`bench`, `campfire_log`, `lounger`, `pier`, `cabin_door`) have verified walkable clearance.

## 5. Architecture & Data Flow
`worldScaleConfig -> islandModular(landmarks) + ocean + world(ambientLife) -> walkmap -> navPlanner`.

## 6. Diagnostics Contract
`verify_environment_design.mjs` validates landmark definitions, stair corridor clearance guards, and ambient life quality hooks.

## 7. Failure Modes & Guards
- Stray petals or rocks clipping the stair corridor -> prevented by explicit corridor exclusion zone in `src/world.js`.
- Unbounded deep-water walk targets -> rejected by `navPlanner.js`.

## 8. Negative Fault Scenarios
- Landmark placed below ocean surface (`y < -0.5`) or overlapping stair corridor fails environment validation.

## 9. Legal & Technical References
- Three.js Custom GLSL ShaderMaterial & Procedural Terrain (MIT License).

## 10. Executable Verification Script
```bash
node skills/environment-design/scripts/verify_environment_design.mjs
```

## 11. Pass Criteria
- All core environment modules present with staircase corridor exclusion, shoreline foam, and quality scaling hooks.
- Negative fault test rejects submerged/overlapping landmark coordinates.
