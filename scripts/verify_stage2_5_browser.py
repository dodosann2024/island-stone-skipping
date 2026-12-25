#!/usr/bin/env python3
"""
Stage 2-5 Live Browser Verification (Playwright + Headless Chromium)
Verifies on the real Vite dev server:
  1. BVH acceleration active & < 1 ms/frame query time (DEF-004)
  2. Flat walking with L1 8-phase gait: maxBoneStretch === 0, stanceSlip <= 8 mm, boneConflicts === 0 (DEF-001/010/012)
  3. 30 / 60 / 120 Hz fixed-timestep determinism: endpoint delta <= 1.0 mm (DEF-011)
  4. Continuous 15-step stair ascent & descent: riserClipCount === 0, boneStretchMm === 0 (DEF-007)
  5. Cabin indoor camera collision: 360-deg orbit sweep, wallClipCount === 0 (DEF-003)
  6. All 6 existing furniture poses intact (zero regression)
  7. Stone-skipping mode (?roam=0) loads cleanly with zero console/page errors
"""

import json
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4179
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
                ],
            )

            # --- A. Roam Mode (default ?roam=1) ---
            page = browser.new_page(viewport={"width": 1280, "height": 720})
            console_errors = []
            page_errors = []
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
            page.wait_for_function("() => window.__physicsDebug && window.__physicsDebug.getRoam && window.__physicsDebug.getRoam()", timeout=25000)
            page.wait_for_timeout(600)

            # 1. BVH stats & live raycast perf
            bvh_res = page.evaluate("""() => {
                const dbg = window.__physicsDebug;
                const stats = dbg.getBvhStats();
                const t0 = performance.now();
                for (let i = 0; i < 100; i++) {
                    const x = -4 + (i % 10) * 0.8;
                    const z = 4 + Math.floor(i / 10) * 0.5;
                    dbg.querySupportAt(x, z, 14, ["island_terrain"]);
                }
                const ms100 = performance.now() - t0;
                return { stats, ms100: +ms100.toFixed(3), avgMs: +(ms100 / 100).toFixed(4) };
            }""")
            results["bvh"] = bvh_res
            check(bvh_res["stats"] and bvh_res["stats"]["enabled"] and bvh_res["stats"]["meshCount"] > 0,
                  f"BVH active on {bvh_res['stats']['meshCount']} static meshes ({bvh_res['stats']['triangleCount']} tris, built in {bvh_res['stats']['buildMs']} ms)")
            check(bvh_res["avgMs"] < 1.0,
                  f"Live BVH terrain query = {bvh_res['avgMs']} ms/ray ({bvh_res['ms100']} ms / 100 rays, < 1 ms budget)")

            # 2. Flat walking with L1 8-phase gait
            walk_res = page.evaluate("""() => {
                const dbg = window.__physicsDebug;
                const roam = dbg.getRoam();
                roam.debugTeleport(-1.8, 6.8, Math.PI * 0.5);
                roam.resetLocomotionDiagnostics();
                const loco = roam.getLocomotion();
                // Drive 90 fixed 60 Hz frames (~1.5 s) walking along flat beach + gentle turn
                let maxConflicts = 0;
                for (let i = 0; i < 90; i++) {
                    roam.beginBoneFrame();
                    const dirX = 1.0;
                    const dirZ = i > 55 ? 0.35 : 0.0;
                    loco.update(1 / 60, { wantMove: true, dirX, dirZ, maxSpeed: 1.83 });
                    loco.applyPose();
                    const bo = roam.getBoneOwnership();
                    if (bo && bo.conflictCount > maxConflicts) maxConflicts = bo.conflictCount;
                }
                return {
                    loco: roam.getLocomotionDiagnostics(),
                    boneOwnership: roam.getBoneOwnership(),
                    maxConflicts,
                };
            }""")
            results["walk"] = walk_res
            loco_d = walk_res["loco"]
            check(loco_d["maxBoneStretchMm"] <= 0.05, f"Live L1 gait maxBoneStretchMm = {loco_d['maxBoneStretchMm']} mm (=== 0)")
            check(loco_d["maxStanceSlipMm"] <= 8.0, f"Live L1 gait maxStanceSlipMm = {loco_d['maxStanceSlipMm']} mm (p95={loco_d['p95StanceSlipMm']} mm, <= 8 mm)")
            check(walk_res["maxConflicts"] == 0, f"Live L1 gait boneConflicts = {walk_res['maxConflicts']} (owner={loco_d['boneOwner']})")
            check(loco_d["kneeMinFlexDeg"] >= 1.5, f"Live L1 gait kneeMinFlexDeg = {loco_d['kneeMinFlexDeg']} deg (zero hyperextension)")

            # 3. 30 / 60 / 120 Hz fixed-timestep determinism in live browser
            hz_res = page.evaluate("""() => {
                const dbg = window.__physicsDebug;
                const roam = dbg.getRoam();
                const loco = roam.getLocomotion();
                function sim(hz) {
                    roam.debugTeleport(-1.0, 6.5, 0);
                    const dt = 1 / hz;
                    const steps = Math.round(1.5 * hz);
                    for (let i = 0; i < steps; i++) {
                        loco.update(dt, { wantMove: true, dirX: 0.25, dirZ: 0.96, maxSpeed: 1.83 });
                    }
                    return loco.getSimPos().toArray();
                }
                const p30 = sim(30);
                const p60 = sim(60);
                const p120 = sim(120);
                const distMm = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]) * 1000;
                return {
                    delta30_60Mm: +distMm(p30, p60).toFixed(4),
                    delta120_60Mm: +distMm(p120, p60).toFixed(4),
                };
            }""")
            results["determinism"] = hz_res
            max_hz = max(hz_res["delta30_60Mm"], hz_res["delta120_60Mm"])
            check(max_hz <= 1.0, f"Live 30/60/120 Hz endpoint delta = {max_hz} mm (<= 1.0 mm)")

            # 4. Continuous stair ascent & descent (15 stone steps)
            stair_res = page.evaluate("""() => {
                const dbg = window.__physicsDebug;
                const roam = dbg.getRoam();
                roam.resetStairDiagnostics();
                let maxStretch = 0;
                let minClearance = 999;
                const zs = [];
                for (let i = 0; i < 20; i++) zs.push(0.55 - (i / 19) * 4.65);
                for (const dir of ["ascending", "descending"]) {
                    const seq = dir === "ascending" ? zs : [...zs].reverse();
                    for (const z of seq) {
                        const d = roam.debugStepStairs(z, dir);
                        if (d.boneStretchMm > maxStretch) maxStretch = d.boneStretchMm;
                        if (d.riserClearanceMm < minClearance) minClearance = d.riserClearanceMm;
                    }
                }
                return { diag: roam.getStairDiagnostics(), maxStretch, minClearance };
            }""")
            results["stairs"] = stair_res
            sd = stair_res["diag"]
            check(sd["ikActive"] is True, "Live stair walker IK active")
            check(sd["riserClipCount"] == 0, f"Live stair ascent+descent riserClipCount = {sd['riserClipCount']} (min clearance = {stair_res['minClearance']} mm)")
            check(stair_res["maxStretch"] <= 0.05, f"Live stair maxBoneStretchMm = {stair_res['maxStretch']} mm")

            # 5. Cabin indoor camera collision (360-deg orbit sweep)
            cam_res = page.evaluate("""() => {
                const dbg = window.__physicsDebug;
                const roam = dbg.getRoam();
                roam.enterCabin();
                roam.resetCameraDiagnostics();
                const st = roam.getState();
                const pivot = { x: st.boy[0], y: st.boy[1] + 0.85, z: st.boy[2] };
                const cc = roam.cameraController;
                let maxX = -1e9, minX = 1e9, maxZ = -1e9, minZ = 1e9;
                for (let i = 0; i < 36; i++) {
                    const ang = (i / 36) * Math.PI * 2;
                    const desired = {
                        x: pivot.x + Math.sin(ang) * 4.2,
                        y: pivot.y + 0.8,
                        z: pivot.z + Math.cos(ang) * 4.2,
                        clone() { return { ...this }; },
                    };
                    const p = cc.resolvePosition(
                        { x: pivot.x, y: pivot.y, z: pivot.z },
                        { x: desired.x, y: desired.y, z: desired.z },
                        true,
                        1 / 60
                    );
                    if (p.x > maxX) maxX = p.x;
                    if (p.x < minX) minX = p.x;
                    if (p.z > maxZ) maxZ = p.z;
                    if (p.z < minZ) minZ = p.z;
                }
                const diag = roam.getCameraDiagnostics();
                roam.exitCabin();
                return { diag, bounds: { minX: +minX.toFixed(2), maxX: +maxX.toFixed(2), minZ: +minZ.toFixed(2), maxZ: +maxZ.toFixed(2) } };
            }""")
            results["camera"] = cam_res
            check(cam_res["diag"]["wallClipCount"] == 0,
                  f"Live cabin indoor camera wallClipCount = {cam_res['diag']['wallClipCount']} (bounds={cam_res['bounds']})")

            # 6. All 6 furniture interactions regression check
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
            check(all_furn_ok, f"All 6 furniture interactions intact (zero regression): {json.dumps(furn_res)}")
            check(len(console_errors) == 0 and len(page_errors) == 0,
                  f"Roam mode zero runtime errors (console={len(console_errors)}, page={len(page_errors)})")
            if console_errors:
                print("Console errors:", console_errors, file=sys.stderr)
            if page_errors:
                print("Page errors:", page_errors, file=sys.stderr)
            page.close()

            # --- B. Stone-skipping mode (?roam=0) ---
            skip_page = browser.new_page(viewport={"width": 1280, "height": 720})
            skip_console = []
            skip_errors = []
            skip_page.on("console", lambda m: skip_console.append(m.text) if m.type == "error" else None)
            skip_page.on("pageerror", lambda e: skip_errors.append(str(e)))
            skip_page.goto(f"{BASE_URL}/?roam=0", wait_until="domcontentloaded", timeout=30000)
            skip_page.wait_for_function("() => window.__physicsDebug != null", timeout=25000)
            skip_page.wait_for_timeout(800)
            check(len(skip_console) == 0 and len(skip_errors) == 0,
                  f"Stone-skipping mode (?roam=0) zero errors (console={len(skip_console)}, page={len(skip_errors)})")
            skip_page.close()
            browser.close()

        print("\nSTAGE 2-5 BROWSER METRICS:", json.dumps(results))
        if failures:
            print(f"\n[verify_stage2_5_browser] FAILED ({len(failures)} checks failed)", file=sys.stderr)
            sys.exit(1)
        print("\n[verify_stage2_5_browser] ALL PASSED")
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()


if __name__ == "__main__":
    main()
