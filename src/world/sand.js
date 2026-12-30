
import * as THREE from 'three';
import { shoreU, SHORE_GLSL, buildShore } from './shore.js';
import { paintU, PAINT_GLSL, PAINT_LIGHT, GOUACHE_GLSL } from './painterly.js';
import { canyonTextures } from './gouache.js';

// 沙滩材质：细沙颗粒、风纹、石英闪光、湿沙反光与冲上沙滩的浪花
function enhanceSand(m, seabed = false) {
  m.roughnessMap = null;
  m.roughness = 0.95;
  if (m.normalScale) m.normalScale.set(0.2, 0.2);
  m.onBeforeCompile = (sh) => {
    const ct = canyonTextures();
    Object.assign(sh.uniforms, shoreU, paintU, { uRockMap: { value: ct.map }, uRockBump: { value: ct.bump } });
    sh.vertexShader = 'varying vec3 vSandW; varying vec3 vSandN;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`);
    sh.fragmentShader = 'uniform float uLakeLook; varying vec3 vSandW; varying vec3 vSandN; uniform sampler2D uRockMap; uniform sampler2D uRockBump;\n' + SHORE_GLSL + PAINT_GLSL + `
vec3 triCore(sampler2D t, vec3 p, vec3 n, float sc){
  vec3 w = pow(abs(n), vec3(4.)); w /= max(w.x + w.y + w.z, 1e-4);
  return texture2D(t, p.zy * sc).rgb * w.x + texture2D(t, p.xz * sc).rgb * w.y + texture2D(t, p.xy * sc).rgb * w.z;
}
` + sh.fragmentShader
      .replace('#include <map_fragment>', `
        #ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D(map, vMapUv, .5);
          diffuseColor *= sampledDiffuseColor;
        #endif
        vec2 sp = vSandW.xz;
        float sDist = length(cameraPosition - vSandW);
        float sNear = 1. - smoothstep(4., 22., sDist);
        vec3 base = diffuseColor.rgb;
        // 识别沙地：暖色、低处、平缓
        float warm = smoothstep(-.01, .06, base.r - base.g) * smoothstep(-.02, .05, base.g - base.b);
        float low = 1. - smoothstep(.55, 1.1, vSandW.y);
        vec2 sh2 = shoreAt(sp);
        float sd = sh2.x;
        // 岸线附近抹平低模三角面的棱角
        float edgeS = (1. - smoothstep(.06, .16, vSandW.y)) * (1. - smoothstep(1.2, 2.2, -sd)) * smoothstep(.0, .3, normalize(vSandN).y) * clamp(warm * 2.5 + .2, 0., 1.);
        vec3 sN = normalize(mix(normalize(vSandN), vec3(0., 1., 0.), edgeS * .85));
        float flat_ = smoothstep(.45, .75, sN.y);
        float sandM = ${seabed ? '1.' : 'max(clamp(warm * 1.6, 0., 1.) * low * flat_, edgeS)'};
        float grain = sHash(floor(sp * 260.));
        float grain2 = sNoise(sp * 90.);
        float macro = sNoise(sp * .7) * .6 + sNoise(sp * 2.3) * .4;
        // 风纹
        vec2 wd = normalize(vec2(.8, .6));
        float warp = sNoise(sp * .9) * 3. + sNoise(sp * 3.) * .8;
        float rp = dot(sp, wd) * 13. + warp * 2.6;
        float ripple = sin(rp) * .5 + .5;
        ripple = pow(ripple, 1.6);
        float ripM = smoothstep(.25, .6, sNoise(sp * .35 + 3.)) * .8 + .2;
        vec3 cleanSand = vec3(.7, .5, .29);
        vec3 sandC = mix(base, cleanSand * (.85 + .35 * dot(base, vec3(.33))), .6);
        // 岸边用干净的沙色盖掉原贴图里的三角色块
        float cleanK = ${seabed ? '0.' : '(1. - smoothstep(.12, .3, vSandW.y)) * (1. - smoothstep(1.6, 3.2, -sd))'};
        sandC = mix(sandC, cleanSand * .97, cleanK);
        sandC *= .9 + .18 * macro;
        sandC *= 1. + (grain - .5) * .07 * sNear + (grain2 - .5) * .1 * sNear;
        // 细沙颗粒与微石子
        float fine = sNoise(sp * 180.) ;
        sandC *= 1. + (fine - .5) * .05 * sNear;
        vec2 pc = sp * 22.;
        vec2 pi = floor(pc), pf = fract(pc) - .5;
        float ph = sHash(pi + 17.);
        vec2 po = (vec2(sHash(pi + 3.1), sHash(pi + 7.7)) - .5) * .5;
        float peb = (1. - smoothstep(.08, .16, length(pf - po))) * step(.9, ph) * sNear;
        sandC = mix(sandC, mix(vec3(.32, .28, .24), vec3(.85, .78, .68), fract(ph * 37.)), peb * .55);
        float speck = step(.985, sHash(floor(sp * 140.) + 5.)) * sNear;
        sandC *= 1. - speck * .1;
        sandC *= .92 + .13 * ripple * ripM;
        sandM = max(sandM, cleanK * flat_);
        // 岩石与其余地表：三平面手绘层理石灰岩，消除原贴图发糊感
        vec3 rockC = paintGrade(base, vec3(.64, .54, .42), .24, .05, .96);
        vec3 rN0 = normalize(vSandN);
        float rockMask = ${seabed ? '0.' : '(1. - sandM) * smoothstep(.18, .55, vSandW.y)'};
        float rBump = .5;
        if (rockMask > .01) {
          float rw = sNoise(sp * .5 + vSandW.y * .4);
          vec3 rp3 = vSandW + vec3(rw * .9, rw * .4, -rw * .7);
          vec3 rTex = mix(triCore(uRockMap, rp3, rN0, .24), triCore(uRockMap, rp3.zyx + 3.1, rN0, .16), .38);
          rBump = triCore(uRockBump, rp3, rN0, .24).r;
          float rl = max(dot(rockC, vec3(.299, .587, .114)), .08);
          vec3 paintedR = rTex * (rl / .31) * vec3(1.06, 1.01, .93);
          float strata = sin(vSandW.y * 5.2 + rw * 3.8 + sNoise(sp * .9) * 1.6);
          float ledge = smoothstep(.62, .92, strata) * (1. - smoothstep(.7, .95, rN0.y));
          float crev = (1. - smoothstep(.24, .48, rBump)) * (1. - rN0.y * .4);
          paintedR *= .92 + .14 * smoothstep(.3, .75, rBump);
          paintedR = mix(paintedR, paintedR * vec3(.72, .70, .82), crev * .42);
          paintedR *= 1. + ledge * .11;
          float faceK = smoothstep(.05, .55, 1. - rN0.y) * .45 + .45;
          rockC = mix(rockC, paintedR, rockMask * faceK);
        }
        // 朝上的岩面覆一层柔和苔藓
        float mossN = sNoise(sp * 1.8 + 5.) * .65 + sNoise(sp * 6.) * .35;
        float moss = ${seabed ? '0.' : 'smoothstep(.52, .88, rN0.y) * smoothstep(.42, .68, mossN) * smoothstep(.4, .8, vSandW.y) * (1. - sandM)'};
        rockC = mix(rockC, mix(vec3(.17, .28, .07), vec3(.3, .4, .11), mossN) * (.85 + .3 * mossN), moss * .65);
        diffuseColor.rgb = mix(rockC, sandC, sandM);
        // 草地微纹理与斑驳光影
        float grassM = ${seabed ? '0.' : 'smoothstep(-.06, .0, base.g - base.r) * smoothstep(.0, .04, base.g - base.b) * smoothstep(.35, .6, vSandW.y) * smoothstep(.5, .8, normalize(vSandN).y)'};
        float gN1 = sNoise(sp * 38.);
        float gN2 = sNoise(sp * 95. + 11.);
        float blades = sNoise(vec2(sp.x * 140., sp.y * 60.)) * .5 + sNoise(vec2(sp.x * 60., sp.y * 140.) + 4.) * .5;
        float dapple = sNoise(sp * 1.4 + 2.) * .6 + sNoise(sp * 4.1) * .4;
        vec3 gC = paintGrade(base, vec3(.24, .38, .09), .25, .045, 1.05) * (.86 + .28 * dapple);
        gC *= 1. + ((gN1 - .5) * .16 + (gN2 - .5) * .1 + (blades - .5) * .16) * sNear;
        gC = mix(gC, gC * vec3(1.12, 1.08, .78), smoothstep(.55, .8, dapple) * .5);
        gC = mix(gC, gC * vec3(.8, .95, .85), smoothstep(.45, .2, dapple) * .5);
        diffuseColor.rgb = mix(diffuseColor.rgb, gC, grassM);
        // 物体根部的草土过渡与柔和接触阴影
        vec2 gao = groundAt(sp + (vec2(sNoise(sp * 3.), sNoise(sp * 3. + 9.)) - .5) * .18);
        float soilM = ${seabed ? '0.' : 'gao.g * smoothstep(.3, .7, sNoise(sp * 2.5 + 4.)) * (1. - sandM * .6)'};
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.3, .24, .13), vec3(.22, .32, .09), sNoise(sp * 5.)), soilM * .45);
        float contact = ${seabed ? '0.' : 'gao.r'};

        // 湿沙带与冲滩浪
        float sw = swashAt(sp);
        float edgeN = (sNoise(sp * 1.1) - .5) * .5 + (sNoise(sp * 4.) - .5) * .12;
        float inland = -sd + edgeN * .5 + tongue(sp);
        float lowH = 1. - smoothstep(.1, .26, vSandW.y + (macro - .5) * .04);
        float wet = (1. - smoothstep(.5, 1.9, inland)) * lowH;
        wet = max(wet, (1. - smoothstep(.0, .1, vSandW.y)) * (1. - smoothstep(1., 2.5, inland)));
        float reach = mix(-.1, .65, sw);
        float wash = ${seabed ? '0.' : '(1. - smoothstep(reach - .12, reach + .04, inland)) * (1. - smoothstep(.08, .15, vSandW.y + (macro - .5) * .03)) * step(-.5, vSandW.y)'};
        float wetM = ${seabed ? '.35' : 'wet * max(sandM, .35 * lowH)'};
        diffuseColor.rgb *= mix(vec3(1.), vec3(.68, .6, .52), wetM * .85);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.8, .95, .95), wash * .6);
      `)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, .4, wetM * .9);
        roughnessFactor = mix(roughnessFactor, .12, wash);
      `)
      .replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        {
          float e = .01;
          float dr = cos(rp) * 13. * .004 * ripM;
          vec2 wd2 = normalize(vec2(.6, .8));
          float rp2 = dot(sp, wd2) * 31. + warp * 3.;
          vec2 gN = wd * dr + wd2 * cos(rp2) * 31. * .0008 * sNear;
          vec2 gp = sp * 60.;
          float g0 = sNoise(gp);
          gN += vec2(sNoise(gp + vec2(.5, 0.)) - g0, sNoise(gp + vec2(0., .5)) - g0) * .08 * sNear;
          vec3 wn = normalize(sN + vec3(-gN.x, 0., -gN.y) * sandM * (1. - wash * .8) * (1. - wet * .4));
          vec3 vn = normalize((viewMatrix * vec4(wn, 0.)).xyz);
          normal = normalize(mix(normal, vn, max(sandM * .85, edgeS)));
          if (grassM > .01) {
            vec2 gq = sp * 45.;
            float q0 = sNoise(gq);
            vec2 gd = vec2(sNoise(gq + vec2(.4, 0.)) - q0, sNoise(gq + vec2(0., .4)) - q0) * .35 * sNear;
            vec3 gn = normalize(sN + vec3(-gd.x, 0., -gd.y));
            normal = normalize(mix(normal, normalize((viewMatrix * vec4(gn, 0.)).xyz), grassM * .7));
          }
          if (rockMask * (1. - grassM) > .05) {
            float eR = .09;
            float r0 = rBump;
            float rx = triCore(uRockBump, vSandW + vec3(eR, 0., 0.), rN0, .24).r;
            float ry = triCore(uRockBump, vSandW + vec3(0., eR, 0.), rN0, .24).r;
            float rz = triCore(uRockBump, vSandW + vec3(0., 0., eR), rN0, .24).r;
            vec3 rGrad = vec3(rx - r0, ry - r0, rz - r0) * (1.45 * (.4 + .6 * sNear));
            vec3 rn = normalize(rN0 - rGrad);
            normal = normalize(mix(normal, normalize((viewMatrix * vec4(rn, 0.)).xyz), rockMask * (1. - grassM) * .35));
          }
        }
      `)
      .replace('#include <opaque_fragment>', `
        {
          vec3 V = normalize(cameraPosition - vSandW);
          vec3 L = normalize(uShoreSun);
          vec3 Nw = sN;
          float lit = smoothstep(.0, .3, dot(Nw, L));
          // 石英闪光
          float qs = sHash(floor(sp * 180.));
          vec3 H = normalize(L + V);
          float spark = step(.993, qs) * smoothstep(.75, .98, dot(Nw, H) + (qs - .995) * 30.) * sNear * sandM * (1. - wet);
          outgoingLight += uShoreSunC * spark * .22 * lit;
          // 湿沙的天空反光
          float fr = .04 + .96 * pow(1. - max(dot(Nw, V), 0.), 5.);
          float phS = swashPhase(sp);
          float film = ${seabed ? '0.' : '(1. - smoothstep(.35, 1.45, inland)) * lowH * (.7 + .3 * (1. - smoothstep(.35, 1., phS))) * (.8 + .2 * sNoise(sp * 2.5))'} ;
          float sheen = clamp(max(wetM * .55, film) * (1. - contact * .5), 0., 1.);
          vec3 skyR = mix(uShoreSky * vec3(.92, 1., 1.1), mix(uShoreSky * vec3(.7, .88, 1.15), uShoreSky, uShoreDusk), smoothstep(.1, .6, V.y));
          outgoingLight = mix(outgoingLight, skyR * 1.05, clamp((fr * 1.4 + .2) * sheen * .85, 0., .62));
          vec3 Rw = reflect(-V, normalize(Nw + vec3((sNoise(sp * 6.) - .5) * .15, 0., (sNoise(sp * 6. + 3.) - .5) * .15)));
          outgoingLight += uShoreSunC * pow(max(dot(Rw, L), 0.), 60.) * sheen * .35;
          // 冲上沙滩的薄水层与泡沫
          float behind = reach - inland;
          float front = (1. - smoothstep(0., .16, abs(behind - .06))) * (.55 + .45 * sNoise(sp * 3. + uShoreT * .3));
          float ph2 = swashPhase(sp);
          float recede = smoothstep(.3, .45, ph2);
          float foam = 0., residue = 0.;
          if (${seabed ? 'false' : 'lowH > .01 && inland < 1. && sDist < 30.'}) {
            vec2 fp = sp + normalize(sp + 1e-3) * sw * .25;
            float dens = wash * (front * 1.1 * (1. - recede * .5) + .6 * (1. - smoothstep(0., .7, behind)) * (1. - recede * .4));
            // 退潮后留在湿沙上慢慢变稀、消散的泡沫网
            float left = recede * (1. - smoothstep(.35, .9, ph2)) * (1. - smoothstep(.5, .75, inland)) * smoothstep(-.2, .1, inland) * step(-.5, vSandW.y);
            float rd = left * .5 * (.5 + .5 * sNoise(sp * 1.8));
            float dd0 = max(dens, rd);
            if (dd0 > .01) foam = foamWeb(fp, uShoreT, dd0) * (.55 + .45 * smoothstep(0., .5, dd0)) * (1. - smoothstep(14., 30., sDist));
          }
          foam = max(foam, ${seabed ? '0.' : 'residue * (1. - smoothstep(.08, .15, vSandW.y))'});
          foam *= lowH;
          vec3 foamC = mix(vec3(.95, .97, .96), vec3(.95, .7, .52), uShoreDusk) * (.75 + .35 * lit);
          outgoingLight = mix(outgoingLight, outgoingLight * vec3(.85, 1.05, 1.05) + uShoreSky * .08, wash * .5);
          outgoingLight = mix(outgoingLight, foamC, clamp(foam, 0., .85));
          // 水下焦散
          float under = smoothstep(0., -.08, vSandW.y);
          if (under > 0. && sDist < 26.) {
            float c = caustic(sp, uShoreT);
            outgoingLight += uShoreSunC * c * .45 * (1. - smoothstep(10., 26., sDist)) * under * (1. - smoothstep(.3, 1.8, -vSandW.y)) * (1. - uShoreDusk * .7);
          }
        }
        ${PAINT_LIGHT}
        ${GOUACHE_GLSL}
        outgoingLight *= mix(vec3(1.), vec3(.52, .50, .58), contact * .82);
        #include <opaque_fragment>
      `);
  };
  m.customProgramCacheKey = () => 'sand-v11' + seabed;
  m.needsUpdate = true;
}

export function createBeach(group, base, terrain, core = null) {
  const coreShore = core ? buildShore(core, { N: 512, R: 28, upload: false }) : null;
  const shore = core ? buildShore(terrain, { N: 1280, R: 76 }) : buildShore(terrain);
  const bedY = (x, z) => -shore.depthOf(Math.max(0, shore.at(x, z))) - 0.02;
  const bs = coreShore || shore;
  const baseBedY = (x, z) => -bs.depthOf(Math.max(0, bs.at(x, z))) - 0.02;
  base.updateMatrixWorld(true);
  base.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) enhanceSand(m);
    // 把原模型水下的平台压到海床之下，消除生硬的多边形边缘
    const p = o.geometry.attributes.position, v = new THREE.Vector3(), inv = o.matrixWorld.clone().invert();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      if (v.y >= 0.12) continue;
      const d = bs.at(v.x, v.z);
      const target = baseBedY(v.x, v.z) - 0.06 * THREE.MathUtils.smoothstep(d, 0, 0.6);
      if (v.y < 0) v.y = Math.min(v.y, target);
      else if (d > -0.8) {
        // 近岸沙坡平滑过渡到海床
        const slopeY = 0.004 - d * 0.14;
        const k = THREE.MathUtils.smoothstep(d, -0.8, -0.1) * (1 - THREE.MathUtils.smoothstep(v.y, 0.06, 0.12));
        v.y = THREE.MathUtils.lerp(v.y, Math.min(v.y, Math.max(target, slopeY)), k);
      }
      v.applyMatrix4(inv);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    p.needsUpdate = true;
    // 重算沙滩法线（按位置焊接），去掉原模型里朝向异常的三角面
    const geo = o.geometry, nrm = geo.attributes.normal, idx = geo.index;
    const key = (i) => Math.round(p.getX(i) * 2000) + ',' + Math.round(p.getY(i) * 2000) + ',' + Math.round(p.getZ(i) * 2000);
    const keys = new Array(p.count), acc = new Map();
    const low = new Uint8Array(p.count);
    for (let i = 0; i < p.count; i++) {
      keys[i] = key(i);
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      low[i] = v.y < 0.5 && nrm.getY(i) > 0.3 ? 1 : 0;
    }
    const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
    const cnt = idx ? idx.count : p.count;
    for (let t = 0; t < cnt; t += 3) {
      const a = idx ? idx.getX(t) : t, b = idx ? idx.getX(t + 1) : t + 1, c = idx ? idx.getX(t + 2) : t + 2;
      if (!low[a] && !low[b] && !low[c]) continue;
      A.fromBufferAttribute(p, a); B.fromBufferAttribute(p, b); C.fromBufferAttribute(p, c);
      C.sub(B); A.sub(B); C.cross(A);
      if (C.y <= 0) continue;
      for (const i of [a, b, c]) {
        let s = acc.get(keys[i]);
        if (!s) acc.set(keys[i], (s = new THREE.Vector3()));
        s.add(C);
      }
    }
    for (let i = 0; i < p.count; i++) {
      if (!low[i]) continue;
      const s = acc.get(keys[i]);
      if (!s || s.lengthSq() === 0) continue;
      A.copy(s).normalize();
      if (A.y < 0.6) continue;
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      const k = 1 - THREE.MathUtils.smoothstep(v.y, 0.3, 0.5);
      B.fromBufferAttribute(nrm, i).lerp(A, k).normalize();
      nrm.setXYZ(i, B.x, B.y, B.z);
    }
    nrm.needsUpdate = true;
    o.geometry.computeBoundingSphere();
  });
  // 环岛浅滩海床，让近岸海水透出沙底
  const S = core ? 152 : 56, N = core ? 440 : 220;
  const geo = new THREE.PlaneGeometry(S, S, N, N).rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const d = shore.at(x, z);
    let y = bedY(x, z);
    const g = terrain.at(x, z);
    if (d <= 0) y = Math.min(-0.04, g - 0.12);
    y += Math.sin(x * 1.3 + z * .7) * 0.015 * Math.min(1, Math.max(0, d));
    p.setY(i, y);
  }
  geo.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ color: 0xe0c090, roughness: 1 , envMapIntensity: 0.2 });
  enhanceSand(m, true);
  const bed = new THREE.Mesh(geo, m);
  bed.name = 'seabed';
  bed.receiveShadow = true;
  group.add(bed);
  return { shore, coreShore: coreShore || shore, bed };
}
