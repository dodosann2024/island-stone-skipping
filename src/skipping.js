import * as THREE from "three";

const GRAVITY = 7.4;

/**
 * Hand-painted concentric watercolor ripple shader on y = 0.022.
 */
function createRippleMesh(x, z, maxRadius, duration, seed) {
  const geo = new THREE.PlaneGeometry(2, 2, 1, 1);
  geo.rotateX(-Math.PI / 2);

  const uniforms = {
    uProgress: { value: 0 },
    uSeed: { value: seed },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uProgress;
      uniform float uSeed;
      varying vec2 vUv;

      void main() {
        float p = clamp(uProgress, 0.0, 1.0);
        float angle = atan(vUv.y, vUv.x);

        // Organic hand-painted wobble
        float wobble = sin(angle * 5.0 + uSeed) * 0.024
                     + sin(angle * 9.0 - uSeed * 1.7) * 0.013
                     + cos(angle * 3.0 + uSeed * 0.6) * 0.018;
        float r = length(vUv) + wobble;

        // Three concentric watercolor rings staggered gently in time
        float r1 = mix(0.08, 0.94, pow(p, 0.72));
        float r2 = mix(0.03, 0.72, pow(max(p - 0.07, 0.0) / 0.93, 0.74));
        float r3 = mix(0.01, 0.48, pow(max(p - 0.16, 0.0) / 0.84, 0.76));

        float w1 = mix(0.064, 0.024, p);
        float w2 = mix(0.050, 0.020, p);
        float w3 = mix(0.040, 0.016, p);

        float ring1 = smoothstep(w1, 0.0, abs(r - r1));
        float ring2 = smoothstep(w2, 0.0, abs(r - r2)) * smoothstep(0.05, 0.14, p) * 0.86;
        float ring3 = smoothstep(w3, 0.0, abs(r - r3)) * smoothstep(0.14, 0.25, p) * 0.64;

        // Soft turquoise watercolor outer halo around primary ring
        float halo = smoothstep(w1 * 2.6, 0.0, abs(r - (r1 - 0.018))) * 0.42;

        // Brushstroke-like angular modulation
        float brush = 0.80 + 0.20 * sin(angle * 7.0 + uSeed * 2.1 + p * 2.0);

        float fade = smoothstep(0.0, 0.05, p) * pow(1.0 - p, 1.18);
        float intensity = max(ring1, max(ring2, ring3)) * brush;

        vec3 ivory = vec3(1.0, 0.995, 0.95);
        vec3 aqua = vec3(0.45, 0.88, 0.84);
        vec3 col = mix(aqua, ivory, smoothstep(0.12, 0.72, intensity));

        float alpha = clamp((intensity * 0.94 + halo * 0.55) * fade, 0.0, 0.95);
        if (alpha < 0.008) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, 0.024, z);
  mesh.scale.setScalar(maxRadius);
  mesh.renderOrder = 4;

  return {
    mesh,
    uniforms,
    age: 0,
    duration,
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}

export class StoneSkippingSystem {
  constructor(scene, { onBounce, onThrow } = {}) {
    this.scene = scene;
    this.onBounce = onBounce || (() => {});
    this.onThrow = onThrow || (() => {});

    this.stones = [];
    this.ripples = [];
    this.droplets = [];

    // Smooth flat river pebble (slightly larger & warmer-lit so it reads crisply mid-air)
    this.pebbleGeo = new THREE.SphereGeometry(0.054, 14, 10);
    this.pebbleGeo.scale(1.18, 0.42, 0.94);
    this.pebbleMat = new THREE.MeshStandardMaterial({
      color: 0x5c5b56,
      roughness: 0.88,
      metalness: 0.0,
      emissive: 0x262420,
      emissiveIntensity: 0.35,
    });

    // Droplet geometry & material
    this.dropGeo = new THREE.SphereGeometry(0.017, 6, 6);
    this.dropMat = new THREE.MeshBasicMaterial({
      color: 0xf9fdfc,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
  }

  /**
   * Launch a flat river pebble from startPos toward targetPos on y = 0.
   */
  launchStone(startPos, targetPos, opts = {}) {
    const dir = new THREE.Vector3(targetPos.x - startPos.x, 0, targetPos.z - startPos.z);
    let dist = dir.length();
    if (dist < 0.35) {
      dir.set(-0.92, 0, 0.38).normalize();
      dist = 2.4;
    } else {
      dir.normalize();
    }

    const power = opts.power ?? THREE.MathUtils.clamp(dist / 3.2, 0.45, 1.15);
    const maxSkips = opts.maxSkips ?? Math.round(THREE.MathUtils.lerp(3, 8, THREE.MathUtils.clamp((power - 0.42) / 0.72, 0, 1)));

    const speedH = opts.speedH ?? THREE.MathUtils.lerp(2.0, 3.25, THREE.MathUtils.clamp(power, 0, 1.15));
    const vx = dir.x * speedH;
    const vz = dir.z * speedH;
    // Low flat skimming release like a real stone skip
    const vy = opts.vy ?? 0.22;

    const mesh = new THREE.Mesh(this.pebbleGeo, this.pebbleMat);
    mesh.position.copy(startPos);
    mesh.renderOrder = 6;
    this.scene.add(mesh);

    const stone = {
      mesh,
      pos: startPos.clone(),
      vel: new THREE.Vector3(vx, vy, vz),
      bounces: 0,
      maxSkips,
      spin: 20 + Math.random() * 8,
      sinking: false,
      sinkAge: 0,
    };

    this.stones.push(stone);
    this.onThrow(dir);
    return stone;
  }

  /**
   * Deterministic photogenic 6-skip throw across the bright center turquoise water
   * between the pier tip and the mossy shallow stones.
   */
  triggerDemoSkip(handPos) {
    for (const s of this.stones) {
      this.scene.remove(s.mesh);
    }
    this.stones.length = 0;

    // Aim across the open turquoise water (center-front, above the bottom HUD badge)
    const target = new THREE.Vector3(-1.1, 0, -2.15);
    return this.launchStone(handPos, target, {
      maxSkips: 6,
      speedH: 2.35,
      vy: 0.16,
    });
  }

  spawnRipple(x, z, strength = 1.0) {
    const maxRadius = THREE.MathUtils.lerp(0.42, 0.84, THREE.MathUtils.clamp(strength, 0.25, 1.0));
    const duration = THREE.MathUtils.lerp(2.0, 2.8, THREE.MathUtils.clamp(strength, 0.25, 1.0));
    const ripple = createRippleMesh(x, z, maxRadius, duration, Math.random() * 30);
    this.scene.add(ripple.mesh);
    this.ripples.push(ripple);
  }

  spawnSplash(x, z, strength = 1.0) {
    const count = Math.round(7 + strength * 6);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const spd = (0.35 + Math.random() * 0.6) * strength;
      const mesh = new THREE.Mesh(this.dropGeo, this.dropMat);
      mesh.position.set(x, 0.03, z);
      const s = 0.7 + Math.random() * 0.85 * strength;
      mesh.scale.setScalar(s);
      mesh.renderOrder = 6;
      this.scene.add(mesh);

      this.droplets.push({
        mesh,
        vel: new THREE.Vector3(
          Math.cos(angle) * spd,
          (1.05 + Math.random() * 0.85) * Math.sqrt(strength),
          Math.sin(angle) * spd
        ),
        age: 0,
        maxAge: 0.52 + Math.random() * 0.22,
      });
    }
  }

  update(dt) {
    const step = Math.min(dt, 0.05);

    for (let i = this.stones.length - 1; i >= 0; i--) {
      const s = this.stones[i];
      if (s.sinking) {
        s.sinkAge += step;
        s.pos.y -= step * 0.35;
        s.mesh.position.copy(s.pos);
        s.mesh.scale.setScalar(Math.max(0.01, 1 - s.sinkAge * 2.5));
        if (s.sinkAge >= 0.4) {
          this.scene.remove(s.mesh);
          this.stones.splice(i, 1);
        }
        continue;
      }

      s.vel.y -= GRAVITY * step;
      s.pos.addScaledVector(s.vel, step);
      s.mesh.position.copy(s.pos);
      s.mesh.rotation.y += s.spin * step;
      s.mesh.rotation.z = Math.sin(s.bounces * 1.4) * 0.14;

      if (s.pos.y <= 0.022 && s.vel.y < 0) {
        s.pos.y = 0.022;
        s.bounces += 1;

        const strength = Math.max(0.36, 1.0 - (s.bounces - 1) * 0.11);
        this.spawnRipple(s.pos.x, s.pos.z, strength);
        this.spawnSplash(s.pos.x, s.pos.z, strength);

        const isFinal = s.bounces >= s.maxSkips || s.vel.lengthSq() < 0.25;
        this.onBounce(s.bounces, s.pos.clone(), isFinal);

        if (isFinal) {
          s.sinking = true;
        } else {
          // Crisp low skimming bounce: ~0.26-0.34s air time per skip
          s.vel.x *= 0.85;
          s.vel.z *= 0.85;
          s.vel.y = THREE.MathUtils.clamp(Math.abs(s.vel.y) * 0.78, 0.92, 1.45);
        }
      }
    }

    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.age += step;
      const p = r.age / r.duration;
      if (p >= 1.0) {
        this.scene.remove(r.mesh);
        r.dispose();
        this.ripples.splice(i, 1);
      } else {
        r.uniforms.uProgress.value = p;
      }
    }

    for (let i = this.droplets.length - 1; i >= 0; i--) {
      const d = this.droplets[i];
      d.age += step;
      d.vel.y -= GRAVITY * 0.85 * step;
      d.mesh.position.addScaledVector(d.vel, step);
      if (d.age >= d.maxAge || d.mesh.position.y < -0.02) {
        this.scene.remove(d.mesh);
        this.droplets.splice(i, 1);
      }
    }
  }
}
