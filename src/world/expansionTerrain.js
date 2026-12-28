import * as THREE from 'three';
import { clamp, lerp, ss, noise2, fbm2, HILLTOP, MEADOW, GROTTO, CAVE, lagoonR, FALLS, DOCK, trailInfo, WORLD_BOUNDS } from './expansionLayout.js';
import { shoreU, SHORE_GLSL } from './shore.js';
import { paintU, PAINT_GLSL, PAINT_LIGHT } from './painterly.js';

const ell = (x, z, cx, cz, rx, rz) => Math.hypot((x - cx) / rx, (z - cz) / rz);

// 新陆地的轮廓：<1 在岛内
export function landMask(x, z) {
  const n = (fbm2(x * 0.09 + 3, z * 0.09 - 2, 3) - 0.5) * 0.22;
  const [u, v] = GROTTO.l(x, z);
  const a = ell(x, z, MEADOW.x, MEADOW.z, MEADOW.rx + 3.2, MEADOW.rz + 3.2);
  const b = ell(u, v, 0, -0.5, 13.4, 14.0);
  const c = ell(x, z, 1.0, -12.0, 11.5, 6.5);
  const d = ell(x, z, 11.0, -8.0, 3.8, 6.0);
  const e = ell(x, z, -8.0, -11.5, 5.0, 5.5);
  // 平滑并集
  const sm = (p, q, k) => { const h = clamp(0.5 + 0.5 * (q - p) / k, 0, 1); return lerp(q, p, h) - k * h * (1 - h); };
  const m = sm(sm(sm(sm(a, b, 0.25), c, 0.25), d, 0.25), e, 0.25);
  return m + n;
}

function meadowH(x, z) {
  const roll = Math.sin(x * 0.23 + z * 0.11) * 0.45 + Math.sin(z * 0.27 - x * 0.13 + 1.3) * 0.35 + (fbm2(x * 0.12, z * 0.12, 2) - 0.5) * 1.2;
  const hd = Math.hypot(x - HILLTOP.x, z - HILLTOP.z);
  const hill = 2.2 * Math.exp(-(hd * hd) / (2 * 5.0 * 5.0));
  const h2d = Math.hypot(x - 2.0, z + 24.5);
  const hill2 = 1.0 * Math.exp(-(h2d * h2d) / (2 * 3.8 * 3.8));
  const h3d = Math.hypot(x + 11, z + 15);
  const hill3 = 0.7 * Math.exp(-(h3d * h3d) / (2 * 3.2 * 3.2));
  // 山顶略平，方便观景
  const top = lerp(hill, 2.05, ss(-hd, -3.0, -1.2) * 0.6);
  return 4.55 + roll * ss(-z, 12, 18) + top + hill2 + hill3;
}

// 泻湖盆地与环绕的崖壁
export function grottoH(u, v, x, z) {
  const G = GROTTO;
  const r = lagoonR(u, v);
  const a = Math.atan2(v, u);
  // 水底
  const bed = lerp(0.2, G.water - 0.02, ss(r, 0.45, 1.0));
  // 岸边平台：洞口一侧与左侧更宽
  const near = ss(-v, -1, 5);
  const left = ss(-u, 0, 5);
  const ledge = 1.18 + 0.22 * near + 0.16 * left;
  let shoreH = lerp(G.water + 0.02, G.shore, ss(r, 1.0, 1.14));
  // 洞口通道地面
  const inCave = 1 - ss(Math.abs(u), CAVE.half, CAVE.half + 0.8);
  const caveBand = ss(v, CAVE.v0 - 3, CAVE.v0 - 1.5) * (1 - ss(v, CAVE.v1 + 1.5, CAVE.v1 + 3));
  shoreH = lerp(shoreH, CAVE.floor, inCave * caveBand);
  // 崖壁
  const wob = (fbm2(x * 0.25, z * 0.25, 3) - 0.5);
  const cr = r + wob * 0.14 + Math.sin(a * 7) * 0.03;
  const far = ss(v, -4, 5);
  const cliffTop = 5.0 + 4.8 * far + 1.8 * Math.sin(a * 2.3 + 0.7) + 0.8 * Math.sin(a * 5.1) + wob * 2.4;
  // 两级崖台
  const rise1 = ss(cr, ledge, ledge + 0.12), rise2 = ss(cr, ledge + 0.2, ledge + 0.34);
  const rise = rise1 * 0.45 + rise2 * 0.55;
  let cliff = lerp(shoreH, cliffTop, rise);
  // 瀑布处的阶梯崖
  const fu = u - FALLS.u;
  const fallM = (1 - ss(Math.abs(fu), 1.6, 3.2)) * ss(v, 3, 4.5);
  if (fallM > 0) {
    const t = v - FALLS.v;
    let s = G.water - 0.3;
    s = lerp(s, 3.2, ss(t, 0.0, 0.3));
    s = lerp(s, 5.6, ss(t, 1.3, 1.6));
    s = lerp(s, 8.6, ss(t, 2.6, 2.9));
    s = lerp(s, 10.2, ss(t, 4.0, 4.8));
    cliff = lerp(cliff, s, fallM);
  }
  let h = r < 1 ? bed : cliff;
  if (fallM > 0 && r < 1) h = lerp(h, Math.max(h, cliff), fallM * ss(v, FALLS.v - 0.2, FALLS.v + 0.2));
  // 挖出山洞通道
  const cut = inCave * (1 - ss(v, -5.5, -4.5));
  h = lerp(h, r < 1 ? h : CAVE.floor, cut);
  // 崖外坡
  const outer = ss(r, ledge + 0.5, ledge + 1.25);
  return { h, r, outer, ledge, rise };
}

export function createExpansionTerrain(orig) {
  // 原岛高度向外延展，用于无缝衔接
  const cellA = 0.25, A0 = -22, AN = 176;
  const AH = new Float32Array(AN * AN), AD = new Float32Array(AN * AN).fill(1e9);
  const q = [];
  for (let j = 0; j < AN; j++) for (let i = 0; i < AN; i++) {
    const x = A0 + i * cellA, z = A0 + j * cellA;
    const h = orig.at(x, z);
    if (h > 0.6) { const k = j * AN + i; AH[k] = h; AD[k] = 0; q.push(k); }
  }
  for (let qi = 0; qi < q.length; qi++) {
    const k = q[qi], i = k % AN, j = (k - i) / AN;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= AN || b >= AN) continue;
      const n = b * AN + a;
      if (AD[n] <= AD[k] + cellA) continue;
      AD[n] = AD[k] + cellA; AH[n] = AH[k]; q.push(n);
    }
  }
  // 平滑延展高度
  let S = AH.slice();
  for (let p = 0; p < 6; p++) {
    const T = S.slice();
    for (let j = 1; j < AN - 1; j++) for (let i = 1; i < AN - 1; i++) {
      const k = j * AN + i; if (AD[k] === 0) continue;
      T[k] = (S[k] + S[k - 1] + S[k + 1] + S[k - AN] + S[k + AN]) / 5;
    }
    S = T;
  }
  const apron = (x, z) => {
    const fi = (x - A0) / cellA, fj = (z - A0) / cellA;
    if (fi < 0 || fj < 0 || fi >= AN - 1 || fj >= AN - 1) return [0, 99];
    const i = Math.floor(fi), j = Math.floor(fj), u = fi - i, v = fj - j, k = j * AN + i;
    const bl = (F) => lerp(lerp(F[k], F[k + 1], u), lerp(F[k + AN], F[k + AN + 1], u), v);
    return [bl(S), bl(AD)];
  };

  const ti = {};
  function height(x, z) {
    const m = landMask(x, z);
    const o = orig.at(x, z);
    // 南侧原有海岸完全不动
    const south = ss(-z, 1.0, 4.5);
    if (m > 1.25 || south <= 0) return -3;
    const [u, v] = GROTTO.l(x, z);
    let h = meadowH(x, z);
    // 东侧向海岸缓降
    const eastLow = ss(x, 2, 9.5) * ss(z, -21, -11);
    h = lerp(h, 1.3 + (fbm2(x * 0.2, z * 0.2, 2) - 0.5) * 0.4, eastLow);
    // 西侧缓坡
    h = lerp(h, 2.4, ss(-x, 6, 12) * ss(z, -15, -9) * 0.8);

    const g = grottoH(u, v, x, z);
    const gk = 1 - g.outer;
    // 泻湖区域
    h = lerp(h, g.h, gk);

    // 海岸
    const coast = ss(m, 0.72, 1.02);
    const beachy = ss(noise2(x * 0.08 + 9, z * 0.08), 0.45, 0.65);
    const edge = lerp(h, -0.6, Math.pow(coast, lerp(0.8, 1.6, beachy)));
    h = gk > 0.5 ? Math.max(edge, lerp(edge, g.h, ss(gk, 0.5, 1))) : edge;
    if (g.outer > 0 && g.outer < 1) h = Math.min(h, lerp(g.h, edge, ss(g.outer, 0, 1)) + 0.01);
    if (m > 1.02) h = lerp(h, -2.5, ss(m, 1.02, 1.2));

    // 与原岛衔接
    const [ah, ad] = apron(x, z);
    if (ad < 6) {
      const k = 1 - ss(ad, 0, 5.5);
      const target = ah - 0.02;
      h = lerp(h, Math.max(Math.min(h, target + ad * 0.3), target - ad * 0.35), k * 0.85);
    }

    // 小路
    trailInfo(x, z, ti);
    const tk = 1 - ss(ti.d, ti.w, ti.w + 2.6);
    if (tk > 0 && !(gk > 0.5 && g.r < 1.02)) h = lerp(h, ti.y, tk);

    // 栈道根部
    const d0 = DOCK.rects[0];
    const dd = Math.hypot(Math.max(0, d0.u0 - u, u - (d0.u0 + 0.8)), Math.max(0, d0.v0 - v, v - d0.v1));
    if (dd < 2.2) h = lerp(h, DOCK.y - 0.03, 1 - ss(dd, 0.3, 2.2));

    // 原岛内部保持原样，只在灯塔北缘与东岸北端接上
    const core = coreMask(x, z);
    if (o > 0.15 && core > 0) h = lerp(h, Math.min(h, o - 0.25), core);
    h = lerp(-3, h, south);
    return h;
  }

  const cell = 0.2;
  const x0 = WORLD_BOUNDS.x0 - 2, z0 = WORLD_BOUNDS.z0 - 2;
  const nx = Math.round((WORLD_BOUNDS.x1 + 2 - x0) / cell) + 1, nz = Math.round((3 - z0) / cell) + 1;
  const data = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) data[j * nx + i] = height(x0 + i * cell, z0 + j * cell);

  const at = (x, z) => {
    const fx = (x - x0) / cell, fz = (z - z0) / cell;
    const ix = Math.floor(fx), iz = Math.floor(fz);
    if (ix < 0 || iz < 0 || ix >= nx - 1 || iz >= nz - 1) return -3;
    const k = iz * nx + ix, u = fx - ix, v = fz - iz;
    // 与网格三角剖分一致
    const a = data[k], b = data[k + 1], c = data[k + nx], d = data[k + nx + 1];
    return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  };
  return { at, data, nx, nz, x0, z0, cell, apron };
}

// 1 = 完全保留原岛
export function coreMask(x, z) {
  // 灯塔北缘的接口
  const gate = (1 - ss(Math.abs(x - 0.3), 1.6, 3.2)) * ss(-z, 10.0, 10.8);
  return 1 - gate;
}

export function buildExpansionMesh(E, orig, colorAt) {
  const { data, nx, nz, x0, z0, cell } = E;
  const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), att = new Float32Array(nx * nz * 4);
  const c = new THREE.Color(), tmp = new THREE.Color(), oc = [0, 0, 0], ti = {};
  const grassA = new THREE.Color(0x5f8234), grassB = new THREE.Color(0x7f9a40), rock = new THREE.Color(0x8e7c68), sand = new THREE.Color(0xd8b88a), dirt = new THREE.Color(0xa89068), bedC = new THREE.Color(0xc8b890);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, x = x0 + i * cell, z = z0 + j * cell, y = data[k];
    pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z;
    const hx = data[k + (i < nx - 1 ? 1 : 0)] - data[k - (i > 0 ? 1 : 0)], hz = data[k + (j < nz - 1 ? nx : 0)] - data[k - (j > 0 ? nx : 0)];
    const slope = Math.hypot(hx, hz) / (2 * cell);
    const n = fbm2(x * 0.15, z * 0.15, 3);
    c.copy(grassA).lerp(grassB, ss(n, 0.35, 0.7));
    const [u, v] = GROTTO.l(x, z);
    const r = lagoonR(u, v);
    const inG = 1 - ss(r, 1.9, 2.4);
    const inner = 1 - ss(r, 1.55, 1.85);
    let rockK = ss(slope + (n - 0.5) * 0.3, lerp(0.85, 0.55, inner), lerp(1.4, 0.95, inner));
    rockK = Math.max(rockK, inner * ss(r, 1.05, 1.25) * (0.35 + 0.4 * ss(noise2(x * 0.8, z * 0.8), 0.4, 0.7)));
    const sandK = (1 - ss(y, 0.35, 0.9)) * (1 - inG);
    trailInfo(x, z, ti);
    const dirtK = (1 - ss(ti.d + (noise2(x * 1.3, z * 1.3) - 0.5) * 0.5, ti.w * 0.3, ti.w * 0.85)) * 0.7;
    c.lerp(dirt, dirtK);
    c.lerp(rock, rockK);
    c.lerp(sand, sandK);
    if (inG > 0 && r < 1.12) c.lerp(bedC, (1 - ss(r, 1.0, 1.12)) * 0.8);
    const caveK = (1 - ss(Math.abs(u), CAVE.half, CAVE.half + 1)) * ss(v, CAVE.v0 - 2, CAVE.v0) * (1 - ss(v, CAVE.v1 + 0.5, CAVE.v1 + 2));
    let dirtOut = dirtK;
    if (caveK > 0) { c.lerp(tmp.copy(rock).lerp(sand, 0.5), caveK * 0.9); rockK *= 1 - caveK; dirtOut = Math.max(dirtK, caveK); }
    // 接缝处贴近原岛颜色
    const [, ad] = E.apron(x, z);
    if (ad < 3.5 && colorAt) {
      const sx = clamp(x * 0.85, -12, 12), sz = clamp(z * 0.85, -12, 12);
      colorAt(sx, sz, oc);
      if (oc[0] + oc[1] + oc[2] > 30) {
        tmp.setRGB(oc[0] / 255, oc[1] / 255, oc[2] / 255, THREE.SRGBColorSpace);
        c.lerp(tmp, (1 - ss(ad, 0, 3.5)) * 0.75);
      }
    }
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
    att[k * 4] = rockK; att[k * 4 + 1] = sandK; att[k * 4 + 2] = dirtOut; att[k * 4 + 3] = inG;
  }
  const idx = [];
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c2 = a + nx, d = c2 + 1;
    const top = Math.max(data[a], data[b], data[c2], data[d]);
    if (top < -1.2) continue;
    // 完全埋在原岛下面的面片不画
    const x = x0 + i * cell, z = z0 + j * cell;
    if (Math.abs(x) < 13 && z > -13) {
      if (data[a] < orig.at(x, z) - 0.1 && data[b] < orig.at(x + cell, z) - 0.1 && data[c2] < orig.at(x, z + cell) - 0.1 && data[d] < orig.at(x + cell, z + cell) - 0.1) continue;
    }
    idx.push(a, c2, b, b, c2, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aT', new THREE.BufferAttribute(att, 4));
  g.setIndex(idx);
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, terrainMaterial());
  mesh.name = 'expansionTerrain';
  mesh.receiveShadow = true; mesh.castShadow = true;
  return mesh;
}

export function terrainMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shoreU, paintU, { uLagY: { value: GROTTO.water }, uLagC: { value: new THREE.Vector2(GROTTO.cx, GROTTO.cz) }, uLagR: { value: new THREE.Vector2(GROTTO.rx, GROTTO.rz) }, uLagF: { value: new THREE.Vector2(GROTTO.fx, GROTTO.fz) } });
    sh.vertexShader = 'attribute vec4 aT; varying vec4 vT; varying vec3 vTW; varying vec3 vTN;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vT = aT; vTW = (modelMatrix * vec4(transformed, 1.)).xyz; vTN = normalize(mat3(modelMatrix) * objectNormal);`);
    sh.fragmentShader = 'uniform float uLagY; uniform vec2 uLagC; uniform vec2 uLagR; uniform vec2 uLagF; varying vec4 vT; varying vec3 vTW; varying vec3 vTN;\n' + SHORE_GLSL + PAINT_GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        vec2 sp = vTW.xz;
        vec3 N0 = normalize(vTN);
        float sDist = length(cameraPosition - vTW);
        float sNear = 1. - smoothstep(5., 26., sDist);
        float dapple = sNoise(sp * 1.1 + 2.) * .6 + sNoise(sp * 3.7) * .4;
        vec3 c = diffuseColor.rgb;
        float grassM = (1. - vT.x) * (1. - vT.y) * (1. - vT.z);
        vec3 gC = paintGrade(c, vec3(.24, .38, .09), .22, .045, 1.05) * (.84 + .32 * dapple);
        float blades = sNoise(vec2(sp.x * 70., sp.y * 30.)) * .5 + sNoise(vec2(sp.x * 30., sp.y * 70.) + 4.) * .5;
        gC *= 1. + (blades - .5) * .22 * sNear;
        gC = mix(gC, gC * vec3(1.12, 1.08, .78), smoothstep(.55, .8, dapple) * .5);
        gC = mix(gC, gC * vec3(.8, .95, .85), smoothstep(.45, .2, dapple) * .5);
        // 岩层纹理
        vec3 rp = vTW;
        float strata = pNoise(vec3(rp.x * .8, rp.y * 3.2, rp.z * .8)) * .6 + pNoise(rp * 2.4) * .4;
        vec3 rC = paintGrade(c, vec3(.62, .52, .4), .18, .05, 1.) * (.8 + .4 * strata);
        float mossN = sNoise(sp * 1.6 + vTW.y * .8) * .65 + sNoise(sp * 5.) * .35;
        float moss = smoothstep(.35 - vT.w * .3, .8, N0.y) * smoothstep(.4 - vT.w * .12, .65, mossN) * smoothstep(.5, 1., vTW.y);
        rC = mix(rC, vec3(.17, .3, .08) * (.85 + .3 * mossN), moss * (.5 + .4 * vT.w));
        float outerG = smoothstep(1.7, 2.1, length(vec2(dot(sp - uLagC, uLagR) / 6.2, (dot(sp - uLagC, uLagF) - .4) / 5.9)));
        float ivy = pNoise(vec3(vTW.x * .9, vTW.y * .45, vTW.z * .9)) * .65 + pNoise(vTW * 3.1) * .35;
        rC = mix(rC, vec3(.18, .32, .08) * (.8 + .4 * mossN), outerG * smoothstep(.42, .62, ivy + N0.y * .25) * smoothstep(.4, 1.2, vTW.y) * .85);
        float drip = smoothstep(.55, .75, pNoise(vec3(vTW.x * 1.6, vTW.y * .25, vTW.z * 1.6)));
        rC = mix(rC, vec3(.16, .28, .09), drip * vT.w * .45);
        vec3 sC = c * (.86 + .26 * dapple) * (1. + (sHash(floor(sp * 200.)) - .5) * .06 * sNear);
        sC *= .9 + .2 * sNoise(sp * 6. + 3.) * sNear + .1 * (1. - sNear);
        vec3 outC = mix(gC, sC, clamp(vT.y + vT.z, 0., 1.));
        outC = mix(outC, rC, vT.x * (1. - vT.y));
        float sd = shoreAt(sp).x;
        float wet = (1. - smoothstep(.08, .28, vTW.y)) * (1. - smoothstep(1., 2.5, -sd));
        outC *= mix(vec3(1.), vec3(.7, .62, .55), wet * .8);
        diffuseColor.rgb = outC;
      `)
      .replace('#include <opaque_fragment>', `
        {
          float under = smoothstep(uLagY, uLagY - .1, vTW.y) * vT.w;
          if (under > 0. && sDist < 30.) {
            float ca = caustic(sp, uShoreT);
            outgoingLight += uShoreSunC * ca * .35 * under * (1. - uShoreDusk * .7);
          }
        }
        ${PAINT_LIGHT}
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'exp-terrain-v11';
  return m;
}
