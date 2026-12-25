#!/usr/bin/env python3
"""
Stage 9 Live Browser Verification — Performance Profile, Controls, Spatial Audio & L1 6/6 Joint Faults
Note: Headless Chromium uses SwiftShader software rendering (NOT hardware GPU).
"""
import json
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4183
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))


def wait_for_server(url, timeout=20.0):
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
            with opener.open(url, timeout=1.0) as resp:
                if resp.status == 200:
                    return True
        except Exception:
            time.sleep(0.25)
    return False


def main():
    vite = subprocess.Popen(
        ["node", os.path.join(REPO, "node_modules/vite/bin/vite.js"), "--port", str(PORT), "--strictPort", "--host", "127.0.0.1", "--bypass-lock"],
        cwd=REPO,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    failures = []

    def check(cond, msg):
        if cond:
            print(f"PASS: {msg}")
        else:
            print(f"FAIL: {msg}", file=sys.stderr)
            failures.append(msg)

    try:
        if not wait_for_server(BASE_URL):
            raise RuntimeError(f"Vite dev server failed to start on port {PORT}")

        # Architecture checks (DEF-013, DEF-014)
        arch = {
            "restSupportInPhysics": os.path.exists(os.path.join(REPO, "src/physics/restSupport.js")),
            "legacyRestContactRemoved": not os.path.exists(os.path.join(REPO, "src/restContact.js")),
            "calibrationMoved": all(
                os.path.exists(os.path.join(REPO, "tools/calibration", f))
                for f in ["s0AuditRunner.js", "scaleLab.js", "scaleShowcase.js"]
            ) and all(
                not os.path.exists(os.path.join(REPO, "src", f))
                for f in ["s0AuditRunner.js", "scaleLab.js", "scaleShowcase.js"]
            ),
            "boyGlbBytes": os.path.getsize(os.path.join(REPO, "public/models/straw_hat_boy_rigged.glb")),
        }
        check(arch["restSupportInPhysics"] and arch["legacyRestContactRemoved"], "DEF-013: restContact.js consolidated into src/physics/restSupport.js")
        check(arch["calibrationMoved"], "DEF-014: calibration harnesses relocated to tools/calibration/")

        with sync_playwright() as p:
            chrome_bin = "/usr/bin/google-chrome"
            browser = p.chromium.launch(
                executable_path=chrome_bin if os.path.exists(chrome_bin) else None,
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--no-sandbox",
                ],
            )
            page = browser.new_page(viewport={"width": 1280, "height": 720})
            console_errors = []
            page_errors = []
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
            page.wait_for_function(
                "() => window.__GAME__ && window.__GAME__.isReady() && window.__physicsDebug && window.__physicsDebug.runJointNegativeFaultTests",
                timeout=30000,
            )
            # Explicitly enter free-roam mode
            page.evaluate("() => window.__GAME__.setPreset('hero', true)")
            page.wait_for_timeout(600)

            roam_enabled = page.evaluate("() => window.__GAME__.getState().roam.enabled")
            check(roam_enabled is True, f"Free-roam mode enabled via setPreset('hero') (enabled={roam_enabled})")

            # 1. Outdoor render & SwiftShader frame timing profile (single-pass + full-frame cumulative)
            outdoor_perf = page.evaluate("""async () => {
                const { renderer, scene, camera } = window.__GAME__.getAuditRefs();
                const gl = renderer.getContext();
                const dbg = gl.getExtension("WEBGL_debug_renderer_info");
                const glRenderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);

                // Single scene pass count
                renderer.info.autoReset = true;
                renderer.render(scene, camera);
                const singlePassCalls = renderer.info.render.calls;
                const singlePassTris = renderer.info.render.triangles;

                // Full multi-pass watercolor frame count
                renderer.info.autoReset = false;
                renderer.info.reset();
                await new Promise(r => requestAnimationFrame(r));
                const fullFrameCalls = renderer.info.render.calls;
                const fullFrameTris = renderer.info.render.triangles;
                renderer.info.autoReset = true;

                // SwiftShader frame timings
                const times = [];
                let last = performance.now();
                for (let i = 0; i < 10; i++) {
                    await new Promise(r => requestAnimationFrame(r));
                    const now = performance.now();
                    if (i >= 2) times.push(now - last);
                    last = now;
                }
                const avgMs = times.reduce((a, b) => a + b, 0) / times.length;
                return {
                    glRenderer,
                    singlePassCalls,
                    singlePassTris,
                    fullFrameCalls,
                    fullFrameTris,
                    geometries: renderer.info.memory.geometries,
                    textures: renderer.info.memory.textures,
                    swiftShaderAvgFrameMs: Number(avgMs.toFixed(2)),
                    swiftShaderEstFps: Number((1000 / avgMs).toFixed(2)),
                };
            }""")
            check(outdoor_perf["singlePassCalls"] > 10 and outdoor_perf["singlePassTris"] > 1000, f"Outdoor render profiled: {outdoor_perf['singlePassCalls']} calls / {outdoor_perf['singlePassTris']} tris per scene pass ({outdoor_perf['fullFrameCalls']} calls full watercolor frame, SwiftShader {outdoor_perf['swiftShaderAvgFrameMs']} ms/f)")

            # 2. Indoor cabin render profile + spatial audio indoor muffling (DEF-017)
            indoor_res = page.evaluate("""async () => {
                const roam = window.__physicsDebug.getRoam();
                const { renderer, scene, camera } = window.__GAME__.getAuditRefs();

                // Check outdoor spatial audio near campfire first
                roam.debugTeleport(-5.5, 6.2, 0);
                for (let i = 0; i < 3; i++) await new Promise(r => requestAnimationFrame(r));
                const audioNearFire = roam.getAudioDiagnostics().spatial;

                // Enter cabin
                roam.enterCabin();
                for (let i = 0; i < 3; i++) await new Promise(r => requestAnimationFrame(r));

                renderer.info.autoReset = true;
                renderer.render(scene, camera);
                const singlePassCalls = renderer.info.render.calls;
                const singlePassTris = renderer.info.render.triangles;

                renderer.info.autoReset = false;
                renderer.info.reset();
                await new Promise(r => requestAnimationFrame(r));
                const fullFrameCalls = renderer.info.render.calls;
                const fullFrameTris = renderer.info.render.triangles;
                renderer.info.autoReset = true;

                const times = [];
                let last = performance.now();
                for (let i = 0; i < 8; i++) {
                    await new Promise(r => requestAnimationFrame(r));
                    const now = performance.now();
                    if (i >= 2) times.push(now - last);
                    last = now;
                }
                const avgMs = times.reduce((a, b) => a + b, 0) / times.length;
                const audioIndoor = roam.getAudioDiagnostics().spatial;

                roam.exitCabin();
                for (let i = 0; i < 3; i++) await new Promise(r => requestAnimationFrame(r));
                return {
                    indoorPerf: {
                        singlePassCalls,
                        singlePassTris,
                        fullFrameCalls,
                        fullFrameTris,
                        geometries: renderer.info.memory.geometries,
                        textures: renderer.info.memory.textures,
                        swiftShaderAvgFrameMs: Number(avgMs.toFixed(2)),
                        swiftShaderEstFps: Number((1000 / avgMs).toFixed(2)),
                    },
                    audioNearFire,
                    audioIndoor,
                };
            }""")
            check(indoor_res["indoorPerf"]["singlePassCalls"] > 10, f"Indoor cabin render profiled: {indoor_res['indoorPerf']['singlePassCalls']} calls / {indoor_res['indoorPerf']['singlePassTris']} tris per scene pass ({indoor_res['indoorPerf']['fullFrameCalls']} calls full frame, SwiftShader {indoor_res['indoorPerf']['swiftShaderAvgFrameMs']} ms/f)")
            check(indoor_res["audioIndoor"]["indoorMuffled"] is True and indoor_res["audioIndoor"].get("spatialPanner") is True, f"DEF-017: Spatial audio indoor muffling & panner active (indoorMuffled={indoor_res['audioIndoor']['indoorMuffled']}, oceanCutoffHz={indoor_res['audioIndoor']['oceanCutoffHz']}, outdoorCutoffHz={indoor_res['audioNearFire']['oceanCutoffHz']})")

            # 3. Desktop keyboard (KeyW) & Mobile virtual joystick controls
            page.evaluate("() => { const r = window.__physicsDebug.getRoam(); r.debugTeleport(-2.5, 7.0, 0); }")
            p0 = page.evaluate("() => window.__GAME__.getState().roam.boy")
            page.keyboard.down("KeyW")
            # Under SwiftShader (~1s/frame), wait for 4 rendered frames while holding KeyW
            page.evaluate("""async () => {
                for (let i = 0; i < 8; i++) await new Promise(r => requestAnimationFrame(r));
            }""")
            page.keyboard.up("KeyW")
            p1 = page.evaluate("() => window.__GAME__.getState().roam.boy")
            kb_dist = ((p1[0] - p0[0]) ** 2 + (p1[2] - p0[2]) ** 2) ** 0.5
            check(kb_dist > 0.15, f"Desktop keyboard KeyW moved character {kb_dist:.3f} m over 8 frames")

            # Mobile virtual joystick test
            page.evaluate("() => { const r = window.__physicsDebug.getRoam(); r.debugTeleport(-2.5, 7.0, 0); r.setJoystick(0.85, -0.35, true); }")
            j0 = page.evaluate("() => window.__GAME__.getState().roam.boy")
            page.evaluate("""async () => {
                for (let i = 0; i < 8; i++) await new Promise(r => requestAnimationFrame(r));
            }""")
            page.evaluate("() => window.__physicsDebug.getRoam().setJoystick(0, 0, false)")
            j1 = page.evaluate("() => window.__GAME__.getState().roam.boy")
            joy_dist = ((j1[0] - j0[0]) ** 2 + (j1[2] - j0[2]) ** 2) ** 0.5
            check(joy_dist > 0.15, f"Mobile virtual joystick moved character {joy_dist:.3f} m over 8 frames")

            # 4. L1 6/6 live biomechanical negative-fault harness (DEF-023)
            joint_faults = page.evaluate("() => window.__physicsDebug.runJointNegativeFaultTests()")
            detected = joint_faults.get("detectedCount", 0) if isinstance(joint_faults, dict) else 0
            total_faults = joint_faults.get("totalFaults", 0) if isinstance(joint_faults, dict) else 0
            all_pass = bool(joint_faults.get("passed")) if isinstance(joint_faults, dict) else False
            check(all_pass and total_faults >= 6 and detected == total_faults, f"DEF-023: L1 live biomechanical negative-fault harness {detected}/{total_faults} faults detected (cleanBaselinePassed={joint_faults.get('cleanBaselinePassed')})")

            check(len(console_errors) == 0 and len(page_errors) == 0, f"Zero console/page errors (console={len(console_errors)}, page={len(page_errors)})")

            summary = {
                "rendererBackend": "SwiftShader software rendering (headless Chromium — NOT hardware GPU)",
                "outdoor": outdoor_perf,
                "indoor": indoor_res["indoorPerf"],
                "controls": {
                    "keyboardKeyWDistM": round(kb_dist, 3),
                    "mobileJoystickDistM": round(joy_dist, 3),
                },
                "spatialAudio": {
                    "nearFire": indoor_res["audioNearFire"],
                    "indoor": indoor_res["audioIndoor"],
                },
                "jointFaults": joint_faults,
                "architecture": arch,
                "consoleErrors": console_errors,
                "pageErrors": page_errors,
            }
            print("STAGE9_JSON:" + json.dumps(summary))
            browser.close()

        if failures:
            print(f"[verify_stage9_browser] FAILED ({len(failures)} checks)", file=sys.stderr)
            sys.exit(1)
        print("[verify_stage9_browser] ALL PASSED")
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()


if __name__ == "__main__":
    main()
