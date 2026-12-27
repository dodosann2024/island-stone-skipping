
import * as THREE from 'three';
import { shoreU, SHORE_GLSL, buildShore } from './shore.js';

// 沙滩材质：细沙颗粒、风纹、石英闪光、湿沙反光与冲上沙滩的浪花
function enhanceSand(m, seabed = false) {
  m.roughnessMap = null;
  m.roughness = 0.95;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shoreU);
    sh.vertexShader = 'varying vec3 vSandW; varying vec3 vSandN;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`);
    sh.fragmentShader = 'varying vec3 vSandW; varying vec3 vSandN;\n' + SHORE_GLSL + sh.fragmentShader
      .replace('#include <map_fragment>', `
        #include <map_fragment>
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
        vec3 cleanSand = vec3(.66, .45, .24);
        vec3 sandC = mix(base, cleanSand * (.85 + .35 * dot(base, vec3(.33))), .6);
        // 岸边用干净的沙色盖掉原贴图里的三角色块
        float cleanK = ${seabed ? '0.' : '(1. - smoothstep(.12, .3, vSandW.y)) * (1. - smoothstep(1.6, 3.2, -sd))'};
        sandC = mix(sandC, cleanSand * .97, cleanK);
        sandC *= .9 + .18 * macro;
        sandC *= 1. + (grain - .5) * .16 * sNear + (grain2 - .5) * .18 * sNear;
        // 细沙颗粒与微石子
        float fine = sNoise(sp * 180.) ;
        sandC *= 1. + (fine - .5) * .12 * sNear;
        vec2 pc = sp * 22.;
        vec2 pi = floor(pc), pf = fract(pc) - .5;
        float ph = sHash(pi + 17.);
        vec2 po = (vec2(sHash(pi + 3.1), sHash(pi + 7.7)) - .5) * .5;
        float peb = (1. - smoothstep(.08, .16, length(pf - po))) * step(.9, ph) * sNear;
        sandC = mix(sandC, mix(vec3(.32, .28, .24), vec3(.85, .78, .68), fract(ph * 37.)), peb * .55);
        float speck = step(.985, sHash(floor(sp * 140.) + 5.)) * sNear;
        sandC *= 1. - speck * .25;
        sandC *= .88 + .2 * ripple * ripM;
        sandM = max(sandM, cleanK * flat_);
        diffuseColor.rgb = mix(base, sandC, sandM);
        // 草地微纹理与斑驳光影
        float grassM = ${seabed ? '0.' : 'smoothstep(-.06, .0, base.g - base.r) * smoothstep(.0, .04, base.g - base.b) * smoothstep(.35, .6, vSandW.y) * smoothstep(.5, .8, normalize(vSandN).y)'};
        float gN1 = sNoise(sp * 38.);
        float gN2 = sNoise(sp * 95. + 11.);
        float blades = sNoise(vec2(sp.x * 140., sp.y * 60.)) * .5 + sNoise(vec2(sp.x * 60., sp.y * 140.) + 4.) * .5;
        float dapple = sNoise(sp * 1.4 + 2.) * .6 + sNoise(sp * 4.1) * .4;
        vec3 gC = base * (.78 + .42 * dapple);
        gC *= 1. + ((gN1 - .5) * .35 + (gN2 - .5) * .3 + (blades - .5) * .45) * sNear;
        gC = mix(gC, gC * vec3(1.12, 1.08, .78), smoothstep(.55, .8, dapple) * .5);
        gC = mix(gC, gC * vec3(.8, .95, .85), smoothstep(.45, .2, dapple) * .5);
        diffuseColor.rgb = mix(diffuseColor.rgb, gC, grassM);

        // 湿沙带与冲滩浪
        float sw = swashAt(sp);
        float edgeN = (sNoise(sp * 1.1) - .5) * .5 + (sNoise(sp * 4.) - .5) * .12;
        float inland = -sd + edgeN;
        float lowH = 1. - smoothstep(.1, .26, vSandW.y + (macro - .5) * .04);
        float wet = (1. - smoothstep(.5, 1.9, inland)) * lowH;
        wet = max(wet, (1. - smoothstep(.0, .1, vSandW.y)) * (1. - smoothstep(1., 2.5, inland)));
        float reach = mix(-.15, .6, sw);
        float wash = ${seabed ? '0.' : '(1. - smoothstep(reach - .12, reach + .04, inland)) * (1. - smoothstep(.08, .15, vSandW.y + (macro - .5) * .03)) * step(-.5, vSandW.y)'};
        float wetM = ${seabed ? '.35' : 'wet * max(sandM, .35 * lowH)'};
        diffuseColor.rgb *= mix(vec3(1.), vec3(.58, .5, .42), wetM * .9);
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
          float dr = cos(rp) * 13. * .0045 * ripM;
          vec2 gN = wd * dr;
          vec2 gp = sp * 60.;
          float g0 = sNoise(gp);
          gN += vec2(sNoise(gp + vec2(.5, 0.)) - g0, sNoise(gp + vec2(0., .5)) - g0) * .18 * sNear;
          vec3 wn = normalize(sN + vec3(-gN.x, 0., -gN.y) * sandM * (1. - wash * .8) * (1. - wet * .4));
          vec3 vn = normalize((viewMatrix * vec4(wn, 0.)).xyz);
          normal = normalize(mix(normal, vn, max(sandM * .85, edgeS)));
          if (grassM > .01) {
            vec2 gq = sp * 45.;
            float q0 = sNoise(gq);
            vec2 gd = vec2(sNoise(gq + vec2(.4, 0.)) - q0, sNoise(gq + vec2(0., .4)) - q0) * .9 * sNear;
            vec3 gn = normalize(sN + vec3(-gd.x, 0., -gd.y));
            normal = normalize(mix(normal, normalize((viewMatrix * vec4(gn, 0.)).xyz), grassM * .7));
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
          outgoingLight = mix(outgoingLight, uShoreSky * .9, clamp(fr * wetM * .4, 0., .35));
          vec3 Rw = reflect(-V, normalize(Nw + vec3((sNoise(sp * 6.) - .5) * .15, 0., (sNoise(sp * 6. + 3.) - .5) * .15)));
          outgoingLight += uShoreSunC * pow(max(dot(Rw, L), 0.), 40.) * wetM * .28;
          // 冲上沙滩的薄水层与泡沫
          float front = 1. - smoothstep(0., .22, abs(inland - reach + .1));
          float lc = lace(sp, uShoreT);
          float foam = wash * (front * (.25 + .6 * lc) + lc * .42 * (1. - smoothstep(0., .8, reach - inland)));
          foam *= lowH;
          vec3 foamC = mix(vec3(.95, .97, .96), vec3(.95, .7, .52), uShoreDusk) * (.75 + .35 * lit);
          outgoingLight = mix(outgoingLight, outgoingLight * vec3(.85, 1.05, 1.05) + uShoreSky * .08, wash * .5);
          outgoingLight = mix(outgoingLight, foamC, clamp(foam, 0., .75));
          // 水下焦散
          float under = smoothstep(0., -.08, vSandW.y);
          if (under > 0.) {
            float c = caustic(sp, uShoreT);
            outgoingLight += uShoreSunC * c * .4 * (1. - smoothstep(8., 20., sDist)) * under * (1. - smoothstep(.2, 1.6, -vSandW.y)) * (1. - uShoreDusk * .7);
          }
        }
        #include <opaque_fragment>
      `);
  };
  m.customProgramCacheKey = () => 'sand' + seabed;
  m.needsUpdate = true;
}

export function createBeach(group, base, terrain) {
  const shore = buildShore(terrain);
  const bedY = (x, z) => -shore.depthOf(Math.max(0, shore.at(x, z))) - 0.02;
  base.updateMatrixWorld(true);
  base.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) enhanceSand(m);
    // 把原模型水下的平台压到海床之下，消除生硬的多边形边缘
    const p = o.geometry.attributes.position, v = new THREE.Vector3(), inv = o.matrixWorld.clone().invert();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      if (v.y >= 0.12) continue;
      const d = shore.at(v.x, v.z);
      const target = bedY(v.x, v.z) - 0.06 * THREE.MathUtils.smoothstep(d, 0, 0.6);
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
  const S = 56, N = 220;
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
  const m = new THREE.MeshStandardMaterial({ color: 0xe0c090, roughness: 1 });
  enhanceSand(m, true);
  const bed = new THREE.Mesh(geo, m);
  bed.name = 'seabed';
  bed.receiveShadow = true;
  group.add(bed);
  return { shore, bed };
}
