import * as THREE from 'three';
import { shoreU, SHORE_GLSL } from './shore.js';
import { paintU } from './painterly.js';
import { rippleU, RIPPLE_GLSL, swellSrc } from './ripples.js';
import { GROTTO, lakeD } from './expansionLayout.js';

export const TIME_PRESETS = {
  morning: {
    label: '清晨', sun: [-0.62, 0.38, 0.72], sunColor: 0xffe0b8, sunI: 2.5,
    hemiSky: 0xcfe4fa, hemiGround: 0xa89274, hemiI: 1.28,
    top: 0x3f8fd2, horizon: 0xeedfcf, cloud: 0xfff4e4, cloudShade: 0xa9b8d8,
    shallow: 0x62d6c4, mid: 0x26aec0, deep: 0x1f68a8, exposure: 1.02, fill: [0.028, 0.042, 0.062],
  },
  noon: {
    label: '正午', sun: [-0.35, 0.8, 0.5], sunColor: 0xfff3dc, sunI: 2.55,
    hemiSky: 0xc8e6ff, hemiGround: 0xae9a78, hemiI: 1.32,
    top: 0x3b8fd8, horizon: 0xd6ecf4, cloud: 0xffffff, cloudShade: 0xaec4e4,
    // 正午天空只略微加深，地平线雾带略收窄；保持柔和，并与原来的云、海面雾色一致
    skyTop: 0x3486cf, skyMid: 0x5a9ed4, skyHorizon: 0xd0e8f3,
    shallow: 0x6ae4d2, mid: 0x26bccb, deep: 0x1f6cb0, exposure: 1.02, fill: [0.03, 0.05, 0.065],
  },
  dusk: {
    label: '黄昏', sun: [-0.98, 0.12, -0.18], sunColor: 0xffa060, sunI: 2.65,
    hemiSky: 0xe8b0b4, hemiGround: 0x806068, hemiI: 1.08,
    top: 0x3e4c8e, horizon: 0xf6a474, cloud: 0xffb890, cloudShade: 0x8a6a9a,
    shallow: 0x6e8e9c, mid: 0x4a6a92, deep: 0x2c3e70, exposure: 1.05, dusk: 1, fill: [0.05, 0.035, 0.05],
  },
};

const NOISE = /* glsl */`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;

let currentTime = null;
const _hemiG = new THREE.Color();
export function createOcean(scene, renderer) {
  const U = {
    uTime: { value: 0 },
    uDusk: { value: 0 },
    uSun: { value: new THREE.Vector3() },
    uSunColor: { value: new THREE.Color() },
    uTop: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uCloud: { value: new THREE.Color() },
    uShallow: { value: new THREE.Color() },
    uMid: { value: new THREE.Color() },
    uCloudShade: { value: new THREE.Color() },
    uDeep: { value: new THREE.Color() },
    uNoon: { value: 0 },
    uSkyMid: { value: new THREE.Color() },
    ...shoreU,
    ...rippleU,
  };

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(400, 48, 24),
    new THREE.ShaderMaterial({
      uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }`,
      fragmentShader: `
        uniform float uTime, uDusk, uNoon; uniform vec3 uSun, uSunColor, uTop, uSkyMid, uHorizon, uCloud, uCloudShade; varying vec3 vDir;
        ${NOISE}
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0., 1.);
          vec3 c = mix(uHorizon, uTop, pow(smoothstep(0., .38, h), .6));
          if (uNoon > .5) {
            // 正午：低处较快离开地平线雾色，再柔和过渡到略深的高空蓝
            vec3 nc = mix(uHorizon, uSkyMid, pow(smoothstep(.0, .16, h), .8));
            nc = mix(nc, uTop, smoothstep(.12, .62, h));
            c = nc;
          }
          float s = max(dot(d, normalize(uSun)), 0.);
          c += uSunColor * (pow(s, 12.)*.12 + pow(s, 90.)*.3) * (1. - uDusk*.7);
          c += vec3(1., .38, .1) * uDusk * (pow(s, 6.)*.16 + pow(s, 60.)*.22 + pow(s, 600.)*.5) * (1. - h*.6);
          c = mix(c, vec3(.62,.36,.52), uDusk * smoothstep(.06,.25,h) * (1.-smoothstep(.3,.6,h)) * .45);
          c += uSunColor * pow(s, 3.) * .05;
          c = mix(c, mix(vec3(1.,.98,.92), vec3(1.5,.7,.22), uDusk), smoothstep(.9985 + uDusk*.0009, .9993 + uDusk*.0003, s));
          if (d.y > 0.) {
            vec2 uv = d.xz / (d.y + .16) * 1.05 + vec2(uTime*.01, uTime*.003);
            float warp = fbm(uv * .8 + 3.);
            vec2 cu = uv + (warp - .5) * .5;
            float n = fbm(cu);
            float puff = fbm(cu * 3.1 + 5.);
            float dens = n * .82 + puff * .25;
            float cl = smoothstep(.6, .68, dens) * smoothstep(.12, .3, d.y) * (1. - uDusk*smoothstep(.97, .995, s));
            vec2 lo = normalize(uSun.xz + 1e-4) * .07;
            float lit = fbm(cu + lo) * .82 + noise(cu * 3.1 + 5. + lo) * .25;
            float shadeK = smoothstep(-.06, .08, lit - dens);
            float body2 = smoothstep(.52, .75, dens);
            vec3 cc = mix(uCloud * 1.15, uCloudShade, clamp(shadeK * .8, 0., 1.));
            cc += uSunColor * pow(s, 8.) * .15 * (1. - body2);
            cc = mix(cc, mix(vec3(.5,.36,.52), vec3(1.2,.66,.38), 1. - shadeK + pow(s,6.)), uDusk*.75);
            cc = mix(cc, uHorizon, (1. - smoothstep(.02, .15, d.y)) * .4);
            c = mix(c, cc, cl*.7);
            // 高空淡淡的卷云
            float ci = smoothstep(.55, .85, noise(vec2(uv.x * .6, uv.y * 2.4) + 11.)) * smoothstep(.1, .4, d.y);
            c = mix(c, uCloud, ci * .18 * (1. - cl));
          }
          c = mix(c, uHorizon, (1. - smoothstep(0., .06, abs(d.y))) * .6 * (1. - uNoon));
          c = mix(c, uHorizon, (1. - smoothstep(0., .045, abs(d.y))) * .5 * uNoon);
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

// 近岛细分、远处稀疏的海面网格，承载真实起伏的涌浪
  const geo = (() => {
    const N = 220, R = 420;
    const g = new THREE.PlaneGeometry(2, 2, N, N);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const map = (u) => { const a = Math.abs(u); return Math.sign(u) * (a * 34 + Math.pow(a, 4) * (R - 34)); };
    for (let i = 0; i < p.count; i++) p.setXYZ(i, map(p.getX(i)), 0, map(p.getZ(i)));
    g.computeBoundingSphere();
    return g;
  })();
  const SWELL = swellSrc.glsl = /* glsl */`
  // 多层方向涌浪：x 高度，yz 斜率
  vec3 swell(vec2 p, float t, float sd){
    vec3 s = vec3(0.);
    vec2 d0 = normalize(vec2(.25, -1.)), d1 = normalize(vec2(-.55, -.85)), d2 = normalize(vec2(.8, -.6)), d3 = normalize(vec2(-.9, .3));
    float w = sNoise(p * .12) * 2.2;
    float a0 = dot(p, d0) * .55 - t * 1.05 + w;
    float a1 = dot(p, d1) * .9 - t * 1.35 + w * 1.3;
    float a2 = dot(p, d2) * 1.5 - t * 1.8 + w * .7;
    float a3 = dot(p, d3) * 2.4 - t * 2.2;
    s += vec3(sin(a0) * .05, d0 * cos(a0) * .55 * .05);
    s += vec3(sin(a1) * .03, d1 * cos(a1) * .9 * .03);
    s += vec3(sin(a2) * .016, d2 * cos(a2) * 1.5 * .016);
    s += vec3(sin(a3) * .008, d3 * cos(a3) * 2.4 * .008);
    // 向岸推进的近岸涌浪
    float ph = sd * 1.1 + t * .9 + w;
    s.x += sin(ph) * .02 * (1. - smoothstep(2., 10., sd));
    return s;
  }
  // 近岸碎浪：三道错落推进的浪脊
  float surfPh(vec2 p, float sd, float t){ return sd * .62 + t * .16 + sNoise(p * .35) * .5 + tongue(p) * .35; }
  float surfM(float sd){ return (1. - smoothstep(2.6, 5.2, sd)) * smoothstep(.0, .5, sd); }
  float surfH(float r){ return smoothstep(0., .1, r) * (1. - smoothstep(.1, .55, r)); }
  `;
  const water = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    uniforms: U,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float uTime; varying vec3 vW;
      ${SHORE_GLSL}
      ${SWELL}
      void main(){
        vec4 w = modelMatrix*vec4(position,1.);
        float sd = shoreAt(w.xz).x;
        float amp = smoothstep(.6, 4., sd) * (1. - smoothstep(30., 70., length(w.xz)));
        w.y += swell(w.xz, uTime, sd).x * amp * .8;
        w.y += surfH(fract(surfPh(w.xz, sd, uTime))) * .07 * surfM(sd) * smoothstep(.4, 1.6, sd);
        vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: `
      uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uMid, uDeep, uCloud;
      varying vec3 vW;
      ${NOISE}
      ${SHORE_GLSL}
      ${SWELL}
      ${RIPPLE_GLSL}
      vec2 wave(vec2 p, vec2 dir, float f, float sp, float a){
        float ph = dot(p, dir)*f + uTime*sp;
        return dir * cos(ph) * f * a;
      }
      vec2 ng(vec2 p){ float e=.15; float n=sNoise(p); return vec2(sNoise(p+vec2(e,0.))-n, sNoise(p+vec2(0.,e))-n)/e; }
      void main(){
        vec2 p = vW.xz;
        vec3 V = normalize(cameraPosition - vW);
        float dist = length(cameraPosition.xz - p);
        float fade = 1. - smoothstep(25., 140., dist);
        float near = 1. - smoothstep(6., 30., dist);
        vec2 sh = shoreAt(p);
        float sd = sh.x, depth = sh.y;
        vec2 q = p + vec2(fbm(p*.18 + uTime*.03), fbm(p*.18 - uTime*.03 + 9.)) * 3.;
        vec3 sw3 = swell(p, uTime, sd);
        float crestH = sw3.x / .09;
        vec2 g = sw3.yz * 2.4
               + wave(q, normalize(vec2(1.,.3)), .8, 1.0, .03)
               + wave(q, normalize(vec2(-.4,1.)), 1.7, 1.5, .014)
               + wave(q, normalize(vec2(.7,-.8)), 3.3, 2.1, .007)
               + wave(q, normalize(vec2(-1.,-.2)), 6.1, 2.8, .003);
        mat2 rot = mat2(.8, .6, -.6, .8);
        vec2 r1 = p * 1.6 + uTime * vec2(.3, .2);
        vec2 r2 = rot * p * 3.7 - uTime * vec2(.25, .4);
        vec2 r3 = rot * rot * p * 8.3 + uTime * vec2(-.5, .35);
        g += ng(r1) * .04 + ng(r2) * .026 * fade + ng(r3) * .018 * near;
        // 高频毛细波纹
        float capK = 1. - smoothstep(4., 22., dist);
        vec2 cap = vec2(0.);
        if (capK > 0.) {
          vec2 c1 = rot * p * 13. + uTime * vec2(.9, -.6);
          vec2 c2 = rot * rot * rot * p * 23. - uTime * vec2(.7, 1.1);
          vec2 c3 = p * 37. + uTime * vec2(-1.3, .8);
          cap = ng(c1) * .022 + ng(c2) * .016 + ng(c3) * .01 * (1. - smoothstep(2., 10., dist));
          cap += wave(q, normalize(vec2(.3, 1.)), 14., 4.2, .0012) + wave(q, normalize(vec2(-.8, .5)), 21., 5.1, .0008);
          cap *= capK;
        }
        g += cap;
        // 近岸浪脊
        float fn = fbm(p*1.2 + uTime*.12);
        float roll = fract(surfPh(p, sd, uTime));
        float rollM = surfM(sd);
        float ridge = surfH(roll);
        vec2 outward = normalize(p + 1e-3);
        g += outward * (ridge - .3) * .3 * rollM;
        g *= mix(.3, 1., fade);
        g *= mix(.4, 1., smoothstep(0., 1.5, sd));
        vec4 rp = ripples(p, dist);
        g += rp.xy * .7;
        vec3 N = normalize(vec3(-g.x, 1., -g.y));

        float dd = max(0., depth + (fbm(p*.3)-.5)*.12 * smoothstep(0., 1., sd));
        float trans = exp(-dd * 1.7);
        // 四段吸收：清澈浅缘 → 透亮青绿 → 海岸青蓝 → 深海蓝宝石
        vec3 rimC = mix(uShallow * vec3(1.1, 1.05, .9), vec3(.8, .95, .85), .12 * (1. - uDusk));
        vec3 body = mix(rimC, uShallow, smoothstep(.02, .3, dd));
        body = mix(body, uMid, smoothstep(.25, 1.1, dd));
        body = mix(body, mix(uMid, uDeep, .55) * vec3(.95, 1.02, 1.08), smoothstep(.9, 2.0, dd));
        body = mix(body, uDeep, smoothstep(1.7, 3.3, dd));
        body = mix(body, uDeep*.85, smoothstep(18., 120., length(p)));
        body *= .94 + .12*noise(p*.08 + uTime*.02);
        vec3 L = normalize(uSun);
        body *= mix(vec3(1.), uSunColor, .16);
        // 浪峰透光
        float back = pow(max(dot(-V, normalize(vec3(L.x, .2, L.z))), 0.), 2.);
        float sss = smoothstep(.1, .9, crestH) * (.35 + .65 * back) + ridge * rollM * .6;
        body += mix(uShallow, uMid, .3) * sss * .28 * (1. - uDusk * .6);
        body *= .9 + .16 * smoothstep(-.8, .8, crestH) * fade;
        // 折射后的沙底与跳动的焦散
        float bedK = (1. - smoothstep(.15, 1.5, dd)) * (1. - smoothstep(10., 28., dist));
        if (bedK > 0.) {
          vec3 Rf = refract(-V, N, .75);
          vec2 bp = p + Rf.xz / max(.25, -Rf.y) * dd;
          float rip = sin(dot(bp, vec2(.8, .6)) * 11. + sNoise(bp * 1.5) * 4.) * .5 + .5;
          vec3 bed = vec3(.78, .62, .4) * (.88 + .16 * rip) * mix(vec3(1.), uSunColor, .3);
          bed = mix(bed, bed * uShallow * 1.4, smoothstep(0., .8, dd));
          float ca = caustic(bp, uTime);
          bed *= .8;
          bed += mix(uSunColor, uShallow, .25) * ca * 1.5 * (1. - uDusk * .7);
          body = mix(body, bed * mix(1., .55, uDusk), bedK * .48);
        }

        float fres = .02 + .98*pow(1.-max(dot(N,V),0.), 5.);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y);
        vec3 skyc = mix(uHorizon, uTop, pow(smoothstep(0., .5, R.y), .55));
        float s = max(dot(R, L), 0.);
        skyc += uSunColor * pow(s, 10.) * .12;
        vec3 c = mix(body, skyc, clamp(fres*.65, 0., .6));
        float sparkle = smoothstep(.72, .9, sNoise(p*24. + uTime*1.8) * .6 + sNoise(p*47. - uTime*2.2) * .5);
        float glint = smoothstep(.97, .998, s) * sparkle;
        c += mix(vec3(1.,.92,.75), uSunColor, .5) * (glint*1.1 + pow(s, 160.)*.12) * (1. - uDusk * .6);
        // 毛细波上的细碎闪光
        vec3 Nc = normalize(vec3(-(g.x + cap.x * 6.), 1., -(g.y + cap.y * 6.)));
        float sc2 = max(dot(reflect(-V, Nc), L), 0.);
        c += uSunColor * pow(sc2, 600.) * .8 * capK * (1. - uDusk * .5);
        c *= 1. + (Nc.x * L.x + Nc.z * L.z) * .3 * capK;
        if (uRipN + uDropN > 0) {
          // 波纹坡面：与海浪同源的天空反射、明暗和细碎闪光
          float rl = length(rp.xy);
          if (rl > .002) {
            vec2 ld = normalize(L.xz + 1e-4);
            float sl = dot(rp.xy, ld);
            float sv = dot(rp.xy, normalize(V.xz + 1e-4));
            float glitter = smoothstep(.9, .99, s);
            float farR = smoothstep(4., 14., dist);
            float gain = 1. + .4 * farR + .8 * glitter;
            float sh2 = (-sl * 1.3 + sv * .8) * gain;
            c *= 1. + sh2 / (1. + abs(sh2) * 2.2) * (1. + .25 * glitter);
            vec3 Nr = normalize(vec3(-rp.x * 1.8 - g.x * .4 - cap.x * 3., 1., -rp.y * 1.8 - g.y * .4 - cap.y * 3.));
            vec3 Rr2 = reflect(-V, Nr); Rr2.y = abs(Rr2.y);
            vec3 sky2 = mix(uHorizon, uTop, pow(smoothstep(0., .5, Rr2.y), .55));
            float fr2 = .02 + .98 * pow(1. - max(dot(Nr, V), 0.), 5.);
            c = mix(c, sky2, clamp((fr2 - fres) * .35, 0., .1));
            vec3 H = normalize(L + V);
            float rspec = pow(max(dot(Nr, H), 0.), 140.) * smoothstep(.04, .16, rl);
            float rgl = smoothstep(.35, .85, rspec) * sparkle;
            c += mix(vec3(1., .92, .75), uSunColor, .5) * (rgl * 1.2 + rspec * .06) * (1. - uDusk * .5);
            float tw2 = smoothstep(.8, .93, sNoise(p * 30. + uTime * 3.)) * smoothstep(.08, .25, rl);
            c += mix(uHorizon, uSunColor, .5) * tw2 * .3;
          }
        }
        // 散落在浪面上的细碎闪光
        vec2 cell = floor(p * 5.);
        float hs = sHash(cell);
        vec2 fp = fract(p * 5.) - .5 - (vec2(sHash(cell + 3.), sHash(cell + 7.)) - .5) * .6;
        float tw = pow(max(0., sin(uTime * (1.5 + hs * 2.) + hs * 40.)), 8.) * step(.82, hs);
        float dotS = 1. - smoothstep(.02, .09, length(fp));
        c += uSunColor * dotS * tw * .9 * (1. - smoothstep(10., 40., dist)) * smoothstep(.3, 1.5, sd) * (.4 + .6 * smoothstep(.6, .95, s + .3));
        if (uDusk > 0.) {
          vec2 toP = normalize(p - cameraPosition.xz);
          vec2 sd2 = normalize(L.xz);
          float az = dot(toP, sd2);
          float width = mix(.012, .05, smoothstep(0., 120., dist));
          float band = exp(-(1.-az) / (width*.16));
          vec3 Nb = normalize(vec3(-g.x*3., 1., -g.y*3.));
          float rb = max(dot(reflect(-V, Nb), L), 0.);
          float sh1 = noise(vec2(p.x*2.5 + uTime*.6, p.y*5. - uTime*.4));
          float sh2 = noise(vec2(p.x*7. - uTime*.9, p.y*11. + uTime*.7));
          float glit = smoothstep(.45, .75, sh1*.6 + sh2*.5);
          float path = band * (.2 + 1.0*glit) + pow(rb, 30.)*.35;
          c = mix(c, c*vec3(1.,.8,.78), .6*uDusk);
          c += vec3(1.35, .62, .18) * path * uDusk * smoothstep(4., 16., dist);
          c += vec3(1., .5, .2) * exp(-(1.-az)/.03) * .08 * uDusk;
        }

        float alpha = 1. - trans * .66;
        alpha = max(alpha, fres * .9 * smoothstep(0., .3, sd));
        float tg = tongue(p);
        alpha *= smoothstep(-.05, .4, sd + tg * .3);

        // 有机泡沫：破碎的浪舌与消散的蕾丝
        float sw = swashAt(p);
        float breakup = smoothstep(.25, .6, fbm(p * .7 + vec2(uTime * .05, 0.)));
        float foam = 0.;
        if (sd < 5.5 && dist < 60.) {
          float shoreBand = 1. - smoothstep(.0, .5 + fn * .7, sd + tg * .5);
          float edgeD = shoreBand * (.7 + .3 * sw) * (.75 + .25 * fn);
          // 浪脊前缘卷起的白色浪唇，身后拖着渐稀的泡沫尾
          float lip = smoothstep(.02, .07, roll) * (1. - smoothstep(.11, .2, roll));
          float tail = smoothstep(.04, .1, roll) * (1. - smoothstep(.1, .62, roll));
          float brk = rollM * (.55 + .45 * breakup) * (1. - smoothstep(2.2, 4.8, sd));
          float dens = max(edgeD, max(lip * 1.3, tail * .55) * brk);
          vec2 fp = p + outward * uTime * .12 + g * .5;
          foam = dist < 28. ? foamWeb(fp, uTime, dens) : dens * .7;
          foam *= .6 + .4 * smoothstep(0., .6, dens);
          // 浪唇下的暗影，让浪脊更立体
          float under = smoothstep(.0, .03, roll) * (1. - smoothstep(.03, .07, roll));
          c *= 1. - under * .18 * rollM;
          c += uShallow * ridge * rollM * .12;
        }
        // 远处浪尖零星白沫
        float capW = smoothstep(.8, 1., crestH) * smoothstep(.55, .8, sNoise(p * 2.2 + uTime * .2)) * .3 * fade * smoothstep(4., 10., sd) * breakup;
        foam = clamp(max(foam, capW), 0., 1.);
        if (rp.w > .02) foam = max(foam, ripFoam(p + g * .02, uTime, rp.w));
        vec3 foamC = mix(vec3(1.,.99,.96), vec3(.98,.74,.58), uDusk);
        c = mix(c, foamC, foam*.9);
        alpha = max(alpha, foam * .9 * smoothstep(-.05, .15, sd));

        c = mix(c, uHorizon, smoothstep(70., 360., dist) * .9);
        gl_FragColor = vec4(c, clamp(alpha, 0., 1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  water.renderOrder = 0;
  water.name = 'ocean';
  water.frustumCulled = false;
  scene.add(water);

  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = true;
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1024);
  const sm = isMobile ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  const sc = sun.shadow.camera;
  const SH = 28;
  sc.left = -SH; sc.right = SH; sc.top = SH; sc.bottom = -SH; sc.near = 1; sc.far = 120;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.032;
  sun.shadow.radius = 2.0;
  sun.shadow.intensity = 0.78;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.2);
  scene.add(hemi);
  scene.fog = new THREE.Fog(0xffffff, 50, 260);
  // 柔和的天光补光，让背光面透气
  const bounce = new THREE.DirectionalLight(0xbfe0ff, 0.35);
  scene.add(bounce, bounce.target);

  let preset = 'noon';
  function setTime(key) {
    const t = TIME_PRESETS[key];
    preset = key;
    U.uDusk.value = t.dusk || 0;
    U.uSun.value.set(...t.sun).normalize();
    U.uSunColor.value.set(t.sunColor);
    const noon = key === 'noon';
    U.uNoon.value = noon ? 1 : 0;
    U.uTop.value.set(noon && t.skyTop ? t.skyTop : t.top);
    U.uSkyMid.value.set(noon && t.skyMid ? t.skyMid : t.top);
    U.uHorizon.value.set(noon && t.skyHorizon ? t.skyHorizon : t.horizon);
    U.uCloud.value.set(t.cloud);
    U.uShallow.value.set(t.shallow);
    U.uMid.value.set(t.mid);
    U.uCloudShade.value.set(t.cloudShade);
    paintU.uPaintFill.value.setRGB(...t.fill);
    U.uDeep.value.set(t.deep);
    shoreU.uShoreSun.value.copy(U.uSun.value);
    shoreU.uShoreSunC.value.set(t.sunColor);
    shoreU.uShoreSky.value.set(noon && t.skyHorizon ? t.skyHorizon : t.horizon);
    shoreU.uShoreDusk.value = t.dusk || 0;
    sun.color.set(t.sunColor); sun.intensity = t.sunI;
    hemi.color.set(t.hemiSky); hemi.groundColor.set(t.hemiGround); hemi.intensity = t.hemiI;
    scene.fog.color.set(noon && t.skyHorizon ? t.skyHorizon : t.horizon);
    bounce.color.set(t.hemiSky); bounce.intensity = t.dusk ? 0.22 : 0.28;
    currentTime = t;
    bounce.position.set(-t.sun[0] * 20, 12, -t.sun[2] * 20);
    renderer.toneMappingExposure = t.exposure;
  }
  setTime('morning');

  function update(time, camera, focus) {
    U.uTime.value = time;
    shoreU.uShoreT.value = time;
    sky.position.copy(camera.position);
    // 靠近大湖时把雾推远，原岛海岸保持不变
    const [lu, lv] = GROTTO.l(camera.position.x, camera.position.z);
    const lakeAway = THREE.MathUtils.smoothstep(Math.hypot(camera.position.x + 4, Math.min(0, camera.position.z + 6)), 30, 45);
    const lk = (1 - THREE.MathUtils.smoothstep(lakeD(lu, lv), 45, 80)) * Math.max(lakeAway, THREE.MathUtils.smoothstep(lv, -24, -12));
    // 大湖区域恢复 v29 的光照、雾与调色；岛上使用更通透的阴影填充
    const lakeLook = THREE.MathUtils.smoothstep(lk, 0.35, 0.8);
    paintU.uLakeLook.value = lakeLook;
    const t = currentTime;
    const v29sun = t.dusk ? 2.5 : (t.label === '正午' ? 2.4 : 2.35);
    const v29hemi = t.dusk ? 1.2 : (t.label === '正午' ? 1.45 : 1.4);
    const v29exp = t.dusk ? 1.05 : (t.label === '正午' ? 1.02 : 1.0);
    const v29ground = t.dusk ? 0x8a6a70 : (t.label === '正午' ? 0xb6a27e : 0xb39a78);
    const v29fill = t.dusk ? [0.05, 0.035, 0.05] : (t.label === '正午' ? [0.03, 0.05, 0.065] : [0.035, 0.05, 0.07]);
    sun.intensity = THREE.MathUtils.lerp(t.sunI, v29sun, lakeLook);
    hemi.intensity = THREE.MathUtils.lerp(t.hemiI, v29hemi, lakeLook);
    hemi.groundColor.set(t.hemiGround).lerp(_hemiG.set(v29ground), lakeLook);
    sun.shadow.intensity = THREE.MathUtils.lerp(0.78, 0.9, lakeLook);
    bounce.intensity = THREE.MathUtils.lerp(t.dusk ? 0.22 : 0.28, t.dusk ? 0.25 : 0.3, lakeLook);
    renderer.toneMappingExposure = THREE.MathUtils.lerp(t.exposure, v29exp, lakeLook);
    paintU.uPaintFill.value.setRGB(
      THREE.MathUtils.lerp(t.fill[0], v29fill[0], lakeLook),
      THREE.MathUtils.lerp(t.fill[1], v29fill[1], lakeLook),
      THREE.MathUtils.lerp(t.fill[2], v29fill[2], lakeLook)
    );
    scene.fog.near = THREE.MathUtils.lerp(42, 50, lakeLook) + THREE.MathUtils.lerp(78, 70, lakeLook) * lk;
    scene.fog.far = THREE.MathUtils.lerp(220, 260, lakeLook) + THREE.MathUtils.lerp(380, 340, lakeLook) * lk;
    // 56m 阴影范围覆盖整座主岛与草甸林区，并按纹素对齐避免闪烁
    const texel = (2 * SH) / sm;
    const fx = focus.x, fz = focus.z;
    const fy = Math.max(0, focus.y || 0) * 0.5;
    sun.target.position.set(Math.round(fx / texel) * texel, Math.round(fy * 4) / 4, Math.round(fz / texel) * texel);
    sun.position.copy(sun.target.position).addScaledVector(U.uSun.value, 55);
  }

  return { water, sky, sun, hemi, setTime, update, get time() { return preset; } };
}
