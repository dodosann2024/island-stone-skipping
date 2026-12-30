import * as THREE from 'three';
import { Geo, M4, rockGeo, cragGeo, slabGeo, rockColor, leafMaterial, solidMaterial, instanced, palette, puff, softTexture, caveU, lakeAOTex, lakeAOData, LAKE_AO_N, LAKE_LIN, lakeFarTex, lakeFarData, LAKE_FAR_N, LAKE_FAR_S, LAKE_AO_GLSL } from './natureKit.js';
import { fernGeo, frond } from './trees.js';
import { cliffRockGeo, shoreRockGeo, pebbleGeo, reedClumpGeo, cattailGeo, irisGeo, broadLeafGeo, sedgeGeo, lilyPadGeo, lotusGeo, lotusBudGeo } from './lakeKit.js';
import { Heightfield } from './heightfield.js';
import { chunkGeo } from './lakeMass.js';
import { canopyTreeGeo, canopyBushGeo, meadowBushGeo, dabTexture, farTreeGeo } from './lakeCanopy.js';
import { cliffWall } from './lakeCliff.js';
import { createLagoonLife } from './lagoonLife.js';
import { rippleU, RIPPLE_GLSL } from './ripples.js';
import { FALL_TIERS, cliffScale, rimCliff, rimBeach } from './expansionTerrain.js';
import { rng, fbm2, noise2, ss, clamp, lerp, GROTTO as G, CAVE, lagoonR, lakeD, lakePt, lakeA, lakeN, shoreOpen, LAKE, FALLS, DOCK, onDock, trailInfo, laneD, LANE, TARGET, WORLD_BOUNDS, ISLET, isletD, promD, coveD, shoreD } from './expansionLayout.js';
import { shoreU, SHORE_GLSL } from './shore.js';
import { TIME_PRESETS } from './ocean.js';
import { Craft } from './craft.js';
import { woodify } from './woodMat.js';
import { matte, matteShader, paintU, PAINT_LIGHT, GOUACHE_GLSL } from './painterly.js';
import { makeButterfly, fishGeometry } from './creatures.js';

const C = (h) => new THREE.Color(h);
const Y = new THREE.Vector3(0, 1, 0);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// 局部组：+z 朝洞内，+x 朝左，因此组内坐标为 (-u, y, v)
function local(obj) { obj.position.set(G.cx, 0, G.cz); obj.rotation.y = G.yaw; return obj; }

export function createGrotto(ctx) {
  const { group, terrain, colliders, wind } = ctx;
  const R = rng(777);
  const out = new THREE.Group(); out.name = 'grotto'; group.add(out);
  const frame = local(new THREE.Group()); out.add(frame);
  frame.updateMatrixWorld(true);
  const hAt = (u, v) => { const [x, z] = G.w(u, v); return terrain.at(x, z); };
  caveU.uCaveC.value.set(G.cx, G.cz); caveU.uCaveR.value.set(G.rx, G.rz); caveU.uCaveF.value.set(G.fx, G.fz);
  const U = {
    uTime: wind, uDusk: { value: 0 }, uSun: { value: new THREE.Vector3() }, uSunC: { value: new THREE.Color() },
    uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() },
  };

  // ---------- 山洞拱门 ----------
  const cave = new Geo();
  const rockBase = C(0xb8a088), rockDark = C(0x806e66), mossC = C(0x5a7c36);
  const NV = 56, NA = 64;
  const archPt = (v, a, off) => {
    // a: 0..1 从左墙脚到右墙脚
    const th = a * Math.PI;
    const n = (fbm2(v * 0.45 + 3, a * 3.2, 2) - 0.5) * 1.3 + (noise2(v * 1.1, a * 6) - 0.5) * 0.25 + Math.sin(a * 28 + v * 0.7) * 0.06;
    const flare = 0.35 * ss(Math.abs(v - (CAVE.v0 + CAVE.v1) / 2), 1.2, 2.4);
    const hw = CAVE.half + flare + n * 0.5 + off;
    const hh = CAVE.height + flare * 0.6 + n * 0.6 + off;
    const sx = Math.cos(th), sy = Math.sin(th);
    const u = -Math.sign(sx) * Math.pow(Math.abs(sx), 0.8) * hw;
    const y = CAVE.floor - 0.4 + Math.pow(Math.max(sy, 0), 0.75) * (hh + 0.4);
    return [u, y];
  };
  const cc = new THREE.Color();
  const shell = (off, flip, thick) => {
    const base = cave.p.length / 3;
    for (let j = 0; j <= NV; j++) {
      const v = lerp(CAVE.v0 - thick, CAVE.v1 + thick, j / NV);
      for (let i = 0; i <= NA; i++) {
        const a = i / NA;
        const [u, y] = archPt(v, a, off);
        const [u2, y2] = archPt(v, Math.min(1, a + 0.01), off), [u3, y3] = archPt(v + 0.05, a, off);
        const t1 = new THREE.Vector3(-(u2 - u), y2 - y, 0), t2 = new THREE.Vector3(-(u3 - u), y3 - y, 0.05);
        const n = t1.cross(t2).normalize();
        // 内壁法线朝向通道中心
        const toC = new THREE.Vector3(u, CAVE.floor + 1.2 - y, 0);
        if (n.dot(toC) < 0) n.negate();
        if (flip) n.negate();
        const k = fbm2(v * 0.8 + u, y * 0.8, 2);
        cc.copy(rockDark).lerp(rockBase, 0.35 + k * 0.75);
        if (!flip) cc.lerp(mossC, ss(fbm2(v * 0.9 + 7, a * 5, 2), 0.6, 0.75) * 0.25);
        if (flip) cc.lerp(mossC, ss(n.y + (k - 0.5), 0.4, 0.9) * 0.7);
        cave.v(-u, y, v, n.x, n.y, n.z, cc);
        if (i < NA && j < NV) {
          const q = base + j * (NA + 1) + i, q2 = q + NA + 1;
          cave.i.push(q, q2, q + 1, q + 1, q2, q2 + 1);
        }
      }
    }
    return base;
  };
  const inner = shell(0, false, 0);
  const outer = shell(1.6, true, 0.5);
  // 两端封口
  for (const j of [0, NV]) for (let i = 0; i < NA; i++) {
    const a = inner + j * (NA + 1) + i, b = outer + j * (NA + 1) + i;
    cave.i.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const caveGeo = cave.build();
  caveGeo.computeVertexNormals();
  // 重新定向法线：内壁朝内，外壁朝外
  {
    const P = caveGeo.attributes.position, N = caveGeo.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i);
      const dx = -x, dy = CAVE.floor + 1.2 - y;
      const d = N.getX(i) * dx + N.getY(i) * dy;
      const want = i < outer ? 1 : -1;
      if (d * want < 0) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i));
    }
  }
  const caveMat = solidMaterial('cave', { strata: 1.1, rock: 0.45, cave: 1, lake: 1 });
  caveMat.side = THREE.DoubleSide;
  const caveMesh = new THREE.Mesh(caveGeo, caveMat);
  caveMesh.castShadow = caveMesh.receiveShadow = true;
  frame.add(caveMesh);

  // 洞口周围堆叠的岩石，让拱门融入崖壁
  const rocks = new Geo();
  const rg = [1, 2, 3, 4, 5, 6, 7].map((s) => cragGeo(s));
  const small = [rockGeo(6, 2), rockGeo(7, 2)];
  const rc = rockColor(0x9a8a7a, 0.45);
  const rock = (u, y, v, sx, sy, sz, ry = R() * 6.28) => sx < 0.3 ? rocks.add(small[Math.floor(R() * 2)], M4(-u, y, v, sx * 1.25, sy * 1.25, sz * 1.25, ry), rc) : rocks.add(rg[Math.floor(R() * rg.length)], M4(-u, y, v, sx * 1.15, sy * 1.1, sz * 1.15, ry), rc);
  for (const sg of [-1, 1]) {
    // 仅在洞内与临湖侧保留支撑岩，草甸入口侧改为整体层理岩体，不再堆砌方块
    for (let v = CAVE.v0 + 1.1; v <= CAVE.v1 + 0.6; v += 1.1) {
      rock(sg * (CAVE.half + 1.7), CAVE.floor + 0.6 + R() * 0.8, v, 1.3, 1.6 + R() * 0.8, 1.2);
      rock(sg * (CAVE.half + 1.3), CAVE.floor + 2.8 + R() * 0.5, v + 0.4, 1.0, 1.1, 1.0);
    }
    for (let v = CAVE.v0; v <= CAVE.v1; v += 0.9) {
      const [x, z] = G.w(sg * (CAVE.half + 0.55), v);
      colliders.push({ type: 'circle', x, z, r: 0.75, tag: 'caveWall' });
    }
    // 洞内墙脚的岩块
    for (let v = CAVE.v0 + 0.6; v < CAVE.v1; v += 1.3 + R() * 0.6) {
      rock(sg * (CAVE.half + 0.35), CAVE.floor + 0.3 + R() * 0.4, v, 0.55, 0.7 + R() * 0.5, 0.7);
    }
  }
  for (let v = CAVE.v0 + 1.2; v <= CAVE.v1; v += 1.2) rock((R() - 0.5) * 2, CAVE.floor + CAVE.height + 1.5, v, 2.2, 0.9, 1.3);
  // 洞内壁嵌出的岩块（仅洞内中后段）
  for (let i = 0; i < 14; i++) {
    const v = lerp(CAVE.v0 + 1.0, CAVE.v1, R()), a = R() < 0.5 ? 0.05 + R() * 0.2 : 0.75 + R() * 0.2;
    const [u, y] = archPt(v, a, 0.7);
    const s = 0.7 + R() * 0.4;
    rock(u, y, v, s, s * 0.9, s * 1.1);
  }
  // 仅在临湖侧拱沿保留岩块
  for (let i = 0; i <= 10; i++) {
    const a = i / 10;
    const [u, y] = archPt(CAVE.v1, a, 0.75);
    rock(u, y, CAVE.v1 + 0.1, 0.7 + R() * 0.3, 0.6 + R() * 0.3, 0.7);
  }

  // ---------- 洞口外侧连续有机岩体（平滑一体雕刻 + 非对称天然洞口 + 垂落灌木，零硬边零堆块） ----------
  {
    const NU = 76, NS = 34;
    const oP = [], oI = [];
    const lipBase = CAVE.v0;
    for (let j = 0; j <= NS; j++) {
      const s = j / NS;
      for (let i = 0; i <= NU; i++) {
        const t = i / NU; // 0 = 右脚, 0.5 = 洞顶, 1 = 左脚（严格 0..PI，绝不横穿洞底）
        const ang = lerp(0, Math.PI, t);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const [iu, iy] = archPt(lipBase, t, 0.02);
        // 强烈但自然的非对称洞口雕刻：左侧厚重低垂岩眉向洞内微微探入，右侧岩肩较高斜削
        const leftLobe = Math.exp(-Math.pow((t - 0.72) / 0.18, 2));
        const rightLobe = Math.exp(-Math.pow((t - 0.24) / 0.18, 2));
        const asymY = (-0.52 * leftLobe + 0.36 * rightLobe) * ss(s, 0.02, 0.28) * (1 - ss(s, 0.75, 1.0));
        const asymU = (0.38 * leftLobe - 0.22 * rightLobe) * ss(s, 0.02, 0.28) * (1 - ss(s, 0.75, 1.0));
        const sideW = ca < 0 ? 7.6 : 7.8;
        const topH = 2.8 + 0.85 * Math.sin(t * Math.PI) + 0.45 * leftLobe;
        const radial = Math.pow(s, 0.84);
        let u = iu + asymU - ca * sideW * radial;
        let y = iy + asymY + Math.max(sa, 0) * topH * radial;
        // 沿通道方向从 lipBase 向前自然隆起厚重岩体，再平滑收进山坡（绝不向洞内突出斜杠）
        const brow = Math.sin(Math.min(1, s * 1.28) * Math.PI) * (1.25 + 0.75 * sa + 0.55 * leftLobe);
        const wingBack = Math.abs(ca) * 2.6 * s * s;
        let v = lipBase - brow - wingBack;
        // 平滑连续的天然岩壁起伏与圆润巨岩凸包（无硬折面）
        const phase = y * 1.05 + fbm2(u * 0.20, v * 0.20, 2) * 1.5;
        const strataWave = Math.sin(phase * 3.14159) * 0.22 + Math.sin(phase * 6.283) * 0.07;
        const swell = (fbm2(u * 0.22 + 4.1, y * 0.25 + v * 0.16, 3) - 0.5) * 1.55;
        const buttress = Math.sin(u * 0.85 + fbm2(u * 0.3, y * 0.3, 2) * 2.2) * 0.28;
        const relief = (swell + strataWave + buttress) * ss(s, 0.04, 0.24) * (1 - ss(s, 0.80, 1.0));
        v -= relief * 0.72;
        u += -ca * relief * 0.38;
        y += sa * relief * 0.24;
        const gY = hAt(u, v);
        const skirt = ss(s, 0.70, 1.0);
        // 底部两脚（t 靠近 0 或 1）顺滑埋入地面，绝不横切通道底面
        const footDrop = 1 - ss(sa, 0.04, 0.32);
        if (footDrop > 0.01) {
          y = lerp(y, gY - 0.52, Math.max(skirt, footDrop * ss(s, 0.18, 0.65)));
        } else {
          y = lerp(y, Math.max(gY - 0.28, CAVE.floor + CAVE.height + 0.75), skirt * 0.88);
        }
        if (s < 0.08) { u = iu; y = iy; v = lipBase; }
        oP.push(-u, y, v);
        if (i < NU && j < NS) {
          const p0 = j * (NU + 1) + i, p1 = p0 + NU + 1;
          oI.push(p0, p0 + 1, p1, p0 + 1, p1 + 1, p1);
        }
      }
    }
    const og = new THREE.BufferGeometry();
    og.setAttribute('position', new THREE.Float32BufferAttribute(oP, 3));
    og.setIndex(oI);
    og.computeVertexNormals();
    const oN = og.attributes.normal;
    let nzSum = 0;
    for (let k = 0; k < oN.count; k += 5) nzSum += oN.getZ(k);
    if (nzSum > 0) {
      for (let k = 0; k < oI.length; k += 3) { const tmp = oI[k + 1]; oI[k + 1] = oI[k + 2]; oI[k + 2] = tmp; }
      og.setIndex(oI); og.computeVertexNormals();
    }
    const oNN = og.attributes.normal;
    const oBase = rocks.p.length / 3;
    const oc = new THREE.Color(), warmR = C(0xb89f82), coolR = C(0x82786e), mossR = C(0x446a2c), dampR = C(0x524a42);
    for (let k = 0; k < oP.length / 3; k++) {
      const px = oP[k * 3], py = oP[k * 3 + 1], pz = oP[k * 3 + 2];
      const nx = oNN.getX(k), ny = oNN.getY(k), nz = oNN.getZ(k);
      const strata = fbm2(px * 0.42 + 2, py * 1.1, 2);
      const blotch = fbm2(px * 0.25 - 3, pz * 0.25 + py * 0.2, 2);
      oc.copy(coolR).lerp(warmR, clamp(0.30 + strata * 0.52 + blotch * 0.24, 0, 1));
      const mossK = ss(ny + (blotch - 0.5) * 0.35, 0.36, 0.74) * ss(py, CAVE.floor + 0.4, CAVE.floor + 2.0);
      oc.lerp(mossR, mossK * 0.85);
      const groundAO = 1 - ss(py - hAt(-px, pz), -0.05, 0.85);
      const lipAO = 1 - ss(lipBase - pz, -0.2, 0.95);
      oc.lerp(dampR, clamp(groundAO * 0.38 + lipAO * 0.35, 0, 0.62));
      rocks.v(px, py, pz, nx, ny, nz, oc);
    }
    for (const idx of oI) rocks.i.push(oBase + idx);
  }

  // 洞口两侧脚下圆润苔石（平滑 rockGeo 半埋入草坡，绝不使用多边形块状巨石）
  const footSoft = [rockGeo(11, 2), rockGeo(23, 2), rockGeo(37, 2)];
  const footRock = (u, y, v, sx, sy, sz) => rocks.add(
    footSoft[Math.floor(R() * footSoft.length)],
    M4(-u, y, v, sx, sy, sz, R() * 6.28, (R() - 0.5) * 0.2, (R() - 0.5) * 0.2),
    rockColor(0x9a8c7a, 0.42)
  );
  for (const [eu, ev, sx, sy, sz] of [
    [-3.7, CAVE.v0 - 2.0, 1.35, 0.78, 1.15],
    [-5.2, CAVE.v0 - 3.4, 1.45, 0.76, 1.25],
    [-6.8, CAVE.v0 - 4.2, 1.55, 0.80, 1.30],
    [3.8, CAVE.v0 - 1.9, 1.30, 0.74, 1.10],
    [5.1, CAVE.v0 - 3.3, 1.40, 0.75, 1.20],
    [6.6, CAVE.v0 - 4.0, 1.45, 0.78, 1.25],
  ]) {
    footRock(eu, hAt(eu, ev) - 0.24, ev, sx, sy, sz);
  }

  // 洞口岩眉与两侧不规则垂落的深绿灌木丛（自然打破洞口上方边缘）
  {
    const browBushes = [
      [-3.1, CAVE.floor + 4.15, CAVE.v0 - 1.55, 1.45, 0.92, 1.25, 0.78, 0.88, 0.78],
      [-2.2, CAVE.floor + 3.85, CAVE.v0 - 1.75, 1.15, 0.72, 1.05, 0.74, 0.86, 0.76],
      [1.4, CAVE.floor + 4.25, CAVE.v0 - 1.55, 1.20, 0.74, 1.05, 0.80, 0.90, 0.78],
      [-1.5, CAVE.floor + 4.65, CAVE.v0 - 1.65, 1.65, 0.86, 1.30, 0.86, 0.94, 0.82],
      [0.4, CAVE.floor + 4.85, CAVE.v0 - 1.45, 1.55, 0.82, 1.25, 0.74, 0.86, 0.76],
      [2.4, CAVE.floor + 4.45, CAVE.v0 - 1.35, 1.35, 0.88, 1.15, 0.82, 0.92, 0.80],
      [-4.2, CAVE.floor + 2.65, CAVE.v0 - 2.15, 1.40, 0.92, 1.25, 0.76, 0.86, 0.76],
      [4.1, CAVE.floor + 2.55, CAVE.v0 - 2.05, 1.35, 0.88, 1.20, 0.80, 0.90, 0.78],
      [-4.8, CAVE.floor + 0.95, CAVE.v0 - 3.15, 1.25, 0.85, 1.15, 0.84, 0.92, 0.80],
      [4.7, CAVE.floor + 0.88, CAVE.v0 - 3.05, 1.20, 0.82, 1.10, 0.78, 0.88, 0.76],
    ];
    const bMat = leafMaterial(wind, { amp: 0.035, key: 'caveBrowBush', cards: true, lake: 3, map: dabTexture() });
    const qB = new THREE.Quaternion(), pB = new THREE.Vector3(), sB = new THREE.Vector3(), cB = new THREE.Color();
    frame.add(instanced(meadowBushGeo(2, 607), bMat, browBushes, ([u, y, v, sx, sy, sz, cr, cg, cb], i, m, im) => {
      qB.setFromAxisAngle(Y, i * 1.37 + 0.4);
      m.compose(pB.set(-u, y, v), qB, sB.set(sx, sy, sz));
      im.setColorAt(i, cB.setRGB(cr, cg, cb));
    }, { cast: true }));
  }

  // 洞口地面：用不规则泥土石面盖住斜向接缝
  {
    const floorG = new Geo();
    const NU = 28, NV = 22;
    const vA = CAVE.v0 - 6.2, vB = CAVE.v0 + 3.2;
    const idx = [];
    const fc = new THREE.Color(), dirt = C(0xb59a74), dirtD = C(0x8d7658), stone = C(0xa89880);
    for (let j = 0; j <= NV; j++) {
      const tv = j / NV;
      const v = lerp(vA, vB, tv);
      for (let i = 0; i <= NU; i++) {
        const tu = i / NU;
        const edge = Math.sin(tu * Math.PI) * Math.sin(tv * Math.PI);
        const u = lerp(-4.6, 4.6, tu) + (fbm2(tu * 4.2, tv * 3.1, 2) - 0.5) * 0.55 * (1 - edge);
        const y = hAt(u, v) + 0.012 + edge * 0.028;
        const n = fbm2(u * 1.3, v * 1.3, 2);
        fc.copy(C(0x7f8a52)).lerp(C(0x9aa066), 0.35 + n * 0.4);
        if (n > 0.68) fc.lerp(stone, 0.45);
        floorG.v(-u, y, v, 0, 1, 0, fc);
      }
    }
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
      const p0 = j * (NU + 1) + i, p1 = p0 + NU + 1;
      floorG.i.push(p0, p1, p0 + 1, p0 + 1, p1, p1 + 1);
    }
    const fm = new THREE.Mesh(floorG.build(), solidMaterial('caveFloorPatch', { strata: 0.35, rock: 0.15 }));
    fm.receiveShadow = true;
    frame.add(fm);
  }

  // 洞顶外缘：小块错落断裂岩，打破平整岩壁
  {
    const crown = [rockGeo(41, 1), rockGeo(53, 1), rockGeo(67, 1)];
    const crownRocks = [
      [-2.2, CAVE.floor + 5.05, CAVE.v0 - 1.7, 0.72, 0.38, 0.58],
      [-0.4, CAVE.floor + 5.35, CAVE.v0 - 2.0, 0.85, 0.42, 0.64],
      [1.5, CAVE.floor + 5.15, CAVE.v0 - 1.8, 0.7, 0.36, 0.55],
      [3.1, CAVE.floor + 4.7, CAVE.v0 - 1.6, 0.62, 0.32, 0.5],
      [-3.6, CAVE.floor + 4.45, CAVE.v0 - 1.9, 0.66, 0.34, 0.52],
    ];
    crownRocks.forEach(([u, y, v, sx, sy, sz], i) => {
      rocks.add(crown[i % crown.length], M4(-u, y, v, sx, sy, sz, i * 0.9, 0.1 * (i % 2 ? 1 : -1), 0.08), rockColor(0x9c8a72, 0.45));
    });
  }

  // ---------- 崖壁岩石与瀑布阶梯 ----------
  const nearCave = (u, v, pad = 0) => Math.abs(u) < CAVE.half + 1.6 + pad && v < CAVE.v1 + 4;
  const nearFalls = (u, v, w = 3.6) => { const [fu, fv] = FALLS.q(u, v); return Math.abs(fu) < w && fv > -3 && fv < 14; };
  const dockNear = (u, v, pad) => { const [x, z] = G.w(u, v); return onDock(x, z, pad); };
  // 近岸细节区：玩家活动的小湾
  const homeA = lakeA(-2, -14);
  const nearA = (r, spread = 0.32) => homeA + (r - 0.5) * 2 * spread;
  const isHome = (u, v, R0 = 34) => Math.hypot(u + 2, v + 12) < R0;
  // 角度换算：旧湖的弧长比例
  const AS = 0.14;
  const laneClear = (u, v, r = 0) => laneD(u, v) > 7 + r;
  // 沿崖脚找位置
  const cliffFoot = (a, lift = 0.8) => {
    for (let d = 0.2; d < 16; d += 0.15) { const [u, v] = lakePt(a, d); if (hAt(u, v) > G.shore + lift) return d; }
    return -1;
  };
  // 相互叠压、融成一片的断裂岩块
  const CR = rng(515);
  const chg = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => chunkGeo(s));
  const chc = [0xa49480, 0xb0a088, 0x9c9082, 0xa89880, 0xb4a48c].map((h) => rockColor(h, 0.5));
  const chunk = (u, y, v, sx, sy, sz, ry, tilt = 0.2) => rocks.add(chg[Math.floor(CR() * chg.length)], M4(-u, y, v, sx, sy, sz, ry, (CR() - 0.5) * tilt, (CR() - 0.5) * tilt), chc[Math.floor(CR() * chc.length)]);
  const faceD = (a, y, d0) => { for (let d = d0 - 0.5; d < d0 + 7; d += 0.1) { const [u, v] = lakePt(a, d); if (hAt(u, v) >= y) return d; } return -1; };
  const ledges = [];
  cliffWall(rocks, hAt, cliffFoot, ledges);
  // 崖脚零星的落石
  for (let a = -Math.PI; a < Math.PI;) {
    const [pu, pv] = lakePt(a, 2), S = cliffScale(pu, pv);
    a += (0.12 + CR() * 0.15) * AS * (S > 1.4 ? 3 : 1);
    const d0 = cliffFoot(a);
    if (d0 < 0) continue;
    const [cu, cv] = lakeN(a);
    const [fu, fv] = lakePt(a, d0);
    if (nearCave(fu, fv, 0.4) || nearFalls(fu, fv) || dockNear(fu, fv, 1.4) || promD(fu, fv) < 12) continue;
    if (rimCliff(a) < 0.6 && !isHome(fu, fv, 30)) continue;
    const s0 = (0.35 + CR() * 0.6) * S;
    chunk(fu + cu * 0.2, G.shore + s0 * 0.1, fv + cv * 0.2, s0 * 1.4, s0 * 0.8, s0, Math.atan2(cu, cv) + (CR() - 0.5));
  }
  // 瀑布两侧的岩壁，向外逐渐退进周围的崖体
  const tiers = FALL_TIERS.map(([tv, ty]) => [tv + 0.2, ty]);
  const fallTop = FALL_TIERS[0][1];
  const FS = FALLS.s;
  const fYaw = Math.atan2(-FALLS.nu, FALLS.nv);
  const fchunk = (fu, y, fv, sx, sy, sz, ry, tilt = 0.2) => { const [u, v] = FALLS.p(fu, fv); chunk(u, y, v, sx * FS, sy * FS, sz * FS, fYaw + ry, tilt); };
  const block = (fu, y, fv, sx, sy, sz, ry) => fchunk(fu, FALLS.y(y), fv, sx * 1.15, sy * 1.1, sz * 1.15, ry, 0.25);
  for (const sg of [-1, 1]) {
    for (let col = 0; col < 5; col++) {
      const off = 2.9 + col * 1.15;
      const colTop = fallTop - 0.4 - col * (sg < 0 ? 1.2 : 0.5) - CR() * 0.8;
      let y = G.water - 0.4;
      while (y < colTop) {
        const sx = 1.0 + CR() * 0.4, sy = 1.0 + CR() * 0.7, sz = 1.1 + CR() * 0.4;
        const fu = sg * Math.max(off + 0.9 + (CR() - 0.5) * 0.4, 2.7 + sx * 1.15);
        const fv = 1.0 + col * 0.55 + (CR() - 0.5) * 0.5 + (y / fallTop) * 0.5;
        block(fu, y + sy, fv, sx, sy * 1.08, sz, (CR() - 0.5) * 0.5);
        const [lu, lv] = FALLS.p(fu, fv - sz * 0.3);
        ledges.push([lu, FALLS.y(y + sy * 2), lv, 1.5]);
        y += sy * 1.5;
      }
      for (let yy = 2; yy < colTop; yy += 2.4) fchunk(sg * (off + 1.6), FALLS.y(yy), 2.2 + col * 0.4, 1.6, 1.6, 1.3, CR() * 3);
    }
    fchunk(sg * 2.9, FALLS.y(fallTop + 0.1), 1.0, 0.9, 0.55, 0.9, 0.3);
    fchunk(sg * 3.6, FALLS.y(fallTop + 0.4), 3.4, 1.8, 0.9, 1.4, 0.5);
    fchunk(sg * 4.0, G.water + 0.2, -0.7, 1.3, 0.9, 1.0, 0.8);
  }
  fchunk(0, FALLS.y(fallTop + 0.6), 5.0, 3.8, 0.8, 1.5, 0, 0.1);
  // 岬角两侧与背后的岩体，把瀑布崖面接到湖岸
  for (const sg of [-1, 1]) for (let k = 0; k < 9; k++) {
    const fv = 3.5 + k * 1.3, fu = sg * (8.2 + (CR() - 0.5) * 1.2);
    const [u, v] = FALLS.p(fu, fv);
    const top = hAt(u, v);
    for (let y = G.water; y < top - 1; y += 3.2 * FS * 0.6) {
      const s0 = 2.2 * FS * (0.8 + CR() * 0.4);
      chunk(u, y + s0 * 0.5, v, s0 * 1.2, s0 * 1.3, s0, fYaw + (CR() - 0.5), 0.2);
    }
  }
  for (let k = -4; k <= 4; k++) {
    const [u, v] = FALLS.p(k * 1.8, 3.2);
    for (let y = G.water + 2; y < FALLS.y(fallTop) - 2; y += 4.5) chunk(u, y, v, 2.4 * FS, 2.6 * FS, 1.8 * FS, fYaw + (CR() - 0.5) * 0.4, 0.15);
  }
  // 水帘背后平整的湿岩壁，盖住地形网格的锯齿
  {
    const NX = 16, NY = 24, b0 = rocks.p.length / 3, wc = C(0x6a6460);
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
      const s = i / NX, t = j / NY;
      const y = lerp(G.water - 0.5, FALLS.y(fallTop) - 0.05, t);
      const [u, v] = FALLS.p((s - 0.5) * 8.0, -0.35 + 0.6 * ss(t, 0, 0.35) - 0.05 * Math.sin(s * Math.PI));
      rocks.v(-u, y, v, FALLS.nu, 0, -FALLS.nv, wc);
      if (i < NX && j < NY) { const k = b0 + j * (NX + 1) + i; rocks.i.push(k, k + 1, k + NX + 1, k + 1, k + NX + 2, k + NX + 1); }
    }
  }

  // 洞内地面圆润的踏脚石与碎石
  const stones = new Geo();
  const slabs = [slabGeo(1), slabGeo(2), slabGeo(3)];
  for (let v = CAVE.v0 - 0.55, k = 0; v < CAVE.v1 + 1.5; v += 0.92, k++) {
    const u = Math.sin(k * 1.7) * 0.5;
    const s = 0.38 + R() * 0.14;
    stones.add(slabs[k % 3], M4(-u, hAt(u, v) + 0.005, v, s * 1.25, 0.06, s, R() * 6.28), rockColor(0xa89a88, 0.1));
  }
  for (let c = 0; c < 10; c++) {
    const sg = R() < 0.5 ? -1 : 1, cu = sg * (1.4 + R() * 0.9), cv = lerp(CAVE.v0 - 0.5, CAVE.v1 + 1.2, R());
    for (let i = 0; i < 5; i++) {
      const u = cu + (R() - 0.5) * 0.5, v = cv + (R() - 0.5) * 0.5, s = 0.04 + R() * 0.08;
      stones.add(small[i % 2], M4(-u, hAt(u, v) - 0.01, v, s * 1.3, s * 0.6, s, R() * 6.28), rockColor(0xb0a08c, 0.1));
    }
  }
  // 岸边石群：大小不一、半浸在水里的成簇湖石
  let LR = rng(2525);
  const shoreStart = rocks.i.length;
  const srg = [1, 2, 3, 4, 5, 6, 7, 8].map((s) => s % 2 ? chunkGeo(s + 20) : shoreRockGeo(s));
  const srcs = [0xb09c84, 0xc2ac90, 0xa49a8c, 0xbaa088, 0x9e8e7a, 0xb4a898].map((h) => rockColor(h, 0));
  const wetRocks = [], shoreRocks = [];
  const soilC = C(0x6a5a40), grassC = C(0x4e6a30);
  const shoreRock = (u, v, s) => {
    const h = hAt(u, v);
    const sy = s * (0.6 + LR() * 0.4), sx = s * (1.0 + LR() * 0.7), sz = s * (0.8 + LR() * 0.4);
    const y = h - sy * (0.02 + LR() * 0.15);
    const baseC = srcs[Math.floor(LR() * srcs.length)];
    const fn = (p, n, c) => {
      baseC(p, n, c);
      const gy = hAt(-p.x, p.z);
      const k = 1 - ss(p.y - gy, -0.02, 0.06 + s * 0.12);
      c.lerp(gy > G.water + 0.15 ? grassC : soilC, k * 0.35).multiplyScalar(1 - k * 0.12);
    };
    rocks.add(srg[Math.floor(LR() * srg.length)], M4(-u, y, v, sx, sy, sz, LR() * 6.28, (LR() - 0.5) * 0.35, (LR() - 0.5) * 0.35), fn);
    const r = Math.max(sx, sz);
    shoreRocks.push([u, v, r, y + sy]);
    if (h < G.water + 0.05 && y + sy * 0.7 > G.water && s > 0.25 && wetRocks.length < 20) wetRocks.push([...G.w(u, v), r * 0.8]);
  };
  const rockOk = (u, v, r) => !dockNear(u, v, 1.0 + r) && !nearCave(u, v, 1.2 + r) && !nearFalls(u, v, 3.2) && laneClear(u, v, r) && !(u < -2 && u > -16 && v < -6 && lakeD(u, v) > -0.2);
  for (let k = 0; k < 22; k++) {
    const a0 = k < 12 ? homeA - 0.3 + (k + LR() * 0.9) / 12 * 0.6 : -Math.PI + (k - 12 + LR() * 0.9) / 10 * Math.PI * 2;
    const [cu, cv] = lakePt(a0, -0.3 + LR() * 0.3);
    if (!rockOk(cu, cv, 0.8)) continue;
    const big = k % 3 === 0 ? 0.95 + LR() * 0.35 : 0.4 + LR() * 0.35;
    shoreRock(cu, cv, big);
    const n = 6 + Math.floor(LR() * 6);
    for (let j = 0; j < n; j++) {
      const s = 0.1 + Math.pow(LR(), 1.8) * big * 0.5;
      const da = (LR() - 0.5) * 0.3 * AS, dd = -0.8 + LR() * 1.3;
      const [u, v] = lakePt(a0 + da, dd);
      if (!rockOk(u, v, s)) continue;
      if (shoreRocks.some(([a, b, r]) => Math.hypot(a - u, b - v) < (r + s) * 0.7)) continue;
      shoreRock(u, v, s);
    }
  }
  // 崖脚的碎石堆
  for (let i = 0, n = 0; i < 600 && n < 60; i++) {
    const a = nearA(LR(), 0.4);
    const d0 = cliffFoot(a, 0.5);
    if (d0 < 1.2) continue;
    const [u, v] = lakePt(a, d0 - 0.5 - LR() * 0.5);
    if (!rockOk(u, v, 0.3) || (isHome(u, v, 18) && d0 < 2.0)) continue;
    if (shoreRocks.some(([p0, p1, r]) => Math.hypot(p0 - u, p1 - v) < r + 0.2)) continue;
    shoreRock(u, v, 0.12 + Math.pow(LR(), 2) * 0.35); n++;
  }
  // 瀑布脚下的湿石
  for (const sg of [-1, 1]) for (let j = 0; j < 4; j++) {
    const [u, v] = FALLS.p(sg * (2.8 + j * 0.45 + LR() * 0.3), -1.2 - LR() * 1.2), s = (0.35 + LR() * 0.35) * 2;
    const h = hAt(u, v);
    rocks.add(srg[(j + 3) % 8], M4(-u, Math.max(h, G.water - s * 0.5), v, s * 1.3, s * 1.1, s, LR() * 6.28), srcs[j % 5]);
    shoreRocks.push([u, v, s * 1.3, G.water + s]);
  }
  // 湖心小岛岸边的石头
  for (let k = 0; k < 16; k++) {
    const an = k / 16 * 6.283 + LR() * 0.3;
    let rr = 2; while (rr < 16 && isletD(ISLET.u + Math.cos(an) * rr, ISLET.v + Math.sin(an) * rr) < -0.2) rr += 0.2;
    const u = ISLET.u + Math.cos(an) * rr, v = ISLET.v + Math.sin(an) * rr;
    if (LR() < 0.35) continue;
    shoreRock(u, v, 0.5 + LR() * 0.7);
  }
  const rockG = rocks.build();
  rockG.addGroup(0, shoreStart, 0);
  rockG.addGroup(shoreStart, rocks.i.length - shoreStart, 1);
  const rockMesh = new THREE.Mesh(rockG, [solidMaterial('grottoRock', { strata: 1, rock: 0.6, cave: 1, lake: 1 }), solidMaterial('shoreRock', { strata: 1, rock: 0.5, lake: 2 })]);
  rockMesh.castShadow = rockMesh.receiveShadow = true;
  frame.add(rockMesh);
  const stoneMesh = new THREE.Mesh(stones.build(), solidMaterial('caveStone', { strata: 0.8, rock: 0.25, dapple: 1 }));
  stoneMesh.receiveShadow = true; frame.add(stoneMesh);
  // 岩石顶面，供植被落脚
  const rockFine = new Heightfield(rockMesh, { cell: 0.15, floor: -5, bounds: WORLD_BOUNDS });
  const rockCoarse = new Heightfield(rockMesh, { cell: 0.6, floor: -5 });
  const rockTop = { at: (x, z) => (x > WORLD_BOUNDS.x0 && x < WORLD_BOUNDS.x1 && z > WORLD_BOUNDS.z0 && z < WORLD_BOUNDS.z1 ? rockFine : rockCoarse).at(x, z) };
  const surf = (u, v) => { const [x, z] = G.w(u, v); return Math.max(terrain.at(x, z), rockTop.at(x, z)); };
  const onRock = (u, v, pad = 0) => shoreRocks.some(([a, b, r]) => Math.hypot(a - u, b - v) < r + pad);

  // 岸滩上的卵石与碎砾（低矮，不阻挡行走）
  const pebbles = [];
  for (let i = 0; i < 4000 && pebbles.length < 380; i++) {
    const a = nearA(LR(), 0.3);
    const open = shoreOpen(a);
    if (LR() > 0.15 + open) continue;
    const [u, v] = lakePt(a, -0.5 + Math.pow(LR(), 1.4) * (0.5 + open * 1.1));
    if (dockNear(u, v, 0.15) || nearFalls(u, v, 2.5) || onRock(u, v, -0.05)) continue;
    const y = hAt(u, v);
    if (y > G.shore + 0.1 || surf(u, v) > y + 0.03) continue;
    const s = 0.025 + Math.pow(LR(), 2.2) * 0.09;
    pebbles.push([u, y, v, s]);
  }
  // 石群周围散落的小石子
  for (const [ru, rv, r] of shoreRocks) for (let j = 0; j < (isHome(ru, rv, 40) ? 6 : 0); j++) {
    const a = LR() * 6.283, d = r * (0.9 + LR() * 0.7);
    const u = ru + Math.cos(a) * d, v = rv + Math.sin(a) * d;
    if (dockNear(u, v, 0.15) || nearFalls(u, v, 2.5) || onRock(u, v, -0.08)) continue;
    const y = hAt(u, v);
    if (y > G.shore + 0.1 || y < G.water - 0.25 || surf(u, v) > y + 0.03) continue;
    pebbles.push([u, y, v, 0.04 + LR() * 0.08]);
  }
  const pebGeo = new Geo();
  pebGeo.add(pebbleGeo(4), M4(0, 0, 0), (v, n, c) => c.setScalar(0.85 + 0.2 * Math.max(0, n.y)));
  const pebMat = solidMaterial('pebble', { strata: 0.6, lake: 3 });
  const pebCols = [0xb09a7c, 0xc4ae8c, 0x9c8c78, 0xbca07c, 0x968470].map(C);
  frame.add(instanced(pebGeo.build(), pebMat, pebbles, ([u, y, v, s], i, m, im) => {
    m.copy(M4(-u, y - s * 0.1, v, s * (1 + LR() * 0.5), s * (0.45 + LR() * 0.3), s, LR() * 6.28));
    const c = pebCols[i % 5].clone();
    if (y < G.water + 0.12) c.multiplyScalar(0.72);
    im.setColorAt(i, c);
  }));

  // ---------- 泻湖水面 ----------
  const [A, Bd] = DOCK.rects;
  const posts = [];
  for (let u = A.u0 + 0.8; u <= A.u1; u += 1.2) for (const v of [A.v0 + 0.08, A.v1 - 0.08]) posts.push([u, v]);
  for (let v = Bd.v0 + 0.6; v <= Bd.v1; v += 1.15) for (const u of [Bd.u0 + 0.08, Bd.u1 - 0.08]) posts.push([u, v]);
  const foamSpots = [...posts.filter(([u, v]) => lakeD(u, v) < 0).map(([u, v]) => [...G.w(u, v), 0.08]), ...wetRocks].slice(0, 40);
  while (foamSpots.length < 40) foamSpots.push([0, 0, -10]);
  // 贴合湖岸的环形网格：岸边细分，湖心稀疏
  const lagGeo = new THREE.BufferGeometry();
  {
    const angs = [];
    for (let a = -Math.PI; a < Math.PI;) {
      angs.push(a);
      const [u, v] = lakePt(a, 0);
      const near = 1 - ss(Math.hypot(u + 2, v + 12), 16, 45);
      const nf = 1 - ss(Math.hypot(u - FALLS.u, v - FALLS.v), 10, 25);
      a += lerp(1.6, 0.3, Math.max(near, nf * 0.6)) / 100;
    }
    const rings = [1.5, 0.6, 0.2, 0, -0.2, -0.4, -0.7, -1.0, -1.4, -1.9, -2.5, -3.2, -4, -5, -6.2, -7.6, -9.5, -12, -14.5, -17, -20, -24, -28, -33, -39, -46, -54, -63, -73, -84, -96];
    const NA = angs.length, NR = rings.length;
    const pos = [], dep = [], idx = [], lds = [];
    for (let i = 0; i < NA; i++) {
      const a = angs[i];
      const [su, sv] = lakePt(a, 0);
      const r0 = Math.hypot(su - LAKE.cu, sv - LAKE.cv);
      for (let j = 0; j < NR; j++) {
        const d = rings[j];
        const t = Math.max(0.02, (r0 + d) / r0), u = LAKE.cu + (su - LAKE.cu) * t, v = LAKE.cv + (sv - LAKE.cv) * t;
        pos.push(-u, G.water, v);
        let dd0 = G.water - hAt(u, v);
        const sd0 = shoreD(u, v);
        if (sd0 < -8 && (isletD(u, v) < 30 || Math.hypot(u - FALLS.u, v - FALLS.v) < 70)) dd0 = G.water - 0.12;
        dep.push(dd0); lds.push(Math.max(-60, sd0));
        if (j < NR - 1) { const p0 = i * NR + j, p1 = ((i + 1) % NA) * NR + j; idx.push(p0, p1, p0 + 1, p0 + 1, p1, p1 + 1); }
      }
    }
    const c0 = pos.length / 3;
    pos.push(-LAKE.cu, G.water, LAKE.cv); dep.push(G.water - hAt(LAKE.cu, LAKE.cv)); lds.push(-60);
    for (let i = 0; i < NA; i++) idx.push(i * NR + NR - 1, ((i + 1) % NA) * NR + NR - 1, c0);
    lagGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    lagGeo.setAttribute('aDepth', new THREE.Float32BufferAttribute(dep, 1));
    lagGeo.setAttribute('aLD', new THREE.Float32BufferAttribute(lds, 1));
    lagGeo.setIndex(idx);
    lagGeo.computeVertexNormals();
    if (lagGeo.attributes.normal.getY(0) < 0) { for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; } lagGeo.setIndex(idx); lagGeo.computeVertexNormals(); }
  }
  const fallBase = G.w(...FALLS.p(0, -1.1));
  const lagMat = new THREE.ShaderMaterial({
    uniforms: { ...U, ...shoreU, ...rippleU, uLakeAO: { value: lakeAOTex }, uLakeFar: { value: lakeFarTex }, uFall: { value: new THREE.Vector2(...fallBase) }, uSpots: { value: foamSpots.map((s) => new THREE.Vector3(...s)) },
      uC: { value: new THREE.Vector2(G.cx, G.cz) }, uR: { value: new THREE.Vector2(G.rx, G.rz) }, uF: { value: new THREE.Vector2(G.fx, G.fz) } },
    transparent: true, depthWrite: false,
    vertexShader: `attribute float aDepth, aLD; varying float vD, vLD; varying vec3 vW; uniform float uTime;
      void main(){ vD = aDepth; vLD = aLD; vec4 w = modelMatrix * vec4(position, 1.);
        w.y += sin(w.x * 1.3 + uTime * 1.1) * .006 + sin(w.z * 1.7 - uTime * .9) * .005;
        vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime, uDusk; uniform vec3 uSun, uSunC, uTop, uHor; uniform vec2 uFall, uC, uR, uF; uniform vec3 uSpots[40]; uniform sampler2D uLakeAO;
      varying float vD, vLD; varying vec3 vW;
      ${SHORE_GLSL}
      ${RIPPLE_GLSL}
      ${LAKE_LIN}
      ${LAKE_AO_GLSL}
      vec2 ng(vec2 p){ float e = .2; float n = sNoise(p); return vec2(sNoise(p + vec2(e, 0.)) - n, sNoise(p + vec2(0., e)) - n) / e; }
      void main(){
        vec2 p = vW.xz;
        vec2 lp = vec2(dot(p - uC, uR), dot(p - uC, uF));
        float vd0 = vD, ld0 = vLD;
        // 湖心小岛与瀑布岬角的岸线
        vec2 iq = lp - vec2(${ISLET.u.toFixed(2)}, ${ISLET.v.toFixed(2)});
        if (dot(iq, iq) < 3600.) {
          float ia = atan(iq.y, iq.x);
          float ik = 1. + .16 * sin(2. * ia + .7) + .1 * sin(3. * ia + 2.1) + .05 * sin(5. * ia);
          float id = length(iq * vec2(.8, 1.15)) - ${ISLET.r.toFixed(2)} * ik;
          // 小岛水下浅滩不对称且带沙舌扰动，打破规则光环感
          float shN = (sNoise(lp * .13 + vec2(3.7, -2.1)) - .5) * 6.8 + (sNoise(lp * .31 + vec2(-5.2, 4.4)) - .5) * 3.0;
          float asym = .46 + .82 * smoothstep(-.55, .75, sin(ia - .85) + .42 * cos(2. * ia + 1.25));
          float sid = id / asym + shN * smoothstep(0., 4.5, id);
          vd0 = min(vd0, mix(.88, .02, smoothstep(-5.2, .35, -sid)) - max(-id, 0.));
          ld0 = max(ld0, mix(-max(sid, 0.) * 3.0, -60., smoothstep(9., 32., sid)));
        }
        vec2 pq0 = lp - vec2(${FALLS.u.toFixed(2)}, ${FALLS.v.toFixed(2)});
        if (dot(pq0, pq0) < 4900.) {
          vec2 pq = vec2(dot(pq0, vec2(${FALLS.tu.toFixed(4)}, ${FALLS.tv.toFixed(4)})), dot(pq0, vec2(${FALLS.nu.toFixed(4)}, ${FALLS.nv.toFixed(4)})));
          float wob = (1.4 * sin(pq.x * .3 + pq.y * .2) + .8 * sin(pq.y * .45 - pq.x * .3)) * smoothstep(6., 12., abs(pq.x));
          vec2 qq = abs(pq - vec2(0., 24.)) - vec2(16., 19.);
          float pd = length(max(qq, 0.)) + min(max(qq.x, qq.y), 0.) - 4. + wob;
          float cdv = length(vec2(pq.x / 1.4, pq.y + 20.)) - 18.;
          float pl = -pd, hh = clamp(.5 + .5 * (pl - ld0) / 8., 0., 1.);
          pl = mix(ld0, pl, hh) + 8. * hh * (1. - hh);
          if (cdv < pl) { float h2 = clamp(.5 + .5 * (pl - cdv) / 5., 0., 1.); pl = mix(pl, cdv, h2) - 5. * h2 * (1. - h2); }
          if (vLD < -6.) {
            float pool = 1. - smoothstep(1.5, 5.5, length(vec2(pq.x * .8, (pq.y + 1.6 * ${FS.toFixed(2)}) * .9) / ${FS.toFixed(2)}));
            float bd = mix(.88, .02, smoothstep(-9., 0., pl)) - max(pl, 0.);
            vd0 = mix(bd, .92, pool);
            ld0 = pl;
          }
        }
        if (vd0 < -.08) discard;
        vec3 V = normalize(cameraPosition - vW);
        float dist = length(cameraPosition - vW);
        float fade = 1. - smoothstep(15., 45., dist) * .6 - smoothstep(45., 140., dist) * .25;
        vec2 g = (ng(p * 0.9 + uTime * vec2(.12, .08)) * .016 + ng(vec2(p.x * 1.6, p.y * 3.2) - uTime * vec2(.15, .2)) * .014 + ng(p * 6. + uTime * .3) * .004) * fade;
        g += vec2(sin(p.x * 1.6 + uTime * .9), cos(p.y * 1.9 - uTime * .7)) * .008 * (1. - smoothstep(30., 90., dist));
        // 大湖面上缓慢移动的风纹
        float open = smoothstep(8., 40., dist);
        vec2 wdir = vec2(.8, .6);
        vec2 wp = vec2(dot(p, wdir), dot(p, vec2(-wdir.y, wdir.x)));
        float gust = smoothstep(.3, .75, sNoise(vec2(wp.x * .035, wp.y * .08) + uTime * vec2(-.03, .005)));
        vec2 wg = ng(vec2(wp.x * .9, wp.y * .35) + uTime * vec2(-.35, .05)) * .03 + ng(vec2(wp.x * 2.2, wp.y * .9) + uTime * vec2(-.5, -.1)) * .018;
        wg *= (.35 + .9 * gust) * (1. - smoothstep(60., 160., dist) * .6);
        g += (wdir * wg.x + vec2(-wdir.y, wdir.x) * wg.y) * mix(.4, 1., open);
        vec2 fd = (p - uFall) / ${FS.toFixed(2)}; float fl = length(fd);
        float ring = sin(fl * 5. - uTime * 2.6) * exp(-fl * .25);
        g += fd / max(fl, .01) * ring * .06;
        vec4 rp = ripplesK(p, dist, mix(1.4, .8, smoothstep(3., 10., dist))) * vec4(1.1, 1.1, 1., 1.);
        g += rp.xy * .5;
        vec3 N = normalize(vec3(-g.x, 1., -g.y));
        float d = max(vd0, 0.);
        vec2 lq = lp - vec2(${LAKE.cu.toFixed(2)}, ${LAKE.cv.toFixed(2)});
        float lr = length(lq) / ${LAKE.ru.toFixed(2)};
        // 浅滩清透的玉绿 → 湖心碧绿
        float dk = clamp(smoothstep(.1, .9, d) * .6 + smoothstep(3., 22., -ld0 + (sNoise(p * .08) - .5) * 10.) * .45, 0., 1.);
        vec3 shallow = lakeLin(vec3(.62, .82, .72)), midC = lakeLin(vec3(.2, .62, .66)), deep = lakeLin(vec3(.05, .34, .5));
        vec3 body = dk < .5 ? mix(shallow, midC, dk * 2.) : mix(midC, deep, (dk - .5) * 2.);
        body *= .97 + .06 * sNoise(p * .35 + uTime * .03);
        // 远处成片的微风水纹
        body *= 1. + (gust - .5) * .12 * open;
        body *= 1. + clamp(dot(g, vec2(.6, .8)) * 2.2, -.08, .1) * open;
        body = mix(body, body * vec3(.8, .75, .95), uDusk * .6);
        body *= mix(vec3(1.), uSunC, .15);
        vec3 Rf = refract(-V, N, .75);
        vec2 bp = p + Rf.xz / max(.3, -Rf.y) * d;
        float ca = caustic(bp, uTime);
        float cpatch = smoothstep(.3, .65, sNoise(bp * .35 + uTime * .03));
        float cnet = smoothstep(.18, .4, ca) * .6 + smoothstep(.45, .7, ca) * .4;
        body += mix(vec3(.9, .85, .6), vec3(.5, .9, .85), smoothstep(.1, .6, d)) * cnet * .16 * cpatch * (1. - smoothstep(.3, .9, d)) * (1. - uDusk * .7) * fade;
        vec3 Rr = reflect(-V, N); Rr.y = abs(Rr.y);
        vec3 sky = mix(uHor, uTop, pow(smoothstep(0., .6, Rr.y), .6));
        vec2 cp = Rr.xz / (Rr.y + .15);
        float cloud = smoothstep(.5, .85, sNoise(cp * 1.5 + uTime * .01) * .7 + sNoise(cp * 4.) * .3);
        sky = mix(sky, mix(vec3(1.), uSunC, .3), cloud * .3);
        // 柔和的岸影倒影：随离岸距离渐隐，不形成环带
        float shoreR = 1. - smoothstep(4., 45., -ld0 + (sNoise(p * .05) - .5) * 16.);
        float env = shoreR * (1. - smoothstep(.05, .45, Rr.y));
        vec3 envC = mix(vec3(.34, .34, .28), vec3(.18, .32, .24), sNoise(p * .15)) * mix(1., .5, uDusk);
        envC = mix(envC, body * 1.05, .55);
        vec3 refl = mix(sky, envC, env * .6);
        float fres = .06 + .94 * pow(1. - max(dot(N, V), 0.), 3.);
        vec3 c = mix(body, refl, clamp(fres * .5 + .03 + gust * .03 * open, 0., .5));
        float s = max(dot(Rr, normalize(uSun)), 0.);
        c += uSunC * (pow(s, 220.) * .7 + pow(s, 20.) * .03);
        if (uRipN + uDropN > 0) {
          vec3 Lr = normalize(uSun);
          float rk = -dot(rp.xy, normalize(Lr.xz + 1e-4)) * 2.4 + dot(rp.xy, normalize(V.xz + 1e-4)) * 2.8;
          c *= 1. + clamp(rk, -.5, .8);
          c = mix(c, mix(sky, vec3(1.), .3), clamp(rk - .05, 0., .6) * .55);
          vec3 Nr = normalize(vec3(-rp.x * 2.2, 1., -rp.y * 2.2));
          c += uSunC * pow(max(dot(Nr, normalize(Lr + V)), 0.), 110.) * smoothstep(.04, .2, length(rp.xy)) * (.35 + .65 * smoothstep(.55, .85, sNoise(p * 30. + uTime * 2.))) * 1.2;
        }
        // 横向的水波笔触
        vec2 vd = normalize(-vec2(viewMatrix[0][2], viewMatrix[2][2]) + 1e-5);
        vec2 vq = vec2(dot(p, vec2(-vd.y, vd.x)), dot(p, vd));
        float wob = sNoise(p * .6 + uTime * .08) * 1.2;
        vec2 rq = vec2(vq.x * 1.3 + uTime * .12, vq.y * 9. + wob - uTime * .35);
        float gl = sNoise(rq) * .7 + sNoise(rq * vec2(2.1, 1.7) + 3.) * .3;
        float mask = smoothstep(.4, .7, sNoise(p * .35 + uTime * .04));
        float glint = smoothstep(.7, .95, gl) * mask * fade * (1. - uDusk * .5) * smoothstep(.35, .7, sNoise(p * 2.5 + uTime * .1));
        vec3 glC = mix(mix(uTop, vec3(1.), .4), uSunC, sNoise(p * .8 + 4.));
        c = mix(c, glC, glint * .08);
        float trough = smoothstep(.32, .12, gl) * mask * fade;
        c *= 1. - trough * .05;
        float lap = sin(uTime * 1.2 + sNoise(p * .5) * 6.) * .02;
        float edge = 1. - smoothstep(.0, .06, d + lap + (sNoise(p * 3. + uTime * .3) - .5) * .04);
        float foam = edge * (.12 + .3 * smoothstep(.3, .8, sNoise(p * 1.4 + uTime * .1))) * (.6 + .6 * sNoise(p * 8. + uTime * .5));
        for (int i = 0; i < 40; i++) {
          vec3 sp = uSpots[i];
          float sd = length(p - sp.xy) - sp.z;
          if (sd < .4) {
            float fi = float(i);
            float nz = sNoise(p * 9. + fi * 3.1 + uTime * .4);
            float brk = smoothstep(.25, .75, sNoise(p * 4. + fi + uTime * .15));
            // 贴近物体的暗影与断续的细水纹
            c *= 1. - (1. - smoothstep(-.02, .22, sd)) * .22;
            float ring2 = (1. - smoothstep(0., .03, abs(sd - .08 - .05 * sin(uTime * 1.3 + fi * 2.3) - nz * .05))) * brk;
            float lip = (1. - smoothstep(0., .06 + nz * .05, sd)) * (.4 + .6 * nz);
            float k = sp.z > .2 ? .8 : .55 + .45 * fract(fi * .618);
            foam = max(foam, (lip * .32 + ring2 * .14) * k);
          }
        }
        vec2 fo = fd / max(fl, .01);
        float fn = sNoise(p * 2.2 - fo * uTime * .8) * .6 + sNoise(p * 6. - fo * uTime * 1.3) * .4;
        float ff = (1. - smoothstep(.4, 3.6, fl + (fn - .5) * 1.6)) * smoothstep(.25, .75, fn);
        vec2 cq = p * 2.5 + vec2(sNoise(p * 2. + uTime * .5), sNoise(p * 2. - uTime * .4 + 5.)) * 2.;
        float churn = smoothstep(.4, .75, sNoise(cq - fo * uTime * 1.5) * .55 + sNoise(cq * 2.3 + uTime * .8) * .45);
        float core = 1. - smoothstep(.2, 2.2, fl + (fn - .5) * 1.2);
        float ang = atan(fd.y, fd.x);
        float strand = smoothstep(.55, .8, sNoise(vec2(ang * 22., fl * 2.6 - uTime * .9)) * .7 + fn * .3) * (1. - smoothstep(1., 5., fl));
        c = mix(c, c * vec3(1.1, 1.15, 1.12) + .02, core * .3);
        vec2 lf0 = (lp - vec2(${FALLS.u.toFixed(2)}, ${FALLS.v.toFixed(2)})) / ${FS.toFixed(2)};
        vec2 lf = vec2(dot(lf0, vec2(${FALLS.tu.toFixed(4)}, ${FALLS.tv.toFixed(4)})), dot(lf0, vec2(${FALLS.nu.toFixed(4)}, ${FALLS.nv.toFixed(4)})) + 1.2);
        float fe = length(vec2(lf.x * .65, lf.y * (lf.y < 0. ? .8 : 1.4)));
        float spread = 1. - smoothstep(.6, 3.4, fe + (fn - .5) * 1.4);
        float lace = smoothstep(.45, .75, sNoise(cq * 2.6 - fo * uTime * 1.2) * .45 + sNoise(cq * 6. + uTime * .6) * .3 + fn * .25);
        foam = max(foam, ff * .2 + core * churn * .5 + strand * .16 + spread * lace * .32);
        if (rp.w > .02) foam = max(foam, ripFoam(p + g * .02, uTime, rp.w));
        c = mix(c, mix(vec3(.95, 1., .98), vec3(1., .8, .65), uDusk), clamp(foam, 0., .85));
        vec4 lao = lakeAOAt(lp);
        c *= mix(vec3(1.), vec3(.55, .62, .6), lao.a * .75);
        float wsh = smoothstep(.15, .8, lao.b) * (1. - uDusk * .7) * (1. - smoothstep(.3, .85, d) * .5);
        c *= mix(vec3(1.06, 1.05, 1.02), vec3(.68, .74, .9), wsh);
        float a = mix(.1, .92, smoothstep(.15, .85, d) * .75 + dk * .25);
        a = max(a, lao.a * .55);
        if (uRipN + uDropN > 0) a = max(a, min(.9, a + length(rp.xy) * .6));
        c = mix(c, mix(vec3(.62, .72, .76), vec3(.7, .5, .45), uDusk), smoothstep(60., 300., dist) * .15);
        a = max(a, foam * .7) * smoothstep(-.04, .08, vd0);
        gl_FragColor = vec4(c, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const lagoon = new THREE.Mesh(lagGeo, lagMat);
  lagoon.renderOrder = 1;
  frame.add(lagoon);

  // ---------- 多级瀑布 ----------
  const makeFall = (layer) => new THREE.ShaderMaterial({
    uniforms: { ...U, uLayer: { value: layer } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime, uDusk, uLayer; uniform vec3 uSunC; varying vec2 vUv; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        float sp = 2.6 + uLayer * 1.1;
        float t = vUv.y;
        float x0 = vUv.x + uLayer * .37;
        float yy = vW.y / ${(FS * 0.7).toFixed(2)};
        // 随下落逐渐散开、弯曲的水流
        float bend = (n(vec2(x0 * 4., yy * .35 + uTime * sp * .6)) - .5) * (.04 + t * .08);
        float x = x0 + bend;
        float s1 = n(vec2(x * 20., yy * .5 + uTime * sp));
        float s2 = n(vec2(x * 55. + 3., yy * 1.0 + uTime * sp * 1.8));
        float s3 = n(vec2(x * 4. + 7., yy * .45 + uTime * sp * .7));
        float brk = n(vec2(x * 9. + 11., yy * 1.1 + uTime * sp * 1.3));
        float silk = s1 * .45 + s2 * .3 + s3 * .35;
        float streak = smoothstep(.52, .66, silk) * smoothstep(.3, .55, brk + .1);
        float bright = smoothstep(.68, .88, s2 * .6 + s1 * .6) * smoothstep(.3, .6, brk);
        vec3 base = mix(vec3(.3, .5, .6), vec3(.55, .75, .82), uLayer);
        vec3 water = mix(base, vec3(1.1, 1.15, 1.15), clamp(streak * .75 + bright * .5 + s3 * .3, 0., 1.));
        float low = smoothstep(.82, 1., t);
        float ch = n(vec2(x * 12., yy * 3. + uTime * 4.));
        water = mix(water, vec3(1.1, 1.15, 1.15), low * (.3 + .4 * ch));
        water = mix(water, vec3(1.05), (1. - smoothstep(0., .04, t)) * .7);
        water *= mix(vec3(1.), uSunC, .2) * mix(1., .7, uDusk);
        // 参差的两侧边缘
        float e1 = n(vec2(yy * .8 + uTime * sp * .8, uLayer * 5.)) - .5;
        float e2 = n(vec2(yy * 2.5 + uTime * sp * 1.5, 3. + uLayer)) - .5;
        float e3 = n(vec2(yy * .9 + uTime * sp * .8, 9. + uLayer)) - .5;
        float rag = (s2 - .5) * .12;
        float lft = smoothstep(.04, .36, vUv.x + e1 * .24 + e2 * .1 + rag);
        float rgt = smoothstep(.04, .36, 1. - vUv.x + e3 * .24 - e2 * .1 + rag);
        float side = lft * rgt * smoothstep(0., .06, vUv.x) * smoothstep(1., .94, vUv.x);
        float body = mix(.6 + .3 * streak + .1 * s3, .08 + .5 * streak, uLayer);
        float bot = 1. - smoothstep(.9, 1., t + (ch - .5) * .08);
        float a = side * body * smoothstep(0., .02, t) * mix(1., .4, 1. - bot);
        a = max(a, side * low * ch * .25 * (1. - smoothstep(.97, 1., t)));
        gl_FragColor = vec4(water, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const fallMat = makeFall(0), fallMat2 = makeFall(1);
  const foamMat = new THREE.ShaderMaterial({
    uniforms: { ...U }, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uTime, uDusk; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 d = vUv - .5; float r = length(d) * 2.; float an = atan(d.y, d.x);
        float rings = sin(r * 14. - uTime * 3.5) * .5 + .5;
        float nz = n(vec2(an * 8., r * 10. - uTime * 1.5));
        float nz2 = n(d * 30. + vec2(uTime * .7, -uTime * 1.1)) * .6 + n(d * 70. - vec2(uTime * .9, uTime * .5)) * .4;
        float a = (1. - smoothstep(.1, .95, r + (nz - .5) * .4)) * smoothstep(.45, .8, nz * .45 + nz2 * .55 + rings * .12) * .4;
        gl_FragColor = vec4(mix(vec3(.93, .98, 1.), vec3(1., .82, .7), uDusk), clamp(a, 0., .75) * (1. - smoothstep(.75, 1., r)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  // 一整幅高悬的水帘
  const falls = [];
  {
    const [lv, top] = tiers[0], bot = G.water, w = 4.2;
    const fg = new THREE.Group();
    fg.position.set(-FALLS.u, G.water, FALLS.v);
    fg.rotation.y = fYaw;
    fg.scale.setScalar(FS);
    frame.add(fg);
    const sheet = (ww, off, mat, order) => {
      const pos = [], uv = [], idx = [];
      const S = 32, W = 16;
      for (let j = 0; j <= S; j++) {
        const t = j / S;
        const y = lerp(top + 0.1, bot - 0.03, t);
        const vv = lv - 0.3 - off - Math.sqrt(t) * 1.0;
        for (let i = 0; i <= W; i++) {
          const s = i / W;
          const uu = (s - 0.5) * ww * (0.92 + t * 0.25) + Math.sin(t * 5 + off * 9) * 0.06;
          pos.push(-uu, y - G.water, vv - Math.sin(s * Math.PI) * 0.25 + Math.sin(s * 9 + t * 4 + off * 7) * 0.06 * (0.5 + t));
          uv.push(s, t);
          if (i < W && j < S) { const k = j * (W + 1) + i; idx.push(k, k + W + 1, k + 1, k + 1, k + W + 1, k + W + 2); }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      const m = new THREE.Mesh(geo, mat); m.renderOrder = order; fg.add(m);
    };
    sheet(w * 1.08, 0, fallMat, 3);
    sheet(w * 0.95, 0.15, fallMat2, 4);
    sheet(w * 0.6, 0.3, fallMat2, 4);
    const run = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, 2.4).rotateX(-Math.PI / 2), fallMat);
    run.position.set(0, top - G.water + 0.06, lv + 0.9); run.renderOrder = 3; fg.add(run);
    // 落水处翻涌的低矮水花
    const churnMat = new THREE.ShaderMaterial({
      uniforms: { ...U }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; uniform float uTime; void main(){ vUv = uv; vec3 p = position; p.y += sin(uv.x * 37.7 + uTime * 6.) * .04 * uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
      fragmentShader: `uniform float uTime, uDusk; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          float an = vUv.x * 6.2832;
          vec2 cc = vec2(cos(an), sin(an));
          vec2 q = cc * 4. + vec2(vUv.y * 2. - uTime * 2.2, vUv.y * 1.3 - uTime * 1.4);
          float a1 = n(q), a2 = n(q * 2.3 + vec2(uTime * .8, 0.)), a3 = n(cc * 1.8 + vec2(uTime * .4, -uTime * .6));
          float top = .35 + a3 * .6;
          float m = 1. - smoothstep(top * .4, top, vUv.y + (a2 - .5) * .25);
          float a = m * smoothstep(.48, .78, a1 * .55 + a2 * .45 + .1) * .32;
          a *= smoothstep(0., .08, vUv.y);
          gl_FragColor = vec4(mix(vec3(.88, .96, .98), vec3(1., .82, .7), uDusk), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    for (let k = 0; k < 2; k++) {
      const cg = new THREE.CylinderGeometry(1.0 + k * 0.3, 1.15 + k * 0.35, 0.6 - k * 0.12, 48, 4, true);
      const cm = new THREE.Mesh(cg, churnMat);
      cm.scale.set(1.6, 1, 0.5);
      cm.position.set((k - 1) * 0.15, 0.28 - k * 0.06, lv - 1.3 - k * 0.25);
      cm.renderOrder = 5; fg.add(cm);
    }
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(w * 2.0, w * 1.5).rotateX(-Math.PI / 2), foamMat);
    foam.position.set(0, 0.03, lv - 1.4); foam.renderOrder = 4; fg.add(foam);
    const [bu, bv] = FALLS.p(0, lv - 1.4);
    falls.push(G.v3(bu, bot, bv));
  }

  // 水雾
  const tex = softTexture();
  const mist = [];
  const fwx = G.rx * FALLS.nu + G.fx * FALLS.nv, fwz = G.rz * FALLS.nu + G.fz * FALLS.nv;
  for (let i = 0; i < 48; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xf4fbff, transparent: true, opacity: 0, depthWrite: false }));
    s.renderOrder = 5; out.add(s);
    mist.push({ s, base: falls[0], ph: R(), ox: (R() - 0.5) * 5, oz: (R() - 0.5) * 2.6, sz: 1.6 + R() * 2.0 });
  }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xffffff, transparent: true, opacity: 0.0, depthWrite: false }));
  halo.position.copy(falls[0]).add(new THREE.Vector3(0, 0.6 * FS, 0)); halo.scale.set(6 * FS, 2.6 * FS, 1); halo.renderOrder = 5; out.add(halo);

  // ---------- L 形木栈道 ----------
  const dc = new Craft(), pa = new Craft(), pb = new Craft();
  const woods = [0x9a7050, 0x946c4e, 0xa07654, 0x90684c, 0x9c7454, 0x92704f];
  // 边缘磨圆、略有起伏的木板
  const DR = rng(99);
  const worn = (w, h, d) => {
    const along = d > w;
    const g = new THREE.BoxGeometry(w, h, d, along ? 2 : 8, 1, along ? 8 : 2);
    const P = g.attributes.position, ph = DR() * 10;
    for (let i = 0; i < P.count; i++) {
      let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      const t = along ? z / d : x / w;
      const wob = (noise2(t * 6 + ph, ph) - 0.5) * 0.02;
      if (along) x += Math.sign(x) * wob; else z += Math.sign(z) * wob;
      const edge = along ? Math.abs(x) > w * 0.4 : Math.abs(z) > d * 0.4;
      if (y > 0 && edge) y -= 0.012;
      if (y > 0) y -= Math.abs(t) * 0.006;
      P.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    return g;
  };
  const plank = (u0, u1, v0, v1, alongU) => {
    if (alongU) {
      for (let u = u0; u < u1 - 0.05; u += 0.24) {
        const w = Math.min(0.215, u1 - u);
        { const len = (v1 - v0) + (R() - 0.5) * 0.1, col = woods[Math.floor(R() * woods.length)], y = DOCK.y - 0.035 + (R() - 0.5) * 0.012, z = (v0 + v1) / 2 + (R() - 0.5) * 0.05, ry = (R() - 0.5) * 0.04, rx = (R() - 0.5) * 0.02, rz = (R() - 0.5) * 0.03; pa.add(worn(w, 0.07, len), col, -(u + w / 2), y, z, rx, ry, rz); }
      }
      dc.box(u1 - u0, 0.02, v1 - v0 - 0.04, 0x2e2018, -(u0 + u1) / 2, DOCK.y - 0.08, (v0 + v1) / 2);
      for (const v of [v0 + 0.15, v1 - 0.15]) dc.box(u1 - u0, 0.1, 0.1, 0x6a4a34, -(u0 + u1) / 2, DOCK.y - 0.13, v);
    } else {
      for (let v = v0; v < v1 - 0.05; v += 0.24) {
        const w = Math.min(0.215, v1 - v);
        { const len = (u1 - u0) + (R() - 0.5) * 0.1, col = woods[Math.floor(R() * woods.length)], x = -(u0 + u1) / 2 + (R() - 0.5) * 0.05, y = DOCK.y - 0.035 + (R() - 0.5) * 0.012, ry = (R() - 0.5) * 0.04, rx = (R() - 0.5) * 0.03, rz = (R() - 0.5) * 0.02; pb.add(worn(len, 0.07, w), col, x, y, v + w / 2, rx, ry, rz); }
      }
      dc.box(u1 - u0 - 0.04, 0.02, v1 - v0, 0x2e2018, -(u0 + u1) / 2, DOCK.y - 0.08, (v0 + v1) / 2);
      for (const u of [u0 + 0.15, u1 - 0.15]) dc.box(0.1, 0.1, v1 - v0, 0x6a4a34, -u, DOCK.y - 0.13, (v0 + v1) / 2);
    }
  };
  plank(A.u0, A.u1, A.v0, A.v1, true);
  plank(Bd.u0, Bd.u1, Bd.v0, Bd.v1, false);
  for (const [u, v] of posts) {
    const b = hAt(u, v) - 0.2, top = DOCK.y - 0.05;
    if (top - b > 0.05) dc.cyl(0.07, 0.08, top - b, 0x6e5038, -u, (top + b) / 2, v, 8);
  }
  // 外侧矮栏杆
  const rail = (pts) => {
    for (const [u, v] of pts) dc.cyl(0.045, 0.05, 0.62, 0x7a5a40, -u, DOCK.y + 0.31, v, 7);
    for (let i = 0; i < pts.length - 1; i++) {
      const [a0, b0] = pts[i], [a1, b1] = pts[i + 1];
      for (const hy of [0.55, 0.3]) dc.tube([[-a0, DOCK.y + hy, b0], [-(a0 + a1) / 2, DOCK.y + hy - 0.02, (b0 + b1) / 2], [-a1, DOCK.y + hy, b1]], 0.03, 0x8a6848, 4, 5);
    }
  };
  rail([[A.u0 + 1.0, A.v0 + 0.05], [A.u0 + 2.2, A.v0 + 0.05], [A.u0 + 3.4, A.v0 + 0.05]]);
  rail([[Bd.u0 + 0.05, Bd.v0 + 0.4], [Bd.u0 + 0.05, Bd.v0 + 1.6], [Bd.u0 + 0.05, Bd.v1 - 0.1]]);
  // 外侧独立木桩，供翠鸟停歇
  { const pu = Bd.u1 - 0.04, pv = Bd.v1 - 0.04, pb0 = hAt(pu, pv) - 0.2, pt = DOCK.y + 0.45; dc.cyl(0.07, 0.08, pt - pb0, 0x7a5a40, -pu, (pt + pb0) / 2, pv, 8); }
  const dock = woodify(dc.build('wood'), { along: 'y', water: G.water, aged: 1 });
  dock.add(woodify(pa.build('wood'), { along: 'z', water: G.water, aged: 1, nails: [-A.u0, A.v0 + 0.15, A.v1 - 0.15, 0.24] }));
  dock.add(woodify(pb.build('wood'), { along: 'x', water: G.water, aged: 1, nails: [Bd.v0, -(Bd.u0 + 0.15), -(Bd.u1 - 0.15), 0.24] }));
  frame.add(dock);
  // 栏杆碰撞
  const railCol = (u0, v0, u1, v1) => {
    const [x, z] = G.w((u0 + u1) / 2, (v0 + v1) / 2);
    colliders.push({ type: 'box', x, z, yaw: G.yaw, hx: Math.abs(u1 - u0) / 2 + 0.04, hz: Math.abs(v1 - v0) / 2 + 0.04, ox: 0, oz: 0, tag: 'dockRail' });
  };
  railCol(A.u0 + 1.0, A.v0 + 0.05, A.u0 + 3.4, A.v0 + 0.05);
  railCol(Bd.u0 + 0.05, Bd.v0 + 0.4, Bd.u0 + 0.05, Bd.v1 - 0.1);

  // 坐在栈道尽头看瀑布的座位（隐形座面）
  const seat = new THREE.Group();
  const seatBox = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.6));
  seatBox.position.set(0, 0.5 - 0.025, -0.3);
  seat.add(seatBox);
  const seatU = Bd.u1 - 0.02, seatV = Bd.v1 - 0.9;
  const [sx, sz] = G.w(seatU, seatV);
  seat.position.set(sx, DOCK.y - 0.5, sz);
  // 面向瀑布
  { const [fx, fz] = G.w(FALLS.u, FALLS.v); seat.rotation.y = Math.atan2(fx - sx, fz - sz); }
  seat.visible = false;
  out.add(seat);

  // ---------- 睡莲 ----------
  LR = rng(2711);
  const pads = [], lotuses = [];
  const clusters = [FALLS.p(-4.8, -3.0), FALLS.p(4.0, -4.6), [3.8, -10.6], [6.0, -7.6]];
  for (const o of [0.1, 0.14, 0.19, 0.25, -0.16, -0.21, -0.27, 0.32]) clusters.push(lakePt(homeA + o, -1.7));
  const leap = [[-1.8, -6.5], [2.5, -9.5], [-1.5, -3.0], FALLS.p(-2.5, -4.5), [6, -3]];
  clusters.forEach(([cu, cv], ci) => {
    let n = 0;
    for (let i = 0; i < 160 && n < 17; i++) {
      const a = LR() * 6.283, d = Math.pow(LR(), 0.75) * 1.6;
      const u = cu + Math.cos(a) * d, v = cv + Math.sin(a) * d * 0.85;
      const s = (d < 0.8 ? 1.2 : 0.8) + LR() * 0.6;
      const r = 0.3 * s;
      const [x, z] = G.w(u, v);
      if (lakeD(u, v) > -0.45 - r || onDock(x, z, 0.5 + r) || onRock(u, v, r + 0.1)) continue;
      if (!laneClear(u, v, r) || Math.hypot(u - TARGET[0], v - TARGET[1]) < 3) continue;
      { const [fu, fv] = FALLS.q(u, v); if (Math.hypot(fu * 0.8, fv + 1.3) < 3.0 + r) continue; }
      if (leap.some(([lu, lv]) => Math.hypot(u - lu, v - lv) < 1.0 + r)) continue;
      if (pads.some(([pu, pv, ps]) => Math.hypot(u - pu, v - pv) < (r + 0.3 * ps) * 0.72)) continue;
      pads.push([u, v, s, pads.length]); n++;
      if (s > 1.0 && LR() < 0.6 && !lotuses.some(([lu, lv]) => Math.hypot(u - lu, v - lv) < 0.45)) lotuses.push([u + (LR() - 0.5) * r * 0.3, v + (LR() - 0.5) * r * 0.3, 1.4 + LR() * 0.9, LR() < 0.2 ? 2 : ci % 5 === 2 ? 1 : 0]);
    }
  });
  const q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3();
  const padMat = leafMaterial(wind, { amp: 0, key: 'pad' });
  const ages = [[1, 1, 1], [0.9, 1.02, 0.9], [1.12, 1.02, 0.8], [0.82, 0.92, 0.85], [1.25, 0.95, 0.65]].map((a) => new THREE.Color(...a));
  for (let k = 0; k < 5; k++) {
    const list = pads.filter((_, i) => i % 5 === k);
    frame.add(instanced(lilyPadGeo(k), padMat, list, ([u, v, s, id], i, m, im) => {
      q.setFromEuler(new THREE.Euler((LR() - 0.5) * 0.06, LR() * 6.28, (LR() - 0.5) * 0.06, 'YXZ'));
      m.compose(p.set(-u, G.water + 0.016 + (id % 6) * 0.004, v), q, sc.setScalar(s));
      im.setColorAt(i, ages[LR() < 0.12 ? 4 : Math.floor(LR() * 4)]);
    }));
  }
  const lotusMat = leafMaterial(wind, { amp: 0, key: 'lotus' });
  [lotusGeo(2, 0xee7aa4), lotusGeo(3, 0xf4a8c4), lotusBudGeo()].forEach((geo, k) => frame.add(instanced(geo, lotusMat, lotuses.filter((l) => l[3] === k), ([u, v, s], i, m) => { q.setFromEuler(new THREE.Euler((LR() - 0.5) * 0.15, LR() * 6.28, (LR() - 0.5) * 0.15, 'YXZ')); m.compose(p.set(-u, G.water + 0.045, v), q, sc.setScalar(s)); })));

  // ---------- 岸边花草：珊瑚粉花丛、凤梨与芦苇 ----------
  const shrubG = new Geo();
  {
    const CR = rng(9), o = new THREE.Vector3(), d = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    const g0 = C(0x3e6e2a), g1 = C(0x7aa844), f0 = C(0xffb08a), f1 = C(0xf06a50);
    for (let i = 0; i < 20; i++) {
      const a = CR() * 6.28, r = 0.1 + CR() * 0.35, h = 0.4 + CR() * 0.45;
      const tx = Math.cos(a) * r, tz = Math.sin(a) * r;
      shrubG.limb([[0, -0.05, 0], [tx * 0.4, h * 0.5, tz * 0.4], [tx, h, tz]], 0.012, 0.006, g0, 3, 4);
      for (let k = 0; k < 5; k++) {
        const t = 0.25 + k * 0.14, b = a + (k % 2 ? 1.3 : -1.3);
        o.set(tx * t, h * t, tz * t); d.set(Math.cos(b), 0.4, Math.sin(b)).normalize(); s.set(-Math.sin(b), 0, Math.cos(b));
        shrubG.leaf(o, d, s, 0.09, 0.025, g0, g1, up, t);
      }
      for (let k = 0; k < 10; k++) {
        const b = CR() * 6.28;
        o.set(tx + Math.cos(b) * 0.03, h - CR() * 0.12, tz + Math.sin(b) * 0.03);
        for (let p = 0; p < 5; p++) { const e = p / 5 * 6.28; d.set(Math.cos(e), 0.3, Math.sin(e)).normalize(); s.set(-Math.sin(e), 0, Math.cos(e)); shrubG.leaf(o, d, s, 0.045, 0.02, f0, f1, up, 1); }
      }
    }
  }
  const place = (geo, list, key, cast = false, amp = 0.03) => frame.add(instanced(geo, leafMaterial(wind, { amp, key, lake: 1 }), list, ([u, y, v, s], i, m, im) => {
    q.setFromAxisAngle(Y, LR() * 6.28); m.compose(p.set(-u, y, v), q, sc.setScalar(s));
    const t = LR(); im.setColorAt(i, new THREE.Color(0.86 + t * 0.22, 0.9 + t * 0.14, 0.82 + LR() * 0.2));
  }, { cast }));
  const spot = (u, v, s) => [u, hAt(u, v) - 0.03, v, s];
  const shrubs = [];
  for (const [u, v] of [[-11.2, -12.4], [-12.2, -9.0], [-12.6, -7.8], [-9.6, -13.2], [-13.0, -6.4], [-3.4, -15.4], [-4.0, -15.0], lakePt(homeA - 0.2, 0.8)]) {
    const [x, z] = G.w(u, v);
    if (onDock(x, z, 0.3) || onRock(u, v, 0.3) || lakeD(u, v) < 0.4 || hAt(u, v) > G.shore + 0.3) continue;
    shrubs.push(spot(u, v, 1.0 + R() * 0.3));
  }
  place(shrubG.build(), shrubs, 'shrub', true);

  // 成簇的水岸植物，开阔的卵石滩留白
  const plants = { reed: [], cattail: [], iris: [], irisY: [], broad: [], sedge: [] };
  const taken = shrubs.map(([u, , v]) => [u, v, 0.45]);
  const plantOk = (u, v, r, tall) => {
    const d = lakeD(u, v);
    if (d < -0.55 || dockNear(u, v, 0.35 + r) || nearFalls(u, v, 3.0) || nearCave(u, v, 0.2)) return false;
    if (Math.abs(u) < 2.8 && v < -12) return false;
    // 通往栈道的岸边小路与近处的投掷位置不长高草
    if (u < -2 && u > -16 && v < -4 && (tall || d > 0.5)) return false;
    if (tall && v < -9 && Math.abs(u) < 6.5) return false;
    if (tall && isHome(u, v, 22) && d > 0.55) return false;
    if (!laneClear(u, v, r)) return false;
    if (onRock(u, v, r * 0.6)) return false;
    const y = hAt(u, v);
    if (y > G.shore + 0.25 || surf(u, v) > y + 0.08) return false;
    if (pads.some(([pu, pv, ps]) => Math.hypot(u - pu, v - pv) < 0.3 * ps + r)) return false;
    return !taken.some(([a, b, rr]) => Math.hypot(a - u, b - v) < (r + rr) * 0.55);
  };
  const addPlant = (k, u, v, s, r, tall) => {
    if (!plantOk(u, v, r * s, tall)) return false;
    plants[k].push(spot(u, v, s)); taken.push([u, v, r * s]);
    return true;
  };
  const clumps = [];
  for (let c = 0; c < 600 && clumps.length < 18; c++) {
    const a0 = nearA(LR(), 0.36);
    const open = shoreOpen(a0);
    if (LR() < open * 0.8) continue;
    const [cu, cv] = lakePt(a0, 0.1);
    if (clumps.some(([u, v]) => Math.hypot(u - cu, v - cv) < 2.6)) continue;
    const kind = ['cattail', 'iris', 'reed', 'irisY', 'cattail', 'iris', 'reed'][clumps.length % 7];
    const n = 5 + Math.floor(LR() * 5);
    let got = 0;
    for (let j = 0; j < n * 6 && got < n; j++) {
      const ang = LR() * 6.283, r = Math.pow(LR(), 0.7) * 1.5;
      const u = cu + Math.cos(ang) * r, v = cv + Math.sin(ang) * r;
      const k = LR() < (kind === 'cattail' ? 0.3 : 0.25) ? (kind === 'reed' ? 'cattail' : 'reed') : kind;
      const s = (k === 'iris' || k === 'irisY' ? 0.8 : 0.6) + LR() * 0.6 - r * 0.15;
      if (addPlant(k, u, v, s, k === 'cattail' ? 0.32 : 0.24, true)) got++;
    }
    if (got < 2) continue;
    clumps.push([cu, cv]);
    for (let j = 0; j < 5; j++) { const [u, v] = lakePt(a0 + (LR() - 0.5) * 0.2 * AS, 0.2 + LR() * 1.0); addPlant(j % 2 ? 'sedge' : 'broad', u, v, 0.8 + LR() * 0.7, 0.2, false); }
  }
  for (let c = 0; c < 140; c++) {
    const a0 = nearA(LR(), 0.36);
    if (LR() < shoreOpen(a0)) continue;
    for (let j = 0; j < 3; j++) { const [u, v] = lakePt(a0 + (LR() - 0.5) * 0.1 * AS, 0.15 + LR() * 0.9); addPlant(j ? 'sedge' : 'broad', u, v, 0.8 + LR() * 0.7, 0.2, false); }
  }
  for (let i = 0; i < 260; i++) {
    const a = nearA(LR(), 0.36);
    const [u, v] = lakePt(a, 0.3 + shoreOpen(a) * 0.9 + LR() * 1.2);
    addPlant(i % 4 ? 'sedge' : 'broad', u, v, 0.7 + LR() * 0.6, 0.18, false);
  }
  place(reedClumpGeo(), plants.reed, 'reed', false, 0.05);
  for (let k = 0; k < 3; k++) place(cattailGeo(5 + k), plants.cattail.filter((_, i) => i % 3 === k), 'cattail', false, 0.05);
  place(irisGeo(), plants.iris, 'iris', false, 0.03);
  place(irisGeo(8, 0xe0b040, 0xf4dc78), plants.irisY, 'iris', false, 0.03);
  place(broadLeafGeo(), plants.broad, 'broad', false, 0.02);
  place(sedgeGeo(), plants.sedge, 'sedge', false, 0.03);

  // ---------- 藤蔓与垂叶花环 ----------
  const vines = new Geo();
  vines.hasUv = true;
  const vc0 = C(0x4a842c), vc1 = C(0xb0d458);
  const vo = new THREE.Vector3(), vd = new THREE.Vector3(), vs = new THREE.Vector3(), vn = new THREE.Vector3(), vcol = new THREE.Color();
  const va = new THREE.Vector3(), vb = new THREE.Vector3();
  const vine = (u, y, v, len, sway = 1, lush = 1) => {
    if (len <= 0.1) return;
    const ph = R() * 6.28;
    const steps = Math.ceil(len / 0.08);
    let prev = null;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -u + Math.sin(t * 4 + ph) * 0.06, yy = y - len * t, z = v + Math.cos(t * 3 + ph) * 0.06;
      if (prev) {
        const a = vines.v(prev[0] - 0.006, prev[1], prev[2], 0, 1, 0, vc0, prev[3]), b = vines.v(prev[0] + 0.006, prev[1], prev[2], 0, 1, 0, vc0, prev[3]);
        const c = vines.v(x + 0.006, yy, z, 0, 1, 0, vc0, t * sway), d = vines.v(x - 0.006, yy, z, 0, 1, 0, vc0, t * sway);
        vines.quad(a, b, c, d);
      }
      prev = [x, yy, z, t * sway];
      const ang = i * 2.4 + ph;
      vo.set(x, yy, z);
      vn.set(Math.cos(ang) * 0.4, 1, Math.sin(ang) * 0.4).normalize();
      vcol.copy(vc0).lerp(vc1, 0.3 + R() * 0.7);
      vd.set(Math.cos(ang), -0.7, Math.sin(ang)).normalize();
      vs.set(-Math.sin(ang), 0.2, Math.cos(ang)).normalize();
      const L = (0.1 + R() * 0.06) * lush * (1 - t * 0.35);
      vines.leaf(vo, vd, vs, L, L * 0.32, vc0, vcol, vn, t * sway);
    }
  };
  // 垂落的柳叶串
  const garland = (u, y, v, s, sway = 1) => {
    const ang = R() * 6.28;
    va.set(Math.cos(ang), 0, Math.sin(ang)); vb.set(0, 1, 0);
    vo.set(-u, y - s * 0.45, v);
    vn.set(0, 1, 0);
    vcol.copy(vc0).lerp(vc1, 0.45 + R() * 0.55);
    const base = vines.p.length / 3;
    vines.card(vo, va, vb, s, s, vcol, vn, sway, 2);
    vines.s[base + 2] = vines.s[base + 3] = 0;
  };
  for (const v of []) for (let i = 0; i < 44; i++) {
    const a = 0.18 + R() * 0.64;
    const [u, y] = archPt(clamp(v, CAVE.v0, CAVE.v1), a, 0.05);
    const s = Math.abs(u) > 1.8 ? 0.7 + R() * 0.35 : 0.6 + R() * 0.4;
    garland(u, y + 0.12, v + (R() - 0.5) * 0.5, s);
  }
  // 洞口拱顶成簇的叶团
  for (let i = 0; i < 14; i++) {
    const a = 0.2 + i / 13 * 0.6;
    const [u, y] = archPt(CAVE.v1, a, 0.0);
    puff(vines, R, -u, y + 0.05, CAVE.v1 + 0.25, 0.35, 0.22, 0.3, palette(0x4a842c, 0x7cb03c, 0xb4d65a), { cards: 6, card: 0.4, core: false, sway: 0.4 });
  }
  for (let i = 0; i < 0; i++) {
    const v = lerp(CAVE.v0 + 1.5, CAVE.v1 + 0.1, R());
    const a = 0.1 + R() * 0.8;
    const [u, y] = archPt(v, a, -0.02);
    const room = y - (CAVE.floor + 2.6);
    const len = Math.abs(u) > 1.7 ? 0.8 + R() * 1.5 : Math.max(0.2, Math.min(room, 0.3 + R() * 0.7));
    vine(u, y, v, Math.min(len, y - CAVE.floor - 0.1));
  }
  for (const v of []) for (let i = 0; i < 16; i++) {
    const a = 0.12 + R() * 0.76;
    const [u, y] = archPt(clamp(v, CAVE.v0, CAVE.v1), a, 0.15);
    const len = Math.abs(u) > 1.8 ? 1.0 + R() * 1.6 : 0.3 + R() * 0.6;
    vine(u, y, v, Math.min(len, y - CAVE.floor - 0.1));
  }
  // 洞口外侧岩缝里不规则探出的零星蕨叶（打破直线排列）
  for (const [fu, fy, fv, len, dx] of [
    [-2.4, CAVE.floor + 3.4, CAVE.v0 - 1.35, 0.95, 0.55],
    [-2.1, CAVE.floor + 3.55, CAVE.v0 - 1.45, 0.72, 0.15],
    [-0.4, CAVE.floor + 4.15, CAVE.v0 - 1.55, 0.88, -0.25],
    [1.9, CAVE.floor + 3.65, CAVE.v0 - 1.25, 0.92, -0.55],
    [2.6, CAVE.floor + 2.85, CAVE.v0 - 1.45, 0.78, -0.70],
  ]) {
    vo.set(-fu, fy, fv);
    vd.set(dx, -0.15, -0.9).normalize();
    vcol.setHex(0x3a6424).lerp(C(0x6e9638), R() * 0.7);
    frond(vines, vo, vd, len, 0.48, 0.24, 1.15, vcol, 0.65);
  }
  // 洞口两侧垂下的棕榈叶
  for (const sg of []) for (let i = 0; i < 4; i++) {
    const [u, y] = archPt(CAVE.v1, sg < 0 ? 0.22 + R() * 0.1 : 0.68 + R() * 0.1, 0.1);
    vo.set(-u, y, CAVE.v1 + 0.2 + R() * 0.3);
    vd.set(sg * 0.8, 0, (R() - 0.5) * 0.8).normalize();
    vcol.copy(vc0).lerp(vc1, 0.3 + R() * 0.5);
    frond(vines, vo, vd, 0.9 + R() * 0.4, 0.55, 0.2, 1.0, vcol, 0.8);
  }
  // 贴着岩面垂下的藤蔓
  const faceAt = (a, y, d0, d1) => {
    for (let d = d0; d < d1; d += 0.08) { const [u, v] = lakePt(a, d); if (surf(u, v) >= y) return d; }
    return -1;
  };
  const drape = [];
  const ivyPal = palette(0x2c5a26, 0x5a8e34, 0xa4c858);
  for (let i = 0, made = 0; i < 800 && made < 8; i++) {
    const a = nearA(LR(), 0.4), [cu, cv] = lakeN(a);
    const d0 = cliffFoot(a, 0.5);
    if (d0 < 0) continue;
    const [fu, fv] = lakePt(a, d0);
    if (nearFalls(fu, fv, 3.0) || nearCave(fu, fv, 0.5)) continue;
    // 找一处岩台边缘
    const dTop = d0 + 0.4 + LR() * 3.0;
    const [tu, tv] = lakePt(a, dTop);
    const top = surf(tu, tv);
    if (top < G.shore + 1.8) continue;
    const len = Math.min(1.2 + LR() * 2.6, top - G.shore - 0.6);
    const strands = 3 + Math.floor(LR() * 4);
    let any = false;
    for (let s = 0; s < strands; s++) {
      const sa = a + (s - strands / 2) * 0.018 * AS;
      const sl = len * (0.5 + LR() * 0.5);
      const pts = [];
      let prevD = -1;
      for (let y = top - 0.05; y > top - sl; y -= 0.2) {
        const d = faceAt(sa, y, d0 - 1.5, dTop + 1.5);
        if (d < 0) break;
        // 藤蔓只向外垂，不钻进岩缝
        const dd = prevD < 0 ? d : Math.min(prevD, d);
        if (prevD >= 0 && d - dd > 0.5) break;
        prevD = dd;
        let fd = dd - 0.09;
        for (let k = 0; k < 14; k++) { const [qu, qv] = lakePt(sa, fd); if (surf(qu, qv) < y - 0.05) break; fd -= 0.07; }
        const [cu2, cv2] = lakePt(sa, fd);
        if (surf(cu2, cv2) >= y - 0.02) break;
        pts.push([fd, y]);
      }
      if (pts.length < 4) continue;
      any = true;
      const side = V3(cv, 0, cu);
      let prev = -1;
      pts.forEach(([d, y], k) => {
        const t = k / (pts.length - 1);
        const [u, v] = lakePt(sa, d);
        const wob = Math.sin(k * 0.7 + s) * 0.05;
        const x = -u + side.x * wob, z = v + side.z * wob;
        vn.set(cu, 0.5, -cv).normalize();
        const i0 = vines.v(x - side.x * 0.008, y, z - side.z * 0.008, vn.x, vn.y, vn.z, vc0, t * 0.3);
        vines.v(x + side.x * 0.008, y, z + side.z * 0.008, vn.x, vn.y, vn.z, vc0, t * 0.3);
        if (prev >= 0) vines.quad(prev, prev + 1, i0 + 1, i0);
        prev = i0;
        for (let l = 0; l < 2; l++) {
          const sg = (k + l) % 2 ? 1 : -1;
          vo.set(x, y - l * 0.1, z);
          vd.set(side.x * sg * 0.8 + cu * 0.15, -0.6, side.z * sg * 0.8 - cv * 0.15).normalize();
          vs.set(cu * 0.3, 1, -cv * 0.3).normalize();
          vcol.copy(vc0).lerp(vc1, 0.2 + LR() * 0.7);
          const L = (0.18 + LR() * 0.1) * (1 - t * 0.4);
          vines.leaf(vo, vd, vs, L, L * 0.36, vc0, vcol, vn, t * 0.3);
        }
        drape.push([u, y, v]);
      });
      if (s === 0) {
        const [u, v] = lakePt(sa, pts[0][0] + 0.1);
        puff(vines, LR, -u, pts[0][1] + 0.05, v, 0.45, 0.22, 0.35, ivyPal, { cards: 8, card: 0.42, core: false, sway: 0.2 });
      }
    }
    if (any) made++;
  }
  const vineMesh = new THREE.Mesh(vines.build(), leafMaterial(wind, { amp: 0.05, key: 'vine', cards: true, glow: 0.28, lake: 1 }));
  vineMesh.receiveShadow = true;
  frame.add(vineMesh);

  // ---------- 崖壁树木与灌木 ----------
  const kinds = [0, 1, 2, 3, 4].map((k) => canopyTreeGeo(k, 41 + k * 7));
  const grove = (u, v) => fbm2(u * 0.13 + 11, v * 0.13 + 5, 2);
  const ctrees = [], bushes = [];
  const treeOk = (u, v, s) => {
    if (nearCave(u, v, 1.5) || nearFalls(u, v, 4.5) || dockNear(u, v, 1.5)) return false;
    const [x, z] = G.w(u, v);
    if (!terrain.isNew(x, z)) return false;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 1.2) return false;
    if (grove(u, v) < 0.38) return false;
    return !ctrees.some((t) => Math.hypot(t[0] - u, t[2] - v) < 1.1 * (t[3] + s) + 0.4);
  };
  const plantTree = (u, v, s, kind) => {
    const [x, z] = G.w(u, v);
    const y = surf(u, v);
    let lo = y; for (let k = 0; k < 8; k++) lo = Math.min(lo, surf(u + Math.cos(k * 0.785) * 0.35 * s, v + Math.sin(k * 0.785) * 0.35 * s));
    ctrees.push([u, lo - 0.05, v, s, kind]);
    colliders.push({ type: 'circle', x, z, r: 0.28 * s, tag: 'tree' });
  };
  // 湖边低处的树，靠在崖脚，不挡住岸边小路
  for (let i = 0, n = 0; i < 3000 && n < 8; i++) {
    const a = nearA(LR(), 0.5);
    const d0 = cliffFoot(a, 0.6);
    if (d0 < 1.0) continue;
    const fd = faceAt(a, G.shore + 0.6, d0 - 2, d0 + 1);
    const [u, v] = lakePt(a, (fd < 0 ? d0 : fd) - 0.55);
    // 近处可走的岸边不种树，免得挡住镜头
    if (isHome(u, v, 15)) continue;
    const s = 0.9 + LR() * 0.5;
    if (!treeOk(u, v, s) || onRock(u, v, 0.5)) continue;
    const y = surf(u, v);
    if (y > G.shore + 0.6) continue;
    plantTree(u, v, s, n % 5); n++;
  }
  for (let i = 0; i < 8000 && ctrees.length < 56; i++) {
    const a = nearA(LR(), 0.42);
    const d0 = cliffFoot(a, 0.5);
    if (d0 < 0) continue;
    const [u, v] = lakePt(a, d0 + 2.6 + Math.pow(LR(), 1.2) * 6);
    const y = surf(u, v);
    if (y < 2.6) continue;
    const [x, z] = G.w(u, v);
    const ny = 1 / Math.sqrt(1 + ((surf(u + 0.4, v) - surf(u - 0.4, v)) / 0.8) ** 2 + ((surf(u, v + 0.4) - surf(u, v - 0.4)) / 0.8) ** 2);
    if (ny < 0.5 || terrain.normalY(x, z, 0.4) < 0.4) continue;
    // 近岸低处的树冠不伸到玩家头顶
    if (isHome(u, v, 16) && lakeD(u, v) < 4.5) continue;
    const s = (v < -6 ? 0.7 : 0.75) + LR() * (v < -6 ? 0.7 : 1.0);
    if (!treeOk(u, v, s)) continue;
    plantTree(u, v, s, Math.floor(LR() * 5));
  }
  // 湖心小岛上的树
  for (let i = 0, n = 0; i < 400 && n < 9; i++) {
    const an = LR() * 6.283, rr = LR() * 6;
    const u = ISLET.u + Math.cos(an) * rr * 1.2, v = ISLET.v + Math.sin(an) * rr * 0.8;
    if (isletD(u, v) > -1.8) continue;
    const s = 1.1 + LR() * 0.8;
    if (ctrees.some((t) => Math.hypot(t[0] - u, t[2] - v) < 1.3 * (t[3] + s))) continue;
    plantTree(u, v, s, n % 5); n++;
  }
  for (let i = 0, n = 0; i < 400 && n < 26; i++) {
    const an = LR() * 6.283, rr = 2 + LR() * 8;
    const u = ISLET.u + Math.cos(an) * rr, v = ISLET.v + Math.sin(an) * rr;
    const id = isletD(u, v);
    if (id > -0.8 || id < -5) continue;
    bushes.push([u, surf(u, v) - 0.15, v, 0.7 + LR() * 0.8]); n++;
  }
  // 崖顶上成团的灌木
  const flatAt = (u, v) => 1 / Math.sqrt(1 + ((surf(u + 0.3, v) - surf(u - 0.3, v)) / 0.6) ** 2 + ((surf(u, v + 0.3) - surf(u, v - 0.3)) / 0.6) ** 2);
  for (let i = 0, n = 0; i < 14000 && n < 340; i++) {
    const a = nearA(R(), 0.4), d0 = cliffFoot(a, 0.5);
    if (d0 < 0) continue;
    const [cu, cv] = lakePt(a, d0 + 2.2 + R() * 5);
    if (grove(cu + 3, cv - 2) < 0.38) continue;
    for (let k = 0; k < 4; k++) {
      const u = cu + (R() - 0.5) * 2.4, v = cv + (R() - 0.5) * 2.4;
      if (nearCave(u, v) || nearFalls(u, v, 3.0) || dockNear(u, v, 0.8)) continue;
      const [x, z] = G.w(u, v);
      if (!terrain.isNew(x, z)) continue;
      const ti = trailInfo(x, z); if (ti.d < ti.w + 0.5) continue;
      const y = surf(u, v);
      if (y < G.shore + 0.5 || flatAt(u, v) < 0.55) continue;
      bushes.push([u, y - 0.2, v, 0.9 + R() * 1.0]); n++;
    }
  }
  for (let i = 0; i < 60; i++) {
    const v = lerp(CAVE.v0, CAVE.v1 + 0.4, (i % 10) / 9 + (R() - 0.5) * 0.08), u = lerp(-3.4, 3.4, Math.floor(i / 10) / 5) + (R() - 0.5) * 0.8;
    const roof = CAVE.floor + CAVE.height + 1.9 - Math.abs(u) * 0.4;
    bushes.push([u, Math.max(roof, surf(u, v)) - 0.3, v, 1.1 + R() * 0.5]);
  }
  const farTrees = [];
  for (const sg of [-1, 1]) for (let k = 0; k < 4; k++) {
    const [u, v] = FALLS.p(sg * (3.8 + k * 0.4), 1.4 + k * 1.2);
    farTrees.push([u, surf(u, v) - 0.3, v, 1.2 + R() * 0.5]);
  }
  for (let k = -2; k <= 2; k++) { const [u, v] = FALLS.p(k * 1.4, 4.6); farTrees.push([u, surf(u, v) - 0.3, v, 1.6]); }
  // 外崖上的绿意
  const R2 = rng(4242);
  for (let i = 0, n = 0; i < 12000 && n < 120; i++) {
    const a = nearA(R2(), 0.45);
    const [u, v] = lakePt(a, 6 + R2() * 9);
    const [x, z] = G.w(u, v), y = terrain.at(x, z);
    if (y < 0.6 || !terrain.isNew(x, z)) continue;
    if (Math.abs(u) < 4.5 && v < CAVE.v1 + 2) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.8) continue;
    if (terrain.normalY(x, z, 0.3) > 0.85 && R2() < 0.5) continue;
    if (grove(u - 7, v + 4) < 0.42 && R2() < 0.7) continue;
    bushes.push([u, Math.max(y, rockTop.at(x, z)) - 0.3, v, 1.1 + R2() * 1.0]); n++;
  }
  // 新旧岛屿衔接处的灌木
  for (let i = 0, n = 0; i < 3000 && n < 70; i++) {
    const x = 4 + R2() * 14, z = -16 + R2() * 13;
    if (!terrain.isNew(x, z) || terrain.base.at(x, z) > -0.2) continue;
    const y = terrain.at(x, z);
    if (y < 0.7) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.8) continue;
    const [u, v] = G.l(x, z);
    if (Math.abs(u) < CAVE.half + 1.2 && v > CAVE.v0 - 3) continue;
    if (lakeD(u, v) < 4) continue;
    bushes.push([u, y - 0.2, v, 0.8 + R2() * 0.8]); n++;
  }
  for (const sg of [-1, 1]) for (let k = 0; k < 12; k++) {
    const v = lerp(CAVE.v0 - 0.4, CAVE.v1, R2());
    const u = sg * (CAVE.half + 2.8 + R2() * 0.8);
    bushes.push([u, CAVE.floor + R2() * 3.4, v, 1.1 + R2() * 0.7]);
  }
  // 崖脚成团的灌丛
  const footC = [];
  for (let i = 0, n = 0; i < 5000 && n < 130; i++) {
    const a = nearA(LR(), 0.4);
    const d0 = cliffFoot(a, 0.5);
    if (d0 < 0.9) continue;
    const [fu, fv] = lakePt(a, d0);
    if (grove(fu + 1, fv + 8) < 0.38 || footC.some(([p0, p1]) => Math.hypot(p0 - fu, p1 - fv) < 2.6)) continue;
    footC.push([fu, fv]);
    const big = 0.6 + LR() * 0.9, cnt = 2 + Math.floor(LR() * 4);
    for (let k = 0; k < cnt; k++) {
      const aa = a + (LR() - 0.5) * 0.14 * AS;
      const fd = faceAt(aa, G.shore + 0.5, d0 - 2, d0 + 1);
      const [u, v] = lakePt(aa, (fd < 0 ? d0 : fd) - 0.15 - LR() * 0.3);
      if (nearCave(u, v, 0.3) || nearFalls(u, v, 3.0) || dockNear(u, v, 0.9)) continue;
      if (u < -2 && u > -16 && v < -4 && d0 < 2.2) continue;
      const y = surf(u, v);
      if (y > G.shore + 1.2) continue;
      const walk = isHome(u, v, 15);
      if (walk && d0 < 1.8) continue;
      bushes.push([u, y - 0.15, v, walk ? 0.4 + LR() * 0.5 : (k ? 0.45 + LR() * 0.8 : 1.0 + LR() * 0.6) * big]); n++;
    }
  }
  // 岩台上成簇的灌木
  for (const [lu, ly, lv, ls] of ledges) {
    if (LR() < 0.15 || dockNear(lu, lv, 1.0) || nearCave(lu, lv, 0.3)) continue;
    if (nearFalls(lu, lv, 2.8)) continue;
    if (!isHome(lu, lv, 45)) { if (LR() < 0.25) { const y = surf(lu, lv); if (Math.abs(y - ly) < 1.2) farTrees.push([lu, y - 0.3, lv, 0.7 + LR() * 0.5]); } continue; }
    if (grove(lu + 5, lv + 1) < 0.36) continue;
    const y = surf(lu, lv);
    if (y < G.shore + 0.5 || Math.abs(y - ly) > 0.6 || flatAt(lu, lv) < 0.45) continue;
    const n = 1 + Math.floor(LR() * 3);
    for (let k = 0; k < n; k++) {
      const u = lu + (LR() - 0.5) * 1.0 * ls, v = lv + (LR() - 0.5) * 0.8 * ls;
      const yy = surf(u, v);
      if (Math.abs(yy - y) > 0.5 || nearFalls(u, v, 2.6)) continue;
      bushes.push([u, yy - 0.2, v, 0.7 + LR() * 0.7]);
    }
  }
  // 瀑布两侧岩顶上的绿植
  for (const sg of [-1, 1]) for (let k = 0, m = 0; k < 200 && m < 10; k++) {
    const [u, v] = FALLS.p(sg * (3.2 + LR() * 3.8), 0.2 + LR() * 3.0);
    const y = surf(u, v);
    if (y < G.shore + 0.3 || flatAt(u, v) < 0.6) continue;
    farTrees.push([u, y - 0.3, v, 0.8 + LR() * 0.6]); m++;
  }
  const setL = ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(-u, y, v), q, sc.setScalar(s)); };
  const tint = (im, i, k = 1) => { const t = LR(); im.setColorAt(i, new THREE.Color(1 + (t - 0.5) * 0.3 * k, 1 + (t - 0.5) * 0.14 * k, 1 - (t - 0.5) * 0.25 * k)); };
  const barkM = solidMaterial('lakeBark', { strata: 0.6, bark: 1, lake: 3 });
  const crownM = leafMaterial(wind, { amp: 0.06, key: 'ctree', cards: true, lake: 2, map: dabTexture() });
  kinds.forEach((T, k) => {
    const list = ctrees.filter((t) => t[4] === k);
    const ry = list.map(() => LR() * 6.28), sy = list.map(() => 0.9 + LR() * 0.25);
    const setT = ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, ry[i]); m.compose(p.set(-u, y, v), q, sc.set(s, s * sy[i], s)); };
    frame.add(instanced(T.trunk, barkM, list, setT, { cast: true }));
    frame.add(instanced(T.leaves, crownM, list, (t, i, m, im) => { setT(t, i, m); tint(im, i); }, { cast: true }));
  });
  const entryBushes = [
    [-3.9, CAVE.v0 - 2.2, 1.35, 0], [-5.3, CAVE.v0 - 3.1, 1.65, 0], [-6.8, CAVE.v0 - 3.9, 1.7, 0],
    [-8.1, CAVE.v0 - 4.4, 1.55, 0], [-4.4, CAVE.v0 - 1.0, 1.35, 1.7], [-5.8, CAVE.v0 - 1.7, 1.5, 1.1],
    [-2.4, CAVE.v0 - 0.2, 1.3, CAVE.height + 1.1], [0.0, CAVE.v0 - 0.1, 1.45, CAVE.height + 1.35],
    [2.5, CAVE.v0 - 0.2, 1.3, CAVE.height + 1.05], [4.1, CAVE.v0 - 2.0, 1.4, 0], [5.4, CAVE.v0 - 2.9, 1.45, 0],
  ];
  const entryBushPts = entryBushes.map(([eu, ev, es, dy]) => [eu, (dy > 2 ? CAVE.floor + dy : Math.max(hAt(eu, ev), CAVE.floor) + dy) - 0.15, ev, es]).filter(([u, , v]) => {
    const [x, z] = G.w(u, v);
    return Math.hypot(x - 2.5, z + 14.5) > 3.6;
  });
  const entryBushM = leafMaterial(wind, { amp: 0.04, key: 'ebush', cards: true, lake: 2, map: dabTexture() });
  for (let bk = 0; bk < 2; bk++) {
    const sub = entryBushPts.filter((_, i) => i % 2 === bk);
    frame.add(instanced(meadowBushGeo(bk, 131 + bk * 17), entryBushM, sub, ([u, y, v, sc0], i, m, im) => {
      q.setFromAxisAngle(Y, LR() * 6.28); m.compose(p.set(-u, y, v), q, sc.set(sc0 * 1.15, sc0 * 0.9, sc0)); tint(im, i, 0.65);
    }, { cast: true }));
  }
  const bushM = leafMaterial(wind, { amp: 0.04, key: 'gbush', cards: true, lake: 2, map: dabTexture() });
  for (let k = 0; k < 4; k++) frame.add(instanced(canopyBushGeo(k, 61 + k), bushM, bushes.filter((_, i) => i % 4 === k), ([u, y, v, s], i, m, im) => {
    q.setFromAxisAngle(Y, LR() * 6.28); m.compose(p.set(-u, y, v), q, sc.set(s * (1.0 + LR() * 0.4), s * (0.8 + LR() * 0.5), s)); tint(im, i, 0.7);
  }, { cast: true }));

  // 远岸的树林：多树形、错落成团、非均匀缩放与丰富色相变化
  const FR = rng(2828);
  for (let i = 0, n = 0; i < 20000 && n < 560; i++) {
    const a = FR() * 6.283 - Math.PI;
    const d0 = cliffFoot(a, 0.5);
    if (d0 < 0) continue;
    const [pu, pv] = lakePt(a, d0);
    if (isHome(pu, pv, 36)) continue;
    const S = cliffScale(pu, pv);
    const low = rimCliff(a) < 0.6;
    const [cu, cv] = lakePt(a, low ? d0 + 0.6 + FR() * 20 : d0 + 2.5 * S + FR() * 11 * S);
    if (grove(cu * 0.36, cv * 0.36) < 0.38) continue;
    const clusterN = 2 + Math.floor(FR() * 6);
    const spread = 5.5 + FR() * 7.5;
    for (let k = 0; k < clusterN && n < 560; k++) {
      const u = cu + (FR() - 0.5) * spread, v = cv + (FR() - 0.5) * spread;
      if (nearFalls(u, v, 3.2) || nearCave(u, v, 2) || lakeD(u, v) < 1.6 + 4 * rimBeach(a)) continue;
      const [x, z] = G.w(u, v);
      if (!terrain.isNew(x, z)) continue;
      const y = surf(u, v);
      if (y < G.shore + 0.5 || terrain.normalY(x, z, 1.0) < 0.58) continue;
      const s = 0.75 + Math.pow(FR(), 1.2) * 0.78;
      const minGap = 2.0 + s * 0.65;
      if (farTrees.some((t) => Math.abs(t[0] - u) < minGap && Math.hypot(t[0] - u, t[2] - v) < minGap)) continue;
      farTrees.push([u, y - 0.32, v, s]); n++;
    }
  }
  // 远岸崖脚的树（错落疏密，不排成一列）
  for (let i = 0, n = 0; i < 3000 && n < 70; i++) {
    const a = FR() * 6.283 - Math.PI;
    const d0 = cliffFoot(a, 0.6);
    if (d0 < 1.5) continue;
    const [u, v] = lakePt(a, d0 - 0.5 - FR() * 1.2);
    if (isHome(u, v, 36) || nearFalls(u, v, 4.5) || lakeD(u, v) < 0.9) continue;
    if (grove(u * 0.5 + 3, v * 0.5 - 2) < 0.42) continue;
    const y = surf(u, v);
    if (y > G.shore + 0.9) continue;
    if (farTrees.some((t) => Math.hypot(t[0] - u, t[2] - v) < 2.2)) continue;
    farTrees.push([u, y - 0.25, v, 0.76 + FR() * 0.68]); n++;
  }
  const farEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  for (let k = 0; k < 6; k++) {
    const T = farTreeGeo(k, 90 + k * 7);
    const list = farTrees.filter((_, i) => (i * 5 + k) % 6 === 0);
    const ry = list.map(() => FR() * 6.28);
    const tx = list.map(() => (FR() - 0.5) * 0.08);
    const tz = list.map(() => (FR() - 0.5) * 0.08);
    const sx = list.map(() => 0.88 + FR() * 0.26);
    const sy = list.map(() => 0.84 + FR() * 0.34);
    const sz = list.map(() => 0.88 + FR() * 0.26);
    const setT = ([u, y, v, s], i, m) => {
      farEuler.set(tx[i], ry[i], tz[i]);
      q.setFromEuler(farEuler);
      m.compose(p.set(-u, y, v), q, sc.set(s * sx[i], s * sy[i], s * sz[i]));
    };
    frame.add(instanced(T.trunk, barkM, list, setT));
    frame.add(instanced(T.leaves, crownM, list, (t, i, m, im) => { setT(t, i, m); tint(im, i, 1.45); }));
  }

  // 洞壁脚下与岸边的蕨类
  const ferns = [];
  for (let i = 0; i < 30; i++) {
    const sg = i % 2 ? 1 : -1, u = sg * (2.05 + R() * 0.4), v = lerp(CAVE.v0 - 0.6, CAVE.v1 + 1.4, R());
    ferns.push([u, hAt(u, v) - 0.02, v, 0.7 + R() * 0.5]);
  }
  for (let i = 0; i < 80; i++) {
    const [u, v] = lakePt(nearA(R(), 0.3), 0.8 + R() * 1.5);
    if (dockNear(u, v, 0.4) || nearCave(u, v, 0) || nearFalls(u, v, 3)) continue;
    const y = hAt(u, v);
    if (y > G.shore + 0.4 || onRock(u, v, 0.3) || surf(u, v) > y + 0.08) continue;
    if (u < -2 && u > -16 && v < -4) continue;
    ferns.push([u, y - 0.02, v, 0.9 + R() * 0.8]);
  }
  frame.add(instanced(fernGeo(), leafMaterial(wind, { amp: 0.04, key: 'fern', cards: true, glow: 0.15, lake: 1 }), ferns, setL));
  const palms = [];

  // 烘焙泻湖的接触阴影、地面高度、树冠投影与荷叶阴影
  {
    const N = LAKE_AO_N, S = 52 / N;
    const occ = new Float32Array(N * N), shd = new Float32Array(N * N), lil = new Float32Array(N * N);
    const splat = (arr, u, v, r, k) => {
      const i0 = Math.max(0, Math.floor((u - r + 26) / S)), i1 = Math.min(N - 1, Math.ceil((u + r + 26) / S));
      const j0 = Math.max(0, Math.floor((v - r + 26) / S)), j1 = Math.min(N - 1, Math.ceil((v + r + 26) / S));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const d = Math.hypot(i * S - 26 + S / 2 - u, j * S - 26 + S / 2 - v) / r;
        if (d < 1) { const q = j * N + i; arr[q] = Math.max(arr[q], k * (1 - ss(d, 0.35, 1))); }
      }
    };
    for (const [u, v, r] of shoreRocks) splat(occ, u, v, r * 1.35 + 0.12, 0.6);
    // 沿晨光方向投下的树影与崖影
    const sd = new THREE.Vector3(...TIME_PRESETS.morning.sun).normalize();
    const su = sd.x * G.rx + sd.z * G.rz, sv = sd.x * G.fx + sd.z * G.fz, sl = Math.hypot(su, sv);
    const du = su / sl, dv = sv / sl, slope = 0.85;
    const cast = (u, y, v, r, k) => {
      for (let s = 0; s < 14; s += 0.25) {
        const pu = u - du * s, pv = v - dv * s, py = y - s * slope;
        const gy = Math.max(surf(pu, pv), G.water);
        if (py <= gy + 0.1) { splat(shd, pu, pv, r, k); return; }
      }
    };
    for (const [u, y, v, s] of ctrees) { splat(occ, u, v, 0.6 * s + 0.3, 0.8); cast(u, y + 2.8 * s, v, 1.7 * s, 1); cast(u, y + 1.2 * s, v, 0.35 * s, 0.8); }
    for (const [u, y, v, s] of bushes) { splat(occ, u, v, 0.7 * s + 0.2, 0.55); cast(u, y + 0.5 * s, v, 0.7 * s, 0.7); }
    for (const [u, v, r, top] of shoreRocks) if (r > 0.3) cast(u, top - r * 0.3, v, r * 0.9, 0.7);
    const H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = Math.max(surf(i * S - 26 + S / 2, j * S - 26 + S / 2), G.water);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const q = j * N + i, h0 = H[q] + 0.15;
      for (let s = 0.6; s < 12; s += 0.4) {
        const ii = Math.round(i + du * s / S), jj = Math.round(j + dv * s / S);
        if (ii < 0 || jj < 0 || ii >= N || jj >= N) break;
        if (H[jj * N + ii] > h0 + s * slope) { shd[q] = Math.max(shd[q], 0.9); break; }
      }
    }
    const bl = new Float32Array(N * N);
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const q = j * N + i; bl[q] = (shd[q] * 2 + shd[q - 1] + shd[q + 1] + shd[q - N] + shd[q + N]) / 6; }
    shd.set(bl);
    for (let pass = 0; pass < 2; pass++) { for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const q = j * N + i; bl[q] = (shd[q] * 2 + shd[q - 1] + shd[q + 1] + shd[q - N] + shd[q + N]) / 6; } shd.set(bl); }
    for (const l of Object.values(plants)) for (const [u, , v, s] of l) splat(occ, u, v, 0.35 * s + 0.1, 0.4);
    for (const [u, , v] of shrubs) splat(occ, u, v, 0.7, 0.5);
    for (const [u, v, s] of pads) splat(lil, u + 0.06, v + 0.04, 0.3 * s * 1.35, 1);
    for (const r of DOCK.rects) for (let u = r.u0; u <= r.u1; u += 0.4) for (let v = r.v0; v <= r.v1; v += 0.4) { splat(shd, u - du * 0.5, v - dv * 0.5, 0.9, 0.6); splat(occ, u, v, 0.5, 0.5); }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const u = i * S - 26 + S / 2, v = j * S - 26 + S / 2, q = j * N + i;
      const h = surf(u, v);
      // 地形凹陷处的环境遮蔽
      let cav = 0;
      for (let k = 0; k < 6; k++) { const an = k * 1.047; cav += Math.max(0, surf(u + Math.cos(an) * 1.2, v + Math.sin(an) * 1.2) - h); }
      const o = Math.max(occ[q], clamp(cav / 6 / 2.0, 0, 0.45));
      lakeAOData[q * 4] = o * 255;
      lakeAOData[q * 4 + 1] = clamp((h + 1) / 20, 0, 1) * 255;
      lakeAOData[q * 4 + 2] = shd[q] * 255;
      lakeAOData[q * 4 + 3] = lil[q] * 255;
    }
    lakeAOTex.needsUpdate = true;

    // 整座大湖的粗略光影
    const FN = LAKE_FAR_N, FSs = LAKE_FAR_S / FN;
    const fu0 = LAKE.cu - LAKE_FAR_S / 2, fv0 = LAKE.cv - LAKE_FAR_S / 2;
    const FH = new Float32Array(FN * FN), FSh = new Float32Array(FN * FN), FO = new Float32Array(FN * FN);
    for (let j = 0; j < FN; j++) for (let i = 0; i < FN; i++) FH[j * FN + i] = surf(fu0 + (i + 0.5) * FSs, fv0 + (j + 0.5) * FSs);
    const fsplat = (arr, u, v, r, k) => {
      const i0 = Math.max(0, Math.floor((u - r - fu0) / FSs)), i1 = Math.min(FN - 1, Math.ceil((u + r - fu0) / FSs));
      const j0 = Math.max(0, Math.floor((v - r - fv0) / FSs)), j1 = Math.min(FN - 1, Math.ceil((v + r - fv0) / FSs));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const d = Math.hypot(fu0 + (i + 0.5) * FSs - u, fv0 + (j + 0.5) * FSs - v) / r;
        if (d < 1) { const q = j * FN + i; arr[q] = Math.max(arr[q], k * (1 - ss(d, 0.35, 1))); }
      }
    };
    for (const [u, y, v, s] of [...ctrees, ...farTrees]) {
      fsplat(FO, u, v, 0.8 * s + 0.4, 0.7);
      const o = 2.8 * s / slope;
      fsplat(FSh, u - du * o, v - dv * o, 1.7 * s, 0.9);
    }
    for (const [u, , v, s] of bushes) fsplat(FO, u, v, 0.7 * s + 0.4, 0.5);
    for (let j = 0; j < FN; j++) for (let i = 0; i < FN; i++) {
      const q = j * FN + i, h = FH[q], h0 = Math.max(h, G.water) + 0.3;
      for (let s = 1.2; s < 30; s += 1.2) {
        const ii = Math.round(i + du * s / FSs), jj = Math.round(j + dv * s / FSs);
        if (ii < 0 || jj < 0 || ii >= FN || jj >= FN) break;
        if (FH[jj * FN + ii] > h0 + s * slope) { FSh[q] = Math.max(FSh[q], 0.85); break; }
      }
    }
    const fb = new Float32Array(FN * FN);
    for (let pass = 0; pass < 2; pass++) { for (let j = 1; j < FN - 1; j++) for (let i = 1; i < FN - 1; i++) { const q = j * FN + i; fb[q] = (FSh[q] * 2 + FSh[q - 1] + FSh[q + 1] + FSh[q - FN] + FSh[q + FN]) / 6; } FSh.set(fb); }
    for (let j = 0; j < FN; j++) for (let i = 0; i < FN; i++) {
      const q = j * FN + i, h = FH[q];
      let cav = 0;
      if (i > 1 && j > 1 && i < FN - 2 && j < FN - 2) for (const o of [2, -2, 2 * FN, -2 * FN]) cav += Math.max(0, FH[q + o] - h);
      lakeFarData[q * 4] = Math.max(FO[q], clamp(cav / 4 / 2.0, 0, 0.45)) * 255;
      lakeFarData[q * 4 + 1] = clamp((h + 1) / 64, 0, 1) * 255;
      lakeFarData[q * 4 + 2] = FSh[q] * 255;
    }
    lakeFarTex.needsUpdate = true;
  }

  // ---------- 体积光束 ----------
  const rayMat = new THREE.ShaderMaterial({
    uniforms: { ...U, uA: { value: 0.3 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uA, uTime; uniform vec3 uSunC; varying vec2 vUv;
      void main(){ float x = abs(vUv.x - .5) * 2.;
        float edge = exp(-x * x * 3.5) * (1. - smoothstep(.7, 1., x));
        float streak = .85 + .15 * sin(vUv.x * 9. + uTime * .25) * sin(vUv.x * 4. - uTime * .15);
        float along = smoothstep(0., .4, vUv.y) * smoothstep(1., .55, vUv.y);
        float a = edge * along * streak * uA;
        gl_FragColor = vec4(mix(vec3(1., .88, .62), uSunC, .4) * a, a); }`,
  });
  const rays = [];
  for (let i = 0; i < 9; i++) {
    const len = 16 * FS, w = (1.4 + R() * 1.4) * FS;
    const geo = new THREE.PlaneGeometry(w, len, 1, 1);
    const P = geo.attributes.position;
    for (let k = 0; k < P.count; k++) if (P.getY(k) < 0) P.setX(k, P.getX(k) * 1.7);
    const [u, v] = FALLS.p(-6 + i * 1.5 + R() * 0.6, -3 - (i % 3) * 2 - R());
    for (const ry of [0, 1.1]) {
      const m = new THREE.Mesh(geo, rayMat);
      m.position.set(-u, G.water + 6.5 * FS, v);
      m.rotation.set(0, ry, 0.5, 'YXZ');
      m.renderOrder = 6; frame.add(m); rays.push(m);
    }
  }
  // 光尘
  const MN = 240, mp = new Float32Array(MN * 3), ms = new Float32Array(MN);
  for (let i = 0; i < MN; i++) { mp.set([(R() - 0.5) * 20, G.water + 0.4 + R() * 7, -16 + R() * 26], i * 3); ms[i] = R(); }
  const mg = new THREE.BufferGeometry();
  mg.setAttribute('position', new THREE.BufferAttribute(mp, 3)); mg.setAttribute('aSeed', new THREE.BufferAttribute(ms, 1));
  const motes = new THREE.Points(mg, new THREE.ShaderMaterial({
    uniforms: { ...U, uPx: { value: Math.min(devicePixelRatio, 2) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uPx; attribute float aSeed; varying float vA;
      void main(){ vec3 p = position; float t = uTime * (.2 + aSeed * .3) + aSeed * 40.;
        p += vec3(sin(t) * .6, sin(t * .7) * .4, cos(t * .8) * .6);
        vec4 mv = modelViewMatrix * vec4(p, 1.); float d = -mv.z;
        vA = (.5 + .5 * sin(t * 2.)) * smoothstep(.5, 2., d) * (1. - smoothstep(22., 36., d));
        gl_PointSize = clamp(14. * uPx * 2. / max(d, .5), 1., 8. * uPx); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uDusk; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(0., 1., r)) * vA * .7 * (1. - uDusk * .6); gl_FragColor = vec4(1., .86, .55, a); }`,
  }));
  motes.frustumCulled = false; motes.renderOrder = 6; frame.add(motes);

  // ---------- 蓝蝴蝶 ----------
  const flies = [];
  const homes = [[-1.3, 2.6, CAVE.v1 + 0.6], [1.5, 2.2, CAVE.v1 + 1.2], [-7.5, 1.0, -10.3], [-4.2, 1.1, -7.0], [-10.5, 1.2, -11.5], [0.2, 2.8, CAVE.v0 + 1.5], [-5.5, 0.9, -9.0]];
  homes.forEach(([u, y, v], i) => {
    const { m, U } = makeButterfly(i % 3 === 2 ? 'blue' : 'morpho', wind, i * 1.3); m.scale.setScalar(1.3); frame.add(m);
    let fu = u, fv = v, fy = G.shore + y;
    const ok = () => {
      for (let t = 0; t < 30; t += 0.3) {
        const a = t * 0.4 + i * 2.1, pu = fu - (Math.sin(a) * 0.6 + Math.sin(a * 2.3) * 0.15), pv = fv + Math.cos(a * 0.8) * 0.5;
        const [x, z] = G.w(pu, pv);
        if (onDock(x, z, 0.3) && fy < DOCK.y + 1.1) return false;
        if ((pv < CAVE.v1 + 2.5 && Math.abs(pu) < CAVE.half + 2 ? hAt(pu, pv) : surf(pu, pv)) > fy - 0.5) return false;
        if (ctrees.some((t) => Math.hypot(t[0] - pu, t[2] - pv) < 2.6 * t[3] && fy > t[1] + 0.8 * t[3] && fy < t[1] + 5.5 * t[3])) return false;
        if (bushes.some((b) => Math.hypot(b[0] - pu, b[2] - pv) < 0.9 * b[3] && fy < b[1] + 1.1 * b[3] + 0.3)) return false;
        if (Math.abs(pu) < CAVE.half + 0.5 && pv < CAVE.v1 + 0.3 && (Math.abs(pu) > CAVE.half - 0.6 || fy > CAVE.floor + CAVE.height - 0.8)) return false;
      }
      return true;
    };
    for (let s = 1; s < 60 && !ok(); s++) { fu = u + Math.cos(s * 2.4) * s * 0.06; fv = v + Math.sin(s * 2.4) * s * 0.06; }
    flies.push({ m, U, u: fu, y: fy, v: fv, i });
  });

  // ---------- 跃水小鱼 ----------
  const fishMat = matte(new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0x303840 }));
  fishMat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, paintU); sh.fragmentShader = 'uniform vec3 uPaintFill;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', PAINT_LIGHT + GOUACHE_GLSL + '\n#include <opaque_fragment>'); matteShader(sh); };
  fishMat.customProgramCacheKey = () => 'fish-v14';
  const fishGeo = fishGeometry({ len: 0.2, wid: 0.022, hgt: 0.036, body: 0xc4ccd2, fin: 0x9aa6ae, finK: 0.8, seg: 14, rad: 10 });
  { const cA = fishGeo.attributes.color, pA = fishGeo.attributes.position; for (let i = 0; i < cA.count; i++) if (pA.getY(i) > 0.012) cA.setXYZ(i, cA.getX(i) * 0.55, cA.getY(i) * 0.65, cA.getZ(i) * 0.72); }
  fishMat.side = THREE.DoubleSide;
  const fishes = [];
  const ringMat = () => new THREE.MeshBasicMaterial({ color: 0xe8fff8, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const ringG = new THREE.RingGeometry(0.6, 1, 32, 4).rotateX(-Math.PI / 2);
  {
    const P = ringG.attributes.position, col = new Float32Array(P.count * 4);
    for (let i = 0; i < P.count; i++) {
      const r = Math.hypot(P.getX(i), P.getZ(i)), an = Math.atan2(P.getZ(i), P.getX(i));
      const k = Math.sin(Math.PI * clamp((r - 0.6) / 0.4, 0, 1)) * (0.55 + 0.45 * Math.sin(an * 3 + 1));
      col.set([1, 1, 1, k], i * 4);
    }
    ringG.setAttribute('color', new THREE.BufferAttribute(col, 4));
  }
  const dropG = new THREE.SphereGeometry(0.015, 5, 4);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xeafcff, transparent: true, opacity: 0.85 });
  leap.forEach(([u, v], i) => {
    const f = new THREE.Mesh(fishGeo, fishMat); f.visible = false; frame.add(f);
    const rings = [0, 1].map(() => { const r = new THREE.Mesh(ringG, ringMat()); r.renderOrder = 4; frame.add(r); return r; });
    const drops = Array.from({ length: 6 }, () => { const d = new THREE.Mesh(dropG, dropMat); d.visible = false; frame.add(d); return d; });
    fishes.push({ f, rings, drops, u, v, i, period: 5 + i * 1.3, off: i * 1.7, dir: R() * 6.28 });
  });

  const life = createLagoonLife({ frame, wind, hAt, pads, rocks: shoreRocks });

  // 湖心远处漂浮的莲灯靶
  const target = new THREE.Group();
  {
    const tc = new Craft();
    tc.coil(0, 0.04, 0, 0.75, 1, 0, 0.05, 0xc89a5a);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; tc.ball(0.12, 0xf4a0c0, Math.cos(a) * 0.75, 0.1, Math.sin(a) * 0.75, 1.4, 0.6, 1, 6); }
    tc.cyl(0.12, 0.14, 0.22, 0xffd890, 0, 0.16, 0, 10);
    target.add(tc.build('soft', { cast: false }));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xffd080, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.y = 0.2; glow.scale.setScalar(0.9); target.add(glow);
    target.position.copy(G.v3(TARGET[0], G.water + 0.02, TARGET[1]));
    out.add(target);
  }
  let targetHit = -99, now = 0;
  const hitTarget = () => { targetHit = now; };

  function setTime(k) {
    const t = TIME_PRESETS[k];
    U.uDusk.value = t.dusk || 0;
    U.uSun.value.set(...t.sun).normalize();
    U.uSunC.value.set(t.sunColor);
    U.uTop.value.set(t.top); U.uHor.value.set(t.horizon);
    rayMat.uniforms.uA.value = k === 'dusk' ? 0.1 : k === 'noon' ? 0.18 : 0.24;
    for (const m of mist) m.s.material.color.set(k === 'dusk' ? 0xffd0b0 : 0xf4fbff);
    halo.material.color.set(k === 'dusk' ? 0xffd0b0 : 0xffffff);
    caveU.uCaveDusk.value = t.dusk || 0; caveU.uCaveSun.value.set(t.sunColor);
  }
  setTime('morning');

  function update(t) {
    now = t;
    caveU.uCaveT.value = t;
    life.update(t);
    const ht = t - targetHit, bounce = ht < 1.5 ? Math.sin(ht * 12) * (1 - ht / 1.5) : 0;
    target.position.y = G.water + 0.02 + Math.sin(t * 1.4) * 0.015 + Math.abs(bounce) * 0.08;
    target.rotation.y = t * 0.15 + bounce * 0.4;
    for (const m of mist) {
      const l = (t * 0.22 + m.ph) % 1;
      m.s.position.set(m.base.x + (m.ox * (0.5 + l * 0.9) - fwx * l * 2.2) * FS, m.base.y + (0.5 + l * 2.4) * FS, m.base.z + (m.oz * (0.5 + l * 0.9) - fwz * l * 2.2) * FS);
      m.s.scale.setScalar(m.sz * (0.5 + l * 1.0) * FS);
      m.s.material.opacity = Math.sin(l * Math.PI) * 0.045;
    }
    for (const b of flies) {
      const a = t * 0.4 + b.i * 2.1;
      const x = -b.u + Math.sin(a) * 0.6 + Math.sin(a * 2.3) * 0.15, z = b.v + Math.cos(a * 0.8) * 0.5;
      const y = b.y + Math.sin(t * 1.3 + b.i) * 0.18 + Math.sin(t * 5 + b.i) * 0.02;
      const nx = -b.u + Math.sin(a + 0.05) * 0.6 + Math.sin((a + 0.05) * 2.3) * 0.15, nz = b.v + Math.cos((a + 0.05) * 0.8) * 0.5;
      b.U.uFlap.value = 1 - ss(Math.sin(t * 0.7 + b.i * 1.7), 0.6, 0.9);
      b.m.position.set(x, y, z);
      b.m.rotation.set(-0.25, Math.atan2(nx - x, nz - z), 0, 'YXZ');
    }
    for (const F of fishes) {
      const cyc = (t + F.off) / F.period, n = Math.floor(cyc), lt = (cyc - n) * F.period;
      const dir = F.dir + n * 1.9, dx = Math.cos(dir), dz = Math.sin(dir), L = 0.7, D = 0.8;
      const x0 = -F.u - dx * L / 2, z0 = F.v - dz * L / 2;
      const s = lt / D;
      F.f.visible = s < 1;
      if (s < 1) {
        F.f.position.set(x0 + dx * L * s, G.water - 0.05 + Math.sin(s * Math.PI) * 0.45, z0 + dz * L * s);
        F.f.rotation.set(-Math.cos(s * Math.PI) * 1.0, Math.atan2(dx, dz), 0, 'YXZ');
      }
      F.rings.forEach((r, k) => {
        const rt = lt - k * D;
        const on = rt > 0 && rt < 1.4;
        r.visible = on;
        if (!on) return;
        r.position.set(x0 + dx * L * k, G.water + 0.025, z0 + dz * L * k);
        r.scale.setScalar(0.05 + rt * 0.35);
        r.material.opacity = (1 - rt / 1.4) * 0.28;
      });
      const dt2 = lt < D ? lt : lt - D, kk = lt < D ? 0 : 1;
      F.drops.forEach((d, j) => {
        d.visible = dt2 < 0.45;
        if (!d.visible) return;
        const a = j / 6 * 6.28;
        d.position.set(x0 + dx * L * kk + Math.cos(a) * dt2 * 0.4, G.water + dt2 * 1.4 - dt2 * dt2 * 3.2, z0 + dz * L * kk + Math.sin(a) * dt2 * 0.4);
      });
    }
  }
  update(0);

  // 镜头遮挡：山洞岩体
  function occludes(p) {
    const [u, v] = G.l(p.x, p.z);
    if (v < CAVE.v0 - 0.6 || v > CAVE.v1 + 0.6) return false;
    const au = Math.abs(u), y = p.y - CAVE.floor;
    if (au > CAVE.half + 2.4 || y > CAVE.height + 2.2 || y < -0.5) return false;
    const inside = (au / (CAVE.half - 0.2)) ** 2 + (Math.max(0, y) / (CAVE.height - 0.25)) ** 2;
    return inside > 1;
  }

  return { group: out, frame, life, flies, rockMesh, seat, target, hitTarget, lagoon, dock, falls, update, setTime, occludes, counts: { pads: pads.length, lotuses: lotuses.length, trees: ctrees.length, farTrees: farTrees.length, bushes: bushes.length, rocks: shoreRocks.length, pebbles: pebbles.length, vines: drape.length, ...Object.fromEntries(Object.entries(plants).map(([k, l]) => [k, l.length])) },
    layout: { pads, lotuses, ctrees, farTrees, bushes, shoreRocks, pebbles, plants, drape, shrubs, ferns, palms, surf } };
}
