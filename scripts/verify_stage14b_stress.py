#!/usr/bin/env python3
"""
V4.0 Stage 14B-1: 10-Seed Randomized Player Stress Test (seed = 1001..1010)
Exercises chaotic player operations across 10 deterministic seeds:
  1. Mid-walk sudden direction reversals & rapid stop-start bursts
  2. Requesting stand mid-sit & requesting move mid-stand
  3. Repeated furniture clicks / spam interactions
  4. Targeting unreachable water / obstacle points (clean reject/replan, never stuck/teleport)
  5. Tight-space turns inside the cabin
  6. Mid-stair stop & mid-stair reversal (ascend -> reverse -> descend -> ascend)
  7. Repeated cabin enter/exit
  8. Repeated hat/shoe & bed sleep/wake mid-transition interrupts
  9. Repeated stone-skipping throws
Verifies: 0 stuck states, 0 prop duplicates/losses/teleports, 0 bone ownership violations,
0 NaN/Infinity positions, 0 console/page errors.
Saves report + any failure repros to /workspace/stage14b_acceptance/stress_10seed_report.json
"""
import json
import math
import os
import random
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4202
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = "/workspace/stage14b_acceptance"
REPORT_PATH = os.path.join(OUT_DIR, "stress_10seed_report.json")
SEEDS = list(range(1001, 1011))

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


def check_invariants(page, seed, op_name, failures):
    snap = page.evaluate("""() => {
        const st = window.__GAME__.getState().roam;
        const roam = window.__physicsDebug.getRoam();
        const bone = roam.getBoneOwnership() || {};
        const acc = roam.getAccessoryDiagnostics() || {};
        const accState = roam.getAccessoryState ? roam.getAccessoryState() : null;
        return {
            boy: st.boy,
            yaw: st.yaw,
            pose: st.pose,
            bedPhase: st.bedPhase,
            insideCabin: st.insideCabin,
            walking: st.walking,
            restBlend: st.restBlend,
            boneViolations: bone.boneOwnershipViolations || 0,
            propTeleportCount: acc.teleportCount || 0,
            ownership: acc.ownership || {},
            duplicateCount: acc.duplicateCount || 0,
            lostCount: acc.lostCount || 0,
            accState,
        };
    }""")
    pos = snap["boy"]
    finite_ok = all(isinstance(v, (int, float)) and math.isfinite(v) for v in pos) and math.isfinite(snap["yaw"])
    if not finite_ok:
        failures.append({"seed": seed, "op": op_name, "kind": "nan_position", "snap": snap})
    if snap["boneViolations"] > 0:
        failures.append({"seed": seed, "op": op_name, "kind": "bone_ownership_violation", "count": snap["boneViolations"]})
    if snap["propTeleportCount"] > 0:
        failures.append({"seed": seed, "op": op_name, "kind": "prop_teleport", "count": snap["propTeleportCount"], "ownership": snap["ownership"]})
    if snap["duplicateCount"] > 0 or snap["lostCount"] > 0:
        failures.append({"seed": seed, "op": op_name, "kind": "prop_duplicate_or_loss", "dup": snap["duplicateCount"], "lost": snap["lostCount"]})
    return snap


def wait_settled_stand(page, max_ticks=220):
    page.evaluate("() => window.__GAME__.roamStand()")
    for _ in range(max_ticks):
        step_fast(page, 1, 33.333)
        st = page.evaluate("() => window.__GAME__.getState().roam")
        if st["pose"] in ("stand", "cabin") and st["bedPhase"] == "none" and st["restBlend"] <= 0.03:
            step_fast(page, 4, 33.333)
            return True, st
    return False, page.evaluate("() => window.__GAME__.getState().roam")


def run_seed(browser, seed):
    rng = random.Random(seed)
    t0 = time.time()
    ctx = browser.new_context(viewport={"width": 1280, "height": 720})
    ctx.add_init_script(INIT_VIRTUAL_CLOCK)
    page = ctx.new_page()
    console_errors = []
    page_errors = []
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: page_errors.append(str(e)))

    failures = []
    ops_run = []
    total_ticks = 0

    def adv(n):
        nonlocal total_ticks
        step_fast(page, n, 33.333)
        total_ticks += n

    try:
        page.goto(f"{BASE_URL}/?roam=1", wait_until="domcontentloaded", timeout=30000)
        for _ in range(450):
            if page.evaluate("() => { window.__stepFrame(33.333); return Boolean(window.__GAME__?.isReady?.()); }"):
                break
            time.sleep(0.03)

        page.evaluate("""() => {
            window.__debugTeleportsUsed = 0;
            const origGameTp = window.__GAME__.roamTeleport;
            window.__GAME__.roamTeleport = (...args) => { window.__debugTeleportsUsed++; return origGameTp(...args); };
            const roam = window.__physicsDebug.getRoam();
            const origRoamTp = roam.debugTeleport;
            roam.debugTeleport = (...args) => { window.__debugTeleportsUsed++; return origRoamTp(...args); };
            window.__GAME__.setPreset('hero', true);
            window.__GAME__.roamFollowCam(true);
            roam.resetAccessoryDiagnostics();
        }""")
        adv(8)

        # --- OP 1: Mid-walk sudden direction reversals & rapid stop-start bursts ---
        beach_pts = [
            (0.0, 9.2), (-2.2, 8.5), (2.2, 9.6), (-1.5, 11.2), (1.8, 7.8), (0.0, 8.4)
        ]
        rng.shuffle(beach_pts)
        for i, (tx, tz) in enumerate(beach_pts[:4]):
            page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [tx, tz])
            adv(rng.randint(8, 22))
            # Sudden reverse or stop-start burst
            if i % 2 == 0:
                page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [-tx * 0.7, max(6.5, min(11.5, tz - 1.5))])
                adv(rng.randint(8, 18))
            else:
                page.evaluate("() => window.__GAME__.roamStand()")
                adv(rng.randint(4, 10))
                page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [tx, tz])
                adv(rng.randint(10, 20))
        check_invariants(page, seed, "1_walk_reversals_stop_start", failures)
        ops_run.append("1_walk_reversals_stop_start")

        # --- OP 2: Targeting unreachable water / obstacle points ---
        unreachable = [
            ("deep_water_south", [0.0, 35.0]),
            ("deep_water_east", [28.0, 8.0]),
            ("cliff_rock_ne", [9.5, -7.5]),
            ("far_oob", [-40.0, -40.0]),
        ]
        chosen_unreach = rng.sample(unreachable, 2)
        for u_label, (ux, uz) in chosen_unreach:
            prev_pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            window_start_pos = prev_pos
            page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [ux, uz])
            max_jump = 0.0
            marched_in_place = False
            for tick_i in range(1, 211):
                adv(1)
                st = page.evaluate("() => window.__GAME__.getState().roam")
                pos = st["boy"]
                jump = math.hypot(pos[0] - prev_pos[0], pos[2] - prev_pos[2])
                if jump > max_jump:
                    max_jump = jump
                prev_pos = pos
                if not st["nav"]["active"] and not st["walking"]:
                    break
                # Check every 70 ticks (~2.3s): if still nav.active, must be making genuine progress (never marching in place!)
                if tick_i % 70 == 0:
                    prog = math.hypot(pos[0] - window_start_pos[0], pos[2] - window_start_pos[2])
                    if prog < 0.15:
                        marched_in_place = True
                        break
                    window_start_pos = pos
            end_st = page.evaluate("() => window.__GAME__.getState().roam")
            if marched_in_place:
                failures.append({"seed": seed, "op": f"2_unreachable_{u_label}", "kind": "marching_in_place", "nav": end_st["nav"]})
            elif u_label != "cliff_rock_ne" and (end_st["nav"]["active"] or end_st["walking"]):
                failures.append({"seed": seed, "op": f"2_unreachable_{u_label}", "kind": "failed_reject_oob_water", "nav": end_st["nav"]})
            if max_jump > 0.35:
                failures.append({"seed": seed, "op": f"2_unreachable_{u_label}", "kind": "spatial_jump", "maxJumpM": round(max_jump, 4)})
            # Stop any replanned long walk before moving to next op
            page.evaluate("() => window.__GAME__.roamStand()")
            adv(4)
        check_invariants(page, seed, "2_unreachable_targets", failures)
        ops_run.append("2_unreachable_targets")

        # --- OP 3: Repeated stone-skipping throws on wooden dock ---
        # Walk to dock
        page.evaluate("() => window.__GAME__.roamWalkTo(0.0, 14.8)")
        for _ in range(380):
            adv(1)
            pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            if math.hypot(pos[0] - 0.0, pos[2] - 14.8) <= 0.55:
                break
        num_throws = rng.randint(2, 3)
        for ti in range(num_throws):
            yaw = round(rng.uniform(-0.12, 0.22), 3)
            pwr = round(rng.uniform(0.68, 0.84), 3)
            page.evaluate("([y, p]) => { window.__GAME__.setPreset('aim', true); window.__GAME__.triggerSweetThrow(y, p); }", [yaw, pwr])
            adv(rng.randint(55, 95))
        page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(true); }")
        adv(6)
        check_invariants(page, seed, "3_repeated_stone_skipping", failures)
        ops_run.append("3_repeated_stone_skipping")

        # --- OP 4: Requesting stand mid-sit, move mid-stand & spam furniture clicks (bench / campfire / lounger) ---
        outdoor_furn = [
            ("bench", (2.64, 8.26)),
            ("campfire", (-5.60, 6.45)),
            ("lounge", None),
        ]
        rng.shuffle(outdoor_furn)
        for fid, approach in outdoor_furn[:2]:
            if approach is None:
                approach = page.evaluate("""() => {
                    const f = window.__GAME__.getAuditRefs().modularIsland.loungeChair;
                    const yaw = f.rotation.y - 0.0637;
                    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
                    const fx = Math.sin(yaw), fz = Math.cos(yaw);
                    return [f.position.x + rx * 0.84 + fx * 0.38, f.position.z + rz * 0.84 + fz * 0.38];
                }""")
            page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", list(approach))
            for _ in range(420):
                adv(1)
                pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                if math.hypot(pos[0] - approach[0], pos[2] - approach[1]) <= 0.55:
                    break
            # Spam click furniture twice rapidly, interrupt mid-sit, request walk mid-stand!
            page.evaluate("(id) => window.__physicsDebug.getRoam().debugInteract(id, { keepPos: true })", fid)
            adv(rng.randint(5, 14))
            page.evaluate("(id) => window.__physicsDebug.getRoam().debugInteract(id, { keepPos: true })", fid)
            adv(rng.randint(15, 38))
            page.evaluate("() => window.__GAME__.roamStand()")
            adv(rng.randint(8, 20))
            # Request move mid-stand!
            page.evaluate("() => window.__GAME__.roamWalkTo(0.0, 8.5)")
            adv(20)
            ok_stand, end_st = wait_settled_stand(page, 180)
            if not ok_stand:
                failures.append({"seed": seed, "op": f"4_furn_interrupt_{fid}", "kind": "stuck_after_interrupt", "state": end_st})
        check_invariants(page, seed, "4_furniture_spam_and_interrupts", failures)
        ops_run.append("4_furniture_spam_and_interrupts")

        # --- OP 5: Mid-stair stop & mid-stair reversal (ascend -> stop -> reverse -> descend -> ascend) ---
        page.evaluate("() => window.__GAME__.roamWalkTo(0.0, 0.85)")
        for _ in range(380):
            adv(1)
            pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            if math.hypot(pos[0] - 0.0, pos[2] - 0.85) <= 0.55:
                break
        # Ascend partway up stairs
        page.evaluate("() => window.__GAME__.roamWalkTo(0.0, -4.35)")
        adv(rng.randint(45, 75))
        # Mid-stair stop
        page.evaluate("() => window.__GAME__.roamStand()")
        adv(rng.randint(10, 22))
        # Reverse to descend back toward bottom
        page.evaluate("() => window.__GAME__.roamWalkTo(0.0, 0.85)")
        adv(rng.randint(35, 65))
        # Reverse again and finish ascending to top
        page.evaluate("() => window.__GAME__.roamWalkTo(0.0, -4.35)")
        reached_top = False
        for _ in range(380):
            adv(1)
            pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            if math.hypot(pos[0] - 0.0, pos[2] - (-4.35)) <= 0.55:
                reached_top = True
                break
        if not reached_top:
            failures.append({"seed": seed, "op": "5_mid_stair_reversal", "kind": "failed_reach_stair_top"})
        check_invariants(page, seed, "5_mid_stair_stop_and_reversal", failures)
        ops_run.append("5_mid_stair_stop_and_reversal")

        # --- OP 6: Walk to porch & repeated cabin enter/exit ---
        page.evaluate("() => window.__GAME__.roamWalkTo(4.95, 3.45)")
        for _ in range(520):
            adv(1)
            pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            if math.hypot(pos[0] - 4.95, pos[2] - 3.45) <= 0.55:
                break
        for _ in range(2):
            page.evaluate("() => window.__physicsDebug.getRoam().enterCabin()")
            adv(rng.randint(10, 18))
            page.evaluate("() => window.__physicsDebug.getRoam().exitCabin()")
            adv(rng.randint(10, 18))
        # Enter cabin for indoor stress ops
        page.evaluate("() => window.__physicsDebug.getRoam().enterCabin()")
        adv(14)
        check_invariants(page, seed, "6_repeated_cabin_enter_exit", failures)
        ops_run.append("6_repeated_cabin_enter_exit")

        # --- OP 7: Tight-space turns inside cabin + chair spam ---
        cabin_pts = [(0.0, 0.2), (-0.5, 0.6), (0.4, 0.8), (-0.3, -0.2), (0.2, 0.4)]
        rng.shuffle(cabin_pts)
        for cx, cz in cabin_pts[:4]:
            page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [cx, cz])
            adv(rng.randint(12, 24))
        # Cabin desk chair spam & interrupt
        chair_xy = page.evaluate("""() => {
            const c = window.__GAME__.getAuditRefs().cabinInterior.spots.chair;
            return [c.x - 0.54, c.z + 0.10];
        }""")
        page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", chair_xy)
        for _ in range(220):
            adv(1)
            pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            if math.hypot(pos[0] - chair_xy[0], pos[2] - chair_xy[1]) <= 0.45:
                break
        page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('chair', { keepPos: true })")
        adv(rng.randint(18, 45))
        ok_chair, end_st = wait_settled_stand(page, 180)
        if not ok_chair:
            failures.append({"seed": seed, "op": "7_cabin_chair_interrupt", "kind": "stuck_chair", "state": end_st})
        check_invariants(page, seed, "7_cabin_tight_turns_chair", failures)
        ops_run.append("7_cabin_tight_turns_chair")

        # --- OP 8: Repeated hat/shoe & bed sleep/wake mid-transition interrupts ---
        bed_xy = page.evaluate("""() => {
            const b = window.__GAME__.getAuditRefs().cabinInterior.spots.bedSit;
            return [b.x + 0.35, b.z + 0.10];
        }""")
        page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", bed_xy)
        for _ in range(240):
            adv(1)
            pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
            if math.hypot(pos[0] - bed_xy[0], pos[2] - bed_xy[1]) <= 0.50:
                break

        # Interrupt at 2 distinct random phases (early climb/reach_hat AND mid-prop/sleep)
        interrupt_ticks = [rng.randint(18, 65), rng.randint(100, 210)]
        for idx, itick in enumerate(interrupt_ticks):
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed', { keepPos: true })")
            adv(itick)
            mid_st = page.evaluate("() => window.__GAME__.getState().roam")
            ok_wake, end_st = wait_settled_stand(page, 340)
            acc = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
            if not ok_wake:
                failures.append({
                    "seed": seed, "op": f"8_bed_interrupt_{idx}_t{itick}",
                    "kind": "stuck_bed_interrupt", "midBedPhase": mid_st["bedPhase"], "endState": end_st
                })
            if acc["ownership"] != {"hat": "worn", "shoeL": "worn", "shoeR": "worn"}:
                failures.append({
                    "seed": seed, "op": f"8_bed_interrupt_{idx}_t{itick}",
                    "kind": "prop_ownership_corrupted", "midBedPhase": mid_st["bedPhase"], "ownership": acc["ownership"]
                })
            if acc["teleportCount"] > 0:
                failures.append({
                    "seed": seed, "op": f"8_bed_interrupt_{idx}_t{itick}",
                    "kind": "prop_teleport", "count": acc["teleportCount"]
                })
        check_invariants(page, seed, "8_bed_prop_interrupts", failures)
        ops_run.append("8_bed_prop_interrupts")

        # Final summary for this seed
        final_bone = page.evaluate("() => window.__physicsDebug.getRoam().getBoneOwnership()")
        final_acc = page.evaluate("() => window.__physicsDebug.getRoam().getAccessoryDiagnostics()")
        tp_used = page.evaluate("() => window.__debugTeleportsUsed")
        if tp_used > 0:
            failures.append({"seed": seed, "op": "final", "kind": "debug_teleport_used", "count": tp_used})
        if console_errors:
            failures.append({"seed": seed, "op": "final", "kind": "console_errors", "errors": console_errors})
        if page_errors:
            failures.append({"seed": seed, "op": "final", "kind": "page_errors", "errors": page_errors})

        return {
            "seed": seed,
            "opsRun": ops_run,
            "simTicks": total_ticks,
            "simSec": round(total_ticks / 30.0, 2),
            "wallSec": round(time.time() - t0, 2),
            "debugTeleportsUsed": tp_used,
            "propTeleportCount": int(final_acc["teleportCount"]),
            "finalOwnership": final_acc["ownership"],
            "boneOwnershipViolations": int((final_bone or {}).get("boneOwnershipViolations", 0)),
            "consoleErrors": len(console_errors),
            "pageErrors": len(page_errors),
            "failures": failures,
            "passed": len(failures) == 0,
        }
    finally:
        ctx.close()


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

    seed_results = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None,
                headless=True,
                args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-sandbox"],
            )
            for seed in SEEDS:
                r = run_seed(browser, seed)
                seed_results.append(r)
                print(
                    f"[STRESS SEED {seed}] {'PASS' if r['passed'] else 'FAIL'} | "
                    f"sim={r['simSec']}s | wall={r['wallSec']}s | propTp={r['propTeleportCount']} | "
                    f"boneViol={r['boneOwnershipViolations']} | fails={len(r['failures'])}",
                    flush=True,
                )
                if r["failures"]:
                    print("   FAILURE REPRO:", json.dumps(r["failures"], indent=2), flush=True)
            browser.close()
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()

    passed_count = sum(1 for r in seed_results if r["passed"])
    report = {
        "suite": "stage14b_stress_10seed",
        "seeds": SEEDS,
        "passedSeeds": passed_count,
        "totalSeeds": len(SEEDS),
        "totalFailures": sum(len(r["failures"]) for r in seed_results),
        "wallSec": round(time.time() - t_wall0, 2),
        "passed": passed_count == len(SEEDS),
        "results": seed_results,
    }
    with open(REPORT_PATH, "w") as f:
        json.dump(report, f, indent=2)

    print(
        f"=== STAGE 14B STRESS 10-SEED: {'PASS' if report['passed'] else 'FAIL'} "
        f"({passed_count}/{len(SEEDS)} seeds, fails={report['totalFailures']}, wall={report['wallSec']}s) ===",
        flush=True,
    )
    if not report["passed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
