import * as THREE from 'three';
import { Geo, M4, rockGeo, cragGeo, rockColor, leafMaterial, solidMaterial, instanced, palette, puff, softTexture } from './natureKit.js';
import { cliffTreeGeo, bushGeo, fernGeo } from './trees.js';
import { FALL_TIERS } from './expansionTerrain.js';
import { rng, fbm2, noise2, ss, clamp, lerp, GROTTO as G, CAVE, lagoonR, lakeD, lakePt, LAKE, FALLS, DOCK, onDock, trailInfo } from './expansionLayout.js';
import { shoreU, SHORE_GLSL } from './shore.js';
import { TIME_PRESETS } from './ocean.js';
import { Craft } from './craft.js';
import { butterflyGeometry } from './flora.js';

const C = (h) => new THREE.Color(h);
const Y = new THREE.Vector3(0, 1, 0);

// 局部组：+z 朝洞内，+x 朝左，因此组内坐标为 (-u, y, v)
function local(obj) { obj.position.set(G.cx, 0, G.cz); obj.rotation.y = G.yaw; return obj; }

export function createGrotto(ctx) {
  const { group, terrain, colliders, wind } = ctx;
  const R = rng(777);
  const out = new THREE.Group(); out.name = 'grotto'; group.add(out);
  const frame = local(new THREE.Group()); out.add(frame);
  frame.updateMatrixWorld(true);
  const hAt = (u, v) => { const [x, z] = G.w(u, v); return terrain.at(x, z); };
  const U = {
    uTime: wind, uDusk: { value: 0 }, uSun: { value: new THREE.Vector3() }, uSunC: { value: new THREE.Color() },
    uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() },
  };

  // ---------- 山洞拱门 ----------
  const cave = new Geo();
  const rockBase = C(0x9c8c7c), rockDark = C(0x5e544c), mossC = C(0x5a7c36);
  const NV = 40, NA = 44;
  const archPt = (v, a, off) => {
    // a: 0..1 从左墙脚到右墙脚
    const th = a * Math.PI;
    const n = (fbm2(v * 0.45 + 3, a * 3.2, 3) - 0.5) * 1.3 + (noise2(v * 1.6, a * 9) - 0.5) * 0.35 + Math.sin(a * 22 + v * 0.7) * 0.06;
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
        if (!flip) cc.lerp(mossC, ss(fbm2(v * 0.9 + 7, a * 5, 2), 0.55, 0.7) * 0.45);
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
  const caveMat = solidMaterial('cave', { strata: 1.1, rock: 0.55 });
  caveMat.side = THREE.DoubleSide;
  const caveMesh = new THREE.Mesh(caveGeo, caveMat);
  caveMesh.castShadow = caveMesh.receiveShadow = true;
  frame.add(caveMesh);

  // 洞口周围堆叠的岩石，让拱门融入崖壁
  const rocks = new Geo();
  const rg = [cragGeo(1, 3), cragGeo(2, 3), cragGeo(3, 3), cragGeo(4, 3), cragGeo(5, 3)];
  const small = [rockGeo(6, 1), rockGeo(7, 1)];
  const rc = rockColor(0x857d74, 0.8);
  const rock = (u, y, v, sx, sy, sz, ry = R() * 6.28) => rocks.add((sx < 0.3 ? small : rg)[Math.floor(R() * (sx < 0.3 ? 2 : 5))], M4(-u, y, v, sx * 1.25, sy * 1.25, sz * 1.25, ry), rc);
  for (const sg of [-1, 1]) {
    for (let v = CAVE.v0 - 0.6; v <= CAVE.v1 + 0.6; v += 1.1) {
      rock(sg * (CAVE.half + 1.7), CAVE.floor + 0.6 + R() * 0.8, v, 1.3, 1.6 + R() * 0.8, 1.2);
      rock(sg * (CAVE.half + 1.3), CAVE.floor + 2.8 + R() * 0.5, v + 0.4, 1.0, 1.1, 1.0);
    }
    for (let v = CAVE.v0; v <= CAVE.v1; v += 0.9) {
      const [x, z] = G.w(sg * (CAVE.half + 0.55), v);
      colliders.push({ type: 'circle', x, z, r: 0.75, tag: 'caveWall' });
    }
    // 洞内墙脚的岩块
    for (let v = CAVE.v0 + 0.3; v < CAVE.v1; v += 1.3 + R() * 0.6) {
      rock(sg * (CAVE.half + 0.35), CAVE.floor + 0.3 + R() * 0.4, v, 0.55, 0.7 + R() * 0.5, 0.7);
    }
  }
  for (let v = CAVE.v0; v <= CAVE.v1; v += 1.2) rock((R() - 0.5) * 2, CAVE.floor + CAVE.height + 1.5, v, 2.2, 0.9, 1.3);
  // 洞口拱沿的棱角岩块
  for (const v of [CAVE.v0 - 0.1, CAVE.v1 + 0.1]) for (let i = 0; i <= 10; i++) {
    const a = i / 10;
    const [u, y] = archPt(clamp(v, CAVE.v0, CAVE.v1), a, 0.75);
    rock(u, y, v, 0.7 + R() * 0.3, 0.6 + R() * 0.3, 0.7);
  }

  // ---------- 崖壁岩石与瀑布阶梯 ----------
  const nearCave = (u, v, pad = 0) => Math.abs(u) < CAVE.half + 1.6 + pad && v < CAVE.v1 + 4;
  const nearFalls = (u, v, w = 3.6) => Math.abs(u - FALLS.u) < w && v > FALLS.v - 3;
  const dockNear = (u, v, pad) => { const [x, z] = G.w(u, v); return onDock(x, z, pad); };
  // 沿崖脚找位置
  const cliffFoot = (a, lift = 0.8) => {
    for (let d = 0.2; d < 9; d += 0.15) { const [u, v] = lakePt(a, d); if (hAt(u, v) > G.shore + lift) return d; }
    return -1;
  };
  for (let i = 0; i < 110; i++) {
    const a = i / 110 * Math.PI * 2 + R() * 0.05;
    const d0 = cliffFoot(a);
    if (d0 < 0) continue;
    const cu = Math.cos(a), cv = Math.sin(a);
    const [u, v] = lakePt(a, d0);
    if (nearCave(u, v, 0.4) || nearFalls(u, v) || dockNear(u, v, 1.4)) continue;
    const s = 0.5 + R() * 1.0;
    rock(u + cu * 0.4, G.shore + s * 0.1, v + cv * 0.4, s * 1.3, s * 0.9, s);
    // 崖面上层层嵌出的岩块
    for (let k = 0; k < 3; k++) {
      const dd = d0 + 0.6 + k * 1.4 + R() * 0.6;
      const [u2, v2] = lakePt(a + (R() - 0.5) * 0.03, dd);
      const h2 = hAt(u2, v2);
      if (h2 < G.shore + 1) continue;
      const s2 = 0.7 + R() * 1.1;
      rock(u2 + cu * 0.3, h2 - s2 * 0.9, v2 + cv * 0.3, s2 * 1.1, s2 * 1.5, s2);
    }
  }
  // 瀑布两侧的阶梯岩台
  const tiers = FALL_TIERS.map(([tv, ty]) => [FALLS.v + tv + 0.17, ty]);
  for (const [tv, ty] of tiers) {
    for (const sg of [-1, 1]) {
      rock(FALLS.u + sg * 2.7, ty - 1.4, tv + 0.4, 1.1, 1.9, 1.2);
      rock(FALLS.u + sg * 3.7, ty - 0.3, tv + 1.1, 1.6, 1.5, 1.4);
      rock(FALLS.u + sg * 2.1, ty + 0.05, tv + 0.7, 0.55, 0.4, 0.7);
    }
  }
  rock(FALLS.u, 12.8, FALLS.v + 8.8, 3.6, 1.6, 1.4, 0);
  for (const sg of [-1, 1]) { rock(FALLS.u + sg * 2.3, 12.0, FALLS.v + 6.6, 1.0, 1.2, 1.2); rock(FALLS.u + sg * 3.3, 12.4, FALLS.v + 7.4, 1.4, 1.4, 1.3); }
  // 瀑布脚下的巨石
  for (const sg of [-1, 1]) rock(FALLS.u + sg * 3.0, G.water + 0.2, FALLS.v - 0.6, 1.1, 0.9, 1.0);

  // 洞内地面的踏脚石与碎石
  const stones = new Geo();
  for (let v = CAVE.v0 - 0.8, k = 0; v < CAVE.v1 + 1.5; v += 0.95, k++) {
    const u = Math.sin(k * 1.7) * 0.5;
    const s = 0.26 + R() * 0.12;
    stones.add(small[k % 2], M4(-u, hAt(u, v) - 0.01, v, s * 1.25, 0.05, s, R() * 6.28), rockColor(0xd8ccb6, 0.15));
  }
  for (let c = 0; c < 14; c++) {
    const sg = R() < 0.5 ? -1 : 1, cu = sg * (1.2 + R() * 1.1), cv = lerp(CAVE.v0 - 0.5, CAVE.v1 + 1.2, R());
    for (let i = 0; i < 6; i++) {
      const u = cu + (R() - 0.5) * 0.5, v = cv + (R() - 0.5) * 0.5, s = 0.04 + R() * 0.1;
      stones.add(small[i % 2], M4(-u, hAt(u, v) - 0.01, v, s * 1.3, s * 0.6, s, R() * 6.28), rockColor(0xc8bba6, 0.2));
    }
  }
  // 岸线卵石
  for (let i = 0; i < 160; i++) {
    const a = R() * 6.28;
    const [u, v] = lakePt(a, -0.15 + R() * 0.5);
    if (dockNear(u, v, 0.5) || nearFalls(u, v, 2.5)) continue;
    const s = 0.08 + R() * 0.18;
    rock(u, hAt(u, v) - 0.03, v, s * 1.4, s * 0.55, s);
  }
  // 岸边大石，部分浸在水里
  const wetRocks = [];
  for (let i = 0; i < 46; i++) {
    const a = R() * 6.28;
    const [u, v] = lakePt(a, -0.2 + R() * 0.5);
    if (dockNear(u, v, 1.2) || nearCave(u, v, 1.5) || nearFalls(u, v, 3)) continue;
    // 栈道一侧的岸边小路保持畅通
    if (u < -2 && v < -6) continue;
    const s = 0.25 + R() * 0.5;
    rock(u, hAt(u, v) - 0.05, v, s * 1.3, s * 0.75, s);
    if (wetRocks.length < 16) wetRocks.push([...G.w(u, v), s * 1.2]);
  }
  const rockMesh = new THREE.Mesh(rocks.build(), solidMaterial('grottoRock', { strata: 1, rock: 0.6 }));
  rockMesh.castShadow = rockMesh.receiveShadow = true;
  frame.add(rockMesh);
  const stoneMesh = new THREE.Mesh(stones.build(), solidMaterial('caveStone', { strata: 1.2, moss: 0.15 }));
  stoneMesh.receiveShadow = true; frame.add(stoneMesh);

  // ---------- 泻湖水面 ----------
  const [A, Bd] = DOCK.rects;
  const posts = [];
  for (let u = A.u0 + 0.8; u <= A.u1; u += 1.2) for (const v of [A.v0 + 0.08, A.v1 - 0.08]) posts.push([u, v]);
  for (let v = Bd.v0 + 0.6; v <= Bd.v1; v += 1.15) for (const u of [Bd.u0 + 0.08, Bd.u1 - 0.08]) posts.push([u, v]);
  const foamSpots = [...posts.filter(([u, v]) => lakeD(u, v) < 0).map(([u, v]) => [...G.w(u, v), 0.12]), ...wetRocks].slice(0, 40);
  while (foamSpots.length < 40) foamSpots.push([0, 0, -10]);
  const lagGeo = new THREE.PlaneGeometry(LAKE.ru * 2 + 4, LAKE.rv0 + LAKE.rv1 + 4, 150, 180).rotateX(-Math.PI / 2);
  {
    const P = lagGeo.attributes.position, dep = new Float32Array(P.count);
    for (let i = 0; i < P.count; i++) {
      const u = -P.getX(i), v = P.getZ(i);
      P.setY(i, G.water);
      dep[i] = G.water - hAt(u, v);
    }
    lagGeo.setAttribute('aDepth', new THREE.BufferAttribute(dep, 1));
  }
  const fallBase = G.w(FALLS.u, FALLS.v - 0.6);
  const lagMat = new THREE.ShaderMaterial({
    uniforms: { ...U, ...shoreU, uFall: { value: new THREE.Vector2(...fallBase) }, uSpots: { value: foamSpots.map((s) => new THREE.Vector3(...s)) },
      uC: { value: new THREE.Vector2(G.cx, G.cz) }, uR: { value: new THREE.Vector2(G.rx, G.rz) }, uF: { value: new THREE.Vector2(G.fx, G.fz) } },
    transparent: true, depthWrite: false,
    vertexShader: `attribute float aDepth; varying float vD; varying vec3 vW; uniform float uTime;
      void main(){ vD = aDepth; vec4 w = modelMatrix * vec4(position, 1.);
        w.y += sin(w.x * 1.3 + uTime * 1.1) * .006 + sin(w.z * 1.7 - uTime * .9) * .005;
        vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime, uDusk; uniform vec3 uSun, uSunC, uTop, uHor; uniform vec2 uFall, uC, uR, uF; uniform vec3 uSpots[40];
      varying float vD; varying vec3 vW;
      ${SHORE_GLSL}
      vec2 ng(vec2 p){ float e = .2; float n = sNoise(p); return vec2(sNoise(p + vec2(e, 0.)) - n, sNoise(p + vec2(0., e)) - n) / e; }
      void main(){
        if (vD < -.08) discard;
        vec2 p = vW.xz;
        vec3 V = normalize(cameraPosition - vW);
        float dist = length(cameraPosition - vW);
        float fade = 1. - smoothstep(15., 45., dist) * .6;
        vec2 g = (ng(p * 1.1 + uTime * vec2(.15, .1)) * .035 + ng(p * 2.8 - uTime * vec2(.18, .22)) * .022 + ng(p * 6.5 + uTime * .35) * .01) * fade;
        g += vec2(sin(p.x * 1.6 + uTime * .9), cos(p.y * 1.9 - uTime * .7)) * .012;
        vec2 fd = p - uFall; float fl = length(fd);
        float ring = sin(fl * 5. - uTime * 2.6) * exp(-fl * .25);
        g += fd / max(fl, .01) * ring * .07;
        vec3 N = normalize(vec3(-g.x, 1., -g.y));
        float d = max(vD, 0.);
        vec2 lp = vec2(dot(p - uC, uR), dot(p - uC, uF));
        float lr = length(lp / vec2(${LAKE.ru.toFixed(2)}, ${LAKE.rv1.toFixed(2)}));
        // 浅滩清透的水蓝 → 湖心浓郁的碧绿
        float dk = clamp(smoothstep(.0, .8, d) * .7 + (1. - smoothstep(.3, 1., lr)) * .4, 0., 1.);
        float band = mix(dk, floor(dk * 5.) / 5., .35);
        vec3 shallow = vec3(.3, .8, .6), midC = vec3(.08, .55, .46), deep = vec3(.02, .3, .32);
        vec3 body = band < .5 ? mix(shallow, midC, band * 2.) : mix(midC, deep, (band - .5) * 2.);
        body *= .94 + .12 * sNoise(p * .35 + uTime * .03);
        body = mix(body, body * vec3(.8, .75, .95), uDusk * .6);
        body *= mix(vec3(1.), uSunC, .15);
        vec3 Rf = refract(-V, N, .75);
        vec2 bp = p + Rf.xz / max(.3, -Rf.y) * d;
        float ca = caustic(bp, uTime);
        body += uSunC * ca * .16 * (1. - smoothstep(.15, .85, d)) * (1. - uDusk * .7);
        vec3 Rr = reflect(-V, N); Rr.y = abs(Rr.y);
        vec3 sky = mix(uHor, uTop, pow(smoothstep(0., .6, Rr.y), .6));
        // 云影倒影
        vec2 cp = Rr.xz / (Rr.y + .15);
        float cloud = smoothstep(.55, .75, sNoise(cp * 1.5 + uTime * .01) * .7 + sNoise(cp * 4.) * .3);
        sky = mix(sky, mix(vec3(1.), uSunC, .3), cloud * .5);
        // 崖壁与树影的倒影：沿反射方向找到湖岸
        vec2 rd = normalize(vec2(dot(Rr.xz, uR), dot(Rr.xz, uF)) + 1e-5);
        vec2 sc = vec2(${(LAKE.ru + 4).toFixed(2)}, ${(LAKE.rv1 + 4).toFixed(2)});
        vec2 o = lp / sc, dd = rd / sc;
        float qa = dot(dd, dd), qb = dot(o, dd), qc = dot(o, o) - 1.;
        float tt = (-qb + sqrt(max(qb * qb - qa * qc, 0.))) / max(qa, 1e-6);
        float hitY = Rr.y / max(length(Rr.xz), 1e-3) * tt;
        vec2 hp = lp + rd * tt;
        float cliffH = 5. + 6. * smoothstep(-10., 10., hp.y) + 2. * sin(atan(hp.y, hp.x) * 2.3 + .7);
        float treeN = sNoise(hp * .8) * 2.5;
        float env = 1. - smoothstep(cliffH + treeN - .8, cliffH + treeN + .6, hitY);
        vec3 envC = mix(vec3(.2, .19, .16), vec3(.07, .2, .08), smoothstep(.3, .55, sNoise(hp * 1.2 + hitY * .5))) * mix(1., .5, uDusk);
        envC *= .8 + .4 * sNoise(vec2(hp.x * 2., hitY * 1.5));
        vec3 refl = mix(sky, envC, env * .85);
        float fres = .04 + .96 * pow(1. - max(dot(N, V), 0.), 3.5);
        vec3 c = mix(body, refl, clamp(fres * .8 + .1, 0., .72));
        float s = max(dot(Rr, normalize(uSun)), 0.);
        c += uSunC * (pow(s, 220.) * .9 + pow(s, 20.) * .06);
        float lap = sin(uTime * 1.2 + sNoise(p * .5) * 6.) * .02;
        float edge = 1. - smoothstep(.0, .06, d + lap + (sNoise(p * 3. + uTime * .3) - .5) * .04);
        float foam = edge * (.45 + .4 * sNoise(p * 8. + uTime * .5));
        for (int i = 0; i < 40; i++) {
          vec3 sp = uSpots[i];
          float sd = length(p - sp.xy) - sp.z;
          if (sd < .3) foam = max(foam, (1. - smoothstep(.0, .18 + .05 * sin(uTime * 2. + float(i)), sd)) * (.5 + .4 * sNoise(p * 10. + uTime)));
        }
        float ff = (1. - smoothstep(.6, 3.4, fl)) * (.5 + .5 * sNoise(p * 3. - uTime));
        foam = max(foam, ff * .75);
        c = mix(c, mix(vec3(.95, 1., .98), vec3(1., .8, .65), uDusk), clamp(foam, 0., .85));
        float a = mix(.7, .97, smoothstep(0., .45, d));
        a = max(a, foam * .7) * smoothstep(-.04, .08, vD);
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
        float sp = 2.4 + uLayer * .9;
        float x = vUv.x + uLayer * .37;
        float s1 = n(vec2(x * 12., vW.y * .7 + uTime * sp));
        float s2 = n(vec2(x * 34., vW.y * 1.4 + uTime * sp * 1.5));
        float s3 = n(vec2(x * 5., vW.y * .35 + uTime * sp * .6));
        float silk = s1 * .45 + s2 * .35 + s3 * .3;
        float streak = smoothstep(.5, .8, silk);
        float bright = smoothstep(.72, .9, s2 * .7 + s1 * .5);
        vec3 base = mix(vec3(.3, .6, .68), vec3(.55, .82, .88), uLayer);
        vec3 water = mix(base, vec3(.96, 1., 1.), clamp(streak * .7 + bright * .5, 0., 1.));
        water = mix(water, vec3(1.), smoothstep(.75, 1., vUv.y) * .7);
        water = mix(water, vec3(1.), (1. - smoothstep(0., .08, vUv.y)) * .5);
        water *= mix(vec3(1.), uSunC, .25) * mix(1., .7, uDusk);
        float wob = (n(vec2(vW.y * 1.5 + uTime * sp, uLayer)) - .5) * .12;
        float side = smoothstep(0., .16, vUv.x + wob) * smoothstep(1., .84, vUv.x + wob);
        float a = side * mix(.82, .25 + .6 * streak, uLayer) * smoothstep(0., .03, vUv.y);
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
        float nz = n(vec2(an * 4., r * 6. - uTime * 1.5));
        float a = (1. - smoothstep(.2, 1., r)) * (.35 + .65 * rings * nz) + (1. - smoothstep(0., .35, r)) * .5;
        gl_FragColor = vec4(mix(vec3(1.), vec3(1., .82, .7), uDusk), clamp(a, 0., .9) * (1. - smoothstep(.8, 1., r)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  // 每一级：从台沿落下到下一级
  const falls = [];
  const levels = tiers.map(([lv, top], i) => [lv, top, i ? tiers[i - 1][1] : G.water, 3.4 - i * 0.4]).reverse();
  for (const [lv, top, bot, w] of levels) {
    const sheet = (ww, off, mat, order) => {
      const pos = [], uv = [], idx = [];
      const S = 18, W = 12;
      for (let j = 0; j <= S; j++) {
        const t = j / S;
        const y = lerp(top + 0.1, bot - 0.03, t);
        const vv = lv - 0.25 - off - Math.sqrt(t) * 0.7;
        for (let i = 0; i <= W; i++) {
          const s = i / W;
          const uu = FALLS.u + (s - 0.5) * ww * (1 + t * 0.18);
          pos.push(-uu, y, vv - Math.sin(s * Math.PI) * 0.15 + Math.sin(s * 14 + t * 3) * 0.03);
          uv.push(s, t);
          if (i < W && j < S) { const k = j * (W + 1) + i; idx.push(k, k + W + 1, k + 1, k + 1, k + W + 1, k + W + 2); }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      const m = new THREE.Mesh(geo, mat); m.renderOrder = order; frame.add(m);
    };
    sheet(w, 0, fallMat, 3);
    sheet(w * 0.9, 0.12, fallMat2, 4);
    const run = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.85, 2.0).rotateX(-Math.PI / 2), fallMat);
    run.position.set(-FALLS.u, top + 0.06, lv + 0.8); run.renderOrder = 3; frame.add(run);
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.5, bot > G.water + 0.1 ? 1.8 : w * 1.2).rotateX(-Math.PI / 2), foamMat);
    foam.position.set(-FALLS.u, bot + 0.1, lv - (bot > G.water + 0.1 ? 1.1 : 0.95)); foam.renderOrder = 4; frame.add(foam);
    falls.push(G.v3(FALLS.u, bot, lv - 0.95));
  }

  // 水雾
  const tex = softTexture();
  const mist = [];
  for (let i = 0; i < 40; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xf4fbff, transparent: true, opacity: 0, depthWrite: false }));
    s.renderOrder = 5; out.add(s);
    mist.push({ s, base: falls[i % 3 === 0 ? 1 : i % 5 === 0 ? 0 : 2], ph: R(), ox: (R() - 0.5) * 3.4, oz: (R() - 0.5) * 1.8, sz: 1.2 + R() * 1.5 });
  }

  // ---------- L 形木栈道 ----------
  const dc = new Craft();
  const woods = [0x9a7050, 0x8a6446, 0xa67c58, 0x7e5a40];
  const plank = (u0, u1, v0, v1, alongU) => {
    if (alongU) {
      for (let u = u0; u < u1 - 0.05; u += 0.24) {
        const w = Math.min(0.22, u1 - u);
        dc.box(w, 0.07, (v1 - v0) + (R() - 0.5) * 0.06, woods[Math.floor(R() * 4)], -(u + w / 2), DOCK.y - 0.035, (v0 + v1) / 2 + (R() - 0.5) * 0.03, (R() - 0.5) * 0.03);
      }
      for (const v of [v0 + 0.15, v1 - 0.15]) dc.box(u1 - u0, 0.1, 0.1, 0x6a4a34, -(u0 + u1) / 2, DOCK.y - 0.12, v);
    } else {
      for (let v = v0; v < v1 - 0.05; v += 0.24) {
        const w = Math.min(0.22, v1 - v);
        dc.box((u1 - u0) + (R() - 0.5) * 0.06, 0.07, w, woods[Math.floor(R() * 4)], -(u0 + u1) / 2 + (R() - 0.5) * 0.03, DOCK.y - 0.035, v + w / 2, (R() - 0.5) * 0.03);
      }
      for (const u of [u0 + 0.15, u1 - 0.15]) dc.box(0.1, 0.1, v1 - v0, 0x6a4a34, -u, DOCK.y - 0.12, (v0 + v1) / 2);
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
  const dock = dc.build('wood');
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
  // 面向瀑布（+u 方向）
  seat.rotation.y = Math.atan2(G.rx, G.rz);
  seat.visible = false;
  out.add(seat);

  // ---------- 睡莲 ----------
  const padG = new Geo();
  {
    const c0 = C(0x3f7a3a), c1 = C(0x6aa04a), n = 18;
    const ctr = padG.v(0, 0, 0, 0, 1, 0, c1);
    let prev = -1;
    for (let i = 0; i <= n; i++) {
      const a = 0.25 + i / n * (Math.PI * 2 - 0.5);
      const k = padG.v(Math.cos(a) * 0.3, 0.01, Math.sin(a) * 0.3, 0, 1, 0, c0);
      if (prev >= 0) padG.tri(ctr, k, prev);
      prev = k;
    }
  }
  const lotusG = new Geo();
  {
    const o = new THREE.Vector3(0, 0.02, 0), d = new THREE.Vector3(), s = new THREE.Vector3(), nrm = new THREE.Vector3();
    for (let ring = 0; ring < 3; ring++) {
      const cnt = 8 - ring, len = 0.13 - ring * 0.025, lift = 0.35 + ring * 0.4;
      for (let i = 0; i < cnt; i++) {
        const a = i / cnt * 6.28 + ring * 0.4;
        d.set(Math.cos(a), lift * 1.6, Math.sin(a)).normalize();
        s.set(-Math.sin(a), 0, Math.cos(a));
        nrm.set(Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5).normalize();
        lotusG.leaf(o, d, s, len, len * 0.38, C(0xfff0f4), C(0xf07aa8), nrm, 0);
      }
    }
    lotusG.add(new THREE.SphereGeometry(0.03, 8, 6), M4(0, 0.06, 0), (v, n, c) => c.set(0xf6c040));
  }
  const pads = [], lotuses = [];
  const clusters = [[FALLS.u - 3.6, FALLS.v - 2.2], [FALLS.u + 3.2, FALLS.v - 3.4], lakePt(0.15, -1.6), lakePt(-0.45, -1.8), lakePt(-1.05, -1.8), lakePt(2.2, -1.6), lakePt(2.75, -1.5), [FALLS.u - 1.5, FALLS.v - 3.6]];
  for (const [cu, cv] of clusters) for (let i = 0; i < 12; i++) {
    const u = cu + (R() - 0.5) * 2.6, v = cv + (R() - 0.5) * 2.2;
    const [x, z] = G.w(u, v);
    if (lakeD(u, v) > -0.5 || onDock(x, z, 0.6)) continue;
    const s = 0.9 + R() * 0.8;
    pads.push([u, v, s]);
    if (R() < 0.5) lotuses.push([u + 0.05, v, 1.6 + R() * 0.8]);
  }
  const q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3();
  const padMesh = instanced(padG.build(), leafMaterial(wind, { amp: 0, key: 'pad' }), pads, ([u, v, s], i, m) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(-u, G.water + 0.02, v), q, sc.setScalar(s)); });
  const lotusMesh = instanced(lotusG.build(), leafMaterial(wind, { amp: 0, key: 'lotus' }), lotuses, ([u, v, s], i, m) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(-u, G.water + 0.02, v), q, sc.setScalar(s)); });
  frame.add(padMesh, lotusMesh);

  // ---------- 粉色珊瑚状岸边植物 ----------
  const coral = new Geo();
  {
    const CR = rng(9);
    const c0 = C(0xe0607a), c1 = C(0xffa0a8);
    const branch = (o, d, len, r, depth) => {
      const e = [o[0] + d[0] * len, o[1] + d[1] * len, o[2] + d[2] * len];
      coral.limb([o, [(o[0] + e[0]) / 2, (o[1] + e[1]) / 2 + 0.02, (o[2] + e[2]) / 2], e], r, r * 0.65, c0.clone().lerp(c1, 1 - depth / 3), 3, 5);
      if (depth <= 0) { coral.add(new THREE.SphereGeometry(r * 0.9, 6, 4), M4(...e), (v, n, c) => c.copy(c1)); return; }
      for (let k = 0; k < 2 + (CR() < 0.4 ? 1 : 0); k++) {
        const nd = new THREE.Vector3(d[0] + (CR() - 0.5) * 1.1, d[1] + 0.2, d[2] + (CR() - 0.5) * 1.1).normalize();
        branch(e, [nd.x, nd.y, nd.z], len * 0.7, r * 0.65, depth - 1);
      }
    };
    for (let i = 0; i < 3; i++) { const a = i * 2.1; branch([0, -0.05, 0], [Math.cos(a) * 0.35, 1, Math.sin(a) * 0.35], 0.28, 0.035, 3); }
  }
  const coralGeo = coral.build();
  const corals = [];
  const coralSpots = [[-10.6, -12.2], [-11.4, -8.6], [-11.8, -7.6], [-9.2, -12.6], [-12.0, -6.0], [3.6, -15.0], [4.4, -14.2], [-3.8, -15.4], lakePt(-0.6, 0.8), lakePt(0.3, 0.7), lakePt(2.5, 0.8)].map((p) => p);
  for (const [u, v] of coralSpots) {
    const [x, z] = G.w(u, v);
    if (onDock(x, z, 0.3)) continue;
    corals.push([u, hAt(u, v) - 0.03, v, 1.3 + R() * 0.8]);
  }
  frame.add(instanced(coralGeo, solidMaterial('coral', { strata: 0.3 }), corals, ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(-u, y, v), q, sc.setScalar(s)); }, { cast: true }));

  // ---------- 藤蔓 ----------
  const vines = new Geo();
  vines.hasUv = true;
  const vc0 = C(0x2a622c), vc1 = C(0x86b44c);
  const vo = new THREE.Vector3(), vd = new THREE.Vector3(), vs = new THREE.Vector3(), vn = new THREE.Vector3(), vcol = new THREE.Color();
  const va = new THREE.Vector3(), vb = new THREE.Vector3();
  const vine = (u, y, v, len, sway = 1, lush = 1) => {
    if (len <= 0.1) return;
    const ph = R() * 6.28;
    const steps = Math.ceil(len / 0.1);
    let prev = null;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -u + Math.sin(t * 4 + ph) * 0.06, yy = y - len * t, z = v + Math.cos(t * 3 + ph) * 0.06;
      if (prev) {
        const a = vines.v(prev[0] - 0.008, prev[1], prev[2], 0, 1, 0, vc0, prev[3]), b = vines.v(prev[0] + 0.008, prev[1], prev[2], 0, 1, 0, vc0, prev[3]);
        const c = vines.v(x + 0.008, yy, z, 0, 1, 0, vc0, t * sway), d = vines.v(x - 0.008, yy, z, 0, 1, 0, vc0, t * sway);
        vines.quad(a, b, c, d);
      }
      prev = [x, yy, z, t * sway];
      const ang = i * 2.4 + ph;
      vo.set(x, yy, z);
      vn.set(Math.cos(ang) * 0.4, 1, Math.sin(ang) * 0.4).normalize();
      vcol.copy(vc0).lerp(vc1, R() * 0.8);
      if (i % 2 === 0) {
        va.set(Math.cos(ang), 0, Math.sin(ang));
        const s = (0.2 + R() * 0.1) * lush * (1 - t * 0.4);
        vb.set(Math.cos(ang + 1.6) * 0.4, 1, Math.sin(ang + 1.6) * 0.4).normalize();
        vines.card(vo, va, vb, s, s, vcol, vn, t * sway);
      } else {
        vd.set(Math.cos(ang), -0.5, Math.sin(ang)).normalize();
        vs.set(-Math.sin(ang), 0.3, Math.cos(ang)).normalize();
        vines.leaf(vo, vd, vs, 0.12 + R() * 0.06, 0.05, vc0, vcol, vn, t * sway);
      }
    }
  };
  for (let i = 0; i < 70; i++) {
    const v = lerp(CAVE.v0 - 0.1, CAVE.v1 + 0.1, R());
    const a = 0.08 + R() * 0.84;
    const [u, y] = archPt(v, a, -0.02);
    const room = y - (CAVE.floor + 2.5);
    const len = Math.abs(u) > 1.7 ? 0.8 + R() * 1.6 : Math.max(0.2, Math.min(room, 0.3 + R() * 0.9));
    vine(u, y, v, Math.min(len, y - CAVE.floor - 0.1));
  }
  const vpal = palette(0x24542c, 0x4a8a38, 0x96c254);
  for (const v of [CAVE.v0 - 0.2, CAVE.v1 + 0.2]) for (let i = 0; i <= 18; i++) {
    const a = 0.1 + i / 18 * 0.8;
    const [u, y] = archPt(clamp(v, CAVE.v0, CAVE.v1), a, 0.25);
    puff(vines, R, -u, y, v, 0.55, 0.4, 0.45, vpal, { cards: 8, card: 0.55, sway: 0.4 });
  }
  for (let i = 0; i < 28; i++) {
    const v = lerp(CAVE.v0, CAVE.v1, R()), a = R() < 0.5 ? 0.05 + R() * 0.25 : 0.7 + R() * 0.25;
    const [u, y] = archPt(v, a, -0.08);
    puff(vines, R, -u, y, v, 0.3, 0.4, 0.35, vpal, { cards: 5, card: 0.45, core: false, sway: 0.3 });
  }
  for (const v of [CAVE.v0 - 0.3, CAVE.v1 + 0.3]) for (let i = 0; i < 36; i++) {
    const a = 0.12 + R() * 0.76;
    const [u, y] = archPt(clamp(v, CAVE.v0, CAVE.v1), a, 0.15);
    const len = Math.abs(u) > 1.8 ? 1.0 + R() * 1.8 : 0.3 + R() * 0.8;
    vine(u, y, v, Math.min(len, y - CAVE.floor - 0.1), 1, 1.1);
  }
  // 崖壁上的垂苔
  for (let i = 0; i < 180; i++) {
    const a = R() * 6.28, cu = Math.cos(a), cv = Math.sin(a);
    const d0 = cliffFoot(a, 2.5);
    if (d0 < 0) continue;
    const [u, v] = lakePt(a, d0 + R() * 2.5);
    if (nearFalls(u, v, 2.6) || nearCave(u, v)) continue;
    const top = hAt(u + cu * 0.5, v + cv * 0.5);
    const len = Math.min(3.0, top - G.shore - 0.3) * (0.5 + R() * 0.5);
    if (len < 0.4) continue;
    vine(u - cu * 0.25, top, v - cv * 0.25, len, 0.5, 1.8);
  }
  const vineMesh = new THREE.Mesh(vines.build(), leafMaterial(wind, { amp: 0.05, key: 'vine', cards: true }));
  vineMesh.receiveShadow = true;
  frame.add(vineMesh);

  // ---------- 崖壁树木与灌木 ----------
  const ct = cliffTreeGeo();
  const ctrees = [], bushes = [];
  for (let i = 0; i < 4000 && ctrees.length < 70; i++) {
    const a = R() * 6.28;
    const [u, v] = lakePt(a, 2.5 + R() * 9);
    if (nearCave(u, v, 1.5) || nearFalls(u, v, 4.5)) continue;
    const [x, z] = G.w(u, v);
    const y = terrain.at(x, z);
    if (y < 3.0 || !terrain.isNew(x, z) || terrain.normalY(x, z, 0.4) < 0.5) continue;
    if (ctrees.some((t) => Math.hypot(t[0] - u, t[2] - v) < 2.3)) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 1.2) continue;
    let lo = y; for (let k = 0; k < 6; k++) lo = Math.min(lo, terrain.at(x + Math.cos(k) * 0.3, z + Math.sin(k) * 0.3));
    const s = 1.0 + R() * 0.8;
    ctrees.push([u, lo - 0.1, v, s]);
    colliders.push({ type: 'circle', x, z, r: 0.25 * s, tag: 'tree' });
  }
  ctrees.push([0.6, CAVE.floor + CAVE.height + 2.0, (CAVE.v0 + CAVE.v1) / 2, 0.9]);
  for (let i = 0; i < 12000 && bushes.length < 520; i++) {
    const a = R() * 6.28;
    const [u, v] = lakePt(a, 1.0 + R() * 10);
    if (nearCave(u, v) || nearFalls(u, v, 3.0) || dockNear(u, v, 0.8)) continue;
    const [x, z] = G.w(u, v);
    const y = terrain.at(x, z);
    if (y < G.shore + 0.3 || !terrain.isNew(x, z)) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.5) continue;
    bushes.push([u, y - 0.25, v, 1.1 + R() * 1.3]);
  }
  for (let i = 0; i < 16; i++) {
    const v = lerp(CAVE.v0, CAVE.v1, R()), u = (R() - 0.5) * 4;
    bushes.push([u, CAVE.floor + CAVE.height + 1.9 - Math.abs(u) * 0.3, v, 1.0 + R() * 0.6]);
  }
  for (const sg of [-1, 1]) for (let k = 0; k < 4; k++) {
    const u = FALLS.u + sg * (3.6 + k * 0.4), v = FALLS.v + 1.0 + k * 2.3;
    bushes.push([u, hAt(u, v) - 0.2, v, 1.5 + R() * 0.6]);
  }
  for (let k = -2; k <= 2; k++) { const u = FALLS.u + k * 1.4, v = FALLS.v + 8.6; bushes.push([u, Math.max(hAt(u, v), 13.4) + 0.2, v, 2.0]); }
  // 外崖上的绿意
  const R2 = rng(4242);
  for (let i = 0, n = 0; i < 12000 && n < 420; i++) {
    const a = R2() * 6.28;
    const [u, v] = lakePt(a, 6 + R2() * 9);
    const [x, z] = G.w(u, v), y = terrain.at(x, z);
    if (y < 0.6 || !terrain.isNew(x, z)) continue;
    if (Math.abs(u) < 4.5 && v < CAVE.v1 + 2) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.8) continue;
    if (terrain.normalY(x, z, 0.3) > 0.85 && R2() < 0.5) continue;
    bushes.push([u, y - 0.35, v, 1.3 + R2() * 1.3]); n++;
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
  const setL = ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(-u, y, v), q, sc.setScalar(s)); };
  const ry = ctrees.map(() => R() * 6.28);
  const setT = ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, ry[i]); m.compose(p.set(-u, y, v), q, sc.setScalar(s)); };
  frame.add(instanced(ct.trunk, solidMaterial('bark', { strata: 0.6, bark: 1 }), ctrees, setT, { cast: true }));
  frame.add(instanced(ct.leaves, leafMaterial(wind, { amp: 0.06, key: 'ctree', cards: true }), ctrees, setT, { cast: true }));
  frame.add(instanced(bushGeo(61, palette(0x214c30, 0x47843a, 0x9cc454)), leafMaterial(wind, { amp: 0.04, key: 'gbush', cards: true }), bushes, setL, { cast: true }));

  // 洞壁脚下与岸边的蕨类
  const ferns = [];
  for (let i = 0; i < 30; i++) {
    const sg = i % 2 ? 1 : -1, u = sg * (2.05 + R() * 0.4), v = lerp(CAVE.v0 - 0.6, CAVE.v1 + 1.4, R());
    ferns.push([u, hAt(u, v) - 0.02, v, 0.7 + R() * 0.5]);
  }
  for (let i = 0; i < 80; i++) {
    const [u, v] = lakePt(R() * 6.28, 0.8 + R() * 1.5);
    if (dockNear(u, v, 0.4) || nearCave(u, v, 0) || nearFalls(u, v, 3)) continue;
    const y = hAt(u, v);
    if (y > G.shore + 0.4) continue;
    ferns.push([u, y - 0.02, v, 0.9 + R() * 0.8]);
  }
  frame.add(instanced(fernGeo(), leafMaterial(wind, { amp: 0.04, key: 'fern' }), ferns, setL));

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
    const len = 16, w = 1.4 + R() * 1.4;
    const geo = new THREE.PlaneGeometry(w, len, 1, 1);
    const P = geo.attributes.position;
    for (let k = 0; k < P.count; k++) if (P.getY(k) < 0) P.setX(k, P.getX(k) * 1.7);
    const u = -8 + i * 2.0 + R() * 0.6, v = -8 + (i % 3) * 6 + R() * 2;
    for (const ry of [0, 1.1]) {
      const m = new THREE.Mesh(geo, rayMat);
      m.position.set(-u, G.water + 6.5, v);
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
  const bGeo = butterflyGeometry();
  const flies = [];
  const homes = [[-1.3, 2.6, CAVE.v1 + 0.6], [1.5, 2.2, CAVE.v1 + 1.2], [-7.5, 1.0, -10.3], [-4.2, 1.1, -7.0], [-10.5, 1.2, -11.5], [0.2, 2.8, CAVE.v0 + 1.5], [-5.5, 0.9, -9.0]];
  homes.forEach(([u, y, v], i) => {
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, color: i % 2 ? 0x4aa8ff : 0x6ac8ff, side: THREE.DoubleSide });
    const ph = { value: i * 1.3 };
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uT = wind; sh.uniforms.uP = ph;
      sh.vertexShader = 'uniform float uT, uP;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float fl = .25 + .8 * (.5 + .5 * sin(uT * 14. + uP));
        float ax = abs(position.x);
        transformed.x = sign(position.x) * ax * cos(fl);
        transformed.y = ax * sin(fl);`);
    };
    mat.customProgramCacheKey = () => 'butterfly-v9';
    const m = new THREE.Mesh(bGeo, mat); m.scale.setScalar(1.7); frame.add(m);
    flies.push({ m, u, y: G.shore + y, v, i });
  });

  // ---------- 跃水小鱼 ----------
  const fishG = new Geo();
  fishG.add(new THREE.SphereGeometry(1, 10, 6), M4(0, 0, 0, 0.025, 0.04, 0.1), (v, n, c) => c.setRGB(0.75 + n.y * 0.2, 0.82 + n.y * 0.15, 0.9));
  fishG.add(new THREE.ConeGeometry(0.035, 0.06, 4), M4(0, 0, -0.12, 0.3, 1, 1, 0, Math.PI / 2), (v, n, c) => c.setRGB(0.7, 0.78, 0.86));
  const fishMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.3, emissive: 0x303840 });
  const fishGeo = fishG.build();
  const fishes = [];
  const ringMat = () => new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const ringG = new THREE.RingGeometry(0.8, 1, 24).rotateX(-Math.PI / 2);
  const dropG = new THREE.SphereGeometry(0.015, 5, 4);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xeafcff, transparent: true, opacity: 0.85 });
  [[-1.8, -6.5], [2.5, -9.5], [-1.5, -3.0], [FALLS.u - 2.5, FALLS.v - 4.5], [6, -3]].forEach(([u, v], i) => {
    const f = new THREE.Mesh(fishGeo, fishMat); f.visible = false; frame.add(f);
    const rings = [0, 1].map(() => { const r = new THREE.Mesh(ringG, ringMat()); r.renderOrder = 4; frame.add(r); return r; });
    const drops = Array.from({ length: 6 }, () => { const d = new THREE.Mesh(dropG, dropMat); d.visible = false; frame.add(d); return d; });
    fishes.push({ f, rings, drops, u, v, i, period: 5 + i * 1.3, off: i * 1.7, dir: R() * 6.28 });
  });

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
    target.position.copy(G.v3(2.0, G.water + 0.02, 3.0));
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
  }
  setTime('morning');

  function update(t) {
    now = t;
    const ht = t - targetHit, bounce = ht < 1.5 ? Math.sin(ht * 12) * (1 - ht / 1.5) : 0;
    target.position.y = G.water + 0.02 + Math.sin(t * 1.4) * 0.015 + Math.abs(bounce) * 0.08;
    target.rotation.y = t * 0.15 + bounce * 0.4;
    for (const m of mist) {
      const l = (t * 0.22 + m.ph) % 1;
      m.s.position.set(m.base.x + m.ox * (0.6 + l * 0.6) - G.fx * l * 0.8, m.base.y + 0.3 + l * 2.4, m.base.z + m.oz * (0.6 + l * 0.6) - G.fz * l * 0.8);
      m.s.scale.setScalar(m.sz * (0.7 + l * 1.1));
      m.s.material.opacity = Math.sin(l * Math.PI) * 0.28;
    }
    for (const b of flies) {
      const a = t * 0.4 + b.i * 2.1;
      const x = -b.u + Math.sin(a) * 0.6 + Math.sin(a * 2.3) * 0.15, z = b.v + Math.cos(a * 0.8) * 0.5;
      const y = b.y + Math.sin(t * 1.3 + b.i) * 0.18 + Math.sin(t * 5 + b.i) * 0.02;
      const nx = -b.u + Math.sin(a + 0.05) * 0.6 + Math.sin((a + 0.05) * 2.3) * 0.15, nz = b.v + Math.cos((a + 0.05) * 0.8) * 0.5;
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
        r.material.opacity = (1 - rt / 1.4) * 0.6;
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

  return { group: out, frame, seat, target, hitTarget, lagoon, dock, falls, update, setTime, occludes, counts: { pads: pads.length, lotuses: lotuses.length, trees: ctrees.length, bushes: bushes.length } };
}
