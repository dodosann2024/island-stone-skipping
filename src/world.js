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
export function enhanceGhibliMaterial(material, { sunDir, isFoliage = false, isPalm = false, isCharacter = false, isPaintedIsland = false } = {}) {
  if (!material) return material;
  material.roughness = isCharacter ? Math.max(0.82, material.roughness ?? 0.85) : (isPaintedIsland ? 0.92 : 0.94);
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
    shader.uniforms.uIsPalm = { value: isPalm ? 1.0 : 0.0 };
    shader.uniforms.uIsCharacter = { value: isCharacter ? 1.0 : 0.0 };
    shader.uniforms.uIsPaintedIsland = { value: isPaintedIsland ? 1.0 : 0.0 };

    // Vertex shader: pass world position & world normal, plus gentle wind sway for foliage
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform float uGhibliTime;
        uniform float uIsFoliage;
        uniform float uIsPalm;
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
        if (uIsPalm > 0.5) {
          // Keep trunk rooted at local y=0; gently sway upper palm crown & fronds in sea breeze
          float crownMask = smoothstep(2.2, 5.4, position.y);
          vec4 wpPalm = modelMatrix * vec4(transformed, 1.0);
          float pPhase = wpPalm.x * 0.35 + wpPalm.z * 0.30;
          float breeze = sin(uGhibliTime * 1.25 + pPhase) * 0.72 + cos(uGhibliTime * 2.15 + pPhase * 1.7 + position.x * 0.9) * 0.28;
          transformed.x += breeze * 0.14 * crownMask;
          transformed.z += cos(uGhibliTime * 1.05 + pPhase * 1.1) * 0.10 * crownMask;
          transformed.y += sin(uGhibliTime * 1.85 + pPhase + position.z * 1.2) * 0.04 * crownMask;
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
        uniform float uIsPaintedIsland;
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

        vec3 warmSunTint = mix(vec3(1.07, 1.02, 0.91), vec3(1.06, 1.03, 0.96), uIsPaintedIsland);
        vec3 coolShadowTint = mix(vec3(0.78, 0.88, 0.96), vec3(0.88, 0.93, 0.98), uIsPaintedIsland);
        vec3 tempShift = mix(coolShadowTint, warmSunTint, sunWrap);

        // Soft dappled sunlight & tree-canopy light variation across stones & pier
        float dapple = 0.0;
        if (uIsFoliage < 0.5 && uIsCharacter < 0.5) {
          vec2 dp = vGhibliWorldPos.xz * 0.85 + vec2(sin(uGhibliTime * 0.55) * 0.14, cos(uGhibliTime * 0.42) * 0.12);
          float d1 = ghibliNoise(dp * 1.45);
          float d2 = ghibliNoise(dp * 3.1 + vec2(4.2, 1.9));
          float canopyProx = 1.0 - smoothstep(1.2, 4.6, length(vGhibliWorldPos.xz - vec2(2.1, -1.8)));
          float sunFacing = smoothstep(0.0, 0.7, wn.y);
          float dappleScale = uIsPaintedIsland > 0.5 ? 0.42 : 1.0;
          // Warm sunlit pools + gentle leaf-dapple shadow under the coastal bonsai tree
          dapple = ((d1 * 0.62 + d2 * 0.38) - 0.5) * (0.14 + 0.18 * canopyProx) * sunFacing * dappleScale;
        }

        // Lift overly dark shadows slightly so watercolor washes stay airy & luminous
        // Hand-painted Remove-Lighting island textures get a warm airy lift so brush strokes stay clear
        float liftAmt = uIsFoliage > 0.5 ? 0.15 : (uIsPaintedIsland > 0.5 ? 0.18 : (uIsCharacter > 0.5 ? 0.07 : 0.10));
        vec3 shadowBounceColor = mix(vec3(0.38, 0.50, 0.57), vec3(0.56, 0.62, 0.64), uIsPaintedIsland);
        vec3 shadowBounce = shadowBounceColor * (1.0 - sunWrap) * liftAmt;

        // Gentle warm/cool watercolor rim softness (softens 3D silhouettes into paper)
        float rim = pow(1.0 - max(dot(wn, vDirG), 0.0), 2.4);
        vec3 rimTint = mix(vec3(0.84, 0.92, 0.96), vec3(1.0, 0.95, 0.83), sunWrap);

        // Subtle sunlit translucency glow on Ghibli foliage canopy tops
        if (uIsFoliage > 0.5) {
          float canopyTop = smoothstep(0.15, 0.85, wn.y) * sunWrap;
          gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(0.90, 0.96, 0.96), vec3(1.13, 1.11, 0.90), canopyTop);
          gl_FragColor.rgb += vec3(0.07, 0.09, 0.03) * canopyTop;
        } else {
          float tempAmt = uIsCharacter > 0.5 ? 0.42 : (uIsPaintedIsland > 0.5 ? 0.35 : 0.68);
          float rimAmt = uIsCharacter > 0.5 ? 0.10 : (uIsPaintedIsland > 0.5 ? 0.09 : 0.18);
          gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(1.0), tempShift, tempAmt);
          gl_FragColor.rgb *= (1.0 + dapple);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, rimTint * 0.95, rim * rimAmt);
        }
        gl_FragColor.rgb += shadowBounce;

        // Soft underwater turquoise scatter for submerged shallow island stones (y < 0.02)
        // so the submerged rock rim melts smoothly into the watercolor lagoon instead of showing a dark edge
        if (uIsPaintedIsland > 0.5) {
          float subDepth = smoothstep(0.03, -0.58, vGhibliWorldPos.y);
          vec3 lagoonTint = vec3(0.46, 0.84, 0.80);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, lagoonTint, subDepth * 0.52);
        }

        // Subtle Arches cold-press watercolor paper grain (blended screen + world space)
        float paperS = ghibliNoise(gl_FragCoord.xy * 0.42) * 0.55 + ghibliNoise(gl_FragCoord.xy * 1.15) * 0.45;
        float paperW = ghibliNoise(vGhibliWorldPos.xz * 7.5 + vGhibliWorldPos.y * 5.0);
        float grain = ((paperS * 0.65 + paperW * 0.35) - 0.5) * (uIsCharacter > 0.5 ? 0.032 : 0.058);
        gl_FragColor.rgb += vec3(grain, grain * 0.96, grain * 0.88);

        #include <dithering_fragment>
        `
      );
  };
  material.customProgramCacheKey = () => `ghibli-wc-${isFoliage ? "fol" : isPalm ? "palm" : isPaintedIsland ? "painted" : isCharacter ? "char" : "iso"}`;
  material.needsUpdate = true;
  return material;
}

/**
 * Loads the seamless hand-painted watercolor sea wash (1024x1024, sRGB, repeating).
 */
export function loadWatercolorSeaTexture(anisotropy = 8) {
  const tex = new THREE.TextureLoader().load("./textures/watercolor_sea_tile.jpg");
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  return tex;
}

export function createSkyDome(sunDir, seaTex = null) {
  const geo = new THREE.SphereGeometry(260, 48, 32);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone().normalize() },
      uSeaTex: { value: seaTex },
      uHasSea: { value: seaTex ? 1.0 : 0.0 },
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
      uniform sampler2D uSeaTex;
      uniform float uHasSea;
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

        // Soft hand-painted wet-in-wet sky blooms (broad watercolor strokes)
        if (uHasSea > 0.5 && d.y > 0.0) {
          vec2 skyUv = d.xz / (d.y + 0.35) * 0.42 + vec2(uTime * 0.0015, 0.0);
          vec3 wash = texture2D(uSeaTex, skyUv).rgb;
          float washLum = dot(wash, vec3(0.299, 0.587, 0.114));
          float skyStroke = (washLum - 0.74) * smoothstep(0.04, 0.42, d.y);
          sky += vec3(skyStroke) * 0.16;
        }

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

        // Watercolor horizon mist: the sea's own painted wash is softly reflected into the
        // sky right at the horizon so sea and sky melt together with zero hard seam.
        vec3 mistA = vec3(0.933, 0.969, 0.961); // #eef7f5
        vec3 mistB = vec3(0.835, 0.929, 0.941); // #d5edf0
        vec3 mist = mix(mistA, mistB, 0.38);
        if (uHasSea > 0.5) {
          float az = atan(d.z, d.x);
          vec2 hUv = vec2(az * 1.35 + uTime * 0.002, 0.31 + d.y * 0.6);
          vec3 hWash = texture2D(uSeaTex, hUv).rgb;
          float hLum = dot(hWash, vec3(0.299, 0.587, 0.114));
          mist = mix(mist, hWash, 0.18);
          mist += (hLum - 0.74) * 0.08;
        }
        float mistBand = 1.0 - smoothstep(0.0, 0.075, abs(d.y + 0.004));
        sky = mix(sky, mist, mistBand * 0.86);

        if (d.y < 0.0) {
          // Below the horizon (only past the ocean disc edge): continue mist into soft aqua
          sky = mix(mist, vec3(0.55, 0.80, 0.84), smoothstep(0.0, -0.25, d.y));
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

export function createWatercolorOcean(sunDir, seaTex = null) {
  const geo = new THREE.CircleGeometry(240, 128);
  geo.rotateX(-Math.PI / 2);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone().normalize() },
      uSeaTex: { value: seaTex },
      uHasSea: { value: seaTex ? 1.0 : 0.0 },
      uFogColor: { value: new THREE.Color(0xe4f3f2) },
      uFogDensity: { value: 0.0042 },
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
      uniform sampler2D uSeaTex;
      uniform float uHasSea;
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

      float lumOf(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        vec2 islandCenter = vec2(0.0, -0.4);
        float rIsland = length((p - islandCenter) * vec2(0.96, 0.98));

        vec2 pierRel = abs(p - vec2(0.0, 12.2)) - vec2(1.55, 3.85);
        float pierDist = length(max(pierRel, 0.0)) + min(max(pierRel.x, pierRel.y), 0.0);

        // ---------- Hand-painted watercolor brush sampling (two drifting, warped scales) ----------
        // Organic domain warp so painted strokes meander like wet brushwork and tile
        // repetition is broken up (never a visible repeating grid).
        vec2 warpA = vec2(
          fbm(p * 0.045 + vec2(t * 0.012, -t * 0.009)),
          fbm(p * 0.052 + vec2(-t * 0.010, t * 0.013) + vec2(4.7, 2.3))
        ) - 0.5;
        vec2 warpB = vec2(
          fbm(p * 0.11 + vec2(2.1, t * 0.02)),
          fbm(p * 0.12 + vec2(-t * 0.017, 7.3))
        ) - 0.5;

        // Layer 1: large broad watercolor wash strokes
        vec2 uvWash = p * 0.026 + warpA * 0.30 + vec2(t * 0.0045, -t * 0.0028);
        // Layer 2: finer sunlit ripple strokes, slightly rotated & counter-drifting
        mat2 rot2 = mat2(0.9553, 0.2955, -0.2955, 0.9553); // ~17 deg
        vec2 uvFine = (rot2 * p) * vec2(0.052, 0.066) + warpB * 0.22 + warpA * 0.12 + vec2(-t * 0.0075, t * 0.0038) + vec2(0.37, 0.61);

        vec3 washTex = vec3(0.58, 0.83, 0.83);
        vec3 fineTex = vec3(0.58, 0.83, 0.83);
        if (uHasSea > 0.5) {
          washTex = texture2D(uSeaTex, uvWash).rgb;
          fineTex = texture2D(uSeaTex, uvFine).rgb;
        }
        float washLum = lumOf(washTex);
        float fineLum = lumOf(fineTex);

        // Painted stroke signal: pigment density variations of the real brush strokes
        float washStroke = washLum - 0.745;
        float fineStroke = fineLum - 0.745;
        // chroma of the painted wash (hand-painted cerulean/jade hue variation)
        vec3 washChroma = washTex / max(washLum, 0.05);
        vec3 fineChroma = fineTex / max(fineLum, 0.05);

        vec2 uv1 = p * 0.28 + vec2(t * 0.13, -t * 0.09);
        vec2 uv2 = p * 0.52 + vec2(-t * 0.10, t * 0.14);
        float w1 = fbm(uv1);
        float w2 = fbm(uv2);

        // Organic dappled sunlit caustics over the shallow turquoise reef around the 26m island
        float shallowMask = 1.0 - smoothstep(10.5, 22.5, rIsland);
        float web = organicCaustic(p * 1.05, t * 0.85) * shallowMask;

        // ---------- Watercolor palette: jade lagoon -> cerulean-aqua -> horizon mist ----------
        vec3 lagoonCol = vec3(0.50, 0.88, 0.80);  // shallow jade-turquoise lagoon by the shore
        vec3 midCol    = vec3(0.27, 0.72, 0.79);  // clear cerulean-aqua mid-water
        vec3 farCol    = vec3(0.34, 0.69, 0.80);  // soft distant blue
        vec3 mistA     = vec3(0.933, 0.969, 0.961); // #eef7f5
        vec3 mistB     = vec3(0.835, 0.929, 0.941); // #d5edf0

        float shallowT = smoothstep(10.5, 23.0, rIsland);
        float deepT    = smoothstep(24.0, 82.0, rIsland);
        vec3 base = mix(lagoonCol, midCol, shallowT);
        base = mix(base, farCol, deepT * 0.55);

        // Tint base by painted pigment chroma (gentle) and modulate value by strokes
        vec3 col = base * mix(vec3(1.0), washChroma, 0.42);
        col *= 1.0 + washStroke * 0.80;                        // broad wash light/dark pools
        col *= mix(vec3(1.0), fineChroma, 0.26);
        col *= 1.0 + fineStroke * 0.42;                        // finer ripple strokes

        // Painted dry-brush highlights: palest strokes become soft cream-lit water
        float paleStroke = smoothstep(0.07, 0.19, washStroke * 0.6 + fineStroke * 0.6);
        col = mix(col, mix(col, vec3(0.90, 0.98, 0.96), 0.55), paleStroke * 0.55);

        // Deeper pigment pools (darker strokes) get a slightly richer teal
        float deepStroke = smoothstep(0.05, 0.17, -(washStroke * 0.65 + fineStroke * 0.55));
        col = mix(col, col * vec3(0.80, 0.93, 1.0), deepStroke * 0.32);

        // Delicate reef caustic light in the shallows, broken up by the painted strokes
        col += vec3(0.34, 0.40, 0.32) * web * 0.30 * (0.7 + 0.6 * smoothstep(-0.1, 0.1, fineStroke));

        // ---------- Painted white-cream foam rings hugging the coastline & pier pilings ----------
        float foamNoise = fbm(p * 0.9 + vec2(t * 0.05, -t * 0.04));
        float shoreWave = sin(rIsland * 4.5 - t * 2.1 + w1 * 4.2 + washStroke * 6.0);
        float coastEdge = 11.2 + (foamNoise - 0.5) * 1.3 + washStroke * 1.4;
        float islandFoam = smoothstep(coastEdge + 2.2, coastEdge + 0.2, rIsland) * smoothstep(8.2, 10.2, rIsland);
        islandFoam *= smoothstep(0.05, 0.70, shoreWave * 0.5 + 0.5 + (w2 - 0.5) * 0.65);
        // a second, thinner outer lace of foam
        float laceR = coastEdge + 2.85 + sin(atan(p.y - islandCenter.y, p.x - islandCenter.x) * 7.0 + t * 0.6) * 0.35;
        float lace = smoothstep(0.34, 0.0, abs(rIsland - laceR)) * smoothstep(0.42, 0.72, foamNoise + fineStroke);

        float organicPierDist = pierDist + (foamNoise - 0.5) * 0.65 + (w2 - 0.5) * 0.35;
        float pierFoam = (1.0 - smoothstep(0.0, 0.68, abs(organicPierDist))) *
                         smoothstep(0.28, 0.86, sin(organicPierDist * 7.5 - t * 2.2 + w2 * 4.0) * 0.5 + 0.5) *
                         smoothstep(0.28, 0.72, foamNoise + fineStroke * 0.8);

        float foam = clamp(islandFoam * 0.70 + lace * 0.34 + pierFoam * 0.34, 0.0, 0.84);
        // foam gets paper-like pigment texture from the wash (not flat white)
        vec3 foamCol = mix(vec3(0.965, 0.975, 0.945), vec3(0.86, 0.95, 0.94), smoothstep(-0.05, 0.12, -washStroke));
        col = mix(col, foamCol, foam);

        // ---------- Soft sunlit watercolor specular strokes (elongated horizontal painted highlights) ----------
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 halfVec = normalize(uSunDir + viewDir);
        float sunFacing = pow(max(dot(vec3(0.0, 1.0, 0.0), halfVec), 0.0), 6.0);
        vec2 specUv = p * vec2(0.070, 0.20) + warpB * 0.18 + vec2(t * 0.010, -t * 0.004) + vec2(0.13, 0.29);
        float specStroke = 0.0;
        if (uHasSea > 0.5) specStroke = lumOf(texture2D(uSeaTex, specUv).rgb) - 0.745;
        float paintedGlint = smoothstep(0.075, 0.18, specStroke) * smoothstep(0.0, 0.12, fineStroke + 0.06);
        float sunLane = smoothstep(0.35, 0.95, dot(normalize(vec3(-viewDir.x, 0.0, -viewDir.z) + vec3(1e-4)), vec3(uSunDir.x, 0.0, uSunDir.z)));
        col += vec3(1.0, 0.975, 0.90) * paintedGlint * (0.16 + 0.30 * sunFacing) * (0.55 + 0.45 * sunLane);

        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 3.0);
        col = mix(col, vec3(0.80, 0.93, 0.95), fresnel * 0.22);

        // Shallow lagoon stays translucent so painted reef pebbles & koi read beneath;
        // mid-water turns opaque.
        float alpha = mix(0.56, 0.93, smoothstep(9.5, 20.5, rIsland));
        alpha = clamp(alpha + foam * 0.26 + web * 0.10, 0.50, 0.96);

        // ---------- Horizon watercolor mist ----------
        float camDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
        vec3 mist = mix(mistA, mistB, 0.38);
        // keep a whisper of painted stroke in the mist so the horizon stays hand-painted
        mist *= 1.0 + washStroke * 0.25;
        mist = mix(uFogColor, mist, 0.7);
        col = mix(col, mist, clamp(fogFactor, 0.0, 1.0));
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
    { radius: 14.2, speed: 0.14, phase: 0.9, y: -0.22, color: 0xf46e32, dir: 1 },
    { radius: 15.0, speed: 0.11, phase: 1.8, y: -0.26, color: 0xfff3de, dir: 1 },
    { radius: 14.6, speed: 0.13, phase: 2.4, y: -0.24, color: 0xe95528, dir: -1 },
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

  // --- Gentle Drifting Warm-Cream Blossom Petals (soft feathered, kept clear of stair corridor) ---
  const petalCount = 20;
  const petalGeo = new THREE.PlaneGeometry(0.068, 0.042);
  const petalCanvas = document.createElement("canvas");
  petalCanvas.width = 32;
  petalCanvas.height = 32;
  const pctx = petalCanvas.getContext("2d");
  const pgrad = pctx.createRadialGradient(16, 16, 2, 16, 16, 14);
  pgrad.addColorStop(0.0, "rgba(255, 248, 224, 0.90)");
  pgrad.addColorStop(0.55, "rgba(255, 240, 206, 0.55)");
  pgrad.addColorStop(1.0, "rgba(255, 236, 198, 0.0)");
  pctx.fillStyle = pgrad;
  pctx.beginPath();
  pctx.ellipse(16, 16, 13, 8, 0.15, 0, Math.PI * 2);
  pctx.fill();
  const petalTex = new THREE.CanvasTexture(petalCanvas);
  petalTex.colorSpace = THREE.SRGBColorSpace;
  const petalMat = new THREE.MeshBasicMaterial({
    map: petalTex,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const petals = [];
  for (let i = 0; i < petalCount; i++) {
    const pm = new THREE.Mesh(petalGeo, petalMat);
    let px = (Math.random() - 0.5) * 20.0;
    let pz = (Math.random() - 0.5) * 18.0;
    // Keep drifting petals clear of the stone stair handrail corridor (|x| < 2.4, z in [-5.8, 1.8])
    if (Math.abs(px) < 2.4 && pz < 1.8 && pz > -5.8) {
      px = (px >= 0 ? 1 : -1) * (2.6 + Math.random() * 4.5);
    }
    const base = {
      x: px,
      y: 2.2 + Math.random() * 5.2,
      z: pz,
      speed: 0.25 + Math.random() * 0.30,
      phase: Math.random() * Math.PI * 2,
      spin: 1.0 + Math.random() * 1.8,
    };
    pm.position.set(base.x, base.y, base.z);
    pm.renderOrder = 3;
    scene.add(pm);
    petals.push({ mesh: pm, base });
  }

  // Delicate sunlit sea-air dust motes (soft radial gradient, small scale, clear of stair handrail)
  const moteCount = 26;
  const motePos = new Float32Array(moteCount * 3);
  const moteData = [];
  for (let i = 0; i < moteCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 4.5 + Math.random() * 13.0;
    let mx = Math.cos(a) * r;
    let mz = Math.sin(a) * r;
    if (Math.abs(mx) < 2.6 && mz < 2.0 && mz > -6.0) {
      mx = (mx >= 0 ? 1 : -1) * (3.2 + Math.random() * 4.0);
    }
    const y = 2.0 + Math.random() * 5.5;
    motePos[i * 3] = mx;
    motePos[i * 3 + 1] = y;
    motePos[i * 3 + 2] = mz;
    moteData.push({
      baseX: mx,
      baseY: y,
      baseZ: mz,
      speed: 0.35 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));

  const moteCanvas = document.createElement("canvas");
  moteCanvas.width = 64;
  moteCanvas.height = 64;
  const mctx = moteCanvas.getContext("2d");
  const grad = mctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  grad.addColorStop(0.0, "rgba(255, 250, 224, 0.85)");
  grad.addColorStop(0.35, "rgba(255, 242, 198, 0.32)");
  grad.addColorStop(0.75, "rgba(255, 238, 190, 0.06)");
  grad.addColorStop(1.0, "rgba(255, 238, 190, 0.0)");
  mctx.fillStyle = grad;
  mctx.fillRect(0, 0, 64, 64);
  const moteTex = new THREE.CanvasTexture(moteCanvas);

  const moteMat = new THREE.PointsMaterial({
    color: 0xfff4d0,
    map: moteTex,
    size: 0.052,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  let activePetalLimit = petals.length;
  let activeMoteLimit = moteCount;
  return {
    setQualityScale(scale = 1.0) {
      const s = Math.max(0.1, Math.min(1.0, Number(scale) || 1.0));
      activePetalLimit = Math.max(2, Math.round(petals.length * s));
      activeMoteLimit = Math.max(6, Math.round(moteCount * s));
      petals.forEach((p, idx) => { p.mesh.visible = idx < activePetalLimit; });
      moteGeo.setDrawRange(0, activeMoteLimit);
      motes.visible = s >= 0.2;
    },
    update(elapsed) {
      ghibliTimeUniform.value = elapsed;

      for (const koi of koiList) {
        const { spec, group, tail } = koi;
        const a = spec.phase + elapsed * spec.speed * spec.dir;
        const x = Math.cos(a) * spec.radius;
        const z = 0.5 + Math.sin(a) * (spec.radius * 0.92);
        const nextA = a + 0.05 * spec.dir;
        const nx = Math.cos(nextA) * spec.radius;
        const nz = 0.5 + Math.sin(nextA) * (spec.radius * 0.92);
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
