import * as THREE from "three";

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
        vec3 horizonCol = vec3(0.985, 0.945, 0.845);
        vec3 midCol     = vec3(0.58, 0.84, 0.93);
        vec3 zenithCol  = vec3(0.27, 0.60, 0.84);

        vec3 sky = mix(horizonCol, midCol, smoothstep(0.0, 0.28, h));
        sky = mix(sky, zenithCol, smoothstep(0.22, 0.88, h));

        // Soft warm glow around sun
        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += vec3(1.0, 0.91, 0.72) * pow(sunAmt, 8.0) * 0.28;
        sky += vec3(1.0, 0.98, 0.90) * smoothstep(0.996, 0.9995, sunAmt) * 0.55;

        // Painterly cumulus clouds in the upper-mid dome
        if (d.y > 0.02) {
          vec2 cloudUv = d.xz / (d.y + 0.22) * 1.15;
          cloudUv.x += uTime * 0.008;
          float c1 = fbm(cloudUv * 1.35 + vec2(3.1, 1.7));
          float c2 = fbm(cloudUv * 2.7 - vec2(uTime * 0.004, 2.4));
          float cloudMask = smoothstep(0.49, 0.74, c1 * 0.75 + c2 * 0.25);
          cloudMask *= smoothstep(0.02, 0.16, d.y) * smoothstep(0.85, 0.35, d.y);

          // Painterly sunlit top vs soft lavender-blue underside
          float lit = smoothstep(0.42, 0.76, c1 + sunAmt * 0.15);
          vec3 cloudShadow = vec3(0.80, 0.86, 0.92);
          vec3 cloudLight  = vec3(0.995, 0.985, 0.955);
          vec3 cloudCol = mix(cloudShadow, cloudLight, lit);
          sky = mix(sky, cloudCol, cloudMask * 0.78);
        }

        // Below horizon subtle sea-mist reflection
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
      uFogColor: { value: new THREE.Color(0xdaf0f0) },
      uFogDensity: { value: 0.0046 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float dist = length(wp.xz);
        float waveAmp = mix(0.012, 0.055, smoothstep(5.0, 35.0, dist));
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

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // Island center slightly offset to match island_360.glb footprint
        vec2 islandCenter = vec2(-0.15, -0.35);
        float rIsland = length((p - islandCenter) * vec2(0.92, 1.04));

        // Pier footprint foam mask: x in [-0.85, 0.85], z in [1.1, 5.1]
        vec2 pierRel = abs(p - vec2(0.0, 3.15)) - vec2(0.82, 1.92);
        float pierDist = length(max(pierRel, 0.0)) + min(max(pierRel.x, pierRel.y), 0.0);

        // Layered watercolor waves & caustics
        vec2 uv1 = p * 0.34 + vec2(t * 0.16, -t * 0.11);
        vec2 uv2 = p * 0.58 + vec2(-t * 0.13, t * 0.18);
        float w1 = fbm(uv1);
        float w2 = fbm(uv2);
        float caustic = smoothstep(0.56, 0.82, w1 * 0.55 + w2 * 0.55);

        // Depth-tinted turquoise shallow -> summer teal -> deeper cerulean
        vec3 shallowCol = vec3(0.45, 0.86, 0.80);
        vec3 midCol     = vec3(0.21, 0.70, 0.77);
        vec3 deepCol    = vec3(0.14, 0.49, 0.69);

        float shallowT = smoothstep(3.8, 12.0, rIsland);
        float deepT    = smoothstep(12.0, 52.0, rIsland);
        vec3 col = mix(shallowCol, midCol, shallowT);
        col = mix(col, deepCol, deepT);

        // Painterly caustic highlights (stronger in shallows)
        float shallowMask = 1.0 - smoothstep(4.5, 16.0, rIsland);
        col += vec3(0.24, 0.32, 0.28) * caustic * (0.35 + 0.65 * shallowMask);

        // Animated shoreline foam ring around island
        float shoreWave = sin(rIsland * 4.5 - t * 2.2 + w1 * 4.0);
        float islandFoam = smoothstep(5.9, 4.2, rIsland) * smoothstep(2.9, 4.1, rIsland);
        islandFoam *= smoothstep(0.15, 0.75, shoreWave * 0.5 + 0.5 + (w2 - 0.5) * 0.6);

        // Soft foam ripples around pier pilings
        float pierFoam = (1.0 - smoothstep(0.0, 0.48, abs(pierDist))) *
                         smoothstep(0.35, 0.85, sin(pierDist * 9.0 - t * 2.8 + w2 * 3.0) * 0.5 + 0.5);

        float foam = clamp(islandFoam * 0.72 + pierFoam * 0.55, 0.0, 0.85);
        col = mix(col, vec3(0.96, 0.98, 0.97), foam);

        // Sunlit water sparkles
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 normal = normalize(vec3((w1 - 0.5) * 0.22, 1.0, (w2 - 0.5) * 0.22));
        vec3 halfVec = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);
        col += vec3(1.0, 0.96, 0.86) * spec * 0.42;

        // Subtle fresnel sky reflection
        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 3.0);
        col = mix(col, vec3(0.76, 0.92, 0.96), fresnel * 0.32);

        // Semi-transparent in shallows so submerged reef stones glow through!
        float alpha = mix(0.56, 0.92, smoothstep(3.6, 10.5, rIsland));
        alpha = clamp(alpha + foam * 0.28, 0.52, 0.96);

        // Seamless exponential horizon fog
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
  // 5 stylized koi fish swimming gently in the shallows beside the pier
  const koiGroup = new THREE.Group();
  const koiSpecs = [
    { color: 0xf26430, radius: 5.6, speed: 0.26, phase: 0.2, y: -0.18, dir: 1, scale: 0.28 },
    { color: 0xf7f2e8, radius: 6.4, speed: 0.21, phase: 1.9, y: -0.22, dir: -1, scale: 0.26 },
    { color: 0xf3a738, radius: 5.2, speed: 0.30, phase: 3.5, y: -0.16, dir: 1, scale: 0.24 },
    { color: 0xe64a2e, radius: 7.0, speed: 0.19, phase: 4.9, y: -0.23, dir: -1, scale: 0.30 },
    { color: 0xf5c85c, radius: 6.1, speed: 0.24, phase: 0.9, y: -0.19, dir: 1, scale: 0.23 },
  ];

  const bodyGeo = new THREE.ConeGeometry(0.18, 0.85, 8);
  bodyGeo.rotateX(Math.PI / 2);
  bodyGeo.scale(1.0, 0.55, 1.0);

  const tailGeo = new THREE.ConeGeometry(0.16, 0.38, 4);
  tailGeo.rotateX(-Math.PI / 2);
  tailGeo.scale(0.35, 1.0, 1.0);

  const koiList = koiSpecs.map((spec) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: spec.color,
      roughness: 0.55,
      metalness: 0.02,
    });
    const body = new THREE.Mesh(bodyGeo, mat);
    const tail = new THREE.Mesh(tailGeo, mat);
    tail.position.z = -0.52;
    g.add(body, tail);
    g.scale.setScalar(spec.scale);
    koiGroup.add(g);
    return { group: g, tail, spec };
  });
  scene.add(koiGroup);

  // Drifting sunlit wind petals / golden motes
  const moteCount = 46;
  const motePos = new Float32Array(moteCount * 3);
  const moteData = [];
  for (let i = 0; i < moteCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const rad = 2.4 + Math.random() * 7.2;
    const y = 1.6 + Math.random() * 3.8;
    motePos[i * 3] = Math.cos(angle) * rad;
    motePos[i * 3 + 1] = y;
    motePos[i * 3 + 2] = Math.sin(angle) * rad;
    moteData.push({
      baseX: motePos[i * 3],
      baseY: y,
      baseZ: motePos[i * 3 + 2],
      speed: 0.35 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  // Soft circular sunlit mote sprite (no square particles)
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
      for (const koi of koiList) {
        const { spec, group, tail } = koi;
        const a = spec.phase + elapsed * spec.speed * spec.dir;
        // Orbit around the front/side shallows near pier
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
    },
  };
}
