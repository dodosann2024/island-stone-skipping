# Environment & Tooling Inventory (Stage 1)

- **Audit Date**: 2026-12-25 (UTC+8)
- **Host OS**: Linux (persistent workspace `/workspace/island_s0`)
- **Rule**: Never claim to have used any tool not actually installed and verified below.

## 1. Installed & Verified Tools
| Tool / Runtime | Status | Exact Verified Version / Path |
|---|---|---|
| Node.js | **Installed** | `v24.24.0` |
| npm | **Installed** | `11.21.2` |
| Python 3 | **Installed** | `Python 3.13.5` |
| Pillow (`PIL`) | **Installed** | `13.0.0` |
| NumPy (`numpy`) | **Installed** | `2.5.5` |
| FFmpeg | **Installed** | `7.1.6-0+deb13u1` |
| FFprobe | **Installed** | `7.1.6-0+deb13u1` |
| Google Chrome | **Installed** | `Google Chrome 157.0.8103.78` (`/usr/bin/google-chrome`) |
| Playwright CLI | **Installed** | `Version 1.64.1` |
| Git | **Installed** | `git version 2.47.3` |

## 2. NOT Installed on This Machine (Honest Disclosure)
| Tool | Status | Impact & Approved Alternative |
|---|---|---|
| Blender (`blender`) | **NOT INSTALLED** | Do not claim Blender CLI execution. Use Three.js procedural geometry, GLB binary inspection/splitting in Node.js, or Tripo when new 3D meshes are needed. |
| OpenCV (`cv2`) | **NOT INSTALLED** | Use installed `PIL 13.0.0` + `numpy 2.5.5` + `ffmpeg/ffprobe 7.1.6` for automated frame/video visual QA (`skills/visual-quality-review/scripts/check_video_and_frames.py`). |

## 3. Repository `package.json` & Candidate Open-Source Physics Libraries
- **Current `package.json` dependencies**:
  - `three`: `^0.188.0` (MIT)
  - `vite`: `^8.4.4` (MIT)
- **Workspace `node_modules`**: Symlinked to `/workspace/island_splat/app/node_modules` (untracked; **never** staged or committed). Already contains `three`, `three-mesh-bvh`, and `vite`.
- **Verified Registry Availability & Licenses**:
  - `three-mesh-bvh`: `0.10.1` — **MIT** license, `2.65 MB` unpacked (`2,649,226` bytes). Already present in shared `node_modules` and proven on L1 branch (`222x` raycast speedup).
  - `@dimforge/rapier3d-compat`: `0.21.0` — **Apache-2.0** license, `15.04 MB` unpacked (`15,038,573` bytes, includes WASM). Available on npm if multi-body dynamic prop piling is ever required in later stages.
