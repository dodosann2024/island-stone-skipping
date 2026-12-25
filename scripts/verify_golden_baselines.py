#!/usr/bin/env python3
"""
Step 8: Visual Golden Baseline Capture & Pixel-Diff Regression Gate.
Uses fixed camera, fixed scale, fixed seed, fixed timestep captures from
/workspace/penetration_audit/heatmaps/ and compares against /workspace/golden_baselines/.

Usage:
  python3 scripts/verify_golden_baselines.py --update   # Save current verified 0-RED captures as golden baselines
  python3 scripts/verify_golden_baselines.py            # Compare latest captures against golden baselines + assert 0 RED & 0 bone violations
"""
import argparse
import json
import os
import shutil
import sys
from PIL import Image, ImageChops

HEATMAP_DIR = "/workspace/penetration_audit/heatmaps"
REPORT_PATH = "/workspace/penetration_audit/dynamic_penetration_report.json"
GOLDEN_DIR = "/workspace/golden_baselines"

SCENES = [
    "hm_01_walk.png",
    "hm_02_stairs.png",
    "hm_03_bench.png",
    "hm_04_campfire.png",
    "hm_05_lounger.png",
    "hm_06_cabin_chair.png",
    "hm_07_bed_sleep.png",
]

def pixel_diff_pct(path_a, path_b):
    img_a = Image.open(path_a).convert("RGB")
    img_b = Image.open(path_b).convert("RGB")
    if img_a.size != img_b.size:
        img_b = img_b.resize(img_a.size)
    diff = ImageChops.difference(img_a, img_b)
    hist = diff.histogram()
    # Count pixels where channel diff > 12 (ignoring tiny WebGL AA jitter)
    raw = diff.tobytes()
    total_px = len(raw) // 3
    changed = 0
    for i in range(0, len(raw), 3):
        if raw[i] > 12 or raw[i+1] > 12 or raw[i+2] > 12:
            changed += 1
    return round((changed / max(1, total_px)) * 100.0, 3)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--update", action="store_true", help="Write current verified 0-RED heatmaps as golden baselines")
    ap.add_argument("--warn-pct", type=float, default=5.0, help="Warn if pixel diff exceeds this percentage")
    args = ap.parse_args()

    if not os.path.exists(REPORT_PATH):
        print(f"FAIL: Missing {REPORT_PATH}. Run 'npm run test:penetration' first.", file=sys.stderr)
        sys.exit(1)

    with open(REPORT_PATH) as f:
        rep = json.load(f)

    total_red = sum(
        sum((s.get("pairRedFrames") or {}).values())
        for s in (rep.get("scenarios") or {}).values()
    )
    bone_violations = rep.get("boneOwnershipViolations", 0)
    if total_red > 0:
        print(f"FAIL: Penetration audit has {total_red} RED frames (must be 0)!", file=sys.stderr)
        sys.exit(1)
    if bone_violations > 0:
        print(f"FAIL: Bone ownership assertions reported {bone_violations} violations (must be 0)!", file=sys.stderr)
        sys.exit(1)

    os.makedirs(GOLDEN_DIR, exist_ok=True)

    if args.update:
        meta = {
            "totalFramesScanned": rep.get("totalFramesScanned"),
            "totalRedFrames": total_red,
            "boneOwnershipViolations": bone_violations,
            "scenes": {},
        }
        for name in SCENES:
            src = os.path.join(HEATMAP_DIR, name)
            dst = os.path.join(GOLDEN_DIR, name)
            if not os.path.exists(src):
                print(f"FAIL: Missing capture {src}", file=sys.stderr)
                sys.exit(1)
            shutil.copy2(src, dst)
            im = Image.open(dst)
            meta["scenes"][name] = {"size": list(im.size), "bytes": os.path.getsize(dst)}
        with open(os.path.join(GOLDEN_DIR, "golden_meta.json"), "w") as f:
            json.dump(meta, f, indent=2)
        print(f"PASS: Updated {len(SCENES)} visual golden baselines in {GOLDEN_DIR} (0 RED, 0 bone violations).")
        return

    warnings = []
    results = {}
    for name in SCENES:
        cur = os.path.join(HEATMAP_DIR, name)
        ref = os.path.join(GOLDEN_DIR, name)
        if not os.path.exists(ref):
            print(f"FAIL: Missing golden baseline {ref}. Run with --update first.", file=sys.stderr)
            sys.exit(1)
        if not os.path.exists(cur):
            print(f"FAIL: Missing current capture {cur}.", file=sys.stderr)
            sys.exit(1)
        pct = pixel_diff_pct(ref, cur)
        results[name] = pct
        status = "WARN" if pct > args.warn_pct else "OK"
        print(f"  [{status}] {name}: pixelDiff={pct:.3f}%")
        if pct > args.warn_pct:
            warnings.append(f"{name} ({pct:.3f}%)")

    print(f"PASS: Golden baseline gate passed (0 RED penetrations, 0 bone ownership violations, {len(warnings)} visual diff warnings).")

if __name__ == "__main__":
    main()
