import * as THREE from 'three';
import { Geo, M4, rockGeo, rockColor, leafMaterial, solidMaterial, instanced, palette, puff, softTexture } from './natureKit.js';
import { cliffTreeGeo, bushGeo } from './trees.js';
import { rng, fbm2, noise2, ss, clamp, lerp, GROTTO as G, CAVE, lagoonR, FALLS, DOCK, onDock, trailInfo } from './expansionLayout.js';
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
  const rockBase = C(0xa48c72), rockDark = C(0x6a584a), mossC = C(0x5f7f36);
  const NV = 26, NA = 30;
  const archPt = (v, a, off) => {
    // a: 0..1 从左墙脚到右墙脚
    const th = a * Math.PI;
    const n = (fbm2(v * 0.45 + 3, a * 3.2, 3) - 0.5) * 1.3 + (noise2(v * 1.6, a * 9) - 0.5) * 0.35;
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
  const caveMat = solidMaterial('cave', { strata: 1.1, moss: 0.5 });
  caveMat.side = THREE.DoubleSide;
  const caveMesh = new THREE.Mesh(caveGeo, caveMat);
  caveMesh.castShadow = caveMesh.receiveShadow = true;
  frame.add(caveMesh);

  // 洞口周围堆叠的岩石，让拱门融入崖壁
  const rocks = new Geo();
  const rg = [rockGeo(1, 2), rockGeo(2, 2), rockGeo(3, 2), rockGeo(4, 3, 0.18)];
  const rc = rockColor(0x93806c, 0.8);
  const rock = (u, y, v, sx, sy, sz, ry = R() * 6.28) => rocks.add(rg[Math.floor(R() * rg.length)], M4(-u, y, v, sx, sy, sz, ry), rc);
  for (const sg of [-1, 1]) {
    for (let v = CAVE.v0 - 0.6; v <= CAVE.v1 + 0.6; v += 1.1) {
      rock(sg * (CAVE.half + 1.5), CAVE.floor + 0.6 + R() * 0.8, v, 1.3, 1.6 + R() * 0.8, 1.2);
      rock(sg * (CAVE.half + 1.1), CAVE.floor + 2.6 + R() * 0.5, v + 0.4, 1.0, 1.1, 1.0);
    }
    for (let v = CAVE.v0; v <= CAVE.v1; v += 0.9) {
      const [x, z] = G.w(sg * (CAVE.half + 0.55), v);
      colliders.push({ type: 'circle', x, z, r: 0.75, tag: 'caveWall' });
    }
  }
  for (let v = CAVE.v0; v <= CAVE.v1; v += 1.2) rock((R() - 0.5) * 2, CAVE.floor + CAVE.height + 1.5, v, 2.2, 0.9, 1.3);

  // ---------- 崖壁岩石与瀑布阶梯 ----------
  for (let i = 0; i < 46; i++) {
    const a = i / 46 * Math.PI * 2 + R() * 0.12;
    const cu = Math.cos(a), cv = Math.sin(a);
    // 找到崖脚
    let rr = 1.0, u = 0, v = 0;
    for (; rr < 2.2; rr += 0.03) { u = cu * 6.2 * rr; v = 0.4 + cv * 5.4 * rr; if (hAt(u, v) > G.shore + 0.8) break; }
    if (rr >= 2.2) continue;
    if (Math.abs(u) < CAVE.half + 1.8 && v < -4) continue;
    if (Math.abs(u - FALLS.u) < 2.6 && v > 3) continue;
    const [x, z] = G.w(u, v);
    if (onDock(x, z, 1.2)) continue;
    const s = 0.4 + R() * 0.8;
    rock(u + cu * 0.4, G.shore + s * 0.1, v + cv * 0.4, s * 1.3, s * 0.9, s);
    if (R() < 0.7) {
      const u2 = u + cu * 1.0, v2 = v + cv * 1.0, h2 = hAt(u2, v2);
      rock(u2 + cu * 0.3, h2 - 0.8, v2 + cv * 0.3, s * 1.2, s * 1.6, s * 1.1);
    }
  }
  // 瀑布两侧的阶梯岩台
  const tiers = [[FALLS.v + 0.15, 3.2], [FALLS.v + 1.45, 5.6], [FALLS.v + 2.75, 8.6]];
  for (const [tv, ty] of tiers) {
    for (const sg of [-1, 1]) {
      rock(FALLS.u + sg * 1.9, ty - 1.0, tv + 0.3, 0.8, 1.4, 0.9);
      rock(FALLS.u + sg * 2.6, ty - 0.2, tv + 0.9, 1.2, 1.1, 1.1);
      rock(FALLS.u + sg * 1.5, ty + 0.05, tv + 0.6, 0.45, 0.35, 0.6);
    }
  }
  rock(FALLS.u, 9.4, FALLS.v + 5.2, 2.8, 1.3, 1.1, 0);
  for (const sg of [-1, 1]) { rock(FALLS.u + sg * 1.5, 9.0, FALLS.v + 3.6, 0.8, 0.9, 1.0); rock(FALLS.u + sg * 2.2, 9.3, FALLS.v + 4.2, 1.1, 1.1, 1.0); }
  // 洞内地面的碎石
  for (let i = 0; i < 40; i++) {
    const sg = R() < 0.5 ? -1 : 1, u = sg * (1.3 + R() * 1.0), v = lerp(CAVE.v0 - 0.5, CAVE.v1 + 0.8, R());
    const s = 0.06 + R() * 0.14;
    rock(u, hAt(u, v) - 0.01, v, s * 1.3, s * 0.6, s);
  }
  // 洞口前的岸线卵石，柔化水陆交界
  for (let i = 0; i < 70; i++) {
    const a = -Math.PI / 2 + (R() - 0.5) * 2.2;
    let u = Math.cos(a) * 6.2, v = 0.4 + Math.sin(a) * 6.4;
    const r = lagoonR(u, v); u /= r; v = 0.4 + (v - 0.4) / r;
    const k = 0.97 + R() * 0.08; u *= k; v = 0.4 + (v - 0.4) * k;
    const [x, z] = G.w(u, v);
    if (onDock(x, z, 0.5)) continue;
    const s = 0.08 + R() * 0.16;
    rock(u, hAt(u, v) - 0.03, v, s * 1.4, s * 0.55, s);
  }
  // 岸边小石
  for (let i = 0; i < 26; i++) {
    const a = R() * 6.28;
    let u = Math.cos(a) * 6.2, v = 0.4 + Math.sin(a) * 5.4;
    const r = lagoonR(u, v); u /= r; v = 0.4 + (v - 0.4) / r;
    const [x, z] = G.w(u, v);
    if (onDock(x, z, 0.8) || (Math.abs(u) < 2.5 && v < -3)) continue;
    const s = 0.15 + R() * 0.25;
    rock(u, hAt(u, v) - 0.02, v, s * 1.3, s * 0.7, s);
  }
  const rockMesh = new THREE.Mesh(rocks.build(), solidMaterial('grottoRock', { strata: 1, moss: 0.45 }));
  rockMesh.castShadow = rockMesh.receiveShadow = true;
  frame.add(rockMesh);

  // ---------- 泻湖水面 ----------
  const lagGeo = new THREE.PlaneGeometry(15, 16, 100, 106).rotateX(-Math.PI / 2);
  {
    const P = lagGeo.attributes.position, dep = new Float32Array(P.count);
    for (let i = 0; i < P.count; i++) {
      const u = -P.getX(i), v = P.getZ(i) - 0.2;
      P.setZ(i, v); P.setY(i, G.water);
      dep[i] = G.water - hAt(u, v);
    }
    lagGeo.setAttribute('aDepth', new THREE.BufferAttribute(dep, 1));
  }
  const fallBase = G.w(FALLS.u, FALLS.v - 0.4);
  const lagMat = new THREE.ShaderMaterial({
    uniforms: { ...U, ...shoreU, uFall: { value: new THREE.Vector2(...fallBase) } },
    transparent: true, depthWrite: false,
    vertexShader: `attribute float aDepth; varying float vD; varying vec3 vW; uniform float uTime;
      void main(){ vD = aDepth; vec4 w = modelMatrix * vec4(position, 1.);
        w.y += sin(w.x * 1.3 + uTime * 1.1) * .008 + sin(w.z * 1.7 - uTime * .9) * .006;
        vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime, uDusk; uniform vec3 uSun, uSunC, uTop, uHor; uniform vec2 uFall;
      varying float vD; varying vec3 vW;
      ${SHORE_GLSL}
      vec2 ng(vec2 p){ float e = .2; float n = sNoise(p); return vec2(sNoise(p + vec2(e, 0.)) - n, sNoise(p + vec2(0., e)) - n) / e; }
      void main(){
        if (vD < -.08) discard;
        vec2 p = vW.xz;
        vec3 V = normalize(cameraPosition - vW);
        vec2 g = ng(p * 1.4 + uTime * vec2(.18, .12)) * .05 + ng(p * 3.3 - uTime * vec2(.2, .25)) * .03 + ng(p * 7. + uTime * .4) * .012;
        g += vec2(sin(p.x * 2. + uTime), cos(p.y * 2.3 - uTime * .8)) * .02;
        vec2 fd = p - uFall; float fl = length(fd);
        float ring = sin(fl * 7. - uTime * 3.) * exp(-fl * .45);
        g += fd / max(fl, .01) * ring * .08;
        vec3 N = normalize(vec3(-g.x, 1., -g.y));
        float d = max(vD, 0.);
        vec3 shallow = vec3(.22, .72, .62), deep = vec3(.03, .36, .40);
        vec3 body = mix(shallow, deep, smoothstep(.05, .75, d));
        body = mix(body, body * vec3(.8, .75, .95), uDusk * .6);
        body *= mix(vec3(1.), uSunC, .15);
        vec3 Rf = refract(-V, N, .75);
        vec2 bp = p + Rf.xz / max(.3, -Rf.y) * d;
        float ca = caustic(bp, uTime);
        body += uSunC * ca * .12 * (1. - smoothstep(.2, .8, d)) * (1. - uDusk * .7);
        vec3 Rr = reflect(-V, N); Rr.y = abs(Rr.y);
        vec3 sky = mix(uHor, uTop, pow(smoothstep(0., .6, Rr.y), .6));
        // 周围崖壁与树影的倒影
        float env = (1. - smoothstep(.05, .45, Rr.y)) * (.55 + .45 * sNoise(Rr.xz * 6. + p * .2));
        sky = mix(sky, vec3(.12, .26, .14) * mix(1., .5, uDusk), env * .65);
        float fres = .03 + .97 * pow(1. - max(dot(N, V), 0.), 4.);
        vec3 c = mix(body, sky, clamp(fres * .7 + .04, 0., .6));
        float s = max(dot(Rr, normalize(uSun)), 0.);
        c += uSunC * (pow(s, 200.) * .8 + pow(s, 20.) * .06);
        float edge = 1. - smoothstep(.0, .07, d + (sNoise(p * 3. + uTime * .3) - .5) * .04);
        float foam = edge * (.45 + .4 * sNoise(p * 8. + uTime * .5));
        float ff = (1. - smoothstep(.4, 2.2, fl)) * (.5 + .5 * sNoise(p * 4. - uTime));
        foam = max(foam, ff * .7);
        c = mix(c, mix(vec3(.95, 1., .98), vec3(1., .8, .65), uDusk), clamp(foam, 0., .85));
        float a = mix(.7, .94, smoothstep(0., .5, d));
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
  const fallMat = new THREE.ShaderMaterial({
    uniforms: { ...U }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime, uDusk; uniform vec3 uSunC; varying vec2 vUv; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec2 q = vec2(vUv.x * 9., vW.y * .9 + uTime * 2.6);
        float s1 = n(q), s2 = n(vec2(vUv.x * 22., vW.y * 1.8 + uTime * 4.2)), s3 = n(vec2(vUv.x * 4., vW.y * .5 + uTime * 1.6));
        float streak = smoothstep(.35, .8, s1 * .5 + s2 * .35 + s3 * .3);
        vec3 water = mix(vec3(.55, .82, .86), vec3(.97, 1., 1.), streak * .8 + .15);
        water = mix(water, vec3(1.), smoothstep(.7, 1., vUv.y) * .6);
        water *= mix(vec3(1.), uSunC, .25) * mix(1., .7, uDusk);
        float side = smoothstep(0., .18, vUv.x) * smoothstep(1., .82, vUv.x);
        float a = side * (.7 + .3 * streak) * smoothstep(0., .03, vUv.y);
        gl_FragColor = vec4(water, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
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
  const levels = [[FALLS.v + 2.75, 8.6, 5.6, 1.7], [FALLS.v + 1.45, 5.6, 3.2, 2.0], [FALLS.v + 0.15, 3.2, G.water, 2.3]];
  for (const [lv, top, bot, w] of levels) {
    const pos = [], uv = [], idx = [];
    const S = 14, W = 8;
    for (let j = 0; j <= S; j++) {
      const t = j / S;
      const y = lerp(top + 0.08, bot - 0.02, t);
      const vv = lv - 0.2 - Math.sqrt(t) * 0.5;
      for (let i = 0; i <= W; i++) {
        const s = i / W;
        const uu = FALLS.u + (s - 0.5) * w * (1 + t * 0.15);
        pos.push(-uu, y, vv + Math.sin(s * Math.PI) * -0.08);
        uv.push(s, t);
        if (i < W && j < S) { const k = j * (W + 1) + i; idx.push(k, k + W + 1, k + 1, k + 1, k + W + 1, k + W + 2); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    const m = new THREE.Mesh(g, fallMat); m.renderOrder = 3; frame.add(m);
    // 台面上的水流
    const run = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, 1.0).rotateX(-Math.PI / 2), fallMat);
    run.position.set(-FALLS.u, top + 0.05, lv + 0.3); run.renderOrder = 3; frame.add(run);
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.5, w * 1.1).rotateX(-Math.PI / 2), foamMat);
    foam.position.set(-FALLS.u, bot + 0.1, lv - 0.7); foam.renderOrder = 4; frame.add(foam);
    falls.push(G.v3(FALLS.u, bot, lv - 0.7));
  }

  // 水雾
  const tex = softTexture();
  const mist = [];
  for (let i = 0; i < 26; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xf4fbff, transparent: true, opacity: 0, depthWrite: false }));
    s.renderOrder = 5; out.add(s);
    mist.push({ s, base: falls[i % 3 === 0 ? 1 : i % 5 === 0 ? 0 : 2], ph: R(), ox: (R() - 0.5) * 2.2, oz: (R() - 0.5) * 1.2, sz: 0.8 + R() * 1.0 });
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
  const [A, Bd] = DOCK.rects;
  plank(A.u0, A.u1, A.v0, A.v1, true);
  plank(Bd.u0, Bd.u1, Bd.v0, Bd.v1, false);
  const posts = [];
  for (let u = A.u0 + 0.6; u <= A.u1; u += 1.15) for (const v of [A.v0 + 0.08, A.v1 - 0.08]) posts.push([u, v]);
  for (let v = Bd.v0 + 0.6; v <= Bd.v1; v += 1.1) for (const u of [Bd.u0 + 0.08, Bd.u1 - 0.08]) posts.push([u, v]);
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
  const clusters = [[1.0, 3.4], [4.6, 2.2], [-0.6, 3.9], [5.0, -0.6], [0.6, 1.8], [-1.2, 2.6]];
  for (const [cu, cv] of clusters) for (let i = 0; i < 9; i++) {
    const u = cu + (R() - 0.5) * 2.0, v = cv + (R() - 0.5) * 1.6;
    const [x, z] = G.w(u, v);
    if (lagoonR(u, v) > 0.9 || onDock(x, z, 0.4)) continue;
    const s = 0.7 + R() * 0.7;
    pads.push([u, v, s]);
    if (R() < 0.5) lotuses.push([u + 0.05, v, 1.3 + R() * 0.7]);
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
  const coralSpots = [[-7.4, -4.2], [-8.0, -0.8], [-7.2, -5.0], [-6.4, -4.6], [-8.3, 0.4], [-6.0, -5.2], [6.6, -2.5], [6.9, 0.2], [-4.6, -6.0]];
  for (const [u, v] of coralSpots) {
    const [x, z] = G.w(u, v);
    if (onDock(x, z, 0.3)) continue;
    corals.push([u, hAt(u, v) - 0.03, v, 1.3 + R() * 0.8]);
  }
  frame.add(instanced(coralGeo, solidMaterial('coral', { strata: 0.3 }), corals, ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(-u, y, v), q, sc.setScalar(s)); }, { cast: true }));

  // ---------- 藤蔓 ----------
  const vines = new Geo();
  const vc0 = C(0x2f6a2c), vc1 = C(0x7fb04a);
  const vo = new THREE.Vector3(), vd = new THREE.Vector3(), vs = new THREE.Vector3(), vn = new THREE.Vector3(), vcol = new THREE.Color();
  const vine = (u, y, v, len, sway = 1) => {
    const ph = R() * 6.28;
    const steps = Math.ceil(len / 0.09);
    let prev = null;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -u + Math.sin(t * 4 + ph) * 0.05, yy = y - len * t, z = v + Math.cos(t * 3 + ph) * 0.05;
      if (prev) {
        const a = vines.v(prev[0] - 0.008, prev[1], prev[2], 0, 1, 0, vc0, prev[3]), b = vines.v(prev[0] + 0.008, prev[1], prev[2], 0, 1, 0, vc0, prev[3]);
        const c = vines.v(x + 0.008, yy, z, 0, 1, 0, vc0, t * sway), d = vines.v(x - 0.008, yy, z, 0, 1, 0, vc0, t * sway);
        vines.quad(a, b, c, d);
      }
      prev = [x, yy, z, t * sway];
      const ang = i * 2.4 + ph;
      vo.set(x, yy, z);
      vd.set(Math.cos(ang), -0.5, Math.sin(ang)).normalize();
      vs.set(-Math.sin(ang), 0.3, Math.cos(ang)).normalize();
      vn.set(Math.cos(ang) * 0.4, 1, Math.sin(ang) * 0.4).normalize();
      vcol.copy(vc0).lerp(vc1, R() * 0.8);
      vines.leaf(vo, vd, vs, 0.14 + R() * 0.08, 0.065, vc0, vcol, vn, t * sway);
    }
  };
  for (let i = 0; i < 120; i++) {
    const v = lerp(CAVE.v0 - 0.1, CAVE.v1 + 0.1, R());
    const a = 0.08 + R() * 0.84;
    const [u, y] = archPt(v, a, -0.02);
    const room = y - (CAVE.floor + 2.3);
    const len = Math.abs(u) > 1.5 ? 0.8 + R() * 1.6 : Math.max(0.2, Math.min(room, 0.3 + R() * 0.9));
    vine(u, y, v, Math.min(len, y - CAVE.floor - 0.1));
  }
  // 洞口两端垂下的藤帘
  // 洞口拱沿的茂密藤叶
  const vpal = palette(0x2a5a2a, 0x4f8a38, 0x8fbc52);
  for (const v of [CAVE.v0 - 0.2, CAVE.v1 + 0.2]) for (let i = 0; i <= 16; i++) {
    const a = 0.1 + i / 16 * 0.8;
    const [u, y] = archPt(clamp(v, CAVE.v0, CAVE.v1), a, 0.35);
    puff(vines, R, -u, y, v, 0.55, 0.4, 0.45, vpal, { leaves: 18, leafLen: 0.3, sway: 0.4 });
  }
  // 洞壁上攀爬的藤叶
  for (let i = 0; i < 40; i++) {
    const v = lerp(CAVE.v0, CAVE.v1, R()), a = R() < 0.5 ? 0.05 + R() * 0.25 : 0.7 + R() * 0.25;
    const [u, y] = archPt(v, a, -0.05);
    puff(vines, R, -u, y, v, 0.3, 0.4, 0.35, vpal, { leaves: 12, leafLen: 0.24, core: false, sway: 0.3 });
  }
  for (const v of [CAVE.v0 - 0.3, CAVE.v1 + 0.3]) for (let i = 0; i < 40; i++) {
    const a = 0.12 + R() * 0.76;
    const [u, y] = archPt(clamp(v, CAVE.v0, CAVE.v1), a, 0.15);
    const len = Math.abs(u) > 1.6 ? 1.0 + R() * 1.8 : 0.3 + R() * 0.8;
    vine(u, y, v, Math.min(len, y - CAVE.floor - 0.1));
  }
  // 崖壁上的垂苔
  for (let i = 0; i < 110; i++) {
    const a = R() * 6.28, cu = Math.cos(a), cv = Math.sin(a);
    let rr = 1.1, u = 0, v = 0;
    for (; rr < 2.3; rr += 0.03) { u = cu * 6.2 * rr; v = 0.4 + cv * 5.4 * rr; if (hAt(u, v) > G.shore + 2.5) break; }
    if (rr >= 2.3 || (Math.abs(u - FALLS.u) < 1.8 && v > 3) || (Math.abs(u) < 3 && v < -4)) continue;
    const top = hAt(u + cu * 0.4, v + cv * 0.4);
    vine(u - cu * 0.1, top, v - cv * 0.1, Math.min(2.2, top - G.shore - 0.3) * (0.5 + R() * 0.5), 0.5);
  }
  const vineMesh = new THREE.Mesh(vines.build(), leafMaterial(wind, { amp: 0.05, key: 'vine' }));
  vineMesh.receiveShadow = true;
  frame.add(vineMesh);

  // ---------- 崖壁树木与灌木 ----------
  const ct = cliffTreeGeo();
  const ctrees = [], bushes = [];
  for (let i = 0; i < 1500 && ctrees.length < 40; i++) {
    const a = R() * 6.28, rr = 1.45 + R() * 0.9;
    const u = Math.cos(a) * 6.2 * rr, v = 0.4 + Math.sin(a) * 5.4 * rr;
    if (Math.abs(u) < 4 && v < -5) continue;
    if (Math.abs(u - FALLS.u) < 3 && v > 3) continue;
    const [x, z] = G.w(u, v);
    const y = terrain.at(x, z);
    if (y < 3.2 || terrain.normalY(x, z, 0.4) < 0.55) continue;
    if (ctrees.some((t) => Math.hypot(t[0] - u, t[2] - v) < 1.9)) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 1.2) continue;
    let lo = y; for (let k = 0; k < 6; k++) lo = Math.min(lo, terrain.at(x + Math.cos(k) * 0.3, z + Math.sin(k) * 0.3));
    const s = 0.8 + R() * 0.6;
    ctrees.push([u, lo - 0.1, v, s]);
    colliders.push({ type: 'circle', x, z, r: 0.25 * s, tag: 'tree' });
  }
  // 洞顶上的树
  ctrees.push([0.6, CAVE.floor + CAVE.height + 2.0, (CAVE.v0 + CAVE.v1) / 2, 0.8]);
  for (let i = 0; i < 4000 && bushes.length < 230; i++) {
    const a = R() * 6.28, rr = 1.15 + R() * 1.35;
    const u = Math.cos(a) * 6.2 * rr, v = 0.4 + Math.sin(a) * 5.4 * rr;
    if (Math.abs(u) < CAVE.half + 0.8 && v < -4) continue;
    if (Math.abs(u - FALLS.u) < 2.0 && v > 3) continue;
    const [x, z] = G.w(u, v);
    if (onDock(x, z, 0.8)) continue;
    const y = terrain.at(x, z);
    if (y < G.shore + 0.3) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.5) continue;
    bushes.push([u, y - 0.2, v, 0.9 + R() * 1.1]);
  }
  for (let i = 0; i < 14; i++) {
    const v = lerp(CAVE.v0, CAVE.v1, R()), u = (R() - 0.5) * 4;
    bushes.push([u, CAVE.floor + CAVE.height + 1.9 - Math.abs(u) * 0.3, v, 0.9 + R() * 0.6]);
  }
  for (const sg of [-1, 1]) for (let k = 0; k < 3; k++) {
    const u = FALLS.u + sg * (2.3 + k * 0.5), v = FALLS.v + 0.8 + k * 1.4;
    bushes.push([u, hAt(u, v) - 0.2, v, 1.2 + R() * 0.5]);
  }
  for (let k = -2; k <= 2; k++) { const u = FALLS.u + k * 1.1, v = FALLS.v + 5.0; bushes.push([u, hAt(u, v) + 0.6, v, 1.6]); }
  // 外崖上的绿意
  for (let i = 0; i < 1600; i++) {
    const a = R() * 6.28, rr = 1.9 + R() * 0.8;
    const u = Math.cos(a) * 6.2 * rr, v = 0.4 + Math.sin(a) * 5.4 * rr;
    const [x, z] = G.w(u, v), y = terrain.at(x, z);
    if (y < 0.8 || y > 9) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.6) continue;
    if (Math.abs(u) < 3.5 && v < -5) continue;
    if (terrain.normalY(x, z, 0.3) > 0.85 && R() < 0.6) continue;
    bushes.push([u, y - 0.25, v, 1.0 + R() * 1.0]);
    if (bushes.length > 420) break;
  }
  // 新旧岛屿衔接处的灌木，柔化过渡
  const R2 = rng(4242);
  for (let i = 0, n = 0; i < 3000 && n < 70; i++) {
    const x = 4 + R2() * 12, z = -15 + R2() * 12;
    if (!terrain.isNew(x, z) || terrain.base.at(x, z) > -0.2) continue;
    const y = terrain.at(x, z);
    if (y < 0.7) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.8) continue;
    const [u, v] = G.l(x, z);
    if (Math.abs(u) < CAVE.half + 1.2 && v > CAVE.v0 - 3) continue;
    if (lagoonR(u, v) < 1.5) continue;
    bushes.push([u, y - 0.2, v, 0.8 + R2() * 0.8]); n++;
  }
  // 外崖下段的垂挂绿植
  for (let i = 0, n = 0; i < 4000 && n < 160; i++) {
    const a = R2() * 6.28, rr = 1.8 + R2() * 0.9;
    const u = Math.cos(a) * 6.2 * rr, v = 0.4 + Math.sin(a) * 5.4 * rr;
    const [x, z] = G.w(u, v), y = terrain.at(x, z);
    if (y < 0.6 || !terrain.isNew(x, z)) continue;
    if (Math.abs(u) < 4 && v < -5) continue;
    const ti = trailInfo(x, z); if (ti.d < ti.w + 0.8) continue;
    if (terrain.normalY(x, z, 0.3) > 0.8) continue;
    bushes.push([u, y - 0.35, v, 1.1 + R2() * 1.1]); n++;
  }
  // 洞门外侧的绿植
  for (const sg of [-1, 1]) for (let k = 0; k < 10; k++) {
    const v = lerp(CAVE.v0 - 0.4, CAVE.v1, R2());
    const u = sg * (CAVE.half + 2.6 + R2() * 0.8);
    const y = CAVE.floor + R2() * 3.2;
    bushes.push([u, y, v, 1.0 + R2() * 0.7]);
  }
  const setL = ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, R() * 6.28); m.compose(p.set(-u, y, v), q, sc.setScalar(s)); };
  const ry = ctrees.map(() => R() * 6.28);
  const setT = ([u, y, v, s], i, m) => { q.setFromAxisAngle(Y, ry[i]); m.compose(p.set(-u, y, v), q, sc.setScalar(s)); };
  frame.add(instanced(ct.trunk, solidMaterial('bark', { strata: 0.6 }), ctrees, setT, { cast: true }));
  frame.add(instanced(ct.leaves, leafMaterial(wind, { amp: 0.06, key: 'ctree' }), ctrees, setT, { cast: true }));
  frame.add(instanced(bushGeo(61, palette(0x2a5a2e, 0x4f8c3a, 0x96c056)), leafMaterial(wind, { amp: 0.04, key: 'gbush' }), bushes, setL, { cast: true }));

  // ---------- 体积光束 ----------
  const rayMat = new THREE.ShaderMaterial({
    uniforms: { ...U, uA: { value: 0.3 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uA, uTime; uniform vec3 uSunC; varying vec2 vUv;
      void main(){ float x = abs(vUv.x - .5) * 2.;
        float edge = 1. - smoothstep(.1, 1., x);
        float streak = .7 + .3 * sin(vUv.x * 18. + uTime * .3) * sin(vUv.x * 7. - uTime * .2);
        float along = smoothstep(0., .3, vUv.y) * smoothstep(1., .6, vUv.y);
        float a = edge * along * streak * uA;
        gl_FragColor = vec4(mix(vec3(1., .88, .62), uSunC, .4) * a, a); }`,
  });
  const rays = [];
  for (let i = 0; i < 7; i++) {
    const len = 11, w = 0.9 + R() * 0.9;
    const geo = new THREE.PlaneGeometry(w, len, 1, 1);
    const P = geo.attributes.position;
    for (let k = 0; k < P.count; k++) if (P.getY(k) < 0) P.setX(k, P.getX(k) * 1.7);
    const u = -5 + i * 1.6 + R() * 0.4, v = -1.5 + (i % 3) * 2.2 + R();
    for (const ry of [0, 1.1]) {
      const m = new THREE.Mesh(geo, rayMat);
      m.position.set(-u, G.water + 4.6, v);
      m.rotation.set(0, ry, 0.5, 'YXZ');
      m.renderOrder = 6; frame.add(m); rays.push(m);
    }
  }
  // 光尘
  const MN = 140, mp = new Float32Array(MN * 3), ms = new Float32Array(MN);
  for (let i = 0; i < MN; i++) { mp.set([(R() - 0.5) * 12, G.water + 0.4 + R() * 6, (R() - 0.5) * 12 - 2], i * 3); ms[i] = R(); }
  const mg = new THREE.BufferGeometry();
  mg.setAttribute('position', new THREE.BufferAttribute(mp, 3)); mg.setAttribute('aSeed', new THREE.BufferAttribute(ms, 1));
  const motes = new THREE.Points(mg, new THREE.ShaderMaterial({
    uniforms: { ...U, uPx: { value: Math.min(devicePixelRatio, 2) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uPx; attribute float aSeed; varying float vA;
      void main(){ vec3 p = position; float t = uTime * (.2 + aSeed * .3) + aSeed * 40.;
        p += vec3(sin(t) * .6, sin(t * .7) * .4, cos(t * .8) * .6);
        vec4 mv = modelViewMatrix * vec4(p, 1.); float d = -mv.z;
        vA = (.5 + .5 * sin(t * 2.)) * smoothstep(.5, 2., d) * (1. - smoothstep(18., 30., d));
        gl_PointSize = clamp(14. * uPx * 2. / max(d, .5), 1., 8. * uPx); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uDusk; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(0., 1., r)) * vA * .7 * (1. - uDusk * .6); gl_FragColor = vec4(1., .93, .75, a); }`,
  }));
  motes.frustumCulled = false; motes.renderOrder = 6; frame.add(motes);

  // ---------- 蓝蝴蝶 ----------
  const bGeo = butterflyGeometry();
  const flies = [];
  const homes = [[-1.2, 2.6, CAVE.v1 + 0.6], [1.4, 2.2, CAVE.v1 + 1.2], [-5.5, 1.0, -2.3], [-3.0, 1.1, 0.2], [-6.8, 1.2, -4.0], [0.2, 2.8, CAVE.v0 + 1.5], [-4.2, 0.9, -1.0]];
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
  [[-1.4, -0.6], [1.6, 1.2], [-1.6, 2.4], [2.6, -1.8]].forEach(([u, v], i) => {
    const f = new THREE.Mesh(fishGeo, fishMat); f.visible = false; frame.add(f);
    const rings = [0, 1].map(() => { const r = new THREE.Mesh(ringG, ringMat()); r.renderOrder = 4; frame.add(r); return r; });
    const drops = Array.from({ length: 6 }, () => { const d = new THREE.Mesh(dropG, dropMat); d.visible = false; frame.add(d); return d; });
    fishes.push({ f, rings, drops, u, v, i, period: 5 + i * 1.3, off: i * 1.7, dir: R() * 6.28 });
  });

  function setTime(k) {
    const t = TIME_PRESETS[k];
    U.uDusk.value = t.dusk || 0;
    U.uSun.value.set(...t.sun).normalize();
    U.uSunC.value.set(t.sunColor);
    U.uTop.value.set(t.top); U.uHor.value.set(t.horizon);
    rayMat.uniforms.uA.value = k === 'dusk' ? 0.12 : k === 'noon' ? 0.24 : 0.32;
    for (const m of mist) m.s.material.color.set(k === 'dusk' ? 0xffd0b0 : 0xf4fbff);
  }
  setTime('morning');

  function update(t) {
    for (const m of mist) {
      const l = (t * 0.22 + m.ph) % 1;
      m.s.position.set(m.base.x + m.ox * (0.6 + l * 0.6) - G.fx * l * 0.8, m.base.y + 0.2 + l * 1.6, m.base.z + m.oz * (0.6 + l * 0.6) - G.fz * l * 0.8);
      m.s.scale.setScalar(m.sz * (0.7 + l * 1.1));
      m.s.material.opacity = Math.sin(l * Math.PI) * 0.3;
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

  return { group: out, frame, seat, lagoon, dock, falls, update, setTime, occludes, counts: { pads: pads.length, lotuses: lotuses.length, trees: ctrees.length, bushes: bushes.length } };
}
