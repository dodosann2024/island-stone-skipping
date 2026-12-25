#!/usr/bin/env python3
"""
V4.0 Stage 14B-2: REAL 30-Minute Continuous Soak Stability Test
- Launches a SINGLE live Chromium session against Vite dev server and runs
  continuously for >= 1,800.0 real wall-clock seconds (30.0 minutes) WITHOUT
  reloading the page, teleporting, or resetting character state.
- Continuously cycles realistic full-island gameplay loops:
    beach walk -> pier stone-skipping -> seaside bench -> campfire log ->
    beach lounger -> stone stairs -> cabin chair -> bed sleep/wake with
    hat/shoes handoff -> cabin exit -> stone stairs -> beach
  interspersed with periodic camera orbits and High/Medium/Low quality-tier checks.
- Records 30 checkpoints (every 60 real wall-clock seconds) capturing:
    elapsedWallSeconds, simSeconds, completedLoops, renderedFrames,
    performance.memory (usedJSHeapSize MB, totalJSHeapSize MB),
    renderer.info.memory (geometries, textures),
    boneOwnershipViolations, propTeleportCount, debugTeleportsUsed,
    consoleErrors, pageErrors, stuckCount, propUniquenessOk (1 hat, 1 L shoe, 1 R shoe).
- Saves full telemetry to /workspace/stage14b_acceptance/soak_30min_report.json.
"""
import json
import math
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4205
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = "/workspace/stage14b_acceptance"
REPORT_PATH = os.path.join(OUT_DIR, "soak_30min_report.json")
TARGET_WALL_SEC = float(os.environ.get("SOAK_WALL_SEC", "1800.0"))
CHECKPOINT_INTERVAL_SEC = 60.0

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


def wait_for_server(url, timeout=30.0):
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


def step_sim(page, n, dt_ms=33.333, render_every=12):
    """Advance n simulation ticks, performing real WebGL renders every render_every ticks."""
    return page.evaluate("""([n, dt, renderEvery]) => {
        const { renderer } = window.__GAME__.getAuditRefs();
        const origR = renderer.render.bind(renderer);
        const origC = renderer.copyFramebufferToTexture.bind(renderer);
        let rendered = 0;
        for (let i = 0; i < n; i++) {
            const doRender = (renderEvery > 0 && ((i + 1) % renderEvery === 0));
            if (doRender) {
                renderer.render = origR;
                renderer.copyFramebufferToTexture = origC;
                window.__stepFrame(dt);
                rendered++;
            } else {
                renderer.render = () => {};
                renderer.copyFramebufferToTexture = () => {};
                window.__stepFrame(dt);
            }
        }
        renderer.render = origR;
        renderer.copyFramebufferToTexture = origC;
        return rendered;
    }""", [n, dt_ms, render_every])


def collect_telemetry(page, cdp):
    """Collect JS heap, WebGL renderer.info.memory, prop uniqueness, and invariant counters."""
    data = page.evaluate("""() => {
        const { renderer, scene } = window.__GAME__.getAuditRefs();
        const roam = window.__physicsDebug.getRoam();
        const bone = roam.getBoneOwnership() || {};
        const acc = roam.getAccessoryDiagnostics() || {};
        const st = window.__GAME__.getState();
        const pm = performance.memory || null;

        // Prop uniqueness verification:
        // Exactly 1 hat, 1 shoeL, 1 shoeR across worn + placed_bedside + in_hand states,
        // and no duplicate prop meshes in scene.
        const ow = acc.ownership || {};
        const validStates = new Set(["worn", "in_hand_L", "in_hand_R", "placed_bedside"]);
        const statesValid = (
            validStates.has(ow.hat) &&
            validStates.has(ow.shoeL) &&
            validStates.has(ow.shoeR)
        );
        let placedHatCount = 0;
        let placedShoeLCount = 0;
        let placedShoeRCount = 0;
        scene.traverse((obj) => {
            if (!obj || !obj.name) return;
            if (obj.name === "AccessoryHatProp") placedHatCount++;
            else if (obj.name === "AccessoryShoeLProp") placedShoeLCount++;
            else if (obj.name === "AccessoryShoeRProp") placedShoeRCount++;
        });
        const uniqueCountsOk = (placedHatCount <= 1 && placedShoeLCount <= 1 && placedShoeRCount <= 1);

        return {
            usedJSHeapMB: pm ? +(pm.usedJSHeapSize / (1024 * 1024)).toFixed(2) : null,
            totalJSHeapMB: pm ? +(pm.totalJSHeapSize / (1024 * 1024)).toFixed(2) : null,
            geometries: renderer.info.memory.geometries,
            textures: renderer.info.memory.textures,
            boneOwnershipViolations: Number(bone.boneOwnershipViolations || 0),
            propTeleportCount: Number(acc.teleportCount || 0),
            debugTeleportsUsed: Number(window.__debugTeleportsUsed || 0),
            ownership: ow,
            propUniquenessOk: Boolean(statesValid && uniqueCountsOk),
            pose: st.roam ? st.roam.pose : null,
            boy: st.roam ? st.roam.boy : null,
            qualityTier: window.__GAME__.getQualityTier(),
        };
    }""")
    if data["usedJSHeapMB"] is None:
        metrics = cdp.send("Performance.getMetrics").get("metrics", [])
        for m in metrics:
            if m.get("name") == "JSHeapUsedSize":
                data["usedJSHeapMB"] = round(m["value"] / (1024 * 1024), 2)
            elif m.get("name") == "JSHeapTotalSize":
                data["totalJSHeapMB"] = round(m["value"] / (1024 * 1024), 2)
    return data


def compute_ols_slope(xs, ys):
    n = len(xs)
    if n < 2:
        return 0.0
    mx = sum(xs) / n
    my = sum(ys) / n
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = sum((x - mx) ** 2 for x in xs)
    return (num / den) if den > 1e-12 else 0.0


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    vite = subprocess.Popen(
        ["./node_modules/.bin/vite", "--host", "127.0.0.1", "--port", str(PORT), "--strictPort", "--bypass-lock"],
        cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    if not wait_for_server(BASE_URL):
        vite.terminate()
        raise RuntimeError("Vite server failed to start for soak30m")

    console_errors = []
    page_errors = []
    checkpoints = []
    stuck_events = []
    prop_uniqueness_violations = 0
    nan_count = 0
    completed_loops = 0
    total_sim_ticks = 0
    total_rendered_frames = 0
    quality_checks_done = 0
    camera_orbits_done = 0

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

            # Instrument debug teleport counters (MUST stay 0 throughout all 30 minutes)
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
            total_rendered_frames += step_sim(page, 12, 33.333, render_every=4)
            total_sim_ticks += 12

            # Start real wall-clock timer after page & scene warmup
            t_soak_start = time.monotonic()
            baseline_tel = collect_telemetry(page, cdp)
            next_cp_sec = CHECKPOINT_INTERVAL_SEC

            print(
                f"[SOAK30M] Started real 30-minute soak (target={TARGET_WALL_SEC:.0f}s). "
                f"Baseline: heap={baseline_tel['usedJSHeapMB']}MB/{baseline_tel['totalJSHeapMB']}MB, "
                f"geom={baseline_tel['geometries']}, tex={baseline_tel['textures']}",
                flush=True,
            )

            def maybe_checkpoint(force=False):
                nonlocal next_cp_sec, prop_uniqueness_violations
                elapsed = time.monotonic() - t_soak_start
                if not force and elapsed < next_cp_sec:
                    return
                tel = collect_telemetry(page, cdp)
                if not tel["propUniquenessOk"]:
                    prop_uniqueness_violations += 1
                cp_minute = len(checkpoints) + 1
                cp = {
                    "checkpoint": cp_minute,
                    "elapsedWallSeconds": round(elapsed, 2),
                    "simSeconds": round(total_sim_ticks / 30.0, 2),
                    "completedLoops": completed_loops,
                    "renderedFrames": total_rendered_frames,
                    "usedJSHeapMB": tel["usedJSHeapMB"],
                    "totalJSHeapMB": tel["totalJSHeapMB"],
                    "geometries": tel["geometries"],
                    "textures": tel["textures"],
                    "boneOwnershipViolations": tel["boneOwnershipViolations"],
                    "propTeleportCount": tel["propTeleportCount"],
                    "debugTeleportsUsed": tel["debugTeleportsUsed"],
                    "consoleErrors": len(console_errors),
                    "pageErrors": len(page_errors),
                    "stuckCount": len(stuck_events),
                    "propUniquenessOk": tel["propUniquenessOk"],
                    "ownership": tel["ownership"],
                    "qualityTier": tel["qualityTier"],
                }
                checkpoints.append(cp)
                print(
                    f"[SOAK30M min {cp_minute:02d}] wall={cp['elapsedWallSeconds']:7.1f}s "
                    f"sim={cp['simSeconds']:7.1f}s loops={cp['completedLoops']:02d} "
                    f"heap={cp['usedJSHeapMB']}MB/{cp['totalJSHeapMB']}MB "
                    f"geom={cp['geometries']} tex={cp['textures']} "
                    f"boneV={cp['boneOwnershipViolations']} propTp={cp['propTeleportCount']} "
                    f"dbgTp={cp['debugTeleportsUsed']} errs={cp['consoleErrors']+cp['pageErrors']} "
                    f"stuck={cp['stuckCount']} propsOK={cp['propUniquenessOk']}",
                    flush=True,
                )
                while next_cp_sec <= elapsed + 0.01:
                    next_cp_sec += CHECKPOINT_INTERVAL_SEC

            def check_finite():
                nonlocal nan_count
                pos = page.evaluate("() => window.__GAME__.getState().roam.boy")
                if not all(isinstance(v, (int, float)) and math.isfinite(v) for v in pos):
                    nan_count += 1
                return pos

            def adv(n, render_every=12):
                nonlocal total_sim_ticks, total_rendered_frames
                # Step in chunks of <= 15 so checkpoints trigger accurately on the minute
                rem = n
                while rem > 0:
                    chunk = min(15, rem)
                    total_rendered_frames += step_sim(page, chunk, 33.333, render_every=render_every)
                    total_sim_ticks += chunk
                    rem -= chunk
                    maybe_checkpoint()

            def walk_to(tx, tz, label, max_ticks=540, tol=0.45):
                nonlocal total_sim_ticks, total_rendered_frames
                page.evaluate("([x, z]) => window.__GAME__.roamWalkTo(x, z)", [tx, tz])
                for tick in range(max_ticks):
                    do_r = 1 if ((tick + 1) % 15 == 0) else 0
                    total_rendered_frames += step_sim(page, 1, 33.333, render_every=do_r)
                    total_sim_ticks += 1
                    pos = check_finite()
                    if (tick + 1) % 20 == 0:
                        maybe_checkpoint()
                    dist = math.hypot(pos[0] - tx, pos[2] - tz)
                    if dist <= tol:
                        return round(dist, 3)
                pos = check_finite()
                dist = round(math.hypot(pos[0] - tx, pos[2] - tz), 3)
                stuck_events.append({
                    "loop": completed_loops + 1,
                    "elapsedWallSeconds": round(time.monotonic() - t_soak_start, 2),
                    "label": label,
                    "target": [tx, tz],
                    "finalPos": pos,
                    "dist": dist,
                })
                return dist

            def wait_stand(label, max_t=160):
                page.evaluate("() => window.__GAME__.roamStand()")
                for _ in range(max_t):
                    adv(1, render_every=15)
                    p_now = page.evaluate("() => window.__GAME__.getState().roam.pose")
                    if p_now in ("stand", "cabin"):
                        adv(4, render_every=4)
                        return p_now
                p_now = page.evaluate("() => window.__GAME__.getState().roam.pose")
                stuck_events.append({
                    "loop": completed_loops + 1,
                    "elapsedWallSeconds": round(time.monotonic() - t_soak_start, 2),
                    "label": f"stand_{label}",
                    "pose": p_now,
                })
                return p_now

            def do_camera_orbit():
                nonlocal camera_orbits_done
                page.evaluate("""() => {
                    const { camera, controls } = window.__GAME__.getAuditRefs();
                    const b = window.__GAME__.getState().roam.boy;
                    window.__GAME__.roamFollowCam(false);
                    controls.target.set(b[0], b[1] + 0.75, b[2]);
                    camera.position.set(b[0] + 3.2, b[1] + 1.9, b[2] + 3.2);
                    controls.update();
                }""")
                for k in range(6):
                    ang = k * (math.pi / 3.0)
                    page.evaluate("""([ang]) => {
                        const { camera, controls } = window.__GAME__.getAuditRefs();
                        const b = window.__GAME__.getState().roam.boy;
                        controls.target.set(b[0], b[1] + 0.75, b[2]);
                        camera.position.set(b[0] + Math.cos(ang) * 3.4, b[1] + 1.85, b[2] + Math.sin(ang) * 3.4);
                        controls.update();
                    }""", [ang])
                    adv(2, render_every=1)
                page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(true); }")
                adv(3, render_every=3)
                camera_orbits_done += 1

            def do_quality_tier_check():
                nonlocal quality_checks_done
                for tier in ("medium", "low", "high"):
                    page.evaluate("(t) => window.__GAME__.setQualityTier(t)", tier)
                    adv(3, render_every=1)
                quality_checks_done += 1

            # Main 30-minute continuous loop
            while (time.monotonic() - t_soak_start) < TARGET_WALL_SEC:
                # 1. Beach walk
                walk_to(0.0, 9.2, "beach_walk", 280)
                if (time.monotonic() - t_soak_start) >= TARGET_WALL_SEC:
                    break

                # Periodic camera orbit & quality-tier check on beach
                do_camera_orbit()
                if completed_loops % 3 == 0:
                    do_quality_tier_check()

                # 2. Wooden dock stone-skipping
                walk_to(0.0, 14.8, "pier_approach", 280)
                page.evaluate("() => { window.__GAME__.setPreset('aim', true); window.__GAME__.triggerSweetThrow(0.14, 0.78); }")
                adv(120, render_every=12)
                page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(true); }")
                adv(6, render_every=6)
                if (time.monotonic() - t_soak_start) >= TARGET_WALL_SEC:
                    break

                # 3. Seaside bench
                walk_to(2.64, 8.26, "bench_approach", 380)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bench', { keepPos: true })")
                adv(95, render_every=12)
                wait_stand("bench")
                if (time.monotonic() - t_soak_start) >= TARGET_WALL_SEC:
                    break

                # 4. Campfire log
                walk_to(-5.60, 6.45, "campfire_approach", 460)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('campfire', { keepPos: true })")
                adv(95, render_every=12)
                wait_stand("campfire")
                if (time.monotonic() - t_soak_start) >= TARGET_WALL_SEC:
                    break

                # 5. Beach lounger
                lounge_app = page.evaluate("""() => {
                    const f = window.__GAME__.getAuditRefs().modularIsland.loungeChair;
                    const yaw = f.rotation.y - 0.0637;
                    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
                    const fx = Math.sin(yaw), fz = Math.cos(yaw);
                    return [f.position.x + rx * 0.84 + fx * 0.38, f.position.z + rz * 0.84 + fz * 0.38];
                }""")
                walk_to(lounge_app[0], lounge_app[1], "lounger_approach", 480)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('lounge', { keepPos: true })")
                adv(120, render_every=12)
                wait_stand("lounger")
                if (time.monotonic() - t_soak_start) >= TARGET_WALL_SEC:
                    break

                # 6. Climb stone stairs -> cabin porch
                walk_to(0.0, 0.85, "stairs_base", 380)
                walk_to(0.0, -4.35, "stairs_top", 360)
                walk_to(4.95, 3.45, "cabin_porch", 540)
                if (time.monotonic() - t_soak_start) >= TARGET_WALL_SEC:
                    break

                # 7. Enter cabin -> desk chair
                page.evaluate("() => window.__physicsDebug.getRoam().enterCabin()")
                adv(18, render_every=6)
                chair_xy = page.evaluate("""() => {
                    const c = window.__GAME__.getAuditRefs().cabinInterior.spots.chair;
                    return [c.x - 0.54, c.z + 0.10];
                }""")
                walk_to(chair_xy[0], chair_xy[1], "cabin_chair_approach", 260, tol=0.35)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('chair', { keepPos: true })")
                adv(95, render_every=12)
                wait_stand("cabin_chair")

                # 8. Bed sleep/wake with hat & shoes handoff
                bed_xy = page.evaluate("""() => {
                    const b = window.__GAME__.getAuditRefs().cabinInterior.spots.bedSit;
                    return [b.x + 0.35, b.z + 0.10];
                }""")
                walk_to(bed_xy[0], bed_xy[1], "bed_approach", 280, tol=0.45)
                page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed', { keepPos: true })")
                slept = False
                for _ in range(360):
                    adv(1, render_every=15)
                    if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'sleeping'"):
                        adv(10, render_every=5)
                        slept = True
                        break
                if not slept:
                    stuck_events.append({"loop": completed_loops + 1, "label": "bed_sleep_timeout"})
                page.evaluate("() => window.__GAME__.roamStand()")
                woke = False
                for _ in range(360):
                    adv(1, render_every=15)
                    if page.evaluate("() => window.__GAME__.getState().roam.pose === 'cabin'"):
                        adv(8, render_every=4)
                        woke = True
                        break
                if not woke:
                    stuck_events.append({"loop": completed_loops + 1, "label": "bed_wake_timeout"})

                # 9. Walk to cabin door -> exit -> descend stairs -> beach
                door_xy = page.evaluate("""() => {
                    const d = window.__GAME__.getAuditRefs().cabinInterior.spots.door;
                    return [d.x, d.z - 0.12];
                }""")
                walk_to(door_xy[0], door_xy[1], "cabin_door", 260, tol=0.45)
                page.evaluate("() => window.__physicsDebug.getRoam().exitCabin()")
                adv(18, render_every=6)
                walk_to(0.0, -4.2, "stairs_descend_top", 540)
                walk_to(0.0, 0.85, "stairs_descend_bot", 360)
                walk_to(0.0, 7.2, "beach_return", 360)

                completed_loops += 1
                maybe_checkpoint()

            # Ensure final checkpoint is recorded at >= TARGET_WALL_SEC
            elapsed_final = time.monotonic() - t_soak_start
            if not checkpoints or checkpoints[-1]["elapsedWallSeconds"] < TARGET_WALL_SEC:
                maybe_checkpoint(force=True)
            final_tel = collect_telemetry(page, cdp)
            elapsed_final = time.monotonic() - t_soak_start
            browser.close()
    finally:
        vite.terminate()
        try:
            vite.wait(timeout=5)
        except Exception:
            vite.kill()

    # Compute stability metrics against the first post-cabin-mount steady-state checkpoint
    # (the cabin interior mounts lazily on first entry, adding fixed scene geometries/textures once).
    post_cabin_cps = [c for c in checkpoints if c.get("completedLoops", 0) >= 1 or c.get("geometries", 0) >= 380]
    ref_cp = post_cabin_cps[0] if post_cabin_cps else (checkpoints[0] if checkpoints else {
        "geometries": baseline_tel["geometries"],
        "textures": baseline_tel["textures"],
    })
    geom_delta = final_tel["geometries"] - ref_cp["geometries"]
    tex_delta = final_tel["textures"] - ref_cp["textures"]

    # JS heap trend from minute 5 onward (post-JIT/GC warmup)
    post_warmup = [c for c in checkpoints if c["elapsedWallSeconds"] >= 300.0 and c["usedJSHeapMB"] is not None]
    if len(post_warmup) >= 2:
        heap_min5 = post_warmup[0]["usedJSHeapMB"]
        heap_end = post_warmup[-1]["usedJSHeapMB"]
        heap_growth_vs_min5 = round(heap_end - heap_min5, 2)
        heap_slope_mb_per_min = round(
            compute_ols_slope(
                [c["elapsedWallSeconds"] / 60.0 for c in post_warmup],
                [c["usedJSHeapMB"] for c in post_warmup],
            ),
            4,
        )
    else:
        heap_min5 = checkpoints[0]["usedJSHeapMB"] if checkpoints else None
        heap_end = final_tel["usedJSHeapMB"]
        heap_growth_vs_min5 = round((heap_end or 0) - (heap_min5 or 0), 2)
        heap_slope_mb_per_min = 0.0

    passed = (
        elapsed_final >= TARGET_WALL_SEC
        and len(console_errors) == 0
        and len(page_errors) == 0
        and final_tel["boneOwnershipViolations"] == 0
        and final_tel["propTeleportCount"] == 0
        and final_tel["debugTeleportsUsed"] == 0
        and len(stuck_events) == 0
        and prop_uniqueness_violations == 0
        and nan_count == 0
        and abs(geom_delta) <= 5
        and abs(tex_delta) <= 5
        and heap_growth_vs_min5 <= 30.0
        and heap_slope_mb_per_min <= 0.5
        and completed_loops >= 1
    )

    report = {
        "suite": "stage14b2_soak_30min",
        "targetWallSeconds": TARGET_WALL_SEC,
        "elapsedWallSeconds": round(elapsed_final, 2),
        "simSeconds": round(total_sim_ticks / 30.0, 2),
        "totalSimTicks": total_sim_ticks,
        "totalRenderedFrames": total_rendered_frames,
        "completedLoops": completed_loops,
        "cameraOrbitsDone": camera_orbits_done,
        "qualityChecksDone": quality_checks_done,
        "baseline": {
            "usedJSHeapMB": baseline_tel["usedJSHeapMB"],
            "totalJSHeapMB": baseline_tel["totalJSHeapMB"],
            "geometries": baseline_tel["geometries"],
            "textures": baseline_tel["textures"],
        },
        "minute1Ref": {
            "geometries": ref_cp["geometries"],
            "textures": ref_cp["textures"],
        },
        "final": {
            "usedJSHeapMB": final_tel["usedJSHeapMB"],
            "totalJSHeapMB": final_tel["totalJSHeapMB"],
            "geometries": final_tel["geometries"],
            "textures": final_tel["textures"],
        },
        "geometriesDelta": geom_delta,
        "texturesDelta": tex_delta,
        "heapMin5MB": heap_min5,
        "heapEndMB": heap_end,
        "heapGrowthVsMin5MB": heap_growth_vs_min5,
        "heapSlopeMBPerMin": heap_slope_mb_per_min,
        "boneOwnershipViolations": final_tel["boneOwnershipViolations"],
        "propTeleportCount": final_tel["propTeleportCount"],
        "debugTeleportsUsed": final_tel["debugTeleportsUsed"],
        "stuckCount": len(stuck_events),
        "stuckEvents": stuck_events,
        "propUniquenessViolations": prop_uniqueness_violations,
        "nanPositionsDetected": nan_count,
        "consoleErrors": console_errors,
        "pageErrors": page_errors,
        "checkpointCount": len(checkpoints),
        "checkpoints": checkpoints,
        "passed": passed,
    }

    with open(REPORT_PATH, "w") as f:
        json.dump(report, f, indent=2)

    print(
        f"=== STAGE 14B-2 SOAK 30M: {'PASS' if passed else 'FAIL'} "
        f"(wall={report['elapsedWallSeconds']}s, loops={completed_loops}, "
        f"heapMin5->End={heap_min5}->{heap_end}MB slope={heap_slope_mb_per_min}MB/min, "
        f"geomDelta={geom_delta}, texDelta={tex_delta}, "
        f"boneV={report['boneOwnershipViolations']}, propTp={report['propTeleportCount']}, "
        f"dbgTp={report['debugTeleportsUsed']}, stuck={len(stuck_events)}, "
        f"errs={len(console_errors)+len(page_errors)}) ===",
        flush=True,
    )
    if not passed:
        sys.exit(1)


if __name__ == "__main__":
    main()
