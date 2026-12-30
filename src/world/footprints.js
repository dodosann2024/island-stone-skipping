import * as THREE from 'three';

// 沙地浅凹脚印贴花池：平滑柔和边缘 + 真实凹坑明暗法线光照（迎光侧阴影、背光侧与沙埂受光），无生硬条纹贴纸感
const MAX = 96;
const LIFE = 22;

function printTexture() {
  const W = 96, H = 192;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  const d = img.data;

  const smin = (a, b, k) => {
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.min(a, b) - h * h * k * 0.25;
  };
  const sdEllipse = (px, py, cx, cy, rx, ry) => {
    const dx = (px - cx) / rx, dy = (py - cy) / ry;
    return (Math.sqrt(dx * dx + dy * dy) - 1) * Math.min(rx, ry);
  };
  const ss = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  // 清晰可辨的左右脚印轮廓（宽圆前掌 + 自然脚尖收弧 + 明显内侧足弓收腰 + 圆润后跟），仍为真实沙面浅凹而非贴纸
  const depthF = new Float32Array(W * H);
  const rimF = new Float32Array(W * H);

  for (let py = 0; py < H; py++) {
    const v = (py / (H - 1)) * 2 - 1;
    for (let px = 0; px < W; px++) {
      const u = (px / (W - 1)) * 2 - 1;
      // 前掌（大脚趾侧略宽突出，小脚趾侧自然微收）
      const dBall = sdEllipse(u, v, 0.04, -0.30, 0.44, 0.34);
      const dBigToe = sdEllipse(u, v, 0.22, -0.62, 0.22, 0.19);
      const dMidToe = sdEllipse(u, v, -0.04, -0.63, 0.23, 0.17);
      const dSmallToe = sdEllipse(u, v, -0.25, -0.54, 0.15, 0.14);
      const dFore = smin(smin(dBall, dBigToe, 0.14), smin(dMidToe, dSmallToe, 0.14), 0.14);
      // 外侧足桥与圆润后跟
      const dOuterBridge = sdEllipse(u, v, -0.18, 0.14, 0.24, 0.34);
      const dHeel = sdEllipse(u, v, -0.04, 0.56, 0.34, 0.28);
      let sdf = smin(dFore, smin(dOuterBridge, dHeel, 0.16), 0.14);
      // 清晰的内侧足弓凹腰，让脚印在正常游玩距离一眼可辨为左右脚形
      const archCarve = -sdEllipse(u, v, 0.48, 0.16, 0.32, 0.28);
      sdf = Math.max(sdf, archCarve * 0.85);

      // 清晰但柔和的浅凹边缘（告别模糊椭圆污渍）
      const bowl = ss(-0.01, 0.08, -sdf);
      const heelDeep = Math.exp(-((v - 0.56) * (v - 0.56)) / 0.09) * 0.28;
      const ballDeep = Math.exp(-((v + 0.34) * (v + 0.34)) / 0.11) * 0.26;
      const archShallow = 1 - Math.exp(-((v - 0.16) * (v - 0.16)) / 0.05) * 0.32;
      const depth = Math.min(1, bowl * (0.68 + heelDeep + ballDeep) * archShallow);
      const rim = Math.exp(-((sdf - 0.07) * (sdf - 0.07)) / 0.014) * (1 - bowl * 0.95) * 0.65;
      const idx = py * W + px;
      depthF[idx] = depth;
      rimF[idx] = rim;
    }
  }

  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      const idx = py * W + px;
      const l = depthF[py * W + Math.max(0, px - 1)];
      const r = depthF[py * W + Math.min(W - 1, px + 1)];
      const t = depthF[Math.max(0, py - 1) * W + px];
      const b = depthF[Math.min(H - 1, py + 1) * W + px];
      const gx = Math.max(-1, Math.min(1, (r - l) * 4.5));
      const gy = Math.max(-1, Math.min(1, (b - t) * 4.5));
      const p4 = idx * 4;
      d[p4]     = Math.round(depthF[idx] * 255);
      d[p4 + 1] = Math.round((gx * 0.5 + 0.5) * 255);
      d[p4 + 2] = Math.round((gy * 0.5 + 0.5) * 255);
      d[p4 + 3] = Math.round(rimF[idx] * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

export function createFootprints(island) {
  const geo = new THREE.PlaneGeometry(0.36, 0.60);
  geo.rotateX(-Math.PI / 2);

  const aLife = new Float32Array(MAX);
  const aMeta = new Float32Array(MAX * 4);
  const aDir  = new Float32Array(MAX * 2);
  const lifeAttr = new THREE.InstancedBufferAttribute(aLife, 1);
  const metaAttr = new THREE.InstancedBufferAttribute(aMeta, 4);
  const dirAttr  = new THREE.InstancedBufferAttribute(aDir, 2);
  geo.setAttribute('aLife', lifeAttr);
  geo.setAttribute('aMeta', metaAttr);
  geo.setAttribute('aDir',  dirAttr);

  const uniforms = {
    uMap:     { value: printTexture() },
    uShadowC: { value: new THREE.Color(0x8a6e4e) }, // 浅凹底：比干沙略深的暖褐，非黑贴纸
    uLitC:    { value: new THREE.Color(0xe8d4b0) }, // 沙埂仅略亮，避免白描边贴纸感
    uWetC:    { value: new THREE.Color(0x5a4530) }, // 湿沙浅凹
    uHardC:   { value: new THREE.Color(0x4b4338) }, // 硬地/木栈桥湿脚印水渍色
    uSunXZ:   { value: new THREE.Vector2(0.75, 0.66) },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -18,
    polygonOffsetUnits: -36,
    vertexShader: `
      attribute float aLife;
      attribute vec4 aMeta;
      attribute vec2 aDir;
      varying vec2 vUv;
      varying float vLife;
      varying vec4 vMeta;
      varying vec2 vDir;
      void main() {
        vUv = uv;
        vLife = aLife;
        vMeta = aMeta;
        vDir = aDir;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uShadowC, uLitC, uWetC, uHardC;
      uniform vec2 uSunXZ;
      varying vec2 vUv;
      varying float vLife;
      varying vec4 vMeta;
      varying vec2 vDir;
      void main() {
        if (vLife <= 0.001) discard;
        vec2 uv = vUv;
        if (vMeta.x > 0.5) uv.x = 1.0 - uv.x;
        vec4 s = texture2D(uMap, uv);
        float depth = s.r;
        float rim = s.a;
        if (depth < 0.015 && rim < 0.015) discard;

        float wet = vMeta.y;
        float hard = vMeta.z;

        // 将凹坑内壁梯度旋至世界 XZ，与太阳方向点乘：迎光内壁柔和受阴，背光内壁与外圈沙埂柔和受光
        vec2 gLoc = (s.gb * 2.0 - 1.0);
        if (vMeta.x > 0.5) gLoc.x = -gLoc.x;
        vec2 fwd = normalize(vDir);
        vec2 right = vec2(fwd.y, -fwd.x);
        vec2 gW = right * gLoc.x - fwd * gLoc.y;
        float sunSlope = dot(gW, normalize(uSunXZ));

        // 浅凹立体：碗底压暗 + 内壁明暗，沙埂极淡，无白边贴纸
        float shadowSide = clamp(-sunSlope, 0.0, 1.0);
        float litSide    = clamp( sunSlope, 0.0, 1.0);

        vec3 baseShadow = mix(uShadowC, uWetC, wet);
        // 底部更深一点，边缘过渡柔和；沙埂只轻微提亮
        float bowlShade = clamp(depth * (0.55 + shadowSide * 0.45), 0.0, 1.0);
        float litMix = clamp(litSide * 0.40 + rim * 0.28, 0.0, 1.0);
        vec3 col = mix(baseShadow * 0.88, baseShadow, 1.0 - bowlShade);
        col = mix(col, uLitC, litMix * 0.55);

        // 可读浅凹：主要靠碗底 alpha，rim 很弱避免描边
        float dentAlpha = depth * (0.92 + shadowSide * 0.28 + wet * 0.18);
        float rimAlpha  = rim * (0.12 + litSide * 0.10) * (1.0 - wet * 0.2);
        float a = (dentAlpha + rimAlpha) * vLife;
        a = pow(clamp(a, 0.0, 1.0), 0.82);

        // 刚上岸在木栈桥/草地/石路上留下的淡淡湿脚印
        if (hard > 0.01) {
          vec3 hc = uHardC;
          float ha = smoothstep(0.08, 0.55, depth) * 0.34 * hard * vLife;
          col = mix(col, hc, hard);
          a = mix(a, ha, hard);
        }

        if (a < 0.004) discard;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.78));
      }
    `,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, MAX);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < MAX; i++) mesh.setMatrixAt(i, zero);
  mesh.instanceMatrix.needsUpdate = true;
  island.group.add(mesh);

  const born = new Float32Array(MAX).fill(-999);
  const pxArr = new Float32Array(MAX);
  const pzArr = new Float32Array(MAX);
  const pyArr = new Float32Array(MAX);
  const lifeDur = new Float32Array(MAX).fill(LIFE);
  let head = 0, now = 0;

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), qY = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), p = new THREE.Vector3(), sc = new THREE.Vector3();

  function add(x, z, yaw, side = 'L', scale = 1, wetHard = 0) {
    const onSand = island.isSand(x, z);
    const onHard = !onSand && wetHard > 0.05;
    if (!onSand && !onHard) return;

    const e = 0.2;
    const h = island.getTerrainHeight(x, z);
    if (h < 0.02) return;
    n.set(
      island.getTerrainHeight(x - e, z) - island.getTerrainHeight(x + e, z),
      2 * e,
      island.getTerrainHeight(x, z - e) - island.getTerrainHeight(x, z + e),
    ).normalize();
    if (n.y < 0.65) return;

    const wetSand = onSand ? Math.max(0, Math.min(1, 1 - (h - 0.05) / 0.52)) : 0;
    const sideOff = side === 'R' ? 0.032 : -0.032;
    const splay = side === 'R' ? -0.065 : 0.065;
    const ay = yaw + splay;
    const sx = x + Math.cos(yaw) * sideOff;
    const sz = z - Math.sin(yaw) * sideOff;
    const sh = island.getTerrainHeight(sx, sz);

    q.setFromUnitVectors(up, n);
    qY.setFromAxisAngle(up, ay);
    q.multiply(qY);
    p.set(sx, sh + 0.048, sz).addScaledVector(n, 0.028);
    sc.set(scale, 1, scale);
    m.compose(p, q, sc);

    mesh.setMatrixAt(head, m);
    mesh.instanceMatrix.needsUpdate = true;

    born[head] = now;
    pxArr[head] = sx;
    pzArr[head] = sz;
    pyArr[head] = sh;
    lifeDur[head] = onHard ? 12 : (LIFE * (0.72 + wetSand * 0.55));
    aLife[head] = 1;
    aMeta[head * 4]     = side === 'R' ? 1 : 0;
    aMeta[head * 4 + 1] = wetSand;
    aMeta[head * 4 + 2] = onHard ? Math.min(1, wetHard) : 0;
    aMeta[head * 4 + 3] = 0;
    aDir[head * 2]      = Math.sin(ay);
    aDir[head * 2 + 1]  = Math.cos(ay);
    lifeAttr.needsUpdate = true;
    metaAttr.needsUpdate = true;
    dirAttr.needsUpdate  = true;
    head = (head + 1) % MAX;
  }

  function update(t) {
    now = t;
    let dirty = false;
    for (let i = 0; i < MAX; i++) {
      if (aLife[i] <= 0) continue;
      const age = t - born[i];
      let v = Math.max(0, 1 - age / lifeDur[i]);
      if (pyArr[i] < 0.28 && aMeta[i * 4 + 2] < 0.1 && age > 0.45) {
        const sw = Math.sin(t * 0.55 + pxArr[i] * 0.35 + pzArr[i] * 0.25) * 0.5 + 0.5;
        if (sw > 0.52) v = Math.max(0, aLife[i] - 0.045 * (sw - 0.45));
      }
      if (v !== aLife[i]) { aLife[i] = v; dirty = true; }
    }
    if (dirty) lifeAttr.needsUpdate = true;
  }

  function setTime(preset) {
    const P = {
      dawn:    [0x8f7964, 0xf2dfd0, 0x6f5d4b, 0x453d36,  0.85,  0.52],
      morning: [0x6b5336, 0xfff5e2, 0x4b3924, 0x4b4338,  0.76,  0.65],
      noon:    [0xa28b69, 0xfff5e2, 0x7e694e, 0x4e463a,  0.45,  0.89],
      dusk:    [0x82624c, 0xf2c598, 0x634836, 0x3f342c, -0.82,  0.57],
      night:   [0x3c4352, 0x758298, 0x2b3240, 0x252b36, -0.40,  0.91],
    }[preset] || [0x9c8463, 0xf9edd8, 0x7a654a, 0x4b4338, 0.76, 0.65];
    uniforms.uShadowC.value.setHex(P[0]);
    uniforms.uLitC.value.setHex(P[1]);
    uniforms.uWetC.value.setHex(P[2]);
    uniforms.uHardC.value.setHex(P[3]);
    uniforms.uSunXZ.value.set(P[4], P[5]).normalize();
  }

  function clear() {
    aLife.fill(0);
    born.fill(-999);
    lifeAttr.needsUpdate = true;
  }

  return { mesh, add, update, clear, setTime };
}
