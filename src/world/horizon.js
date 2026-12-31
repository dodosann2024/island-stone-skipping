import * as THREE from 'three';
import { TIME_PRESETS } from './ocean.js';

let seed = 77;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// 手绘积云图集：R 受光，G 轮廓光，A 不透明度
function cloudAtlas() {
  const W = 512, H = 256, N = 4;
  const data = new Uint8Array(W * H * N * 4);
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const fbm = (x, y) => vn(x, y) * 0.5 + vn(x * 2.1 + 5, y * 2.1) * 0.28 + vn(x * 4.3 + 9, y * 4.3) * 0.15 + vn(x * 8.7, y * 8.7 + 3) * 0.07;
  for (let n = 0; n < N; n++) {
    const lobes = [];
    for (let i = 0; i < 10; i++) lobes.push({ x: 0.3 + i * 0.155, y: 0.2 + rnd() * 0.03, r: 0.15 + rnd() * 0.04 });
    const towers = 2 + (n % 2);
    for (let t = 0; t < towers; t++) {
      const tx = 0.55 + (t + 0.2 + rnd() * 0.6) / towers * 1.0, th = 0.5 + rnd() * 0.25;
      for (let k = 0; k < 8; k++) {
        const u = k / 7;
        lobes.push({ x: tx + (rnd() - 0.5) * 0.3 * (1 - u * 0.5), y: 0.22 + u * (th - 0.22), r: 0.17 - u * 0.07 + rnd() * 0.03 });
      }
    }
    const core = lobes.slice();
    for (let i = 0; i < 26; i++) {
      const l = core[Math.floor(rnd() * core.length)], a = rnd() * Math.PI;
      lobes.push({ x: l.x + Math.cos(a) * l.r * 0.55, y: Math.max(0.16, l.y + Math.sin(a) * l.r * 0.55), r: l.r * (0.55 + rnd() * 0.3) });
    }
    // 高度场：记录每个像素最靠前的云团法线，让每一团都有自己的明暗
    const T = new Float32Array(W * H), NX = new Float32Array(W * H), NY = new Float32Array(W * H), NZ = new Float32Array(W * H);
    for (const l of lobes) {
      const cx = l.x / 2 * W, cy = (1 - l.y) * H, rr = l.r * H;
      const depth = (rnd() * 0.03) + (1 - l.y) * 0.06;
      const x0 = Math.max(0, Math.floor(cx - rr)), x1 = Math.min(W - 1, Math.ceil(cx + rr));
      const y0 = Math.max(0, Math.floor(cy - rr)), y1 = Math.min(H - 1, Math.ceil(cy + rr));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / rr, dy = (y - cy) / rr, d2 = dx * dx + dy * dy;
        if (d2 >= 1) continue;
        const nz0 = Math.sqrt(1 - d2);
        const v = nz0 * l.r + depth * nz0;
        const k = y * W + x;
        const hk = 0.06, diff = v - T[k];
        const wgt = THREE.MathUtils.clamp(0.5 + diff / (2 * hk), 0, 1);
        NX[k] += (dx - NX[k]) * wgt; NY[k] += (-dy - NY[k]) * wgt; NZ[k] += (nz0 - NZ[k]) * wgt;
        const m = Math.max(hk - Math.abs(diff), 0) / hk;
        T[k] = Math.max(T[k], v) + m * m * hk * 0.25;
      }
    }
    const at = (x, y) => T[Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = y * W + x, o = (n * H + y) * W + x;
      const h = 1 - y / H;
      const t = T[k];
      const nz = fbm(x / 26 + n * 11, y / 26);
      const nl = Math.hypot(NX[k], NY[k], NZ[k]) || 1;
      const diff = (NX[k] * -0.45 + NY[k] * 0.8 + NZ[k] * 0.4) / nl;
      // 上方云层投下的柔和自阴影
      let occ = 0;
      for (let s = 1; s <= 4; s++) occ += Math.max(0, at(x - s * 5, y - s * 9) - t);
      const ao = Math.min(0.25, occ * 1.2);
      const lobe = THREE.MathUtils.clamp(diff * 0.6 + 0.4 - ao, 0, 1);
      const L = THREE.MathUtils.clamp(lobe * 0.5 + THREE.MathUtils.smoothstep(h, 0.1, 0.7) * 0.52 + (nz - 0.5) * 0.2, 0, 1);
      const alpha = THREE.MathUtils.smoothstep(t + (nz - 0.5) * 0.03, 0.0, 0.045);
      const base = THREE.MathUtils.smoothstep(h, 0.06, 0.22);
      const edge = THREE.MathUtils.smoothstep(Math.min(x, W - 1 - x), 0, 30) * THREE.MathUtils.smoothstep(y, 0, 16);
      data[o * 4] = L * 255;
      data[o * 4 + 1] = (1 - THREE.MathUtils.smoothstep(t, 0.0, 0.05)) * THREE.MathUtils.clamp(NY[k] * 1.5 + 0.2, 0, 1) * 255;
      data[o * 4 + 3] = (t > 0 ? alpha : 0) * base * edge * 255;
    }
  }
  const tex = new THREE.DataTexture(data, W, H * N, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.needsUpdate = true;
  return tex;
}

function islandGeometry(len, hgt, s0) {
  const N = 96, pos = [], idx = [], uv = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = (u - 0.5) * len;
    const env = Math.pow(Math.sin(u * Math.PI), 0.8);
    const hill = 0.55 + 0.3 * Math.sin(u * 7 + s0) + 0.12 * Math.sin(u * 17 + s0 * 2) + 0.05 * Math.sin(u * 41 + s0);
    const y = hgt * env * Math.max(0.15, hill);
    pos.push(x, -1.5, 0, x, y, 0);
    uv.push(u, 0, u, 1);
    if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export function createHorizon(parent) {
  seed = 77;
  const group = new THREE.Group(); group.name = 'horizon';
  parent.add(group);
  const U = {
    uLit: { value: new THREE.Color() }, uShade: { value: new THREE.Color() }, uRim: { value: new THREE.Color() },
    uHaze: { value: new THREE.Color() }, uLand: { value: new THREE.Color() }, uDusk: { value: 0 },
    uSun: { value: new THREE.Vector3(0, 1, 0) }, map: { value: cloudAtlas() },
    uNoon: { value: 0 },
  };

  // 积云群：绕岛一周的手绘云牌
  const clouds = [];
  const add = (az, r, y, w, h, v, flip) => clouds.push({ az, r, y, w, h, v, flip });
  for (let i = 0; i < 12; i++) {
    const az = i / 12 * Math.PI * 2 + rnd() * 0.25;
    const w = 140 + rnd() * 80;
    add(az, 300 + rnd() * 30, 4 + rnd() * 8, w, w * (0.4 + rnd() * 0.1), i % 4, rnd() < 0.5);
  }
  for (let i = 0; i < 6; i++) {
    const az = i / 6 * Math.PI * 2 + 0.3 + rnd() * 0.3;
    const w = 90 + rnd() * 50;
    add(az, 270 + rnd() * 20, 38 + rnd() * 18, w, w * 0.42, (i + 2) % 4, rnd() < 0.5);
  }
  const cloudGeo = (list) => {
    list.sort((a, b) => b.r - a.r);
    const pos = [], uv = [], idx = [], ctr = [];
    list.forEach((c, i) => {
      const cx = Math.sin(c.az) * c.r, cz = Math.cos(c.az) * c.r;
      const tx = Math.cos(c.az), tz = -Math.sin(c.az);
      const corners = [[-0.5, 0], [0.5, 0], [-0.5, 1], [0.5, 1]];
      for (const [u, v] of corners) {
        pos.push(cx + tx * u * c.w, c.y + v * c.h, cz + tz * u * c.w);
        const uu = c.flip ? 0.5 - u : u + 0.5;
        // DataTexture 第 0 行在底部
        uv.push(uu, (c.v + (1 - v)) / 4);
        ctr.push(cx, c.y + c.h * 0.5, cz);
      }
      const b = i * 4; idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
    });
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    cg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    cg.setAttribute('aC', new THREE.Float32BufferAttribute(ctr, 3));
    cg.setIndex(idx);
    return cg;
  };
  const cg = cloudGeo(clouds);
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    vertexShader: `attribute vec3 aC; varying vec2 vUv; varying vec3 vW; varying vec3 vC;
      void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vC = (modelMatrix * vec4(aC, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 uLit, uShade, uRim, uHaze, uSun; uniform float uDusk, uNoon;
      varying vec2 vUv; varying vec3 vW; varying vec3 vC;
      void main(){
        vec4 t = texture2D(map, vUv);
        float a = smoothstep(.0, 1., t.a);
        // 正午：边缘略微软化，仍沿用原来的轮廓
        float soft = pow(smoothstep(.0, 1., t.a), 1.45);
        a = mix(a, soft, uNoon * .7);
        if (a < .01) discard;
        float l = smoothstep(.2, .9, t.r);
        vec3 c = mix(uShade, uLit, l);
        // 正午：拉开原来云内部的冷暖明暗，轮廓仍由原来的透明度决定
        float paint = smoothstep(.22, .86, t.r);
        float lowP = 1. - smoothstep(vC.y - 10., vC.y + 28., vW.y);
        // 沿原来云牌的上下方向补一层手绘明暗：上部偏暖，下部偏冷
        float up = smoothstep(-26., 30., vW.y - vC.y);
        paint = clamp(mix(paint, up, .38), 0., 1.);
        vec3 coolP = vec3(.50, .54, .84);
        vec3 midP = vec3(.96, .90, .86);
        vec3 warmP = vec3(1.36, 1.08, .66);
        vec3 painted = mix(coolP, midP, smoothstep(.04, .46, paint));
        painted = mix(painted, warmP, smoothstep(.40, .90, paint));
        // 云底再压一层蓝紫，避免被地平线雾洗成一片白
        float belly = lowP * (1. - smoothstep(.15, .78, paint));
        painted = mix(painted, vec3(.40, .46, .80), max(belly, (1. - up) * (1. - paint) * .85) * .78);
        float brush = (t.r - .55) * .22;
        painted += vec3(brush * .9, brush * .7, brush * .35);
        c = mix(c, painted, uNoon);
        vec3 d = normalize(vW - cameraPosition);
        vec3 sun = normalize(uSun);
        float s = max(dot(d, sun), 0.);
        float edge = 1. - smoothstep(.2, .95, t.a);
        c += uRim * (edge * .08 + t.g * .18) * (.25 + 1.1 * pow(s, 4.));
        // 正午朝阳一侧加一层柔和的暖白亮边
        vec3 tang = normalize(vec3(vC.z, 0., -vC.x) + 1e-4);
        float side = clamp(dot(tang, sun) * 1.4, -1., 1.);
        float facing = mix(1. - smoothstep(.2, .8, fract(vUv.x)), smoothstep(.2, .8, fract(vUv.x)), side * .5 + .5);
        vec3 warm = vec3(1.0, .97, .90);
        c += warm * (t.g * .36 + edge * .16) * facing * (.40 + .60 * pow(s, 2.)) * uNoon;
        c = mix(c, uHaze, (1. - smoothstep(0., 52.5, vW.y)) * mix(.35, .22, uNoon));
        c = mix(c, uRim, uDusk * pow(s, 6.) * .35);
        gl_FragColor = vec4(c, a * .96);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const cloudMesh = new THREE.Mesh(cg, cloudMat);
  cloudMesh.renderOrder = -8; cloudMesh.frustumCulled = false;
  // 云层外推，避开扩大后的湖山，并保持看上去的大小
  cloudMesh.scale.setScalar(1.5);
  const drift = new THREE.Group(); drift.add(cloudMesh); group.add(drift);

  // 北侧草甸背后的高耸夏日积云，沿用同一套云的画法与光照
  const north = [];
  const nAdd = (az, r, y, w, h, v, flip) => north.push({ az, r, y, w, h, v, flip });
  const oakAz = Math.atan2(-2.5, -9.5) + Math.PI * 2;
  const towers = [[-1.25, 170], [-0.5, 230], [0.12, 170], [0.62, 230], [1.2, 180]];
  towers.forEach(([o, w], i) => nAdd(oakAz + o, 255 + (i % 2) * 12, -2, w, w * 0.52, i % 4, i % 2 === 1));
  for (let i = 0; i < 4; i++) {
    const w = 110 + rnd() * 30;
    nAdd(oakAz - 1.0 + i * 0.65, 235, -3, w, w * 0.4, (i + 2) % 4, i % 2 === 0);
  }
  const northMesh = new THREE.Mesh(cloudGeo(north), cloudMat);
  northMesh.renderOrder = -7; northMesh.frustumCulled = false;
  northMesh.scale.setScalar(1.5);
  const northDrift = new THREE.Group(); northDrift.add(northMesh); group.add(northDrift);

  // 远方雾中的小岛剪影
  const landMat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform vec3 uLand, uHaze, uLit; varying vec2 vUv;
      void main(){
        vec3 c = mix(uHaze, uLand, smoothstep(.0, .7, vUv.y) * .7);
        c = mix(c, uLit, smoothstep(.85, 1., vUv.y) * .12);
        float a = smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x);
        gl_FragColor = vec4(c, a * .9);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const lands = [];
  for (const [az, r, len, h, s] of [[0.55, 270, 150, 16, 1.3], [1.35, 290, 110, 11, 4.1], [-1.9, 280, 130, 13, 2.2]]) {
    const m = new THREE.Mesh(islandGeometry(len, h, s), landMat);
    m.position.set(Math.sin(az) * r, 0, Math.cos(az) * r);
    m.rotation.y = az;
    m.renderOrder = 1; m.frustumCulled = false;
    group.add(m); lands.push(m);
  }

  // 远海上的小白帆船
  const boat = new THREE.Group();
  const sailMat = new THREE.MeshBasicMaterial({ color: 0xfffaf0, side: THREE.DoubleSide, fog: false, transparent: true, opacity: 0.92, depthWrite: false });
  const hullMat = new THREE.MeshBasicMaterial({ color: 0x8a6a58, fog: false, transparent: true, opacity: 0.85, depthWrite: false });
  const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), hullMat);
  hull.scale.set(2.6, 0.8, 0.8); hull.position.y = 0.55; boat.add(hull);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 6.5, 5), hullMat); mast.position.y = 3.6; boat.add(mast);
  const tri = (pts) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); s.quadraticCurveTo(...pts[1], ...pts[2]); s.lineTo(...pts[3]); s.closePath(); return new THREE.ShapeGeometry(s, 8); };
  const main = new THREE.Mesh(tri([[0.1, 1.1], [1.6, 3.6], [0.1, 6.7], [2.4, 1.1]]), sailMat);
  const jib = new THREE.Mesh(tri([[-0.15, 1.0], [-1.2, 3.4], [-0.15, 6.0], [-2.3, 1.0]]), sailMat);
  boat.add(main, jib);
  boat.traverse((o) => { if (o.isMesh) { o.renderOrder = 2; o.frustumCulled = false; } });
  const boatAz = 1.02, boatR = 95;
  boat.scale.setScalar(1.15);
  group.add(boat);

  function setTime(key) {
    const p = TIME_PRESETS[key];
    const dusk = key === 'dusk';
    U.uDusk.value = dusk ? 1 : 0;
    U.uSun.value.set(...p.sun).normalize();
    U.uHaze.value.set(key === 'noon' && p.skyHorizon ? p.skyHorizon : p.horizon);
    U.uNoon.value = key === 'noon' ? 1 : 0;
    if (dusk) {
      U.uLit.value.setRGB(1.35, 0.58, 0.36); U.uShade.value.setRGB(0.3, 0.2, 0.4); U.uRim.value.setRGB(1.3, 0.7, 0.35);
      U.uLand.value.setRGB(0.3, 0.2, 0.36);
      sailMat.color.setRGB(1.1, 0.72, 0.55); hullMat.color.setRGB(0.25, 0.16, 0.2);
    } else if (key === 'noon') {
      U.uLit.value.setRGB(1.25, 1.24, 1.2); U.uShade.value.setRGB(0.55, 0.64, 0.86); U.uRim.value.setRGB(0.9, 0.9, 0.85);
      U.uLand.value.setRGB(0.3, 0.45, 0.6);
      sailMat.color.setRGB(1.2, 1.2, 1.18); hullMat.color.setRGB(0.35, 0.3, 0.3);
    } else {
      U.uLit.value.setRGB(1.4, 1.2, 0.95); U.uShade.value.setRGB(0.52, 0.56, 0.82); U.uRim.value.setRGB(1.1, 0.9, 0.6);
      U.uLand.value.setRGB(0.38, 0.46, 0.62);
      sailMat.color.setRGB(1.25, 1.15, 1.0); hullMat.color.setRGB(0.4, 0.32, 0.3);
    }
  }
  function update(t, camera) {
    if (camera) drift.position.set(camera.position.x * 0.9, 0, camera.position.z * 0.9);
    drift.rotation.y = t * 0.0015;
    if (camera) northDrift.position.set(camera.position.x * 0.9, Math.sin(t * 0.05) * 0.6, camera.position.z * 0.9);
    northDrift.rotation.y = Math.sin(t * 0.012) * 0.08;
    const az = boatAz + Math.sin(t * 0.01) * 0.05;
    boat.position.set(Math.sin(az) * boatR, 0.05 + Math.sin(t * 0.9) * 0.08, Math.cos(az) * boatR);
    boat.rotation.set(0, az + 0.5, Math.sin(t * 0.7) * 0.03);
  }
  setTime('morning');
  return { group, boat, lands, cloudMesh, northMesh, setTime, update };
}
