#!/usr/bin/env python3
"""
V4.0 Stage 14B-1: 5x Consecutive Full-Island Continuous Life-Scene Marathon Suite
- Runs 5 complete consecutive full-island loops in a SINGLE continuous browser session
  (NO page reload, NO debug teleport, NO pose snapping, NO state reset between loops).
- Verifies EVERY waypoint (<= 0.45m), EVERY action, stone-skipping throws on every loop,
  bed hat/shoes handoff, propTeleportCount == 0, boneOwnershipViolations == 0,
  debugTeleportsUsed == 0, consoleErrors == 0, pageErrors == 0, and records JS heap per loop.
- Saves report to /workspace/stage14b_acceptance/marathon_5x_report.json
"""
import json
import math
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4201
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = "/workspace/stage14b_acceptance"
REPORT_PATH = os.path.join(OUT_DIR, "marathon_5x_report.json")
NUM_LOOPS = 5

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


def get_js_heap_mb(cdp):
    metrics = cdp.send("Performance.getMetrics").get("metrics", [])
    for m in metrics:
        if m.get("name") == "JSHeapUsedSize":
            return round(m["value"] / (1024 * 1024), 2)
    return None


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    t_wall0 = time.time()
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
        "suite": "stage14b_marathon_5x",
        "numLoops": NUM_LOOPS,
        "loops": [],
        "baselineHeapMB": None,
        "debugTeleportsUsed": 0,
        "propTeleportCount": 0,
        "boneOwnershipViolations": 0,
        "nanPositionsDetected": 0,
        "consoleErrors": [],
        "pageErrors": [],
        "passed": False,
    }

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None,
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--no-sandbox",
                    "--enable-precise-memory-info",
                ],
            )
            ctx = browser.new_context(viewport={"width": 1280, "height": 720})
            ctx.add_init_script(INIT_VIRTUAL_CLOCK)
            page = ctx.new_page()
            cdp = ctx.new_cdp_session(page)
            cdp.send("Performance.enable")
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
            for _ in range(450):
                ready = page.evaluate("() => { window.__stepFrame(33.333); return Boolean(window.__GAME__?.isReady?.()); }")
                if ready:
                    break
                time.sleep(0.03)

            # Instrument debug teleport counters (MUST stay 0 throughout all 5 loops)
            page.evaluate("""() => {
                window.__debugTeleportsUsed = 0;
                const origGameTp = window.__GAME__.roamTeleport;
                window.__GAME__.roamTeleport = (...args) => {
                    window.__debugTeleportsUsed++;
                    return origGameTp(...args);
                };
                const roam = window.__physicsDebug.getRoam();
                const origRoamTp = roam.debugTeleport;
                roam.debugTeleport = (...args) => {
                    window.__debugTeleportsUsed++;
                    return origRoamTp(...args);
                };
                window.__GAME__.setPreset('hero', true);
                window.__GAME__.roamFollowCam(true);
                roam.resetAccessoryDiagnostics();
            }""")
            step_fast(page, 10, 33.333)
            report["baselineHeapMB"] = get_js_heap_mb(cdp)
            print(f"[MARATHON] Ready. Baseline JS heap = {report['baselineHeapMB']} MB", flush=True)

            total_sim_ticks = 0
            nan_count = 0

            def check_finite():
                nonlocal nan_count
                pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                if not all(isinstance(v, (int, float)) and math.isfinite(v) for v in pos):
                    nan_count += 1
                return pos

            def adv(n):
                nonlocal total_sim_ticks
                step_fast(page, n, 33.333)
                total_sim_ticks += n

            def walk_to(tx, tz, max_ticks=500, tol=0.45):
                nonlocal total_sim_ticks
                page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [tx, tz])
                for _ in range(max_ticks):
                    step_fast(page, 1, 33.333)
                    total_sim_ticks += 1
                    pos = check_finite()
                    dist = math.hypot(pos[0] - tx, pos[2] - tz)
                    if dist <= tol:
                        return round(dist, 3)
                pos = check_finite()
                return round(math.hypot(pos[0] - tx, pos[2] - tz), 3)

            def wait_stand(max_t=160):
                page.evaluate("() => window.__GAME__.roamStand()")
                for _ in range(max_t):
                    adv(1)
                    p_now = page.evaluate("() => window.__GAME__.getState().roam.pose")
                    if p_now in ("stand", "cabin"):
                        adv(4)
                        return p_now
                return page.evaluate("() => window.__GAME__.getState().roam.pose")

            for loop_idx in range(1, NUM_LOOPS + 1):
                loop_t0 = total_sim_ticks
                segments = []

                # Seg 1: Beach walk
                d1 = walk_to(0.0, 9.2, 260)
                segments.append({"seg": "1_beach_walk", "dist": d1, "ok": d1 <= 0.45})

                # Seg 2: Wooden dock stone-skipping (real throw & skips on EVERY loop!)
                d2 = walk_to(0.0, 14.8, 260)
                pre_score = page.evaluate("() => window.__GAME__.getState().score")
                page.evaluate("() => { window.__GAME__.setPreset('aim', true); window.__GAME__.triggerSweetThrow(0.14, 0.78); }")
                adv(120)
                sk = page.evaluate("() => ({ skips: window.__GAME__.getState().skips, score: window.__GAME__.getState().score })")
                page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(true); }")
                adv(6)
                seg2_ok = d2 <= 0.45 and sk["skips"] >= 1 and sk["score"] > pre_score
                segments.append({
                    "seg": "2_pier_stone_skipping",
                    "dist": d2,
                    "skips": sk["skips"],
                    "scoreDelta": sk["score"] - pre_score,
                    "ok": seg2_ok,
                })

                # Seg 3: Leave dock -> Seaside bench climb-sit -> rest -> stand
                d3 = walk_to(2.64, 8.26, 360)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bench', { keepPos: true })")
                adv(95)
                p3 = page.evaluate("() => window.__GAME__.getState().roam.pose")
                p3_after = wait_stand()
                segments.append({
                    "seg": "3_seaside_bench",
                    "dist": d3,
                    "settledPose": p3,
                    "exitPose": p3_after,
                    "ok": d3 <= 0.45 and p3 == "sit" and p3_after == "stand",
                })

                # Seg 4: Campfire log sit -> stand
                d4 = walk_to(-5.60, 6.45, 450)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('campfire', { keepPos: true })")
                adv(95)
                p4 = page.evaluate("() => window.__GAME__.getState().roam.pose")
                p4_after = wait_stand()
                segments.append({
                    "seg": "4_campfire_log",
                    "dist": d4,
                    "settledPose": p4,
                    "exitPose": p4_after,
                    "ok": d4 <= 0.45 and p4 == "warm" and p4_after == "stand",
                })

                # Seg 5: Beach lounger enter -> lie -> rest -> exit
                lounge_app = page.evaluate("""() => {
                    const f = window.__GAME__.getAuditRefs().modularIsland.loungeChair;
                    const yaw = f.rotation.y - 0.0637;
                    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
                    const fx = Math.sin(yaw), fz = Math.cos(yaw);
                    return [f.position.x + rx * 0.84 + fx * 0.38, f.position.z + rz * 0.84 + fz * 0.38];
                }""")
                d5 = walk_to(lounge_app[0], lounge_app[1], 480)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge', { keepPos: true })")
                adv(120)
                p5 = page.evaluate("() => window.__GAME__.getState().roam.pose")
                p5_after = wait_stand()
                segments.append({
                    "seg": "5_beach_lounger",
                    "dist": d5,
                    "settledPose": p5,
                    "exitPose": p5_after,
                    "ok": d5 <= 0.45 and p5 == "lounge" and p5_after == "stand",
                })

                # Seg 6: Climb stone stairs -> cabin porch
                d6_base = walk_to(0.0, 0.85, 380)
                d6_top = walk_to(0.0, -4.35, 340)
                d6_porch = walk_to(4.95, 3.45, 540)
                segments.append({
                    "seg": "6_climb_stairs_and_porch",
                    "baseDist": d6_base,
                    "topDist": d6_top,
                    "porchDist": d6_porch,
                    "ok": d6_base <= 0.45 and d6_top <= 0.45 and d6_porch <= 0.45,
                })

                # Seg 7: Enter cabin -> cabin desk chair sit -> stand
                page.evaluate("() => window.__physicsDebug.getRoam().enterCabin()")
                adv(18)
                chair_xy = page.evaluate("""() => {
                    const c = window.__GAME__.getAuditRefs().cabinInterior.spots.chair;
                    return [c.x - 0.54, c.z + 0.10];
                }""")
                d7 = walk_to(chair_xy[0], chair_xy[1], 240, tol=0.35)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('chair', { keepPos: true })")
                adv(95)
                p7 = page.evaluate("() => window.__GAME__.getState().roam.pose")
                p7_after = wait_stand()
                segments.append({
                    "seg": "7_cabin_desk_chair",
                    "dist": d7,
                    "settledPose": p7,
                    "exitPose": p7_after,
                    "ok": d7 <= 0.35 and p7 == "sit" and p7_after == "cabin",
                })

                # Seg 8: Remove hat & shoes -> climb bed -> sleep -> wake -> put on shoes & hat
                bed_xy = page.evaluate("""() => {
                    const b = window.__GAME__.getAuditRefs().cabinInterior.spots.bedSit;
                    return [b.x + 0.35, b.z + 0.10];
                }""")
                d8 = walk_to(bed_xy[0], bed_xy[1], 280, tol=0.45)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed', { keepPos: true })")
                for _ in range(360):
                    adv(1)
                    if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'sleeping'"):
                        adv(10)
                        break
                acc_s = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
                st_s = page.evaluate("() => window.__GAME__.getState().roam")
                page.evaluate("() => window.__GAME__.roamStand()")
                for _ in range(360):
                    adv(1)
                    if page.evaluate("() => window.__GAME__.getState().roam.pose === 'cabin'"):
                        adv(8)
                        break
                acc_w = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
                st_w = page.evaluate("() => window.__GAME__.getState().roam")
                seg8_ok = (
                    d8 <= 0.45
                    and st_s["pose"] == "lie"
                    and st_s["bedPhase"] == "sleeping"
                    and acc_s["ownership"] == {"hat": "placed_bedside", "shoeL": "placed_bedside", "shoeR": "placed_bedside"}
                    and acc_w["ownership"] == {"hat": "worn", "shoeL": "worn", "shoeR": "worn"}
                    and acc_w["teleportCount"] == 0
                    and st_w["pose"] == "cabin"
                )
                segments.append({
                    "seg": "8_bed_sleep_wake_props",
                    "dist": d8,
                    "sleepPhase": st_s["bedPhase"],
                    "sleepOwnership": acc_s["ownership"],
                    "wakeOwnership": acc_w["ownership"],
                    "maxFrameJumpMm": acc_w["maxFrameJumpMm"],
                    "propTeleportCount": acc_w["teleportCount"],
                    "ok": seg8_ok,
                })

                # Seg 9: Walk to cabin door -> exit cabin -> descend stone stairs -> return to beach
                door_xy = page.evaluate("""() => {
                    const d = window.__GAME__.getAuditRefs().cabinInterior.spots.door;
                    return [d.x, d.z - 0.12];
                }""")
                d9_door = walk_to(door_xy[0], door_xy[1], 260, tol=0.45)
                page.evaluate("() => window.__physicsDebug.getRoam().exitCabin()")
                adv(18)
                d9_top = walk_to(0.0, -4.2, 540)
                d9_bot = walk_to(0.0, 0.85, 340)
                d9_beach = walk_to(0.0, 7.2, 340)
                segments.append({
                    "seg": "9_exit_descend_beach",
                    "doorDist": d9_door,
                    "topDist": d9_top,
                    "botDist": d9_bot,
                    "beachDist": d9_beach,
                    "ok": d9_door <= 0.45 and d9_top <= 0.45 and d9_bot <= 0.45 and d9_beach <= 0.45,
                })

                heap_mb = get_js_heap_mb(cdp)
                bone_diag = page.evaluate("() => window.__physicsDebug.getRoam().getBoneOwnership()")
                acc_diag = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
                tp_used = page.evaluate("() => window.__debugTeleportsUsed")
                loop_ok = all(s["ok"] for s in segments)
                loop_entry = {
                    "loop": loop_idx,
                    "simTicks": total_sim_ticks - loop_t0,
                    "simSec": round((total_sim_ticks - loop_t0) / 30.0, 2),
                    "jsHeapMB": heap_mb,
                    "debugTeleportsUsed": tp_used,
                    "propTeleportCount": acc_diag["teleportCount"],
                    "boneOwnershipViolations": int((bone_diag or {}).get("boneOwnershipViolations", 0)),
                    "allSegmentsPassed": loop_ok,
                    "segments": segments,
                }
                report["loops"].append(loop_entry)
                failed_segs = [s["seg"] for s in segments if not s["ok"]]
                print(
                    f"[MARATHON LOOP {loop_idx}/{NUM_LOOPS}] "
                    f"{'PASS' if loop_ok else 'FAIL'} | sim={loop_entry['simSec']}s | heap={heap_mb}MB | "
                    f"tp={tp_used} | propTp={acc_diag['teleportCount']} | boneViol={loop_entry['boneOwnershipViolations']}"
                    + (f" | failed={failed_segs}" if failed_segs else ""),
                    flush=True,
                )

            final_bone = page.evaluate("() => window.__physicsDebug.getRoam().getBoneOwnership()")
            final_acc = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            report["debugTeleportsUsed"] = page.evaluate("() => window.__debugTeleportsUsed")
            report["propTeleportCount"] = int(final_acc["teleportCount"])
            report["boneOwnershipViolations"] = int((final_bone or {}).get("boneOwnershipViolations", 0))
            report["boneViolationLog"] = (final_bone or {}).get("violationLog", [])
            report["nanPositionsDetected"] = nan_count
            report["totalSimTicks"] = total_sim_ticks
            report["totalSimSec"] = round(total_sim_ticks / 30.0, 2)
            report["wallSec"] = round(time.time() - t_wall0, 2)
            browser.close()
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()

    report["consoleErrors"] = console_errors
    report["pageErrors"] = page_errors
    all_loops_ok = len(report["loops"]) == NUM_LOOPS and all(l["allSegmentsPassed"] for l in report["loops"])
    report["passed"] = (
        all_loops_ok
        and report["debugTeleportsUsed"] == 0
        and report["propTeleportCount"] == 0
        and report["boneOwnershipViolations"] == 0
        and report["nanPositionsDetected"] == 0
        and len(console_errors) == 0
        and len(page_errors) == 0
    )

    with open(REPORT_PATH, "w") as f:
        json.dump(report, f, indent=2)

    print(
        f"=== STAGE 14B MARATHON 5x: {'PASS' if report['passed'] else 'FAIL'} "
        f"(loops={sum(1 for l in report['loops'] if l['allSegmentsPassed'])}/{NUM_LOOPS}, "
        f"tp={report['debugTeleportsUsed']}, propTp={report['propTeleportCount']}, "
        f"boneViol={report['boneOwnershipViolations']}, errs={len(console_errors)+len(page_errors)}, "
        f"wall={report['wallSec']}s) ===",
        flush=True,
    )
    if not report["passed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
