#!/usr/bin/env python3
"""
V4.0 Stage 14B-1: 1080p Normal (30fps) + 0.25x Slow-Motion Single-View Acceptance Videos
Records 9 clean 1920x1080 H.264 MP4s (no HUD, no occlusion, real rendered frames,
ZERO frame-duplication faking: normal uses dt=33.333ms @ 30fps, 0.25x slowmo uses dt=8.333ms @ 30fps):
  1. walk_side_normal_1080p.mp4 + walk_side_slowmo_025x_1080p.mp4
  2. stairs_45deg_normal_1080p.mp4 + stairs_45deg_slowmo_025x_1080p.mp4
  3. lounger_45deg_normal_1080p.mp4 + lounger_45deg_slowmo_025x_1080p.mp4
  4. bed_props_closeup_normal_1080p.mp4 + bed_props_closeup_slowmo_025x_1080p.mp4
  5. continuous_life_scene_1080p.mp4 (1 full continuous loop of entire island life-scene)
Verifies every video with ffprobe and extracts representative keyframes into
/workspace/stage14b_acceptance/keyframes/ for mandatory visual inspection.
"""
import base64
import concurrent.futures
import json
import math
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4203
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = "/workspace/stage14b_acceptance"
VID_DIR = os.path.join(OUT_DIR, "videos")
KF_DIR = os.path.join(OUT_DIR, "keyframes")
REPORT_PATH = os.path.join(OUT_DIR, "videos_report.json")

INIT_VIRTUAL_CLOCK = r"""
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
"""

HIDE_HUD_CSS = ".hud-top-left,.hud-top-right,#roam-ui,#floating-popups,#throw-banner,#fade-veil,.cam-pill,#physics-contact-hud{display:none!important}"


def wait_for_server(url, timeout=25.0):
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with opener.open(url, timeout=1.0) as resp:
                if resp.status == 200:
                    return True
        except Exception:
            time.sleep(0.25)
    return False


def step_no_render(page, n, dt_ms=33.333):
    page.evaluate("""([n, dt]) => {
        const { renderer } = window.__GAME__.getAuditRefs();
        const origR = renderer.render.bind(renderer);
        const origC = renderer.copyFramebufferToTexture.bind(renderer);
        renderer.render = () => {};
        renderer.copyFramebufferToTexture = () => {};
        try {
            for (let i = 0; i < n; i++) window.__stepFrame(dt);
        } finally {
            renderer.render = origR;
            renderer.copyFramebufferToTexture = origC;
        }
    }""", [n, dt_ms])


def set_fixed_cam(page, pos, target):
    page.evaluate("""([p, t]) => {
        const { camera, controls } = window.__GAME__.getAuditRefs();
        window.__GAME__.roamFollowCam(false);
        camera.position.set(p[0], p[1], p[2]);
        controls.target.set(t[0], t[1], t[2]);
        camera.lookAt(t[0], t[1], t[2]);
        controls.update();
    }""", [pos, target])


class PipeEncoder:
    def __init__(self, out_mp4, fps=30):
        self.out_mp4 = out_mp4
        self.frames = 0
        self.proc = subprocess.Popen(
            [
                "ffmpeg", "-y",
                "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(fps), "-i", "-",
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18",
                "-preset", "fast", "-movflags", "+faststart",
                out_mp4,
            ],
            stdin=subprocess.PIPE,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    def push_frame(self, page, cdp, dt_ms):
        page.evaluate("(dt) => window.__stepFrame(dt)", dt_ms)
        res = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 92})
        self.proc.stdin.write(base64.b64decode(res["data"]))
        self.frames += 1
        if self.frames % 30 == 0:
            print(f"  [progress] {os.path.basename(self.out_mp4)}: {self.frames} frames", flush=True)

    def close(self):
        self.proc.stdin.close()
        rc = self.proc.wait()
        if rc != 0:
            raise RuntimeError(f"ffmpeg failed with exit code {rc} for {self.out_mp4}")


def open_ready_page(p):
    browser = p.chromium.launch(
        executable_path="/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None,
        headless=True,
        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-sandbox"],
    )
    ctx = browser.new_context(viewport={"width": 1920, "height": 1080})
    ctx.add_init_script(INIT_VIRTUAL_CLOCK)
    page = ctx.new_page()
    cdp = ctx.new_cdp_session(page)
    page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
    for _ in range(450):
        try:
            if page.evaluate("() => { window.__stepFrame(33.333); return Boolean(window.__GAME__?.isReady?.()); }"):
                break
        except Exception:
            time.sleep(0.1)
            continue
        time.sleep(0.03)
    page.add_style_tag(content=HIDE_HUD_CSS)
    page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(false); }")
    step_no_render(page, 4, 33.333)
    return browser, page, cdp


def ffprobe_mp4(path):
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=codec_name,width,height,r_frame_rate,avg_frame_rate,nb_frames,duration",
        "-of", "json", path,
    ])
    st = json.loads(out)["streams"][0]
    st["sizeMB"] = round(os.path.getsize(path) / (1024 * 1024), 2)
    return st


def extract_keyframe(mp4_path, frac, out_png):
    info = ffprobe_mp4(mp4_path)
    dur = float(info.get("duration", 1.0))
    ts = max(0.05, min(dur - 0.05, dur * frac))
    subprocess.check_call([
        "ffmpeg", "-y", "-ss", f"{ts:.3f}", "-i", mp4_path,
        "-frames:v", "1", "-q:v", "2", out_png,
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return out_png


def record_single_clip(clip_id):
    t0 = time.time()
    out_mp4 = os.path.join(VID_DIR, f"{clip_id}.mp4")
    with sync_playwright() as p:
        browser, page, cdp = open_ready_page(p)
        try:
            enc = PipeEncoder(out_mp4, fps=30)

            if clip_id == "walk_side_normal_1080p":
                page.evaluate("() => { window.__GAME__.roamTeleport(-2.6, 7.8, Math.PI * 0.5); window.__GAME__.roamWalkTo(1.8, 7.8); }")
                set_fixed_cam(page, [-0.5, 1.05, 10.65], [-0.5, 0.78, 7.8])
                step_no_render(page, 6, 33.333)
                for _ in range(105):
                    enc.push_frame(page, cdp, 33.333)

            elif clip_id == "walk_side_slowmo_025x_1080p":
                page.evaluate("() => { window.__GAME__.roamTeleport(-2.6, 7.8, Math.PI * 0.5); window.__GAME__.roamWalkTo(1.8, 7.8); }")
                set_fixed_cam(page, [-0.5, 1.05, 10.65], [-0.5, 0.78, 7.8])
                step_no_render(page, 28, 33.333)
                for _ in range(150):
                    enc.push_frame(page, cdp, 8.333)

            elif clip_id == "stairs_45deg_normal_1080p":
                page.evaluate("() => { window.__GAME__.roamTeleport(0.0, 0.85, Math.PI); window.__GAME__.roamWalkTo(0.0, -4.35); }")
                set_fixed_cam(page, [-3.15, 2.55, 1.15], [0.0, 1.35, -1.75])
                step_no_render(page, 4, 33.333)
                for _ in range(135):
                    enc.push_frame(page, cdp, 33.333)

            elif clip_id == "stairs_45deg_slowmo_025x_1080p":
                page.evaluate("() => { window.__GAME__.roamTeleport(0.0, 0.85, Math.PI); window.__GAME__.roamWalkTo(0.0, -4.35); }")
                set_fixed_cam(page, [-3.15, 2.55, 1.15], [0.0, 1.35, -1.75])
                step_no_render(page, 34, 33.333)
                for _ in range(150):
                    enc.push_frame(page, cdp, 8.333)

            elif clip_id == "lounger_45deg_normal_1080p":
                page.evaluate("""() => {
                    const f = window.__GAME__.getAuditRefs().modularIsland.loungeChair;
                    const yaw = f.rotation.y - 0.0637;
                    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
                    const fx = Math.sin(yaw), fz = Math.cos(yaw);
                    window.__GAME__.roamTeleport(f.position.x + rx * 0.84 + fx * 0.38, f.position.z + rz * 0.84 + fz * 0.38, yaw);
                    window.__physicsDebug.getRoam().debugInteract('lounge', { keepPos: true });
                }""")
                set_fixed_cam(page, [7.65, 1.45, 8.95], [5.40, 0.62, 6.90])
                for i in range(210):
                    if i == 125:
                        page.evaluate("() => window.__GAME__.roamStand()")
                    enc.push_frame(page, cdp, 33.333)

            elif clip_id == "lounger_45deg_slowmo_025x_1080p":
                page.evaluate("""() => {
                    const f = window.__GAME__.getAuditRefs().modularIsland.loungeChair;
                    const yaw = f.rotation.y - 0.0637;
                    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
                    const fx = Math.sin(yaw), fz = Math.cos(yaw);
                    window.__GAME__.roamTeleport(f.position.x + rx * 0.84 + fx * 0.38, f.position.z + rz * 0.84 + fz * 0.38, yaw);
                    window.__physicsDebug.getRoam().debugInteract('lounge', { keepPos: true });
                }""")
                set_fixed_cam(page, [7.65, 1.45, 8.95], [5.40, 0.62, 6.90])
                step_no_render(page, 18, 33.333)
                for _ in range(180):
                    enc.push_frame(page, cdp, 8.333)

            elif clip_id == "bed_props_closeup_normal_1080p":
                page.evaluate("""() => {
                    window.__physicsDebug.getRoam().enterCabin();
                    window.__physicsDebug.getRoam().resetAccessoryDiagnostics();
                }""")
                step_no_render(page, 6, 33.333)
                page.evaluate("""() => {
                    const b = window.__GAME__.getAuditRefs().cabinInterior.spots.bedSit;
                    window.__GAME__.roamTeleport(b.x + 0.35, b.z + 0.10, -Math.PI * 0.5);
                    window.__physicsDebug.getRoam().debugInteract('bed', { keepPos: true });
                }""")
                set_fixed_cam(page, [0.35, 49.55, 0.95], [-1.65, 48.62, -0.80])
                # Record full removal -> climb -> sleep
                for _ in range(320):
                    enc.push_frame(page, cdp, 33.333)
                    if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'sleeping'"):
                        for _ in range(18):
                            enc.push_frame(page, cdp, 33.333)
                        break
                # Record full wake -> wear shoes & hat -> step off bed
                page.evaluate("() => window.__GAME__.roamStand()")
                for _ in range(320):
                    enc.push_frame(page, cdp, 33.333)
                    if page.evaluate("() => window.__GAME__.getState().roam.pose === 'cabin'"):
                        for _ in range(12):
                            enc.push_frame(page, cdp, 33.333)
                        break

            elif clip_id == "bed_props_closeup_slowmo_025x_1080p":
                page.evaluate("""() => {
                    window.__physicsDebug.getRoam().enterCabin();
                    window.__physicsDebug.getRoam().resetAccessoryDiagnostics();
                }""")
                step_no_render(page, 6, 33.333)
                page.evaluate("""() => {
                    const b = window.__GAME__.getAuditRefs().cabinInterior.spots.bedSit;
                    window.__GAME__.roamTeleport(b.x + 0.35, b.z + 0.10, -Math.PI * 0.5);
                    window.__physicsDebug.getRoam().debugInteract('bed', { keepPos: true });
                }""")
                set_fixed_cam(page, [0.35, 49.55, 0.95], [-1.65, 48.62, -0.80])
                step_no_render(page, 38, 33.333)
                for _ in range(180):
                    enc.push_frame(page, cdp, 8.333)

            elif clip_id == "continuous_life_scene_1080p":
                # 1 full continuous loop of the ENTIRE island life-scene (ZERO debug teleports!)
                page.evaluate("""() => {
                    window.__GAME__.setPreset('hero', true);
                    window.__GAME__.roamFollowCam(true);
                    window.__physicsDebug.getRoam().resetAccessoryDiagnostics();
                }""")

                def rec_adv(n):
                    for _ in range(n):
                        enc.push_frame(page, cdp, 33.333)

                def rec_walk(tx, tz, max_ticks=500, tol=0.45):
                    page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [tx, tz])
                    for _ in range(max_ticks):
                        enc.push_frame(page, cdp, 33.333)
                        pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                        if math.hypot(pos[0] - tx, pos[2] - tz) <= tol:
                            return

                def rec_stand(max_t=150):
                    page.evaluate("() => window.__GAME__.roamStand()")
                    for _ in range(max_t):
                        enc.push_frame(page, cdp, 33.333)
                        if page.evaluate("() => window.__GAME__.getState().roam.pose") in ("stand", "cabin"):
                            rec_adv(4)
                            return

                # 1. Beach walk -> 2. Dock stone skipping
                rec_walk(0.0, 9.2, 240)
                rec_walk(0.0, 14.8, 240)
                page.evaluate("() => { window.__GAME__.setPreset('aim', true); window.__GAME__.triggerSweetThrow(0.14, 0.78); }")
                rec_adv(105)
                page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(true); }")
                # 3. Bench
                rec_walk(2.64, 8.26, 360)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bench', { keepPos: true })")
                rec_adv(90)
                rec_stand()
                # 4. Campfire
                rec_walk(-5.60, 6.45, 450)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('campfire', { keepPos: true })")
                rec_adv(90)
                rec_stand()
                # 5. Lounger
                lounge_app = page.evaluate("""() => {
                    const f = window.__GAME__.getAuditRefs().modularIsland.loungeChair;
                    const yaw = f.rotation.y - 0.0637;
                    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
                    const fx = Math.sin(yaw), fz = Math.cos(yaw);
                    return [f.position.x + rx * 0.84 + fx * 0.38, f.position.z + rz * 0.84 + fz * 0.38];
                }""")
                rec_walk(lounge_app[0], lounge_app[1], 480)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge', { keepPos: true })")
                rec_adv(115)
                rec_stand()
                # 6. Climb stairs -> cabin porch
                rec_walk(0.0, 0.85, 380)
                rec_walk(0.0, -4.35, 340)
                rec_walk(4.95, 3.45, 540)
                # 7. Enter cabin -> desk chair
                page.evaluate("() => window.__physicsDebug.getRoam().enterCabin()")
                rec_adv(16)
                chair_xy = page.evaluate("() => { const c = window.__GAME__.getAuditRefs().cabinInterior.spots.chair; return [c.x - 0.54, c.z + 0.10]; }")
                rec_walk(chair_xy[0], chair_xy[1], 240, tol=0.35)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('chair', { keepPos: true })")
                rec_adv(90)
                rec_stand()
                # 8. Bed sleep -> wake
                bed_xy = page.evaluate("() => { const b = window.__GAME__.getAuditRefs().cabinInterior.spots.bedSit; return [b.x + 0.35, b.z + 0.10]; }")
                rec_walk(bed_xy[0], bed_xy[1], 280, tol=0.45)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed', { keepPos: true })")
                for _ in range(340):
                    enc.push_frame(page, cdp, 33.333)
                    if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'sleeping'"):
                        rec_adv(12)
                        break
                page.evaluate("() => window.__GAME__.roamStand()")
                for _ in range(340):
                    enc.push_frame(page, cdp, 33.333)
                    if page.evaluate("() => window.__GAME__.getState().roam.pose === 'cabin'"):
                        rec_adv(8)
                        break
                # 9. Walk to door -> exit cabin -> descend stairs -> beach
                door_xy = page.evaluate("() => { const d = window.__GAME__.getAuditRefs().cabinInterior.spots.door; return [d.x, d.z - 0.12]; }")
                rec_walk(door_xy[0], door_xy[1], 260, tol=0.45)
                page.evaluate("() => window.__physicsDebug.getRoam().exitCabin()")
                rec_adv(16)
                rec_walk(0.0, -4.2, 540)
                rec_walk(0.0, 0.85, 340)
                rec_walk(0.0, 7.2, 340)

            enc.close()
            probe = ffprobe_mp4(out_mp4)
            kf_path = extract_keyframe(out_mp4, 0.45, os.path.join(KF_DIR, f"{clip_id}_kf.png"))
            wall = round(time.time() - t0, 1)
            print(
                f"[VIDEO] {clip_id}.mp4 | {probe['width']}x{probe['height']} | "
                f"frames={probe['nb_frames']} | dur={float(probe['duration']):.2f}s | "
                f"size={probe['sizeMB']}MB | wall={wall}s",
                flush=True,
            )
            return {
                "clip": clip_id,
                "path": out_mp4,
                "keyframe": kf_path,
                "ffprobe": probe,
                "wallSec": wall,
                "ok": int(probe["width"]) == 1920 and int(probe["height"]) == 1080 and int(probe["nb_frames"]) > 0,
            }
        finally:
            browser.close()


def main():
    os.makedirs(VID_DIR, exist_ok=True)
    os.makedirs(KF_DIR, exist_ok=True)
    t_all0 = time.time()
    vite = subprocess.Popen(
        ["./node_modules/.bin/vite", "--host", "127.0.0.1", "--port", str(PORT), "--strictPort", "--bypass-lock"],
        cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    if not wait_for_server(BASE_URL):
        vite.terminate()
        raise RuntimeError("Vite server failed to start")

    # Schedule longest clip first so ThreadPoolExecutor overlaps it with all 8 shorter clips
    clips = [
        "continuous_life_scene_1080p",
        "bed_props_closeup_normal_1080p",
        "bed_props_closeup_slowmo_025x_1080p",
        "lounger_45deg_normal_1080p",
        "lounger_45deg_slowmo_025x_1080p",
        "stairs_45deg_normal_1080p",
        "stairs_45deg_slowmo_025x_1080p",
        "walk_side_normal_1080p",
        "walk_side_slowmo_025x_1080p",
    ]
    if len(sys.argv) > 1:
        clips = sys.argv[1:]

    results = []
    try:
        with concurrent.futures.ProcessPoolExecutor(max_workers=1) as ex:
            futs = [ex.submit(record_single_clip, c) for c in clips]
            for fut in concurrent.futures.as_completed(futs):
                results.append(fut.result())
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()

    results.sort(key=lambda r: r["clip"])
    report = {
        "suite": "stage14b_videos_1080p",
        "totalClips": len(results),
        "passedClips": sum(1 for r in results if r["ok"]),
        "wallSec": round(time.time() - t_all0, 1),
        "passed": all(r["ok"] for r in results) and len(results) == len(clips),
        "videos": results,
    }
    with open(REPORT_PATH, "w") as f:
        json.dump(report, f, indent=2)

    print(
        f"=== STAGE 14B VIDEOS: {'PASS' if report['passed'] else 'FAIL'} "
        f"({report['passedClips']}/{report['totalClips']} clips, wall={report['wallSec']}s) ===",
        flush=True,
    )
    if not report["passed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
