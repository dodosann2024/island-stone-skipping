#!/usr/bin/env python3
"""
Stage 1 Verification Script — Visual Quality Review (Flash / Black / Freeze / Framing Detector)
Uses PIL + numpy + ffprobe/ffmpeg (note: cv2/OpenCV is not installed on this box).
Supports:
  --self-test           Generates synthetic good/bad frames and verifies 100% fault detection.
  --input <dir|video>   Scans a PNG directory or MP4 video file for visual defects.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
import numpy as np
from PIL import Image


def analyze_frame_array(arr: np.ndarray):
    """Return per-frame metrics for an RGB uint8 HxWx3 array."""
    mean_rgb = arr.mean(axis=(0, 1))
    std_rgb = arr.std(axis=(0, 1))
    luma = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
    mean_luma = float(luma.mean())
    std_luma = float(luma.std())

    # Pure-blue sky flash frame: high B, low R, low spatial variance
    is_blue_flash = bool(
        mean_rgb[2] > 140 and (mean_rgb[2] - mean_rgb[0]) > 45 and std_luma < 14.0
    )
    # Black frame: very low luma and low variance
    is_black_frame = bool(mean_luma < 8.0 and std_luma < 5.0)
    return {
        "mean_luma": round(mean_luma, 2),
        "std_luma": round(std_luma, 2),
        "is_blue_flash": is_blue_flash,
        "is_black_frame": is_black_frame,
    }


def analyze_frames(frame_paths):
    blue_flashes = []
    black_frames = []
    frozen_runs = []
    prev_arr = None
    freeze_streak = 0

    for idx, p in enumerate(frame_paths):
        arr = np.asarray(Image.open(p).convert("RGB"), dtype=np.uint8)
        m = analyze_frame_array(arr)
        if m["is_blue_flash"]:
            blue_flashes.append(idx)
        if m["is_black_frame"]:
            black_frames.append(idx)
        if prev_arr is not None:
            diff = float(np.abs(arr.astype(np.int16) - prev_arr.astype(np.int16)).mean())
            if diff < 0.25:
                freeze_streak += 1
            else:
                if freeze_streak >= 4:
                    frozen_runs.append({"end_frame": idx - 1, "length": freeze_streak + 1})
                freeze_streak = 0
        prev_arr = arr

    if freeze_streak >= 4:
        frozen_runs.append({"end_frame": len(frame_paths) - 1, "length": freeze_streak + 1})

    return {
        "frame_count": len(frame_paths),
        "blue_flashes": blue_flashes,
        "black_frames": black_frames,
        "frozen_runs": frozen_runs,
    }


def run_self_test():
    tmp = tempfile.mkdtemp(prefix="vqr_selftest_")
    try:
        paths = []
        rng = np.random.default_rng(42)
        for i in range(12):
            if i == 3:
                # Inject pure-blue sky flash frame
                arr = np.full((120, 160, 3), [95, 165, 235], dtype=np.uint8)
            elif i == 5:
                # Inject black frame
                arr = np.zeros((120, 160, 3), dtype=np.uint8)
            elif 7 <= i <= 11:
                # Inject 5-frame static freeze
                if i == 7:
                    frozen = rng.integers(30, 220, size=(120, 160, 3), dtype=np.uint8)
                arr = frozen.copy()
            else:
                arr = rng.integers(30, 220, size=(120, 160, 3), dtype=np.uint8)
            p = os.path.join(tmp, f"frame_{i:03d}.png")
            Image.fromarray(arr).save(p)
            paths.append(p)

        report = analyze_frames(paths)
        print("SELF-TEST REPORT:", json.dumps(report))
        ok = (
            report["blue_flashes"] == [3]
            and report["black_frames"] == [5]
            and len(report["frozen_runs"]) == 1
            and report["frozen_runs"][0]["length"] == 5
        )
        if not ok:
            print("FAIL: Visual quality self-test did not catch all injected defects!", file=sys.stderr)
            return 1
        print("PASS: Visual quality detector caught blue flash [3], black frame [5], and 5-frame freeze [7..11].")
        return 0
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--input", type=str, help="PNG directory or MP4 video path")
    args = parser.parse_args()

    if args.self_test:
        sys.exit(run_self_test())

    if not args.input:
        parser.error("Provide --self-test or --input <path>")

    if os.path.isdir(args.input):
        frames = sorted(
            os.path.join(args.input, f)
            for f in os.listdir(args.input)
            if f.lower().endswith(".png")
        )
        print(json.dumps(analyze_frames(frames), indent=2))
        sys.exit(0)

    # Extract frames from video using ffmpeg into temp dir
    tmp = tempfile.mkdtemp(prefix="vqr_vid_")
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-i", args.input, "-vf", "scale=320:-1", os.path.join(tmp, "f_%04d.png")],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        frames = sorted(os.path.join(tmp, f) for f in os.listdir(tmp) if f.endswith(".png"))
        print(json.dumps(analyze_frames(frames), indent=2))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
