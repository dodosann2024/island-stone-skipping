#!/usr/bin/env python3
"""Stage 10 standalone single-view acceptance capture.

Deterministic simulation stepping: requestAnimationFrame is queued and
performance.now is virtual, so each captured frame advances a fixed sim dt.
Normal speed: 1/30 s per output frame, encoded at 30 fps.
0.25x slow motion: 1/120 s per output frame, encoded at 30 fps.
No frame duplication. Fixed cameras (follow cam disabled).
"""
import argparse
import base64
import json
import os
import subprocess
import time
from playwright.sync_api import sync_playwright

INIT = r'''
(() => {
  const cbs = [];
  window.requestAnimationFrame = (cb) => { cbs.push(cb); return cbs.length; };
  let vt = 1000;
  performance.now = () => vt;
  window.__stepFrame = (ms) => {
    vt += ms;
    const q = cbs.splice(0, cbs.length);
    for (const cb of q) cb(vt);
    return q.length;
  };
})();
'''

HIDE = ".hud-top-left,.hud-top-right,#roam-ui,#floating-popups,#throw-banner,#fade-veil{display:none!important}"


def ffprobe(path):
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height,r_frame_rate,avg_frame_rate,nb_frames,duration",
        "-of", "json", path,
    ])
    return json.loads(out)["streams"][0]


def encode(frame_dir, out_mp4, fps=30):
    subprocess.check_call([
        "ffmpeg", "-y", "-framerate", str(fps), "-i", os.path.join(frame_dir, "f%05d.png"),
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", out_mp4,
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


class Capture:
    def __init__(self, page, cdp):
        self.page = page
        self.cdp = cdp

    def step(self, dt):
        self.page.evaluate("(dt) => window.__stepFrame(dt * 1000)", dt)

    def save(self, path):
        res = self.cdp.send("Page.captureScreenshot", {"format": "png"})
        with open(path, "wb") as f:
            f.write(base64.b64decode(res["data"]))

    def state(self):
        return self.page.evaluate("() => window.__GAME__.getState().roam")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:4195")
    ap.add_argument("--out", default="docs/acceptance_stage10")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    print("capture helper ready", args.out)

if __name__ == "__main__":
    main()
