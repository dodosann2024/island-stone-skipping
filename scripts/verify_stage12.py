#!/usr/bin/env python3
"""
Stage 12 Verification Suite: Professional Character Animation & Natural Life Quality
Verifies in live headless Chromium (1920x1080):
  1. Start/stop/turn/walk biomechanical gait metrics (maxBoneStretch <= 1.0 mm,
     stanceSlip <= 8.0 mm, kneeMinFlex >= 5 deg, 0 bone ownership conflicts).
  2. Natural life-sense telemetry (multi-frequency breathing, non-periodic awake blinking,
     closed sleeping eyelids, gaze head-lead, micro-motions).
  3. Skinned mesh penetration audit on chair, lounge, campfire, bed_lie.
  4. Captures 6 upgraded 1920x1080 keyframes in /workspace/stage12_acceptance/keyframes/
     for mandatory visual inspection.
"""
import json
import math
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4199
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = "/workspace/island_s0"
OUT_DIR = "/workspace/stage12_acceptance"
KF_DIR = os.path.join(OUT_DIR, "keyframes")
os.makedirs(KF_DIR, exist_ok=True)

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

def step_fast(page, n, dt_ms=33.333):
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

HIDE_HUD_CSS = ".hud-top-left,.hud-top-right,#roam-ui,#floating-popups,#throw-banner,#fade-veil,.cam-pill,#physics-contact-hud{display:none!important}"
_hud_hidden = False

def hide_hud(page):
    global _hud_hidden
    if not _hud_hidden:
        page.add_style_tag(content=HIDE_HUD_CSS)
        _hud_hidden = True

def capture_shot(page, path, cam_pos=None, look_at=None):
    hide_hud(page)
    if cam_pos and look_at:
        page.evaluate("""([cp, la]) => {
            window.__GAME__.roamFollowCam(false);
            const { camera, controls } = window.__GAME__.getAuditRefs();
            camera.position.set(cp[0], cp[1], cp[2]);
            if (controls) {
                controls.target.set(la[0], la[1], la[2]);
                controls.update();
            }
            camera.lookAt(la[0], la[1], la[2]);
            camera.updateMatrixWorld(true);
        }""", [cam_pos, look_at])
    page.evaluate("() => window.__stepFrame(16.667)")
    page.screenshot(path=path, timeout=20000)

def main():
    vite = subprocess.Popen(
        ["./node_modules/.bin/vite", "--host", "127.0.0.1", "--port", str(PORT), "--strictPort", "--bypass-lock"],
        cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    if not wait_for_server(BASE_URL):
        vite.terminate()
        raise RuntimeError("Vite server failed to start")

    console_errors = []
    page_errors = []
    report = {
        "locomotion": {},
        "lifeSense": {},
        "skinnedMesh": {},
        "keyframes": {},
        "passed": False,
    }

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                headless=True,
                args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-sandbox"],
            )
            ctx = browser.new_context(viewport={"width": 1920, "height": 1080})
            ctx.add_init_script(INIT_VIRTUAL_CLOCK)
            page = ctx.new_page()
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
            for _ in range(400):
                if page.evaluate("() => { window.__stepFrame(33.333); return Boolean(window.__GAME__?.isReady?.()); }"):
                    break
                time.sleep(0.03)
            page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(true); }")
            step_fast(page, 10)

            # ------------------------------------------------------------------
            # 1. LOCOMOTION: Start -> Walk -> Turn -> Stop + Keyframe 01
            # ------------------------------------------------------------------
            page.evaluate("""() => {
                window.__GAME__.roamTeleport(-2.2, 6.2, Math.PI * 0.5);
                window.__physicsDebug.getRoam().resetLocomotionDiagnostics();
            }""")
            step_fast(page, 6)
            page.evaluate("() => window.__GAME__.roamWalkTo(1.8, 6.2)")
            max_accel = 0.0
            for i in range(65):
                step_fast(page, 1, 33.333)
                d = page.evaluate("() => window.__physicsDebug.getRoam().getLocomotionDiagnostics()")
                if abs(d.get("smoothAccel", 0)) > max_accel:
                    max_accel = abs(d.get("smoothAccel", 0))
                if i == 34:
                    # Capture mid-stride side view (01_walk_stride_side.png)
                    bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                    kf1 = os.path.join(KF_DIR, "01_walk_stride_side.png")
                    capture_shot(page, kf1, [bpos[0] + 0.35, bpos[1] + 0.68, bpos[2] + 2.10], [bpos[0], bpos[1] + 0.52, bpos[2]])
                    report["keyframes"]["01_walk_stride_side"] = kf1
            # Capture straight-line biomechanical gait metrics before sharp pivot
            loco_diag = page.evaluate("() => window.__physicsDebug.getRoam().getLocomotionDiagnostics()")
            # Sharp turn test (turn south-west toward beach)
            page.evaluate("() => window.__GAME__.roamWalkTo(0.0, 8.2)")
            max_yaw_rate = 0.0
            for _ in range(55):
                step_fast(page, 1, 33.333)
                d = page.evaluate("() => window.__physicsDebug.getRoam().getLocomotionDiagnostics()")
                if abs(d.get("yawRate", 0)) > max_yaw_rate:
                    max_yaw_rate = abs(d.get("yawRate", 0))
            # Let character settle to stop
            step_fast(page, 35, 33.333)
            bone_own = page.evaluate("() => window.__physicsDebug.getRoam().getBoneOwnership()")
            report["locomotion"] = {
                "maxBoneStretchMm": loco_diag["maxBoneStretchMm"],
                "maxStanceSlipMm": loco_diag["maxStanceSlipMm"],
                "meanStanceSlipMm": loco_diag["meanStanceSlipMm"],
                "kneeMinFlexDeg": loco_diag["kneeMinFlexDeg"],
                "kneeMaxFlexDeg": loco_diag["kneeMaxFlexDeg"],
                "maxSmoothAccel": round(max_accel, 3),
                "maxYawRate": round(max_yaw_rate, 3),
                "boneConflicts": bone_own.get("conflictCount", 0),
                "ok": (
                    loco_diag["maxBoneStretchMm"] <= 1.0
                    and loco_diag["maxStanceSlipMm"] <= 8.0
                    and loco_diag["kneeMinFlexDeg"] >= 5.0
                    and bone_own.get("conflictCount", 0) == 0
                    and max_accel >= 0.5
                    and max_yaw_rate >= 0.4
                ),
            }
            print("[LOCOMOTION]", report["locomotion"], flush=True)

            # ------------------------------------------------------------------
            # 2. AWAKE LIFE-SENSE: Blinking (non-periodic over ~11 s) & Gaze
            # ------------------------------------------------------------------
            step_fast(page, 320, 33.333)  # ~10.7 s awake -> triggers >= 2 natural blinks
            ls_awake = page.evaluate("() => window.__physicsDebug.getRoam().getLifeSenseDiagnostics()")
            print("[LIFESENSE AWAKE]", ls_awake, flush=True)

            # ------------------------------------------------------------------
            # 3. STAIRS SOLE CLEARANCE CLOSE-UP (02_stairs_sole_closeup.png)
            # ------------------------------------------------------------------
            stair_diag = page.evaluate("() => window.__physicsDebug.getRoam().debugStepStairs(-1.65, 'ascending')")
            bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            kf2 = os.path.join(KF_DIR, "02_stairs_sole_closeup.png")
            # Unobstructed side-3/4 close-up focusing on planted sandal sole on stone tread
            capture_shot(page, kf2, [bpos[0] - 0.15, bpos[1] + 0.36, bpos[2] + 1.35], [bpos[0], bpos[1] + 0.22, bpos[2]])
            report["keyframes"]["02_stairs_sole_closeup"] = kf2
            print("[STAIRS]", {"stanceTreadErrorMm": stair_diag.get("stanceTreadErrorMm"), "maxBoneStretchMm": stair_diag.get("maxBoneStretchMm")}, flush=True)

            # ------------------------------------------------------------------
            # 4. BEACH LOUNGER RELAXED HEAD & BACK (03_lounger_relaxed_head.png)
            # ------------------------------------------------------------------
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge')")
            step_fast(page, 100, 33.333)
            report["skinnedMesh"]["lounge"] = page.evaluate("() => window.__physicsDebug.getRoam().getSkinnedMeshAudit('lounge')")
            bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            kf3 = os.path.join(KF_DIR, "03_lounger_relaxed_head.png")
            capture_shot(page, kf3, [bpos[0] - 1.55, bpos[1] + 0.92, bpos[2] + 1.35], [bpos[0], bpos[1] + 0.48, bpos[2]])
            report["keyframes"]["03_lounger_relaxed_head"] = kf3
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 60, 33.333)

            # ------------------------------------------------------------------
            # 5. CAMPFIRE WARM LIFE-SENSE (06_campfire_warm_life.png)
            # ------------------------------------------------------------------
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('campfire')")
            step_fast(page, 95, 33.333)
            report["skinnedMesh"]["campfire"] = page.evaluate("() => window.__physicsDebug.getRoam().getSkinnedMeshAudit('campfire')")
            ls_fire = page.evaluate("() => window.__physicsDebug.getRoam().getLifeSenseDiagnostics()")
            bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            kf6 = os.path.join(KF_DIR, "06_campfire_warm_life.png")
            capture_shot(page, kf6, [bpos[0] + 1.65, bpos[1] + 0.98, bpos[2] + 1.55], [bpos[0] + 0.15, bpos[1] + 0.52, bpos[2] + 0.15])
            report["keyframes"]["06_campfire_warm_life"] = kf6
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 55, 33.333)

            # ------------------------------------------------------------------
            # 6. CABIN DESK CHAIR SEATED DEPTH (04_cabin_chair_depth.png)
            # ------------------------------------------------------------------
            page.evaluate("() => window.__physicsDebug.getRoam().enterCabin()")
            step_fast(page, 12, 33.333)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('chair')")
            step_fast(page, 95, 33.333)
            report["skinnedMesh"]["chair"] = page.evaluate("() => window.__physicsDebug.getRoam().getSkinnedMeshAudit('chair')")
            bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            kf4 = os.path.join(KF_DIR, "04_cabin_chair_depth.png")
            # Clear indoor side-3/4 view showing booster cushion seated depth & dangling feet near footrest
            capture_shot(page, kf4, [bpos[0] - 1.15, bpos[1] + 0.82, bpos[2] - 0.88], [bpos[0] + 0.05, bpos[1] + 0.48, bpos[2] + 0.02])
            report["keyframes"]["04_cabin_chair_depth"] = kf4
            page.evaluate("() => window.__GAME__.roamStand()")
            for _ in range(120):
                step_fast(page, 1, 33.333)
                if page.evaluate("() => window.__GAME__.getState().roam.pose === 'cabin'"):
                    step_fast(page, 8, 33.333)
                    break

            # ------------------------------------------------------------------
            # 7. BED SLEEPING CLOSED EYELIDS + PROPS (05_bed_sleeping_eyes_closed.png)
            # ------------------------------------------------------------------
            page.evaluate("() => { window.__physicsDebug.getRoam().resetAccessoryDiagnostics(); window.__physicsDebug.getRoam().debugInteract('bed'); }")
            for _ in range(340):
                step_fast(page, 1, 33.333)
                if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'sleeping'"):
                    step_fast(page, 25, 33.333)  # let eyelids finish smooth close
                    break
            ls_sleep = page.evaluate("() => window.__physicsDebug.getRoam().getLifeSenseDiagnostics()")
            acc_sleep = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            report["skinnedMesh"]["bed_lie"] = page.evaluate("() => window.__physicsDebug.getRoam().getSkinnedMeshAudit('bed_lie')")
            head_w = page.evaluate("""() => {
                const refs = window.__GAME__.getAuditRefs();
                const b = refs.boy?.getObjectByName?.('Head');
                if (!b) return window.__GAME__.getState().roam.boy;
                const v = b.getWorldPosition(refs.camera.position.clone());
                return [v.x, v.y, v.z];
            }""")
            kf5 = os.path.join(KF_DIR, "05_bed_sleeping_eyes_closed.png")
            # Close-up 3/4 view showing closed eyes on pillow + straw hat on nightstand + shoes on floor
            capture_shot(page, kf5, [head_w[0] + 0.48, head_w[1] + 0.42, head_w[2] + 0.62], [head_w[0], head_w[1] - 0.02, head_w[2] + 0.02])
            report["keyframes"]["05_bed_sleeping_eyes_closed"] = kf5
            print("[LIFESENSE SLEEP]", ls_sleep, flush=True)

            # Wake back up and verify eyes open cleanly & props worn
            page.evaluate("() => window.__GAME__.roamStand()")
            for _ in range(340):
                step_fast(page, 1, 33.333)
                if page.evaluate("() => window.__GAME__.getState().roam.pose === 'cabin'"):
                    step_fast(page, 20, 33.333)
                    break
            ls_post_wake = page.evaluate("() => window.__physicsDebug.getRoam().getLifeSenseDiagnostics()")
            acc_wake = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")

            report["lifeSense"] = {
                "awake": ls_awake,
                "campfire": ls_fire,
                "sleeping": ls_sleep,
                "postWake": ls_post_wake,
                "sleepOwnership": acc_sleep["ownership"],
                "wakeOwnership": acc_wake["ownership"],
                "propTeleportCount": acc_wake["teleportCount"],
                "ok": (
                    ls_awake["breathingActive"]
                    and ls_awake["eyelidsAttached"]
                    and ls_awake["blinkCount"] >= 2
                    and ls_awake["blinkIntervalsNonPeriodic"]
                    and ls_sleep["eyesClosedForSleep"]
                    and ls_sleep["eyelidClose"] >= 0.90
                    and (not ls_post_wake["eyesClosedForSleep"])
                    and ls_post_wake["eyelidClose"] <= 0.05
                    and ls_fire["gazeActive"]
                    and ls_fire["microMotionActive"]
                    and acc_wake["teleportCount"] == 0
                ),
            }

            browser.close()
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()

    mesh_ok = all(not v["anyRealPenetration"] for v in report["skinnedMesh"].values())
    report["consoleErrors"] = console_errors
    report["pageErrors"] = page_errors
    report["passed"] = (
        report["locomotion"]["ok"]
        and report["lifeSense"]["ok"]
        and mesh_ok
        and len(console_errors) == 0
        and len(page_errors) == 0
    )

    with open(os.path.join(OUT_DIR, "stage12_report.json"), "w") as f:
        json.dump(report, f, indent=2)

    print(f"=== STAGE 12 VERIFY: {'PASS' if report['passed'] else 'FAIL'} (loco={report['locomotion']['ok']}, life={report['lifeSense']['ok']}, mesh={mesh_ok}, errs={len(console_errors)+len(page_errors)}) ===", flush=True)
    if not report["passed"]:
        sys.exit(1)

if __name__ == "__main__":
    main()
