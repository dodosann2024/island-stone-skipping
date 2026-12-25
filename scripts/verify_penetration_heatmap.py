#!/usr/bin/env python3
"""
Step 4: Independent Real Skinned-Mesh Dynamic Penetration Audit + 1080p Heatmap Capture.
Scans EVERY simulation step across approach -> enter -> settle -> rest -> exit -> walk recovery
for all 7 core locomotion & furniture scenarios across all 15 contact pairs.
"""
import base64
import json
import math
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4196
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = "/workspace/island_s0"
OUT_DIR = "/workspace/penetration_audit"
HM_DIR = os.path.join(OUT_DIR, "heatmaps")
os.makedirs(HM_DIR, exist_ok=True)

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

def step_and_scan(page, n, start_frame, label, dt_ms=33.333):
    return page.evaluate("""([n, f0, label, dt]) => {
        const { renderer } = window.__GAME__.getAuditRefs();
        const roam = window.__physicsDebug.getRoam();
        const origR = renderer.render.bind(renderer);
        const origC = renderer.copyFramebufferToTexture.bind(renderer);
        renderer.render = () => {};
        renderer.copyFramebufferToTexture = () => {};
        let redFrames = 0;
        try {
            for (let i = 0; i < n; i++) {
                window.__stepFrame(dt);
                const s = roam.scanPenetrationStep(f0 + i, label);
                if (s && s.redPairCount > 0) redFrames++;
            }
        } finally {
            renderer.render = origR;
            renderer.copyFramebufferToTexture = origC;
        }
        return { endFrame: f0 + n, redFrames };
    }""", [n, start_frame, label, dt_ms])

def capture_heatmap(page, cdp, path, cam_pos, look_at, frame_idx, label):
    page.evaluate("""([cp, la, fIdx, lbl]) => {
        window.__GAME__.roamFollowCam(false);
        const { camera, controls } = window.__GAME__.getAuditRefs();
        const roam = window.__physicsDebug.getRoam();
        roam.setPenetrationHeatmap(true);
        camera.position.set(cp[0], cp[1], cp[2]);
        if (controls) {
            controls.target.set(la[0], la[1], la[2]);
            controls.update();
        }
        camera.lookAt(la[0], la[1], la[2]);
        camera.updateMatrixWorld(true);
        roam.scanPenetrationStep(fIdx, lbl);
        window.__stepFrame(16.667);
    }""", [cam_pos, look_at, frame_idx, label])
    res = cdp.send("Page.captureScreenshot", {"format": "png"})
    with open(path, "wb") as f:
        f.write(base64.b64decode(res["data"]))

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
    scenarios = {}
    frame = 0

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
            cdp = ctx.new_cdp_session(page)
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            print("[1] goto", flush=True)
            page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
            for _ in range(400):
                if page.evaluate("() => { window.__stepFrame(33.333); return Boolean(window.__GAME__?.isReady?.()); }"):
                    break
                time.sleep(0.03)
            print("[2] ready", flush=True)
            page.add_style_tag(content=HIDE_HUD_CSS)
            page.evaluate("""() => {
                window.__GAME__.setPreset('hero', true);
                window.__GAME__.roamFollowCam(true);
                window.__physicsDebug.getRoam().setPenetrationHeatmap(true);
            }""")

            def run_scenario(name, fn):
                print(f"[START {name}]", flush=True)
                nonlocal frame
                page.evaluate("() => window.__physicsDebug.getRoam().getPenetrationAuditor().resetRecording()")
                fn()
                rep = page.evaluate("() => window.__physicsDebug.getRoam().getPenetrationAuditor().flushAndGetReport()")
                scenarios[name] = {
                    "stepsScanned": rep["totalStepsScanned"],
                    "pairMaxDepthMm": rep["pairMaxDepthMm"],
                    "pairRedFrames": rep["pairRedFrames"],
                    "totalRedEvents": rep["totalRedEvents"],
                    "topEvents": rep["illegalPenetrationEvents"][:8],
                }
                print(f"[AUDIT {name}] steps={rep['totalStepsScanned']} redEvents={rep['totalRedEvents']} pairMax={rep['pairMaxDepthMm']}", flush=True)

            # 0. Isolated Fresh-Session Beach Lounger First-Visit (catches uninitialized rest pose before any other furniture!)
            def sc_lounger_first_visit():
                nonlocal frame
                print("[START 0_lounger_first_visit]", flush=True)
                fresh_ctx = browser.new_context(viewport={"width": 1920, "height": 1080})
                fresh_ctx.add_init_script(INIT_VIRTUAL_CLOCK)
                fresh_page = fresh_ctx.new_page()
                fresh_page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                fresh_page.on("pageerror", lambda e: page_errors.append(str(e)))
                try:
                    fresh_page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
                    for _ in range(400):
                        if fresh_page.evaluate("() => { window.__stepFrame(33.333); return Boolean(window.__GAME__?.isReady?.()); }"):
                            break
                        time.sleep(0.03)
                    fresh_page.add_style_tag(content=HIDE_HUD_CSS)
                    fresh_cdp = fresh_page.context.new_cdp_session(fresh_page)
                    fresh_page.evaluate("""() => {
                        window.__GAME__.setPreset('hero', true);
                        window.__GAME__.roamFollowCam(true);
                        window.__physicsDebug.getRoam().setPenetrationHeatmap(true);
                        window.__physicsDebug.getRoam().getPenetrationAuditor().resetRecording();
                    }""")
                    frame = step_and_scan(fresh_page, 6, frame, "lounger_first_init")["endFrame"]
                    fresh_page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge')")
                    frame = step_and_scan(fresh_page, 105, frame, "lounger_first_enter_and_recline")["endFrame"]
                    bpos = fresh_page.evaluate("() => window.__GAME__.getState().roam.boy")
                    capture_heatmap(fresh_page, fresh_cdp, os.path.join(HM_DIR, "hm_00_lounger_first_visit.png"), [bpos[0]-1.55, bpos[1]+0.92, bpos[2]+1.35], [bpos[0], bpos[1]+0.48, bpos[2]], frame, "lounger_first_rest")
                    fresh_page.evaluate("() => window.__GAME__.roamStand()")
                    frame = step_and_scan(fresh_page, 85, frame, "lounger_first_exit")["endFrame"]
                    rep = fresh_page.evaluate("() => window.__physicsDebug.getRoam().getPenetrationAuditor().flushAndGetReport()")
                    scenarios["0_lounger_first_visit"] = {
                        "stepsScanned": rep["totalStepsScanned"],
                        "pairMaxDepthMm": rep["pairMaxDepthMm"],
                        "pairRedFrames": rep["pairRedFrames"],
                        "totalRedEvents": rep["totalRedEvents"],
                        "topEvents": rep["illegalPenetrationEvents"][:8],
                    }
                    print(f"[AUDIT 0_lounger_first_visit] steps={rep['totalStepsScanned']} redEvents={rep['totalRedEvents']} pairMax={rep['pairMaxDepthMm']}", flush=True)
                finally:
                    fresh_ctx.close()
            sc_lounger_first_visit()

            # 1. Beach Walk (Start -> Walk -> Turn -> Stop)
            def sc_walk():
                nonlocal frame
                page.evaluate("() => window.__GAME__.roamTeleport(-2.2, 6.2, Math.PI * 0.5)")
                frame = step_and_scan(page, 6, frame, "walk_stand")["endFrame"]
                page.evaluate("() => window.__GAME__.roamWalkTo(1.8, 6.2)")
                frame = step_and_scan(page, 40, frame, "walk_straight")["endFrame"]
                bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                capture_heatmap(page, cdp, os.path.join(HM_DIR, "hm_01_walk.png"), [bpos[0]+0.3, bpos[1]+0.65, bpos[2]+1.95], [bpos[0], bpos[1]+0.52, bpos[2]], frame, "walk_straight")
                frame = step_and_scan(page, 35, frame, "walk_stop")["endFrame"]
            run_scenario("1_beach_walk", sc_walk)

            # 2. Stone Stairs Ascent
            def sc_stairs():
                nonlocal frame
                page.evaluate("() => window.__GAME__.roamTeleport(0.0, 0.75, Math.PI)")
                frame = step_and_scan(page, 6, frame, "stairs_approach")["endFrame"]
                page.evaluate("() => window.__GAME__.roamWalkTo(0.0, -3.9)")
                frame = step_and_scan(page, 65, frame, "stairs_ascent")["endFrame"]
                bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                capture_heatmap(page, cdp, os.path.join(HM_DIR, "hm_02_stairs.png"), [bpos[0]-0.15, bpos[1]+0.42, bpos[2]+1.35], [bpos[0], bpos[1]+0.28, bpos[2]], frame, "stairs_ascent")
                frame = step_and_scan(page, 65, frame, "stairs_ascent_top")["endFrame"]
            run_scenario("2_stone_stairs", sc_stairs)

            # 3. Seaside Bench (Full transition: enter -> settle -> rest -> exit)
            def sc_bench():
                nonlocal frame
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bench')")
                frame = step_and_scan(page, 95, frame, "bench_enter_and_rest")["endFrame"]
                bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                capture_heatmap(page, cdp, os.path.join(HM_DIR, "hm_03_bench.png"), [bpos[0]-1.45, bpos[1]+0.82, bpos[2]+1.65], [bpos[0], bpos[1]+0.45, bpos[2]], frame, "bench_rest")
                page.evaluate("() => window.__GAME__.roamStand()")
                frame = step_and_scan(page, 70, frame, "bench_exit")["endFrame"]
            run_scenario("3_seaside_bench", sc_bench)

            # 4. Campfire Log (Full transition: enter -> warm -> exit)
            def sc_campfire():
                nonlocal frame
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('campfire')")
                frame = step_and_scan(page, 95, frame, "campfire_enter_and_warm")["endFrame"]
                bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                capture_heatmap(page, cdp, os.path.join(HM_DIR, "hm_04_campfire.png"), [bpos[0]+1.65, bpos[1]+0.92, bpos[2]+1.55], [bpos[0]+0.1, bpos[1]+0.48, bpos[2]+0.1], frame, "campfire_warm")
                page.evaluate("() => window.__GAME__.roamStand()")
                frame = step_and_scan(page, 70, frame, "campfire_exit")["endFrame"]
            run_scenario("4_campfire_log", sc_campfire)

            # 5. Beach Lounger (Full transition: climb -> swing -> recline -> rest -> situp -> stepoff)
            def sc_lounger():
                nonlocal frame
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge')")
                frame = step_and_scan(page, 105, frame, "lounger_enter_and_recline")["endFrame"]
                bpos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                capture_heatmap(page, cdp, os.path.join(HM_DIR, "hm_05_lounger.png"), [bpos[0]-1.55, bpos[1]+0.92, bpos[2]+1.35], [bpos[0], bpos[1]+0.48, bpos[2]], frame, "lounger_rest")
                page.evaluate("() => window.__GAME__.roamStand()")
                frame = step_and_scan(page, 85, frame, "lounger_exit")["endFrame"]
            run_scenario("5_beach_lounger", sc_lounger)

            # 6. Cabin Desk Chair (Full transition)
            def sc_chair():
                nonlocal frame
                page.evaluate("() => window.__physicsDebug.getRoam().enterCabin()")
                frame = step_and_scan(page, 10, frame, "cabin_enter")["endFrame"]
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('chair')")
                frame = step_and_scan(page, 95, frame, "chair_enter_and_rest")["endFrame"]
                capture_heatmap(page, cdp, os.path.join(HM_DIR, "hm_06_cabin_chair.png"), [-0.65, 49.45, 1.55], [0.96, 48.68, 0.90], frame, "chair_rest")
                page.evaluate("() => window.__GAME__.roamStand()")
                frame = step_and_scan(page, 80, frame, "chair_exit")["endFrame"]
            run_scenario("6_cabin_chair", sc_chair)

            # 7. Cabin Bed Sleep (Full transition: sit -> remove props -> recline -> sleep -> wake -> wear props -> exit)
            def sc_bed():
                nonlocal frame
                page.evaluate("() => { window.__physicsDebug.getRoam().resetAccessoryDiagnostics(); window.__physicsDebug.getRoam().debugInteract('bed'); }")
                frame = page.evaluate("""([f0]) => {
                    const { renderer } = window.__GAME__.getAuditRefs();
                    const roam = window.__physicsDebug.getRoam();
                    const origR = renderer.render.bind(renderer);
                    const origC = renderer.copyFramebufferToTexture.bind(renderer);
                    renderer.render = () => {};
                    renderer.copyFramebufferToTexture = () => {};
                    let f = f0;
                    try {
                        for (let i = 0; i < 300; i++) {
                            window.__stepFrame(33.333);
                            roam.scanPenetrationStep(f++, "bed_sleep_transition");
                            if (window.__GAME__.getState().roam.bedPhase === "sleeping") {
                                for (let j = 0; j < 20; j++) {
                                    window.__stepFrame(33.333);
                                    roam.scanPenetrationStep(f++, "bed_sleeping");
                                }
                                break;
                            }
                        }
                    } finally {
                        renderer.render = origR;
                        renderer.copyFramebufferToTexture = origC;
                    }
                    return f;
                }""", [frame])
                head_w = page.evaluate("""() => {
                    const refs = window.__GAME__.getAuditRefs();
                    const b = refs.boy?.getObjectByName?.('Head');
                    if (!b) return window.__GAME__.getState().roam.boy;
                    const v = b.getWorldPosition(refs.camera.position.clone());
                    return [v.x, v.y, v.z];
                }""")
                capture_heatmap(page, cdp, os.path.join(HM_DIR, "hm_07_bed_sleep.png"), [head_w[0]+0.65, head_w[1]+0.52, head_w[2]+0.85], [head_w[0], head_w[1]-0.02, head_w[2]+0.05], frame, "bed_sleeping")
                page.evaluate("() => window.__GAME__.roamStand()")
                frame = page.evaluate("""([f0]) => {
                    const { renderer } = window.__GAME__.getAuditRefs();
                    const roam = window.__physicsDebug.getRoam();
                    const origR = renderer.render.bind(renderer);
                    const origC = renderer.copyFramebufferToTexture.bind(renderer);
                    renderer.render = () => {};
                    renderer.copyFramebufferToTexture = () => {};
                    let f = f0;
                    try {
                        for (let i = 0; i < 280; i++) {
                            window.__stepFrame(33.333);
                            roam.scanPenetrationStep(f++, "bed_wake_transition");
                            if (window.__GAME__.getState().roam.pose === "cabin") {
                                for (let j = 0; j < 10; j++) {
                                    window.__stepFrame(33.333);
                                    roam.scanPenetrationStep(f++, "bed_post_wake");
                                }
                                break;
                            }
                        }
                    } finally {
                        renderer.render = origR;
                        renderer.copyFramebufferToTexture = origC;
                    }
                    return f;
                }""", [frame])
            run_scenario("7_cabin_bed_sleep", sc_bed)

            bone_diag = page.evaluate("() => window.__physicsDebug.getRoam().getBoneOwnership()")
            bone_violations = int(bone_diag.get("boneOwnershipViolations", 0)) if bone_diag else 0
            browser.close()
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()

    total_red = sum(sum((s.get("pairRedFrames") or {}).values()) for s in scenarios.values())
    full_report = {
        "totalFramesScanned": frame,
        "totalRedFrames": total_red,
        "boneOwnershipViolations": bone_violations,
        "boneViolationLog": (bone_diag or {}).get("violationLog", []),
        "scenarios": scenarios,
        "consoleErrors": console_errors,
        "pageErrors": page_errors,
    }
    with open(os.path.join(OUT_DIR, "dynamic_penetration_report.json"), "w") as f:
        json.dump(full_report, f, indent=2)
    print(f"=== DYNAMIC PENETRATION AUDIT COMPLETE: totalRedFrames={total_red}, boneOwnershipViolations={bone_violations} ===", flush=True)
    if total_red > 0 or bone_violations > 0:
        sys.exit(1)

if __name__ == "__main__":
    main()
