import * as THREE from "three";

export class SkippingSystem {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.cb = callbacks;

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.activeStone = null;
    this.ripples = [];
    this.droplets = [];

    this._buildAimVisuals();
    this._buildPebbleTemplate();
  }

  _buildPebbleTemplate() {
    this.pebbleGeo = new THREE.SphereGeometry(0.11, 14, 10);
    this.pebbleGeo.scale(1.18, 0.34, 0.96);
    this.pebbleMat = new THREE.MeshStandardMaterial({
      color: 0x5c6870,
      roughness: 0.72,
      metalness: 0.08,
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

    // 18 dotted arc spheres
    this.aimDots = [];
    const dotGeo = new THREE.SphereGeometry(0.065, 8, 8);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfff8e4,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      });
      const dot = new THREE.Mesh(dotGeo, mat);
      this.aimGroup.add(dot);
      this.aimDots.push(dot);
    }

    // First-bounce landing ring on water
    const ringGeo = new THREE.RingGeometry(0.32, 0.46, 32);
    ringGeo.rotateX(-Math.PI / 2);
    this.aimRingMat = new THREE.MeshBasicMaterial({
      color: 0xfff6d8,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.aimRing = new THREE.Mesh(ringGeo, this.aimRingMat);
    this.aimRing.position.y = 0.035;
    this.aimGroup.add(this.aimRing);

    // Subtle direction guide line on water extending past first bounce
    const guideGeo = new THREE.PlaneGeometry(0.14, 10.0);
    guideGeo.rotateX(-Math.PI / 2);
    guideGeo.translate(0, 0.025, 5.0);
    this.aimGuideMat = new THREE.MeshBasicMaterial({
      color: 0xfff8e8,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    this.aimGuide = new THREE.Mesh(guideGeo, this.aimGuideMat);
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

    // Solve time until y = 0.02
    const y0 = Math.max(0.55, origin.y);
    const disc = vy0 * vy0 + 2 * gravity * (y0 - 0.02);
    const tHit = (vy0 + Math.sqrt(Math.max(0.01, disc))) / gravity;

    const dotCol = isSweet ? 0x57f0b8 : 0xfff6da;
    for (let i = 0; i < this.aimDots.length; i++) {
      const f = (i + 1) / (this.aimDots.length + 1);
      const t = f * tHit;
      const x = origin.x + dirX * horizSpeed * t;
      const z = origin.z + dirZ * horizSpeed * t;
      const y = Math.max(0.04, y0 + vy0 * t - 0.5 * gravity * t * t);
      const dot = this.aimDots[i];
      dot.position.set(x, y, z);
      dot.material.color.setHex(dotCol);
      dot.material.opacity = (1 - f * 0.35) * 0.88;
      dot.scale.setScalar(0.85 + Math.sin(elapsed * 6 - i * 0.45) * 0.16);
    }

    const hitX = origin.x + dirX * horizSpeed * tHit;
    const hitZ = origin.z + dirZ * horizSpeed * tHit;
    this.aimRing.position.set(hitX, 0.035, hitZ);
    this.aimRingMat.color.setHex(dotCol);
    const pulse = 1.0 + Math.sin(elapsed * 7.0) * 0.14;
    this.aimRing.scale.setScalar(isSweet ? pulse * 1.18 : pulse);

    this.aimGuide.position.set(hitX, 0.025, hitZ);
    this.aimGuide.rotation.y = aimYaw;
    this.aimGuideMat.color.setHex(dotCol);
    this.aimGuideMat.opacity = isSweet ? 0.36 : 0.22;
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

    // Determine spin stability (sweet spot -> 8-12+ skips; normal -> 3-6; weak/over -> 1-4)
    let maxSkips;
    if (isSweet) {
      maxSkips = 8 + Math.floor(Math.random() * 5); // 8..12
    } else if (power < 0.28) {
      maxSkips = 1 + Math.floor(Math.random() * 2); // 1..2
    } else if (power > 0.92) {
      maxSkips = 2 + Math.floor(Math.random() * 3); // 2..4 (overcharged nose-dive)
    } else {
      maxSkips = 4 + Math.floor(Math.random() * 3); // 4..6
    }

    const mesh = new THREE.Mesh(this.pebbleGeo, this.pebbleMat);
    mesh.castShadow = true;
    mesh.position.copy(origin);
    this.group.add(mesh);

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

  _spawnRipple(x, z, scaleBoost = 1.0, isFinal = false) {
    const rings = isFinal ? 3 : 2;
    for (let i = 0; i < rings; i++) {
      const geo = new THREE.RingGeometry(0.20, 0.36, 36);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.92 - i * 0.16,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 0.03 + i * 0.004, z);
      this.group.add(mesh);
      this.ripples.push({
        mesh,
        age: -i * 0.11,
        maxAge: isFinal ? 1.55 : 1.15,
        maxScale: (isFinal ? 5.6 : 4.2) * scaleBoost,
      });
    }

    // Watercolor foam burst disc
    const foamGeo = new THREE.CircleGeometry(0.24 * scaleBoost, 16);
    foamGeo.rotateX(-Math.PI / 2);
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const foam = new THREE.Mesh(foamGeo, foamMat);
    foam.position.set(x, 0.032, z);
    this.group.add(foam);
    this.ripples.push({
      mesh: foam,
      age: 0,
      maxAge: 0.48,
      maxScale: 2.3 * scaleBoost,
    });
  }

  _spawnDroplets(x, z, count = 13, boost = 1.0) {
    const geo = new THREE.SphereGeometry(0.048, 6, 6);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xe4fbfa : 0xffffff,
        transparent: true,
        opacity: 0.9,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, 0.06, z);
      const a = Math.random() * Math.PI * 2;
      const spd = (0.9 + Math.random() * 2.2) * boost;
      this.group.add(m);
      this.droplets.push({
        mesh: m,
        vx: Math.cos(a) * spd,
        vy: (2.2 + Math.random() * 2.6) * boost,
        vz: Math.sin(a) * spd,
        age: 0,
        maxAge: 0.55 + Math.random() * 0.25,
      });
    }
  }

  update(dt) {
    if (this.activeStone) {
      const s = this.activeStone;
      s.prevPos.copy(s.pos);

      if (!s.sinking) {
        s.vel.y -= s.gravity * dt;
        // Gentle air drag & spin curve
        s.vel.x += s.curveBias * dt;
        s.pos.addScaledVector(s.vel, dt);
        s.mesh.position.copy(s.pos);
        s.mesh.rotation.y += s.spin * dt;
        s.mesh.rotation.z = Math.sin(s.pos.z * 0.5) * 0.14;

        // Check pass through target rings mid-flight
        if (this.cb.onStoneMove) {
          this.cb.onStoneMove(s.pos, s.prevPos, false);
        }

        // Water impact check
        if (s.pos.y <= 0.03 && s.vel.y < 0) {
          s.pos.y = 0.03;
          const horizSpd = Math.hypot(s.vel.x, s.vel.z);

          if (s.skips < s.maxSkips && horizSpd > 3.8) {
            s.skips += 1;
            const decay = s.isSweet ? 0.905 : 0.84;
            s.vel.x *= decay;
            s.vel.z *= decay;
            s.vel.y = Math.max(2.15, Math.min(4.8, horizSpd * 0.215));

            const scaleBoost = Math.max(0.65, 1.15 - s.skips * 0.06);
            this._spawnRipple(s.pos.x, s.pos.z, scaleBoost, false);
            this._spawnDroplets(s.pos.x, s.pos.z, 13, scaleBoost);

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
            // Final splash & sink
            s.sinking = true;
            s.sinkTimer = 0;
            this._spawnRipple(s.pos.x, s.pos.z, 1.15, true);
            this._spawnDroplets(s.pos.x, s.pos.z, 16, 1.05);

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

    // Update ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.age += dt;
      if (r.age < 0) continue;
      const t = r.age / r.maxAge;
      if (t >= 1) {
        this.group.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mesh.material.dispose();
        this.ripples.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - t, 2.2);
      r.mesh.scale.setScalar(1 + ease * r.maxScale);
      r.mesh.material.opacity = (1 - t) * 0.88;
    }

    // Update water droplets
    for (let i = this.droplets.length - 1; i >= 0; i--) {
      const d = this.droplets[i];
      d.age += dt;
      const t = d.age / d.maxAge;
      if (t >= 1 || d.mesh.position.y < -0.1) {
        this.group.remove(d.mesh);
        d.mesh.material.dispose();
        this.droplets.splice(i, 1);
        continue;
      }
      d.vy -= 11.5 * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
      d.mesh.material.opacity = (1 - t) * 0.9;
    }
  }
}
