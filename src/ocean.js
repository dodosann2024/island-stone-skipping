import * as THREE from "three";

/**
 * Crystal-clear tropical coastal ocean.
 * Multi-directional Gerstner swells + FBM detail normals, Fresnel sky reflection,
 * sun sparkle, depth absorption, shallow caustics, and shoreline foam from a baked SDF.
 */

const SHORE_EXTENT = 42;
const SHORE_SIZE = 256;

function gerstnerGLSL() {
  return /* glsl */ `
    vec3 gerstner(vec2 xz, float t, vec2 dir, float steep, float waveLen, float speed, inout vec3 tangent, inout vec3 binormal) {
      float k = 6.2831853 / waveLen;
      float a = steep / k;
      vec2 d = normalize(dir);
      float f = k * dot(d, xz) - speed * t;
      float sf = sin(f);
      float cf = cos(f);
      tangent += vec3(
        -d.x * d.x * steep * sf,
        d.x * steep * cf,
        -d.x * d.y * steep * sf
      );
      binormal += vec3(
        -d.x * d.y * steep * sf,
        d.y * steep * cf,
        -d.y * d.y * steep * sf
      );
      return vec3(d.x * a * cf, a * sf, d.y * a * cf);
    }
  `;
}

function noiseGLSL() {
  return /* glsl */ `
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p = rot * p * 2.07;
        a *= 0.5;
      }
      return v;
    }
    float causticNet(vec2 p, float t) {
      vec2 w = vec2(fbm(p * 0.55 + vec2(t * 0.12, -t * 0.09)),
                    fbm(p * 0.62 + vec2(-t * 0.10, t * 0.13) + 4.7));
      vec2 q = p + (w - 0.5) * 1.8;
      float a = abs(sin(q.x * 1.55 + q.y * 1.05 + t * 0.85));
      float b = abs(sin(q.x * 0.95 - q.y * 1.45 - t * 0.72 + 1.7));
      float c = abs(sin((q.x * 0.7 + q.y) * 1.15 + t * 0.64));
      float n = 1.0 - min(min(a, b), c);
      float soft = pow(clamp(n, 0.0, 1.0), 4.2);
      return soft * smoothstep(0.28, 0.78, fbm(q * 0.85 + t * 0.05));
    }
  `;
}

export function createSandySeabed() {
  const geo = new THREE.CircleGeometry(78, 96);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float r = length(wp.xz);
        // Gentle sandy shelf: shallow near the island, deeper farther out
        wp.y = mix(-0.18, -1.85, smoothstep(11.0, 46.0, r));
        wp.y += sin(wp.x * 0.35 + wp.z * 0.28) * 0.025;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      ${noiseGLSL()}
      void main() {
        vec2 p = vWorldPos.xz;
        float r = length(p);
        float n = fbm(p * 0.55);
        float n2 = fbm(p * 1.8 + 3.1);
        vec3 sand = mix(vec3(0.78, 0.70, 0.50), vec3(0.90, 0.82, 0.62), n);
        sand = mix(sand, vec3(0.62, 0.58, 0.42), n2 * 0.28);
        // Wet darker sand near the waterline
        sand *= mix(0.78, 1.0, smoothstep(10.4, 13.5, r));
        // Soft caustic shimmer on the shallow shelf
        float shallow = 1.0 - smoothstep(11.0, 22.0, r);
        float cau = causticNet(p * 1.15, uTime * 0.9);
        sand += vec3(0.22, 0.28, 0.18) * cau * shallow * 0.55;
        // Fade into deep teal so the disc edge never shows
        vec3 deep = vec3(0.05, 0.22, 0.30);
        sand = mix(sand, deep, smoothstep(28.0, 62.0, r));
        gl_FragColor = vec4(sand, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.0;
  mesh.receiveShadow = true;
  mesh.renderOrder = -1;
  return {
    mesh,
    update(elapsed) {
      mat.uniforms.uTime.value = elapsed;
    },
  };
}

export function createCoastalOcean(sunDir) {
  const geo = new THREE.PlaneGeometry(480, 480, 180, 180);
  geo.rotateX(-Math.PI / 2);

  const dummyTex = new THREE.DataTexture(new Uint8Array([20, 80, 90, 255]), 1, 1);
  dummyTex.needsUpdate = true;
  const dummyDepth = new THREE.DepthTexture(1, 1);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone().normalize() },
      uFogColor: { value: new THREE.Color(0xd7eef0) },
      uFogDensity: { value: 0.0036 },
      uDepthTex: { value: dummyDepth },
      uRefractTex: { value: dummyTex },
      uShoreSdf: { value: dummyTex },
      uHeightMap: { value: dummyTex },
      uHasMaps: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uNear: { value: 0.1 },
      uFar: { value: 360 },
      uInvViewProj: { value: new THREE.Matrix4() },
      uShoreExtent: { value: SHORE_EXTENT },
      uCameraPos: { value: new THREE.Vector3() },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec4 vClipPos;
      ${gerstnerGLSL()}
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float dist = length(wp.xz);
        float shoreFade = smoothstep(9.5, 18.0, dist);
        float amp = mix(0.18, 1.0, shoreFade);

        vec3 tangent = vec3(1.0, 0.0, 0.0);
        vec3 binormal = vec3(0.0, 0.0, 1.0);
        vec3 disp = vec3(0.0);
        disp += gerstner(wp.xz, uTime, vec2(1.0, 0.28), 0.085 * amp, 18.0, 1.15, tangent, binormal);
        disp += gerstner(wp.xz, uTime, vec2(-0.42, 1.0), 0.070 * amp, 11.5, 1.42, tangent, binormal);
        disp += gerstner(wp.xz, uTime, vec2(0.72, -0.68), 0.048 * amp, 7.2, 1.78, tangent, binormal);
        disp += gerstner(wp.xz, uTime, vec2(-0.88, -0.35), 0.032 * amp, 4.4, 2.15, tangent, binormal);
        wp.xyz += disp;

        vWorldNormal = normalize(cross(binormal, tangent));
        vWorldPos = wp.xyz;
        vClipPos = projectionMatrix * viewMatrix * wp;
        gl_Position = vClipPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform sampler2D uDepthTex;
      uniform sampler2D uRefractTex;
      uniform sampler2D uShoreSdf;
      uniform sampler2D uHeightMap;
      uniform float uHasMaps;
      uniform vec2 uResolution;
      uniform float uNear;
      uniform float uFar;
      uniform mat4 uInvViewProj;
      uniform float uShoreExtent;
      uniform vec3 uCameraPos;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec4 vClipPos;
      ${noiseGLSL()}

      vec3 worldFromDepth(vec2 uv, float depth) {
        vec4 ndc = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
        vec4 wp = uInvViewProj * ndc;
        return wp.xyz / max(wp.w, 1e-5);
      }

      vec3 skyColor(vec3 dir) {
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 horizon = vec3(0.93, 0.90, 0.82);
        vec3 mid = vec3(0.52, 0.78, 0.90);
        vec3 zenith = vec3(0.24, 0.54, 0.80);
        vec3 sky = mix(horizon, mid, smoothstep(0.0, 0.28, h));
        sky = mix(sky, zenith, smoothstep(0.22, 0.88, h));
        float sunAmt = max(dot(dir, uSunDir), 0.0);
        sky += vec3(1.0, 0.90, 0.70) * pow(sunAmt, 18.0) * 0.55;
        sky += vec3(1.0, 0.97, 0.88) * smoothstep(0.996, 0.9996, sunAmt) * 0.85;
        return sky;
      }

      vec2 shoreUv(vec2 xz) {
        return xz / (uShoreExtent * 2.0) + 0.5;
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;
        vec2 screenUv = gl_FragCoord.xy / uResolution;

        // Detail normals from layered FBM, rotated so no axis-aligned tiling
        vec2 nUv1 = p * 0.38 + vec2(t * 0.045, -t * 0.032);
        vec2 nUv2 = mat2(0.86, 0.51, -0.51, 0.86) * p * 0.92 + vec2(-t * 0.06, t * 0.04);
        vec2 nUv3 = mat2(0.62, -0.78, 0.78, 0.62) * p * 2.15 + vec2(t * 0.09, t * 0.05);
        float e = 0.045;
        float hC = fbm(nUv1) * 0.55 + fbm(nUv2) * 0.30 + fbm(nUv3) * 0.15;
        float hX = fbm(nUv1 + vec2(e, 0.0)) * 0.55 + fbm(nUv2 + vec2(e, 0.0)) * 0.30 + fbm(nUv3 + vec2(e, 0.0)) * 0.15;
        float hZ = fbm(nUv1 + vec2(0.0, e)) * 0.55 + fbm(nUv2 + vec2(0.0, e)) * 0.30 + fbm(nUv3 + vec2(0.0, e)) * 0.15;
        vec3 detailN = normalize(vec3((hC - hX) * 2.4, 1.0, (hC - hZ) * 2.4));
        vec3 N = normalize(mix(vWorldNormal, detailN, 0.42));

        vec3 V = normalize(uCameraPos - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 R = reflect(-V, N);

        // Depth-based water column
        float sceneDepth = texture2D(uDepthTex, screenUv).x;
        vec3 sceneWorld = worldFromDepth(screenUv, sceneDepth);
        float waterDepth = max(0.0, vWorldPos.y - sceneWorld.y);
        // If depth is sky/far, treat as deep ocean
        if (sceneDepth > 0.9992) waterDepth = 8.0;

        // Fallback radial depth if maps aren't ready
        float r = length(p);
        float radialDepth = mix(0.18, 6.5, smoothstep(10.8, 38.0, r));
        waterDepth = mix(radialDepth, waterDepth, 0.82);

        // Shore SDF / height
        float sdf = 8.0;
        float groundH = -1.2;
        if (uHasMaps > 0.5) {
          vec2 suv = shoreUv(p);
          if (suv.x > 0.0 && suv.x < 1.0 && suv.y > 0.0 && suv.y < 1.0) {
            sdf = texture2D(uShoreSdf, suv).r * 16.0 - 8.0; // decode
            groundH = texture2D(uHeightMap, suv).r * 8.0 - 1.5;
          }
        }

        // Optical absorption: turquoise shallows -> teal -> cerulean
        vec3 absorb = vec3(0.42, 0.16, 0.10);
        vec3 transmit = exp(-absorb * waterDepth * 1.15);
        vec3 shallowCol = vec3(0.18, 0.75, 0.69);
        vec3 midCol = vec3(0.06, 0.43, 0.55);
        vec3 deepCol = vec3(0.024, 0.16, 0.36);
        vec3 body = mix(shallowCol, midCol, smoothstep(0.35, 2.4, waterDepth));
        body = mix(body, deepCol, smoothstep(2.2, 7.5, waterDepth));

        // Refract the seabed / submerged island through the surface
        vec2 refractOff = N.xz * (0.018 + 0.012 * (1.0 - transmit.g));
        vec3 refracted = texture2D(uRefractTex, clamp(screenUv + refractOff, 0.001, 0.999)).rgb;
        refracted = pow(max(refracted, vec3(0.0)), vec3(1.0 / 2.2));
        vec3 through = mix(body, refracted, transmit * 0.92);
        // Keep a hint of body color so refraction never looks like a hole
        vec3 col = mix(body, through, 0.78);

        // Shallow caustic networks dancing on the visible seabed
        float shallowMask = (1.0 - smoothstep(0.15, 2.6, waterDepth)) * smoothstep(-0.05, 0.25, waterDepth);
        float cau = causticNet(p * 1.05 + N.xz * 1.4, t);
        col += vec3(0.28, 0.34, 0.22) * cau * shallowMask * 0.55;

        // Fresnel sky / horizon reflection
        float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 sky = skyColor(normalize(vec3(R.x, abs(R.y), R.z)));
        col = mix(col, sky, clamp(fresnel * 0.78, 0.0, 0.82));

        // Sun specular sparkle on wave crests
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 280.0);
        float sparkleNoise = fbm(p * 3.4 + vec2(t * 0.35, -t * 0.28));
        float sparkle = spec * smoothstep(0.42, 0.78, sparkleNoise + spec * 0.4);
        float crest = smoothstep(0.02, 0.10, vWorldPos.y);
        col += vec3(1.0, 0.95, 0.84) * sparkle * (1.05 + crest * 1.35);
        // Broader sun glitter lane
        float glitter = pow(max(dot(N, H), 0.0), 54.0) * 0.14;
        col += vec3(1.0, 0.94, 0.80) * glitter * (0.35 + 0.65 * sparkleNoise);

        // Shoreline surf / foam following the actual island + pier contour
        float foamNoise = fbm(p * 1.15 + vec2(t * 0.07, -t * 0.05));
        float foamNoise2 = fbm(p * 2.6 - vec2(t * 0.11, t * 0.08));
        float lap = sin(sdf * 3.4 - t * 1.85 + foamNoise * 3.2) * 0.5 + 0.5;
        float shoreBand = 1.0 - smoothstep(0.05, 1.55, abs(sdf - 0.18));
        float innerWash = smoothstep(-0.15, 0.35, sdf) * (1.0 - smoothstep(0.35, 1.85, sdf));
        float foam = shoreBand * smoothstep(0.28, 0.78, lap + foamNoise * 0.45);
        foam = max(foam, innerWash * smoothstep(0.40, 0.82, foamNoise2 + lap * 0.35) * 0.85);
        // Thin receding lace just offshore
        float lace = (1.0 - smoothstep(0.0, 0.28, abs(sdf - 1.15 - sin(t * 0.7 + p.x * 0.2) * 0.18))) *
                     smoothstep(0.45, 0.78, foamNoise2);
        foam = clamp(foam * 0.92 + lace * 0.45, 0.0, 0.92);
        // Extra wrap around pier pilings / shallow posts
        float piling = (1.0 - smoothstep(0.0, 0.42, abs(sdf))) * step(groundH, 0.55) * step(0.02, groundH);
        foam = max(foam, piling * smoothstep(0.35, 0.75, foamNoise) * 0.55);

        vec3 foamCol = mix(vec3(0.82, 0.92, 0.91), vec3(0.95, 0.97, 0.93), foamNoise2);
        col = mix(col, foamCol, foam * 0.86);

        // Transparency: crystal shallows, richer opacity in deep water, foam more opaque
        float alpha = mix(0.42, 0.90, smoothstep(0.12, 3.4, waterDepth));
        alpha = mix(alpha, 0.96, foam * 0.7);
        alpha = clamp(alpha + fresnel * 0.12, 0.38, 0.97);

        // Horizon mist
        float camDist = length(uCameraPos - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
        alpha = mix(alpha, 1.0, clamp(fogFactor * 1.1, 0.0, 1.0));

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.0;
  mesh.renderOrder = 1;
  mesh.frustumCulled = false;

  return {
    mesh,
    material: mat,
    update(elapsed) {
      mat.uniforms.uTime.value = elapsed;
    },
    setFrameState({ camera, depthTex, refractTex, resolution, invViewProj }) {
      mat.uniforms.uCameraPos.value.copy(camera.position);
      mat.uniforms.uNear.value = camera.near;
      mat.uniforms.uFar.value = camera.far;
      if (depthTex) mat.uniforms.uDepthTex.value = depthTex;
      if (refractTex) mat.uniforms.uRefractTex.value = refractTex;
      if (resolution) mat.uniforms.uResolution.value.copy(resolution);
      if (invViewProj) mat.uniforms.uInvViewProj.value.copy(invViewProj);
    },
    setShoreMaps(sdfTex, heightTex) {
      mat.uniforms.uShoreSdf.value = sdfTex;
      mat.uniforms.uHeightMap.value = heightTex;
      mat.uniforms.uHasMaps.value = 1;
    },
  };
}

function sampleMeshHeights(root, size, extent) {
  const height = new Float32Array(size * size);
  height.fill(-1.4);
  const land = new Uint8Array(size * size);
  const half = extent;
  const cell = (extent * 2) / size;

  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry || !obj.geometry.attributes.position) return;
    if (obj.name === "coastal_ocean" || obj.name === "sandy_seabed") return;
    const pos = obj.geometry.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
      if (v.x < -half || v.x > half || v.z < -half || v.z > half) continue;
      const ix = Math.min(size - 1, Math.max(0, Math.floor((v.x + half) / cell)));
      const iz = Math.min(size - 1, Math.max(0, Math.floor((v.z + half) / cell)));
      const idx = iz * size + ix;
      if (v.y > height[idx]) height[idx] = v.y;
    }
  });

  // Land = terrain above a shallow threshold, plus pier deck
  for (let i = 0; i < height.length; i++) {
    land[i] = height[i] > 0.04 ? 1 : 0;
  }
  return { height, land };
}

function distanceTransform(land, size) {
  // Two-pass 8SSEDT-ish chamfer distance, positive outside land, negative inside
  const INF = 1e6;
  const dist = new Float32Array(size * size);
  for (let i = 0; i < dist.length; i++) dist[i] = land[i] ? 0 : INF;

  const neigh = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414],
  ];
  for (let z = 0; z < size; z++) {
    for (let x = 0; x < size; x++) {
      const i = z * size + x;
      for (const [dx, dz, w] of neigh) {
        const nx = x + dx, nz = z + dz;
        if (nx < 0 || nz < 0 || nx >= size || nz >= size) continue;
        dist[i] = Math.min(dist[i], dist[nz * size + nx] + w);
      }
    }
  }
  for (let z = size - 1; z >= 0; z--) {
    for (let x = size - 1; x >= 0; x--) {
      const i = z * size + x;
      for (const [dx, dz, w] of neigh) {
        const nx = x + dx, nz = z + dz;
        if (nx < 0 || nz < 0 || nx >= size || nz >= size) continue;
        dist[i] = Math.min(dist[i], dist[nz * size + nx] + w);
      }
    }
  }

  // Inside land: negative distance
  const inside = new Float32Array(size * size);
  for (let i = 0; i < inside.length; i++) inside[i] = land[i] ? INF : 0;
  for (let z = 0; z < size; z++) {
    for (let x = 0; x < size; x++) {
      const i = z * size + x;
      for (const [dx, dz, w] of neigh) {
        const nx = x + dx, nz = z + dz;
        if (nx < 0 || nz < 0 || nx >= size || nz >= size) continue;
        inside[i] = Math.min(inside[i], inside[nz * size + nx] + w);
      }
    }
  }
  for (let z = size - 1; z >= 0; z--) {
    for (let x = size - 1; x >= 0; x--) {
      const i = z * size + x;
      for (const [dx, dz, w] of neigh) {
        const nx = x + dx, nz = z + dz;
        if (nx < 0 || nz < 0 || nx >= size || nz >= size) continue;
        inside[i] = Math.min(inside[i], inside[nz * size + nx] + w);
      }
    }
  }

  const cell = (SHORE_EXTENT * 2) / size;
  const sdf = new Float32Array(size * size);
  for (let i = 0; i < sdf.length; i++) {
    sdf[i] = land[i] ? -inside[i] * cell : dist[i] * cell;
  }
  return sdf;
}

export function bakeShoreMaps(islandGroup) {
  const size = SHORE_SIZE;
  const { height, land } = sampleMeshHeights(islandGroup, size, SHORE_EXTENT);

  // Mark wooden pier deck as land so foam wraps pilings and deck edges
  const cell = (SHORE_EXTENT * 2) / size;
  for (let iz = 0; iz < size; iz++) {
    for (let ix = 0; ix < size; ix++) {
      const x = -SHORE_EXTENT + (ix + 0.5) * cell;
      const z = -SHORE_EXTENT + (iz + 0.5) * cell;
      const idx = iz * size + ix;
      if (Math.abs(x) < 1.55 && z > 8.35 && z < 16.05) {
        land[idx] = 1;
        height[idx] = Math.max(height[idx], 0.50);
      }
      // Pier pilings
      const posts = [
        [-1.35, 9.0], [1.35, 9.0], [-1.35, 11.3], [1.35, 11.3],
        [-1.35, 13.5], [1.35, 13.5], [-1.35, 15.5], [1.35, 15.5],
      ];
      for (const [px, pz] of posts) {
        const dx = x - px, dz = z - pz;
        if (dx * dx + dz * dz < 0.22 * 0.22) {
          land[idx] = 1;
          height[idx] = Math.max(height[idx], 0.35);
        }
      }
    }
  }

  const sdf = distanceTransform(land, size);

  const sdfData = new Uint8Array(size * size * 4);
  const hData = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const enc = THREE.MathUtils.clamp((sdf[i] + 8.0) / 16.0, 0, 1);
    const b = Math.round(enc * 255);
    sdfData[i * 4] = b;
    sdfData[i * 4 + 1] = b;
    sdfData[i * 4 + 2] = b;
    sdfData[i * 4 + 3] = 255;

    const hEnc = THREE.MathUtils.clamp((height[i] + 1.5) / 8.0, 0, 1);
    const hb = Math.round(hEnc * 255);
    hData[i * 4] = hb;
    hData[i * 4 + 1] = hb;
    hData[i * 4 + 2] = hb;
    hData[i * 4 + 3] = 255;
  }

  const sdfTex = new THREE.DataTexture(sdfData, size, size);
  sdfTex.needsUpdate = true;
  sdfTex.minFilter = THREE.LinearFilter;
  sdfTex.magFilter = THREE.LinearFilter;
  sdfTex.wrapS = THREE.ClampToEdgeWrapping;
  sdfTex.wrapT = THREE.ClampToEdgeWrapping;

  const heightTex = new THREE.DataTexture(hData, size, size);
  heightTex.needsUpdate = true;
  heightTex.minFilter = THREE.LinearFilter;
  heightTex.magFilter = THREE.LinearFilter;
  heightTex.wrapS = THREE.ClampToEdgeWrapping;
  heightTex.wrapT = THREE.ClampToEdgeWrapping;

  return { sdfTex, heightTex, height, land, size, extent: SHORE_EXTENT };
}

export { SHORE_EXTENT, SHORE_SIZE };
