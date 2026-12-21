import * as THREE from "three";

const PIER_ORIGIN = new THREE.Vector3(0, 0, 4.55);

const RING_TIERS = [
  { distMin: 11.5, distMax: 14.5, radius: 1.55, points: 50, color: 0xe6a145, glow: 0xffe49c },
  { distMin: 18.0, distMax: 22.0, radius: 1.48, points: 75, color: 0xe27e46, glow: 0xffd19c },
  { distMin: 26.0, distMax: 31.0, radius: 1.42, points: 100, color: 0xd95f4a, glow: 0xffbfa6 },
  { distMin: 34.0, distMax: 40.0, radius: 1.50, points: 150, color: 0x2ba88c, glow: 0x9cf7df },
];

export class TargetRingManager {
  constructor(scene) {
    this.scene = scene;
    this.rings = [];
    this.bursts = [];
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this._woodMatCache = new Map();
    this._spawnInitialRings();
  }

  _buildRingMesh(tier) {
    const g = new THREE.Group();

    const woodMat = new THREE.MeshStandardMaterial({
      color: tier.color,
      roughness: 0.72,
      metalness: 0.05,
    });
    const torusGeo = new THREE.TorusGeometry(tier.radius, 0.095, 10, 36);
    torusGeo.rotateX(Math.PI / 2);
    const torus = new THREE.Mesh(torusGeo, woodMat);
    torus.castShadow = true;
    torus.receiveShadow = true;
    g.add(torus);

    // Subtle translucent inner water-glow disc
    const innerGeo = new THREE.RingGeometry(tier.radius * 0.62, tier.radius * 0.94, 32);
    innerGeo.rotateX(-Math.PI / 2);
    const innerMat = new THREE.MeshBasicMaterial({
      color: tier.glow,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.position.y = 0.02;
    g.add(inner);

    // 4 tiny glowing paper-lantern buoys around the rim
    const lanternGeo = new THREE.SphereGeometry(0.13, 10, 8);
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xfff3d1,
      emissive: tier.glow,
      emissiveIntensity: 0.75,
      roughness: 0.4,
    });
    const capGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.05, 8);
    const capMat = new THREE.MeshStandardMaterial({ color: 0x5c3c28, roughness: 0.85 });

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const lx = Math.cos(a) * tier.radius;
      const lz = Math.sin(a) * tier.radius;
      const lantern = new THREE.Mesh(lanternGeo, lanternMat);
      lantern.position.set(lx, 0.16, lz);
      g.add(lantern);
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(lx, 0.27, lz);
      g.add(cap);
    }

    return { group: g, innerMat };
  }

  _pickPosition(tier, index, avoidAngles = []) {
    // Spread rings cleanly across the aiming fan so they look great from behind the boy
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
    return { pos: new THREE.Vector3(x, 0.04, z), angle };
  }

  _spawnInitialRings() {
    RING_TIERS.forEach((tier, idx) => {
      const { group, innerMat } = this._buildRingMesh(tier);
      const { pos, angle } = this._pickPosition(tier, idx, []);
      group.position.copy(pos);
      this.group.add(group);
      this.rings.push({
        tier,
        idx,
        group,
        innerMat,
        pos,
        angle,
        phase: Math.random() * Math.PI * 2,
        hitCooldown: 0,
        respawnTimer: 0,
      });
    });
  }

  checkStonePass(stonePos, prevStonePos, isBounce) {
    let hitResult = null;
    for (const r of this.rings) {
      if (r.hitCooldown > 0 || r.respawnTimer > 0) continue;
      if (stonePos.y > 0.95 && !isBounce) continue;

      // Closest point on XZ segment from prevStonePos to stonePos
      const ax = prevStonePos.x;
      const az = prevStonePos.z;
      const bx = stonePos.x;
      const bz = stonePos.z;
      const abx = bx - ax;
      const abz = bz - az;
      const abLenSq = abx * abx + abz * abz;
      let t = 0;
      if (abLenSq > 1e-6) {
        t = ((r.pos.x - ax) * abx + (r.pos.z - az) * abz) / abLenSq;
        t = Math.max(0, Math.min(1, t));
      }
      const cx = ax + abx * t;
      const cz = az + abz * t;
      const dx = cx - r.pos.x;
      const dz = cz - r.pos.z;
      const distSq = dx * dx + dz * dz;

      if (distSq <= r.tier.radius * r.tier.radius) {
        r.hitCooldown = 1.8;
        r.respawnTimer = 1.1;
        this._spawnHitBurst(r.pos, r.tier.glow);
        hitResult = {
          points: r.tier.points,
          worldPos: r.pos.clone().setY(0.55),
        };
        break;
      }
    }
    return hitResult;
  }

  _spawnHitBurst(pos, color) {
    const count = 18;
    const particles = [];
    const geo = new THREE.SphereGeometry(0.085, 6, 6);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 1,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(pos.x, 0.18, pos.z);
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.25;
      const spd = 2.2 + Math.random() * 2.4;
      this.group.add(m);
      particles.push({
        mesh: m,
        vx: Math.cos(a) * spd,
        vy: 2.8 + Math.random() * 2.4,
        vz: Math.sin(a) * spd,
      });
    }
    this.bursts.push({ particles, age: 0, maxAge: 0.85 });
  }

  update(dt, elapsed) {
    for (const r of this.rings) {
      if (r.hitCooldown > 0) r.hitCooldown = Math.max(0, r.hitCooldown - dt);

      if (r.respawnTimer > 0) {
        r.respawnTimer -= dt;
        const s = Math.max(0.01, r.respawnTimer / 1.1);
        r.group.scale.setScalar(s);
        if (r.respawnTimer <= 0) {
          const otherAngles = this.rings.filter((o) => o !== r).map((o) => o.angle);
          const { pos, angle } = this._pickPosition(r.tier, r.idx, otherAngles);
          r.pos.copy(pos);
          r.angle = angle;
          r.group.position.copy(pos);
          r.group.scale.setScalar(1);
        }
      } else {
        r.group.position.y = 0.04 + Math.sin(elapsed * 2.1 + r.phase) * 0.035;
        r.group.rotation.y = elapsed * 0.22 + r.phase;
        r.innerMat.opacity = 0.26 + Math.sin(elapsed * 3.0 + r.phase) * 0.1;
      }
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const t = b.age / b.maxAge;
      if (t >= 1) {
        b.particles.forEach((p) => {
          this.group.remove(p.mesh);
          p.mesh.material.dispose();
        });
        this.bursts.splice(i, 1);
        continue;
      }
      for (const p of b.particles) {
        p.vy -= 8.5 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.material.opacity = 1 - t;
        p.mesh.scale.setScalar(1 - t * 0.55);
      }
    }
  }
}
