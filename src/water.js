import * as THREE from "three";

/**
 * Ultra-subtle animated shallow-water shimmer overlay at y = 0.015.
 * Kept at ~8-13% alpha glint only on open water, fading smoothly near the island shore,
 * so the hand-painted submerged stones, caustics, duckweed, and koi in island.spz stay crystal clear.
 */
export function createWaterShimmer() {
  const geo = new THREE.PlaneGeometry(14, 14, 1, 1);
  geo.rotateX(-Math.PI / 2);

  const uniforms = {
    uTime: { value: 0 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec2 p = vWorldPos.xz;

        // Smooth mask to keep shimmer off the upper-left stone island & wooden pier
        // Island landmass sits roughly around x in [-4.0, 1.1], z in [-8.0, -3.5]
        vec2 islandDelta = (p - vec2(-1.4, -5.4)) / vec2(2.6, 2.2);
        float islandMask = smoothstep(0.75, 1.38, length(islandDelta));

        // Subtle mask around the pier planks running from (0.2, -4.1) to (1.6, -2.7)
        vec2 pierA = vec2(0.05, -4.2);
        vec2 pierB = vec2(1.65, -2.65);
        vec2 pa = p - pierA;
        vec2 ba = pierB - pierA;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        float pierDist = length(pa - ba * h);
        float pierMask = smoothstep(0.32, 0.72, pierDist);

        // Soft outer fade so plane edges never appear
        float outerMask = 1.0 - smoothstep(4.2, 6.6, length(p - vec2(0.4, -3.8)));

        float mask = islandMask * pierMask * outerMask;
        if (mask < 0.005) discard;

        // Dual drifting caustic-like shimmer layers
        float t = uTime * 0.32;
        float n1 = noise(p * 2.1 + vec2(t * 0.9, t * 0.55));
        float n2 = noise(p * 3.6 - vec2(t * 0.7, -t * 0.85));
        float caustic = abs(n1 - n2);
        float ridge = 1.0 - smoothstep(0.0, 0.14, caustic);

        // Gentle fine sunlight sparkle
        float n3 = noise(p * 7.5 + vec2(t * 1.4, -t * 1.1));
        float glint = smoothstep(0.74, 0.95, n3) * ridge;

        // Warm sunlit ivory-aqua tint, ultra-subtle alpha (8-13% peak)
        vec3 col = mix(vec3(0.85, 0.97, 0.95), vec3(1.0, 0.99, 0.93), glint);
        float alpha = (ridge * 0.075 + glint * 0.085) * mask;

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0.4, 0.015, -4.0);
  mesh.renderOrder = 2;

  return {
    mesh,
    update(elapsed) {
      uniforms.uTime.value = elapsed;
    },
  };
}

/**
 * Gentle drifting sunlit pollen / warm island dust motes in the air.
 */
export function createPollenMotes(count = 44) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 6.8 + 0.3;
    positions[i * 3 + 1] = 0.25 + Math.random() * 2.1;
    positions[i * 3 + 2] = -1.6 - Math.random() * 5.6;
    seeds[i] = Math.random() * 100.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;

      void main() {
        vec3 pos = position;
        float t = uTime * 0.28 + aSeed;
        pos.x += sin(t * 0.9) * 0.22;
        pos.y += sin(t * 1.3 + 1.4) * 0.14;
        pos.z += cos(t * 0.75) * 0.18;

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (18.0 + 10.0 * sin(t * 1.7)) * uPixelRatio / max(-mv.z, 1.0);
        vAlpha = 0.32 + 0.28 * sin(t * 1.5);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float soft = 1.0 - smoothstep(0.08, 0.5, d);
        gl_FragColor = vec4(1.0, 0.97, 0.86, soft * vAlpha);
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  points.renderOrder = 6;

  return {
    points,
    update(elapsed) {
      uniforms.uTime.value = elapsed;
    },
  };
}
