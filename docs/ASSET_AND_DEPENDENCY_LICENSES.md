# Asset & Dependency License Register

| Package / Asset | Version / Source | License | Commercial Use Allowed | Status in `commercial-rebuild` | Notes |
|---|---|---|---|---|---|
| `three` | `^0.188.0` (npm) | **MIT** | Yes | Installed | Core WebGL/Three.js renderer & math |
| `vite` | `^8.4.4` (npm) | **MIT** | Yes | Installed | Dev server & production bundler |
| `three-mesh-bvh` | `0.10.1` (npm) | **MIT** | Yes | Approved for Stage 3/4 integration (already in shared `node_modules`) | 222× raycast speedup, ~45 KB min+gz |
| `@dimforge/rapier3d-compat` | `0.21.0` (npm) | **Apache-2.0** | Yes | Evaluated & held as optional escape hatch | 15.04 MB unpacked / ~2.1 MB WASM gz |
| `public/models/*.glb` (12 files) | Project-owned Tripo / custom exports | Project-owned | Yes (owner's assets) | In repo (originals preserved, never deleted) | `bench_s0.glb` flagged unused (`DEF-021`) |
| `PIL` / `numpy` / `ffmpeg` / `Playwright` | Dev/QA tooling only (not bundled) | HPND / BSD-3 / LGPL-GPL CLI / Apache-2.0 | Dev/QA tooling | Local verification only | Never shipped in browser bundle |
