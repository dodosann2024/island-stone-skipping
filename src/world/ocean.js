import * as THREE from 'three';
import { shoreU, SHORE_GLSL } from './shore.js';

export const TIME_PRESETS = {
  morning: {
    label: '清晨', sun: [-0.62, 0.32, 0.72], sunColor: 0xffd8ae, sunI: 2.3,
    hemiSky: 0xdde8f8, hemiGround: 0x9a8668, hemiI: 1.2,
    top: 0x5a94c8, horizon: 0xe8dcd2, cloud: 0xfff0e0,
    shallow: 0x66cfc2, deep: 0x22609a, exposure: 1.0,
  },
  noon: {
    label: '正午', sun: [-0.35, 0.85, 0.45], sunColor: 0xfff6e6, sunI: 2.5,
    hemiSky: 0xd4ecff, hemiGround: 0xa89a78, hemiI: 1.3,
    top: 0x3a86cc, horizon: 0xc4e0ee, cloud: 0xffffff,
    shallow: 0x4fd6c8, deep: 0x14589a, exposure: 1.0,
  },
  dusk: {
    label: '黄昏', sun: [-0.92, 0.12, -0.36], sunColor: 0xff9a50, sunI: 2.4,
    hemiSky: 0xe8a890, hemiGround: 0x5a4450, hemiI: 0.85,
    top: 0x2c3a78, horizon: 0xf08a4a, cloud: 0xffa878,
    shallow: 0x4f6c84, deep: 0x1e2e58, exposure: 1.0, dusk: 1,
  },
};

const NOISE = /* glsl */`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;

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
    uDeep: { value: new THREE.Color() },
    ...shoreU,
  };

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(400, 48, 24),
    new THREE.ShaderMaterial({
      uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }`,
      fragmentShader: `
        uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uCloud; varying vec3 vDir;
        ${NOISE}
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0., 1.);
          vec3 c = mix(uHorizon, uTop, pow(smoothstep(0., .5, h), .55));
          float s = max(dot(d, normalize(uSun)), 0.);
          c += uSunColor * (pow(s, 12.)*.12 + pow(s, 90.)*.3) * (1. - uDusk*.7);
          c += vec3(1., .38, .1) * uDusk * (pow(s, 6.)*.16 + pow(s, 60.)*.22 + pow(s, 600.)*.5) * (1. - h*.6);
          c = mix(c, vec3(.55,.32,.5), uDusk * smoothstep(.08,.3,h) * (1.-smoothstep(.3,.6,h)) * .35);
          c = mix(c, mix(vec3(1.,.98,.92), vec3(1.5,.7,.22), uDusk), smoothstep(.9985 + uDusk*.0009, .9993 + uDusk*.0003, s));
          if (d.y > 0.) {
            vec2 uv = d.xz / (d.y + .18) * 1.1 + vec2(uTime*.012, uTime*.004);
            float n = fbm(uv);
            float cl = smoothstep(.48, .7, n) * smoothstep(.0, .08, d.y) * (1. - uDusk*smoothstep(.97, .995, s));
            float lit = fbm(uv + uSun.xz*.08);
            vec3 cc = mix(uCloud*.86, uCloud*1.05, smoothstep(.45,.7,lit));
            cc = mix(cc, mix(vec3(.45,.3,.45), vec3(1.2,.6,.3), smoothstep(.45,.7,lit) + pow(s,6.)), uDusk*.8);
            c = mix(c, cc, cl*.85);
          }
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

const geo = new THREE.PlaneGeometry(800, 800, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    uniforms: U,
    transparent: true,
    depthWrite: false,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `
      uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uDeep;
      varying vec3 vW;
      ${NOISE}
      ${SHORE_GLSL}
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
        vec2 g = wave(q, normalize(vec2(1.,.3)), .8, 1.0, .03)
               + wave(q, normalize(vec2(-.4,1.)), 1.7, 1.5, .014)
               + wave(q, normalize(vec2(.7,-.8)), 3.3, 2.1, .007)
               + wave(q, normalize(vec2(-1.,-.2)), 6.1, 2.8, .003);
        // 多倍频细小波纹
        mat2 rot = mat2(.8, .6, -.6, .8);
        vec2 r1 = p * 1.6 + uTime * vec2(.3, .2);
        vec2 r2 = rot * p * 3.7 - uTime * vec2(.25, .4);
        vec2 r3 = rot * rot * p * 8.3 + uTime * vec2(-.5, .35);
        g += ng(r1) * .045 + ng(r2) * .03 * fade + ng(r3) * .022 * near;
        g *= mix(.25, 1., fade);
        g *= mix(.35, 1., smoothstep(0., 1.5, sd));
        vec3 N = normalize(vec3(-g.x, 1., -g.y));

        // 指数深度吸收
        float dd = max(0., depth + (fbm(p*.3)-.5)*.12 * smoothstep(0., 1., sd));
        
        float trans = exp(-dd * 2.2);
        vec3 shallowC = mix(uShallow, vec3(.2, .78, .68), .35 * (1.-uDusk));
        vec3 midC = mix(shallowC, uDeep, .55);
        vec3 body = mix(shallowC, midC, smoothstep(.15, 1.1, dd));
        body = mix(body, uDeep, smoothstep(.9, 2.8, dd));
        body = mix(body, uDeep*.78, smoothstep(18., 120., length(p)));
        body *= .93 + .14*noise(p*.08 + uTime*.02);
        vec3 L = normalize(uSun);
        body *= mix(vec3(1.), uSunColor, .18);
        // 浅滩焦散
        float ca = caustic(p + g * 2., uTime);
        body += uSunColor * ca * .26 * (1.-smoothstep(.1, 1.2, dd)) * (1. - smoothstep(8., 22., dist)) * (1.-uDusk*.7);

        float fres = .02 + .98*pow(1.-max(dot(N,V),0.), 5.);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y);
        vec3 skyc = mix(uHorizon, uTop, pow(smoothstep(0., .5, R.y), .55));
        float s = max(dot(R, L), 0.);
        skyc += uSunColor * pow(s, 10.) * .12;
        vec3 c = mix(body, skyc, clamp(fres*.85, 0., .8));
        float sparkle = smoothstep(.6, .85, sNoise(p*14. + uTime*1.8) * .6 + sNoise(p*31. - uTime*2.2) * .5);
        float glint = smoothstep(.965, .997, s) * sparkle;
        c += mix(vec3(1.,.9,.7), uSunColor, .5) * (glint*1.6 + pow(s, 120.)*.25);
        if (uDusk > 0.) {
          // 黄昏：沿太阳方位拉长的金色波光带
          vec2 toP = normalize(p - cameraPosition.xz);
          vec2 sd2 = normalize(L.xz);
          float az = dot(toP, sd2);
          float width = mix(.012, .05, smoothstep(0., 120., dist));
          float band = exp(-(1.-az) / (width*.12));
          vec3 Nb = normalize(vec3(-g.x*3., 1., -g.y*3.));
          float rb = max(dot(reflect(-V, Nb), L), 0.);
          float sh1 = noise(vec2(p.x*2.5 + uTime*.6, p.y*5. - uTime*.4));
          float sh2 = noise(vec2(p.x*7. - uTime*.9, p.y*11. + uTime*.7));
          float glit = smoothstep(.45, .75, sh1*.6 + sh2*.5);
          float path = band * (.3 + 1.1*glit) + pow(rb, 24.)*.5;
          c = mix(c, c*vec3(.95,.72,.7), .7*uDusk);
          c += vec3(1.5, .7, .22) * path * uDusk * smoothstep(2., 12., dist);
          c += vec3(1., .45, .15) * exp(-(1.-az)/.03) * .08 * uDusk;
        }

        // 透明度：浅处透出沙底，深处不透明
        float alpha = 1. - trans * .78;
        alpha = max(alpha, fres * .9 * smoothstep(0., .3, sd));
        alpha *= smoothstep(-.05, .35, sd);

        // 多层有机泡沫
        float sw = swashAt(p);
        float fn = fbm(p*1.2 + uTime*.12);
        float lc = lace(p + g, uTime);
        float lc2 = lace(p * .55 + 11., uTime * .7);
        float shoreBand = 1. - smoothstep(.0, .7 + fn*.6, sd);
        float edgeFoam = shoreBand * (.45 + .7 * max(lc, lc2*.8)) * (.7 + .3 * sw);
        // 向岸推进的浪线
        float roll = fract(sd * .55 + uTime * .16 + fn * .35);
        float crest = smoothstep(.82, .97, roll) * (1. - smoothstep(.97, 1., roll));
        float tail = smoothstep(.55, .95, roll) * .5;
        float rollM = (1. - smoothstep(.6, 3.2, sd)) * smoothstep(.05, .5, sd) * smoothstep(.25, .5, fn);
        float foam = clamp(edgeFoam + (crest * 1. + tail * 1.4 * lc) * rollM * (.6 + .6 * lc2), 0., 1.);
        vec3 foamC = mix(vec3(1.,.99,.96), vec3(.95,.68,.5), uDusk);
        c = mix(c, foamC, foam*.88);
        alpha = max(alpha, foam * .9 * smoothstep(-.05, .15, sd));

        c = mix(c, uHorizon, smoothstep(80., 380., dist));
        gl_FragColor = vec4(c, clamp(alpha, 0., 1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  water.renderOrder = 0;
  water.name = 'ocean';
  scene.add(water);

  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -16; sc.right = 16; sc.top = 16; sc.bottom = -16; sc.near = 1; sc.far = 80;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.2);
  scene.add(hemi);
  scene.fog = new THREE.Fog(0xffffff, 60, 260);

  let preset = 'noon';
  function setTime(key) {
    const t = TIME_PRESETS[key];
    preset = key;
    U.uDusk.value = t.dusk || 0;
    U.uSun.value.set(...t.sun).normalize();
    U.uSunColor.value.set(t.sunColor);
    U.uTop.value.set(t.top);
    U.uHorizon.value.set(t.horizon);
    U.uCloud.value.set(t.cloud);
    U.uShallow.value.set(t.shallow);
    U.uDeep.value.set(t.deep);
    shoreU.uShoreSun.value.copy(U.uSun.value);
    shoreU.uShoreSunC.value.set(t.sunColor);
    shoreU.uShoreSky.value.set(t.horizon);
    shoreU.uShoreDusk.value = t.dusk || 0;
    sun.color.set(t.sunColor); sun.intensity = t.sunI;
    hemi.color.set(t.hemiSky); hemi.groundColor.set(t.hemiGround); hemi.intensity = t.hemiI;
    scene.fog.color.set(t.horizon);
    renderer.toneMappingExposure = t.exposure;
  }
  setTime('morning');

  function update(time, camera, focus) {
    U.uTime.value = time;
    shoreU.uShoreT.value = time;
    sky.position.copy(camera.position);
    sun.target.position.set(focus.x, 0, focus.z);
    sun.position.copy(sun.target.position).addScaledVector(U.uSun.value, 35);
  }

  return { water, sky, sun, hemi, setTime, update, get time() { return preset; } };
}
