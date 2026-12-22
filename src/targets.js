import * as THREE from "three";

const PIER_ORIGIN = new THREE.Vector3(0, 0, 15.25);

// Warm Ghibli coastal palette: weathered bamboo / cedar rings with glowing Japanese paper lanterns
const RING_TIERS = [
  { distMin: 11.5, distMax: 14.5, radius: 1.55, points: 50,  bamboo: 0xb98d56, accent: 0x7c5530, glow: 0xffd88a, lanternTint: 0xfff0c4 },
  { distMin: 18.0, distMax: 22.0, radius: 1.48, points: 75,  bamboo: 0xa97a49, accent: 0x6f4728, glow: 0xffbc78, lanternTint: 0xffe4b8 },
  { distMin: 26.0, distMax: 31.0, radius: 1.42, points: 100, bamboo: 0x9b6d46, accent: 0x633e25, glow: 0xff9d72, lanternTint: 0xffd8be },
  { distMin: 34.0, distMax: 40.0, radius: 1.50, points: 150, bamboo: 0x8ea37a, accent: 0x4f6443, glow: 0x9ff2d8, lanternTint: 0xdffcf0 },
];

function createLanternPaperTexture(tintHex) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");

  const col = new THREE.Color(tintHex);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);

  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, "rgb(" + Math.round(r * 0.85) + "," + Math.round(g * 0.78) + "," + Math.round(b * 0.65) + ")");
  grad.addColorStop(0.45, "rgb(255, 248, 224)");
  grad.addColorStop(0.65, "rgb(" + r + "," + g + "," + b + ")");
  grad.addColorStop(1.0, "rgb(" + Math.round(r * 0.82) + "," + Math.round(g * 0.74) + "," + Math.round(b * 0.62) + ")");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // Delicate horizontal bamboo-rib lines of a Japanese chochin paper lantern
  ctx.strokeStyle = "rgba(110, 74, 42, 0.34)";
  ctx.lineWidth = 2.0;
  for (let y = 18; y < 118; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y);
    ctx.stroke();
  }

  // Subtle vertical paper-seam ribs
  ctx.strokeStyle = "rgba(120, 82, 46, 0.18)";
  ctx.lineWidth = 1.5;
  for (let x = 0; x < 128; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftHaloTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0.0, "rgba(255, 238, 186, 0.72)");
  g.addColorStop(0.38, "rgba(255, 218, 140, 0.28)");
  g.addColorStop(1.0, "rgba(255, 210, 130, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createIdleRippleTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 86, 128, 128, 124);
  g.addColorStop(0.0, "rgba(255, 255, 255, 0.0)");
  g.addColorStop(0.45, "rgba(235, 252, 255, 0.42)");
  g.addColorStop(0.68, "rgba(255, 255, 255, 0.65)");
  g.addColorStop(0.86, "rgba(220, 248, 252, 0.16)");
  g.addColorStop(1.0, "rgba(220, 248, 252, 0.0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class TargetRingManager {
  constructor(scene) {
    this.scene = scene;
    this.rings = [];
    this.bursts = [];
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.haloTex = createSoftHaloTexture();
    this.idleRippleTex = createIdleRippleTexture();
    this._spawnInitialRings();
  }

  _buildRingMesh(tier) {
    const g = new THREE.Group();

    const bambooMat = new THREE.MeshStandardMaterial({
      color: tier.bamboo,
      roughness: 0.88,
      metalness: 0.0,
    });
    const nodeMat = new THREE.MeshStandardMaterial({
      color: tier.accent,
      roughness: 0.90,
      metalness: 0.0,
    });

    // Slender weathered bamboo/driftwood ring (0.044 radius instead of chunky plastic torus!)
    const torusGeo = new THREE.TorusGeometry(tier.radius, 0.044, 8, 44);
    torusGeo.rotateX(Math.PI / 2);
    const torus = new THREE.Mesh(torusGeo, bambooMat);
    torus.castShadow = true;
    torus.receiveShadow = true;
    g.add(torus);

    // Subtle bamboo node / lashing rings around the hoop
    const jointGeo = new THREE.TorusGeometry(0.052, 0.013, 6, 12);
    for (let j = 0; j < 12; j++) {
      const a = (j / 12) * Math.PI * 2;
      const joint = new THREE.Mesh(jointGeo, nodeMat);
      joint.position.set(Math.cos(a) * tier.radius, 0, Math.sin(a) * tier.radius);
      joint.rotation.y = -a;
      g.add(joint);
    }

    // Soft translucent inner water-shimmer ring
    const innerGeo = new THREE.RingGeometry(tier.radius * 0.72, tier.radius * 0.97, 36);
    innerGeo.rotateX(-Math.PI / 2);
    const innerMat = new THREE.MeshBasicMaterial({
      color: tier.glow,
      transparent: true,
      opacity: 0.20,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.position.y = 0.015;
    g.add(inner);

    // Gentle expanding idle ripple ring on the water around each bamboo hoop
    const idleRippleGeo = new THREE.PlaneGeometry(tier.radius * 2.65, tier.radius * 2.65);
    idleRippleGeo.rotateX(-Math.PI / 2);
    const idleRippleMat = new THREE.MeshBasicMaterial({
      map: this.idleRippleTex,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const idleRipple = new THREE.Mesh(idleRippleGeo, idleRippleMat);
    idleRipple.position.y = 0.012;
    idleRipple.renderOrder = 2;
    g.add(idleRipple);

    // 4 Delicate Japanese floating paper lanterns (toro-nagashi) on weathered driftwood pads
    const paperTex = createLanternPaperTexture(tier.lanternTint);
    const paperMat = new THREE.MeshStandardMaterial({
      map: paperTex,
      color: 0xfff8e6,
      emissive: tier.glow,
      emissiveIntensity: 0.72,
      roughness: 0.65,
      metalness: 0.0,
    });
    const woodDarkMat = new THREE.MeshStandardMaterial({
      color: 0x5c3e26,
      roughness: 0.90,
      metalness: 0.0,
    });
    const haloMat = new THREE.MeshBasicMaterial({
      map: this.haloTex,
      color: tier.glow,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const lathePts = [
      new THREE.Vector2(0.068, 0.0),
      new THREE.Vector2(0.105, 0.05),
      new THREE.Vector2(0.118, 0.12),
      new THREE.Vector2(0.108, 0.19),
      new THREE.Vector2(0.072, 0.24),
    ];
    const lanternBodyGeo = new THREE.LatheGeometry(lathePts, 12);
    const padGeo = new THREE.CylinderGeometry(0.145, 0.155, 0.032, 8);
    const capGeo = new THREE.ConeGeometry(0.125, 0.065, 8);
    const finialGeo = new THREE.SphereGeometry(0.024, 6, 6);
    const reflGeo = new THREE.PlaneGeometry(0.70, 0.70);
    reflGeo.rotateX(-Math.PI / 2);

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const lx = Math.cos(a) * tier.radius;
      const lz = Math.sin(a) * tier.radius;

      const lg = new THREE.Group();
      lg.position.set(lx, 0.01, lz);

      const pad = new THREE.Mesh(padGeo, woodDarkMat);
      pad.position.y = 0.012;
      lg.add(pad);

      const body = new THREE.Mesh(lanternBodyGeo, paperMat);
      body.position.y = 0.03;
      lg.add(body);

      const cap = new THREE.Mesh(capGeo, woodDarkMat);
      cap.position.y = 0.295;
      lg.add(cap);

      const finial = new THREE.Mesh(finialGeo, woodDarkMat);
      finial.position.y = 0.335;
      lg.add(finial);

      const refl = new THREE.Mesh(reflGeo, haloMat);
      refl.position.y = 0.008;
      refl.renderOrder = 2;
      lg.add(refl);

      g.add(lg);
    }

    return { group: g, innerMat, idleRipple, idleRippleMat, paperMat };
  }

  _pickPosition(tier, index, avoidAngles = []) {
    const presetAngles = [-0.26, 0.18, -0.08, 0.34];
    let angle =
      avoidAngles.length === 0
        ? presetAngles[index % presetAngles.length]
        : (Math.random() - 0.5) * 1.05;

    for (let tries = 0; tries < 8; tries++) {
      const tooClose = avoidAngles.some((a) => Math.abs(a - angle) < 0.16);
      if (!tooClose) break;
      angle = (Math.random() - 0.5) * 1.05;
    }

    const dist =
      avoidAngles.length === 0
        ? (tier.distMin + tier.distMax) * 0.5
        : tier.distMin + Math.random() * (tier.distMax - tier.distMin);

    const x = PIER_ORIGIN.x + Math.sin(angle) * dist;
    const z = PIER_ORIGIN.z + Math.cos(angle) * dist;
    return { pos: new THREE.Vector3(x, 0.035, z), angle };
  }

  _spawnInitialRings() {
    RING_TIERS.forEach((tier, idx) => {
      const { group, innerMat, idleRipple, idleRippleMat, paperMat } = this._buildRingMesh(tier);
      const { pos, angle } = this._pickPosition(tier, idx, []);
      group.position.copy(pos);
      this.group.add(group);
      this.rings.push({
        tier,
        idx,
        group,
        innerMat,
        idleRipple,
        idleRippleMat,
        paperMat,
        pos,
        angle,
        phase: Math.random() * Math.PI * 2,
        ripplePhase: Math.random(),
        hitCooldown: 0,
        respawnTimer: 0,
      });
    });
  }

  checkStonePass(stonePos, prevStonePos, isBounce) {
    let hitResult = null;
    for (const r of this.rings) {
      if (r.hitCooldown > 0 || r.respawnTimer > 0) continue;
      const distNow = Math.hypot(stonePos.x - r.pos.x, stonePos.z - r.pos.z);
      const distPrev = Math.hypot(prevStonePos.x - r.pos.x, prevStonePos.z - r.pos.z);
      const minDist = Math.min(distNow, distPrev);
      const hitRadius = isBounce ? r.tier.radius * 1.12 : r.tier.radius * 0.92;
      if (minDist <= hitRadius && stonePos.y < 1.35) {
        r.hitCooldown = 1.8;
        r.respawnTimer = 1.15;
        this._spawnHitBurst(r.pos, r.tier.glow);
        hitResult = {
          points: r.tier.points + (isBounce ? 25 : 0),
          pos: r.pos.clone(),
          worldPos: r.pos.clone().setY(0.55),
          isBounce,
        };
        break;
      }
    }
    return hitResult;
  }

  _spawnHitBurst(pos, colorHex) {
    const geo = new THREE.RingGeometry(0.4, 0.72, 32);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, 0.08, pos.z);
    this.group.add(mesh);
    this.bursts.push({ mesh, age: 0, maxAge: 0.85 });
  }

  update(dt, elapsed) {
    for (const r of this.rings) {
      if (r.hitCooldown > 0) r.hitCooldown = Math.max(0, r.hitCooldown - dt);

      if (r.respawnTimer > 0) {
        r.respawnTimer -= dt;
        const shrink = Math.max(0.001, r.respawnTimer / 1.15);
        r.group.scale.setScalar(shrink);
        if (r.respawnTimer <= 0) {
          const otherAngles = this.rings.filter((o) => o !== r).map((o) => o.angle);
          const { pos, angle } = this._pickPosition(r.tier, r.idx, otherAngles);
          r.pos.copy(pos);
          r.angle = angle;
          r.group.position.copy(pos);
          r.group.scale.setScalar(0.01);
        }
      } else {
        const curS = r.group.scale.x;
        if (curS < 1.0) {
          r.group.scale.setScalar(Math.min(1.0, curS + dt * 2.6));
        }
        r.group.position.y = 0.032 + Math.sin(elapsed * 1.7 + r.phase) * 0.022;
        r.group.rotation.z = Math.sin(elapsed * 1.25 + r.phase) * 0.032;
        r.group.rotation.x = Math.cos(elapsed * 1.05 + r.phase * 0.7) * 0.026;
        r.group.rotation.y += dt * 0.07;

        r.innerMat.opacity = 0.16 + Math.sin(elapsed * 2.3 + r.phase) * 0.06;
        r.paperMat.emissiveIntensity = 0.68 + Math.sin(elapsed * 3.1 + r.phase) * 0.14;

        r.ripplePhase = (r.ripplePhase + dt * 0.34) % 1.0;
        const rs = 0.92 + r.ripplePhase * 0.44;
        r.idleRipple.scale.setScalar(rs);
        r.idleRippleMat.opacity = Math.sin(r.ripplePhase * Math.PI) * 0.38;
      }
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const t = b.age / b.maxAge;
      if (t >= 1) {
        this.group.remove(b.mesh);
        b.mesh.geometry.dispose();
        b.mesh.material.dispose();
        this.bursts.splice(i, 1);
      } else {
        b.mesh.scale.setScalar(1.0 + t * 3.8);
        b.mesh.position.y = 0.08 + t * 0.5;
        b.mesh.material.opacity = (1 - t) * 0.9;
      }
    }
  }
}
