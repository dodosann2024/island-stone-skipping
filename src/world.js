import * as THREE from "three";

/**
 * Shared time uniform for all Ghibli watercolor & foliage wind materials.
 */
export const ghibliTimeUniform = { value: 0 };

/**
 * Enhances a MeshStandardMaterial with a Studio Ghibli hand-painted watercolor look:
 * - Soft painterly diffuse wrap (eliminates harsh dark 3D shadows & plastic specular)
 * - Color-temperature shift: sunlit warm golden-cream (#fff6df) vs cool coastal teal (#5f8096)
 * - Subtle cold-press watercolor paper grain in screen/world space
 * - Optional gentle vertex breeze sway for foliage leaves, grass tufts & wildflowers
 */
export function enhanceGhibliMaterial(material, { sunDir, isFoliage = false, isCharacter = false } = {}) {
  if (!material) return material;
  material.roughness = isCharacter ? Math.max(0.82, material.roughness ?? 0.85) : 0.94;
  material.metalness = 0.0;
  if (isFoliage) {
    material.alphaTest = 0.42;
    material.transparent = false;
    material.depthWrite = true;
    material.depthTest = true;
    material.side = THREE.DoubleSide;
  }

  const sunVec = (sunDir ? sunDir.clone() : new THREE.Vector3(14, 19, 10)).normalize();

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGhibliTime = ghibliTimeUniform;
    shader.uniforms.uGhibliSunDir = { value: sunVec };
    shader.uniforms.uIsFoliage = { value: isFoliage ? 1.0 : 0.0 };
    shader.uniforms.uIsCharacter = { value: isCharacter ? 1.0 : 0.0 };

    // Vertex shader: pass world position & world normal, plus gentle wind sway for foliage
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform float uGhibliTime;
        uniform float uIsFoliage;
        varying vec3 vGhibliWorldPos;
        varying vec3 vGhibliWorldNormal;
        `
      )
      .replace(
        "#include <begin_vertex>",
        /* glsl */ `
        #include <begin_vertex>
        if (uIsFoliage > 0.5) {
          vec4 wpInit = modelMatrix * vec4(transformed, 1.0);
          // Canopy leaves (y > 1.8) sway softly; grass tufts sway gently with height
          float swayAmp = mix(0.028, 0.062, smoothstep(0.6, 2.6, wpInit.y));
          float phase = wpInit.x * 1.45 + wpInit.z * 1.25 + wpInit.y * 0.8;
          float gust = sin(uGhibliTime * 1.65 + phase) * 0.72 + cos(uGhibliTime * 2.9 + phase * 1.6) * 0.28;
          transformed.x += gust * swayAmp;
          transformed.z += cos(uGhibliTime * 1.35 + phase * 0.9) * swayAmp * 0.65;
          transformed.y += sin(uGhibliTime * 2.1 + phase) * swayAmp * 0.22;
        }
        `
      )
      .replace(
        "#include <worldpos_vertex>",
        /* glsl */ `
        #include <worldpos_vertex>
        vGhibliWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vGhibliWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
        `
      );

    // Fragment shader: warm/cool watercolor temperature shift + soft lift + cold-press paper grain
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform float uGhibliTime;
        uniform vec3 uGhibliSunDir;
        uniform float uIsFoliage;
        uniform float uIsCharacter;
        varying vec3 vGhibliWorldPos;
        varying vec3 vGhibliWorldNormal;

        float ghibliHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float ghibliNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(ghibliHash(i), ghibliHash(i + vec2(1.0, 0.0)), f.x),
            mix(ghibliHash(i + vec2(0.0, 1.0)), ghibliHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        `
      )
      .replace(
        "#include <dithering_fragment>",
        /* glsl */ `
        // Soft painterly Ghibli watercolor color-temperature shift
        vec3 wn = normalize(vGhibliWorldNormal);
        vec3 vDirG = normalize(cameraPosition - vGhibliWorldPos);
        float ndl = dot(wn, uGhibliSunDir);
        float sunWrap = smoothstep(-0.42, 0.86, ndl);

        vec3 warmSunTint = vec3(1.07, 1.02, 0.91);       // warm sunlit golden-cream (#fff6df)
        vec3 coolShadowTint = vec3(0.78, 0.88, 0.96);    // cool coastal lavender-teal shadow
        vec3 tempShift = mix(coolShadowTint, warmSunTint, sunWrap);

        // Soft dappled sunlight & tree-canopy light variation across stones & pier
        float dapple = 0.0;
        if (uIsFoliage < 0.5 && uIsCharacter < 0.5) {
          vec2 dp = vGhibliWorldPos.xz * 0.85 + vec2(sin(uGhibliTime * 0.55) * 0.14, cos(uGhibliTime * 0.42) * 0.12);
          float d1 = ghibliNoise(dp * 1.45);
          float d2 = ghibliNoise(dp * 3.1 + vec2(4.2, 1.9));
          float canopyProx = 1.0 - smoothstep(1.2, 4.6, length(vGhibliWorldPos.xz - vec2(2.3, -0.45)));
          float sunFacing = smoothstep(0.0, 0.7, wn.y);
          // Warm sunlit pools + gentle leaf-dapple shadow under the coastal bonsai tree
          dapple = ((d1 * 0.62 + d2 * 0.38) - 0.5) * (0.14 + 0.18 * canopyProx) * sunFacing;
        }

        // Lift overly dark shadows slightly so watercolor washes stay airy & luminous
        float liftAmt = uIsFoliage > 0.5 ? 0.15 : (uIsCharacter > 0.5 ? 0.07 : 0.10);
        vec3 shadowBounce = vec3(0.38, 0.50, 0.57) * (1.0 - sunWrap) * liftAmt;

        // Gentle warm/cool watercolor rim softness (softens 3D silhouettes into paper)
        float rim = pow(1.0 - max(dot(wn, vDirG), 0.0), 2.4);
        vec3 rimTint = mix(vec3(0.84, 0.92, 0.96), vec3(1.0, 0.95, 0.83), sunWrap);

        // Subtle sunlit translucency glow on Ghibli foliage canopy tops
        if (uIsFoliage > 0.5) {
          float canopyTop = smoothstep(0.15, 0.85, wn.y) * sunWrap;
          gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(0.90, 0.96, 0.96), vec3(1.13, 1.11, 0.90), canopyTop);
          gl_FragColor.rgb += vec3(0.07, 0.09, 0.03) * canopyTop;
        } else {
          gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(1.0), tempShift, uIsCharacter > 0.5 ? 0.42 : 0.68);
          gl_FragColor.rgb *= (1.0 + dapple);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, rimTint * 0.92, rim * (uIsCharacter > 0.5 ? 0.10 : 0.18));
        }
        gl_FragColor.rgb += shadowBounce;

        // Subtle Arches cold-press watercolor paper grain (blended screen + world space)
        float paperS = ghibliNoise(gl_FragCoord.xy * 0.42) * 0.55 + ghibliNoise(gl_FragCoord.xy * 1.15) * 0.45;
        float paperW = ghibliNoise(vGhibliWorldPos.xz * 7.5 + vGhibliWorldPos.y * 5.0);
        float grain = ((paperS * 0.65 + paperW * 0.35) - 0.5) * (uIsCharacter > 0.5 ? 0.032 : 0.058);
        gl_FragColor.rgb += vec3(grain, grain * 0.96, grain * 0.88);

        #include <dithering_fragment>
        `
      );
  };
  material.customProgramCacheKey = () => `ghibli-wc-${isFoliage ? "fol" : isCharacter ? "char" : "iso"}`;
  material.needsUpdate = true;
  return material;
}

export function createSkyDome(sunDir) {
  const geo = new THREE.SphereGeometry(260, 48, 32);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone().normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.03;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);

        // Warm Ghibli summer sky gradient
        vec3 horizonCol = vec3(0.985, 0.948, 0.855);
        vec3 midCol     = vec3(0.58, 0.84, 0.92);
        vec3 zenithCol  = vec3(0.27, 0.60, 0.83);

        vec3 sky = mix(horizonCol, midCol, smoothstep(0.0, 0.28, h));
        sky = mix(sky, zenithCol, smoothstep(0.22, 0.88, h));

        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += vec3(1.0, 0.91, 0.72) * pow(sunAmt, 8.0) * 0.28;
        sky += vec3(1.0, 0.98, 0.90) * smoothstep(0.996, 0.9995, sunAmt) * 0.55;

        if (d.y > 0.02) {
          vec2 cloudUv = d.xz / (d.y + 0.22) * 1.15;
          cloudUv.x += uTime * 0.008;
          float c1 = fbm(cloudUv * 1.35 + vec2(3.1, 1.7));
          float c2 = fbm(cloudUv * 2.7 - vec2(uTime * 0.004, 2.4));
          float cloudMask = smoothstep(0.49, 0.74, c1 * 0.75 + c2 * 0.25);
          cloudMask *= smoothstep(0.02, 0.16, d.y) * smoothstep(0.85, 0.35, d.y);

          float lit = smoothstep(0.42, 0.76, c1 + sunAmt * 0.15);
          vec3 cloudShadow = vec3(0.80, 0.86, 0.92);
          vec3 cloudLight  = vec3(0.995, 0.985, 0.955);
          vec3 cloudCol = mix(cloudShadow, cloudLight, lit);
          sky = mix(sky, cloudCol, cloudMask * 0.78);
        }

        if (d.y < 0.0) {
          sky = mix(horizonCol, vec3(0.32, 0.68, 0.78), smoothstep(0.0, -0.25, d.y));
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = -10;
  return {
    mesh,
    update(elapsed) {
      mat.uniforms.uTime.value = elapsed;
    },
  };
}

export function createWatercolorOcean(sunDir) {
  const geo = new THREE.CircleGeometry(240, 128);
  geo.rotateX(-Math.PI / 2);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone().normalize() },
      uFogColor: { value: new THREE.Color(0xdcf1ef) },
      uFogDensity: { value: 0.0045 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float dist = length(wp.xz);
        float waveAmp = mix(0.010, 0.052, smoothstep(5.0, 35.0, dist));
        wp.y += sin(wp.x * 0.42 + uTime * 1.35) * cos(wp.z * 0.36 - uTime * 1.05) * waveAmp;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p = p * 2.05 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      // Soft, organic multi-octave flowing watercolor caustics & light ripples (zero Voronoi wire grid!)
      float organicCaustic(vec2 p, float t) {
        vec2 warp = vec2(
          fbm(p * 0.68 + vec2(t * 0.18, -t * 0.13)),
          fbm(p * 0.74 + vec2(-t * 0.14, t * 0.19) + vec2(5.2, 1.3))
        );
        vec2 q = p + (warp - 0.5) * 1.65;
        float r1 = 1.0 - abs(sin(q.x * 1.75 + q.y * 1.15 + t * 0.95 + warp.x * 2.4));
        float r2 = 1.0 - abs(sin(q.x * 1.10 - q.y * 1.85 - t * 0.82 + warp.y * 2.6));
        float softBand = pow(clamp(r1 * 0.55 + r2 * 0.55, 0.0, 1.0), 3.4);
        float shimmer = fbm(q * 1.85 + vec2(t * 0.24, t * 0.16));
        return softBand * smoothstep(0.32, 0.78, shimmer);
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        vec2 islandCenter = vec2(-0.15, -0.35);
        float rIsland = length((p - islandCenter) * vec2(0.92, 1.04));

        vec2 pierRel = abs(p - vec2(0.0, 3.15)) - vec2(0.82, 1.92);
        float pierDist = length(max(pierRel, 0.0)) + min(max(pierRel.x, pierRel.y), 0.0);

        vec2 uv1 = p * 0.28 + vec2(t * 0.13, -t * 0.09);
        vec2 uv2 = p * 0.52 + vec2(-t * 0.10, t * 0.14);
        float w1 = fbm(uv1);
        float w2 = fbm(uv2);
        float softWave = smoothstep(0.50, 0.82, w1 * 0.54 + w2 * 0.54);

        // Organic dappled sunlit caustics ONLY over the shallow cobblestone reef (r < 9.5)
        float shallowMask = 1.0 - smoothstep(3.8, 9.5, rIsland);
        float web = organicCaustic(p * 1.05, t * 0.85) * shallowMask;

        // Luminous painted turquoise-to-cerulean watercolor palette
        vec3 shallowCol = vec3(0.45, 0.86, 0.78);
        vec3 midCol     = vec3(0.20, 0.69, 0.76);
        vec3 deepCol    = vec3(0.14, 0.48, 0.69);

        float shallowT = smoothstep(3.6, 11.5, rIsland);
        float deepT    = smoothstep(11.5, 52.0, rIsland);
        vec3 col = mix(shallowCol, midCol, shallowT);
        col = mix(col, deepCol, deepT);

        // Subtle painterly open-water brush bands + delicate reef caustics
        float openRipple = smoothstep(0.56, 0.84, fbm(p * vec2(0.22, 0.46) + vec2(t * 0.08, -t * 0.05)));
        col += vec3(0.14, 0.23, 0.22) * softWave * (0.25 + 0.50 * shallowMask);
        col += vec3(0.11, 0.18, 0.20) * openRipple * (1.0 - shallowMask) * 0.42;
        col += vec3(0.38, 0.44, 0.36) * web * 0.38;

        // Animated watercolor shoreline foam ring around island & pier pilings
        float shoreWave = sin(rIsland * 4.5 - t * 2.1 + w1 * 4.2);
        float islandFoam = smoothstep(6.0, 4.1, rIsland) * smoothstep(2.8, 4.0, rIsland);
        islandFoam *= smoothstep(0.12, 0.72, shoreWave * 0.5 + 0.5 + (w2 - 0.5) * 0.65);

        float pierFoam = (1.0 - smoothstep(0.0, 0.52, abs(pierDist))) *
                         smoothstep(0.32, 0.84, sin(pierDist * 9.0 - t * 2.6 + w2 * 3.0) * 0.5 + 0.5);

        float foam = clamp(islandFoam * 0.74 + pierFoam * 0.58, 0.0, 0.86);
        col = mix(col, vec3(0.97, 0.985, 0.96), foam);

        // Sunlit water sparkles
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 normal = normalize(vec3((w1 - 0.5) * 0.22, 1.0, (w2 - 0.5) * 0.22));
        vec3 halfVec = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(normal, halfVec), 0.0), 44.0);
        col += vec3(1.0, 0.96, 0.86) * spec * 0.42;

        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 3.0);
        col = mix(col, vec3(0.76, 0.92, 0.96), fresnel * 0.30);

        float alpha = mix(0.54, 0.92, smoothstep(3.6, 10.5, rIsland));
        alpha = clamp(alpha + foam * 0.28 + web * 0.12, 0.50, 0.96);

        float camDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
        alpha = mix(alpha, 1.0, clamp(fogFactor * 1.15, 0.0, 1.0));

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.0;
  mesh.renderOrder = 1;
  return {
    mesh,
    update(elapsed) {
      mat.uniforms.uTime.value = elapsed;
    },
  };
}

export function createAmbientLife(scene) {
  const koiGroup = new THREE.Group();
  scene.add(koiGroup);

  const koiSpecs = [
    { radius: 3.9, speed: 0.32, phase: 0.4, y: -0.22, color: 0xf46e32, dir: 1 },
    { radius: 4.5, speed: 0.25, phase: 2.6, y: -0.26, color: 0xfff3de, dir: 1 },
    { radius: 4.2, speed: 0.28, phase: 4.4, y: -0.24, color: 0xe95528, dir: -1 },
  ];

  const koiList = koiSpecs.map((spec) => {
    const g = new THREE.Group();
    const bodyGeo = new THREE.SphereGeometry(0.14, 12, 8);
    bodyGeo.scale(0.65, 0.48, 2.15);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: spec.color,
      roughness: 0.65,
      metalness: 0.0,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    g.add(body);

    const spotGeo = new THREE.SphereGeometry(0.085, 8, 6);
    spotGeo.scale(0.7, 0.55, 1.1);
    const spotMat = new THREE.MeshStandardMaterial({
      color: spec.color === 0xfff3de ? 0xee5a28 : 0xfff7e6,
      roughness: 0.65,
    });
    const spot = new THREE.Mesh(spotGeo, spotMat);
    spot.position.set(0, 0.02, 0.06);
    g.add(spot);

    const tailGeo = new THREE.ConeGeometry(0.09, 0.22, 4);
    tailGeo.rotateX(Math.PI / 2);
    tailGeo.scale(0.28, 1.0, 1.0);
    const tail = new THREE.Mesh(tailGeo, bodyMat);
    tail.position.set(0, 0, -0.32);
    g.add(tail);

    // Soft underwater shadow beneath each swimming koi fish
    const shadCanvas = document.createElement("canvas");
    shadCanvas.width = 64;
    shadCanvas.height = 64;
    const sctx = shadCanvas.getContext("2d");
    const sg = sctx.createRadialGradient(32, 32, 4, 32, 32, 30);
    sg.addColorStop(0.0, "rgba(18, 68, 82, 0.36)");
    sg.addColorStop(0.55, "rgba(22, 82, 96, 0.16)");
    sg.addColorStop(1.0, "rgba(22, 82, 96, 0.0)");
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 64, 64);
    const shadTex = new THREE.CanvasTexture(shadCanvas);
    const shadGeo = new THREE.PlaneGeometry(0.32, 0.72);
    shadGeo.rotateX(-Math.PI / 2);
    const shadMat = new THREE.MeshBasicMaterial({
      map: shadTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadGeo, shadMat);
    shadow.position.set(-0.12, -0.15, -0.08);
    g.add(shadow);

    koiGroup.add(g);
    return { spec, group: g, tail };
  });

  // --- Distant Pastel Watercolor Island Silhouettes on the Far Horizon (r ~ 138..155) ---
  const distantGroup = new THREE.Group();
  const distantSpecs = [
    { angle: -0.58, dist: 144, rx: 22, ry: 7.5, rz: 12, col: 0x9fc6cf },
    { angle:  0.46, dist: 152, rx: 28, ry: 9.2, rz: 15, col: 0xa6ccd2 },
    { angle:  2.28, dist: 148, rx: 24, ry: 8.0, rz: 13, col: 0xa3c9d1 },
  ];
  for (const ds of distantSpecs) {
    const ig = new THREE.Group();
    const x = Math.sin(ds.angle) * ds.dist;
    const z = Math.cos(ds.angle) * ds.dist;
    ig.position.set(x, -0.6, z);
    ig.rotation.y = ds.angle + 0.4;

    const islMat = new THREE.MeshBasicMaterial({
      color: ds.col,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      fog: true,
    });

    // Main gently-sloped Ghibli island ridge + secondary coastal peak
    const g1 = new THREE.SphereGeometry(1.0, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
    g1.scale(ds.rx, ds.ry, ds.rz);
    ig.add(new THREE.Mesh(g1, islMat));

    const g2 = new THREE.SphereGeometry(1.0, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
    g2.scale(ds.rx * 0.56, ds.ry * 0.62, ds.rz * 0.65);
    const m2 = new THREE.Mesh(g2, islMat);
    m2.position.set(ds.rx * 0.52, 0, ds.rz * 0.12);
    ig.add(m2);

    distantGroup.add(ig);
  }
  scene.add(distantGroup);

  // --- Gentle Drifting Pale-Cream Blossom Petals Catching the Summer Sea Breeze ---
  const petalCount = 26;
  const petalGeo = new THREE.PlaneGeometry(0.11, 0.065);
  const petalCanvas = document.createElement("canvas");
  petalCanvas.width = 32;
  petalCanvas.height = 32;
  const pctx = petalCanvas.getContext("2d");
  pctx.fillStyle = "rgba(255, 250, 232, 0.94)";
  pctx.beginPath();
  pctx.ellipse(16, 16, 13, 8, 0.15, 0, Math.PI * 2);
  pctx.fill();
  const petalTex = new THREE.CanvasTexture(petalCanvas);
  petalTex.colorSpace = THREE.SRGBColorSpace;
  const petalMat = new THREE.MeshBasicMaterial({
    map: petalTex,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const petals = [];
  for (let i = 0; i < petalCount; i++) {
    const pm = new THREE.Mesh(petalGeo, petalMat);
    const base = {
      x: 2.3 + (Math.random() - 0.5) * 7.5,
      y: 0.6 + Math.random() * 4.0,
      z: 0.2 + (Math.random() - 0.5) * 7.0,
      speed: 0.28 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      spin: 1.2 + Math.random() * 2.2,
    };
    pm.position.set(base.x, base.y, base.z);
    pm.renderOrder = 3;
    scene.add(pm);
    petals.push({ mesh: pm, base });
  }

  const moteCount = 34;
  const motePos = new Float32Array(moteCount * 3);
  const moteData = [];
  for (let i = 0; i < moteCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 1.5 + Math.random() * 8.5;
    const y = 0.8 + Math.random() * 4.5;
    motePos[i * 3] = Math.cos(a) * r;
    motePos[i * 3 + 1] = y;
    motePos[i * 3 + 2] = Math.sin(a) * r;
    moteData.push({
      baseX: motePos[i * 3],
      baseY: y,
      baseZ: motePos[i * 3 + 2],
      speed: 0.4 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
    });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));

  const moteCanvas = document.createElement("canvas");
  moteCanvas.width = 32;
  moteCanvas.height = 32;
  const mctx = moteCanvas.getContext("2d");
  const grad = mctx.createRadialGradient(16, 16, 1, 16, 16, 15);
  grad.addColorStop(0, "rgba(255, 252, 232, 0.95)");
  grad.addColorStop(0.45, "rgba(255, 245, 205, 0.55)");
  grad.addColorStop(1, "rgba(255, 245, 205, 0.0)");
  mctx.fillStyle = grad;
  mctx.fillRect(0, 0, 32, 32);
  const moteTex = new THREE.CanvasTexture(moteCanvas);

  const moteMat = new THREE.PointsMaterial({
    color: 0xfff8dc,
    map: moteTex,
    size: 0.14,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  return {
    update(elapsed) {
      ghibliTimeUniform.value = elapsed;

      for (const koi of koiList) {
        const { spec, group, tail } = koi;
        const a = spec.phase + elapsed * spec.speed * spec.dir;
        const x = Math.cos(a) * spec.radius;
        const z = 1.6 + Math.sin(a) * (spec.radius * 0.78);
        const nextA = a + 0.05 * spec.dir;
        const nx = Math.cos(nextA) * spec.radius;
        const nz = 1.6 + Math.sin(nextA) * (spec.radius * 0.78);
        group.position.set(x, spec.y + Math.sin(elapsed * 2.0 + spec.phase) * 0.02, z);
        group.lookAt(nx, spec.y, nz);
        tail.rotation.y = Math.sin(elapsed * 7.5 + spec.phase) * 0.38;
      }

      const posAttr = moteGeo.attributes.position;
      for (let i = 0; i < moteCount; i++) {
        const d = moteData[i];
        posAttr.setXYZ(
          i,
          d.baseX + Math.sin(elapsed * d.speed + d.phase) * 0.85,
          d.baseY + Math.cos(elapsed * d.speed * 0.7 + d.phase) * 0.38,
          d.baseZ + Math.cos(elapsed * d.speed * 0.85 + d.phase) * 0.85
        );
      }
      posAttr.needsUpdate = true;

      for (const p of petals) {
        const b = p.base;
        const cycle = (elapsed * b.speed + b.phase) % 6.0;
        const f = cycle / 6.0;
        p.mesh.position.set(
          b.x - f * 3.6 + Math.sin(elapsed * 1.4 + b.phase) * 0.45,
          Math.max(0.18, b.y - f * 2.4 + Math.cos(elapsed * 1.9 + b.phase) * 0.16),
          b.z + f * 2.8 + Math.cos(elapsed * 1.2 + b.phase) * 0.40
        );
        p.mesh.rotation.set(
          elapsed * b.spin * 0.6 + b.phase,
          elapsed * b.spin * 0.9,
          Math.sin(elapsed * 2.2 + b.phase) * 0.8
        );
      }
    },
  };
}
