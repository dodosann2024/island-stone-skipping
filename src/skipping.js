import * as THREE from "three";

const UP_VEC = new THREE.Vector3(0, 1, 0);
const tmpVelDir = new THREE.Vector3();

function createSprayFanTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);

  const cx = 128;
  const by = 248;

  // 1. Soft translucent aqua-turquoise curved water sheet (organic scoop silhouette, ZERO spiky needles!)
  const sheetGrad = ctx.createRadialGradient(cx, by - 28, 14, cx, by - 96, 134);
  sheetGrad.addColorStop(0.0, "rgba(248, 254, 255, 0.90)");
  sheetGrad.addColorStop(0.28, "rgba(202, 244, 248, 0.68)");
  sheetGrad.addColorStop(0.62, "rgba(136, 214, 226, 0.34)");
  sheetGrad.addColorStop(0.88, "rgba(110, 198, 216, 0.10)");
  sheetGrad.addColorStop(1.0, "rgba(110, 198, 216, 0.0)");

  ctx.fillStyle = sheetGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 44, by);
  ctx.bezierCurveTo(cx - 108, by - 44, cx - 122, by - 134, cx - 64, by - 178);
  ctx.bezierCurveTo(cx - 26, by - 206, cx + 26, by - 206, cx + 64, by - 178);
  ctx.bezierCurveTo(cx + 122, by - 134, cx + 108, by - 44, cx + 44, by);
  ctx.closePath();
  ctx.fill();

  // 2. Curved liquid crest arcs (graceful overlapping wave ribbons, Ghibli liquid look)
  const ribbonSpecs = [
    { x0: cx - 32, y0: by - 4, cx1: cx - 86, cy1: by - 96, cx2: cx - 36, cy2: by - 166, x1: cx + 10, y1: by - 172, w: 24 },
    { x0: cx + 32, y0: by - 4, cx1: cx + 86, cy1: by - 96, cx2: cx + 36, cy2: by - 166, x1: cx - 10, y1: by - 172, w: 24 },
    { x0: cx - 14, y0: by - 2, cx1: cx - 54, cy1: by - 88, cx2: cx - 96, cy2: by - 122, x1: cx - 108, y1: by - 108, w: 16 },
    { x0: cx + 14, y0: by - 2, cx1: cx + 54, cy1: by - 88, cx2: cx + 96, cy2: by - 122, x1: cx + 108, y1: by - 108, w: 16 },
  ];
  for (const rb of ribbonSpecs) {
    const lg = ctx.createLinearGradient(rb.x0, rb.y0, rb.x1, rb.y1);
    lg.addColorStop(0.0, "rgba(255, 255, 255, 0.72)");
    lg.addColorStop(0.55, "rgba(228, 250, 254, 0.48)");
    lg.addColorStop(1.0, "rgba(255, 255, 255, 0.0)");
    ctx.strokeStyle = lg;
    ctx.lineWidth = rb.w;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(rb.x0, rb.y0);
    ctx.bezierCurveTo(rb.cx1, rb.cy1, rb.cx2, rb.cy2, rb.x1, rb.y1);
    ctx.stroke();
  }

  // 3. Soft scalloped white foaming crown puffs along the curved crest
  for (let i = 0; i < 18; i++) {
    const u = (i / 17) * 2 - 1; // -1..1
    const ang = u * 1.15;
    const rad = 115 + Math.cos(u * 1.4) * 52 + (Math.random() - 0.5) * 18;
    const px = cx + Math.sin(ang) * rad * 0.88;
    const py = by - Math.cos(ang) * rad * 0.92;
    const pr = 14 + (1 - Math.abs(u) * 0.5) * 16 + Math.random() * 8;
    const pg = ctx.createRadialGradient(px, py, 2, px, py, pr);
    pg.addColorStop(0.0, "rgba(255, 255, 255, 0.82)");
    pg.addColorStop(0.52, "rgba(240, 252, 255, 0.42)");
    pg.addColorStop(1.0, "rgba(240, 252, 255, 0.0)");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Delicate rounded glistening droplets floating softly above the foaming rim
  for (let i = 0; i < 24; i++) {
    const u = (Math.random() - 0.5) * 2.1;
    const rad = 135 + Math.random() * 75;
    const dx = cx + Math.sin(u * 0.95) * rad * 0.85;
    const dy = by - Math.cos(u * 0.95) * rad * 0.92;
    if (dy < 16 || dy > by - 40 || dx < 14 || dx > 242) continue;
    const dr = 2.0 + Math.random() * 4.2;
    const dg = ctx.createRadialGradient(dx - dr * 0.25, dy - dr * 0.25, 0.4, dx, dy, dr);
    dg.addColorStop(0.0, "rgba(255, 255, 255, 0.95)");
    dg.addColorStop(0.65, "rgba(220, 248, 254, 0.65)");
    dg.addColorStop(1.0, "rgba(220, 248, 254, 0.0)");
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createImpactTroughTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0.0, "rgba(20, 92, 114, 0.50)");
  g.addColorStop(0.45, "rgba(28, 116, 138, 0.32)");
  g.addColorStop(0.78, "rgba(48, 148, 166, 0.12)");
  g.addColorStop(1.0, "rgba(48, 148, 166, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWakeRibbonTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(32, 0, 32, 256);
  g.addColorStop(0.0, "rgba(255, 255, 255, 0.0)");
  g.addColorStop(0.18, "rgba(245, 253, 255, 0.62)");
  g.addColorStop(0.55, "rgba(218, 248, 252, 0.34)");
  g.addColorStop(1.0, "rgba(200, 242, 248, 0.0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(32, 6);
  ctx.quadraticCurveTo(54, 90, 44, 250);
  ctx.lineTo(20, 250);
  ctx.quadraticCurveTo(10, 90, 32, 6);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWaterStreakTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 64, 64);

  // Soft glistening rounded water droplet bead (zero spiky needle slivers!)
  const g = ctx.createRadialGradient(30, 26, 2, 32, 32, 26);
  g.addColorStop(0.0, "rgba(255, 255, 255, 0.96)");
  g.addColorStop(0.45, "rgba(228, 250, 255, 0.80)");
  g.addColorStop(0.78, "rgba(182, 236, 246, 0.34)");
  g.addColorStop(1.0, "rgba(182, 236, 246, 0.0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(32, 32, 18, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Crisp sunlit specular dot
  ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
  ctx.beginPath();
  ctx.arc(28, 23, 5.2, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWindWhipTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 128);

  // Crisp translucent watercolor wind-whip crescent arc
  const grad = ctx.createLinearGradient(16, 64, 240, 64);
  grad.addColorStop(0.0, "rgba(255, 252, 236, 0.0)");
  grad.addColorStop(0.32, "rgba(240, 254, 250, 0.58)");
  grad.addColorStop(0.74, "rgba(255, 250, 220, 0.86)");
  grad.addColorStop(1.0, "rgba(255, 255, 255, 0.0)");

  ctx.strokeStyle = grad;
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(18, 96);
  ctx.quadraticCurveTo(132, 16, 238, 68);
  ctx.stroke();

  ctx.lineWidth = 7;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.beginPath();
  ctx.moveTo(42, 102);
  ctx.quadraticCurveTo(142, 34, 232, 74);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSparkleTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 28);
  g.addColorStop(0.0, "rgba(255, 255, 242, 1.0)");
  g.addColorStop(0.35, "rgba(255, 240, 178, 0.75)");
  g.addColorStop(1.0, "rgba(255, 235, 160, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);

  // Subtle 4-point sunlit star glint
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.beginPath();
  ctx.moveTo(32, 6); ctx.lineTo(35, 29); ctx.lineTo(58, 32);
  ctx.lineTo(35, 35); ctx.lineTo(32, 58); ctx.lineTo(29, 35);
  ctx.lineTo(6, 32); ctx.lineTo(29, 29);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMistTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 6; i++) {
    const ox = 64 + (Math.random() - 0.5) * 26;
    const oy = 64 + (Math.random() - 0.5) * 26;
    const r = 28 + Math.random() * 24;
    const g = ctx.createRadialGradient(ox, oy, 2, ox, oy, r);
    g.addColorStop(0.0, "rgba(248, 254, 255, 0.34)");
    g.addColorStop(0.5, "rgba(218, 245, 248, 0.16)");
    g.addColorStop(1.0, "rgba(218, 245, 248, 0.0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpecularRippleTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);

  const cx = 128;
  const cy = 128;
  // Concentric sunlit crest + soft turquoise shadow trough + delicate inner ring
  const g = ctx.createRadialGradient(cx, cy, 46, cx, cy, 124);
  g.addColorStop(0.0, "rgba(255, 255, 255, 0.0)");
  g.addColorStop(0.28, "rgba(214, 246, 248, 0.28)");
  g.addColorStop(0.42, "rgba(62, 148, 166, 0.24)");    // soft turquoise wave trough
  g.addColorStop(0.64, "rgba(255, 255, 255, 0.88)");   // bright sunlit outer crest
  g.addColorStop(0.76, "rgba(232, 252, 255, 0.50)");
  g.addColorStop(0.88, "rgba(182, 232, 240, 0.15)");
  g.addColorStop(1.0, "rgba(182, 232, 240, 0.0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 124, 0, Math.PI * 2);
  ctx.fill();

  // Subtle organic broken-foam shimmer along the crest
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2 + Math.random() * 0.15;
    const rad = 96 + (Math.random() - 0.5) * 6;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 2.0 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, a, a + 0.10 + Math.random() * 0.14);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFoamCoreTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);

  // Irregular frothy sea-foam burst (NOT a flat solid circle!)
  for (let i = 0; i < 38; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.7) * 44;
    const bx = 64 + Math.cos(a) * r;
    const by = 64 + Math.sin(a) * r;
    const rad = 4 + Math.random() * 12 * (1 - r / 58);
    const g = ctx.createRadialGradient(bx, by, 1, bx, by, rad);
    g.addColorStop(0, "rgba(255, 255, 255, 0.75)");
    g.addColorStop(0.65, "rgba(232, 250, 252, 0.35)");
    g.addColorStop(1, "rgba(232, 250, 252, 0.0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class SkippingSystem {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.cb = callbacks;

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.activeStone = null;
    this.ripples = [];
    this.sprayFans = [];
    this.streaks = [];
    this.mists = [];
    this.plungeColumns = [];
    this.wakeRibbons = [];
    this.windWhips = [];
    this.sparkles = [];
    this.sparkleCooldown = 0;
    this.wakeCooldown = 0;

    // Pre-generate shared fluid canvas textures & geometries
    this.texSprayFan = createSprayFanTexture();
    this.texImpactTrough = createImpactTroughTexture();
    this.texWakeRibbon = createWakeRibbonTexture();
    this.texStreak = createWaterStreakTexture();
    this.texWindWhip = createWindWhipTexture();
    this.texSparkle = createSparkleTexture();
    this.texMist = createMistTexture();
    this.texRipple = createSpecularRippleTexture();
    this.texFoamCore = createFoamCoreTexture();

    this.rippleGeo = new THREE.PlaneGeometry(1.0, 1.0);
    this.rippleGeo.rotateX(-Math.PI / 2);

    this.fanGeo = new THREE.PlaneGeometry(1.0, 1.0);
    this.fanGeo.translate(0, 0.48, 0); // pivot at water surface!

    // Crossed double-plane streak geometry so water streaks look crisp from any camera angle
    const p1 = new THREE.PlaneGeometry(0.14, 0.19);
    const p2 = new THREE.PlaneGeometry(0.14, 0.19);
    p2.rotateY(Math.PI * 0.5);
    this.streakGeo = this._mergeSimpleGeos([p1, p2]);

    this.mistGeo = new THREE.PlaneGeometry(1.0, 1.0);
    this.plungeGeo = new THREE.CylinderGeometry(0.10, 0.28, 1.0, 14, 1, true);
    this.plungeGeo.translate(0, 0.5, 0);

    this._buildAimVisuals();
    this._buildPebbleTemplate();
  }

  _mergeSimpleGeos(geos) {
    let totalVerts = 0;
    let totalIdx = 0;
    for (const g of geos) {
      totalVerts += g.attributes.position.count;
      totalIdx += g.index ? g.index.count : g.attributes.position.count;
    }
    const pos = new Float32Array(totalVerts * 3);
    const uv = new Float32Array(totalVerts * 2);
    const idx = new Uint16Array(totalIdx);
    let vOff = 0;
    let iOff = 0;
    for (const g of geos) {
      const pAttr = g.attributes.position;
      const uAttr = g.attributes.uv;
      pos.set(pAttr.array, vOff * 3);
      uv.set(uAttr.array, vOff * 2);
      if (g.index) {
        for (let k = 0; k < g.index.count; k++) {
          idx[iOff + k] = g.index.array[k] + vOff;
        }
        iOff += g.index.count;
      }
      vOff += pAttr.count;
      g.dispose();
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    out.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    out.setIndex(new THREE.BufferAttribute(idx, 1));
    return out;
  }

  _buildPebbleTemplate() {
    this.pebbleGeo = new THREE.SphereGeometry(0.11, 14, 10);
    this.pebbleGeo.scale(1.18, 0.34, 0.96);
    this.pebbleMat = new THREE.MeshStandardMaterial({
      color: 0x5c6870,
      roughness: 0.78,
      metalness: 0.05,
    });
  }

  createHandPebble() {
    const mesh = new THREE.Mesh(this.pebbleGeo, this.pebbleMat);
    mesh.castShadow = true;
    mesh.scale.setScalar(0.72);
    return mesh;
  }

  _buildAimVisuals() {
    this.aimGroup = new THREE.Group();
    this.aimGroup.visible = false;
    this.group.add(this.aimGroup);

    this.aimDots = [];
    const dotGeo = new THREE.SphereGeometry(0.075, 10, 10);
    const haloGeo = new THREE.PlaneGeometry(0.42, 0.42);
    haloGeo.rotateX(-Math.PI / 2);

    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffeeb0,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      });
      const dot = new THREE.Mesh(dotGeo, mat);
      dot.renderOrder = 5;
      this.aimGroup.add(dot);
      this.aimDots.push(dot);
    }

    // Outer luminous landing ring
    const ringGeo = new THREE.RingGeometry(0.36, 0.54, 36);
    ringGeo.rotateX(-Math.PI / 2);
    this.aimRingMat = new THREE.MeshBasicMaterial({
      color: 0xffe9a6,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.aimRing = new THREE.Mesh(ringGeo, this.aimRingMat);
    this.aimRing.position.y = 0.04;
    this.aimRing.renderOrder = 5;
    this.aimGroup.add(this.aimRing);

    // Inner pulsing sweet-spot bullseye ring
    const innerRingGeo = new THREE.RingGeometry(0.12, 0.24, 28);
    innerRingGeo.rotateX(-Math.PI / 2);
    this.aimInnerMat = new THREE.MeshBasicMaterial({
      color: 0xfff8dc,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.aimInnerRing = new THREE.Mesh(innerRingGeo, this.aimInnerMat);
    this.aimInnerRing.position.y = 0.045;
    this.aimInnerRing.renderOrder = 5;
    this.aimGroup.add(this.aimInnerRing);

    // Soft water-surface aim glow strip
    const guideGeo = new THREE.PlaneGeometry(0.20, 11.5);
    guideGeo.rotateX(-Math.PI / 2);
    guideGeo.translate(0, 0.025, 5.75);
    this.aimGuideMat = new THREE.MeshBasicMaterial({
      color: 0xfff2c6,
      transparent: true,
      opacity: 0.30,
      depthWrite: false,
    });
    this.aimGuide = new THREE.Mesh(guideGeo, this.aimGuideMat);
    this.aimGuide.renderOrder = 3;
    this.aimGroup.add(this.aimGuide);
  }

  updateAimPreview(visible, origin, aimYaw, power, isSweet, elapsed) {
    this.aimGroup.visible = visible;
    if (!visible) return;

    const dirX = Math.sin(aimYaw);
    const dirZ = Math.cos(aimYaw);
    const horizSpeed = 13.5 + power * 14.5;
    const vy0 = 1.15 + power * 0.55;
    const gravity = 15.2;

    const y0 = Math.max(0.55, origin.y);
    const disc = vy0 * vy0 + 2 * gravity * (y0 - 0.02);
    const tHit = (vy0 + Math.sqrt(Math.max(0.01, disc))) / gravity;

    // Cream-gold normal -> radiant emerald-gold glow in sweet spot!
    const dotCol = isSweet ? 0x62f5c4 : 0xffeeb0;
    const innerCol = isSweet ? 0xffe57f : 0xfff8dc;
    for (let i = 0; i < this.aimDots.length; i++) {
      const f = (i + 1) / (this.aimDots.length + 1);
      const t = f * tHit;
      const x = origin.x + dirX * horizSpeed * t;
      const z = origin.z + dirZ * horizSpeed * t;
      const y = Math.max(0.05, y0 + vy0 * t - 0.5 * gravity * t * t);
      const dot = this.aimDots[i];
      dot.position.set(x, y, z);
      dot.material.color.setHex(i % 3 === 0 && isSweet ? 0xffe885 : dotCol);
      dot.material.opacity = (1 - f * 0.25) * (isSweet ? 0.96 : 0.88);
      const wave = 0.90 + Math.sin(elapsed * 7.5 - i * 0.45) * 0.18;
      dot.scale.setScalar((isSweet ? 1.16 : 0.95) * wave);
    }

    const hitX = origin.x + dirX * horizSpeed * tHit;
    const hitZ = origin.z + dirZ * horizSpeed * tHit;
    this.aimRing.position.set(hitX, 0.04, hitZ);
    this.aimRingMat.color.setHex(dotCol);
    this.aimRingMat.opacity = isSweet ? 0.96 : 0.82;
    const pulse = 1.0 + Math.sin(elapsed * 8.0) * 0.16;
    this.aimRing.scale.setScalar(isSweet ? pulse * 1.24 : pulse);

    this.aimInnerRing.position.set(hitX, 0.046, hitZ);
    this.aimInnerMat.color.setHex(innerCol);
    this.aimInnerRing.scale.setScalar(isSweet ? (1.1 + Math.cos(elapsed * 8.0) * 0.18) : 0.85);

    this.aimGuide.position.set(hitX, 0.025, hitZ);
    this.aimGuide.rotation.y = aimYaw;
    this.aimGuideMat.color.setHex(dotCol);
    this.aimGuideMat.opacity = isSweet ? 0.42 : 0.24;
  }

  _spawnWindWhip(origin, aimYaw, isSweet) {
    const geo = new THREE.PlaneGeometry(1.75, 0.72);
    const mat = new THREE.MeshBasicMaterial({
      map: this.texWindWhip,
      color: isSweet ? 0xfff3c4 : 0xeafcf8,
      transparent: true,
      opacity: isSweet ? 0.90 : 0.72,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      origin.x + Math.sin(aimYaw) * 0.55,
      Math.max(0.75, origin.y + 0.06),
      origin.z + Math.cos(aimYaw) * 0.55
    );
    mesh.rotation.order = "YXZ";
    mesh.rotation.y = aimYaw - 0.35;
    mesh.rotation.x = 0.25;
    mesh.scale.set(0.45, 0.45, 1);
    mesh.renderOrder = 6;
    this.group.add(mesh);
    this.windWhips.push({
      mesh,
      dirX: Math.sin(aimYaw),
      dirZ: Math.cos(aimYaw),
      age: 0,
      maxAge: 0.30,
      baseOp: isSweet ? 0.90 : 0.72,
    });
  }

  _spawnSparkle(pos, isSweet) {
    if (this.sparkles.length > 36) return;
    const mat = new THREE.MeshBasicMaterial({
      map: this.texSparkle,
      color: isSweet ? 0xffe994 : 0xe8fff8,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(this.mistGeo, mat);
    mesh.position.set(
      pos.x + (Math.random() - 0.5) * 0.14,
      pos.y + (Math.random() - 0.5) * 0.10,
      pos.z + (Math.random() - 0.5) * 0.14
    );
    const sz = 0.18 + Math.random() * 0.16;
    mesh.scale.setScalar(sz);
    mesh.renderOrder = 6;
    this.group.add(mesh);
    this.sparkles.push({
      mesh,
      vy: 0.25 + Math.random() * 0.35,
      baseSize: sz,
      age: 0,
      maxAge: 0.36 + Math.random() * 0.16,
    });
  }

  launchStone(origin, aimYaw, power) {
    if (this.activeStone) {
      this.group.remove(this.activeStone.mesh);
      this.activeStone = null;
    }

    const isSweet = power >= 0.68 && power <= 0.86;
    const dirX = Math.sin(aimYaw);
    const dirZ = Math.cos(aimYaw);

    const speed = 14.0 + power * 15.0 + (isSweet ? 2.6 : 0);
    const vy = 1.0 + power * 0.5;

    let maxSkips;
    if (isSweet) {
      maxSkips = 8 + Math.floor(Math.random() * 5);
    } else if (power < 0.28) {
      maxSkips = 1 + Math.floor(Math.random() * 2);
    } else if (power > 0.92) {
      maxSkips = 2 + Math.floor(Math.random() * 3);
    } else {
      maxSkips = 4 + Math.floor(Math.random() * 3);
    }

    const mesh = new THREE.Mesh(this.pebbleGeo, this.pebbleMat);
    mesh.castShadow = true;
    mesh.position.copy(origin);
    this.group.add(mesh);

    if (isSweet || power >= 0.65) {
      this._spawnWindWhip(origin, aimYaw, isSweet);
    }

    this.activeStone = {
      mesh,
      startOrigin: origin.clone(),
      pos: origin.clone(),
      prevPos: origin.clone(),
      vel: new THREE.Vector3(dirX * speed, vy, dirZ * speed),
      skips: 0,
      maxSkips,
      isSweet,
      power,
      gravity: 15.2,
      sinking: false,
      sinkTimer: 0,
      spin: isSweet ? 28 : 18,
      curveBias: (Math.random() - 0.5) * 0.35,
    };
  }

  // --- Layer 1: Directional Forward-Tilted Spray Sheet / Crown ---
  _spawnSprayFans(x, z, dirX, dirZ, speedRatio) {
    const travelYaw = Math.atan2(dirX, dirZ);
    // Subtle dark-turquoise impact trough under the bright sunlit foam crest
    const troughMat = new THREE.MeshBasicMaterial({
      map: this.texImpactTrough,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const trough = new THREE.Mesh(this.rippleGeo, troughMat);
    trough.position.set(x, 0.018, z);
    trough.scale.setScalar(0.55);
    trough.renderOrder = 1;
    this.group.add(trough);
    this.ripples.push({
      mesh: trough,
      age: 0,
      maxAge: 0.72,
      startScale: 0.50,
      maxScale: 1.65 * Math.max(0.75, speedRatio),
      baseOp: 0.68,
    });

    const fanSpecs = [
      { yawOff: 0, tilt: 0.46, w: 1.65 * speedRatio, h: 1.32 * speedRatio, op: 0.88 },
      { yawOff: 0.74, tilt: 0.58, w: 1.28 * speedRatio, h: 1.02 * speedRatio, op: 0.74 },
      { yawOff: -0.74, tilt: 0.58, w: 1.28 * speedRatio, h: 1.02 * speedRatio, op: 0.74 },
    ];
    for (const fs of fanSpecs) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.texSprayFan,
        transparent: true,
        opacity: fs.op,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.fanGeo, mat);
      mesh.position.set(x + dirX * 0.12, 0.02, z + dirZ * 0.12);
      mesh.rotation.order = "YXZ";
      mesh.rotation.y = travelYaw + fs.yawOff;
      mesh.rotation.x = fs.tilt; // tilted forward along stone travel!
      mesh.scale.set(0.32, 0.28, 1);
      mesh.renderOrder = 4;
      this.group.add(mesh);

      this.sprayFans.push({
        mesh,
        dirX,
        dirZ,
        targetW: fs.w,
        targetH: fs.h,
        baseOp: fs.op,
        age: 0,
        maxAge: 0.34 + Math.random() * 0.08,
      });
    }
  }

  // --- Layer 2: Velocity-Stretched Ballistic Water Streaks & Droplets ---
  _spawnWaterStreaks(x, z, dirX, dirZ, speedRatio, isFinal = false) {
    const count = isFinal
      ? 36
      : Math.round(28 + speedRatio * 20);
    const travelYaw = Math.atan2(dirX, dirZ);

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.texStreak,
        color: i % 3 === 0 ? 0xdff8fb : 0xffffff,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.streakGeo, mat);
      mesh.position.set(
        x + (Math.random() - 0.5) * 0.18,
        0.05,
        z + (Math.random() - 0.5) * 0.18
      );
      mesh.renderOrder = 5;

      let vx, vy, vz;
      if (isFinal) {
        const a = Math.random() * Math.PI * 2;
        const rSpd = (0.7 + Math.random() * 2.4) * speedRatio;
        vx = Math.cos(a) * rSpd;
        vz = Math.sin(a) * rSpd;
        vy = (3.4 + Math.random() * 3.8) * speedRatio;
      } else {
        // Directional forward-biased spray cone + side wings
        const coneAng = travelYaw + (Math.random() - 0.5) * 1.95;
        const forwardBoost = 1.6 + Math.random() * 3.6;
        const sideSpd = (0.8 + Math.random() * 2.4) * speedRatio;
        vx = dirX * forwardBoost * speedRatio + Math.sin(coneAng) * sideSpd;
        vz = dirZ * forwardBoost * speedRatio + Math.cos(coneAng) * sideSpd;
        vy = (2.1 + Math.random() * 3.6) * speedRatio;
      }

      const size = (0.45 + Math.random() * 0.85) * Math.max(0.65, speedRatio);
      this.group.add(mesh);
      this.streaks.push({
        mesh,
        vx,
        vy,
        vz,
        size,
        canSpawnMicroRipple: i % 4 === 0,
        age: 0,
        maxAge: 0.44 + Math.random() * 0.28,
      });
    }
  }

  // --- Layer 3: Fine Sunlit Mist Puffs ---
  _spawnMistPuffs(x, z, dirX, dirZ, speedRatio) {
    const count = 6;
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.texMist,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.mistGeo, mat);
      mesh.position.set(
        x + (Math.random() - 0.5) * 0.45,
        0.16 + Math.random() * 0.28,
        z + (Math.random() - 0.5) * 0.45
      );
      mesh.renderOrder = 3;
      this.group.add(mesh);
      this.mists.push({
        mesh,
        vx: dirX * (0.4 + Math.random() * 0.7) + 0.22, // gentle sea breeze drift
        vy: 0.45 + Math.random() * 0.55,
        vz: dirZ * (0.4 + Math.random() * 0.7),
        baseScale: (0.75 + Math.random() * 0.65) * speedRatio,
        age: 0,
        maxAge: 0.65 + Math.random() * 0.35,
      });
    }
  }

  // --- Layer 4: Multi-Ring Specular Ripples + Organic Foam Core ---
  _spawnRipples(x, z, speedRatio = 1.0, isFinal = false) {
    const ringCount = 3;
    for (let i = 0; i < ringCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.texRipple,
        transparent: true,
        opacity: 0.90 - i * 0.14,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.rippleGeo, mat);
      mesh.position.set(x, 0.026 + i * 0.003, z);
      mesh.rotation.y = Math.random() * Math.PI * 2;
      mesh.scale.setScalar(0.35);
      mesh.renderOrder = 2;
      this.group.add(mesh);

      this.ripples.push({
        mesh,
        age: -i * 0.095,
        maxAge: (isFinal ? 1.75 : 1.32) + i * 0.16,
        startScale: 0.36,
        maxScale: (isFinal ? 4.4 : 3.2 - i * 0.25) * Math.max(0.7, speedRatio),
        baseOp: 0.90 - i * 0.14,
      });
    }

    // Bubbling organic watercolor foam core
    const foamMat = new THREE.MeshBasicMaterial({
      map: this.texFoamCore,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const foam = new THREE.Mesh(this.rippleGeo, foamMat);
    foam.position.set(x, 0.032, z);
    foam.rotation.y = Math.random() * Math.PI * 2;
    foam.scale.setScalar(0.45);
    foam.renderOrder = 3;
    this.group.add(foam);

    this.ripples.push({
      mesh: foam,
      age: 0,
      maxAge: isFinal ? 0.95 : 0.62,
      startScale: 0.42,
      maxScale: (isFinal ? 1.85 : 1.35) * Math.max(0.7, speedRatio),
      baseOp: 0.86,
    });
  }

  _spawnWakeRibbon(x, z, dirX, dirZ) {
    if (this.wakeRibbons.length > 28) return;
    const mat = new THREE.MeshBasicMaterial({
      map: this.texWakeRibbon,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.rippleGeo, mat);
    mesh.position.set(x - dirX * 0.35, 0.024, z - dirZ * 0.35);
    mesh.rotation.y = Math.atan2(dirX, dirZ);
    mesh.scale.set(0.32, 1, 1.35);
    mesh.renderOrder = 2;
    this.group.add(mesh);
    this.wakeRibbons.push({
      mesh,
      age: 0,
      maxAge: 0.62,
      baseOp: 0.58,
    });
  }

  _spawnMicroRipple(x, z) {
    if (this.ripples.length > 52) return;
    const mat = new THREE.MeshBasicMaterial({
      map: this.texRipple,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.rippleGeo, mat);
    mesh.position.set(x, 0.025, z);
    mesh.scale.setScalar(0.12);
    mesh.renderOrder = 2;
    this.group.add(mesh);
    this.ripples.push({
      mesh,
      age: 0,
      maxAge: 0.52,
      startScale: 0.10,
      maxScale: 0.72,
      baseOp: 0.52,
    });
  }

  // --- Layer 5: Final Sink Vertical Plunge Column ---
  _spawnPlungeColumn(x, z, speedRatio) {
    const mat = new THREE.MeshBasicMaterial({
      map: this.texSprayFan,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(this.plungeGeo, mat);
    mesh.position.set(x, 0.01, z);
    mesh.scale.set(0.6, 0.25, 0.6);
    mesh.renderOrder = 4;
    this.group.add(mesh);
    this.plungeColumns.push({
      mesh,
      maxHeight: 1.65 * Math.max(0.75, speedRatio),
      maxRadius: 0.95 * Math.max(0.75, speedRatio),
      age: 0,
      maxAge: 0.46,
    });
  }

  update(dt, camera = null) {
    if (this.activeStone) {
      const s = this.activeStone;
      s.prevPos.copy(s.pos);

      if (!s.sinking) {
        s.vel.y -= s.gravity * dt;
        s.vel.x += s.curveBias * dt;
        s.pos.addScaledVector(s.vel, dt);
        s.mesh.position.copy(s.pos);
        s.mesh.rotation.y += s.spin * dt;
        s.mesh.rotation.z = Math.sin(s.pos.z * 0.5) * 0.14;

        // Subtle sunlit sparkle trail behind spinning pebble for the first 2 skips
        if ((s.isSweet || s.power >= 0.68) && s.skips <= 2) {
          this.sparkleCooldown -= dt;
          if (this.sparkleCooldown <= 0) {
            this.sparkleCooldown = 0.028;
            this._spawnSparkle(s.pos, s.isSweet);
          }
        }

        // Graceful skimming wake ribbon & micro-ripple when stone flies low over water
        this.wakeCooldown -= dt;
        if (s.pos.y < 0.34 && this.wakeCooldown <= 0 && s.skips > 0) {
          this.wakeCooldown = 0.042;
          const hSpd = Math.hypot(s.vel.x, s.vel.z);
          if (hSpd > 1.0) {
            this._spawnWakeRibbon(s.pos.x, s.pos.z, s.vel.x / hSpd, s.vel.z / hSpd);
          }
          if (s.pos.y < 0.20) {
            this._spawnMicroRipple(s.pos.x, s.pos.z);
          }
        }

        if (this.cb.onStoneMove) {
          this.cb.onStoneMove(s.pos, s.prevPos, false);
        }

        // Water impact check
        if (s.pos.y <= 0.03 && s.vel.y < 0) {
          s.pos.y = 0.03;
          const horizSpd = Math.hypot(s.vel.x, s.vel.z);
          const dirX = horizSpd > 0.01 ? s.vel.x / horizSpd : 0;
          const dirZ = horizSpd > 0.01 ? s.vel.z / horizSpd : 1;
          const speedRatio = THREE.MathUtils.clamp(horizSpd / 21.0, 0.42, 1.32);

          if (s.skips < s.maxSkips && horizSpd > 3.8) {
            s.skips += 1;
            const decay = s.isSweet ? 0.905 : 0.84;
            s.vel.x *= decay;
            s.vel.z *= decay;
            s.vel.y = Math.max(2.15, Math.min(4.8, horizSpd * 0.215));

            // Full 4-layer directional fluid skip splash!
            this._spawnSprayFans(s.pos.x, s.pos.z, dirX, dirZ, speedRatio);
            this._spawnWaterStreaks(s.pos.x, s.pos.z, dirX, dirZ, speedRatio, false);
            this._spawnMistPuffs(s.pos.x, s.pos.z, dirX, dirZ, speedRatio);
            this._spawnRipples(s.pos.x, s.pos.z, speedRatio, false);

            const dist = Math.hypot(
              s.pos.x - s.startOrigin.x,
              s.pos.z - s.startOrigin.z
            );
            if (this.cb.onBounce) {
              this.cb.onBounce({
                skips: s.skips,
                pos: s.pos.clone(),
                prevPos: s.prevPos.clone(),
                dist,
                isSweet: s.isSweet,
              });
            }
          } else {
            // Final plunge splash & vertical water column!
            s.sinking = true;
            s.sinkTimer = 0;
            this._spawnPlungeColumn(s.pos.x, s.pos.z, speedRatio);
            this._spawnWaterStreaks(s.pos.x, s.pos.z, dirX, dirZ, speedRatio, true);
            this._spawnMistPuffs(s.pos.x, s.pos.z, dirX, dirZ, speedRatio * 1.1);
            this._spawnRipples(s.pos.x, s.pos.z, speedRatio * 1.15, true);

            const dist = Math.hypot(
              s.pos.x - s.startOrigin.x,
              s.pos.z - s.startOrigin.z
            );
            if (this.cb.onSink) {
              this.cb.onSink({
                skips: s.skips,
                pos: s.pos.clone(),
                dist,
                isSweet: s.isSweet,
              });
            }
          }
        }
      } else {
        s.sinkTimer += dt;
        s.pos.y -= 1.2 * dt;
        s.mesh.position.copy(s.pos);
        s.mesh.scale.setScalar(Math.max(0.01, 1 - s.sinkTimer * 1.4));
        if (s.sinkTimer > 0.75) {
          this.group.remove(s.mesh);
          this.activeStone = null;
        }
      }
    }

    // Update spray fans
    for (let i = this.sprayFans.length - 1; i >= 0; i--) {
      const f = this.sprayFans[i];
      f.age += dt;
      const t = f.age / f.maxAge;
      if (t >= 1) {
        this.group.remove(f.mesh);
        f.mesh.material.dispose();
        this.sprayFans.splice(i, 1);
        continue;
      }
      const grow = 1 - Math.pow(1 - t, 3.0);
      const archH = Math.sin(Math.min(1, t * 1.18) * Math.PI * 0.85);
      f.mesh.scale.set(
        0.35 + grow * f.targetW,
        0.25 + archH * f.targetH,
        1
      );
      f.mesh.position.x += f.dirX * dt * 1.65;
      f.mesh.position.z += f.dirZ * dt * 1.65;
      f.mesh.material.opacity = f.baseOp * Math.pow(1 - t, 1.35);
    }

    // Update velocity-stretched ballistic water streaks
    for (let i = this.streaks.length - 1; i >= 0; i--) {
      const d = this.streaks[i];
      d.age += dt;
      const t = d.age / d.maxAge;
      d.vy -= 13.5 * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;

      if (d.mesh.position.y <= 0.02 && d.vy < 0) {
        if (d.canSpawnMicroRipple) {
          this._spawnMicroRipple(d.mesh.position.x, d.mesh.position.z);
        }
        this.group.remove(d.mesh);
        d.mesh.material.dispose();
        this.streaks.splice(i, 1);
        continue;
      }
      if (t >= 1) {
        this.group.remove(d.mesh);
        d.mesh.material.dispose();
        this.streaks.splice(i, 1);
        continue;
      }

      // Align streak along 3D velocity vector and stretch with speed!
      const spd = Math.hypot(d.vx, d.vy, d.vz);
      if (spd > 0.05) {
        tmpVelDir.set(d.vx / spd, d.vy / spd, d.vz / spd);
        d.mesh.quaternion.setFromUnitVectors(UP_VEC, tmpVelDir);
      }
      const stretch = THREE.MathUtils.clamp(0.75 + spd * 0.05, 0.78, 1.18);
      const shrink = 1 - t * 0.35;
      d.mesh.scale.set(d.size * shrink * 0.78, d.size * stretch * shrink, d.size * shrink * 0.78);
      d.mesh.material.opacity = (1 - t * t) * 0.92;
    }

    // Update sunlit mist puffs (billboard toward camera)
    for (let i = this.mists.length - 1; i >= 0; i--) {
      const m = this.mists[i];
      m.age += dt;
      const t = m.age / m.maxAge;
      if (t >= 1) {
        this.group.remove(m.mesh);
        m.mesh.material.dispose();
        this.mists.splice(i, 1);
        continue;
      }
      m.mesh.position.x += m.vx * dt;
      m.mesh.position.y += m.vy * dt * (1 - t * 0.6);
      m.mesh.position.z += m.vz * dt;
      if (camera) m.mesh.quaternion.copy(camera.quaternion);
      const sc = m.baseScale * (0.65 + t * 1.35);
      m.mesh.scale.setScalar(sc);
      m.mesh.material.opacity = Math.sin(t * Math.PI) * 0.42;
    }

    // Update specular concentric ripples & foam core
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.age += dt;
      if (r.age < 0) {
        r.mesh.visible = false;
        continue;
      }
      r.mesh.visible = true;
      const t = r.age / r.maxAge;
      if (t >= 1) {
        this.group.remove(r.mesh);
        r.mesh.material.dispose();
        this.ripples.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - t, 2.3);
      r.mesh.scale.setScalar(r.startScale + ease * r.maxScale);
      r.mesh.material.opacity = r.baseOp * Math.pow(1 - t, 1.45);
    }

    // Update skimming wake ribbons
    for (let i = this.wakeRibbons.length - 1; i >= 0; i--) {
      const w = this.wakeRibbons[i];
      w.age += dt;
      const t = w.age / w.maxAge;
      if (t >= 1) {
        this.group.remove(w.mesh);
        w.mesh.material.dispose();
        this.wakeRibbons.splice(i, 1);
        continue;
      }
      w.mesh.scale.set(0.32 + t * 0.68, 1, 1.35 + t * 0.65);
      w.mesh.material.opacity = w.baseOp * Math.pow(1 - t, 1.4);
    }

    // Update watercolor wind-whip arcs
    for (let i = this.windWhips.length - 1; i >= 0; i--) {
      const w = this.windWhips[i];
      w.age += dt;
      const t = w.age / w.maxAge;
      if (t >= 1) {
        this.group.remove(w.mesh);
        w.mesh.geometry.dispose();
        w.mesh.material.dispose();
        this.windWhips.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - t, 2.5);
      w.mesh.scale.set(0.45 + ease * 1.15, 0.45 + ease * 0.72, 1);
      w.mesh.position.x += w.dirX * dt * 2.8;
      w.mesh.position.z += w.dirZ * dt * 2.8;
      w.mesh.rotation.y += dt * 1.6;
      w.mesh.material.opacity = w.baseOp * (1 - t * t);
    }

    // Update sunlit sparkle trail
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const sp = this.sparkles[i];
      sp.age += dt;
      const t = sp.age / sp.maxAge;
      if (t >= 1) {
        this.group.remove(sp.mesh);
        sp.mesh.material.dispose();
        this.sparkles.splice(i, 1);
        continue;
      }
      sp.mesh.position.y += sp.vy * dt;
      if (camera) sp.mesh.quaternion.copy(camera.quaternion);
      sp.mesh.scale.setScalar(sp.baseSize * (1 - t * 0.75));
      sp.mesh.material.opacity = (1 - t) * 0.92;
    }

    // Update final sink vertical plunge columns
    for (let i = this.plungeColumns.length - 1; i >= 0; i--) {
      const p = this.plungeColumns[i];
      p.age += dt;
      const t = p.age / p.maxAge;
      if (t >= 1) {
        this.group.remove(p.mesh);
        p.mesh.material.dispose();
        this.plungeColumns.splice(i, 1);
        continue;
      }
      const rise = Math.sin(Math.min(1, t * 1.15) * Math.PI);
      const rad = 0.45 + t * p.maxRadius;
      p.mesh.scale.set(rad, Math.max(0.05, rise * p.maxHeight), rad);
      p.mesh.material.opacity = (1 - t) * 0.90;
    }
  }
}
