#!/usr/bin/env python3
"""
Independent QA Adversarial Probe for Stage 11 (commit cb40a46).
Tests:
  1. Unreachable target navigation (deep water, solid rock) -> no infinite marching, no teleport
  2. Mid-transition interruptions on lounger & bed (climb, reach_hat, in_hand_R, reclining) -> no stuck state, no prop loss/duplication/teleport
  3. Player 3rd-person camera 360-degree sweep while seated on bench, lounger, cabin_chair, bed_sit
  4. Skinned mesh penetration audit on all 6 furniture items
"""
import json
import math
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4198
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = "/workspace/island_s0"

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
    results = {"unreachableNav": [], "interrupts": {}, "camera360": {}, "skinnedMeshAudit": {}}

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                headless=True,
                args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-sandbox"],
            )
            ctx = browser.new_context(viewport={"width": 1280, "height": 720})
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
            step_fast(page, 8)

            # ------------------------------------------------------------------
            # TEST 1: UNREACHABLE TARGET NAVIGATION
            # ------------------------------------------------------------------
            unreachable_targets = [
                ("deep_water_south", [0.0, 35.0]),
                ("deep_water_east", [28.0, 8.0]),
                ("cliff_rock_ne", [9.5, -7.5]),
                ("far_out_of_bounds", [-40.0, -40.0]),
            ]
            for label, (tx, tz) in unreachable_targets:
                page.evaluate("() => window.__GAME__.roamTeleport(0.0, 8.5, 0.0)")
                step_fast(page, 5)
                start_pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                plan_res = page.evaluate("([x, z]) => window.__physicsDebug.getRoam().debugWalkTo(x, z)", [tx, tz])
                max_frame_jump = 0.0
                prev_pos = start_pos
                ticks_walking = 0
                for t in range(210):  # 7 seconds max
                    step_fast(page, 1, 33.333)
                    st = page.evaluate("() => window.__GAME__.getState().roam")
                    pos = st["boy"]
                    jump = math.hypot(pos[0] - prev_pos[0], pos[2] - prev_pos[2])
                    if jump > max_frame_jump:
                        max_frame_jump = jump
                    prev_pos = pos
                    if st["walking"]:
                        ticks_walking += 1
                    if not st["nav"]["active"] and not st["walking"]:
                        break
                end_st = page.evaluate("() => window.__GAME__.getState().roam")
                results["unreachableNav"].append({
                    "label": label,
                    "target": [tx, tz],
                    "planRes": plan_res,
                    "ticksWalking": ticks_walking,
                    "stillActiveAtEnd": end_st["nav"]["active"],
                    "stillWalkingAtEnd": end_st["walking"],
                    "lastFailure": end_st["nav"]["lastFailure"],
                    "replanCount": end_st["nav"]["replanCount"],
                    "maxFrameJumpM": round(max_frame_jump, 4),
                    "endPos": [round(v, 3) for v in end_st["boy"]],
                })

            # ------------------------------------------------------------------
            # TEST 2: MID-TRANSITION INTERRUPTIONS (LOUNGER & BED)
            # ------------------------------------------------------------------
            # 2A: Lounger interrupted mid-climb (25 frames)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge')")
            step_fast(page, 25, 33.333)
            mid_2a = page.evaluate("() => window.__GAME__.getState().roam")
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 130, 33.333)
            end_2a = page.evaluate("() => window.__GAME__.getState().roam")
            results["interrupts"]["2A_lounger_mid_climb"] = {
                "midPose": mid_2a["pose"], "midRestBlend": round(mid_2a["restBlend"], 3),
                "endPose": end_2a["pose"], "endRestBlend": round(end_2a["restBlend"], 3),
                "ok": end_2a["pose"] == "stand" and end_2a["restBlend"] <= 0.02,
            }

            # 2B: Lounger interrupted mid-recline (65 frames)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge')")
            step_fast(page, 65, 33.333)
            mid_2b = page.evaluate("() => window.__GAME__.getState().roam")
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 130, 33.333)
            end_2b = page.evaluate("() => window.__GAME__.getState().roam")
            results["interrupts"]["2B_lounger_mid_recline"] = {
                "midPose": mid_2b["pose"], "midRestBlend": round(mid_2b["restBlend"], 3),
                "endPose": end_2b["pose"], "endRestBlend": round(end_2b["restBlend"], 3),
                "ok": end_2b["pose"] == "stand" and end_2b["restBlend"] <= 0.02,
            }

            # 2C: Bed interrupted during sitStateMachine climb (bedPhase == 'none')
            page.evaluate("() => { window.__physicsDebug.getRoam().enterCabin(); window.__physicsDebug.getRoam().resetAccessoryDiagnostics(); }")
            step_fast(page, 6)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed')")
            step_fast(page, 20, 33.333)
            mid_2c = page.evaluate("() => window.__GAME__.getState().roam")
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 200, 33.333)
            end_2c = page.evaluate("() => window.__GAME__.getState().roam")
            acc_2c = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            results["interrupts"]["2C_bed_mid_climb"] = {
                "midPose": mid_2c["pose"], "midBedPhase": mid_2c["bedPhase"],
                "endPose": end_2c["pose"], "endBedPhase": end_2c["bedPhase"],
                "ownership": acc_2c["ownership"], "teleportCount": acc_2c["teleportCount"],
                "maxFrameJumpMm": acc_2c["maxFrameJumpMm"],
                "ok": end_2c["pose"] == "cabin" and end_2c["bedPhase"] == "none" and acc_2c["ownership"] == {"hat": "worn", "shoeL": "worn", "shoeR": "worn"} and acc_2c["teleportCount"] == 0,
            }

            # 2D: Bed interrupted during reach_hat (bedPhase == 'removing_props', props still worn!)
            page.evaluate("() => { window.__physicsDebug.getRoam().exitCabin(); window.__physicsDebug.getRoam().enterCabin(); window.__physicsDebug.getRoam().resetAccessoryDiagnostics(); }")
            step_fast(page, 6)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed')")
            for _ in range(120):
                step_fast(page, 1, 33.333)
                if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'removing_props'"):
                    step_fast(page, 5, 33.333)
                    break
            mid_2d = page.evaluate("() => window.__GAME__.getState().roam")
            mid_acc_2d = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 260, 33.333)
            end_2d = page.evaluate("() => window.__GAME__.getState().roam")
            acc_2d = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            results["interrupts"]["2D_bed_mid_reach_hat"] = {
                "midBedPhase": mid_2d["bedPhase"], "midOwnership": mid_acc_2d["ownership"],
                "endPose": end_2d["pose"], "endBedPhase": end_2d["bedPhase"],
                "ownership": acc_2d["ownership"], "teleportCount": acc_2d["teleportCount"],
                "maxFrameJumpMm": acc_2d["maxFrameJumpMm"],
                "ok": end_2d["pose"] == "cabin" and end_2d["bedPhase"] == "none" and acc_2d["ownership"] == {"hat": "worn", "shoeL": "worn", "shoeR": "worn"} and acc_2d["teleportCount"] == 0,
            }

            # 2E: Bed interrupted while hat is in_hand_R (shoes still worn!)
            page.evaluate("() => { window.__physicsDebug.getRoam().exitCabin(); window.__physicsDebug.getRoam().enterCabin(); window.__physicsDebug.getRoam().resetAccessoryDiagnostics(); }")
            step_fast(page, 6)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed')")
            for _ in range(200):
                step_fast(page, 1, 33.333)
                own = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics().ownership")
                if own["hat"] == "in_hand_R":
                    step_fast(page, 8, 33.333)
                    break
            mid_2e = page.evaluate("() => window.__GAME__.getState().roam")
            mid_acc_2e = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 300, 33.333)
            end_2e = page.evaluate("() => window.__GAME__.getState().roam")
            acc_2e = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            results["interrupts"]["2E_bed_mid_hat_in_hand"] = {
                "midBedPhase": mid_2e["bedPhase"], "midOwnership": mid_acc_2e["ownership"],
                "endPose": end_2e["pose"], "endBedPhase": end_2e["bedPhase"],
                "ownership": acc_2e["ownership"], "teleportCount": acc_2e["teleportCount"],
                "maxFrameJumpMm": acc_2e["maxFrameJumpMm"],
                "ok": end_2e["pose"] == "cabin" and end_2e["bedPhase"] == "none" and acc_2e["ownership"] == {"hat": "worn", "shoeL": "worn", "shoeR": "worn"} and acc_2e["teleportCount"] == 0,
            }

            # 2F: Bed interrupted mid-reclining
            page.evaluate("() => { window.__physicsDebug.getRoam().exitCabin(); window.__physicsDebug.getRoam().enterCabin(); window.__physicsDebug.getRoam().resetAccessoryDiagnostics(); }")
            step_fast(page, 6)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed')")
            for _ in range(300):
                step_fast(page, 1, 33.333)
                if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'reclining'"):
                    step_fast(page, 10, 33.333)
                    break
            mid_2f = page.evaluate("() => window.__GAME__.getState().roam")
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 320, 33.333)
            end_2f = page.evaluate("() => window.__GAME__.getState().roam")
            acc_2f = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            results["interrupts"]["2F_bed_mid_reclining"] = {
                "midBedPhase": mid_2f["bedPhase"], "midRestBlend": round(mid_2f["restBlend"], 3),
                "endPose": end_2f["pose"], "endBedPhase": end_2f["bedPhase"],
                "ownership": acc_2f["ownership"], "teleportCount": acc_2f["teleportCount"],
                "maxFrameJumpMm": acc_2f["maxFrameJumpMm"],
                "ok": end_2f["pose"] == "cabin" and end_2f["bedPhase"] == "none" and acc_2f["ownership"] == {"hat": "worn", "shoeL": "worn", "shoeR": "worn"} and acc_2f["teleportCount"] == 0,
            }

            # ------------------------------------------------------------------
            # TEST 3: PLAYER 3RD-PERSON CAMERA 360-DEGREE SWEEP WHILE SEATED
            # ------------------------------------------------------------------
            page.evaluate("() => { if (window.__GAME__.getState().roam.insideCabin) window.__physicsDebug.getRoam().exitCabin(); window.__GAME__.roamFollowCam(true); }")
            step_fast(page, 8)
            for item, is_indoor in [("bench", False), ("lounge", False), ("chair", True), ("bed_sit", True)]:
                page.evaluate("([id]) => { window.__physicsDebug.getRoam().resetCameraDiagnostics(); window.__physicsDebug.getRoam().debugInteract(id); }", [item])
                step_fast(page, 110 if item == "lounge" else 90, 33.333)
                sweep = []
                for deg in range(0, 360, 30):
                    rad = math.radians(deg)
                    # Simulate player dragging OrbitControls to azimuth 'rad' at radius 3.2 (outdoor) or 2.2 (indoor)
                    page.evaluate("""([rad, isIndoor]) => {
                        const { camera, controls } = window.__GAME__.getAuditRefs();
                        const st = window.__physicsDebug.getRoam().getState();
                        const r = isIndoor ? 2.2 : 3.2;
                        const h = isIndoor ? 1.35 : 1.65;
                        camera.position.set(st.boy[0] + Math.sin(rad) * r, st.boy[1] + h, st.boy[2] + Math.cos(rad) * r);
                        controls.target.set(st.boy[0], st.boy[1] + 0.78, st.boy[2]);
                        controls.update();
                    }""", [rad, is_indoor])
                    step_fast(page, 15, 33.333)
                    cam_info = page.evaluate("""([isIndoor]) => {
                        const { camera } = window.__GAME__.getAuditRefs();
                        const roam = window.__physicsDebug.getRoam();
                        const st = roam.getState();
                        const diag = roam.getCameraDiagnostics();
                        const cp = camera.position;
                        const dist = Math.hypot(cp.x - st.boy[0], cp.y - (st.boy[1] + 0.78), cp.z - st.boy[2]);
                        const outOfCabin = isIndoor && (Math.abs(cp.x) > 2.85 || Math.abs(cp.z) > 2.25 || cp.y < 48.1 || cp.y > 51.2);
                        return { distM: +dist.toFixed(3), wallClipCount: diag.wallClipCount, occluded: diag.occluded, outOfCabin, camPos: cp.toArray().map(v => +v.toFixed(2)) };
                    }""", [is_indoor])
                    sweep.append({"deg": deg, **cam_info})
                # Also get skinned mesh audit while settled!
                sm_audit = page.evaluate("() => window.__physicsDebug.getRoam().getSkinnedMeshAudit()")
                results["skinnedMeshAudit"][item] = sm_audit
                results["camera360"][item] = {
                    "wallClipsTotal": max(s["wallClipCount"] for s in sweep),
                    "outOfCabinCount": sum(1 for s in sweep if s["outOfCabin"]),
                    "minDistM": min(s["distM"] for s in sweep),
                    "occludedAngles": [s["deg"] for s in sweep if s["occluded"]],
                    "ok": max(s["wallClipCount"] for s in sweep) == 0 and sum(1 for s in sweep if s["outOfCabin"]) == 0,
                }
                page.evaluate("() => window.__GAME__.roamStand()")
                step_fast(page, 70, 33.333)

            # Also get skinned mesh audit for campfire & bed_lie
            for item, wait_n in [("campfire", 90), ("bed", 280)]:
                page.evaluate("([id]) => window.__physicsDebug.getRoam().debugInteract(id)", [item])
                step_fast(page, wait_n, 33.333)
                results["skinnedMeshAudit"][item] = page.evaluate("() => window.__physicsDebug.getRoam().getSkinnedMeshAudit()")
                page.evaluate("() => window.__GAME__.roamStand()")
                step_fast(page, 260 if item == "bed" else 70, 33.333)

            browser.close()
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()

    results["consoleErrors"] = console_errors
    results["pageErrors"] = page_errors
    print(json.dumps(results, indent=2))
    int_ok = all(v["ok"] for v in results["interrupts"].values())
    cam_ok = all(v["wallClipsTotal"] == 0 and v.get("outOfCabinCount", 0) == 0 for v in results["camera360"].values())
    mesh_ok = all(not v["anyRealPenetration"] for v in results["skinnedMeshAudit"].values())
    nav_oob_ok = all(
        (not n["planRes"]["ok"] and n["ticksWalking"] == 0 and n["planRes"].get("reason") in ("out_of_bounds", "unwalkable_target"))
        for n in results["unreachableNav"] if n["label"] in ("deep_water_south", "deep_water_east", "far_out_of_bounds")
    )
    all_ok = int_ok and cam_ok and mesh_ok and nav_oob_ok and len(console_errors) == 0 and len(page_errors) == 0
    print(f"=== STAGE 11 ADVERSARIAL: {'PASS' if all_ok else 'FAIL'} (int={int_ok}, cam={cam_ok}, mesh={mesh_ok}, oob={nav_oob_ok}, errs={len(console_errors)+len(page_errors)}) ===", flush=True)
    if not all_ok:
        sys.exit(1)

if __name__ == "__main__":
    main()
