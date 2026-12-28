(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const kl="180",Gd=0,vh=1,Wd=2,Bl=1,Xd=2,Pi=3,fi=0,In=1,Me=2,Ui=0,Bs=1,Qe=2,_h=3,yh=4,qd=5,os=100,Yd=101,jd=102,Kd=103,$d=104,Zd=200,Jd=201,Qd=202,tp=203,Oc=204,kc=205,ep=206,np=207,ip=208,sp=209,op=210,rp=211,ap=212,cp=213,lp=214,Bc=0,Hc=1,Vc=2,Ws=3,Gc=4,Wc=5,Xc=6,qc=7,Ef=0,hp=1,up=2,qi=0,Af=1,Rf=2,Cf=3,Hl=4,Pf=5,If=6,Lf=7,Mh="attached",fp="detached",Nf=300,Xs=301,qs=302,Yc=303,jc=304,Aa=306,Fi=1e3,Li=1001,pa=1002,wn=1003,Df=1004,Co=1005,Sn=1006,sa=1007,gi=1008,_i=1009,Uf=1010,zf=1011,Bo=1012,Vl=1013,ls=1014,Jn=1015,vi=1016,Gl=1017,Wl=1018,Ho=1020,Ff=35902,Of=35899,kf=1021,Bf=1022,Pn=1023,Vo=1026,Go=1027,Ra=1028,Xl=1029,Hf=1030,ql=1031,Yl=1033,oa=33776,ra=33777,aa=33778,ca=33779,Kc=35840,$c=35841,Zc=35842,Jc=35843,Qc=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,ol=37811,rl=37812,al=37813,cl=37814,ll=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,xl=36494,vl=36495,_l=36283,yl=36284,Ml=36285,bl=36286,Wo=2300,Xo=2301,Ba=2302,bh=2400,Sh=2401,wh=2402,dp=2500,pp=0,Vf=1,Sl=2,mp=3200,Gf=3201,Wf=0,gp=1,Ii="",Fe="srgb",Ln="srgb-linear",ma="linear",De="srgb",ps=7680,Th=519,xp=512,vp=513,_p=514,Xf=515,yp=516,Mp=517,bp=518,Sp=519,wl=35044,Hs=35048,Eh="300 es",xi=2e3,ga=2001;class so{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ah=1234567;const No=Math.PI/180,Ys=180/Math.PI;function Qn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function jl(s,t){return(s%t+t)%t}function wp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Tp(s,t,e){return s!==t?(e-s)/(t-s):0}function Do(s,t,e){return(1-e)*s+e*t}function Ep(s,t,e,n){return Do(s,t,1-Math.exp(-e*n))}function Ap(s,t=1){return t-Math.abs(jl(s,t*2)-t)}function Rp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Cp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Pp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ip(s,t){return s+Math.random()*(t-s)}function Lp(s){return s*(.5-Math.random())}function Np(s){s!==void 0&&(Ah=s);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dp(s){return s*No}function Up(s){return s*Ys}function zp(s){return(s&s-1)===0&&s!==0}function Fp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Op(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kp(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ri(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Nt={DEG2RAD:No,RAD2DEG:Ys,generateUUID:Qn,clamp:_e,euclideanModulo:jl,mapLinear:wp,inverseLerp:Tp,lerp:Do,damp:Ep,pingpong:Ap,smoothstep:Rp,smootherstep:Cp,randInt:Pp,randFloat:Ip,randFloatSpread:Lp,seededRandom:Np,degToRad:Dp,radToDeg:Up,isPowerOfTwo:zp,ceilPowerOfTwo:Fp,floorPowerOfTwo:Op,setQuaternionFromProperEuler:kp,normalize:Ue,denormalize:ri};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ce{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*x,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const y=Math.sqrt(M),b=Math.atan2(y,m*v);p=Math.sin(p*b)/y,a=Math.sin(a*b)/y}const _=a*v;if(l=l*p+d*_,c=c*p+f*_,h=h*p+g*_,u=u*p+x*_,p===1-a){const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new I,Rh=new Ce;class ve{constructor(t,e,n,i,o,r,a,l,c){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],v=i[1],M=i[4],_=i[7],y=i[2],b=i[5],S=i[8];return o[0]=r*x+a*v+l*y,o[3]=r*p+a*M+l*b,o[6]=r*m+a*_+l*S,o[1]=c*x+h*v+u*y,o[4]=c*p+h*M+u*b,o[7]=c*m+h*_+u*S,o[2]=d*x+f*v+g*y,o[5]=d*p+f*M+g*b,o[8]=d*m+f*_+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*r)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new ve;function qf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function qo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bp(){const s=qo("canvas");return s.style.display="block",s}const Ch={};function Yo(s){s in Ch||(Ch[s]=!0,console.warn(s))}function Hp(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Ph=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){const s={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===De&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===De&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?ma:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,o){return Yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,o)},toWorkingColorSpace:function(i,o){return Yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ln]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}const Te=Vp();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ms;class Gp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=qo("canvas")),ms.width=t.width,ms.height=t.height;const i=ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=zi(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wp=0;class Kl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Ga(i[r].image)):o.push(Ga(i[r]))}else o=Ga(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ga(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xp=0;const Wa=new I;class an extends so{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Li,i=Li,o=Sn,r=gi,a=Pn,l=_i,c=an.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Qn(),this.name="",this.source=new Kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Nf;an.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,n=0,i=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,y=(m+1)/2,b=(h+d)/4,S=(u+x)/4,A=(g+p)/4;return M>_&&M>y?M<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(M),i=b/n,o=S/n):_>y?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=b/i,o=A/i):y<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(y),n=S/o,i=A/o),this.set(n,i,o,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qp extends so{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const i={width:t,height:e,depth:n.depth},o=new an(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Kl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends qp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yf extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yp extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ni):ni.fromBufferAttribute(o,r),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),dr.subVectors(this.max,fo),gs.subVectors(t.a,fo),xs.subVectors(t.b,fo),vs.subVectors(t.c,fo),Oi.subVectors(xs,gs),ki.subVectors(vs,xs),ji.subVectors(gs,vs);let e=[0,-Oi.z,Oi.y,0,-ki.z,ki.y,0,-ji.z,ji.y,Oi.z,0,-Oi.x,ki.z,0,-ki.x,ji.z,0,-ji.x,-Oi.y,Oi.x,0,-ki.y,ki.x,0,-ji.y,ji.x,0];return!Xa(e,gs,xs,vs,dr)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,gs,xs,vs,dr))?!1:(pr.crossVectors(Oi,ki),e=[pr.x,pr.y,pr.z],Xa(e,gs,xs,vs,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const wi=[new I,new I,new I,new I,new I,new I,new I,new I],ni=new I,fr=new ei,gs=new I,xs=new I,vs=new I,Oi=new I,ki=new I,ji=new I,fo=new I,dr=new I,pr=new I,Ki=new I;function Xa(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Ki.fromArray(s,o);const a=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jp=new ei,po=new I,qa=new I;class Mi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jp.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);const e=po.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(po,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(qa)),this.expandByPoint(po.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ti=new I,Ya=new I,mr=new I,Bi=new I,ja=new I,gr=new I,Ka=new I;class Ca{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ya.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Ya);const o=t.distanceTo(e)*.5,r=-this.direction.dot(mr),a=Bi.dot(this.direction),l=-Bi.dot(mr),c=Bi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ya).addScaledVector(mr,d),f}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);const n=Ti.dot(this.direction),i=Ti.dot(Ti)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,i,o){ja.subVectors(e,t),gr.subVectors(n,t),Ka.crossVectors(ja,gr);let r=this.direction.dot(Ka),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bi.subVectors(this.origin,t);const l=a*this.direction.dot(gr.crossVectors(Bi,gr));if(l<0)return null;const c=a*this.direction.dot(ja.cross(Bi));if(c<0||l+c>r)return null;const h=-a*Bi.dot(Ka);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,o,r,a,l,c,h,u,d,f,g,x,p){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,d,f,g,x,p)}set(t,e,n,i,o,r,a,l,c,h,u,d,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/_s.setFromMatrixColumn(t,0).length(),o=1/_s.setFromMatrixColumn(t,1).length(),r=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,$p)}lookAt(t,e,n){const i=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Hi.crossVectors(n,On),Hi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Hi.crossVectors(n,On)),Hi.normalize(),xr.crossVectors(On,Hi),i[0]=Hi.x,i[4]=xr.x,i[8]=On.x,i[1]=Hi.y,i[5]=xr.y,i[9]=On.y,i[2]=Hi.z,i[6]=xr.z,i[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],_=n[11],y=n[15],b=i[0],S=i[4],A=i[8],T=i[12],w=i[1],E=i[5],P=i[9],z=i[13],L=i[2],H=i[6],N=i[10],O=i[14],k=i[3],V=i[7],j=i[11],Z=i[15];return o[0]=r*b+a*w+l*L+c*k,o[4]=r*S+a*E+l*H+c*V,o[8]=r*A+a*P+l*N+c*j,o[12]=r*T+a*z+l*O+c*Z,o[1]=h*b+u*w+d*L+f*k,o[5]=h*S+u*E+d*H+f*V,o[9]=h*A+u*P+d*N+f*j,o[13]=h*T+u*z+d*O+f*Z,o[2]=g*b+x*w+p*L+m*k,o[6]=g*S+x*E+p*H+m*V,o[10]=g*A+x*P+p*N+m*j,o[14]=g*T+x*z+p*O+m*Z,o[3]=v*b+M*w+_*L+y*k,o[7]=v*S+M*E+_*H+y*V,o[11]=v*A+M*P+_*N+y*j,o[15]=v*T+M*z+_*O+y*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+o*r*d-i*r*f+i*c*h-o*l*h)+p*(+e*c*u-e*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*c-x*d*c+x*l*f-a*p*f-u*l*m+a*d*m,M=g*d*c-h*p*c-g*l*f+r*p*f+h*l*m-r*d*m,_=h*x*c-g*u*c+g*a*f-r*x*f-h*a*m+r*u*m,y=g*u*l-h*x*l-g*a*d+r*x*d+h*a*p-r*u*p,b=e*v+n*M+i*_+o*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/b;return t[0]=v*S,t[1]=(x*d*o-u*p*o-x*i*f+n*p*f+u*i*m-n*d*m)*S,t[2]=(a*p*o-x*l*o+x*i*c-n*p*c-a*i*m+n*l*m)*S,t[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*f-n*l*f)*S,t[4]=M*S,t[5]=(h*p*o-g*d*o+g*i*f-e*p*f-h*i*m+e*d*m)*S,t[6]=(g*l*o-r*p*o-g*i*c+e*p*c+r*i*m-e*l*m)*S,t[7]=(r*d*o-h*l*o+h*i*c-e*d*c-r*i*f+e*l*f)*S,t[8]=_*S,t[9]=(g*u*o-h*x*o-g*n*f+e*x*f+h*n*m-e*u*m)*S,t[10]=(r*x*o-g*a*o+g*n*c-e*x*c-r*n*m+e*a*m)*S,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*f-e*a*f)*S,t[12]=y*S,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*p+e*u*p)*S,t[14]=(g*a*i-r*x*i-g*n*l+e*x*l+r*n*p-e*a*p)*S,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,g=o*u,x=r*h,p=r*u,m=a*u,v=l*c,M=l*h,_=l*u,y=n.x,b=n.y,S=n.z;return i[0]=(1-(x+m))*y,i[1]=(f+_)*y,i[2]=(g-M)*y,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(d+m))*b,i[6]=(p+v)*b,i[7]=0,i[8]=(g+M)*S,i[9]=(p-v)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=_s.set(i[0],i[1],i[2]).length();const r=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],ii.copy(this);const c=1/o,h=1/r,u=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=xi,l=!1){const c=this.elements,h=2*o/(e-t),u=2*o/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,x;if(l)g=o/(r-o),x=r*o/(r-o);else if(a===xi)g=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===ga)g=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=xi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,x;if(l)g=1/(r-o),x=r/(r-o);else if(a===xi)g=-2/(r-o),x=-(r+o)/(r-o);else if(a===ga)g=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _s=new I,ii=new re,Kp=new I(0,0,0),$p=new I(1,1,1),Hi=new I,xr=new I,On=new I,Lh=new re,Nh=new Ce;class cn{constructor(t=0,e=0,n=0,i=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class jf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zp=0;const Dh=new I,ys=new Ce,Ei=new re,vr=new I,mo=new I,Jp=new I,Qp=new Ce,Uh=new I(1,0,0),zh=new I(0,1,0),Fh=new I(0,0,1),Oh={type:"added"},t0={type:"removed"},Ms={type:"childadded",child:null},$a={type:"childremoved",child:null};class Ve extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new I,e=new cn,n=new Ce,i=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new ve}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(mo,vr,this.up):Ei.lookAt(vr,mo,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(Ei),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new I(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new I,Ai=new I,Za=new I,Ri=new I,bs=new I,Ss=new I,kh=new I,Ja=new I,Qa=new I,tc=new I,ec=new Ie,nc=new Ie,ic=new Ie;class Zn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),si.subVectors(t,e),i.cross(si);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){si.subVectors(i,e),Ai.subVectors(n,e),Za.subVectors(t,e);const r=si.dot(si),a=si.dot(Ai),l=si.dot(Za),c=Ai.dot(Ai),h=Ai.dot(Za),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ri.x),l.addScaledVector(r,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ec,o.x),r.addScaledVector(nc,o.y),r.addScaledVector(ic,o.z),r}static isFrontFacing(t,e,n,i){return si.subVectors(n,e),Ai.subVectors(t,e),si.cross(Ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),si.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return Zn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;bs.subVectors(i,n),Ss.subVectors(o,n),Ja.subVectors(t,n);const l=bs.dot(Ja),c=Ss.dot(Ja);if(l<=0&&c<=0)return e.copy(n);Qa.subVectors(t,i);const h=bs.dot(Qa),u=Ss.dot(Qa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(bs,r);tc.subVectors(t,o);const f=bs.dot(tc),g=Ss.dot(tc);if(g>=0&&f<=g)return e.copy(o);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ss,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return kh.subVectors(o,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(kh,a);const m=1/(p+x+d);return r=x*m,a=d*m,e.copy(n).addScaledVector(bs,r).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},_r={h:0,s:0,l:0};function sc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Te.workingColorSpace){if(t=jl(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=sc(r,o,t+1/3),this.g=sc(r,o,t),this.b=sc(r,o,t-1/3)}return Te.colorSpaceToWorking(this,i),this}setStyle(t,e=Fe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Te.workingToColorSpace(Mn.copy(this),t),Math.round(_e(Mn.r*255,0,255))*65536+Math.round(_e(Mn.g*255,0,255))*256+Math.round(_e(Mn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Mn.copy(this),e);const n=Mn.r,i=Mn.g,o=Mn.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Fe){Te.workingToColorSpace(Mn.copy(this),t);const e=Mn.r,n=Mn.g,i=Mn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(_r);const n=Do(Vi.h,_r.h,e),i=Do(Vi.s,_r.s,e),o=Do(Vi.l,_r.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Tt;Tt.NAMES=Kf;let e0=0;class ci extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Bs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=kc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==kc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class tn extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sn=new I,yr=new yt;let n0=0;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),o=Ue(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}}class $f extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zf extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let i0=0;const qn=new re,oc=new Ve,ws=new I,kn=new ei,go=new ei,fn=new I;class Ee extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?Zf:$f)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ve().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];go.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(kn.min,go.min),kn.expandByPoint(fn),fn.addVectors(kn.max,go.max),kn.expandByPoint(fn)):(kn.expandByPoint(go.min),kn.expandByPoint(go.max))}kn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)fn.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(fn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),fn.add(ws)),i=Math.max(i,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const c=new I,h=new I,u=new I,d=new yt,f=new yt,g=new yt,x=new I,p=new I;function m(A,T,w){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),d.fromBufferAttribute(o,A),f.fromBufferAttribute(o,T),g.fromBufferAttribute(o,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[A].add(x),a[T].add(x),a[w].add(x),l[A].add(p),l[T].add(p),l[w].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,T=v.length;A<T;++A){const w=v[A],E=w.start,P=w.count;for(let z=E,L=E+P;z<L;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new I,_=new I,y=new I,b=new I;function S(A){y.fromBufferAttribute(i,A),b.copy(y);const T=a[A];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),_.crossVectors(b,T);const E=_.dot(l[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,E)}for(let A=0,T=v.length;A<T;++A){const w=v[A],E=w.start,P=w.count;for(let z=E,L=E+P;z<L;z+=3)S(t.getX(z+0)),S(t.getX(z+1)),S(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,o=new I,r=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bh=new re,$i=new Ca,Mr=new Mi,Hh=new I,br=new I,Sr=new I,wr=new I,rc=new I,Tr=new I,Vh=new I,Er=new I;class Bt extends Ve{constructor(t=new Ee,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){Tr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(rc.fromBufferAttribute(u,t),r?Tr.addScaledVector(rc,h):Tr.addScaledVector(rc.sub(e),h))}e.add(Tr)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(o),$i.copy(t.ray).recast(t.near),!(Mr.containsPoint($i.origin)===!1&&($i.intersectSphere(Mr,Hh)===null||$i.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(Bh.copy(o).invert(),$i.copy(t.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,y=M;_<y;_+=3){const b=a.getX(_),S=a.getX(_+1),A=a.getX(_+2);i=Ar(this,m,t,n,c,h,u,b,S,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);i=Ar(this,r,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,y=M;_<y;_+=3){const b=_,S=_+1,A=_+2;i=Ar(this,m,t,n,c,h,u,b,S,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=p,M=p+1,_=p+2;i=Ar(this,r,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function s0(s,t,e,n,i,o,r,a){let l;if(t.side===In?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===fi,a),l===null)return null;Er.copy(a),Er.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:s}}function Ar(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,br),s.getVertexPosition(l,Sr),s.getVertexPosition(c,wr);const h=s0(s,t,e,n,br,Sr,wr,Vh);if(h){const u=new I;Zn.getBarycoord(Vh,br,Sr,wr,u),i&&(h.uv=Zn.getInterpolatedAttribute(i,a,l,c,u,new yt)),o&&(h.uv1=Zn.getInterpolatedAttribute(o,a,l,c,u,new yt)),r&&(h.normal=Zn.getInterpolatedAttribute(r,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};Zn.getNormal(br,Sr,wr,d.normal),h.face=d,h.barycoord=u}return h}class zn extends Ee{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(x,p,m,v,M,_,y,b,S,A,T){const w=_/S,E=y/A,P=_/2,z=y/2,L=b/2,H=S+1,N=A+1;let O=0,k=0;const V=new I;for(let j=0;j<N;j++){const Z=j*E-z;for(let ut=0;ut<H;ut++){const tt=ut*w-P;V[x]=tt*v,V[p]=Z*M,V[m]=L,c.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[m]=b>0?1:-1,h.push(V.x,V.y,V.z),u.push(ut/S),u.push(1-j/A),O+=1}}for(let j=0;j<A;j++)for(let Z=0;Z<S;Z++){const ut=d+Z+H*j,tt=d+Z+H*(j+1),wt=d+(Z+1)+H*(j+1),Ut=d+(Z+1)+H*j;l.push(ut,tt,Ut),l.push(tt,wt,Ut),k+=6}a.addGroup(f,k,T),f+=k,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function js(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function An(s){const t={};for(let e=0;e<s.length;e++){const n=js(s[e]);for(const i in n)t[i]=n[i]}return t}function o0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const jo={clone:js,merge:An};var r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ne extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qf extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new I,Gh=new yt,Wh=new yt;class Rn extends Qf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Wh),e.subVectors(Wh,Gh)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,Es=1;class c0 extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Rn(Ts,Es,t,e);i.layers=this.layers,this.add(i);const o=new Rn(Ts,Es,t,e);o.layers=this.layers,this.add(o);const r=new Rn(Ts,Es,t,e);r.layers=this.layers,this.add(r);const a=new Rn(Ts,Es,t,e);a.layers=this.layers,this.add(a);const l=new Rn(Ts,Es,t,e);l.layers=this.layers,this.add(l);const c=new Rn(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class td extends an{constructor(t=[],e=Xs,n,i,o,r,a,l,c,h){super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class l0 extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new td(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new zn(5,5,5),o=new Ne({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Ui});o.uniforms.tEquirect.value=e;const r=new Bt(i,o),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=Sn),new c0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class ie extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h0={type:"move"};class ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $l{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new $l(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class u0 extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ed{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new I;class Ko{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),o=Ue(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ko(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yi extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let As;const xo=new I,Rs=new I,Cs=new I,Ps=new yt,vo=new yt,nd=new re,Rr=new I,_o=new I,Cr=new I,Xh=new yt,cc=new yt,qh=new yt;class li extends Ve{constructor(t=new yi){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ed(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Ko(n,3,0,!1)),As.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;Pr(Rr.set(-.5,-.5,0),Cs,r,Rs,i,o),Pr(_o.set(.5,-.5,0),Cs,r,Rs,i,o),Pr(Cr.set(.5,.5,0),Cs,r,Rs,i,o),Xh.set(0,0),cc.set(1,0),qh.set(1,1);let a=t.ray.intersectTriangle(Rr,_o,Cr,!1,xo);if(a===null&&(Pr(_o.set(-.5,.5,0),Cs,r,Rs,i,o),cc.set(0,1),a=t.ray.intersectTriangle(Rr,Cr,_o,!1,xo),a===null))return;const l=t.ray.origin.distanceTo(xo);l<t.near||l>t.far||e.push({distance:l,point:xo.clone(),uv:Zn.getInterpolation(xo,Rr,_o,Cr,Xh,cc,qh,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Pr(s,t,e,n,i,o){Ps.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(vo.x=o*Ps.x-i*Ps.y,vo.y=i*Ps.x+o*Ps.y):vo.copy(Ps),s.copy(t),s.x+=vo.x,s.y+=vo.y,s.applyMatrix4(nd)}const Yh=new I,jh=new Ie,Kh=new Ie,f0=new I,$h=new re,Ir=new I,lc=new Mi,Zh=new re,hc=new Ca;class d0 extends Bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mh,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ir),this.boundingBox.expandByPoint(Ir)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ir),this.boundingSphere.expandByPoint(Ir)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(i),t.ray.intersectsSphere(lc)!==!1&&(Zh.copy(i).invert(),hc.copy(t.ray).applyMatrix4(Zh),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,hc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;jh.fromBufferAttribute(i.attributes.skinIndex,t),Kh.fromBufferAttribute(i.attributes.skinWeight,t),Yh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){const r=Kh.getComponent(o);if(r!==0){const a=jh.getComponent(o);$h.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(f0.copy(Yh).applyMatrix4($h),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class id extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class oo extends an{constructor(t=null,e=1,n=1,i,o,r,a,l,c=wn,h=wn,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jh=new re,p0=new re;class Zl{constructor(t=[],e=[]){this.uuid=Qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=t.length;o<r;o++){const a=t[o]?t[o].matrixWorld:p0;Jh.multiplyMatrices(a,e[o]),Jh.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Zl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new oo(e,t,t,Pn,Jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const o=t.bones[n];let r=e[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new id),this.bones.push(r),this.boneInverses.push(new re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,o=e.length;i<o;i++){const r=e[i];t.bones.push(r.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class $o extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Is=new re,Qh=new re,Lr=[],tu=new ei,m0=new re,yo=new Bt,Mo=new Mi;class Cn extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,m0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),tu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(tu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Mo.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Is),Qh.multiplyMatrices(n,Is),yo.matrixWorld=Qh,yo.raycast(t,Lr);for(let r=0,a=Lr.length;r<a;r++){const l=Lr[r];l.instanceId=o,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(i*this.count),i,this.count,Ra,Jn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const uc=new I,g0=new I,x0=new ve;class ns{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=uc.subVectors(n,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(uc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||x0.getNormalMatrix(t),i=this.coplanarPoint(uc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Mi,v0=new yt(.5,.5),Nr=new I;class Jl{constructor(t=new ns,e=new ns,n=new ns,i=new ns,o=new ns,r=new ns){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){const i=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],u=o[5],d=o[6],f=o[7],g=o[8],x=o[9],p=o[10],m=o[11],v=o[12],M=o[13],_=o[14],y=o[15];if(i[0].setComponents(c-r,f-h,m-g,y-v).normalize(),i[1].setComponents(c+r,f+h,m+g,y+v).normalize(),i[2].setComponents(c+a,f+u,m+x,y+M).normalize(),i[3].setComponents(c-a,f-u,m-x,y-M).normalize(),n)i[4].setComponents(l,d,p,_).normalize(),i[5].setComponents(c-l,f-d,m-p,y-_).normalize();else if(i[4].setComponents(c-l,f-d,m-p,y-_).normalize(),e===xi)i[5].setComponents(c+l,f+d,m+p,y+_).normalize();else if(e===ga)i[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);const e=v0.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Nr.x=i.normal.x>0?t.max.x:t.min.x,Nr.y=i.normal.y>0?t.max.y:t.min.y,Nr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sd extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xa=new I,va=new I,eu=new re,bo=new Ca,Dr=new Mi,fc=new I,nu=new I;class Ql extends Ve{constructor(t=new Ee,e=new sd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)xa.fromBufferAttribute(e,i-1),va.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xa.distanceTo(va);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(i),Dr.radius+=o,t.ray.intersectsSphere(Dr)===!1)return;eu.copy(i).invert(),bo.copy(t.ray).applyMatrix4(eu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=h.getX(x),v=h.getX(x+1),M=Ur(this,t,bo,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(f),m=Ur(this,t,bo,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=Ur(this,t,bo,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Ur(this,t,bo,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ur(s,t,e,n,i,o,r){const a=s.geometry.attributes.position;if(xa.fromBufferAttribute(a,i),va.fromBufferAttribute(a,o),e.distanceSqToSegment(xa,va,fc,nu)>n)return;fc.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(fc);if(!(c<t.near||c>t.far))return{distance:c,point:nu.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const iu=new I,su=new I;class _0 extends Ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)iu.fromBufferAttribute(e,i),su.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+iu.distanceTo(su);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class y0 extends Ql{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class th extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ou=new re,Tl=new Ca,zr=new Mi,Fr=new I;class _a extends Ve{constructor(t=new Ee,e=new th){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(i),zr.radius+=o,t.ray.intersectsSphere(zr)===!1)return;ou.copy(i).invert(),Tl.copy(t.ray).applyMatrix4(ou);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const p=c.getX(g);Fr.fromBufferAttribute(u,p),ru(Fr,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,x=f;g<x;g++)Fr.fromBufferAttribute(u,g),ru(Fr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ru(s,t,e,n,i,o,r){const a=Tl.distanceSqToPoint(s);if(a<e){const l=new I;Tl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class bi extends an{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class od extends an{constructor(t,e,n=ls,i,o,r,a=wn,l=wn,c,h=Vo,u=1){if(h!==Vo&&h!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class rd extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ks extends Ee{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new I,h=new yt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Le extends Ee{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function v(){const _=new I,y=new I;let b=0;const S=(e-t)/n;for(let A=0;A<=o;A++){const T=[],w=A/o,E=w*(e-t)+t;for(let P=0;P<=i;P++){const z=P/i,L=z*l+a,H=Math.sin(L),N=Math.cos(L);y.x=E*H,y.y=-w*n+p,y.z=E*N,u.push(y.x,y.y,y.z),_.set(H,S,N).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-w),T.push(g++)}x.push(T)}for(let A=0;A<i;A++)for(let T=0;T<o;T++){const w=x[T][A],E=x[T+1][A],P=x[T+1][A+1],z=x[T][A+1];(t>0||T!==0)&&(h.push(w,E,z),b+=3),(e>0||T!==o-1)&&(h.push(E,P,z),b+=3)}c.addGroup(m,b,0),m+=b}function M(_){const y=g,b=new yt,S=new I;let A=0;const T=_===!0?t:e,w=_===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;const E=g;for(let P=0;P<=i;P++){const L=P/i*l+a,H=Math.cos(L),N=Math.sin(L);S.x=T*N,S.y=p*w,S.z=T*H,u.push(S.x,S.y,S.z),d.push(0,w,0),b.x=H*.5+.5,b.y=N*.5*w+.5,f.push(b.x,b.y),g++}for(let P=0;P<i;P++){const z=y+P,L=E+P;_===!0?h.push(L,L+1,z):h.push(L+1,L,z),A+=3}c.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ya extends Le{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ya(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class eh extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(o.slice(),3)),this.setAttribute("uv",new ne(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new I,_=new I,y=new I;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],_),f(e[b+2],y),l(M,_,y,v)}function l(v,M,_,y){const b=y+1,S=[];for(let A=0;A<=b;A++){S[A]=[];const T=v.clone().lerp(_,A/b),w=M.clone().lerp(_,A/b),E=b-A;for(let P=0;P<=E;P++)P===0&&A===b?S[A][P]=T:S[A][P]=T.clone().lerp(w,P/E)}for(let A=0;A<b;A++)for(let T=0;T<2*(b-A)-1;T++){const w=Math.floor(T/2);T%2===0?(d(S[A][w+1]),d(S[A+1][w]),d(S[A][w])):(d(S[A][w+1]),d(S[A+1][w+1]),d(S[A+1][w]))}}function c(v){const M=new I;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(v),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const v=new I;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const _=p(v)/2/Math.PI+.5,y=m(v)/Math.PI+.5;r.push(_,1-y)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const M=r[v+0],_=r[v+2],y=r[v+4],b=Math.max(M,_,y),S=Math.min(M,_,y);b>.9&&S<.1&&(M<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),y<.2&&(r[v+4]+=1))}}function d(v){o.push(v.x,v.y,v.z)}function f(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new I,M=new I,_=new I,y=new I,b=new yt,S=new yt,A=new yt;for(let T=0,w=0;T<o.length;T+=9,w+=6){v.set(o[T+0],o[T+1],o[T+2]),M.set(o[T+3],o[T+4],o[T+5]),_.set(o[T+6],o[T+7],o[T+8]),b.set(r[w+0],r[w+1]),S.set(r[w+2],r[w+3]),A.set(r[w+4],r[w+5]),y.copy(v).add(M).add(_).divideScalar(3);const E=p(y);x(b,w+0,v,E),x(S,w+2,M,E),x(A,w+4,_,E)}}function x(v,M,_,y){y<0&&v.x===1&&(r[M]=v.x-1),_.x===0&&_.z===0&&(r[M]=y/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eh(t.vertices,t.indices,t.radius,t.details)}}class Si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new yt:new I);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],o=[],r=[],a=new I,l=new re;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new I)}o[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_e(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(_e(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nh extends Si{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class M0 extends nh{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ih(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const Or=new I,dc=new ih,pc=new ih,mc=new ih;class ad extends Si{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(Or.subVectors(i[0],i[1]).add(i[0]),c=Or);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(Or.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),pc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),mc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function au(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function b0(s,t){const e=1-s;return e*e*t}function S0(s,t){return 2*(1-s)*s*t}function w0(s,t){return s*s*t}function Uo(s,t,e,n){return b0(s,t)+S0(s,e)+w0(s,n)}function T0(s,t){const e=1-s;return e*e*e*t}function E0(s,t){const e=1-s;return 3*e*e*s*t}function A0(s,t){return 3*(1-s)*s*s*t}function R0(s,t){return s*s*s*t}function zo(s,t,e,n,i){return T0(s,t)+E0(s,e)+A0(s,n)+R0(s,i)}class cd extends Si{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zo(t,i.x,o.x,r.x,a.x),zo(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class C0 extends Si{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zo(t,i.x,o.x,r.x,a.x),zo(t,i.y,o.y,r.y,a.y),zo(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ld extends Si{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class P0 extends Si{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends Si{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Uo(t,i.x,o.x,r.x),Uo(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends Si{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Uo(t,i.x,o.x,r.x),Uo(t,i.y,o.y,r.y),Uo(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(au(a,l.x,c.x,h.x,u.x),au(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new yt().fromArray(i))}return this}}var Ma=Object.freeze({__proto__:null,ArcCurve:M0,CatmullRomCurve3:ad,CubicBezierCurve:cd,CubicBezierCurve3:C0,EllipseCurve:nh,LineCurve:ld,LineCurve3:P0,QuadraticBezierCurve:hd,QuadraticBezierCurve3:ud,SplineCurve:fd});class I0 extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ma[i.type]().fromJSON(i))}return this}}class ba extends I0{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ld(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new hd(this.currentPoint.clone(),new yt(t,e),new yt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new cd(this.currentPoint.clone(),new yt(t,e),new yt(n,i),new yt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new nh(t,e,n,i,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fs extends ba{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ba().fromJSON(i))}return this}}function L0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=dd(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(n&&(o=F0(s,t,o,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],g=s[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Zo(o,r,e,a,l,c,0),r}function dd(s,t,e,n,i){let o;if(i===j0(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=cu(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=cu(r/n|0,s[r],s[r+1],o);return o&&$s(o,o.next)&&(Qo(o),o=o.next),o}function hs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&($s(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(s,t,e,n,i,o,r){if(!s)return;!r&&o&&V0(s,n,i,o);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(o?D0(s,n,i,o):N0(s)){t.push(l.i,s.i,c.i),Qo(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=U0(hs(s),t),Zo(s,t,e,n,i,o,2)):r===2&&z0(s,t,e,n,i,o):Zo(hs(s),t,e,n,i,o,1);break}}}function N0(s){const t=s.prev,e=s,n=s.next;if(Ye(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,o,r),u=Math.min(a,l,c),d=Math.max(i,o,r),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Po(i,a,o,l,r,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function D0(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Ye(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,h=i.y,u=o.y,d=r.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),p=Math.max(h,u,d),m=El(f,g,t,e,n),v=El(x,p,t,e,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Po(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==r&&Po(a,h,l,u,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Po(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==r&&Po(a,h,l,u,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function U0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!$s(n,i)&&md(n,e,e.next,i)&&Jo(n,i)&&Jo(i,n)&&(t.push(n.i,e.i,i.i),Qo(e),Qo(e.next),e=s=i),e=e.next}while(e!==s);return hs(e)}function z0(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&X0(r,a)){let l=gd(r,a);r=hs(r,r.next),l=hs(l,l.next),Zo(r,t,e,n,i,o,0),Zo(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function F0(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=dd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(W0(c))}i.sort(O0);for(let o=0;o<i.length;o++)e=k0(i[o],e);return e}function O0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function k0(s,t){const e=B0(s,t);if(!e)return t;const n=gd(e,s);return hs(n,n.next),hs(e,e.next)}function B0(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if($s(s,e))return e;do{if($s(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pd(i<c?n:o,i,l,c,i<c?o:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Jo(e,s)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&H0(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function H0(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function V0(s,t,e,n){let i=s;do i.z===0&&(i.z=El(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,G0(i)}function G0(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function El(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function W0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function pd(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function Po(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&pd(s,t,e,n,i,o,r,a)}function X0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!q0(s,t)&&(Jo(s,t)&&Jo(t,s)&&Y0(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||$s(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function $s(s,t){return s.x===t.x&&s.y===t.y}function md(s,t,e,n){const i=Br(Ye(s,t,e)),o=Br(Ye(s,t,n)),r=Br(Ye(e,n,s)),a=Br(Ye(e,n,t));return!!(i!==o&&r!==a||i===0&&kr(s,e,t)||o===0&&kr(s,n,t)||r===0&&kr(e,s,n)||a===0&&kr(e,t,n))}function kr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Br(s){return s>0?1:s<0?-1:0}function q0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Jo(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function Y0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function gd(s,t){const e=Al(s.i,s.x,s.y),n=Al(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function cu(s,t,e,n){const i=Al(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Al(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j0(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class K0{static triangulate(t,e,n=2){return L0(t,e,n)}}class Ni{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Ni.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];lu(t),hu(n,t);let r=t.length;e.forEach(lu);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,hu(n,e[l]);const a=K0.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function lu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function hu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Pa extends Ee{constructor(t=new fs([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:$0;let M,_=!1,y,b,S,A;m&&(M=m.getSpacedPoints(h),_=!0,d=!1,y=m.computeFrenetFrames(h,!1),b=new I,S=new I,A=new I),d||(p=0,f=0,g=0,x=0);const T=a.extractPoints(c);let w=T.shape;const E=T.holes;if(!Ni.isClockWise(w)){w=w.reverse();for(let dt=0,mt=E.length;dt<mt;dt++){const ft=E[dt];Ni.isClockWise(ft)&&(E[dt]=ft.reverse())}}function z(dt){const ft=10000000000000001e-36;let R=dt[0];for(let F=1;F<=dt.length;F++){const B=F%dt.length,X=dt[B],et=X.x-R.x,rt=X.y-R.y,D=et*et+rt*rt,C=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(R.x),Math.abs(R.y)),$=ft*C*C;if(D<=$){dt.splice(B,1),F--;continue}R=X}}z(w),E.forEach(z);const L=E.length,H=w;for(let dt=0;dt<L;dt++){const mt=E[dt];w=w.concat(mt)}function N(dt,mt,ft){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(mt,ft)}const O=w.length;function k(dt,mt,ft){let R,F,B;const X=dt.x-mt.x,et=dt.y-mt.y,rt=ft.x-dt.x,D=ft.y-dt.y,C=X*X+et*et,$=X*D-et*rt;if(Math.abs($)>Number.EPSILON){const st=Math.sqrt(C),xt=Math.sqrt(rt*rt+D*D),lt=mt.x-et/st,jt=mt.y+X/st,vt=ft.x-D/xt,Kt=ft.y+rt/xt,Zt=((vt-lt)*D-(Kt-jt)*rt)/(X*D-et*rt);R=lt+X*Zt-dt.x,F=jt+et*Zt-dt.y;const Ct=R*R+F*F;if(Ct<=2)return new yt(R,F);B=Math.sqrt(Ct/2)}else{let st=!1;X>Number.EPSILON?rt>Number.EPSILON&&(st=!0):X<-Number.EPSILON?rt<-Number.EPSILON&&(st=!0):Math.sign(et)===Math.sign(D)&&(st=!0),st?(R=-et,F=X,B=Math.sqrt(C)):(R=X,F=et,B=Math.sqrt(C/2))}return new yt(R/B,F/B)}const V=[];for(let dt=0,mt=H.length,ft=mt-1,R=dt+1;dt<mt;dt++,ft++,R++)ft===mt&&(ft=0),R===mt&&(R=0),V[dt]=k(H[dt],H[ft],H[R]);const j=[];let Z,ut=V.concat();for(let dt=0,mt=L;dt<mt;dt++){const ft=E[dt];Z=[];for(let R=0,F=ft.length,B=F-1,X=R+1;R<F;R++,B++,X++)B===F&&(B=0),X===F&&(X=0),Z[R]=k(ft[R],ft[B],ft[X]);j.push(Z),ut=ut.concat(Z)}let tt;if(p===0)tt=Ni.triangulateShape(H,E);else{const dt=[],mt=[];for(let ft=0;ft<p;ft++){const R=ft/p,F=f*Math.cos(R*Math.PI/2),B=g*Math.sin(R*Math.PI/2)+x;for(let X=0,et=H.length;X<et;X++){const rt=N(H[X],V[X],B);It(rt.x,rt.y,-F),R===0&&dt.push(rt)}for(let X=0,et=L;X<et;X++){const rt=E[X];Z=j[X];const D=[];for(let C=0,$=rt.length;C<$;C++){const st=N(rt[C],Z[C],B);It(st.x,st.y,-F),R===0&&D.push(st)}R===0&&mt.push(D)}}tt=Ni.triangulateShape(dt,mt)}const wt=tt.length,Ut=g+x;for(let dt=0;dt<O;dt++){const mt=d?N(w[dt],ut[dt],Ut):w[dt];_?(S.copy(y.normals[0]).multiplyScalar(mt.x),b.copy(y.binormals[0]).multiplyScalar(mt.y),A.copy(M[0]).add(S).add(b),It(A.x,A.y,A.z)):It(mt.x,mt.y,0)}for(let dt=1;dt<=h;dt++)for(let mt=0;mt<O;mt++){const ft=d?N(w[mt],ut[mt],Ut):w[mt];_?(S.copy(y.normals[dt]).multiplyScalar(ft.x),b.copy(y.binormals[dt]).multiplyScalar(ft.y),A.copy(M[dt]).add(S).add(b),It(A.x,A.y,A.z)):It(ft.x,ft.y,u/h*dt)}for(let dt=p-1;dt>=0;dt--){const mt=dt/p,ft=f*Math.cos(mt*Math.PI/2),R=g*Math.sin(mt*Math.PI/2)+x;for(let F=0,B=H.length;F<B;F++){const X=N(H[F],V[F],R);It(X.x,X.y,u+ft)}for(let F=0,B=E.length;F<B;F++){const X=E[F];Z=j[F];for(let et=0,rt=X.length;et<rt;et++){const D=N(X[et],Z[et],R);_?It(D.x,D.y+M[h-1].y,M[h-1].x+ft):It(D.x,D.y,u+ft)}}}Q(),ot();function Q(){const dt=i.length/3;if(d){let mt=0,ft=O*mt;for(let R=0;R<wt;R++){const F=tt[R];Dt(F[2]+ft,F[1]+ft,F[0]+ft)}mt=h+p*2,ft=O*mt;for(let R=0;R<wt;R++){const F=tt[R];Dt(F[0]+ft,F[1]+ft,F[2]+ft)}}else{for(let mt=0;mt<wt;mt++){const ft=tt[mt];Dt(ft[2],ft[1],ft[0])}for(let mt=0;mt<wt;mt++){const ft=tt[mt];Dt(ft[0]+O*h,ft[1]+O*h,ft[2]+O*h)}}n.addGroup(dt,i.length/3-dt,0)}function ot(){const dt=i.length/3;let mt=0;St(H,mt),mt+=H.length;for(let ft=0,R=E.length;ft<R;ft++){const F=E[ft];St(F,mt),mt+=F.length}n.addGroup(dt,i.length/3-dt,1)}function St(dt,mt){let ft=dt.length;for(;--ft>=0;){const R=ft;let F=ft-1;F<0&&(F=dt.length-1);for(let B=0,X=h+p*2;B<X;B++){const et=O*B,rt=O*(B+1),D=mt+R+et,C=mt+F+et,$=mt+F+rt,st=mt+R+rt;ce(D,C,$,st)}}}function It(dt,mt,ft){l.push(dt),l.push(mt),l.push(ft)}function Dt(dt,mt,ft){ge(dt),ge(mt),ge(ft);const R=i.length/3,F=v.generateTopUV(n,i,R-3,R-2,R-1);G(F[0]),G(F[1]),G(F[2])}function ce(dt,mt,ft,R){ge(dt),ge(mt),ge(R),ge(mt),ge(ft),ge(R);const F=i.length/3,B=v.generateSideWallUV(n,i,F-6,F-3,F-2,F-1);G(B[0]),G(B[1]),G(B[3]),G(B[1]),G(B[2]),G(B[3])}function ge(dt){i.push(l[dt*3+0]),i.push(l[dt*3+1]),i.push(l[dt*3+2])}function G(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Z0(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ma[i.type]().fromJSON(i)),new Pa(n,t.options)}}const $0={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new yt(o,r),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new yt(r,1-l),new yt(c,1-u),new yt(d,1-g),new yt(x,1-m)]:[new yt(a,1-l),new yt(h,1-u),new yt(f,1-g),new yt(p,1-m)]}};function Z0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sr extends eh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sr(t.radius,t.detail)}}class Ia extends Ee{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=_e(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new I,d=new yt,f=new I,g=new I,x=new I;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*i,_=Math.sin(M),y=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*y,r.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);const S=l[3*b+0]*_,A=l[3*b+1],T=l[3*b+0]*y;c.push(S,A,T)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,y=_,b=_+t.length,S=_+t.length+1,A=_+1;o.push(y,b,A),o.push(S,A,b)}this.setIndex(o),this.setAttribute("position",new ne(r,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.points,t.segments,t.phiStart,t.phiLength)}}class mn extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let M=0;M<c;M++){const _=M*u-o;g.push(_,-v,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const M=v+c*m,_=v+c*(m+1),y=v+1+c*(m+1),b=v+1+c*m;f.push(M,_,b),f.push(_,y,b)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class tr extends Ee{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new I,g=new yt;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){const p=x*(n+1);for(let m=0;m<n;m++){const v=m+p,M=v,_=v+n+1,y=v+n+2,b=v+1;a.push(M,_,b),a.push(_,y,b)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class or extends Ee{constructor(t=new fs([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(i,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(r,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ni.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];Ni.isClockWise(v)===!0&&(g[p]=v.reverse())}const x=Ni.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){const v=f[p];i.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){const v=x[p],M=v[0]+u,_=v[1]+u,y=v[2]+u;n.push(M,_,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return J0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,o=t.shapes.length;i<o;i++){const r=e[t.shapes[i]];n.push(r)}return new or(n,t.curveSegments)}}function J0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class je extends Ee{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const v=[],M=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const b=y/e;u.x=-t*Math.cos(i+b*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(i+b*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(b+_,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],_=h[m][v],y=h[m+1][v],b=h[m+1][v+1];(m!==0||r>0)&&f.push(M,_,b),(m!==n-1||l<Math.PI)&&f.push(_,y,b)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hi extends Ee{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,v=(i+1)*f+g;r.push(x,p,v),r.push(p,m,v)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sh extends Ee{constructor(t=new ud(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new I,l=new I,c=new yt;let h=new I;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function x(){for(let M=0;M<e;M++)p(M);p(o===!1?e:0),v(),m()}function p(M){h=t.getPointAt(M/e,h);const _=r.normals[M],y=r.binormals[M];for(let b=0;b<=i;b++){const S=b/i*Math.PI*2,A=Math.sin(S),T=-Math.cos(S);l.x=T*_.x+A*y.x,l.y=T*_.y+A*y.y,l.z=T*_.z+A*y.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){const y=(i+1)*(M-1)+(_-1),b=(i+1)*M+(_-1),S=(i+1)*M+_,A=(i+1)*(M-1)+_;g.push(y,b,A),g.push(b,S,A)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sh(new Ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Q0 extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Re extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wf,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nn extends Re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class xd extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tm extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Hr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function em(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function nm(s){function t(i,o){return s[i]-s[o]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function uu(s,t,e){const n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let l=0;l!==t;++l)i[r++]=s[a+l]}return i}function vd(s,t,e,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push(...r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=s[i++];while(o!==void 0)}class rr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i;for(let r=0;r!==i;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class im extends rr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let o=t-2,r=t+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:o=t,a=2*e-n;break;case wh:o=i.length-2,a=e+i[o]-i[o+1];break;default:o=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:r=t,l=2*n-e;break;case wh:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let y=0;y!==a;++y)o[y]=m*r[h+y]+v*r[c+y]+M*r[l+y]+_*r[u+y];return o}}class sm extends rr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}}class om extends rr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class di{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new om(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new im(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let o=0,r=i-1;for(;o!==i&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&em(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ba,o=t.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Xo;class ro extends di{constructor(t,e,n){super(t,e,n)}}ro.prototype.ValueTypeName="bool";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=Wo;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;class _d extends di{constructor(t,e,n,i){super(t,e,n,i)}}_d.prototype.ValueTypeName="color";class Zs extends di{constructor(t,e,n,i){super(t,e,n,i)}}Zs.prototype.ValueTypeName="number";class rm extends rr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ce.slerpFlat(o,0,r,c-a,r,c,l);return o}}class Js extends di{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new rm(this.times,this.values,this.getValueSize(),t)}}Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;class ao extends di{constructor(t,e,n){super(t,e,n)}}ao.prototype.ValueTypeName="string";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=Wo;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends di{constructor(t,e,n,i){super(t,e,n,i)}}Qs.prototype.ValueTypeName="vector";class am{constructor(t="",e=-1,n=[],i=dp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(lm(n[r]).scale(i));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o.userData=JSON.parse(t.userData||"{}"),o}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let o=0,r=n.length;o!==r;++o)e.push(di.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const o=e.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=nm(l);l=uu(l,1,h),c=uu(c,1,h),!i&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new Zs(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(o);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return r}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,x){if(f.length!==0){const p=[],m=[];vd(f,p,m,g),p.length!==0&&x.push(new u(d,p,m))}},i=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const p=[],m=[];for(let v=0;v!==d[g].morphTargets.length;++v){const M=d[g];p.push(M.time),m.push(M.morphTarget===x?1:0)}i.push(new Zs(".morphTargetInfluence["+x+"]",p,m))}l=f.length*r}else{const f=".bones["+e[u].name+"]";n(Qs,f+".position",d,"pos",i),n(Js,f+".quaternion",d,"rot",i),n(Qs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(o,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function cm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zs;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return _d;case"quaternion":return Js;case"bool":case"boolean":return ro;case"string":return ao}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function lm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=cm(s.type);if(s.times===void 0){const e=[],n=[];vd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Di={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class hm{constructor(t,e,n){const i=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const um=new hm;class co{constructor(t){this.manager=t!==void 0?t:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}co.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ci={};class fm extends Error{constructor(t,e){super(t),this.response=e}}class yd extends co{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=Di.get(`file:${t}`);if(o!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(o),this.manager.itemEnd(t)},0),o;if(Ci[t]!==void 0){Ci[t].push({onLoad:e,onProgress:n,onError:i});return}Ci[t]=[],Ci[t].push({onLoad:e,onProgress:n,onError:i});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ci[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const p=new ReadableStream({start(m){v();function v(){u.read().then(({done:M,value:_})=>{if(M)m.close();else{x+=_.byteLength;const y=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let b=0,S=h.length;b<S;b++){const A=h[b];A.onProgress&&A.onProgress(y)}m.enqueue(_),v()}},M=>{m.error(M)})}}});return new Response(p)}else throw new fm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Di.add(`file:${t}`,c);const h=Ci[t];delete Ci[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Ci[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ci[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ls=new WeakMap;class dm extends co{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Di.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let u=Ls.get(r);u===void 0&&(u=[],Ls.set(r,u)),u.push({onLoad:e,onError:i})}return r}const a=qo("img");function l(){h(),e&&e(this);const u=Ls.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ls.delete(this),o.manager.itemEnd(t)}function c(u){h(),i&&i(u),Di.remove(`image:${t}`);const d=Ls.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Ls.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Di.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class Md extends co{constructor(t){super(t)}load(t,e,n,i){const o=new an,r=new dm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class La extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pm extends La{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const gc=new re,fu=new I,du=new I;class oh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(fu),du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(du),e.updateMatrixWorld(),gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class mm extends oh{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ys*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class gm extends La{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new mm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const pu=new re,So=new I,xc=new I;class xm extends oh{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),So.setFromMatrixPosition(t.matrixWorld),n.position.copy(So),xc.copy(n.position),xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xc),n.updateMatrixWorld(),i.makeTranslation(-So.x,-So.y,-So.z),pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,n.coordinateSystem,n.reversedDepth)}}class cs extends La{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Na extends Qf{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vm extends oh{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rl extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new vm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fo{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class _m extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const vc=new WeakMap;class ym extends co{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Di.get(`image-bitmap:${t}`);if(r!==void 0){if(o.manager.itemStart(t),r.then){r.then(c=>{if(vc.has(r)===!0)i&&i(vc.get(r)),o.manager.itemError(t),o.manager.itemEnd(t);else return e&&e(c),o.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(`image-bitmap:${t}`,c),e&&e(c),o.manager.itemEnd(t),c}).catch(function(c){i&&i(c),vc.set(l,c),Di.remove(`image-bitmap:${t}`),o.manager.itemError(t),o.manager.itemEnd(t)});Di.add(`image-bitmap:${t}`,l),o.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Mm extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class bm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const rh="\\[\\]\\.:\\/",Sm=new RegExp("["+rh+"]","g"),ah="[^"+rh+"]",wm="[^"+rh.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",ah),Em=/(WCOD+)?/.source.replace("WCOD",wm),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Cm=new RegExp("^"+Tm+Em+Am+Rm+"$"),Pm=["material","materials","bones","map"];class Im{constructor(t,e,n){const i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ze{constructor(t,e,n){this.path=e,this.parsedPath=n||ze.parseTrackName(e),this.node=ze.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ze.Composite(t,e,n):new ze(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){const e=Cm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const o=n.nodeName.substring(i+1);Pm.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let o=e.propertyIndex;if(t||(t=ze.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const r=t[i];if(r===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ze.Composite=Im;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function mu(s,t,e,n){const i=Lm(n);switch(e){case kf:return s*t;case Ra:return s*t/i.components*i.byteLength;case Xl:return s*t/i.components*i.byteLength;case Hf:return s*t*2/i.components*i.byteLength;case ql:return s*t*2/i.components*i.byteLength;case Bf:return s*t*3/i.components*i.byteLength;case Pn:return s*t*4/i.components*i.byteLength;case Yl:return s*t*4/i.components*i.byteLength;case oa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case aa:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $c:case Jc:return Math.max(s,16)*Math.max(t,8)/4;case Kc:case Zc:return Math.max(s,8)*Math.max(t,8)/2;case Qc:case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gl:case xl:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case _l:case yl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ml:case bl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(s){switch(s){case _i:case Uf:return{byteLength:1,components:1};case Bo:case zf:case vi:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case ls:case Vl:case Jn:return{byteLength:4,components:1};case Ff:case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function bd(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Nm(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ig=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,og=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ng=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$x=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Jx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,e1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,s1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,c1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,u1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:Dm,alphahash_pars_fragment:Um,alphamap_fragment:zm,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:km,aomap_fragment:Bm,aomap_pars_fragment:Hm,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:Qm,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:og,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:cg,emissivemap_pars_fragment:lg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:vg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:bg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Ng,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:kg,map_fragment:Bg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:$g,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:Qg,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:ox,iridescence_pars_fragment:rx,opaque_fragment:ax,packing:cx,premultiplied_alpha_fragment:lx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ex,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Ix,worldpos_vertex:Lx,background_vert:Nx,background_frag:Dx,backgroundCube_vert:Ux,backgroundCube_frag:zx,cube_vert:Fx,cube_frag:Ox,depth_vert:kx,depth_frag:Bx,distanceRGBA_vert:Hx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:jx,meshlambert_vert:Kx,meshlambert_frag:$x,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:Qx,meshnormal_frag:t1,meshphong_vert:e1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:o1,meshtoon_frag:r1,points_vert:a1,points_frag:c1,shadow_vert:l1,shadow_frag:h1,sprite_vert:u1,sprite_frag:f1},Ht={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},mi={basic:{uniforms:An([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:An([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Tt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:An([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:An([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:An([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Tt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:An([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:An([Ht.points,Ht.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:An([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:An([Ht.common,Ht.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:An([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:An([Ht.sprite,Ht.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:An([Ht.common,Ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:An([Ht.lights,Ht.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};mi.physical={uniforms:An([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Vr={r:0,b:0,g:0},Ji=new cn,d1=new re;function p1(s,t,e,n,i,o,r){const a=new Tt(0);let l=o===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const y=g(M);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(M,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===Aa)?(h===void 0&&(h=new Bt(new zn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:js(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ji.copy(_.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(Ji)),h.material.toneMapped=Te.getTransfer(y.colorSpace)!==De,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Bt(new mn(2,2),new Ne({name:"BackgroundMaterial",uniforms:js(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Te.getTransfer(y.colorSpace)!==De,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(Vr,Jf(s)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,_,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:p,dispose:v}}function m1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(w,E,P,z,L){let H=!1;const N=u(z,P,E);o!==N&&(o=N,c(o.object)),H=f(w,z,P,L),H&&g(w,z,P,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(w,E,P,z),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,E,P){const z=P.wireframe===!0;let L=n[w.id];L===void 0&&(L={},n[w.id]=L);let H=L[E.id];H===void 0&&(H={},L[E.id]=H);let N=H[z];return N===void 0&&(N=d(l()),H[z]=N),N}function d(w){const E=[],P=[],z=[];for(let L=0;L<e;L++)E[L]=0,P[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:z,object:w,attributes:{},index:null}}function f(w,E,P,z){const L=o.attributes,H=E.attributes;let N=0;const O=P.getAttributes();for(const k in O)if(O[k].location>=0){const j=L[k];let Z=H[k];if(Z===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),j===void 0||j.attribute!==Z||Z&&j.data!==Z.data)return!0;N++}return o.attributesNum!==N||o.index!==z}function g(w,E,P,z){const L={},H=E.attributes;let N=0;const O=P.getAttributes();for(const k in O)if(O[k].location>=0){let j=H[k];j===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const Z={};Z.attribute=j,j&&j.data&&(Z.data=j.data),L[k]=Z,N++}o.attributes=L,o.attributesNum=N,o.index=z}function x(){const w=o.newAttributes;for(let E=0,P=w.length;E<P;E++)w[E]=0}function p(w){m(w,0)}function m(w,E){const P=o.newAttributes,z=o.enabledAttributes,L=o.attributeDivisors;P[w]=1,z[w]===0&&(s.enableVertexAttribArray(w),z[w]=1),L[w]!==E&&(s.vertexAttribDivisor(w,E),L[w]=E)}function v(){const w=o.newAttributes,E=o.enabledAttributes;for(let P=0,z=E.length;P<z;P++)E[P]!==w[P]&&(s.disableVertexAttribArray(P),E[P]=0)}function M(w,E,P,z,L,H,N){N===!0?s.vertexAttribIPointer(w,E,P,L,H):s.vertexAttribPointer(w,E,P,z,L,H)}function _(w,E,P,z){x();const L=z.attributes,H=P.getAttributes(),N=E.defaultAttributeValues;for(const O in H){const k=H[O];if(k.location>=0){let V=L[O];if(V===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){const j=V.normalized,Z=V.itemSize,ut=t.get(V);if(ut===void 0)continue;const tt=ut.buffer,wt=ut.type,Ut=ut.bytesPerElement,Q=wt===s.INT||wt===s.UNSIGNED_INT||V.gpuType===Vl;if(V.isInterleavedBufferAttribute){const ot=V.data,St=ot.stride,It=V.offset;if(ot.isInstancedInterleavedBuffer){for(let Dt=0;Dt<k.locationSize;Dt++)m(k.location+Dt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Dt=0;Dt<k.locationSize;Dt++)p(k.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Dt=0;Dt<k.locationSize;Dt++)M(k.location+Dt,Z/k.locationSize,wt,j,St*Ut,(It+Z/k.locationSize*Dt)*Ut,Q)}else{if(V.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot,V.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let ot=0;ot<k.locationSize;ot++)M(k.location+ot,Z/k.locationSize,wt,j,Z*Ut,Z/k.locationSize*ot*Ut,Q)}}else if(N!==void 0){const j=N[O];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(k.location,j);break;case 3:s.vertexAttrib3fv(k.location,j);break;case 4:s.vertexAttrib4fv(k.location,j);break;default:s.vertexAttrib1fv(k.location,j)}}}}v()}function y(){A();for(const w in n){const E=n[w];for(const P in E){const z=E[P];for(const L in z)h(z[L].object),delete z[L];delete E[P]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const E=n[w.id];for(const P in E){const z=E[P];for(const L in z)h(z[L].object),delete z[L];delete E[P]}delete n[w.id]}function S(w){for(const E in n){const P=n[E];if(P[w.id]===void 0)continue;const z=P[w.id];for(const L in z)h(z[L].object),delete z[L];delete P[w.id]}}function A(){T(),r=!0,o!==i&&(o=i,c(o.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function g1(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function x1(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){return!(S!==Pn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const A=S===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==_i&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Jn&&!A)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:y,maxSamples:b}}function v1(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new ns,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||o&&!p)o?h(null):c();else{const v=o?0:n,M=v*4;let _=m.clippingState||null;l.value=_,_=h(g,d,M,f);for(let y=0;y!==M;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)r.copy(u[M]).applyMatrix4(v,a),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function _1(s){let t=new WeakMap;function e(r,a){return a===Yc?r.mapping=Xs:a===jc&&(r.mapping=qs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Yc||a===jc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new l0(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Os=4,gu=[.125,.215,.35,.446,.526,.582],rs=20,_c=new Na,xu=new Tt;let yc=null,Mc=0,bc=0,Sc=!1;const is=(1+Math.sqrt(5))/2,Ns=1/is,vu=[new I(-is,Ns,0),new I(is,Ns,0),new I(-Ns,0,is),new I(Ns,0,is),new I(0,is,-Ns),new I(0,is,Ns),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],y1=new I;class _u{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=y1}=o;yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,Mc,bc),this._renderer.xr.enabled=Sc,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:vi,format:Pn,colorSpace:Ln,depthBuffer:!1},i=yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(o)),this._blurMaterial=b1(o,t,e)}return i}_compileMaterial(t){const e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,n,i,o){const l=new Rn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(xu),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new tn({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),p=new Bt(new zn,x);let m=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(xu),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[M],o.y,o.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[M],o.z)):(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[M]));const y=this._cubeSize;Gr(i,_*y,M>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Xs||t.mapping===qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new Bt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,_c)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=vu[(i-o-1)%vu.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Bt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*rs-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):rs;p>rs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);const m=[];let v=0;for(let S=0;S<rs;++S){const A=S/x,T=Math.exp(-A*A/2);m.push(T),S===0?v+=T:S<p&&(v+=2*T)}for(let S=0;S<m.length;S++)m[S]=m[S]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[i],y=3*_*(i>M-Os?i-M+Os:0),b=4*(this._cubeSize-_);Gr(e,y,b,3*_,2*_),l.setRenderTarget(e),l.render(u,_c)}}function M1(s){const t=[],e=[],n=[];let i=s;const o=s-Os+1+gu.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-Os?l=gu[r-s+Os-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let b=0;b<f;b++){const S=b%3*2/3-1,A=b>2?0:-1,T=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];v.set(T,x*g*b),M.set(d,p*g*b);const w=[b,b,b,b,b,b];_.set(w,m*g*b)}const y=new Ee;y.setAttribute("position",new Be(v,x)),y.setAttribute("uv",new Be(M,p)),y.setAttribute("faceIndex",new Be(_,m)),t.push(y),i>Os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yu(s,t,e){const n=new ti(s,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function b1(s,t,e){const n=new Float32Array(rs),i=new I(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Mu(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function bu(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function S1(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yc||l===jc,h=l===Xs||l===qs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new _u(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new _u(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function w1(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function T1(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){const y=v[M+0],b=v[M+1],S=v[M+2];d.push(y,b,b,S,S,y)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const y=M+0,b=M+1,S=M+2;d.push(y,b,b,S,S,y)}}else return;const p=new(qf(d)?Zf:$f)(d,1);p.version=x;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function E1(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(n,f,o,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A1(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function R1(s,t,e){const n=new WeakMap,i=new Ie;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*b*4*u),A=new Yf(S,y,b,u);A.type=Jn,A.needsUpdate=!0;const T=_*4;for(let E=0;E<u;E++){const P=m[E],z=v[E],L=M[E],H=y*b*4*E;for(let N=0;N<P.count;N++){const O=N*T;g===!0&&(i.fromBufferAttribute(P,N),S[H+O+0]=i.x,S[H+O+1]=i.y,S[H+O+2]=i.z,S[H+O+3]=0),x===!0&&(i.fromBufferAttribute(z,N),S[H+O+4]=i.x,S[H+O+5]=i.y,S[H+O+6]=i.z,S[H+O+7]=0),p===!0&&(i.fromBufferAttribute(L,N),S[H+O+8]=i.x,S[H+O+9]=i.y,S[H+O+10]=i.z,S[H+O+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new yt(y,b)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function C1(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const Sd=new an,Su=new od(1,1),wd=new Yf,Td=new Yp,Ed=new td,wu=[],Tu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function lo(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=wu[i];if(o===void 0&&(o=new Float32Array(i),wu[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function ln(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Da(s,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function P1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function I1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function L1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function N1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function D1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Ru.set(n),s.uniformMatrix2fv(this.addr,!1,Ru),hn(e,n)}}function U1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Au.set(n),s.uniformMatrix3fv(this.addr,!1,Au),hn(e,n)}}function z1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Eu.set(n),s.uniformMatrix4fv(this.addr,!1,Eu),hn(e,n)}}function F1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function O1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function k1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function B1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function H1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function V1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function G1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function W1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function X1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Su.compareFunction=Xf,o=Su):o=Sd,e.setTexture2D(t||o,i)}function q1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Td,i)}function Y1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ed,i)}function j1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wd,i)}function K1(s){switch(s){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return N1;case 35674:return D1;case 35675:return U1;case 35676:return z1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return k1;case 35669:case 35673:return B1;case 5125:return H1;case 36294:return V1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return j1}}function $1(s,t){s.uniform1fv(this.addr,t)}function Z1(s,t){const e=lo(t,this.size,2);s.uniform2fv(this.addr,e)}function J1(s,t){const e=lo(t,this.size,3);s.uniform3fv(this.addr,e)}function Q1(s,t){const e=lo(t,this.size,4);s.uniform4fv(this.addr,e)}function tv(s,t){const e=lo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ev(s,t){const e=lo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nv(s,t){const e=lo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function iv(s,t){s.uniform1iv(this.addr,t)}function sv(s,t){s.uniform2iv(this.addr,t)}function ov(s,t){s.uniform3iv(this.addr,t)}function rv(s,t){s.uniform4iv(this.addr,t)}function av(s,t){s.uniform1uiv(this.addr,t)}function cv(s,t){s.uniform2uiv(this.addr,t)}function lv(s,t){s.uniform3uiv(this.addr,t)}function hv(s,t){s.uniform4uiv(this.addr,t)}function uv(s,t,e){const n=this.cache,i=t.length,o=Da(e,i);ln(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Sd,o[r])}function fv(s,t,e){const n=this.cache,i=t.length,o=Da(e,i);ln(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Td,o[r])}function dv(s,t,e){const n=this.cache,i=t.length,o=Da(e,i);ln(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Ed,o[r])}function pv(s,t,e){const n=this.cache,i=t.length,o=Da(e,i);ln(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||wd,o[r])}function mv(s){switch(s){case 5126:return $1;case 35664:return Z1;case 35665:return J1;case 35666:return Q1;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return ov;case 35669:case 35673:return rv;case 5125:return av;case 36294:return cv;case 36295:return lv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}class gv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K1(e.type)}}class xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}}class vv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const wc=/(\w+)(\])?(\[|\.)?/g;function Cu(s,t){s.seq.push(t),s.map[t.id]=t}function _v(s,t,e){const n=s.name,i=n.length;for(wc.lastIndex=0;;){const o=wc.exec(n),r=wc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Cu(e,c===void 0?new gv(a,s,t):new xv(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new vv(a),Cu(e,u)),e=u}}}class la{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);_v(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Pu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const yv=37297;let Mv=0;function bv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Iu=new ve;function Sv(s){Te._getMatrix(Iu,Te.workingColorSpace,s);const t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(s)){case ma:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Lu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+bv(s.getShaderSource(t),a)}else return o}function wv(s,t){const e=Sv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tv(s,t){let e;switch(t){case Af:e="Linear";break;case Rf:e="Reinhard";break;case Cf:e="Cineon";break;case Hl:e="ACESFilmic";break;case If:e="AgX";break;case Lf:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new I;function Ev(){Te.getLuminanceCoefficients(Wr);const s=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Rv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Io(s){return s!==""}function Nu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(s){return s.replace(Pv,Lv)}const Iv=new Map;function Lv(s,t){let e=xe[t];if(e===void 0){const n=Iv.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(s){return s.replace(Nv,Dv)}function Dv(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function zu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Uv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function zv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case qs:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===qs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ov(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ef:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function kv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bv(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Uv(e),c=zv(e),h=Fv(e),u=Ov(e),d=kv(e),f=Av(e),g=Rv(o),x=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(p=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?xe.tonemapping_pars_fragment:"",e.toneMapping!==qi?Tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),r=Cl(r),r=Nu(r,e),r=Du(r,e),a=Cl(a),a=Nu(a,e),a=Du(a,e),r=Uu(r),a=Uu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=v+p+r,_=v+m+a,y=Pu(i,i.VERTEX_SHADER,M),b=Pu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,y),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(E){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(x)||"",z=i.getShaderInfoLog(y)||"",L=i.getShaderInfoLog(b)||"",H=P.trim(),N=z.trim(),O=L.trim();let k=!0,V=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,y,b);else{const j=Lu(i,y,"vertex"),Z=Lu(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+j+`
`+Z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||O==="")&&(V=!1);V&&(E.diagnostics={runnable:k,programLog:H,vertexShader:{log:N,prefix:p},fragmentShader:{log:O,prefix:m}})}i.deleteShader(y),i.deleteShader(b),A=new la(i,x),T=Cv(i,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,yv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=b,this}let Hv=0;class Vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Gv(t),e.set(t,n)),n}}class Gv{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}}function Wv(s,t,e,n,i,o,r){const a=new jf,l=new Vv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,w,E,P,z){const L=P.fog,H=z.geometry,N=T.isMeshStandardMaterial?P.environment:null,O=(T.isMeshStandardMaterial?e:t).get(T.envMap||N),k=O&&O.mapping===Aa?O.image.height:null,V=g[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Z=j!==void 0?j.length:0;let ut=0;H.morphAttributes.position!==void 0&&(ut=1),H.morphAttributes.normal!==void 0&&(ut=2),H.morphAttributes.color!==void 0&&(ut=3);let tt,wt,Ut,Q;if(V){const W=mi[V];tt=W.vertexShader,wt=W.fragmentShader}else tt=T.vertexShader,wt=T.fragmentShader,l.update(T),Ut=l.getVertexShaderID(T),Q=l.getFragmentShaderID(T);const ot=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,Dt=z.isBatchedMesh===!0,ce=!!T.map,ge=!!T.matcap,G=!!O,dt=!!T.aoMap,mt=!!T.lightMap,ft=!!T.bumpMap,R=!!T.normalMap,F=!!T.displacementMap,B=!!T.emissiveMap,X=!!T.metalnessMap,et=!!T.roughnessMap,rt=T.anisotropy>0,D=T.clearcoat>0,C=T.dispersion>0,$=T.iridescence>0,st=T.sheen>0,xt=T.transmission>0,lt=rt&&!!T.anisotropyMap,jt=D&&!!T.clearcoatMap,vt=D&&!!T.clearcoatNormalMap,Kt=D&&!!T.clearcoatRoughnessMap,Zt=$&&!!T.iridescenceMap,Ct=$&&!!T.iridescenceThicknessMap,kt=st&&!!T.sheenColorMap,Qt=st&&!!T.sheenRoughnessMap,te=!!T.specularMap,Ft=!!T.specularColorMap,ee=!!T.specularIntensityMap,q=xt&&!!T.transmissionMap,Pt=xt&&!!T.thicknessMap,zt=!!T.gradientMap,qt=!!T.alphaMap,At=T.alphaTest>0,_t=!!T.alphaHash,Ot=!!T.extensions;let ae=qi;T.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ae=s.toneMapping);const be={shaderID:V,shaderType:T.type,shaderName:T.name,vertexShader:tt,fragmentShader:wt,defines:T.defines,customVertexShaderID:Ut,customFragmentShaderID:Q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ln,alphaToCoverage:!!T.alphaToCoverage,map:ce,matcap:ge,envMap:G,envMapMode:G&&O.mapping,envMapCubeUVHeight:k,aoMap:dt,lightMap:mt,bumpMap:ft,normalMap:R,displacementMap:d&&F,emissiveMap:B,normalMapObjectSpace:R&&T.normalMapType===gp,normalMapTangentSpace:R&&T.normalMapType===Wf,metalnessMap:X,roughnessMap:et,anisotropy:rt,anisotropyMap:lt,clearcoat:D,clearcoatMap:jt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Kt,dispersion:C,iridescence:$,iridescenceMap:Zt,iridescenceThicknessMap:Ct,sheen:st,sheenColorMap:kt,sheenRoughnessMap:Qt,specularMap:te,specularColorMap:Ft,specularIntensityMap:ee,transmission:xt,transmissionMap:q,thicknessMap:Pt,gradientMap:zt,opaque:T.transparent===!1&&T.blending===Bs&&T.alphaToCoverage===!1,alphaMap:qt,alphaTest:At,alphaHash:_t,combine:T.combine,mapUv:ce&&x(T.map.channel),aoMapUv:dt&&x(T.aoMap.channel),lightMapUv:mt&&x(T.lightMap.channel),bumpMapUv:ft&&x(T.bumpMap.channel),normalMapUv:R&&x(T.normalMap.channel),displacementMapUv:F&&x(T.displacementMap.channel),emissiveMapUv:B&&x(T.emissiveMap.channel),metalnessMapUv:X&&x(T.metalnessMap.channel),roughnessMapUv:et&&x(T.roughnessMap.channel),anisotropyMapUv:lt&&x(T.anisotropyMap.channel),clearcoatMapUv:jt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(T.sheenRoughnessMap.channel),specularMapUv:te&&x(T.specularMap.channel),specularColorMapUv:Ft&&x(T.specularColorMap.channel),specularIntensityMapUv:ee&&x(T.specularIntensityMap.channel),transmissionMapUv:q&&x(T.transmissionMap.channel),thicknessMapUv:Pt&&x(T.thicknessMap.channel),alphaMapUv:qt&&x(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(R||rt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(ce||qt),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ut,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:ce&&T.map.isVideoTexture===!0&&Te.getTransfer(T.map.colorSpace)===De,decodeVideoTextureEmissive:B&&T.emissiveMap.isVideoTexture===!0&&Te.getTransfer(T.emissiveMap.colorSpace)===De,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Me,flipSided:T.side===In,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ot&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&T.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const E in T.defines)w.push(E),w.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(v(w,T),M(w,T),w.push(s.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function v(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function M(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const w=g[T.type];let E;if(w){const P=mi[w];E=jo.clone(P.uniforms)}else E=T.uniforms;return E}function y(T,w){let E;for(let P=0,z=h.length;P<z;P++){const L=h[P];if(L.cacheKey===w){E=L,++E.usedTimes;break}}return E===void 0&&(E=new Bv(s,w,T,o),h.push(E)),E}function b(T){if(--T.usedTimes===0){const w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function S(T){l.remove(T)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:A}}function Xv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function qv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Fu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ou(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,x,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||qv),n.length>1&&n.sort(d||Fu),i.length>1&&i.sort(d||Fu)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function Yv(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Ou,s.set(n,[r])):i>=o.length?(r=new Ou,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function jv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Tt};break;case"SpotLight":e={position:new I,direction:new I,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Kv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let $v=0;function Zv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Jv(s){const t=new jv,e=Kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,o=new re,r=new re;function a(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,M=0,_=0,y=0,b=0,S=0;c.sort(Zv);for(let T=0,w=c.length;T<w;T++){const E=c[T],P=E.color,z=E.intensity,L=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=P.r*z,u+=P.g*z,d+=P.b*z;else if(E.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(E.sh.coefficients[N],z);S++}else if(E.isDirectionalLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const O=E.shadow,k=e.get(E);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=E.shadow.matrix,v++}n.directional[f]=N,f++}else if(E.isSpotLight){const N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(P).multiplyScalar(z),N.distance=L,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,n.spot[x]=N;const O=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,O.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[x]=O.matrix,E.castShadow){const k=e.get(E);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=H,_++}x++}else if(E.isRectAreaLight){const N=t.get(E);N.color.copy(P).multiplyScalar(z),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=N,p++}else if(E.isPointLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){const O=E.shadow,k=e.get(E);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=N,g++}else if(E.isHemisphereLight){const N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(z),N.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[m]=N,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==y||A.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=y,A.numLightProbes=S,n.version=$v++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function ku(s){const t=new Jv(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Qv(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new ku(s),t.set(i,[a])):o>=r.length?(a=new ku(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function n_(s,t,e){let n=new Jl;const i=new yt,o=new yt,r=new Ie,a=new xd({depthPacking:Gf}),l=new tm,c={},h=e.maxTextureSize,u={[fi]:In,[In]:fi,[Me]:Me},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Bt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let m=this.type;this.render=function(b,S,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const T=s.getRenderTarget(),w=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Ui),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const z=m!==Pi&&this.type===Pi,L=m===Pi&&this.type!==Pi;for(let H=0,N=b.length;H<N;H++){const O=b[H],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const V=k.getFrameExtents();if(i.multiply(V),o.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/V.x),i.x=o.x*V.x,k.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/V.y),i.y=o.y*V.y,k.mapSize.y=o.y)),k.map===null||z===!0||L===!0){const Z=this.type!==Pi?{minFilter:wn,magFilter:wn}:{};k.map!==null&&k.map.dispose(),k.map=new ti(i.x,i.y,Z),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const j=k.getViewportCount();for(let Z=0;Z<j;Z++){const ut=k.getViewport(Z);r.set(o.x*ut.x,o.y*ut.y,o.x*ut.z,o.y*ut.w),P.viewport(r),k.updateMatrices(O,Z),n=k.getFrustum(),_(S,A,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Pi&&v(k,A),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(T,w,E)};function v(b,S){const A=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(S,null,A,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(S,null,A,f,x,null)}function M(b,S,A,T){let w=null;const E=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const P=w.uuid,z=S.uuid;let L=c[P];L===void 0&&(L={},c[P]=L);let H=L[z];H===void 0&&(H=w.clone(),L[z]=H,S.addEventListener("dispose",y)),w=H}if(w.visible=S.visible,w.wireframe=S.wireframe,T===Pi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const P=s.properties.get(w);P.light=A}return w}function _(b,S,A,T,w){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Pi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const z=t.update(b),L=b.material;if(Array.isArray(L)){const H=z.groups;for(let N=0,O=H.length;N<O;N++){const k=H[N],V=L[k.materialIndex];if(V&&V.visible){const j=M(b,V,T,w);b.onBeforeShadow(s,b,S,A,z,j,k),s.renderBufferDirect(A,null,z,j,b,k),b.onAfterShadow(s,b,S,A,z,j,k)}}}else if(L.visible){const H=M(b,L,T,w);b.onBeforeShadow(s,b,S,A,z,H,null),s.renderBufferDirect(A,null,z,H,b,null),b.onAfterShadow(s,b,S,A,z,H,null)}}const P=b.children;for(let z=0,L=P.length;z<L;z++)_(P[z],S,A,T,w)}function y(b){b.target.removeEventListener("dispose",y);for(const A in c){const T=c[A],w=b.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const i_={[Bc]:Hc,[Vc]:Xc,[Gc]:qc,[Ws]:Wc,[Hc]:Bc,[Xc]:Vc,[qc]:Gc,[Wc]:Ws};function s_(s,t){function e(){let q=!1;const Pt=new Ie;let zt=null;const qt=new Ie(0,0,0,0);return{setMask:function(At){zt!==At&&!q&&(s.colorMask(At,At,At,At),zt=At)},setLocked:function(At){q=At},setClear:function(At,_t,Ot,ae,be){be===!0&&(At*=ae,_t*=ae,Ot*=ae),Pt.set(At,_t,Ot,ae),qt.equals(Pt)===!1&&(s.clearColor(At,_t,Ot,ae),qt.copy(Pt))},reset:function(){q=!1,zt=null,qt.set(-1,0,0,0)}}}function n(){let q=!1,Pt=!1,zt=null,qt=null,At=null;return{setReversed:function(_t){if(Pt!==_t){const Ot=t.get("EXT_clip_control");_t?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Pt=_t;const ae=At;At=null,this.setClear(ae)}},getReversed:function(){return Pt},setTest:function(_t){_t?ot(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(_t){zt!==_t&&!q&&(s.depthMask(_t),zt=_t)},setFunc:function(_t){if(Pt&&(_t=i_[_t]),qt!==_t){switch(_t){case Bc:s.depthFunc(s.NEVER);break;case Hc:s.depthFunc(s.ALWAYS);break;case Vc:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case Gc:s.depthFunc(s.EQUAL);break;case Wc:s.depthFunc(s.GEQUAL);break;case Xc:s.depthFunc(s.GREATER);break;case qc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}qt=_t}},setLocked:function(_t){q=_t},setClear:function(_t){At!==_t&&(Pt&&(_t=1-_t),s.clearDepth(_t),At=_t)},reset:function(){q=!1,zt=null,qt=null,At=null,Pt=!1}}}function i(){let q=!1,Pt=null,zt=null,qt=null,At=null,_t=null,Ot=null,ae=null,be=null;return{setTest:function(W){q||(W?ot(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(W){Pt!==W&&!q&&(s.stencilMask(W),Pt=W)},setFunc:function(W,Y,it){(zt!==W||qt!==Y||At!==it)&&(s.stencilFunc(W,Y,it),zt=W,qt=Y,At=it)},setOp:function(W,Y,it){(_t!==W||Ot!==Y||ae!==it)&&(s.stencilOp(W,Y,it),_t=W,Ot=Y,ae=it)},setLocked:function(W){q=W},setClear:function(W){be!==W&&(s.clearStencil(W),be=W)},reset:function(){q=!1,Pt=null,zt=null,qt=null,At=null,_t=null,Ot=null,ae=null,be=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,M=null,_=null,y=null,b=null,S=new Tt(0,0,0),A=0,T=!1,w=null,E=null,P=null,z=null,L=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,O=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=O>=2);let V=null,j={};const Z=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),tt=new Ie().fromArray(Z),wt=new Ie().fromArray(ut);function Ut(q,Pt,zt,qt){const At=new Uint8Array(4),_t=s.createTexture();s.bindTexture(q,_t),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<zt;Ot++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Pt,0,s.RGBA,1,1,qt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(Pt+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return _t}const Q={};Q[s.TEXTURE_2D]=Ut(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=Ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=Ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=Ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),r.setFunc(Ws),ft(!1),R(vh),ot(s.CULL_FACE),dt(Ui);function ot(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function St(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function It(q,Pt){return u[q]!==Pt?(s.bindFramebuffer(q,Pt),u[q]=Pt,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Pt),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Dt(q,Pt){let zt=f,qt=!1;if(q){zt=d.get(Pt),zt===void 0&&(zt=[],d.set(Pt,zt));const At=q.textures;if(zt.length!==At.length||zt[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Ot=At.length;_t<Ot;_t++)zt[_t]=s.COLOR_ATTACHMENT0+_t;zt.length=At.length,qt=!0}}else zt[0]!==s.BACK&&(zt[0]=s.BACK,qt=!0);qt&&s.drawBuffers(zt)}function ce(q){return g!==q?(s.useProgram(q),g=q,!0):!1}const ge={[os]:s.FUNC_ADD,[Yd]:s.FUNC_SUBTRACT,[jd]:s.FUNC_REVERSE_SUBTRACT};ge[Kd]=s.MIN,ge[$d]=s.MAX;const G={[Zd]:s.ZERO,[Jd]:s.ONE,[Qd]:s.SRC_COLOR,[Oc]:s.SRC_ALPHA,[op]:s.SRC_ALPHA_SATURATE,[ip]:s.DST_COLOR,[ep]:s.DST_ALPHA,[tp]:s.ONE_MINUS_SRC_COLOR,[kc]:s.ONE_MINUS_SRC_ALPHA,[sp]:s.ONE_MINUS_DST_COLOR,[np]:s.ONE_MINUS_DST_ALPHA,[rp]:s.CONSTANT_COLOR,[ap]:s.ONE_MINUS_CONSTANT_COLOR,[cp]:s.CONSTANT_ALPHA,[lp]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(q,Pt,zt,qt,At,_t,Ot,ae,be,W){if(q===Ui){x===!0&&(St(s.BLEND),x=!1);return}if(x===!1&&(ot(s.BLEND),x=!0),q!==qd){if(q!==p||W!==T){if((m!==os||_!==os)&&(s.blendEquation(s.FUNC_ADD),m=os,_=os),W)switch(q){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qe:s.blendFunc(s.ONE,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,M=null,y=null,b=null,S.set(0,0,0),A=0,p=q,T=W}return}At=At||Pt,_t=_t||zt,Ot=Ot||qt,(Pt!==m||At!==_)&&(s.blendEquationSeparate(ge[Pt],ge[At]),m=Pt,_=At),(zt!==v||qt!==M||_t!==y||Ot!==b)&&(s.blendFuncSeparate(G[zt],G[qt],G[_t],G[Ot]),v=zt,M=qt,y=_t,b=Ot),(ae.equals(S)===!1||be!==A)&&(s.blendColor(ae.r,ae.g,ae.b,be),S.copy(ae),A=be),p=q,T=!1}function mt(q,Pt){q.side===Me?St(s.CULL_FACE):ot(s.CULL_FACE);let zt=q.side===In;Pt&&(zt=!zt),ft(zt),q.blending===Bs&&q.transparent===!1?dt(Ui):dt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),o.setMask(q.colorWrite);const qt=q.stencilWrite;a.setTest(qt),qt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),B(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(q){w!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),w=q)}function R(q){q!==Gd?(ot(s.CULL_FACE),q!==E&&(q===vh?s.cullFace(s.BACK):q===Wd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),E=q}function F(q){q!==P&&(N&&s.lineWidth(q),P=q)}function B(q,Pt,zt){q?(ot(s.POLYGON_OFFSET_FILL),(z!==Pt||L!==zt)&&(s.polygonOffset(Pt,zt),z=Pt,L=zt)):St(s.POLYGON_OFFSET_FILL)}function X(q){q?ot(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function et(q){q===void 0&&(q=s.TEXTURE0+H-1),V!==q&&(s.activeTexture(q),V=q)}function rt(q,Pt,zt){zt===void 0&&(V===null?zt=s.TEXTURE0+H-1:zt=V);let qt=j[zt];qt===void 0&&(qt={type:void 0,texture:void 0},j[zt]=qt),(qt.type!==q||qt.texture!==Pt)&&(V!==zt&&(s.activeTexture(zt),V=zt),s.bindTexture(q,Pt||Q[q]),qt.type=q,qt.texture=Pt)}function D(){const q=j[V];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(){try{s.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(){try{s.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{s.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function jt(){try{s.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{s.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(){try{s.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(){try{s.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{s.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(q){tt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),tt.copy(q))}function Qt(q){wt.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),wt.copy(q))}function te(q,Pt){let zt=c.get(Pt);zt===void 0&&(zt=new WeakMap,c.set(Pt,zt));let qt=zt.get(q);qt===void 0&&(qt=s.getUniformBlockIndex(Pt,q.name),zt.set(q,qt))}function Ft(q,Pt){const qt=c.get(Pt).get(q);l.get(Pt)!==qt&&(s.uniformBlockBinding(Pt,qt,q.__bindingPointIndex),l.set(Pt,qt))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},V=null,j={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,M=null,_=null,y=null,b=null,S=new Tt(0,0,0),A=0,T=!1,w=null,E=null,P=null,z=null,L=null,tt.set(0,0,s.canvas.width,s.canvas.height),wt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ot,disable:St,bindFramebuffer:It,drawBuffers:Dt,useProgram:ce,setBlending:dt,setMaterial:mt,setFlipSided:ft,setCullFace:R,setLineWidth:F,setPolygonOffset:B,setScissorTest:X,activeTexture:et,bindTexture:rt,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:$,texImage2D:Zt,texImage3D:Ct,updateUBOMapping:te,uniformBlockBinding:Ft,texStorage2D:vt,texStorage3D:Kt,texSubImage2D:st,texSubImage3D:xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:jt,scissor:kt,viewport:Qt,reset:ee}}function o_(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return f?new OffscreenCanvas(D,C):qo("canvas")}function x(D,C,$){let st=1;const xt=rt(D);if((xt.width>$||xt.height>$)&&(st=$/Math.max(xt.width,xt.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const lt=Math.floor(st*xt.width),jt=Math.floor(st*xt.height);u===void 0&&(u=g(lt,jt));const vt=C?g(lt,jt):u;return vt.width=lt,vt.height=jt,vt.getContext("2d").drawImage(D,0,0,lt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+lt+"x"+jt+")."),vt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(D,C,$,st,xt=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let lt=C;if(C===s.RED&&($===s.FLOAT&&(lt=s.R32F),$===s.HALF_FLOAT&&(lt=s.R16F),$===s.UNSIGNED_BYTE&&(lt=s.R8)),C===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(lt=s.R8UI),$===s.UNSIGNED_SHORT&&(lt=s.R16UI),$===s.UNSIGNED_INT&&(lt=s.R32UI),$===s.BYTE&&(lt=s.R8I),$===s.SHORT&&(lt=s.R16I),$===s.INT&&(lt=s.R32I)),C===s.RG&&($===s.FLOAT&&(lt=s.RG32F),$===s.HALF_FLOAT&&(lt=s.RG16F),$===s.UNSIGNED_BYTE&&(lt=s.RG8)),C===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(lt=s.RG8UI),$===s.UNSIGNED_SHORT&&(lt=s.RG16UI),$===s.UNSIGNED_INT&&(lt=s.RG32UI),$===s.BYTE&&(lt=s.RG8I),$===s.SHORT&&(lt=s.RG16I),$===s.INT&&(lt=s.RG32I)),C===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(lt=s.RGB8UI),$===s.UNSIGNED_SHORT&&(lt=s.RGB16UI),$===s.UNSIGNED_INT&&(lt=s.RGB32UI),$===s.BYTE&&(lt=s.RGB8I),$===s.SHORT&&(lt=s.RGB16I),$===s.INT&&(lt=s.RGB32I)),C===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(lt=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(lt=s.RGBA16UI),$===s.UNSIGNED_INT&&(lt=s.RGBA32UI),$===s.BYTE&&(lt=s.RGBA8I),$===s.SHORT&&(lt=s.RGBA16I),$===s.INT&&(lt=s.RGBA32I)),C===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(lt=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(lt=s.R11F_G11F_B10F)),C===s.RGBA){const jt=xt?ma:Te.getTransfer(st);$===s.FLOAT&&(lt=s.RGBA32F),$===s.HALF_FLOAT&&(lt=s.RGBA16F),$===s.UNSIGNED_BYTE&&(lt=jt===De?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(D,C){let $;return D?C===null||C===ls||C===Ho?$=s.DEPTH24_STENCIL8:C===Jn?$=s.DEPTH32F_STENCIL8:C===Bo&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ls||C===Ho?$=s.DEPTH_COMPONENT24:C===Jn?$=s.DEPTH_COMPONENT32F:C===Bo&&($=s.DEPTH_COMPONENT16),$}function y(D,C){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==wn&&D.minFilter!==Sn?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function b(D){const C=D.target;C.removeEventListener("dispose",b),A(C),C.isVideoTexture&&h.delete(C)}function S(D){const C=D.target;C.removeEventListener("dispose",S),w(C)}function A(D){const C=n.get(D);if(C.__webglInit===void 0)return;const $=D.source,st=d.get($);if(st){const xt=st[C.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&T(D),Object.keys(st).length===0&&d.delete($)}n.remove(D)}function T(D){const C=n.get(D);s.deleteTexture(C.__webglTexture);const $=D.source,st=d.get($);delete st[C.__cacheKey],r.memory.textures--}function w(D){const C=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let xt=0;xt<C.__webglFramebuffer[st].length;xt++)s.deleteFramebuffer(C.__webglFramebuffer[st][xt]);else s.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)s.deleteFramebuffer(C.__webglFramebuffer[st]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const $=D.textures;for(let st=0,xt=$.length;st<xt;st++){const lt=n.get($[st]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),r.memory.textures--),n.remove($[st])}n.remove(D)}let E=0;function P(){E=0}function z(){const D=E;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),E+=1,D}function L(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function H(D,C){const $=n.get(D);if(D.isVideoTexture&&X(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){const st=D.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q($,D,C);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+C)}function N(D,C){const $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Q($,D,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+C)}function O(D,C){const $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Q($,D,C);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+C)}function k(D,C){const $=n.get(D);if(D.version>0&&$.__version!==D.version){ot($,D,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+C)}const V={[Fi]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},j={[wn]:s.NEAREST,[Df]:s.NEAREST_MIPMAP_NEAREST,[Co]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[sa]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},Z={[xp]:s.NEVER,[Sp]:s.ALWAYS,[vp]:s.LESS,[Xf]:s.LEQUAL,[_p]:s.EQUAL,[bp]:s.GEQUAL,[yp]:s.GREATER,[Mp]:s.NOTEQUAL};function ut(D,C){if(C.type===Jn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Sn||C.magFilter===sa||C.magFilter===Co||C.magFilter===gi||C.minFilter===Sn||C.minFilter===sa||C.minFilter===Co||C.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,V[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,V[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,V[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,j[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,j[C.minFilter]),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Z[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===wn||C.minFilter!==Co&&C.minFilter!==gi||C.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function tt(D,C){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",b));const st=C.source;let xt=d.get(st);xt===void 0&&(xt={},d.set(st,xt));const lt=L(C);if(lt!==D.__cacheKey){xt[lt]===void 0&&(xt[lt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,$=!0),xt[lt].usedTimes++;const jt=xt[D.__cacheKey];jt!==void 0&&(xt[D.__cacheKey].usedTimes--,jt.usedTimes===0&&T(C)),D.__cacheKey=lt,D.__webglTexture=xt[lt].texture}return $}function wt(D,C,$){return Math.floor(Math.floor(D/$)/C)}function Ut(D,C,$,st){const lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,$,st,C.data);else{lt.sort((Ct,kt)=>Ct.start-kt.start);let jt=0;for(let Ct=1;Ct<lt.length;Ct++){const kt=lt[jt],Qt=lt[Ct],te=kt.start+kt.count,Ft=wt(Qt.start,C.width,4),ee=wt(kt.start,C.width,4);Qt.start<=te+1&&Ft===ee&&wt(Qt.start+Qt.count-1,C.width,4)===Ft?kt.count=Math.max(kt.count,Qt.start+Qt.count-kt.start):(++jt,lt[jt]=Qt)}lt.length=jt+1;const vt=s.getParameter(s.UNPACK_ROW_LENGTH),Kt=s.getParameter(s.UNPACK_SKIP_PIXELS),Zt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Ct=0,kt=lt.length;Ct<kt;Ct++){const Qt=lt[Ct],te=Math.floor(Qt.start/4),Ft=Math.ceil(Qt.count/4),ee=te%C.width,q=Math.floor(te/C.width),Pt=Ft,zt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),e.texSubImage2D(s.TEXTURE_2D,0,ee,q,Pt,zt,$,st,C.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,vt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Zt)}}function Q(D,C,$){let st=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=s.TEXTURE_3D);const xt=tt(D,C),lt=C.source;e.bindTexture(st,D.__webglTexture,s.TEXTURE0+$);const jt=n.get(lt);if(lt.version!==jt.__version||xt===!0){e.activeTexture(s.TEXTURE0+$);const vt=Te.getPrimaries(Te.workingColorSpace),Kt=C.colorSpace===Ii?null:Te.getPrimaries(C.colorSpace),Zt=C.colorSpace===Ii||vt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let Ct=x(C.image,!1,i.maxTextureSize);Ct=et(C,Ct);const kt=o.convert(C.format,C.colorSpace),Qt=o.convert(C.type);let te=M(C.internalFormat,kt,Qt,C.colorSpace,C.isVideoTexture);ut(st,C);let Ft;const ee=C.mipmaps,q=C.isVideoTexture!==!0,Pt=jt.__version===void 0||xt===!0,zt=lt.dataReady,qt=y(C,Ct);if(C.isDepthTexture)te=_(C.format===Go,C.type),Pt&&(q?e.texStorage2D(s.TEXTURE_2D,1,te,Ct.width,Ct.height):e.texImage2D(s.TEXTURE_2D,0,te,Ct.width,Ct.height,0,kt,Qt,null));else if(C.isDataTexture)if(ee.length>0){q&&Pt&&e.texStorage2D(s.TEXTURE_2D,qt,te,ee[0].width,ee[0].height);for(let At=0,_t=ee.length;At<_t;At++)Ft=ee[At],q?zt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,Ft.width,Ft.height,kt,Qt,Ft.data):e.texImage2D(s.TEXTURE_2D,At,te,Ft.width,Ft.height,0,kt,Qt,Ft.data);C.generateMipmaps=!1}else q?(Pt&&e.texStorage2D(s.TEXTURE_2D,qt,te,Ct.width,Ct.height),zt&&Ut(C,Ct,kt,Qt)):e.texImage2D(s.TEXTURE_2D,0,te,Ct.width,Ct.height,0,kt,Qt,Ct.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){q&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,te,ee[0].width,ee[0].height,Ct.depth);for(let At=0,_t=ee.length;At<_t;At++)if(Ft=ee[At],C.format!==Pn)if(kt!==null)if(q){if(zt)if(C.layerUpdates.size>0){const Ot=mu(Ft.width,Ft.height,C.format,C.type);for(const ae of C.layerUpdates){const be=Ft.data.subarray(ae*Ot/Ft.data.BYTES_PER_ELEMENT,(ae+1)*Ot/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,ae,Ft.width,Ft.height,1,kt,be)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,Ft.width,Ft.height,Ct.depth,kt,Ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,te,Ft.width,Ft.height,Ct.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,Ft.width,Ft.height,Ct.depth,kt,Qt,Ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,te,Ft.width,Ft.height,Ct.depth,0,kt,Qt,Ft.data)}else{q&&Pt&&e.texStorage2D(s.TEXTURE_2D,qt,te,ee[0].width,ee[0].height);for(let At=0,_t=ee.length;At<_t;At++)Ft=ee[At],C.format!==Pn?kt!==null?q?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,Ft.width,Ft.height,kt,Ft.data):e.compressedTexImage2D(s.TEXTURE_2D,At,te,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?zt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,Ft.width,Ft.height,kt,Qt,Ft.data):e.texImage2D(s.TEXTURE_2D,At,te,Ft.width,Ft.height,0,kt,Qt,Ft.data)}else if(C.isDataArrayTexture)if(q){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,te,Ct.width,Ct.height,Ct.depth),zt)if(C.layerUpdates.size>0){const At=mu(Ct.width,Ct.height,C.format,C.type);for(const _t of C.layerUpdates){const Ot=Ct.data.subarray(_t*At/Ct.data.BYTES_PER_ELEMENT,(_t+1)*At/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_t,Ct.width,Ct.height,1,kt,Qt,Ot)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,kt,Qt,Ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,te,Ct.width,Ct.height,Ct.depth,0,kt,Qt,Ct.data);else if(C.isData3DTexture)q?(Pt&&e.texStorage3D(s.TEXTURE_3D,qt,te,Ct.width,Ct.height,Ct.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,kt,Qt,Ct.data)):e.texImage3D(s.TEXTURE_3D,0,te,Ct.width,Ct.height,Ct.depth,0,kt,Qt,Ct.data);else if(C.isFramebufferTexture){if(Pt)if(q)e.texStorage2D(s.TEXTURE_2D,qt,te,Ct.width,Ct.height);else{let At=Ct.width,_t=Ct.height;for(let Ot=0;Ot<qt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,te,At,_t,0,kt,Qt,null),At>>=1,_t>>=1}}else if(ee.length>0){if(q&&Pt){const At=rt(ee[0]);e.texStorage2D(s.TEXTURE_2D,qt,te,At.width,At.height)}for(let At=0,_t=ee.length;At<_t;At++)Ft=ee[At],q?zt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,kt,Qt,Ft):e.texImage2D(s.TEXTURE_2D,At,te,kt,Qt,Ft);C.generateMipmaps=!1}else if(q){if(Pt){const At=rt(Ct);e.texStorage2D(s.TEXTURE_2D,qt,te,At.width,At.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,kt,Qt,Ct)}else e.texImage2D(s.TEXTURE_2D,0,te,kt,Qt,Ct);p(C)&&m(st),jt.__version=lt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ot(D,C,$){if(C.image.length!==6)return;const st=tt(D,C),xt=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+$);const lt=n.get(xt);if(xt.version!==lt.__version||st===!0){e.activeTexture(s.TEXTURE0+$);const jt=Te.getPrimaries(Te.workingColorSpace),vt=C.colorSpace===Ii?null:Te.getPrimaries(C.colorSpace),Kt=C.colorSpace===Ii||jt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Zt=C.isCompressedTexture||C.image[0].isCompressedTexture,Ct=C.image[0]&&C.image[0].isDataTexture,kt=[];for(let _t=0;_t<6;_t++)!Zt&&!Ct?kt[_t]=x(C.image[_t],!0,i.maxCubemapSize):kt[_t]=Ct?C.image[_t].image:C.image[_t],kt[_t]=et(C,kt[_t]);const Qt=kt[0],te=o.convert(C.format,C.colorSpace),Ft=o.convert(C.type),ee=M(C.internalFormat,te,Ft,C.colorSpace),q=C.isVideoTexture!==!0,Pt=lt.__version===void 0||st===!0,zt=xt.dataReady;let qt=y(C,Qt);ut(s.TEXTURE_CUBE_MAP,C);let At;if(Zt){q&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,ee,Qt.width,Qt.height);for(let _t=0;_t<6;_t++){At=kt[_t].mipmaps;for(let Ot=0;Ot<At.length;Ot++){const ae=At[Ot];C.format!==Pn?te!==null?q?zt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,ae.width,ae.height,te,ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,ee,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,ae.width,ae.height,te,Ft,ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,ee,ae.width,ae.height,0,te,Ft,ae.data)}}}else{if(At=C.mipmaps,q&&Pt){At.length>0&&qt++;const _t=rt(kt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,ee,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Ct){q?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,kt[_t].width,kt[_t].height,te,Ft,kt[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ee,kt[_t].width,kt[_t].height,0,te,Ft,kt[_t].data);for(let Ot=0;Ot<At.length;Ot++){const be=At[Ot].image[_t].image;q?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,be.width,be.height,te,Ft,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,ee,be.width,be.height,0,te,Ft,be.data)}}else{q?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,te,Ft,kt[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ee,te,Ft,kt[_t]);for(let Ot=0;Ot<At.length;Ot++){const ae=At[Ot];q?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,te,Ft,ae.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,ee,te,Ft,ae.image[_t])}}}p(C)&&m(s.TEXTURE_CUBE_MAP),lt.__version=xt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function St(D,C,$,st,xt,lt){const jt=o.convert($.format,$.colorSpace),vt=o.convert($.type),Kt=M($.internalFormat,jt,vt,$.colorSpace),Zt=n.get(C),Ct=n.get($);if(Ct.__renderTarget=C,!Zt.__hasExternalTextures){const kt=Math.max(1,C.width>>lt),Qt=Math.max(1,C.height>>lt);xt===s.TEXTURE_3D||xt===s.TEXTURE_2D_ARRAY?e.texImage3D(xt,lt,Kt,kt,Qt,C.depth,0,jt,vt,null):e.texImage2D(xt,lt,Kt,kt,Qt,0,jt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),B(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,xt,Ct.__webglTexture,0,F(C)):(xt===s.TEXTURE_2D||xt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,xt,Ct.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(D,C,$){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer){const st=C.depthTexture,xt=st&&st.isDepthTexture?st.type:null,lt=_(C.stencilBuffer,xt),jt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=F(C);B(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,lt,C.width,C.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,lt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,lt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,jt,s.RENDERBUFFER,D)}else{const st=C.textures;for(let xt=0;xt<st.length;xt++){const lt=st[xt],jt=o.convert(lt.format,lt.colorSpace),vt=o.convert(lt.type),Kt=M(lt.internalFormat,jt,vt,lt.colorSpace),Zt=F(C);$&&B(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,Kt,C.width,C.height):B(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,Kt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Kt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(C.depthTexture);st.__renderTarget=C,(!st.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);const xt=st.__webglTexture,lt=F(C);if(C.depthTexture.format===Vo)B(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xt,0);else if(C.depthTexture.format===Go)B(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function ce(D){const C=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const st=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){const xt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",xt)};st.addEventListener("dispose",xt),C.__depthDisposeCallback=xt}C.__boundDepthTexture=st}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const st=D.texture.mipmaps;st&&st.length>0?Dt(C.__webglFramebuffer[0],D):Dt(C.__webglFramebuffer,D)}else if($){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=s.createRenderbuffer(),It(C.__webglDepthbuffer[st],D,!1);else{const xt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,lt)}}else{const st=D.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),It(C.__webglDepthbuffer,D,!1);else{const xt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,lt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(D,C,$){const st=n.get(D);C!==void 0&&St(st.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&ce(D)}function G(D){const C=D.texture,$=n.get(D),st=n.get(C);D.addEventListener("dispose",S);const xt=D.textures,lt=D.isWebGLCubeRenderTarget===!0,jt=xt.length>1;if(jt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=C.version,r.memory.textures++),lt){$.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[vt]=[];for(let Kt=0;Kt<C.mipmaps.length;Kt++)$.__webglFramebuffer[vt][Kt]=s.createFramebuffer()}else $.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let vt=0;vt<C.mipmaps.length;vt++)$.__webglFramebuffer[vt]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(jt)for(let vt=0,Kt=xt.length;vt<Kt;vt++){const Zt=n.get(xt[vt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),r.memory.textures++)}if(D.samples>0&&B(D)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let vt=0;vt<xt.length;vt++){const Kt=xt[vt];$.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[vt]);const Zt=o.convert(Kt.format,Kt.colorSpace),Ct=o.convert(Kt.type),kt=M(Kt.internalFormat,Zt,Ct,Kt.colorSpace,D.isXRRenderTarget===!0),Qt=F(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,kt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,$.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),It($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ut(s.TEXTURE_CUBE_MAP,C);for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Kt=0;Kt<C.mipmaps.length;Kt++)St($.__webglFramebuffer[vt][Kt],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt);else St($.__webglFramebuffer[vt],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(C)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let vt=0,Kt=xt.length;vt<Kt;vt++){const Zt=xt[vt],Ct=n.get(Zt);let kt=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(kt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(kt,Ct.__webglTexture),ut(kt,Zt),St($.__webglFramebuffer,D,Zt,s.COLOR_ATTACHMENT0+vt,kt,0),p(Zt)&&m(kt)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),ut(vt,C),C.mipmaps&&C.mipmaps.length>0)for(let Kt=0;Kt<C.mipmaps.length;Kt++)St($.__webglFramebuffer[Kt],D,C,s.COLOR_ATTACHMENT0,vt,Kt);else St($.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,vt,0);p(C)&&m(vt),e.unbindTexture()}D.depthBuffer&&ce(D)}function dt(D){const C=D.textures;for(let $=0,st=C.length;$<st;$++){const xt=C[$];if(p(xt)){const lt=v(D),jt=n.get(xt).__webglTexture;e.bindTexture(lt,jt),m(lt),e.unbindTexture()}}}const mt=[],ft=[];function R(D){if(D.samples>0){if(B(D)===!1){const C=D.textures,$=D.width,st=D.height;let xt=s.COLOR_BUFFER_BIT;const lt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,jt=n.get(D),vt=C.length>1;if(vt)for(let Zt=0;Zt<C.length;Zt++)e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const Kt=D.texture.mipmaps;Kt&&Kt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Zt=0;Zt<C.length;Zt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xt|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xt|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,jt.__webglColorRenderbuffer[Zt]);const Ct=n.get(C[Zt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,$,st,0,0,$,st,xt,s.NEAREST),l===!0&&(mt.length=0,ft.length=0,mt.push(s.COLOR_ATTACHMENT0+Zt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(mt.push(lt),ft.push(lt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ft)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Zt=0;Zt<C.length;Zt++){e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.RENDERBUFFER,jt.__webglColorRenderbuffer[Zt]);const Ct=n.get(C[Zt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const C=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function F(D){return Math.min(i.maxSamples,D.samples)}function B(D){const C=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function X(D){const C=r.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function et(D,C){const $=D.colorSpace,st=D.format,xt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Ln&&$!==Ii&&(Te.getTransfer($)===De?(st!==Pn||xt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=ge,this.setupRenderTarget=G,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=R,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=St,this.useMultisampledRTT=B}function r_(s,t){function e(n,i=Ii){let o;const r=Te.getTransfer(i);if(n===_i)return s.UNSIGNED_BYTE;if(n===Gl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ff)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return s.BYTE;if(n===zf)return s.SHORT;if(n===Bo)return s.UNSIGNED_SHORT;if(n===Vl)return s.INT;if(n===ls)return s.UNSIGNED_INT;if(n===Jn)return s.FLOAT;if(n===vi)return s.HALF_FLOAT;if(n===kf)return s.ALPHA;if(n===Bf)return s.RGB;if(n===Pn)return s.RGBA;if(n===Vo)return s.DEPTH_COMPONENT;if(n===Go)return s.DEPTH_STENCIL;if(n===Ra)return s.RED;if(n===Xl)return s.RED_INTEGER;if(n===Hf)return s.RG;if(n===ql)return s.RG_INTEGER;if(n===Yl)return s.RGBA_INTEGER;if(n===oa||n===ra||n===aa||n===ca)if(r===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===oa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===oa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===$c||n===Zc||n===Jc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Kc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===tl||n===el)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Qc||n===tl)return r===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===el)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===ol||n===rl||n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===nl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===xl||n===vl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===gl)return r===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===yl||n===Ml||n===bl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===_l)return o.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ho?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class l_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new rd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ne({vertexShader:a_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h_ extends so{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new l_,m={},v=e.getContextAttributes();let M=null,_=null;const y=[],b=[],S=new yt;let A=null;const T=new Rn;T.viewport=new Ie;const w=new Rn;w.viewport=new Ie;const E=[T,w],P=new Mm;let z=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=y[Q];return ot===void 0&&(ot=new ac,y[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=y[Q];return ot===void 0&&(ot=new ac,y[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=y[Q];return ot===void 0&&(ot=new ac,y[Q]=ot),ot.getHandSpace()};function H(Q){const ot=b.indexOf(Q.inputSource);if(ot===-1)return;const St=y[ot];St!==void 0&&(St.update(Q.inputSource,Q.frame,c||r),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function N(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",O);for(let Q=0;Q<y.length;Q++){const ot=b[Q];ot!==null&&(b[Q]=null,y[Q].disconnect(ot))}z=null,L=null,p.reset();for(const Q in m)delete m[Q];t.setRenderTarget(M),f=null,d=null,u=null,i=null,_=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",N),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,It=null,Dt=null;v.depth&&(Dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?Go:Vo,It=v.stencil?Ho:ls);const ce={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(ce),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ti(d.textureWidth,d.textureHeight,{format:Pn,type:_i,depthTexture:new od(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ti(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(Q){for(let ot=0;ot<Q.removed.length;ot++){const St=Q.removed[ot],It=b.indexOf(St);It>=0&&(b[It]=null,y[It].disconnect(St))}for(let ot=0;ot<Q.added.length;ot++){const St=Q.added[ot];let It=b.indexOf(St);if(It===-1){for(let ce=0;ce<y.length;ce++)if(ce>=b.length){b.push(St),It=ce;break}else if(b[ce]===null){b[ce]=St,It=ce;break}if(It===-1)break}const Dt=y[It];Dt&&Dt.connect(St)}}const k=new I,V=new I;function j(Q,ot,St){k.setFromMatrixPosition(ot.matrixWorld),V.setFromMatrixPosition(St.matrixWorld);const It=k.distanceTo(V),Dt=ot.projectionMatrix.elements,ce=St.projectionMatrix.elements,ge=Dt[14]/(Dt[10]-1),G=Dt[14]/(Dt[10]+1),dt=(Dt[9]+1)/Dt[5],mt=(Dt[9]-1)/Dt[5],ft=(Dt[8]-1)/Dt[0],R=(ce[8]+1)/ce[0],F=ge*ft,B=ge*R,X=It/(-ft+R),et=X*-ft;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(et),Q.translateZ(X),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Dt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const rt=ge+X,D=G+X,C=F-et,$=B+(It-et),st=dt*G/D*rt,xt=mt*G/D*rt;Q.projectionMatrix.makePerspective(C,$,st,xt,rt,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Z(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ot=Q.near,St=Q.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(St=p.depthFar)),P.near=w.near=T.near=ot,P.far=w.far=T.far=St,(z!==P.near||L!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,L=P.far),P.layers.mask=Q.layers.mask|6,T.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;const It=Q.parent,Dt=P.cameras;Z(P,It);for(let ce=0;ce<Dt.length;ce++)Z(Dt[ce],It);Dt.length===2?j(P,T,w):P.projectionMatrix.copy(T.projectionMatrix),ut(Q,P,It)};function ut(Q,ot,St){St===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ys*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Q){return m[Q]};let tt=null;function wt(Q,ot){if(h=ot.getViewerPose(c||r),g=ot,h!==null){const St=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let It=!1;St.length!==P.cameras.length&&(P.cameras.length=0,It=!0);for(let G=0;G<St.length;G++){const dt=St[G];let mt=null;if(f!==null)mt=f.getViewport(dt);else{const R=u.getViewSubImage(d,dt);mt=R.viewport,G===0&&(t.setRenderTargetTextures(_,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(_))}let ft=E[G];ft===void 0&&(ft=new Rn,ft.layers.enable(G),ft.viewport=new Ie,E[G]=ft),ft.matrix.fromArray(dt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(dt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(mt.x,mt.y,mt.width,mt.height),G===0&&(P.matrix.copy(ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),It===!0&&P.cameras.push(ft)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const G=u.getDepthInformation(St[0]);G&&G.isValid&&G.texture&&p.init(G,i.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let G=0;G<St.length;G++){const dt=St[G].camera;if(dt){let mt=m[dt];mt||(mt=new rd,m[dt]=mt);const ft=u.getCameraImage(dt);mt.sourceTexture=ft}}}}for(let St=0;St<y.length;St++){const It=b[St],Dt=y[St];It!==null&&Dt!==void 0&&Dt.update(It,ot,c||r)}tt&&tt(Q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const Ut=new bd;Ut.setAnimationLoop(wt),this.setAnimationLoop=function(Q){tt=Q},this.dispose=function(){}}}const Qi=new cn,u_=new re;function f_(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Jf(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(p.envMap.value=M,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),p.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(Qi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function d_(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function c(v,M){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));const y=M.program;n.updateUBOMapping(v,y);const b=t.render.frame;o[v.id]!==b&&(d(v),o[v.id]=b)}function h(v){const M=u();v.__bindingPointIndex=M;const _=s.createBuffer(),y=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=i[v.id],_=v.uniforms,y=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,S=_.length;b<S;b++){const A=Array.isArray(_[b])?_[b]:[_[b]];for(let T=0,w=A.length;T<w;T++){const E=A[T];if(f(E,b,T,y)===!0){const P=E.__offset,z=Array.isArray(E.value)?E.value:[E.value];let L=0;for(let H=0;H<z.length;H++){const N=z[H],O=x(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,P+L,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,M,_,y){const b=v.value,S=M+"_"+_;if(y[S]===void 0)return typeof b=="number"||typeof b=="boolean"?y[S]=b:y[S]=b.clone(),!0;{const A=y[S];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return y[S]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(v){const M=v.uniforms;let _=0;const y=16;for(let S=0,A=M.length;S<A;S++){const T=Array.isArray(M[S])?M[S]:[M[S]];for(let w=0,E=T.length;w<E;w++){const P=T[w],z=Array.isArray(P.value)?P.value:[P.value];for(let L=0,H=z.length;L<H;L++){const N=z[L],O=x(N),k=_%y,V=k%O.boundary,j=k+V;_+=V,j!==0&&y-j<O.storage&&(_+=y-j),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=O.storage}}}const b=_%y;return b>0&&(_+=y-b),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function p(v){const M=v.target;M.removeEventListener("dispose",p);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete o[M.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}class p_{constructor(t={}){const{canvas:e=Bp(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=Fe;let b=0,S=0,A=null,T=-1,w=null;const E=new Ie,P=new Ie;let z=null;const L=new Tt(0);let H=0,N=e.width,O=e.height,k=1,V=null,j=null;const Z=new Ie(0,0,N,O),ut=new Ie(0,0,N,O);let tt=!1;const wt=new Jl;let Ut=!1,Q=!1;const ot=new re,St=new I,It=new Ie,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function ge(){return A===null?k:1}let G=n;function dt(U,J){return e.getContext(U,J)}try{const U={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kl}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",At,!1),G===null){const J="webgl2";if(G=dt(J,U),G===null)throw dt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let mt,ft,R,F,B,X,et,rt,D,C,$,st,xt,lt,jt,vt,Kt,Zt,Ct,kt,Qt,te,Ft,ee;function q(){mt=new w1(G),mt.init(),te=new r_(G,mt),ft=new x1(G,mt,t,te),R=new s_(G,mt),ft.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),F=new A1(G),B=new Xv,X=new o_(G,mt,R,B,ft,te,F),et=new _1(_),rt=new S1(_),D=new Nm(G),Ft=new m1(G,D),C=new T1(G,D,F,Ft),$=new C1(G,C,D,F),Ct=new R1(G,ft,X),vt=new v1(B),st=new Wv(_,et,rt,mt,ft,Ft,vt),xt=new f_(_,B),lt=new Yv,jt=new Qv(mt),Zt=new p1(_,et,rt,R,$,f,l),Kt=new n_(_,$,ft),ee=new d_(G,F,ft,R),kt=new g1(G,mt,F),Qt=new E1(G,mt,F),F.programs=st.programs,_.capabilities=ft,_.extensions=mt,_.properties=B,_.renderLists=lt,_.shadowMap=Kt,_.state=R,_.info=F}q();const Pt=new h_(_,G);this.xr=Pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const U=mt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=mt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(U){U!==void 0&&(k=U,this.setSize(N,O,!1))},this.getSize=function(U){return U.set(N,O)},this.setSize=function(U,J,ct=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=U,O=J,e.width=Math.floor(U*k),e.height=Math.floor(J*k),ct===!0&&(e.style.width=U+"px",e.style.height=J+"px"),this.setViewport(0,0,U,J)},this.getDrawingBufferSize=function(U){return U.set(N*k,O*k).floor()},this.setDrawingBufferSize=function(U,J,ct){N=U,O=J,k=ct,e.width=Math.floor(U*ct),e.height=Math.floor(J*ct),this.setViewport(0,0,U,J)},this.getCurrentViewport=function(U){return U.copy(E)},this.getViewport=function(U){return U.copy(Z)},this.setViewport=function(U,J,ct,ht){U.isVector4?Z.set(U.x,U.y,U.z,U.w):Z.set(U,J,ct,ht),R.viewport(E.copy(Z).multiplyScalar(k).round())},this.getScissor=function(U){return U.copy(ut)},this.setScissor=function(U,J,ct,ht){U.isVector4?ut.set(U.x,U.y,U.z,U.w):ut.set(U,J,ct,ht),R.scissor(P.copy(ut).multiplyScalar(k).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(U){R.setScissorTest(tt=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){j=U},this.getClearColor=function(U){return U.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(U=!0,J=!0,ct=!0){let ht=0;if(U){let nt=!1;if(A!==null){const Lt=A.texture.format;nt=Lt===Yl||Lt===ql||Lt===Xl}if(nt){const Lt=A.texture.type,K=Lt===_i||Lt===ls||Lt===Bo||Lt===Ho||Lt===Gl||Lt===Wl,at=Zt.getClearColor(),Mt=Zt.getClearAlpha(),Vt=at.r,Rt=at.g,Et=at.b;K?(g[0]=Vt,g[1]=Rt,g[2]=Et,g[3]=Mt,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=Vt,x[1]=Rt,x[2]=Et,x[3]=Mt,G.clearBufferiv(G.COLOR,0,x))}else ht|=G.COLOR_BUFFER_BIT}J&&(ht|=G.DEPTH_BUFFER_BIT),ct&&(ht|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Zt.dispose(),lt.dispose(),jt.dispose(),B.dispose(),et.dispose(),rt.dispose(),$.dispose(),Ft.dispose(),ee.dispose(),st.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",it),Pt.removeEventListener("sessionend",gt),pt.stop()};function zt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const U=F.autoReset,J=Kt.enabled,ct=Kt.autoUpdate,ht=Kt.needsUpdate,nt=Kt.type;q(),F.autoReset=U,Kt.enabled=J,Kt.autoUpdate=ct,Kt.needsUpdate=ht,Kt.type=nt}function At(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function _t(U){const J=U.target;J.removeEventListener("dispose",_t),Ot(J)}function Ot(U){ae(U),B.remove(U)}function ae(U){const J=B.get(U).programs;J!==void 0&&(J.forEach(function(ct){st.releaseProgram(ct)}),U.isShaderMaterial&&st.releaseShaderCache(U))}this.renderBufferDirect=function(U,J,ct,ht,nt,Lt){J===null&&(J=Dt);const K=nt.isMesh&&nt.matrixWorld.determinant()<0,at=en(U,J,ct,ht,nt);R.setMaterial(ht,K);let Mt=ct.index,Vt=1;if(ht.wireframe===!0){if(Mt=C.getWireframeAttribute(ct),Mt===void 0)return;Vt=2}const Rt=ct.drawRange,Et=ct.attributes.position;let bt=Rt.start*Vt,ue=(Rt.start+Rt.count)*Vt;Lt!==null&&(bt=Math.max(bt,Lt.start*Vt),ue=Math.min(ue,(Lt.start+Lt.count)*Vt)),Mt!==null?(bt=Math.max(bt,0),ue=Math.min(ue,Mt.count)):Et!=null&&(bt=Math.max(bt,0),ue=Math.min(ue,Et.count));const pe=ue-bt;if(pe<0||pe===1/0)return;Ft.setup(nt,ht,at,ct,Mt);let ye,fe=kt;if(Mt!==null&&(ye=D.get(Mt),fe=Qt,fe.setIndex(ye)),nt.isMesh)ht.wireframe===!0?(R.setLineWidth(ht.wireframeLinewidth*ge()),fe.setMode(G.LINES)):fe.setMode(G.TRIANGLES);else if(nt.isLine){let Yt=ht.linewidth;Yt===void 0&&(Yt=1),R.setLineWidth(Yt*ge()),nt.isLineSegments?fe.setMode(G.LINES):nt.isLineLoop?fe.setMode(G.LINE_LOOP):fe.setMode(G.LINE_STRIP)}else nt.isPoints?fe.setMode(G.POINTS):nt.isSprite&&fe.setMode(G.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)Yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))fe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Yt=nt._multiDrawStarts,we=nt._multiDrawCounts,me=nt._multiDrawCount,_n=Mt?D.get(Mt).bytesPerElement:1,ds=B.get(ht).currentProgram.getUniforms();for(let Fn=0;Fn<me;Fn++)ds.setValue(G,"_gl_DrawID",Fn),fe.render(Yt[Fn]/_n,we[Fn])}else if(nt.isInstancedMesh)fe.renderInstances(bt,pe,nt.count);else if(ct.isInstancedBufferGeometry){const Yt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,we=Math.min(ct.instanceCount,Yt);fe.renderInstances(bt,pe,we)}else fe.render(bt,pe)};function be(U,J,ct){U.transparent===!0&&U.side===Me&&U.forceSinglePass===!1?(U.side=In,U.needsUpdate=!0,Ae(U,J,ct),U.side=fi,U.needsUpdate=!0,Ae(U,J,ct),U.side=Me):Ae(U,J,ct)}this.compile=function(U,J,ct=null){ct===null&&(ct=U),m=jt.get(ct),m.init(J),M.push(m),ct.traverseVisible(function(nt){nt.isLight&&nt.layers.test(J.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),U!==ct&&U.traverseVisible(function(nt){nt.isLight&&nt.layers.test(J.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),m.setupLights();const ht=new Set;return U.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let K=0;K<Lt.length;K++){const at=Lt[K];be(at,ct,nt),ht.add(at)}else be(Lt,ct,nt),ht.add(Lt)}),m=M.pop(),ht},this.compileAsync=function(U,J,ct=null){const ht=this.compile(U,J,ct);return new Promise(nt=>{function Lt(){if(ht.forEach(function(K){B.get(K).currentProgram.isReady()&&ht.delete(K)}),ht.size===0){nt(U);return}setTimeout(Lt,10)}mt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let W=null;function Y(U){W&&W(U)}function it(){pt.stop()}function gt(){pt.start()}const pt=new bd;pt.setAnimationLoop(Y),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(U){W=U,Pt.setAnimationLoop(U),U===null?pt.stop():pt.start()},Pt.addEventListener("sessionstart",it),Pt.addEventListener("sessionend",gt),this.render=function(U,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(J),J=Pt.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,J,A),m=jt.get(U,M.length),m.init(J),M.push(m),ot.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),wt.setFromProjectionMatrix(ot,xi,J.reversedDepth),Q=this.localClippingEnabled,Ut=vt.init(this.clippingPlanes,Q),p=lt.get(U,v.length),p.init(),v.push(p),Pt.enabled===!0&&Pt.isPresenting===!0){const Lt=_.xr.getDepthSensingMesh();Lt!==null&&Gt(Lt,J,-1/0,_.sortObjects)}Gt(U,J,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(V,j),ce=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,ce&&Zt.addToRenderList(p,U),this.info.render.frame++,Ut===!0&&vt.beginShadows();const ct=m.state.shadowsArray;Kt.render(ct,U,J),Ut===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=p.opaque,nt=p.transmissive;if(m.setupLights(),J.isArrayCamera){const Lt=J.cameras;if(nt.length>0)for(let K=0,at=Lt.length;K<at;K++){const Mt=Lt[K];le(ht,nt,U,Mt)}ce&&Zt.render(U);for(let K=0,at=Lt.length;K<at;K++){const Mt=Lt[K];Jt(p,U,Mt,Mt.viewport)}}else nt.length>0&&le(ht,nt,U,J),ce&&Zt.render(U),Jt(p,U,J);A!==null&&S===0&&(X.updateMultisampleRenderTarget(A),X.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(_,U,J),Ft.resetDefaultState(),T=-1,w=null,M.pop(),M.length>0?(m=M[M.length-1],Ut===!0&&vt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Gt(U,J,ct,ht){if(U.visible===!1)return;if(U.layers.test(J.layers)){if(U.isGroup)ct=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(J);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||wt.intersectsSprite(U)){ht&&It.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ot);const K=$.update(U),at=U.material;at.visible&&p.push(U,K,at,ct,It.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||wt.intersectsObject(U))){const K=$.update(U),at=U.material;if(ht&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),It.copy(U.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),It.copy(K.boundingSphere.center)),It.applyMatrix4(U.matrixWorld).applyMatrix4(ot)),Array.isArray(at)){const Mt=K.groups;for(let Vt=0,Rt=Mt.length;Vt<Rt;Vt++){const Et=Mt[Vt],bt=at[Et.materialIndex];bt&&bt.visible&&p.push(U,K,bt,ct,It.z,Et)}}else at.visible&&p.push(U,K,at,ct,It.z,null)}}const Lt=U.children;for(let K=0,at=Lt.length;K<at;K++)Gt(Lt[K],J,ct,ht)}function Jt(U,J,ct,ht){const nt=U.opaque,Lt=U.transmissive,K=U.transparent;m.setupLightsView(ct),Ut===!0&&vt.setGlobalState(_.clippingPlanes,ct),ht&&R.viewport(E.copy(ht)),nt.length>0&&$t(nt,J,ct),Lt.length>0&&$t(Lt,J,ct),K.length>0&&$t(K,J,ct),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function le(U,J,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ht.id]===void 0&&(m.state.transmissionRenderTarget[ht.id]=new ti(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?vi:_i,minFilter:gi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const Lt=m.state.transmissionRenderTarget[ht.id],K=ht.viewport||E;Lt.setSize(K.z*_.transmissionResolutionScale,K.w*_.transmissionResolutionScale);const at=_.getRenderTarget(),Mt=_.getActiveCubeFace(),Vt=_.getActiveMipmapLevel();_.setRenderTarget(Lt),_.getClearColor(L),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ce&&Zt.render(ct);const Rt=_.toneMapping;_.toneMapping=qi;const Et=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),m.setupLightsView(ht),Ut===!0&&vt.setGlobalState(_.clippingPlanes,ht),$t(U,ct,ht),X.updateMultisampleRenderTarget(Lt),X.updateRenderTargetMipmap(Lt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let ue=0,pe=J.length;ue<pe;ue++){const ye=J[ue],fe=ye.object,Yt=ye.geometry,we=ye.material,me=ye.group;if(we.side===Me&&fe.layers.test(ht.layers)){const _n=we.side;we.side=In,we.needsUpdate=!0,Ge(fe,ct,ht,Yt,we,me),we.side=_n,we.needsUpdate=!0,bt=!0}}bt===!0&&(X.updateMultisampleRenderTarget(Lt),X.updateRenderTargetMipmap(Lt))}_.setRenderTarget(at,Mt,Vt),_.setClearColor(L,H),Et!==void 0&&(ht.viewport=Et),_.toneMapping=Rt}function $t(U,J,ct){const ht=J.isScene===!0?J.overrideMaterial:null;for(let nt=0,Lt=U.length;nt<Lt;nt++){const K=U[nt],at=K.object,Mt=K.geometry,Vt=K.group;let Rt=K.material;Rt.allowOverride===!0&&ht!==null&&(Rt=ht),at.layers.test(ct.layers)&&Ge(at,J,ct,Mt,Rt,Vt)}}function Ge(U,J,ct,ht,nt,Lt){U.onBeforeRender(_,J,ct,ht,nt,Lt),U.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),nt.onBeforeRender(_,J,ct,ht,U,Lt),nt.transparent===!0&&nt.side===Me&&nt.forceSinglePass===!1?(nt.side=In,nt.needsUpdate=!0,_.renderBufferDirect(ct,J,ht,nt,U,Lt),nt.side=fi,nt.needsUpdate=!0,_.renderBufferDirect(ct,J,ht,nt,U,Lt),nt.side=Me):_.renderBufferDirect(ct,J,ht,nt,U,Lt),U.onAfterRender(_,J,ct,ht,nt,Lt)}function Ae(U,J,ct){J.isScene!==!0&&(J=Dt);const ht=B.get(U),nt=m.state.lights,Lt=m.state.shadowsArray,K=nt.state.version,at=st.getParameters(U,nt.state,Lt,J,ct),Mt=st.getProgramCacheKey(at);let Vt=ht.programs;ht.environment=U.isMeshStandardMaterial?J.environment:null,ht.fog=J.fog,ht.envMap=(U.isMeshStandardMaterial?rt:et).get(U.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&U.envMap===null?J.environmentRotation:U.envMapRotation,Vt===void 0&&(U.addEventListener("dispose",_t),Vt=new Map,ht.programs=Vt);let Rt=Vt.get(Mt);if(Rt!==void 0){if(ht.currentProgram===Rt&&ht.lightsStateVersion===K)return We(U,at),Rt}else at.uniforms=st.getUniforms(U),U.onBeforeCompile(at,_),Rt=st.acquireProgram(at,Mt),Vt.set(Mt,Rt),ht.uniforms=at.uniforms;const Et=ht.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Et.clippingPlanes=vt.uniform),We(U,at),ht.needsLights=gn(U),ht.lightsStateVersion=K,ht.needsLights&&(Et.ambientLightColor.value=nt.state.ambient,Et.lightProbe.value=nt.state.probe,Et.directionalLights.value=nt.state.directional,Et.directionalLightShadows.value=nt.state.directionalShadow,Et.spotLights.value=nt.state.spot,Et.spotLightShadows.value=nt.state.spotShadow,Et.rectAreaLights.value=nt.state.rectArea,Et.ltc_1.value=nt.state.rectAreaLTC1,Et.ltc_2.value=nt.state.rectAreaLTC2,Et.pointLights.value=nt.state.point,Et.pointLightShadows.value=nt.state.pointShadow,Et.hemisphereLights.value=nt.state.hemi,Et.directionalShadowMap.value=nt.state.directionalShadowMap,Et.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Et.spotShadowMap.value=nt.state.spotShadowMap,Et.spotLightMatrix.value=nt.state.spotLightMatrix,Et.spotLightMap.value=nt.state.spotLightMap,Et.pointShadowMap.value=nt.state.pointShadowMap,Et.pointShadowMatrix.value=nt.state.pointShadowMatrix),ht.currentProgram=Rt,ht.uniformsList=null,Rt}function Pe(U){if(U.uniformsList===null){const J=U.currentProgram.getUniforms();U.uniformsList=la.seqWithValue(J.seq,U.uniforms)}return U.uniformsList}function We(U,J){const ct=B.get(U);ct.outputColorSpace=J.outputColorSpace,ct.batching=J.batching,ct.batchingColor=J.batchingColor,ct.instancing=J.instancing,ct.instancingColor=J.instancingColor,ct.instancingMorph=J.instancingMorph,ct.skinning=J.skinning,ct.morphTargets=J.morphTargets,ct.morphNormals=J.morphNormals,ct.morphColors=J.morphColors,ct.morphTargetsCount=J.morphTargetsCount,ct.numClippingPlanes=J.numClippingPlanes,ct.numIntersection=J.numClipIntersection,ct.vertexAlphas=J.vertexAlphas,ct.vertexTangents=J.vertexTangents,ct.toneMapping=J.toneMapping}function en(U,J,ct,ht,nt){J.isScene!==!0&&(J=Dt),X.resetTextureUnits();const Lt=J.fog,K=ht.isMeshStandardMaterial?J.environment:null,at=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ln,Mt=(ht.isMeshStandardMaterial?rt:et).get(ht.envMap||K),Vt=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Rt=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Et=!!ct.morphAttributes.position,bt=!!ct.morphAttributes.normal,ue=!!ct.morphAttributes.color;let pe=qi;ht.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(pe=_.toneMapping);const ye=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,fe=ye!==void 0?ye.length:0,Yt=B.get(ht),we=m.state.lights;if(Ut===!0&&(Q===!0||U!==w)){const Tn=U===w&&ht.id===T;vt.setState(ht,U,Tn)}let me=!1;ht.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==we.state.version||Yt.outputColorSpace!==at||nt.isBatchedMesh&&Yt.batching===!1||!nt.isBatchedMesh&&Yt.batching===!0||nt.isBatchedMesh&&Yt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Yt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Yt.instancing===!1||!nt.isInstancedMesh&&Yt.instancing===!0||nt.isSkinnedMesh&&Yt.skinning===!1||!nt.isSkinnedMesh&&Yt.skinning===!0||nt.isInstancedMesh&&Yt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Yt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Yt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Yt.instancingMorph===!1&&nt.morphTexture!==null||Yt.envMap!==Mt||ht.fog===!0&&Yt.fog!==Lt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==vt.numPlanes||Yt.numIntersection!==vt.numIntersection)||Yt.vertexAlphas!==Vt||Yt.vertexTangents!==Rt||Yt.morphTargets!==Et||Yt.morphNormals!==bt||Yt.morphColors!==ue||Yt.toneMapping!==pe||Yt.morphTargetsCount!==fe)&&(me=!0):(me=!0,Yt.__version=ht.version);let _n=Yt.currentProgram;me===!0&&(_n=Ae(ht,J,nt));let ds=!1,Fn=!1,uo=!1;const Xe=_n.getUniforms(),Wn=Yt.uniforms;if(R.useProgram(_n.program)&&(ds=!0,Fn=!0,uo=!0),ht.id!==T&&(T=ht.id,Fn=!0),ds||w!==U){R.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Xe.setValue(G,"projectionMatrix",U.projectionMatrix),Xe.setValue(G,"viewMatrix",U.matrixWorldInverse);const Un=Xe.map.cameraPosition;Un!==void 0&&Un.setValue(G,St.setFromMatrixPosition(U.matrixWorld)),ft.logarithmicDepthBuffer&&Xe.setValue(G,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Xe.setValue(G,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,Fn=!0,uo=!0)}if(nt.isSkinnedMesh){Xe.setOptional(G,nt,"bindMatrix"),Xe.setOptional(G,nt,"bindMatrixInverse");const Tn=nt.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Xe.setValue(G,"boneTexture",Tn.boneTexture,X))}nt.isBatchedMesh&&(Xe.setOptional(G,nt,"batchingTexture"),Xe.setValue(G,"batchingTexture",nt._matricesTexture,X),Xe.setOptional(G,nt,"batchingIdTexture"),Xe.setValue(G,"batchingIdTexture",nt._indirectTexture,X),Xe.setOptional(G,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Xe.setValue(G,"batchingColorTexture",nt._colorsTexture,X));const Xn=ct.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&Ct.update(nt,ct,_n),(Fn||Yt.receiveShadow!==nt.receiveShadow)&&(Yt.receiveShadow=nt.receiveShadow,Xe.setValue(G,"receiveShadow",nt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Wn.envMap.value=Mt,Wn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&J.environment!==null&&(Wn.envMapIntensity.value=J.environmentIntensity),Fn&&(Xe.setValue(G,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&rn(Wn,uo),Lt&&ht.fog===!0&&xt.refreshFogUniforms(Wn,Lt),xt.refreshMaterialUniforms(Wn,ht,k,O,m.state.transmissionRenderTarget[U.id]),la.upload(G,Pe(Yt),Wn,X)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(la.upload(G,Pe(Yt),Wn,X),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Xe.setValue(G,"center",nt.center),Xe.setValue(G,"modelViewMatrix",nt.modelViewMatrix),Xe.setValue(G,"normalMatrix",nt.normalMatrix),Xe.setValue(G,"modelMatrix",nt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const Tn=ht.uniformsGroups;for(let Un=0,ka=Tn.length;Un<ka;Un++){const Yi=Tn[Un];ee.update(Yi,_n),ee.bind(Yi,_n)}}return _n}function rn(U,J){U.ambientLightColor.needsUpdate=J,U.lightProbe.needsUpdate=J,U.directionalLights.needsUpdate=J,U.directionalLightShadows.needsUpdate=J,U.pointLights.needsUpdate=J,U.pointLightShadows.needsUpdate=J,U.spotLights.needsUpdate=J,U.spotLightShadows.needsUpdate=J,U.rectAreaLights.needsUpdate=J,U.hemisphereLights.needsUpdate=J}function gn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,J,ct){const ht=B.get(U);ht.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),B.get(U.texture).__webglTexture=J,B.get(U.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ct,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,J){const ct=B.get(U);ct.__webglFramebuffer=J,ct.__useDefaultFramebuffer=J===void 0};const un=G.createFramebuffer();this.setRenderTarget=function(U,J=0,ct=0){A=U,b=J,S=ct;let ht=!0,nt=null,Lt=!1,K=!1;if(U){const Mt=B.get(U);if(Mt.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(G.FRAMEBUFFER,null),ht=!1;else if(Mt.__webglFramebuffer===void 0)X.setupRenderTarget(U);else if(Mt.__hasExternalTextures)X.rebindTextures(U,B.get(U.texture).__webglTexture,B.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Et=U.depthTexture;if(Mt.__boundDepthTexture!==Et){if(Et!==null&&B.has(Et)&&(U.width!==Et.image.width||U.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(U)}}const Vt=U.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(K=!0);const Rt=B.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Rt[J])?nt=Rt[J][ct]:nt=Rt[J],Lt=!0):U.samples>0&&X.useMultisampledRTT(U)===!1?nt=B.get(U).__webglMultisampledFramebuffer:Array.isArray(Rt)?nt=Rt[ct]:nt=Rt,E.copy(U.viewport),P.copy(U.scissor),z=U.scissorTest}else E.copy(Z).multiplyScalar(k).floor(),P.copy(ut).multiplyScalar(k).floor(),z=tt;if(ct!==0&&(nt=un),R.bindFramebuffer(G.FRAMEBUFFER,nt)&&ht&&R.drawBuffers(U,nt),R.viewport(E),R.scissor(P),R.setScissorTest(z),Lt){const Mt=B.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt.__webglTexture,ct)}else if(K){const Mt=J;for(let Vt=0;Vt<U.textures.length;Vt++){const Rt=B.get(U.textures[Vt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Vt,Rt.__webglTexture,ct,Mt)}}else if(U!==null&&ct!==0){const Mt=B.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mt.__webglTexture,ct)}T=-1},this.readRenderTargetPixels=function(U,J,ct,ht,nt,Lt,K,at=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=B.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&K!==void 0&&(Mt=Mt[K]),Mt){R.bindFramebuffer(G.FRAMEBUFFER,Mt);try{const Vt=U.textures[at],Rt=Vt.format,Et=Vt.type;if(!ft.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=U.width-ht&&ct>=0&&ct<=U.height-nt&&(U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+at),G.readPixels(J,ct,ht,nt,te.convert(Rt),te.convert(Et),Lt))}finally{const Vt=A!==null?B.get(A).__webglFramebuffer:null;R.bindFramebuffer(G.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(U,J,ct,ht,nt,Lt,K,at=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=B.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&K!==void 0&&(Mt=Mt[K]),Mt)if(J>=0&&J<=U.width-ht&&ct>=0&&ct<=U.height-nt){R.bindFramebuffer(G.FRAMEBUFFER,Mt);const Vt=U.textures[at],Rt=Vt.format,Et=Vt.type;if(!ft.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.bufferData(G.PIXEL_PACK_BUFFER,Lt.byteLength,G.STREAM_READ),U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+at),G.readPixels(J,ct,ht,nt,te.convert(Rt),te.convert(Et),0);const ue=A!==null?B.get(A).__webglFramebuffer:null;R.bindFramebuffer(G.FRAMEBUFFER,ue);const pe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Hp(G,pe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Lt),G.deleteBuffer(bt),G.deleteSync(pe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,J=null,ct=0){const ht=Math.pow(2,-ct),nt=Math.floor(U.image.width*ht),Lt=Math.floor(U.image.height*ht),K=J!==null?J.x:0,at=J!==null?J.y:0;X.setTexture2D(U,0),G.copyTexSubImage2D(G.TEXTURE_2D,ct,0,0,K,at,nt,Lt),R.unbindTexture()};const nn=G.createFramebuffer(),Dn=G.createFramebuffer();this.copyTextureToTexture=function(U,J,ct=null,ht=null,nt=0,Lt=null){Lt===null&&(nt!==0?(Yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=nt,nt=0):Lt=0);let K,at,Mt,Vt,Rt,Et,bt,ue,pe;const ye=U.isCompressedTexture?U.mipmaps[Lt]:U.image;if(ct!==null)K=ct.max.x-ct.min.x,at=ct.max.y-ct.min.y,Mt=ct.isBox3?ct.max.z-ct.min.z:1,Vt=ct.min.x,Rt=ct.min.y,Et=ct.isBox3?ct.min.z:0;else{const Xn=Math.pow(2,-nt);K=Math.floor(ye.width*Xn),at=Math.floor(ye.height*Xn),U.isDataArrayTexture?Mt=ye.depth:U.isData3DTexture?Mt=Math.floor(ye.depth*Xn):Mt=1,Vt=0,Rt=0,Et=0}ht!==null?(bt=ht.x,ue=ht.y,pe=ht.z):(bt=0,ue=0,pe=0);const fe=te.convert(J.format),Yt=te.convert(J.type);let we;J.isData3DTexture?(X.setTexture3D(J,0),we=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(X.setTexture2DArray(J,0),we=G.TEXTURE_2D_ARRAY):(X.setTexture2D(J,0),we=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);const me=G.getParameter(G.UNPACK_ROW_LENGTH),_n=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ds=G.getParameter(G.UNPACK_SKIP_PIXELS),Fn=G.getParameter(G.UNPACK_SKIP_ROWS),uo=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Vt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Rt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Et);const Xe=U.isDataArrayTexture||U.isData3DTexture,Wn=J.isDataArrayTexture||J.isData3DTexture;if(U.isDepthTexture){const Xn=B.get(U),Tn=B.get(J),Un=B.get(Xn.__renderTarget),ka=B.get(Tn.__renderTarget);R.bindFramebuffer(G.READ_FRAMEBUFFER,Un.__webglFramebuffer),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,ka.__webglFramebuffer);for(let Yi=0;Yi<Mt;Yi++)Xe&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,B.get(U).__webglTexture,nt,Et+Yi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,B.get(J).__webglTexture,Lt,pe+Yi)),G.blitFramebuffer(Vt,Rt,K,at,bt,ue,K,at,G.DEPTH_BUFFER_BIT,G.NEAREST);R.bindFramebuffer(G.READ_FRAMEBUFFER,null),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(nt!==0||U.isRenderTargetTexture||B.has(U)){const Xn=B.get(U),Tn=B.get(J);R.bindFramebuffer(G.READ_FRAMEBUFFER,nn),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,Dn);for(let Un=0;Un<Mt;Un++)Xe?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xn.__webglTexture,nt,Et+Un):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xn.__webglTexture,nt),Wn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tn.__webglTexture,Lt,pe+Un):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tn.__webglTexture,Lt),nt!==0?G.blitFramebuffer(Vt,Rt,K,at,bt,ue,K,at,G.COLOR_BUFFER_BIT,G.NEAREST):Wn?G.copyTexSubImage3D(we,Lt,bt,ue,pe+Un,Vt,Rt,K,at):G.copyTexSubImage2D(we,Lt,bt,ue,Vt,Rt,K,at);R.bindFramebuffer(G.READ_FRAMEBUFFER,null),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Wn?U.isDataTexture||U.isData3DTexture?G.texSubImage3D(we,Lt,bt,ue,pe,K,at,Mt,fe,Yt,ye.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(we,Lt,bt,ue,pe,K,at,Mt,fe,ye.data):G.texSubImage3D(we,Lt,bt,ue,pe,K,at,Mt,fe,Yt,ye):U.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Lt,bt,ue,K,at,fe,Yt,ye.data):U.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Lt,bt,ue,ye.width,ye.height,fe,ye.data):G.texSubImage2D(G.TEXTURE_2D,Lt,bt,ue,K,at,fe,Yt,ye);G.pixelStorei(G.UNPACK_ROW_LENGTH,me),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_n),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ds),G.pixelStorei(G.UNPACK_SKIP_ROWS,Fn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,uo),Lt===0&&J.generateMipmaps&&G.generateMipmap(we),R.unbindTexture()},this.initRenderTarget=function(U){B.get(U).__webglFramebuffer===void 0&&X.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?X.setTextureCube(U,0):U.isData3DTexture?X.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?X.setTexture2DArray(U,0):X.setTexture2D(U,0),R.unbindTexture()},this.resetState=function(){b=0,S=0,A=null,R.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}const Ad=s=>(Object.values(s).forEach(t=>t&&typeof t=="object"&&Ad(t)),Object.freeze(s)),ke=Ad({unit:1,child:{factor:.85,heightWithHat:1.124,modelScale:1.1475,radius:.16},cabin:{width:3.02*1.2,depth:3.12*1.2,height:2.09*1.2,exteriorScale:1.15*1.2},bed:{length:1.95,width:1,mattressTop:.45},lounger:{length:1.62,width:.62,height:.86},bench:{width:1.3,height:.66,depth:.29},desk:{height:.56,width:1,depth:.5},chair:{seat:.3,width:.38,depth:.26,back:.62},step:.154,railing:.95,sea:0});function Sa(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new Ee;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=Bu(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const g=Bu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bu(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Be(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Hu(s,t){if(t===pp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Sl||t===Vf){let e=s.getIndex();if(e===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Sl)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=s.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class m_ extends co{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new y_(e)}),this.register(function(e){return new M_(e)}),this.register(function(e){return new P_(e)}),this.register(function(e){return new I_(e)}),this.register(function(e){return new L_(e)}),this.register(function(e){return new S_(e)}),this.register(function(e){return new w_(e)}),this.register(function(e){return new T_(e)}),this.register(function(e){return new E_(e)}),this.register(function(e){return new __(e)}),this.register(function(e){return new A_(e)}),this.register(function(e){return new b_(e)}),this.register(function(e){return new C_(e)}),this.register(function(e){return new R_(e)}),this.register(function(e){return new x_(e)}),this.register(function(e){return new N_(e)}),this.register(function(e){return new D_(e)})}load(t,e,n,i){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Fo.extractUrlBase(t);r=Fo.resolveURL(c,this.path)}else r=Fo.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),o.manager.itemError(t),o.manager.itemEnd(t)},l=new yd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{o.parse(c,r,function(h){e(h),o.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let o;const r={},a={},l=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Rd){try{r[Se.KHR_BINARY_GLTF]=new U_(t)}catch(u){i&&i(u);return}o=JSON.parse(r[Se.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new j_(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case Se.KHR_MATERIALS_UNLIT:r[u]=new v_;break;case Se.KHR_DRACO_MESH_COMPRESSION:r[u]=new z_(o,this.dracoLoader);break;case Se.KHR_TEXTURE_TRANSFORM:r[u]=new F_;break;case Se.KHR_MESH_QUANTIZATION:r[u]=new O_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,o){n.parse(t,e,i,o)})}}function g_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Se={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class x_{constructor(t){this.parser=t,this.name=Se.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const o=e[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const o=e.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let c;const h=new Tt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ln);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Rl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new cs(h),c.distance=u;break;case"spot":c=new gm(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,o=n.json.nodes[t],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class v_{constructor(){this.name=Se.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(t,e,n){const i=[];t.color=new Tt(1,1,1),t.opacity=1;const o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],Ln),t.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",o.baseColorTexture,Fe))}return Promise.all(i)}}class __{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}}class y_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new yt(a,a)}return Promise.all(o)}}class M_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class b_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}}class S_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[];e.sheenColor=new Tt(0,0,0),e.sheenRoughness=0,e.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ln)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(e,"sheenColorMap",r.sheenColorTexture,Fe)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}}class w_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(o)}}class T_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return e.attenuationColor=new Tt().setRGB(a[0],a[1],a[2],Ln),Promise.all(o)}}class E_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class A_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(e,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return e.specularColor=new Tt().setRGB(a[0],a[1],a[2],Ln),r.specularColorTexture!==void 0&&o.push(n.assignTexture(e,"specularColorMap",r.specularColorTexture,Fe)),Promise.all(o)}}class R_{constructor(t){this.parser=t,this.name=Se.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(o)}}class C_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}}class P_{constructor(t){this.parser=t,this.name=Se.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,r)}}class I_{constructor(t){this.parser=t,this.name=Se.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,r.source,l)}}class L_{constructor(t){this.parser=t,this.name=Se.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,r.source,l)}}class N_{constructor(t){this.name=Se.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class D_{constructor(t){this.name=Se.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const x=new re,p=new I,m=new Ce,v=new I(1,1,1),M=new Cn(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(p,m,v));for(const _ in l)if(_==="_COLOR_0"){const y=l[_];M.instanceColor=new $o(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);Ve.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Rd="glTF",wo=12,Vu={JSON:1313821514,BIN:5130562};class U_{constructor(t){this.name=Se.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-wo,o=new DataView(t,wo);let r=0;for(;r<i;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===Vu.JSON){const c=new Uint8Array(t,wo+r,a);this.content=n.decode(c)}else if(l===Vu.BIN){const c=wo+r;this.body=t.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class z_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Se.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,o=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=Pl[h]||h.toLowerCase();a[u]=r[h]}for(const h in t.attributes){const u=Pl[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Gs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(f)},a,c,Ln,d)})})}}class F_{constructor(){this.name=Se.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class O_{constructor(){this.name=Se.KHR_MESH_QUANTIZATION}}class Cd extends rr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i*3+i;for(let r=0;r!==i;r++)e[r]=n[o+r];return e}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,x=g-c,p=-2*f+3*d,m=f-d,v=1-p,M=m-d+u;for(let _=0;_!==a;_++){const y=r[x+_+a],b=r[x+_+l]*h,S=r[g+_+a],A=r[g+_]*h;o[_]=v*y+M*b+p*S+m*A}return o}}const k_=new Ce;class B_ extends Cd{interpolate_(t,e,n,i){const o=super.interpolate_(t,e,n,i);return k_.fromArray(o).normalize().toArray(o),o}}const jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gu={9728:wn,9729:Sn,9984:Df,9985:sa,9986:Co,9987:gi},Wu={33071:Li,33648:pa,10497:Fi},Tc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},H_={CUBICSPLINE:void 0,LINEAR:Xo,STEP:Wo},Ec={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function V_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Re({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),s.DefaultMaterial}function ts(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function pi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function G_(s,t,e){let n=!1,i=!1,o=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);const r=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(o){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),o&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function W_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function X_(s){let t;const e=s.extensions&&s.extensions[Se.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ac(e.attributes):t=s.indices+":"+Ac(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Ac(s.targets[n]);return t}function Ac(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Il(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Y_=new re;class j_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new g_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?this.textureLoader=new Md(this.options.manager):this.textureLoader=new ym(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return ts(o,a,i),pi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=e.length;i<o;i++){const r=e[i].joints;for(let a=0,l=r.length;a<l;a++)t[r[a]].isBone=!0}for(let i=0,o=t.length;i<o;i++){const r=t[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const o=t(e[i]);o&&n.push(o)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(o,r){return n.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Se.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,r){n.load(Fo.resolveURL(e.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,o=e.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const r=Tc[i.type],a=Gs[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Be(c,r,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=Tc[i.type],c=Gs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,p;if(f&&f!==u){const m=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=e.cache.get(v);M||(x=new c(a,m*f,i.count*f/h),M=new ed(x,f/h),e.cache.add(v,M)),p=new Ko(M,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),p=new Be(x,l,g);if(i.sparse!==void 0){const m=Tc.SCALAR,v=Gs[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,y=new v(r[1],M,i.sparse.count*m),b=new c(r[2],_,i.sparse.count*l);a!==null&&(p=new Be(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,A=y.length;S<A;S++){const T=y[S];if(p.setX(T,b[S*l]),l>=2&&p.setY(T,b[S*l+1]),l>=3&&p.setZ(T,b[S*l+2]),l>=4&&p.setW(T,b[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){const e=this.json,n=this.options,o=e.textures[t].source,r=e.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(t,o,a)}loadTextureImage(t,e,n){const i=this,o=this.json,r=o.textures[t],a=o.images[e],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(o.samplers||{})[r.sampler]||{};return h.magFilter=Gu[d.magFilter]||Sn,h.minFilter=Gu[d.minFilter]||gi,h.wrapS=Wu[d.wrapS]||Fi,h.wrapT=Wu[d.wrapT]||Fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==Sn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const r=i.images[t],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){const p=new an(x);p.needsUpdate=!0,d(p)}),e.load(Fo.resolveURL(u,o.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),pi(u,r),u.userData.mimeType=r.mimeType||q_(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Se.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Se.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Se.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),t[e]=r,r})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new th,ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new sd,ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Re}loadMaterial(t){const e=this,n=this.json,i=this.extensions,o=n.materials[t];let r;const a={},l=o.extensions||{},c=[];if(l[Se.KHR_MATERIALS_UNLIT]){const u=i[Se.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,e))}else{const u=o.pbrMetallicRoughness||{};if(a.color=new Tt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ln),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Fe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}o.doubleSided===!0&&(a.side=Me);const h=o.alphaMode||Ec.OPAQUE;if(h===Ec.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ec.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==tn&&(c.push(e.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new yt(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==tn&&(c.push(e.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==tn){const u=o.emissiveFactor;a.emissive=new Tt().setRGB(u[0],u[1],u[2],Ln)}return o.emissiveTexture!==void 0&&r!==tn&&c.push(e.assignTexture(a,"emissiveMap",o.emissiveTexture,Fe)),Promise.all(c).then(function(){const u=new r(a);return o.name&&(u.name=o.name),pi(u,o),e.associations.set(u,{materials:t}),o.extensions&&ts(i,u,o),u})}createUniqueName(t){const e=ze.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[Se.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Xu(l,a,e)})}const r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=X_(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Se.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=Xu(new Ee,c,e),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(t){const e=this,n=this.json,i=this.extensions,o=n.meshes[t],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?V_(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(e.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const x=h[f],p=r[f];let m;const v=c[f];if(p.mode===jn.TRIANGLES||p.mode===jn.TRIANGLE_STRIP||p.mode===jn.TRIANGLE_FAN||p.mode===void 0)m=o.isSkinnedMesh===!0?new d0(x,v):new Bt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===jn.TRIANGLE_STRIP?m.geometry=Hu(m.geometry,Vf):p.mode===jn.TRIANGLE_FAN&&(m.geometry=Hu(m.geometry,Sl));else if(p.mode===jn.LINES)m=new _0(x,v);else if(p.mode===jn.LINE_STRIP)m=new Ql(x,v);else if(p.mode===jn.LINE_LOOP)m=new y0(x,v);else if(p.mode===jn.POINTS)m=new _a(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&W_(m,o),m.name=e.createUniqueName(o.name||"mesh_"+t),pi(m,o),p.extensions&&ts(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return o.extensions&&ts(i,u[0],o),u[0];const d=new ie;o.extensions&&ts(i,d,o),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Rn(Nt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Na(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),pi(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,o=e.joints.length;i<o;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const o=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const d=new re;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Zl(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],o=i.name?i.name:"animation_"+t,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],x=f.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let M=0,_=d.length;M<_;M++){const y=d[M],b=f[M],S=g[M],A=x[M],T=p[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const w=n._createAnimationTracks(y,b,S,A,T);if(w)for(let E=0;E<w.length;E++)m.push(w[E])}const v=new am(o,void 0,m);return pi(v,i),v})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],o=n._loadNodeShallow(t),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Y_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=e.nodes[t],r=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new id:c.length>1?h=new ie:c.length===1?h=c[0]:h=new Ve,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),pi(h,o),o.extensions&&ts(n,h,o),o.matrix!==void 0){const u=new re;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(o.mesh!==void 0&&i.meshCache.refs[o.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,o=new ie;n.name&&(o.name=i.createUniqueName(n.name)),pi(o,n),n.extensions&&ts(e,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof ci||d instanceof an)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(o),o})}_createAnimationTracks(t,e,n,i,o){const r=[],a=t.name?t.name:t.uuid,l=[];Wi[o.path]===Wi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Wi[o.path]){case Wi.weights:c=Zs;break;case Wi.rotation:c=Js;break;case Wi.translation:case Wi.scale:c=Qs;break;default:n.itemSize===1?c=Zs:c=Qs;break}const h=i.interpolation!==void 0?H_[i.interpolation]:Xo,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Wi[o.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Il(e.constructor),i=new Float32Array(e.length);for(let o=0,r=e.length;o<r;o++)i[o]=e[o]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Js?B_:Cd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function K_(s,t,e){const n=t.attributes,i=new ei;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const h=Il(Gs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const a=new I,l=new I;for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=Il(Gs[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const r=new Mi;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Xu(s,t,e){const n=t.attributes,i=[];function o(r,a){return e.getDependency("accessor",r).then(function(l){s.setAttribute(a,l)})}for(const r in n){const a=Pl[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(t.indices!==void 0&&!s.index){const r=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(r)}return Te.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Te.workingColorSpace}" not supported.`),pi(s,t),K_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?G_(s,t.targets,e):s})}const $_=new m_,Rc=new Map;function ha(s){return Rc.has(s)||Rc.set(s,$_.loadAsync(`./models/${s}.glb`)),Rc.get(s)}function Xr(s,t=!0){return new Md().loadAsync(`./models/${s}`).then(e=>(e.flipY=!1,e.colorSpace=t?Fe:Ii,e.anisotropy=4,e.needsUpdate=!0,e))}function qr(s,{cast:t=!0,receive:e=!0}={}){return s.traverse(n=>{if(!n.isMesh)return;n.castShadow=t,n.receiveShadow=e;const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)o.metalness=0,o.metalnessMap=null,o.roughness=.92,o.normalScale&&o.normalScale.set(.45,.45),o.map&&(o.map.anisotropy=4)}),s}class ua{constructor(t,{cell:e=.1,floor:n=-2,matrix:i=null,maxY:o=1/0,normals:r=!1}={}){this.maxY=o,t.updateMatrixWorld(!0);const a=[],l=new ei,c=new I;t.traverse(h=>{if(!h.isMesh)return;const u=i?new re().multiplyMatrices(i,h.matrixWorld):h.matrixWorld,d=h.geometry.attributes.position,f=h.geometry.index,g=new Float32Array(d.count*3);for(let m=0;m<d.count;m++)c.fromBufferAttribute(d,m).applyMatrix4(u),g[m*3]=c.x,g[m*3+1]=c.y,g[m*3+2]=c.z,l.expandByPoint(c);const x=f?f.count:d.count,p=new Float32Array(x*3);for(let m=0;m<x;m++){const v=f?f.getX(m):m;p[m*3]=g[v*3],p[m*3+1]=g[v*3+1],p[m*3+2]=g[v*3+2]}a.push(p)}),this.cell=e,this.floor=n,this.x0=l.min.x-e,this.z0=l.min.z-e,this.nx=Math.ceil((l.max.x-this.x0)/e)+2,this.nz=Math.ceil((l.max.z-this.z0)/e)+2,this.data=new Float32Array(this.nx*this.nz).fill(n),this.ny=r?new Float32Array(this.nx*this.nz):null;for(const h of a)for(let u=0;u<h.length;u+=9)this.raster(h,u)}raster(t,e){const n=this.cell,i=(t[e]-this.x0)/n,o=(t[e+2]-this.z0)/n,r=(t[e+3]-this.x0)/n,a=(t[e+5]-this.z0)/n,l=(t[e+6]-this.x0)/n,c=(t[e+8]-this.z0)/n,h=(a-c)*(i-l)+(l-r)*(o-c);if(Math.abs(h)<1e-9)return;let u=1;if(this.ny){const p=t[e+3]-t[e],m=t[e+4]-t[e+1],v=t[e+5]-t[e+2],M=t[e+6]-t[e],_=t[e+7]-t[e+1],y=t[e+8]-t[e+2],b=m*y-v*_,S=v*M-p*y,A=p*_-m*M;u=Math.abs(S)/(Math.hypot(b,S,A)||1)}const d=Math.max(0,Math.ceil(Math.min(i,r,l))),f=Math.min(this.nx-1,Math.floor(Math.max(i,r,l))),g=Math.max(0,Math.ceil(Math.min(o,a,c))),x=Math.min(this.nz-1,Math.floor(Math.max(o,a,c)));for(let p=g;p<=x;p++)for(let m=d;m<=f;m++){const v=((a-c)*(m-l)+(l-r)*(p-c))/h,M=((c-o)*(m-l)+(i-l)*(p-c))/h,_=1-v-M;if(v<-1e-4||M<-1e-4||_<-1e-4)continue;const y=v*t[e+1]+M*t[e+4]+_*t[e+7],b=p*this.nx+m;y>this.data[b]&&y<=this.maxY&&(this.data[b]=y,this.ny&&(this.ny[b]=u))}}at(t,e){const n=(t-this.x0)/this.cell,i=(e-this.z0)/this.cell,o=Math.floor(n),r=Math.floor(i);if(o<0||r<0||o>=this.nx-1||r>=this.nz-1)return this.floor;const a=r*this.nx+o,l=this.data,c=n-o,h=i-r,u=l[a],d=l[a+1],f=l[a+this.nx],g=l[a+this.nx+1];return Math.max(u,d,f,g)-Math.min(u,d,f,g)>.25?c<.5?h<.5?u:f:h<.5?d:g:(u*(1-c)+d*c)*(1-h)+(f*(1-c)+g*c)*h}normalY(t,e,n=.12){const i=(this.at(t+n,e)-this.at(t-n,e))/(2*n),o=(this.at(t,e+n)-this.at(t,e-n))/(2*n);return 1/Math.sqrt(1+i*i+o*o)}toTexture(){const t=new oo(this.data,this.nx,this.nz,Ra,Jn);return t.magFilter=t.minFilter=wn,t.needsUpdate=!0,t}}class Z_{constructor(t){this.ground=t,this.layers=[]}addBox({x:t,z:e,yaw:n=0,x0:i,x1:o,z0:r,z1:a,y:l,walk:c=!1,tag:h="prop"}){const u=Math.cos(n),d=Math.sin(n),f=(i+o)/2,g=(r+a)/2,x={tag:h,walk:c,y:l,cx:t+f*u+g*d,cz:e-f*d+g*u,r:Math.hypot(o-i,a-r)/2,at(p,m){const v=p-t,M=m-e,_=v*u-M*d,y=v*d+M*u;return _>=i&&_<=o&&y>=r&&y<=a?l:-1/0}};return this.layers.push(x),x}addField(t,{tag:e="prop",walk:n=!1,accept:i=()=>!0,cap:o=1/0}={}){const r=t.nx*t.cell,a=t.nz*t.cell,l={tag:e,walk:n,field:t,cx:t.x0+r/2,cz:t.z0+a/2,r:Math.hypot(r,a)/2,at(c,h){const u=t.at(c,h);return u<=t.floor||!i(c,h,u)?-1/0:Math.min(u,o)}};return this.layers.push(l),l}sample(t,e,n=1/0,i={}){let o=this.ground(t,e),r=null;for(const a of this.layers){if(Math.abs(t-a.cx)>a.r||Math.abs(e-a.cz)>a.r)continue;const l=a.at(t,e);l>o&&l<=n&&(o=l,r=a)}return i.y=o,i.layer=r,i}top(t,e){return this.sample(t,e).y}}const he=ke.cabin.exteriorScale/1.15,Wt=s=>s*he,Bn={x:Wt(-.04),y:Wt(.66),z:Wt(-.64)},J_=Wt(4.22)-Bn.y,Yr=.008,Q_={front:{wall:"front",a0:.466,a1:.91,y0:1.504,y1:1.984,d:.982},door:{wall:"front",a0:-.68,a1:-.356,y0:1.582,y1:1.924,d:.998},attic:{wall:"front",a0:-.284,a1:.146,y0:3.268,y1:3.638,d:1.043},left:{wall:"left",a0:-.906,a1:-.25,y0:1.472,y1:2.07,d:-1.593},right:{wall:"right",a0:-.902,a1:-.246,y0:1.468,y1:2.058,d:1.515}},Pd=Object.fromEntries(Object.entries(Q_).map(([s,t])=>{const e=Wt(t.a0-Yr),n=Wt(t.a1+Yr),i=Wt(t.y0-Yr),o=Wt(t.y1+Yr),r=Wt(t.d),a=t.wall!=="front",l=a?r:(e+n)/2,c=a?(e+n)/2:r,h=(i+o)/2;return[s,{name:s,wall:t.wall,w:n-e,h:o-i,x:l,y:h,z:c,ix:l-Bn.x,iy:h-Bn.y,iz:c-Bn.z}]})),Id=Wt(-.495),To={x0:Wt(-.815),x1:Wt(-.175),y0:Wt(.72),y1:Wt(2.17),z:Wt(1.03)},ks={deck:{x0:Wt(-1.55),x1:Wt(1.22),z0:Wt(1.1),z1:Wt(2.12),y:Wt(.66)},steps:[{x0:Wt(-.26),x1:Wt(.58),z0:Wt(2.08),z1:Wt(2.3),y:Wt(.495)},{x0:Wt(-.26),x1:Wt(.58),z0:Wt(2.3),z1:Wt(2.48),y:Wt(.33)},{x0:Wt(-.26),x1:Wt(.58),z0:Wt(2.48),z1:Wt(2.68),y:Wt(.165)}],walls:[[Wt(-1.86),Wt(1.8),Wt(-2.46),Wt(1.14)],[Wt(-1.42),Wt(-1.26),Wt(1.1),Wt(2.12)],[Wt(.98),Wt(1.16),Wt(1.1),Wt(2.02)],[Wt(-1.56),Wt(-.38),Wt(2),Wt(2.16)],[Wt(.74),Wt(1.22),Wt(1.86),Wt(2.04)],[Wt(-1.38),Wt(-1.23),Wt(1.9),Wt(2.04)],[Wt(.97),Wt(1.2),Wt(1.87),Wt(2.03)],[Wt(-.4),Wt(-.27),Wt(2.14),Wt(2.7)],[Wt(.59),Wt(.73),Wt(2.1),Wt(2.7)]]};function ty(s,t,e,n){const i=s.holder.position,o=5.8,r=.74,a=1.62;s.inner.traverse(O=>{if(!O.isMesh||!O.geometry.index)return;const k=O.geometry.attributes.position,V=O.geometry.index.array,j=[];for(let Z=0;Z<V.length;Z+=3){let ut=0,tt=0,wt=0;for(let Ut=0;Ut<3;Ut++)ut+=k.getX(V[Z+Ut]),tt+=k.getY(V[Z+Ut]),wt+=k.getZ(V[Z+Ut]);ut/=3,tt/=3,wt/=3,!(tt>5.8&&tt<6.36&&Math.hypot(ut,wt)>.78)&&j.push(V[Z],V[Z+1],V[Z+2])}O.geometry.setIndex(j)});const l=new ie;l.name="lighthouseGallery",l.position.set(i.x,i.y+o,i.z);const c=s.yaw+Math.atan2(.7,.72);l.rotation.y=c,t.add(l);const h=document.createElement("canvas");h.width=h.height=256;const u=h.getContext("2d");for(let O=0;O<8;O++){const k=.85+O*37%10/40;u.fillStyle=`rgb(${150*k},${104*k},${66*k})`,u.fillRect(0,O*32,256,32),u.fillStyle="rgba(50,28,12,.6)",u.fillRect(0,O*32,256,2);for(let V=0;V<12;V++)u.fillStyle="rgba(60,30,10,.12)",u.fillRect(Math.random()*256,O*32+Math.random()*30,60,1.5)}const d=new bi(h);d.colorSpace=Fe,d.wrapS=d.wrapT=Fi,d.repeat.set(3,3);const f=new Re({map:d,roughness:.9}),g=new Re({color:5914154,roughness:.85}),x=new Re({color:12168858,roughness:1}),p=new Re({color:11028538,roughness:.8}),m=(O,k,V=0,j=0,Z=0,ut=l)=>{const tt=new Bt(O,k);return tt.position.set(V,j,Z),tt.castShadow=tt.receiveShadow=!0,ut.add(tt),tt},v=new fs;v.absarc(0,0,a+.06,0,Math.PI*2);const M=new ba;M.absarc(0,0,.6,0,Math.PI*2,!0),v.holes.push(M);const _=new Pa(v,{depth:.1,bevelEnabled:!1,curveSegments:48});_.rotateX(Math.PI/2),m(_,f);const y=new Le(a+.02,1.05,.32,48,1,!0);m(y,x,0,-.26,0).material.side=Me,m(new hi(a+.06,.05,8,64).rotateX(Math.PI/2),x,0,-.05,0);for(let O=0;O<12;O++){const k=O/12*Math.PI*2,V=m(new zn(.1,.1,.85),g,Math.sin(k)*1.3,-.32,Math.cos(k)*1.3);V.rotation.order="YXZ",V.rotation.y=k,V.rotation.x=-.55}const b=.55;m(new hi(a,.04,8,72).rotateX(Math.PI/2),g,0,b,0),m(new hi(a,.022,6,72).rotateX(Math.PI/2),g,0,.16,0);const S=36,A=new Cn(new Le(.018,.018,b,6),g,S),T=new re;for(let O=0;O<S;O++){const k=O/S*Math.PI*2;T.makeTranslation(Math.sin(k)*a,b/2,Math.cos(k)*a),A.setMatrixAt(O,T)}A.castShadow=!0,l.add(A);for(let O=0;O<12;O++){const k=O/12*Math.PI*2;m(new Le(.04,.045,b+.06,8),g,Math.sin(k)*a,(b+.06)/2,Math.cos(k)*a),m(new je(.055,10,8),p,Math.sin(k)*a,b+.08,Math.cos(k)*a)}const w=new ie;w.position.set(0,0,.7),l.add(w),m(new zn(.5,.95,.06),g,0,.475,0,w),m(new zn(.4,.86,.04),p,0,.45,.03,w),m(new je(.03,8,6),new Re({color:14200928,roughness:.4}),.13,.45,.07,w),l.updateMatrixWorld(!0);const E=i.y+o,P=new I(Math.sin(c),0,Math.cos(c)),z=(O,k=0)=>new I(i.x+Math.sin(c+k)*O,E,i.z+Math.cos(c+k)*O),L=r+ke.child.radius+.04,H=a-ke.child.radius-.06;let N=null;for(let O=1.9;O<4.2&&!N;O+=.1)for(const k of[0,.15,-.15,.3,-.3,.45,-.45,.6,-.6]){const V=i.x+Math.sin(c+k)*O,j=i.z+Math.cos(c+k)*O;if(n(V,j)){N=new I(V,e(V,j),j);break}}return N||(N=new I(.2,e(.2,-6.6),-6.6)),{group:l,y:E,doorYaw:c,dir:P,entry:N,at:z,top:z(1.3,.35),exit:z(1.05,0),getTerrainHeight:()=>E,canWalk(O,k,V,j){const Z=Math.hypot(V-i.x,j-i.z);return Z>=L&&Z<=H},occludes(O){const k=Math.hypot(O.x-i.x,O.z-i.z),V=O.y-E;return V>-.4&&V<2.5&&k<.95||V<.15&&k<a+.2}}}function Kn(s,t){if(t>5.4||t<-7.2)return!1;if(t<-6)return s>-.8&&s<1.2;const e=t>3.6?-.45:-.4,n=t>3.8?.5:t>-.8?.7:.48;return Math.abs(s-e)<n}function ey(s,t,e,{cell:n=.1,R:i=13,zMax:o=17,free:r=()=>!1,stairs:a=()=>!1,surface:l=null,solid:c=t,reach:h=.85,dry:u=(d,f,g)=>g>=.03}={}){const d=-i,f=-i,g=Math.round(2*i/n),x=Math.round((o-f)/n),p=new Float32Array(g*x);for(let P=0;P<x;P++)for(let z=0;z<g;z++)p[P*g+z]=s(d+z*n,f+P*n);const m=new Uint8Array(g*x),v=3;for(let P=v;P<x-v;P++)for(let z=v;z<g-v;z++){const L=P*g+z,H=p[L],N=d+z*n,O=f+P*n;if(!u(N,O,H)||t(N,O))continue;if(Kn(N,O)||a(N,O)){m[L]=2;continue}if(r(N,O)){m[L]=1;continue}const k=(p[L+v]-p[L-v])/(2*v*n),V=(p[L+v*g]-p[L-v*g])/(2*v*n),j=Math.hypot(k,V);let Z=0;for(const ut of[1,-1,g,-g,2,-2,2*g,-2*g])Z=Math.max(Z,Math.abs(p[L+ut]-H));j<.62&&Z<.2&&(m[L]=1)}const M=new Uint8Array(g*x),y=((P,z)=>Math.round((z-f)/n)*g+Math.round((P-d)/n))(e[0],e[1]),b=[y];for(M[y]=1;b.length;){const P=b.pop();for(const z of[1,-1,g,-g]){const L=P+z;if(M[L]||!m[L])continue;const H=m[L]===2||m[P]===2?.55:.2;Math.abs(p[L]-p[P])>H||(M[L]=1,b.push(L))}}const S=new Uint8Array(g*x),A=new Float32Array(g*x),T=new Uint8Array(g*x);for(let P=2;P<x-2;P++)for(let z=2;z<g-2;z++){const L=P*g+z,H=d+z*n,N=f+P*n;A[L]=l?l(H,N):p[L]}for(let P=3;P<x-3;P++)for(let z=3;z<g-3;z++){const L=P*g+z,H=A[L],N=d+z*n,O=f+P*n;if(!u(N,O,H)||c(N,O))continue;const k=Math.min(Math.abs(A[L+1]-H),Math.abs(A[L-1]-H))/n,V=Math.min(Math.abs(A[L+g]-H),Math.abs(A[L-g]-H))/n;1/Math.sqrt(1+k*k+V*V)>.6&&(T[L]=1)}const w=[];for(let P=0;P<g*x;P++)M[P]&&(S[P]=1,w.push(P));const E=[];for(let P=-5;P<=5;P++)for(let z=-5;z<=5;z++){const L=Math.hypot(z,P);L>0&&L<=5.01&&(L<=1.5||z%2===0&&P%2===0||z===0||P===0)&&E.push([z,P,L])}for(;w.length;){const P=w.pop(),z=P%g,L=(P-z)/g;for(const[H,N,O]of E){const k=z+H,V=L+N;if(k<3||V<3||k>=g-3||V>=x-3)continue;const j=V*g+k;if(S[j]||!T[j])continue;const Z=A[j]-A[P];if(!(Z>h||Z<-1.2)){if(O>1.5){let ut=!1;for(let tt=1;tt<O;tt++){const wt=Math.round(L+N*tt/O)*g+Math.round(z+H*tt/O);if(A[wt]>Math.max(A[P],A[j])+.1||c(d+wt%g*n,f+Math.floor(wt/g)*n)){ut=!0;break}}if(ut)continue}S[j]=1,w.push(j)}}}return{H:p,S:A,seen:M,ok:m,climb:S,nx:g,nz:x,x0:d,z0:f,cell:n,canStand(P,z){const L=Math.round((P-d)/n),H=Math.round((z-f)/n);return L<0||H<0||L>=g||H>=x?!1:S[H*g+L]===1},nearStand(P,z){const L=Math.round((P-d)/n),H=Math.round((z-f)/n);for(let N=-2;N<=2;N++)for(let O=-2;O<=2;O++){const k=L+O,V=H+N;if(k>=0&&V>=0&&k<g&&V<x&&S[V*g+k])return!0}return!1},at(P,z){const L=Math.round((P-d)/n),H=Math.round((z-f)/n);if(L<0||H<0||L>=g||H>=x)return 0;const N=H*g+L;return M[N]?m[N]:0}}}const $n={uShoreT:{value:0},uShoreSun:{value:new I(-.6,.3,.7).normalize()},uShoreSunC:{value:new Tt(16767150)},uShoreSky:{value:new Tt(15260882)},uShoreDusk:{value:0},uShoreMap:{value:null},uShoreR:{value:28},uGroundAO:{value:null},uGroundR:{value:16}},Ll=`
uniform float uShoreT, uShoreR, uShoreDusk;
uniform vec3 uShoreSun, uShoreSunC, uShoreSky;
uniform sampler2D uShoreMap, uGroundAO;
uniform float uGroundR;
// 物体接地：R 接触阴影，G 草土过渡
vec2 groundAt(vec2 p){ vec2 uv = (p + uGroundR) / (2. * uGroundR); return texture2D(uGroundAO, uv).rg; }
float sHash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float sNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(sHash(i), sHash(i+vec2(1,0)), f.x), mix(sHash(i+vec2(0,1)), sHash(i+vec2(1,1)), f.x), f.y); }
// 有符号离岸距离（米，陆地为负）与水深
vec2 shoreAt(vec2 p){
  vec2 uv = (p + uShoreR) / (2. * uShoreR);
  if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return vec2(14., 4.);
  vec4 s = texture2D(uShoreMap, uv);
  return vec2(s.r * 20. - 6., s.g * 4.);
}
// 拍岸浪的进退：0 退潮 → 1 冲上沙滩
float swashPhase(vec2 p){ return fract(uShoreT * .13 + sNoise(p * .07) * 1.8 + sNoise(p * .3) * .12); }
float swashAt(vec2 p){
  float c = swashPhase(p);
  return c < .32 ? 1. - pow(1. - c / .32, 2.) : 1. - smoothstep(.32, 1., c);
}
// 浪舌：沿岸不规则地伸出
float tongue(vec2 p){ return (sNoise(p * .9 + 3.) - .5) * .55 + (sNoise(p * 2.7) - .5) * .22; }
// 细胞噪声：x 最近距离，y 胞壁距离
vec2 sCell(vec2 p, float t){
  vec2 i = floor(p), f = fract(p);
  float d1 = 8., d2 = 8.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    vec2 h = vec2(sHash(i + o), sHash(i + o + 17.3));
    h = .5 + .4 * sin(t + 6.2831 * h);
    float d = length(o + h - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return vec2(d1, d2 - d1);
}
// 泡沫蕾丝：域扭曲的多层细胞网
float lace(vec2 p, float t){
  vec2 w = vec2(sNoise(p * 1.4 + t * .15), sNoise(p * 1.4 - t * .12 + 4.)) - .5;
  vec2 q = p + w * .45;
  vec2 c1 = sCell(q * 4.2, t * .5);
  vec2 c2 = sCell(q * 9.5 + 3.1, t * .7);
  float a = 1. - smoothstep(.0, .16, c1.y);
  float b = 1. - smoothstep(.0, .2, c2.y);
  float fine = sNoise(q * 28. + t * .3);
  float web = max(a * .9, b * .55 * (.4 + .6 * a + .3));
  return clamp(web * (.7 + .5 * fine), 0., 1.);
}
// 按密度消散的泡沫：density 越高越密实
float foamWeb(vec2 p, float t, float density){
  vec2 w = vec2(sNoise(p * 1.7 + t * .1), sNoise(p * 1.7 - t * .1 + 7.)) - .5;
  vec2 w2 = vec2(sNoise(p * 5.3 + 3.), sNoise(p * 5.3 + 11.)) - .5;
  vec2 q = p + w * .7 + w2 * .12;
  vec2 c1 = sCell(q * 6.5, t * .35);
  vec2 c2 = sCell(q * 14. + 5.2, t * .5);
  float patchy = sNoise(q * 2.4 + 1.3);
  float d = density * (.65 + .7 * patchy);
  float th = .02 + d * .4;
  float a = 1. - smoothstep(th * .3, th, c1.y);
  float b = (1. - smoothstep(th * .3, th, c2.y)) * .6;
  float bub = sNoise(q * 40.);
  float froth = sNoise(q * 18. + 2.) * .6 + bub * .4;
  float solid = smoothstep(.55, .95, d) * smoothstep(.2, .55, froth + (d - .8) * .6);
  return clamp(max(max(a, b * smoothstep(.1, .4, d)), solid) * (.7 + .4 * bub) * smoothstep(.02, .15, d), 0., 1.);
}
// 焦散：两层交错的细胞光网
float caustic(vec2 p, float t){
  vec2 w = vec2(sNoise(p * 1.3 + t * .25), sNoise(p * 1.3 - t * .2 + 5.)) - .5;
  vec2 w2 = vec2(sNoise(p * 3.7 - t * .3), sNoise(p * 3.7 + t * .3 + 2.)) - .5;
  vec2 q = p + w * .8 + w2 * .18;
  float a = sCell(q * 2.6 + vec2(t * .12, t * .05), t * .9).y;
  float b = sCell(mat2(.6, .8, -.8, .6) * q * 3.7 - vec2(t * .1, -t * .08), t * 1.1).y;
  float ca = exp(-a * 16.), cb = exp(-b * 14.);
  float vary = .45 + .9 * sNoise(p * .9 + t * .1);
  return clamp((ca * .7 + cb * .35 + ca * cb * 1.2) * vary, 0., 1.4);
}
`;function qu(s,t,e,n){const i=new Float32Array(t*t).fill(1e6);for(let o=0;o<t*t;o++)s[o]===n&&(i[o]=0);for(let o=0;o<2;o++){const r=o?-1:1;for(let a=0;a<t;a++)for(let l=0;l<t;l++){const c=o?t-1-l:l,h=o?t-1-a:a,u=h*t+c,d=(f,g,x)=>{f>=0&&g>=0&&f<t&&g<t&&(i[u]=Math.min(i[u],i[g*t+f]+x))};d(c-r,h,e),d(c,h-r,e),d(c-r,h-r,e*1.414),d(c+r,h-r,e*1.414)}}return i}function ny(s,t,e,n){let i=s;for(let o=0;o<n;o++){const r=new Float32Array(t*t),a=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=i[l*t+Math.min(t-1,Math.max(0,c+u))];r[l*t+c]=h/(2*e+1)}for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=r[Math.min(t-1,Math.max(0,l+u))*t+c];a[l*t+c]=h/(2*e+1)}i=a}return i}function Ld(s){const e=$n.uGroundR.value,n=2*e/512,i=new Float32Array(512*512),o=new Float32Array(512*512);for(const l of s){const c=Math.cos(l.yaw||0),h=Math.sin(l.yaw||0),u=l.hx,d=l.hz??l.hx,f=l.soft??.5,g=Math.hypot(u,d)+f*2.2,x=Math.max(0,Math.floor((l.x-g+e)/n)),p=Math.min(511,Math.ceil((l.x+g+e)/n)),m=Math.max(0,Math.floor((l.z-g+e)/n)),v=Math.min(511,Math.ceil((l.z+g+e)/n));for(let M=m;M<=v;M++)for(let _=x;_<=p;_++){const y=-e+(_+.5)*n-l.x,b=-e+(M+.5)*n-l.z,S=Math.abs(y*c-b*h),A=Math.abs(y*h+b*c),T=l.round?(Math.hypot(S/u,A/d)-1)*Math.min(u,d):Math.hypot(Math.max(S-u,0),Math.max(A-d,0)),w=M*512+_,E=(1-Nt.smoothstep(T,-.05,f))*(l.k??1);i[w]=Math.max(i[w],E),l.soil&&(o[w]=Math.max(o[w],(1-Nt.smoothstep(T,0,f*2))*l.soil))}}const r=new Uint8Array(512*512*4);for(let l=0;l<512*512;l++)r[l*4]=i[l]*255,r[l*4+1]=o[l]*255,r[l*4+3]=255;const a=new oo(r,512,512,Pn);a.magFilter=a.minFilter=Sn,a.needsUpdate=!0,$n.uGroundAO.value=a}function iy(s){$n.uGroundAO.value||Ld([]);const t=512,e=$n.uShoreR.value,n=2*e/t,i=new Uint8Array(t*t);for(let f=0;f<t;f++)for(let g=0;g<t;g++){const x=-e+(g+.5)*n,p=-e+(f+.5)*n;i[f*t+g]=s.at(x,p)>0?1:0}const o=qu(i,t,n,1),r=qu(i,t,n,0),a=new Float32Array(t*t);for(let f=0;f<t*t;f++)a[f]=i[f]?-r[f]:o[f];const l=ny(a,t,3,3),c=f=>f<=0?0:.02+3.9*(1-Math.exp(-f*.075)),h=new Uint8Array(t*t*4);for(let f=0;f<t*t;f++){const g=l[f];h[f*4]=Nt.clamp(Math.round((g+6)/20*255),0,255),h[f*4+1]=Math.round(c(g)/4*255),h[f*4+3]=255}const u=new oo(h,t,t,Pn);return u.magFilter=u.minFilter=Sn,u.wrapS=u.wrapT=Li,u.needsUpdate=!0,$n.uShoreMap.value=u,{at:(f,g)=>{const x=Nt.clamp(Math.floor((f+e)/n),0,t-1),p=Nt.clamp(Math.floor((g+e)/n),0,t-1);return l[p*t+x]},depthOf:c}}const ar={uPaintFill:{value:new Tt(.05,.07,.09)},uPaintWarm:{value:new Tt(1,.95,.86)}},Nd=`
uniform vec3 uPaintFill, uPaintWarm;
float pHash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float pNoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(pHash(i), pHash(i+vec3(1,0,0)), f.x), mix(pHash(i+vec3(0,1,0)), pHash(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(pHash(i+vec3(0,0,1)), pHash(i+vec3(1,0,1)), f.x), mix(pHash(i+vec3(0,1,1)), pHash(i+vec3(1,1,1)), f.x), f.y), f.z); }
vec3 paintGrade(vec3 c, vec3 tint, float tintK, float lift, float sat){
  float l = dot(c, vec3(.299, .587, .114));
  vec3 g = mix(vec3(l), c, sat);
  g = max(g, 0.);
  // 抬升暗部并压缩对比
  float nl = lift + (1. - lift) * pow(clamp(l, 0., 1.), .9);
  g *= nl / max(l, .004);
  g = mix(g, tint * nl / max(dot(tint, vec3(.299,.587,.114)), .01), tintK);
  return min(g, vec3(1.2));
}
`,Ua=`
{
  float pl = dot(outgoingLight, vec3(.299, .587, .114));
  float al = max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
  float shade = 1. - smoothstep(.15, .9, pl / al);
  outgoingLight += diffuseColor.rgb * uPaintFill * (.35 + shade);
}
`,Yu={wood:{tint:12094050,tintK:.22,lift:.045,sat:1,blur:.7},drift:{tint:11832422,tintK:.25,lift:.04,sat:1,blur:.6},stone:{tint:13351066,tintK:.22,lift:.045,sat:1,blur:.6},palm:{tint:11901546,tintK:.1,lift:.035,sat:.95,blur:.5},chair:{tint:14731432,tintK:.14,lift:.04,sat:.9,blur:.5},soft:{tint:14205088,tintK:.15,lift:.05,sat:.95,blur:.8}};function za(s,t){const e=Yu[t]||Yu.soft;Object.assign(s.uniforms,ar,{uTint:{value:new Tt(e.tint)},uGrade:{value:new Ie(e.tintK,e.lift,e.sat,e.blur)}}),s.vertexShader=`varying vec3 vPaintW;
`+s.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vPaintW = (modelMatrix * vec4(transformed, 1.)).xyz;`),s.fragmentShader=`varying vec3 vPaintW; uniform vec3 uTint; uniform vec4 uGrade;
`+Nd+s.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        vec4 sampledDiffuseColor = texture2D(map, vMapUv, uGrade.w);
        diffuseColor *= sampledDiffuseColor;
      #endif
      {
        vec3 c = paintGrade(diffuseColor.rgb, uTint, uGrade.x, uGrade.y, uGrade.z);
        float br = pNoise(vPaintW * vec3(3., 5., 3.)) * .6 + pNoise(vPaintW * 11.) * .4;
        c *= .93 + .14 * br;
        c *= mix(vec3(1.), uPaintWarm, .35);
        ${t==="wood"?"float grey = 1. - smoothstep(.02, .12, c.r - c.b); c = mix(c, c * vec3(1.12, 1.02, .86), grey * .8);":""}
        diffuseColor.rgb = c;
      }
    `).replace("#include <opaque_fragment>",Ua+`
#include <opaque_fragment>`)}function cr(s,t){return!s.isMeshStandardMaterial||s.userData.painted||(s.userData.painted=t,s.roughnessMap=null,s.roughness=.95,s.metalness=0,s.normalScale&&s.normalScale.set(.3,.3),s.aoMap&&(s.aoMapIntensity=.5),s.onBeforeCompile=e=>za(e,t),s.customProgramCacheKey=()=>"paint-v8-"+t,s.needsUpdate=!0),s}function Dd(s,t){return s.traverse(e=>{if(e.isMesh)for(const n of Array.isArray(e.material)?e.material:[e.material])cr(n,t)}),s}function ju(s,t=!1){s.roughnessMap=null,s.roughness=.95,s.normalScale&&s.normalScale.set(.2,.2),s.onBeforeCompile=e=>{Object.assign(e.uniforms,$n,ar),e.vertexShader=`varying vec3 vSandW; varying vec3 vSandN;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`varying vec3 vSandW; varying vec3 vSandN;
`+Ll+Nd+e.fragmentShader.replace("#include <map_fragment>",`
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
        float sandM = ${t?"1.":"max(clamp(warm * 1.6, 0., 1.) * low * flat_, edgeS)"};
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
        float cleanK = ${t?"0.":"(1. - smoothstep(.12, .3, vSandW.y)) * (1. - smoothstep(1.6, 3.2, -sd))"};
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
        // 岩石与其余地表：暖调石灰岩，提亮暗部
        vec3 rockC = paintGrade(base, vec3(.62, .52, .4), .2, .05, 1.0);
        rockC *= .92 + .16 * (sNoise(sp * 2.2 + vSandW.y * 1.7) * .6 + sNoise(sp * 7. + vSandW.y * 5.) * .4);
        // 朝上的岩面覆一层柔和苔藓
        float mossN = sNoise(sp * 1.8 + 5.) * .65 + sNoise(sp * 6.) * .35;
        float moss = ${t?"0.":"smoothstep(.55, .9, normalize(vSandN).y) * smoothstep(.45, .7, mossN) * smoothstep(.4, .8, vSandW.y) * (1. - sandM)"};
        rockC = mix(rockC, vec3(.2, .3, .08) * (.85 + .3 * mossN), moss * .55);
        diffuseColor.rgb = mix(rockC, sandC, sandM);
        // 草地微纹理与斑驳光影
        float grassM = ${t?"0.":"smoothstep(-.06, .0, base.g - base.r) * smoothstep(.0, .04, base.g - base.b) * smoothstep(.35, .6, vSandW.y) * smoothstep(.5, .8, normalize(vSandN).y)"};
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
        float soilM = ${t?"0.":"gao.g * smoothstep(.3, .7, sNoise(sp * 2.5 + 4.)) * (1. - sandM * .6)"};
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.3, .24, .13), vec3(.22, .32, .09), sNoise(sp * 5.)), soilM * .45);
        float contact = ${t?"0.":"gao.r"};

        // 湿沙带与冲滩浪
        float sw = swashAt(sp);
        float edgeN = (sNoise(sp * 1.1) - .5) * .5 + (sNoise(sp * 4.) - .5) * .12;
        float inland = -sd + edgeN * .5 + tongue(sp);
        float lowH = 1. - smoothstep(.1, .26, vSandW.y + (macro - .5) * .04);
        float wet = (1. - smoothstep(.5, 1.9, inland)) * lowH;
        wet = max(wet, (1. - smoothstep(.0, .1, vSandW.y)) * (1. - smoothstep(1., 2.5, inland)));
        float reach = mix(-.1, .65, sw);
        float wash = ${t?"0.":"(1. - smoothstep(reach - .12, reach + .04, inland)) * (1. - smoothstep(.08, .15, vSandW.y + (macro - .5) * .03)) * step(-.5, vSandW.y)"};
        float wetM = ${t?".35":"wet * max(sandM, .35 * lowH)"};
        diffuseColor.rgb *= mix(vec3(1.), vec3(.68, .6, .52), wetM * .85);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.8, .95, .95), wash * .6);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, .4, wetM * .9);
        roughnessFactor = mix(roughnessFactor, .12, wash);
      `).replace("#include <normal_fragment_maps>",`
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
        }
      `).replace("#include <opaque_fragment>",`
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
          float film = ${t?"0.":"(1. - smoothstep(.35, 1.45, inland)) * lowH * (.7 + .3 * (1. - smoothstep(.35, 1., phS))) * (.8 + .2 * sNoise(sp * 2.5))"} ;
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
          if (${t?"false":"lowH > .01 && inland < 1. && sDist < 30."}) {
            vec2 fp = sp + normalize(sp + 1e-3) * sw * .25;
            float dens = wash * (front * 1.1 * (1. - recede * .5) + .6 * (1. - smoothstep(0., .7, behind)) * (1. - recede * .4));
            // 退潮后留在湿沙上慢慢变稀、消散的泡沫网
            float left = recede * (1. - smoothstep(.35, .9, ph2)) * (1. - smoothstep(.5, .75, inland)) * smoothstep(-.2, .1, inland) * step(-.5, vSandW.y);
            float rd = left * .5 * (.5 + .5 * sNoise(sp * 1.8));
            float dd0 = max(dens, rd);
            if (dd0 > .01) foam = foamWeb(fp, uShoreT, dd0) * (.55 + .45 * smoothstep(0., .5, dd0)) * (1. - smoothstep(14., 30., sDist));
          }
          foam = max(foam, ${t?"0.":"residue * (1. - smoothstep(.08, .15, vSandW.y))"});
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
        ${Ua}
        outgoingLight *= mix(vec3(1.), vec3(.55, .5, .5), contact * .75);
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>"sand-v10"+t,s.needsUpdate=!0}function sy(s,t,e){const n=iy(e),i=(u,d)=>-n.depthOf(Math.max(0,n.at(u,d)))-.02;t.updateMatrixWorld(!0),t.traverse(u=>{if(!u.isMesh)return;for(const w of Array.isArray(u.material)?u.material:[u.material])ju(w);const d=u.geometry.attributes.position,f=new I,g=u.matrixWorld.clone().invert();for(let w=0;w<d.count;w++){if(f.fromBufferAttribute(d,w).applyMatrix4(u.matrixWorld),f.y>=.12)continue;const E=n.at(f.x,f.z),P=i(f.x,f.z)-.06*Nt.smoothstep(E,0,.6);if(f.y<0)f.y=Math.min(f.y,P);else if(E>-.8){const z=.004-E*.14,L=Nt.smoothstep(E,-.8,-.1)*(1-Nt.smoothstep(f.y,.06,.12));f.y=Nt.lerp(f.y,Math.min(f.y,Math.max(P,z)),L)}f.applyMatrix4(g),d.setXYZ(w,f.x,f.y,f.z)}d.needsUpdate=!0;const x=u.geometry,p=x.attributes.normal,m=x.index,v=w=>Math.round(d.getX(w)*2e3)+","+Math.round(d.getY(w)*2e3)+","+Math.round(d.getZ(w)*2e3),M=new Array(d.count),_=new Map,y=new Uint8Array(d.count);for(let w=0;w<d.count;w++)M[w]=v(w),f.fromBufferAttribute(d,w).applyMatrix4(u.matrixWorld),y[w]=f.y<.5&&p.getY(w)>.3?1:0;const b=new I,S=new I,A=new I,T=m?m.count:d.count;for(let w=0;w<T;w+=3){const E=m?m.getX(w):w,P=m?m.getX(w+1):w+1,z=m?m.getX(w+2):w+2;if(!(!y[E]&&!y[P]&&!y[z])&&(b.fromBufferAttribute(d,E),S.fromBufferAttribute(d,P),A.fromBufferAttribute(d,z),A.sub(S),b.sub(S),A.cross(b),!(A.y<=0)))for(const L of[E,P,z]){let H=_.get(M[L]);H||_.set(M[L],H=new I),H.add(A)}}for(let w=0;w<d.count;w++){if(!y[w])continue;const E=_.get(M[w]);if(!E||E.lengthSq()===0||(b.copy(E).normalize(),b.y<.6))continue;f.fromBufferAttribute(d,w).applyMatrix4(u.matrixWorld);const P=1-Nt.smoothstep(f.y,.3,.5);S.fromBufferAttribute(p,w).lerp(b,P).normalize(),p.setXYZ(w,S.x,S.y,S.z)}p.needsUpdate=!0,u.geometry.computeBoundingSphere()});const o=56,r=220,a=new mn(o,o,r,r).rotateX(-Math.PI/2),l=a.attributes.position;for(let u=0;u<l.count;u++){const d=l.getX(u),f=l.getZ(u),g=n.at(d,f);let x=i(d,f);const p=e.at(d,f);g<=0&&(x=Math.min(-.04,p-.12)),x+=Math.sin(d*1.3+f*.7)*.015*Math.min(1,Math.max(0,g)),l.setY(u,x)}a.computeVertexNormals();const c=new Re({color:14729360,roughness:1});ju(c,!0);const h=new Bt(a,c);return h.name="seabed",h.receiveShadow=!0,s.add(h),{shore:n,bed:h}}function oy(s){return Dd(s,"drift")}function ry(s,t){s.updateMatrixWorld(!0);const e=[],n=new I;s.traverse(r=>{if(!r.isMesh)return;const a=r.geometry.attributes.position;for(let l=0;l<a.count;l++)n.fromBufferAttribute(a,l).applyMatrix4(r.matrixWorld),n.y>t+.1&&e.push(n.x,n.y,n.z)});const i=[];for(let r=0;r<e.length;r+=3){const a=e[r],l=e[r+1],c=e[r+2];if(l<t+.2)continue;let h=i.find(u=>Math.hypot(u.sx/u.n-a,u.sz/u.n-c)<.45);h||i.push(h={sx:0,sz:0,n:0}),h.sx+=a,h.sz+=c,h.n++}const o=[];for(const r of i){if(r.n<20)continue;let a=r.sx/r.n,l=r.sz/r.n;const c=[];for(let v=0;v<e.length;v+=3)Math.hypot(e[v]-a,e[v+2]-l)<.5&&c.push([e[v],e[v+1],e[v+2]]);const h=c.filter(v=>v[1]>t+.2);let u=1/0,d=-1/0,f=1/0,g=-1/0,x=-1/0;for(const[v,M,_]of h)u=Math.min(u,v),d=Math.max(d,v),f=Math.min(f,_),g=Math.max(g,_),x=Math.max(x,M);a=(u+d)/2,l=(f+g)/2;const p=c.filter(v=>v[1]>t+.12).map(v=>Math.hypot(v[0]-a,v[2]-l)).sort((v,M)=>v-M),m=p[Math.floor(p.length*.98)];o.push({x:a,z:l,radius:m,topY:x})}return o.sort((r,a)=>r.z-a.z||r.x-a.x)}function ay(s,t){const{nx:e,nz:n,data:i}=s,o=new Float32Array(i.length);for(let r=0;r<n;r++)for(let a=0;a<e;a++){const l=[];for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){const u=a+h,d=r+c;if(u<0||d<0||u>=e||d>=n)continue;const f=i[d*e+u];f>t-.12&&f<t+.08&&l.push(f)}if(!l.length){o[r*e+a]=t;continue}l.sort((c,h)=>c-h),o[r*e+a]=l[Math.floor(l.length*.7)]}return(r,a)=>{const l=Nt.clamp((r-s.x0)/s.cell,0,e-1.001),c=Nt.clamp((a-s.z0)/s.cell,0,n-1.001),h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,g=u*e+h;return(o[g]*(1-d)+o[g+1]*d)*(1-f)+(o[g+e]*(1-d)+o[g+e+1]*d)*f}}function cy(s,t,e,n){s.updateMatrixWorld(!0);const i=new I,o=new Map,r=.25;s.traverse(l=>{if(!l.isMesh)return;const c=l.geometry.attributes.position;for(let h=0;h<c.count;h++){if(i.fromBufferAttribute(c,h).applyMatrix4(l.matrixWorld),i.y>e+.1||i.y<-.1)continue;const u=Math.floor(i.z/r),d=o.get(u)||{x0:1/0,x1:-1/0};d.x0=Math.min(d.x0,i.x),d.x1=Math.max(d.x1,i.x),o.set(u,d)}});const a=[];for(const[l,c]of o){const h=(l+.5)*r;if(!(h<t.z0-.2||h>t.z1))for(const u of[-1,1]){const d=u<0?c.x0:c.x1,f=u<0?t.x0:t.x1;if((d-f)*u<.02||n(d+u*.2,h)<.05)continue;const g=f+u*.16;if((d-g)*u<.01)continue;const x=Math.min(d,g),p=Math.max(d,g);a.push({type:"box",x:(x+p)/2,z:h,yaw:0,hx:(p-x)/2,hz:r/2,ox:0,oz:0,tag:"pierSide",standable:!0,pad:.04})}}return a}class ui{constructor(){this.parts=[]}add(t,e,n=0,i=0,o=0,r=0,a=0,l=0,c=1,h=c,u=c){let d=t.index?t.toNonIndexed():t.clone();for(const m of Object.keys(d.attributes))m!=="position"&&m!=="normal"&&d.deleteAttribute(m);d.attributes.normal||d.computeVertexNormals();const f=new re().compose(new I(n,i,o),new Ce().setFromEuler(new cn(r,a,l,"YXZ")),new I(c,h,u));d.applyMatrix4(f);const g=new Tt(e),x=d.attributes.position.count,p=new Float32Array(x*3);for(let m=0;m<x;m++)p[m*3]=g.r,p[m*3+1]=g.g,p[m*3+2]=g.b;return d.setAttribute("color",new Be(p,3)),this.parts.push(d),this}box(t,e,n,i,o,r,a,l=0,c=0,h=0){return this.add(new zn(t,e,n),i,o,r,a,c,l,h)}cyl(t,e,n,i,o,r,a,l=12,c=0,h=0,u=0){return this.add(new Le(t,e,n,l),i,o,r,a,c,h,u)}ball(t,e,n,i,o,r=1,a=1,l=1,c=10){return this.add(new je(t,c,Math.max(4,c>>1)),e,n,i,o,0,0,0,r,a,l)}tube(t,e,n,i=16,o=5){const r=new ad(t.map(a=>new I(...a)));return this.add(new sh(r,i,e,o,!1),n)}coil(t,e,n,i,o,r,a,l,c=0){const h=[],u=Math.ceil(o*14);for(let d=0;d<=u;d++){const f=d/u,g=f*o*Math.PI*2,x=i+Math.sin(g*3)*c;h.push([t+Math.cos(g)*x,e+f*o*r+Math.sin(g*2)*c,n+Math.sin(g)*x])}return this.tube(h,a,l,u*2,5)}build(t="soft",{cast:e=!0,side:n=fi}={}){const i=Sa(this.parts),o=new Re({vertexColors:!0,roughness:.95,side:n});cr(o,t);const r=new Bt(i,o);return r.castShadow=e,r.receiveShadow=!0,r}}function ly(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.15,"rgba(255,255,255,.55)"),e.addColorStop(.4,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new bi(s);return n.colorSpace=Fe,n}let Cc=null;function wa(s,t,e=.4){Cc||(Cc=ly());const n=new li(new yi({map:Cc,color:s,transparent:!0,opacity:e,blending:Qe,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n.renderOrder=7,n}function hy(s,t,e,n,i=1){s.cyl(.07*i,.08*i,.025*i,4864560,t,e,n,8),s.cyl(.012*i,.09*i,.07*i,4864560,t,e+.21*i,n,8),s.cyl(.085*i,.085*i,.018*i,10122308,t,e+.17*i,n,8);for(let l=0;l<4;l++){const c=l*Math.PI/2+Math.PI/4;s.box(.012*i,.16*i,.012*i,4864560,t+Math.cos(c)*.065*i,e+.09*i,n+Math.sin(c)*.065*i)}s.add(new hi(.025*i,.006*i,5,12),4864560,t,e+.265*i,n);const a=new Bt(new Le(.055*i,.055*i,.15*i,8),new tn({color:16760944,toneMapped:!1}));return a.position.set(t,e+.09*i,n),a}const Ku=`
float fh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(fh(i), fh(i+vec2(1,0)), f.x), mix(fh(i+vec2(0,1)), fh(i+vec2(1,1)), f.x), f.y); }
float ff(vec2 p){ return fn(p)*.55 + fn(p*2.1+3.)*.3 + fn(p*4.3+7.)*.15; }
`;function $u(s,t){const e=new _m,n=new mn(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position),e.setAttribute("uv",n.attributes.uv);const i=new Float32Array(s*4);for(let o=0;o<s;o++)i.set(t(o),o*4);return e.setAttribute("aI",new $o(i,4)),e.instanceCount=s,e}function uy(){const s=new ie;s.name="campfireFx";let t=31;const e=()=>(t=t*16807%2147483647)/2147483647,n={uT:{value:0},uDusk:{value:0},uBoost:{value:0},uBurst:{value:9}},i=new Ne({uniforms:n,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uT, uDusk; varying vec3 vP; varying vec3 vN; ${Ku}
      void main(){
        vec2 q = vP.xz * 22. + vP.y * 10.;
        float n = ff(q);
        float pulse = .65 + .35 * fn(vP.xz * 6. + uT * 1.3);
        float hot = smoothstep(.45, .7, n) * pulse;
        float r = 1. - smoothstep(.1, .36, length(vP.xz));
        vec3 c = mix(vec3(.06, .035, .03), vec3(1.6, .38, .06), hot * (.35 + .65 * r));
        c += vec3(1., .6, .2) * smoothstep(.65, .85, n) * r * .6;
        gl_FragColor = vec4(c * (.8 + .3 * max(vN.y, 0.)), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new ui;for(let _=0;_<46;_++){const y=e()*6.28,b=Math.sqrt(e())*.3;o.add(new sr(.03+e()*.025,0),16777215,Math.cos(y)*b,.15+(.3-b)*.2+e()*.02,Math.sin(y)*b,e()*3,e()*3,0,1.2,.7,1)}const r=o.build();r.material=i,r.castShadow=!1,s.add(r);const a=new ui;for(let _=0;_<5;_++){const y=_/5*Math.PI*2+.3,b=new Le(.03,.038,.32,8);b.translate(0,.16,0),a.add(b,_%2?4863530:5914672,Math.cos(y)*.26,.17,Math.sin(y)*.26,0,-y+Math.PI,-1.15)}const l=a.build("drift");s.add(l);const c=new Ne({uniforms:n,transparent:!0,depthWrite:!1,side:Me,vertexShader:`attribute vec4 aI; uniform float uT, uBoost; varying vec2 vUv; varying vec4 vI;
      void main(){
        vUv = uv; vI = aI;
        vec3 c = vec3(cos(aI.x) * aI.y, .15, sin(aI.x) * aI.y);
        vec4 mv = modelViewMatrix * vec4(c, 1.);
        float h = aI.z * (.88 + .12 * sin(uT * 7. + aI.x * 3.) + .06 * sin(uT * 13. + aI.w));
        h *= 1. + uBoost * .55;
        float w = aI.z * .42 * (1. + uBoost * .25);
        vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
        mv.xyz += vec3(position.x * w, 0., 0.) + up * (position.y + .5) * h;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform float uT, uDusk; varying vec2 vUv; varying vec4 vI; ${Ku}
      void main(){
        float y = vUv.y, x = (vUv.x - .5) * 2.;
        float sd = vI.w;
        float n = ff(vec2(vUv.x * 2.5 + sd, y * 2.2 - uT * 2.6));
        float n2 = ff(vec2(vUv.x * 5. + sd * 2., y * 4. - uT * 3.8));
        x += (n - .5) * 1.1 * y + sin(uT * 3. + sd) * .12 * y;
        float width = pow(1. - y, .7) * (.7 + .3 * n) * smoothstep(-.1, .18, y);
        float body = 1. - smoothstep(width * .35, width + .03, abs(x));
        float lick = smoothstep(.28, .6, n2 + (1. - y) * .5);
        float a = body * lick * smoothstep(0., .18, y) * (1. - smoothstep(.7, 1., y));
        float core = smoothstep(.35, 1., body) * (1. - smoothstep(.1, .7, y));
        vec3 c = mix(vec3(1.1, .22, .03), vec3(1.4, .62, .12), smoothstep(.15, .7, core + (1. - y) * .25));
        c = mix(c, vec3(1.6, 1.2, .6), smoothstep(.7, 1., core) * .5);
        gl_FragColor = vec4(c, a * .62);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new Bt($u(11,_=>[_*2.4,_===0?0:.05+e()*.14,_===0?.8:.38+e()*.32,e()*20]),c);h.frustumCulled=!1,h.renderOrder=4,s.add(h);const u=new Ne({uniforms:n,transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`attribute vec4 aI; uniform float uT, uDusk, uBoost, uBurst; varying vec2 vUv; varying float vA;
      void main(){
        vUv = uv;
        float k = fract(uT * (.28 + aI.y * .25) + aI.x);
        vec3 p = vec3(cos(aI.z) * .15, .3, sin(aI.z) * .15);
        p.y += k * (1.0 + aI.w * 1.1) * (1. + uBoost * .6);
        p.x += k * k * .7 + sin(k * 9. + aI.x * 30.) * .08 * k;
        p.z += k * k * .45 + cos(k * 7. + aI.z) * .07 * k;
        vA = smoothstep(0., .08, k) * (1. - k) * (.6 + .4 * sin(uT * 17. + aI.x * 50.)) * mix(.75, 1.3, uDusk) * (1. + uBoost * .8);
        if (uBurst < 1.6) {
          float bt = uBurst * (.7 + aI.y * .6);
          vec3 bp = vec3(cos(aI.z) * bt * .45, .3 + bt * (1.6 + aI.w) - bt * bt * .9, sin(aI.z) * bt * .45);
          float bw = 1. - smoothstep(.8, 1.6, uBurst);
          p = mix(p, bp, bw);
          vA = max(vA, bw * 1.4);
        }
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        mv.xy += position.xy * (.05 + aI.y * .03) * (1. - k * .5);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec2 vUv; varying float vA;
      void main(){ float r = length(vUv - .5) * 2.; float a = pow(max(0., 1. - r), 1.5) * vA; gl_FragColor = vec4(vec3(3., 1.3, .4) * a, a);
        #include <colorspace_fragment>
      }`}),d=new Bt($u(40,()=>[e(),e(),e()*6.28,e()]),u);d.frustumCulled=!1,d.renderOrder=6,s.add(d);const f=document.createElement("canvas");f.width=f.height=64;const g=f.getContext("2d");for(let _=0;_<7;_++){const y=_*2.4,b=_?9:0,S=32+Math.cos(y)*b,A=32+Math.sin(y)*b,T=_?16:22,w=g.createRadialGradient(S,A,0,S,A,T);w.addColorStop(0,"rgba(255,255,255,.55)"),w.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=w,g.fillRect(0,0,64,64)}const x=new bi(f);x.colorSpace=Fe;const p=[];for(let _=0;_<12;_++){const y=new li(new yi({map:x,color:14210256,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));y.renderOrder=5,s.add(y),p.push({m:y,o:_/12,a:e()*6.28,b:e()})}const m=wa(16747066,1.6,.3);m.position.y=.4,s.add(m);const v=new Bt(new mn(3.2,3.2).rotateX(-Math.PI/2),new tn({map:m.material.map,color:16747066,transparent:!0,opacity:.2,blending:Qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));v.position.y=.06,v.renderOrder=3,s.add(v);const M=new cs(16747066,3,7,1.5);return M.position.y=.75,s.add(M),{group:s,light:M,dusk:0,stoked:-99,stoke(){this.stoked=n.uT.value},get boost(){return n.uBoost.value},update(_){n.uT.value=_,n.uDusk.value=this.dusk;const y=_-this.stoked,b=y<0?0:Nt.smoothstep(y,0,.4)*(1-Nt.smoothstep(y,6,8.5));n.uBoost.value=b,n.uBurst.value=y<0?9:y;const S=1+Math.sin(_*11)*.08+Math.sin(_*7.3)*.07+Math.sin(_*17.1)*.04;M.intensity=(1.4+this.dusk*7+b*3)*S,m.material.opacity=(.16+this.dusk*.4+b*.2)*S,m.scale.setScalar(1.3+this.dusk*1.4+b*.6),v.material.opacity=(.08+this.dusk*.3+b*.12)*S;for(const A of p){const T=(_*.12+A.o)%1;A.m.position.set(T*T*1.2+Math.sin(T*7+_*.6)*.12*T,.85+T*1.8,T*T*.8+Math.cos(T*6+_*.5)*.1*T),A.m.scale.setScalar(.22+T*.6),A.m.material.rotation=A.a+_*.2,A.m.material.opacity=Nt.smoothstep(T,0,.12)*(1-Nt.smoothstep(T,.4,1))*(this.dusk?.22:.26),A.m.material.color.setHex(this.dusk?14725288:14473428)}}}}const fy=["island_base","coconut_palm","wooden_cabin_open","wooden_pier","lighthouse","bench","campfire","campfire_log","lounge_chair"];function Ud(s="rgba(255,255,255,1)"){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,s),n.addColorStop(.4,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new bi(t);return i.colorSpace=Fe,i}const lr=Ud,Zu=`
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.16;
        float gust = sin(uWind*1.1 + ph) * .7 + sin(uWind*2.3 + ph*1.7) * .3;
        transformed.x += gust * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(3.8, 6.2, position.y) * smoothstep(.3, 1.8, length(position.xz - vec2(.45, .39)));
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7 + ph) * .07 * leaf;
        transformed.x += sin(uWind*2.1 + position.z*2.4 + ph) * .05 * leaf;
`;function dy(s,t){s.traverse(e=>{if(!e.isMesh)return;e.material=e.material.clone(),e.material.userData={},cr(e.material,"palm"),e.material.customProgramCacheKey=()=>"palm-v8",e.material.onBeforeCompile=i=>{za(i,"palm"),i.uniforms.uWind=t,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Zu)};const n=new xd({depthPacking:Gf,map:e.material.alphaTest>0?e.material.map:null,alphaTest:e.material.alphaTest,side:e.material.side});n.onBeforeCompile=i=>{i.uniforms.uWind=t,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Zu)},n.customProgramCacheKey=()=>"palm-depth-v9",e.customDepthMaterial=n})}async function py(s){const t=Object.fromEntries(await Promise.all(fy.map(async W=>[W,await ha(W)]))),e=new ie;e.name="island",s.add(e);const n=qr(t.island_base.scene);e.add(n);const i=new ua(n,{cell:.08}),o=sy(e,n,i),r=[],a={};function l(W,{x:Y,z:it,yaw:gt=0,scale:pt=1,sink:Gt=.01,foot:Jt=.8}){const le=qr(t[W].scene);Dd(le,{wooden_cabin_open:"wood",lighthouse:"stone",bench:"wood",campfire:"stone",campfire_log:"drift",lounge_chair:"chair"}[W]||"soft");const $t=new ie;$t.name=W,typeof pt=="number"?le.scale.setScalar(pt):le.scale.set(...pt),$t.add(le),$t.updateMatrixWorld(!0);const Ge=new ei().setFromObject(le);le.position.y-=Ge.min.y;const Ae=Ge.getSize(new I);$t.rotation.y=gt;const Pe=Math.cos(gt),We=Math.sin(gt);let en=1/0;for(let gn=-2;gn<=2;gn++)for(let un=-2;un<=2;un++){const nn=gn/2*Ae.x/2*Jt,Dn=un/2*Ae.z/2*Jt,U=i.at(Y+nn*Pe+Dn*We,it-nn*We+Dn*Pe);U>-1&&(en=Math.min(en,U))}$t.position.set(Y,en-Gt,it),e.add($t),$t.updateMatrixWorld(!0);const rn={holder:$t,inner:le,size:Ae,x:Y,z:it,yaw:gt};return a[W]=rn,rn}const c=(W,Y,it,gt=0,pt=0,Gt={})=>r.push({type:"box",x:W.x,z:W.z,yaw:W.yaw,hx:Y,hz:it,ox:gt,oz:pt,...Gt}),h=oy(qr(t.wooden_pier.scene)),u=new ie;u.add(h);const d=1.35,f=12.4,g=i.at(0,f-3.8)+.1;u.position.set(0,g-d,f),e.add(u),u.updateMatrixWorld(!0);const x=new ua(u,{cell:.05}),p={x0:-.95,x1:.95,z0:f-3.75,z1:f+3.45},m=ry(u,g),v=.24;for(const W of m)r.push({type:"circle",x:W.x,z:W.z,r:W.radius+v,topY:W.topY,tag:"pierPost"});const M=ay(x,g);r.push(...cy(u,p,g,(W,Y)=>i.at(W,Y)));const _=l("lighthouse",{x:-2,z:-8,yaw:.25,sink:.25,foot:.6});r.push({type:"circle",x:-2,z:-8,r:1.12});const y=l("wooden_cabin_open",{x:6,z:.9,yaw:-.5,scale:ke.cabin.exteriorScale,sink:.08,foot:.75});a.wooden_cabin=y,y.holder.name="wooden_cabin";const b=(W,Y,it)=>new I(W,Y,it).applyMatrix4(y.holder.matrixWorld);y.holder.updateMatrixWorld(!0);const S=b(.16*he,0,2.8*he);y.holder.position.y=i.at(S.x,S.z)-.1,y.holder.updateMatrixWorld(!0);const A=document.createElement("canvas");A.width=512,A.height=256;const T=A.getContext("2d");T.fillStyle="#9c8a72",T.fillRect(0,0,512,256);for(let W=0;W<4;W++)for(let Y=-(W%2)*40;Y<512;Y+=80){const it=190+(Y*7+W*31)%24;T.fillStyle=`rgb(${it},${it-22},${it-50})`,T.beginPath(),T.roundRect(Y+4,W*64+4,72,56,18),T.fill()}const w=new bi(A);w.colorSpace=Fe,w.wrapS=w.wrapT=Fi,w.repeat.set(3,1);const E=new Bt(new zn(3.5*he,1.4,3.62*he),new Re({map:w,roughness:1}));E.position.set(-.03*he,-.66,-.66*he),E.scale.set(.97,1,.97),cr(E.material,"stone"),E.material.onBeforeCompile=W=>{za(W,"stone"),W.fragmentShader=W.fragmentShader.replace("diffuseColor.rgb = c;","c *= mix(vec3(.62, .66, .52), vec3(.9, .88, .84), smoothstep(-.3, .1, vPaintW.y - "+y.holder.position.y.toFixed(3)+`));
diffuseColor.rgb = c;`)},E.material.customProgramCacheKey=()=>"plinth-v9",E.receiveShadow=!0,y.holder.add(E);const P=new Bt(new zn(2.6*he,1.2,.95*he),E.material);P.position.set(-.18*he,-.5,1.58*he),P.receiveShadow=!0,y.holder.add(P),y.inner.traverse(W=>{W.isMesh&&(W.material.side=Me)});for(const[W,Y,it,gt]of ks.walls)c(y,(Y-W)/2,(gt-it)/2,(W+Y)/2,(it+gt)/2);const z=y.holder.position.y,L=b(Id,ks.deck.y,1.5*he),H=l("campfire",{x:-4.4,z:7.2,scale:.74,sink:.02,foot:.7});r.push({type:"circle",x:H.x,z:H.z,r:.7,tag:"campfire"}),H.inner.traverse(W=>{if(!W.isMesh||!W.geometry.index)return;const Y=W.geometry.attributes.position,it=W.geometry.index.array,gt=[];for(let pt=0;pt<it.length;pt+=3){let Gt=0,Jt=0,le=0;for(let $t=0;$t<3;$t++)Gt+=Y.getX(it[pt+$t]),Jt+=Y.getY(it[pt+$t]),le+=Y.getZ(it[pt+$t]);Jt/3<.03&&Math.hypot(Gt/3,le/3)>.62||gt.push(it[pt],it[pt+1],it[pt+2])}W.geometry.setIndex(gt)});{const W=new I;let Y=0;H.inner.traverse(it=>{if(!it.isMesh||!it.geometry.index)return;const gt=it.geometry.attributes.position,pt=it.geometry.index.array;for(let Gt=0;Gt<pt.length;Gt+=3)W.fromBufferAttribute(gt,pt[Gt]).applyMatrix4(it.matrixWorld),Y=Math.max(Y,Math.hypot(W.x-H.x,W.z-H.z))}),r.find(it=>it.tag==="campfire").r=Math.max(.7,Y)+.06}const N=uy();N.group.position.copy(H.holder.position),e.add(N.group);const O=-5.9,k=6.2,V=Math.atan2(H.x-O,H.z-k),j=l("campfire_log",{x:O,z:k,yaw:V,scale:[.76,.66,.66],sink:.01});c(j,j.size.x/2+.03,j.size.z/2+.03,0,0,{standable:!0});const Z=l("bench",{x:2.6,z:7.4,yaw:-.15,scale:[ke.bench.width/2,ke.bench.height/1.206,ke.bench.depth/.948],sink:.005});c(Z,Z.size.x/2+.04,Z.size.z/2+.04,0,0,{standable:!0}),c(Z,Z.size.x/2,.03,0,-.13,{low:!0});const ut=ke.lounger,tt=l("lounge_chair",{x:5.6,z:7,yaw:-.3,scale:[ut.width/1.052,ut.height/1.276,ut.length/1.65],sink:.005});c(tt,tt.size.x/2+.05,tt.size.z/2+.05);const wt=(()=>{const it=Math.cos(tt.yaw),gt=Math.sin(tt.yaw),pt=tt.x+-.78*it+-.12*gt,Gt=tt.z- -.78*gt+-.12*it;let Jt=1/0;for(const[le,$t]of[[0,0],[.18,.14],[-.18,.14],[.18,-.14],[-.18,-.14]])Jt=Math.min(Jt,i.at(pt+le,Gt+$t));return r.push({type:"circle",x:pt,z:Gt,r:.24,tag:"sideTable"}),{x:pt,y:Jt,z:Gt}})(),Ut={value:0},Q=[[9.6,5.6,.95,.5],[9.3,-3,.9,2.1],[-8.2,4.8,1.02,-.8],[-7.4,-.4,.9,1.5],[3.6,-5.4,.95,-2.2],[-6.4,-5.6,.86,.9]];qr(t.coconut_palm.scene);const ot=[];for(const[W,Y,it,gt]of Q){const pt=new ie,Gt=t.coconut_palm.scene.clone(!0);Gt.scale.setScalar(it),Gt.position.set(-.45*it,0,-.39*it),pt.add(Gt),pt.rotation.y=gt;let Jt=1/0;for(const[$t,Ge]of[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]])Jt=Math.min(Jt,i.at(W+$t,Y+Ge));pt.position.set(W,Jt-.08,Y),dy(Gt,Ut),e.add(pt),ot.push(pt),pt.updateMatrixWorld(!0);const le=new I;for(const[$t,Ge]of[[0,.45],[.45,.95]]){let Ae=1/0,Pe=-1/0,We=1/0,en=-1/0;Gt.traverse(rn=>{if(!rn.isMesh)return;const gn=rn.geometry.attributes.position;for(let un=0;un<gn.count;un++){le.fromBufferAttribute(gn,un).applyMatrix4(rn.matrixWorld);const nn=(le.y-pt.position.y)/it;nn<$t||nn>=Ge||Math.hypot(le.x-W,le.z-Y)>.9*it||(Ae=Math.min(Ae,le.x),Pe=Math.max(Pe,le.x),We=Math.min(We,le.z),en=Math.max(en,le.z))}}),Ae!==1/0&&r.push({type:"circle",x:(Ae+Pe)/2,z:(We+en)/2,r:Math.max(Pe-Ae,en-We)/2+.04,tag:"palm"})}}const St=new li(new yi({map:Ud(),color:16769184,transparent:!0,opacity:.5,blending:Qe,depthWrite:!1}));St.position.set(_.x,_.holder.position.y+6.7,_.z),St.scale.set(2.4,2.4,1),e.add(St);{const W=[],Y=(gt,pt,Gt,Jt={})=>W.push({x:gt.x,z:gt.z,yaw:gt.yaw,hx:pt,hz:Gt,...Jt}),it=(gt,pt,Gt,Jt,le)=>{const $t=b(gt,0,pt);W.push({x:$t.x,z:$t.z,yaw:y.yaw,hx:Gt,hz:Jt,...le})};it(-.03*he,-.66*he,1.8*he,1.85*he,{soft:.8,soil:1}),it(-.18*he,1.6*he,1.4*he,.5*he,{soft:.6,soil:.8}),it(.16*he,2.4*he,.5*he,.3*he,{soft:.35,k:.7}),Y(_,1.6,1.6,{round:!0,soft:.8,soil:1}),Y(H,.6,.6,{round:!0,soft:.45,k:.8}),Y(j,j.size.x/2,j.size.z/2,{soft:.35}),Y(Z,Z.size.x/2,Z.size.z/2,{soft:.3,k:.7}),Y(tt,tt.size.x/2,tt.size.z/2,{soft:.35,k:.65}),W.push({x:wt.x,z:wt.z,hx:.2,round:!0,soft:.25,k:.6});for(const[gt,pt,Gt]of Q)W.push({x:gt,z:pt,hx:.3*Gt,round:!0,soft:.7,soil:1});for(const gt of m)W.push({x:gt.x,z:gt.z,hx:gt.radius,round:!0,soft:.35});W.push({x:0,z:f,hx:1,hz:3.6,soft:.5,k:.8});for(let gt=-11;gt<11;gt+=.5)for(let pt=-11;pt<11;pt+=.5){const Gt=i.at(pt,gt);if(Gt<.1)continue;let Jt=0;for(const[le,$t]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])Jt=Math.max(Jt,i.at(pt+le,gt+$t)-Gt);Jt>.25&&i.normalY(pt,gt,.12)>.8&&W.push({x:pt,z:gt,hx:.15,round:!0,soft:.4,k:.45,soil:.5})}Ld(W)}function It(W,Y){return W>p.x0&&W<p.x1&&Y>p.z0&&Y<p.z1}const Dt=[];for(let W=-7.5;W<=.5;W+=.1){let Y=0,it=0;for(let gt=-.3;gt<=.31;gt+=.1)for(const pt of[-.6,-.4,-.2])Y+=i.at(pt,W+gt),it++;Dt.push(Y/it)}function ce(W){const Y=Nt.clamp((W+7.5)/.1,0,Dt.length-1.001),it=Math.floor(Y);return Dt[it]+(Dt[it+1]-Dt[it])*(Y-it)}function ge(W,Y){const it=i.at(W,Y);if(Y<-.4&&Y>-6.8&&Kn(W,Y)){const gt=Nt.smoothstep(-Y,.4,.9)*(1-Nt.smoothstep(-Y,6.2,6.8));return it+(ce(Y)-it)*gt}return It(W,Y)?Math.max(it,M(W,Y)):it}const G=new Z_(ge),dt=(W,Y,it)=>G.addBox({x:y.x,z:y.z,yaw:y.yaw,x0:W.x0,x1:W.x1,z0:W.z0,z1:W.z1,y:z+W.y,tag:Y,walk:it});dt(ks.deck,"porch",!0);for(const W of ks.steps)dt(W,"steps",!0);const mt=(W,Y,it={})=>{W.userData.standable=Y;const gt=new ua(W,{cell:.04,floor:-5,maxY:it.maxY??1/0});return G.addField(gt,{tag:Y,accept:it.accept,cap:it.cap})};mt(j.holder,"log"),Z.holder.userData.standable="bench",G.addBox({x:Z.x,z:Z.z,yaw:Z.yaw,x0:-.62,x1:.62,z0:-.08,z1:.14,y:Z.holder.position.y+.35,tag:"bench"}),mt(_.holder,"lighthouseBase",{maxY:_.holder.position.y+2.1,accept:(W,Y)=>Math.hypot(W-_.x,Y-_.z)>1}),G.addField(x,{tag:"pier",cap:g+.06,accept:(W,Y,it)=>!It(W,Y)&&it>g-.12&&it<g+.1&&Math.abs(W)<1.6});const ft={};function R(W,Y){return G.sample(W,Y,1/0,ft).y}const F=(W,Y)=>G.sample(W,Y,1/0,ft).layer,B=Math.cos(y.yaw),X=Math.sin(y.yaw),et=(W,Y)=>{const it=W-y.x,gt=Y-y.z,pt=it*B-gt*X,Gt=it*X+gt*B;return pt>-.9*he&&pt<1.2*he&&Gt>2.6*he&&Gt<3.4*he},rt=(W,Y)=>{const it=F(W,Y);return it?it.walk:et(W,Y)};function D(W,Y,it=ke.child.radius,gt=!1){for(const pt of r)if(!(gt&&pt.standable))if(pt.type==="circle"){if(Math.hypot(W-pt.x,Y-pt.z)<pt.r+it)return!0}else{const Gt=W-pt.x,Jt=Y-pt.z,le=Math.cos(pt.yaw),$t=Math.sin(pt.yaw),Ge=Gt*le-Jt*$t-pt.ox,Ae=Gt*$t+Jt*le-pt.oz,Pe=pt.low?Math.min(it,.06):it,We=pt.pad||0;if(Math.abs(Ge)<pt.hx+Pe+We&&Math.abs(Ae)<pt.hz+Pe+We)return!0}return!1}const C=(W,Y)=>D(W,Y,ke.child.radius,!0);function $(W,Y,it,gt){for(const pt of m){const Gt=pt.radius+v+ke.child.radius+.002;if(Math.hypot(it-pt.x,gt-pt.z)>=Gt)continue;const Jt=Math.hypot(it-W,gt-Y);let le=W-pt.x,$t=Y-pt.z;const Ge=Math.hypot(le,$t)||1;le/=Ge,$t/=Ge;let Ae=-$t,Pe=le;const We=it-W,en=gt-Y;let rn=Ae*We+Pe*en;Math.abs(rn)<Jt*.3&&(rn=-Math.sign(pt.x)*Ae),rn<0&&(Ae=-Ae,Pe=-Pe);let gn=W+Ae*Jt-pt.x,un=Y+Pe*Jt-pt.z;const nn=Math.hypot(gn,un)||1,Dn=Math.max(Gt,nn);return[pt.x+gn/nn*Dn,pt.z+un/nn*Dn]}return null}const st=ke.sea+.14,xt=1.15;function lt(W,Y,it=R(W,Y)){if(It(W,Y))return it>=.03;const gt=F(W,Y);return gt&&gt.tag==="pier"?it>=.03:!(it<st||it<.4&&-o.shore.at(W,Y)<xt)}function jt(W,Y,it=i.at(W,Y)){if(It(W,Y)||It(W,Y+.3)||Kn(W,Y)||rt(W,Y)||F(W,Y))return!1;for(let gt=0;gt<8;gt++){const pt=gt/8*Math.PI*2,Gt=W+Math.cos(pt)*.14,Jt=Y+Math.sin(pt)*.14;if(!(Kn(Gt,Jt)||rt(Gt,Jt))&&i.at(Gt,Jt)-it>.13)return!0}return!1}const vt=ey(R,(W,Y)=>D(W,Y)||F(W,Y)&&!rt(W,Y)||jt(W,Y),[0,7.5],{free:(W,Y)=>It(W,Y)||It(W,Y+.3),stairs:rt,solid:C,dry:lt}),Kt=.85;function Zt(W,Y){let it=R(W,Y);for(let gt=0;gt<6;gt++){const pt=gt/6*Math.PI*2,Gt=R(W+Math.cos(pt)*.1,Y+Math.sin(pt)*.1);Gt>it&&(it=Gt)}return it}function Ct(W,Y,it,gt){const pt=R(W,Y),Gt=R(it,gt);if(!lt(it,gt,Gt)&&(lt(W,Y,pt)||Gt<=pt)||C(it,gt))return!1;if(It(it,gt)&&It(W,Y)&&Math.abs(Gt-pt)<.15)return!0;const Jt=rt(it,gt)||rt(W,Y),le=Kn(it,gt)||Kn(W,Y)||Jt,$t=Gt-pt,Ge=Jt?.26:le?.55:ke.step+.06;if($t>Ge)return!1;const Ae=F(it,gt),Pe=F(W,Y);if(Ae&&!Ae.walk&&(!Pe||Pe!==Ae)&&$t>.05||D(it,gt)&&!(Pe&&Ae===Pe)&&!(Pe&&!Ae)&&!D(W,Y))return!1;if(vt.at(it,gt))return $t>-(le?.55:.3)||(!!Pe||!vt.at(W,Y)||vt.climber)&&$t>-2.5;const en=!vt.at(W,Y)||!!Pe||D(W,Y)||vt.climber;if(!vt.canStand(it,gt)){if(!en)return!1;if(!vt.canStand(W,Y)&&vt.nearStand(it,gt)&&$t<.1)return!0;if($t>.04||$t<-2.5)return!1;const rn=it-W,gn=gt-Y,un=Math.hypot(rn,gn)||1;for(const nn of[.1,.2,.3,.4,.5]){const Dn=it+rn/un*nn,U=gt+gn/un*nn;if(C(Dn,U))return!1;if(vt.canStand(Dn,U)){const J=R(Dn,U);return lt(Dn,U,J)&&J<=pt+.2&&J>pt-2.5}}return!1}return!en&&!Jt?!1:$t>-2.5}function kt(W,Y,it,gt,pt,Gt){if(C(it,gt))return!1;const Jt=R(it,gt);return It(it,gt)&&It(W,Y)&&Jt<=pt+.15?!0:lt(it,gt,Jt)?!vt.at(it,gt)&&!vt.canStand(it,gt)?Jt>pt+.05||Jt<Gt-2.5||D(it,gt)?!1:vt.nearStand(it,gt):!(Jt>pt+.15||Jt>Gt+Kt||D(it,gt)&&Zt(it,gt)>pt+.15||Jt<Gt-(vt.climber?2.5:1.6)||D(it,gt,0)&&!F(it,gt)&&!D(W,Y,0)):!1}const Qt=W=>{const Y=W.y-_.holder.position.y;return Y>-1&&Y<8.3&&Math.hypot(W.x-_.x,W.z-_.z)<(Y<2||Y>5.4&&Y<6.6?1.9:1.2)},te=W=>{const Y=W.y-y.holder.position.y;if(Y<=-1||Y>=4.8*he)return!1;const it=W.x-y.x,gt=W.z-y.z,pt=Math.cos(y.yaw),Gt=Math.sin(y.yaw),Jt=(it*pt-gt*Gt)/he,le=(it*Gt+gt*pt)/he,$t=Y/he>2.2;return Math.abs(Jt)<($t?2.2:1.95)&&le>($t?-2.9:-2.55)&&le<($t?2.45:1.25)},Ft=[[.02,0,.42],[.01,-.11,.33],[-.02,-.33,.27],[-.07,-.48,.24],[-.13,-.6,.22],[-.19,-.62,.2],[-.26,-.58,.19],[-.4,-.5,.3],[-.3,-.5,.4],[-.2,-.46,.4]],ee=Q.map(([W,Y,it,gt],pt)=>({x:W,z:Y,s:it,y:ot[pt].position.y,c:Math.cos(gt),n:Math.sin(gt)}));function q(W,Y){const it=(W.y-Y.y)/Y.s;if(it<-1||it>7.2)return 1/0;const gt=Nt.clamp(it/.5-.25,0,Ft.length-1.001),pt=Math.floor(gt),Gt=gt-pt,Jt=Ft[pt],le=Ft[pt+1],$t=(Jt[0]+(le[0]-Jt[0])*Gt)*Y.s,Ge=(Jt[1]+(le[1]-Jt[1])*Gt)*Y.s,Ae=Y.x+$t*Y.c+Ge*Y.n,Pe=Y.z-$t*Y.n+Ge*Y.c,We=Math.hypot(W.x-Ae,W.z-Pe),en=(Jt[2]+(le[2]-Jt[2])*Gt)*Y.s+.12;return it>4&&it<6.6?We-1.6*Y.s:We-en}function Pt(W,Y){if(W.y<i.at(W.x,W.z)+.2||Qt(W)&&!(Y&&Qt(Y))||te(W)&&!(Y&&te(Y)))return!0;for(const it of ee){if(Math.abs(W.x-it.x)>3||Math.abs(W.z-it.z)>3)continue;const gt=q(W,it);if(!(gt>=0)){if(Y){const pt=q(Y,it);if(pt<0&&gt>=pt-.01)continue}return!0}}return!1}function zt(W,Y){if(It(W,Y)||Kn(W,Y))return!1;const it=i.at(W,Y);return it>.02&&it<.42&&Y>3.5}function qt(W,Y){if(It(W,Y)&&Y>f)return new I(0,0,1);if(i.at(W,Y)>1)return null;let it=null,gt=99;for(let pt=0;pt<32;pt++){const Gt=pt/32*Math.PI*2,Jt=Math.sin(Gt),le=Math.cos(Gt);for(let $t=.3;$t<3;$t+=.15)if(i.at(W+Jt*$t,Y+le*$t)<-.02){$t<gt&&i.at(W+Jt*($t+4),Y+le*($t+4))<-.02&&(gt=$t,it=new I(Jt,0,le));break}}return it}const At=ty(_,e,(W,Y)=>R(W,Y),(W,Y)=>!!vt.at(W,Y));function _t(W){Ut.value=W,N.update(W),St.material.opacity=(N.dusk?.95:.4)+Math.sin(W*1.5)*.1,St.scale.setScalar(N.dusk?3.6:2.4)}function Ot(W,Y,it){(!vt.at(W,Y)||R(W,Y)>it+.15)&&(vt.climber||(vt.climbBase=it),vt.climber=!0)}function ae(W,Y){if(!(!vt.climber||!vt.at(W,Y))){if(R(W,Y)<vt.climbBase+.12){vt.climber=!1;return}for(let it=0;it<8;it++){const gt=it/8*Math.PI*2;if(!vt.at(W+Math.cos(gt)*.6,Y+Math.sin(gt)*.6))return}vt.climber=!1}}return{group:e,base:n,terrain:i,beach:o,props:a,palms:Q,palmHolders:ot,isSand:zt,pier:u,pierRect:p,pierPosts:m,deckY:g,cabinDoor:L,cabinLocal:b,campfire:H,log:j,bench:Z,lounger:tt,sideTable:wt,lamp:St,occludes:Pt,getTerrainHeight:R,baseHeight:ge,surfaceAt:(W,Y)=>It(W,Y)||F(W,Y)?R(W,Y):i.at(W,Y),canWalk:Ct,canAir:kt,onLanded:Ot,onGround:ae,slideAround:$,dry:lt,nav:vt,colliders:r,surfaces:G,layerAt:F,solid:C,gallery:At,wind:Ut,fire:N,onPier:It,seaDirection:qt,update:_t}}const lh={morning:{label:"清晨",sun:[-.62,.38,.72],sunColor:16769208,sunI:2.35,hemiSky:13624570,hemiGround:11770488,hemiI:1.4,top:4165586,horizon:15654863,cloud:16774372,cloudShade:11122904,shallow:6477508,mid:2535104,deep:2058408,exposure:1,fill:[.035,.05,.07]},noon:{label:"正午",sun:[-.35,.8,.5],sunColor:16774108,sunI:2.4,hemiSky:13166335,hemiGround:11969150,hemiI:1.45,top:3903448,horizon:14085364,cloud:16777215,cloudShade:11453668,shallow:7005394,mid:2538699,deep:2059440,exposure:1.02,fill:[.03,.05,.065]},dusk:{label:"黄昏",sun:[-.98,.12,-.18],sunColor:16752736,sunI:2.5,hemiSky:15249588,hemiGround:9071216,hemiI:1.2,top:4082830,horizon:16163956,cloud:16758928,cloudShade:9071258,shallow:7245468,mid:4876946,deep:2899568,exposure:1.05,dusk:1,fill:[.05,.035,.05]}},Ju=`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;function my(s,t){const e={uTime:{value:0},uDusk:{value:0},uSun:{value:new I},uSunColor:{value:new Tt},uTop:{value:new Tt},uHorizon:{value:new Tt},uCloud:{value:new Tt},uShallow:{value:new Tt},uMid:{value:new Tt},uCloudShade:{value:new Tt},uDeep:{value:new Tt},...$n},n=new Bt(new je(400,48,24),new Ne({uniforms:e,side:In,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }",fragmentShader:`
        uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uCloud, uCloudShade; varying vec3 vDir;
        ${Ju}
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0., 1.);
          vec3 c = mix(uHorizon, uTop, pow(smoothstep(0., .38, h), .6));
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
          c = mix(c, uHorizon, (1. - smoothstep(0., .06, abs(d.y))) * .6);
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));n.renderOrder=-10,n.frustumCulled=!1,s.add(n);const i=(()=>{const m=new mn(2,2,220,220);m.rotateX(-Math.PI/2);const v=m.attributes.position,M=_=>{const y=Math.abs(_);return Math.sign(_)*(y*34+Math.pow(y,4)*386)};for(let _=0;_<v.count;_++)v.setXYZ(_,M(v.getX(_)),0,M(v.getZ(_)));return m.computeBoundingSphere(),m})(),o=`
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
  `,r=new Bt(i,new Ne({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime; varying vec3 vW;
      ${Ll}
      ${o}
      void main(){
        vec4 w = modelMatrix*vec4(position,1.);
        float sd = shoreAt(w.xz).x;
        float amp = smoothstep(.6, 4., sd) * (1. - smoothstep(30., 70., length(w.xz)));
        w.y += swell(w.xz, uTime, sd).x * amp * .8;
        w.y += surfH(fract(surfPh(w.xz, sd, uTime))) * .07 * surfM(sd) * smoothstep(.4, 1.6, sd);
        vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uMid, uDeep, uCloud;
      varying vec3 vW;
      ${Ju}
      ${Ll}
      ${o}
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

        float alpha = 1. - trans * .5;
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
        vec3 foamC = mix(vec3(1.,.99,.96), vec3(.98,.74,.58), uDusk);
        c = mix(c, foamC, foam*.9);
        alpha = max(alpha, foam * .9 * smoothstep(-.05, .15, sd));

        c = mix(c, uHorizon, smoothstep(70., 360., dist) * .9);
        gl_FragColor = vec4(c, clamp(alpha, 0., 1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));r.renderOrder=0,r.name="ocean",r.frustumCulled=!1,s.add(r);const a=new Rl(16777215,2.5);a.castShadow=!0,a.shadow.mapSize.set(2048,2048);const l=a.shadow.camera,c=16;l.left=-c,l.right=c,l.top=c,l.bottom=-c,l.near=1,l.far=90,a.shadow.bias=-3e-4,a.shadow.normalBias=.018,a.shadow.radius=1.5,a.shadow.intensity=.9,s.add(a,a.target);const h=new pm(16777215,8947848,1.2);s.add(h),s.fog=new $l(16777215,50,260);const u=new Rl(12574975,.35);s.add(u,u.target);let d="noon";function f(x){const p=lh[x];d=x,e.uDusk.value=p.dusk||0,e.uSun.value.set(...p.sun).normalize(),e.uSunColor.value.set(p.sunColor),e.uTop.value.set(p.top),e.uHorizon.value.set(p.horizon),e.uCloud.value.set(p.cloud),e.uShallow.value.set(p.shallow),e.uMid.value.set(p.mid),e.uCloudShade.value.set(p.cloudShade),ar.uPaintFill.value.setRGB(...p.fill),e.uDeep.value.set(p.deep),$n.uShoreSun.value.copy(e.uSun.value),$n.uShoreSunC.value.set(p.sunColor),$n.uShoreSky.value.set(p.horizon),$n.uShoreDusk.value=p.dusk||0,a.color.set(p.sunColor),a.intensity=p.sunI,h.color.set(p.hemiSky),h.groundColor.set(p.hemiGround),h.intensity=p.hemiI,s.fog.color.set(p.horizon),u.color.set(p.hemiSky),u.intensity=p.dusk?.25:.3,u.position.set(-p.sun[0]*20,12,-p.sun[2]*20),t.toneMappingExposure=p.exposure}f("morning");function g(x,p,m){e.uTime.value=x,$n.uShoreT.value=x,n.position.copy(p.position);const v=2*c/2048,M=Nt.clamp(m.x*.35,-2.5,2.5),_=Nt.clamp(3+(m.z-3)*.3,.5,5.5);a.target.position.set(Math.round(M/v)*v,0,Math.round(_/v)*v),a.position.copy(a.target.position).addScaledVector(e.uSun.value,45)}return{water:r,sky:n,sun:a,hemi:h,setTime:f,update:g,get time(){return d}}}const Eo=new I;function Yn(s,t,e,n,i,o){const r=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;Eo.copy(t),Eo[n]=0,Eo.normalize();const c=.5*r/(r+a),h=1-Eo.angleTo(s)/l;return Math.sign(Eo[e])===1?h*c:a/(r+a)+c+c*(1-h)}class hh extends zn{constructor(t=1,e=1,n=1,i=2,o=.1){const r=i*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(o),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new I,p=.5/r;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*o,u[m+1]=h.y*Math.sign(l.y)+c.y*o,u[m+2]=h.z*Math.sign(l.z)+c.z*o,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[v+0]=Yn(x,c,"z","y",o,n),f[v+1]=1-Yn(x,c,"y","z",o,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Yn(x,c,"z","y",o,n),f[v+1]=1-Yn(x,c,"y","z",o,e);break;case 2:x.set(0,1,0),f[v+0]=1-Yn(x,c,"x","z",o,t),f[v+1]=Yn(x,c,"z","x",o,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Yn(x,c,"x","z",o,t),f[v+1]=1-Yn(x,c,"z","x",o,n);break;case 4:x.set(0,0,1),f[v+0]=1-Yn(x,c,"x","y",o,t),f[v+1]=1-Yn(x,c,"y","x",o,e);break;case 5:x.set(0,0,-1),f[v+0]=Yn(x,c,"x","y",o,t),f[v+1]=1-Yn(x,c,"y","x",o,e);break}}static fromJSON(t){return new hh(t.width,t.height,t.depth,t.segments,t.radius)}}const on=640,pn=480;function gy(s){return()=>(s=s*16807%2147483647)/2147483647}const Hn=(s,t)=>{const e=parseInt(s.slice(1),16);return`rgba(${e>>16},${e>>8&255},${e&255},${t})`};function uh(s){const t=document.createElement("canvas");t.width=on,t.height=pn;const e=t.getContext("2d"),n=gy(s);e.fillStyle="#f7f0e0",e.fillRect(0,0,on,pn),e.lineCap="round",e.lineJoin="round";function i(f,g,x,p,m,v=.18,M=5,_=.18){const b=Array.from({length:18},()=>1+(n()-.5)*_*2);for(let S=0;S<M;S++){const A=b.map((T,w)=>{const E=w/18*Math.PI*2,P=T*(.92+n()*.16);return[f+Math.cos(E)*x*P,g+Math.sin(E)*p*P]});e.beginPath();for(let T=0;T<=18;T++){const w=A[T%18],E=A[(T+1)%18],P=(w[0]+E[0])/2,z=(w[1]+E[1])/2;T===0?e.moveTo(P,z):e.quadraticCurveTo(w[0],w[1],P,z)}e.closePath(),e.fillStyle=Hn(m,v),e.fill(),e.strokeStyle=Hn(m,v*.7),e.lineWidth=1.5,e.stroke()}}function o(f,g,x,p,m=.85){const v=e.createLinearGradient(0,f,0,g);v.addColorStop(0,Hn(x,m)),v.addColorStop(1,Hn(p,m)),e.save(),e.beginPath(),e.rect(0,f,on,g-f),e.clip(),e.fillStyle=v,e.fillRect(0,f,on,g-f);for(let M=0;M<26;M++){const _=f+n()*(g-f);i(n()*on,_,50+n()*110,10+n()*26,n()<.5?x:p,.06,2,.3)}e.restore()}function r(f,g,x=.5,p=3,m=2){for(let v=0;v<p;v++)e.beginPath(),f.forEach(([M,_],y)=>{const b=M+(n()-.5)*m,S=_+(n()-.5)*m;y?e.lineTo(b,S):e.moveTo(b,S)}),e.closePath(),e.fillStyle=Hn(g,x),e.fill(),e.strokeStyle=Hn(g,Math.min(1,x+.1)),e.lineWidth=1.2,e.stroke()}function a(f,g,x,p,m,v,M,_,y=.7){e.strokeStyle=Hn(M,y),e.lineWidth=_,e.beginPath(),e.moveTo(f,g),e.quadraticCurveTo(x,p,m,v),e.stroke()}function l(f,g=.35,x=1.6){e.strokeStyle=Hn("#4a3a34",g),e.lineWidth=x,e.beginPath(),f.forEach(([p,m],v)=>v?e.lineTo(p+(n()-.5),m+(n()-.5)):e.moveTo(p,m)),e.stroke()}function c(f,g,x,p,m=.4){for(let v=0;v<p;v++){const M=n(),_=f+M*(g-f),y=n()*on,b=8+M*40*n()+6;a(y,_,y+b/2,_-2,y+b,_,x,1+M*2.2,m*(.5+n()*.5))}}function h(f,g,x,p="#ffffff",m=.22){for(let v=0;v<6;v++)i(f+(v-2.5)*26*x,g+Math.abs(v-2.5)*5*x-n()*8,34*x,18*x,p,m,3,.25)}function u(f,g,x,p="#4a3a40"){a(f-12*x,g,f-6*x,g-8*x,f,g,p,2.2*x,.7),a(f,g,f+6*x,g-8*x,f+12*x,g,p,2.2*x,.7)}function d(){const f=e.getImageData(0,0,on,pn),g=f.data;for(let m=0;m<pn;m++)for(let v=0;v<on;v++){const M=(m*on+v)*4,_=(n()-.5)*14+Math.sin(v*.9+m*.3)*2;g[M]+=_,g[M+1]+=_,g[M+2]+=_}e.putImageData(f,0,0);const x=e.createRadialGradient(on/2,pn/2,pn*.35,on/2,pn/2,on*.62);x.addColorStop(0,"rgba(247,240,224,0)"),x.addColorStop(1,"rgba(247,240,224,.15)"),e.fillStyle=x,e.fillRect(0,0,on,pn);const p=new bi(t);return p.colorSpace=Fe,p.anisotropy=8,p}return{g:e,r:n,blob:i,wash:o,poly:r,stroke:a,ink:l,ripples:c,cloud:h,gull:u,finish:d}}function xy(){const s=uh(11),{g:t,r:e,blob:n,wash:i,poly:o,stroke:r,ink:a,ripples:l,cloud:c,gull:h}=s,u=300;i(0,u,"#6f5fa8","#f58a3c",.95),n(430,280,260,90,"#ffcf70",.16,4),c(150,90,1.1,"#e7a0a8",.16),c(500,120,.9,"#f2b08a",.16),n(440,282,70,70,"#ffe6a0",.2,4,.05),t.fillStyle="#fff2c8",t.beginPath(),t.arc(440,284,42,Math.PI,0),t.fill(),i(u,pn,"#c07a78","#3a4a80",.95);for(let m=0;m<22;m++){const v=u+6+m*8,M=70-m*2.2+e()*20;r(440-M/2+(e()-.5)*16,v,440,v+1,440+M/2,v,"#ffd98a",3.5,.75-m*.025)}l(u+8,pn,"#f3c6a8",50,.35),o([[0,470],[0,350],[60,318],[120,296],[190,288],[250,298],[300,330],[330,370],[300,410],[200,440],[100,460]],"#5e4c60",.7,3,4),n(150,370,110,40,"#7a6270",.25,3),n(90,420,90,30,"#3e3450",.25,3),n(185,300,105,18,"#7f8f55",.45,4),r(300,400,220,440,60,465,"#f3c6a8",4,.5);const f=190,g=296,x=110,p=[[f-30,g],[f+30,g],[f+18,x],[f-18,x]];o(p,"#fbf1de",.85,2,1);for(const[m,v]of[[.18,.34],[.55,.71]]){const M=g+(x-g)*m,_=g+(x-g)*v,y=30-12*m,b=30-12*v;o([[f-y,M],[f+y,M],[f+b,_],[f-b,_]],"#c4503e",.75,2,1)}return o([[f-30,g],[f-8,g],[f-5,x],[f-18,x]],"#6a5a80",.22,2,1),a(p.concat([p[0]]),.4),o([[f-28,x],[f+28,x],[f+28,x-10],[f-28,x-10]],"#3e3a4a",.85,2,1),o([[f+12,x-26],[on,x-70],[on,x+10],[f+12,x-16]],"#ffe7a0",.16,2,0),n(f,x-22,46,40,"#ffd870",.2,4,.08),o([[f-15,x-10],[f+15,x-10],[f+15,x-36],[f-15,x-36]],"#ffe08a",.95,2,.5),a([[f,x-10],[f,x-36]],.5),o([[f-20,x-36],[f+20,x-36],[f,x-62]],"#b8443a",.85,2,1),o([[f-7,g],[f+7,g],[f+7,g-20],[f-7,g-20]],"#4a3a40",.8,1,.5),h(330,120,1.1),h(370,100,.8),h(300,90,.7),s.finish()}function vy(){const s=uh(23),{g:t,r:e,blob:n,wash:i,poly:o,stroke:r,ink:a,ripples:l,cloud:c,gull:h}=s,u=130;i(0,u,"#5fa8d4","#d8ecf0",.95),c(140,50,.9),c(480,70,.7),n(90,u+4,140,22,"#7fa89a",.35,3),n(560,u+6,110,16,"#8fb3a8",.3,3),i(u,pn,"#1f7f9a","#3fb8b0",1),n(320,330,300,110,"#2a9aa8",.12,3),l(u+6,pn,"#e8fbf6",70,.45),l(u+10,pn,"#2f7f96",30,.25);const d=[[120,390,1.5],[270,320,1.15],[385,268,.9],[470,230,.7],[535,204,.55],[585,186,.42]];for(const[x,p,m]of d){for(let v=1;v<=4;v++)t.strokeStyle=Hn("#ffffff",1-v*.15),t.lineWidth=(5-v*.7)*m+.8,t.beginPath(),t.ellipse(x,p,v*20*m,v*7*m,0,0,Math.PI*2),t.stroke(),t.strokeStyle=Hn("#145a70",.45),t.lineWidth=2*m,t.beginPath(),t.ellipse(x,p+2*m,v*20*m+2,v*7*m+1,0,.1,Math.PI-.1),t.stroke();for(let v=0;v<6;v++)t.fillStyle=Hn("#ffffff",.8),t.beginPath(),t.arc(x+(e()-.5)*30*m,p-e()*22*m,(1.5+e()*2)*m,0,7),t.fill()}t.setLineDash([6,8]);for(let x=0;x<d.length-1;x++){const[p,m,v]=d[x],[M,_]=d[x+1];r(p,m-4,(p+M)/2,Math.min(m,_)-80*v,M,_-4,"#fff6d8",3.2*v+.8,.95)}t.setLineDash([]);const[f,g]=[195,285];t.fillStyle="rgba(20,70,90,.35)",t.beginPath(),t.ellipse(f,352,26,7,0,0,7),t.fill(),t.fillStyle="#4f4c55",t.beginPath(),t.ellipse(f,g,30,12,-.18,0,7),t.fill(),r(f-18,g-3,f,g-11,f+18,g-8,"#b8b4c0",3,.8);for(let x=0;x<3;x++)r(f-70,g+30+x*10,f-50,g+14+x*10,f-36,g+6+x*10,"#ffffff",2.5,.7);o([[0,pn],[0,430],[90,440],[200,470],[260,pn]],"#e6cc98",.8,2,3);for(const[x,p]of[[40,456],[70,462],[55,448]])t.fillStyle=Hn("#6b6870",.9),t.beginPath(),t.ellipse(x,p,14,6,.1,0,7),t.fill(),r(x-8,p-3,x,p-5,x+8,p-3,"#c8c4c8",1.5,.7);return a([[0,u],[on,u]],.12,1.2),h(300,70,.9,"#3a5060"),s.finish()}function _y(){const s=uh(37),{g:t,r:e,blob:n,wash:i,poly:o,stroke:r,ink:a,ripples:l,cloud:c,gull:h}=s,u=230;i(0,u,"#4f9fd4","#e6f0ec",.95),c(380,70,1.2),c(560,130,.7),n(520,60,30,30,"#ffe7a0",.35,4,.05),i(u,420,"#2a78a8","#5cc0c8",1),l(u+6,370,"#f4fbf8",50,.45);const d=480,f=u+18;t.save(),t.translate(d,f),t.scale(1.5,1.5),t.translate(-d,-f),o([[d-26,f],[d+26,f],[d+18,f+10],[d-18,f+10]],"#8a4a3a",.9,2,.8),o([[d-2,f-4],[d-2,f-62],[d-26,f-6]],"#fffaf0",.95,2,.8),o([[d+3,f-4],[d+3,f-50],[d+24,f-6]],"#f2e6d0",.95,2,.8),a([[d,f],[d,f-64]],.6,1.8),r(d-20,f+16,d,f+18,d+20,f+16,"#ffffff",2,.6),t.restore(),t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,on,400),t.lineTo(on,pn),t.lineTo(0,pn),t.closePath();const g=t.createLinearGradient(0,300,0,pn);g.addColorStop(0,"#f0d49a"),g.addColorStop(1,"#cf9f62"),t.fillStyle=g,t.fill(),t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=6,t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,on,400),t.stroke();for(let p=0;p<40;p++){const m=e()*on,v=410+e()*70;r(m,v,m+8,v-1,m+16,v,"#b8925a",1.5,.3)}const x=(p,m,v,M,_)=>{const y=p+M,b=m-v;for(let S=0;S<24;S++){const A=S/24,T=(S+1)/24,w=H=>[p+M*H*H,m-v*H],[E,P]=w(A),[z,L]=w(T);t.strokeStyle=S%2?"#9a7048":"#86603c",t.lineWidth=(20-10*A)*_,t.beginPath(),t.moveTo(E,P),t.lineTo(z,L),t.stroke()}for(let S=0;S<8;S++){const A=-Math.PI+S/7*Math.PI,T=(95+e()*25)*_,w=y+Math.cos(A)*T,E=b+Math.sin(A)*T*.5+45*_,P=y+Math.cos(A)*T*.55,z=b-50*_+Math.sin(A)*20*_,L=S%2?"#3f8a4e":"#5aa05a";t.beginPath(),t.moveTo(y,b),t.quadraticCurveTo(P,z-16*_,w,E),t.quadraticCurveTo(P,z+14*_,y,b+4),t.fillStyle=Hn(L,.85),t.fill(),r(y,b,P,z,w,E,"#2f6a3e",2*_,.6)}for(const[S,A]of[[-6,8],[6,9],[0,14]])t.fillStyle="#6a4a2a",t.beginPath(),t.arc(y+S*_,b+A*_,6*_,0,7),t.fill()};n(150,410,110,16,"#a8845a",.2,3),x(110,410,290,70,1.15),x(230,400,190,50,.8),t.fillStyle="#e07a5a",t.beginPath();for(let p=0;p<10;p++){const m=p/10*Math.PI*2,v=p%2?5:12;t.lineTo(420+Math.cos(m)*v,445+Math.sin(m)*v*.7)}return t.fill(),h(330,150,.9,"#3a5060"),h(360,135,.7,"#3a5060"),s.finish()}const Pc={sunsetLighthouse:xy,skippingStones:vy,palmBeach:_y};function er(s,t,e,n=[1,1]){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const o=new bi(i);return o.colorSpace=Fe,o.wrapS=o.wrapT=Fi,o.repeat.set(...n),o.anisotropy=4,o}let Qu=7;const $e=()=>(Qu=Qu*16807%2147483647)/2147483647;function tf(s,t){return er(512,512,(e,n,i)=>{for(let r=0;r<8;r++){const a=.88+$e()*.2,l=new Tt(s).multiplyScalar(a);e.fillStyle="#"+l.getHexString(),e.fillRect(0,r*i/8,n,i/8);for(let c=0;c<40;c++){e.strokeStyle=`rgba(60,30,10,${.05+$e()*.08})`,e.lineWidth=1+$e()*2;const h=r*i/8+$e()*i/8;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+4,n*.6,h-4,n,h),e.stroke()}e.fillStyle="rgba(50,25,10,.45)",e.fillRect(0,r*i/8,n,2),e.fillRect($e()*n,r*i/8,2,i/8)}},t)}const He=(s,t={})=>new Re({color:s,roughness:.85,metalness:0,...t});function se(s,t,e,n,i,o,r,a,l=0){const c=l>0?new hh(t,e,n,3,Math.min(l,t/2,e/2,n/2)):new zn(t,e,n),h=new Bt(c,i);return h.position.set(o,r,a),h.castShadow=h.receiveShadow=!0,s.add(h),h}function yy(s,t,e){const n=new je(1,40,24),i=n.attributes.position;for(let o=0;o<i.count;o++){let r=i.getX(o),a=i.getY(o),l=i.getZ(o);const c=Math.sign(r)*Math.pow(Math.abs(r),.45),h=Math.sign(l)*Math.pow(Math.abs(l),.45);i.setXYZ(o,c*s/2,a*t/2*(1-.25*Math.abs(r)*Math.abs(l)),h*e/2)}return n.computeVertexNormals(),n}function Ao(s,t,e){return er(512,512,(n,i,o)=>{t&&(n.translate(i,0),n.rotate(Math.PI/2));const r=6,a=o/r;for(let l=0;l<r;l++){const c=new Tt(s).multiplyScalar(.82+$e()*.3),h=n.createLinearGradient(0,l*a,0,(l+1)*a);h.addColorStop(0,"#"+c.clone().multiplyScalar(1.12).getHexString()),h.addColorStop(.5,"#"+c.getHexString()),h.addColorStop(1,"#"+c.clone().multiplyScalar(.72).getHexString()),n.fillStyle=h,n.fillRect(0,l*a,i,a);for(let u=0;u<70;u++){n.strokeStyle=$e()<.7?`rgba(40,20,8,${.08+$e()*.14})`:`rgba(255,220,170,${.04+$e()*.06})`,n.lineWidth=1+$e()*2.5;const d=l*a+$e()*a;n.beginPath(),n.moveTo(0,d),n.bezierCurveTo(i*.3,d+6,i*.6,d-6,i,d+2),n.stroke()}if($e()<.7){const u=$e()*i,d=l*a+a*(.3+$e()*.4);for(let f=4;f>0;f--)n.strokeStyle="rgba(40,20,8,.25)",n.lineWidth=1.5,n.beginPath(),n.ellipse(u,d,f*5,f*2.2,0,0,7),n.stroke()}n.fillStyle="rgba(25,12,4,.7)",n.fillRect(0,l*a,i,4),n.fillStyle="rgba(255,220,170,.12)",n.fillRect(0,l*a+4,i,2)}},e)}function My(s){return er(512,256,(t,e,n)=>{t.fillStyle="#4a443c",t.fillRect(0,0,e,n);const i=3,o=n/i;for(let r=0;r<i;r++){let a=-$e()*40;for(;a<e;){const l=60+$e()*50,c=120+$e()*40,h=a+l/2,u=r*o+o/2,d=t.createRadialGradient(h-l*.15,u-o*.2,2,h,u,l*.6);d.addColorStop(0,`rgb(${c+30},${c+22},${c+8})`),d.addColorStop(1,`rgb(${c-35},${c-40},${c-46})`),t.fillStyle=d,t.beginPath(),t.roundRect(a+3,r*o+3,l-6,o-6,16+$e()*10),t.fill();for(let f=0;f<12;f++)t.fillStyle="rgba(40,35,30,.15)",t.fillRect(a+8+$e()*(l-16),r*o+8+$e()*(o-16),3,3);a+=l}}},s)}function Ic(s,t,e,n,i){const o=[s,t],r=[e,n];for(const h of i){for(const u of[h.u0,h.u1])u>s&&u<t&&o.push(u);for(const u of[h.v0,h.v1])u>e&&u<n&&r.push(u)}const a=[...new Set(o)].sort((h,u)=>h-u),l=[...new Set(r)].sort((h,u)=>h-u),c=[];for(let h=0;h<l.length-1;h++){let u=null;for(let d=0;d<=a.length-1;d++){const f=(a[d]+a[d+1])/2,g=(l[h]+l[h+1])/2,x=d<a.length-1&&!i.some(p=>f>p.u0&&f<p.u1&&g>p.v0&&g<p.v1);x&&u===null&&(u=a[d]),!x&&u!==null&&(c.push([u,a[d],l[h],l[h+1]]),u=null)}}return c}function Lc(s,t,e,n,i,o,r,a,l=2.4,c=1.6){const h=new zn(e-t,i-n,o);h.translate((t+e)/2,(n+i)/2,r);const u=h.attributes.position,d=h.attributes.uv;for(let g=0;g<u.count;g++)d.setXY(g,u.getX(g)/l,u.getY(g)/c);const f=new Bt(h,a);return f.castShadow=f.receiveShadow=!0,s.add(f),f}function by(s,t){const{width:e,depth:n,height:i}=ke.cabin,o=J_,r=K=>o-(o-i)*Math.abs(K)/(e/2),a=new ie;a.name="cabinInterior",a.position.set(Bn.x,Bn.y,Bn.z),t.holder.add(a);const l=t.yaw,c=He(16777215,{map:tf(10120260,[1.5,1.5])}),h=He(6175522),u=He(16777215,{map:Ao(5913122,!1,[1,1])}),d=He(16777215,{map:tf(10119746,[1,1])}),f=He(16051938,{roughness:.95}),g=He(16777215,{map:Ao(9068090,!1,[1,1]),roughness:.9}),x=He(16777215,{map:My([1,1]),roughness:1});se(a,e+.06,.1,n+.06,c,0,-.05,0);const p=new ie;a.add(p);const m=.5,v=Pd,M=(K,at,Mt,Vt,Rt,Et=[])=>{const bt=new ie;bt.position.set(at,0,Mt),bt.rotation.y=Vt,p.add(bt),bt.updateMatrix();const ue=bt.matrix.clone().invert(),pe=Rt.map(fe=>{const Yt=new I(fe.ix,fe.iy,fe.iz).applyMatrix4(ue);return{u0:Yt.x-fe.w/2,u1:Yt.x+fe.w/2,v0:Yt.y-fe.h/2,v1:Yt.y+fe.h/2}});for(const[fe,Yt,we,me]of Ic(-K/2,K/2,m,i,pe))Lc(bt,fe,Yt,we,me,.03,-.015,g);const ye=pe.slice(pe.length-Et.length);for(const[fe,Yt,we,me]of Ic(-K/2,K/2,0,m,ye))Lc(bt,fe,Yt,we,me,.06,0,x,1.1,m),se(bt,Yt-fe,.05,.07,h,(fe+Yt)/2,m+.025,.01);return se(bt,K,.12,.1,u,0,i-.06,.02),bt};M(e+.06,0,-n/2,0,[]);const _={x0:To.x0-Bn.x,x1:To.x1-Bn.x,y0:To.y0-Bn.y,y1:To.y1-Bn.y,z:To.z-Bn.z},y={ix:(_.x0+_.x1)/2,iy:_.y1/2,iz:n/2,w:_.x1-_.x0,h:_.y1};M(e+.06,0,n/2,Math.PI,[v.front,y],[y]),M(n,-e/2,0,Math.PI/2,[v.left]),M(n,e/2,0,-Math.PI/2,[v.right]);for(const K of[-1,1])for(const at of[-1,1])se(a,.12,i,.12,u,K*(e/2-.05),i/2,at*(n/2-.05));const b=He(16777215,{map:Ao(9068090,!0,[1,1]),roughness:.9});for(const K of[-1,1]){const at=new fs;if(at.moveTo(-e/2-.03,i),at.lineTo(e/2+.03,i),at.lineTo(0,o+.03),at.closePath(),K>0){const bt=v.attic,ue=new ba;ue.moveTo(bt.ix-bt.w/2,bt.iy-bt.h/2),ue.lineTo(bt.ix-bt.w/2,bt.iy+bt.h/2),ue.lineTo(bt.ix+bt.w/2,bt.iy+bt.h/2),ue.lineTo(bt.ix+bt.w/2,bt.iy-bt.h/2),ue.closePath(),at.holes.push(ue)}const Mt=new Pa(at,{depth:.03,bevelEnabled:!1}),Vt=Mt.attributes.position,Rt=Mt.attributes.uv;for(let bt=0;bt<Vt.count;bt++)Rt.setXY(bt,Vt.getX(bt)/2.4,Vt.getY(bt)/1.6);const Et=new Bt(Mt,b);Et.position.z=K<0?-n/2-.03:n/2,Et.receiveShadow=!0,Et.castShadow=!0,p.add(Et)}const S=Math.atan2(o-i,e/2),A=Math.hypot(e/2,o-i),T=He(16777215,{map:Ao(8016434,!1,[n/2,1.6]),roughness:.95});for(const K of[-1,1]){const at=se(a,A+.06,.04,n+.06,T,K*e/4,(i+o)/2+.02,0);at.rotation.z=-K*S;for(let Vt=0;Vt<=5;Vt++){const Rt=-n/2+.15+Vt*(n-.3)/5,Et=se(a,A,.11,.08,u,K*(e/4-Math.sin(S)*.06),(i+o)/2-Math.cos(S)*.06,Rt);Et.rotation.z=-K*S}const Mt=se(a,.08,.1,n,u,K*e/4,(i+o)/2-.13,0);Mt.rotation.z=-K*S}se(a,.14,.16,n,u,0,o-.1,0);for(const K of[-.8,.5]){const at=i+.55,Mt=e*(o-at)/(o-i);se(a,Mt,.1,.1,u,0,at,K),se(a,.08,o-at-.08,.08,u,0,(o+at)/2,K)}const w=lr(),E=new Nn({color:14676735,transparent:!0,opacity:.14,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.05,specularIntensity:1,reflectivity:.6,side:Me,depthWrite:!1,envMapIntensity:1.2}),P=He(7227948),z={},L=K=>{const at=new ie,Mt=K.wall==="front"?Math.PI:K.wall==="left"?Math.PI/2:-Math.PI/2,Vt=K.wall==="front"?K.ix:K.wall==="left"?-e/2:e/2,Rt=K.wall==="front"?n/2:K.iz;at.position.set(Vt,K.iy,Rt),at.rotation.y=Mt,a.add(at);const Et=K.wall==="front"?K.iz-n/2:K.wall==="left"?-e/2-K.ix:K.ix-e/2,{w:bt,h:ue}=K,pe=.025,ye=Et+.02,fe=-Et/2;se(at,bt+pe*2,pe,ye,P,0,ue/2+pe/2,fe),se(at,bt+pe*2,pe,ye,P,0,-ue/2-pe/2,fe);for(const me of[-1,1])se(at,pe,ue,ye,P,me*(bt/2+pe/2),0,fe);se(at,bt+.12,.06,.05,h,0,ue/2+.03,.025),se(at,bt+.18,.05,.12,h,0,-ue/2-.025,.05);for(const me of[-1,1])se(at,.06,ue,.05,h,me*(bt/2+.03),0,.025);const Yt=-Et+.015;se(at,.035,ue,.035,h,0,0,Yt),se(at,bt,.035,.035,h,0,0,Yt);const we=new Bt(new mn(bt,ue),E);return we.position.z=Yt,we.renderOrder=3,at.add(we),z[K.name]=at,at};for(const K of Object.values(v))K.name!=="door"&&L(K);const H=Id-Bn.x,N=_.x1-_.x0,O=_.y1,k=new ie;k.position.set(H,0,n/2),k.rotation.y=Math.PI,a.add(k);const V=_.z-n/2+.03;for(const K of[-1,1])se(k,.08,O+.08,.1,h,K*(N/2+.04),(O+.08)/2,.04),se(k,.08,O+.04,V,P,K*(N/2+.035),(O+.04)/2,-V/2+.01);se(k,N+.16,.08,.1,h,0,O+.04,.04),se(k,N+.1,.06,V,P,0,O+.025,-V/2+.01),se(k,N,.04,V+.04,h,0,-.02,-V/2);const j=new ie;j.position.set(_.x1,0,_.z-.03),a.add(j);const Z=new ie;Z.position.set(-_.x1,0,-(_.z-.03)),j.add(Z);const ut=new ie;ut.position.set(H,0,_.z-.06),ut.rotation.y=Math.PI,Z.add(ut);const tt=v.door,wt=-(tt.ix-H),Ut=[{u0:wt-tt.w/2,u1:wt+tt.w/2,v0:tt.iy-tt.h/2,v1:tt.iy+tt.h/2}],Q=He(16777215,{map:Ao(8015404,!0,[1,1])});for(const[K,at,Mt,Vt]of Ic(-N/2-.01,N/2+.01,_.y0,O+.01,Ut))Lc(ut,K,at,Mt,Vt,.05,-.025,Q,1.2,1.6);se(k,N,_.y0+.01,V,h,0,_.y0/2-.005,-V/2+.01);for(const K of[.35,.85])se(ut,N-.12,.06,.03,h,0,K,.015);se(ut,.04,.12,.05,He(3814448,{metalness:.4,roughness:.5}),.26,.8,.03);const ot=new ie;ot.position.set(tt.ix,tt.iy,_.z-.03),Z.add(ot),se(ot,.03,tt.h,.05,h,0,0,0),se(ot,tt.w,.03,.05,h,0,0,0);const St=new Bt(new mn(tt.w,tt.h),E);St.renderOrder=3,ot.add(St),z.door=ot;const It=t.inner.getObjectByName("cabin_door");It&&(a.updateMatrixWorld(!0),Z.attach(It));let Dt=0;const ce=K=>{Dt=K,j.rotation.y=-K*1.65};se(a,.8,.015,.4,He(9071176,{roughness:1}),H,.008,n/2-.3).castShadow=!1;const ge=new Bt(new mn(1,.9).rotateX(-Math.PI/2),new tn({map:w,color:16763008,transparent:!0,opacity:.25,blending:Qe,depthWrite:!1}));ge.position.set(v.front.ix-.1,.02,n/2-.9),ge.renderOrder=4,a.add(ge);const G=er(512,360,(K,at,Mt)=>{K.fillStyle="#b9604a",K.fillRect(0,0,at,Mt),["#e9d3a8","#4f7f8a","#e9d3a8","#d9a24a"].forEach((Rt,Et)=>{K.strokeStyle=Rt,K.lineWidth=Et%2?12:8,K.strokeRect(16+Et*16,16+Et*16,at-32-Et*32,Mt-32-Et*32)});for(let Rt=0;Rt<5;Rt++){const Et=120+Rt*68,bt=Mt/2;K.fillStyle=Rt%2?"#4f7f8a":"#e9d3a8",K.beginPath(),K.moveTo(Et,bt-46),K.lineTo(Et+30,bt),K.lineTo(Et,bt+46),K.lineTo(Et-30,bt),K.fill(),K.fillStyle="#d9a24a",K.beginPath(),K.arc(Et,bt,9,0,7),K.fill()}for(let Rt=0;Rt<Mt;Rt+=3)K.fillStyle=`rgba(40,20,10,${.06+$e()*.08})`,K.fillRect(0,Rt,at,1.5);for(let Rt=0;Rt<at;Rt+=4)K.fillStyle="rgba(255,240,220,.06)",K.fillRect(Rt,0,2,Mt)}),dt=-.15,mt=.75;se(a,1.2,.012,.84,He(16777215,{map:G,roughness:1}),dt,.006,mt);const ft=He(15720640,{roughness:1});for(const K of[-1,1])for(let at=0;at<15;at++)se(a,.05,.006,.015,ft,dt+K*.625,.003,mt-.39+at*.055).castShadow=!1;const R=ke.bed,F=new ie;F.position.set(e/2-R.width/2-.08,0,-n/2+R.length/2+.08),a.add(F);const B=R.mattressTop;for(const K of[-1,1])for(const at of[-1,1]){const Mt=at<0?1:.55;se(F,.07,Mt,.07,h,K*(R.width/2-.035),Mt/2,at*(R.length/2-.035),.01)}se(F,R.width-.04,.1,R.length-.04,d,0,.22,0),se(F,R.width-.1,.55,.04,d,0,.68,-R.length/2+.035,.01),se(F,R.width-.1,.2,.04,d,0,.42,R.length/2-.035,.01);const X=se(F,R.width-.08,B-.27,R.length-.12,f,0,(B+.27)/2,0,.05),et=new Bt(yy(.68,.13,.4),He(16775920,{roughness:1}));et.position.set(0,B+.06,-R.length/2+.3),et.castShadow=et.receiveShadow=!0,F.add(et);const rt=er(256,256,(K,at,Mt)=>{const Rt=at/8;for(let Et=0;Et<8;Et++)for(let bt=0;bt<8;bt++)K.fillStyle=(Et+bt)%2?"#efe4cc":"#c9705c",K.fillRect(Et*Rt,bt*Rt,Rt,Rt),(Et+bt)%2===0&&(K.fillStyle="rgba(255,240,220,.25)",K.fillRect(Et*Rt+Rt*.4,bt*Rt,Rt*.2,Rt),K.fillRect(Et*Rt,bt*Rt+Rt*.4,Rt,Rt*.2))},[1.5,2.2]),D=He(16777215,{map:rt,roughness:1,side:Me}),C=48,$=64,st=new mn(1,1,C,$);st.rotateX(-Math.PI/2);const xt=new Bt(st,D);xt.castShadow=xt.receiveShadow=!0,xt.frustumCulled=!1,F.add(xt);const lt=Float32Array.from(st.attributes.position.array),jt=rt.clone();jt.repeat.set(1.2,.6),jt.needsUpdate=!0;const vt=se(F,R.width-.12,.1,.42,He(16777215,{map:jt,roughness:1}),0,B+.05,R.length/2-.32,.04),Kt=Float32Array.from(st.attributes.uv.array);function Zt(K,at,Mt){const Vt=st.attributes.position,Rt=st.attributes.uv,Et=R.width/2-.02;for(let bt=0;bt<Vt.count;bt++){const ue=lt[bt*3],pe=lt[bt*3+2],ye=ue*2*Et,fe=at+(pe+.5)*(Mt-at),Yt=.012*Math.sin(ye*9+fe*5)*.5+.006*Math.sin(fe*17+ye*3);let we=Math.max(B+.04,K(ye,fe))+Yt+.012;const me=Math.max(0,(Math.abs(ue)-.43)/.07);we-=me*me*.14;const _n=Math.max(0,(pe-.46)/.04);we-=_n*.06,Vt.setXYZ(bt,ye,we,fe),Rt.setXY(bt,Kt[bt*2]+Math.sign(ue)*me*me*.14/(2*Et),Kt[bt*2+1]-_n*.06/(Mt-at))}Rt.needsUpdate=!0,Vt.needsUpdate=!0,st.computeVertexNormals(),xt.visible=!0,vt.visible=!1}function Ct(){xt.visible=!1,vt.visible=!0}Ct();const kt=-1,Qt=new ie;Qt.position.set(F.position.x+kt*(R.width/2+.32),0,-n/2+.32),a.add(Qt),se(Qt,.5,.5,.46,d,0,.25,0,.015),se(Qt,.54,.04,.5,h,0,.52,0,.01),se(Qt,.4,.14,.02,h,0,.36,.235);const te=new I(Qt.position.x,.54,Qt.position.z),Ft=new I(F.position.x+kt*(R.width/2+.3),0,F.position.z+.55),ee=ke.desk,q=new ie;q.position.set(-e/2+ee.depth/2+.06,0,v.left.iz-.25),q.rotation.y=Math.PI/2,a.add(q),se(q,ee.width,.04,ee.depth,d,0,ee.height-.02,0,.01);for(const K of[-1,1])for(const at of[-1,1])se(q,.045,ee.height-.04,.045,h,K*(ee.width/2-.045),(ee.height-.04)/2,at*(ee.depth/2-.045));se(q,.26,.035,.19,He(5208714),.28,ee.height+.018,-.06,.005),se(q,.21,.028,.16,He(12082248),.27,ee.height+.05,-.06,.005);const Pt=-.33,zt=new Bt(new Le(.06,.08,.03,16),h);zt.position.set(Pt,ee.height+.015,-.1),q.add(zt);const qt=new Bt(new Le(.012,.012,.24,8),h);qt.position.set(Pt,ee.height+.14,-.1),q.add(qt);const At=He(16178346,{emissive:16758880,emissiveIntensity:1.4,side:Me}),_t=new Bt(new Le(.07,.11,.14,20,1,!0),At);_t.position.set(Pt,ee.height+.3,-.1),q.add(_t);const Ot=ke.chair,ae=new ie;ae.position.set(q.position.x+ee.depth/2+.3,0,q.position.z),ae.rotation.y=-Math.PI/2,a.add(ae),se(ae,Ot.width,.035,Ot.depth,d,0,Ot.seat-.0175,0,.01);for(const K of[-1,1])for(const at of[-1,1]){const Mt=at<0?Ot.back:Ot.seat-.035;se(ae,.035,Mt,.035,h,K*(Ot.width/2-.025),Mt/2,at*(Ot.depth/2-.025))}se(ae,Ot.width-.04,.1,.03,d,0,Ot.back-.07,-Ot.depth/2+.025,.01),se(ae,Ot.width-.04,.07,.03,d,0,Ot.seat+.12,-Ot.depth/2+.025,.01);const be=new ie;be.position.set(-e/2+.62,0,-n/2+.2),a.add(be),se(be,.7,1,.03,d,0,.5,-.135);for(const K of[-1,1])se(be,.04,1,.3,d,K*.33,.5,0);for(let K=0;K<4;K++)se(be,.7,.04,.3,d,0,.04+K*.31,0);for(let K=0;K<3;K++)for(let at=0;at<5;at++){const Mt=.18+$e()*.07;se(be,.07,Mt,.2,He([9194044,5074810,13214282,6257226][(at+K)%4]),-.22+at*.1,.06+K*.31+Mt/2,0)}const W=new ie;W.position.set(v.front.ix+.05,0,n/2-.27),a.add(W),se(W,.8,.42,.4,d,0,.21,0,.015),se(W,.84,.04,.44,h,0,.44,0,.01);const Y=new Bt(new Le(.1,.08,.16,16),He(12085832));Y.position.set(W.position.x+.22,.54,W.position.z),a.add(Y);const it=He(6130250);for(let K=0;K<7;K++){const at=new Bt(new je(.08,10,8),it),Mt=K*.9;at.scale.set(.5,1.6,.3),at.position.set(Y.position.x+Math.cos(Mt)*.05,.72+K%3*.04,Y.position.z+Math.sin(Mt)*.05),at.rotation.set(Math.sin(Mt)*.5,Mt,Math.cos(Mt)*.5),a.add(at)}const gt=new li(new yi({map:w,color:16756816,transparent:!0,opacity:.55,blending:Qe,depthWrite:!1}));gt.position.set(Pt,ee.height+.28,-.1),gt.scale.setScalar(.6),q.add(gt);const pt=new ie;pt.position.set(Qt.position.x,1.2,-n/2),a.add(pt),se(pt,.1,.16,.03,h,0,0,.015,.01),se(pt,.025,.025,.16,h,0,0,.09);const Gt=new Bt(new Le(.07,.11,.14,20,1,!0),At);Gt.position.set(0,.06,.18),pt.add(Gt);const Jt=new li(gt.material);Jt.position.set(0,.05,.22),Jt.scale.setScalar(.7),pt.add(Jt);const le=new ie;le.position.set(0,i+.55,.5),a.add(le),se(le,.015,.4,.015,h,0,-.22,0);const $t=new Bt(new Le(.08,.18,.16,20,1,!0),At);$t.position.y=-.48,le.add($t);const Ge=new li(gt.material);Ge.position.y=-.52,Ge.scale.setScalar(.8),le.add(Ge);const Ae=(K,at,Mt,Vt,Rt,Et,bt)=>{const ue=bt(),pe=new ie;pe.position.set(K,at,Mt),pe.rotation.y=Vt,a.add(pe),se(pe,Rt+.08,Et+.08,.04,h,0,0,.02,.01),se(pe,Rt,Et,.01,He(16183264),0,0,.042);const ye=new Bt(new mn(Rt-.1,Et-.1),He(16777215,{map:ue,emissive:16777215,emissiveMap:ue,emissiveIntensity:.18,roughness:.9}));ye.position.z=.049,pe.add(ye)};Ae(F.position.x,1.55,-n/2,0,.8,.62,Pc.sunsetLighthouse),Ae(be.position.x,1.55,-n/2,0,.76,.58,Pc.palmBeach),Ae(e/2,1.45,-n/2+.62,-Math.PI/2,.7,.54,Pc.skippingStones);const Pe=new cs(16765600,7,4.2,1.2);Pe.position.set(0,i-.15,.3),a.add(Pe);const We=new cs(16763024,3,3.2,1.3);We.position.set(.3,1.5,-1),a.add(We);const en=new cs(16758880,2.2,2.4,1.5);en.position.set(q.position.x+.1,ee.height+.35,q.position.z-Pt),a.add(en),a.updateMatrixWorld(!0);const rn=a.matrixWorld.clone(),gn=rn.clone().invert(),un=a.getWorldPosition(new I),nn=K=>K.clone().applyMatrix4(rn),Dn=new I,U=K=>Dn.copy(K).applyMatrix4(gn),J=[{x:F.position.x,z:F.position.z,hx:R.width/2,hz:R.length/2},{x:Qt.position.x,z:Qt.position.z,hx:.27,hz:.25},{x:q.position.x,z:q.position.z,hx:ee.depth/2,hz:ee.width/2},{x:ae.position.x,z:ae.position.z,hx:Ot.depth/2,hz:Ot.width/2},{x:be.position.x,z:be.position.z,hx:.35,hz:.16},{x:W.position.x,z:W.position.z,hx:.42,hz:.22}],ct=new I;function ht(K,at,Mt,Vt){const Rt=U(ct.set(Mt,un.y,Vt)),Et=ke.child.radius;return Math.abs(Rt.x)>e/2-Et-.05||Math.abs(Rt.z)>n/2-Et-.06?!1:!J.some(bt=>Math.abs(Rt.x-bt.x)<bt.hx+Et&&Math.abs(Rt.z-bt.z)<bt.hz+Et)}function nt(K){const at=U(K);at.x=Nt.clamp(at.x,-e/2+.16,e/2-.16),at.z=Nt.clamp(at.z,-n/2+.16,n/2-.16);const Mt=Math.min(i+.3,r(at.x)-.3);return at.y=Nt.clamp(at.y,.25,Math.max(i-.25,Mt)),K.copy(at).applyMatrix4(rn)}function Lt(K){const at=K==="dusk";Pe.intensity=at?11:7,We.intensity=at?4:3,ge.visible=!at}return{room:a,bed:F,mattress:X,pillow:et,quilt:xt,chair:ae,desk:q,nightstand:Qt,bedSide:kt,chairSide:.5,yaw:l,windows:z,glassM:E,toWorld:nn,toLocal:K=>K.clone().applyMatrix4(gn),setTime:Lt,drapeQuilt:Zt,foldQuilt:Ct,canWalk:ht,clampCamera:nt,jumpV:3.6,setDoor:ce,get doorOpen(){return Dt},getTerrainHeight:()=>un.y,hatAnchor:nn(te),sandalAnchor:nn(Ft),entry:nn(new I(H+.15,0,n/2-.8)),exit:nn(new I(H,0,n/2-.3))}}const jr=["Root","Pelvis","Spine","Chest","Neck","Head","UpperArmL","ForearmL","HandL","UpperArmR","ForearmR","HandR","ThighL","ShinL","FootL","ThighR","ShinR","FootR"],Nc=new Ce,Sy=new Ce,wy=new I(0,1,0),Ty=new cn,Ey=new I,fa={slope:.3136,offset:.791,cut:-.008};function Ay(s,t,e){return t>fa.slope*e+fa.offset+fa.cut||t>.72&&Math.hypot(s,e)>.165}class ef{constructor(t){this.model=t.scene,this.model.scale.setScalar(ke.child.modelScale),this.bones={},this.meshes=[],this.model.traverse(n=>{if(n.isBone&&(this.bones[n.name]=n),n.isSkinnedMesh&&n.name==="HairCrown"){this.crown=n,n.visible=!1,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;return}n.isSkinnedMesh&&(this.meshes.push(n),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1)});for(const n of jr)if(!this.bones[n])throw new Error("缺少骨骼 "+n);this.body=this.meshes.reduce((n,i)=>n.geometry.attributes.position.count>i.geometry.attributes.position.count?n:i),this.model.updateMatrixWorld(!0);const e=this.model.getWorldQuaternion(new Ce).invert();this.rest={};for(const n of jr){const i=this.bones[n],o=i.getWorldQuaternion(new Ce).premultiply(e);this.rest[n]={q:i.quaternion.clone(),p:i.position.clone(),s:i.scale.clone(),w:o,wi:o.clone().invert()}}this.restPos={};for(const n of jr)this.restPos[n]=this.bones[n].getWorldPosition(new I);this.clips=Object.fromEntries(t.animations.map(n=>[n.name,n])),this.splitHat(),this.buildSamples()}splitHat(){const t=this.body.geometry,e=t.attributes.position,n=t.index.array,i=[],o=[],r=new Set(this.crown?.userData.hide||[]);for(let a=0;a<n.length;a+=3){let l=0,c=0,h=0;for(let u=0;u<3;u++){const d=n[a+u];l+=e.getX(d),c+=e.getY(d),h+=e.getZ(d)}Ay(l/3,c/3,h/3)?i.push(n[a],n[a+1],n[a+2]):r.has(a/3)||o.push(n[a],n[a+1],n[a+2])}this.fullIndex=t.index,this.hatlessIndex=new Be(new n.constructor(o),1),this.hatTris=i,this.bodyVerts=new Set(o)}setHat(t){this.body.geometry.setIndex(t?this.fullIndex:this.hatlessIndex),this.crown&&(this.crown.visible=!t)}buildSamples(){this.samples=[];for(const t of this.meshes){const e=t.geometry,n=e.attributes.skinIndex,i=e.attributes.skinWeight,o=Math.max(1,Math.floor(e.attributes.position.count/2500));for(let r=0;r<e.attributes.position.count;r+=o){let a=0,l=-1;for(let h=0;h<4;h++){const u=i.getComponent(r,h);u>l&&(l=u,a=n.getComponent(r,h))}const c=t===this.body&&!this.bodyVerts.has(r);this.samples.push({m:t,i:r,bone:t.skeleton.bones[a].name,hat:c})}}}points(t=null,e=!0){this.model.updateMatrixWorld(!0);for(const i of this.meshes)i.skeleton.update();const n=[];for(const i of this.samples){if(i.hat&&!e||t&&!t(i.bone))continue;const o=new I;i.m.getVertexPosition(i.i,o),i.m.localToWorld(o),o.bone=i.bone,n.push(o)}if(!e&&this.crown&&(!t||t("Head"))){const i=this.crown.geometry.attributes.position;this.crown.skeleton.update();for(let o=0;o<i.count;o+=23){const r=new I;this.crown.getVertexPosition(o,r),this.crown.localToWorld(r),r.bone="Head",n.push(r)}}return n}reset(){for(const t of jr){const e=this.bones[t],n=this.rest[t];e.quaternion.copy(n.q),e.position.copy(n.p),e.scale.copy(n.s)}}rot(t,e=0,n=0,i=0,o=0){if(!e&&!n&&!i&&!o)return;const r=this.rest[t];Nc.setFromEuler(Ty.set(e,n,i,"YXZ")),o&&Nc.multiply(Sy.setFromAxisAngle(wy,o));const a=r.wi.clone().multiply(Nc).multiply(r.w);this.bones[t].quaternion.multiply(a)}pelvisOffset(t,e,n){const i=ke.child.modelScale;this.bones.Pelvis.position.copy(this.rest.Pelvis.p).add(Ey.set(t/i,e/i,n/i))}applyPose(t){if(this.reset(),!!t)for(const[e,n]of Object.entries(t))e==="offset"?this.pelvisOffset(...n):this.rot(e,n[0],n[1],n[2],n[3]||0)}bonePos(t,e=new I){return this.bones[t].getWorldPosition(e)}}function ai(s,t,e){const n={};for(const i of new Set([...Object.keys(s),...Object.keys(t)])){const o=s[i]||[0,0,0],r=t[i]||[0,0,0];n[i]=[o[0]+(r[0]-o[0])*e,o[1]+(r[1]-o[1])*e,o[2]+(r[2]-o[2])*e],(o[3]||r[3])&&(n[i][3]=(o[3]||0)+((r[3]||0)-(o[3]||0))*e)}return n}function Ze(s,t,e=0,n=0,i=0){return s[t+"L"]=[e,n,i],s[t+"R"]=[e,-n,-i],s}function zd(s){s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>",xe.lights_physical_fragment.replace("float specularIntensityFactor = specularIntensity;","float specularIntensityFactor = specularIntensity * texelRoughness.r;").replace("material.sheenColor = sheenColor;","material.sheenColor = sheenColor * texelRoughness.b * mix(vec3(1.0), diffuseColor.rgb * 1.6, 0.55);"))}function nf(s,{sheen:t=15905946,sheenRoughness:e=.88,normal:n=.45}={}){const i=new Nn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:1,metalness:0,specularIntensity:1,clearcoat:0,sheen:1,sheenRoughness:e,sheenColor:new Tt(t),envMapIntensity:.28,side:s.side,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest});return i.normalScale.set(n,n),i.map&&(i.map.anisotropy=4),i.onBeforeCompile=zd,i.customProgramCacheKey=()=>"boy-matte-v7",i}function sf(s){const t=s.clone();return t.onBeforeCompile=zd,t.customProgramCacheKey=()=>"boy-matte-v7",t}function Ry(s){const t=new Nn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughness:.76,metalness:0,specularIntensity:.3,clearcoat:0,sheen:.1,sheenRoughness:.85,sheenColor:new Tt(13146736),envMapIntensity:.28,side:s.side});return t.normalScale.set(.45,.45),t}const Fa=ke.child.modelScale,Xi=.1204*Fa,ss=.1131*Fa,nr=.305*Fa,ir=.072*Fa,Ro=Math.PI*2,dn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),de=(s,t,e)=>s+(t-s)*e,Fd=s=>de(.6,.36,s),of=s=>de(.34,.64,s);function Od(s,t){const e=(Xi+ss)*.996,n=Math.min(Math.max(Math.hypot(s,t),.07),e),i=Math.atan2(s,t),o=Math.acos(Math.min(1,Math.max(-1,(Xi*Xi+n*n-ss*ss)/(2*Xi*n)))),r=Math.acos(Math.min(1,Math.max(-1,(Xi*Xi+ss*ss-n*n)/(2*Xi*ss)))),a=-(i+o),l=Math.PI-r;return{thigh:a,knee:l}}function fh(s,t,e,n,i,o=0){const{thigh:r,knee:a}=Od(e,n),l=s.Pelvis?s.Pelvis[0]:0,c=t==="L"?1:-1;s["Thigh"+t]=[r-l,0,o*c],s["Shin"+t]=[a,0,0],s["Foot"+t]=[-(r+a)+i,0,-o*c]}function Cy(s,t,e,n){if(s<t){const f=s/t,g=e*(.5-f),x=(1-dn(f/.18))*de(-.14,-.08,n),p=dn((f-de(.62,.5,n))/de(.38,.5,n));return{z:g,lift:p*de(.008,.03,n),pitch:x+p*de(.26,.6,n)}}const i=(s-t)/(1-t),o=e*(-.5+dn(i)),r=Math.sin(Math.PI*Math.pow(i,.8))*.012+.006*(1-dn(i/.3)),a=de(.26,-.14,dn((i-.1)/.85)),l=e*(-.5+dn((i-.15)/.75))+.05*Math.sin(Math.PI*dn((i-.35)/.65)),c=Math.sin(Math.PI*Math.min(1,i/.62)),h=Math.sin(Math.PI*dn((i-.3)/.7)),u=.03*(1-dn(i/.25))+Math.max(c*.105,h*.09),d=de(.6,-.08,dn((i-.35)/.6))+c*.25;return{z:de(o,l,n),lift:de(r,u,n),pitch:de(a,d,n)}}function dh(s,t,e,n=0,i=null){const o={},r=n,a=Fd(r),l=t*a,c=e,h={},u={};for(const[A,T]of[["L",0],["R",.5]]){const w=Cy((s+T)%1,a,l,r);u[A]=w;const E=w.z*c,P=i?typeof i=="function"?i(A,E):i[A]:0;h[A]=Math.max(-.01,Math.min(.01,P))*.3}const d=Math.min(0,h.L,h.R),f=Math.cos((s-a*.5)*Ro*2),g=(Xi+ss)*.99;let x=0;for(const[A,T]of[["L",0],["R",.5]]){if((s+T)%1>=a)continue;const w=u[A].z*c;x=Math.max(x,nr-ir-Math.sqrt(Math.max(0,g*g-w*w)))}const p=-Math.min(.018,Math.max(.002,x)),m=-.022*f,v=d+de(p,-.026+m,r)*c,M=Math.cos((s-a*.5)*Ro)*de(.01,.006,r)*c;o.offset=[M,v,0];const y=Math.cos(s*Ro)*de(.07,.2,r)*c,b=de(.045,.3,r)*c,S=Math.cos((s-a*.5)*Ro)*de(.02,.03,r)*c;o.Pelvis=[b*.45,-y*de(1,.55,r),S],o.Spine=[b*.35,y*de(.9,.6,r),-S*.6],o.Chest=[b*.2+f*.012*r*c,y*de(.9,.85,r),-S*.4],o.Neck=[-b*.25,-y*.45,0],o.Head=[-b*.3-f*.02*r*c,-y*.4,0];for(const[A,T,w]of[["L",0,1],["R",.5,-1]]){const E=(s+T)%1,P=u[A],z=P.z*c,L=P.lift*c,H=P.pitch*c,N=nr+v-ir-L-h[A];if(fh(o,A,z,N,H,.02*c),r>0&&E>=a){const Z=(E-a)/(1-a),ut=r*c*dn(Z/.22)*(1-dn((Z-.72)/.28)),tt=de(.5,-1.2,dn((Z-.08)/.62)),wt=.35+1.13*Math.sin(Math.PI*Math.min(1,Z*1.05+.08)),Ut=o.Pelvis[0],Q=o["Thigh"+A],ot=o["Shin"+A],St=o["Foot"+A],It=de(Q[0]+Ut,tt,ut),Dt=de(ot[0],Math.min(1.48,wt),ut);Q[0]=It-Ut,ot[0]=Dt,St[0]=-(It+Dt)+H}const O=Math.cos(E*Ro-de(.35,.25,r)),k=de(.31,.78,r)*c,V=de(0,.05,r)*c;o["UpperArm"+A]=[O*k+V-b*de(1,.2,r),0,de(-.14,-.02,r)*w];const j=de(.22+.04*-O,1.4+.12*-O,r);o["Forearm"+A]=[-de(.1,j,c),0,-de(0,.18,r)*w*c],o["Hand"+A]=[de(.02,.05,r)*c,0,0]}return o}function Py(s,t,e=0){const n={},i=1-dn(s/.12),o=dn(s/.16),r=dn(-t/4),a=o*(1-r*.55);n.offset=[0,.01*i,0],n.Pelvis=[de(-.06,.08,o),0,0],n.Spine=[de(-.06,.06,o)+e*.05,0,0],n.Chest=[de(-.05,.02,o),0,0],n.Neck=[-.05,0,0],n.Head=[de(-.12,-.04,r),0,0];const l=n.Pelvis[0];n.ThighL=[de(-.05,-1.15,a)-l,0,.08*o],n.ShinL=[de(.08,1.45,a),0,0],n.FootL=[de(.55,.3,a),0,0],n.ThighR=[de(.1,-.15,a)-l,0,-.08*o],n.ShinR=[de(.08,1.25,a),0,0],n.FootR=[de(.6,.45,a),0,0];const c=o*(1-r*.3);return n.UpperArmL=[de(-.7,-.45,o),0,de(.2,.55,c)],n.UpperArmR=[de(-.7,-.22,o),0,-de(.2,.6,c)],n.ForearmL=[-.75,0,.35*c],n.ForearmR=[-.6,0,-.4*c],n.HandL=[0,0,.1],n.HandR=[0,0,-.1],n}function Iy(s){const t={},e=.075*s;t.offset=[0,-e,0],t.Pelvis=[.12*s,0,0],t.Spine=[.14*s,0,0],t.Chest=[.06*s,0,0],t.Neck=[-.1*s,0,0],t.Head=[-.1*s,0,0];for(const[n,i]of[["L",1],["R",-1]])fh(t,n,.01*s,nr-e-ir,0,.05*s),t["UpperArm"+n]=[-.25*s,0,de(-.12,.3,s)*i],t["Forearm"+n]=[-de(.08,.45,s),0,0];return t}function Ly(s){const t={},e=.11*s;t.offset=[0,-e,0],t.Pelvis=[.22*s,0,0],t.Spine=[.3*s,0,0],t.Chest=[.16*s,0,0],t.Neck=[-.12*s,0,0],t.Head=[-.08*s,0,0];for(const[n,i]of[["L",1],["R",-1]])fh(t,n,.01*s,nr-e-ir,0,.06*s);return t.UpperArmR=[-.85*s,0,.12-.2*s],t.ForearmR=[-.08-.15*s,0,0],t.UpperArmL=[-.3*s,0,-.12+.25*s],t.ForearmL=[-.08-.4*s,0,0],t}function Ny(s,t=0){const e=us(t),n=Math.sin(t*5)*.05*s;e.Spine=[.08*s,0,0],e.Head=[.06*s,0,.05*s];for(const[i,o]of[["L",1],["R",-1]])e["UpperArm"+i]=[-1.05*s+n*o,-.25*s*o,-.12*o],e["Forearm"+i]=[-.08-.3*s,0,0],e["Hand"+i]=[-.3*s,0,0];return e}function Dy(s,t=0){const e=us(t);return e.UpperArmR=[-1.5*s,0,.12-.25*s],e.ForearmR=[-.08-.5*s,0,0],e.Head=[-.1*s,0,0],e}function Uy(s,t,e){if(Math.abs(t)<.01&&Math.abs(e)<.01)return s;t=Math.max(-.02,Math.min(.02,t)),e=Math.max(-.02,Math.min(.02,e));const n=Math.min(0,t,e);s.offset=[0,n,0];for(const[i,o]of[["L",t],["R",e]]){const{thigh:r,knee:a}=Od(0,nr+n-ir-o);s["Thigh"+i]=[r,0,0],s["Shin"+i]=[a,0,0],s["Foot"+i]=[-(r+a),0,0]}return s}function us(s){const t=Math.sin(s*1.8);return{Spine:[t*.012,0,0],Chest:[t*.01,0,0],Head:[0,Math.sin(s*.37)*.12,0],UpperArmL:[0,0,-.12+t*.01],UpperArmR:[0,0,.12-t*.01],ForearmL:[-.08,0,0],ForearmR:[-.08,0,0]}}function zy(s,t=1){const e=us(s),n=Math.sin(s*1.6),i=7,o=Math.floor(s/i),r=s%i/i,a=Math.sin(o*12.9898)*43758.5453,l=a-Math.floor(a),c=l<.5?1:-1,h=dn(Math.min(1,Math.max(0,(r-.15)/.15)))*(1-dn(Math.min(1,Math.max(0,(r-.6)/.18)))),u=c*(.35+l*.25)*h*t,d=(l>.6?-.1:.06)*h*t;return e.Spine=[n*.018,u*.12,Math.sin(s*.5)*.012],e.Chest=[-n*.03,u*.2,0],e.Neck=[n*.01,u*.3,0],e.Head=[d+n*.01,u*.5+Math.sin(s*.37)*.05,c*.06*h*t],e.UpperArmL=[n*.015,0,-.12+n*.02],e.UpperArmR=[n*.015,0,.12-n*.02],e}const qe=640,rf=[{cx:148,cy:253,s:-1},{cx:492,cy:253,s:1}],af=[{cx:135,cy:88,s:-1},{cx:505,cy:88,s:1}],Fy={lid:0,low:0,slant:0,arc:0,scale:1,browY:0,browR:0,browX:0,mw:100,mc:34,mo:0,my:0,blush:.25,spark:0},Ds=s=>({...Fy,...s}),Kr={idle:Ds({lid:.04,low:.06,mw:104,mc:40,blush:.3,spark:.4}),blink:Ds({lid:1,low:.06,mw:104,mc:40,blush:.3}),focus:Ds({lid:.28,low:.14,slant:.6,browY:24,browR:.36,browX:12,mw:58,mc:-10,mo:0,my:6,blush:.15,spark:.6}),happy:Ds({scale:1.07,low:.1,browY:-3,browR:-.1,mw:96,mc:28,mo:.5,my:-4,blush:.6,spark:1}),celebrate:Ds({arc:1,browY:-4,browR:-.12,mw:112,mc:30,mo:.85,my:-6,blush:.9}),cozy:Ds({lid:.4,low:.1,slant:-.15,browY:6,browR:-.12,mw:92,mc:42,blush:.5,spark:.3})},es=(s,t)=>{const e=document.createElement("canvas");return e.width=s,e.height=t,e};class Oy{constructor(t){const e=t.image,n=es(qe*3,qe),i=n.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);const o=i.getImageData(0,0,qe,qe),r=i.getImageData(qe*2,0,qe,qe);for(let l=0;l<qe*qe;l++){const c=l*4;r.data[c]=0,r.data[c+2]=0,r.data[c+3]=255}this.skin=es(qe,qe),this.skin.getContext("2d").putImageData(o,0,0),this.cov=es(qe,qe),this.cov.getContext("2d").putImageData(r,0,0);const a=(l,c,h,u)=>{const d=es(h,u);return d.getContext("2d").drawImage(n,qe+l,c,h,u,0,0,h,u),d};this.eyes=rf.map(l=>a(l.cx-90,l.cy-105,180,210)),this.brows=af.map(l=>a(l.cx-95,l.cy-50,190,100)),this.eyeMask=this.eyes.map(l=>{const c=es(l.width,l.height),h=c.getContext("2d");return h.drawImage(l,0,0),h.globalCompositeOperation="source-in",h.fillStyle="#f00",h.fillRect(0,0,l.width,l.height),c}),this.browMask=this.brows.map(l=>{const c=es(l.width,l.height),h=c.getContext("2d");return h.drawImage(l,0,0),h.globalCompositeOperation="source-in",h.fillStyle="#0f0",h.fillRect(0,0,l.width,l.height),c}),this.canvas=es(qe*2,qe),this.g=this.canvas.getContext("2d"),this.texture=new bi(this.canvas),this.texture.flipY=!1,this.texture.colorSpace=Fe,this.texture.anisotropy=4,this.texture.generateMipmaps=!0,this.uniform={value:this.texture},this.cur={...Kr.idle},this.name="idle",this.base="idle",this.timed=null,this.forced=null,this.blinkT=2.5,this.blinkU=-1,this.double=!1,this.gaze={x:0,y:0,tx:0,ty:0,t:1},this.key="",this.draw(this.cur,0)}attach(t){const e=t.onBeforeCompile,n=this.uniform;return t.onBeforeCompile=(i,o)=>{e.call(t,i,o),i.uniforms.uFace=n,i.vertexShader=`varying vec3 vFaceP;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFaceP = position;`),i.fragmentShader=`uniform sampler2D uFace; varying vec3 vFaceP;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          vec2 fuv = vec2((vFaceP.x + .1) / .2, (.8 - vFaceP.y) / .16);
          float faceK = 0., faceG = 0.;
          vec2 fcl = clamp(fuv, .002, .998);
          vec3 fcol = texture2D(uFace, vec2(fcl.x * .5, fcl.y)).rgb;
          vec3 fdat = texture2D(uFace, vec2(.5 + fcl.x * .5, fcl.y)).rgb;
          if (fuv.x > 0. && fuv.x < 1. && fuv.y > 0. && fuv.y < 1. && vFaceP.z > .06) {
            // 数据通道经 sRGB 解码，还原为线性权重
            faceG = pow(fdat.r, 1. / 2.2);
            faceK = pow(fdat.g, 1. / 2.2) * smoothstep(.06, .075, vFaceP.z);
            diffuseColor.rgb = mix(diffuseColor.rgb, fcol * diffuse, faceK);
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          #ifdef USE_ROUGHNESSMAP
            texelRoughness = mix(texelRoughness, mix(vec4(.25, .8, .25, 1.), vec4(.85, .3, 0., 1.), faceG), faceK);
            roughnessFactor = roughness * texelRoughness.g;
          #endif`).replace("#include <normal_fragment_maps>",`vec3 faceN0 = normal;
          #include <normal_fragment_maps>
          float eyeR = min(length((fuv - vec2(.234, .4)) / vec2(.2, .22)), length((fuv - vec2(.766, .4)) / vec2(.2, .22)));
          float mouthR = length((fuv - vec2(.5, .79)) / vec2(.24, .1));
          float browR = min(length((fuv - vec2(.21, .14)) / vec2(.17, .1)), length((fuv - vec2(.79, .14)) / vec2(.17, .1)));
          float flatK = (1. - smoothstep(.8, 1.15, min(min(eyeR, mouthR), browR))) * smoothstep(.06, .075, vFaceP.z);
          normal = normalize(mix(normal, faceN0, max(faceK, flatK)));`)},t.customProgramCacheKey=()=>"boy-matte-face-v10",t.needsUpdate=!0,t}set(t){Kr[t]&&(this.base=t)}flash(t,e=1.8){this.timed={name:t,t:e}}force(t){this.forced=t,t&&(this.cur={...Kr[t]},this.blinkU=-1,this.gaze.x=this.gaze.y=0,this.draw(this.cur,0))}update(t){if(this.forced)return;this.timed&&(this.timed.t-=t)<=0&&(this.timed=null),this.name=this.timed?this.timed.name:this.base;const e=Kr[this.name],n=1-Math.exp(-t*11);for(const a in e)this.cur[a]+=(e[a]-this.cur[a])*n;let i=0;if(this.blinkU<0)this.blinkT-=t,this.blinkT<=0&&(this.blinkU=0,this.double=Math.random()<.22);else{const a=this.name==="cozy"?.34:.17;this.blinkU+=t/a;const l=this.blinkU;i=l<.4?l/.4:Math.max(0,1-(l-.4)/.6),i=i*i*(3-2*i),l>=1.3&&(this.double?(this.double=!1,this.blinkU=0):(this.blinkU=-1,this.blinkT=3.2+Math.random()*2.3),i=0)}const o=this.gaze;o.t-=t,o.t<=0&&(o.t=1.2+Math.random()*2.5,o.tx=(Math.random()-.5)*7,o.ty=(Math.random()-.5)*4),o.x+=(o.tx-o.x)*Math.min(1,t*10),o.y+=(o.ty-o.y)*Math.min(1,t*10);const r=Object.values(this.cur).map(a=>Math.round(a*(Math.abs(a)>3?1:60))).join(",")+"|"+Math.round(i*12)+"|"+Math.round(o.x)+","+Math.round(o.y);r!==this.key&&(this.key=r,this.draw(this.cur,i))}draw(t,e){const n=this.g;n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation="source-over",n.globalAlpha=1,n.drawImage(this.skin,0,0),n.drawImage(this.cov,qe,0);const i=o=>{n.save(),n.beginPath(),n.rect(0,0,qe,qe),n.clip(),o(!1),n.restore(),n.save(),n.beginPath(),n.rect(qe,0,qe,qe),n.clip(),n.translate(qe,0),n.globalCompositeOperation="lighter",o(!0),n.restore()};if(t.blush>.01)for(const o of[128,512]){const r=n.createRadialGradient(o,405,4,o,405,78);r.addColorStop(0,`rgba(240,110,100,${.32*t.blush})`),r.addColorStop(1,"rgba(240,110,100,0)"),n.fillStyle=r,n.fillRect(o-80,325,160,160),i(a=>{if(!a)return;const l=n.createRadialGradient(o,405,4,o,405,78);l.addColorStop(0,"rgba(0,255,0,.9)"),l.addColorStop(1,"rgba(0,255,0,0)"),n.fillStyle=l,n.fillRect(o-80,325,160,160)})}rf.forEach((o,r)=>this.eye(n,i,o,r,t,e)),af.forEach((o,r)=>{i(a=>{n.translate(o.cx-o.s*t.browX,o.cy+t.browY+e*4),n.rotate(-o.s*t.browR),n.drawImage(a?this.browMask[r]:this.brows[r],-95,-50)})}),this.mouth(n,i,t),this.texture.needsUpdate=!0}eye(t,e,n,i,o,r){const{cx:a,cy:l,s:c}=n,h=o.arc,u=Math.min(1,o.lid+(1-o.lid)*r),d=1-h,f=o.scale,g=-96*f,x=94*f,p=82*f,m=this.gaze.x,v=this.gaze.y;if(d>.02&&u<.97){const M=g+(x-g)*u*.92,_=x-(x-g)*o.low,y=o.slant*46,b=-c,S=M+y,A=M-y*.6,T=()=>{t.beginPath();const w=a+c*(p+14),E=a+b*(p+14);t.moveTo(w,l+A),t.quadraticCurveTo(a,l+M-44*(1-u*.6),E,l+S),t.lineTo(E,l+_+10),t.quadraticCurveTo(a,l+_-22*Math.min(1,o.low*5),w,l+_+10),t.closePath()};e(w=>{t.globalAlpha=d,T(),t.clip(),t.translate(a+m,l+v),t.scale(f,f),t.drawImage(w?this.eyeMask[i]:this.eyes[i],-90,-105),!w&&o.spark>.05&&(t.fillStyle=`rgba(255,255,255,${.85*o.spark})`,t.beginPath(),t.arc(c<0?38:-6,34,5+4*o.spark,0,7),t.fill())}),(u>.08||o.slant>.1)&&e(w=>{t.globalAlpha=d*Math.min(1,(u+o.slant*.5)*6),t.strokeStyle=w?"#0f0":"#3a1d12",t.lineCap="round",t.lineWidth=10,t.beginPath(),t.moveTo(a+c*p*.9,l+A+10),t.quadraticCurveTo(a,l+M-44*(1-u*.6),a+b*p*.86,l+S+10),t.stroke()})}if(d>.02&&u>.75){const M=d*Nt.smoothstep(u,.75,1);e(_=>{t.globalAlpha=M,t.strokeStyle=_?"#0f0":"#3a1d12",t.lineCap="round",t.lineWidth=11,t.beginPath(),t.moveTo(a-p*.85,l+40),t.quadraticCurveTo(a,l+92,a+p*.85,l+40),t.stroke()})}h>.02&&e(M=>{t.globalAlpha=h,t.strokeStyle=M?"#0f0":"#3a1d12",t.lineCap="round",t.lineJoin="round",t.lineWidth=17,t.beginPath(),t.moveTo(a-66,l+40),t.quadraticCurveTo(a,l-78,a+66,l+40),t.stroke(),t.lineWidth=9,t.beginPath(),t.moveTo(a+c*62,l+30),t.lineTo(a+c*80,l+18),t.stroke()})}mouth(t,e,n){const o=488+n.my,r=n.mw,a=n.mc,l=n.mo;if(l>.04){const c=16+l*80,h=()=>{t.beginPath(),t.moveTo(320-r,o-8),t.quadraticCurveTo(320,o+a*.7,320+r,o-8),t.bezierCurveTo(320+r*.85,o+c*.9,320+r*.4,o+c,320,o+c),t.bezierCurveTo(320-r*.4,o+c,320-r*.85,o+c*.9,320-r,o-8),t.closePath()};e(u=>{if(h(),u){t.fillStyle="#0f0",t.strokeStyle="#0f0",t.lineWidth=12,t.fill(),t.stroke();return}t.fillStyle="#8c3428",t.fill(),t.save(),h(),t.clip(),t.fillStyle="#e8807a",t.beginPath(),t.ellipse(320,o+c+4,r*.6,c*.48,0,0,7),t.fill(),t.strokeStyle="#fff4ea",t.lineWidth=10+8*l,t.beginPath(),t.moveTo(320-r*.8,o-4),t.quadraticCurveTo(320,o+a*.7+4,320+r*.8,o-4),t.stroke(),t.restore(),h(),t.strokeStyle="#9a4632",t.lineWidth=5,t.lineJoin="round",t.stroke()});return}e(c=>{if(t.strokeStyle=c?"#0f0":"#a8503a",t.lineCap="round",t.lineWidth=c?14:8,t.beginPath(),t.moveTo(320-r,o-6),t.quadraticCurveTo(320,o+a*1.6,320+r,o-6),t.stroke(),!c&&a>10){t.lineWidth=5,t.globalAlpha=.6;for(const h of[-1,1])t.beginPath(),t.arc(320+h*(r+2),o-10,7,h>0?-1.2:2.2,h>0?.9:4.3),t.stroke()}})}}const ky=5,By=14;class ph{static async create(t){const[e,n,i,o,r,a,l]=await Promise.all([ha("straw_hat_boy_rigged"),ha("character_barefoot_welded"),ha("sandals_pair_opt"),Xr("straw_hat_boy_sleeping_basecolor.png"),Xr("straw_hat_boy_sleeping_normal.png",!1),Xr("straw_hat_boy_sleeping_rm.png",!1),Xr("boy_face_atlas.png")]);return new ph(t,{shod:e,bare:n,sandals:i,sleepMap:o,sleepNormal:r,sleepRM:a,faceAtlas:l})}constructor(t,e){this.scene=t,this.root=new ie,this.root.name="boy",this.pivot=new ie,this.root.add(this.pivot),t.add(this.root),this.shod=new ef(e.shod),this.bare=new ef(e.bare);for(const o of[this.shod,this.bare]){for(const r of o.meshes)r.material=nf(r.material);o.crown&&(o.crown.material=nf(o.crown.material,{sheen:12089936,sheenRoughness:.8,normal:.7})),this.pivot.add(o.model)}this.rig=this.shod,this.bare.model.visible=!1,this.awakeMaterial=this.bare.body.material,this.sleepMaterial=sf(this.awakeMaterial),this.sleepMaterial.name="sleepMaterial",this.sleepMaterial.map=e.sleepMap,this.sleepMaterial.normalMap=e.sleepNormal,this.sleepMaterial.roughnessMap=e.sleepRM,this.sleepMaterial.needsUpdate=!0,this.face=new Oy(e.faceAtlas),this.face.attach(this.shod.body.material),this.face.attach(this.awakeMaterial),this.gesture=null,this.lookTarget=null,this.look={yaw:0,pitch:0,w:0},this.hatProp=this.makeHatProp(),t.add(this.hatProp),this.sandals=e.sandals.scene;const n=new ei().setFromObject(this.sandals),i=n.max.z-n.min.z;this.sandals.scale.setScalar(.19/i),this.sandals.traverse(o=>{o.isMesh&&(o.material=Ry(o.material),o.castShadow=o.receiveShadow=!0)}),this.sandals.visible=!1,t.add(this.sandals),this.position=new I,this.yaw=0,this.speed=0,this.phase=0,this.gaitAmt=0,this.jog=0,this.locked=!1,this.pose={},this.override=null,this.onStep=null,this.time=0,this.stride=of(0),this.resetJump()}makeHatProp(){const t=this.shod.body.geometry,e=ke.child.modelScale,n=this.shod.hatTris,i=new Map,o=[],r=[],a=[],l=[];for(const x of n){let p=i.get(x);p===void 0&&(p=o.length/3,i.set(x,p),o.push(t.attributes.position.getX(x)*e,t.attributes.position.getY(x)*e,t.attributes.position.getZ(x)*e),r.push(t.attributes.normal.getX(x),t.attributes.normal.getY(x),t.attributes.normal.getZ(x)),a.push(t.attributes.uv.getX(x),t.attributes.uv.getY(x))),l.push(p)}const c=new Ee;c.setAttribute("position",new ne(o,3)),c.setAttribute("normal",new ne(r,3)),c.setAttribute("uv",new ne(a,2)),c.setIndex(l),c.rotateX(Math.atan(fa.slope)),c.computeBoundingBox();const h=c.boundingBox,u=h.getCenter(new I);c.translate(-u.x,-h.min.y,-u.z);const d=sf(this.shod.body.material);d.side=Me;const f=new Bt(c,d);f.castShadow=f.receiveShadow=!0;const g=new Bt(new Ks(.15*e,32).rotateX(Math.PI/2),new Re({color:9071168,roughness:1,side:Me}));return g.position.y=.012,f.add(g),f.visible=!1,f}setBarefoot(t){const e=t?this.bare:this.shod;e!==this.rig&&(this.rig.model.visible=!1,e.model.visible=!0,this.rig=e,this.rig.applyPose(this.pose))}setHatWorn(t){this.bare.setHat(t),this.shod.setHat(t),this.hatOn=t,this.rig&&this.pose&&this.rig.applyPose(this.pose)}setEyesClosed(t){this.bare.body.material=t?this.sleepMaterial:this.awakeMaterial}get hatWorn(){return this.hatOn!==!1}setPose(t){this.pose=t,this.rig.applyPose(t)}place(t,e,n,i=this.yaw){this.position.set(t,e,n),this.yaw=i,this.resetJump(),this.root.position.copy(this.position),this.root.rotation.set(0,i,0),this.pivot.position.set(0,0,0),this.pivot.rotation.set(0,0,0),this.root.updateMatrixWorld(!0)}jump(){this.locked||(this.jumpBuffer=.1)}get airborne(){return this.air}resetJump(){this.air=!1,this.vy=0,this.airT=0,this.landT=1,this.jumpBuffer=0,this.coyote=.1,this.airBlend=0,this.groundY=this.position.y,this.takeoff=this.position.y}update(t,e,n,i){if(this.time+=t,this.locked)return;const o=Math.min(1,e.length()),r=o>.05?i?2.05:.95*Math.max(.5,Math.min(1,o/.6)):0;if(this.air?r?this.speed+=(Math.max(r,1.3)-this.speed)*(1-Math.exp(-t*5)):this.speed*=Math.exp(-t*4):(this.speed+=(r-this.speed)*(1-Math.exp(-t*(r>this.speed?7:9))),this.speed<.02&&!r&&(this.speed=0)),r){let p=Math.atan2(e.x,e.z)-this.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),this.yaw+=p*(1-Math.exp(-t*(this.air?5:11)))}const a=i&&r?1:0;this.air||(this.jog+=(a-this.jog)*(1-Math.exp(-t*(a?6:5)))),this.stride=of(this.jog);const l=this.speed*t;if(l>0){const{x,z:p}=this.position;let m=0;const v=n.slideAround?.(x,p,x+Math.sin(this.yaw)*l,p+Math.cos(this.yaw)*l);v&&(this.air&&n.canAir?n.canAir(x,p,v[0],v[1],this.position.y,this.takeoff):n.canWalk(x,p,v[0],v[1]))&&(m=l,this.position.x=v[0],this.position.z=v[1]);for(const M of m?[]:[0,.5,-.5,1,-1,1.35,-1.35]){const _=l*Math.cos(M*.6),y=Math.sin(this.yaw+M),b=Math.cos(this.yaw+M),S=x+y*_,A=p+b*_;if(this.air&&n.canAir?n.canAir(x,p,S,A,this.position.y,this.takeoff):n.canWalk(x,p,S,A)&&(!this.air||n.getTerrainHeight(S,A)<this.position.y+.12)){m=_,this.position.x=S,this.position.z=A;break}}if(this.blocked=m===0,this.blocked&&(this.speed*=.8),!this.air){const M=this.phase;this.phase=(this.phase+m/this.stride)%1,(M<.5&&this.phase>=.5||this.phase<M)&&this.onStep?.(this.phase<M?"L":"R")}}let c=n.getTerrainHeight(this.position.x,this.position.z);if(n.surfaceAt){const x=n.surfaceAt(this.position.x,this.position.z);Math.abs(x-c)<.3&&(c+=(x-c)*(1-Nt.smoothstep(this.speed,.1,.6)))}if(!this.air&&n.isSand?.(this.position.x,this.position.z)&&n.surfaceAt){let x=c;const p=Math.cos(this.yaw),m=Math.sin(this.yaw);for(const v of[-.07,.07])x=Math.max(x,n.surfaceAt(this.position.x+p*v,this.position.z-m*v));c+=Math.min(.03,x-c)*.5}this.groundY=c,this.jumpBuffer>0&&this.coyote>0&&!this.override&&(this.air=!0,this.vy=n.jumpV||ky,this.airT=0,this.jumpBuffer=0,this.coyote=0,this.takeoff=this.position.y,this.onJump?.()),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.air&&n.canAir&&c<this.position.y-.3&&(this.air=!0,this.vy=0,this.airT=.15,this.coyote=.1,this.takeoff=this.position.y),this.air?(this.airT+=t,this.coyote=Math.max(0,this.coyote-t),this.vy-=By*t,this.position.y+=this.vy*t,(this.vy<=0||this.position.y<c-.05)&&this.position.y<=c&&(this.position.y=c,this.air=!1,this.vy=0,this.landT=0,this.coyote=.1,n.onLanded?.(this.position.x,this.position.z,this.takeoff),this.onLand?.())):(this.coyote=.1,this.landT+=t,n.onGround?.(this.position.x,this.position.z),this.position.y+=(c-this.position.y)*Math.min(1,t*18),Math.abs(c-this.position.y)>.5&&(this.position.y=c)),this.root.position.copy(this.position),this.root.rotation.set(0,this.yaw,0),this.gaitAmt+=((this.speed>.05?Math.min(1,this.speed/.7):0)-this.gaitAmt)*(1-Math.exp(-t*8));const h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=n.surfaceAt||n.getTerrainHeight,f=(x,p)=>{const m=x==="L"?.07:-.07,v=d(this.position.x+h*p+u*m,this.position.z+u*p-h*m);return Nt.clamp(v-this.position.y,-.05,.05)};this.idleT=this.speed>.05||this.override||this.air?0:(this.idleT||0)+t,this.lookAmt=(this.lookAmt||0)+((this.idleT>1.2?1:0)-(this.lookAmt||0))*Math.min(1,t*3);let g=Uy(zy(this.time,this.lookAmt*(1-this.look.w*.8)),this.air?0:f("L",0),this.air?0:f("R",0));if(this.applyLook(g,t),this.gaitAmt>.01&&(g=ai(g,dh(this.phase,this.stride,this.gaitAmt,this.jog,this.air?null:f),Math.min(1,this.gaitAmt*2))),this.air&&(this.lastAir=Py(this.airT,this.vy,this.gaitAmt)),this.airBlend+=((this.air?1:0)-this.airBlend)*(1-Math.exp(-t*(this.air?22:16))),this.lastAir&&this.airBlend>.01&&(g=ai(g,this.lastAir,this.airBlend)),!this.air&&this.landT<.3){const x=this.landT/.3,p=Math.sin(Math.min(1,x*3.5)*Math.PI/2)*(1-Nt.smoothstep(x,.25,1));g=ai(g,Iy(p),Math.min(1,p*1.4)*(1-this.gaitAmt*.45))}if(this.gesture){const x=this.gesture;x.t+=t;const p=x.t/x.dur;if(p>=1||this.override||this.air||this.speed>.4)this.gesture=null;else{const m=Nt.smoothstep(p,0,x.kind==="pickup"?.35:.15)*(1-Nt.smoothstep(p,x.kind==="pickup"?.5:.8,1)),v=x.kind==="pickup"?Ly:x.kind==="warm"?Ny:Dy;g=ai(g,v(m,this.time),Math.min(1,m*3))}}this.override&&(g=this.override(g,t)||g),this.setPose(g)}act(t,e,n=null){n&&(this.yaw=Math.atan2(n.x-this.position.x,n.z-this.position.z)),this.speed=0,this.gesture={kind:t,dur:e,t:0}}applyLook(t,e){const n=this.look,i=this.lookTarget;let o=0,r=0,a=0;if(i&&!this.override&&!this.air&&!this.gesture){const h=i.x-this.position.x,u=i.z-this.position.z;let d=Math.atan2(h,u)-this.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),Math.abs(d)<1.9&&(o=Nt.clamp(d,-.75,.75),r=Nt.clamp(Math.atan2(this.position.y+.85-i.y,Math.max(.4,Math.hypot(h,u))),-.25,.4),a=1)}const l=1-Math.exp(-e*4);if(n.w+=(a-n.w)*l,a&&(n.yaw+=(o-n.yaw)*l,n.pitch+=(r-n.pitch)*l),n.w<.01)return;const c=(h,u,d)=>{const f=t[h]||[0,0,0];t[h]=[f[0]+u,f[1]+d,f[2],f[3]||0]};c("Chest",0,n.yaw*.15*n.w),c("Neck",n.pitch*.4*n.w,n.yaw*.35*n.w),c("Head",n.pitch*.6*n.w,n.yaw*.5*n.w)}}class Hy{constructor(t,e){this.camera=t,this.yaw=0,this.pitch=.32,this.dist=4.2,this.target=new I,this.fixed=null,this.clamp=null;let n=null;e.addEventListener("pointerdown",o=>{if(n)return;const r=o.pointerType==="touch";if(!(r&&o.clientX<innerWidth*.5)&&(n={x:o.clientX,y:o.clientY,id:o.pointerId,k:r?1.2:1},r)){o.preventDefault();try{e.setPointerCapture(o.pointerId)}catch{}}}),window.addEventListener("pointermove",o=>{!n||o.pointerId!==n.id||this.blockDrag||(this.yaw-=(o.clientX-n.x)*.006*n.k,this.pitch=Nt.clamp(this.pitch+(o.clientY-n.y)*.005*n.k,-.1,1.35),n.x=o.clientX,n.y=o.clientY)});const i=o=>{n&&o.pointerId===n.id&&(n=null)};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),e.addEventListener("wheel",o=>{o.preventDefault(),this.dist=Nt.clamp(this.dist*(1+Math.sign(o.deltaY)*.1),1.4,14)},{passive:!1})}follow(t,e,n=!1){if(this.fixed){this.camera.position.copy(this.fixed.pos),this.camera.lookAt(this.fixed.look);return}const i=n?1:1-Math.exp(-e*8);this.target.lerp(t,i);const o=(c,h)=>{const u=Math.cos(h);return new I(Math.sin(c)*u,Math.sin(h),Math.cos(c)*u)};let r=o(this.yaw,this.pitch),a=this.dist;if(this.occlude){const c=new I,h=x=>{for(let p=.05;p<this.dist+.08;p+=.08)if(c.copy(this.target).addScaledVector(x,Math.min(p,this.dist)),this.occlude(c,this.target))return Math.max(0,p-.2);return this.dist};a=h(r);const u=Math.min(1.8,this.dist);let d=0,f=0;if(a<u){let x=a;const p=[];for(const m of[.35,.7,1.05,1.4,1.8])for(const v of[1,-1])p.push([m*v,0],[m*v,.3]);for(const m of[.3,.6,.9,1.1])p.push([0,m]);p.sort((m,v)=>Math.abs(m[0])+m[1]*1.2-Math.abs(v[0])-v[1]*1.2);for(const[m,v]of p){const M=h(o(this.yaw+m,Math.min(1.4,this.pitch+v)));if(M>x+.25&&(x=M,d=m,f=v,M>=u))break}}const g=this.avoid||(this.avoid={y:0,p:0});if(n)g.y=d,g.p=f;else{const x=1-Math.exp(-e*6);g.y+=(d-g.y)*x,g.p+=(f-g.p)*x}if((g.y||g.p)&&(r=o(this.yaw+g.y,Math.min(1.4,this.pitch+g.p)),a=h(r),a<.4&&(d!==g.y||f!==g.p))){const x=o(this.yaw+d,Math.min(1.4,this.pitch+f)),p=h(x);p>a&&(g.y=d,g.p=f,r=x,a=p)}}else this.avoid&&(this.avoid.y=this.avoid.p=0);n||this.cur==null||a<this.cur?this.cur=a:this.cur+=(a-this.cur)*Math.min(1,e*3);const l=r.multiplyScalar(Math.max(this.cur,.01)).add(this.target);if(this.clamp){const c=l.clone();this.clamp(l),this.occlude&&this.occlude(l,this.target)&&l.copy(c)}this.camera.position.copy(l),this.camera.lookAt(this.target)}forward(){return new I(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}}const Vy=ke.child.modelScale,Lo=Math.PI/180,xn=(s,t,e)=>new I(s,t,e),vn=(s,t,e)=>s+(t-s)*e,to=s=>Math.min(1,Math.max(0,s)),kd=s=>(s=to(s),s*s*(3-2*s)),Oe={Pelvis:xn(0,.305,-.01),Spine:xn(0,.39,-.008),Chest:xn(0,.485,-.005),UpperArmR:xn(-.095,.56,-.01),ForearmR:xn(-.138,.455,-.016),HandR:xn(-.16,.36,-.006),ThighR:xn(-.062,.305,-.012),ShinR:xn(-.065,.185,-.022),FootR:xn(-.07,.072,-.024)};for(const s of Object.keys(Oe))Oe[s].multiplyScalar(Vy),s.endsWith("R")&&(Oe[s.slice(0,-1)+"L"]=xn(-Oe[s].x,Oe[s].y,Oe[s].z));const Dc=s=>new Ce().setFromEuler(new cn(s[0],s[1],s[2],"YXZ")),as=s=>{const t=new cn().setFromQuaternion(s,"YXZ");return[t.x,t.y,t.z]};function cf(s,t){const e=s.clone().normalize();let n=t.clone().addScaledVector(e,-t.dot(e));n.lengthSq()<1e-8&&(n=xn(1,0,0).addScaledVector(e,-e.x)),n.normalize();const i=new I().crossVectors(n,e);return new Ce().setFromRotationMatrix(new re().makeBasis(n,e,i))}function lf(s,t,e,n){return cf(e,n).multiply(cf(s,t).invert())}function Gy(s,t,e,n,i,o,r,a=null){const l=s.distanceTo(t),c=t.distanceTo(e),h=i.clone().sub(n),u=Nt.clamp(h.length(),Math.abs(l-c)+.01,(l+c)*.995),d=h.normalize(),f=(l*l-c*c+u*u)/(2*u),g=Math.sqrt(Math.max(0,l*l-f*f)),x=o.clone().addScaledVector(d,-o.dot(d)).normalize(),p=n.clone().addScaledVector(d,f).addScaledVector(x,g),m=n.clone().addScaledVector(d,u),v=new I().crossVectors(d,x).normalize(),M=t.clone().sub(s).normalize(),_=e.clone().sub(t).normalize(),y=new I().crossVectors(M,r).normalize();let b=lf(M,y,p.clone().sub(n),v),S=lf(_,y,m.clone().sub(p),v);if(a){const A=(T,w,E)=>new Ce().setFromUnitVectors(T.clone().applyQuaternion(E),w.clone().normalize()).multiply(E);b=A(M,p.clone().sub(n),a),S=A(_,m.clone().sub(p),b)}return{q1:b,q2:S,mid:p,end:m}}const $r=[{p:0,knee:8,coil:10,lean:4,dip:2,spread:.02,stride:.03,r:[.55,-.8,-.2],rb:[.1,-.6,.8],rf:36,l:[.5,-.8,.3],lb:[-.3,.4,.8],lf:30},{p:.3,knee:18,coil:22,lean:8,dip:4,spread:.035,stride:.05,r:[.68,-.66,-.3],rb:[.1,-.65,.75],rf:44,l:[.48,-.66,.58],lb:[-.4,.5,.75],lf:36},{p:.6,knee:34,coil:40,lean:14,dip:8,spread:.05,stride:.08,r:[.78,-.54,-.32],rb:[.1,-.7,.7],rf:50,l:[.44,-.6,.68],lb:[-.4,.55,.7],lf:42},{p:.9,knee:52,coil:54,lean:19,dip:11,spread:.07,stride:.1,r:[.85,-.45,-.28],rb:[.1,-.7,.7],rf:55,l:[.4,-.55,.75],lb:[-.4,.6,.7],lf:45},{p:1,knee:56,coil:58,lean:21,dip:12,spread:.075,stride:.1,r:[.86,-.42,-.3],rb:[.1,-.7,.7],rf:58,l:[.4,-.53,.76],lb:[-.4,.6,.7],lf:46}];function mh(s){const t=to(s);let e=0;for(;e<$r.length-2&&t>$r[e+1].p;)e++;const n=$r[e],i=$r[e+1],o=to((t-n.p)/(i.p-n.p)),r={};for(const a of Object.keys(n))r[a]=Array.isArray(n[a])?n[a].map((l,c)=>vn(l,i[a][c],o)):vn(n[a],i[a],o);return r}function hf(s,t,e,n,i,o,r){const a=Oe["Forearm"+t].clone().sub(Oe["UpperArm"+t]).normalize(),l=Oe["Hand"+t].clone().sub(Oe["Forearm"+t]).normalize(),c=xn(n[0]*e,n[1],n[2]).normalize().applyQuaternion(r),h=xn(i[0]*e,i[1],i[2]).applyQuaternion(r);h.addScaledVector(c,-h.dot(c)).normalize();const u=o*Lo,d=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(h,Math.sin(u)).normalize(),f=new Ce().setFromUnitVectors(a,c),g=xn(0,0,1).applyQuaternion(f);g.addScaledVector(c,-g.dot(c)).normalize();const x=Math.atan2(new I().crossVectors(g,h).dot(c),g.dot(h));f.premultiply(new Ce().setFromAxisAngle(c,Nt.clamp(x*.6,-.9,.9)));const p=new Ce().setFromUnitVectors(l.clone().applyQuaternion(f),d).multiply(f);s["UpperArm"+t]=as(f),s["Forearm"+t]=as(f.clone().invert().multiply(p))}function gh(s){const t={},e=s.coil*Lo,n=s.lean*Lo,i=s.dip*Lo,o=Oe.ThighL.distanceTo(Oe.ShinL),r=Oe.ShinL.distanceTo(Oe.FootL),a=s.knee*Lo,l=Math.sqrt(o*o+r*r+2*o*r*Math.cos(a)),c=Oe.ThighL.distanceTo(Oe.FootL),h=Math.max(0,c-Math.sqrt(Math.max(.01,l*l-s.stride*s.stride-s.spread*s.spread))),u=xn(s.shiftX||0,-h,s.shiftZ||0);t.offset=u.toArray();const d=[n*.3,-e*.35,0],f=[n*.4,-e*.35,i*.55],g=[n*.3,-e*.3,i*.45];t.Pelvis=d,t.Spine=f,t.Chest=g;const x=Dc(d),p=x.clone().multiply(Dc(f)),m=p.clone().multiply(Dc(g)),v=Oe.Pelvis.clone().add(u),M=Oe.Spine.clone().sub(Oe.Pelvis).applyQuaternion(x).add(v);Oe.Chest.clone().sub(Oe.Spine).applyQuaternion(p).add(M);const _=new Ce().setFromEuler(new cn(.06,0,0,"YXZ")),y=m.clone().invert().multiply(_),b=new Ce().slerp(y,.45);t.Neck=as(b),t.Head=as(b.clone().invert().multiply(y));for(const[A,T]of[["L",1],["R",-1]]){const w=Oe["Thigh"+A].clone().sub(Oe.Pelvis).applyQuaternion(x).add(v),E=Oe["Foot"+A].clone();E.x+=T*s.spread,E.z+=T*s.stride,A==="R"&&s.heel&&(E.y+=s.heel);const P=xn(T*.2,0,1),z=Gy(Oe["Thigh"+A],Oe["Shin"+A],Oe["Foot"+A],w,E,P,xn(0,0,1));t["Thigh"+A]=as(x.clone().invert().multiply(z.q1)),t["Shin"+A]=as(z.q1.clone().invert().multiply(z.q2));const L=new Ce().setFromEuler(new cn(A==="R"&&s.heel?s.heel*8:0,T*.1,0,"YXZ"));t["Foot"+A]=as(z.q2.clone().invert().multiply(L))}const S=A=>m.clone().invert().multiply(new Ce().slerp(m,A));return hf(t,"R",-1,s.r,s.rb,s.rf,S(s.rFollow??.6)),hf(t,"L",1,s.l,s.lb,s.lf,S(s.lFollow??.35)),t.HandR=s.handR||[0,0,0],t.HandL=s.handL||[-.05,0,0],t}const uf=(s,t,e)=>s.map((n,i)=>vn(n,t[i],e));function ff(s,t=0){const e=mh(s);e.shiftZ=-.03*to(s),e.handR=[-.1-.08*s,-.15,0];const n=kd((s-.65)/.3);return n>0&&(e.rf+=Math.sin(t*38)*1.2*n,e.coil+=Math.sin(t*31)*.6*n),gh(e)}function df(s){const t=to(s),e=mh(s);return e.coil=vn(2,-8,t),e.knee=vn(10,32,t),e.lean=vn(6,16,t),e.dip=vn(2,10,t),e.shiftZ=vn(.01,.05,t),e.r=[.75,-.5,.42],e.rb=[-.3,.15,1],e.rf=vn(35,30,t),e.rFollow=1,e.lFollow=1,e.l=[.6,-.75,.1],e.lb=[-.2,.1,1],e.lf=40,e.handR=[.1,-.3,0],e.heel=.01*t,gh(e)}function pf(s){const t=to(s),e=mh(s),n=kd((t-.1)/.8);return e.coil=-vn(6,40,n),e.knee=vn(10,28,n),e.lean=vn(6,18,n),e.dip=vn(0,-5,n),e.shiftZ=vn(.01,.07,n),e.r=uf([.4,-.75,.52],[.05,-.55,.83],n),e.rb=[-1,.15,.3],e.rf=vn(35,50,n),e.rFollow=1,e.lFollow=1,e.l=uf([.5,-.85,.05],[.6,-.75,-.3],n),e.lb=[-.1,0,1],e.lf=vn(30,42,n),e.handR=[vn(.3,.22,n),0,0],e.heel=.025*n,gh(e)}const mf={diameter:.055,thickness:.016};function Wy(){const s=new je(1,28,16),t=s.attributes.position,e=new Float32Array(t.count*3),n=new Tt(10128508),i=new Tt(7694944),o=new Tt(12102554),r=new Tt;for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),d=Math.atan2(u,c),f=1+.07*Math.sin(d*2+.4)+.04*Math.sin(d*3+1.7),g=Math.sign(h)*Math.pow(Math.abs(h),.8),x=mf.diameter/2;t.setXYZ(l,c*x*f,g*mf.thickness/2+8e-4*c,u*x*.84*f);const p=.5+.5*Math.sin(c*9.1+u*7.3+h*5)*Math.sin(u*13-c*4);r.copy(i).lerp(n,.55+.45*p).lerp(o,Math.max(0,h)*.25),e.set([r.r,r.g,r.b],l*3)}s.setAttribute("color",new Be(e,3)),s.computeVertexNormals();const a=new Bt(s,new Re({vertexColors:!0,roughness:.55,metalness:0}));return a.castShadow=!0,a.receiveShadow=!0,a}const Zr=9.8;function Xy(s,t){const e=4.5+s*13.5,n=-.06+t*.34;return{speed:e,lift:n}}const gf=[.72,.9],Nl=s=>s>=gf[0]&&s<=gf[1];function qy(s,t,e,n,i,o,r=0,a=0){const{speed:l,lift:c}=Xy(e,n),h=s.clone(),u=t.clone().multiplyScalar(l);u.y=l*c;const d=v=>(v+Math.sqrt(v*v+2*Zr*s.y))/Zr;if(r>0&&d(u.y)*l<r){const v=r/l;u.y=(.5*Zr*v*v-s.y)/v}const f=[h.clone()],g=[],x=1/120;let p=0,m=0;for(;m<8;){if(u.y-=Zr*x,h.addScaledVector(u,x),m+=x,h.y<=0){if(h.y=0,!i(h.x,h.z)){o?.("land",h.clone(),m,0);break}const v=Math.hypot(u.x,u.z),M=Math.atan2(-u.y,v),_=p===0&&r>0?Math.min(M,.22+n*.3):M,y=Nt.clamp(1-(_-.14)/.5+a,0,1);if(v<3.8-a*4||y<=.02||p>=16||p===0&&e<.15){o?.("sink",h.clone(),m,v);break}p++,g.push(h.clone()),o?.("skip",h.clone(),m,v);const b=1-Math.min(1,Math.abs(n-.2)/.6),S=.55+.17*y+.12*b+(Nl(e)?.035:0)+a*.15;u.x*=S,u.z*=S,u.y=.5+v*.09*(.6+.4*y)}f.push(h.clone())}return{path:f,hits:g,skips:p,time:m}}const Ta=s=>1-Math.pow(1-Nt.clamp(s,0,1),3);function Yy(){return new Ne({uniforms:{uA:{value:0},uC:{value:new Tt(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`})}function jy(){return new Ne({uniforms:{uA:{value:0},uS:{value:Math.random()*10},uC:{value:new Tt(.85,.97,1)}},transparent:!0,depthWrite:!1,side:Me,vertexShader:`uniform float uS; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position;
      float a=uv.x*6.2832; float sp=.6+.4*sin(a*9.+uS)*sin(a*5.+uS*2.);
      p.y*=mix(1., sp, uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA, uS; uniform vec3 uC; varying vec2 vUv;
      void main(){ float a=vUv.x*6.2832;
        float streak=.55+.45*sin(a*23.+uS);
        float al = (1.-vUv.y*.75)*streak*smoothstep(0.,.1,vUv.y);
        gl_FragColor=vec4(mix(uC, vec3(1.), vUv.y), al*uA);
        #include <colorspace_fragment>
      }`})}class Ky{constructor(t){this.scene=t,this.items=[],this.tex=lr(),this.ringGeo=new tr(.68,1,72).rotateX(-Math.PI/2),this.dropGeo=new je(.02,8,6),this.dropMat=new Re({color:14217471,emissive:8368328,emissiveIntensity:.6,roughness:.05,metalness:.2,transparent:!0,opacity:.85}),this.crownGeo=new Le(1,.5,1,48,4,!0).translate(0,.5,0),this.foamGeo=new mn(1,1).rotateX(-Math.PI/2),this.colGeo=new Le(.35,1,1,24,4,!0).translate(0,.5,0),this.tint=new Tt(1,1,1)}add(t,e,n,i=0,o=!1){return t.visible=!1,this.scene.add(t),this.items.push({o:t,t:-i,life:e,f:n,keep:o}),t}ring(t,e,n=0,i=2,o=1,r=null){const a=new Bt(this.ringGeo,Yy());a.material.uniforms.uC.value.copy(r||this.tint),a.position.set(t.x,.02,t.z),a.renderOrder=3,this.add(a,i,l=>{const c=.1+e*(1-Math.pow(1-l,2.2));a.scale.set(c,1,c),a.material.uniforms.uA.value=o*Math.pow(1-l,1.3)*Math.min(1,l*10)},n)}crown(t,e,n,i,o,r=0,a=this.crownGeo){const l=new Bt(a,jy());l.material.uniforms.uC.value.copy(this.tint).multiply(new Tt(.75,.92,1)),l.position.set(t.x,0,t.z),l.renderOrder=4,this.add(l,o,c=>{const h=e+(n-e)*Ta(c);l.scale.set(h,i*Math.sin(Math.min(1,c*1.15)*Math.PI)+.001,h),l.material.uniforms.uA.value=.85*(1-c*c)},r)}drops(t,e,n,i,o,r,a=.9,l=1){const c=new Cn(this.dropGeo,this.dropMat,e);c.frustumCulled=!1;const h=Array.from({length:e},()=>{const d=Math.random()*Math.PI*2,f=n*(.3+Math.random());return{v:new I(Math.cos(d)*f+o.x*r*Math.random(),i*(.5+Math.random()*.8),Math.sin(d)*f+o.z*r*Math.random()),s:l*(.5+Math.random())}}),u=new re;this.add(c,a,d=>{const f=d*a;h.forEach((g,x)=>{const p=g.v.y*f-4.9*f*f,m=p<0?0:g.s*(1-d*d);u.makeScale(m,m*1.5,m).setPosition(t.x+g.v.x*f,Math.max(0,p),t.z+g.v.z*f),c.setMatrixAt(x,u)}),c.instanceMatrix.needsUpdate=!0},0,!0)}mist(t,e,n){const i=new li(new yi({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1,opacity:0}));i.position.set(t.x,.15,t.z),this.add(i,n,o=>{i.scale.setScalar(e*(.5+o)),i.position.y=.12+o*.25,i.material.opacity=.45*(1-o)})}splash(t,e,n){const i=1.05+e*.9;this.drops(t,Math.round(22+e*20),.8*i,1.7*i,n,1*e,.7),this.drops(t,10,.35*i,2.2*i,n,.4,.8,.8),this.crown(t,.08,.42*i,.38*i,.5),this.crown(t,.05,.26*i,.55*i,.42,.03),this.crown(t,.12,.6*i,.18*i,.6,.06),this.mist(t,.8*i,.6);const o=new Bt(this.foamGeo,new tn({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1}));o.position.set(t.x,.015,t.z),o.renderOrder=2,this.add(o,1.6,r=>{const a=(.5+.9*Ta(r))*i;o.scale.set(a,1,a),o.material.opacity=.9*(1-r)});for(let r=0;r<4;r++)this.ring(t,(1.5-r*.25)*i,r*.16,2.2-r*.2,1-r*.15)}plume(t){this.splash(t,1.1,new I),this.crown(t,.12,.16,1,.8,.08,this.colGeo),this.crown(t,.07,.1,1.3,.7,.12,this.colGeo),this.drops(t,30,.45,3.8,new I,0,1.2,1.1),this.mist(t,1.3,.9);for(let e=0;e<3;e++)this.ring(t,2.4-e*.4,.3+e*.25,2.6)}update(t){this.items=this.items.filter(e=>{if(e.t+=t,e.t<0)return e.o.visible=!1,!0;e.o.visible=!0;const n=e.t/e.life;return n>=1?(this.scene.remove(e.o),e.keep?e.o.dispose():e.o.material.dispose(),!1):(e.f(n),!0)})}clear(){this.update(100)}}function $y(s){return s>=10?`${s} 跳 · 绝佳！`:s>=6?`${s} 跳 · 漂亮！`:s>=3?`${s} 跳！`:`${s} 跳`}class Zy{constructor({scene:t,boy:e,island:n,hud:i,audio:o}){Object.assign(this,{scene:t,boy:e,island:n,hud:i,audio:o}),this.state="idle",this.power=0,this.angle=.2,this.aimYaw=0,this.best=Number(localStorage.getItem("island.best")||0),this.fx=new Ky(t),this.stone=Wy(),this.stone.visible=!1,t.add(this.stone),this.glint=new li(new yi({map:lr(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,blending:Qe,toneMapped:!1})),this.glint.scale.setScalar(.11),this.glint.visible=!1,t.add(this.glint),this.trailN=6;const r=new Le(1,1,1,6,1,!0).translate(0,.5,0);this.trail=new Cn(r,new tn({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:Qe,toneMapped:!1,side:Me}),this.trailN),this.trail.frustumCulled=!1,this.trail.visible=!1,t.add(this.trail),this.arcN=18,this.arc=new Cn(new je(.028,10,8),new tn({color:16773296,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),this.arcN);const a=new Ne({uniforms:{uC:{value:new Tt(16762976)},uA:{value:.5}},transparent:!0,depthWrite:!1,blending:Qe,vertexShader:"varying vec2 vU; void main(){ vU=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0,0,0,1); float s=length(instanceMatrix[0].xyz); c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float r=length(vU-.5)*2.; float a=pow(max(0.,1.-r),2.)*uA; gl_FragColor=vec4(uC*a,a); }"});this.arcGlow=new Cn(new mn(.2,.2),a,this.arcN);for(const h of[this.arc,this.arcGlow])h.frustumCulled=!1,h.visible=!1,h.renderOrder=6,t.add(h);this.marker=new ie;const l=new tn({color:16769162,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});this.marker.add(new Bt(new tr(.3,.38,48).rotateX(-Math.PI/2),l)),this.marker.add(new Bt(new tr(.1,.15,32).rotateX(-Math.PI/2),l)),this.markerGlow=new Bt(new mn(1.2,1.2).rotateX(-Math.PI/2),new tn({map:this.fx.tex,color:16762976,transparent:!0,opacity:.5,depthWrite:!1,blending:Qe})),this.marker.add(this.markerGlow),this.marker.visible=!1,t.add(this.marker);const c=n.pierRect;this.pierEnd=c.z1+.35,this.isWater=(h,u)=>n.terrain.at(h,u)<-.01&&!(Math.abs(h)<1.75&&u>c.z0-.1&&u<this.pierEnd),this.forced=!1,i.setBest(this.best)}onPier(){const t=this.boy.position;return this.island.onPier(t.x,t.z)&&t.z>this.pierEnd-4.5}zone(){const t=this.boy.position;if(this.onPier())return new I(0,0,1);if(this.island.onPier(t.x,t.z))return this.forced?new I(0,0,1):null;const e=this.island.seaDirection(t.x,t.z);if(e)return e;if(this.forced){const n=new I(t.x,0,t.z);return n.lengthSq()>.01?n.normalize():new I(0,0,1)}return null}get busy(){return this.state!=="idle"}begin(){if(this.state!=="idle"||this.boy.locked)return!1;const t=this.zone();return t?(this.pier=this.island.onPier(this.boy.position.x,this.boy.position.z),this.baseYaw=Math.atan2(t.x,t.z),this.aimYaw=0,this.angle=.2,this.state="charge",this.t=0,this.power=0,this.boy.yaw=this.baseYaw,this.boy.speed=0,this.boy.override=e=>this.poseFor(e),!0):!1}dir(){const t=this.baseYaw+this.aimYaw;return new I(Math.sin(t),0,Math.cos(t))}origin(){const t=this.dir(),e=new I(-t.z,0,t.x);return this.boy.position.clone().addScaledVector(t,.3).addScaledVector(e,.15).add(new I(0,.55,0))}minDist(t,e){let n=0;for(let i=0;i<14;i+=.1){const o=t.x+e.x*i,r=t.z+e.z*i;if(!this.isWater(o,r))n=i;else if(i>n+1.2)break}if(this.pier){const i=(this.pierEnd+1.8-t.z)/Math.max(.5,e.z);return Math.max(i,n+1.5)}return n>0?n+1:0}run(t){const e=this.origin(),n=this.dir();return qy(e,n,this.power,this.angle,this.isWater,t,this.minDist(e,n),this.special?.08:0)}poseFor(t){const e=this.power;if(this.state==="charge")return ai(t,ff(e,this.t),Ta(this.t*6));if(this.state==="throw"){const n=Nt.clamp(this.t/this.throwTime,0,1);return ai(ff(e,0),df(e),n*n*(3-2*n))}if(this.state==="fly"){const n=ai(df(e),pf(e),Ta(this.t/.1));return ai(n,t,Nt.smoothstep(this.t,.55,1.3))}return this.state==="done"&&this.sim.time<1.3?ai(pf(e),t,Nt.smoothstep(this.sim.time+this.t,.55,1.3)):t}get throwTime(){return .16-.07*this.power}holdStone(){const t=this.boy.rig.bones.HandR;this.stone.parent!==t&&t.add(this.stone);const e=ke.child.modelScale;this.stone.scale.setScalar(1/e),this.stone.position.set(-.023,.085,.012),this.stone.rotation.set(0,.3,Math.PI/2),this.stone.visible=!0}freeStone(){this.stone.parent!==this.scene&&this.scene.add(this.stone),this.stone.scale.setScalar(1)}showArc(t){this.arc.visible=this.arcGlow.visible=t,t||(this.marker.visible=!1)}preview(){const t=this.run(),e=t.hits[0];let n=t.path.length-1;e&&(n=t.path.findIndex((a,l)=>l>0&&a.y<=1e-4)),n<1&&(n=t.path.length-1);const i=new re,o=Nl(this.power);this.arc.material.color.set(o?16774856:16769696),this.arcGlow.material.uniforms.uC.value.set(o?16756800:16767120),this.arcGlow.material.uniforms.uA.value=o?.9:.6;const r=this.t*2.5%1;for(let a=0;a<this.arcN;a++){const l=(a+r)/this.arcN,c=l*n,h=Math.floor(c),u=t.path[h].clone().lerp(t.path[Math.min(n,h+1)],c-h),d=.8+l*1.1;i.makeScale(d,d,d).setPosition(u),this.arc.setMatrixAt(a,i),this.arcGlow.setMatrixAt(a,i)}this.arc.instanceMatrix.needsUpdate=this.arcGlow.instanceMatrix.needsUpdate=!0,this.showArc(!0),this.marker.visible=!!e,e&&(this.marker.position.set(e.x,.03,e.z),this.marker.scale.setScalar(1+Math.sin(this.t*8)*.12))}nudgeAim(t,e){if(this.state!=="charge")return;const n=this.pier?.45:.8;this.aimYaw=Nt.clamp(this.aimYaw+t,-n,n),this.angle=Nt.clamp(this.angle+e,0,1),this.boy.yaw=this.baseYaw+this.aimYaw}release(){this.state==="charge"&&(this.power=Math.max(.08,this.power),this.state="throw",this.t=0,this.showArc(!1),this.hud.setCharge(null))}launch(){this.events=[],this.flyDir=this.dir(),this.sim=this.run((n,i,o,r)=>this.events.push({type:n,p:i,t:o,s:r})),this.state="fly",this.t=0,this.count=0,this.boy.root.updateMatrixWorld(!0),this.handOff=this.stone.parent!==this.scene?this.stone.getWorldPosition(new I).sub(this.sim.path[0]):new I,this.freeStone(),this.stone.position.copy(this.sim.path[0]).add(this.handOff),this.glint.position.copy(this.stone.position);const t=new re().makeScale(0,0,0);for(let n=0;n<this.trailN;n++)this.trail.setMatrixAt(n,t);this.trail.instanceMatrix.needsUpdate=!0,this.stone.visible=!0,this.trail.visible=!0,this.glint.visible=!0,this.hud.setSkips(0),this.buoyHit=!1,this.lastI=0;const e=this.special?this.special.trail:16777215;this.trail.material.color.set(e),this.glint.material.color.set(e),this.glint.scale.setScalar(this.special?.16:.11)}setSpecial(t){this.special=t;const e=this.stone.material;t?(e.color.set(t.tint),e.emissive.set(t.trail),e.emissiveIntensity=.25):(e.color.set(16777215),e.emissive.set(0),e.emissiveIntensity=1)}update(t,e=0,n=0){if(this.fx.update(t),this.state!=="idle")if(this.t+=t,this.state==="charge"){const i=this.t/1.4%2;this.power=i<1?i:2-i;const o=this.pier?.45:.8;this.aimYaw=Nt.clamp(this.aimYaw+e*t*1.2,-o,o),this.angle=Nt.clamp(this.angle+n*t*.8,0,1),this.boy.yaw=this.baseYaw+this.aimYaw,this.preview(),this.holdStone(),this.stone.visible=this.t>.12,this.hud.setCharge(this.power,this.angle,Nl(this.power))}else if(this.state==="throw")this.holdStone(),this.t>=this.throwTime&&this.launch();else if(this.state==="fly"){const i=Math.min(this.sim.path.length-1,Math.floor(this.t*120)),o=(f,g)=>g.copy(this.sim.path[f]).addScaledVector(this.handOff,1-Nt.smoothstep(f/120,0,.12));o(i,this.stone.position),this.stone.rotation.set(.15,this.t*40,0),this.glint.position.copy(this.stone.position);const r=new re,a=new I,l=new I,c=new I,h=new Ce,u=new I,d=new I(0,1,0);for(let f=0;f<this.trailN;f++){o(Math.max(0,i-f),a),o(Math.max(0,i-f-1),l),c.subVectors(l,a);const g=c.length(),x=g>1e-5?(this.special?.013:.007)*(1-f/this.trailN):0;h.setFromUnitVectors(d,g>1e-5?c.divideScalar(g):d),r.compose(a,h,u.set(x,g,x)),this.trail.setMatrixAt(f,r)}if(this.trail.instanceMatrix.needsUpdate=!0,this.special?.rainbow&&(this.trail.material.color.setHSL(this.t*.8%1,.7,.7),this.glint.material.color.copy(this.trail.material.color)),this.buoy&&!this.buoyHit)for(let f=this.lastI;f<=i;f++){const g=this.sim.path[f];if(Math.hypot(g.x-this.buoy.x,g.z-this.buoy.z)<1.4){this.buoyHit=!0,this.onBuoy?.(this.buoy);break}}for(this.lastI=i;this.events.length&&this.events[0].t<=this.t;){const f=this.events.shift();f.type==="skip"?(this.count++,this.fx.splash(f.p,Nt.clamp(f.s/14,.35,1.2),this.flyDir),this.special&&this.fx.ring(f.p,.9,.05,1.4,.8,this.trail.material.color),this.audio.skip(this.count),this.hud.setSkips(this.count,$y(this.count),[3,6,10].includes(this.count))):f.type==="sink"&&(this.fx.plume(f.p),this.audio.sink())}this.t>=this.sim.time&&this.finish()}else this.state==="done"&&this.t>1.8&&(this.state="idle",this.boy.override=null,this.hud.setSkips(null))}finish(){this.endPos=this.stone.position.clone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.state="done",this.t=0;const t=this.count,e=t>this.best;e&&(this.best=t,localStorage.setItem("island.best",String(t)),this.hud.setBest(t)),t===0?this.hud.toast("扑通……石子沉下去了"):e?this.hud.pop("新纪录！",!0):t<3&&this.hud.toast("轻轻跳了几下，再试试吧"),(t>=5||e&&t>0)&&this.audio.chime(),this.onFinish?.(t,e)}cancel(){this.state="idle",this.boy.override=null,this.showArc(!1),this.freeStone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.hud.setCharge(null),this.hud.setSkips(null)}}function Uc(s=-.08){const t=s*.5,e={Pelvis:[t,0,0],Spine:[s*.35,0,0],Chest:[s*.15,0,0],Neck:[-s*.45,0,0],Head:[-s*.4+.03,0,0]};return Ze(e,"Thigh",-1.55-t,0,.08),Ze(e,"Shin",1.48,0,0),Ze(e,"Foot",.18,0,0),Ze(e,"UpperArm",-.12-s,0,-.1),Ze(e,"Forearm",-.55,0,-.12),Ze(e,"Hand",.15,0,0),e}function Jy(s,t){const e={...s},n=Math.sin(t*1.7),i=(r,a,l=0,c=0)=>{const h=s[r]||[0,0,0];e[r]=[h[0]+a,(h[1]||0)+l,(h[2]||0)+c,h[3]||0]};i("Chest",-n*.02),i("Spine",n*.008),i("Head",n*.01,Math.sin(t*.4)*.1);const o=Math.sin(t*2.1);return i("ShinL",-.12*Math.max(0,o)-.02),i("ShinR",-.12*Math.max(0,-o)-.02),i("FootL",.06*o),i("FootR",-.06*o),e}function xf(){const s={Spine:[.25,0,0],Chest:[.1,0,0],Head:[-.2,0,0]};return s.ThighL=[-1.1,0,.1],s.ShinL=[1.2,0,0],s.ThighR=[-.3,0,-.05],s.ShinR=[.5,0,0],Ze(s,"UpperArm",-.6,0,.15),Ze(s,"Forearm",-.4,0,0),s}function Qy(){const s={Spine:[.08,0,0],Head:[-.05,0,0]};return s.ThighL=[-1.5,.7,0,1.35],s.ThighR=[-1.62,-.7,0,-1.35],Ze(s,"Shin",1.9,0,0),Ze(s,"Foot",.5,0,0),Ze(s,"UpperArm",-.4,0,-.05),Ze(s,"Forearm",-.6,0,0),s}function tM(){const s={Neck:[.12,0,0],Head:[.08,0,0]};return Ze(s,"UpperArm",0,0,-.2),Ze(s,"Forearm",-.15,0,0),Ze(s,"Thigh",-.04,0,.02),Ze(s,"Shin",.06,0,0),Ze(s,"Foot",.75,0,0),s}function eM(s){const t={Spine:[.05,0,0],Chest:[.04,0,0],Neck:[.1,0,0],Head:[.08,0,0]};return Ze(t,"Thigh",-s,0,.04),Ze(t,"Shin",.08,0,0),Ze(t,"Foot",.3,0,0),Ze(t,"UpperArm",.05,0,-.05),Ze(t,"Forearm",-.25,0,0),t}const Us=s=>(s=Nt.clamp(s,0,1),s*s*(3-2*s)),Jr=s=>s==="Pelvis"||s.startsWith("Thigh"),vf=new I,zc=s=>s==="Pelvis"||s==="Spine"||s==="Chest";function nM(s){s.updateMatrixWorld(!0);const t=s.getWorldPosition(new I),e=s.getWorldQuaternion(new Ce),n=new cn().setFromQuaternion(e,"YXZ").y,i=new re().compose(t,new Ce().setFromAxisAngle(new I(0,1,0),n),new I(1,1,1));return{pos:t,yaw:n,m:i,inv:i.clone().invert(),toWorld:o=>o.clone().applyMatrix4(i)}}class iM{constructor({boy:t,island:e,cabin:n,hud:i}){this.boy=t,this.island=e,this.cabin=n,this.hud=i,this.active=null,this.items=[],this.build()}build(){const{island:t,cabin:e}=this,n=(i,o,r,a,l,c={})=>{const h=nM(a),u=new ua(a,{cell:.01,floor:-1,matrix:h.inv}),d={id:i,label:o,kind:r,obj:a,space:l,f:h,field:u,...c};return this.items.push(d),d};n("bench","坐上长椅","seat",t.bench.holder,"island",{probe:.04,backrest:!0}),n("log","坐在原木上烤火","seat",t.log.holder,"island",{probe:0}),n("lounger","躺上沙滩椅","lounge",t.lounger.holder,"island"),n("chair","坐到书桌前","seat",e.chair,"cabin",{probe:.04,side:e.chairSide??-.5,backrest:!0}),n("bed","上床睡觉","bed",e.bed,"cabin");for(const i of this.items)this.solve(i);this.reset()}stage(t,e){const n=this.boy;n.root.position.copy(t.f.pos),n.root.rotation.set(0,t.f.yaw,0),n.pivot.position.copy(e.pos),n.pivot.rotation.set(e.tilt||0,e.yaw||0,0,"YXZ"),n.setPose(e.pose),n.root.updateMatrixWorld(!0)}localPoints(t,e){return this.boy.rig.points(e,this.boy.hatWorn).map(n=>(n.applyMatrix4(t.f.inv),n))}minY(t){let e=1/0;for(const n of t)e=Math.min(e,n.y);return e}solve(t){const e=this.boy;if(t.kind==="seat"){const n=c=>{let h=-1;for(let u=-.15;u<=.15;u+=.03)h=Math.max(h,t.field.at(u,c));return h},i=n(t.probe);let o=t.probe,r=t.probe;for(let c=t.probe;c<1;c+=.01){const h=n(c);if(Math.abs(h-i)<.05)o=c;else if(c-o>.08)break}for(let c=t.probe;c>-1;c-=.01){const h=n(c);if(h>i+.08)break;if(Math.abs(h-i)<.05)r=c;else if(r-c>.08)break}const a={pos:new I(0,i,0),pose:Uc(t.backrest?-.12:.02),yaw:0},l=()=>{this.stage(t,a);const c=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.z+=o+(t.backrest?0:.025)-c.z,this.stage(t,a);const h=this.localPoints(t,Jr).filter(u=>u.z<o-.01&&u.z>r);a.pos.y+=i-.004-this.minY(h.length?h:this.localPoints(t,Jr)),this.stage(t,a);for(let u=0;u<10&&this.localPoints(t,f=>f.startsWith("Shin")||f.startsWith("Foot")).some(f=>f.z<o+.005&&f.y>i-.08&&f.y<i+.01);u++)a.pos.z+=.01,this.stage(t,a)};if(l(),t.backrest){const c=this.backrestProfile(t,i),h=()=>{let d=1/0;for(const f of this.localPoints(t,g=>g==="Spine"||g==="Chest"||g==="Pelvis")){const g=c(f.y);g!=null&&(d=Math.min(d,f.z-g))}return d};let u=-.12;for(let d=0;d<8;d++){const f=h();if(!isFinite(f)||Math.abs(f-.005)<.006)break;const g=Nt.clamp(u-f*2.2,-.3,.05);if(Math.abs(g-u)<1e-4)break;u=g,a.pose=Uc(u),l()}t.backGap=h()}this.restHands(t,a),t.seat=a,t.back=r,t.seatY=i,t.front=o,t.approach=t.f.toWorld(t.side?new I(t.side,0,.05):new I(0,0,o+.32)),t.approach.y=(t.space==="cabin"?this.cabin:this.island).getTerrainHeight(t.approach.x,t.approach.z)}else t.kind==="lounge"?this.solveLounge(t):t.kind==="bed"&&this.solveBed(t)}backrestProfile(t,e){const n=new Map,i=new I;return t.obj.updateMatrixWorld(!0),t.obj.traverse(o=>{if(!o.isMesh)return;const r=new re().multiplyMatrices(t.f.inv,o.matrixWorld),a=o.geometry.attributes.position,l=o.geometry.index,c=l?l.count:a.count,h=new I,u=new I,d=new I,f=(g,x)=>x.fromBufferAttribute(a,l?l.getX(g):g).applyMatrix4(r);for(let g=0;g<c;g+=3){if(f(g,h),f(g+1,u),f(g+2,d),Math.max(h.y,u.y,d.y)<e+.04||Math.min(h.x,u.x,d.x)>.14||Math.max(h.x,u.x,d.x)<-.14)continue;const x=Math.min(12,Math.max(1,Math.ceil(Math.max(h.distanceTo(u),u.distanceTo(d),d.distanceTo(h))/.02)));for(let p=0;p<=x;p++)for(let m=0;m<=x-p;m++){if(i.copy(h).addScaledVector(vf.copy(u).sub(h),p/x).addScaledVector(vf.copy(d).sub(h),m/x),Math.abs(i.x)>.14||i.y<e+.04)continue;const v=Math.round(i.y/.02);n.set(v,Math.max(n.get(v)??-1/0,i.z))}}}),o=>{const r=Math.round(o/.02);let a=-1/0;for(let l=-1;l<=1;l++)n.has(r+l)&&(a=Math.max(a,n.get(r+l)));return isFinite(a)?a:null}}restHands(t,e){const n=this.boy.rig,i=new re;this.stage(t,e),i.copy(this.boy.pivot.matrixWorld).invert();const o=r=>n.bonePos(r).applyMatrix4(i);for(const[r,a]of[["L",1],["R",-1]]){const l=o("Thigh"+r),c=o("Shin"+r),h=l.clone().lerp(c,.75).add(new I(.01*a,.07,.02));let u=null,d=1/0;const f=(v,M,_,y)=>{const b={...e.pose,["UpperArm"+r]:[v,0,M*a],["Forearm"+r]:[_,0,y*a]};n.applyPose(b),this.boy.root.updateMatrixWorld(!0);const S=o("Hand"+r),A=o("Forearm"+r),T=S.distanceToSquared(h)+Math.max(0,.1-A.x*a)**2*4+Math.max(0,A.z-S.z)**2*2;T<d&&(d=T,u=[v,M,_,y])};for(let v=-.7;v<=.2;v+=.15)for(let M=-.3;M<=.1;M+=.1)for(let _=-1.2;_<=-.35;_+=.17)for(const y of[-.35,-.15])f(v,M,_,y);for(const v of[.08,.04]){const M=u;for(let _=0;_<4;_++)for(const y of[-v,v]){const b=[...M];b[_]+=y,f(...b)}}const[g,x,p,m]=u;e.pose["UpperArm"+r]=[g,0,x*a],e.pose["Forearm"+r]=[p,0,m*a],e.pose["Hand"+r]=[.2,0,0]}this.stage(t,e)}solveLounge(t){const e=this.boy,n=x=>{let p=-1;for(const m of[-.1,-.05,0,.05,.1])p=Math.max(p,t.field.at(m,x));return p},i=ke.lounger.length/1.92,o=.02*i,r=n(o),a=o-.4*i,l=Math.atan2(n(a)-r,o-a),c=-(Math.PI/2-l),h=o+.32*i,u=Math.atan2(r-n(h),h-o),d={pos:new I(0,r,o),tilt:c,pose:eM(l-u),yaw:0};this.stage(t,d);const f=e.rig.bonePos("Pelvis").applyMatrix4(t.f.inv);d.pos.y+=r+.08-f.y,d.pos.z+=o-f.z,this.stage(t,d);const g=x=>{let p=1/0;for(const m of this.localPoints(t,x)){const v=n(m.z);v>0&&(p=Math.min(p,m.y-v))}return p};d.pos.y-=g(x=>zc(x))+.005,this.stage(t,d);for(let x=0;x<15;x++){const p=g(m=>m==="Head");if(Math.abs(p)<.006)break;d.pose.Neck[0]=Nt.clamp(d.pose.Neck[0]-p*3,-.1,.3),this.stage(t,d)}for(let x=0;x<15;x++){const p=g(v=>v.startsWith("Shin")||v.startsWith("Foot"));if(Math.abs(p)<.006)break;const m=Nt.clamp(d.pose.ThighL[0]+p*2.5,-1.2,.1);d.pose.ThighL[0]=m,d.pose.ThighR[0]=m,this.stage(t,d)}t.seat=d,t.approach=t.f.toWorld(new I(ke.lounger.width/2+.3,0,.2)),t.approach.y=this.island.getTerrainHeight(t.approach.x,t.approach.z)}solveBed(t){const e=this.boy,n=ke.bed,i=n.mattressTop;e.setBarefoot(!0),e.setHatWorn(!1);const o=n.width/2-.04,r=this.cabin.bedSide||1,a={pos:new I(r*(o-.1),i,.15),yaw:r*Math.PI/2,pose:Uc(.02)};this.stage(t,a);const l=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.x+=r*(o+.05)-l.x,this.stage(t,a),a.pos.y+=i-this.minY(this.localPoints(t,Jr).filter(N=>N.x*r<o-.01)),this.stage(t,a),this.restHands(t,a);const c={pos:new I(0,i,-.05),yaw:0,pose:Qy()};this.stage(t,c),c.pos.y+=i-this.minY(this.localPoints(t,N=>Jr(N)||N.startsWith("Shin")||N.startsWith("Foot")));const h=this.cabin.pillow,u=h.position.z,d={pos:new I(0,i,0),tilt:-Math.PI/2,yaw:0,pose:tM()};this.stage(t,d);const f=e.rig.bonePos("Head").applyMatrix4(t.f.inv);d.pos.z+=u+.1-f.z,this.stage(t,d),d.pos.y+=i-this.minY(this.localPoints(t,zc))-.01,this.stage(t,d),d.pose.Neck=[.3,0,0],d.pose.Head=[.1,0,0],d.tilt=-Math.PI/2+.03,this.stage(t,d),d.pos.y+=i-.02-this.minY(this.localPoints(t,zc)),this.stage(t,d);const g=this.localPoints(t,N=>N==="Head"),x=this.minY(g);let p=0,m=0;for(const N of g)N.y<x+.02&&(p+=N.z,m++);p/=m;const v=i-.02,M=x+.018;t.pillowRest={y:h.position.y,z:u,s:1},t.pillowPressed={y:(v+M)/2,z:p,s:(M-v)/.13};for(let N=0;N<15;N++){const O=this.minY(this.localPoints(t,k=>k.startsWith("Shin")||k.startsWith("Foot")))-(i-.005);if(Math.abs(O)<.005)break;d.pose.ThighL[0]+=O*2.5,d.pose.ThighR[0]+=O*2.5,this.stage(t,d)}t.edge=a,t.cross=c,t.seat=d;const _=this.localPoints(t,N=>N!=="Head"&&N!=="Neck"&&N!=="Root"),b=e.rig.bonePos("Chest").applyMatrix4(t.f.inv).z+.02,S=n.length/2-.08,A=.02,T=-.5,w=51,E=Math.ceil((S-b)/A)+1,P=new Float32Array(w*E);for(const N of _){const O=Math.round((N.x-T)/A),k=Math.round((N.z-b)/A);O<0||k<0||O>=w||k>=E||(P[k*w+O]=Math.max(P[k*w+O],N.y+.03))}const z=new Float32Array(w*E),L=i+.04;for(let N=0;N<E;N++)for(let O=0;O<w;O++){let k=L;for(let V=-9;V<=9;V++)for(let j=-9;j<=9;j++){const Z=O+j,ut=N+V;if(Z<0||ut<0||Z>=w||ut>=E)continue;const tt=P[ut*w+Z];tt&&(k=Math.max(k,tt+.02-Math.max(0,Math.hypot(j,V)-2)*.012))}z[N*w+O]=k}let H=z;for(let N=0;N<8;N++){const O=new Float32Array(w*E);for(let k=0;k<E;k++)for(let V=0;V<w;V++){let j=0,Z=0;for(let ut=-2;ut<=2;ut++)for(let tt=-2;tt<=2;tt++){const wt=V+tt,Ut=k+ut;wt<0||Ut<0||wt>=w||Ut>=E||(j+=H[Ut*w+wt],Z++)}O[k*w+V]=N<7?Math.max(j/Z,P[k*w+V]+.01):Math.max(j/Z,P[k*w+V])}H=O}t.quilt={z0:b,z1:S,at:(N,O)=>{const k=Nt.clamp((N-T)/A,0,w-1.001),V=Nt.clamp((O-b)/A,0,E-1.001),j=Math.floor(k),Z=Math.floor(V),ut=k-j,tt=V-Z,wt=Z*w+j,Ut=(H[wt]*(1-ut)+H[wt+1]*ut)*(1-tt)+(H[wt+w]*(1-ut)+H[wt+w+1]*ut)*tt;return Math.max(Ut,P[Math.round(V)*w+Math.round(k)])}},t.approach=t.f.toWorld(new I(r*(n.width/2+.3),0,.15)),e.setHatWorn(!0),e.setBarefoot(!1)}reset(){this.active=null,this.undress(!1),this.boy.setEyesClosed(!1);const t=this.items.find(e=>e.kind==="bed");t?.pillowRest&&this.sleep(t,!1),this.cabin.foldQuilt(),this.boy.locked=!1}undress(t){const e=this.boy,n=this.cabin;e.setBarefoot(t),e.setHatWorn(!t),e.sandals.visible=t,e.hatProp.visible=t,t&&(e.sandals.position.copy(n.sandalAnchor),e.sandals.rotation.set(0,(n.yaw||0)+(n.bedSide||1)*Math.PI/2+.2,0),e.hatProp.position.copy(n.hatAnchor),e.hatProp.rotation.set(0,(n.yaw||0)+.4,0))}nearest(t){let e=null,n=1.1;for(const i of this.items){if(i.space!==t||Math.abs(i.approach.y-this.boy.position.y)>.6)continue;const o=Math.hypot(i.approach.x-this.boy.position.x,i.approach.z-this.boy.position.z);o<n&&(n=o,e=i)}return e}standStage(t){const e=t.approach.clone().applyMatrix4(t.f.inv),n=t.side?t.side<0?Math.PI/2:-Math.PI/2:t.kind==="seat"?0:t.kind==="bed"?(this.cabin.bedSide||1)*Math.PI/2:-Math.PI/2;return{pos:e,yaw:n,tilt:0,pose:us(0)}}sequence(t){const e=this.standStage(t),n=(i,o,r)=>({pos:i.pos.clone().lerp(o.pos,.55).add(new I(0,.06,0)),yaw:o.yaw,tilt:(o.tilt||0)*.3,pose:r});return t.kind==="bed"?[{s:e,t:0},{s:e,t:.8,on:()=>this.undress(!0),off:()=>this.undress(!1)},{s:n(e,t.edge,xf()),t:.6},{s:t.edge,t:.6},{s:t.cross,t:.9},{s:t.seat,t:1},{s:t.seat,t:.6,on:()=>this.sleep(t,!0),off:()=>this.sleep(t,!1)}]:[{s:e,t:0},{s:n(e,t.seat,xf()),t:.55},{s:t.seat,t:.65}]}sleep(t,e){this.boy.setEyesClosed(e);const n=e?t.pillowPressed:t.pillowRest;this.cabin.pillow.position.y=n.y,this.cabin.pillow.position.z=n.z,this.cabin.pillow.scale.y=n.s,e?this.cabin.drapeQuilt(t.quilt.at,t.quilt.z0,t.quilt.z1):this.cabin.foldQuilt()}enter(t,e=!1){this.boy.locked=!0,this.boy.speed=0;const n=this.sequence(t);if(this.active={it:t,seq:n,i:0,t:0,dir:1},!e){const i={pos:this.boy.position.clone().applyMatrix4(t.f.inv),yaw:this.boy.yaw-t.f.yaw,tilt:0,pose:this.boy.pose};this.active.walk={from:i,t:0,d:Math.max(.25,i.pos.distanceTo(n[0].s.pos)/1.2)}}if(e){for(const i of n)i.on?.();this.active.i=n.length-1,this.stage(t,n[n.length-1].s)}}exit(){this.active&&this.active.dir===1&&this.active.i===this.active.seq.length-1&&(this.active.dir=-1)}toggle(t){if(this.active)return this.exit();const e=this.nearest(t);e&&this.enter(e)}update(t){const e=this.active;if(!e)return;const{seq:n,it:i}=e;if(e.walk){e.walk.t+=t/e.walk.d;const o=e.walk,r=n[0].s,a=Math.min(1,o.t),l=Math.hypot(r.pos.x-o.from.pos.x,r.pos.z-o.from.pos.z);if(l>.15){const c=Math.atan2(r.pos.x-o.from.pos.x,r.pos.z-o.from.pos.z),h=(m,v,M)=>{const _=Math.atan2(Math.sin(v-m),Math.cos(v-m));return m+_*M},u=a<.7?h(o.from.yaw,c,Us(a/.25)):h(c,r.yaw,Us((a-.7)/.3)),d=Math.sin(Math.min(1,a/.85)*Math.PI),f=o.from.pos.clone().lerp(r.pos,Us(a/.85)),g=i.space==="cabin"?this.cabin:this.island,x=i.f.toWorld(f);f.y=g.getTerrainHeight(x.x,x.z)-i.f.pos.y;const p=ai(us(0),dh(a*l/.34%1,.34,Math.max(.01,d)),Math.min(1,d*2));this.stage(i,{pos:f,yaw:u,tilt:0,pose:p})}else this.lerpStage(i,o.from,r,Us(a));e.walk.t>=1&&(e.walk=null);return}if(e.dir===1&&e.i<n.length-1){const o=n[e.i].s,r=n[e.i+1];e.t+=t/r.t,this.lerpStage(i,o,r.s,Us(e.t)),e.t>=1&&(r.on?.(),e.i++,e.t=0)}else if(e.dir===-1){const o=n[e.i],r=n[e.i-1].s;if(e.t===0&&o.off?.(),e.t+=t/o.t,this.lerpStage(i,o.s,r,Us(e.t)),e.t>=1&&(e.i--,e.t=0,e.i===0)){const a=n[0].s;this.reset(),this.boy.place(i.approach.x,i.approach.y,i.approach.z,i.f.yaw+a.yaw)}}else{const o=n[e.i].s;e.rest=(e.rest||0)+t;const r=Math.sin(e.rest*1.1)*.015,a=o.pose.Chest||[0,0,0],l=i.kind==="seat"?Jy(o.pose,e.rest):{...o.pose,Chest:[a[0]+r,a[1]||0,a[2]||0,a[3]||0]};this.stage(i,{...o,pose:l})}}lerpStage(t,e,n,i){let o=(n.yaw||0)-(e.yaw||0);o=Math.atan2(Math.sin(o),Math.cos(o)),this.stage(t,{pos:e.pos.clone().lerp(n.pos,i),yaw:(e.yaw||0)+o*i,tilt:(e.tilt||0)+((n.tilt||0)-(e.tilt||0))*i,pose:ai(e.pose,n.pose,i)})}focus(){return this.boy.rig.bonePos("Chest")}get(t){return this.items.find(e=>e.id===t)}}class sM{constructor(){this.ctx=null,this.muted=!1,this.seaLevel=1,this.fireLevel=0}init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let c=0;c<n;c++)i[c]=Math.random()*2-1;const o=e.createBufferSource();o.buffer=this.noise,o.loop=!0;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=520,this.sea=e.createGain(),this.sea.gain.value=.12;const a=e.createOscillator();a.frequency.value=.11;const l=e.createGain();l.gain.value=.07,a.connect(l).connect(this.sea.gain),this.seaOut=e.createGain(),o.connect(r).connect(this.sea).connect(this.seaOut).connect(this.master),o.start(),a.start()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}burst(t,e,n,i="bandpass",o=1){const r=this.ctx;if(!r||this.muted)return;const a=r.createBufferSource();a.buffer=this.noise;const l=r.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=o;const c=r.createGain(),h=r.currentTime;c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+e),a.connect(l).connect(c).connect(this.master),a.start(h,Math.random()),a.stop(h+e+.02)}tone(t,e,n,i,o=0){const r=this.ctx;if(!r||this.muted)return;const a=r.createOscillator(),l=r.createGain(),c=r.currentTime+o;a.type="sine",a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+n),a.connect(l).connect(this.master),a.start(c),a.stop(c+n+.02)}skip(t){this.tone(500+t*45,1100+t*50,.09,.12),this.burst(1800,.18,.12,"bandpass",.8)}sink(){this.tone(320,120,.25,.14),this.burst(700,.5,.18,"lowpass")}step(t){this.burst(t?420:900,t?.07:.1,t?.08:.035,t?"bandpass":"lowpass",t?3:1)}chime(){[660,880,1100].forEach((t,e)=>this.tone(t,t,.5,.06,e*.09))}pickup(){[784,988,1175,1568].forEach((t,e)=>this.tone(t,t,.7,.05,e*.07))}paper(){this.burst(2600,.25,.06,"bandpass",.7),this.tone(523,523,.8,.04,.1),this.tone(784,784,.9,.035,.22)}bell(t=880,e=.07){for(const[n,i,o]of[[1,1,2.2],[2,.5,1.6],[2.76,.35,1.1],[5.4,.15,.6]])this.tone(t*n,t*n*.998,o,e*i)}buoy(){this.bell(1046,.06),setTimeout(()=>this.bell(1318,.05),160)}towerBell(){this.bell(392,.1),setTimeout(()=>this.bell(392,.07),700)}conch(){const t=this.ctx;if(!t||this.muted)return;const e=t.currentTime,n=t.createGain(),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=900,n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.35),n.gain.setValueAtTime(.09,e+1.1),n.gain.exponentialRampToValueAtTime(1e-4,e+1.9),i.connect(n).connect(this.master);for(const[o,r,a]of[[220,"sawtooth",.5],[330,"triangle",.6],[440,"sine",.3]]){const l=t.createOscillator(),c=t.createGain();l.type=r,l.frequency.setValueAtTime(o*.94,e),l.frequency.exponentialRampToValueAtTime(o,e+.4),c.gain.value=a,l.connect(c).connect(i),l.start(e),l.stop(e+2)}this.burst(600,1.2,.03,"bandpass",2)}crackle(){this.burst(500,.6,.12,"lowpass");for(let t=0;t<14;t++)setTimeout(()=>this.burst(1500+Math.random()*3e3,.03,.09,"highpass"),t*60+Math.random()*50)}update(t,e,n){this.ctx&&(this.seaOut.gain.value+=(e-this.seaOut.gain.value)*Math.min(1,t*2),n>.02&&Math.random()<t*9*n&&this.burst(1500+Math.random()*2500,.03,.05*n,"highpass"))}}const bn=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n};class oM{constructor({times:t,onTime:e,onMute:n,onAction:i,onSkipToggle:o,onThrowStart:r,onThrowEnd:a}){this.root=bn("div","hud"),this.title=bn("div","title panel",'<h1>海岛打水漂</h1><p class="best"></p>'),this.best=this.title.querySelector(".best");const l=bn("div","tools panel");this.timeBtns={};for(const[f,g]of Object.entries(t)){const x=bn("button","",g.label);x.onclick=()=>{e(f),this.setTime(f),x.blur()},this.timeBtns[f]=x,l.append(x)}this.skipBtn=bn("button","","打水漂"),this.skipBtn.onclick=()=>{this.skipBtn.classList.toggle("on",o()),this.skipBtn.blur()},this.muteBtn=bn("button","","声音");let c=!1;this.muteBtn.onclick=()=>{c=!c,n(c),this.muteBtn.textContent=c?"静音":"声音",this.muteBtn.blur()},l.append(this.skipBtn,this.muteBtn);const h=bn("div","bottom");this.charge=bn("div","charge panel hidden",'<div class="charge-top"><span></span><b></b></div><div class="bar"><em class="sweet"></em><i></i></div><div class="charge-hint"></div>'),this.prompt=bn("div","prompt panel hidden"),this.prompt.onclick=()=>i(),h.append(this.charge,this.prompt),this.skips=bn("div","skips hidden"),this.pops=bn("div","pops"),this.toastEl=bn("div","toast panel hidden"),this.help=bn("div","help panel",'WASD 移动 · Shift 跑步 · 空格 跳跃 · E 互动 · 长按F/投掷 打水漂<br><span class="help-sub">拖动 环视 · 滚轮 缩放 · 水边按住鼠标左键也可蓄力</span>'),this.throwBtn=bn("button","desk-throw hidden","投掷");let u=null;this.throwBtn.addEventListener("pointerdown",f=>{f.preventDefault(),u=f.pointerId,this.throwBtn.setPointerCapture(f.pointerId),r?.()});const d=f=>{u===null||f.pointerId!==u||(u=null,a?.())};this.throwBtn.addEventListener("pointerup",d),this.throwBtn.addEventListener("pointercancel",d),this.throwBtn.addEventListener("lostpointercapture",d),this.root.append(this.title,l,h,this.skips,this.pops,this.toastEl,this.help,this.throwBtn),this.fade=bn("div","fade"),document.body.append(this.root,this.fade)}setTime(t){for(const[e,n]of Object.entries(this.timeBtns))n.classList.toggle("on",e===t)}setThrow(t,e){this.throwBtn.classList.toggle("hidden",!t),this.throwBtn.classList.toggle("down",!!e)}setBest(t){this.best.textContent=`最高纪录 ${t} 次`}setPrompt(t,e){const n=e?`<kbd>${t}</kbd>${e}`:"";n!==this._p&&(this._p=n,this.prompt.innerHTML=n,this.prompt.classList.toggle("hidden",!e))}setCharge(t,e=0,n=!1){this.charge.classList.toggle("hidden",t==null),t!=null&&(this.charge.querySelector("span").textContent=`力度 ${Math.round(t*100)}% · 角度 ${Math.round(e*100)}%`,this.charge.querySelector("b").textContent=n?"最佳！":"",this.charge.classList.toggle("in-sweet",n),this.charge.querySelector("i").style.width=`${t*100}%`,this.charge.querySelector(".charge-hint").textContent=document.body.classList.contains("touch")?"拖动投掷键或摇杆瞄准 · 松手投出":"A/D 瞄准 · W/S 调角 · 松开投掷")}setSkips(t,e,n=!1){if(this.skips.classList.toggle("hidden",t==null||t===0),!t)return;const i=(e||"").replace(/^\d+ 跳/,"");this.skips.innerHTML=`${t}<small>跳${i}</small>`,this.skips.classList.toggle("great",t>=6),this.skips.classList.toggle("superb",t>=10),this.skips.classList.toggle("cheer",n);const o=n?[{transform:"translate(-50%, 18px) scale(.7)",opacity:.4},{transform:"translate(-50%, -8px) scale(1.3)",opacity:1,offset:.3},{transform:"translate(-50%, 0) scale(1)",opacity:1}]:[{transform:"translateX(-50%) scale(1.25)"},{transform:"translateX(-50%) scale(1)"}];this.skips.animate(o,{duration:n?700:260,easing:"ease-out"})}pop(t,e=!1){e||this.pops.querySelectorAll(".pop:not(.big)").forEach(i=>i.remove());const n=bn("div","pop"+(e?" big":""),t);this.pops.append(n),setTimeout(()=>n.remove(),1600)}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),clearTimeout(this._tt),this._tt=setTimeout(()=>this.toastEl.classList.add("hidden"),2200)}setFade(t){this.fade.style.opacity=t?1:0}}function rM(s){const{boy:t,island:e,cabin:n,furniture:i,skip:o,orbit:r,ocean:a,hud:l}=s,c=(y,b,S)=>new I(y,b,S);function h(y="island"){o.cancel(),o.fx.clear(),s.prints.clear(),s.dust.clear(),t.speed=0,t.gaitAmt=0,t.jog=0,i.reset(),r.fixed=null,s.camera.fov=s.camera.aspect<1?68:50,s.camera.updateProjectionMatrix(),s.setSpace(y),s.setTime("morning"),l.toastEl.classList.add("hidden"),l.pops.replaceChildren(),t.setPose(us(0)),t.face.force(null),t.face.timed=null,t.gesture=null,t.lookTarget=null,t.look.w=0,s.explore.reset(),s.life.reset(),e.fire.stoked=-99,s.atmo.call.at=-99,l.root.style.visibility=""}function u(y,b){r.fixed={pos:y,look:b},r.follow(b,0,!0)}function d(y=2){for(let b=0;b<y;b++)s.step(1/60);s.render()}function f(y){const b=i.get(y);return i.enter(b,!0),b}function g(y,b,S,A,T,w){t.place(y,e.getTerrainHeight(y,b),b,Math.atan2(S,A));const E=c(S,0,A).normalize();for(let P=0;P<T;P++)s.time+=1/60,t.update(1/60,E,e,w),s.prints.update(s.time),s.dust.update(1/60);return a.update(s.time,x(),t.position),E}const x=()=>s.camera,p=(y,b,S,A=!1)=>{for(let T=0;T<S;T++){const w=c(y-t.position.x,0,b-t.position.z);if(w.length()<.05)break;t.update(1/60,w.normalize(),e,A)}},m=c(0,1,0),v=(y,b,S)=>t.position.clone().add(c(y,b,S).applyAxisAngle(m,t.yaw));function M(y,b=1.2){h();const S=e.pierRect.z1-b;t.place(0,e.getTerrainHeight(0,S),S,0),o.begin(),o.t=y*1.4,s.step(0),o.showArc(!1),l.setCharge(null)}const _={v10_face(y="celebrate"){h(),s.setTime("morning"),t.place(1.2,e.getTerrainHeight(1.2,7.6),7.6,-.7),s.time=3,d(),t.setPose(us(0)),t.face.force(y);const b=t.rig.bonePos("Head").add(c(0,.1,0));u(b.clone().add(v(.06,-.02,.62).sub(t.position)),b),a.update(s.time,s.camera,t.position),l.setPrompt(null),s.render()},v10_beach(){h(),t.place(0,e.getTerrainHeight(0,5),5,0);const y=s.life.crabs[0],b=s.life.crabs[1];y.frozen=b.frozen=!0,y.phase=1.2,b.phase=2.4,b.pos.set(y.pos.x-.3,0,y.pos.z-.22),y.yaw=.35,b.yaw=-.5;const S=y.pos.clone();S.y=e.terrain.at(S.x,S.z),u(S.clone().add(c(.05,.42,.78)),S.clone().add(c(0,0,.08))),d(),l.setPrompt(null)},v10_water(){h(),t.place(0,e.getTerrainHeight(0,5),5,0),s.time=4,u(c(-6.4,1.7,7.6),c(-9.6,-.15,11.2)),d(),l.setPrompt(null)},v10_explore(){h();const y=s.explore.bottles[0],b=y.pos.x+1,S=y.pos.z-.2;t.place(b,e.getTerrainHeight(b,S),S,-1.2),s.time=.55,u(y.pos.clone().add(c(.3,1.45,-2.4)),y.pos.clone().add(c(-.35,.15,2.2))),d()},v10_card(){_.v10_explore(),s.explore.read(s.explore.bottles[0]),l.setPrompt(null)},v10_pickup(){_.v10_explore();const y=s.explore.items[0];t.place(y.pos.x+.35,e.getTerrainHeight(y.pos.x+.35,y.pos.z),y.pos.z,0),s.explore.pick(y);for(let b=0;b<20;b++)s.step(1/60);u(t.position.clone().add(c(.3,.8,1.3)),t.position.clone().add(c(0,.4,0))),s.render()},v10_fire(){h();const y=e.campfire;t.place(y.x+1.3,e.getTerrainHeight(y.x+1.3,y.z),y.z,0),s.explore.stoke();for(let b=0;b<40;b++)s.step(1/60);u(c(y.x+.6,t.position.y+1.1,y.z+2.4),c(y.x+.6,t.position.y+.5,y.z)),s.render()},v10_bell(){h("lighthouse");const y=s.explore.bellPos;t.place(y.x,y.y,y.z,0),s.explore.ringBell();for(let S=0;S<30;S++)s.step(1/60);const b=e.gallery.at(3.6,2);b.y+=1,u(b,y.clone().add(c(0,.7,0))),s.render()},v10_bare(){_.v10_face("happy"),t.setBarefoot(!0),t.setHatWorn(!1),s.render()},v10_journal(){_.v10_explore();for(const y of[0,1,4,6])s.explore.items[y].found=!0;s.explore.bottles[0].found=!0,s.explore.equip(s.explore.items[4],!0),s.explore.refresh(),s.explore.ui.openJournal()},v9_beach(){h(),t.place(-2.6,e.getTerrainHeight(-2.6,8.4),8.4,.6),s.time=4.6,u(c(-9.6,2.4,5.6),c(-1.2,1.3,11.6)),d(),l.setPrompt(null)},v9_chair(){h();const y=e.lounger;t.place(0,e.getTerrainHeight(0,4),4,0),s.time=5;const b=e.terrain.at(y.x,y.z),S=c(y.x-2.3,0,y.z+1.3);S.y=e.terrain.at(S.x,S.z)+1.15,u(S,c(y.x+.3,b+.4,y.z-.2)),d(),l.setPrompt(null)},v9_cabin(){h();const y=e.cabinLocal(-1.9,0,4.4);t.place(y.x,e.getTerrainHeight(y.x,y.z),y.z,n.yaw+.5),s.time=6;const b=e.cabinLocal(-3,0,8.4);b.y=Math.max(e.terrain.at(b.x,b.z),0)+1.9,u(b,e.cabinLocal(.3,1.2,1.4)),d(),l.setPrompt(null)},v9_dusk(){h(),s.setTime("dusk"),t.place(-1.5,e.getTerrainHeight(-1.5,8),8,-1.4),s.time=7,s.camera.fov=58,s.camera.updateProjectionMatrix(),u(c(15.5,6,17.5),c(-1.5,2.6,3)),d(),l.setPrompt(null)},v9_pier(){h();const y=e.pierRect.z1-1.6;t.place(-.25,e.getTerrainHeight(-.25,y),y,-2.5),s.time=3.4,u(c(-2.2,1.5,y-3.2),c(.4,.8,y+.5)),d(),l.setPrompt(null)},v8_throw(){_.v7_throw()},v8_noon(){_.v8_beach(),s.setTime("noon"),s.render()},v8_dusk(){_.v8_beach(),s.setTime("dusk"),s.render()},v8_throw30(){M(.3);const y=t.rig.bonePos("Chest").add(c(0,.08,0));u(y.clone().add(v(-.85,.12,.45).sub(t.position)),y),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_throwback(){M(.9);const y=t.rig.bonePos("Chest");u(y.clone().add(v(.9,.5,-1.4).sub(t.position)),y),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_beach(){h(),t.place(-3.2,e.getTerrainHeight(-3.2,8.6),8.6,.4),s.time=4.2,u(c(-9.8,2.6,6.2),c(-1.5,1,12)),d(),l.setPrompt(null)},v8_chair(){h();const y=e.lounger;t.place(0,e.getTerrainHeight(0,6),6,0),s.time=5;const b=e.terrain.at(y.x,y.z),S=c(y.x-2.8,0,y.z-.9);S.y=e.terrain.at(S.x,S.z)+1.45,u(S,c(y.x+2,b+.45,y.z+1.7)),d(),l.setPrompt(null)},v8_cabin(){h();const y=e.cabinLocal(-1.2,0,4.6);t.place(y.x,e.getTerrainHeight(y.x,y.z),y.z,n.yaw+.4),s.time=6;const b=e.cabinLocal(-4,0,7.8);b.y=Math.max(e.terrain.at(b.x,b.z),0)+2,u(b,e.cabinLocal(.3,1.5,.8)),d(),l.setPrompt(null)},v7_walk(){h();const y=g(-6.6,8.7,1,0,45,!0);for(let S=0;S<80&&Math.abs(t.phase-.02)>.02;S++)s.time+=1/120,t.update(1/120,y,e,!0),s.prints.update(s.time);s.dust.clear();const b=t.rig.bonePos("Chest").add(c(0,.06,0));u(b.clone().add(v(-.95,.18,.35).sub(t.position)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_wide(){h();const y=e.pierRect.z1-1.6;t.place(0,e.getTerrainHeight(0,y),y,0),t.jump();for(let S=0;S<18;S++)t.update(1/60,c(0,0,0),e,!1);const b=t.rig.bonePos("Chest").add(c(0,.08,0));u(b.clone().add(v(-.6,.1,.85).sub(t.position)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_cabin(){_.v5_head()},v7_throw(){M(.9);const y=t.rig.bonePos("Chest").add(c(0,.08,0));u(y.clone().add(v(-.85,.12,.45).sub(t.position)),y),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_head(){h("cabin");const y=f("bed");i.sleep(y,!1),i.active.i=3,i.active.t=0,i.stage(y,y.edge),d(1),i.stage(y,y.edge),t.root.updateMatrixWorld(!0);const b=t.rig.bonePos("Head").add(c(0,.1,0)),S=t.root.rotation.y+t.pivot.rotation.y+1.15;u(b.clone().add(c(Math.sin(S)*.85,.06,Math.cos(S)*.85)),b),s.render(),l.setPrompt(null)},v5_pier(){h();const y=e.pierPosts[e.pierPosts.length-2];t.place(0,e.getTerrainHeight(0,y.z),y.z,Math.sign(y.x)*Math.PI/2);for(let S=0;S<120;S++)t.update(1/60,c(Math.sign(y.x),0,0),e,!1);for(let S=0;S<40;S++)t.update(1/60,c(0,0,0),e,!1);const b=t.position.clone().lerp(c(y.x,t.position.y,y.z),.4).add(c(0,.45,0));u(b.clone().add(c(-Math.sign(y.x)*.4,.45,-1.6)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_low(){M(.25),u(v(-1.45,.7,.45),v(-.05,.48,-.03)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_high(){M(.9),u(v(-1.3,.68,.42),v(-.1,.5,-.06)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_follow(){h(),t.place(-6.5,e.getTerrainHeight(-6.5,9.6),9.6,0);const y=o.forced;for(o.forced=!0,o.begin(),o.forced=y,o.t=.85*1.4,s.step(0),o.release();o.state==="throw";)s.step(1/120);for(;o.t<.1;)s.step(1/120);l.setSkips(null),u(v(-2,1.15,1.25),v(-.1,.42,.85)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_porch(){h();const y=e.cabinLocal(.19,0,3.9),b=e.cabinLocal(.19,0,2);t.place(y.x,e.getTerrainHeight(y.x,y.z),y.z,n.yaw+Math.PI),p(b.x,b.z,240);for(let S=0;S<40;S++)t.update(1/60,c(0,0,0),e,!1);t.place(t.position.x,t.position.y,t.position.z,n.yaw+.3);for(let S=0;S<30;S++)t.update(1/60,c(0,0,0),e,!1);u(e.cabinLocal(1.6,2.3,6.4),e.cabinLocal(.1,1.2,2.1)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_jump(){h();const y=e.log,b=y.x,S=y.z,A=b+Math.sin(y.yaw)*.75,T=S+Math.cos(y.yaw)*.75;t.place(A,e.getTerrainHeight(A,T),T,y.yaw+Math.PI),t.speed=1,t.jump();for(let E=0;E<100;E++){const P=c(b-t.position.x,0,S-t.position.z);t.update(1/60,P.length()>.05?P.normalize():c(0,0,0),e,!1)}t.place(t.position.x,t.position.y,t.position.z,y.yaw+.5);for(let E=0;E<30;E++)t.update(1/60,c(0,0,0),e,!1);const w=t.position.clone();u(w.clone().add(c(.9,.75,2.3)),w.clone().add(c(0,.3,0))),a.update(s.time,s.camera,w),s.render(),l.setPrompt(null)},v4_inside(){h("cabin");const y=n.toWorld(c(.05,0,1.25));t.place(y.x,y.y,y.z,n.yaw+.7),s.camera.fov=60,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.4,.6)),n.toWorld(c(.6,1.2,1.87))),d(),l.setPrompt(null)},v4_outside(){h(),s.camera.fov=55,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-3,1.8,.6)),n.toWorld(c(0,.7,-.6))),d(),l.setPrompt(null)},v4_lighthouse(){h("lighthouse");const y=e.gallery,b=y.at(1.25,.6);t.place(b.x,b.y,b.z,y.doorYaw+.6);const S=y.at(3.6,1.5);S.y+=1.7;const A=b.clone().add(c(.6,.2,1.2));u(S,A),d(),l.setPrompt(null)},v4_grass(){h();const y=e.terrain;u(c(1.2,y.at(1.2,2.6)+.75,2.6),c(3.2,y.at(3.2,4.6)-.2,4.8)),d(),l.setPrompt(null)},v4_walk(){h();const y=g(-6.4,8.6,1,0,60,!1);for(let S=0;S<80&&Math.abs(t.phase-.04)>.015;S++)s.time+=1/120,t.update(1/120,y,e,!1),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.7,.65,1.7)),b.clone().add(c(0,.55,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_shore(){h(),t.place(0,e.getTerrainHeight(0,6),6,0),s.time=3.1,u(c(-6.2,2.3,5.4),c(-9.6,0,8.6)),d(1),l.setPrompt(null)},v3_run(){h();const y=g(-6.6,8.7,1,0,45,!0);for(let S=0;S<40&&(t.phase+.5)%.5>.04;S++)s.time+=1/120,t.update(1/120,y,e,!0),s.dust.update(1/120),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.45,.7,1.75)),b.clone().add(c(-.15,.52,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_jump(){h();const y=-7,b=8.6;t.place(y,e.getTerrainHeight(y,b),b,.9),t.jump();for(let A=0;A<17;A++)t.update(1/60,c(0,0,0),e,!1);const S=t.position.clone();u(c(S.x+2.3,t.groundY+1.05,S.z+.9),c(S.x,t.groundY+.95,S.z)),a.update(s.time,s.camera,S),s.render(),l.setPrompt(null)},v3_bench(){h();const y=f("bench");u(y.f.toWorld(c(.85,.8,1.55)),y.f.toWorld(c(0,.48,0))),d(),l.setPrompt(null)},v3_cabin(){h("cabin"),s.camera.fov=78,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.8,-1.6)),n.toWorld(c(-.8,1.4,1.6))),d(),l.setPrompt(null)},dusk_overview(){h(),s.setTime("dusk");const y=i.get("log");t.place(y.approach.x+.2,e.getTerrainHeight(y.approach.x+.2,y.approach.z+1.2),y.approach.z+1.2,.6),u(c(17,7.2,19),c(-2.5,3.4,.5)),s.time=3.2,d(),s.atmo.beacon.rotation.y=1.1,s.render(),l.setPrompt(null)},skip_charge(){h();const y=e.pierRect.z1-.6;for(t.place(0,e.getTerrainHeight(0,y),y,0),o.begin();o.power<.8;)s.step(1/60);u(c(-2.3,t.position.y+1.45,y-1.6),c(.1,.55,y+2.6)),s.step(0),s.render()},skip_splash(){h();const y=e.pierRect.z1-.6;t.place(0,e.getTerrainHeight(0,y),y,0),o.begin(),o.power=.8,o.angle=.2,o.release(),o.launch();const b=o.events.filter(w=>w.type==="skip"),S=b[5].t+(b[6].t-b[5].t)*.6;for(;o.t<S;)s.step(1/120);const A=b[5].p,T=b[4].p;u(c(T.x-3,1.8,T.z-2.2),c(A.x-.1,.25,A.z-.9)),s.render()},cabin_cozy(){h("cabin"),f("bed"),s.camera.fov=64,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-.5,1.9,1.6)),n.toWorld(c(.6,.7,-1))),d()},cabin_paintings(){h("cabin"),f("bed"),s.camera.fov=66,s.camera.updateProjectionMatrix(),u(n.toWorld(c(0,1.6,1.6)),n.toWorld(c(0,1.2,-1.2))),d(),l.setPrompt(null)},footprints_fireflies(){h(),s.setTime("dusk");const y=-6.2,b=9;t.place(y,e.getTerrainHeight(y,b),b,Math.atan2(-.3,-.95));const S=c(-.3,0,-.95).normalize();for(let T=0;T<150;T++)s.time+=1/60,t.update(1/60,S,e,!1),s.prints.update(s.time);const A=t.position.clone();u(A.clone().add(c(-1.6,1.6,2.6)),A.clone().add(c(.3,.5,-.4))),d(1),l.setPrompt(null)},overview(){h(),t.place(.4,e.getTerrainHeight(.4,9),9,.3),u(c(14,7.5,25),c(0,2.6,1)),d()},skipping(){h();const y=e.pierRect.z1-.35;t.place(0,e.getTerrainHeight(0,y),y,0),o.begin(),o.power=.6,o.angle=.2,o.release(),o.launch();const b=o.events.filter(T=>T.type==="skip"),S=b[2].t+.08;for(;o.t<S;)s.step(1/60);const A=b[1].p;u(c(-1.6,t.position.y+1.7,y-2.8),c(.15,.3,(y+A.z)/2+.3)),s.render()},barefoot_closeup(){h("cabin");const y=i.get("bed");for(t.place(y.approach.x,y.approach.y,y.approach.z,y.f.yaw+Math.PI/2),i.enter(y);i.active.i<1;)i.update(1/60);i.active.t=0;const S=y.approach.clone().clone().lerp(n.sandalAnchor,.5);u(S.clone().add(c(.75*n.bedSide,.38,.55).applyAxisAngle(c(0,1,0),n.yaw)),S.clone().add(c(0,.06,0))),d()},bed_sleep_closeup(){h("cabin"),f("bed");const y=c(0,1,0),b=t.rig.bonePos("Head").add(c(0,.1,-.08).applyAxisAngle(y,n.yaw));u(b.clone().add(c(.18,.62,.32).applyAxisAngle(y,n.yaw)),b),d()},bed_sleep_full(){h("cabin");const y=f("bed"),b=y.f.toWorld(c(.3,.45,-.1));u(y.f.toWorld(c(1.9*n.bedSide,1.8,1.4)),b),d()},lounger(){h();const y=f("lounger");u(y.f.toWorld(c(1.7,1.15,1.3)),y.f.toWorld(c(0,.45,0))),d()},bench(){h();const b=f("bench").f.pos,S=e.campfire.holder.position,A=b.clone().addScaledVector(b.clone().sub(S).setY(0).normalize(),2.2).add(c(0,1,1.3));u(A,b.clone().lerp(S,.18).add(c(0,.5,0))),d()},campfire(){h();const y=f("log");u(y.f.toWorld(c(2.3,1.2,1.9)),y.f.toWorld(c(0,.4,.8))),d()},chair(){h("cabin");const y=f("chair");u(y.f.toWorld(c(1.3,.95,-.5)),y.f.toWorld(c(0,.4,.1))),d()}};window.__ISLAND_QA__={ready:!0,shots:Object.keys(_),shot(y){return s.paused=!0,_[y](),y},resume(){h(),s.paused=!1},game:s}}let Dl=77;const Je=()=>(Dl=Dl*16807%2147483647)/2147483647;function aM(){const n=new Uint8Array(2097152),i=(l,c)=>{const h=Math.sin(l*127.1+c*311.7)*43758.5453;return h-Math.floor(h)},o=(l,c)=>{const h=Math.floor(l),u=Math.floor(c);let d=l-h,f=c-u;d=d*d*(3-2*d),f=f*f*(3-2*f);const g=i(h,u),x=i(h+1,u),p=i(h,u+1),m=i(h+1,u+1);return g+(x-g)*d+(p-g)*f+(g-x-p+m)*d*f},r=(l,c)=>o(l,c)*.5+o(l*2.1+5,c*2.1)*.28+o(l*4.3+9,c*4.3)*.15+o(l*8.7,c*8.7+3)*.07;for(let l=0;l<4;l++){const c=[];for(let m=0;m<10;m++)c.push({x:.3+m*.155,y:.2+Je()*.03,r:.15+Je()*.04});const h=2+l%2;for(let m=0;m<h;m++){const v=.55+(m+.2+Je()*.6)/h*1,M=.5+Je()*.25;for(let _=0;_<8;_++){const y=_/7;c.push({x:v+(Je()-.5)*.3*(1-y*.5),y:.22+y*(M-.22),r:.17-y*.07+Je()*.03})}}const u=c.slice();for(let m=0;m<26;m++){const v=u[Math.floor(Je()*u.length)],M=Je()*Math.PI;c.push({x:v.x+Math.cos(M)*v.r*.55,y:Math.max(.16,v.y+Math.sin(M)*v.r*.55),r:v.r*(.55+Je()*.3)})}const d=new Float32Array(512*256),f=new Float32Array(512*256),g=new Float32Array(512*256),x=new Float32Array(512*256);for(const m of c){const v=m.x/2*512,M=(1-m.y)*256,_=m.r*256,y=Je()*.03+(1-m.y)*.06,b=Math.max(0,Math.floor(v-_)),S=Math.min(511,Math.ceil(v+_)),A=Math.max(0,Math.floor(M-_)),T=Math.min(255,Math.ceil(M+_));for(let w=A;w<=T;w++)for(let E=b;E<=S;E++){const P=(E-v)/_,z=(w-M)/_,L=P*P+z*z;if(L>=1)continue;const H=Math.sqrt(1-L),N=H*m.r+y*H,O=w*512+E,k=.06,V=N-d[O],j=Nt.clamp(.5+V/(2*k),0,1);f[O]+=(P-f[O])*j,g[O]+=(-z-g[O])*j,x[O]+=(H-x[O])*j;const Z=Math.max(k-Math.abs(V),0)/k;d[O]=Math.max(d[O],N)+Z*Z*k*.25}}const p=(m,v)=>d[Math.min(255,Math.max(0,v))*512+Math.min(511,Math.max(0,m))];for(let m=0;m<256;m++)for(let v=0;v<512;v++){const M=m*512+v,_=(l*256+m)*512+v,y=1-m/256,b=d[M],S=r(v/26+l*11,m/26),A=Math.hypot(f[M],g[M],x[M])||1,T=(f[M]*-.45+g[M]*.8+x[M]*.4)/A;let w=0;for(let O=1;O<=4;O++)w+=Math.max(0,p(v-O*5,m-O*9)-b);const E=Math.min(.25,w*1.2),P=Nt.clamp(T*.6+.4-E,0,1),z=Nt.clamp(P*.5+Nt.smoothstep(y,.1,.7)*.52+(S-.5)*.2,0,1),L=Nt.smoothstep(b+(S-.5)*.03,0,.045),H=Nt.smoothstep(y,.06,.22),N=Nt.smoothstep(Math.min(v,511-v),0,30)*Nt.smoothstep(m,0,16);n[_*4]=z*255,n[_*4+1]=(1-Nt.smoothstep(b,0,.05))*Nt.clamp(g[M]*1.5+.2,0,1)*255,n[_*4+3]=(b>0?L:0)*H*N*255}}const a=new oo(n,512,256*4,Pn);return a.magFilter=Sn,a.minFilter=gi,a.generateMipmaps=!0,a.needsUpdate=!0,a}function cM(s,t,e){const i=[],o=[],r=[];for(let l=0;l<=96;l++){const c=l/96,h=(c-.5)*s,u=Math.pow(Math.sin(c*Math.PI),.8),d=.55+.3*Math.sin(c*7+e)+.12*Math.sin(c*17+e*2)+.05*Math.sin(c*41+e),f=t*u*Math.max(.15,d);if(i.push(h,-1.5,0,h,f,0),r.push(c,0,c,1),l<96){const g=l*2;o.push(g,g+2,g+1,g+1,g+2,g+3)}}const a=new Ee;return a.setAttribute("position",new ne(i,3)),a.setAttribute("uv",new ne(r,2)),a.setIndex(o),a}function lM(s){Dl=77;const t=new ie;t.name="horizon",s.add(t);const e={uLit:{value:new Tt},uShade:{value:new Tt},uRim:{value:new Tt},uHaze:{value:new Tt},uLand:{value:new Tt},uDusk:{value:0},uSun:{value:new I(0,1,0)},map:{value:aM()}},n=[],i=(E,P,z,L,H,N,O)=>n.push({az:E,r:P,y:z,w:L,h:H,v:N,flip:O});for(let E=0;E<12;E++){const P=E/12*Math.PI*2+Je()*.25,z=140+Je()*80;i(P,300+Je()*30,4+Je()*8,z,z*(.4+Je()*.1),E%4,Je()<.5)}for(let E=0;E<6;E++){const P=E/6*Math.PI*2+.3+Je()*.3,z=90+Je()*50;i(P,270+Je()*20,38+Je()*18,z,z*.42,(E+2)%4,Je()<.5)}n.sort((E,P)=>P.r-E.r);const o=[],r=[],a=[],l=[];n.forEach((E,P)=>{const z=Math.sin(E.az)*E.r,L=Math.cos(E.az)*E.r,H=Math.cos(E.az),N=-Math.sin(E.az),O=[[-.5,0],[.5,0],[-.5,1],[.5,1]];for(const[V,j]of O){o.push(z+H*V*E.w,E.y+j*E.h,L+N*V*E.w);const Z=E.flip?.5-V:V+.5;r.push(Z,(E.v+(1-j))/4),l.push(z,E.y+E.h*.5,L)}const k=P*4;a.push(k,k+1,k+2,k+2,k+1,k+3)});const c=new Ee;c.setAttribute("position",new ne(o,3)),c.setAttribute("uv",new ne(r,2)),c.setAttribute("aC",new ne(l,3)),c.setIndex(a);const h=new Ne({uniforms:e,transparent:!0,depthWrite:!1,side:Me,fog:!1,vertexShader:`attribute vec3 aC; varying vec2 vUv; varying vec3 vW; varying vec3 vC;
      void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vC = (modelMatrix * vec4(aC, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uLit, uShade, uRim, uHaze, uSun; uniform float uDusk;
      varying vec2 vUv; varying vec3 vW; varying vec3 vC;
      void main(){
        vec4 t = texture2D(map, vUv);
        float a = smoothstep(.0, 1., t.a);
        if (a < .01) discard;
        float l = smoothstep(.2, .9, t.r);
        vec3 c = mix(uShade, uLit, l);
        vec3 d = normalize(vW - cameraPosition);
        float s = max(dot(d, normalize(uSun)), 0.);
        float edge = 1. - smoothstep(.2, .95, t.a);
        c += uRim * (edge * .08 + t.g * .18) * (.25 + 1.1 * pow(s, 4.));
        c = mix(c, uHaze, (1. - smoothstep(0., 35., vW.y)) * .35);
        c = mix(c, uRim, uDusk * pow(s, 6.) * .35);
        gl_FragColor = vec4(c, a * .96);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new Bt(c,h);u.renderOrder=-8,u.frustumCulled=!1;const d=new ie;d.add(u),t.add(d);const f=new Ne({uniforms:e,transparent:!0,depthWrite:!1,side:Me,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uLand, uHaze, uLit; varying vec2 vUv;
      void main(){
        vec3 c = mix(uHaze, uLand, smoothstep(.0, .7, vUv.y) * .7);
        c = mix(c, uLit, smoothstep(.85, 1., vUv.y) * .12);
        float a = smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x);
        gl_FragColor = vec4(c, a * .9);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),g=[];for(const[E,P,z,L,H]of[[.55,270,150,16,1.3],[1.35,290,110,11,4.1],[-1.9,280,130,13,2.2]]){const N=new Bt(cM(z,L,H),f);N.position.set(Math.sin(E)*P,0,Math.cos(E)*P),N.rotation.y=E,N.renderOrder=1,N.frustumCulled=!1,t.add(N),g.push(N)}const x=new ie,p=new tn({color:16775920,side:Me,fog:!1,transparent:!0,opacity:.92,depthWrite:!1}),m=new tn({color:9071192,fog:!1,transparent:!0,opacity:.85,depthWrite:!1}),v=new Bt(new je(1,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),m);v.scale.set(2.6,.8,.8),v.position.y=.55,x.add(v);const M=new Bt(new Le(.06,.08,6.5,5),m);M.position.y=3.6,x.add(M);const _=E=>{const P=new fs;return P.moveTo(...E[0]),P.quadraticCurveTo(...E[1],...E[2]),P.lineTo(...E[3]),P.closePath(),new or(P,8)},y=new Bt(_([[.1,1.1],[1.6,3.6],[.1,6.7],[2.4,1.1]]),p),b=new Bt(_([[-.15,1],[-1.2,3.4],[-.15,6],[-2.3,1]]),p);x.add(y,b),x.traverse(E=>{E.isMesh&&(E.renderOrder=2,E.frustumCulled=!1)});const S=1.02,A=95;x.scale.setScalar(1.15),t.add(x);function T(E){const P=lh[E],z=E==="dusk";e.uDusk.value=z?1:0,e.uSun.value.set(...P.sun).normalize(),e.uHaze.value.set(P.horizon),z?(e.uLit.value.setRGB(1.35,.58,.36),e.uShade.value.setRGB(.3,.2,.4),e.uRim.value.setRGB(1.3,.7,.35),e.uLand.value.setRGB(.3,.2,.36),p.color.setRGB(1.1,.72,.55),m.color.setRGB(.25,.16,.2)):E==="noon"?(e.uLit.value.setRGB(1.25,1.24,1.2),e.uShade.value.setRGB(.55,.64,.86),e.uRim.value.setRGB(.9,.9,.85),e.uLand.value.setRGB(.3,.45,.6),p.color.setRGB(1.2,1.2,1.18),m.color.setRGB(.35,.3,.3)):(e.uLit.value.setRGB(1.4,1.2,.95),e.uShade.value.setRGB(.52,.56,.82),e.uRim.value.setRGB(1.1,.9,.6),e.uLand.value.setRGB(.38,.46,.62),p.color.setRGB(1.25,1.15,1),m.color.setRGB(.4,.32,.3))}function w(E,P){P&&d.position.set(P.position.x*.9,0,P.position.z*.9),d.rotation.y=E*.0015;const z=S+Math.sin(E*.01)*.05;x.position.set(Math.sin(z)*A,.05+Math.sin(E*.9)*.08,Math.cos(z)*A),x.rotation.set(0,z+.5,Math.sin(E*.7)*.03)}return T("morning"),{group:t,boat:x,lands:g,cloudMesh:u,setTime:T,update:w}}function hM(){const s=new ie,t=new Re({color:16513266,roughness:.8,side:Me,emissive:3815994}),e=new Re({color:9279651,roughness:.8,side:Me,emissive:2236962}),n=new Bt(new je(.1,10,8),t);n.scale.set(.8,.7,2.6),s.add(n);const i=new Bt(new je(.065,8,6),t);i.position.set(0,.04,.24),s.add(i);const o=new Bt(new ya(.02,.08,6).rotateX(Math.PI/2),new Re({color:15245376}));o.position.set(0,.03,.33),s.add(o);const r=new Bt(new ya(.07,.18,4).rotateX(-Math.PI/2),t);r.scale.y=.3,r.position.z=-.3,s.add(r);const a=(c,h,u)=>{const d=new fs;return d.moveTo(0,h*.5),d.lineTo(c,u*.4),d.lineTo(c,-u*.6),d.lineTo(0,-h*.5),new or(d).rotateX(Math.PI/2)},l=[];for(const c of[-1,1]){const h=new ie;h.position.set(c*.05,.02,.03),h.scale.x=c,s.add(h);const u=new ie,d=new Bt(a(.32,.2,.15),t);u.add(d);const f=new ie;f.position.x=.32,u.add(f),f.add(new Bt(a(.3,.15,.04),e)),h.add(u),l.push({root:u,tip:f})}return s.scale.setScalar(1.25),{g:s,wings:l}}function uM(){return new Ne({uniforms:{uA:{value:0}},transparent:!0,depthWrite:!1,blending:Qe,side:Me,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along = 1.-vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.1);
        float a = pow(1.-along, 1.4) * smoothstep(0., .04, along) * edge * uA;
        gl_FragColor = vec4(vec3(1., .82, .5) * a, a); }`})}function fM(s){const t=new ie;s.group.add(t);const e=lr(),n=lM(t),i=[];[[2,4,9,11.5,.12],[-3,0,12,13,-.1],[4,14,8,8.5,.14],[-6,12,10,10,.11],[-2,-8,6,11,-.12],[10,20,9,7.5,-.1]].forEach(([V,j,Z,ut,tt],wt)=>{const Ut=hM();t.add(Ut.g),i.push({...Ut,cx:V,cz:j,r:Z,y:ut,sp:tt,ph:wt*1.7})});const r=s.props.lighthouse,a=new ie;a.position.set(r.x,r.holder.position.y+6.55,r.z),t.add(a);const l=uM();for(const V of[0,Math.PI]){const Z=new Le(.18,2.6,22,32,1,!0);Z.translate(0,-22/2,0),Z.rotateZ(Math.PI/2);const ut=new Bt(Z,l);ut.rotation.y=V,ut.rotation.z=-.06,ut.renderOrder=5,a.add(ut)}const c=new li(new yi({map:e,color:16760944,transparent:!0,blending:Qe,depthWrite:!1,opacity:0}));c.position.copy(a.position),c.scale.setScalar(3.6),c.renderOrder=7,t.add(c);const h=new Bt(new Le(.62,.62,.7,16,1,!0),new tn({color:16760944,transparent:!0,opacity:.85,blending:Qe,depthWrite:!1,side:Me,fog:!1,toneMapped:!1}));h.position.copy(a.position),h.renderOrder=6,t.add(h);const u=s.props.wooden_cabin,d=new yi({map:e,color:16752704,transparent:!0,opacity:0,blending:Qe,depthWrite:!1}),f=new li(d);f.position.set(-1.216*he,1.9*he,1.2*he),f.scale.setScalar(.9),u.holder.add(f);const g=new cs(16754768,0,6,1.5);g.position.set(.1*he,1.8*he,1.9*he),u.holder.add(g);const x=[];let p=91;const m=()=>(p=p*16807%2147483647)/2147483647,v=(V,j,Z,ut)=>{for(let tt=0,wt=0;tt<ut&&wt<ut*6;wt++){const Ut=m()*Math.PI*2,Q=.5+m()*Z,ot=V+Math.cos(Ut)*Q,St=j+Math.sin(Ut)*Q,It=s.terrain.at(ot,St);It<.05||s.onPier(ot,St)||(x.push({x:ot,y:It+.35+m()*1.3,z:St,ph:m()*6.28,sp:.4+m()*.5,r:.25+m()*.45}),tt++)}};for(const[V,j]of s.palms)v(V,j,2.4,16);v(s.cabinDoor.x,s.cabinDoor.z,2,14);for(const[V,j]of[[-3,2.5],[2.5,3.5],[-1.5,.5],[4,-2.5],[-4.5,0],[.5,4.5]])v(V,j,1.8,8);const M=new Float32Array(x.length*3),_=new Float32Array(x.length*3),y=new Ee;y.setAttribute("position",new Be(M,3).setUsage(Hs)),y.setAttribute("color",new Be(_,3).setUsage(Hs));const b=new _a(y,new th({map:e,size:.3,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Qe,toneMapped:!1,fog:!1}));b.frustumCulled=!1,b.renderOrder=6,t.add(b);const S=160,A=new Float32Array(S*3),T=new Float32Array(S);for(let V=0;V<S;V++){const j=(m()*2-1)*13,Z=-10+m()*24,ut=Math.max(0,s.terrain.at(j,Z));A.set([j,ut+.3+m()*2.6,Z],V*3),T[V]=m()}const w=new Ee;w.setAttribute("position",new Be(A,3)),w.setAttribute("aSeed",new Be(T,1));const E=new Ne({uniforms:{uT:{value:0},uC:{value:new Tt(1,.95,.8)},uA:{value:.7},uPx:{value:Math.min(devicePixelRatio,2)}},transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`uniform float uT, uPx; attribute float aSeed; varying float vA;
      void main(){
        vec3 p = position;
        float t = uT * (.25 + aSeed * .2) + aSeed * 50.;
        float life = fract(t * .08);
        p.x += (life - .5) * 4.;
        p.z += (life - .5) * 2.5;
        p.y += sin(t * 1.3) * .25 + sin(t * .7 + aSeed * 9.) * .2;
        p.x += sin(t * 1.1 + aSeed * 3.) * .3;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        float d = -mv.z;
        vA = sin(life * 3.14159) * smoothstep(.6, 2., d) * (1. - smoothstep(14., 26., d)) * (.55 + .45 * sin(t * 2. + aSeed * 20.));
        gl_PointSize = clamp((8. + aSeed * 8.) * uPx * 3. / max(d, .5), 1., 10. * uPx);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform vec3 uC; uniform float uA; varying float vA;
      void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(0., 1., r)) * vA * uA;
        gl_FragColor = vec4(uC, a); }`}),P=new _a(w,E);P.frustumCulled=!1,P.renderOrder=6,t.add(P);let z=0;function L(V){E.uniforms.uC.value.set(V==="dusk"?16763024:V==="noon"?16776168:16773320),E.uniforms.uA.value=V==="dusk"?.25:.4,z=V==="dusk"?1:0,b.visible=z>0,l.uniforms.uA.value=z*1.1,a.visible=c.visible=h.visible=z>0,d.opacity=z*.7,g.intensity=z*6,s.fire.dusk=z,n.setTime(V)}L("morning");const H={at:-99,x:0,y:0,z:0};let N=0;function O(V){H.at=N,H.x=V.x,H.y=Math.max(V.y,3),H.z=V.z}function k(V,j){N=V,n.update(V,j),E.uniforms.uT.value=V;const Z=V-H.at,ut=Z<0?0:Nt.smoothstep(Z,0,3)*(1-Nt.smoothstep(Z,9,13));for(const tt of i){const wt=tt.ph+V*tt.sp+ut*.8*Math.sign(tt.sp),Ut=Nt.lerp(tt.cx,H.x,ut*.75),Q=Nt.lerp(tt.cz,H.z,ut*.75),ot=tt.r*(1-ut*.45),St=Ut+Math.cos(wt)*ot,It=Q+Math.sin(wt)*ot,Dt=Nt.lerp(tt.y,H.y+2.5+tt.ph%2,ut*.8)+Math.sin(V*.3+tt.ph)*.8;tt.g.position.set(St,Dt,It);const ce=Math.sign(tt.sp);tt.g.rotation.set(0,Math.atan2(-Math.sin(wt)*ce,Math.cos(wt)*ce),0),tt.g.rotateZ(.28*ce);const ge=Math.max(ut*.8,Nt.smoothstep(Math.sin(V*.45+tt.ph*2),.55,.9)),G=Math.sin(V*7+tt.ph)*.55*ge;for(const dt of tt.wings)dt.root.rotation.z=.12+G,dt.tip.rotation.z=-.22+G*.6}if(z&&(x.forEach((tt,wt)=>{const Ut=V*tt.sp+tt.ph;M[wt*3]=tt.x+Math.sin(Ut*.7)*tt.r,M[wt*3+1]=tt.y+Math.sin(Ut*1.3+tt.ph)*.18,M[wt*3+2]=tt.z+Math.cos(Ut*.55)*tt.r;const Q=.4+.6*Math.pow(.5+.5*Math.sin(V*1.4*tt.sp+tt.ph*3),1.5);_[wt*3]=1.6*Q,_[wt*3+1]=1.15*Q,_[wt*3+2]=.4*Q}),y.attributes.position.needsUpdate=!0,y.attributes.color.needsUpdate=!0),a.rotation.y=V*.45,c.material.opacity=z*(.8+Math.sin(V*2)*.1),j&&z){c.position.copy(a.position);const tt=j.position.x-a.position.x,wt=j.position.z-a.position.z,Ut=Math.hypot(tt,wt)||1;c.position.x+=tt/Ut*1.1,c.position.z+=wt/Ut*1.1}}return{group:t,horizon:n,beacon:a,gulls:i,fireflies:b,motes:P,setTime:L,update:k,callGulls:O,call:H}}class dM{constructor({onAction:t,onThrowStart:e,onThrowEnd:n,onThrowAim:i,onJump:o,onWake:r}){this.x=0,this.y=0;const a=this.root=document.createElement("div");a.className="touch-ui",a.innerHTML='<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn jump-btn">跳跃</button><button class="tbtn throw-btn">投掷</button></div>',document.body.append(a);const l=a.querySelector(".stick"),c=a.querySelector(".knob");let h=null,u=0,d=0;const f=46,g=b=>{let S=b.clientX-u,A=b.clientY-d;const T=Math.hypot(S,A);T>f&&(S*=f/T,A*=f/T),this.x=S/f,this.y=-A/f,c.style.transform=`translate(${S}px, ${A}px)`},x=b=>{b.pointerId===h&&(h=null,this.x=this.y=0,c.style.transform="")};l.addEventListener("pointerdown",b=>{if(b.preventDefault(),b.stopPropagation(),r(),h!==null)return;h=b.pointerId,l.setPointerCapture(h);const S=l.getBoundingClientRect();u=S.left+S.width/2,d=S.top+S.height/2,g(b)}),l.addEventListener("pointermove",b=>{b.pointerId===h&&g(b)}),l.addEventListener("pointerup",x),l.addEventListener("pointercancel",x),l.addEventListener("lostpointercapture",x),this.act=a.querySelector(".act-btn"),this.act.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),r(),t()}),this.jmp=a.querySelector(".jump-btn"),this.jmp.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),r(),o?.()}),this.thr=a.querySelector(".throw-btn");let p=null,m=0,v=0,M=!1;this.thr.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),r(),p===null&&(p=b.pointerId,m=b.clientX,v=b.clientY,M=!1,this.thr.setPointerCapture(p),this.thr.classList.add("down"),e())}),this.thr.addEventListener("pointermove",b=>{if(b.pointerId!==p)return;const S=b.clientX-m,A=b.clientY-v;!M&&Math.hypot(S,A)<12||(M=!0,i?.(S,A),m=b.clientX,v=b.clientY)});const _=b=>{b.pointerId===p&&(p=null,this.thr.classList.remove("down"),n())};addEventListener("pointerup",_),addEventListener("pointercancel",_),this.thr.addEventListener("lostpointercapture",_),this.reset=()=>{h=null,this.x=this.y=0,c.style.transform="",p!==null&&(p=null,this.thr.classList.remove("down"),n())},addEventListener("blur",this.reset),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),a.addEventListener("contextmenu",b=>b.preventDefault());const y=()=>{const b=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||innerWidth<=768;document.body.classList.toggle("touch",b),b||this.reset()};addEventListener("resize",y),y()}get active(){return document.body.classList.contains("touch")}update(t,e,n,i=!0){if(!this.active)return;this.act.classList.toggle("off",!t),this.thr.classList.toggle("off",!e),this.jmp.classList.toggle("off",!i);const o=n&&n.length<=2?n:"互动";this.act.textContent!==o&&(this.act.textContent=o)}}const zs=64,_f=12;function pM(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d"),e=(i,o,r,a,l)=>{t.save(),t.translate(i,o),t.scale(r/32,a/32);const c=t.createRadialGradient(0,0,0,0,0,32);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.6,`rgba(255,255,255,${l*.8})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,32,0,7),t.fill(),t.restore()};return e(32,44,28,38,1),e(32,96,22,26,.9),e(30,70,16,22,.6),new bi(s)}function mM(s){const t=new mn(.1,.18).rotateX(-Math.PI/2),e=new $o(new Float32Array(zs),1);e.setUsage(Hs),t.setAttribute("aAlpha",e);const n=new Ne({uniforms:{map:{value:pM()},uColor:{value:new Tt(7031340)}},vertexShader:`attribute float aAlpha; varying vec2 vUv; varying float vA;
      void main(){ vUv = uv; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; varying float vA;
      void main(){ float a = texture2D(map, vUv).a * vA; if (a < .003) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),i=new Cn(t,n,zs);i.frustumCulled=!1,i.renderOrder=1,i.name="footprints",s.group.add(i);const o=new Float32Array(zs).fill(-1e9);let r=0,a=0;const l=new re,c=new Ce,h=new I,u=new I(0,1,0),d=new Ce,f=new I,g=new I;for(let M=0;M<zs;M++)i.setMatrixAt(M,l.makeScale(0,0,0));function x(M,_,y,b,S=1){if(!s.isSand(M,_))return;const A=s.terrain,T=.1,w=A.at(M,_);h.set(A.at(M-T,_)-A.at(M+T,_),2*T,A.at(M,_-T)-A.at(M,_+T)).normalize(),!(h.y<.85)&&(c.setFromUnitVectors(u,h),d.setFromAxisAngle(u,y+Math.PI+(b==="L"?.08:-.08)),c.multiply(d),f.set(M,w+.012,_),g.set(b==="L"?1:-1,1,1),l.compose(f,c,g),i.setMatrixAt(r,l),i.instanceMatrix.needsUpdate=!0,o[r]=a-(1-S)*3,r=(r+1)%zs)}function p(M){a=M;for(let _=0;_<zs;_++){const y=M-o[_],b=y<0||y>_f?0:Math.min(1,y/.12)*(1-Nt.smoothstep(y,2,_f));e.setX(_,b*.5)}e.needsUpdate=!0}function m(){o.fill(-1e9),e.array.fill(0),e.needsUpdate=!0}function v(M){n.uniforms.uColor.value.set(M==="dusk"?3809302:6176548)}return{mesh:i,add:x,update:p,clear:m,setTime:v}}const Fs=48;function gM(s){const t=new Float32Array(Fs*3).fill(-100),e=new Float32Array(Fs),n=new Float32Array(Fs),i=new Ee;i.setAttribute("position",new Be(t,3).setUsage(Hs)),i.setAttribute("aSize",new Be(e,1).setUsage(Hs)),i.setAttribute("aAlpha",new Be(n,1).setUsage(Hs));const o=new Ne({uniforms:{map:{value:lr()},uColor:{value:new Tt(15257508)},uScale:{value:600}},vertexShader:`attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uScale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),r=new _a(i,o);r.frustumCulled=!1,r.renderOrder=3,r.name="sandDust",r.onBeforeRender=(g,x,p)=>{o.uniforms.uScale.value=g.domElement.height*.5*p.projectionMatrix.elements[5]},s.group.add(r);const a=Array.from({length:Fs},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.1}));let l=0;function c(g,x,p,m,v=3,M=1){if(!s.isSand(g,x))return;const _=s.terrain.at(g,x);for(let y=0;y<v;y++){const b=a[l];l=(l+1)%Fs;const S=Math.random()*Math.PI*2,A=.15+Math.random()*.2;b.age=0,b.life=.55+Math.random()*.35,b.x=g+(Math.random()-.5)*.06,b.y=_+.05,b.z=x+(Math.random()-.5)*.06,b.vx=(p*.35+Math.cos(S)*A)*M,b.vz=(m*.35+Math.sin(S)*A)*M,b.vy=(.18+Math.random()*.22)*M,b.s=(.12+Math.random()*.07)*(.8+M*.3)}}function h(g,x){for(let p=0;p<8;p++){const m=p/8*Math.PI*2;c(g+Math.cos(m)*.08,x+Math.sin(m)*.08,Math.cos(m),Math.sin(m),1,1.2)}}function u(g){for(let x=0;x<Fs;x++){const p=a[x];if(p.age>=p.life){n[x]=0,e[x]=0;continue}p.age+=g;const m=Math.min(1,p.age/p.life),v=Math.exp(-g*3.5);p.vx*=v,p.vz*=v,p.vy*=Math.exp(-g*2.5),p.x+=p.vx*g,p.y+=p.vy*g,p.z+=p.vz*g,t[x*3]=p.x,t[x*3+1]=p.y,t[x*3+2]=p.z,e[x]=p.s*(.7+m*1.5),n[x]=.7*Math.min(1,m*8)*(1-m)*(1-m*.5)}i.attributes.position.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0,i.attributes.aAlpha.needsUpdate=!0}function d(){for(const g of a)g.age=9;u(0)}function f(g){o.uniforms.uColor.value.set(g==="dusk"?12618344:15125922)}return{pts:r,puff:c,burst:h,update:u,clear:d,setTime:f}}let Ul=404;const Xt=()=>(Ul=Ul*16807%2147483647)/2147483647,Vn=s=>new Tt(s);class Oa{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.m=[]}v(t,e,n,i,o=0,r=0,a=0){return this.p.push(t,e,n),this.n.push(r,1,a),this.c.push(i.r,i.g,i.b),this.m.push(o),this.p.length/3-1}blade(t,e,n,i,o,r,a,l,c=4,h=0){const u=Math.cos(e),d=Math.sin(e),f=-d,g=u,x=this.p.length/3,p=new Tt;for(let m=0;m<=c;m++){const v=m/c,M=n*(1-o)*v+n*o*.35*v*v,_=n*o*v-r*n*v*v,y=i*Math.sin(Math.PI*Math.min(1,.15+v*.85))+5e-4;p.copy(a).lerp(l,v);for(const b of[-1,1])this.v(t[0]+u*M+f*y*b,t[1]+_,t[2]+d*M+g*y*b,p,h,u*.35,d*.35);if(m<c){const b=x+m*2;this.i.push(b,b+1,b+2,b+1,b+3,b+2)}}}leaf(t,e,n,i,o,r,a,l=0){const c=this.v(t[0],t[1],t[2],r,l,e[0]*.4,e[2]*.4),h=t[0]+e[0]*i*.45,u=t[1]+e[1]*i*.45,d=t[2]+e[2]*i*.45,f=r.clone().lerp(a,.5),g=this.v(h+n[0]*o,u+n[1]*o,d+n[2]*o,f,l,e[0]*.4,e[2]*.4),x=this.v(h-n[0]*o,u-n[1]*o,d-n[2]*o,f,l,e[0]*.4,e[2]*.4),p=this.v(t[0]+e[0]*i,t[1]+e[1]*i,t[2]+e[2]*i,a,l,e[0]*.4,e[2]*.4);this.i.push(c,g,p,c,p,x)}disc(t,e,n,i=0,o=0,r=6,a=0,l=0){const c=this.v(t[0],t[1],t[2],n,a),h=this.p.length/3,u=Math.cos(o),d=Math.sin(o);for(let f=0;f<r;f++){const g=f/r*Math.PI*2,x=Math.cos(g)*e,p=Math.sin(g)*e,m=p*i+l;this.v(t[0]+x*u+p*d,t[1]+m,t[2]-x*d+p*u,n,a),this.i.push(c,h+f,h+(f+1)%r)}}stem(t,e,n,i,o=0,r=0){const a=this.p.length/3;this.v(t[0]-n,t[1],t[2],i),this.v(t[0]+n,t[1],t[2],i),this.v(t[0]+o-n*.6,t[1]+e,t[2]+r,i),this.v(t[0]+o+n*.6,t[1]+e,t[2]+r,i),this.i.push(a,a+1,a+2,a+1,a+3,a+2)}geo(){const t=new Ee;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.n,3)),t.setAttribute("color",new ne(this.c,3)),t.setAttribute("aMask",new ne(this.m,1)),t.setIndex(this.i),t}}function xM(){const s=new Oa,t=Vn(6257204),e=Vn(12040298),n=Vn(14271626),i=Vn(15785134);for(let o=0;o<11;o++){const r=o/11*6.28+Xt()*.5;s.blade([Math.cos(r)*.03,0,Math.sin(r)*.03],r,.45+Xt()*.3,.012,.85,.35,t,e,4)}for(let o=0;o<6;o++){const r=Xt()*6.28,a=.7+Xt()*.3,l=.08+Xt()*.12,c=Math.cos(r)*l,h=Math.sin(r)*l;s.stem([0,0,0],a,.004,n,c,h),s.stem([0,0,0],a,.004,n,c,h);for(let u=0;u<7;u++){const d=u/7,f=a-.16+d*.16,g=r+(u%2?.9:-.9)+Xt(),x=[Math.cos(g)*.6,-.75,Math.sin(g)*.6],p=[-Math.sin(g),0,Math.cos(g)];s.leaf([c*(f/a),f,h*(f/a)],x,p,.05-d*.015,.011,n,i)}}return s.geo()}function vM(){const s=new Oa,t=Vn(4155946),e=Vn(8826954);for(let n=0;n<8;n++){const i=n/8*6.28+Xt()*.4,o=.32+Xt()*.16,r=Math.cos(i),a=Math.sin(i),l=-a,c=r,h=9;for(let u=1;u<=h;u++){const d=u/h,f=o*d*.85,g=o*(.75*Math.sin(d*2.2)+.05),x=[r*f,g,a*f],p=.075*Math.sin(Math.PI*(.15+d*.8)),m=t.clone().lerp(e,d*.7);for(const v of[-1,1]){const M=[l*v*.85+r*.5,-.15,c*v*.85+a*.5];s.leaf(x,M,[r,0,a],p,.016,m,e)}}s.blade([0,0,0],i,o,.006,.6,.45,t,e,4)}return s.geo()}function _M(){const s=new Oa,t=Vn(3956266),e=Vn(8364618);for(let n=0;n<190;n++){const i=Xt()*6.28,o=Math.acos(1-Xt()*1.05),r=.26+Xt()*.06,a=Math.sin(o)*Math.cos(i),l=Math.cos(o),c=Math.sin(o)*Math.sin(i),h=[a*r*1.1,l*r*.8+.06,c*r*1.1],u=Xt()*6.28,d=[a*.7+Math.cos(u)*.5,l*.6+.2,c*.7+Math.sin(u)*.5],f=[-Math.sin(u),.2,Math.cos(u)],g=Nt.clamp(l*.8+.2+(Xt()-.5)*.3,0,1),x=t.clone().lerp(e,g);s.leaf(h,d,f,.1+Xt()*.05,.045,x.clone().multiplyScalar(.8),x)}for(let n=0;n<10;n++){const i=n/10*6.28;s.blade([0,0,0],i,.34,.14,.75,.45,t,t.clone().lerp(e,.4),3)}return s.geo()}function yM(s){const t=new Oa,e=Vn(6193718),n=Vn(16777215),i=Vn(15906354),o=s==="daisy"||s==="butter"?3:4;for(let r=0;r<o;r++){const a=r/o*6.28+Xt(),l=.03+Xt()*.05,c=(s==="daisy"?.2:s==="butter"?.15:s==="blue"?.17:.13)*(.8+Xt()*.45),h=[Math.cos(a)*l*.5,0,Math.sin(a)*l*.5],u=Math.cos(a)*l,d=Math.sin(a)*l;t.stem(h,c,.003,e,u,d);const f=[h[0]+u,c,h[2]+d],g=.35+Xt()*.3,x=Xt()*6.28,p=s==="daisy"?9:5,m=s==="daisy"?.026:s==="butter"?.018:s==="blue"?.02:.022,v=Math.cos(x),M=Math.sin(x);for(let _=0;_<p;_++){const y=_/p*6.28,b=Math.cos(y),S=Math.sin(y),A=[b*v+S*M,S*g+(s==="butter"?.35:.1),-b*M+S*v],T=[-S*v+b*M,b*g,S*M+b*v];t.leaf(f,A,T,m,m*(s==="daisy"?.22:.5),n,n,1)}t.disc([f[0],f[1]+.003,f[2]],m*.32,s==="blue"?Vn(16774864):i,g,x,5),r%2===0&&t.leaf([h[0],.03,h[2]],[Math.cos(a),.6,Math.sin(a)],[-Math.sin(a),0,Math.cos(a)],.06,.012,e,Vn(8364106))}return t.geo()}function Qr(s,t,e,n){const i=new Re({vertexColors:!0,roughness:.9,side:Me});return i.onBeforeCompile=o=>{o.uniforms.uWind=s,Object.assign(o.uniforms,ar),o.vertexShader=`uniform float uWind; attribute float aMask;
`+o.vertexShader.replace("#include <color_vertex>",`
        vColor = vec3(1.);
        vColor *= color;
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz *= mix(vec3(1.), instanceColor.xyz, ${n==="flower"?"aMask":"1."});
        #endif`).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3]);
        float hk = clamp(position.y / ${e.toFixed(2)}, 0., 1.);
        float ph = ip.x * .9 + ip.z * .6;
        float gust = sin(uWind * 1.3 - ph * .8) * .55 + sin(uWind * 2.9 + ph * 2.3) * .25 + .45;
        vec3 wv = vec3(.8, 0., .6) * gust * ${t.toFixed(3)} * hk * hk;
        mat3 fim = mat3(instanceMatrix);
        transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);`),o.fragmentShader=`uniform vec3 uPaintFill;
`+o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",Ua+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"flora-v9-"+n,i}function MM(){const s=[],t=[],e=[],n=(o,r,a)=>{const l=s.length/3;s.push(0,0,0),t.push(1,1,1);for(const[c,h]of r)s.push(c*o,0,h),t.push(a,a,a);for(let c=1;c<r.length;c++)e.push(l,l+c,l+c+1)};for(const o of[-1,1]){const r=(a,l,c,h,u)=>Array.from({length:13},(d,f)=>{const g=f/12*Math.PI*2,x=Math.cos(g)*c,p=Math.sin(g)*h;return[Math.max(.004,a+x*Math.cos(u)-p*Math.sin(u)),l+x*Math.sin(u)+p*Math.cos(u)]});n(o,r(.035,.018,.035,.024,.4),.45),n(o,r(.025,-.02,.024,.02,-.4),.4)}{const o=s.length/3;s.push(-.004,0,.03,.004,0,.03,-.003,0,-.035,.003,0,-.035);for(let r=0;r<4;r++)t.push(.12,.1,.08);e.push(o,o+1,o+2,o+1,o+3,o+2)}const i=new Ee;return i.setAttribute("position",new ne(s,3)),i.setAttribute("color",new ne(t,3)),i.setIndex(e),i}function bM(){const s=[0,.25,0],t=[1,1,1],e=[],n=30;for(let o=0;o<n;o++){const r=o/n*Math.PI*2,a=.35+.65*Math.pow(Math.abs(Math.cos(r*2.5)),3);s.push(Math.cos(r)*a,0,Math.sin(r)*a),t.push(.85,.8,.8),e.push(0,1+(o+1)%n,1+o)}const i=new Ee;return i.setAttribute("position",new ne(s,3)),i.setAttribute("color",new ne(t,3)),i.setIndex(e),i.computeVertexNormals(),i}function SM(s,{tufts:t,free:e}){Ul=404;const{terrain:n,group:i}=s,o=s.beach.shore,r=s.props.lighthouse,a=new re,l=new Ce,c=new I,h=new I,u=new I(0,1,0),d=new Tt,f=new ie;f.name="flora",i.add(f);const g=s.sideTable,x=(R,F,B=0)=>!(g&&Math.hypot(R-g.x,F-g.z)<.45+B||Math.hypot(R-s.lounger.x,F-s.lounger.z)<1+B||Math.hypot(R-s.bench.x,F-s.bench.z)<.9+B||Math.hypot(R-s.campfire.x,F-s.campfire.z)<1+B||Math.hypot(R-s.log.x,F-s.log.z)<1+B||Math.abs(R)<1.8&&F>s.pierRect.z0-.8),p=(R,F,B,X,et=!1)=>{const rt=new Cn(R,F,Math.max(1,B.length));return rt.count=B.length,B.forEach((D,C)=>{X(D,C,rt),rt.setMatrixAt(C,a)}),rt.receiveShadow=!0,rt.castShadow=et,rt.computeBoundingSphere(),f.add(rt),rt},m=(R,F,B,X,et=X)=>{l.setFromAxisAngle(u,Xt()*6.28),a.compose(h.set(R,F,B),l,c.set(X,et,X))},v=[];for(let R=4.2;R<10;R+=.15)for(let F=-10.5;F<10.5;F+=.15){const B=n.at(F,R);if(B<.2||B>.55)continue;let X=0,et=-9;for(let D=0;D<8;D++){const C=n.at(F+Math.cos(D*.785)*.35,R+Math.sin(D*.785)*.35);X+=C,et=Math.max(et,C)}const rt=B-X/8;rt>.07&&B>=et&&v.push([F,B,R,rt])}v.sort((R,F)=>F[3]-R[3]);const M=[];for(const R of v){if(M.length>=9)break;!e(R[0],R[2])||!x(R[0],R[2],.2)||Kn(R[0],R[2])||Math.abs(R[0]+.4)<1.3||M.some(F=>Math.hypot(F[0]-R[0],F[2]-R[2])<1.6)||M.push(R)}const _=[],y=(R,F,B=1)=>{e(R,F)&&x(R,F)&&_.push([R,n.at(R,F),F,B])};for(const R of M)y(R[0],R[2],.62),y(R[0]+.18,R[2]+.1,.45);for(let R=0,F=0;R<2e4&&F<34;R++){const B=(Xt()*2-1)*11,X=-10+Xt()*19,et=n.at(B,X),rt=-o.at(B,X),D=et>.4&&et<.9&&X>2.5,C=rt>1&&rt<2.6&&et>.25&&et<1.2&&X<4;if(!(D||C)||!e(B,X)||!x(B,X,.3)||Math.abs(B+.4)<1.4||_.some(st=>Math.hypot(st[0]-B,st[2]-X)<.9))continue;const $=2+Math.floor(Xt()*3);for(let st=0;st<$;st++)y(B+(Xt()-.5)*.5,X+(Xt()-.5)*.5,.7+Xt()*.35);F++}for(const[R,F,B]of[[.9,-1.5,.8],[1.15,-1.35,.65],[.7,-1.7,.7],[-1.1,-1.3,.6]])y(s.lounger.x+R,s.lounger.z+F,B);const b=p(xM(),Qr(s.wind,.12,1,"oats"),_,([R,F,B,X],et,rt)=>{m(R,F-.02,B,X,X*(.9+Xt()*.2)),rt.setColorAt(et,d.setRGB(1,.98+Xt()*.05,.9+Xt()*.1))}),S=[],A=[],T=(R,F,B,X)=>{e(F,B)&&x(F,B,.2)&&R.push([F,n.at(F,B),B,X])},w=(R,F)=>s.cabinLocal(R*he,0,F*he),E=[];for(let R=-2.5;R<=1.2;R+=.22)E.push([-2.02,R]),E.push([1.95,R]);for(let R=-2;R<=2;R+=.22)E.push([R,-2.62]);for(let R=-1.9;R<=-.55;R+=.2)E.push([R,2.3]);for(let R=.85;R<=1.25;R+=.2)E.push([R,2.22]);for(let R=1.3;R<=1.9;R+=.2)E.push([R,1.3]);for(let R=1.3;R<=2.2;R+=.22)E.push([-1.68,R]),E.push([1.35,R]);E.forEach(([R,F],B)=>{const X=w(R+(Xt()-.5)*.08,F+(Xt()-.5)*.08),et=n.at(X.x,X.z);if(et<.1||n.normalY(X.x,X.z,.12)<.6)return;const rt=B%2===0,D=Math.max(0,s.props.wooden_cabin.holder.position.y-et),C=(rt?1.35:1.45)+Xt()*.35+D*2.2;(rt?A:S).push([X.x,et,X.z,Math.min(C,1.6),C])});for(let R=0;R<26;R++){const F=R/26*6.28,B=2.45+Xt()*.25,X=r.x+Math.cos(F)*B,et=r.z+Math.sin(F)*B;Math.hypot(X-s.gallery.entry.x,et-s.gallery.entry.z)<1.3||T(R%2?S:A,X,et,.8+Xt()*.4)}for(let R=-6.2;R<-.6;R+=.55)for(const F of[-1,1])Xt()<.35||T(Xt()<.6?S:A,-.4+F*(1.05+Xt()*.35),R+Xt()*.3,.7+Xt()*.35);for(let R=0,F=0;R<3e4&&F<70;R++){const B=(Xt()*2-1)*11,X=-11+Xt()*16,et=n.at(B,X);if(et<.45)continue;let rt=0;for(const[D,C]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])rt=Math.max(rt,n.at(B+D,X+C)-et);rt<.25||Math.abs(B+.4)<1.2||!e(B,X)||!x(B,X,.2)||S.some(D=>Math.hypot(D[0]-B,D[2]-X)<.6)||A.some(D=>Math.hypot(D[0]-B,D[2]-X)<.7)||((Xt()<.55?S:A).push([B,et,X,.7+Xt()*.45]),F++)}for(const[R,F]of s.palms)if(!(n.at(R,F)<.5))for(let B=0;B<2;B++){const X=Xt()*6.28;T(S,R+Math.cos(X)*.65,F+Math.sin(X)*.65,.8)}const P=p(vM(),Qr(s.wind,.05,.4,"fern"),S,([R,F,B,X,et],rt,D)=>{m(R,F-.02,B,X,et??X),D.setColorAt(rt,d.setRGB(.92+Xt()*.12,1,.9+Xt()*.1))}),z=p(_M(),Qr(s.wind,.025,.35,"shrub"),A,([R,F,B,X,et],rt,D)=>{m(R,F-.04,B,X,(et??X)*(.85+Xt()*.3)),D.setColorAt(rt,d.setRGB(.9+Xt()*.15,.95+Xt()*.1,.88+Xt()*.12))},!0),L={daisy:[16775920,16774372],butter:[16765502,16761402],blue:[9417972,10922224,10275062],pink:[16165052,16301259,15899310]},H=Object.keys(L),N=Object.fromEntries(H.map(R=>[R,[]])),O=(R,F,B,X,et)=>{for(let rt=0;rt<X;rt++){const D=Xt()*6.28,C=et*Math.sqrt(Xt()),$=R+Math.cos(D)*C,st=F+Math.sin(D)*C;if(!e($,st)||!x($,st))continue;const xt=n.at($,st);xt<.4||N[B].push([$,xt,st])}},k=[];for(let R=0;R<t.length&&k.length<46;R++){const F=t[Math.floor(Xt()*t.length)];k.some(B=>Math.hypot(B[0]-F[0],B[2]-F[2])<.9)||(k.push(F),O(F[0],F[2],H[k.length%4],7+Math.floor(Xt()*6),.35+Xt()*.25))}[[-2.6,2.6],[-2.2,3.4],[-1.3,3.1],[1.6,3],[2.4,2.2],[2.6,.6],[-2.7,.8],[-2.6,-.6],[2.5,-1.2],[-1,3.9],[1.5,3.8],[.2,4.3],[-3.2,1.8],[3,1.4]].forEach(([R,F],B)=>{const X=w(R,F);O(X.x,X.z,H[B%4],12,.45)});for(const R of A)Xt()<.3&&O(R[0]+.3,R[2]+.2,H[Math.floor(Xt()*4)],4,.2);const j=Qr(s.wind,.05,.2,"flower"),Z=H.map(R=>p(yM(R),j,N[R],([F,B,X],et,rt)=>{const D=1.35+Xt()*.7;m(F,B-.01,X,D);const C=L[R];rt.setColorAt(et,d.set(C[Math.floor(Xt()*C.length)]))})),ut=MM(),tt=[16766042,16751184,8366335,16747176,16773312],Ut=[[-1.8,3.4],[-2.6,2.8],[-1,3.8],[-2.4,3.8],[-1.4,4.3]].map(([R,F])=>w(R,F)).map((R,F)=>{const B=new tn({vertexColors:!0,color:tt[F],side:Me}),X={value:F*1.7};B.onBeforeCompile=rt=>{rt.uniforms.uT=s.wind,rt.uniforms.uP=X,rt.vertexShader=`uniform float uT, uP;
`+rt.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float fl = .25 + .8 * (.5 + .5 * sin(uT * 14. + uP));
        float ax = abs(position.x);
        transformed.x = sign(position.x) * ax * cos(fl);
        transformed.y = ax * sin(fl);`)},B.customProgramCacheKey=()=>"butterfly-v9";const et=new Bt(ut,B);return et.scale.setScalar(1.5),f.add(et),{m:et,h:R,i:F}}),Q=[],ot=[],St=[],It=(R,F)=>s.isSand(R,F)&&e(R,F)&&x(R,F)&&n.normalY(R,F,.12)>.9&&-o.at(R,F)>.4,Dt=s.lounger;for(const[R,F]of[[.75,1.25],[-.55,1.35],[1.3,.6]]){const B=Dt.x+R,X=Dt.z+F;It(B,X)&&Q.push([B,n.at(B,X),X])}for(let R=0;R<6e3&&(Q.length<6||ot.length<40||St.length<10);R++){const F=(Xt()*2-1)*11,B=4+Xt()*7;if(!It(F,B))continue;const X=-o.at(F,B),et=n.at(F,B);Q.length<6&&X<1.5&&Xt()<.05?Q.push([F,et,B]):ot.length<40&&X<2.2&&Xt()<.2?ot.push([F,et,B]):St.length<10&&X>.8&&X<2.5&&Xt()<.05&&St.push([F,et,B])}for(const R of M)for(let F=0;F<5;F++){const B=Xt()*6.28,X=.25+Xt()*.2,et=R[0]+Math.cos(B)*X,rt=R[2]+Math.sin(B)*X;e(et,rt)&&x(et,rt)&&ot.push([et,n.at(et,rt),rt])}const ce=p(bM(),new Re({vertexColors:!0,roughness:.9,side:Me}),[],([R,F,B],X,et)=>{m(R,F+.004,B,.035+Xt()*.012),et.setColorAt(X,d.set(X%2?15764090:16031882))}),ge=p(new je(1,10,6),new Re({roughness:.8}),ot,([R,F,B],X,et)=>{const rt=.012+Xt()*.016;l.setFromAxisAngle(u,Xt()*6.28),a.compose(h.set(R,F+rt*.12,B),l,c.set(rt*1.25,rt*.32,rt)),et.setColorAt(X,d.set([11575956,13154984,11052190,13812396][X%4]))}),G=new Le(.008,.016,1,6,4).rotateZ(Math.PI/2),dt=G.attributes.position;for(let R=0;R<dt.count;R++)dt.setZ(R,dt.getZ(R)+Math.sin((dt.getX(R)+.5)*3)*.04);G.computeVertexNormals();const mt=p(G,new Re({color:14207152,roughness:1}),St,([R,F,B])=>{l.setFromAxisAngle(u,Xt()*6.28),a.compose(h.set(R,F+.006,B),l,c.set(.2+Xt()*.2,1,1))},!0);function ft(R){for(const F of Ut){const B=R*.35+F.i*1.9,X=F.h.x+Math.sin(B)*.5+Math.sin(B*2.3)*.15,et=F.h.z+Math.cos(B*.8)*.45,rt=n.at(X,et)+.7+Math.sin(R*1.3+F.i)*.15+Math.sin(R*5+F.i)*.02,D=F.h.x+Math.sin(B+.05)*.5+Math.sin((B+.05)*2.3)*.15,C=F.h.z+Math.cos((B+.05)*.8)*.45;F.m.position.set(X,rt,et),F.m.rotation.set(-.25,Math.atan2(D-X,C-et),0,"YXZ")}}return ft(0),{group:f,oatMesh:b,fernMesh:P,shrubMesh:z,flowers:Z,butterflies:Ut,starMesh:ce,flatMesh:ge,twigMesh:mt,update:ft,counts:{oats:_.length,ferns:S.length,shrubs:A.length,wildflowers:H.reduce((R,F)=>R+N[F].length,0),dunes:M.length,stars:Q.length}}}let zl=2027;const oe=()=>(zl=zl*16807%2147483647)/2147483647;function wM(s,t=13,e=.1){const n=Math.round(2*t/e),i=new Uint8Array(n*n*3),o=new Float32Array(n*n).fill(-99);return s.updateMatrixWorld(!0),s.traverse(r=>{if(!r.isMesh||!r.material.map?.image)return;const a=r.material.map.image,l=512,c=document.createElement("canvas");c.width=c.height=l;const h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(a,0,0,l,l);const u=h.getImageData(0,0,l,l).data,d=r.material.map.flipY,f=r.geometry.attributes.position,g=r.geometry.attributes.uv,x=r.geometry.index,p=new Float32Array(f.count*3),m=new I;for(let M=0;M<f.count;M++)m.fromBufferAttribute(f,M).applyMatrix4(r.matrixWorld),p[M*3]=m.x,p[M*3+1]=m.y,p[M*3+2]=m.z;const v=x?x.count:f.count;for(let M=0;M<v;M+=3){const _=x?x.getX(M):M,y=x?x.getX(M+1):M+1,b=x?x.getX(M+2):M+2,S=(p[_*3]+t)/e,A=(p[_*3+2]+t)/e,T=(p[y*3]+t)/e,w=(p[y*3+2]+t)/e,E=(p[b*3]+t)/e,P=(p[b*3+2]+t)/e,z=(w-P)*(S-E)+(E-T)*(A-P);if(Math.abs(z)<1e-9)continue;const L=Math.max(0,Math.ceil(Math.min(S,T,E))),H=Math.min(n-1,Math.floor(Math.max(S,T,E))),N=Math.max(0,Math.ceil(Math.min(A,w,P))),O=Math.min(n-1,Math.floor(Math.max(A,w,P)));for(let k=N;k<=O;k++)for(let V=L;V<=H;V++){const j=((w-P)*(V-E)+(E-T)*(k-P))/z,Z=((P-A)*(V-E)+(S-E)*(k-P))/z,ut=1-j-Z;if(j<0||Z<0||ut<0)continue;const tt=j*p[_*3+1]+Z*p[y*3+1]+ut*p[b*3+1],wt=k*n+V;if(tt<=o[wt])continue;o[wt]=tt;const Ut=j*g.getX(_)+Z*g.getX(y)+ut*g.getX(b);let Q=j*g.getY(_)+Z*g.getY(y)+ut*g.getY(b);d&&(Q=1-Q);const ot=(Math.min(l-1,Math.max(0,Q*l|0))*l+Math.min(l-1,Math.max(0,Ut*l|0)))*4;i[wt*3]=u[ot],i[wt*3+1]=u[ot+1],i[wt*3+2]=u[ot+2]}}}),(r,a,l)=>{const c=Math.round((r+t)/e),h=Math.round((a+t)/e);if(c<0||h<0||c>=n||h>=n)return l[0]=l[1]=l[2]=0,l;const u=(h*n+c)*3;return l[0]=i[u],l[1]=i[u+1],l[2]=i[u+2],l}}function TM(){const s=[],t=[],e=[],n=[];for(let r=0;r<9;r++){const a=r/9*Math.PI*2+oe()*.8,l=.015+oe()*.05,c=.08+oe()*.11,h=.01+oe()*.007,u=.04+oe()*.07,d=Math.cos(a)*l,f=Math.sin(a)*l,g=Math.cos(a),x=Math.sin(a),p=-x,m=g,v=s.length/3,M=3;for(let _=0;_<=M;_++){const y=_/M,b=h*(1-y*.92),S=d+g*u*y*y,A=f+x*u*y*y,T=c*y;for(const w of[-1,1]){s.push(S+p*b*w,T,A+m*b*w),e.push(g*.3,1,x*.3);const E=.62+y*.55;t.push(E*(.9+y*.25),E,E*(.85-y*.2))}if(_<M){const w=v+_*2;n.push(w,w+1,w+2,w+1,w+3,w+2)}}}const o=new Ee;return o.setAttribute("position",new ne(s,3)),o.setAttribute("normal",new ne(e,3)),o.setAttribute("color",new ne(t,3)),o.setIndex(n),o}function ta(s,t,e){const n=new Re({roughness:.9,metalness:0,side:Me,...t});return n.onBeforeCompile=i=>{i.uniforms.uWind=s,Object.assign(i.uniforms,ar),i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 ip = vec3(instanceMatrix[3]);
      float hk = clamp(position.y / 0.16, 0., 1.);
      float ph = ip.x * 0.9 + ip.z * 0.6;
      float gust = sin(uWind * 1.3 - ph * .8) * 0.55 + sin(uWind * 2.9 + ph * 2.3) * 0.25 + 0.45;
      vec3 wv = vec3(0.8, 0., 0.6) * gust * AMP * hk * hk;
      mat3 fim = mat3(instanceMatrix);
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);
    `.replace("AMP",e.toFixed(3))),i.fragmentShader=`uniform vec3 uPaintFill;
`+i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",Ua+`
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"foliage-v8"+e,n}function EM(s){zl=2027;const{terrain:t,group:e}=s,n=wM(s.base),i=[0,0,0],o=s.props.wooden_cabin,r=s.props.lighthouse,a=Math.cos(o.yaw),l=Math.sin(o.yaw),c=(R,F)=>{if(Kn(R,F)||Kn(R+.15,F)||Kn(R-.15,F)||s.onPier(R,F))return!0;const B=R-o.x,X=F-o.z,et=B*a-X*l,rt=B*l+X*a;if(Math.abs(et)<2.35&&rt>-3.1&&rt<1.6||et>-2&&et<1.6&&rt>=1.6&&rt<2.7||et>-.6&&et<1&&rt>=2.7&&rt<3.5||Math.hypot(R-r.x,F-r.z)<2.3)return!0;for(const[D,C]of s.palms)if(Math.hypot(R-D,F-C)<.4)return!0;for(const D of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(R-D.x,F-D.z)<.9)return!0;return!1},h=[],u=(R,F,B)=>F>R*.92&&F>B*1.6&&F>45;for(let R=0;R<9e4&&h.length<3600;R++){const F=(oe()*2-1)*12,B=-12+oe()*20,X=t.at(F,B);X<.45||(n(F,B,i),!u(i[0],i[1],i[2]))||t.normalY(F,B,.15)<.82||c(F,B)||Math.sin(F*1.3+B*.7)*Math.sin(B*1.1-F*.4)<-.55&&oe()<.6||h.push([F,X,B,i[0],i[1],i[2]])}const d=s.beach.shore,f=(R,F)=>{if(Kn(R,F)||s.onPier(R,F)||Math.abs(R)<1.25&&F>s.pierRect.z0-.1)return!1;const B=R-o.x,X=F-o.z,et=B*a-X*l,rt=B*l+X*a;if(Math.abs(et)<1.95*he&&rt>-2.55*he&&rt<1.2*he||et>-1.65*he&&et<1.3*he&&rt>=1.2*he&&rt<2.2*he||et>-.5*he&&et<.85*he&&rt>=2.2*he&&rt<2.9*he||Math.hypot(R-r.x,F-r.z)<1.9)return!1;for(const[C,$]of s.palms)if(Math.hypot(R-C,F-$)<.32)return!1;for(const C of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(R-C.x,F-C.z)<.75)return!1;return Math.hypot(R-s.sideTable.x,F-s.sideTable.z)<.35?!1:t.at(R,F)>.08&&d.at(R,F)<-.6&&t.normalY(R,F,.12)>.75},g=[],x=(R,F,B,X,et,rt=1)=>{for(let D=0,C=0;D<et&&C<et*5;C++){const $=oe()*Math.PI*2,st=B+(X-B)*oe()*oe(),xt=R+Math.cos($)*st,lt=F+Math.sin($)*st;f(xt,lt)&&(g.push([xt,t.at(xt,lt),lt,rt]),D++)}};for(const[R,F,B]of s.palms)x(R,F,.32,1.3*B,70,1.25);x(r.x,r.z,1.9,2.8,120,1.2);const p=(R,F,B,X=.35)=>{const et=s.cabinLocal(R*he,0,F*he);x(et.x,et.z,0,X,B,1.2)};for(let R=-2.5;R<=1.2;R+=.35)p(-2.1,R,6),p(2.1,R,6);for(let R=-2;R<=2;R+=.35)p(R,-2.7,6);for(const R of[-1.8,-1.3,-.8,1,1.45])p(R,2.4,8);p(-.65,2.75,6,.2),p(1,2.75,6,.2);for(let R=-6.5;R<5.2;R+=.22)for(const F of[-1,1]){const B=-.42+F*(.78+oe()*.3);f(B,R)&&oe()<.8&&g.push([B,t.at(B,R),R+oe()*.2,1.05])}for(let R=0,F=0;R<3e4&&F<1100;R++){const B=(oe()*2-1)*11.5,X=-11+oe()*21,et=t.at(B,X);let rt=0;for(const[C,$]of[[.35,0],[-.35,0],[0,.35],[0,-.35]])rt=Math.max(rt,t.at(B+C,X+$)-et);const D=et>.38&&et<.6&&X>3&&Math.sin(B*1.9+X*1.3)>.4;(rt>.22||D&&oe()<.12)&&(et<.3&&oe()<.7||f(B,X)&&(g.push([B,et,X,1.1]),F++))}for(const R of[-1,1])x(R*1.5,s.pierRect.z0+.1,.05,.45,10,.8);x(s.lounger.x+.6,s.lounger.z-1.3,.05,.5,12,.8),x(s.bench.x+.9,s.bench.z-.6,.05,.4,8,.75),x(s.log.x,s.log.z,.8,1,6,.7);const m=new re,v=new Ce,M=new I,_=new I,y=new I(0,1,0),b=new Tt,S=new Cn(TM(),ta(s.wind,{vertexColors:!0},.06),Math.max(1,h.length+g.length));S.count=h.length+g.length;const A=new Tt(7576130);h.forEach(([R,F,B,X,et,rt],D)=>{const C=.6+oe()*.75;v.setFromAxisAngle(y,oe()*Math.PI*2),m.compose(_.set(R,F-.01,B),v,M.set(C*1.2,C*(.7+oe()*.5),C*1.2)),S.setMatrixAt(D,m),b.setRGB(X/255,et/255,rt/255,Fe),b.lerp(A,.45).offsetHSL((oe()-.5)*.04,.02,(oe()-.4)*.05),S.setColorAt(D,b)});const T=new Tt(10135130);g.forEach(([R,F,B,X],et)=>{const rt=h.length+et,D=(.6+oe()*.55)*X*(F<.45?.75:1);v.setFromAxisAngle(y,oe()*Math.PI*2),m.compose(_.set(R,F-.012,B),v,M.set(D*1.3,D*(.8+oe()*.6),D*1.3)),S.setMatrixAt(rt,m),b.copy(A).lerp(T,F<.5?.6:oe()*.3).offsetHSL((oe()-.5)*.04,0,(oe()-.5)*.06),S.setColorAt(rt,b)}),S.receiveShadow=!0,S.computeBoundingSphere(),e.add(S);const w=[];for(let R=0;R<5;R++){const F=R/5*Math.PI*2;w.push(new Ks(.014,6).rotateX(-Math.PI/2+.25).rotateY(-F).translate(Math.cos(F)*.014,.15,Math.sin(F)*.014))}const E=Sa(w),P=new Le(.003,.004,.15,3,1,!0).translate(0,.075,0),z=[];for(let R=0;R<h.length&&z.length<420;R+=1){const F=h[R*7919%h.length];Math.sin(F[0]*.9+1.3)*Math.cos(F[2]*1.1)<.15||oe()<.4||z.push(F)}for(const R of g)R[1]>.4&&oe()<.09&&z.push(R);const L=new Cn(E,ta(s.wind,{emissive:2763306},.06),Math.max(1,z.length)),H=new Cn(P,ta(s.wind,{color:6982202},.06),Math.max(1,z.length));L.count=H.count=z.length;const N=[16774364,16766042,11063536,16774364,16763976,12114164];z.forEach(([R,F,B],X)=>{const et=.95+oe()*.6;v.setFromAxisAngle(y,oe()*6.28),m.compose(_.set(R+.03,F-.01,B),v,M.set(et,et,et)),L.setMatrixAt(X,m),H.setMatrixAt(X,m),L.setColorAt(X,b.set(N[Math.floor(oe()*N.length)]))});for(const R of[L,H])R.receiveShadow=!0,R.computeBoundingSphere();const O=SM(s,{tufts:h,free:f}),k=Sa([0,1,2].map(R=>new Ks(.018,7).rotateX(-Math.PI/2).translate(Math.cos(R*2.1)*.016,.03,Math.sin(R*2.1)*.016))),V=[];for(let R=0;R<h.length&&V.length<500;R+=7){const F=h[R];if(!(Math.sin(F[0]*1.7)*Math.cos(F[2]*1.3+1)<.2))for(let B=0;B<4;B++){const X=F[0]+(oe()-.5)*.3,et=F[2]+(oe()-.5)*.3;f(X,et)&&V.push([X,t.at(X,et),et])}}const j=new Cn(k,ta(s.wind,{},.02),Math.max(1,V.length));j.count=V.length,V.forEach(([R,F,B],X)=>{const et=.8+oe()*.7;v.setFromAxisAngle(y,oe()*6.28),m.compose(_.set(R,F,B),v,M.set(et,et,et)),j.setMatrixAt(X,m),j.setColorAt(X,b.set(7313992).offsetHSL(0,0,(oe()-.5)*.06))}),j.receiveShadow=!0,j.computeBoundingSphere(),e.add(j);const Z=g.filter((R,F)=>F%5===0&&R[1]>.7&&R[2]<4.5&&(n(R[0],R[2],i),u(i[0],i[1],i[2]))),ut=new je(1,8,4,0,Math.PI*2,0,Math.PI/2),tt=new Cn(ut,new Re({roughness:1}),Math.max(1,Z.length));tt.count=Z.length,Z.forEach(([R,F,B],X)=>{const et=.05+oe()*.08;v.setFromAxisAngle(y,oe()*6.28),m.compose(_.set(R,F-.01,B),v,M.set(et*1.3,et*.4,et)),tt.setMatrixAt(X,m),tt.setColorAt(X,b.set(7179326).offsetHSL((oe()-.5)*.03,0,(oe()-.5)*.05))}),tt.receiveShadow=!0,tt.computeBoundingSphere(),e.add(tt);const wt=[],Ut=[],Q=[],ot=(R,F,B,X)=>{for(let et=0;et<X;et++){const rt=oe()*6.28,D=B*Math.sqrt(oe()),C=R+Math.cos(rt)*D,$=F+Math.sin(rt)*D;!s.isSand(C,$)||!f(C,$)||(et%3?wt:Ut).push([C,t.at(C,$),$])}};ot(s.lounger.x,s.lounger.z,1.8,60),ot(s.bench.x,s.bench.z,1.5,30),ot(s.campfire.x,s.campfire.z,1.6,30);for(const R of[-1,1])ot(R*1.7,s.pierRect.z0+.4,.9,30);for(const[R,F]of s.palms)ot(R,F,1.2,16);const St=wt.length,It=Ut.length;for(let R=0;R<4e4&&(wt.length<St+260||Ut.length<It+110||Q.length<6);R++){const F=(oe()*2-1)*12,B=3+oe()*9;if(!s.isSand(F,B)||c(F,B))continue;const X=t.at(F,B);if(t.normalY(F,B,.12)<.9)continue;const et=-d.at(F,B);if(et<.35)continue;const rt=et<1.6;wt.length<St+260&&(rt||oe()<.12)?wt.push([F,X,B]):Ut.length<It+110&&rt?Ut.push([F,X,B]):Q.length<6&&et>1&&et<2.4&&oe()<.05&&Q.push([F,X,B])}const Dt=(R,F,B,X)=>{const et=new Cn(R,B,Math.max(1,F.length));return et.count=F.length,F.forEach((rt,D)=>{X(rt,D,et),et.setMatrixAt(D,m)}),et.receiveShadow=!0,et.computeBoundingSphere(),e.add(et),et},ce=new cn,ge=Dt(new sr(1,1),wt,new Re({roughness:.9}),([R,F,B],X,et)=>{const rt=.007+Math.pow(oe(),3)*.02;v.setFromEuler(ce.set(0,oe()*6.28,0)),m.compose(_.set(R,F+rt*.15,B),v,M.set(rt*1.3,rt*.55,rt)),et.setColorAt(X,b.setHSL(.07+oe()*.04,.15+oe()*.15,.35+oe()*.2))}),G=new je(1,10,4,0,Math.PI,0,Math.PI/2),dt=G.attributes.position;for(let R=0;R<dt.count;R++){const F=Math.atan2(dt.getZ(R),dt.getX(R)),B=1+.08*Math.sin(F*12);dt.setXYZ(R,dt.getX(R)*B,dt.getY(R)*.35,dt.getZ(R)*B)}G.computeVertexNormals();const mt=Dt(G,[],new Re({roughness:.7,side:Me}),([R,F,B],X,et)=>{const rt=.015+oe()*.016;v.setFromEuler(ce.set((oe()-.5)*.3,oe()*6.28,0)),m.compose(_.set(R,F+.002,B),v,M.set(rt,rt,rt)),et.setColorAt(X,b.set([16180948,15910056,15258288,16446698][X%4]))}),ft=Dt(new Le(.014,.022,1,8).rotateZ(Math.PI/2),Q,new Re({color:12098684,roughness:1}),([R,F,B])=>{const X=.18+oe()*.16;v.setFromEuler(ce.set(0,oe()*6.28,0)),m.compose(_.set(R,F+.008,B),v,M.set(X,.8,1))});return ft.castShadow=!0,{grass:S,flowers:L,clover:j,moss:tt,pebble:ge,shell:mt,wood:ft,counts:{grass:h.length+g.length,clover:V.length,moss:Z.length,flowers:z.length,pebbles:wt.length,shells:Ut.length,woods:Q.length,...O.counts},colorAt:n,flora:O}}const yf=13808780,Mf=12557942,ea=13215864,bf=11768415;function Sf(s,t,e,n,i,o){s.cyl(.09*i,.065*i,.14*i,12873802,t,e+.07*i,n,14),s.cyl(.1*i,.1*i,.03*i,13664346,t,e+.14*i,n,14),s.cyl(.085*i,.085*i,.01*i,5914672,t,e+.155*i,n,12);for(let r=0;r<9;r++){const a=r*2.4,l=.05*i;s.add(new je(.035*i,6,4),r%2?6261306:7774278,t+Math.cos(a)*l,e+.19*i+r%3*.015*i,n+Math.sin(a)*l,.4,a,0,1.4,.5,.8)}o.forEach((r,a)=>{const l=a/o.length*6.28+.4,c=(a?.06:0)*i,h=t+Math.cos(l)*c,u=n+Math.sin(l)*c,d=e+(.27+a%2*.04+(a?0:.05))*i;s.tube([[t,e+.16*i,n],[(t+h)/2,(e+.16*i+d)/2,(n+u)/2],[h,d,u]],.005*i,6193718,4,3);for(let f=0;f<5;f++){const g=f/5*6.28;s.ball(.018*i,r,h+Math.cos(g)*.018*i,d,u+Math.sin(g)*.018*i,1,.45,1,6)}s.ball(.011*i,15906354,h,d+.006*i,u,1,.7,1,6)})}function Fc(s,t,e,n,i,o,r){s.add(new je(.03*i,10,4,0,Math.PI,0,Math.PI/2),o,t,e,n,0,r,0,1,.45,1)}function AM(s){const t=new ie;t.name="decor",s.group.add(t);const e=[],n=(x,p,m,v=0,M=5)=>{x.add(p);const _=wa(16754768,m,.2);_.position.copy(p.position),x.add(_);let y=null;return v&&(y=new cs(16754768,0,M,1.6),y.position.copy(p.position),x.add(y)),e.push({glass:p,h:_,pl:y,lightI:v,size:m}),_},i=s.sideTable,o=new ie;o.position.set(i.x,i.y,i.z),o.rotation.y=s.lounger.yaw+.25,t.add(o);{const x=new ui,p=.4;x.cyl(.21,.2,.03,yf,0,p,0,24),x.cyl(.17,.17,.02,Mf,0,p-.025,0,20);for(let S=0;S<3;S++){const A=S/3*Math.PI*2+.5;x.tube([[Math.cos(A)*.12,p-.02,Math.sin(A)*.12],[Math.cos(A)*.15,p*.5,Math.sin(A)*.15],[Math.cos(A)*.18,-.05,Math.sin(A)*.18]],.018,Mf,4,6)}x.cyl(.14,.14,.018,yf,0,.14,0,18);for(let S=0;S<3;S++){const A=.158+S*.017,T=.4+S*.05;x.box(.19,.016,.13,16446178,0,A,0,T),x.add(new Le(.008,.008,.13,8),16446178,Math.cos(T)*.095,A,-Math.sin(T)*.095,Math.PI/2,T,0);for(const w of[-.055,0,.055])x.box(.018,.0175,.132,w?6993088:15769736,Math.cos(T)*w,A,-Math.sin(T)*w,T)}const m=p+.015,v=.08,M=-.06;x.add(new je(.055,16,12,0,Math.PI*2,.6,Math.PI-.6),9402952,v,m+.048,M,0,0,0,1,.92,1),x.cyl(.032,.032,.004,16512224,v,m+.089,M,14),x.tube([[v,m+.08,M],[v+.015,m+.15,M],[v+.035,m+.17,M]],.004,15759978,8,5);for(let S=0;S<5;S++){const A=S*1.256;x.ball(.01,16761036,v-.03+Math.cos(A)*.01,m+.095,M+.012+Math.sin(A)*.01,1,.4,1,5)}x.ball(.006,15906354,v-.03,m+.1,M+.012,1,1,1,5);const _=-.07,y=.03,b=.3;x.box(.16,.006,.11,4161420,_,m+.003,y,b);for(const S of[-1,1]){const A=Math.cos(b)*S*.038,T=-Math.sin(b)*S*.038;x.box(.074,.01,.1,16775400,_+A,m+.012,y+T,b,0,S*.08);for(let w=0;w<4;w++){const E=-.03+w*.02;x.box(.046,.002,.003,12892324,_+A+Math.sin(b)*E,m+.018,y+T+Math.cos(b)*E,b)}}Fc(x,.09,m,.08,.8,15910056,.6),Fc(x,.13,m,.03,.6,16446698,2.1),Fc(x,-.08,m,-.11,.7,15258288,1.2),o.add(x.build("soft",{side:Me}))}const r=s.props.wooden_cabin,a=new ie;r.holder.add(a);const l=x=>x*he;{const x=new ui;Sf(x,l(-.85),l(1.205),l(2.065),1.35,[16162996,16774888,16765502,16162996,10270964]),Sf(x,l(-1.335),l(1.195),l(1.6),1.25,[16765502,16774888,10270964,16765502]);const p=l(.8),m=l(1.42),v=ks.deck.y;x.add(new Le(.15,.12,.26,14,1,!0),11041360,p,v+.13,m),x.cyl(.12,.12,.02,9068608,p,v+.01,m,14),x.cyl(.135,.135,.01,6990008,p,v+.2,m,14);for(const S of[.06,.2])x.add(new hi(S<.1?.128:.145,.01,5,16),5918792,p,v+S,m,Math.PI/2);x.add(new hi(.15,.008,5,14,Math.PI),5918792,p,v+.26,m,0,.5,0);const M=l(.78),_=l(1.72),y=ks.deck.y;for(let S=0;S<4;S++)x.coil(M,y+.016+S*.026,_,.11-S*.01,1.05,0,.016,S%2?ea:bf,.005);x.tube([[M-.1,y+.018,_],[M-.16,y+.015,_+.05],[M-.18,y+.015,_+.12]],.014,ea,8,5);const b=new Bt(new Le(.05,.05,.14,8),new tn({color:16760944,toneMapped:!1}));b.position.set(l(-1.175),l(1.9),l(1.24)),a.add(x.build("soft",{side:Me})),n(a,b,1.4)}const c=new Ne({uniforms:{uA:{value:.1}},transparent:!0,depthWrite:!1,blending:Qe,side:fi,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uA; varying vec2 vUv;
      void main(){ vec2 q = vUv - .5; float r = length(q * vec2(1., 1.2));
        float a = (1. - smoothstep(.1, .75, r)) * .6 + .4;
        gl_FragColor = vec4(vec3(1.6, .85, .32) * a * uA, a * uA); }`}),h=[];for(const x of Object.values(Pd)){if(x.name==="door")continue;const p=new Bt(new mn(x.w,x.h),c),m=.03;x.wall==="front"?p.position.set(x.x,x.y,x.z+m):x.wall==="left"?(p.position.set(x.x-m,x.y,x.z),p.rotation.y=-Math.PI/2):(p.position.set(x.x+m,x.y,x.z),p.rotation.y=Math.PI/2),p.renderOrder=4,a.add(p);const v=wa(16754768,Math.max(x.w,x.h)*1.8,0);v.position.copy(p.position);const M=new I(0,0,.25).applyEuler(p.rotation);v.position.add(M),a.add(v),h.push(v)}const u=new ie;t.add(u);{const x=new ui,p=s.pierPosts,m=s.deckY,v=[p.filter(T=>T.x<0),p.filter(T=>T.x>0)];for(const T of v)T.forEach((w,E)=>{const P=Math.min(.23,w.radius)+.012,z=m+(w.topY-m)*.55;x.coil(w.x,z,w.z,P,2.2,.035,.016,ea,.004);const L=T[E+1];if(L&&E>0){const H=Math.sign(w.x),N=Math.min(.23,L.radius)+.012,O=m+(L.topY-m)*.55,k=[];for(let V=0;V<=10;V++){const j=V/10,Z=Nt.lerp(w.x+H*P,L.x+H*N,j),ut=Nt.lerp(w.z,L.z,j),tt=Nt.lerp(z,O,j)-Math.sin(j*Math.PI)*.16;k.push([Z,tt,ut])}x.tube(k,.014,bf,20,5)}});const M=[[-1,12.5,15900810],[-1,14.6,9226432],[1,12.4,15253626],[1,14.6,16038064]];for(const[T,w,E]of M){const P=T*1.42,z=Math.max(.16,m-.2);x.ball(.1,E,P,z,w,1,1.25,1,12),x.cyl(.103,.103,.04,16446178,P,z,w,12),x.cyl(.03,.04,.04,6969930,P,z+.13,w,8),x.tube([[P,z+.14,w],[P-T*.06,m-.02,w],[P-T*.16,m+.015,w+.02]],.012,ea,8,4)}const _=v[1][v[1].length-1],y=_.x,b=_.z,S=_.topY-.03;x.cyl(.04,.055,.7,9071180,y,S+.35,b,8),x.cyl(.06,.06,.04,4864560,y,S+.04,b,8);const A=hy(x,y,S+.71,b,1.3);u.add(x.build("drift")),n(u,A,1.6,4.5,6.5)}s.pier.traverse(x=>{if(!x.isMesh)return;const p=x.material;p.onBeforeCompile=m=>{za(m,"drift"),m.fragmentShader=m.fragmentShader.replace("diffuseColor.rgb = c;",`
        float tide = 1. - smoothstep(.06, .2, vPaintW.y + (pNoise(vPaintW * 9.) - .5) * .08);
        c = mix(c, c * vec3(.5, .52, .46), tide * .85);
        c = mix(c, vec3(.16, .2, .1), (1. - smoothstep(-.02, .08, vPaintW.y)) * .35);
        diffuseColor.rgb = c;`)},p.customProgramCacheKey=()=>"pier-tide-v9",p.needsUpdate=!0});let d=0;function f(x){d=x==="dusk"?1:0;const p=x==="noon";c.uniforms.uA.value=d?1:p?.04:.14;for(const m of h)m.material.opacity=d?.4:0;for(const m of e)m.glass.material.color.set(d?16763e3:p?15255712:16765072),m.h.material.opacity=d?.85:p?.08:.32,m.h.scale.setScalar(m.size*(d?1.5:1)),m.pl&&(m.pl.intensity=d?m.lightI:0)}function g(x){d&&e.forEach((p,m)=>{p.h.material.opacity=.85+Math.sin(x*5+m)*.04})}return f("morning"),{group:t,table:o,porch:a,pierG:u,setTime:f,update:g}}const da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const RM=new Na(-1,1,1,-1,0,1);class CM extends Ee{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const PM=new CM;class xh{constructor(t){this._mesh=new Bt(PM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,RM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class IM extends ho{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jo.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new xh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wf extends ho{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class LM extends ho{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class NM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new IM(da),this.copyPass.material.blending=Ui,this.clock=new bm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wf!==void 0&&(r instanceof wf?n=!0:r instanceof LM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class DM extends ho{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Tt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const UM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class eo extends ho{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(o,r,{type:vi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ti(o,r,{type:vi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new ti(o,r,{type:vi});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=UM;this.highPassUniforms=jo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new yt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jo.clone(da.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,blending:Qe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new xh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new yt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=eo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=eo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}eo.BlurDirectionX=new yt(1,0);eo.BlurDirectionY=new yt(0,1);const na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class zM extends ho{constructor(){super(),this.uniforms=jo.clone(na.uniforms),this.material=new Q0({name:na.name,uniforms:this.uniforms,vertexShader:na.vertexShader,fragmentShader:na.fragmentShader}),this._fsQuad=new xh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===De&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Af?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===If?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function FM(s,t,e){const n=s.getDrawingBufferSize(new yt),i=new ti(n.x,n.y,{type:vi,samples:4}),o=new NM(s,i);o.setPixelRatio(s.getPixelRatio()),o.setSize(innerWidth,innerHeight),o.addPass(new DM(t,e));const r=new eo(new yt(innerWidth/2,innerHeight/2),.24,.55,.86);return o.addPass(r),o.addPass(new zM),{composer:o,bloom:r,render(){o.render()},resize(a,l){o.setPixelRatio(s.getPixelRatio()),o.setSize(a,l)},setTime(a){r.strength=a==="dusk"?.3:.22,r.threshold=a==="dusk"?.82:.88}}}const Gn=s=>new Tt(s);function no(s,t,e,{closeU:n=!1,flip:i=!1}={}){const o=[],r=[],a=[],l={p:new I,c:new Tt};for(let u=0;u<=t;u++)for(let d=0;d<=s;d++)e(d/s,u/t,l),o.push(l.p.x,l.p.y,l.p.z),r.push(l.c.r,l.c.g,l.c.b);const c=s+1;for(let u=0;u<t;u++)for(let d=0;d<s;d++){const f=u*c+d,g=f+1,x=f+c,p=x+1;i?a.push(f,x,g,g,x,p):a.push(f,g,x,g,p,x)}const h=new Ee;if(h.setAttribute("position",new ne(o,3)),h.setAttribute("color",new ne(r,3)),h.setIndex(a),h.computeVertexNormals(),n){const u=h.attributes.normal;for(let d=0;d<=t;d++){const f=d*c,g=f+s,x=new I(u.getX(f)+u.getX(g),u.getY(f)+u.getY(g),u.getZ(f)+u.getZ(g)).normalize();u.setXYZ(f,x.x,x.y,x.z),u.setXYZ(g,x.x,x.y,x.z)}}return h}function hr(s){const t=s.map(e=>{const n=e.index?e.toNonIndexed():e;for(const i of Object.keys(n.attributes))["position","normal","color"].includes(i)||n.deleteAttribute(i);return n});return Sa(t)}function Bd(s,t,e){const n=s.index?s.toNonIndexed():s.clone();e&&n.applyMatrix4(e);const i=Gn(t),o=n.attributes.position.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r.set([i.r,i.g,i.b],a*3);return n.setAttribute("color",new Be(r,3)),n}function ur(s){s.computeBoundingBox();const t=s.boundingBox;return s.translate(-(t.min.x+t.max.x)/2,-t.min.y,-(t.min.z+t.max.z)/2),s.computeBoundingBox(),s.computeBoundingSphere(),s}function Ea({body:s=15983304,band:t=13208162,lip:e=15900832,detail:n=1}={}){const i=Gn(s),o=Gn(t),r=Gn(e),a=Math.round(28*n),l=Math.round(48*n),c=f=>{const g=.03+.5*Math.pow(Math.min(1,f/.62),1.15),x=f>.62?Math.pow(1-(f-.62)/.38,.75):1;return g*x+.015},h=no(a,l,(f,g,x)=>{const p=f*Math.PI*2,m=g*6.5-f,v=m-Math.floor(m),M=Math.sin(v*Math.PI),_=1-Nt.smoothstep(g,.55,.7),y=Math.sin(p*12)*.04*(1-_*.5),b=Math.pow(Math.max(0,Math.sin(p*8)),4)*Math.exp(-Math.pow((g-.6)/.04,2))*.16,S=c(g)*(1+_*(M*.22-.08)+y+b);x.p.set(Math.cos(p)*S,1.8*(1-g),Math.sin(p)*S);const A=(1-Nt.smoothstep(Math.min(v,1-v),0,.12))*_,T=Nt.smoothstep(.5+.5*Math.sin(g*40+p*2),.55,.9),w=Nt.smoothstep(Math.sin(p*7+g*23)*Math.sin(g*31-p*3),.3,.7);x.c.copy(i).lerp(o,Math.min(1,T*.55+w*.5+A*.6))},{closeU:!0}),u=no(Math.round(20*n),8,(f,g,x)=>{const p=f*Math.PI*2,m=1.8*(1-.74),v=.2,M=.36,_=1.25-g*1.2,y=Math.cos(p)*v*_,b=m+Math.sin(p)*M*_,S=c(1-b/1.8),A=Math.sqrt(Math.max(.002,S*S-y*y))+.03-g*.08;x.p.set(y,b,A),x.c.copy(r).lerp(Gn(10109008),Nt.smoothstep(g,.2,1)*.85)},{closeU:!0,flip:!0}),d=hr([h,u]);return d.rotateZ(Math.PI/2+.12),d.rotateX(-.9),ur(d)}function Oo({base:s=16180428,band:t=15245448,detail:e=1}={}){const n=Gn(s),i=Gn(t),o=11,r=Math.round(o*4*e),a=Math.round(10*e),l=1.15,c=no(r,a,(d,f,g)=>{const x=(d-.5)*2*l,p=Math.cos(d*o*Math.PI*2),m=1-.18*Math.pow(Math.abs(d-.5)*2,2)+p*.025,v=.04+f*m,_=Math.sin(Math.min(1,f)*Math.PI*.92)*.32*(1-Math.pow(Math.abs(d-.5)*2,3)*.7)+p*.05*f+.02;g.p.set(Math.sin(x)*v,Math.max(0,_)*(1-Nt.smoothstep(f,.94,1)*.8),Math.cos(x)*v);const y=.5+.5*Math.sin(f*16);g.c.copy(n).lerp(i,(.25+.45*Nt.smoothstep(y,.4,.9))*(.5+.5*f)),g.c.multiplyScalar(.86+.14*(p*.5+.5))},{flip:!0}),h=new Le(.16,.2,.06,3),u=[-1,1].map(d=>Bd(h,s,new re().compose(new I(d*.16,.04,-.02),new Ce().setFromEuler(new cn(0,d*.5,0)),new I(1.3,1,.8))));return ur(hr([c,...u]))}function ko({base:s=14705738,bump:t=16762010,detail:e=1}={}){const n=Gn(s),i=Gn(t),o=n.clone().multiplyScalar(.7),r=Math.round(80*e),a=Math.round(12*e),l=f=>.36+.64*Math.pow(Math.abs(Math.cos(f*2.5)),1.6),c=(f,g)=>f+.18*g*g,u=[no(r,a,(f,g,x)=>{const p=f*Math.PI*2,m=l(p),v=g*m,M=c(p,v),y=.02+.36*Math.pow(1-g*.8,.7)*Math.sqrt(Math.max(0,1-g*g))+.03*Math.sin(g*Math.PI);x.p.set(Math.cos(M)*v,y,Math.sin(M)*v);const b=Math.pow(Math.abs(Math.cos(p*2.5)),8);x.c.copy(o).lerp(n,.55+.45*(1-g*.6)).lerp(i,b*.25*(1-g))},{closeU:!0})],d=new sr(1,0);for(let f=0;f<5;f++){const g=f/5*Math.PI*2;for(let x=0;x<6;x++){const p=.18+x*.13;for(const m of x<4?[-.16,0,.16]:[0]){const v=g+m*(1-p*.6),M=l(v),_=p*M,y=c(v,_),S=.02+.36*Math.pow(1-p*.8,.7)*Math.sqrt(Math.max(0,1-p*p))+.03*Math.sin(p*Math.PI),A=.045*(1-p*.55);u.push(Bd(d,t,new re().compose(new I(Math.cos(y)*_,S,Math.sin(y)*_),new Ce,new I(A,A*.7,A))))}}}return ur(hr(u))}function Hd({base:s=15721680,mark:t=12098170}={}){const e=Gn(s),n=Gn(t);return ur(hr([no(60,12,(i,o,r)=>{const a=i*Math.PI*2,l=o*(1+.03*Math.cos(a*5));r.p.set(Math.cos(a)*l,.01+.12*Math.sqrt(Math.max(0,1-o*o)),Math.sin(a)*l);const c=Math.pow(Math.abs(Math.cos(a*2.5)),6)*Nt.smoothstep(o,.08,.2)*(1-Nt.smoothstep(o,.5,.62));r.c.copy(e).lerp(n,c*.8+Nt.smoothstep(o,.85,1)*.3)},{closeU:!0})]))}function Fl({base:s=16051430,band:t=13154520,detail:e=1}={}){const n=Gn(s),i=Gn(t);return ur(hr([no(Math.round(32*e),Math.round(10*e),(o,r,a)=>{const l=o*Math.PI*2,c=Math.sin(r*Math.PI/2);a.p.set(Math.cos(l)*c,.01+.32*Math.cos(r*Math.PI/2)*(1+.15*Math.sin(l)),Math.sin(l)*c*.78);const h=.5+.5*Math.sin(r*22);a.c.copy(n).lerp(i,h*.45*r+.1)},{closeU:!0})]))}let Ol=977;const Ke=()=>(Ol=Ol*16807%2147483647)/2147483647;function Vd(s=.7){const t=new Re({vertexColors:!0,roughness:s,side:Me});return cr(t,"soft"),t.roughness=s,t}function OM(s){const t=new ie,e=new ie;t.add(e);const n=new Tt(15764058).offsetHSL(s,0,0),i=n.clone().offsetHSL(-.01,.05,-.1),o=new Tt(16507072),r=new ui;r.ball(.05,n,0,.032,0,1.35,.62,1,16),r.ball(.044,o,0,.022,.004,1.25,.45,.95,12);for(const[c,h,u]of[[-.025,-.01,.008],[.022,-.014,.007],[0,.008,.006],[-.04,.01,.005],[.042,.008,.005]])r.ball(u,i,c,.06-Math.abs(c)*.3,h,1,.5,1,6);for(const c of[-1,1])r.cyl(.004,.005,.026,n,c*.018,.064,.032,6,.2,0,-c*.15),r.ball(.011,16775920,c*.02,.08,.035,1,1,1,10),r.ball(.0065,1971216,c*.021,.081,.044,1,1.1,.7,8),r.ball(.0022,16777215,c*.021+.002,.084,.049,1,1,1,4),r.ball(.007,16751242,c*.036,.036,.04,1,.6,.5,6);r.box(.012,.003,.003,6957594,0,.03,.05),e.add(r.build("soft"));const a=[-1,1].map(c=>{const h=new ui;h.cyl(.006,.007,.03,n,0,0,.012,6,Math.PI/2),h.ball(.016,n,c*.004,.004,.034,1,.85,1.25,10),h.ball(.007,i,c*.004,.011,.054,.8,.7,1.5,6),h.ball(.006,i,c*.004,-.002,.052,.8,.7,1.4,6);const u=h.build("soft");return u.position.set(c*.045,.03,.03),u.rotation.y=c*.35,e.add(u),u}),l=[];for(const c of[-1,1])for(let h=0;h<4;h++){const u=new ui;u.tube([[0,0,0],[c*.022,.012,0],[c*.04,-.004,0],[c*.046,-.026,0]],.0042,h%2?n:i,6,4);const d=u.build("soft",{cast:!1});d.position.set(c*.05,.026,.022-h*.016),d.rotation.y=c*(.5-h*.33),e.add(d),l.push({m:d,s:c,i:h,base:d.rotation.y})}return t.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)}),{root:t,body:e,claws:a,legs:l}}function kM(){const s=new ui;for(let e=0;e<14;e++){const n=e/14*Math.PI*2,i=.07+e*7%3*.006;s.ball(.02+e%4*.004,14070924,Math.cos(n)*i,0,Math.sin(n)*i,1.2,.35,1.1,6)}return s.add(new Ks(.06,18).rotateX(-Math.PI/2),10123864,0,.004,0),s.build("soft",{cast:!1})}function BM(s,t){Ol=977;const{terrain:e}=s,n=s.beach.shore,i=new ie;i.name="beachLife",s.group.add(i);const o=(E,P,z=0)=>{if(Math.abs(E)<1.9+z&&P>s.pierRect.z0-.6)return!1;for(const L of s.colliders){const H=L.type==="circle"?L.r:Math.hypot(L.hx,L.hz);if(Math.hypot(E-L.x,P-L.z)<H+.1+z)return!1}return!0},r=(E,P,z=0)=>s.isSand(E,P)&&e.normalY(E,P,.12)>.88&&o(E,P,z)&&-n.at(E,P)>.25,a={conch:{geo:Ea({detail:.6}),list:[],size:[.045,.065]},conch2:{geo:Ea({body:16312536,band:14191242,lip:16751272,detail:.6}),list:[],size:[.04,.055]},scallop:{geo:Oo({detail:.75}),list:[],size:[.04,.06]},scallop2:{geo:Oo({base:15916266,band:13146824,detail:.75}),list:[],size:[.035,.055]},scallop3:{geo:Oo({base:16773336,band:15773824,detail:.75}),list:[],size:[.035,.05]},star:{geo:ko({detail:.7}),list:[],size:[.06,.085]},star2:{geo:ko({base:13131834,bump:15773832,detail:.7}),list:[],size:[.055,.075]},star3:{geo:ko({base:15899226,bump:16769200,detail:.7}),list:[],size:[.055,.08]},dollar:{geo:Hd(),list:[],size:[.03,.042]},clam:{geo:Fl({detail:.7}),list:[],size:[.022,.034]},clam2:{geo:Fl({base:16313568,band:14723216,detail:.7}),list:[],size:[.022,.032]}},l=E=>E[Math.floor(Ke()*E.length)],c=[],h=(E,P,z,L)=>{if(!r(P,z)||c.some(N=>Math.hypot(N[0]-P,N[1]-z)<.11))return!1;const H=a[E];return H.list.push([P,e.at(P,z),z,H.size[0]+Ke()*(H.size[1]-H.size[0]),Ke()*6.28]),c.push([P,z]),!0},u=[];for(let E=0;E<4e3&&u.length<26;E++){const P=(Ke()*2-1)*11,z=4+Ke()*7,L=-n.at(P,z);L<.4||L>2.4||!r(P,z,.1)||u.some(H=>Math.hypot(H[0]-P,H[1]-z)<1.1)||u.push([P,z])}for(const[E,P]of u){const z=4+Math.floor(Ke()*5);for(let L=0;L<z;L++){const H=Ke()*6.28,N=.08+Ke()*.45;h(l(["conch","conch2","scallop","scallop","scallop2","scallop3","clam","clam2","dollar"]),E+Math.cos(H)*N,P+Math.sin(H)*N)}Ke()<.6&&h(l(["star","star2","star3"]),E+(Ke()-.5)*.6,P+(Ke()-.5)*.6)}for(let E=0;E<3e3;E++){const P=(Ke()*2-1)*11,z=4+Ke()*7,L=-n.at(P,z);L>.3&&L<1.1&&Ke()<.08&&h(l(["dollar","clam","clam2","scallop"]),P,z)}const d={x:-2.3,z:8.3};[["conch",-.28,.12,.07],["scallop",.22,.22,.065],["star",-.12,.32,.09],["scallop2",.34,-.02,.055],["dollar",.08,.36,.045],["clam",-.36,.3,.035],["conch2",.42,.3,.055],["scallop3",-.42,-.05,.055],["clam2",.2,.42,.03]].forEach(([E,P,z,L],H)=>{const N=d.x+P,O=d.z+z;for(const k of Object.values(a))k.list=k.list.filter(V=>Math.hypot(V[0]-N,V[2]-O)>.1);a[E].list.push([N,e.at(N,O),O,L,E.startsWith("conch")?.5+H*.4:Ke()*6.28])});for(const E of Object.values(a))E.list=E.list.filter(P=>Math.hypot(P[0]-d.x,P[2]-d.z)>.16);const g=Vd(),x=new re,p=new Ce,m=new I(0,1,0),v=new I,M=new I,_=[];for(const[E,P]of Object.entries(a)){const z=new Cn(P.geo,g,Math.max(1,P.list.length));z.count=P.list.length,P.list.forEach(([L,H,N,O,k],V)=>{x.compose(v.set(L,H-O*.04,N),p.setFromAxisAngle(m,k),M.setScalar(O)),z.setMatrixAt(V,x)}),z.castShadow=E.startsWith("conch")||E.startsWith("star"),z.receiveShadow=!0,z.computeBoundingSphere(),z.name="shell_"+E,i.add(z),_.push(z)}const b=[[-2.3,8.3],[-2.75,8.05],[3.4,9],[7.6,7.9],[-7.2,7.6],[-5.6,8.1]].map(([E,P],z)=>{let L=E,H=P;for(let V=0;V<200&&!r(L,H,.15);V++)L=E+(Ke()-.5)*1.2,H=P+(Ke()-.5)*1.2;const N=OM((z%3-1)*.012),O=1.25+z%3*.12;N.root.scale.setScalar(O),i.add(N.root);const k=kM();return k.position.set(L+.3,e.at(L+.3,H-.22)-.004,H-.22),k.scale.setScalar(1),i.add(k),{...N,i:z,k:O,home:new I(L,0,H),pos:new I(L,0,H),hole:k,yaw:Ke()*6.28,state:"idle",t:Ke()*2,target:new I(L,0,H),phase:0,hide:0,kick:0,shy:z%2===1}}),S=(E,P)=>r(E,P,.05)&&-n.at(E,P)>.3;function A(E,P,z,L,H){const N=P-E.pos.x,O=z-E.pos.z,k=Math.hypot(N,O);if(k<.02)return!0;const V=Math.min(k,L*H),j=E.pos.x+N/k*V,Z=E.pos.z+O/k*V;if(!S(j,Z))return!0;E.pos.x=j,E.pos.z=Z;let ut=Math.atan2(N,O)+Math.PI/2,tt=Math.atan2(Math.sin(ut-E.yaw),Math.cos(ut-E.yaw));return Math.abs(tt)>Math.PI/2&&(tt=Math.atan2(Math.sin(tt+Math.PI),Math.cos(tt+Math.PI))),E.yaw+=tt*Math.min(1,H*10),E.phase+=V*90,!1}function T(E,P,z){for(const L of b){const H=z?Math.hypot(z.x-L.pos.x,z.z-L.pos.z):99,N=L.pos.clone();if(L.t-=E,!L.frozen)if(L.state==="hide")(z?Math.hypot(z.x-L.hole.position.x,z.z-L.hole.position.z):99)>2.8&&L.t<=0&&(L.state="emerge",L.t=.8);else if(L.state==="emerge")H<2.2?(L.state="hide",L.t=1.5):L.t<=0&&(L.state="idle",L.t=.6);else if(H<2.2&&L.state!=="flee"&&L.state!=="burrow"){const V=Math.hypot(L.hole.position.x-L.pos.x,L.hole.position.z-L.pos.z);L.state=L.shy&&V<1.6?"burrow":"flee",L.t=1.2}else if(L.state==="burrow")(A(L,L.hole.position.x,L.hole.position.z,1.5,E)||L.t<-1)&&(Math.hypot(L.hole.position.x-L.pos.x,L.hole.position.z-L.pos.z)<.06?(L.state="hide",L.t=1.8,t?.puff(L.pos.x,L.pos.z,0,0,3,.4)):(L.state="flee",L.t=1));else if(L.state==="flee"){const V=L.pos.x-z.x,j=L.pos.z-z.z,Z=Math.hypot(V,j)||1;let ut=!1;for(const tt of[0,.6,-.6,1.2,-1.2]){const wt=Math.cos(tt),Ut=Math.sin(tt),Q=(V*wt-j*Ut)/Z,ot=(V*Ut+j*wt)/Z;if(S(L.pos.x+Q*.15,L.pos.z+ot*.15)){A(L,L.pos.x+Q,L.pos.z+ot,1.5,E),ut=!0;break}}L.kick-=E,L.kick<=0&&(L.kick=.12,t?.puff(L.pos.x,L.pos.z,-V/Z,-j/Z,1,.35)),ut?L.t<=0&&H>2.8&&(L.state="idle",L.t=1.5):(L.state="burrow",L.t=.5)}else if(L.state==="idle"){if(L.t<=0){const V=Ke()*6.28,j=.2+Ke()*.6;L.target.set(L.home.x+Math.cos(V)*j,0,L.home.z+Math.sin(V)*j),L.state="walk",L.t=4}}else L.state==="walk"&&(A(L,L.target.x,L.target.z,.28,E)||L.t<=0)&&(L.state="idle",L.t=.8+Ke()*2.5);const O=N.distanceToSquared(L.pos)>1e-9||L.frozen;L.hide+=((L.state==="hide"?1:0)-L.hide)*Math.min(1,E*(L.state==="hide"?9:3));const k=e.at(L.pos.x,L.pos.z);L.root.position.set(L.pos.x,k-L.hide*.13*L.k,L.pos.z),L.root.rotation.y=L.yaw,L.root.visible=L.hide<.97,L.hole.visible=L.hide>.02||L.state==="burrow"||L.state==="emerge",L.body.position.y=O?Math.abs(Math.sin(L.phase))*.004:Math.sin(P*2+L.i)*.001;for(const V of L.legs){const j=L.phase+V.i*1.6+(V.s>0?0:Math.PI);V.m.rotation.z=O?V.s*Math.max(0,Math.sin(j))*.35:0,V.m.rotation.y=V.base+(O?Math.cos(j)*.25:0)}L.claws.forEach((V,j)=>{const Z=L.state==="flee"?.5:Math.max(0,Math.sin(P*1.3+L.i*2+j))*.35;V.rotation.x=-Z})}}function w(){for(const E of b)E.pos.copy(E.home),E.state="idle",E.t=.5,E.hide=0,E.frozen=!1}return T(0,0,null),{group:i,crabs:b,meshes:_,clusters:u,showcase:d,update:T,reset:w,count:c.length,sandy:r}}const oi=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n},Tf={conch:'<path d="M20 6c10 2 16 12 13 22-2 6-8 8-13 6-6-2-9-8-8-14 1-6 4-11 8-14z" fill="currentColor" opacity=".85"/><path d="M20 8c-2 8 4 12 10 12M16 16c2 6 8 8 14 7M14 24c3 5 9 6 14 4" stroke="#fff8ee" stroke-width="1.6" fill="none"/>',scallop:'<path d="M20 34L6 16c4-9 24-9 28 0z" fill="currentColor" opacity=".85"/><path d="M20 33L11 13M20 33V10M20 33l9-20M20 33l-5-22M20 33l5-22" stroke="#fff8ee" stroke-width="1.4"/>',star:'<path d="M20 5l4.5 10 10.5 1.2-7.8 7.2 2.2 10.6L20 28.6 10.6 34l2.2-10.6L5 16.2 15.5 15z" fill="currentColor" opacity=".9" stroke-linejoin="round"/>',glass:'<circle cx="20" cy="20" r="11" fill="currentColor" opacity=".8"/><circle cx="16" cy="16" r="3.5" fill="#fff" opacity=".8"/>',stone:'<ellipse cx="20" cy="22" rx="14" ry="8" fill="currentColor" opacity=".9"/><ellipse cx="16" cy="19" rx="6" ry="2" fill="#fff" opacity=".6"/>',heart:'<path d="M20 33C8 25 5 18 8 13c3-5 9-4 12 1 3-5 9-6 12-1 3 5 0 12-12 20z" fill="currentColor" opacity=".9"/>',dollar:'<circle cx="20" cy="20" r="13" fill="currentColor" opacity=".85"/><path d="M20 20l0-9M20 20l8-3M20 20l5 8M20 20l-5 8M20 20l-8-3" stroke="#a08060" stroke-width="2" stroke-linecap="round"/>',clam:'<path d="M5 22c0-10 30-10 30 0s-30 10-30 0z" fill="currentColor" opacity=".9"/><path d="M9 22c4-5 18-5 22 0" stroke="#fff" stroke-width="1.5" fill="none"/>',bottle:'<path d="M17 5h6v8c5 3 6 6 6 10v11a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V23c0-4 1-7 6-10z" fill="currentColor" opacity=".55"/><rect x="16" y="21" width="8" height="11" rx="2" fill="#f3e2c0"/><rect x="17" y="3" width="6" height="4" fill="#a8784a"/>'},ia=(s,t)=>`<svg viewBox="0 0 40 40" style="color:${t}">${Tf[s]||Tf.stone}</svg>`,HM=`<svg class="pc-sketch" viewBox="0 0 320 70" fill="none" stroke-linecap="round">
  <circle cx="250" cy="22" r="11" fill="#f6c98a" opacity=".8"/>
  <path d="M10 46c20-8 30 8 50 0s30 8 50 0 30 8 50 0 30 8 50 0 30 8 50 0 30 8 50 0" stroke="#7fb8c4" stroke-width="2"/>
  <path d="M30 58c20-6 30 6 50 0s30 6 50 0 30 6 50 0 30 6 50 0" stroke="#a8d0d6" stroke-width="1.6"/>
  <path d="M60 20q5-5 10 0q5-5 10 0M92 12q4-4 8 0q4-4 8 0" stroke="#8a7a6a" stroke-width="1.6"/>
  <path d="M120 40q12-14 24 0q8-9 16 0q5-5 10 0" stroke="#c8a070" stroke-width="1.4" stroke-dasharray="3 4"/>
</svg>`;class VM{constructor(t,e){this.hud=t,this.onClose=e,this.pill=oi("button","collect panel"),this.pill.onclick=()=>{this.pill.blur(),this.openJournal?.()},t.root.append(this.pill),this.layer=oi("div","modal hidden"),this.layer.addEventListener("click",n=>{n.target===this.layer&&this.close()}),document.body.append(this.layer),this.banner=oi("div","banner hidden"),t.root.append(this.banner)}get open(){return!this.layer.classList.contains("hidden")}setCount(t,e){this.pill.innerHTML=`${ia("scallop","#e08a4f")}<span>收集 ${t}/${e}</span>`}show(t){this.layer.replaceChildren(t),this.layer.classList.remove("hidden"),this.hud.setPrompt(null)}close(){this.open&&(this.layer.classList.add("hidden"),this.layer.replaceChildren(),this.onClose?.())}closeBtn(){const t=oi("button","modal-x","×");return t.setAttribute("aria-label","关闭"),t.onclick=()=>this.close(),t}postcard(t,e,n){const i=oi("div","postcard",`
      <div class="pc-head"><span class="pc-tag">漂流瓶 · ${e+1}/${n}</span><span class="pc-stamp">${ia("bottle","#6aa8b8")}</span></div>
      <h2>${t.title}</h2>
      ${HM}
      <div class="pc-body">${t.text.map(o=>`<p>${o}</p>`).join("")}</div>
      <div class="pc-sign">—— ${t.from}</div>
      <div class="pc-hint">按 E 或 Esc 收起</div>`);i.append(this.closeBtn()),this.show(i)}journal(t,e,n,i){const o=oi("div","journal panel"),r=t.filter(c=>c.found).length;o.innerHTML=`<h2>海岛手账</h2><p class="j-sub">已收集 ${r}/${t.length} 件宝物 · 漂流瓶 ${e.filter(c=>c.found).length}/${e.length}</p>`;const a=oi("div","j-grid");for(const c of t){const h=oi(c.found&&c.special?"button":"div","j-cell"+(c.found?"":" locked")+(n===c?" on":""));h.innerHTML=`${ia(c.icon,c.found?c.color:"#b8b0a4")}<b>${c.found?c.name:"？？？"}</b><small>${c.found?c.desc:c.hint}</small>`,c.found&&c.special&&(h.onclick=()=>{i(n===c?null:c),this.journal(t,e,n===c?null:c,i)}),a.append(h)}o.append(a);const l=oi("div","j-bottles");e.forEach((c,h)=>{const u=oi(c.found?"button":"div","j-bottle"+(c.found?"":" locked"),`${ia("bottle",c.found?"#6aa8b8":"#b8b0a4")}<span>${c.found?c.title:"未找到的漂流瓶"}</span>`);c.found&&(u.onclick=()=>this.postcard(c,h,e.length)),l.append(u)}),o.append(l),t.some(c=>c.found&&c.special)&&o.append(oi("p","j-sub","点选特制水漂石即可换上使用")),o.append(this.closeBtn()),this.show(o)}cheer(t){this.banner.textContent=t,this.banner.classList.remove("hidden"),this.banner.animate([{opacity:0,transform:"translate(-50%, 10px) scale(.9)"},{opacity:1,transform:"translate(-50%, 0) scale(1)"}],{duration:300,easing:"ease-out"}),clearTimeout(this._bt),this._bt=setTimeout(()=>this.banner.classList.add("hidden"),2e3)}}const GM=[{id:"conch",name:"粉纹大海螺",icon:"conch",color:"#f0a0a8",at:[-4.6,8.3],hint:"篝火旁的沙滩",desc:"贴在耳边能听见海风",conch:!0},{id:"star",name:"珊瑚海星",icon:"star",color:"#e8705a",at:[4.2,9.3],hint:"栈桥东侧的浅滩",desc:"暖暖的珊瑚红"},{id:"scallop",name:"珍珠扇贝",icon:"scallop",color:"#d8b8e0",at:[-8.6,6.4],hint:"西边椰树下的海湾",desc:"泛着淡淡的珠光"},{id:"glass",name:"海蓝玻璃珠",icon:"glass",color:"#5ab0d0",at:[8.4,7.6],hint:"沙滩椅东边的岸边",desc:"被海浪磨圆的蓝"},{id:"jade",name:"玉白扁鹅卵石",icon:"stone",color:"#c8d8b0",at:[.45,12.4],hint:"栈桥中段",desc:"特制水漂石 · 更稳",special:{tint:16774880,trail:16765562}},{id:"heart",name:"幸运心形石",icon:"heart",color:"#e88a8a",at:[-4.6,1.2],hint:"石阶西侧的草坡",desc:"特制水漂石 · 好运",special:{tint:16763072,trail:16756896}},{id:"iris",name:"虹彩海玻璃",icon:"glass",color:"#9ad8c0",at:[2.2,-9.6],hint:"灯塔旁的高台",desc:"特制水漂石 · 虹光拖尾",special:{tint:13168895,trail:10545407,rainbow:!0}},{id:"dollar",name:"花纹沙钱",icon:"dollar",color:"#e8d8b8",at:[-10,3],hint:"西岸的小沙湾",desc:"藏着一朵五瓣花"},{id:"clam",name:"月白珍珠蛤",icon:"clam",color:"#e8dcf0",at:[10,2],hint:"木屋后的东岸",desc:"像一小片月光"},{id:"conch2",name:"琥珀小螺",icon:"conch",color:"#e0a060",at:[2.6,3.6],hint:"通往木屋的小路",desc:"琥珀色的螺旋",conch:!0},{id:"star2",name:"橘色海星",icon:"star",color:"#f0a060",at:[-1.6,-3.2],hint:"上灯塔的石阶边",desc:"晒过太阳的颜色"},{id:"scallop2",name:"蜜桃扇贝",icon:"scallop",color:"#f4b088",at:[.8,4.6],hint:"草坡下的沙地",desc:"蜜桃色的细纹"}],WM=[{id:"b1",at:[-3.6,8.8],title:"写给海风的信",from:"一个路过的夏天",text:["如果你捡到这封信，就在沙滩上坐一会儿吧。","海风会把烦恼吹得很轻，浪花一遍遍把脚印抹平。","今天什么都不用着急，听一听潮水就好。"]},{id:"b2",at:[7,8.6],title:"夏日午后",from:"灯塔看守人",text:["午后的阳光落在海面上，碎成一片一片的金子。","我常常在这里打水漂，看石子一跳一跳跑向远方。","愿你也有这样一个慢悠悠的下午。"]},{id:"b3",at:[-9.6,5.2],title:"石子的旅行",from:"海边的孩子",text:["每一颗扁扁的石子，都想去海的那一边看看。","就算只跳了一下，也已经在水面上画过圆圈啦。","下次来的时候，记得和螃蟹打个招呼哦。"]}];function XM(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,250,230,.5)"),e.addColorStop(1,"rgba(255,250,230,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.fillStyle="rgba(255,255,255,.9)",t.beginPath(),t.moveTo(32,2),t.lineTo(35,29),t.lineTo(62,32),t.lineTo(35,35),t.lineTo(32,62),t.lineTo(29,35),t.lineTo(2,32),t.lineTo(29,29),t.fill();const n=new bi(s);return n.colorSpace=Fe,n}function qM(s){const t=new je(1,28,14),e=t.attributes.position,n=[],i=new Tt;for(let o=0;o<e.count;o++){let r=e.getX(o),a=e.getY(o),l=e.getZ(o);if(s==="heart"){const c=Math.atan2(l,r),h=Math.hypot(r,l),u=16*Math.pow(Math.sin(c),3)/17,d=-(13*Math.cos(c)-5*Math.cos(2*c)-2*Math.cos(3*c)-Math.cos(4*c))/17;r=u*h,l=d*h,i.set(15241354).lerp(new Tt(16765120),Math.max(0,a)*.5)}else s==="iris"?i.setHSL(.45+.25*Math.sin(r*3+l*2),.55,.72):i.set(15920348).lerp(new Tt(13162688),.5+.5*Math.sin(r*5+l*3));e.setXYZ(o,r,a*.32+.32,l*(s==="heart"?1:.85)),n.push(i.r,i.g,i.b)}return t.setAttribute("color",new ne(n,3)),t.computeVertexNormals(),t}function YM(s,t){const e=s.id;let n,i=.1;if(e==="conch")n=Ea({body:16509148,band:15239834,lip:16748448}),i=.09;else if(e==="conch2")n=Ea({body:16178352,band:12614202,lip:15773824}),i=.075;else if(e==="star")n=ko({base:15229002}),i=.12;else if(e==="star2")n=ko({base:15899216,bump:16769712}),i=.11;else if(e==="scallop")n=Oo({base:16050420,band:13148376}),i=.1;else if(e==="scallop2")n=Oo({base:16771280,band:15769712}),i=.1;else if(e==="dollar")n=Hd(),i=.08;else if(e==="clam")n=Fl({base:16446704,band:13680872}),i=.07;else if(e==="glass"){const r=new Bt(new je(.045,20,14),new Nn({color:5945568,roughness:.15,clearcoat:1,emissive:1724528,emissiveIntensity:.4}));return r.position.y=.04,r.castShadow=!0,r}else n=qM(e),i=.075;const o=new Bt(n,t);return o.scale.setScalar(i),o.castShadow=o.receiveShadow=!0,o}function jM(){const s=new ie,t=new ie;s.add(t);const e=[[0,0],[.05,0],[.058,.01],[.06,.15],[.05,.19],[.024,.23],[.022,.29],[.027,.3],[.024,.31]].map(([a,l])=>new yt(a,l)),n=new Bt(new Ia(e,20),new Nn({color:10148048,roughness:.08,transparent:!0,opacity:.42,clearcoat:1,depthWrite:!1,side:Me}));n.renderOrder=2;const i=new Bt(new Le(.026,.026,.13,12),new Re({color:15983296,roughness:.9}));i.position.y=.09;const o=new Bt(new hi(.027,.004,6,14).rotateX(Math.PI/2),new Re({color:12603466,roughness:.8}));o.position.y=.09;const r=new Bt(new Le(.022,.019,.04,12),new Re({color:11569240,roughness:1}));return r.position.y=.32,t.add(i,o,r,n),t.rotation.z=Math.PI/2-.12,t.position.set(.15,.055,0),s.traverse(a=>{a.isMesh&&(a.castShadow=a!==n)}),s}function KM(){const s=new ie,t=new ui;t.cyl(.42,.36,.5,13125690,0,.05,0,20),t.cyl(.43,.43,.16,16183524,0,.38,0,20),t.cyl(.3,.42,.3,13125690,0,.61,0,20),t.cyl(.2,.3,.2,16183524,0,.86,0,20),t.cyl(.05,.06,.7,9069636,0,1.3,0,8),t.ball(.1,15777888,0,1.7,0,1,1,1,12),t.add(new hi(.62,.1,10,32).rotateX(Math.PI/2),16183524,0,.04,0);for(let i=0;i<4;i++){const o=i*Math.PI/2;t.add(new hi(.62,.105,10,6,Math.PI/4).rotateX(Math.PI/2),13125690,0,.04,0,0,o,0)}t.coil(0,.95,0,.08,3,.03,.015,14205080);const e=new fs;e.moveTo(0,0),e.lineTo(.4,-.1),e.lineTo(0,-.22);const n=new Bt(new or(e),new Re({color:15773760,side:Me,roughness:.9}));return n.position.set(.05,1.6,0),s.add(t.build("soft"),n),s.userData.flag=n,s}class $M{constructor(t){this.game=t;const{island:e,hud:n,scene:i}=t;this.island=e,this.group=new ie,this.group.name="exploration",e.group.add(this.group);const o=Vd(.55),r=XM(),a=(_,y,b=16773832)=>{const S=new li(new yi({map:r,color:b,transparent:!0,depthWrite:!1,blending:Qe,toneMapped:!1}));return S.position.y=y,S.renderOrder=8,_.add(S),S};let l={};try{l=JSON.parse(localStorage.getItem("island.explore")||"{}")}catch{}const c=new Set(l.found||[]);this.persist=!new URLSearchParams(location.search).has("qa"),this.persist||c.clear(),this.items=GM.map((_,y)=>{const b=this.snap(_.at[0],_.at[1]),S=new ie;S.position.copy(b),S.rotation.y=y*1.7;const A=YM(_,o);S.add(A);const T=a(S,.16,_.special?16769184:16774360);return this.group.add(S),{..._,pos:b,g:S,m:A,gl:T,found:c.has(_.id),i:y}}),this.bottles=WM.map((_,y)=>{const b=this.snap(_.at[0],_.at[1],!0),S=new ie;S.position.copy(b),S.rotation.y=.8+y*2.1;const A=jM();S.add(A);const T=a(S,.14,14218495);return this.group.add(S),{..._,pos:b,g:S,m:A,gl:T,found:c.has(_.id),i:y}});for(const _ of this.items)_.g.visible=!_.found;this.buoy=KM(),this.buoy.position.set(-4.2,0,22.5),i.add(this.buoy),this.buoyGlow=wa(16765056,1.2,.25),this.buoyGlow.position.y=1.7,this.buoy.add(this.buoyGlow),this.buoyRing=0,t.skip.buoy=this.buoy.position,t.skip.onBuoy=()=>this.hitBuoy(),t.skip.onFinish=(_,y)=>{(_>=4||y&&_>0)&&t.boy.face.flash("celebrate",2.4)};const h=e.gallery;this.bellPos=h.at(1.2,2);const u=new ie;u.position.copy(h.at(1.62,2.4)),u.rotation.y=h.doorYaw+2.4;const d=new ui;d.cyl(.025,.03,1.45,5914154,0,.72,0,8),d.box(.04,.04,.36,5914154,0,1.42,-.15),u.add(d.build("wood"));const f=new ie;f.position.set(0,1.4,-.24),u.add(f);const g=[[0,0],[.04,-.01],[.06,-.06],[.07,-.14],[.1,-.19],[.1,-.2]].map(([_,y])=>new yt(_,y)),x=new Re({color:13146696,roughness:.45,metalness:.4,side:Me}),p=new Bt(new Ia(g,18),x);p.position.y=-.04,p.castShadow=!0;const m=new Bt(new je(.02,8,6),x);m.position.y=-.24;const v=new Bt(new Le(.008,.008,.06,6),x);v.position.y=-.02,f.add(p,m,v),this.group.add(u),this.bellSwing=f,this.bellT=9,this.ui=new VM(n,()=>{}),this.ui.openJournal=()=>this.ui.journal(this.items,this.bottles,this.special,_=>this.equip(_)),this.special=null;const M=this.items.find(_=>_.id===l.special&&_.found);M&&this.equip(M,!0),this.refresh(),this.lookT=0}snap(t,e,n=!1){const i=this.island,o=(c,h)=>i.nav.at(c,h)&&!i.solid(c,h)&&(i.onPier(c,h)||!i.layerAt(c,h));let r=null;for(let c=0;c<4&&!r;c+=.1)for(let h=0;h<24;h++){const u=h/24*Math.PI*2,d=t+Math.cos(u)*c,f=e+Math.sin(u)*c;if(o(d,f)){r=[d,f];break}if(c===0)break}r||(r=[t,e]);let[a,l]=r;if(n){const c=new yt(a,l).normalize();for(let h=0;h<.6;h+=.05){const u=a+c.x*.05,d=l+c.y*.05;if(i.terrain.at(u,d)<.06||i.solid(u,d))break;a=u,l=d}}return new I(a,i.getTerrainHeight(a,l),l)}save(){this.persist&&localStorage.setItem("island.explore",JSON.stringify({found:[...this.items,...this.bottles].filter(t=>t.found).map(t=>t.id),special:this.special?.id}))}refresh(){this.ui.setCount(this.items.filter(t=>t.found).length,this.items.length)}equip(t,e){this.special=t,this.game.skip.setSpecial(t?t.special:null),e||this.save()}get modal(){return this.ui.open}context(t){const e=this.game.boy.position,n=this.island;if(t==="lighthouse")return Math.hypot(e.x-this.bellPos.x,e.z-this.bellPos.z)<.9?{key:"E",text:"敲响灯塔钟",fn:()=>this.ringBell()}:null;if(t!=="island")return null;let i=null,o=1.05;for(const a of this.items){if(a.found||Math.abs(a.pos.y-e.y)>.8)continue;const l=Math.hypot(a.pos.x-e.x,a.pos.z-e.z);l<o&&(o=l,i={key:"E",text:"拾取 · "+a.name,fn:()=>this.pick(a),d:l})}for(const a of this.bottles){const l=Math.hypot(a.pos.x-e.x,a.pos.z-e.z);l<Math.max(o,1.3)&&(!i||l<o)&&Math.abs(a.pos.y-e.y)<.8&&(o=l,i={key:"E",text:a.found?"再读漂流瓶":"打开漂流瓶",fn:()=>this.read(a),d:l})}if(i)return i;const r=n.campfire;return Math.hypot(e.x-r.x,e.z-r.z)<1.75&&n.fire.boost<.5?{key:"E",text:"添柴烤火",fn:()=>this.stoke()}:n.onPier(e.x,e.z)&&e.z>n.pierRect.z0+1.5&&e.z<n.pierRect.z0+3.2&&this.items.some(a=>a.conch&&a.found)?{key:"E",text:"吹响海螺",fn:()=>this.blowConch()}:null}pick(t){const{boy:e,audio:n,hud:i}=this.game;t.found||(t.found=!0,e.act("pickup",.8,t.pos),e.face.flash("happy",2.2),n.pickup(),t.taking=0,t.special?(this.equip(t,!0),i.toast(`拾到 ${t.name} · 打水漂更稳啦`)):i.toast(`拾到 ${t.name}`),this.refresh(),this.save(),this.items.every(o=>o.found)&&(e.face.flash("celebrate",3),this.ui.cheer("海岛宝物全部集齐！")))}read(t){const{boy:e,audio:n}=this.game;t.found=!0,this.save(),e.yaw=Math.atan2(t.pos.x-e.position.x,t.pos.z-e.position.z),e.face.flash("happy",1.6),n.paper(),this.ui.postcard(t,t.i,this.bottles.length)}stoke(){const{boy:t,audio:e,hud:n}=this.game,i=this.island.campfire;this.island.fire.stoke(),e.crackle(),t.act("warm",3.2,i),t.face.flash("cozy",4),n.toast("添了一把柴，火光暖洋洋的")}ringBell(){const{boy:t,audio:e,atmo:n,hud:i}=this.game;this.bellT=0,e.towerBell(),n.callGulls(this.bellPos),t.act("reach",1.2,this.island.gallery.at(1.62,2.4)),t.face.flash("cozy",3),i.toast("钟声传向远方，海鸥飞近了")}blowConch(){const{boy:t,audio:e,atmo:n,hud:i}=this.game;e.conch(),n.callGulls(t.position),t.act("reach",1.8),t.face.flash("happy",2.4),i.toast("海螺声悠悠响起，海鸥盘旋而来")}hitBuoy(){const{audio:t,skip:e,boy:n}=this.game;t.buoy(),this.buoyRing=1;const i=new Tt(1,.82,.4);for(let o=0;o<4;o++)e.fx.ring(this.buoy.position,1.6+o*.7,o*.14,1.8,1,i);this.ui.cheer("+完美掠过浮标!"),n.face.flash("celebrate",2.6)}update(t,e){const{boy:n,skip:i,furniture:o,space:r}=this.game;for(const c of[...this.items,...this.bottles]){const h=e*1.6+c.i*1.3+(c.title?.7:0),u=Math.pow(Math.max(0,Math.sin(h)),6),d=c.title&&c.found?.35:1;if(c.gl.material.opacity=(.25+.75*u)*d,c.gl.scale.setScalar(.1+.16*u),c.gl.material.rotation=e*.8+c.i,c.taking!=null){c.taking+=t;const f=Nt.clamp((c.taking-.25)/.45,0,1);c.g.position.y=c.pos.y+f*.35,c.g.scale.setScalar(Math.max(.001,1-f)),f>=1&&(c.g.visible=!1,c.taking=null,c.g.scale.setScalar(1),c.g.position.y=c.pos.y)}}this.buoyRing=Math.max(0,this.buoyRing-t*.8);const a=this.buoy;a.position.y=Math.sin(e*1.3)*.05-.05,a.rotation.set(Math.sin(e*1.1)*.07+Math.sin(e*14)*.15*this.buoyRing,e*.05,Math.cos(e*.9)*.07),a.userData.flag.rotation.y=Math.sin(e*3)*.3,this.buoyGlow.material.opacity=.2+this.buoyRing*.6+(this.game.ocean.time==="dusk"?.4:0),this.bellT+=t,this.bellSwing.rotation.z=Math.sin(this.bellT*7)*.3*Math.exp(-this.bellT*1.2);let l="idle";i.state==="charge"||i.state==="throw"?l="focus":i.state==="fly"?l=i.count>=4?"celebrate":"focus":o.active?l=o.active.it.kind==="bed"?"idle":"cozy":n.airborne||n.jog>.5?l="happy":r==="lighthouse"&&n.idleT>1.5&&(l="cozy"),n.face.set(l),n.face.update(t),this.lookT-=t,this.lookT<=0&&(this.lookT=.3,n.lookTarget=r==="island"?this.interest(e):null)}interest(t){const e=this.game.boy.position;let n=null,i=3.2;for(const o of this.game.life.crabs){if(o.hide>.5)continue;const r=Math.hypot(o.pos.x-e.x,o.pos.z-e.z);r<i&&(i=r,n=o.root.position)}for(const o of[...this.items,...this.bottles]){if(o.found)continue;const r=Math.hypot(o.pos.x-e.x,o.pos.z-e.z);r<i&&(i=r,n=o.pos)}if(n)return n;if(this.game.boy.idleT>2.5&&t%9<4.5){const o=new I(e.x,0,e.z);return o.lengthSq()<1&&o.set(0,0,1),o.normalize(),new I(e.x+o.x*12,e.y+.9,e.z+o.z*12)}return null}reset(){for(const t of this.items)t.found=!1,t.taking=null,t.g.visible=!0,t.g.scale.setScalar(1),t.g.position.y=t.pos.y;for(const t of this.bottles)t.found=!1;this.equip(null,!0),this.ui.close(),this.ui.banner.classList.add("hidden"),this.refresh()}}const io=document.createElement("div");io.className="loading";io.textContent="正在登上小岛……";document.body.append(io);async function ZM(){const s=document.getElementById("app"),t=new p_({antialias:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=Bl,t.toneMapping=Hl,t.outputColorSpace=Fe,s.append(t.domElement);const e=new u0,n=new Rn(50,innerWidth/innerHeight,.05,900),i=new Hy(n,t.domElement),o=new sM,[r,a]=await Promise.all([py(e),ph.create(e)]),l=my(e,t),c=by(e,r.props.wooden_cabin),h=EM(r),u=fM(r),d=mM(r),f=gM(r),g=AM(r),x=FM(t,e,n),p={renderer:t,scene:e,camera:n,orbit:i,island:r,ocean:l,cabin:c,foliage:h,atmo:u,prints:d,dust:f,decor:g,post:x,boy:a,audio:o,space:"island",time:0,paused:!1},m=new oM({times:lh,onTime:N=>p.setTime(N),onMute:N=>o.setMuted(N),onAction:()=>p.action(),onSkipToggle:()=>p.skip.forced=!p.skip.forced,onThrowStart:()=>{o.init(),p.throwStart()},onThrowEnd:()=>p.skip.release()});p.hud=m,p.setTime=N=>{l.setTime(N),u.setTime(N),d.setTime(N),f.setTime(N),m.setTime(N),c.setTime(N),g.setTime(N),x.setTime(N),p.skip&&p.skip.fx.tint.set(N==="dusk"?16767152:16777215)},m.setTime(l.time);const v=p.furniture=new iM({boy:a,island:r,cabin:c,hud:m}),M=p.skip=new Zy({scene:e,boy:a,island:r,hud:m,audio:o}),_=p.life=BM(r,f),y=p.explore=new $M(p),b=new I;a.onStep=N=>{const O=r.layerAt(a.position.x,a.position.z);if(o.step(p.space!=="island"||r.onPier(a.position.x,a.position.z)||!!O),p.space!=="island"||a.gaitAmt<.3||O)return;const k=Fd(a.jog),V=a.stride*k*.5*a.gaitAmt+.02,j=N==="L"?.08:-.08,Z=Math.sin(a.yaw),ut=Math.cos(a.yaw);if(b.set(a.position.x+Z*V+ut*j,0,a.position.z+ut*V-Z*j),d.add(b.x,b.z,a.yaw,N),a.jog>.45){const tt=-a.stride*k*.5-.04;f.puff(a.position.x+Z*tt-ut*j,a.position.z+ut*tt+Z*j,-Z,-ut,4,a.jog)}},a.onLand=()=>{const N=a.position,O=r.layerAt(N.x,N.z);o.step(p.space!=="island"||r.onPier(N.x,N.z)||!!O),p.space==="island"&&!O&&f.burst(N.x,N.z)};const S=r.gallery;p.world=()=>p.space==="cabin"?c:p.space==="lighthouse"?S:r,p.setSpace=(N,O=!1)=>{const k=p.space;p.space=N,p.camTween=null,O||(p.doorWalk=null,p.busy=!1,c.setDoor(0)),r.nav.climber=!1;const V=N==="cabin",j=N==="lighthouse";i.clamp=V?tt=>c.clampCamera(tt):j?null:tt=>{const wt=r.getTerrainHeight(tt.x,tt.z);tt.y=Math.max(tt.y,Math.max(wt,0)+.3)},i.occlude=V?null:j?tt=>S.occludes(tt):(tt,wt)=>r.occludes(tt,wt);const Z={yaw:i.yaw,dist:i.dist,pitch:i.pitch};let ut;if(V)a.place(c.entry.x,c.entry.y,c.entry.z,c.yaw+Math.PI),ut={yaw:c.yaw+Math.PI-.35,dist:2.2,pitch:.42};else if(j)a.place(S.top.x,S.top.y,S.top.z,S.doorYaw+.35),ut={yaw:S.doorYaw+.35+1.25,dist:3,pitch:.3};else if(k==="lighthouse"){const tt=S.entry;a.place(tt.x,tt.y,tt.z,S.doorYaw),ut={yaw:a.yaw-Math.PI*.5,dist:4.2,pitch:.32}}else{const tt=r.cabinDoor;a.place(tt.x,tt.y,tt.z,c.yaw),ut={yaw:a.yaw+.35,dist:3.6,pitch:.3}}O?(ut.yaw=Z.yaw+Math.atan2(Math.sin(ut.yaw-Z.yaw),Math.cos(ut.yaw-Z.yaw)),p.camTween={from:Z,to:ut,t:0}):(Object.assign(i,ut),i.follow(a.position.clone().add(new I(0,.7,0)),0,!0))};const A=N=>{if(p.busy)return;const O=N==="lighthouse"||p.space==="lighthouse";if(p.busy=!0,O){m.setFade(!0),setTimeout(()=>{p.setSpace(N),m.setFade(!1),p.busy=!1},220);return}const k=a.position.clone(),V=(N==="cabin"?c.entry:r.cabinDoor).clone(),j=N==="cabin"?[r.cabinDoor.clone(),V]:[c.exit.clone(),V];p.doorWalk={path:[k,...j],space:N,t:0}};p.transition=A,p.context=()=>{if(p.busy||y.modal)return null;if(v.active)return v.active.i===v.active.seq.length-1?{key:"E",text:v.active.it.kind==="bed"?"起床":"起身",fn:()=>v.exit()}:null;if(M.busy)return null;const N=a.position;if(p.space==="cabin"&&Math.hypot(N.x-c.exit.x,N.z-c.exit.z)<.6)return{key:"E",text:"走出木屋",fn:()=>A("island")};const O=y.context(p.space);if(O?.d!=null)return O;const k=v.nearest(p.space);return k?{key:"E",text:k.label,fn:()=>v.enter(k)}:p.space==="lighthouse"?Math.hypot(N.x-S.exit.x,N.z-S.exit.z)<.75?{key:"E",text:"下灯塔",fn:()=>A("island")}:O:O||(p.space==="island"&&Math.hypot(N.x-r.cabinDoor.x,N.z-r.cabinDoor.z)<1.1&&Math.abs(N.y-r.cabinDoor.y)<.3?{key:"E",text:"进入木屋",fn:()=>A("cabin")}:p.space==="island"&&Math.hypot(N.x-S.entry.x,N.z-S.entry.z)<1.5?{key:"E",text:"登塔观景",fn:()=>A("lighthouse")}:p.space==="island"&&M.zone()?{key:"F",text:"按住蓄力打水漂",fn:()=>{M.begin()&&setTimeout(()=>M.release(),900)}}:null)},p.action=()=>p.context()?.fn();const T=new Set;addEventListener("keydown",N=>{if(o.init(),y.modal){(N.code==="Escape"||N.code==="KeyE")&&!N.repeat&&y.ui.close();return}if(T.add(N.code),N.code==="Space"&&(N.preventDefault(),N.repeat||p.jump()),N.code==="KeyF"&&!N.repeat&&p.throwStart(),N.code==="KeyE"&&!N.repeat){const O=p.context();O?.key==="E"&&O.fn()}}),addEventListener("keyup",N=>{T.delete(N.code),N.code==="KeyF"&&M.release()}),addEventListener("blur",()=>{T.clear(),M.release()}),p.canThrow=()=>!y.modal&&p.space==="island"&&!v.active&&!p.busy&&!M.busy&&!a.airborne&&!!M.zone(),p.throwStart=()=>{p.canThrow()&&M.begin()},p.canJump=()=>!y.modal&&!v.active&&!p.busy&&!M.busy&&!a.locked,p.jump=()=>{p.canJump()&&a.jump()};const w=p.touch=new dM({onWake:()=>o.init(),onAction:()=>{const N=p.context();N?.key==="E"&&N.fn()},onThrowStart:()=>{p.canThrow()?M.begin():p.space==="island"&&!M.busy&&!v.active&&m.toast("走到海边或栈桥尽头再打水漂吧")},onThrowEnd:()=>M.release(),onThrowAim:(N,O)=>M.nudgeAim(-N*.006,-O*.004),onJump:()=>p.jump()});let E=null;t.domElement.addEventListener("pointerdown",N=>{if(o.init(),!(N.button!==0||N.pointerType!=="mouse"||!p.canThrow())){if(M.forced){M.begin()&&(i.blockDrag=!0);return}E={x:N.clientX,y:N.clientY,t:setTimeout(()=>{E=null,p.canThrow()&&M.begin()&&(i.blockDrag=!0)},220)}}}),addEventListener("pointermove",N=>{E&&Math.hypot(N.clientX-E.x,N.clientY-E.y)>6&&(clearTimeout(E.t),E=null)}),addEventListener("pointerup",()=>{E&&(clearTimeout(E.t),E=null),i.blockDrag&&(i.blockDrag=!1,M.release())});const P=()=>{t.setSize(innerWidth,innerHeight),x.resize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<1?68:50,n.updateProjectionMatrix()};addEventListener("resize",P),P();const z=(...N)=>N.some(O=>T.has(O))?1:0;p.step=N=>{p.time+=N;const O=z("KeyW","ArrowUp")-z("KeyS","ArrowDown")||w.y,k=z("KeyD","ArrowRight")-z("KeyA","ArrowLeft")||w.x,V=new I;if(!M.busy&&!p.busy&&!y.modal&&(O||k)){const Q=i.forward(),ot=new I(-Q.z,0,Q.x);V.addScaledVector(Q,O).addScaledVector(ot,k),V.length()>1&&V.normalize()}M.update(N,M.state==="charge"?-k:0,M.state==="charge"?O:0);const j=!!z("ShiftLeft","ShiftRight")||Math.hypot(w.x,w.y)>=.65;if(p.doorWalk){const Q=p.doorWalk;Q.t=Math.min(1,Q.t+N/1.1);const[ot,St,It]=Q.path,Dt=ot.distanceTo(St),ce=St.distanceTo(It),ge=Dt+ce||1,G=Nt.smoothstep(Q.t,.12,1),dt=G*ge,[mt,ft,R]=dt<Dt?[ot,St,dt/(Dt||1)]:[St,It,(dt-Dt)/(ce||1)],F=mt.clone().lerp(ft,R),B=Math.atan2(ft.x-mt.x,ft.z-mt.z);a.place(F.x,F.y,F.z,B),a.phase=(a.phase+N*2.4)%1,a.setPose(dh(a.phase,.36,.3+.7*Math.sin(Math.PI*G),0)),c.setDoor(Nt.smoothstep(Q.t,0,.3)),Q.t>=1&&(p.doorWalk=null,p.setSpace(Q.space,!0),p.busy=!1)}else c.doorOpen>0&&c.setDoor(Math.max(0,c.doorOpen-N*2.2)),a.update(N,V,p.world(),j);if(p.camTween){const Q=p.camTween;Q.t=Math.min(1,Q.t+N/.8);const ot=Q.t*Q.t*(3-2*Q.t);for(const St of["yaw","dist","pitch"])i[St]=Q.from[St]+(Q.to[St]-Q.from[St])*ot;Q.t>=1&&(p.camTween=null)}v.update(N),r.update(p.time),_.update(N,p.time,p.space==="island"?a.position:null),y.update(N,p.time),u.update(p.time,n),h.flora.update(p.time),g.update(p.time),u.motes.visible=p.space!=="cabin",d.update(p.time),f.update(N);const Z=v.active?v.focus():a.position.clone().add(new I(0,.7,0));if(!v.active&&a.airborne&&(Z.y=a.groundY+.7+(a.position.y-a.groundY)*.45),M.busy&&!i.fixed){const Q=M.state==="fly"||M.state==="done"?M.flyDir:M.dir(),ot=Math.atan2(-Q.x,-Q.z)+(n.aspect<1?.25:.55),St=Math.atan2(Math.sin(ot-i.yaw),Math.cos(ot-i.yaw));if((M.state==="charge"||M.state==="throw")&&(i.yaw+=St*Math.min(1,N*4),i.pitch+=(.38-i.pitch)*Math.min(1,N*3),i.dist+=(4.6-i.dist)*Math.min(1,N*3)),Z.addScaledVector(Q,.8),M.state==="fly"||M.state==="done"){const It=M.state==="fly"?M.stone.position:M.endPos,Dt=M.state==="fly"?Nt.smoothstep(M.t,.25,1.1):1-Nt.smoothstep(M.t,.7,1.8),ce=It.clone().addScaledVector(Q,-1).setY(.2);Z.lerp(ce,Dt*.92),i.yaw+=St*Math.min(1,N*2),i.pitch+=((Dt>.3?.3:.38)-i.pitch)*Math.min(1,N*2),i.dist+=((Dt>.3?5:4.6)-i.dist)*Math.min(1,N*2)}}i.follow(Z,N),l.update(p.time,n,a.position),u.horizon.update(p.time,n);const ut=p.context(),tt=w.active&&ut?.key==="F"?null:ut;m.setPrompt(tt?.key,tt?.text);const wt=M.state==="charge"||p.canThrow();m.setThrow(wt,M.state==="charge"),w.update(ut?.key==="E",wt,ut?.key==="E"?ut.text:"",p.canJump());const Ut=Math.hypot(a.position.x-r.campfire.x,a.position.z-r.campfire.z);o.update(N,p.space==="cabin"?.35:1,p.space==="cabin"?0:Math.max(0,1-Ut/6)*(1+r.fire.boost))},p.render=()=>x.render();const L=new I(0,0,8);p.setSpace("island"),a.place(L.x,r.getTerrainHeight(L.x,L.z),L.z,0),i.yaw=Math.PI,i.follow(a.position.clone().add(new I(0,.7,0)),0,!0),rM(p);let H=performance.now();t.setAnimationLoop(N=>{const O=Math.min(.05,(N-H)/1e3);H=N,!p.paused&&(p.step(O),p.render())}),io.style.opacity=0,setTimeout(()=>io.remove(),700)}ZM().catch(s=>{console.error(s),io.textContent="加载失败："+s.message});
