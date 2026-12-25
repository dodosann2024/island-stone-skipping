# Performance Budget & Quality Tiers (`docs/PERFORMANCE_BUDGET.md`)

> **Stage 14A Deliverable (`DEF-018`, `DEF-019`, `DEF-021`, `DEF-022`)**  
> **Hardware GPU Disclosure**: All automated browser benchmarks in this repository run on headless Linux Chromium with **SwiftShader software WebGL**. Real hardware GPU frame rates on physical desktops, laptops, and mobile devices are marked **`待真机 GPU 验证`** and are never fabricated.

## 1. Asset Footprint Optimization (Before vs After Stage 14A)

| Asset / Bundle | Before Stage 14A | After Stage 14A | Delta | Notes |
|---|---:|---:|---:|---|
| `public/models/straw_hat_boy_rigged.glb` | 10.01 MiB (10.50 MB) | **3.18 MiB (3.34 MB)** | **-68.2%** | 4096² → 2048² 4:4:4 BaseColor JPEG + 1024² lossless PNG Normal + 1024² RM; 100% byte-identical geometry, UVs & 18-bone skinning |
| Uncompressed Hero GPU VRAM (est.) | ~201 MB | **~24 MB** | **-88.1%** | 3×4096² RGBA → 1×2048² + 2×1024² RGBA |
| Dead GLBs removed (`bench_s0.glb`, `lounge_chair.glb`) | 1.94 MB | **0 MB** | **-100%** | `DEF-021` & `DEF-022` resolved; 10 canonical GLBs locked in `CANONICAL_GLB_ASSETS` |
| Total `public/models/` directory | 26.0 MB | **17.25 MB** | **-33.7%** | Zero unreferenced assets |

## 2. Quality Tiers (`src/qualityConfig.js`)

Selectable via URL query parameter (`?quality=high|medium|low`, default `high`) or runtime API `window.__GAME__.setQualityTier(tier)`.

| Parameter | High (Default) | Medium | Low |
|---|---|---|---|
| DPR Cap | `2.0` | `1.5` | `1.0` |
| Sun Shadow Map | `2048 × 2048` | `1024 × 1024` | `512 × 512` |
| Cabin Window Shadow Map | `1024 × 1024` | `512 × 512` | `256 × 256` |
| Hearth Point Shadow | Enabled (`512²`) | Enabled (`256²`) | Disabled |
| Watercolor Post-Pass + Depth Pre-Pass | Enabled | Enabled | Disabled (1 direct pass) |
| Water Refraction Extra Pass | Enabled | Enabled | Disabled |
| Ambient Particle Scale | `100%` | `60%` | `25%` |
| XPBD Substeps | `4` | `3` | `2` |

## 3. Measured Render & Memory Telemetry (1920×1080 Headless Chromium SwiftShader)

Measured by `scripts/verify_stage14a.py` (`/workspace/stage14a_acceptance/stage14a_report.json`):

| Scene / Tier | Single-Pass Draw Calls | Full-Frame Draw Calls | Full-Frame Triangles | JS Heap (MB) | Real Hardware GPU FPS |
|---|---:|---:|---:|---:|---|
| Outdoor — **High** | 232 | 696 | 2,687,216 | 52.52 MB | `待真机 GPU 验证` (Target: 60 fps @ 1080p) |
| Outdoor — **Medium** | 222 | 666 | 2,687,906 | 52.44 MB | `待真机 GPU 验证` (Target: 60 fps @ 1080p) |
| Outdoor — **Low** | 205 | **407 (-41.5%)** | **1,769,764 (-34.1%)** | 53.28 MB | `待真机 GPU 验证` (Target: 30–60 fps @ 720p/1080p) |
| Indoor — **High** | 241 | 720 | 2,688,764 | — | `待真机 GPU 验证` (Target: 60 fps @ 1080p) |
| Indoor — **Low** | 208 | **411 (-42.9%)** | **1,770,272 (-34.2%)** | — | `待真机 GPU 验证` (Target: 30–60 fps @ 720p/1080p) |

## 4. Target Device Budgets

| Tier | Target Hardware Class | Test Resolution | JS Heap Budget | Real Hardware GPU Validation |
|---|---|---|---|---|
| **High** | Desktop discrete GPU / Apple Silicon M-series | 1920×1080 (DPR ≤ 2.0) | ≤ 180 MB (measured: 52.5 MB) | `待真机 GPU 验证` |
| **Medium** | Integrated laptop GPU (Intel Iris Xe / AMD Radeon iGPU) | 1920×1080 (DPR ≤ 1.5) | ≤ 160 MB (measured: 52.4 MB) | `待真机 GPU 验证` |
| **Low** | Thin-and-light laptop / mobile WebGL | 1280×720 or 1920×1080 (DPR 1.0) | ≤ 140 MB (measured: 53.3 MB) | `待真机 GPU 验证` |

## 5. Verification Command
```bash
npm run test:stage14a
```
