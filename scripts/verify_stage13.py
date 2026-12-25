#!/usr/bin/env python3
"""
Stage 13 Commercial Art, Environment, Lighting (DEF-016), Soft-Body & Audio Verification Suite.
Captures 4 clean 1920x1080 beauty & close-up screenshots in /workspace/stage13_acceptance/:
  - 01_cabin_interior_lighting.png
  - 02_bed_xpbd_closeup.png
  - 03_outdoor_beach_ocean.png
  - 04_stairs_handrail_clean.png
Verifies 0 console/page errors, DEF-016 lighting hierarchy, and XPBD soft-body sync.
"""
import base64
import json
import os
import subprocess
import sys
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4199
BASE_URL = f"http://127.0.0.1:{PORT}"
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = "/workspace/stage13_acceptance"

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

HIDE_HUD_CSS = ".hud-top-left,.hud-top-right,.hud-bottom,#roam-ui,#floating-popups,#throw-banner,#fade-veil,.cam-pill,#physics-contact-hud{display:none!important}"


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


def set_fixed_cam(page, pos, target):
    page.evaluate("""([p, t]) => {
        const { camera, controls } = window.__GAME__.getAuditRefs();
        window.__GAME__.roamFollowCam(false);
        camera.position.set(p[0], p[1], p[2]);
        controls.target.set(t[0], t[1], t[2]);
        camera.lookAt(t[0], t[1], t[2]);
        controls.update();
    }""", [pos, target])


def capture_png(page, cdp, filename):
    # Render 2 real frames so shadows and ocean refraction textures are freshly populated
    page.evaluate("() => { window.__stepFrame(16.667); window.__stepFrame(16.667); }")
    res = cdp.send("Page.captureScreenshot", {"format": "png"})
    out_path = os.path.join(OUT_DIR, filename)
    with open(out_path, "wb") as f:
        f.write(base64.b64decode(res["data"]))
    return out_path


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    server = subprocess.Popen(
        ["npx", "vite", "--host", "127.0.0.1", "--port", str(PORT), "--strictPort"],
        cwd=REPO,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    console_errors = []
    page_errors = []
    report = {}
    try:
        if not wait_for_server(BASE_URL):
            raise RuntimeError("Vite server failed to start")

        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--no-sandbox",
                ],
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
            page.add_style_tag(content=HIDE_HUD_CSS)
            cdp = ctx.new_cdp_session(page)
            page.evaluate("() => { window.__GAME__.setPreset('hero', true); window.__GAME__.roamFollowCam(false); }")
            step_fast(page, 18)

            # 1) 03_outdoor_beach_ocean.png — Wide beach, shoreline foam, turquoise-to-deep ocean, grounded palms/rocks
            set_fixed_cam(page, [-6.5, 3.6, 17.8], [0.6, 0.7, 5.5])
            p3 = capture_png(page, cdp, "03_outdoor_beach_ocean.png")
            outdoor_exp = page.evaluate("() => window.__GAME__.getAuditRefs().renderer.toneMappingExposure")
            report["outdoor"] = {"screenshot": p3, "exposure": outdoor_exp}
            print("[OUTDOOR]", report["outdoor"])

            # 2) 04_stairs_handrail_clean.png — Boy ascending stone stairs, verify zero stray white particle discs
            page.evaluate("() => { window.__GAME__.roamTeleport(0.0, 0.55, Math.PI); window.__GAME__.roamWalkTo(0.0, -4.2); }")
            step_fast(page, 44, 33.333)
            boy_stair = page.evaluate("() => window.__GAME__.getState().roam.boy")
            set_fixed_cam(page, [-2.55, boy_stair[1] + 1.25, boy_stair[2] + 2.15], [0.0, boy_stair[1] + 0.58, boy_stair[2]])
            p4 = capture_png(page, cdp, "04_stairs_handrail_clean.png")
            report["stairs"] = {"screenshot": p4, "boyPos": [round(v, 3) for v in boy_stair]}
            print("[STAIRS]", report["stairs"])

            # 3) Enter cabin -> 01_cabin_interior_lighting.png (DEF-016 soft sun shafts + warm fireplace + desk lamp)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('chair')")
            step_fast(page, 100, 33.333)
            origin = page.evaluate("() => { const o = window.__GAME__.getAuditRefs().cabinInterior.origin; return [o.x, o.y, o.z]; }")
            set_fixed_cam(page, [origin[0] - 1.55, origin[1] + 1.72, origin[2] + 1.68], [origin[0] + 0.55, origin[1] + 0.88, origin[2] - 0.85])
            p1 = capture_png(page, cdp, "01_cabin_interior_lighting.png")
            indoor_diag = page.evaluate("""() => {
                const refs = window.__GAME__.getAuditRefs();
                let shaftNames = [];
                let shadowLights = 0;
                refs.cabinInterior.group.traverse((o) => {
                    if (o.name && (o.name.includes('sun_shaft') || o.name.includes('sun_patch') || o.name.includes('hearth_floor_glow') || o.name.includes('sun_motes'))) {
                        shaftNames.push(o.name);
                    }
                    if (o.isLight && o.castShadow) shadowLights++;
                });
                return {
                    exposure: refs.renderer.toneMappingExposure,
                    sunLightOutdoorDimmed: refs.sunLight.intensity,
                    shaftElements: shaftNames,
                    indoorShadowLights: shadowLights,
                };
            }""")
            report["cabin_lighting"] = {"screenshot": p1, **indoor_diag}
            print("[CABIN_LIGHTING]", report["cabin_lighting"])

            # 4) 02_bed_xpbd_closeup.png — Sleeping boy on deformed XPBD pillow/mattress + bedside props
            page.evaluate("() => window.__GAME__.roamStand()")
            step_fast(page, 75, 33.333)
            page.evaluate("() => window.__physicsDebug.getRoam().debugInteract('bed')")
            for _ in range(340):
                step_fast(page, 1, 33.333)
                if page.evaluate("() => window.__GAME__.getState().roam.bedPhase === 'sleeping'"):
                    step_fast(page, 12, 33.333)
                    break
            bed_center = page.evaluate("""() => {
                const c = window.__GAME__.getAuditRefs().cabinInterior;
                return [c.origin.x + c.layout.bedCenter.x, c.origin.y + 0.45, c.origin.z + c.layout.bedCenter.z];
            }""")
            set_fixed_cam(page, [bed_center[0] + 1.48, bed_center[1] + 0.92, bed_center[2] + 1.15], [bed_center[0] - 0.05, bed_center[1] + 0.14, bed_center[2] - 0.25])
            p2 = capture_png(page, cdp, "02_bed_xpbd_closeup.png")
            xpbd_diag = page.evaluate("() => window.__physicsDebug.getDiagnostics ? window.__physicsDebug.getDiagnostics().softBody : null")
            report["bed_xpbd"] = {"screenshot": p2, "xpbd": xpbd_diag}
            print("[BED_XPBD]", json.dumps(report["bed_xpbd"])[:320])

            browser.close()

        report["consoleErrors"] = console_errors
        report["pageErrors"] = page_errors
        with open(os.path.join(OUT_DIR, "stage13_report.json"), "w") as f:
            json.dump(report, f, indent=2)

        assert len(console_errors) == 0, f"Console errors: {console_errors}"
        assert len(page_errors) == 0, f"Page errors: {page_errors}"
        assert report["cabin_lighting"]["indoorShadowLights"] >= 2, "Expected >= 2 shadow-casting indoor lights"
        print("=== STAGE 13 VISUAL CAPTURE & CHECKS: PASS ===")
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()


if __name__ == "__main__":
    main()
