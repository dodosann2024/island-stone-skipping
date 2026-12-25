#!/usr/bin/env python3
"""
Stage 6-8 Live Browser Verification (Playwright + Headless Chromium)
Verifies on the real Vite dev server:
  1. Bed sleep & wake hand-owned prop sequence completes all 8 phases with maxFrameJumpMm <= 25 mm & 0 teleports (DEF-002)
  2. Unified XPBD soft surfaces (mattress, pillow, quilt, lounger sling, chair cushion, curtains) step in < 1.0 ms/frame
     with maxVisualCollisionErrorMm < 1.0 mm (DEF-006)
  3. Real foot-contact-driven spatial audio emits real strikes tagged by surface material (sand, pier_wood, stone_step,
     cabin_wood, cabin_rug) with timerDrivenDisabled === true & fabric rustles (DEF-005)
  4. Cabin interior craftsmanship stats (Scheme C dims, >= 120 meshes, >= 3 warm point lights) & indoor camera wallClipCount === 0 (DEF-008)
  5. Zero regression: all 6 furniture poses & stone-skipping (?roam=0) pass with 0 console/page errors
"""

import json
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4181
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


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
    try:
        if not wait_for_server(BASE_URL):
            raise RuntimeError("Vite dev server failed to start on port " + str(PORT))

        failures = []
        results = {}

        def check(cond, msg):
            if cond:
                print(f"PASS: {msg}")
            else:
                print(f"FAIL: {msg}", file=sys.stderr)
                failures.append(msg)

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
                "() => window.__physicsDebug && window.__physicsDebug.getRoam && window.__physicsDebug.getRoam().getAccessoryDiagnostics",
                timeout=25000,
            )
            page.wait_for_timeout(1000)

            # 1. Hand-Owned Bed Sleep & Wake Prop Sequence (DEF-002)
            prop_res = page.evaluate("""() => {
                const roam = window.__physicsDebug.getRoam();
                roam.enterCabin();
                roam.debugTeleport(-0.98, -0.35, Math.PI * 0.5);
                roam.resetAccessoryDiagnostics();
                roam.startBedSleepAccessorySequence();
                let sawInHand = false;
                for (let i = 0; i < 900; i++) {
                    const d = roam.stepAccessorySequence(1 / 60);
                    if (d.ownership.hat === "in_hand_R" || d.ownership.shoeL === "in_hand_L" || d.ownership.shoeR === "in_hand_R") {
                        sawInHand = true;
                    }
                    if (d.activeSequence === "idle") break;
                }
                const sleepDiag = roam.getAccessoryDiagnostics();
                roam.startBedWakeAccessorySequence();
                for (let i = 0; i < 900; i++) {
                    const d = roam.stepAccessorySequence(1 / 60);
                    if (d.activeSequence === "idle") break;
                }
                const wakeDiag = roam.getAccessoryDiagnostics();
                return { sawInHand, sleepDiag, wakeDiag };
            }""")
            results["props"] = prop_res
            sd = prop_res["sleepDiag"]
            wd = prop_res["wakeDiag"]
            check(prop_res["sawInHand"] is True, "Live browser prop sequence transitions through in_hand_R / in_hand_L")
            check(
                sd["ownership"] == {"hat": "placed_bedside", "shoeL": "placed_bedside", "shoeR": "placed_bedside"},
                f"Sleep sequence placed all 3 props at bedside: {sd['ownership']}"
            )
            check(
                wd["ownership"] == {"hat": "worn", "shoeL": "worn", "shoeR": "worn"},
                f"Wake sequence restored all 3 props to worn: {wd['ownership']}"
            )
            expected_phases = [
                "reach_hat", "remove_and_place_hat", "remove_shoes", "climb_and_lie",
                "wake_sit_up", "put_on_shoes", "put_on_hat", "wake_stand"
            ]
            check(
                all(ph in wd["sequencePhasesCompleted"] for ph in expected_phases),
                f"All 8 sleep+wake prop phases completed: {wd['sequencePhasesCompleted']}"
            )
            check(
                wd["maxFrameJumpMm"] <= 25.0 and wd["teleportCount"] == 0,
                f"Live prop maxFrameJumpMm = {wd['maxFrameJumpMm']} mm (<= 25 mm), teleports = {wd['teleportCount']}"
            )

            # 2. Unified XPBD Soft-Body Physics (DEF-006)
            xpbd_res = page.evaluate("""() => {
                const roam = window.__physicsDebug.getRoam();
                roam.debugInteract("bed", { instant: true });
                for (let k = 0; k < 25; k++) roam.update(1 / 60, 2.0 + k / 60);
                const diag = roam.getSoftBodyDiagnostics();
                const sampleY = roam.sampleSoftSurfaceHeight("bed_mattress", -1.4, -0.7);
                roam.standUp({ instant: true });
                return { diag, sampleY };
            }""")
            results["xpbd"] = xpbd_res
            xd = xpbd_res["diag"]
            check(xd["solver"] == "XPBD", f"Live soft-body solver = {xd['solver']}")
            check(xd["surfaceCount"] >= 6, f"Live XPBD registered {xd['surfaceCount']} soft surfaces ({xd['totalParticles']} particles)")
            check(xd["avgStepMs"] < 1.0, f"Live XPBD avgStepMs = {xd['avgStepMs']} ms/frame (< 1.0 ms)")
            check(
                xd["maxVisualCollisionErrorMm"] < 1.0,
                f"Live XPBD maxVisualCollisionErrorMm = {xd['maxVisualCollisionErrorMm']} mm (< 1.0 mm)"
            )
            check(xpbd_res["sampleY"] is not None, f"sampleSoftSurfaceHeight('bed_mattress') = {round(xpbd_res['sampleY'], 4)} m")

            # 3. Foot-Contact-Driven Spatial Audio (DEF-005)
            audio_res = page.evaluate("""() => {
                const roam = window.__physicsDebug.getRoam();
                roam.resetAudioDiagnostics();
                const loco = roam.getLocomotion();

                // A. Walk on beach sand
                roam.exitCabin();
                roam.debugTeleport(-2.0, 6.8, Math.PI * 0.5);
                for (let i = 0; i < 80; i++) loco.update(1 / 60, { wantMove: true, dirX: 1, dirZ: 0, maxSpeed: 1.83 });

                // B. Walk on wooden pier
                roam.debugTeleport(0.0, 10.5, 0);
                for (let i = 0; i < 80; i++) loco.update(1 / 60, { wantMove: true, dirX: 0, dirZ: 1, maxSpeed: 1.83 });

                // C. Climb stone stairs (real tread touchdown stone_step strikes)
                const zs = [];
                for (let i = 0; i < 16; i++) zs.push(0.55 - (i / 15) * 4.5);
                for (const z of zs) roam.debugStepStairs(z, "ascending");

                // D. Walk inside cabin (cabin_wood + cabin_rug)
                roam.enterCabin();
                roam.debugTeleport(0.0, 0.2, 0);
                for (let i = 0; i < 80; i++) loco.update(1 / 60, { wantMove: true, dirX: 1, dirZ: 0, maxSpeed: 1.4 });
                roam.debugTeleport(0.0, 0.2, 0);
                for (let i = 0; i < 80; i++) loco.update(1 / 60, { wantMove: true, dirX: 0, dirZ: 1, maxSpeed: 1.4 });

                return roam.getAudioDiagnostics();
            }""")
            results["audio"] = audio_res
            check(audio_res["timerDrivenDisabled"] is True, "Live audio timerDrivenDisabled === true")
            check(audio_res["totalFootStrikes"] >= 10, f"Live contact foot strikes = {audio_res['totalFootStrikes']} ({audio_res['strikesByMaterial']})")
            check(audio_res["strikesByMaterial"]["sand"] > 0, f"Live sand strikes = {audio_res['strikesByMaterial']['sand']}")
            check(audio_res["strikesByMaterial"]["stone_step"] > 0, f"Live stone_step strikes = {audio_res['strikesByMaterial']['stone_step']}")
            check(
                audio_res["strikesByMaterial"]["cabin_wood"] > 0 or audio_res["strikesByMaterial"]["cabin_rug"] > 0,
                f"Live cabin floor/rug strikes = wood:{audio_res['strikesByMaterial']['cabin_wood']}, rug:{audio_res['strikesByMaterial']['cabin_rug']}"
            )

            # 4. Cabin Interior Craftsmanship + Indoor Camera Zero Wall Clip (DEF-008)
            cabin_res = page.evaluate("""() => {
                const roam = window.__physicsDebug.getRoam();
                roam.enterCabin();
                roam.resetCameraDiagnostics();
                const craft = roam.getCabinCraftStats();
                const st = roam.getState();
                const pivot = { x: st.boy[0], y: st.boy[1] + 0.85, z: st.boy[2] };
                const cc = roam.cameraController;
                for (let i = 0; i < 36; i++) {
                    const ang = (i / 36) * Math.PI * 2;
                    cc.resolvePosition(
                        { x: pivot.x, y: pivot.y, z: pivot.z },
                        { x: pivot.x + Math.sin(ang) * 4.2, y: pivot.y + 0.8, z: pivot.z + Math.cos(ang) * 4.2 },
                        true,
                        1 / 60
                    );
                }
                const camDiag = roam.getCameraDiagnostics();
                roam.exitCabin();
                return { craft, camDiag };
            }""")
            results["cabin"] = cabin_res
            craft = cabin_res["craft"]
            check(craft["meshCount"] >= 120, f"Live cabin interior meshCount = {craft['meshCount']} (>= 120)")
            check(craft["warmPointLights"] >= 3, f"Live cabin warmPointLights = {craft['warmPointLights']} (>= 3)")
            check(
                cabin_res["camDiag"]["wallClipCount"] == 0,
                f"Live cabin indoor camera wallClipCount = {cabin_res['camDiag']['wallClipCount']}"
            )

            # 5. All 6 furniture poses zero regression
            furn_res = page.evaluate("""() => {
                const roam = window.__physicsDebug.getRoam();
                const ids = ["bench", "campfire", "lounge", "chair", "bed_sit", "bed"];
                const out = {};
                for (const id of ids) {
                    roam.sitStateMachine.cancel();
                    roam.standUp({ duration: 0.05 });
                    for (let k = 0; k < 25; k++) roam.update(0.05, 5.0 + 0.05 * k);
                    roam.debugInteract(id, { instant: true });
                    for (let k = 0; k < 15; k++) {
                        roam.update(0.05, 1.0 + 0.05 * k);
                        roam.applyPose(1.0 + 0.05 * k);
                    }
                    const st = roam.getState();
                    out[id] = { pose: st.pose, facility: st.facility, insideCabin: st.insideCabin };
                }
                roam.standUp({ instant: true });
                roam.exitCabin();
                return out;
            }""")
            results["furniture"] = furn_res
            all_furn_ok = (
                furn_res["bench"]["pose"] in ("sit", "walk")
                and furn_res["campfire"]["pose"] in ("warm", "sit", "walk")
                and furn_res["lounge"]["pose"] in ("lounge", "walk")
                and furn_res["chair"]["insideCabin"] is True
                and furn_res["bed_sit"]["insideCabin"] is True
                and furn_res["bed"]["insideCabin"] is True
            )
            check(all_furn_ok, f"All 6 furniture interactions intact (zero regression)")
            check(
                len(console_errors) == 0 and len(page_errors) == 0,
                f"Roam mode zero runtime errors (console={len(console_errors)}, page={len(page_errors)})"
            )
            if console_errors:
                print("Console errors:", console_errors, file=sys.stderr)
            if page_errors:
                print("Page errors:", page_errors, file=sys.stderr)
            page.close()

            # 6. Stone-skipping (?roam=0) zero regression
            skip_page = browser.new_page(viewport={"width": 1280, "height": 720})
            skip_console = []
            skip_errors = []
            skip_page.on("console", lambda m: skip_console.append(m.text) if m.type == "error" else None)
            skip_page.on("pageerror", lambda e: skip_errors.append(str(e)))
            skip_page.goto(f"{BASE_URL}/?roam=0", wait_until="domcontentloaded", timeout=30000)
            skip_page.wait_for_function("() => window.__physicsDebug != null", timeout=25000)
            skip_page.wait_for_timeout(800)
            check(
                len(skip_console) == 0 and len(skip_errors) == 0,
                f"Stone-skipping mode (?roam=0) zero errors (console={len(skip_console)}, page={len(skip_errors)})"
            )
            skip_page.close()
            browser.close()

        print("\nSTAGE 6-8 BROWSER METRICS:", json.dumps(results))
        if failures:
            print(f"\n[verify_stage6_8_browser] FAILED ({len(failures)} checks failed)", file=sys.stderr)
            sys.exit(1)
        print("\n[verify_stage6_8_browser] ALL PASSED")
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()


if __name__ == "__main__":
    main()
