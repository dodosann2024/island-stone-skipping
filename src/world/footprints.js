import * as THREE from 'three';
import { GROTTO, lakeD } from './expansionLayout.js';

// 精细脚印系统：
// - 左右脚不对称圆润靴底轮廓（宽圆前掌、内侧柔和足弓收弧、圆润后跟）
// - R=凹陷深度、G=四周挤起的沙埂、B=细腻沙粒噪点、A=总覆盖
// - 干沙 / 湿沙（水际更深更锐利） / 涉水上岸后的硬地湿脚印（木栈桥、石阶、小径）
// - 随时间自然淡去，且海浪冲滩经过时会迅速冲刷抹平
const MAX = 96, LIFE = 20;

function printTexture() {
  const W = 128, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  const d = img.data;

  const hash = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const snoise = (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy), b = hash(ix + 1, iy), c0 = hash(ix, iy + 1), d0 = hash(ix + 1, iy + 1);
    return a + (b - a) * ux + (c0 - a) * uy + (a - b - c0 + d0) * ux * uy;
  };
  const sm = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };
  // 平滑并集 smin，用来把前掌圆弧、足弓与后跟圆弧融合成自然鞋底 SDF
  const smin = (a, b, k) => {
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.min(a, b) - h * h * k * 0.25;
  };
  const sdEllipse = (px, py, cx, cy, rx, ry) => {
    const dx = (px - cx) / rx, dy = (py - cy) / ry;
    return (Math.sqrt(dx * dx + dy * dy) - 1) * Math.min(rx, ry);
  };

  // 左脚轮廓 SDF（u in [-1, 1], v in [-1, 1], v<0 脚尖, v>0 脚跟, u>0 内侧足弓）
  for (let py = 0; py < H; py++) {
    const v = (py / (H - 1)) * 2 - 1;
    for (let px = 0; px < W; px++) {
      const u = (px / (W - 1)) * 2 - 1;
      // 1. 宽圆前掌（略偏向大脚趾内侧）
      const dBall = sdEllipse(u, v, 0.04, -0.36, 0.56, 0.44);
      // 2. 饱满圆润鞋头
      const dToe = sdEllipse(u, v, 0.07, -0.60, 0.42, 0.24);
      // 3. 圆润后跟
      const dHeel = sdEllipse(u, v, -0.02, 0.50, 0.41, 0.34);
      // 4. 外侧中足连接桥（略偏外侧 u < 0）
      const dMid = sdEllipse(u, v, -0.09, 0.08, 0.36, 0.40);
      let sdf = smin(smin(dBall, dToe, 0.18), smin(dHeel, dMid, 0.22), 0.20);
      // 内侧足弓柔和向内收弧（不尖锐、不捏断）
      const archCarve = -sdEllipse(u, v, 0.62, 0.12, 0.26, 0.24);
      sdf = Math.max(sdf, archCarve * 0.7);

      const grain = (snoise(px * 0.15, py * 0.15) - 0.5) * 0.035 + (snoise(px * 0.38, py * 0.38) - 0.5) * 0.018;
      const sd = sdf + grain;

      // 凹陷深度：前掌与后跟更深，足弓稍浅
      const press = 0.78 + 0.24 * Math.exp(-Math.pow((v + 0.36) / 0.34, 2)) + 0.22 * Math.exp(-Math.pow((v - 0.52) / 0.28, 2)) - 0.22 * Math.exp(-Math.pow((v - 0.10) / 0.20, 2));
      const depth = (1 - sm(-0.08, 0.04, sd)) * Math.min(1, Math.max(0.35, press));

      // 四周挤起的沙埂：在轮廓外侧 sd in [0.02, 0.22] 处隆起
      const rim = Math.exp(-Math.pow((sd - 0.095) / 0.075, 2)) * (0.72 + 0.28 * snoise(px * 0.11 + 4, py * 0.11));

      // 柔和鞋底纹
      const tread = 0.94 + 0.06 * Math.sin(v * 26 + grain * 6);
      const idx = (py * W + px) * 4;
      d[idx] = Math.round(Math.min(1, depth * tread) * 255);
      d[idx + 1] = Math.round(Math.min(1, rim) * 255);
      d[idx + 2] = Math.round(Math.min(1, 0.5 + grain * 6.0) * 255);
      d[idx + 3] = Math.round(Math.min(1, Math.max(depth, rim * 0.85)) * 255);
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

export function createFootprints(island) {
  const geo = new THREE.PlaneGeometry(0.175, 0.32).rotateX(-Math.PI / 2);
  const alpha = new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1);
  const kindAttr = new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1);
  alpha.setUsage(THREE.DynamicDrawUsage);
  kindAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aAlpha', alpha);
  geo.setAttribute('aKind', kindAttr);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      map: { value: printTexture() },
      uDryCol: { value: new THREE.Color(0x6b4b2b) },
      uWetCol: { value: new THREE.Color(0x3a2615) },
      uRimCol: { value: new THREE.Color(0xf0dbb4) },
      uHardCol: { value: new THREE.Color(0x231c15) },
      uSunXZ: { value: new THREE.Vector2(0.7, 0.7) },
    },
    vertexShader: `
      attribute float aAlpha;
      attribute float aKind;
      varying vec2 vUv;
      varying float vA;
      varying float vKind;
      varying vec2 vDir;
      void main(){
        vUv = uv;
        vA = aAlpha;
        vKind = aKind;
        vDir = normalize(vec2(instanceMatrix[2][0], instanceMatrix[2][2]) + 1e-4);
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform sampler2D map;
      uniform vec3 uDryCol, uWetCol, uRimCol, uHardCol;
      uniform vec2 uSunXZ;
      varying vec2 vUv;
      varying float vA;
      varying float vKind;
      varying vec2 vDir;
      void main(){
        if (vA < 0.004) discard;
        vec4 s = texture2D(map, vUv);
        float depth = s.r;
        float rim = s.g;
        float grain = s.b;

        vec2 du = vec2(1.0 / 64.0, 0.0), dv = vec2(0.0, 1.0 / 128.0);
        float dR = texture2D(map, vUv + du).r - texture2D(map, vUv - du).r;
        float dU = texture2D(map, vUv + dv).r - texture2D(map, vUv - dv).r;
        vec2 grad = vec2(dR, dU);
        vec2 sunLocal = vec2(dot(uSunXZ, vec2(-vDir.y, vDir.x)), dot(uSunXZ, vDir));
        float bevel = dot(grad, sunLocal) * 2.6;

        // 硬地湿脚印（木栈桥、岩石、小径）：无沙埂，随干燥从边缘向内淡化
        if (vKind > 1.5) {
          float dryEdge = smoothstep(0.15, 0.65, depth) * smoothstep(1.0 - vA * 1.25, 1.0 - vA * 0.25 + 0.2, depth);
          float a = dryEdge * vA * 0.62;
          if (a < 0.005) discard;
          vec3 col = uHardCol * (0.86 + grain * 0.22);
          gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
          return;
        }

        float wet = clamp(vKind, 0.0, 1.0);
        vec3 baseCol = mix(uDryCol, uWetCol, wet);
        vec3 depCol = baseCol * (0.78 - depth * 0.28 + clamp(bevel, -0.28, 0.24));
        vec3 rimC = mix(uRimCol, uWetCol * 1.45, wet * 0.45) * (0.95 + clamp(-bevel, -0.18, 0.30));

        float depA = depth * mix(0.68, 0.88, wet);
        float rimA = rim * mix(0.50, 0.36, wet) * (1.0 - depth * 0.72);
        float outA = clamp((depA + rimA) * vA, 0.0, 0.94);
        if (outA < 0.005) discard;
        vec3 outCol = mix(rimC, depCol, depA / max(depA + rimA, 1e-4));
        outCol *= 0.92 + grain * 0.16;
        gl_FragColor = vec4(outCol, outA);
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, MAX);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.name = 'footprints';
  island.group.add(mesh);

  const born = new Float32Array(MAX).fill(-1e9);
  const pxArr = new Float32Array(MAX);
  const pzArr = new Float32Array(MAX);
  const pyArr = new Float32Array(MAX);
  const kindArr = new Float32Array(MAX);
  const washArr = new Float32Array(MAX);
  const lifeArr = new Float32Array(MAX).fill(LIFE);
  let next = 0, now = 0, prevT = 0;

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const qy = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
  for (let i = 0; i < MAX; i++) mesh.setMatrixAt(i, m.makeScale(0, 0, 0));

  function add(x, z, yaw, side, weight = 1, wetHard = 0) {
    const sand = island.isSand(x, z);
    if (!sand && wetHard <= 0.02) return;
    const T = island.terrain, e = 0.1;
    const onDeck = island.onPier?.(x, z) || island.layerAt?.(x, z);
    const y = onDeck ? island.getTerrainHeight(x, z) : T.at(x, z);
    if (onDeck) {
      n.set(0, 1, 0);
    } else {
      n.set(T.at(x - e, z) - T.at(x + e, z), 2 * e, T.at(x, z - e) - T.at(x, z + e)).normalize();
      if (n.y < 0.72) return;
    }
    q.setFromUnitVectors(up, n);
    qy.setFromAxisAngle(up, yaw + Math.PI + (side === 'L' ? 0.07 : -0.07));
    q.multiply(qy);
    p.set(x, y + (onDeck ? 0.028 : 0.024), z);
    s.set(side === 'L' ? 1 : -1, 1, 1);
    m.compose(p, q, s);
    mesh.setMatrixAt(next, m);
    mesh.instanceMatrix.needsUpdate = true;

    let kind = 0;
    let life = LIFE;
    if (!sand) {
      kind = 2;
      life = 6.0 + wetHard * 4.5;
    } else {
      const [u, v] = GROTTO.l(x, z);
      const nearLagoon = lakeD(u, v) < 3.2 && y < GROTTO.water + 0.35;
      kind = nearLagoon ? 1.0 : THREE.MathUtils.clamp(1 - (y - 0.12) / 0.55, 0, 1);
      if (wetHard > 0.2) kind = Math.max(kind, Math.min(1, wetHard));
      life = LIFE * (1 - kind * 0.18);
    }
    pxArr[next] = x; pzArr[next] = z; pyArr[next] = y;
    kindArr[next] = kind;
    washArr[next] = 0;
    lifeArr[next] = life;
    kindAttr.setX(next, kind);
    kindAttr.needsUpdate = true;
    born[next] = now - (1 - weight) * 2.5;
    next = (next + 1) % MAX;
  }

  function update(t) {
    const dt = Math.max(0, Math.min(0.1, t - prevT));
    prevT = t;
    now = t;
    for (let i = 0; i < MAX; i++) {
      const age = t - born[i];
      const life = lifeArr[i];
      if (age < 0 || age > life || washArr[i] >= 1) {
        alpha.setX(i, 0);
        continue;
      }
      // 海浪冲滩冲刷：仅在真正被潮浪拍打的低滩（y < 0.26）上随浪峰抚平
      if (kindArr[i] < 1.5 && pyArr[i] < 0.26 && age > 0.45) {
        const waveReach = 0.08 + 0.20 * (0.5 + 0.5 * Math.sin(t * 1.15 - pxArr[i] * 0.18 + pzArr[i] * 0.12));
        if (waveReach > pyArr[i]) {
          washArr[i] = Math.min(1, washArr[i] + dt * 2.2);
        }
      }
      const appear = Math.min(1, age / 0.10);
      const fade = 1 - THREE.MathUtils.smoothstep(age, life * 0.28, life);
      const a = appear * fade * (1 - washArr[i]);
      alpha.setX(i, a);
    }
    alpha.needsUpdate = true;
  }

  function clear() {
    born.fill(-1e9);
    washArr.fill(0);
    alpha.array.fill(0);
    alpha.needsUpdate = true;
  }

  function setTime(key) {
    if (key === 'dusk') {
      mat.uniforms.uDryCol.value.set(0x46291a);
      mat.uniforms.uWetCol.value.set(0x28170e);
      mat.uniforms.uRimCol.value.set(0xd29f74);
      mat.uniforms.uHardCol.value.set(0x20140e);
      mat.uniforms.uSunXZ.value.set(-0.8, 0.5);
    } else if (key === 'noon') {
      mat.uniforms.uDryCol.value.set(0x725232);
      mat.uniforms.uWetCol.value.set(0x3e2816);
      mat.uniforms.uRimCol.value.set(0xf5e2be);
      mat.uniforms.uHardCol.value.set(0x261f18);
      mat.uniforms.uSunXZ.value.set(0.3, 0.9);
    } else {
      mat.uniforms.uDryCol.value.set(0x6b4b2b);
      mat.uniforms.uWetCol.value.set(0x3a2615);
      mat.uniforms.uRimCol.value.set(0xf0dbb4);
      mat.uniforms.uHardCol.value.set(0x231c15);
      mat.uniforms.uSunXZ.value.set(0.7, 0.7);
    }
  }
  return { mesh, add, update, clear, setTime };
}
