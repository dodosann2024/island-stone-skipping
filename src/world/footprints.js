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

  // 靴子鞋底：圆头前掌 + 略收的腰 + 圆润后跟，整体实心浅凹（无脚趾、无足弓缺口）
  const depthF = new Float32Array(W * H);
  const rimF = new Float32Array(W * H);

  for (let py = 0; py < H; py++) {
    const v = (py / (H - 1)) * 2 - 1;
    for (let px = 0; px < W; px++) {
      const u = (px / (W - 1)) * 2 - 1;
      const dToe = sdEllipse(u, v, 0.0, -0.50, 0.70, 0.44);
      const dBall = sdEllipse(u, v, 0.0, -0.26, 0.72, 0.40);
      const dWaist = sdEllipse(u, v, -0.02, 0.16, 0.56, 0.40);
      const dHeel = sdEllipse(u, v, -0.02, 0.60, 0.58, 0.34);
      const sdf = smin(smin(dToe, dBall, 0.16), smin(dWaist, dHeel, 0.16), 0.16);
      const bowl = ss(0.0, 0.16, -sdf);
      const heelDeep = Math.exp(-((v - 0.58) * (v - 0.58)) / 0.10) * 0.18;
      const ballDeep = Math.exp(-((v + 0.36) * (v + 0.36)) / 0.14) * 0.14;
      const depth = Math.min(1, bowl * (0.80 + heelDeep + ballDeep));
      const rim = Math.exp(-((sdf - 0.06) * (sdf - 0.06)) / 0.012) * (1 - bowl) * 0.35;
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
  const geo = new THREE.PlaneGeometry(0.115, 0.25, 6, 10); // 靴子大小：约 0.25 m 长、0.115 m 宽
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
  const NV = geo.attributes.position.count;
  const vid = new Float32Array(NV);
  for (let i = 0; i < NV; i++) vid[i] = i;
  geo.setAttribute('aVid', new THREE.BufferAttribute(vid, 1));
  const inst = new Float32Array(MAX);
  for (let i = 0; i < MAX; i++) inst[i] = i;
  geo.setAttribute('aInst', new THREE.InstancedBufferAttribute(inst, 1));
  // 每个脚印每个顶点贴合地形的高度表，避免平整贴片中心被沙面顶穿
  const HW = 128;
  const hData = new Float32Array(HW * MAX * 4);
  const hTex = new THREE.DataTexture(hData, HW, MAX, THREE.RGBAFormat, THREE.FloatType);
  hTex.minFilter = hTex.magFilter = THREE.NearestFilter;
  hTex.needsUpdate = true;

  const uniforms = {
    uMap:     { value: printTexture() },
    uShadowC: { value: new THREE.Color(0x8a6e4e) }, // 浅凹底：比干沙略深的暖褐，非黑贴纸
    uLitC:    { value: new THREE.Color(0xe8d4b0) }, // 沙埂仅略亮，避免白描边贴纸感
    uWetC:    { value: new THREE.Color(0x5a4530) }, // 湿沙浅凹
    uHardC:   { value: new THREE.Color(0x4b4338) }, // 硬地/木栈桥湿脚印水渍色
    uSunXZ:   { value: new THREE.Vector2(0.75, 0.66) },
    uH:       { value: hTex },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -4,
    vertexShader: `
      attribute float aLife;
      attribute vec4 aMeta;
      attribute vec2 aDir;
      attribute float aVid;
      attribute float aInst;
      uniform sampler2D uH;
      varying vec2 vUv;
      varying float vLife;
      varying vec4 vMeta;
      varying vec2 vDir;
      void main() {
        vUv = uv;
        vLife = aLife;
        vMeta = aMeta;
        vDir = aDir;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vec2 huv = vec2((aVid + 0.5) / 128.0, (aInst + 0.5) / 96.0);
        wp.y = texture2D(uH, huv).r;
        gl_Position = projectionMatrix * viewMatrix * wp;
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
        float bowlShade = clamp(depth * (0.70 + shadowSide * 0.30), 0.0, 1.0);
        float litMix = clamp(litSide * 0.30 + rim * 0.25, 0.0, 1.0);
        vec3 col = mix(baseShadow, baseShadow * 0.80, bowlShade);
        col = mix(col, uLitC, litMix * 0.45);

        // 实心浅凹：碗底整体着色，rim 很弱避免描边
        float dentAlpha = depth * (1.05 + shadowSide * 0.20 + wet * 0.22);
        float rimAlpha  = rim * (0.10 + litSide * 0.08) * (1.0 - wet * 0.2);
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
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.86));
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

  // 草地与岩石：收集草丛实例位置、卵石实例位置和装饰岩石包围盒，脚印不落在上面
  let blockers = null;
  const lpos = geo.attributes.position;
  const _wv = new THREE.Vector3();
  function collectBlockers() {
    const grass = [], rocks = [], boxes = [];
    const root = island.group;
    root.updateMatrixWorld(true);
    root.traverse((o) => {
      if (o.isInstancedMesh && o.count > 200 && o.geometry?.attributes?.position && !o.geometry.attributes.aLife) {
        // 草丛：细高叶片；卵石：扁小球
        o.geometry.computeBoundingBox();
        const bb = o.geometry.boundingBox;
        const tall = (bb.max.y - bb.min.y) > 0.15;
        const arr = tall ? grass : rocks;
        const mm = new THREE.Matrix4();
        for (let i = 0; i < o.count; i++) {
          o.getMatrixAt(i, mm);
          mm.premultiply(o.matrixWorld);
          arr.push([mm.elements[12], mm.elements[14], tall ? 0.16 : 0.10 * Math.max(mm.elements[0] ? Math.hypot(mm.elements[0], mm.elements[1], mm.elements[2]) : 1, 1)]);
        }
      } else if (o.isMesh && !o.isInstancedMesh && o.material && o.geometry && o !== mesh) {
        const cnt = o.geometry.attributes.position?.count || 0;
        if (cnt > 200 && cnt < 60000) {
          const bb = new THREE.Box3().setFromObject(o);
          const sz = bb.getSize(new THREE.Vector3());
          // 沙滩上的装饰石：低矮、尺寸不大、位于沙滩高度
          if (sz.y < 1.2 && sz.x < 3 && sz.z < 3 && bb.min.y < 0.6 && bb.max.y > 0.02 && bb.max.z > 3.0) boxes.push(bb);
        }
      }
    });
    blockers = { grass, rocks, boxes };
  }
  function onGrassOrRock(x, z) {
    if (!blockers) collectBlockers();
    for (const [gx, gz] of blockers.grass) if ((gx - x) ** 2 + (gz - z) ** 2 < 0.15 * 0.15) return true;
    for (const [rx, rz, rr] of blockers.rocks) if ((rx - x) ** 2 + (rz - z) ** 2 < (rr + 0.08) ** 2) return true;
    for (const bb of blockers.boxes) if (x > bb.min.x - 0.05 && x < bb.max.x + 0.05 && z > bb.min.z - 0.05 && z < bb.max.z + 0.05) return true;
    return false;
  }

  function add(x, z, yaw, side = 'L', scale = 1, wetHard = 0) {
    const onSand = island.isSand(x, z);
    const onHard = !onSand && wetHard > 0.05;
    if (!onSand && !onHard) return;
    if (onSand && onGrassOrRock(x, z)) return;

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
    p.set(sx, sh + 0.01, sz);
    sc.set(scale, 1, scale);
    m.compose(p, q, sc);

    mesh.setMatrixAt(head, m);
    mesh.instanceMatrix.needsUpdate = true;
    // 贴合地形：逐顶点记录地表高度 + 微小抬升
    mesh.updateMatrixWorld(true);
    const slot = head;
    for (let vi = 0; vi < lpos.count; vi++) {
      _wv.fromBufferAttribute(lpos, vi).applyMatrix4(m).applyMatrix4(mesh.matrixWorld);
      const th = island.getTerrainHeight(_wv.x, _wv.z);
      hData[(slot * HW + vi) * 4] = (Number.isFinite(th) ? th : sh) + 0.007;
    }
    hTex.needsUpdate = true;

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
