import * as THREE from 'three';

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

// 由地形高度图生成平滑的离岸深度纹理
function makeShoreTexture(hf) {
  const N = 256, R = 24;
  const land = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = -R + (i + 0.5) / N * 2 * R, z = -R + (j + 0.5) / N * 2 * R;
    land[j * N + i] = hf.at(x, z) > 0.0 ? 1 : 0;
  }
  // 两遍距离变换
  const D = new Float32Array(N * N).fill(1e6);
  for (let k = 0; k < N * N; k++) if (land[k]) D[k] = 0;
  const step = 2 * R / N;
  for (let pass = 0; pass < 2; pass++) {
    const dir = pass ? -1 : 1;
    for (let jj = 0; jj < N; jj++) for (let ii = 0; ii < N; ii++) {
      const i = pass ? N - 1 - ii : ii, j = pass ? N - 1 - jj : jj, k = j * N + i;
      const nb = (a, b, w) => { if (a >= 0 && b >= 0 && a < N && b < N) D[k] = Math.min(D[k], D[b * N + a] + w); };
      nb(i - dir, j, step); nb(i, j - dir, step); nb(i - dir, j - dir, step * 1.414); nb(i + dir, j - dir, step * 1.414);
    }
  }
  const data = new Uint8Array(N * N * 4);
  for (let k = 0; k < N * N; k++) {
    data[k * 4] = Math.min(255, Math.round(D[k] / 12 * 255));
    data[k * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return { tex, R };
}

export function createOcean(scene, renderer, heightfield) {
  const shore = makeShoreTexture(heightfield);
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
    uShore: { value: shore.tex },
    uShoreR: { value: shore.R },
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
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `
      uniform float uTime, uShoreR, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uDeep; uniform sampler2D uShore;
      varying vec3 vW;
      ${NOISE}
      vec2 wave(vec2 p, vec2 dir, float f, float sp, float a){
        float ph = dot(p, dir)*f + uTime*sp;
        return dir * cos(ph) * f * a;
      }
      void main(){
        vec2 p = vW.xz;
        vec3 V = normalize(cameraPosition - vW);
        float dist = length(cameraPosition.xz - p);
        float fade = 1. - smoothstep(30., 160., dist);
        vec2 q = p + vec2(fbm(p*.18 + uTime*.03), fbm(p*.18 - uTime*.03 + 9.)) * 4.;
        vec2 g = wave(q, normalize(vec2(1.,.3)), .8, 1.0, .03)
               + wave(q, normalize(vec2(-.4,1.)), 1.7, 1.5, .014)
               + wave(q, normalize(vec2(.7,-.8)), 3.3, 2.1, .007)
               + wave(q, normalize(vec2(-1.,-.2)), 6.1, 2.8, .003);
        float e = .08;
        vec2 r = p*2.2 + uTime*vec2(.25,.18);
        float n0 = noise(r);
        g += vec2(noise(r+vec2(e,0))-n0, noise(r+vec2(0,e))-n0) * .9;
        g *= mix(.25, 1., fade);
        vec3 N = normalize(vec3(-g.x, 1., -g.y));

        vec2 suv = (p + uShoreR) / (2.*uShoreR);
        float sd = (suv.x<0.||suv.y<0.||suv.x>1.||suv.y>1.) ? 12. : texture2D(uShore, suv).r * 12.;
        float depth = smoothstep(0., 9., sd + (fbm(p*.25)-.5)*1.5);
        vec3 body = mix(uShallow, uDeep, depth);
        body = mix(body, uDeep*.82, smoothstep(20., 120., length(p)));
        // 浅滩焦散
        float ca = abs(noise(p*1.6 + uTime*.3) - noise(p*1.9 - uTime*.25));
        body += (1.-smoothstep(0., .06, ca)) * .10 * (1.-depth) * fade;
        body *= .92 + .16*noise(p*.08 + uTime*.02);

        float fres = .02 + .98*pow(1.-max(dot(N,V),0.), 5.);
        vec3 R = reflect(-V, N);
        vec3 skyc = mix(uHorizon, uTop, smoothstep(0., .4, R.y));
        vec3 c = mix(body, skyc, clamp(fres*.6, 0., .65));
        vec3 L = normalize(uSun);
        float sp = max(dot(R, L), 0.);
        float sparkle = smoothstep(.55, .8, noise(p*9. + uTime*1.5));
        float glint = smoothstep(.975, .998, sp) * sparkle;
        c += vec3(1.,.82,.5) * (glint*1.1 + pow(sp, 80.)*.12);
        if (uDusk > 0.) {
          // 黄昏：沿太阳方位拉长的金色波光带
          vec2 toP = normalize(p - cameraPosition.xz);
          vec2 sd2 = normalize(L.xz);
          float az = dot(toP, sd2);
          float width = mix(.012, .05, smoothstep(0., 120., dist));
          float band = exp(-(1.-az) / (width*.12));
          vec3 Nb = normalize(vec3(-g.x*3., 1., -g.y*3.));
          float rb = max(dot(reflect(-V, Nb), L), 0.);
          float sh = noise(vec2(p.x*2.5 + uTime*.6, p.y*5. - uTime*.4));
          float sh2 = noise(vec2(p.x*7. - uTime*.9, p.y*11. + uTime*.7));
          float glit = smoothstep(.45, .75, sh*.6 + sh2*.5);
          float path = band * (.3 + 1.1*glit) + pow(rb, 24.)*.5;
          c = mix(c, c*vec3(.95,.72,.7), .7*uDusk);
          c += vec3(1.5, .7, .22) * path * uDusk * smoothstep(2., 12., dist);
          c += vec3(1., .45, .15) * exp(-(1.-az)/.03) * .08 * uDusk;
        }

        // 岸边浪花
        float fn = fbm(p*1.4 + uTime*.15);
        float edge = 1. - smoothstep(.0, .45 + fn*.35, sd);
        float band = sin(sd*5. - uTime*1.4 + fn*3.)*.5+.5;
        float lines = smoothstep(.78, .95, band) * (1.-smoothstep(.3, 2.2, sd)) * smoothstep(.35,.6,fn);
        float foam = clamp(edge*.9 + lines*.7, 0., 1.);
        c = mix(c, mix(vec3(1.,.99,.96), vec3(.95,.68,.5), uDusk), foam*.85);

        c = mix(c, uHorizon, smoothstep(80., 380., dist));
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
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
    sun.color.set(t.sunColor); sun.intensity = t.sunI;
    hemi.color.set(t.hemiSky); hemi.groundColor.set(t.hemiGround); hemi.intensity = t.hemiI;
    scene.fog.color.set(t.horizon);
    renderer.toneMappingExposure = t.exposure;
  }
  setTime('morning');

  function update(time, camera, focus) {
    U.uTime.value = time;
    sky.position.copy(camera.position);
    sun.target.position.set(focus.x, 0, focus.z);
    sun.position.copy(sun.target.position).addScaledVector(U.uSun.value, 35);
  }

  return { water, sky, sun, hemi, setTime, update, get time() { return preset; } };
}
