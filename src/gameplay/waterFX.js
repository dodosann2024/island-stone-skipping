import * as THREE from 'three';
import { glowTexture } from '../world/island.js';
import { rippleU, RIPPLE_MAX, DROP_MAX, swellSrc } from '../world/ripples.js';
import { shoreU, SHORE_GLSL } from '../world/shore.js';

// 石子入水特效：波纹与泡沫写进水面着色器，水花由半透明水膜、水丝和水滴组成。
const NOISE = `
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ return vn(p)*.55 + vn(p*2.03+7.1)*.3 + vn(p*4.1+3.7)*.15; }
`;
const OUT = `
#include <tonemapping_fragment>
#include <colorspace_fragment>`;
const LIGHT = `uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uMid, uDeep, uTint; uniform float uDusk, uLake;
vec3 skyAt(vec3 R){ R.y=abs(R.y); vec3 c=mix(uHorizon,uTop,pow(smoothstep(0.,.5,R.y),.55)); c = mix(c, vec3(.12,.3,.2), uLake*(1.-smoothstep(.1,.6,R.y))*.5); return c + uSunColor*pow(max(dot(R,normalize(uSun)),0.),10.)*.12; }
vec3 bodyAt(){ return mix(mix(uShallow,uMid,.45), vec3(.06,.45,.3), uLake) * mix(vec3(1.),uSunColor,.16); }
vec3 foamAt(){ return mix(vec3(1.,.99,.96), vec3(.98,.74,.58), uDusk) * uTint; }
`;

function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

class Pool {
  constructor(base, cap, names, material, order) {
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    for (const k in base.attributes) geo.setAttribute(k, base.attributes[k]);
    this.attrs = {};
    for (const n of names) {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute(n, a);
      this.attrs[n] = a;
    }
    geo.instanceCount = cap;
    this.mesh = new THREE.Mesh(geo, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = order;
    this.cap = cap; this.i = 0; this.dirty = false; this.until = -1; this.name0 = names[0];
    this.clear();
  }
  alloc(end) {
    const i = this.i; this.i = (i + 1) % this.cap;
    this.dirty = true;
    this.until = Math.max(this.until, end);
    this.mesh.visible = true;
    return i;
  }
  set(n, i, x, y, z, w) { this.attrs[n].setXYZW(i, x, y, z, w); }
  flush(now) {
    if (this.dirty) { for (const k in this.attrs) this.attrs[k].needsUpdate = true; this.dirty = false; }
    if (now > this.until) this.mesh.visible = false;
  }
  clear() {
    const a = this.attrs[this.name0];
    for (let i = 0; i < this.cap; i++) a.setW(i, -1e4);
    this.dirty = true; this.until = -1; this.mesh.visible = false;
  }
}

const mat = (U, vs, fs) => new THREE.ShaderMaterial({ uniforms: U, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, side: THREE.DoubleSide });

const swellGLSL = () => swellSrc.glsl ? `
${SHORE_GLSL}
${swellSrc.glsl}
uniform float uTime, uLake;
float swellAt(vec2 p){
  if (uLake > .5) return 0.;
  float sd = shoreAt(p).x;
  float amp = smoothstep(.6, 4., sd) * (1. - smoothstep(30., 70., length(p)));
  return swell(p, uTime, sd).x * amp * .8 + surfH(fract(surfPh(p, sd, uTime))) * .07 * surfM(sd) * smoothstep(.4, 1.6, sd);
}` : 'float swellAt(vec2 p){ return 0.; }';

// 水滴与水丝：半透明球体，菲涅尔反射天空，带太阳高光，沿速度拉长
function dropMaterial(U) {
  return mat(U, `
    uniform float uNow;
    ${swellGLSL()}
    attribute vec4 aPos, aVel, aMisc;
    varying vec2 vUv; varying float vA; varying float vAer; varying vec3 vW; varying vec2 vAx; varying float vR; varying float vFar;
    void main(){
      float t = uNow - aPos.w;
      vUv = uv; vA = 0.; vAer = aMisc.w; vW = aPos.xyz; vAx = vec2(0.,1.); vFar = 0.;
      vR = fract(sin(dot(aVel.xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      float life = aMisc.x;
      if (t < 0. || t > life) { gl_Position = vec4(2.,2.,2.,1.); return; }
      float k = aMisc.y;
      float dk = exp(-k*t);
      float e = (1. - dk)/k;
      float lift = smoothstep(4., 12., length(cameraPosition - aPos.xyz));
      vec3 p = aPos.xyz + vec3(aVel.x*e, (aVel.y*t - 4.9*t*t)*(1. + 1.3*lift), aVel.z*e);
      p.y += swellAt(aPos.xz);
      vec3 v = vec3(aVel.x*dk, aVel.y - 9.8*t, aVel.z*dk);
      vW = p;
      vec4 mv = viewMatrix*vec4(p,1.);
      vec3 vv = (viewMatrix*vec4(v,0.)).xyz;
      vec2 d = vv.xy; float sp = length(d);
      d = sp > 1e-3 ? d/sp : vec2(0.,1.);
      vec2 n = vec2(-d.y, d.x);
      float dist = -mv.z;
      float far = smoothstep(3.5, 12., dist);
      vFar = far;
      // 远处放大水滴，保证可读
      float s = max(aVel.w * (1. + .5*far), dist*mix(.0008, .0026, far));
      float lig = aMisc.z;
      float st = 1.15 + min(sp*(.28 + .25*vR), 1.8) + lig*2.4*(1. - smoothstep(0., .4, t/life));
      vAx = d;
      mv.xy += n*position.x*s*.85 + d*position.y*s*st;
      gl_Position = projectionMatrix*mv;
      vA = smoothstep(0., .015, t) * (1. - smoothstep(life*.9, life, t)) * clamp(aVel.w/s*1.6, mix(.35, .6, far), 1.) * (.65 + .35*fract(vR*7.31));
    }`, `
    ${LIGHT}
    varying vec2 vUv; varying float vA; varying float vAer; varying vec3 vW; varying vec2 vAx; varying float vR; varying float vFar;
    void main(){
      vec2 q = vUv*2.-1.;
      float r2 = fract(vR*13.7), r3 = fract(vR*29.3), r4 = fract(vR*51.1);
      // 不规则水滴轮廓：前端圆、尾端收窄，并带轻微起伏
      vec2 w = q;
      w.x /= mix(1., .55 + .45*smoothstep(-1., .4, q.y), .3 + .7*r4);
      float ang = atan(w.y, w.x);
      float d2 = dot(w,w) * (1. + .12*sin(ang*3. + vR*20.) + .06*sin(ang*5. + r2*9.));
      if (d2 > 1.) discard;
      vec2 ax = normalize(vAx); vec2 nx = vec2(-ax.y, ax.x);
      vec3 nv = vec3(nx*q.x + ax*q.y, sqrt(1.-d2));
      vec3 N = normalize((vec4(nv,0.)*viewMatrix).xyz);
      vec3 V = normalize(cameraPosition - vW);
      vec3 L = normalize(uSun);
      float fr = .04 + .96*pow(1.-max(dot(N,V),0.), 4.);
      vec3 R = reflect(-V, N);
      // 廉价折射：透过水滴看到倒置的天空与水面
      vec3 T = refract(-V, N, .75);
      vec3 thru = mix(bodyAt()*(.85 + .35*r2), skyAt(vec3(T.x, -T.y + .3, T.z)), smoothstep(-.3, .4, -T.y)*.55);
      vec3 c = mix(thru, skyAt(R), clamp(fr*1.4 + .05 + .15*r3, 0., 1.));
      // 透镜聚光的暗边与亮底
      vec2 lv = normalize((viewMatrix*vec4(L,0.)).xy + 1e-4);
      vec2 qv = nx*q.x + ax*q.y;
      float lens = smoothstep(.2, .8, dot(qv, -lv)) * (1. - smoothstep(.5, .95, d2));
      c += mix(uSunColor, bodyAt(), .4)*lens*.35;
      c *= 1. - .25*smoothstep(.55, .9, d2)*(1.-lens);
      vec3 Nj = normalize(N + vec3(r2-.5, r3-.5, r4-.5)*.5);
      float spec = pow(max(dot(Nj, normalize(L+V)), 0.), 30.);
      float glint = step(.8, r2) * (1. - smoothstep(.0, .4, length(qv - lv*.45)));
      float back = pow(max(dot(-V, L), 0.), 3.);
      float twk = .5 + .5*sin(dot(vW, vec3(91., 57., 73.)) + vR*6.28);
      float flash = step(.8, r3) * twk;
      c += uSunColor*(spec*3. + back*.3 + glint*2.5 + flash*.6 + vFar*(.05 + .3*twk*twk*twk));
      float aer = clamp(vAer + vFar*(.12 + .3*r4), 0., 1.);
      c = mix(c, foamAt(), aer*.55);
      c *= 1. - vFar*.25*smoothstep(.0, .8, -qv.y);
      float a = (.2 + .14*r3 + .5*fr + aer*.3 + spec + glint + flash*.4 + lens*.15 + vFar*.35) * smoothstep(1., .4, d2) * vA;
      gl_FragColor = vec4(c, clamp(a, 0., 1.));
      ${OUT}
    }`);
}

// 水膜：掠击扇面、下沉水冠、沃辛顿水柱
const SHEET_FN = `
uniform float uNow;
attribute vec4 aPos, aDir, aMisc;
${NOISE}
// aDir: fx fz size kind; aMisc: life seed spread yaw
vec3 sheetPos(vec2 uv, float t, float u){
  vec2 f = aDir.xy, s = vec2(-f.y, f.x);
  float S = aDir.z, kind = aDir.w, seed = aMisc.y;
  float x = uv.x, y = uv.y;
  vec3 w = aPos.xyz;
  if (kind < .5) {
    float xx = x*2.-1.;
    float ang = xx*aMisc.z + aMisc.w;
    vec2 dd = f*cos(ang) + s*sin(ang);
    float prof = 1. - .4*xx*xx;
    float var = .88 + .12*sin(xx*4. + seed*3.) + .06*sin(xx*9. + seed) + .03*sin(xx*19. + seed*2.);
    // 低矮前倾的扇面：外缘按抛体运动，根部贴在落点
    float vh = S*(2.0 + .5*prof)*var;
    float vv = S*(.85*prof + .25)*var;
    float tt = t*1.25;
    vec2 rim = vec2(vh*tt*(1.-.25*tt), vv*tt - 4.9*.7*tt*tt);
    rim.y = max(rim.y, 0.);
    float base = S*.03 + S*.12*(1.-exp(-t*6.));
    float hy = rim.x*pow(y, 1.15) + base*(1.-y*.5);
    float vy = rim.y*sin(y*1.9)/sin(1.9);
    float curl = sin(xx*7. + seed + y*3. - t*12.)*S*.01*y;
    w.xz += dd*(hy + curl) + f*S*.08*(1.-exp(-t*5.));
    w.y += vy;
  } else if (kind < 1.5) {
    float a = x*6.2831853;
    vec2 dd = vec2(cos(a), sin(a));
    float n1 = vn(dd*1.6 + seed*1.7), n2 = vn(dd*4.5 + seed*.9 + 3.), n3 = vn(dd*11. + seed);
    float var = .6 + .75*n1 + .4*(n2-.5) + .25*(n3-.5) + .15*dot(dd, f);
    float tt = t*1.2;
    float base = S*(.07 + .16*(1.-exp(-t*7.))) * (.85 + .3*n1);
    float out1 = S*(.4 + .35*n2)*tt;
    float up = max(S*1.7*var*tt - 4.9*.8*tt*tt, 0.);
    float turb = (vn(dd*6. + vec2(y*3. - t*9., seed)) - .5)*S*.08*y;
    w.xz += dd*(base + out1*pow(y, 1.3) + S*.05*y + turb) + f*S*.05*y;
    w.y += max(up*y + turb*.5, 0.);
  } else {
    float a = x*6.2831853;
    vec2 dd = vec2(cos(a), sin(a));
    float rise = smoothstep(0., .3, u) * (1. - smoothstep(.55, 1., u));
    float H = S*.36*rise;
    float tip = sqrt(max(0., 1. - pow(smoothstep(.8, 1., y), 2.)));
    float beads = vn(vec2(y*9. - t*14., seed));
    float beadK = smoothstep(.05, .4, u);
    float rad = S*(.012*pow(1.-y, 4.) + .022*(1.-.3*y)) * tip;
    rad *= mix(1., .3 + 1.5*beads, beadK*smoothstep(.05, .35, y));
    rad *= .75 + .5*vn(dd*2. + vec2(y*5. - t*10., seed));
    vec2 lean = f*S*.05*y*y + s*S*.03*(vn(vec2(y*3., seed))-.5)*2.*y + f*S*.015*sin(y*8.-t*10.)*y;
    w.xz += dd*rad + lean;
    w.y += y*H;
  }
  return w;
}
`;
function sheetMaterial(U) {
  return mat(U, SHEET_FN + swellGLSL() + `
    varying vec2 vUv; varying float vU; varying float vSeed; varying float vKind; varying vec3 vW; varying vec3 vN;
    void main(){
      float t = uNow - aPos.w; float life = aMisc.x;
      vUv = uv; vSeed = aMisc.y; vKind = aDir.w; vU = 0.; vW = aPos.xyz; vN = vec3(0.,1.,0.);
      if (t < 0. || t > life) { gl_Position = vec4(2.,2.,2.,1.); return; }
      float u = t/life; vU = u;
      vec3 p = sheetPos(uv, t, u);
      vec3 px = sheetPos(uv + vec2(.03, 0.), t, u) - p;
      vec3 py = sheetPos(uv + vec2(0., .02), t, u) - p;
      vec3 n = cross(px, py);
      vN = length(n) > 1e-9 ? normalize(n) : vec3(0.,1.,0.);
      // 远处略放大水花
      float far = smoothstep(3.5, 12., length(cameraPosition - aPos.xyz));
      p = aPos.xyz + (p - aPos.xyz) * vec3(1. + .45*far, 1. + 1.*far, 1. + .45*far);
      p.y += swellAt(aPos.xz);
      vW = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    }`, `
    ${NOISE}
    ${LIGHT}
    varying vec2 vUv; varying float vU; varying float vSeed; varying float vKind; varying vec3 vW; varying vec3 vN;
    void main(){
      float x = vUv.x, y = vUv.y;
      float ringK = step(.5, vKind);
      float crown = step(.5, vKind) * step(vKind, 1.5);
      float jet = step(1.5, vKind);
      // 环形水膜用圆周坐标取样，避免接缝和镜像
      float a0 = x*6.2831853;
      vec2 circ = vec2(cos(a0), sin(a0));
      float skipK = 1. - ringK;
      vec2 tc = ringK > .5 ? circ*1.4 + vec2(0., y*1.6) : vec2(x*2.6, y*1.1);
      float flow = vU*1.8;
      float warp = fbm(tc*1.7 + vSeed*3.1 - vec2(0., flow*.5));
      vec2 wq = tc + (warp - .5)*mix(.9, .2, skipK);
      float th = fbm(wq*2.6 + vSeed*7. - vec2(0., flow));
      float holes = fbm(wq*4.2 + vSeed*2. - vec2(0., flow*.7));
      float fine = vn(wq*18. + vSeed - vec2(0., flow*3.));
      float across = ringK > .5 ? dot(circ, vec2(1., .7)) + dot(circ, vec2(-.6, 1.3)) : x;
      float fil = vn(vec2(across*mix(24., 9., ringK) + vSeed*3. + warp*1.5, y*2.4 - flow*1.6));
      float tear = smoothstep(.0, 1., vU);
      float gap = crown * smoothstep(.55, .75, vn(circ*2.2 + vSeed*5.));
      float solid = (1.05 + .08*crown - y*.85) + (holes-.5)*1.5 + (fine-.5)*.35 - tear*1.4 - gap*.5;
      // 掠击扇面：根部完整，只在外缘撕裂变薄
      if (skipK > .5) solid = (1.12 - y*.8) + (holes-.5)*1.4*smoothstep(.1, .6, y) + (fine-.5)*.25 - tear*1.25;
      float ligs = smoothstep(.62, .85, fil) * smoothstep(.25, .55, holes + .1) * (1. - smoothstep(.2, .75, tear)) * smoothstep(.15, .55, y) * (1. - smoothstep(.65, 1., y + (holes-.5)*.7));
      if (skipK > .5) ligs = smoothstep(.6, .85, fil) * (1. - smoothstep(.25, .75, tear)) * smoothstep(.2, .55, y) * (1. - smoothstep(.7, 1., y + (holes-.5)*.5));
      float cover = max(smoothstep(.0, mix(.28, .35, skipK), solid), ligs*.75*(1.-gap*.7));
      cover *= 1. - smoothstep(.8, 1., y + (fine-.5)*.15);
      if (jet > .5) { float br = fbm(vec2(circ.x*1.5 + vSeed, y*7. - vU*2.)); cover = smoothstep(.0, .2, (1.2 - y*.9) - smoothstep(.12, .85, vU)*1.5 + (br-.5)*1.4 + (fine-.5)*.3); cover *= smoothstep(.02, .3, y + (br-.5)*.15); }
      float edge = ringK > .5 ? 1. : 1. - smoothstep(.5, 1., abs(x*2.-1.) + (th-.5)*.5);
      float env = smoothstep(0., .05, vU) * (1. - smoothstep(.65, 1., vU));
      cover *= edge * env * smoothstep(0., .1, y);
      if (cover < .01) discard;
      vec3 V = normalize(cameraPosition - vW);
      vec3 N = normalize(vN);
      if (dot(N, V) < 0.) N = -N;
      vec3 T = normalize(cross(N, vec3(0.,1.,0.)) + 1e-4);
      vec3 Bt = cross(N, T);
      float e1 = vn(wq*9. + vSeed - vec2(0., flow*2.));
      float e2 = vn(wq*9. + vSeed + 17. - vec2(0., flow*2.));
      if (skipK > .5) N = normalize(N + (T*(fil-.5) + Bt*(th-.5))*.5 + T*(fine-.5)*.2);
      else N = normalize(N + (T*(e1-.5) + Bt*(e2-.5))*1.1 + (T*(warp-.5) + Bt*(th-.5))*.6);
      vec3 L = normalize(uSun);
      float fr = .03 + .97*pow(1.-max(dot(N,V),0.), 4.);
      vec3 R = reflect(-V, N);
      vec3 c = mix(bodyAt()*(.95 + .35*th), skyAt(R), clamp(fr*1.3 + .18 + .15*warp, 0., 1.));
      float spec = pow(max(dot(N, normalize(L+V)), 0.), 45.);
      float back = pow(max(dot(-V, L), 0.), 3.);
      c += uSunColor*(spec*1.5 + back*.2);
      float lip = (1. - smoothstep(0., .3, abs(solid - .15))) * (1. - jet);
      c += skyAt(R)*lip*.2;
      float far = smoothstep(3.5, 12., length(cameraPosition - vW));
      // 根部翻卷进空气的白沫
      float baseA = (1. - smoothstep(.05, .45, y + (th-.5)*.4)) * smoothstep(.3, .7, fine*.4 + th*.7);
      float aer = smoothstep(.62, .95, fine*.5 + th*.5) * (1. - tear*.6);
      float air = clamp(aer*.35 + lip*.12 + baseA*mix(.55, .3, skipK) + far*.3*(1.-y*.6), 0., .75) * mix(1., .7, jet);
      c = mix(c, foamAt(), air);
      float a = cover * (.1 + .06*crown + .13*skipK + .5*fr + mix(.22, .16, skipK)*th + air*.45 + spec*.8 + lip*.12 + far*.22 + jet*.08);
      a *= mix(1., mix(1., .7, smoothstep(.35, 1., y)), skipK);
      gl_FragColor = vec4(c, clamp(a, 0., .88));
      ${OUT}
    }`);
}

// 极淡的水雾
function mistMaterial(U) {
  return mat(U, `
    uniform float uNow;
    ${swellGLSL()}
    attribute vec4 aPos, aVel, aMisc;
    varying vec2 vUv; varying float vA; varying float vSeed; varying float vU; varying float vFar;
    void main(){
      float t = uNow - aPos.w; float life = aMisc.x;
      vUv = uv; vSeed = aMisc.y; vA = 0.; vU = 0.; vFar = 0.;
      if (t < 0. || t > life) { gl_Position = vec4(2.,2.,2.,1.); return; }
      float u = t/life; vU = u;
      float e = (1. - exp(-3.*t))/3.;
      vec3 p = aPos.xyz + aVel.xyz*e;
      p.y += swellAt(aPos.xz);
      vec4 mv = viewMatrix*vec4(p,1.);
      vFar = smoothstep(3.5, 12., -mv.z);
      float s = aVel.w*(.5 + .8*sqrt(u))*(1. + .6*vFar);
      mv.xy += position.xy*s*vec2(1.4,.7);
      gl_Position = projectionMatrix*mv;
      vA = aMisc.z * (1. + 1.5*vFar) * smoothstep(0., .15, u) * pow(1.-u, 1.8);
    }`, `
    ${NOISE}
    ${LIGHT}
    varying vec2 vUv; varying float vA; varying float vSeed; varying float vU; varying float vFar;
    void main(){
      vec2 q = vUv*2.-1.;
      float n = fbm(vUv*5. + vSeed*10. + vU);
      float a = (1. - smoothstep(.1, 1., length(q))) * smoothstep(.2, .8, n + .2);
      gl_FragColor = vec4(mix(uHorizon, foamAt(), .4 + .4*vFar), a*vA);
      ${OUT}
    }`);
}

// 浮标、莲灯、特殊石子沿用原来的彩色圆环
function ringMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uA: { value: 0 }, uC: { value: new THREE.Color(1, 1, 1) } },
    transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`,
  });
}

export class WaterFX {
  constructor(scene) {
    this.scene = scene;
    this.tex = glowTexture();
    this.tint = new THREE.Color(1, 1, 1);
    this.baseY = 0;
    this.now = 0;
    this.count = 0;
    this.rips = [];
    this.items = [];
    this.ringGeo = new THREE.RingGeometry(0.68, 1, 72).rotateX(-Math.PI / 2);
    const O = scene.getObjectByName('ocean')?.material?.uniforms;
    const pick = (k, v) => O?.[k] || { value: v };
    this.U = {
      uNow: { value: 0 },
      uTint: { value: this.tint },
      uLake: { value: 0 },
      uSun: pick('uSun', new THREE.Vector3(0.5, 0.8, 0.3).normalize()),
      uSunColor: pick('uSunColor', new THREE.Color(1, 0.95, 0.85)),
      uTop: pick('uTop', new THREE.Color(0.25, 0.55, 0.8)),
      uHorizon: pick('uHorizon', new THREE.Color(0.75, 0.88, 0.95)),
      uShallow: pick('uShallow', new THREE.Color(0.45, 0.8, 0.8)),
      uMid: pick('uMid', new THREE.Color(0.2, 0.55, 0.7)),
      uDeep: pick('uDeep', new THREE.Color(0.1, 0.4, 0.65)),
      uDusk: pick('uDusk', 0),
      uTime: pick('uTime', 0),
      ...shoreU,
    };
    this.drops2 = [];
    const quad = new THREE.PlaneGeometry(2, 2);
    const sheet = new THREE.PlaneGeometry(1, 1, 96, 16);
    this.mists = new Pool(quad, 96, ['aPos', 'aVel', 'aMisc'], mistMaterial(this.U), 4);
    this.sheets = new Pool(sheet, 32, ['aPos', 'aDir', 'aMisc'], sheetMaterial(this.U), 4);
    this.droplets = new Pool(quad, 8000, ['aPos', 'aVel', 'aMisc'], dropMaterial(this.U), 5);
    this.pools = [this.mists, this.sheets, this.droplets];
    for (const p of this.pools) scene.add(p.mesh);
  }

  rng(p) {
    this.count++;
    return mulberry(Math.imul(Math.floor(p.x * 1000), 73856093) ^ Math.imul(Math.floor(p.z * 1000), 19349663) ^ Math.imul(this.count, 83492791));
  }

  addRipple(p, fx, fz, size, sink, seed, delay = 0) {
    if (this.rips.length >= RIPPLE_MAX) this.rips.shift();
    this.rips.push({ x: p.x, z: p.z, t: this.now + delay, s: size, fx, fz, sink, seed });
  }

  addSheet(p, fx, fz, size, kind, life, seed, spread = 0.8, yaw = 0, delay = 0) {
    const S = this.sheets, t0 = this.now + delay;
    const i = S.alloc(t0 + life);
    S.set('aPos', i, p.x, this.baseY, p.z, t0);
    S.set('aDir', i, fx, fz, size, kind);
    S.set('aMisc', i, life, seed, spread, yaw);
  }

  addDrop(x, y, z, vx, vy, vz, size, r, delay = 0, lig = 0, aer = 0) {
    const h = Math.max(0, y - this.baseY);
    const life = (vy + Math.sqrt(vy * vy + 19.6 * h)) / 9.8;
    if (life < 0.04) return;
    const k = 0.8 + (0.01 / Math.max(size, 0.002)) * 0.8 + r() * 0.6;
    const D = this.droplets, t0 = this.now + delay;
    const i = D.alloc(t0 + life);
    D.set('aPos', i, x, y, z, t0);
    D.set('aVel', i, vx, vy, vz, size);
    D.set('aMisc', i, life, k, lig, aer);
    if (size > 0.005 && this.secondary > 0 && r() < 0.2) {
      this.secondary--;
      const e = (1 - Math.exp(-k * life)) / k;
      if (this.drops2.length >= DROP_MAX) this.drops2.shift();
      this.drops2.push({ x: x + vx * e, z: z + vz * e, t: t0 + life, s: Math.min(1, size * 130) });
    }
  }

  addMist(x, y, z, vx, vy, vz, size, life, alpha, seed, delay = 0) {
    const M = this.mists, t0 = this.now + delay;
    const i = M.alloc(t0 + life);
    M.set('aPos', i, x, y, z, t0);
    M.set('aVel', i, vx, vy, vz, size);
    M.set('aMisc', i, life, seed, alpha, 0);
  }

  ring(p, size, delay = 0, life = 2.0, alpha = 1, color = null) {
    const m = new THREE.Mesh(this.ringGeo, ringMaterial());
    m.material.uniforms.uC.value.copy(color || this.tint);
    m.position.set(p.x, this.baseY + 0.02, p.z);
    m.renderOrder = 3;
    m.visible = false;
    this.scene.add(m);
    this.items.push({ o: m, t: -delay, life, f: (u) => { const s = 0.1 + size * (1 - Math.pow(1 - u, 2.2)); m.scale.set(s, 1, s); m.material.uniforms.uA.value = alpha * Math.pow(1 - u, 1.3) * Math.min(1, u * 10); } });
  }

  // 掠水：低矮的前冲水膜扇面，撕裂成水丝后化为细碎水滴
  splash(p, power, dir) {
    const r = this.rng(p);
    let fx = dir.x, fz = dir.z; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    const sx = -fz, sz = fx;
    const y0 = this.baseY;
    const lk = y0 > 0.01 ? 1.35 : 1.1;
    const k = (0.75 + power * 0.7) * lk;
    this.U.uLake.value = y0 > 0.01 ? 1 : 0;
    this.addRipple(p, fx, fz, (1.15 + power * 0.6) * lk, 0, Math.floor(r() * 64));
    this.secondary = 3;

    const fans = [[0.95, 0.55, 0, 0], [0.72, 0.35, 0.5 + r() * 0.12, 0.015], [0.7, 0.35, -0.5 - r() * 0.12, 0.02]];
    for (const [sc, spread, yaw, delay] of fans) {
      const S = sc * k;
      const seed = Math.floor(r() * 32);
      this.addSheet(p, fx, fz, S, 0, y0 > 0.01 ? 0.5 : 0.4, seed, spread, yaw, delay);
      // 从扇面外缘甩出的水丝与水滴，成簇分布
      const n = Math.round(110 * sc + power * 60);
      let cx = 0, cj = 1, left = 0;
      for (let i = 0; i < n; i++) {
        if (left-- <= 0) { cx = r() * 1.9 - 0.95; cj = 0.6 + r() * 0.8; left = 2 + Math.floor(r() * 10); }
        const xx = Math.max(-1, Math.min(1, r() < 0.3 ? r() * 2 - 1 : cx + (r() - 0.5) * 0.3));
        const ang = xx * spread + yaw;
        const dx = fx * Math.cos(ang) + sx * Math.sin(ang), dz = fz * Math.cos(ang) + sz * Math.sin(ang);
        const prof = 1 - 0.4 * xx * xx;
        const v = 0.88 + 0.12 * Math.sin(xx * 4 + seed * 3) + 0.06 * Math.sin(xx * 9 + seed) + 0.03 * Math.sin(xx * 19 + seed * 2);
        const h0 = S * (2.0 + 0.5 * prof) * v, v0 = S * (0.85 * prof + 0.25) * v;
        const te = 0.03 + r() * r() * 0.2;
        const tt = te * 1.25;
        const base = S * 0.03 + S * 0.12 * (1 - Math.exp(-te * 6));
        const rh = h0 * tt * (1 - 0.25 * tt) + base * 0.5;
        const rv = Math.max(0.01, v0 * tt - 4.9 * 0.7 * tt * tt);
        const fw = S * 0.08 * (1 - Math.exp(-te * 5));
        const j = 0.3 + cj * (0.6 + r() * 0.5);
        const side = (r() - 0.5) * 0.4;
        const q = r();
        const size = 0.0017 + 0.0055 * Math.pow(q, 3.8);
        const jv = 0.6 + r() * 0.8;
        const lig = r() < 0.15 ? 0.4 + r() * 0.4 : 0;
        this.addDrop(p.x + dx * rh + fx * fw, y0 + rv, p.z + dz * rh + fz * fw,
          dx * h0 * 1.35 * j + fx * 0.5 + sx * side, Math.max(0.2, v0 * 1.15 * j * jv - 5 * te), dz * h0 * 1.35 * j + fz * 0.5 + sz * side,
          size * (0.85 + 0.25 * k) * lk, r, delay + te, lig, r() < 0.2 ? 0.5 : 0.05);
      }
    }
    // 落点核心翻起的充气水沫
    for (let i = 0; i < 24; i++) {
      const d = (0.05 + r() * 0.25) * k, side = (r() - 0.5) * 0.12 * k, v = (1.0 + r() * 1.4) * k;
      this.addDrop(p.x + fx * d + sx * side, y0 + 0.01, p.z + fz * d + sz * side, fx * v + sx * side * 2, 0.3 + r() * 0.5, fz * v + sz * side * 2,
        0.002 + r() * 0.002, r, 0.02 + r() * 0.1, 0, 0.7);
    }
    // 贴着水面的细雾状飞沫
    for (let i = 0; i < 160; i++) {
      const ang = (r() + r() - 1) * 1.1;
      const dx = fx * Math.cos(ang) + sx * Math.sin(ang), dz = fz * Math.cos(ang) + sz * Math.sin(ang);
      const v = (1.2 + r() * 2.4) * k;
      this.addDrop(p.x + fx * r() * 0.15, y0 + 0.01, p.z + fz * r() * 0.15, dx * v, 0.25 + r() * r() * 1.2, dz * v, 0.0013 + r() * 0.0018, r, r() * 0.1, 0, 0.15 + r() * 0.25);
    }
    for (let i = 0; i < 4; i++) {
      const d = r() * 0.35 * k, side = (r() - 0.5) * 0.25, v = (0.8 + r()) * k;
      this.addMist(p.x + fx * d + sx * side, y0 + 0.06, p.z + fz * d + sz * side, fx * v, 0.15, fz * v, (0.14 + r() * 0.12) * k, 0.45 + r() * 0.3, 0.1, r(), 0.03);
    }
    this.flush();
  }

  // 下沉：水冠 + 沃辛顿水柱
  plume(p, speed = 4, dir = null) {
    const r = this.rng(p);
    let fx = 1, fz = 0;
    if (dir) { const fl = Math.hypot(dir.x, dir.z) || 1; fx = dir.x / fl; fz = dir.z / fl; }
    const e = THREE.MathUtils.clamp(speed / 4.5, 0.8, 1.3);
    const y0 = this.baseY;
    this.U.uLake.value = y0 > 0.01 ? 1 : 0;
    this.addRipple(p, fx, fz, 1.3 * e, 1, Math.floor(r() * 64));
    this.secondary = 5;
    const S = 1.15 * e, seed = Math.floor(r() * 32);
    this.addSheet(p, fx, fz, S, 1, 0.42, seed);
    // 水冠边缘不均匀地甩出成簇水滴
    let ca0 = 0, cs = 1, left = 0;
    for (let i = 0; i < 380; i++) {
      if (left-- <= 0) { ca0 = r() * Math.PI * 2; cs = 0.4 + r() * 1.3; left = 3 + Math.floor(r() * 14); }
      const a = r() < 0.25 ? r() * Math.PI * 2 : ca0 + (r() - 0.5) * 0.35;
      const ca = Math.cos(a), sa = Math.sin(a);
      const v = 0.85 + 0.15 * Math.sin(a * 7 + seed * 5) + 0.1 * Math.sin(a * 13 + seed * 2) + 0.08 * Math.sin(a * 3 + seed);
      const te = 0.03 + r() * 0.22, tt = te * 1.2;
      const yy = 0.5 + r() * 0.5;
      const rh = S * (0.07 + 0.16 * (1 - Math.exp(-te * 7))) + S * 0.55 * tt * Math.pow(yy, 1.3) + S * 0.06 * yy;
      const rv = Math.max(0.01, (S * 1.7 * v * tt - 4.9 * 0.8 * tt * tt) * yy);
      const out = S * 0.66 * cs * (0.4 + r() * 1.1);
      const tg = (r() - 0.5) * 0.5;
      const up = (0.2 + r() * r() * 2.2) * e * (0.6 + 0.5 * cs);
      const size = 0.0015 + 0.006 * Math.pow(r(), 3.5);
      this.addDrop(p.x + ca * rh, y0 + rv, p.z + sa * rh, ca * out - sa * tg + fx * 0.15, up, sa * out + ca * tg + fz * 0.15,
        size, r, te, r() < 0.25 ? 0.5 + r() * 0.6 : 0, r() < 0.25 ? 0.45 : 0.05);
    }
    for (let i = 0; i < 40; i++) {
      const a = r() * Math.PI * 2, rr = r() * 0.15 * e, o = 0.2 + r() * 0.5;
      this.addDrop(p.x + Math.cos(a) * rr, y0 + 0.01, p.z + Math.sin(a) * rr, Math.cos(a) * o, 0.4 + r() * 0.9, Math.sin(a) * o,
        0.002 + r() * 0.0025, r, r() * 0.12, 0, 0.8);
    }
    const J = 1.25 * e, jd = 0.14, jl = 0.4;
    this.addSheet(p, fx, fz, J, 2, jl, Math.floor(r() * 32), 0, 0, jd);
    // 水柱升起后很快断成一串大小不一的水珠
    for (let i = 0; i < 46; i++) {
      const te = 0.1 + r() * 0.12, u = te / jl;
      const ss = (a0, b0, x) => { const z = Math.min(1, Math.max(0, (x - a0) / (b0 - a0))); return z * z * (3 - 2 * z); };
      const H = J * 0.36 * ss(0, 0.3, u) * (1 - ss(0.55, 1, u));
      const yy = 0.35 + r() * 0.65;
      const a = r() * Math.PI * 2, o = 0.08 + r() * 0.35;
      const size = 0.003 + 0.007 * Math.pow(r(), 2.2) * (0.6 + yy * 0.5);
      this.addDrop(p.x + fx * J * 0.05 * yy * yy + Math.cos(a) * 0.012, y0 + Math.max(0.02, H * yy), p.z + fz * J * 0.05 * yy * yy + Math.sin(a) * 0.012,
        Math.cos(a) * o + fx * 0.1, 0.3 + r() * 1.4 * yy, Math.sin(a) * o + fz * 0.1, size, r, jd + te, r() < 0.3 ? 0.6 : 0, 0.25);
    }
    for (let i = 0; i < 20; i++) {
      const a = r() * Math.PI * 2, o = 0.2 + r() * 0.5;
      this.addDrop(p.x, y0 + 0.05, p.z, Math.cos(a) * o, 0.8 + r() * 1.2, Math.sin(a) * o, 0.002 + r() * 0.0025, r, jd + 0.3 + r() * 0.12, 0, 0.2);
    }
    for (let i = 0; i < 3; i++) {
      const a = r() * Math.PI * 2;
      this.addMist(p.x + Math.cos(a) * 0.1, y0 + 0.1, p.z + Math.sin(a) * 0.1, Math.cos(a) * 0.5, 0.2, Math.sin(a) * 0.5, 0.16 * e, 0.6, 0.12, r());
    }
    this.flush();
  }

  // 人物淌水/游泳步点波纹与水花
  wadeRipple(x, z, fx, fz, strength = 0.55) {
    const t = this.now;
    const len = Math.hypot(fx, fz) || 1;
    const q = { x, z, t, s: strength, fx: fx / len, fz: fz / len, sink: 1, seed: (x * 7.3 + z * 11.1) % 6.28 };
    if (this.rips.length >= RIPPLE_MAX) this.rips.shift();
    this.rips.push(q);
  }

  wadeSplash(x, z, waterY, fx, fz, strength = 0.6) {
    const y0 = waterY;
    const r = () => Math.random();
    const n = Math.round(5 + strength * 6);
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2;
      const spd = (0.45 + r() * 0.85) * (0.65 + strength * 0.6);
      const vx = Math.cos(a) * spd + fx * 0.35;
      const vz = Math.sin(a) * spd + fz * 0.35;
      const vy = (0.9 + r() * 1.15) * (0.55 + strength * 0.55);
      const sz = (0.0022 + r() * 0.0026) * (0.75 + strength * 0.45);
      this.addDrop(x + Math.cos(a) * 0.08, y0 + 0.03, z + Math.sin(a) * 0.08, vx, vy, vz, sz, r, r() * 0.05, 0, 0.25);
    }
    for (let i = 0; i < 2; i++) {
      const a = r() * Math.PI * 2;
      this.addMist(x + Math.cos(a) * 0.1, y0 + 0.08, z + Math.sin(a) * 0.1, Math.cos(a) * 0.35, 0.25, Math.sin(a) * 0.35, 0.12 + strength * 0.08, 0.42, 0.14, r());
    }
    this.wadeRipple(x, z, fx, fz, 0.42 + strength * 0.35);
    this.flush();
  }

  flush() {
    this.U.uNow.value = this.now;
    for (const p of this.pools) p.flush(this.now);
    this.rips = this.rips.filter((q) => this.now - q.t < 4.5);
    const A = rippleU.uRipA.value, B = rippleU.uRipB.value;
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    this.rips.forEach((q, i) => {
      A[i].set(q.x, q.z, q.t, q.s);
      B[i].set(q.fx, q.fz, q.sink, q.seed);
      const R = (0.35 + 1.25 * Math.max(0, this.now - q.t)) * q.s + 0.6;
      x0 = Math.min(x0, q.x - R); x1 = Math.max(x1, q.x + R); z0 = Math.min(z0, q.z - R); z1 = Math.max(z1, q.z + R);
    });
    this.drops2 = this.drops2.filter((q) => this.now - q.t < 1.1);
    this.drops2.forEach((q, i) => {
      rippleU.uDropA.value[i].set(q.x, q.z, q.t, q.s);
      x0 = Math.min(x0, q.x - 0.6); x1 = Math.max(x1, q.x + 0.6); z0 = Math.min(z0, q.z - 0.6); z1 = Math.max(z1, q.z + 0.6);
    });
    rippleU.uDropN.value = this.drops2.length;
    rippleU.uRipN.value = this.rips.length;
    rippleU.uRipT.value = this.now;
    rippleU.uRipBox.value.set(x0, z0, x1, z1);
  }

  update(dt) {
    this.now += dt;
    this.flush();
    this.items = this.items.filter((it) => {
      it.t += dt;
      if (it.t < 0) { it.o.visible = false; return true; }
      it.o.visible = true;
      const u = it.t / it.life;
      if (u >= 1) { this.scene.remove(it.o); it.o.material.dispose(); return false; }
      it.f(u);
      return true;
    });
  }

  clear() {
    for (const p of this.pools) p.clear();
    this.rips = [];
    this.drops2 = [];
    for (const it of this.items) { this.scene.remove(it.o); it.o.material.dispose(); }
    this.items = [];
    this.flush();
  }
}
