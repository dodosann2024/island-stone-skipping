(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const bh="180",L0=0,eu=1,N0=2,wh=1,D0=2,ji=3,Ri=0,kn=1,we=2,ts=0,go=1,en=2,nu=3,iu=4,U0=5,Rs=100,z0=101,F0=102,O0=103,k0=104,B0=200,H0=201,G0=202,V0=203,bl=204,wl=205,W0=206,X0=207,q0=208,Y0=209,j0=210,K0=211,$0=212,Z0=213,J0=214,Sl=0,Tl=1,El=2,Mo=3,Al=4,Cl=5,Rl=6,Pl=7,fd=0,Q0=1,tp=2,ps=0,dd=1,pd=2,md=3,Sh=4,gd=5,xd=6,vd=7,su="attached",ep="detached",yd=300,_o=301,bo=302,Il=303,Ll=304,cc=306,ns=1e3,Zi=1001,$a=1002,Ln=1003,Md=1004,ar=1005,In=1006,Ha=1007,Ui=1008,ki=1009,_d=1010,bd=1011,br=1012,Th=1013,Us=1014,ui=1015,Oi=1016,Eh=1017,Ah=1018,wr=1020,wd=35902,Sd=35899,Td=1021,Ed=1022,On=1023,Sr=1026,Tr=1027,lc=1028,Ch=1029,Ad=1030,Rh=1031,Ph=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,Nl=35840,Dl=35841,Ul=35842,zl=35843,Fl=36196,Ol=37492,kl=37496,Bl=37808,Hl=37809,Gl=37810,Vl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,jl=37816,Kl=37817,$l=37818,Zl=37819,Jl=37820,Ql=37821,th=36492,eh=36494,nh=36495,ih=36283,sh=36284,oh=36285,rh=36286,Er=2300,Ar=2301,bc=2302,ou=2400,ru=2401,au=2402,np=2500,ip=0,Cd=1,ah=2,sp=3200,Rd=3201,Pd=0,op=1,Ki="",Be="srgb",Hn="srgb-linear",Za="linear",Ge="srgb",Gs=7680,cu=519,rp=512,ap=513,cp=514,Id=515,lp=516,hp=517,up=518,fp=519,ch=35044,xo=35048,lu="300 es",zi=2e3,Ja=2001;class Uo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hu=1234567;const dr=Math.PI/180,wo=180/Math.PI;function fi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function Ih(s,t){return(s%t+t)%t}function dp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function pp(s,t,e){return s!==t?(e-s)/(t-s):0}function pr(s,t,e){return(1-e)*s+e*t}function mp(s,t,e,n){return pr(s,t,1-Math.exp(-e*n))}function gp(s,t=1){return t-Math.abs(Ih(s,t*2)-t)}function xp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function vp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function yp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Mp(s,t){return s+Math.random()*(t-s)}function _p(s){return s*(.5-Math.random())}function bp(s){s!==void 0&&(hu=s);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(s){return s*dr}function Sp(s){return s*wo}function Tp(s){return(s&s-1)===0&&s!==0}function Ep(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ap(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cp(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),f=r((t-n)/2),d=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ft={DEG2RAD:dr,RAD2DEG:wo,generateUUID:fi,clamp:Ce,euclideanModulo:Ih,mapLinear:dp,inverseLerp:pp,lerp:pr,damp:mp,pingpong:gp,smoothstep:xp,smootherstep:vp,randInt:yp,randFloat:Mp,randFloatSpread:_p,seededRandom:bp,degToRad:wp,radToDeg:Sp,isPowerOfTwo:Tp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Cp,normalize:Ve,denormalize:wi};class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=o[r+0],d=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a;const m=l*f+c*d+h*g+u*x,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const S=Math.sqrt(M),T=Math.atan2(S,m*v);p=Math.sin(p*T)/S,a=Math.sin(a*T)/S}const y=a*v;if(l=l*p+f*y,c=c*p+d*y,h=h*p+g*y,u=u*p+x*y,p===1-a){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],f=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),f=l(n/2),d=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(r-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(o+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(o-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wc=new L,uu=new Ne;class Ee{constructor(t,e,n,i,o,r,a,l,c){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],p=i[3],m=i[6],v=i[1],M=i[4],y=i[7],S=i[2],T=i[5],E=i[8];return o[0]=r*x+a*v+l*S,o[3]=r*p+a*M+l*T,o[6]=r*m+a*y+l*E,o[1]=c*x+h*v+u*S,o[4]=c*p+h*M+u*T,o[7]=c*m+h*y+u*E,o[2]=f*x+d*v+g*S,o[5]=f*p+d*M+g*T,o[8]=f*m+d*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,f=a*l-h*o,d=c*o-r*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*r)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sc=new Ee;function Ld(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rp(){const s=Cr("canvas");return s.style.display="block",s}const fu={};function Rr(s){s in fu||(fu[s]=!0,console.warn(s))}function Pp(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const du=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){const s={enabled:!0,workingColorSpace:Hn,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ge&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ge&&(i.r=vo(i.r),i.g=vo(i.g),i.b=vo(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Za:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,o){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,o)},toWorkingColorSpace:function(i,o){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Hn]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}const De=Ip();function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Vs;class Lp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=Cr("canvas")),Vs.width=t.width,Vs.height=t.height;const i=Vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=es(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Np=0;class Lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Tc(i[r].image)):o.push(Tc(i[r]))}else o=Tc(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Tc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dp=0;const Ec=new L;class mn extends Uo{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,n=Zi,i=Zi,o=In,r=Ui,a=On,l=ki,c=mn.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=fi(),this.name="",this.source=new Lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=yd;mn.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,n=0,i=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(d+1)/2,S=(m+1)/2,T=(h+f)/4,E=(u+x)/4,_=(g+p)/4;return M>y&&M>S?M<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(M),i=T/n,o=E/n):y>S?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=T/i,o=_/i):S<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(S),n=E/o,i=_/o),this.set(n,i,o,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Up extends Uo{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const i={width:t,height:e,depth:n.depth},o=new mn(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Lh(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Up{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nd extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zp extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,vi):vi.fromBufferAttribute(o,r),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Go),Kr.subVectors(this.max,Go),Ws.subVectors(t.a,Go),Xs.subVectors(t.b,Go),qs.subVectors(t.c,Go),ss.subVectors(Xs,Ws),os.subVectors(qs,Xs),vs.subVectors(Ws,qs);let e=[0,-ss.z,ss.y,0,-os.z,os.y,0,-vs.z,vs.y,ss.z,0,-ss.x,os.z,0,-os.x,vs.z,0,-vs.x,-ss.y,ss.x,0,-os.y,os.x,0,-vs.y,vs.x,0];return!Ac(e,Ws,Xs,qs,Kr)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,Ws,Xs,qs,Kr))?!1:($r.crossVectors(ss,os),e=[$r.x,$r.y,$r.z],Ac(e,Ws,Xs,qs,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gi=[new L,new L,new L,new L,new L,new L,new L,new L],vi=new L,jr=new mi,Ws=new L,Xs=new L,qs=new L,ss=new L,os=new L,vs=new L,Go=new L,Kr=new L,$r=new L,ys=new L;function Ac(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ys.fromArray(s,o);const a=i.x*Math.abs(ys.x)+i.y*Math.abs(ys.y)+i.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fp=new mi,Vo=new L,Cc=new L;class Bi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fp.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);const e=Vo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(Cc)),this.expandByPoint(Vo.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Vi=new L,Rc=new L,Zr=new L,rs=new L,Pc=new L,Jr=new L,Ic=new L;class hc{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rc.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Rc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Zr),a=rs.dot(this.direction),l=-rs.dot(Zr),c=rs.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*l-a,f=r*a-l,g=o*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-o,-l),o),d=f*(f+2*l)+c):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Rc).addScaledVector(Zr,f),d}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);const n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,i,o){Pc.subVectors(e,t),Jr.subVectors(n,t),Ic.crossVectors(Pc,Jr);let r=this.direction.dot(Ic),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;rs.subVectors(this.origin,t);const l=a*this.direction.dot(Jr.crossVectors(rs,Jr));if(l<0)return null;const c=a*this.direction.dot(Pc.cross(rs));if(c<0||l+c>r)return null;const h=-a*rs.dot(Ic);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,i,o,r,a,l,c,h,u,f,d,g,x,p){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,f,d,g,x,p)}set(t,e,n,i,o,r,a,l,c,h,u,f,d,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ys.setFromMatrixColumn(t,0).length(),o=1/Ys.setFromMatrixColumn(t,1).length(),r=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,d=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-r*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*h,e[9]=x-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=r*l,d=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,kp)}lookAt(t,e,n){const i=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),as.crossVectors(n,Yn),as.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),as.crossVectors(n,Yn)),as.normalize(),Qr.crossVectors(Yn,as),i[0]=as.x,i[4]=Qr.x,i[8]=Yn.x,i[1]=as.y,i[5]=Qr.y,i[9]=Yn.y,i[2]=as.z,i[6]=Qr.z,i[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],y=n[11],S=n[15],T=i[0],E=i[4],_=i[8],b=i[12],w=i[1],A=i[5],C=i[9],z=i[13],P=i[2],q=i[6],I=i[10],k=i[14],B=i[3],X=i[7],Q=i[11],rt=i[15];return o[0]=r*T+a*w+l*P+c*B,o[4]=r*E+a*A+l*q+c*X,o[8]=r*_+a*C+l*I+c*Q,o[12]=r*b+a*z+l*k+c*rt,o[1]=h*T+u*w+f*P+d*B,o[5]=h*E+u*A+f*q+d*X,o[9]=h*_+u*C+f*I+d*Q,o[13]=h*b+u*z+f*k+d*rt,o[2]=g*T+x*w+p*P+m*B,o[6]=g*E+x*A+p*q+m*X,o[10]=g*_+x*C+p*I+m*Q,o[14]=g*b+x*z+p*k+m*rt,o[3]=v*T+M*w+y*P+S*B,o[7]=v*E+M*A+y*q+S*X,o[11]=v*_+M*C+y*I+S*Q,o[15]=v*b+M*z+y*k+S*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+o*l*u-i*c*u-o*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+o*r*f-i*r*d+i*c*h-o*l*h)+p*(+e*c*u-e*a*d-o*r*u+n*r*d+o*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,M=g*f*c-h*p*c-g*l*d+r*p*d+h*l*m-r*f*m,y=h*x*c-g*u*c+g*a*d-r*x*d-h*a*m+r*u*m,S=g*u*l-h*x*l-g*a*f+r*x*f+h*a*p-r*u*p,T=e*v+n*M+i*y+o*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=v*E,t[1]=(x*f*o-u*p*o-x*i*d+n*p*d+u*i*m-n*f*m)*E,t[2]=(a*p*o-x*l*o+x*i*c-n*p*c-a*i*m+n*l*m)*E,t[3]=(u*l*o-a*f*o-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=M*E,t[5]=(h*p*o-g*f*o+g*i*d-e*p*d-h*i*m+e*f*m)*E,t[6]=(g*l*o-r*p*o-g*i*c+e*p*c+r*i*m-e*l*m)*E,t[7]=(r*f*o-h*l*o+h*i*c-e*f*c-r*i*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*o-h*x*o-g*n*d+e*x*d+h*n*m-e*u*m)*E,t[10]=(r*x*o-g*a*o+g*n*c-e*x*c-r*n*m+e*a*m)*E,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*d-e*a*d)*E,t[12]=S*E,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*p+e*u*p)*E,t[14]=(g*a*i-r*x*i-g*n*l+e*x*l+r*n*p-e*a*p)*E,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,f=o*c,d=o*h,g=o*u,x=r*h,p=r*u,m=a*u,v=l*c,M=l*h,y=l*u,S=n.x,T=n.y,E=n.z;return i[0]=(1-(x+m))*S,i[1]=(d+y)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+m))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(g+M)*E,i[9]=(p-v)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Ys.set(i[0],i[1],i[2]).length();const r=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],yi.copy(this);const c=1/o,h=1/r,u=1/a;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=zi,l=!1){const c=this.elements,h=2*o/(e-t),u=2*o/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,x;if(l)g=o/(r-o),x=r*o/(r-o);else if(a===zi)g=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Ja)g=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=zi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,x;if(l)g=1/(r-o),x=r/(r-o);else if(a===zi)g=-2/(r-o),x=-(r+o)/(r-o);else if(a===Ja)g=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ys=new L,yi=new de,Op=new L(0,0,0),kp=new L(1,1,1),as=new L,Qr=new L,Yn=new L,mu=new de,gu=new Ne;class dn{constructor(t=0,e=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Dd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bp=0;const xu=new L,js=new Ne,Wi=new de,ta=new L,Wo=new L,Hp=new L,Gp=new Ne,vu=new L(1,0,0),yu=new L(0,1,0),Mu=new L(0,0,1),_u={type:"added"},Vp={type:"removed"},Ks={type:"childadded",child:null},Lc={type:"childremoved",child:null};class Ke extends Uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new L,e=new dn,n=new Ne,i=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new Ee}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Wo,ta,this.up):Wi.lookAt(ta,Wo,this.up),this.quaternion.setFromRotationMatrix(Wi),i&&(Wi.extractRotation(i.matrixWorld),js.setFromRotationMatrix(Wi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ke.DEFAULT_UP=new L(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new L,Xi=new L,Nc=new L,qi=new L,$s=new L,Zs=new L,bu=new L,Dc=new L,Uc=new L,zc=new L,Fc=new Oe,Oc=new Oe,kc=new Oe;class hi{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mi.subVectors(t,e),i.cross(Mi);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Mi.subVectors(i,e),Xi.subVectors(n,e),Nc.subVectors(t,e);const r=Mi.dot(Mi),a=Mi.dot(Xi),l=Mi.dot(Nc),c=Xi.dot(Xi),h=Xi.dot(Nc),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(r*h-a*l)*f;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,qi.x),l.addScaledVector(r,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Fc.setScalar(0),Oc.setScalar(0),kc.setScalar(0),Fc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),kc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Fc,o.x),r.addScaledVector(Oc,o.y),r.addScaledVector(kc,o.z),r}static isFrontFacing(t,e,n,i){return Mi.subVectors(n,e),Xi.subVectors(t,e),Mi.cross(Xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return hi.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;$s.subVectors(i,n),Zs.subVectors(o,n),Dc.subVectors(t,n);const l=$s.dot(Dc),c=Zs.dot(Dc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,i);const h=$s.dot(Uc),u=Zs.dot(Uc);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector($s,r);zc.subVectors(t,o);const d=$s.dot(zc),g=Zs.dot(zc);if(g>=0&&d<=g)return e.copy(o);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Zs,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return bu.subVectors(o,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(bu,a);const m=1/(p+x+f);return r=x*m,a=f*m,e.copy(n).addScaledVector($s,r).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Bc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Et{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=De.workingColorSpace){if(t=Ih(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Bc(r,o,t+1/3),this.g=Bc(r,o,t),this.b=Bc(r,o,t-1/3)}return De.colorSpaceToWorking(this,i),this}setStyle(t,e=Be){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return De.workingToColorSpace(An.copy(this),t),Math.round(Ce(An.r*255,0,255))*65536+Math.round(Ce(An.g*255,0,255))*256+Math.round(Ce(An.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(An.copy(this),e);const n=An.r,i=An.g,o=An.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Be){De.workingToColorSpace(An.copy(this),t);const e=An.r,n=An.g,i=An.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(ea);const n=pr(cs.h,ea.h,e),i=pr(cs.s,ea.s,e),o=pr(cs.l,ea.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Et;Et.NAMES=Ud;let Wp=0;class Ei extends Uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=go,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=wl,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==go&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ze extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const hn=new L,na=new Rt;let Xp=0;class Fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array),o=Ve(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ch&&(t.usage=this.usage),t}}class zd extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fd extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qp=0;const ri=new de,Hc=new Ke,Js=new L,jn=new mi,Xo=new mi,yn=new L;class Re extends Uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?Fd:zd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ee().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];jn.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,Xo.min),jn.expandByPoint(yn),yn.addVectors(jn.max,Xo.max),jn.expandByPoint(yn)):(jn.expandByPoint(Xo.min),jn.expandByPoint(Xo.max))}jn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(t,c),yn.add(Js)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new L,l[_]=new L;const c=new L,h=new L,u=new L,f=new Rt,d=new Rt,g=new Rt,x=new L,p=new L;function m(_,b,w){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(o,_),d.fromBufferAttribute(o,b),g.fromBufferAttribute(o,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[_].add(x),a[b].add(x),a[w].add(x),l[_].add(p),l[b].add(p),l[w].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let _=0,b=v.length;_<b;++_){const w=v[_],A=w.start,C=w.count;for(let z=A,P=A+C;z<P;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new L,y=new L,S=new L,T=new L;function E(_){S.fromBufferAttribute(i,_),T.copy(S);const b=a[_];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(T,b);const A=y.dot(l[_])<0?-1:1;r.setXYZW(_,M.x,M.y,M.z,A)}for(let _=0,b=v.length;_<b;++_){const w=v[_],A=w.start,C=w.count;for(let z=A,P=A+C;z<P;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,o=new L,r=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wu=new de,Ms=new hc,ia=new Bi,Su=new L,sa=new L,oa=new L,ra=new L,Gc=new L,aa=new L,Tu=new L,ca=new L;class Ot extends Ke{constructor(t=new Re,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){aa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Gc.fromBufferAttribute(u,t),r?aa.addScaledVector(Gc,h):aa.addScaledVector(Gc.sub(e),h))}e.add(aa)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(o),Ms.copy(t.ray).recast(t.near),!(ia.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ia,Su)===null||Ms.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(wu.copy(o).invert(),Ms.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=r[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,S=M;y<S;y+=3){const T=a.getX(y),E=a.getX(y+1),_=a.getX(y+2);i=la(this,m,t,n,c,h,u,T,E,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);i=la(this,r,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=r[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,S=M;y<S;y+=3){const T=y,E=y+1,_=y+2;i=la(this,m,t,n,c,h,u,T,E,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=p,M=p+1,y=p+2;i=la(this,r,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Yp(s,t,e,n,i,o,r,a){let l;if(t.side===kn?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===Ri,a),l===null)return null;ca.copy(a),ca.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:s}}function la(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,sa),s.getVertexPosition(l,oa),s.getVertexPosition(c,ra);const h=Yp(s,t,e,n,sa,oa,ra,Tu);if(h){const u=new L;hi.getBarycoord(Tu,sa,oa,ra,u),i&&(h.uv=hi.getInterpolatedAttribute(i,a,l,c,u,new Rt)),o&&(h.uv1=hi.getInterpolatedAttribute(o,a,l,c,u,new Rt)),r&&(h.normal=hi.getInterpolatedAttribute(r,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};hi.getNormal(sa,oa,ra,f.normal),h.face=f,h.barycoord=u}return h}class Bn extends Re{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(x,p,m,v,M,y,S,T,E,_,b){const w=y/E,A=S/_,C=y/2,z=S/2,P=T/2,q=E+1,I=_+1;let k=0,B=0;const X=new L;for(let Q=0;Q<I;Q++){const rt=Q*A-z;for(let xt=0;xt<q;xt++){const at=xt*w-C;X[x]=at*v,X[p]=rt*M,X[m]=P,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(xt/E),u.push(1-Q/_),k+=1}}for(let Q=0;Q<_;Q++)for(let rt=0;rt<E;rt++){const xt=f+rt+q*Q,at=f+rt+q*(Q+1),St=f+(rt+1)+q*(Q+1),Nt=f+(rt+1)+q*Q;l.push(xt,at,Nt),l.push(at,St,Nt),B+=6}a.addGroup(d,B,b),d+=B,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function So(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Un(s){const t={};for(let e=0;e<s.length;e++){const n=So(s[e]);for(const i in n)t[i]=n[i]}return t}function jp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Od(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}const Pr={clone:So,merge:Un};var Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=So(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kd extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new L,Eu=new Rt,Au=new Rt;class zn extends kd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Au),e.subVectors(Au,Eu)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(dr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qs=-90,to=1;class Zp extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zn(Qs,to,t,e);i.layers=this.layers,this.add(i);const o=new zn(Qs,to,t,e);o.layers=this.layers,this.add(o);const r=new zn(Qs,to,t,e);r.layers=this.layers,this.add(r);const a=new zn(Qs,to,t,e);a.layers=this.layers,this.add(a);const l=new zn(Qs,to,t,e);l.layers=this.layers,this.add(l);const c=new zn(Qs,to,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bd extends mn{constructor(t=[],e=_o,n,i,o,r,a,l,c,h){super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jp extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bn(5,5,5),o=new Le({name:"CubemapFromEquirect",uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:ts});o.uniforms.tEquirect.value=e;const r=new Ot(i,o),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=In),new Zp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class ue extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class Vc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Nh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new Nh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tm extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dn=new L;class Ir{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array),o=Ve(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ir(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pi extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let eo;const qo=new L,no=new L,io=new L,so=new Rt,Yo=new Rt,Gd=new de,ha=new L,jo=new L,ua=new L,Cu=new Rt,Wc=new Rt,Ru=new Rt;class pi extends Ke{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hd(e,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Ir(n,3,0,!1)),eo.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=eo,this.material=t,this.center=new Rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Gd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;fa(ha.set(-.5,-.5,0),io,r,no,i,o),fa(jo.set(.5,-.5,0),io,r,no,i,o),fa(ua.set(.5,.5,0),io,r,no,i,o),Cu.set(0,0),Wc.set(1,0),Ru.set(1,1);let a=t.ray.intersectTriangle(ha,jo,ua,!1,qo);if(a===null&&(fa(jo.set(-.5,.5,0),io,r,no,i,o),Wc.set(0,1),a=t.ray.intersectTriangle(ha,ua,jo,!1,qo),a===null))return;const l=t.ray.origin.distanceTo(qo);l<t.near||l>t.far||e.push({distance:l,point:qo.clone(),uv:hi.getInterpolation(qo,ha,jo,ua,Cu,Wc,Ru,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fa(s,t,e,n,i,o){so.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Yo.x=o*so.x-i*so.y,Yo.y=i*so.x+o*so.y):Yo.copy(so),s.copy(t),s.x+=Yo.x,s.y+=Yo.y,s.applyMatrix4(Gd)}const Pu=new L,Iu=new Oe,Lu=new Oe,em=new L,Nu=new de,da=new L,Xc=new Bi,Du=new de,qc=new hc;class nm extends Ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=su,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xc.copy(this.boundingSphere),Xc.applyMatrix4(i),t.ray.intersectsSphere(Xc)!==!1&&(Du.copy(i).invert(),qc.copy(t.ray).applyMatrix4(Du),!(this.boundingBox!==null&&qc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Oe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Iu.fromBufferAttribute(i.attributes.skinIndex,t),Lu.fromBufferAttribute(i.attributes.skinWeight,t),Pu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){const r=Lu.getComponent(o);if(r!==0){const a=Iu.getComponent(o);Nu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(em.copy(Pu).applyMatrix4(Nu),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Vd extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zo extends mn{constructor(t=null,e=1,n=1,i,o,r,a,l,c=Ln,h=Ln,u,f){super(null,r,a,l,c,h,i,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Uu=new de,im=new de;class Dh{constructor(t=[],e=[]){this.uuid=fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new de;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=t.length;o<r;o++){const a=t[o]?t[o].matrixWorld:im;Uu.multiplyMatrices(a,e[o]),Uu.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Dh(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new zo(e,t,t,On,ui);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const o=t.bones[n];let r=e[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new Vd),this.bones.push(r),this.boneInverses.push(new de().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,o=e.length;i<o;i++){const r=e[i];t.bones.push(r.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Lr extends Fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const oo=new de,zu=new de,pa=[],Fu=new mi,sm=new de,Ko=new Ot,$o=new Bi;class Pn extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),Fu.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(Fu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),$o.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union($o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(n),t.ray.intersectsSphere($o)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,oo),zu.multiplyMatrices(n,oo),Ko.matrixWorld=zu,Ko.raycast(t,pa);for(let r=0,a=pa.length;r<a;r++){const l=pa[r];l.instanceId=o,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zo(new Float32Array(i*this.count),i,this.count,lc,ui));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yc=new L,om=new L,rm=new Ee;class Es{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Yc.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Yc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rm.getNormalMatrix(t),i=this.coplanarPoint(Yc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new Bi,am=new Rt(.5,.5),ma=new L;class Uh{constructor(t=new Es,e=new Es,n=new Es,i=new Es,o=new Es,r=new Es){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi,n=!1){const i=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],u=o[5],f=o[6],d=o[7],g=o[8],x=o[9],p=o[10],m=o[11],v=o[12],M=o[13],y=o[14],S=o[15];if(i[0].setComponents(c-r,d-h,m-g,S-v).normalize(),i[1].setComponents(c+r,d+h,m+g,S+v).normalize(),i[2].setComponents(c+a,d+u,m+x,S+M).normalize(),i[3].setComponents(c-a,d-u,m-x,S-M).normalize(),n)i[4].setComponents(l,f,p,y).normalize(),i[5].setComponents(c-l,d-f,m-p,S-y).normalize();else if(i[4].setComponents(c-l,d-f,m-p,S-y).normalize(),e===zi)i[5].setComponents(c+l,d+f,m+p,S+y).normalize();else if(e===Ja)i[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);const e=am.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ma.x=i.normal.x>0?t.max.x:t.min.x,ma.y=i.normal.y>0?t.max.y:t.min.y,ma.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wd extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qa=new L,tc=new L,Ou=new de,Zo=new hc,ga=new Bi,jc=new L,ku=new L;class zh extends Ke{constructor(t=new Re,e=new Wd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Qa.fromBufferAttribute(e,i-1),tc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Qa.distanceTo(tc);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ga.radius+=o,t.ray.intersectsSphere(ga)===!1)return;Ou.copy(i).invert(),Zo.copy(t.ray).applyMatrix4(Ou);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=c){const m=h.getX(x),v=h.getX(x+1),M=xa(this,t,Zo,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(d),m=xa(this,t,Zo,l,x,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=c){const m=xa(this,t,Zo,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=xa(this,t,Zo,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function xa(s,t,e,n,i,o,r){const a=s.geometry.attributes.position;if(Qa.fromBufferAttribute(a,i),tc.fromBufferAttribute(a,o),e.distanceSqToSegment(Qa,tc,jc,ku)>n)return;jc.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(jc);if(!(c<t.near||c>t.far))return{distance:c,point:ku.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Bu=new L,Hu=new L;class cm extends zh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Bu.fromBufferAttribute(e,i),Hu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bu.distanceTo(Hu);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lm extends zh{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Fh extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gu=new de,lh=new hc,va=new Bi,ya=new L;class Nr extends Ke{constructor(t=new Re,e=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=o,t.ray.intersectsSphere(va)===!1)return;Gu.copy(i).invert(),lh.copy(t.ray).applyMatrix4(Gu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,x=d;g<x;g++){const p=c.getX(g);ya.fromBufferAttribute(u,p),Vu(ya,p,l,i,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,x=d;g<x;g++)ya.fromBufferAttribute(u,g),Vu(ya,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Vu(s,t,e,n,i,o,r){const a=lh.distanceSqToPoint(s);if(a<e){const l=new L;lh.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Ii extends mn{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xd extends mn{constructor(t,e,n=Us,i,o,r,a=Ln,l=Ln,c,h=Sr,u=1){if(h!==Sr&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qd extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class To extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new L,h=new Rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class He extends Re{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],f=[],d=[];let g=0;const x=[],p=n/2;let m=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function v(){const y=new L,S=new L;let T=0;const E=(e-t)/n;for(let _=0;_<=o;_++){const b=[],w=_/o,A=w*(e-t)+t;for(let C=0;C<=i;C++){const z=C/i,P=z*l+a,q=Math.sin(P),I=Math.cos(P);S.x=A*q,S.y=-w*n+p,S.z=A*I,u.push(S.x,S.y,S.z),y.set(q,E,I).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-w),b.push(g++)}x.push(b)}for(let _=0;_<i;_++)for(let b=0;b<o;b++){const w=x[b][_],A=x[b+1][_],C=x[b+1][_+1],z=x[b][_+1];(t>0||b!==0)&&(h.push(w,A,z),T+=3),(e>0||b!==o-1)&&(h.push(A,C,z),T+=3)}c.addGroup(m,T,0),m+=T}function M(y){const S=g,T=new Rt,E=new L;let _=0;const b=y===!0?t:e,w=y===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),g++;const A=g;for(let C=0;C<=i;C++){const P=C/i*l+a,q=Math.cos(P),I=Math.sin(P);E.x=b*I,E.y=p*w,E.z=b*q,u.push(E.x,E.y,E.z),f.push(0,w,0),T.x=q*.5+.5,T.y=I*.5*w+.5,d.push(T.x,T.y),g++}for(let C=0;C<i;C++){const z=S+C,P=A+C;y===!0?h.push(P,P+1,z):h.push(P+1,P,z),_+=3}c.addGroup(m,_,y===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dr extends He{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Dr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oh extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(o.slice(),3)),this.setAttribute("uv",new se(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new L,y=new L,S=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],y),d(e[T+2],S),l(M,y,S,v)}function l(v,M,y,S){const T=S+1,E=[];for(let _=0;_<=T;_++){E[_]=[];const b=v.clone().lerp(y,_/T),w=M.clone().lerp(y,_/T),A=T-_;for(let C=0;C<=A;C++)C===0&&_===T?E[_][C]=b:E[_][C]=b.clone().lerp(w,C/A)}for(let _=0;_<T;_++)for(let b=0;b<2*(T-_)-1;b++){const w=Math.floor(b/2);b%2===0?(f(E[_][w+1]),f(E[_+1][w]),f(E[_][w])):(f(E[_][w+1]),f(E[_+1][w+1]),f(E[_+1][w]))}}function c(v){const M=new L;for(let y=0;y<o.length;y+=3)M.x=o[y+0],M.y=o[y+1],M.z=o[y+2],M.normalize().multiplyScalar(v),o[y+0]=M.x,o[y+1]=M.y,o[y+2]=M.z}function h(){const v=new L;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const y=p(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;r.push(y,1-S)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const M=r[v+0],y=r[v+2],S=r[v+4],T=Math.max(M,y,S),E=Math.min(M,y,S);T>.9&&E<.1&&(M<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),S<.2&&(r[v+4]+=1))}}function f(v){o.push(v.x,v.y,v.z)}function d(v,M){const y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){const v=new L,M=new L,y=new L,S=new L,T=new Rt,E=new Rt,_=new Rt;for(let b=0,w=0;b<o.length;b+=9,w+=6){v.set(o[b+0],o[b+1],o[b+2]),M.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),T.set(r[w+0],r[w+1]),E.set(r[w+2],r[w+3]),_.set(r[w+4],r[w+5]),S.copy(v).add(M).add(y).divideScalar(3);const A=p(S);x(T,w+0,v,A),x(E,w+2,M,A),x(_,w+4,y,A)}}function x(v,M,y,S){S<0&&v.x===1&&(r[M]=v.x-1),y.x===0&&y.z===0&&(r[M]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oh(t.vertices,t.indices,t.radius,t.details)}}class Hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new Rt:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],o=[],r=[],a=new L,l=new de;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new L)}o[0]=new L,r[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ce(i[d-1].dot(i[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,g))}r[d].crossVectors(i[d],o[d])}if(e===!0){let d=Math.acos(Ce(o[0].dot(o[t]),-1,1));d/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class kh extends Hi{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hm extends kh{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Bh(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,i(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const Ma=new L,Kc=new Bh,$c=new Bh,Zc=new Bh;class Hh extends Hi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(Ma.subVectors(i[0],i[1]).add(i[0]),c=Ma);const u=i[a%o],f=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(Ma.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Kc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),$c.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),Zc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$c.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Kc.calc(l),$c.calc(l),Zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wu(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function um(s,t){const e=1-s;return e*e*t}function fm(s,t){return 2*(1-s)*s*t}function dm(s,t){return s*s*t}function mr(s,t,e,n){return um(s,t)+fm(s,e)+dm(s,n)}function pm(s,t){const e=1-s;return e*e*e*t}function mm(s,t){const e=1-s;return 3*e*e*s*t}function gm(s,t){return 3*(1-s)*s*s*t}function xm(s,t){return s*s*s*t}function gr(s,t,e,n,i){return pm(s,t)+mm(s,e)+gm(s,n)+xm(s,i)}class Yd extends Hi{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gr(t,i.x,o.x,r.x,a.x),gr(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vm extends Hi{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gr(t,i.x,o.x,r.x,a.x),gr(t,i.y,o.y,r.y,a.y),gr(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jd extends Hi{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ym extends Hi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kd extends Hi{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(mr(t,i.x,o.x,r.x),mr(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $d extends Hi{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(mr(t,i.x,o.x,r.x),mr(t,i.y,o.y,r.y),mr(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zd extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Wu(a,l.x,c.x,h.x,u.x),Wu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}}var ec=Object.freeze({__proto__:null,ArcCurve:hm,CatmullRomCurve3:Hh,CubicBezierCurve:Yd,CubicBezierCurve3:vm,EllipseCurve:kh,LineCurve:jd,LineCurve3:ym,QuadraticBezierCurve:Kd,QuadraticBezierCurve3:$d,SplineCurve:Zd});class Mm extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ec[i.type]().fromJSON(i))}return this}}class nc extends Mm{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new jd(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Kd(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new Yd(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i),new Rt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new kh(t,e,n,i,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bs extends nc{constructor(t){super(t),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new nc().fromJSON(i))}return this}}function _m(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Jd(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(n&&(o=Em(s,t,o,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],g=s[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ur(o,r,e,a,l,c,0),r}function Jd(s,t,e,n,i){let o;if(i===Fm(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=Xu(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=Xu(r/n|0,s[r],s[r+1],o);return o&&Eo(o,o.next)&&(Fr(o),o=o.next),o}function zs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Eo(e,e.next)||nn(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Im(s,n,i,o);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(o?wm(s,n,i,o):bm(s)){t.push(l.i,s.i,c.i),Fr(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=Sm(zs(s),t),Ur(s,t,e,n,i,o,2)):r===2&&Tm(s,t,e,n,i,o):Ur(zs(s),t,e,n,i,o,1);break}}}function bm(s){const t=s.prev,e=s,n=s.next;if(nn(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,o,r),u=Math.min(a,l,c),f=Math.max(i,o,r),d=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&cr(i,a,o,l,r,c,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wm(s,t,e,n){const i=s.prev,o=s,r=s.next;if(nn(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,h=i.y,u=o.y,f=r.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),p=Math.max(h,u,f),m=hh(d,g,t,e,n),v=hh(x,p,t,e,n);let M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&cr(a,h,l,u,c,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&cr(a,h,l,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&cr(a,h,l,u,c,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&cr(a,h,l,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sm(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Eo(n,i)&&t0(n,e,e.next,i)&&zr(n,i)&&zr(i,n)&&(t.push(n.i,e.i,i.i),Fr(e),Fr(e.next),e=s=i),e=e.next}while(e!==s);return zs(e)}function Tm(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Dm(r,a)){let l=e0(r,a);r=zs(r,r.next),l=zs(l,l.next),Ur(r,t,e,n,i,o,0),Ur(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Em(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=Jd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Nm(c))}i.sort(Am);for(let o=0;o<i.length;o++)e=Cm(i[o],e);return e}function Am(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Cm(s,t){const e=Rm(s,t);if(!e)return t;const n=e0(e,s);return zs(n,n.next),zs(e,e.next)}function Rm(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(Eo(s,e))return e;do{if(Eo(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qd(i<c?n:o,i,l,c,i<c?o:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);zr(e,s)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&Pm(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function Pm(s,t){return nn(s.prev,s,t.prev)<0&&nn(t.next,s,s.next)<0}function Im(s,t,e,n){let i=s;do i.z===0&&(i.z=hh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Lm(i)}function Lm(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function hh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Nm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qd(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function cr(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&Qd(s,t,e,n,i,o,r,a)}function Dm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Um(s,t)&&(zr(s,t)&&zr(t,s)&&zm(s,t)&&(nn(s.prev,s,t.prev)||nn(s,t.prev,t))||Eo(s,t)&&nn(s.prev,s,s.next)>0&&nn(t.prev,t,t.next)>0)}function nn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Eo(s,t){return s.x===t.x&&s.y===t.y}function t0(s,t,e,n){const i=ba(nn(s,t,e)),o=ba(nn(s,t,n)),r=ba(nn(e,n,s)),a=ba(nn(e,n,t));return!!(i!==o&&r!==a||i===0&&_a(s,e,t)||o===0&&_a(s,n,t)||r===0&&_a(e,s,n)||a===0&&_a(e,t,n))}function _a(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ba(s){return s>0?1:s<0?-1:0}function Um(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&t0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function zr(s,t){return nn(s.prev,s,s.next)<0?nn(s,t,s.next)>=0&&nn(s,s.prev,t)>=0:nn(s,t,s.prev)<0||nn(s,s.next,t)<0}function zm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function e0(s,t){const e=uh(s.i,s.x,s.y),n=uh(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Xu(s,t,e,n){const i=uh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fm(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Om{static triangulate(t,e,n=2){return _m(t,e,n)}}class Ji{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Ji.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];qu(t),Yu(n,t);let r=t.length;e.forEach(qu);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Yu(n,e[l]);const a=Om.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function qu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Yu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class uc extends Re{constructor(t=new Bs([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:km;let M,y=!1,S,T,E,_;m&&(M=m.getSpacedPoints(h),y=!0,f=!1,S=m.computeFrenetFrames(h,!1),T=new L,E=new L,_=new L),f||(p=0,d=0,g=0,x=0);const b=a.extractPoints(c);let w=b.shape;const A=b.holes;if(!Ji.isClockWise(w)){w=w.reverse();for(let bt=0,_t=A.length;bt<_t;bt++){const yt=A[bt];Ji.isClockWise(yt)&&(A[bt]=yt.reverse())}}function z(bt){const yt=10000000000000001e-36;let W=bt[0];for(let O=1;O<=bt.length;O++){const G=O%bt.length,K=bt[G],ht=K.x-W.x,ut=K.y-W.y,U=ht*ht+ut*ut,R=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(W.x),Math.abs(W.y)),it=yt*R*R;if(U<=it){bt.splice(G,1),O--;continue}W=K}}z(w),A.forEach(z);const P=A.length,q=w;for(let bt=0;bt<P;bt++){const _t=A[bt];w=w.concat(_t)}function I(bt,_t,yt){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(_t,yt)}const k=w.length;function B(bt,_t,yt){let W,O,G;const K=bt.x-_t.x,ht=bt.y-_t.y,ut=yt.x-bt.x,U=yt.y-bt.y,R=K*K+ht*ht,it=K*U-ht*ut;if(Math.abs(it)>Number.EPSILON){const ft=Math.sqrt(R),At=Math.sqrt(ut*ut+U*U),wt=_t.x-ht/ft,Kt=_t.y+K/ft,Ut=yt.x-U/At,$t=yt.y+ut/At,he=((Ut-wt)*U-($t-Kt)*ut)/(K*U-ht*ut);W=wt+K*he-bt.x,O=Kt+ht*he-bt.y;const Lt=W*W+O*O;if(Lt<=2)return new Rt(W,O);G=Math.sqrt(Lt/2)}else{let ft=!1;K>Number.EPSILON?ut>Number.EPSILON&&(ft=!0):K<-Number.EPSILON?ut<-Number.EPSILON&&(ft=!0):Math.sign(ht)===Math.sign(U)&&(ft=!0),ft?(W=-ht,O=K,G=Math.sqrt(R)):(W=K,O=ht,G=Math.sqrt(R/2))}return new Rt(W/G,O/G)}const X=[];for(let bt=0,_t=q.length,yt=_t-1,W=bt+1;bt<_t;bt++,yt++,W++)yt===_t&&(yt=0),W===_t&&(W=0),X[bt]=B(q[bt],q[yt],q[W]);const Q=[];let rt,xt=X.concat();for(let bt=0,_t=P;bt<_t;bt++){const yt=A[bt];rt=[];for(let W=0,O=yt.length,G=O-1,K=W+1;W<O;W++,G++,K++)G===O&&(G=0),K===O&&(K=0),rt[W]=B(yt[W],yt[G],yt[K]);Q.push(rt),xt=xt.concat(rt)}let at;if(p===0)at=Ji.triangulateShape(q,A);else{const bt=[],_t=[];for(let yt=0;yt<p;yt++){const W=yt/p,O=d*Math.cos(W*Math.PI/2),G=g*Math.sin(W*Math.PI/2)+x;for(let K=0,ht=q.length;K<ht;K++){const ut=I(q[K],X[K],G);Mt(ut.x,ut.y,-O),W===0&&bt.push(ut)}for(let K=0,ht=P;K<ht;K++){const ut=A[K];rt=Q[K];const U=[];for(let R=0,it=ut.length;R<it;R++){const ft=I(ut[R],rt[R],G);Mt(ft.x,ft.y,-O),W===0&&U.push(ft)}W===0&&_t.push(U)}}at=Ji.triangulateShape(bt,_t)}const St=at.length,Nt=g+x;for(let bt=0;bt<k;bt++){const _t=f?I(w[bt],xt[bt],Nt):w[bt];y?(E.copy(S.normals[0]).multiplyScalar(_t.x),T.copy(S.binormals[0]).multiplyScalar(_t.y),_.copy(M[0]).add(E).add(T),Mt(_.x,_.y,_.z)):Mt(_t.x,_t.y,0)}for(let bt=1;bt<=h;bt++)for(let _t=0;_t<k;_t++){const yt=f?I(w[_t],xt[_t],Nt):w[_t];y?(E.copy(S.normals[bt]).multiplyScalar(yt.x),T.copy(S.binormals[bt]).multiplyScalar(yt.y),_.copy(M[bt]).add(E).add(T),Mt(_.x,_.y,_.z)):Mt(yt.x,yt.y,u/h*bt)}for(let bt=p-1;bt>=0;bt--){const _t=bt/p,yt=d*Math.cos(_t*Math.PI/2),W=g*Math.sin(_t*Math.PI/2)+x;for(let O=0,G=q.length;O<G;O++){const K=I(q[O],X[O],W);Mt(K.x,K.y,u+yt)}for(let O=0,G=A.length;O<G;O++){const K=A[O];rt=Q[O];for(let ht=0,ut=K.length;ht<ut;ht++){const U=I(K[ht],rt[ht],W);y?Mt(U.x,U.y+M[h-1].y,M[h-1].x+yt):Mt(U.x,U.y,u+yt)}}}nt(),Z();function nt(){const bt=i.length/3;if(f){let _t=0,yt=k*_t;for(let W=0;W<St;W++){const O=at[W];vt(O[2]+yt,O[1]+yt,O[0]+yt)}_t=h+p*2,yt=k*_t;for(let W=0;W<St;W++){const O=at[W];vt(O[0]+yt,O[1]+yt,O[2]+yt)}}else{for(let _t=0;_t<St;_t++){const yt=at[_t];vt(yt[2],yt[1],yt[0])}for(let _t=0;_t<St;_t++){const yt=at[_t];vt(yt[0]+k*h,yt[1]+k*h,yt[2]+k*h)}}n.addGroup(bt,i.length/3-bt,0)}function Z(){const bt=i.length/3;let _t=0;ct(q,_t),_t+=q.length;for(let yt=0,W=A.length;yt<W;yt++){const O=A[yt];ct(O,_t),_t+=O.length}n.addGroup(bt,i.length/3-bt,1)}function ct(bt,_t){let yt=bt.length;for(;--yt>=0;){const W=yt;let O=yt-1;O<0&&(O=bt.length-1);for(let G=0,K=h+p*2;G<K;G++){const ht=k*G,ut=k*(G+1),U=_t+W+ht,R=_t+O+ht,it=_t+O+ut,ft=_t+W+ut;Bt(U,R,it,ft)}}}function Mt(bt,_t,yt){l.push(bt),l.push(_t),l.push(yt)}function vt(bt,_t,yt){Ht(bt),Ht(_t),Ht(yt);const W=i.length/3,O=v.generateTopUV(n,i,W-3,W-2,W-1);Y(O[0]),Y(O[1]),Y(O[2])}function Bt(bt,_t,yt,W){Ht(bt),Ht(_t),Ht(W),Ht(_t),Ht(yt),Ht(W);const O=i.length/3,G=v.generateSideWallUV(n,i,O-6,O-3,O-2,O-1);Y(G[0]),Y(G[1]),Y(G[3]),Y(G[1]),Y(G[2]),Y(G[3])}function Ht(bt){i.push(l[bt*3+0]),i.push(l[bt*3+1]),i.push(l[bt*3+2])}function Y(bt){o.push(bt.x),o.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bm(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ec[i.type]().fromJSON(i)),new uc(n,t.options)}}const km={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Rt(o,r),new Rt(a,l),new Rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],x=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Rt(r,1-l),new Rt(c,1-u),new Rt(f,1-g),new Rt(x,1-m)]:[new Rt(a,1-l),new Rt(h,1-u),new Rt(d,1-g),new Rt(p,1-m)]}};function Bm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Hs extends Oh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hs(t.radius,t.detail)}}class fc extends Re{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ce(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new L,f=new Rt,d=new L,g=new L,x=new L;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*i,y=Math.sin(M),S=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*S,r.push(u.x,u.y,u.z),f.x=v/e,f.y=T/(t.length-1),a.push(f.x,f.y);const E=l[3*T+0]*y,_=l[3*T+1],b=l[3*T+0]*S;c.push(E,_,b)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const y=M+v*t.length,S=y,T=y+t.length,E=y+t.length+1,_=y+1;o.push(S,T,_),o.push(E,_,T)}this.setIndex(o),this.setAttribute("position",new se(r,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.points,t.segments,t.phiStart,t.phiLength)}}class an extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*f-r;for(let M=0;M<c;M++){const y=M*u-o;g.push(y,-v,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const M=v+c*m,y=v+c*(m+1),S=v+1+c*(m+1),T=v+1+c*m;d.push(M,y,T),d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ao extends Re{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new L,g=new Rt;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const m=o+p/n*r;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const p=x*(n+1);for(let m=0;m<n;m++){const v=m+p,M=v,y=v+n+1,S=v+n+2,T=v+1;a.push(M,y,T),a.push(y,S,T)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gr extends Re{constructor(t=new Bs([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(i,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(r,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Ji.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];Ji.isClockWise(v)===!0&&(g[p]=v.reverse())}const x=Ji.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){const v=d[p];i.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){const v=x[p],M=v[0]+u,y=v[1]+u,S=v[2]+u;n.push(M,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Hm(e,t)}static fromJSON(t,e){const n=[];for(let i=0,o=t.shapes.length;i<o;i++){const r=e[t.shapes[i]];n.push(r)}return new Gr(n,t.curveSegments)}}function Hm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Ye extends Re{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const v=[],M=m/n;let y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){const T=S/e;u.x=-t*Math.cos(i+T*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(i+T*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(T+y,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],y=h[m][v],S=h[m+1][v],T=h[m+1][v+1];(m!==0||r>0)&&d.push(M,y,T),(m!==n-1||l<Math.PI)&&d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ai extends Re{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const x=g/i*o,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const x=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,v=(i+1)*d+g;r.push(x,p,v),r.push(p,m,v)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Gh extends Re{constructor(t=new $d(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new L,l=new L,c=new Rt;let h=new L;const u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function x(){for(let M=0;M<e;M++)p(M);p(o===!1?e:0),v(),m()}function p(M){h=t.getPointAt(M/e,h);const y=r.normals[M],S=r.binormals[M];for(let T=0;T<=i;T++){const E=T/i*Math.PI*2,_=Math.sin(E),b=-Math.cos(E);l.x=b*y.x+_*S.x,l.y=b*y.y+_*S.y,l.z=b*y.z+_*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){const S=(i+1)*(M-1)+(y-1),T=(i+1)*M+(y-1),E=(i+1)*M+y,_=(i+1)*(M-1)+y;g.push(S,T,_),g.push(T,E,_)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Gh(new ec[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Gm extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pe extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pd,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gn extends Pe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class n0 extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vm extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function wa(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xm(s){function t(i,o){return s[i]-s[o]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ju(s,t,e){const n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let l=0;l!==t;++l)i[r++]=s[a+l]}return i}function i0(s,t,e,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push(...r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=s[i++];while(o!==void 0)}class Vr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i;for(let r=0;r!==i;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qm extends Vr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,n){const i=this.parameterPositions;let o=t-2,r=t+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case ru:o=t,a=2*e-n;break;case au:o=i.length-2,a=e+i[o]-i[o+1];break;default:o=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:r=t,l=2*n-e;break;case au:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let S=0;S!==a;++S)o[S]=m*r[h+S]+v*r[c+S]+M*r[l+S]+y*r[u+S];return o}}class Ym extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)o[f]=r[c+f]*u+r[l+f]*h;return o}}class jm extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Li{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ym(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qm(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Ar:e=this.InterpolantFactoryMethodLinear;break;case bc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let o=0,r=i-1;for(;o!==i&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&Wm(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bc,o=t.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];const u=a*n,f=r*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Ar;class Fo extends Li{constructor(t,e,n){super(t,e,n)}}Fo.prototype.ValueTypeName="bool";Fo.prototype.ValueBufferType=Array;Fo.prototype.DefaultInterpolation=Er;Fo.prototype.InterpolantFactoryMethodLinear=void 0;Fo.prototype.InterpolantFactoryMethodSmooth=void 0;class s0 extends Li{constructor(t,e,n,i){super(t,e,n,i)}}s0.prototype.ValueTypeName="color";class Co extends Li{constructor(t,e,n,i){super(t,e,n,i)}}Co.prototype.ValueTypeName="number";class Km extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(o,0,r,c-a,r,c,l);return o}}class Ro extends Li{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Km(this.times,this.values,this.getValueSize(),t)}}Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;class Oo extends Li{constructor(t,e,n){super(t,e,n)}}Oo.prototype.ValueTypeName="string";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=Er;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;class Po extends Li{constructor(t,e,n,i){super(t,e,n,i)}}Po.prototype.ValueTypeName="vector";class $m{constructor(t="",e=-1,n=[],i=np){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(Jm(n[r]).scale(i));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o.userData=JSON.parse(t.userData||"{}"),o}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let o=0,r=n.length;o!==r;++o)e.push(Li.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const o=e.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=Xm(l);l=ju(l,1,h),c=ju(c,1,h),!i&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new Co(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(o);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return r}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,x){if(d.length!==0){const p=[],m=[];i0(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},i=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(const x in d){const p=[],m=[];for(let v=0;v!==f[g].morphTargets.length;++v){const M=f[g];p.push(M.time),m.push(M.morphTarget===x?1:0)}i.push(new Co(".morphTargetInfluence["+x+"]",p,m))}l=d.length*r}else{const d=".bones["+e[u].name+"]";n(Po,d+".position",f,"pos",i),n(Ro,d+".quaternion",f,"rot",i),n(Po,d+".scale",f,"scl",i)}}return i.length===0?null:new this(o,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Zm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Co;case"vector":case"vector2":case"vector3":case"vector4":return Po;case"color":return s0;case"quaternion":return Ro;case"bool":case"boolean":return Fo;case"string":return Oo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Zm(s.type);if(s.times===void 0){const e=[],n=[];i0(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Qi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Qm{constructor(t,e,n){const i=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const tg=new Qm;class ko{constructor(t){this.manager=t!==void 0?t:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ko.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yi={};class eg extends Error{constructor(t,e){super(t),this.response=e}}class o0 extends ko{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=Qi.get(`file:${t}`);if(o!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(o),this.manager.itemEnd(t)},0),o;if(Yi[t]!==void 0){Yi[t].push({onLoad:e,onProgress:n,onError:i});return}Yi[t]=[],Yi[t].push({onLoad:e,onProgress:n,onError:i});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Yi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let x=0;const p=new ReadableStream({start(m){v();function v(){u.read().then(({done:M,value:y})=>{if(M)m.close();else{x+=y.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,E=h.length;T<E;T++){const _=h[T];_.onProgress&&_.onProgress(S)}m.enqueue(y),v()}},M=>{m.error(M)})}}});return new Response(p)}else throw new eg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Qi.add(`file:${t}`,c);const h=Yi[t];delete Yi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Yi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Yi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ro=new WeakMap;class ng extends ko{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Qi.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let u=ro.get(r);u===void 0&&(u=[],ro.set(r,u)),u.push({onLoad:e,onError:i})}return r}const a=Cr("img");function l(){h(),e&&e(this);const u=ro.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ro.delete(this),o.manager.itemEnd(t)}function c(u){h(),i&&i(u),Qi.remove(`image:${t}`);const f=ro.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}ro.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qi.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class r0 extends ko{constructor(t){super(t)}load(t,e,n,i){const o=new mn,r=new ng(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class dc extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ig extends dc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jc=new de,Ku=new L,$u=new L;class Vh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uh,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sg extends Vh{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=wo*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class og extends dc{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new sg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zu=new de,Jo=new L,Qc=new L;class rg extends Vh{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Oe(2,1,1,1),new Oe(0,1,1,1),new Oe(3,1,1,1),new Oe(1,1,1,1),new Oe(3,0,1,1),new Oe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jo),Qc.copy(n.position),Qc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qc),n.updateMatrixWorld(),i.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu,n.coordinateSystem,n.reversedDepth)}}class Ns extends dc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pc extends kd{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ag extends Vh{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fh extends dc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ag}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class cg extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const tl=new WeakMap;class lg extends ko{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Qi.get(`image-bitmap:${t}`);if(r!==void 0){if(o.manager.itemStart(t),r.then){r.then(c=>{if(tl.has(r)===!0)i&&i(tl.get(r)),o.manager.itemError(t),o.manager.itemEnd(t);else return e&&e(c),o.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(`image-bitmap:${t}`,c),e&&e(c),o.manager.itemEnd(t),c}).catch(function(c){i&&i(c),tl.set(l,c),Qi.remove(`image-bitmap:${t}`),o.manager.itemError(t),o.manager.itemEnd(t)});Qi.add(`image-bitmap:${t}`,l),o.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class hg extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ug{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Wh="\\[\\]\\.:\\/",fg=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",dg="[^"+Wh.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Xh),mg=/(WCOD+)?/.source.replace("WCOD",dg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),vg=new RegExp("^"+pg+mg+gg+xg+"$"),yg=["material","materials","bones","map"];class Mg{constructor(t,e,n){const i=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class We{constructor(t,e,n){this.path=e,this.parsedPath=n||We.parseTrackName(e),this.node=We.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new We.Composite(t,e,n):new We(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){const e=vg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const o=n.nodeName.substring(i+1);yg.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let o=e.propertyIndex;if(t||(t=We.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const r=t[i];if(r===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}We.Composite=Mg;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ju(s,t,e,n){const i=_g(n);switch(e){case Td:return s*t;case lc:return s*t/i.components*i.byteLength;case Ch:return s*t/i.components*i.byteLength;case Ad:return s*t*2/i.components*i.byteLength;case Rh:return s*t*2/i.components*i.byteLength;case Ed:return s*t*3/i.components*i.byteLength;case On:return s*t*4/i.components*i.byteLength;case Ph:return s*t*4/i.components*i.byteLength;case Ga:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:case zl:return Math.max(s,16)*Math.max(t,8)/4;case Nl:case Ul:return Math.max(s,8)*Math.max(t,8)/2;case Fl:case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case th:case eh:case nh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ih:case sh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oh:case rh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _g(s){switch(s){case ki:case _d:return{byteLength:1,components:1};case br:case bd:case Oi:return{byteLength:2,components:1};case Eh:case Ah:return{byteLength:2,components:4};case Us:case Th:case ui:return{byteLength:4,components:1};case wd:case Sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);function a0(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function bg(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",t1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h1=`#ifdef USE_GRADIENTMAP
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
}`,u1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p1=`uniform bool receiveShadow;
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
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,b1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L1=`#if defined( USE_POINTS_UV )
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
#endif`,N1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,k1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X1=`#ifdef USE_NORMALMAP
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
#endif`,q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:wg,alphahash_pars_fragment:Sg,alphamap_fragment:Tg,alphamap_pars_fragment:Eg,alphatest_fragment:Ag,alphatest_pars_fragment:Cg,aomap_fragment:Rg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Ng,beginnormal_vertex:Dg,bsdfs:Ug,iridescence_fragment:zg,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:Hg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,cube_uv_reflection_fragment:Yg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:$g,emissivemap_fragment:Zg,emissivemap_pars_fragment:Jg,colorspace_fragment:Qg,colorspace_pars_fragment:t1,envmap_fragment:e1,envmap_common_pars_fragment:n1,envmap_pars_fragment:i1,envmap_pars_vertex:s1,envmap_physical_pars_fragment:m1,envmap_vertex:o1,fog_vertex:r1,fog_pars_vertex:a1,fog_fragment:c1,fog_pars_fragment:l1,gradientmap_pars_fragment:h1,lightmap_pars_fragment:u1,lights_lambert_fragment:f1,lights_lambert_pars_fragment:d1,lights_pars_begin:p1,lights_toon_fragment:g1,lights_toon_pars_fragment:x1,lights_phong_fragment:v1,lights_phong_pars_fragment:y1,lights_physical_fragment:M1,lights_physical_pars_fragment:_1,lights_fragment_begin:b1,lights_fragment_maps:w1,lights_fragment_end:S1,logdepthbuf_fragment:T1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:C1,map_fragment:R1,map_pars_fragment:P1,map_particle_fragment:I1,map_particle_pars_fragment:L1,metalnessmap_fragment:N1,metalnessmap_pars_fragment:D1,morphinstance_vertex:U1,morphcolor_vertex:z1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:k1,normal_fragment_begin:B1,normal_fragment_maps:H1,normal_pars_fragment:G1,normal_pars_vertex:V1,normal_vertex:W1,normalmap_pars_fragment:X1,clearcoat_normal_fragment_begin:q1,clearcoat_normal_fragment_maps:Y1,clearcoat_pars_fragment:j1,iridescence_pars_fragment:K1,opaque_fragment:$1,packing:Z1,premultiplied_alpha_fragment:J1,project_vertex:Q1,dithering_fragment:tx,dithering_pars_fragment:ex,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:ox,shadowmap_vertex:rx,shadowmask_pars_fragment:ax,skinbase_vertex:cx,skinning_pars_vertex:lx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:fx,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:xx,uv_pars_fragment:vx,uv_pars_vertex:yx,uv_vertex:Mx,worldpos_vertex:_x,background_vert:bx,background_frag:wx,backgroundCube_vert:Sx,backgroundCube_frag:Tx,cube_vert:Ex,cube_frag:Ax,depth_vert:Cx,depth_frag:Rx,distanceRGBA_vert:Px,distanceRGBA_frag:Ix,equirect_vert:Lx,equirect_frag:Nx,linedashed_vert:Dx,linedashed_frag:Ux,meshbasic_vert:zx,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:kx,meshmatcap_vert:Bx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:Yx,meshtoon_vert:jx,meshtoon_frag:Kx,points_vert:$x,points_frag:Zx,shadow_vert:Jx,shadow_frag:Qx,sprite_vert:tv,sprite_frag:ev},jt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Di={basic:{uniforms:Un([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Un([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Un([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Un([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Un([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Un([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Un([jt.points,jt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Un([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Un([jt.common,jt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Un([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Un([jt.sprite,jt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Un([jt.common,jt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Un([jt.lights,jt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Di.physical={uniforms:Un([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const Sa={r:0,b:0,g:0},bs=new dn,nv=new de;function iv(s,t,e,n,i,o,r){const a=new Et(0);let l=o===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1;const S=g(M);S===null?m(a,l):S&&S.isColor&&(m(S,1),y=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(M,y){const S=g(y);S&&(S.isCubeTexture||S.mapping===cc)?(h===void 0&&(h=new Ot(new Bn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:So(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bs.copy(y.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(bs)),h.material.toneMapped=De.getTransfer(S.colorSpace)!==Ge,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ot(new an(2,2),new Le({name:"BackgroundMaterial",uniforms:So(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=De.getTransfer(S.colorSpace)!==Ge,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,y){M.getRGB(Sa,Od(s)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,y,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:p,dispose:v}}function sv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let o=i,r=!1;function a(w,A,C,z,P){let q=!1;const I=u(z,C,A);o!==I&&(o=I,c(o.object)),q=d(w,z,C,P),q&&g(w,z,C,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,y(w,A,C,z),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,A,C){const z=C.wireframe===!0;let P=n[w.id];P===void 0&&(P={},n[w.id]=P);let q=P[A.id];q===void 0&&(q={},P[A.id]=q);let I=q[z];return I===void 0&&(I=f(l()),q[z]=I),I}function f(w){const A=[],C=[],z=[];for(let P=0;P<e;P++)A[P]=0,C[P]=0,z[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:z,object:w,attributes:{},index:null}}function d(w,A,C,z){const P=o.attributes,q=A.attributes;let I=0;const k=C.getAttributes();for(const B in k)if(k[B].location>=0){const Q=P[B];let rt=q[B];if(rt===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),Q===void 0||Q.attribute!==rt||rt&&Q.data!==rt.data)return!0;I++}return o.attributesNum!==I||o.index!==z}function g(w,A,C,z){const P={},q=A.attributes;let I=0;const k=C.getAttributes();for(const B in k)if(k[B].location>=0){let Q=q[B];Q===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor));const rt={};rt.attribute=Q,Q&&Q.data&&(rt.data=Q.data),P[B]=rt,I++}o.attributes=P,o.attributesNum=I,o.index=z}function x(){const w=o.newAttributes;for(let A=0,C=w.length;A<C;A++)w[A]=0}function p(w){m(w,0)}function m(w,A){const C=o.newAttributes,z=o.enabledAttributes,P=o.attributeDivisors;C[w]=1,z[w]===0&&(s.enableVertexAttribArray(w),z[w]=1),P[w]!==A&&(s.vertexAttribDivisor(w,A),P[w]=A)}function v(){const w=o.newAttributes,A=o.enabledAttributes;for(let C=0,z=A.length;C<z;C++)A[C]!==w[C]&&(s.disableVertexAttribArray(C),A[C]=0)}function M(w,A,C,z,P,q,I){I===!0?s.vertexAttribIPointer(w,A,C,P,q):s.vertexAttribPointer(w,A,C,z,P,q)}function y(w,A,C,z){x();const P=z.attributes,q=C.getAttributes(),I=A.defaultAttributeValues;for(const k in q){const B=q[k];if(B.location>=0){let X=P[k];if(X===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){const Q=X.normalized,rt=X.itemSize,xt=t.get(X);if(xt===void 0)continue;const at=xt.buffer,St=xt.type,Nt=xt.bytesPerElement,nt=St===s.INT||St===s.UNSIGNED_INT||X.gpuType===Th;if(X.isInterleavedBufferAttribute){const Z=X.data,ct=Z.stride,Mt=X.offset;if(Z.isInstancedInterleavedBuffer){for(let vt=0;vt<B.locationSize;vt++)m(B.location+vt,Z.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let vt=0;vt<B.locationSize;vt++)p(B.location+vt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let vt=0;vt<B.locationSize;vt++)M(B.location+vt,rt/B.locationSize,St,Q,ct*Nt,(Mt+rt/B.locationSize*vt)*Nt,nt)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)m(B.location+Z,X.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<B.locationSize;Z++)p(B.location+Z);s.bindBuffer(s.ARRAY_BUFFER,at);for(let Z=0;Z<B.locationSize;Z++)M(B.location+Z,rt/B.locationSize,St,Q,rt*Nt,rt/B.locationSize*Z*Nt,nt)}}else if(I!==void 0){const Q=I[k];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(B.location,Q);break;case 3:s.vertexAttrib3fv(B.location,Q);break;case 4:s.vertexAttrib4fv(B.location,Q);break;default:s.vertexAttrib1fv(B.location,Q)}}}}v()}function S(){_();for(const w in n){const A=n[w];for(const C in A){const z=A[C];for(const P in z)h(z[P].object),delete z[P];delete A[C]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const A=n[w.id];for(const C in A){const z=A[C];for(const P in z)h(z[P].object),delete z[P];delete A[C]}delete n[w.id]}function E(w){for(const A in n){const C=n[A];if(C[w.id]===void 0)continue;const z=C[w.id];for(const P in z)h(z[P].object),delete z[P];delete C[w.id]}}function _(){b(),r=!0,o!==i&&(o=i,c(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:_,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function ov(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rv(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==On&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const _=E===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ki&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ui&&!_)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function av(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Es,a=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||o&&!p)o?h(null):c();else{const v=o?0:n,M=v*4;let y=m.clippingState||null;l.value=y,y=h(g,f,M,d);for(let S=0;S!==M;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)r.copy(u[M]).applyMatrix4(v,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function cv(s){let t=new WeakMap;function e(r,a){return a===Il?r.mapping=_o:a===Ll&&(r.mapping=bo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Il||a===Ll)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Jp(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const fo=4,Qu=[.125,.215,.35,.446,.526,.582],Ps=20,el=new pc,tf=new Et;let nl=null,il=0,sl=0,ol=!1;const As=(1+Math.sqrt(5))/2,ao=1/As,ef=[new L(-As,ao,0),new L(As,ao,0),new L(-ao,0,As),new L(ao,0,As),new L(0,As,-ao),new L(0,As,ao),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],lv=new L;class nf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=lv}=o;nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=ol,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_o||t.mapping===bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Oi,format:On,colorSpace:Hn,depthBuffer:!1},i=sf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sf(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(o)),this._blurMaterial=uv(o,t,e)}return i}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,el)}_sceneToCubeUV(t,e,n,i,o){const l=new zn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(tf),u.toneMapping=ps,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new Ze({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),p=new Ot(new Bn,x);let m=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(tf),m=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[M],o.y,o.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[M],o.z)):(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[M]));const S=this._cubeSize;Ta(i,y*S,M>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===_o||t.mapping===bo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new Ot(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,el)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ef[(i-o-1)%ef.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ot(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):Ps;p>Ps&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ps}`);const m=[];let v=0;for(let E=0;E<Ps;++E){const _=E/x,b=Math.exp(-_*_/2);m.push(b),E===0?v+=b:E<p&&(v+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const y=this._sizeLods[i],S=3*y*(i>M-fo?i-M+fo:0),T=4*(this._cubeSize-y);Ta(e,S,T,3*y,2*y),l.setRenderTarget(e),l.render(u,el)}}function hv(s){const t=[],e=[],n=[];let i=s;const o=s-fo+1+Qu.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-fo?l=Qu[r-s+fo-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*d),M=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let T=0;T<d;T++){const E=T%3*2/3-1,_=T>2?0:-1,b=[E,_,0,E+2/3,_,0,E+2/3,_+1,0,E,_,0,E+2/3,_+1,0,E,_+1,0];v.set(b,x*g*T),M.set(f,p*g*T);const w=[T,T,T,T,T,T];y.set(w,m*g*T)}const S=new Re;S.setAttribute("position",new Fe(v,x)),S.setAttribute("uv",new Fe(M,p)),S.setAttribute("faceIndex",new Fe(y,m)),t.push(S),i>fo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sf(s,t,e){const n=new di(s,t,e);return n.texture.mapping=cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function uv(s,t,e){const n=new Float32Array(Ps),i=new L(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function of(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function rf(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function fv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Il||l===Ll,h=l===_o||l===bo;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new nf(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new nf(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function dv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pv(s,t,e,n){const i={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete i[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let M=0,y=v.length;M<y;M+=3){const S=v[M+0],T=v[M+1],E=v[M+2];f.push(S,T,T,E,E,S)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,y=v.length/3-1;M<y;M+=3){const S=M+0,T=M+1,E=M+2;f.push(S,T,T,E,E,S)}}else return;const p=new(Ld(f)?Fd:zd)(f,1);p.version=x;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mv(s,t,e){let n;function i(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){s.drawElements(n,d,o,f*r),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,o,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/r,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xv(s,t,e){const n=new WeakMap,i=new Oe;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),p===!0&&(y=3);let S=a.attributes.position.count*y,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const E=new Float32Array(S*T*4*u),_=new Nd(E,S,T,u);_.type=ui,_.needsUpdate=!0;const b=y*4;for(let A=0;A<u;A++){const C=m[A],z=v[A],P=M[A],q=S*T*4*A;for(let I=0;I<C.count;I++){const k=I*b;g===!0&&(i.fromBufferAttribute(C,I),E[q+k+0]=i.x,E[q+k+1]=i.y,E[q+k+2]=i.z,E[q+k+3]=0),x===!0&&(i.fromBufferAttribute(z,I),E[q+k+4]=i.x,E[q+k+5]=i.y,E[q+k+6]=i.z,E[q+k+7]=0),p===!0&&(i.fromBufferAttribute(P,I),E[q+k+8]=i.x,E[q+k+9]=i.y,E[q+k+10]=i.z,E[q+k+11]=P.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Rt(S,T)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function vv(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const c0=new mn,af=new Xd(1,1),l0=new Nd,h0=new zp,u0=new Bd,cf=[],lf=[],hf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Bo(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=cf[i];if(o===void 0&&(o=new Float32Array(i),cf[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function gn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function mc(s,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function yv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Mv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2fv(this.addr,t),xn(e,t)}}function _v(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;s.uniform3fv(this.addr,t),xn(e,t)}}function bv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4fv(this.addr,t),xn(e,t)}}function wv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;ff.set(n),s.uniformMatrix2fv(this.addr,!1,ff),xn(e,n)}}function Sv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;uf.set(n),s.uniformMatrix3fv(this.addr,!1,uf),xn(e,n)}}function Tv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;hf.set(n),s.uniformMatrix4fv(this.addr,!1,hf),xn(e,n)}}function Ev(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2iv(this.addr,t),xn(e,t)}}function Cv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3iv(this.addr,t),xn(e,t)}}function Rv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4iv(this.addr,t),xn(e,t)}}function Pv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Iv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2uiv(this.addr,t),xn(e,t)}}function Lv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3uiv(this.addr,t),xn(e,t)}}function Nv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4uiv(this.addr,t),xn(e,t)}}function Dv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(af.compareFunction=Id,o=af):o=c0,e.setTexture2D(t||o,i)}function Uv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||h0,i)}function zv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||u0,i)}function Fv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||l0,i)}function Ov(s){switch(s){case 5126:return yv;case 35664:return Mv;case 35665:return _v;case 35666:return bv;case 35674:return wv;case 35675:return Sv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return Av;case 35668:case 35672:return Cv;case 35669:case 35673:return Rv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Fv}}function kv(s,t){s.uniform1fv(this.addr,t)}function Bv(s,t){const e=Bo(t,this.size,2);s.uniform2fv(this.addr,e)}function Hv(s,t){const e=Bo(t,this.size,3);s.uniform3fv(this.addr,e)}function Gv(s,t){const e=Bo(t,this.size,4);s.uniform4fv(this.addr,e)}function Vv(s,t){const e=Bo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Wv(s,t){const e=Bo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Xv(s,t){const e=Bo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qv(s,t){s.uniform1iv(this.addr,t)}function Yv(s,t){s.uniform2iv(this.addr,t)}function jv(s,t){s.uniform3iv(this.addr,t)}function Kv(s,t){s.uniform4iv(this.addr,t)}function $v(s,t){s.uniform1uiv(this.addr,t)}function Zv(s,t){s.uniform2uiv(this.addr,t)}function Jv(s,t){s.uniform3uiv(this.addr,t)}function Qv(s,t){s.uniform4uiv(this.addr,t)}function ty(s,t,e){const n=this.cache,i=t.length,o=mc(e,i);gn(n,o)||(s.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||c0,o[r])}function ey(s,t,e){const n=this.cache,i=t.length,o=mc(e,i);gn(n,o)||(s.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||h0,o[r])}function ny(s,t,e){const n=this.cache,i=t.length,o=mc(e,i);gn(n,o)||(s.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||u0,o[r])}function iy(s,t,e){const n=this.cache,i=t.length,o=mc(e,i);gn(n,o)||(s.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||l0,o[r])}function sy(s){switch(s){case 5126:return kv;case 35664:return Bv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return jv;case 35669:case 35673:return Kv;case 5125:return $v;case 36294:return Zv;case 36295:return Jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}class oy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ov(e.type)}}class ry{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sy(e.type)}}class ay{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function df(s,t){s.seq.push(t),s.map[t.id]=t}function cy(s,t,e){const n=s.name,i=n.length;for(rl.lastIndex=0;;){const o=rl.exec(n),r=rl.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){df(e,c===void 0?new oy(a,s,t):new ry(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ay(a),df(e,u)),e=u}}}class qa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);cy(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function pf(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const ly=37297;let hy=0;function uy(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const mf=new Ee;function fy(s){De._getMatrix(mf,De.workingColorSpace,s);const t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(s)){case Za:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gf(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+uy(s.getShaderSource(t),a)}else return o}function dy(s,t){const e=fy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function py(s,t){let e;switch(t){case dd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case Sh:e="ACESFilmic";break;case xd:e="AgX";break;case vd:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ea=new L;function my(){De.getLuminanceCoefficients(Ea);const s=Ea.x.toFixed(4),t=Ea.y.toFixed(4),e=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function xy(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vy(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function lr(s){return s!==""}function xf(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(s){return s.replace(yy,_y)}const My=new Map;function _y(s,t){let e=Ae[t];if(e===void 0){const n=My.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dh(e)}const by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(s){return s.replace(by,wy)}function wy(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Mf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Sy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===D0?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Ty(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case _o:case bo:t="ENVMAP_TYPE_CUBE";break;case cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ey(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===bo&&(t="ENVMAP_MODE_REFRACTION"),t}function Ay(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fd:t="ENVMAP_BLENDING_MULTIPLY";break;case Q0:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function Cy(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ry(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Sy(e),c=Ty(e),h=Ey(e),u=Ay(e),f=Cy(e),d=gy(e),g=xy(o),x=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`)):(p=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),m=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ps?py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,dy("linearToOutputTexel",e.outputColorSpace),my(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),r=dh(r),r=xf(r,e),r=vf(r,e),a=dh(a),a=xf(a,e),a=vf(a,e),r=yf(r),a=yf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=v+p+r,y=v+m+a,S=pf(i,i.VERTEX_SHADER,M),T=pf(i,i.FRAGMENT_SHADER,y);i.attachShader(x,S),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(A){if(s.debug.checkShaderErrors){const C=i.getProgramInfoLog(x)||"",z=i.getShaderInfoLog(S)||"",P=i.getShaderInfoLog(T)||"",q=C.trim(),I=z.trim(),k=P.trim();let B=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,T);else{const Q=gf(i,S,"vertex"),rt=gf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+q+`
`+Q+`
`+rt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(I===""||k==="")&&(X=!1);X&&(A.diagnostics={runnable:B,programLog:q,vertexShader:{log:I,prefix:p},fragmentShader:{log:k,prefix:m}})}i.deleteShader(S),i.deleteShader(T),_=new qa(i,x),b=vy(i,x)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,ly)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}let Py=0;class Iy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ly(t),e.set(t,n)),n}}class Ly{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}}function Ny(s,t,e,n,i,o,r){const a=new Dd,l=new Iy,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,w,A,C,z){const P=C.fog,q=z.geometry,I=b.isMeshStandardMaterial?C.environment:null,k=(b.isMeshStandardMaterial?e:t).get(b.envMap||I),B=k&&k.mapping===cc?k.image.height:null,X=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Q=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rt=Q!==void 0?Q.length:0;let xt=0;q.morphAttributes.position!==void 0&&(xt=1),q.morphAttributes.normal!==void 0&&(xt=2),q.morphAttributes.color!==void 0&&(xt=3);let at,St,Nt,nt;if(X){const Se=Di[X];at=Se.vertexShader,St=Se.fragmentShader}else at=b.vertexShader,St=b.fragmentShader,l.update(b),Nt=l.getVertexShaderID(b),nt=l.getFragmentShaderID(b);const Z=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Mt=z.isInstancedMesh===!0,vt=z.isBatchedMesh===!0,Bt=!!b.map,Ht=!!b.matcap,Y=!!k,bt=!!b.aoMap,_t=!!b.lightMap,yt=!!b.bumpMap,W=!!b.normalMap,O=!!b.displacementMap,G=!!b.emissiveMap,K=!!b.metalnessMap,ht=!!b.roughnessMap,ut=b.anisotropy>0,U=b.clearcoat>0,R=b.dispersion>0,it=b.iridescence>0,ft=b.sheen>0,At=b.transmission>0,wt=ut&&!!b.anisotropyMap,Kt=U&&!!b.clearcoatMap,Ut=U&&!!b.clearcoatNormalMap,$t=U&&!!b.clearcoatRoughnessMap,he=it&&!!b.iridescenceMap,Lt=it&&!!b.iridescenceThicknessMap,qt=ft&&!!b.sheenColorMap,fe=ft&&!!b.sheenRoughnessMap,oe=!!b.specularMap,Yt=!!b.specularColorMap,ce=!!b.specularIntensityMap,$=At&&!!b.transmissionMap,zt=At&&!!b.thicknessMap,Vt=!!b.gradientMap,Qt=!!b.alphaMap,Dt=b.alphaTest>0,Ct=!!b.alphaHash,Wt=!!b.extensions;let te=ps;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(te=s.toneMapping);const Me={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:St,defines:b.defines,customVertexShaderID:Nt,customFragmentShaderID:nt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:vt,batchingColor:vt&&z._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&z.instanceColor!==null,instancingMorph:Mt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Hn,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:Ht,envMap:Y,envMapMode:Y&&k.mapping,envMapCubeUVHeight:B,aoMap:bt,lightMap:_t,bumpMap:yt,normalMap:W,displacementMap:f&&O,emissiveMap:G,normalMapObjectSpace:W&&b.normalMapType===op,normalMapTangentSpace:W&&b.normalMapType===Pd,metalnessMap:K,roughnessMap:ht,anisotropy:ut,anisotropyMap:wt,clearcoat:U,clearcoatMap:Kt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:$t,dispersion:R,iridescence:it,iridescenceMap:he,iridescenceThicknessMap:Lt,sheen:ft,sheenColorMap:qt,sheenRoughnessMap:fe,specularMap:oe,specularColorMap:Yt,specularIntensityMap:ce,transmission:At,transmissionMap:$,thicknessMap:zt,gradientMap:Vt,opaque:b.transparent===!1&&b.blending===go&&b.alphaToCoverage===!1,alphaMap:Qt,alphaTest:Dt,alphaHash:Ct,combine:b.combine,mapUv:Bt&&x(b.map.channel),aoMapUv:bt&&x(b.aoMap.channel),lightMapUv:_t&&x(b.lightMap.channel),bumpMapUv:yt&&x(b.bumpMap.channel),normalMapUv:W&&x(b.normalMap.channel),displacementMapUv:O&&x(b.displacementMap.channel),emissiveMapUv:G&&x(b.emissiveMap.channel),metalnessMapUv:K&&x(b.metalnessMap.channel),roughnessMapUv:ht&&x(b.roughnessMap.channel),anisotropyMapUv:wt&&x(b.anisotropyMap.channel),clearcoatMapUv:Kt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:fe&&x(b.sheenRoughnessMap.channel),specularMapUv:oe&&x(b.specularMap.channel),specularColorMapUv:Yt&&x(b.specularColorMap.channel),specularIntensityMapUv:ce&&x(b.specularIntensityMap.channel),transmissionMapUv:$&&x(b.transmissionMap.channel),thicknessMapUv:zt&&x(b.thicknessMap.channel),alphaMapUv:Qt&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(W||ut),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(Bt||Qt),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&De.getTransfer(b.map.colorSpace)===Ge,decodeVideoTextureEmissive:G&&b.emissiveMap.isVideoTexture===!0&&De.getTransfer(b.emissiveMap.colorSpace)===Ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===we,flipSided:b.side===kn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&b.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)w.push(A),w.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(v(w,b),M(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function M(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const w=g[b.type];let A;if(w){const C=Di[w];A=Pr.clone(C.uniforms)}else A=b.uniforms;return A}function S(b,w){let A;for(let C=0,z=h.length;C<z;C++){const P=h[C];if(P.cacheKey===w){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Ry(s,w,b,o),h.push(A)),A}function T(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function _(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:_}}function Dy(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function Uy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _f(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bf(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,f,d,g,x,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){const m=r(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,g,x,p){const m=r(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Uy),n.length>1&&n.sort(f||_f),i.length>1&&i.sort(f||_f)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function zy(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new bf,s.set(n,[r])):i>=o.length?(r=new bf,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Fy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Et};break;case"SpotLight":e={position:new L,direction:new L,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Oy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let ky=0;function By(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Hy(s){const t=new Fy,e=Oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,o=new de,r=new de;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,M=0,y=0,S=0,T=0,E=0;c.sort(By);for(let b=0,w=c.length;b<w;b++){const A=c[b],C=A.color,z=A.intensity,P=A.distance,q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*z,u+=C.g*z,f+=C.b*z;else if(A.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(A.sh.coefficients[I],z);E++}else if(A.isDirectionalLight){const I=t.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const k=A.shadow,B=e.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=I,d++}else if(A.isSpotLight){const I=t.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(C).multiplyScalar(z),I.distance=P,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,n.spot[x]=I;const k=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,k.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=k.matrix,A.castShadow){const B=e.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=q,y++}x++}else if(A.isRectAreaLight){const I=t.get(A);I.color.copy(C).multiplyScalar(z),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=I,p++}else if(A.isPointLight){const I=t.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){const k=A.shadow,B=e.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=I,g++}else if(A.isHemisphereLight){const I=t.get(A);I.skyColor.copy(A.color).multiplyScalar(z),I.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[m]=I,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const _=n.hash;(_.directionalLength!==d||_.pointLength!==g||_.spotLength!==x||_.rectAreaLength!==p||_.hemiLength!==m||_.numDirectionalShadows!==v||_.numPointShadows!==M||_.numSpotShadows!==y||_.numSpotMaps!==S||_.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,_.directionalLength=d,_.pointLength=g,_.spotLength=x,_.rectAreaLength=p,_.hemiLength=m,_.numDirectionalShadows=v,_.numPointShadows=M,_.numSpotShadows=y,_.numSpotMaps=S,_.numLightProbes=E,n.version=ky++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const M=c[m];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),u++}else if(M.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),d++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function wf(s){const t=new Hy(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Gy(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new wf(s),t.set(i,[a])):o>=r.length?(a=new wf(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`;function Xy(s,t,e){let n=new Uh;const i=new Rt,o=new Rt,r=new Oe,a=new n0({depthPacking:Rd}),l=new Vm,c={},h=e.maxTextureSize,u={[Ri]:kn,[kn]:Ri,[we]:we},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Vy,fragmentShader:Wy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ot(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let m=this.type;this.render=function(T,E,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=s.getRenderTarget(),w=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),C=s.state;C.setBlending(ts),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const z=m!==ji&&this.type===ji,P=m===ji&&this.type!==ji;for(let q=0,I=T.length;q<I;q++){const k=T[q],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const X=B.getFrameExtents();if(i.multiply(X),o.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/X.x),i.x=o.x*X.x,B.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/X.y),i.y=o.y*X.y,B.mapSize.y=o.y)),B.map===null||z===!0||P===!0){const rt=this.type!==ji?{minFilter:Ln,magFilter:Ln}:{};B.map!==null&&B.map.dispose(),B.map=new di(i.x,i.y,rt),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const Q=B.getViewportCount();for(let rt=0;rt<Q;rt++){const xt=B.getViewport(rt);r.set(o.x*xt.x,o.y*xt.y,o.x*xt.z,o.y*xt.w),C.viewport(r),B.updateMatrices(k,rt),n=B.getFrustum(),y(E,_,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===ji&&v(B,_),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(b,w,A)};function v(T,E){const _=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new di(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,_,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,_,d,x,null)}function M(T,E,_,b){let w=null;const A=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)w=A;else if(w=_.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=w.uuid,z=E.uuid;let P=c[C];P===void 0&&(P={},c[C]=P);let q=P[z];q===void 0&&(q=w.clone(),P[z]=q,E.addEventListener("dispose",S)),w=q}if(w.visible=E.visible,w.wireframe=E.wireframe,b===ji?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const C=s.properties.get(w);C.light=_}return w}function y(T,E,_,b,w){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ji)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);const z=t.update(T),P=T.material;if(Array.isArray(P)){const q=z.groups;for(let I=0,k=q.length;I<k;I++){const B=q[I],X=P[B.materialIndex];if(X&&X.visible){const Q=M(T,X,b,w);T.onBeforeShadow(s,T,E,_,z,Q,B),s.renderBufferDirect(_,null,z,Q,T,B),T.onAfterShadow(s,T,E,_,z,Q,B)}}}else if(P.visible){const q=M(T,P,b,w);T.onBeforeShadow(s,T,E,_,z,q,null),s.renderBufferDirect(_,null,z,q,T,null),T.onAfterShadow(s,T,E,_,z,q,null)}}const C=T.children;for(let z=0,P=C.length;z<P;z++)y(C[z],E,_,b,w)}function S(T){T.target.removeEventListener("dispose",S);for(const _ in c){const b=c[_],w=T.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const qy={[Sl]:Tl,[El]:Rl,[Al]:Pl,[Mo]:Cl,[Tl]:Sl,[Rl]:El,[Pl]:Al,[Cl]:Mo};function Yy(s,t){function e(){let $=!1;const zt=new Oe;let Vt=null;const Qt=new Oe(0,0,0,0);return{setMask:function(Dt){Vt!==Dt&&!$&&(s.colorMask(Dt,Dt,Dt,Dt),Vt=Dt)},setLocked:function(Dt){$=Dt},setClear:function(Dt,Ct,Wt,te,Me){Me===!0&&(Dt*=te,Ct*=te,Wt*=te),zt.set(Dt,Ct,Wt,te),Qt.equals(zt)===!1&&(s.clearColor(Dt,Ct,Wt,te),Qt.copy(zt))},reset:function(){$=!1,Vt=null,Qt.set(-1,0,0,0)}}}function n(){let $=!1,zt=!1,Vt=null,Qt=null,Dt=null;return{setReversed:function(Ct){if(zt!==Ct){const Wt=t.get("EXT_clip_control");Ct?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),zt=Ct;const te=Dt;Dt=null,this.setClear(te)}},getReversed:function(){return zt},setTest:function(Ct){Ct?Z(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(Ct){Vt!==Ct&&!$&&(s.depthMask(Ct),Vt=Ct)},setFunc:function(Ct){if(zt&&(Ct=qy[Ct]),Qt!==Ct){switch(Ct){case Sl:s.depthFunc(s.NEVER);break;case Tl:s.depthFunc(s.ALWAYS);break;case El:s.depthFunc(s.LESS);break;case Mo:s.depthFunc(s.LEQUAL);break;case Al:s.depthFunc(s.EQUAL);break;case Cl:s.depthFunc(s.GEQUAL);break;case Rl:s.depthFunc(s.GREATER);break;case Pl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Qt=Ct}},setLocked:function(Ct){$=Ct},setClear:function(Ct){Dt!==Ct&&(zt&&(Ct=1-Ct),s.clearDepth(Ct),Dt=Ct)},reset:function(){$=!1,Vt=null,Qt=null,Dt=null,zt=!1}}}function i(){let $=!1,zt=null,Vt=null,Qt=null,Dt=null,Ct=null,Wt=null,te=null,Me=null;return{setTest:function(Se){$||(Se?Z(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(Se){zt!==Se&&!$&&(s.stencilMask(Se),zt=Se)},setFunc:function(Se,vn,bn){(Vt!==Se||Qt!==vn||Dt!==bn)&&(s.stencilFunc(Se,vn,bn),Vt=Se,Qt=vn,Dt=bn)},setOp:function(Se,vn,bn){(Ct!==Se||Wt!==vn||te!==bn)&&(s.stencilOp(Se,vn,bn),Ct=Se,Wt=vn,te=bn)},setLocked:function(Se){$=Se},setClear:function(Se){Me!==Se&&(s.clearStencil(Se),Me=Se)},reset:function(){$=!1,zt=null,Vt=null,Qt=null,Dt=null,Ct=null,Wt=null,te=null,Me=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,M=null,y=null,S=null,T=null,E=new Et(0,0,0),_=0,b=!1,w=null,A=null,C=null,z=null,P=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,k=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=k>=2);let X=null,Q={};const rt=s.getParameter(s.SCISSOR_BOX),xt=s.getParameter(s.VIEWPORT),at=new Oe().fromArray(rt),St=new Oe().fromArray(xt);function Nt($,zt,Vt,Qt){const Dt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture($,Ct),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<Vt;Wt++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(zt,0,s.RGBA,1,1,Qt,0,s.RGBA,s.UNSIGNED_BYTE,Dt):s.texImage2D(zt+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Dt);return Ct}const nt={};nt[s.TEXTURE_2D]=Nt(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=Nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=Nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=Nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),r.setFunc(Mo),yt(!1),W(eu),Z(s.CULL_FACE),bt(ts);function Z($){h[$]!==!0&&(s.enable($),h[$]=!0)}function ct($){h[$]!==!1&&(s.disable($),h[$]=!1)}function Mt($,zt){return u[$]!==zt?(s.bindFramebuffer($,zt),u[$]=zt,$===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=zt),$===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=zt),!0):!1}function vt($,zt){let Vt=d,Qt=!1;if($){Vt=f.get(zt),Vt===void 0&&(Vt=[],f.set(zt,Vt));const Dt=$.textures;if(Vt.length!==Dt.length||Vt[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Wt=Dt.length;Ct<Wt;Ct++)Vt[Ct]=s.COLOR_ATTACHMENT0+Ct;Vt.length=Dt.length,Qt=!0}}else Vt[0]!==s.BACK&&(Vt[0]=s.BACK,Qt=!0);Qt&&s.drawBuffers(Vt)}function Bt($){return g!==$?(s.useProgram($),g=$,!0):!1}const Ht={[Rs]:s.FUNC_ADD,[z0]:s.FUNC_SUBTRACT,[F0]:s.FUNC_REVERSE_SUBTRACT};Ht[O0]=s.MIN,Ht[k0]=s.MAX;const Y={[B0]:s.ZERO,[H0]:s.ONE,[G0]:s.SRC_COLOR,[bl]:s.SRC_ALPHA,[j0]:s.SRC_ALPHA_SATURATE,[q0]:s.DST_COLOR,[W0]:s.DST_ALPHA,[V0]:s.ONE_MINUS_SRC_COLOR,[wl]:s.ONE_MINUS_SRC_ALPHA,[Y0]:s.ONE_MINUS_DST_COLOR,[X0]:s.ONE_MINUS_DST_ALPHA,[K0]:s.CONSTANT_COLOR,[$0]:s.ONE_MINUS_CONSTANT_COLOR,[Z0]:s.CONSTANT_ALPHA,[J0]:s.ONE_MINUS_CONSTANT_ALPHA};function bt($,zt,Vt,Qt,Dt,Ct,Wt,te,Me,Se){if($===ts){x===!0&&(ct(s.BLEND),x=!1);return}if(x===!1&&(Z(s.BLEND),x=!0),$!==U0){if($!==p||Se!==b){if((m!==Rs||y!==Rs)&&(s.blendEquation(s.FUNC_ADD),m=Rs,y=Rs),Se)switch($){case go:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case en:s.blendFunc(s.ONE,s.ONE);break;case nu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case iu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case go:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case en:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,M=null,S=null,T=null,E.set(0,0,0),_=0,p=$,b=Se}return}Dt=Dt||zt,Ct=Ct||Vt,Wt=Wt||Qt,(zt!==m||Dt!==y)&&(s.blendEquationSeparate(Ht[zt],Ht[Dt]),m=zt,y=Dt),(Vt!==v||Qt!==M||Ct!==S||Wt!==T)&&(s.blendFuncSeparate(Y[Vt],Y[Qt],Y[Ct],Y[Wt]),v=Vt,M=Qt,S=Ct,T=Wt),(te.equals(E)===!1||Me!==_)&&(s.blendColor(te.r,te.g,te.b,Me),E.copy(te),_=Me),p=$,b=!1}function _t($,zt){$.side===we?ct(s.CULL_FACE):Z(s.CULL_FACE);let Vt=$.side===kn;zt&&(Vt=!Vt),yt(Vt),$.blending===go&&$.transparent===!1?bt(ts):bt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),o.setMask($.colorWrite);const Qt=$.stencilWrite;a.setTest(Qt),Qt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),G($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt($){w!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),w=$)}function W($){$!==L0?(Z(s.CULL_FACE),$!==A&&($===eu?s.cullFace(s.BACK):$===N0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),A=$}function O($){$!==C&&(I&&s.lineWidth($),C=$)}function G($,zt,Vt){$?(Z(s.POLYGON_OFFSET_FILL),(z!==zt||P!==Vt)&&(s.polygonOffset(zt,Vt),z=zt,P=Vt)):ct(s.POLYGON_OFFSET_FILL)}function K($){$?Z(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function ht($){$===void 0&&($=s.TEXTURE0+q-1),X!==$&&(s.activeTexture($),X=$)}function ut($,zt,Vt){Vt===void 0&&(X===null?Vt=s.TEXTURE0+q-1:Vt=X);let Qt=Q[Vt];Qt===void 0&&(Qt={type:void 0,texture:void 0},Q[Vt]=Qt),(Qt.type!==$||Qt.texture!==zt)&&(X!==Vt&&(s.activeTexture(Vt),X=Vt),s.bindTexture($,zt||nt[$]),Qt.type=$,Qt.texture=zt)}function U(){const $=Q[X];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function it(){try{s.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{s.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{s.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{s.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ut(){try{s.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function $t(){try{s.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function he(){try{s.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt(){try{s.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function qt($){at.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),at.copy($))}function fe($){St.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),St.copy($))}function oe($,zt){let Vt=c.get(zt);Vt===void 0&&(Vt=new WeakMap,c.set(zt,Vt));let Qt=Vt.get($);Qt===void 0&&(Qt=s.getUniformBlockIndex(zt,$.name),Vt.set($,Qt))}function Yt($,zt){const Qt=c.get(zt).get($);l.get(zt)!==Qt&&(s.uniformBlockBinding(zt,Qt,$.__bindingPointIndex),l.set(zt,Qt))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,Q={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,M=null,y=null,S=null,T=null,E=new Et(0,0,0),_=0,b=!1,w=null,A=null,C=null,z=null,P=null,at.set(0,0,s.canvas.width,s.canvas.height),St.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Z,disable:ct,bindFramebuffer:Mt,drawBuffers:vt,useProgram:Bt,setBlending:bt,setMaterial:_t,setFlipSided:yt,setCullFace:W,setLineWidth:O,setPolygonOffset:G,setScissorTest:K,activeTexture:ht,bindTexture:ut,unbindTexture:U,compressedTexImage2D:R,compressedTexImage3D:it,texImage2D:he,texImage3D:Lt,updateUBOMapping:oe,uniformBlockBinding:Yt,texStorage2D:Ut,texStorage3D:$t,texSubImage2D:ft,texSubImage3D:At,compressedTexSubImage2D:wt,compressedTexSubImage3D:Kt,scissor:qt,viewport:fe,reset:ce}}function jy(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,R){return d?new OffscreenCanvas(U,R):Cr("canvas")}function x(U,R,it){let ft=1;const At=ut(U);if((At.width>it||At.height>it)&&(ft=it/Math.max(At.width,At.height)),ft<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const wt=Math.floor(ft*At.width),Kt=Math.floor(ft*At.height);u===void 0&&(u=g(wt,Kt));const Ut=R?g(wt,Kt):u;return Ut.width=wt,Ut.height=Kt,Ut.getContext("2d").drawImage(U,0,0,wt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+wt+"x"+Kt+")."),Ut}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),U;return U}function p(U){return U.generateMipmaps}function m(U){s.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(U,R,it,ft,At=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let wt=R;if(R===s.RED&&(it===s.FLOAT&&(wt=s.R32F),it===s.HALF_FLOAT&&(wt=s.R16F),it===s.UNSIGNED_BYTE&&(wt=s.R8)),R===s.RED_INTEGER&&(it===s.UNSIGNED_BYTE&&(wt=s.R8UI),it===s.UNSIGNED_SHORT&&(wt=s.R16UI),it===s.UNSIGNED_INT&&(wt=s.R32UI),it===s.BYTE&&(wt=s.R8I),it===s.SHORT&&(wt=s.R16I),it===s.INT&&(wt=s.R32I)),R===s.RG&&(it===s.FLOAT&&(wt=s.RG32F),it===s.HALF_FLOAT&&(wt=s.RG16F),it===s.UNSIGNED_BYTE&&(wt=s.RG8)),R===s.RG_INTEGER&&(it===s.UNSIGNED_BYTE&&(wt=s.RG8UI),it===s.UNSIGNED_SHORT&&(wt=s.RG16UI),it===s.UNSIGNED_INT&&(wt=s.RG32UI),it===s.BYTE&&(wt=s.RG8I),it===s.SHORT&&(wt=s.RG16I),it===s.INT&&(wt=s.RG32I)),R===s.RGB_INTEGER&&(it===s.UNSIGNED_BYTE&&(wt=s.RGB8UI),it===s.UNSIGNED_SHORT&&(wt=s.RGB16UI),it===s.UNSIGNED_INT&&(wt=s.RGB32UI),it===s.BYTE&&(wt=s.RGB8I),it===s.SHORT&&(wt=s.RGB16I),it===s.INT&&(wt=s.RGB32I)),R===s.RGBA_INTEGER&&(it===s.UNSIGNED_BYTE&&(wt=s.RGBA8UI),it===s.UNSIGNED_SHORT&&(wt=s.RGBA16UI),it===s.UNSIGNED_INT&&(wt=s.RGBA32UI),it===s.BYTE&&(wt=s.RGBA8I),it===s.SHORT&&(wt=s.RGBA16I),it===s.INT&&(wt=s.RGBA32I)),R===s.RGB&&(it===s.UNSIGNED_INT_5_9_9_9_REV&&(wt=s.RGB9_E5),it===s.UNSIGNED_INT_10F_11F_11F_REV&&(wt=s.R11F_G11F_B10F)),R===s.RGBA){const Kt=At?Za:De.getTransfer(ft);it===s.FLOAT&&(wt=s.RGBA32F),it===s.HALF_FLOAT&&(wt=s.RGBA16F),it===s.UNSIGNED_BYTE&&(wt=Kt===Ge?s.SRGB8_ALPHA8:s.RGBA8),it===s.UNSIGNED_SHORT_4_4_4_4&&(wt=s.RGBA4),it===s.UNSIGNED_SHORT_5_5_5_1&&(wt=s.RGB5_A1)}return(wt===s.R16F||wt===s.R32F||wt===s.RG16F||wt===s.RG32F||wt===s.RGBA16F||wt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function y(U,R){let it;return U?R===null||R===Us||R===wr?it=s.DEPTH24_STENCIL8:R===ui?it=s.DEPTH32F_STENCIL8:R===br&&(it=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Us||R===wr?it=s.DEPTH_COMPONENT24:R===ui?it=s.DEPTH_COMPONENT32F:R===br&&(it=s.DEPTH_COMPONENT16),it}function S(U,R){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ln&&U.minFilter!==In?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function T(U){const R=U.target;R.removeEventListener("dispose",T),_(R),R.isVideoTexture&&h.delete(R)}function E(U){const R=U.target;R.removeEventListener("dispose",E),w(R)}function _(U){const R=n.get(U);if(R.__webglInit===void 0)return;const it=U.source,ft=f.get(it);if(ft){const At=ft[R.__cacheKey];At.usedTimes--,At.usedTimes===0&&b(U),Object.keys(ft).length===0&&f.delete(it)}n.remove(U)}function b(U){const R=n.get(U);s.deleteTexture(R.__webglTexture);const it=U.source,ft=f.get(it);delete ft[R.__cacheKey],r.memory.textures--}function w(U){const R=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(R.__webglFramebuffer[ft]))for(let At=0;At<R.__webglFramebuffer[ft].length;At++)s.deleteFramebuffer(R.__webglFramebuffer[ft][At]);else s.deleteFramebuffer(R.__webglFramebuffer[ft]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ft])}else{if(Array.isArray(R.__webglFramebuffer))for(let ft=0;ft<R.__webglFramebuffer.length;ft++)s.deleteFramebuffer(R.__webglFramebuffer[ft]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ft=0;ft<R.__webglColorRenderbuffer.length;ft++)R.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ft]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const it=U.textures;for(let ft=0,At=it.length;ft<At;ft++){const wt=n.get(it[ft]);wt.__webglTexture&&(s.deleteTexture(wt.__webglTexture),r.memory.textures--),n.remove(it[ft])}n.remove(U)}let A=0;function C(){A=0}function z(){const U=A;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),A+=1,U}function P(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function q(U,R){const it=n.get(U);if(U.isVideoTexture&&K(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&it.__version!==U.version){const ft=U.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(it,U,R);return}}else U.isExternalTexture&&(it.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,it.__webglTexture,s.TEXTURE0+R)}function I(U,R){const it=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){nt(it,U,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,it.__webglTexture,s.TEXTURE0+R)}function k(U,R){const it=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){nt(it,U,R);return}e.bindTexture(s.TEXTURE_3D,it.__webglTexture,s.TEXTURE0+R)}function B(U,R){const it=n.get(U);if(U.version>0&&it.__version!==U.version){Z(it,U,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture,s.TEXTURE0+R)}const X={[ns]:s.REPEAT,[Zi]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},Q={[Ln]:s.NEAREST,[Md]:s.NEAREST_MIPMAP_NEAREST,[ar]:s.NEAREST_MIPMAP_LINEAR,[In]:s.LINEAR,[Ha]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},rt={[rp]:s.NEVER,[fp]:s.ALWAYS,[ap]:s.LESS,[Id]:s.LEQUAL,[cp]:s.EQUAL,[up]:s.GEQUAL,[lp]:s.GREATER,[hp]:s.NOTEQUAL};function xt(U,R){if(R.type===ui&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===In||R.magFilter===Ha||R.magFilter===ar||R.magFilter===Ui||R.minFilter===In||R.minFilter===Ha||R.minFilter===ar||R.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,X[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,X[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,X[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,Q[R.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,Q[R.minFilter]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,rt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ln||R.minFilter!==ar&&R.minFilter!==Ui||R.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function at(U,R){let it=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",T));const ft=R.source;let At=f.get(ft);At===void 0&&(At={},f.set(ft,At));const wt=P(R);if(wt!==U.__cacheKey){At[wt]===void 0&&(At[wt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,it=!0),At[wt].usedTimes++;const Kt=At[U.__cacheKey];Kt!==void 0&&(At[U.__cacheKey].usedTimes--,Kt.usedTimes===0&&b(R)),U.__cacheKey=wt,U.__webglTexture=At[wt].texture}return it}function St(U,R,it){return Math.floor(Math.floor(U/it)/R)}function Nt(U,R,it,ft){const wt=U.updateRanges;if(wt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,it,ft,R.data);else{wt.sort((Lt,qt)=>Lt.start-qt.start);let Kt=0;for(let Lt=1;Lt<wt.length;Lt++){const qt=wt[Kt],fe=wt[Lt],oe=qt.start+qt.count,Yt=St(fe.start,R.width,4),ce=St(qt.start,R.width,4);fe.start<=oe+1&&Yt===ce&&St(fe.start+fe.count-1,R.width,4)===Yt?qt.count=Math.max(qt.count,fe.start+fe.count-qt.start):(++Kt,wt[Kt]=fe)}wt.length=Kt+1;const Ut=s.getParameter(s.UNPACK_ROW_LENGTH),$t=s.getParameter(s.UNPACK_SKIP_PIXELS),he=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let Lt=0,qt=wt.length;Lt<qt;Lt++){const fe=wt[Lt],oe=Math.floor(fe.start/4),Yt=Math.ceil(fe.count/4),ce=oe%R.width,$=Math.floor(oe/R.width),zt=Yt,Vt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,$),e.texSubImage2D(s.TEXTURE_2D,0,ce,$,zt,Vt,it,ft,R.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ut),s.pixelStorei(s.UNPACK_SKIP_PIXELS,$t),s.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function nt(U,R,it){let ft=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ft=s.TEXTURE_3D);const At=at(U,R),wt=R.source;e.bindTexture(ft,U.__webglTexture,s.TEXTURE0+it);const Kt=n.get(wt);if(wt.version!==Kt.__version||At===!0){e.activeTexture(s.TEXTURE0+it);const Ut=De.getPrimaries(De.workingColorSpace),$t=R.colorSpace===Ki?null:De.getPrimaries(R.colorSpace),he=R.colorSpace===Ki||Ut===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Lt=x(R.image,!1,i.maxTextureSize);Lt=ht(R,Lt);const qt=o.convert(R.format,R.colorSpace),fe=o.convert(R.type);let oe=M(R.internalFormat,qt,fe,R.colorSpace,R.isVideoTexture);xt(ft,R);let Yt;const ce=R.mipmaps,$=R.isVideoTexture!==!0,zt=Kt.__version===void 0||At===!0,Vt=wt.dataReady,Qt=S(R,Lt);if(R.isDepthTexture)oe=y(R.format===Tr,R.type),zt&&($?e.texStorage2D(s.TEXTURE_2D,1,oe,Lt.width,Lt.height):e.texImage2D(s.TEXTURE_2D,0,oe,Lt.width,Lt.height,0,qt,fe,null));else if(R.isDataTexture)if(ce.length>0){$&&zt&&e.texStorage2D(s.TEXTURE_2D,Qt,oe,ce[0].width,ce[0].height);for(let Dt=0,Ct=ce.length;Dt<Ct;Dt++)Yt=ce[Dt],$?Vt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,Yt.width,Yt.height,qt,fe,Yt.data):e.texImage2D(s.TEXTURE_2D,Dt,oe,Yt.width,Yt.height,0,qt,fe,Yt.data);R.generateMipmaps=!1}else $?(zt&&e.texStorage2D(s.TEXTURE_2D,Qt,oe,Lt.width,Lt.height),Vt&&Nt(R,Lt,qt,fe)):e.texImage2D(s.TEXTURE_2D,0,oe,Lt.width,Lt.height,0,qt,fe,Lt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){$&&zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,oe,ce[0].width,ce[0].height,Lt.depth);for(let Dt=0,Ct=ce.length;Dt<Ct;Dt++)if(Yt=ce[Dt],R.format!==On)if(qt!==null)if($){if(Vt)if(R.layerUpdates.size>0){const Wt=Ju(Yt.width,Yt.height,R.format,R.type);for(const te of R.layerUpdates){const Me=Yt.data.subarray(te*Wt/Yt.data.BYTES_PER_ELEMENT,(te+1)*Wt/Yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,te,Yt.width,Yt.height,1,qt,Me)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,Yt.width,Yt.height,Lt.depth,qt,Yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Dt,oe,Yt.width,Yt.height,Lt.depth,0,Yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,Yt.width,Yt.height,Lt.depth,qt,fe,Yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Dt,oe,Yt.width,Yt.height,Lt.depth,0,qt,fe,Yt.data)}else{$&&zt&&e.texStorage2D(s.TEXTURE_2D,Qt,oe,ce[0].width,ce[0].height);for(let Dt=0,Ct=ce.length;Dt<Ct;Dt++)Yt=ce[Dt],R.format!==On?qt!==null?$?Vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Dt,0,0,Yt.width,Yt.height,qt,Yt.data):e.compressedTexImage2D(s.TEXTURE_2D,Dt,oe,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Vt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,Yt.width,Yt.height,qt,fe,Yt.data):e.texImage2D(s.TEXTURE_2D,Dt,oe,Yt.width,Yt.height,0,qt,fe,Yt.data)}else if(R.isDataArrayTexture)if($){if(zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,oe,Lt.width,Lt.height,Lt.depth),Vt)if(R.layerUpdates.size>0){const Dt=Ju(Lt.width,Lt.height,R.format,R.type);for(const Ct of R.layerUpdates){const Wt=Lt.data.subarray(Ct*Dt/Lt.data.BYTES_PER_ELEMENT,(Ct+1)*Dt/Lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,Lt.width,Lt.height,1,qt,fe,Wt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,qt,fe,Lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,oe,Lt.width,Lt.height,Lt.depth,0,qt,fe,Lt.data);else if(R.isData3DTexture)$?(zt&&e.texStorage3D(s.TEXTURE_3D,Qt,oe,Lt.width,Lt.height,Lt.depth),Vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,qt,fe,Lt.data)):e.texImage3D(s.TEXTURE_3D,0,oe,Lt.width,Lt.height,Lt.depth,0,qt,fe,Lt.data);else if(R.isFramebufferTexture){if(zt)if($)e.texStorage2D(s.TEXTURE_2D,Qt,oe,Lt.width,Lt.height);else{let Dt=Lt.width,Ct=Lt.height;for(let Wt=0;Wt<Qt;Wt++)e.texImage2D(s.TEXTURE_2D,Wt,oe,Dt,Ct,0,qt,fe,null),Dt>>=1,Ct>>=1}}else if(ce.length>0){if($&&zt){const Dt=ut(ce[0]);e.texStorage2D(s.TEXTURE_2D,Qt,oe,Dt.width,Dt.height)}for(let Dt=0,Ct=ce.length;Dt<Ct;Dt++)Yt=ce[Dt],$?Vt&&e.texSubImage2D(s.TEXTURE_2D,Dt,0,0,qt,fe,Yt):e.texImage2D(s.TEXTURE_2D,Dt,oe,qt,fe,Yt);R.generateMipmaps=!1}else if($){if(zt){const Dt=ut(Lt);e.texStorage2D(s.TEXTURE_2D,Qt,oe,Dt.width,Dt.height)}Vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,qt,fe,Lt)}else e.texImage2D(s.TEXTURE_2D,0,oe,qt,fe,Lt);p(R)&&m(ft),Kt.__version=wt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Z(U,R,it){if(R.image.length!==6)return;const ft=at(U,R),At=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+it);const wt=n.get(At);if(At.version!==wt.__version||ft===!0){e.activeTexture(s.TEXTURE0+it);const Kt=De.getPrimaries(De.workingColorSpace),Ut=R.colorSpace===Ki?null:De.getPrimaries(R.colorSpace),$t=R.colorSpace===Ki||Kt===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);const he=R.isCompressedTexture||R.image[0].isCompressedTexture,Lt=R.image[0]&&R.image[0].isDataTexture,qt=[];for(let Ct=0;Ct<6;Ct++)!he&&!Lt?qt[Ct]=x(R.image[Ct],!0,i.maxCubemapSize):qt[Ct]=Lt?R.image[Ct].image:R.image[Ct],qt[Ct]=ht(R,qt[Ct]);const fe=qt[0],oe=o.convert(R.format,R.colorSpace),Yt=o.convert(R.type),ce=M(R.internalFormat,oe,Yt,R.colorSpace),$=R.isVideoTexture!==!0,zt=wt.__version===void 0||ft===!0,Vt=At.dataReady;let Qt=S(R,fe);xt(s.TEXTURE_CUBE_MAP,R);let Dt;if(he){$&&zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,ce,fe.width,fe.height);for(let Ct=0;Ct<6;Ct++){Dt=qt[Ct].mipmaps;for(let Wt=0;Wt<Dt.length;Wt++){const te=Dt[Wt];R.format!==On?oe!==null?$?Vt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt,0,0,te.width,te.height,oe,te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt,ce,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt,0,0,te.width,te.height,oe,Yt,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt,ce,te.width,te.height,0,oe,Yt,te.data)}}}else{if(Dt=R.mipmaps,$&&zt){Dt.length>0&&Qt++;const Ct=ut(qt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,ce,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Lt){$?Vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,qt[Ct].width,qt[Ct].height,oe,Yt,qt[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,ce,qt[Ct].width,qt[Ct].height,0,oe,Yt,qt[Ct].data);for(let Wt=0;Wt<Dt.length;Wt++){const Me=Dt[Wt].image[Ct].image;$?Vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt+1,0,0,Me.width,Me.height,oe,Yt,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt+1,ce,Me.width,Me.height,0,oe,Yt,Me.data)}}else{$?Vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,oe,Yt,qt[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,ce,oe,Yt,qt[Ct]);for(let Wt=0;Wt<Dt.length;Wt++){const te=Dt[Wt];$?Vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt+1,0,0,oe,Yt,te.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt+1,ce,oe,Yt,te.image[Ct])}}}p(R)&&m(s.TEXTURE_CUBE_MAP),wt.__version=At.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function ct(U,R,it,ft,At,wt){const Kt=o.convert(it.format,it.colorSpace),Ut=o.convert(it.type),$t=M(it.internalFormat,Kt,Ut,it.colorSpace),he=n.get(R),Lt=n.get(it);if(Lt.__renderTarget=R,!he.__hasExternalTextures){const qt=Math.max(1,R.width>>wt),fe=Math.max(1,R.height>>wt);At===s.TEXTURE_3D||At===s.TEXTURE_2D_ARRAY?e.texImage3D(At,wt,$t,qt,fe,R.depth,0,Kt,Ut,null):e.texImage2D(At,wt,$t,qt,fe,0,Kt,Ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),G(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,At,Lt.__webglTexture,0,O(R)):(At===s.TEXTURE_2D||At>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,At,Lt.__webglTexture,wt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(U,R,it){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){const ft=R.depthTexture,At=ft&&ft.isDepthTexture?ft.type:null,wt=y(R.stencilBuffer,At),Kt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=O(R);G(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut,wt,R.width,R.height):it?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,wt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,wt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Kt,s.RENDERBUFFER,U)}else{const ft=R.textures;for(let At=0;At<ft.length;At++){const wt=ft[At],Kt=o.convert(wt.format,wt.colorSpace),Ut=o.convert(wt.type),$t=M(wt.internalFormat,Kt,Ut,wt.colorSpace),he=O(R);it&&G(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,$t,R.width,R.height):G(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,$t,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,$t,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=n.get(R.depthTexture);ft.__renderTarget=R,(!ft.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),q(R.depthTexture,0);const At=ft.__webglTexture,wt=O(R);if(R.depthTexture.format===Sr)G(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,At,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,At,0);else if(R.depthTexture.format===Tr)G(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,At,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function Bt(U){const R=n.get(U),it=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const ft=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ft){const At=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ft.removeEventListener("dispose",At)};ft.addEventListener("dispose",At),R.__depthDisposeCallback=At}R.__boundDepthTexture=ft}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const ft=U.texture.mipmaps;ft&&ft.length>0?vt(R.__webglFramebuffer[0],U):vt(R.__webglFramebuffer,U)}else if(it){R.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ft]),R.__webglDepthbuffer[ft]===void 0)R.__webglDepthbuffer[ft]=s.createRenderbuffer(),Mt(R.__webglDepthbuffer[ft],U,!1);else{const At=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,wt)}}else{const ft=U.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Mt(R.__webglDepthbuffer,U,!1);else{const At=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,wt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(U,R,it){const ft=n.get(U);R!==void 0&&ct(ft.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),it!==void 0&&Bt(U)}function Y(U){const R=U.texture,it=n.get(U),ft=n.get(R);U.addEventListener("dispose",E);const At=U.textures,wt=U.isWebGLCubeRenderTarget===!0,Kt=At.length>1;if(Kt||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=R.version,r.memory.textures++),wt){it.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer[Ut]=[];for(let $t=0;$t<R.mipmaps.length;$t++)it.__webglFramebuffer[Ut][$t]=s.createFramebuffer()}else it.__webglFramebuffer[Ut]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ut=0;Ut<R.mipmaps.length;Ut++)it.__webglFramebuffer[Ut]=s.createFramebuffer()}else it.__webglFramebuffer=s.createFramebuffer();if(Kt)for(let Ut=0,$t=At.length;Ut<$t;Ut++){const he=n.get(At[Ut]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),r.memory.textures++)}if(U.samples>0&&G(U)===!1){it.__webglMultisampledFramebuffer=s.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ut=0;Ut<At.length;Ut++){const $t=At[Ut];it.__webglColorRenderbuffer[Ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,it.__webglColorRenderbuffer[Ut]);const he=o.convert($t.format,$t.colorSpace),Lt=o.convert($t.type),qt=M($t.internalFormat,he,Lt,$t.colorSpace,U.isXRRenderTarget===!0),fe=O(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,qt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.RENDERBUFFER,it.__webglColorRenderbuffer[Ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(it.__webglDepthRenderbuffer=s.createRenderbuffer(),Mt(it.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(wt){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),xt(s.TEXTURE_CUBE_MAP,R);for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0)for(let $t=0;$t<R.mipmaps.length;$t++)ct(it.__webglFramebuffer[Ut][$t],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,$t);else ct(it.__webglFramebuffer[Ut],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);p(R)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let Ut=0,$t=At.length;Ut<$t;Ut++){const he=At[Ut],Lt=n.get(he);let qt=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(qt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(qt,Lt.__webglTexture),xt(qt,he),ct(it.__webglFramebuffer,U,he,s.COLOR_ATTACHMENT0+Ut,qt,0),p(he)&&m(qt)}e.unbindTexture()}else{let Ut=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ut=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ut,ft.__webglTexture),xt(Ut,R),R.mipmaps&&R.mipmaps.length>0)for(let $t=0;$t<R.mipmaps.length;$t++)ct(it.__webglFramebuffer[$t],U,R,s.COLOR_ATTACHMENT0,Ut,$t);else ct(it.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,Ut,0);p(R)&&m(Ut),e.unbindTexture()}U.depthBuffer&&Bt(U)}function bt(U){const R=U.textures;for(let it=0,ft=R.length;it<ft;it++){const At=R[it];if(p(At)){const wt=v(U),Kt=n.get(At).__webglTexture;e.bindTexture(wt,Kt),m(wt),e.unbindTexture()}}}const _t=[],yt=[];function W(U){if(U.samples>0){if(G(U)===!1){const R=U.textures,it=U.width,ft=U.height;let At=s.COLOR_BUFFER_BIT;const wt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Kt=n.get(U),Ut=R.length>1;if(Ut)for(let he=0;he<R.length;he++)e.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);const $t=U.texture.mipmaps;$t&&$t.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let he=0;he<R.length;he++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(At|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(At|=s.STENCIL_BUFFER_BIT)),Ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Kt.__webglColorRenderbuffer[he]);const Lt=n.get(R[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,it,ft,0,0,it,ft,At,s.NEAREST),l===!0&&(_t.length=0,yt.length=0,_t.push(s.COLOR_ATTACHMENT0+he),U.depthBuffer&&U.resolveDepthBuffer===!1&&(_t.push(wt),yt.push(wt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,yt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ut)for(let he=0;he<R.length;he++){e.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,Kt.__webglColorRenderbuffer[he]);const Lt=n.get(R[he]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function O(U){return Math.min(i.maxSamples,U.samples)}function G(U){const R=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function K(U){const R=r.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function ht(U,R){const it=U.colorSpace,ft=U.format,At=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||it!==Hn&&it!==Ki&&(De.getTransfer(it)===Ge?(ft!==On||At!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),R}function ut(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=C,this.setTexture2D=q,this.setTexture2DArray=I,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=Ht,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=G}function Ky(s,t){function e(n,i=Ki){let o;const r=De.getTransfer(i);if(n===ki)return s.UNSIGNED_BYTE;if(n===Eh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ah)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===_d)return s.BYTE;if(n===bd)return s.SHORT;if(n===br)return s.UNSIGNED_SHORT;if(n===Th)return s.INT;if(n===Us)return s.UNSIGNED_INT;if(n===ui)return s.FLOAT;if(n===Oi)return s.HALF_FLOAT;if(n===Td)return s.ALPHA;if(n===Ed)return s.RGB;if(n===On)return s.RGBA;if(n===Sr)return s.DEPTH_COMPONENT;if(n===Tr)return s.DEPTH_STENCIL;if(n===lc)return s.RED;if(n===Ch)return s.RED_INTEGER;if(n===Ad)return s.RG;if(n===Rh)return s.RG_INTEGER;if(n===Ph)return s.RGBA_INTEGER;if(n===Ga||n===Va||n===Wa||n===Xa)if(r===Ge)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ga)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ga)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Dl||n===Ul||n===zl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Nl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===kl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Fl||n===Ol)return r===Ge?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===kl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===jl||n===Kl||n===$l||n===Zl||n===Jl||n===Ql)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Bl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===eh||n===nh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===th)return r===Ge?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===sh||n===oh||n===rh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ih)return o.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const $y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`;class Jy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:$y,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qy extends Uo{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Jy,m={},v=e.getContextAttributes();let M=null,y=null;const S=[],T=[],E=new Rt;let _=null;const b=new zn;b.viewport=new Oe;const w=new zn;w.viewport=new Oe;const A=[b,w],C=new hg;let z=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Z=S[nt];return Z===void 0&&(Z=new Vc,S[nt]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(nt){let Z=S[nt];return Z===void 0&&(Z=new Vc,S[nt]=Z),Z.getGripSpace()},this.getHand=function(nt){let Z=S[nt];return Z===void 0&&(Z=new Vc,S[nt]=Z),Z.getHandSpace()};function q(nt){const Z=T.indexOf(nt.inputSource);if(Z===-1)return;const ct=S[Z];ct!==void 0&&(ct.update(nt.inputSource,nt.frame,c||r),ct.dispatchEvent({type:nt.type,data:nt.inputSource}))}function I(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",k);for(let nt=0;nt<S.length;nt++){const Z=T[nt];Z!==null&&(T[nt]=null,S[nt].disconnect(Z))}z=null,P=null,p.reset();for(const nt in m)delete m[nt];t.setRenderTarget(M),d=null,f=null,u=null,i=null,y=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",I),i.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Mt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=v.stencil?Tr:Sr,Mt=v.stencil?wr:Us);const Bt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:o};u=this.getBinding(),f=u.createProjectionLayer(Bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new di(f.textureWidth,f.textureHeight,{format:On,type:ki,depthTexture:new Xd(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new di(d.framebufferWidth,d.framebufferHeight,{format:On,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(nt){for(let Z=0;Z<nt.removed.length;Z++){const ct=nt.removed[Z],Mt=T.indexOf(ct);Mt>=0&&(T[Mt]=null,S[Mt].disconnect(ct))}for(let Z=0;Z<nt.added.length;Z++){const ct=nt.added[Z];let Mt=T.indexOf(ct);if(Mt===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=T.length){T.push(ct),Mt=Bt;break}else if(T[Bt]===null){T[Bt]=ct,Mt=Bt;break}if(Mt===-1)break}const vt=S[Mt];vt&&vt.connect(ct)}}const B=new L,X=new L;function Q(nt,Z,ct){B.setFromMatrixPosition(Z.matrixWorld),X.setFromMatrixPosition(ct.matrixWorld);const Mt=B.distanceTo(X),vt=Z.projectionMatrix.elements,Bt=ct.projectionMatrix.elements,Ht=vt[14]/(vt[10]-1),Y=vt[14]/(vt[10]+1),bt=(vt[9]+1)/vt[5],_t=(vt[9]-1)/vt[5],yt=(vt[8]-1)/vt[0],W=(Bt[8]+1)/Bt[0],O=Ht*yt,G=Ht*W,K=Mt/(-yt+W),ht=K*-yt;if(Z.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ht),nt.translateZ(K),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),vt[10]===-1)nt.projectionMatrix.copy(Z.projectionMatrix),nt.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ut=Ht+K,U=Y+K,R=O-ht,it=G+(Mt-ht),ft=bt*Y/U*ut,At=_t*Y/U*ut;nt.projectionMatrix.makePerspective(R,it,ft,At,ut,U),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function rt(nt,Z){Z===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Z.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let Z=nt.near,ct=nt.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),C.near=w.near=b.near=Z,C.far=w.far=b.far=ct,(z!==C.near||P!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,P=C.far),C.layers.mask=nt.layers.mask|6,b.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;const Mt=nt.parent,vt=C.cameras;rt(C,Mt);for(let Bt=0;Bt<vt.length;Bt++)rt(vt[Bt],Mt);vt.length===2?Q(C,b,w):C.projectionMatrix.copy(b.projectionMatrix),xt(nt,C,Mt)};function xt(nt,Z,ct){ct===null?nt.matrix.copy(Z.matrixWorld):(nt.matrix.copy(ct.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Z.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Z.projectionMatrix),nt.projectionMatrixInverse.copy(Z.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=wo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(nt){return m[nt]};let at=null;function St(nt,Z){if(h=Z.getViewerPose(c||r),g=Z,h!==null){const ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Mt=!1;ct.length!==C.cameras.length&&(C.cameras.length=0,Mt=!0);for(let Y=0;Y<ct.length;Y++){const bt=ct[Y];let _t=null;if(d!==null)_t=d.getViewport(bt);else{const W=u.getViewSubImage(f,bt);_t=W.viewport,Y===0&&(t.setRenderTargetTextures(y,W.colorTexture,W.depthStencilTexture),t.setRenderTarget(y))}let yt=A[Y];yt===void 0&&(yt=new zn,yt.layers.enable(Y),yt.viewport=new Oe,A[Y]=yt),yt.matrix.fromArray(bt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(bt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(_t.x,_t.y,_t.width,_t.height),Y===0&&(C.matrix.copy(yt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Mt===!0&&C.cameras.push(yt)}const vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Y=u.getDepthInformation(ct[0]);Y&&Y.isValid&&Y.texture&&p.init(Y,i.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Y=0;Y<ct.length;Y++){const bt=ct[Y].camera;if(bt){let _t=m[bt];_t||(_t=new qd,m[bt]=_t);const yt=u.getCameraImage(bt);_t.sourceTexture=yt}}}}for(let ct=0;ct<S.length;ct++){const Mt=T[ct],vt=S[ct];Mt!==null&&vt!==void 0&&vt.update(Mt,Z,c||r)}at&&at(nt,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Nt=new a0;Nt.setAnimationLoop(St),this.setAnimationLoop=function(nt){at=nt},this.dispose=function(){}}}const ws=new dn,tM=new de;function eM(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Od(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===kn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===kn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),p.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(ws)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nM(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const y=M.program;n.uniformBlockBinding(v,y)}function c(v,M){let y=i[v.id];y===void 0&&(g(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",p));const S=M.program;n.updateUBOMapping(v,S);const T=t.render.frame;o[v.id]!==T&&(f(v),o[v.id]=T)}function h(v){const M=u();v.__bindingPointIndex=M;const y=s.createBuffer(),S=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=i[v.id],y=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,E=y.length;T<E;T++){const _=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,w=_.length;b<w;b++){const A=_[b];if(d(A,T,b,S)===!0){const C=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let P=0;for(let q=0;q<z.length;q++){const I=z[q],k=x(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,C+P,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):(I.toArray(A.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,M,y,S){const T=v.value,E=M+"_"+y;if(S[E]===void 0)return typeof T=="number"||typeof T=="boolean"?S[E]=T:S[E]=T.clone(),!0;{const _=S[E];if(typeof T=="number"||typeof T=="boolean"){if(_!==T)return S[E]=T,!0}else if(_.equals(T)===!1)return _.copy(T),!0}return!1}function g(v){const M=v.uniforms;let y=0;const S=16;for(let E=0,_=M.length;E<_;E++){const b=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,A=b.length;w<A;w++){const C=b[w],z=Array.isArray(C.value)?C.value:[C.value];for(let P=0,q=z.length;P<q;P++){const I=z[P],k=x(I),B=y%S,X=B%k.boundary,Q=B+X;y+=X,Q!==0&&S-Q<k.storage&&(y+=S-Q),C.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=k.storage}}}const T=y%S;return T>0&&(y+=S-T),v.__size=y,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function p(v){const M=v.target;M.removeEventListener("dispose",p);const y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete o[M.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}class iM{constructor(t={}){const{canvas:e=Rp(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let S=!1;this._outputColorSpace=Be;let T=0,E=0,_=null,b=-1,w=null;const A=new Oe,C=new Oe;let z=null;const P=new Et(0);let q=0,I=e.width,k=e.height,B=1,X=null,Q=null;const rt=new Oe(0,0,I,k),xt=new Oe(0,0,I,k);let at=!1;const St=new Uh;let Nt=!1,nt=!1;const Z=new de,ct=new L,Mt=new Oe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function Ht(){return _===null?B:1}let Y=n;function bt(F,ot){return e.getContext(F,ot)}try{const F={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bh}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),Y===null){const ot="webgl2";if(Y=bt(ot,F),Y===null)throw bt(ot)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let _t,yt,W,O,G,K,ht,ut,U,R,it,ft,At,wt,Kt,Ut,$t,he,Lt,qt,fe,oe,Yt,ce;function $(){_t=new dv(Y),_t.init(),oe=new Ky(Y,_t),yt=new rv(Y,_t,t,oe),W=new Yy(Y,_t),yt.reversedDepthBuffer&&f&&W.buffers.depth.setReversed(!0),O=new gv(Y),G=new Dy,K=new jy(Y,_t,W,G,yt,oe,O),ht=new cv(y),ut=new fv(y),U=new bg(Y),Yt=new sv(Y,U),R=new pv(Y,U,O,Yt),it=new vv(Y,R,U,O),Lt=new xv(Y,yt,K),Ut=new av(G),ft=new Ny(y,ht,ut,_t,yt,Yt,Ut),At=new eM(y,G),wt=new zy,Kt=new Gy(_t),he=new iv(y,ht,ut,W,it,d,l),$t=new Xy(y,it,yt),ce=new nM(Y,O,yt,W),qt=new ov(Y,_t,O),fe=new mv(Y,_t,O),O.programs=ft.programs,y.capabilities=yt,y.extensions=_t,y.properties=G,y.renderLists=wt,y.shadowMap=$t,y.state=W,y.info=O}$();const zt=new Qy(y,Y);this.xr=zt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const F=_t.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=_t.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(F){F!==void 0&&(B=F,this.setSize(I,k,!1))},this.getSize=function(F){return F.set(I,k)},this.setSize=function(F,ot,mt=!0){if(zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=F,k=ot,e.width=Math.floor(F*B),e.height=Math.floor(ot*B),mt===!0&&(e.style.width=F+"px",e.style.height=ot+"px"),this.setViewport(0,0,F,ot)},this.getDrawingBufferSize=function(F){return F.set(I*B,k*B).floor()},this.setDrawingBufferSize=function(F,ot,mt){I=F,k=ot,B=mt,e.width=Math.floor(F*mt),e.height=Math.floor(ot*mt),this.setViewport(0,0,F,ot)},this.getCurrentViewport=function(F){return F.copy(A)},this.getViewport=function(F){return F.copy(rt)},this.setViewport=function(F,ot,mt,gt){F.isVector4?rt.set(F.x,F.y,F.z,F.w):rt.set(F,ot,mt,gt),W.viewport(A.copy(rt).multiplyScalar(B).round())},this.getScissor=function(F){return F.copy(xt)},this.setScissor=function(F,ot,mt,gt){F.isVector4?xt.set(F.x,F.y,F.z,F.w):xt.set(F,ot,mt,gt),W.scissor(C.copy(xt).multiplyScalar(B).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(F){W.setScissorTest(at=F)},this.setOpaqueSort=function(F){X=F},this.setTransparentSort=function(F){Q=F},this.getClearColor=function(F){return F.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(F=!0,ot=!0,mt=!0){let gt=0;if(F){let D=!1;if(_!==null){const V=_.texture.format;D=V===Ph||V===Rh||V===Ch}if(D){const V=_.texture.type,N=V===ki||V===Us||V===br||V===wr||V===Eh||V===Ah,H=he.getClearColor(),j=he.getClearAlpha(),st=H.r,et=H.g,lt=H.b;N?(g[0]=st,g[1]=et,g[2]=lt,g[3]=j,Y.clearBufferuiv(Y.COLOR,0,g)):(x[0]=st,x[1]=et,x[2]=lt,x[3]=j,Y.clearBufferiv(Y.COLOR,0,x))}else gt|=Y.COLOR_BUFFER_BIT}ot&&(gt|=Y.DEPTH_BUFFER_BIT),mt&&(gt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),he.dispose(),wt.dispose(),Kt.dispose(),G.dispose(),ht.dispose(),ut.dispose(),it.dispose(),Yt.dispose(),ce.dispose(),ft.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",bn),zt.removeEventListener("sessionend",qn),ln.stop()};function Vt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Qt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const F=O.autoReset,ot=$t.enabled,mt=$t.autoUpdate,gt=$t.needsUpdate,D=$t.type;$(),O.autoReset=F,$t.enabled=ot,$t.autoUpdate=mt,$t.needsUpdate=gt,$t.type=D}function Dt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ct(F){const ot=F.target;ot.removeEventListener("dispose",Ct),Wt(ot)}function Wt(F){te(F),G.remove(F)}function te(F){const ot=G.get(F).programs;ot!==void 0&&(ot.forEach(function(mt){ft.releaseProgram(mt)}),F.isShaderMaterial&&ft.releaseShaderCache(F))}this.renderBufferDirect=function(F,ot,mt,gt,D,V){ot===null&&(ot=vt);const N=D.isMesh&&D.matrixWorld.determinant()<0,H=It(F,ot,mt,gt,D);W.setMaterial(gt,N);let j=mt.index,st=1;if(gt.wireframe===!0){if(j=R.getWireframeAttribute(mt),j===void 0)return;st=2}const et=mt.drawRange,lt=mt.attributes.position;let pt=et.start*st,Pt=(et.start+et.count)*st;V!==null&&(pt=Math.max(pt,V.start*st),Pt=Math.min(Pt,(V.start+V.count)*st)),j!==null?(pt=Math.max(pt,0),Pt=Math.min(Pt,j.count)):lt!=null&&(pt=Math.max(pt,0),Pt=Math.min(Pt,lt.count));const ee=Pt-pt;if(ee<0||ee===1/0)return;Yt.setup(D,gt,H,mt,j);let Zt,Jt=qt;if(j!==null&&(Zt=U.get(j),Jt=fe,Jt.setIndex(Zt)),D.isMesh)gt.wireframe===!0?(W.setLineWidth(gt.wireframeLinewidth*Ht()),Jt.setMode(Y.LINES)):Jt.setMode(Y.TRIANGLES);else if(D.isLine){let kt=gt.linewidth;kt===void 0&&(kt=1),W.setLineWidth(kt*Ht()),D.isLineSegments?Jt.setMode(Y.LINES):D.isLineLoop?Jt.setMode(Y.LINE_LOOP):Jt.setMode(Y.LINE_STRIP)}else D.isPoints?Jt.setMode(Y.POINTS):D.isSprite&&Jt.setMode(Y.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))Jt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const kt=D._multiDrawStarts,be=D._multiDrawCounts,pe=D._multiDrawCount,Ue=j?U.get(j).bytesPerElement:1,$e=G.get(gt).currentProgram.getUniforms();for(let Qe=0;Qe<pe;Qe++)$e.setValue(Y,"_gl_DrawID",Qe),Jt.render(kt[Qe]/Ue,be[Qe])}else if(D.isInstancedMesh)Jt.renderInstances(pt,ee,D.count);else if(mt.isInstancedBufferGeometry){const kt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,be=Math.min(mt.instanceCount,kt);Jt.renderInstances(pt,ee,be)}else Jt.render(pt,ee)};function Me(F,ot,mt){F.transparent===!0&&F.side===we&&F.forceSinglePass===!1?(F.side=kn,F.needsUpdate=!0,tt(F,ot,mt),F.side=Ri,F.needsUpdate=!0,tt(F,ot,mt),F.side=we):tt(F,ot,mt)}this.compile=function(F,ot,mt=null){mt===null&&(mt=F),m=Kt.get(mt),m.init(ot),M.push(m),mt.traverseVisible(function(D){D.isLight&&D.layers.test(ot.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),F!==mt&&F.traverseVisible(function(D){D.isLight&&D.layers.test(ot.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();const gt=new Set;return F.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const V=D.material;if(V)if(Array.isArray(V))for(let N=0;N<V.length;N++){const H=V[N];Me(H,mt,D),gt.add(H)}else Me(V,mt,D),gt.add(V)}),m=M.pop(),gt},this.compileAsync=function(F,ot,mt=null){const gt=this.compile(F,ot,mt);return new Promise(D=>{function V(){if(gt.forEach(function(N){G.get(N).currentProgram.isReady()&&gt.delete(N)}),gt.size===0){D(F);return}setTimeout(V,10)}_t.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let Se=null;function vn(F){Se&&Se(F)}function bn(){ln.stop()}function qn(){ln.start()}const ln=new a0;ln.setAnimationLoop(vn),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(F){Se=F,zt.setAnimationLoop(F),F===null?ln.stop():ln.start()},zt.addEventListener("sessionstart",bn),zt.addEventListener("sessionend",qn),this.render=function(F,ot){if(ot!==void 0&&ot.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(ot),ot=zt.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,ot,_),m=Kt.get(F,M.length),m.init(ot),M.push(m),Z.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),St.setFromProjectionMatrix(Z,zi,ot.reversedDepth),nt=this.localClippingEnabled,Nt=Ut.init(this.clippingPlanes,nt),p=wt.get(F,v.length),p.init(),v.push(p),zt.enabled===!0&&zt.isPresenting===!0){const V=y.xr.getDepthSensingMesh();V!==null&&gi(V,ot,-1/0,y.sortObjects)}gi(F,ot,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(X,Q),Bt=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,Bt&&he.addToRenderList(p,F),this.info.render.frame++,Nt===!0&&Ut.beginShadows();const mt=m.state.shadowsArray;$t.render(mt,F,ot),Nt===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=p.opaque,D=p.transmissive;if(m.setupLights(),ot.isArrayCamera){const V=ot.cameras;if(D.length>0)for(let N=0,H=V.length;N<H;N++){const j=V[N];Vn(gt,D,F,j)}Bt&&he.render(F);for(let N=0,H=V.length;N<H;N++){const j=V[N];xi(p,F,j,j.viewport)}}else D.length>0&&Vn(gt,D,F,ot),Bt&&he.render(F),xi(p,F,ot);_!==null&&E===0&&(K.updateMultisampleRenderTarget(_),K.updateRenderTargetMipmap(_)),F.isScene===!0&&F.onAfterRender(y,F,ot),Yt.resetDefaultState(),b=-1,w=null,M.pop(),M.length>0?(m=M[M.length-1],Nt===!0&&Ut.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function gi(F,ot,mt,gt){if(F.visible===!1)return;if(F.layers.test(ot.layers)){if(F.isGroup)mt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ot);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||St.intersectsSprite(F)){gt&&Mt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Z);const N=it.update(F),H=F.material;H.visible&&p.push(F,N,H,mt,Mt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||St.intersectsObject(F))){const N=it.update(F),H=F.material;if(gt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Mt.copy(F.boundingSphere.center)):(N.boundingSphere===null&&N.computeBoundingSphere(),Mt.copy(N.boundingSphere.center)),Mt.applyMatrix4(F.matrixWorld).applyMatrix4(Z)),Array.isArray(H)){const j=N.groups;for(let st=0,et=j.length;st<et;st++){const lt=j[st],pt=H[lt.materialIndex];pt&&pt.visible&&p.push(F,N,pt,mt,Mt.z,lt)}}else H.visible&&p.push(F,N,H,mt,Mt.z,null)}}const V=F.children;for(let N=0,H=V.length;N<H;N++)gi(V[N],ot,mt,gt)}function xi(F,ot,mt,gt){const D=F.opaque,V=F.transmissive,N=F.transparent;m.setupLightsView(mt),Nt===!0&&Ut.setGlobalState(y.clippingPlanes,mt),gt&&W.viewport(A.copy(gt)),D.length>0&&ni(D,ot,mt),V.length>0&&ni(V,ot,mt),N.length>0&&ni(N,ot,mt),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Vn(F,ot,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[gt.id]===void 0&&(m.state.transmissionRenderTarget[gt.id]=new di(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?Oi:ki,minFilter:Ui,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const V=m.state.transmissionRenderTarget[gt.id],N=gt.viewport||A;V.setSize(N.z*y.transmissionResolutionScale,N.w*y.transmissionResolutionScale);const H=y.getRenderTarget(),j=y.getActiveCubeFace(),st=y.getActiveMipmapLevel();y.setRenderTarget(V),y.getClearColor(P),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Bt&&he.render(mt);const et=y.toneMapping;y.toneMapping=ps;const lt=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),m.setupLightsView(gt),Nt===!0&&Ut.setGlobalState(y.clippingPlanes,gt),ni(F,mt,gt),K.updateMultisampleRenderTarget(V),K.updateRenderTargetMipmap(V),_t.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Pt=0,ee=ot.length;Pt<ee;Pt++){const Zt=ot[Pt],Jt=Zt.object,kt=Zt.geometry,be=Zt.material,pe=Zt.group;if(be.side===we&&Jt.layers.test(gt.layers)){const Ue=be.side;be.side=kn,be.needsUpdate=!0,J(Jt,mt,gt,kt,be,pe),be.side=Ue,be.needsUpdate=!0,pt=!0}}pt===!0&&(K.updateMultisampleRenderTarget(V),K.updateRenderTargetMipmap(V))}y.setRenderTarget(H,j,st),y.setClearColor(P,q),lt!==void 0&&(gt.viewport=lt),y.toneMapping=et}function ni(F,ot,mt){const gt=ot.isScene===!0?ot.overrideMaterial:null;for(let D=0,V=F.length;D<V;D++){const N=F[D],H=N.object,j=N.geometry,st=N.group;let et=N.material;et.allowOverride===!0&&gt!==null&&(et=gt),H.layers.test(mt.layers)&&J(H,ot,mt,j,et,st)}}function J(F,ot,mt,gt,D,V){F.onBeforeRender(y,ot,mt,gt,D,V),F.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),D.onBeforeRender(y,ot,mt,gt,F,V),D.transparent===!0&&D.side===we&&D.forceSinglePass===!1?(D.side=kn,D.needsUpdate=!0,y.renderBufferDirect(mt,ot,gt,D,F,V),D.side=Ri,D.needsUpdate=!0,y.renderBufferDirect(mt,ot,gt,D,F,V),D.side=we):y.renderBufferDirect(mt,ot,gt,D,F,V),F.onAfterRender(y,ot,mt,gt,D,V)}function tt(F,ot,mt){ot.isScene!==!0&&(ot=vt);const gt=G.get(F),D=m.state.lights,V=m.state.shadowsArray,N=D.state.version,H=ft.getParameters(F,D.state,V,ot,mt),j=ft.getProgramCacheKey(H);let st=gt.programs;gt.environment=F.isMeshStandardMaterial?ot.environment:null,gt.fog=ot.fog,gt.envMap=(F.isMeshStandardMaterial?ut:ht).get(F.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&F.envMap===null?ot.environmentRotation:F.envMapRotation,st===void 0&&(F.addEventListener("dispose",Ct),st=new Map,gt.programs=st);let et=st.get(j);if(et!==void 0){if(gt.currentProgram===et&&gt.lightsStateVersion===N)return Tt(F,H),et}else H.uniforms=ft.getUniforms(F),F.onBeforeCompile(H,y),et=ft.acquireProgram(H,j),st.set(j,et),gt.uniforms=H.uniforms;const lt=gt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(lt.clippingPlanes=Ut.uniform),Tt(F,H),gt.needsLights=ae(F),gt.lightsStateVersion=N,gt.needsLights&&(lt.ambientLightColor.value=D.state.ambient,lt.lightProbe.value=D.state.probe,lt.directionalLights.value=D.state.directional,lt.directionalLightShadows.value=D.state.directionalShadow,lt.spotLights.value=D.state.spot,lt.spotLightShadows.value=D.state.spotShadow,lt.rectAreaLights.value=D.state.rectArea,lt.ltc_1.value=D.state.rectAreaLTC1,lt.ltc_2.value=D.state.rectAreaLTC2,lt.pointLights.value=D.state.point,lt.pointLightShadows.value=D.state.pointShadow,lt.hemisphereLights.value=D.state.hemi,lt.directionalShadowMap.value=D.state.directionalShadowMap,lt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,lt.spotShadowMap.value=D.state.spotShadowMap,lt.spotLightMatrix.value=D.state.spotLightMatrix,lt.spotLightMap.value=D.state.spotLightMap,lt.pointShadowMap.value=D.state.pointShadowMap,lt.pointShadowMatrix.value=D.state.pointShadowMatrix),gt.currentProgram=et,gt.uniformsList=null,et}function dt(F){if(F.uniformsList===null){const ot=F.currentProgram.getUniforms();F.uniformsList=qa.seqWithValue(ot.seq,F.uniforms)}return F.uniformsList}function Tt(F,ot){const mt=G.get(F);mt.outputColorSpace=ot.outputColorSpace,mt.batching=ot.batching,mt.batchingColor=ot.batchingColor,mt.instancing=ot.instancing,mt.instancingColor=ot.instancingColor,mt.instancingMorph=ot.instancingMorph,mt.skinning=ot.skinning,mt.morphTargets=ot.morphTargets,mt.morphNormals=ot.morphNormals,mt.morphColors=ot.morphColors,mt.morphTargetsCount=ot.morphTargetsCount,mt.numClippingPlanes=ot.numClippingPlanes,mt.numIntersection=ot.numClipIntersection,mt.vertexAlphas=ot.vertexAlphas,mt.vertexTangents=ot.vertexTangents,mt.toneMapping=ot.toneMapping}function It(F,ot,mt,gt,D){ot.isScene!==!0&&(ot=vt),K.resetTextureUnits();const V=ot.fog,N=gt.isMeshStandardMaterial?ot.environment:null,H=_===null?y.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Hn,j=(gt.isMeshStandardMaterial?ut:ht).get(gt.envMap||N),st=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,et=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),lt=!!mt.morphAttributes.position,pt=!!mt.morphAttributes.normal,Pt=!!mt.morphAttributes.color;let ee=ps;gt.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(ee=y.toneMapping);const Zt=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Jt=Zt!==void 0?Zt.length:0,kt=G.get(gt),be=m.state.lights;if(Nt===!0&&(nt===!0||F!==w)){const Nn=F===w&&gt.id===b;Ut.setState(gt,F,Nn)}let pe=!1;gt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==be.state.version||kt.outputColorSpace!==H||D.isBatchedMesh&&kt.batching===!1||!D.isBatchedMesh&&kt.batching===!0||D.isBatchedMesh&&kt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&kt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&kt.instancing===!1||!D.isInstancedMesh&&kt.instancing===!0||D.isSkinnedMesh&&kt.skinning===!1||!D.isSkinnedMesh&&kt.skinning===!0||D.isInstancedMesh&&kt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&kt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&kt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&kt.instancingMorph===!1&&D.morphTexture!==null||kt.envMap!==j||gt.fog===!0&&kt.fog!==V||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Ut.numPlanes||kt.numIntersection!==Ut.numIntersection)||kt.vertexAlphas!==st||kt.vertexTangents!==et||kt.morphTargets!==lt||kt.morphNormals!==pt||kt.morphColors!==Pt||kt.toneMapping!==ee||kt.morphTargetsCount!==Jt)&&(pe=!0):(pe=!0,kt.__version=gt.version);let Ue=kt.currentProgram;pe===!0&&(Ue=tt(gt,ot,D));let $e=!1,Qe=!1,ii=!1;const ze=Ue.getUniforms(),si=kt.uniforms;if(W.useProgram(Ue.program)&&($e=!0,Qe=!0,ii=!0),gt.id!==b&&(b=gt.id,Qe=!0),$e||w!==F){W.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),ze.setValue(Y,"projectionMatrix",F.projectionMatrix),ze.setValue(Y,"viewMatrix",F.matrixWorldInverse);const Wn=ze.map.cameraPosition;Wn!==void 0&&Wn.setValue(Y,ct.setFromMatrixPosition(F.matrixWorld)),yt.logarithmicDepthBuffer&&ze.setValue(Y,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&ze.setValue(Y,"isOrthographic",F.isOrthographicCamera===!0),w!==F&&(w=F,Qe=!0,ii=!0)}if(D.isSkinnedMesh){ze.setOptional(Y,D,"bindMatrix"),ze.setOptional(Y,D,"bindMatrixInverse");const Nn=D.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),ze.setValue(Y,"boneTexture",Nn.boneTexture,K))}D.isBatchedMesh&&(ze.setOptional(Y,D,"batchingTexture"),ze.setValue(Y,"batchingTexture",D._matricesTexture,K),ze.setOptional(Y,D,"batchingIdTexture"),ze.setValue(Y,"batchingIdTexture",D._indirectTexture,K),ze.setOptional(Y,D,"batchingColorTexture"),D._colorsTexture!==null&&ze.setValue(Y,"batchingColorTexture",D._colorsTexture,K));const oi=mt.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&Lt.update(D,mt,Ue),(Qe||kt.receiveShadow!==D.receiveShadow)&&(kt.receiveShadow=D.receiveShadow,ze.setValue(Y,"receiveShadow",D.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(si.envMap.value=j,si.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&ot.environment!==null&&(si.envMapIntensity.value=ot.environmentIntensity),Qe&&(ze.setValue(Y,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&Gt(si,ii),V&&gt.fog===!0&&At.refreshFogUniforms(si,V),At.refreshMaterialUniforms(si,gt,B,k,m.state.transmissionRenderTarget[F.id]),qa.upload(Y,dt(kt),si,K)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(qa.upload(Y,dt(kt),si,K),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&ze.setValue(Y,"center",D.center),ze.setValue(Y,"modelViewMatrix",D.modelViewMatrix),ze.setValue(Y,"normalMatrix",D.normalMatrix),ze.setValue(Y,"modelMatrix",D.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const Nn=gt.uniformsGroups;for(let Wn=0,_c=Nn.length;Wn<_c;Wn++){const xs=Nn[Wn];ce.update(xs,Ue),ce.bind(xs,Ue)}}return Ue}function Gt(F,ot){F.ambientLightColor.needsUpdate=ot,F.lightProbe.needsUpdate=ot,F.directionalLights.needsUpdate=ot,F.directionalLightShadows.needsUpdate=ot,F.pointLights.needsUpdate=ot,F.pointLightShadows.needsUpdate=ot,F.spotLights.needsUpdate=ot,F.spotLightShadows.needsUpdate=ot,F.rectAreaLights.needsUpdate=ot,F.hemisphereLights.needsUpdate=ot}function ae(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(F,ot,mt){const gt=G.get(F);gt.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),G.get(F.texture).__webglTexture=ot,G.get(F.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:mt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ot){const mt=G.get(F);mt.__webglFramebuffer=ot,mt.__useDefaultFramebuffer=ot===void 0};const ve=Y.createFramebuffer();this.setRenderTarget=function(F,ot=0,mt=0){_=F,T=ot,E=mt;let gt=!0,D=null,V=!1,N=!1;if(F){const j=G.get(F);if(j.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(Y.FRAMEBUFFER,null),gt=!1;else if(j.__webglFramebuffer===void 0)K.setupRenderTarget(F);else if(j.__hasExternalTextures)K.rebindTextures(F,G.get(F.texture).__webglTexture,G.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const lt=F.depthTexture;if(j.__boundDepthTexture!==lt){if(lt!==null&&G.has(lt)&&(F.width!==lt.image.width||F.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(F)}}const st=F.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(N=!0);const et=G.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(et[ot])?D=et[ot][mt]:D=et[ot],V=!0):F.samples>0&&K.useMultisampledRTT(F)===!1?D=G.get(F).__webglMultisampledFramebuffer:Array.isArray(et)?D=et[mt]:D=et,A.copy(F.viewport),C.copy(F.scissor),z=F.scissorTest}else A.copy(rt).multiplyScalar(B).floor(),C.copy(xt).multiplyScalar(B).floor(),z=at;if(mt!==0&&(D=ve),W.bindFramebuffer(Y.FRAMEBUFFER,D)&&gt&&W.drawBuffers(F,D),W.viewport(A),W.scissor(C),W.setScissorTest(z),V){const j=G.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ot,j.__webglTexture,mt)}else if(N){const j=ot;for(let st=0;st<F.textures.length;st++){const et=G.get(F.textures[st]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+st,et.__webglTexture,mt,j)}}else if(F!==null&&mt!==0){const j=G.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,j.__webglTexture,mt)}b=-1},this.readRenderTargetPixels=function(F,ot,mt,gt,D,V,N,H=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j=G.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&N!==void 0&&(j=j[N]),j){W.bindFramebuffer(Y.FRAMEBUFFER,j);try{const st=F.textures[H],et=st.format,lt=st.type;if(!yt.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=F.width-gt&&mt>=0&&mt<=F.height-D&&(F.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+H),Y.readPixels(ot,mt,gt,D,oe.convert(et),oe.convert(lt),V))}finally{const st=_!==null?G.get(_).__webglFramebuffer:null;W.bindFramebuffer(Y.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(F,ot,mt,gt,D,V,N,H=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j=G.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&N!==void 0&&(j=j[N]),j)if(ot>=0&&ot<=F.width-gt&&mt>=0&&mt<=F.height-D){W.bindFramebuffer(Y.FRAMEBUFFER,j);const st=F.textures[H],et=st.format,lt=st.type;if(!yt.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,pt),Y.bufferData(Y.PIXEL_PACK_BUFFER,V.byteLength,Y.STREAM_READ),F.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+H),Y.readPixels(ot,mt,gt,D,oe.convert(et),oe.convert(lt),0);const Pt=_!==null?G.get(_).__webglFramebuffer:null;W.bindFramebuffer(Y.FRAMEBUFFER,Pt);const ee=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Pp(Y,ee,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,pt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,V),Y.deleteBuffer(pt),Y.deleteSync(ee),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ot=null,mt=0){const gt=Math.pow(2,-mt),D=Math.floor(F.image.width*gt),V=Math.floor(F.image.height*gt),N=ot!==null?ot.x:0,H=ot!==null?ot.y:0;K.setTexture2D(F,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,mt,0,0,N,H,D,V),W.unbindTexture()};const le=Y.createFramebuffer(),Je=Y.createFramebuffer();this.copyTextureToTexture=function(F,ot,mt=null,gt=null,D=0,V=null){V===null&&(D!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),V=D,D=0):V=0);let N,H,j,st,et,lt,pt,Pt,ee;const Zt=F.isCompressedTexture?F.mipmaps[V]:F.image;if(mt!==null)N=mt.max.x-mt.min.x,H=mt.max.y-mt.min.y,j=mt.isBox3?mt.max.z-mt.min.z:1,st=mt.min.x,et=mt.min.y,lt=mt.isBox3?mt.min.z:0;else{const oi=Math.pow(2,-D);N=Math.floor(Zt.width*oi),H=Math.floor(Zt.height*oi),F.isDataArrayTexture?j=Zt.depth:F.isData3DTexture?j=Math.floor(Zt.depth*oi):j=1,st=0,et=0,lt=0}gt!==null?(pt=gt.x,Pt=gt.y,ee=gt.z):(pt=0,Pt=0,ee=0);const Jt=oe.convert(ot.format),kt=oe.convert(ot.type);let be;ot.isData3DTexture?(K.setTexture3D(ot,0),be=Y.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(K.setTexture2DArray(ot,0),be=Y.TEXTURE_2D_ARRAY):(K.setTexture2D(ot,0),be=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,ot.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,ot.unpackAlignment);const pe=Y.getParameter(Y.UNPACK_ROW_LENGTH),Ue=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),$e=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Qe=Y.getParameter(Y.UNPACK_SKIP_ROWS),ii=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Zt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Zt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,st),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,et),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,lt);const ze=F.isDataArrayTexture||F.isData3DTexture,si=ot.isDataArrayTexture||ot.isData3DTexture;if(F.isDepthTexture){const oi=G.get(F),Nn=G.get(ot),Wn=G.get(oi.__renderTarget),_c=G.get(Nn.__renderTarget);W.bindFramebuffer(Y.READ_FRAMEBUFFER,Wn.__webglFramebuffer),W.bindFramebuffer(Y.DRAW_FRAMEBUFFER,_c.__webglFramebuffer);for(let xs=0;xs<j;xs++)ze&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,G.get(F).__webglTexture,D,lt+xs),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,G.get(ot).__webglTexture,V,ee+xs)),Y.blitFramebuffer(st,et,N,H,pt,Pt,N,H,Y.DEPTH_BUFFER_BIT,Y.NEAREST);W.bindFramebuffer(Y.READ_FRAMEBUFFER,null),W.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(D!==0||F.isRenderTargetTexture||G.has(F)){const oi=G.get(F),Nn=G.get(ot);W.bindFramebuffer(Y.READ_FRAMEBUFFER,le),W.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Je);for(let Wn=0;Wn<j;Wn++)ze?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,oi.__webglTexture,D,lt+Wn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,oi.__webglTexture,D),si?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Nn.__webglTexture,V,ee+Wn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Nn.__webglTexture,V),D!==0?Y.blitFramebuffer(st,et,N,H,pt,Pt,N,H,Y.COLOR_BUFFER_BIT,Y.NEAREST):si?Y.copyTexSubImage3D(be,V,pt,Pt,ee+Wn,st,et,N,H):Y.copyTexSubImage2D(be,V,pt,Pt,st,et,N,H);W.bindFramebuffer(Y.READ_FRAMEBUFFER,null),W.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else si?F.isDataTexture||F.isData3DTexture?Y.texSubImage3D(be,V,pt,Pt,ee,N,H,j,Jt,kt,Zt.data):ot.isCompressedArrayTexture?Y.compressedTexSubImage3D(be,V,pt,Pt,ee,N,H,j,Jt,Zt.data):Y.texSubImage3D(be,V,pt,Pt,ee,N,H,j,Jt,kt,Zt):F.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,V,pt,Pt,N,H,Jt,kt,Zt.data):F.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,V,pt,Pt,Zt.width,Zt.height,Jt,Zt.data):Y.texSubImage2D(Y.TEXTURE_2D,V,pt,Pt,N,H,Jt,kt,Zt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,pe),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ue),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,$e),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Qe),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ii),V===0&&ot.generateMipmaps&&Y.generateMipmap(be),W.unbindTexture()},this.initRenderTarget=function(F){G.get(F).__webglFramebuffer===void 0&&K.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?K.setTextureCube(F,0):F.isData3DTexture?K.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?K.setTexture2DArray(F,0):K.setTexture2D(F,0),W.unbindTexture()},this.resetState=function(){T=0,E=0,_=null,W.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}}const f0=s=>(Object.values(s).forEach(t=>t&&typeof t=="object"&&f0(t)),Object.freeze(s)),qe=f0({unit:1,child:{factor:.85,heightWithHat:1.124,modelScale:1.1475,radius:.16},cabin:{width:3.02*1.2,depth:3.12*1.2,height:2.09*1.2,exteriorScale:1.15*1.2},bed:{length:1.95,width:1,mattressTop:.45},lounger:{length:1.62,width:.62,height:.86},bench:{width:1.3,height:.66,depth:.29},desk:{height:.56,width:1,depth:.5},chair:{seat:.3,width:.38,depth:.26,back:.62},step:.154,railing:.95,sea:0});function ic(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in o){const u=Sf(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][f]);const g=Sf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Sf(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Fe(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function d0(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),o=n?n.count:i.count;let r=0;const a=Object.keys(s.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){const y=a[v],S=s.attributes[y];l[y]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const T=s.morphAttributes[y];T&&(c[y]||(c[y]=[]),T.forEach((E,_)=>{const b=new E.array.constructor(E.count*E.itemSize);c[y][_]=new E.constructor(b,E.itemSize,E.normalized)}))}const d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),p=d*x;for(let v=0;v<o;v++){const M=n?n.getX(v):v;let y="";for(let S=0,T=a.length;S<T;S++){const E=a[S],_=s.getAttribute(E),b=_.itemSize;for(let w=0;w<b;w++)y+=`${~~(_[u[w]](M)*x+p)},`}if(y in e)h.push(e[y]);else{for(let S=0,T=a.length;S<T;S++){const E=a[S],_=s.getAttribute(E),b=s.morphAttributes[E],w=_.itemSize,A=l[E],C=c[E];for(let z=0;z<w;z++){const P=u[z],q=f[z];if(A[q](r,_[P](M)),b)for(let I=0,k=b.length;I<k;I++)C[I][q](r,b[I][P](M))}}e[y]=r,h.push(r),r++}}const m=s.clone();for(const v in s.attributes){const M=l[v];if(m.setAttribute(v,new M.constructor(M.array.slice(0,r*M.itemSize),M.itemSize,M.normalized)),v in c)for(let y=0;y<c[v].length;y++){const S=c[v][y];m.morphAttributes[v][y]=new S.constructor(S.array.slice(0,r*S.itemSize),S.itemSize,S.normalized)}}return m.setIndex(h),m}function Tf(s,t){if(t===ip)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===ah||t===Cd){let e=s.getIndex();if(e===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===ah)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=s.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class sM extends ko{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new lM(e)}),this.register(function(e){return new hM(e)}),this.register(function(e){return new yM(e)}),this.register(function(e){return new MM(e)}),this.register(function(e){return new _M(e)}),this.register(function(e){return new fM(e)}),this.register(function(e){return new dM(e)}),this.register(function(e){return new pM(e)}),this.register(function(e){return new mM(e)}),this.register(function(e){return new cM(e)}),this.register(function(e){return new gM(e)}),this.register(function(e){return new uM(e)}),this.register(function(e){return new vM(e)}),this.register(function(e){return new xM(e)}),this.register(function(e){return new rM(e)}),this.register(function(e){return new bM(e)}),this.register(function(e){return new wM(e)})}load(t,e,n,i){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=xr.extractUrlBase(t);r=xr.resolveURL(c,this.path)}else r=xr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),o.manager.itemError(t),o.manager.itemEnd(t)},l=new o0(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{o.parse(c,r,function(h){e(h),o.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let o;const r={},a={},l=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===p0){try{r[Ie.KHR_BINARY_GLTF]=new SM(t)}catch(u){i&&i(u);return}o=JSON.parse(r[Ie.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new FM(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const u=o.extensionsUsed[h],f=o.extensionsRequired||[];switch(u){case Ie.KHR_MATERIALS_UNLIT:r[u]=new aM;break;case Ie.KHR_DRACO_MESH_COMPRESSION:r[u]=new TM(o,this.dracoLoader);break;case Ie.KHR_TEXTURE_TRANSFORM:r[u]=new EM;break;case Ie.KHR_MESH_QUANTIZATION:r[u]=new AM;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,o){n.parse(t,e,i,o)})}}function oM(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Ie={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rM{constructor(t){this.parser=t,this.name=Ie.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const o=e[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const o=e.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let c;const h=new Et(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Hn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fh(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ns(h),c.distance=u;break;case"spot":c=new og(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,o=n.json.nodes[t],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class aM{constructor(){this.name=Ie.KHR_MATERIALS_UNLIT}getMaterialType(){return Ze}extendParams(t,e,n){const i=[];t.color=new Et(1,1,1),t.opacity=1;const o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],Hn),t.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",o.baseColorTexture,Be))}return Promise.all(i)}}class cM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}}class lM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Rt(a,a)}return Promise.all(o)}}class hM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class uM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}}class fM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[];e.sheenColor=new Et(0,0,0),e.sheenRoughness=0,e.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Hn)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(e,"sheenColorMap",r.sheenColorTexture,Be)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}}class dM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(o)}}class pM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return e.attenuationColor=new Et().setRGB(a[0],a[1],a[2],Hn),Promise.all(o)}}class mM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class gM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(e,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return e.specularColor=new Et().setRGB(a[0],a[1],a[2],Hn),r.specularColorTexture!==void 0&&o.push(n.assignTexture(e,"specularColorMap",r.specularColorTexture,Be)),Promise.all(o)}}class xM{constructor(t){this.parser=t,this.name=Ie.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(o)}}class vM{constructor(t){this.parser=t,this.name=Ie.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}}class yM{constructor(t){this.parser=t,this.name=Ie.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,r)}}class MM{constructor(t){this.parser=t,this.name=Ie.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,r.source,l)}}class _M{constructor(t){this.parser=t,this.name=Ie.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,r.source,l)}}class bM{constructor(t){this.name=Ie.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class wM{constructor(t){this.name=Ie.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==ci.TRIANGLES&&c.mode!==ci.TRIANGLE_STRIP&&c.mode!==ci.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const x=new de,p=new L,m=new Ne,v=new L(1,1,1),M=new Pn(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,x.compose(p,m,v));for(const y in l)if(y==="_COLOR_0"){const S=l[y];M.instanceColor=new Lr(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Ke.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const p0="glTF",Qo=12,Ef={JSON:1313821514,BIN:5130562};class SM{constructor(t){this.name=Ie.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==p0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qo,o=new DataView(t,Qo);let r=0;for(;r<i;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===Ef.JSON){const c=new Uint8Array(t,Qo+r,a);this.content=n.decode(c)}else if(l===Ef.BIN){const c=Qo+r;this.body=t.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class TM{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ie.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,o=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=ph[h]||h.toLowerCase();a[u]=r[h]}for(const h in t.attributes){const u=ph[h]||h.toLowerCase();if(r[h]!==void 0){const f=n.accessors[t.attributes[h]],d=yo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",o).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(d)},a,c,Hn,f)})})}}class EM{constructor(){this.name=Ie.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class AM{constructor(){this.name=Ie.KHR_MESH_QUANTIZATION}}class m0 extends Vr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i*3+i;for(let r=0;r!==i;r++)e[r]=n[o+r];return e}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,x=g-c,p=-2*d+3*f,m=d-f,v=1-p,M=m-f+u;for(let y=0;y!==a;y++){const S=r[x+y+a],T=r[x+y+l]*h,E=r[g+y+a],_=r[g+y]*h;o[y]=v*S+M*T+p*E+m*_}return o}}const CM=new Ne;class RM extends m0{interpolate_(t,e,n,i){const o=super.interpolate_(t,e,n,i);return CM.fromArray(o).normalize().toArray(o),o}}const ci={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Af={9728:Ln,9729:In,9984:Md,9985:Ha,9986:ar,9987:Ui},Cf={33071:Zi,33648:$a,10497:ns},al={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ph={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},PM={CUBICSPLINE:void 0,LINEAR:Ar,STEP:Er},cl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function IM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),s.DefaultMaterial}function Ss(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ni(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function LM(s,t,e){let n=!1,i=!1,o=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);const r=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;r.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(o){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),o&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function NM(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function DM(s){let t;const e=s.extensions&&s.extensions[Ie.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ll(e.attributes):t=s.indices+":"+ll(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+ll(s.targets[n]);return t}function ll(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function mh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const zM=new de;class FM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new oM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?this.textureLoader=new r0(this.options.manager):this.textureLoader=new lg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new o0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Ss(o,a,i),Ni(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=e.length;i<o;i++){const r=e[i].joints;for(let a=0,l=r.length;a<l;a++)t[r[a]].isBone=!0}for(let i=0,o=t.length;i<o;i++){const r=t[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const o=t(e[i]);o&&n.push(o)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(o,r){return n.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ie.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,r){n.load(xr.resolveURL(e.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,o=e.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const r=al[i.type],a=yo[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Fe(c,r,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=al[i.type],c=yo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,p;if(d&&d!==u){const m=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=e.cache.get(v);M||(x=new c(a,m*d,i.count*d/h),M=new Hd(x,d/h),e.cache.add(v,M)),p=new Ir(M,l,f%d/h,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),p=new Fe(x,l,g);if(i.sparse!==void 0){const m=al.SCALAR,v=yo[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new v(r[1],M,i.sparse.count*m),T=new c(r[2],y,i.sparse.count*l);a!==null&&(p=new Fe(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,_=S.length;E<_;E++){const b=S[E];if(p.setX(b,T[E*l]),l>=2&&p.setY(b,T[E*l+1]),l>=3&&p.setZ(b,T[E*l+2]),l>=4&&p.setW(b,T[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){const e=this.json,n=this.options,o=e.textures[t].source,r=e.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(t,o,a)}loadTextureImage(t,e,n){const i=this,o=this.json,r=o.textures[t],a=o.images[e],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(o.samplers||{})[r.sampler]||{};return h.magFilter=Af[f.magFilter]||In,h.minFilter=Af[f.minFilter]||Ui,h.wrapS=Cf[f.wrapS]||ns,h.wrapT=Cf[f.wrapT]||ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ln&&h.minFilter!==In,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const r=i.images[t],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){const p=new mn(x);p.needsUpdate=!0,f(p)}),e.load(xr.resolveURL(u,o.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ni(u,r),u.userData.mimeType=r.mimeType||UM(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Ie.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ie.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Ie.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),t[e]=r,r})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Fh,Ei.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Wd,Ei.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Pe}loadMaterial(t){const e=this,n=this.json,i=this.extensions,o=n.materials[t];let r;const a={},l=o.extensions||{},c=[];if(l[Ie.KHR_MATERIALS_UNLIT]){const u=i[Ie.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,e))}else{const u=o.pbrMetallicRoughness||{};if(a.color=new Et(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Hn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Be)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}o.doubleSided===!0&&(a.side=we);const h=o.alphaMode||cl.OPAQUE;if(h===cl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===cl.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==Ze&&(c.push(e.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Rt(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==Ze&&(c.push(e.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==Ze){const u=o.emissiveFactor;a.emissive=new Et().setRGB(u[0],u[1],u[2],Hn)}return o.emissiveTexture!==void 0&&r!==Ze&&c.push(e.assignTexture(a,"emissiveMap",o.emissiveTexture,Be)),Promise.all(c).then(function(){const u=new r(a);return o.name&&(u.name=o.name),Ni(u,o),e.associations.set(u,{materials:t}),o.extensions&&Ss(i,u,o),u})}createUniqueName(t){const e=We.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[Ie.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Rf(l,a,e)})}const r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=DM(c),u=i[h];if(u)r.push(u.promise);else{let f;c.extensions&&c.extensions[Ie.KHR_DRACO_MESH_COMPRESSION]?f=o(c):f=Rf(new Re,c,e),i[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(t){const e=this,n=this.json,i=this.extensions,o=n.meshes[t],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?IM(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(e.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const x=h[d],p=r[d];let m;const v=c[d];if(p.mode===ci.TRIANGLES||p.mode===ci.TRIANGLE_STRIP||p.mode===ci.TRIANGLE_FAN||p.mode===void 0)m=o.isSkinnedMesh===!0?new nm(x,v):new Ot(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ci.TRIANGLE_STRIP?m.geometry=Tf(m.geometry,Cd):p.mode===ci.TRIANGLE_FAN&&(m.geometry=Tf(m.geometry,ah));else if(p.mode===ci.LINES)m=new cm(x,v);else if(p.mode===ci.LINE_STRIP)m=new zh(x,v);else if(p.mode===ci.LINE_LOOP)m=new lm(x,v);else if(p.mode===ci.POINTS)m=new Nr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&NM(m,o),m.name=e.createUniqueName(o.name||"mesh_"+t),Ni(m,o),p.extensions&&Ss(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return o.extensions&&Ss(i,u[0],o),u[0];const f=new ue;o.extensions&&Ss(i,f,o),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new zn(Ft.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new pc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ni(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,o=e.joints.length;i<o;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const o=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const f=new de;o!==null&&f.fromArray(o.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Dh(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],o=i.name?i.name:"animation_"+t,r=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],x=d.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let M=0,y=f.length;M<y;M++){const S=f[M],T=d[M],E=g[M],_=x[M],b=p[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const w=n._createAnimationTracks(S,T,E,_,b);if(w)for(let A=0;A<w.length;A++)m.push(w[A])}const v=new $m(o,void 0,m);return Ni(v,i),v})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],o=n._loadNodeShallow(t),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,zM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=e.nodes[t],r=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new Vd:c.length>1?h=new ue:c.length===1?h=c[0]:h=new Ke,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Ni(h,o),o.extensions&&Ss(n,h,o),o.matrix!==void 0){const u=new de;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(o.mesh!==void 0&&i.meshCache.refs[o.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,o=new ue;n.name&&(o.name=i.createUniqueName(n.name)),Ni(o,n),n.extensions&&Ss(e,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Ei||f instanceof mn)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(o),o})}_createAnimationTracks(t,e,n,i,o){const r=[],a=t.name?t.name:t.uuid,l=[];hs[o.path]===hs.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(hs[o.path]){case hs.weights:c=Co;break;case hs.rotation:c=Ro;break;case hs.translation:case hs.scale:c=Po;break;default:n.itemSize===1?c=Co:c=Po;break}const h=i.interpolation!==void 0?PM[i.interpolation]:Ar,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+hs[o.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=mh(e.constructor),i=new Float32Array(e.length);for(let o=0,r=e.length;o<r;o++)i[o]=e[o]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ro?RM:m0;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function OM(s,t,e){const n=t.attributes,i=new mi;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){const h=mh(yo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const a=new L,l=new L;for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const x=mh(yo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const r=new Bi;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Rf(s,t,e){const n=t.attributes,i=[];function o(r,a){return e.getDependency("accessor",r).then(function(l){s.setAttribute(a,l)})}for(const r in n){const a=ph[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(t.indices!==void 0&&!s.index){const r=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(r)}return De.workingColorSpace!==Hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${De.workingColorSpace}" not supported.`),Ni(s,t),OM(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?LM(s,t.targets,e):s})}const kM=new sM,hl=new Map;function Ya(s){return hl.has(s)||hl.set(s,kM.loadAsync(`./models/${s}.glb`)),hl.get(s)}function Aa(s,t=!0){return new r0().loadAsync(`./models/${s}`).then(e=>(e.flipY=!1,e.colorSpace=t?Be:Ki,e.anisotropy=4,e.needsUpdate=!0,e))}function Ca(s,{cast:t=!0,receive:e=!0}={}){return s.traverse(n=>{if(!n.isMesh)return;n.castShadow=t,n.receiveShadow=e;const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)o.metalness=0,o.metalnessMap=null,o.roughness=.92,o.normalScale&&o.normalScale.set(.45,.45),o.map&&(o.map.anisotropy=4)}),s}class vr{constructor(t,{cell:e=.1,floor:n=-2,matrix:i=null,maxY:o=1/0,normals:r=!1}={}){this.maxY=o,t.updateMatrixWorld(!0);const a=[],l=new mi,c=new L;t.traverse(h=>{if(!h.isMesh)return;const u=i?new de().multiplyMatrices(i,h.matrixWorld):h.matrixWorld,f=h.geometry.attributes.position,d=h.geometry.index,g=new Float32Array(f.count*3);for(let m=0;m<f.count;m++)c.fromBufferAttribute(f,m).applyMatrix4(u),g[m*3]=c.x,g[m*3+1]=c.y,g[m*3+2]=c.z,l.expandByPoint(c);const x=d?d.count:f.count,p=new Float32Array(x*3);for(let m=0;m<x;m++){const v=d?d.getX(m):m;p[m*3]=g[v*3],p[m*3+1]=g[v*3+1],p[m*3+2]=g[v*3+2]}a.push(p)}),this.cell=e,this.floor=n,this.x0=l.min.x-e,this.z0=l.min.z-e,this.nx=Math.ceil((l.max.x-this.x0)/e)+2,this.nz=Math.ceil((l.max.z-this.z0)/e)+2,this.data=new Float32Array(this.nx*this.nz).fill(n),this.ny=r?new Float32Array(this.nx*this.nz):null;for(const h of a)for(let u=0;u<h.length;u+=9)this.raster(h,u)}raster(t,e){const n=this.cell,i=(t[e]-this.x0)/n,o=(t[e+2]-this.z0)/n,r=(t[e+3]-this.x0)/n,a=(t[e+5]-this.z0)/n,l=(t[e+6]-this.x0)/n,c=(t[e+8]-this.z0)/n,h=(a-c)*(i-l)+(l-r)*(o-c);if(Math.abs(h)<1e-9)return;let u=1;if(this.ny){const p=t[e+3]-t[e],m=t[e+4]-t[e+1],v=t[e+5]-t[e+2],M=t[e+6]-t[e],y=t[e+7]-t[e+1],S=t[e+8]-t[e+2],T=m*S-v*y,E=v*M-p*S,_=p*y-m*M;u=Math.abs(E)/(Math.hypot(T,E,_)||1)}const f=Math.max(0,Math.ceil(Math.min(i,r,l))),d=Math.min(this.nx-1,Math.floor(Math.max(i,r,l))),g=Math.max(0,Math.ceil(Math.min(o,a,c))),x=Math.min(this.nz-1,Math.floor(Math.max(o,a,c)));for(let p=g;p<=x;p++)for(let m=f;m<=d;m++){const v=((a-c)*(m-l)+(l-r)*(p-c))/h,M=((c-o)*(m-l)+(i-l)*(p-c))/h,y=1-v-M;if(v<-1e-4||M<-1e-4||y<-1e-4)continue;const S=v*t[e+1]+M*t[e+4]+y*t[e+7],T=p*this.nx+m;S>this.data[T]&&S<=this.maxY&&(this.data[T]=S,this.ny&&(this.ny[T]=u))}}at(t,e){const n=(t-this.x0)/this.cell,i=(e-this.z0)/this.cell,o=Math.floor(n),r=Math.floor(i);if(o<0||r<0||o>=this.nx-1||r>=this.nz-1)return this.floor;const a=r*this.nx+o,l=this.data,c=n-o,h=i-r,u=l[a],f=l[a+1],d=l[a+this.nx],g=l[a+this.nx+1];return Math.max(u,f,d,g)-Math.min(u,f,d,g)>.25?c<.5?h<.5?u:d:h<.5?f:g:(u*(1-c)+f*c)*(1-h)+(d*(1-c)+g*c)*h}normalY(t,e,n=.12){const i=(this.at(t+n,e)-this.at(t-n,e))/(2*n),o=(this.at(t,e+n)-this.at(t,e-n))/(2*n);return 1/Math.sqrt(1+i*i+o*o)}toTexture(){const t=new zo(this.data,this.nx,this.nz,lc,ui);return t.magFilter=t.minFilter=Ln,t.needsUpdate=!0,t}}class BM{constructor(t,e){this.base=t,this.ext=e,this.cell=t.cell,this.floor=t.floor}at(t,e){const n=this.base.at(t,e),i=this.ext.at(t,e);return i>n?i:n}normalY(t,e,n=.12){return vr.prototype.normalY.call(this,t,e,n)}isNew(t,e){return this.ext.at(t,e)>this.base.at(t,e)+.01}}class HM{constructor(t){this.ground=t,this.layers=[]}addBox({x:t,z:e,yaw:n=0,x0:i,x1:o,z0:r,z1:a,y:l,walk:c=!1,tag:h="prop"}){const u=Math.cos(n),f=Math.sin(n),d=(i+o)/2,g=(r+a)/2,x={tag:h,walk:c,y:l,cx:t+d*u+g*f,cz:e-d*f+g*u,r:Math.hypot(o-i,a-r)/2,at(p,m){const v=p-t,M=m-e,y=v*u-M*f,S=v*f+M*u;return y>=i&&y<=o&&S>=r&&S<=a?l:-1/0}};return this.layers.push(x),x}addField(t,{tag:e="prop",walk:n=!1,accept:i=()=>!0,cap:o=1/0}={}){const r=t.nx*t.cell,a=t.nz*t.cell,l={tag:e,walk:n,field:t,cx:t.x0+r/2,cz:t.z0+a/2,r:Math.hypot(r,a)/2,at(c,h){const u=t.at(c,h);return u<=t.floor||!i(c,h,u)?-1/0:Math.min(u,o)}};return this.layers.push(l),l}sample(t,e,n=1/0,i={}){let o=this.ground(t,e),r=null;for(const a of this.layers){if(Math.abs(t-a.cx)>a.r||Math.abs(e-a.cz)>a.r)continue;const l=a.at(t,e);l>o&&l<=n&&(o=l,r=a)}return i.y=o,i.layer=r,i}top(t,e){return this.sample(t,e).y}}const Fs=Ft.clamp,Te=Ft.lerp,xe=(s,t,e)=>Ft.smoothstep(s,t,e);function Ci(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function Ra(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Ti(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o);return Te(Te(Ra(e,n),Ra(e+1,n),r),Te(Ra(e,n+1),Ra(e+1,n+1),r),a)}function Xn(s,t,e=3){let n=0,i=.5,o=0;for(let r=0;r<e;r++)n+=i*Ti(s,t),o+=i,s=s*2.03+17.1,t=t*2.03+9.7,i*=.5;return n/o}const ms={x0:-22,x1:38,z0:-36,z1:17},sc={x:-8.5,z:-23.5},fn={x:-3.5,z:-20.5,rx:10.5,rz:8.5},re=(()=>{const e=Math.hypot(.94,-.34),n=.94/e,i=-.34/e,o=-i,r=n,a=Math.atan2(n,i);return{cx:23.5,cz:-18,fx:n,fz:i,rx:o,rz:r,yaw:a,water:1,shore:1.38,w:(l,c)=>[23.5+o*l+n*c,-18+r*l+i*c],v3:(l,c,h)=>new L(23.5+o*l+n*h,c,-18+r*l+i*h),l:(l,c)=>{const h=l-23.5,u=c- -18;return[h*o+u*r,h*n+u*i]}}})(),Xt={v0:-13.2,v1:-8.6,half:2.35,height:3.7,floor:1.42};function Fi(s,t){const e=Math.atan2(t,s),n=1+.06*Math.sin(e*3+1.2)+.035*Math.sin(e*5+.4),i=t-.4;return Math.hypot(s/(6.2*n),i/((i<0?6.4:5.4)*n))}const ke={u:3.4,v:5.6},wn={y:1.5,rects:[{u0:-7.6,u1:-2.2,v0:-3.1,v1:-1.6},{u0:-3.7,u1:-2.2,v0:-1.6,v1:1.6}]};function Rn(s,t,e=0){const[n,i]=re.l(s,t);for(const o of wn.rects)if(n>o.u0-e&&n<o.u1+e&&i>o.v0-e&&i<o.v1+e)return!0;return!1}const us=re.w(0,Xt.v0-1.2),Pf=re.w(0,Xt.v1+.8),GM=[{w:.7,pts:[[.2,-10.4,4.5],[0,-12.4,4.55],[-1.4,-14.8,4.75],[-3.8,-17,5.1],[-5.8,-19.4,5.7],[-7,-21.4,6.4]]},{w:.8,pts:[[-1,-14.2,4.7],[2,-15,4.1],[4.6,-14.6,3.3],[6.8,-13.8,2.4],[us[0]-1.2,us[1]+.1,1.6],[us[0],us[1],Xt.floor],[Pf[0],Pf[1],Xt.floor]]},{w:.65,pts:[[10.9,-6.6,1],[10.4,-10,1.25],[us[0]-.2,us[1]+1.4,1.4],[us[0],us[1],Xt.floor]]}];function $i(s,t,e={}){let n=1e9,i=0,o=0;for(const r of GM){const a=r.pts;for(let l=0;l<a.length-1;l++){const c=a[l],h=a[l+1],u=h[0]-c[0],f=h[1]-c[1],d=Fs(((s-c[0])*u+(t-c[1])*f)/(u*u+f*f),0,1),g=Math.hypot(s-c[0]-u*d,t-c[1]-f*d);g-r.w<n-o&&(n=g,i=Te(c[2],h[2],d),o=r.w)}}return e.d=n,e.y=i,e.w=o,e}const Fn={uShoreT:{value:0},uShoreSun:{value:new L(-.6,.3,.7).normalize()},uShoreSunC:{value:new Et(16767150)},uShoreSky:{value:new Et(15260882)},uShoreDusk:{value:0},uShoreMap:{value:null},uShoreR:{value:28},uGroundAO:{value:null},uGroundR:{value:16}},Or=`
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
`;function If(s,t,e,n){const i=new Float32Array(t*t).fill(1e6);for(let o=0;o<t*t;o++)s[o]===n&&(i[o]=0);for(let o=0;o<2;o++){const r=o?-1:1;for(let a=0;a<t;a++)for(let l=0;l<t;l++){const c=o?t-1-l:l,h=o?t-1-a:a,u=h*t+c,f=(d,g,x)=>{d>=0&&g>=0&&d<t&&g<t&&(i[u]=Math.min(i[u],i[g*t+d]+x))};f(c-r,h,e),f(c,h-r,e),f(c-r,h-r,e*1.414),f(c+r,h-r,e*1.414)}}return i}function VM(s,t,e,n){let i=s;for(let o=0;o<n;o++){const r=new Float32Array(t*t),a=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=i[l*t+Math.min(t-1,Math.max(0,c+u))];r[l*t+c]=h/(2*e+1)}for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=r[Math.min(t-1,Math.max(0,l+u))*t+c];a[l*t+c]=h/(2*e+1)}i=a}return i}function g0(s){const e=Fn.uGroundR.value,n=2*e/512,i=new Float32Array(512*512),o=new Float32Array(512*512);for(const l of s){const c=Math.cos(l.yaw||0),h=Math.sin(l.yaw||0),u=l.hx,f=l.hz??l.hx,d=l.soft??.5,g=Math.hypot(u,f)+d*2.2,x=Math.max(0,Math.floor((l.x-g+e)/n)),p=Math.min(511,Math.ceil((l.x+g+e)/n)),m=Math.max(0,Math.floor((l.z-g+e)/n)),v=Math.min(511,Math.ceil((l.z+g+e)/n));for(let M=m;M<=v;M++)for(let y=x;y<=p;y++){const S=-e+(y+.5)*n-l.x,T=-e+(M+.5)*n-l.z,E=Math.abs(S*c-T*h),_=Math.abs(S*h+T*c),b=l.round?(Math.hypot(E/u,_/f)-1)*Math.min(u,f):Math.hypot(Math.max(E-u,0),Math.max(_-f,0)),w=M*512+y,A=(1-Ft.smoothstep(b,-.05,d))*(l.k??1);i[w]=Math.max(i[w],A),l.soil&&(o[w]=Math.max(o[w],(1-Ft.smoothstep(b,0,d*2))*l.soil))}}const r=new Uint8Array(512*512*4);for(let l=0;l<512*512;l++)r[l*4]=i[l]*255,r[l*4+1]=o[l]*255,r[l*4+3]=255;const a=new zo(r,512,512,On);a.magFilter=a.minFilter=In,a.needsUpdate=!0,Fn.uGroundAO.value=a}function ul(s,{N:t=512,R:e=Fn.uShoreR.value,upload:n=!0}={}){Fn.uGroundAO.value||g0([]);const i=2*e/t,o=new Uint8Array(t*t);for(let g=0;g<t;g++)for(let x=0;x<t;x++){const p=-e+(x+.5)*i,m=-e+(g+.5)*i;o[g*t+x]=s.at(p,m)>0?1:0}const r=If(o,t,i,1),a=If(o,t,i,0),l=new Float32Array(t*t);for(let g=0;g<t*t;g++)l[g]=o[g]?-a[g]:r[g];const c=VM(l,t,Math.max(1,Math.round(3*(56/512)/i)),3),h=g=>g<=0?0:.02+3.9*(1-Math.exp(-g*.075)),u=new Uint8Array(t*t*4);for(let g=0;g<t*t;g++){const x=c[g];u[g*4]=Ft.clamp(Math.round((x+6)/20*255),0,255),u[g*4+1]=Math.round(h(x)/4*255),u[g*4+3]=255}const f=new zo(u,t,t,On);return f.magFilter=f.minFilter=In,f.wrapS=f.wrapT=Zi,f.needsUpdate=!0,n&&(Fn.uShoreMap.value=f,Fn.uShoreR.value=e),{at:(g,x)=>{const p=Ft.clamp(Math.floor((g+e)/i),0,t-1),m=Ft.clamp(Math.floor((x+e)/i),0,t-1);return c[m*t+p]},depthOf:h}}const is={uPaintFill:{value:new Et(.05,.07,.09)},uPaintWarm:{value:new Et(1,.95,.86)}},gc=`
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
`,gs=`
{
  float pl = dot(outgoingLight, vec3(.299, .587, .114));
  float al = max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
  float shade = 1. - smoothstep(.15, .9, pl / al);
  outgoingLight += diffuseColor.rgb * uPaintFill * (.35 + shade);
}
`,Lf={wood:{tint:12094050,tintK:.22,lift:.045,sat:1,blur:.7},drift:{tint:11832422,tintK:.25,lift:.04,sat:1,blur:.6},stone:{tint:13351066,tintK:.22,lift:.045,sat:1,blur:.6},palm:{tint:11901546,tintK:.1,lift:.035,sat:.95,blur:.5},chair:{tint:14731432,tintK:.14,lift:.04,sat:.9,blur:.5},soft:{tint:14205088,tintK:.15,lift:.05,sat:.95,blur:.8}};function xc(s,t){const e=Lf[t]||Lf.soft;Object.assign(s.uniforms,is,{uTint:{value:new Et(e.tint)},uGrade:{value:new Oe(e.tintK,e.lift,e.sat,e.blur)}}),s.vertexShader=`varying vec3 vPaintW;
`+s.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vPaintW = (modelMatrix * vec4(transformed, 1.)).xyz;`),s.fragmentShader=`varying vec3 vPaintW; uniform vec3 uTint; uniform vec4 uGrade;
`+gc+s.fragmentShader.replace("#include <map_fragment>",`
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
    `).replace("#include <opaque_fragment>",gs+`
#include <opaque_fragment>`)}function Wr(s,t){return!s.isMeshStandardMaterial||s.userData.painted||(s.userData.painted=t,s.roughnessMap=null,s.roughness=.95,s.metalness=0,s.normalScale&&s.normalScale.set(.3,.3),s.aoMap&&(s.aoMapIntensity=.5),s.onBeforeCompile=e=>xc(e,t),s.customProgramCacheKey=()=>"paint-v8-"+t,s.needsUpdate=!0),s}function x0(s,t){return s.traverse(e=>{if(e.isMesh)for(const n of Array.isArray(e.material)?e.material:[e.material])Wr(n,t)}),s}const tr=(s,t,e,n,i,o)=>Math.hypot((s-e)/i,(t-n)/o);function WM(s,t){const e=(Xn(s*.09+3,t*.09-2,3)-.5)*.22,[n,i]=re.l(s,t),o=tr(s,t,fn.x,fn.z,fn.rx+3.2,fn.rz+3.2),r=tr(n,i,0,-.5,13.4,14),a=tr(s,t,1,-12,11.5,6.5),l=tr(s,t,11,-8,3.8,6),c=tr(s,t,-8,-11.5,5,5.5),h=(f,d,g)=>{const x=Fs(.5+.5*(d-f)/g,0,1);return Te(d,f,x)-g*x*(1-x)};return h(h(h(h(o,r,.25),a,.25),l,.25),c,.25)+e}function XM(s,t){const e=Math.sin(s*.23+t*.11)*.45+Math.sin(t*.27-s*.13+1.3)*.35+(Xn(s*.12,t*.12,2)-.5)*1.2,n=Math.hypot(s-sc.x,t-sc.z),i=2.2*Math.exp(-(n*n)/50),o=Math.hypot(s-2,t+24.5),r=1*Math.exp(-(o*o)/(2*3.8*3.8)),a=Math.hypot(s+11,t+15),l=.7*Math.exp(-(a*a)/(2*3.2*3.2)),c=Te(i,2.05,xe(-n,-3,-1.2)*.6);return 4.55+e*xe(-t,12,18)+c+r+l}function qM(s,t,e,n){const i=re,o=Fi(s,t),r=Math.atan2(t,s),a=Te(.2,i.water-.02,xe(o,.45,1)),l=xe(-t,-1,5),c=xe(-s,0,5),h=1.18+.22*l+.16*c;let u=Te(i.water+.02,i.shore,xe(o,1,1.14));const f=1-xe(Math.abs(s),Xt.half,Xt.half+.8),d=xe(t,Xt.v0-3,Xt.v0-1.5)*(1-xe(t,Xt.v1+1.5,Xt.v1+3));u=Te(u,Xt.floor,f*d);const g=Xn(e*.25,n*.25,3)-.5,x=o+g*.14+Math.sin(r*7)*.03,m=5+4.8*xe(t,-4,5)+1.8*Math.sin(r*2.3+.7)+.8*Math.sin(r*5.1)+g*2.4,v=xe(x,h,h+.12),M=xe(x,h+.2,h+.34),y=v*.45+M*.55;let S=Te(u,m,y);const T=s-ke.u,E=(1-xe(Math.abs(T),1.6,3.2))*xe(t,3,4.5);if(E>0){const A=t-ke.v;let C=i.water-.3;C=Te(C,3.2,xe(A,0,.3)),C=Te(C,5.6,xe(A,1.3,1.6)),C=Te(C,8.6,xe(A,2.6,2.9)),C=Te(C,10.2,xe(A,4,4.8)),S=Te(S,C,E)}let _=o<1?a:S;E>0&&o<1&&(_=Te(_,Math.max(_,S),E*xe(t,ke.v-.2,ke.v+.2)));const b=f*(1-xe(t,-5.5,-4.5));_=Te(_,o<1?_:Xt.floor,b);const w=xe(o,h+.5,h+1.25);return{h:_,r:o,outer:w,ledge:h,rise:y}}function YM(s){const i=new Float32Array(30976),o=new Float32Array(30976).fill(1e9),r=[];for(let v=0;v<176;v++)for(let M=0;M<176;M++){const y=-22+M*.25,S=-22+v*.25,T=s.at(y,S);if(T>.6){const E=v*176+M;i[E]=T,o[E]=0,r.push(E)}}for(let v=0;v<r.length;v++){const M=r[v],y=M%176,S=(M-y)/176;for(const[T,E]of[[1,0],[-1,0],[0,1],[0,-1]]){const _=y+T,b=S+E;if(_<0||b<0||_>=176||b>=176)continue;const w=b*176+_;o[w]<=o[M]+.25||(o[w]=o[M]+.25,i[w]=i[M],r.push(w))}}let a=i.slice();for(let v=0;v<6;v++){const M=a.slice();for(let y=1;y<175;y++)for(let S=1;S<175;S++){const T=y*176+S;o[T]!==0&&(M[T]=(a[T]+a[T-1]+a[T+1]+a[T-176]+a[T+176])/5)}a=M}const l=(v,M)=>{const y=(v- -22)/.25,S=(M- -22)/.25;if(y<0||S<0||y>=175||S>=175)return[0,99];const T=Math.floor(y),E=Math.floor(S),_=y-T,b=S-E,w=E*176+T,A=C=>Te(Te(C[w],C[w+1],_),Te(C[w+176],C[w+176+1],_),b);return[A(a),A(o)]},c={};function h(v,M){const y=WM(v,M),S=s.at(v,M),T=xe(-M,1,4.5);if(y>1.25||T<=0)return-3;const[E,_]=re.l(v,M);let b=XM(v,M);const w=xe(v,2,9.5)*xe(M,-21,-11);b=Te(b,1.3+(Xn(v*.2,M*.2,2)-.5)*.4,w),b=Te(b,2.4,xe(-v,6,12)*xe(M,-15,-9)*.8);const A=qM(E,_,v,M),C=1-A.outer;b=Te(b,A.h,C);const z=xe(y,.72,1.02),P=xe(Ti(v*.08+9,M*.08),.45,.65),q=Te(b,-.6,Math.pow(z,Te(.8,1.6,P)));b=C>.5?Math.max(q,Te(q,A.h,xe(C,.5,1))):q,A.outer>0&&A.outer<1&&(b=Math.min(b,Te(A.h,q,xe(A.outer,0,1))+.01)),y>1.02&&(b=Te(b,-2.5,xe(y,1.02,1.2)));const[I,k]=l(v,M);if(k<6){const xt=1-xe(k,0,5.5),at=I-.02;b=Te(b,Math.max(Math.min(b,at+k*.3),at-k*.35),xt*.85)}$i(v,M,c);const B=1-xe(c.d,c.w,c.w+2.6);B>0&&!(C>.5&&A.r<1.02)&&(b=Te(b,c.y,B));const X=wn.rects[0],Q=Math.hypot(Math.max(0,X.u0-E,E-(X.u0+.8)),Math.max(0,X.v0-_,_-X.v1));Q<2.2&&(b=Te(b,wn.y-.03,1-xe(Q,.3,2.2)));const rt=jM(v,M);return S>.15&&rt>0&&(b=Te(b,Math.min(b,S-.25),rt)),b=Te(-3,b,T),b}const u=.2,f=ms.x0-2,d=ms.z0-2,g=Math.round((ms.x1+2-f)/u)+1,x=Math.round((3-d)/u)+1,p=new Float32Array(g*x);for(let v=0;v<x;v++)for(let M=0;M<g;M++)p[v*g+M]=h(f+M*u,d+v*u);return{at:(v,M)=>{const y=(v-f)/u,S=(M-d)/u,T=Math.floor(y),E=Math.floor(S);if(T<0||E<0||T>=g-1||E>=x-1)return-3;const _=E*g+T,b=y-T,w=S-E,A=p[_],C=p[_+1],z=p[_+g],P=p[_+g+1];return b+w<1?A+(C-A)*b+(z-A)*w:P+(z-P)*(1-b)+(C-P)*(1-w)},data:p,nx:g,nz:x,x0:f,z0:d,cell:u,apron:l}}function jM(s,t){return 1-(1-xe(Math.abs(s-.3),1.6,3.2))*xe(-t,10,10.8)}function KM(s,t,e){const{data:n,nx:i,nz:o,x0:r,z0:a,cell:l}=s,c=new Float32Array(i*o*3),h=new Float32Array(i*o*3),u=new Float32Array(i*o*4),f=new Et,d=new Et,g=[0,0,0],x={},p=new Et(6259252),m=new Et(8362560),v=new Et(9337960),M=new Et(14203018),y=new Et(11047016),S=new Et(13154448);for(let b=0;b<o;b++)for(let w=0;w<i;w++){const A=b*i+w,C=r+w*l,z=a+b*l,P=n[A];c[A*3]=C,c[A*3+1]=P,c[A*3+2]=z;const q=n[A+(w<i-1?1:0)]-n[A-(w>0?1:0)],I=n[A+(b<o-1?i:0)]-n[A-(b>0?i:0)],k=Math.hypot(q,I)/(2*l),B=Xn(C*.15,z*.15,3);f.copy(p).lerp(m,xe(B,.35,.7));const[X,Q]=re.l(C,z),rt=Fi(X,Q),xt=1-xe(rt,1.9,2.4),at=1-xe(rt,1.55,1.85);let St=xe(k+(B-.5)*.3,Te(.85,.55,at),Te(1.4,.95,at));St=Math.max(St,at*xe(rt,1.05,1.25)*(.35+.4*xe(Ti(C*.8,z*.8),.4,.7)));const Nt=(1-xe(P,.35,.9))*(1-xt);$i(C,z,x);const nt=(1-xe(x.d+(Ti(C*1.3,z*1.3)-.5)*.5,x.w*.3,x.w*.85))*.7;f.lerp(y,nt),f.lerp(v,St),f.lerp(M,Nt),xt>0&&rt<1.12&&f.lerp(S,(1-xe(rt,1,1.12))*.8);const Z=(1-xe(Math.abs(X),Xt.half,Xt.half+1))*xe(Q,Xt.v0-2,Xt.v0)*(1-xe(Q,Xt.v1+.5,Xt.v1+2));let ct=nt;Z>0&&(f.lerp(d.copy(v).lerp(M,.5),Z*.9),St*=1-Z,ct=Math.max(nt,Z));const[,Mt]=s.apron(C,z);if(Mt<3.5&&e){const vt=Fs(C*.85,-12,12),Bt=Fs(z*.85,-12,12);e(vt,Bt,g),g[0]+g[1]+g[2]>30&&(d.setRGB(g[0]/255,g[1]/255,g[2]/255,Be),f.lerp(d,(1-xe(Mt,0,3.5))*.75))}h[A*3]=f.r,h[A*3+1]=f.g,h[A*3+2]=f.b,u[A*4]=St,u[A*4+1]=Nt,u[A*4+2]=ct,u[A*4+3]=xt}const T=[];for(let b=0;b<o-1;b++)for(let w=0;w<i-1;w++){const A=b*i+w,C=A+1,z=A+i,P=z+1;if(Math.max(n[A],n[C],n[z],n[P])<-1.2)continue;const I=r+w*l,k=a+b*l;Math.abs(I)<13&&k>-13&&n[A]<t.at(I,k)-.1&&n[C]<t.at(I+l,k)-.1&&n[z]<t.at(I,k+l)-.1&&n[P]<t.at(I+l,k+l)-.1||T.push(A,z,C,C,z,P)}const E=new Re;E.setAttribute("position",new Fe(c,3)),E.setAttribute("color",new Fe(h,3)),E.setAttribute("aT",new Fe(u,4)),E.setIndex(T),E.computeVertexNormals();const _=new Ot(E,$M());return _.name="expansionTerrain",_.receiveShadow=!0,_.castShadow=!0,_}function $M(){const s=new Pe({vertexColors:!0,roughness:.95,metalness:0});return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Fn,is,{uLagY:{value:re.water},uLagC:{value:new Rt(re.cx,re.cz)},uLagR:{value:new Rt(re.rx,re.rz)},uLagF:{value:new Rt(re.fx,re.fz)}}),t.vertexShader=`attribute vec4 aT; varying vec4 vT; varying vec3 vTW; varying vec3 vTN;
`+t.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vT = aT; vTW = (modelMatrix * vec4(transformed, 1.)).xyz; vTN = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=`uniform float uLagY; uniform vec2 uLagC; uniform vec2 uLagR; uniform vec2 uLagF; varying vec4 vT; varying vec3 vTW; varying vec3 vTN;
`+Or+gc+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 sp = vTW.xz;
        vec3 N0 = normalize(vTN);
        float sDist = length(cameraPosition - vTW);
        float sNear = 1. - smoothstep(5., 26., sDist);
        float dapple = sNoise(sp * 1.1 + 2.) * .6 + sNoise(sp * 3.7) * .4;
        vec3 c = diffuseColor.rgb;
        float grassM = (1. - vT.x) * (1. - vT.y) * (1. - vT.z);
        vec3 gC = paintGrade(c, vec3(.24, .38, .09), .22, .045, 1.05) * (.84 + .32 * dapple);
        float blades = sNoise(vec2(sp.x * 70., sp.y * 30.)) * .5 + sNoise(vec2(sp.x * 30., sp.y * 70.) + 4.) * .5;
        gC *= 1. + (blades - .5) * .22 * sNear;
        gC = mix(gC, gC * vec3(1.12, 1.08, .78), smoothstep(.55, .8, dapple) * .5);
        gC = mix(gC, gC * vec3(.8, .95, .85), smoothstep(.45, .2, dapple) * .5);
        // 岩层纹理
        vec3 rp = vTW;
        float strata = pNoise(vec3(rp.x * .8, rp.y * 3.2, rp.z * .8)) * .6 + pNoise(rp * 2.4) * .4;
        vec3 rC = paintGrade(c, vec3(.62, .52, .4), .18, .05, 1.) * (.8 + .4 * strata);
        float mossN = sNoise(sp * 1.6 + vTW.y * .8) * .65 + sNoise(sp * 5.) * .35;
        float moss = smoothstep(.35 - vT.w * .3, .8, N0.y) * smoothstep(.4 - vT.w * .12, .65, mossN) * smoothstep(.5, 1., vTW.y);
        rC = mix(rC, vec3(.17, .3, .08) * (.85 + .3 * mossN), moss * (.5 + .4 * vT.w));
        float outerG = smoothstep(1.7, 2.1, length(vec2(dot(sp - uLagC, uLagR) / 6.2, (dot(sp - uLagC, uLagF) - .4) / 5.9)));
        float ivy = pNoise(vec3(vTW.x * .9, vTW.y * .45, vTW.z * .9)) * .65 + pNoise(vTW * 3.1) * .35;
        rC = mix(rC, vec3(.18, .32, .08) * (.8 + .4 * mossN), outerG * smoothstep(.42, .62, ivy + N0.y * .25) * smoothstep(.4, 1.2, vTW.y) * .85);
        float drip = smoothstep(.55, .75, pNoise(vec3(vTW.x * 1.6, vTW.y * .25, vTW.z * 1.6)));
        rC = mix(rC, vec3(.16, .28, .09), drip * vT.w * .45);
        vec3 sC = c * (.86 + .26 * dapple) * (1. + (sHash(floor(sp * 200.)) - .5) * .06 * sNear);
        sC *= .9 + .2 * sNoise(sp * 6. + 3.) * sNear + .1 * (1. - sNear);
        vec3 outC = mix(gC, sC, clamp(vT.y + vT.z, 0., 1.));
        outC = mix(outC, rC, vT.x * (1. - vT.y));
        float sd = shoreAt(sp).x;
        float wet = (1. - smoothstep(.08, .28, vTW.y)) * (1. - smoothstep(1., 2.5, -sd));
        outC *= mix(vec3(1.), vec3(.7, .62, .55), wet * .8);
        diffuseColor.rgb = outC;
      `).replace("#include <opaque_fragment>",`
        {
          float under = smoothstep(uLagY, uLagY - .1, vTW.y) * vT.w;
          if (under > 0. && sDist < 30.) {
            float ca = caustic(sp, uShoreT);
            outgoingLight += uShoreSunC * ca * .35 * under * (1. - uShoreDusk * .7);
          }
        }
        ${gs}
        #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"exp-terrain-v11",s}function li(s,t){if(t>5.4||t<-7.2)return!1;if(t<-6)return s>-.8&&s<1.2;const e=t>3.6?-.45:-.4,n=t>3.8?.5:t>-.8?.7:.48;return Math.abs(s-e)<n}function ZM(s,t,e,{cell:n=.1,R:i=13,zMax:o=17,free:r=()=>!1,stairs:a=()=>!1,surface:l=null,solid:c=t,reach:h=.85,dry:u=(d,g,x)=>x>=.03,bounds:f=null}={}){const d=f?-i-Math.ceil((-i-f.x0)/n)*n:-i,g=f?-i-Math.ceil((-i-f.z0)/n)*n:-i,x=f?Math.max(i,f.x1):i,p=d,m=g,v=Math.round((x-p)/n),M=Math.round((o-m)/n),y=new Float32Array(v*M);for(let I=0;I<M;I++)for(let k=0;k<v;k++)y[I*v+k]=s(p+k*n,m+I*n);const S=new Uint8Array(v*M),T=3;for(let I=T;I<M-T;I++)for(let k=T;k<v-T;k++){const B=I*v+k,X=y[B],Q=p+k*n,rt=m+I*n;if(!u(Q,rt,X)||t(Q,rt))continue;if(li(Q,rt)||a(Q,rt)){S[B]=2;continue}if(r(Q,rt)){S[B]=1;continue}const xt=(y[B+T]-y[B-T])/(2*T*n),at=(y[B+T*v]-y[B-T*v])/(2*T*n),St=Math.hypot(xt,at);let Nt=0;for(const nt of[1,-1,v,-v,2,-2,2*v,-2*v])Nt=Math.max(Nt,Math.abs(y[B+nt]-X));St<.62&&Nt<.2&&(S[B]=1)}const E=new Uint8Array(v*M),b=((I,k)=>Math.round((k-m)/n)*v+Math.round((I-p)/n))(e[0],e[1]),w=[b];for(E[b]=1;w.length;){const I=w.pop();for(const k of[1,-1,v,-v]){const B=I+k;if(E[B]||!S[B])continue;const X=S[B]===2||S[I]===2?.55:.2;Math.abs(y[B]-y[I])>X||(E[B]=1,w.push(B))}}const A=new Uint8Array(v*M),C=new Float32Array(v*M),z=new Uint8Array(v*M);for(let I=2;I<M-2;I++)for(let k=2;k<v-2;k++){const B=I*v+k,X=p+k*n,Q=m+I*n;C[B]=l?l(X,Q):y[B]}for(let I=3;I<M-3;I++)for(let k=3;k<v-3;k++){const B=I*v+k,X=C[B],Q=p+k*n,rt=m+I*n;if(!u(Q,rt,X)||c(Q,rt))continue;const xt=Math.min(Math.abs(C[B+1]-X),Math.abs(C[B-1]-X))/n,at=Math.min(Math.abs(C[B+v]-X),Math.abs(C[B-v]-X))/n;1/Math.sqrt(1+xt*xt+at*at)>.6&&(z[B]=1)}const P=[];for(let I=0;I<v*M;I++)E[I]&&(A[I]=1,P.push(I));const q=[];for(let I=-5;I<=5;I++)for(let k=-5;k<=5;k++){const B=Math.hypot(k,I);B>0&&B<=5.01&&(B<=1.5||k%2===0&&I%2===0||k===0||I===0)&&q.push([k,I,B])}for(;P.length;){const I=P.pop(),k=I%v,B=(I-k)/v;for(const[X,Q,rt]of q){const xt=k+X,at=B+Q;if(xt<3||at<3||xt>=v-3||at>=M-3)continue;const St=at*v+xt;if(A[St]||!z[St])continue;const Nt=C[St]-C[I];if(!(Nt>h||Nt<-1.2)){if(rt>1.5){let nt=!1;for(let Z=1;Z<rt;Z++){const ct=Math.round(B+Q*Z/rt)*v+Math.round(k+X*Z/rt);if(C[ct]>Math.max(C[I],C[St])+.1||c(p+ct%v*n,m+Math.floor(ct/v)*n)){nt=!0;break}}if(nt)continue}A[St]=1,P.push(St)}}}return{H:y,S:C,seen:E,ok:S,climb:A,nx:v,nz:M,x0:p,z0:m,cell:n,canStand(I,k){const B=Math.round((I-p)/n),X=Math.round((k-m)/n);return B<0||X<0||B>=v||X>=M?!1:A[X*v+B]===1},nearStand(I,k){const B=Math.round((I-p)/n),X=Math.round((k-m)/n);for(let Q=-2;Q<=2;Q++)for(let rt=-2;rt<=2;rt++){const xt=B+rt,at=X+Q;if(xt>=0&&at>=0&&xt<v&&at<M&&A[at*v+xt])return!0}return!1},at(I,k){const B=Math.round((I-p)/n),X=Math.round((k-m)/n);if(B<0||X<0||B>=v||X>=M)return 0;const Q=X*v+B;return E[Q]?S[Q]:0}}}const ye=qe.cabin.exteriorScale/1.15,ne=s=>s*ye,Kn={x:ne(-.04),y:ne(.66),z:ne(-.64)},JM=ne(4.22)-Kn.y,Pa=.008,QM={front:{wall:"front",a0:.466,a1:.91,y0:1.504,y1:1.984,d:.982},door:{wall:"front",a0:-.68,a1:-.356,y0:1.582,y1:1.924,d:.998},attic:{wall:"front",a0:-.284,a1:.146,y0:3.268,y1:3.638,d:1.043},left:{wall:"left",a0:-.906,a1:-.25,y0:1.472,y1:2.07,d:-1.593},right:{wall:"right",a0:-.902,a1:-.246,y0:1.468,y1:2.058,d:1.515}},v0=Object.fromEntries(Object.entries(QM).map(([s,t])=>{const e=ne(t.a0-Pa),n=ne(t.a1+Pa),i=ne(t.y0-Pa),o=ne(t.y1+Pa),r=ne(t.d),a=t.wall!=="front",l=a?r:(e+n)/2,c=a?(e+n)/2:r,h=(i+o)/2;return[s,{name:s,wall:t.wall,w:n-e,h:o-i,x:l,y:h,z:c,ix:l-Kn.x,iy:h-Kn.y,iz:c-Kn.z}]})),y0=ne(-.495),er={x0:ne(-.815),x1:ne(-.175),y0:ne(.72),y1:ne(2.17),z:ne(1.03)},po={deck:{x0:ne(-1.55),x1:ne(1.22),z0:ne(1.1),z1:ne(2.12),y:ne(.66)},steps:[{x0:ne(-.26),x1:ne(.58),z0:ne(2.08),z1:ne(2.3),y:ne(.495)},{x0:ne(-.26),x1:ne(.58),z0:ne(2.3),z1:ne(2.48),y:ne(.33)},{x0:ne(-.26),x1:ne(.58),z0:ne(2.48),z1:ne(2.68),y:ne(.165)}],walls:[[ne(-1.86),ne(1.8),ne(-2.46),ne(1.14)],[ne(-1.42),ne(-1.26),ne(1.1),ne(2.12)],[ne(.98),ne(1.16),ne(1.1),ne(2.02)],[ne(-1.56),ne(-.38),ne(2),ne(2.16)],[ne(.74),ne(1.22),ne(1.86),ne(2.04)],[ne(-1.38),ne(-1.23),ne(1.9),ne(2.04)],[ne(.97),ne(1.2),ne(1.87),ne(2.03)],[ne(-.4),ne(-.27),ne(2.14),ne(2.7)],[ne(.59),ne(.73),ne(2.1),ne(2.7)]]};let gh=404;const ie=()=>(gh=gh*16807%2147483647)/2147483647,Jn=s=>new Et(s);class vc{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.m=[]}v(t,e,n,i,o=0,r=0,a=0){return this.p.push(t,e,n),this.n.push(r,1,a),this.c.push(i.r,i.g,i.b),this.m.push(o),this.p.length/3-1}blade(t,e,n,i,o,r,a,l,c=4,h=0){const u=Math.cos(e),f=Math.sin(e),d=-f,g=u,x=this.p.length/3,p=new Et;for(let m=0;m<=c;m++){const v=m/c,M=n*(1-o)*v+n*o*.35*v*v,y=n*o*v-r*n*v*v,S=i*Math.sin(Math.PI*Math.min(1,.15+v*.85))+5e-4;p.copy(a).lerp(l,v);for(const T of[-1,1])this.v(t[0]+u*M+d*S*T,t[1]+y,t[2]+f*M+g*S*T,p,h,u*.35,f*.35);if(m<c){const T=x+m*2;this.i.push(T,T+1,T+2,T+1,T+3,T+2)}}}leaf(t,e,n,i,o,r,a,l=0){const c=this.v(t[0],t[1],t[2],r,l,e[0]*.4,e[2]*.4),h=t[0]+e[0]*i*.45,u=t[1]+e[1]*i*.45,f=t[2]+e[2]*i*.45,d=r.clone().lerp(a,.5),g=this.v(h+n[0]*o,u+n[1]*o,f+n[2]*o,d,l,e[0]*.4,e[2]*.4),x=this.v(h-n[0]*o,u-n[1]*o,f-n[2]*o,d,l,e[0]*.4,e[2]*.4),p=this.v(t[0]+e[0]*i,t[1]+e[1]*i,t[2]+e[2]*i,a,l,e[0]*.4,e[2]*.4);this.i.push(c,g,p,c,p,x)}disc(t,e,n,i=0,o=0,r=6,a=0,l=0){const c=this.v(t[0],t[1],t[2],n,a),h=this.p.length/3,u=Math.cos(o),f=Math.sin(o);for(let d=0;d<r;d++){const g=d/r*Math.PI*2,x=Math.cos(g)*e,p=Math.sin(g)*e,m=p*i+l;this.v(t[0]+x*u+p*f,t[1]+m,t[2]-x*f+p*u,n,a),this.i.push(c,h+d,h+(d+1)%r)}}stem(t,e,n,i,o=0,r=0){const a=this.p.length/3;this.v(t[0]-n,t[1],t[2],i),this.v(t[0]+n,t[1],t[2],i),this.v(t[0]+o-n*.6,t[1]+e,t[2]+r,i),this.v(t[0]+o+n*.6,t[1]+e,t[2]+r,i),this.i.push(a,a+1,a+2,a+1,a+3,a+2)}geo(){const t=new Re;return t.setAttribute("position",new se(this.p,3)),t.setAttribute("normal",new se(this.n,3)),t.setAttribute("color",new se(this.c,3)),t.setAttribute("aMask",new se(this.m,1)),t.setIndex(this.i),t}}function t2(){const s=new vc,t=Jn(6257204),e=Jn(12040298),n=Jn(14271626),i=Jn(15785134);for(let o=0;o<11;o++){const r=o/11*6.28+ie()*.5;s.blade([Math.cos(r)*.03,0,Math.sin(r)*.03],r,.45+ie()*.3,.012,.85,.35,t,e,4)}for(let o=0;o<6;o++){const r=ie()*6.28,a=.7+ie()*.3,l=.08+ie()*.12,c=Math.cos(r)*l,h=Math.sin(r)*l;s.stem([0,0,0],a,.004,n,c,h),s.stem([0,0,0],a,.004,n,c,h);for(let u=0;u<7;u++){const f=u/7,d=a-.16+f*.16,g=r+(u%2?.9:-.9)+ie(),x=[Math.cos(g)*.6,-.75,Math.sin(g)*.6],p=[-Math.sin(g),0,Math.cos(g)];s.leaf([c*(d/a),d,h*(d/a)],x,p,.05-f*.015,.011,n,i)}}return s.geo()}function e2(){const s=new vc,t=Jn(4155946),e=Jn(8826954);for(let n=0;n<8;n++){const i=n/8*6.28+ie()*.4,o=.32+ie()*.16,r=Math.cos(i),a=Math.sin(i),l=-a,c=r,h=9;for(let u=1;u<=h;u++){const f=u/h,d=o*f*.85,g=o*(.75*Math.sin(f*2.2)+.05),x=[r*d,g,a*d],p=.075*Math.sin(Math.PI*(.15+f*.8)),m=t.clone().lerp(e,f*.7);for(const v of[-1,1]){const M=[l*v*.85+r*.5,-.15,c*v*.85+a*.5];s.leaf(x,M,[r,0,a],p,.016,m,e)}}s.blade([0,0,0],i,o,.006,.6,.45,t,e,4)}return s.geo()}function n2(){const s=new vc,t=Jn(3956266),e=Jn(8364618);for(let n=0;n<190;n++){const i=ie()*6.28,o=Math.acos(1-ie()*1.05),r=.26+ie()*.06,a=Math.sin(o)*Math.cos(i),l=Math.cos(o),c=Math.sin(o)*Math.sin(i),h=[a*r*1.1,l*r*.8+.06,c*r*1.1],u=ie()*6.28,f=[a*.7+Math.cos(u)*.5,l*.6+.2,c*.7+Math.sin(u)*.5],d=[-Math.sin(u),.2,Math.cos(u)],g=Ft.clamp(l*.8+.2+(ie()-.5)*.3,0,1),x=t.clone().lerp(e,g);s.leaf(h,f,d,.1+ie()*.05,.045,x.clone().multiplyScalar(.8),x)}for(let n=0;n<10;n++){const i=n/10*6.28;s.blade([0,0,0],i,.34,.14,.75,.45,t,t.clone().lerp(e,.4),3)}return s.geo()}function i2(s){const t=new vc,e=Jn(6193718),n=Jn(16777215),i=Jn(15906354),o=s==="daisy"||s==="butter"?3:4;for(let r=0;r<o;r++){const a=r/o*6.28+ie(),l=.03+ie()*.05,c=(s==="daisy"?.2:s==="butter"?.15:s==="blue"?.17:.13)*(.8+ie()*.45),h=[Math.cos(a)*l*.5,0,Math.sin(a)*l*.5],u=Math.cos(a)*l,f=Math.sin(a)*l;t.stem(h,c,.003,e,u,f);const d=[h[0]+u,c,h[2]+f],g=.35+ie()*.3,x=ie()*6.28,p=s==="daisy"?9:5,m=s==="daisy"?.026:s==="butter"?.018:s==="blue"?.02:.022,v=Math.cos(x),M=Math.sin(x);for(let y=0;y<p;y++){const S=y/p*6.28,T=Math.cos(S),E=Math.sin(S),_=[T*v+E*M,E*g+(s==="butter"?.35:.1),-T*M+E*v],b=[-E*v+T*M,T*g,E*M+T*v];t.leaf(d,_,b,m,m*(s==="daisy"?.22:.5),n,n,1)}t.disc([d[0],d[1]+.003,d[2]],m*.32,s==="blue"?Jn(16774864):i,g,x,5),r%2===0&&t.leaf([h[0],.03,h[2]],[Math.cos(a),.6,Math.sin(a)],[-Math.sin(a),0,Math.cos(a)],.06,.012,e,Jn(8364106))}return t.geo()}function Ia(s,t,e,n){const i=new Pe({vertexColors:!0,roughness:.9,side:we});return i.onBeforeCompile=o=>{o.uniforms.uWind=s,Object.assign(o.uniforms,is),o.vertexShader=`uniform float uWind; attribute float aMask;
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
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",gs+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"flora-v9-"+n,i}function M0(){const s=[],t=[],e=[],n=(o,r,a)=>{const l=s.length/3;s.push(0,0,0),t.push(1,1,1);for(const[c,h]of r)s.push(c*o,0,h),t.push(a,a,a);for(let c=1;c<r.length;c++)e.push(l,l+c,l+c+1)};for(const o of[-1,1]){const r=(a,l,c,h,u)=>Array.from({length:13},(f,d)=>{const g=d/12*Math.PI*2,x=Math.cos(g)*c,p=Math.sin(g)*h;return[Math.max(.004,a+x*Math.cos(u)-p*Math.sin(u)),l+x*Math.sin(u)+p*Math.cos(u)]});n(o,r(.035,.018,.035,.024,.4),.45),n(o,r(.025,-.02,.024,.02,-.4),.4)}{const o=s.length/3;s.push(-.004,0,.03,.004,0,.03,-.003,0,-.035,.003,0,-.035);for(let r=0;r<4;r++)t.push(.12,.1,.08);e.push(o,o+1,o+2,o+1,o+3,o+2)}const i=new Re;return i.setAttribute("position",new se(s,3)),i.setAttribute("color",new se(t,3)),i.setIndex(e),i}function s2(){const s=[0,.25,0],t=[1,1,1],e=[],n=30;for(let o=0;o<n;o++){const r=o/n*Math.PI*2,a=.35+.65*Math.pow(Math.abs(Math.cos(r*2.5)),3);s.push(Math.cos(r)*a,0,Math.sin(r)*a),t.push(.85,.8,.8),e.push(0,1+(o+1)%n,1+o)}const i=new Re;return i.setAttribute("position",new se(s,3)),i.setAttribute("color",new se(t,3)),i.setIndex(e),i.computeVertexNormals(),i}function o2(s,{tufts:t,free:e}){gh=404;const{group:n}=s,i=s.coreTerrain||s.terrain,o=s.beach.coreShore,r=s.props.lighthouse,a=new de,l=new Ne,c=new L,h=new L,u=new L(0,1,0),f=new Et,d=new ue;d.name="flora",n.add(d);const g=s.sideTable,x=(W,O,G=0)=>!(g&&Math.hypot(W-g.x,O-g.z)<.45+G||Math.hypot(W-s.lounger.x,O-s.lounger.z)<1+G||Math.hypot(W-s.bench.x,O-s.bench.z)<.9+G||Math.hypot(W-s.campfire.x,O-s.campfire.z)<1+G||Math.hypot(W-s.log.x,O-s.log.z)<1+G||Math.abs(W)<1.8&&O>s.pierRect.z0-.8),p=(W,O,G,K,ht=!1)=>{const ut=new Pn(W,O,Math.max(1,G.length));return ut.count=G.length,G.forEach((U,R)=>{K(U,R,ut),ut.setMatrixAt(R,a)}),ut.receiveShadow=!0,ut.castShadow=ht,ut.computeBoundingSphere(),d.add(ut),ut},m=(W,O,G,K,ht=K)=>{l.setFromAxisAngle(u,ie()*6.28),a.compose(h.set(W,O,G),l,c.set(K,ht,K))},v=[];for(let W=4.2;W<10;W+=.15)for(let O=-10.5;O<10.5;O+=.15){const G=i.at(O,W);if(G<.2||G>.55)continue;let K=0,ht=-9;for(let U=0;U<8;U++){const R=i.at(O+Math.cos(U*.785)*.35,W+Math.sin(U*.785)*.35);K+=R,ht=Math.max(ht,R)}const ut=G-K/8;ut>.07&&G>=ht&&v.push([O,G,W,ut])}v.sort((W,O)=>O[3]-W[3]);const M=[];for(const W of v){if(M.length>=9)break;!e(W[0],W[2])||!x(W[0],W[2],.2)||li(W[0],W[2])||Math.abs(W[0]+.4)<1.3||M.some(O=>Math.hypot(O[0]-W[0],O[2]-W[2])<1.6)||M.push(W)}const y=[],S=(W,O,G=1)=>{e(W,O)&&x(W,O)&&y.push([W,i.at(W,O),O,G])};for(const W of M)S(W[0],W[2],.62),S(W[0]+.18,W[2]+.1,.45);for(let W=0,O=0;W<2e4&&O<34;W++){const G=(ie()*2-1)*11,K=-10+ie()*19,ht=i.at(G,K),ut=-o.at(G,K),U=ht>.4&&ht<.9&&K>2.5,R=ut>1&&ut<2.6&&ht>.25&&ht<1.2&&K<4;if(!(U||R)||!e(G,K)||!x(G,K,.3)||Math.abs(G+.4)<1.4||y.some(ft=>Math.hypot(ft[0]-G,ft[2]-K)<.9))continue;const it=2+Math.floor(ie()*3);for(let ft=0;ft<it;ft++)S(G+(ie()-.5)*.5,K+(ie()-.5)*.5,.7+ie()*.35);O++}for(const[W,O,G]of[[.9,-1.5,.8],[1.15,-1.35,.65],[.7,-1.7,.7],[-1.1,-1.3,.6]])S(s.lounger.x+W,s.lounger.z+O,G);const T=p(t2(),Ia(s.wind,.12,1,"oats"),y,([W,O,G,K],ht,ut)=>{m(W,O-.02,G,K,K*(.9+ie()*.2)),ut.setColorAt(ht,f.setRGB(1,.98+ie()*.05,.9+ie()*.1))}),E=[],_=[],b=(W,O,G,K)=>{e(O,G)&&x(O,G,.2)&&W.push([O,i.at(O,G),G,K])},w=(W,O)=>s.cabinLocal(W*ye,0,O*ye),A=[];for(let W=-2.5;W<=1.2;W+=.22)A.push([-2.02,W]),A.push([1.95,W]);for(let W=-2;W<=2;W+=.22)A.push([W,-2.62]);for(let W=-1.9;W<=-.55;W+=.2)A.push([W,2.3]);for(let W=.85;W<=1.25;W+=.2)A.push([W,2.22]);for(let W=1.3;W<=1.9;W+=.2)A.push([W,1.3]);for(let W=1.3;W<=2.2;W+=.22)A.push([-1.68,W]),A.push([1.35,W]);A.forEach(([W,O],G)=>{const K=w(W+(ie()-.5)*.08,O+(ie()-.5)*.08),ht=i.at(K.x,K.z);if(ht<.1||i.normalY(K.x,K.z,.12)<.6)return;const ut=G%2===0,U=Math.max(0,s.props.wooden_cabin.holder.position.y-ht),R=(ut?1.35:1.45)+ie()*.35+U*2.2;(ut?_:E).push([K.x,ht,K.z,Math.min(R,1.6),R])});for(let W=0;W<26;W++){const O=W/26*6.28,G=2.45+ie()*.25,K=r.x+Math.cos(O)*G,ht=r.z+Math.sin(O)*G;Math.hypot(K-s.gallery.entry.x,ht-s.gallery.entry.z)<1.3||b(W%2?E:_,K,ht,.8+ie()*.4)}for(let W=-6.2;W<-.6;W+=.55)for(const O of[-1,1])ie()<.35||b(ie()<.6?E:_,-.4+O*(1.05+ie()*.35),W+ie()*.3,.7+ie()*.35);for(let W=0,O=0;W<3e4&&O<70;W++){const G=(ie()*2-1)*11,K=-11+ie()*16,ht=i.at(G,K);if(ht<.45)continue;let ut=0;for(const[U,R]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])ut=Math.max(ut,i.at(G+U,K+R)-ht);ut<.25||Math.abs(G+.4)<1.2||!e(G,K)||!x(G,K,.2)||E.some(U=>Math.hypot(U[0]-G,U[2]-K)<.6)||_.some(U=>Math.hypot(U[0]-G,U[2]-K)<.7)||((ie()<.55?E:_).push([G,ht,K,.7+ie()*.45]),O++)}for(const[W,O]of s.palms)if(!(i.at(W,O)<.5))for(let G=0;G<2;G++){const K=ie()*6.28;b(E,W+Math.cos(K)*.65,O+Math.sin(K)*.65,.8)}const C=p(e2(),Ia(s.wind,.05,.4,"fern"),E,([W,O,G,K,ht],ut,U)=>{m(W,O-.02,G,K,ht??K),U.setColorAt(ut,f.setRGB(.92+ie()*.12,1,.9+ie()*.1))}),z=p(n2(),Ia(s.wind,.025,.35,"shrub"),_,([W,O,G,K,ht],ut,U)=>{m(W,O-.04,G,K,(ht??K)*(.85+ie()*.3)),U.setColorAt(ut,f.setRGB(.9+ie()*.15,.95+ie()*.1,.88+ie()*.12))},!0),P={daisy:[16775920,16774372],butter:[16765502,16761402],blue:[9417972,10922224,10275062],pink:[16165052,16301259,15899310]},q=Object.keys(P),I=Object.fromEntries(q.map(W=>[W,[]])),k=(W,O,G,K,ht)=>{for(let ut=0;ut<K;ut++){const U=ie()*6.28,R=ht*Math.sqrt(ie()),it=W+Math.cos(U)*R,ft=O+Math.sin(U)*R;if(!e(it,ft)||!x(it,ft))continue;const At=i.at(it,ft);At<.4||I[G].push([it,At,ft])}},B=[];for(let W=0;W<t.length&&B.length<46;W++){const O=t[Math.floor(ie()*t.length)];B.some(G=>Math.hypot(G[0]-O[0],G[2]-O[2])<.9)||(B.push(O),k(O[0],O[2],q[B.length%4],7+Math.floor(ie()*6),.35+ie()*.25))}[[-2.6,2.6],[-2.2,3.4],[-1.3,3.1],[1.6,3],[2.4,2.2],[2.6,.6],[-2.7,.8],[-2.6,-.6],[2.5,-1.2],[-1,3.9],[1.5,3.8],[.2,4.3],[-3.2,1.8],[3,1.4]].forEach(([W,O],G)=>{const K=w(W,O);k(K.x,K.z,q[G%4],12,.45)});for(const W of _)ie()<.3&&k(W[0]+.3,W[2]+.2,q[Math.floor(ie()*4)],4,.2);const Q=Ia(s.wind,.05,.2,"flower"),rt=q.map(W=>p(i2(W),Q,I[W],([O,G,K],ht,ut)=>{const U=1.35+ie()*.7;m(O,G-.01,K,U);const R=P[W];ut.setColorAt(ht,f.set(R[Math.floor(ie()*R.length)]))})),xt=M0(),at=[16766042,16751184,8366335,16747176,16773312],Nt=[[-1.8,3.4],[-2.6,2.8],[-1,3.8],[-2.4,3.8],[-1.4,4.3]].map(([W,O])=>w(W,O)).map((W,O)=>{const G=new Ze({vertexColors:!0,color:at[O],side:we}),K={value:O*1.7};G.onBeforeCompile=ut=>{ut.uniforms.uT=s.wind,ut.uniforms.uP=K,ut.vertexShader=`uniform float uT, uP;
`+ut.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float fl = .25 + .8 * (.5 + .5 * sin(uT * 14. + uP));
        float ax = abs(position.x);
        transformed.x = sign(position.x) * ax * cos(fl);
        transformed.y = ax * sin(fl);`)},G.customProgramCacheKey=()=>"butterfly-v9";const ht=new Ot(xt,G);return ht.scale.setScalar(1.5),d.add(ht),{m:ht,h:W,i:O}}),nt=[],Z=[],ct=[],Mt=(W,O)=>s.isSand(W,O)&&e(W,O)&&x(W,O)&&i.normalY(W,O,.12)>.9&&-o.at(W,O)>.4,vt=s.lounger;for(const[W,O]of[[.75,1.25],[-.55,1.35],[1.3,.6]]){const G=vt.x+W,K=vt.z+O;Mt(G,K)&&nt.push([G,i.at(G,K),K])}for(let W=0;W<6e3&&(nt.length<6||Z.length<40||ct.length<10);W++){const O=(ie()*2-1)*11,G=4+ie()*7;if(!Mt(O,G))continue;const K=-o.at(O,G),ht=i.at(O,G);nt.length<6&&K<1.5&&ie()<.05?nt.push([O,ht,G]):Z.length<40&&K<2.2&&ie()<.2?Z.push([O,ht,G]):ct.length<10&&K>.8&&K<2.5&&ie()<.05&&ct.push([O,ht,G])}for(const W of M)for(let O=0;O<5;O++){const G=ie()*6.28,K=.25+ie()*.2,ht=W[0]+Math.cos(G)*K,ut=W[2]+Math.sin(G)*K;e(ht,ut)&&x(ht,ut)&&Z.push([ht,i.at(ht,ut),ut])}const Bt=p(s2(),new Pe({vertexColors:!0,roughness:.9,side:we}),[],([W,O,G],K,ht)=>{m(W,O+.004,G,.035+ie()*.012),ht.setColorAt(K,f.set(K%2?15764090:16031882))}),Ht=p(new Ye(1,10,6),new Pe({roughness:.8}),Z,([W,O,G],K,ht)=>{const ut=.012+ie()*.016;l.setFromAxisAngle(u,ie()*6.28),a.compose(h.set(W,O+ut*.12,G),l,c.set(ut*1.25,ut*.32,ut)),ht.setColorAt(K,f.set([11575956,13154984,11052190,13812396][K%4]))}),Y=new He(.008,.016,1,6,4).rotateZ(Math.PI/2),bt=Y.attributes.position;for(let W=0;W<bt.count;W++)bt.setZ(W,bt.getZ(W)+Math.sin((bt.getX(W)+.5)*3)*.04);Y.computeVertexNormals();const _t=p(Y,new Pe({color:14207152,roughness:1}),ct,([W,O,G])=>{l.setFromAxisAngle(u,ie()*6.28),a.compose(h.set(W,O+.006,G),l,c.set(.2+ie()*.2,1,1))},!0);function yt(W){for(const O of Nt){const G=W*.35+O.i*1.9,K=O.h.x+Math.sin(G)*.5+Math.sin(G*2.3)*.15,ht=O.h.z+Math.cos(G*.8)*.45,ut=i.at(K,ht)+.7+Math.sin(W*1.3+O.i)*.15+Math.sin(W*5+O.i)*.02,U=O.h.x+Math.sin(G+.05)*.5+Math.sin((G+.05)*2.3)*.15,R=O.h.z+Math.cos((G+.05)*.8)*.45;O.m.position.set(K,ut,ht),O.m.rotation.set(-.25,Math.atan2(U-K,R-ht),0,"YXZ")}}return yt(0),{group:d,oatMesh:T,fernMesh:C,shrubMesh:z,flowers:rt,butterflies:Nt,starMesh:Bt,flatMesh:Ht,twigMesh:_t,update:yt,counts:{oats:y.length,ferns:E.length,shrubs:_.length,wildflowers:q.reduce((W,O)=>W+I[O].length,0),dunes:M.length,stars:nt.length}}}let xh=2027;const ge=()=>(xh=xh*16807%2147483647)/2147483647;function _0(s,t=13,e=.1){const n=Math.round(2*t/e),i=new Uint8Array(n*n*3),o=new Float32Array(n*n).fill(-99);return s.updateMatrixWorld(!0),s.traverse(r=>{if(!r.isMesh||!r.material.map?.image)return;const a=r.material.map.image,l=512,c=document.createElement("canvas");c.width=c.height=l;const h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(a,0,0,l,l);const u=h.getImageData(0,0,l,l).data,f=r.material.map.flipY,d=r.geometry.attributes.position,g=r.geometry.attributes.uv,x=r.geometry.index,p=new Float32Array(d.count*3),m=new L;for(let M=0;M<d.count;M++)m.fromBufferAttribute(d,M).applyMatrix4(r.matrixWorld),p[M*3]=m.x,p[M*3+1]=m.y,p[M*3+2]=m.z;const v=x?x.count:d.count;for(let M=0;M<v;M+=3){const y=x?x.getX(M):M,S=x?x.getX(M+1):M+1,T=x?x.getX(M+2):M+2,E=(p[y*3]+t)/e,_=(p[y*3+2]+t)/e,b=(p[S*3]+t)/e,w=(p[S*3+2]+t)/e,A=(p[T*3]+t)/e,C=(p[T*3+2]+t)/e,z=(w-C)*(E-A)+(A-b)*(_-C);if(Math.abs(z)<1e-9)continue;const P=Math.max(0,Math.ceil(Math.min(E,b,A))),q=Math.min(n-1,Math.floor(Math.max(E,b,A))),I=Math.max(0,Math.ceil(Math.min(_,w,C))),k=Math.min(n-1,Math.floor(Math.max(_,w,C)));for(let B=I;B<=k;B++)for(let X=P;X<=q;X++){const Q=((w-C)*(X-A)+(A-b)*(B-C))/z,rt=((C-_)*(X-A)+(E-A)*(B-C))/z,xt=1-Q-rt;if(Q<0||rt<0||xt<0)continue;const at=Q*p[y*3+1]+rt*p[S*3+1]+xt*p[T*3+1],St=B*n+X;if(at<=o[St])continue;o[St]=at;const Nt=Q*g.getX(y)+rt*g.getX(S)+xt*g.getX(T);let nt=Q*g.getY(y)+rt*g.getY(S)+xt*g.getY(T);f&&(nt=1-nt);const Z=(Math.min(l-1,Math.max(0,nt*l|0))*l+Math.min(l-1,Math.max(0,Nt*l|0)))*4;i[St*3]=u[Z],i[St*3+1]=u[Z+1],i[St*3+2]=u[Z+2]}}}),(r,a,l)=>{const c=Math.round((r+t)/e),h=Math.round((a+t)/e);if(c<0||h<0||c>=n||h>=n)return l[0]=l[1]=l[2]=0,l;const u=(h*n+c)*3;return l[0]=i[u],l[1]=i[u+1],l[2]=i[u+2],l}}function r2(){const s=[],t=[],e=[],n=[];for(let r=0;r<9;r++){const a=r/9*Math.PI*2+ge()*.8,l=.015+ge()*.05,c=.08+ge()*.11,h=.01+ge()*.007,u=.04+ge()*.07,f=Math.cos(a)*l,d=Math.sin(a)*l,g=Math.cos(a),x=Math.sin(a),p=-x,m=g,v=s.length/3,M=3;for(let y=0;y<=M;y++){const S=y/M,T=h*(1-S*.92),E=f+g*u*S*S,_=d+x*u*S*S,b=c*S;for(const w of[-1,1]){s.push(E+p*T*w,b,_+m*T*w),e.push(g*.3,1,x*.3);const A=.62+S*.55;t.push(A*(.9+S*.25),A,A*(.85-S*.2))}if(y<M){const w=v+y*2;n.push(w,w+1,w+2,w+1,w+3,w+2)}}}const o=new Re;return o.setAttribute("position",new se(s,3)),o.setAttribute("normal",new se(e,3)),o.setAttribute("color",new se(t,3)),o.setIndex(n),o}function La(s,t,e){const n=new Pe({roughness:.9,metalness:0,side:we,...t});return n.onBeforeCompile=i=>{i.uniforms.uWind=s,Object.assign(i.uniforms,is),i.vertexShader=`uniform float uWind;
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
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",gs+`
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"foliage-v8"+e,n}function a2(s){xh=2027;const{group:t}=s,e=s.coreTerrain||s.terrain,n=new Set(t.children),i=s.colorAt||_0(s.base),o=[0,0,0],r=s.props.wooden_cabin,a=s.props.lighthouse,l=Math.cos(r.yaw),c=Math.sin(r.yaw),h=(O,G)=>{if(li(O,G)||li(O+.15,G)||li(O-.15,G)||s.onPier(O,G))return!0;const K=O-r.x,ht=G-r.z,ut=K*l-ht*c,U=K*c+ht*l;if(Math.abs(ut)<2.35&&U>-3.1&&U<1.6||ut>-2&&ut<1.6&&U>=1.6&&U<2.7||ut>-.6&&ut<1&&U>=2.7&&U<3.5||Math.hypot(O-a.x,G-a.z)<2.3)return!0;for(const[R,it]of s.palms)if(Math.hypot(O-R,G-it)<.4)return!0;for(const R of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(O-R.x,G-R.z)<.9)return!0;return!1},u=[],f=(O,G,K)=>G>O*.92&&G>K*1.6&&G>45;for(let O=0;O<9e4&&u.length<3600;O++){const G=(ge()*2-1)*12,K=-12+ge()*20,ht=e.at(G,K);ht<.45||(i(G,K,o),!f(o[0],o[1],o[2]))||e.normalY(G,K,.15)<.82||h(G,K)||Math.sin(G*1.3+K*.7)*Math.sin(K*1.1-G*.4)<-.55&&ge()<.6||u.push([G,ht,K,o[0],o[1],o[2]])}const d=s.beach.coreShore,g=(O,G)=>{if(li(O,G)||s.onPier(O,G)||Math.abs(O)<1.25&&G>s.pierRect.z0-.1)return!1;const K=O-r.x,ht=G-r.z,ut=K*l-ht*c,U=K*c+ht*l;if(Math.abs(ut)<1.95*ye&&U>-2.55*ye&&U<1.2*ye||ut>-1.65*ye&&ut<1.3*ye&&U>=1.2*ye&&U<2.2*ye||ut>-.5*ye&&ut<.85*ye&&U>=2.2*ye&&U<2.9*ye||Math.hypot(O-a.x,G-a.z)<1.9)return!1;for(const[it,ft]of s.palms)if(Math.hypot(O-it,G-ft)<.32)return!1;for(const it of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(O-it.x,G-it.z)<.75)return!1;return Math.hypot(O-s.sideTable.x,G-s.sideTable.z)<.35?!1:e.at(O,G)>.08&&d.at(O,G)<-.6&&e.normalY(O,G,.12)>.75},x=[],p=(O,G,K,ht,ut,U=1)=>{for(let R=0,it=0;R<ut&&it<ut*5;it++){const ft=ge()*Math.PI*2,At=K+(ht-K)*ge()*ge(),wt=O+Math.cos(ft)*At,Kt=G+Math.sin(ft)*At;g(wt,Kt)&&(x.push([wt,e.at(wt,Kt),Kt,U]),R++)}};for(const[O,G,K]of s.palms)p(O,G,.32,1.3*K,70,1.25);p(a.x,a.z,1.9,2.8,120,1.2);const m=(O,G,K,ht=.35)=>{const ut=s.cabinLocal(O*ye,0,G*ye);p(ut.x,ut.z,0,ht,K,1.2)};for(let O=-2.5;O<=1.2;O+=.35)m(-2.1,O,6),m(2.1,O,6);for(let O=-2;O<=2;O+=.35)m(O,-2.7,6);for(const O of[-1.8,-1.3,-.8,1,1.45])m(O,2.4,8);m(-.65,2.75,6,.2),m(1,2.75,6,.2);for(let O=-6.5;O<5.2;O+=.22)for(const G of[-1,1]){const K=-.42+G*(.78+ge()*.3);g(K,O)&&ge()<.8&&x.push([K,e.at(K,O),O+ge()*.2,1.05])}for(let O=0,G=0;O<3e4&&G<1100;O++){const K=(ge()*2-1)*11.5,ht=-11+ge()*21,ut=e.at(K,ht);let U=0;for(const[it,ft]of[[.35,0],[-.35,0],[0,.35],[0,-.35]])U=Math.max(U,e.at(K+it,ht+ft)-ut);const R=ut>.38&&ut<.6&&ht>3&&Math.sin(K*1.9+ht*1.3)>.4;(U>.22||R&&ge()<.12)&&(ut<.3&&ge()<.7||g(K,ht)&&(x.push([K,ut,ht,1.1]),G++))}for(const O of[-1,1])p(O*1.5,s.pierRect.z0+.1,.05,.45,10,.8);p(s.lounger.x+.6,s.lounger.z-1.3,.05,.5,12,.8),p(s.bench.x+.9,s.bench.z-.6,.05,.4,8,.75),p(s.log.x,s.log.z,.8,1,6,.7);const v=new de,M=new Ne,y=new L,S=new L,T=new L(0,1,0),E=new Et,_=new Pn(r2(),La(s.wind,{vertexColors:!0},.06),Math.max(1,u.length+x.length));_.count=u.length+x.length;const b=new Et(7576130);u.forEach(([O,G,K,ht,ut,U],R)=>{const it=.6+ge()*.75;M.setFromAxisAngle(T,ge()*Math.PI*2),v.compose(S.set(O,G-.01,K),M,y.set(it*1.2,it*(.7+ge()*.5),it*1.2)),_.setMatrixAt(R,v),E.setRGB(ht/255,ut/255,U/255,Be),E.lerp(b,.45).offsetHSL((ge()-.5)*.04,.02,(ge()-.4)*.05),_.setColorAt(R,E)});const w=new Et(10135130);x.forEach(([O,G,K,ht],ut)=>{const U=u.length+ut,R=(.6+ge()*.55)*ht*(G<.45?.75:1);M.setFromAxisAngle(T,ge()*Math.PI*2),v.compose(S.set(O,G-.012,K),M,y.set(R*1.3,R*(.8+ge()*.6),R*1.3)),_.setMatrixAt(U,v),E.copy(b).lerp(w,G<.5?.6:ge()*.3).offsetHSL((ge()-.5)*.04,0,(ge()-.5)*.06),_.setColorAt(U,E)}),_.receiveShadow=!0,_.computeBoundingSphere(),t.add(_);const A=[];for(let O=0;O<5;O++){const G=O/5*Math.PI*2;A.push(new To(.014,6).rotateX(-Math.PI/2+.25).rotateY(-G).translate(Math.cos(G)*.014,.15,Math.sin(G)*.014))}const C=ic(A),z=new He(.003,.004,.15,3,1,!0).translate(0,.075,0),P=[];for(let O=0;O<u.length&&P.length<420;O+=1){const G=u[O*7919%u.length];Math.sin(G[0]*.9+1.3)*Math.cos(G[2]*1.1)<.15||ge()<.4||P.push(G)}for(const O of x)O[1]>.4&&ge()<.09&&P.push(O);const q=new Pn(C,La(s.wind,{emissive:2763306},.06),Math.max(1,P.length)),I=new Pn(z,La(s.wind,{color:6982202},.06),Math.max(1,P.length));q.count=I.count=P.length;const k=[16774364,16766042,11063536,16774364,16763976,12114164];P.forEach(([O,G,K],ht)=>{const ut=.95+ge()*.6;M.setFromAxisAngle(T,ge()*6.28),v.compose(S.set(O+.03,G-.01,K),M,y.set(ut,ut,ut)),q.setMatrixAt(ht,v),I.setMatrixAt(ht,v),q.setColorAt(ht,E.set(k[Math.floor(ge()*k.length)]))});for(const O of[q,I])O.receiveShadow=!0,O.computeBoundingSphere();const B=o2(s,{tufts:u,free:g}),X=ic([0,1,2].map(O=>new To(.018,7).rotateX(-Math.PI/2).translate(Math.cos(O*2.1)*.016,.03,Math.sin(O*2.1)*.016))),Q=[];for(let O=0;O<u.length&&Q.length<500;O+=7){const G=u[O];if(!(Math.sin(G[0]*1.7)*Math.cos(G[2]*1.3+1)<.2))for(let K=0;K<4;K++){const ht=G[0]+(ge()-.5)*.3,ut=G[2]+(ge()-.5)*.3;g(ht,ut)&&Q.push([ht,e.at(ht,ut),ut])}}const rt=new Pn(X,La(s.wind,{},.02),Math.max(1,Q.length));rt.count=Q.length,Q.forEach(([O,G,K],ht)=>{const ut=.8+ge()*.7;M.setFromAxisAngle(T,ge()*6.28),v.compose(S.set(O,G,K),M,y.set(ut,ut,ut)),rt.setMatrixAt(ht,v),rt.setColorAt(ht,E.set(7313992).offsetHSL(0,0,(ge()-.5)*.06))}),rt.receiveShadow=!0,rt.computeBoundingSphere(),t.add(rt);const xt=x.filter((O,G)=>G%5===0&&O[1]>.7&&O[2]<4.5&&(i(O[0],O[2],o),f(o[0],o[1],o[2]))),at=new Ye(1,8,4,0,Math.PI*2,0,Math.PI/2),St=new Pn(at,new Pe({roughness:1}),Math.max(1,xt.length));St.count=xt.length,xt.forEach(([O,G,K],ht)=>{const ut=.05+ge()*.08;M.setFromAxisAngle(T,ge()*6.28),v.compose(S.set(O,G-.01,K),M,y.set(ut*1.3,ut*.4,ut)),St.setMatrixAt(ht,v),St.setColorAt(ht,E.set(7179326).offsetHSL((ge()-.5)*.03,0,(ge()-.5)*.05))}),St.receiveShadow=!0,St.computeBoundingSphere(),t.add(St);const Nt=[],nt=[],Z=[],ct=(O,G,K,ht)=>{for(let ut=0;ut<ht;ut++){const U=ge()*6.28,R=K*Math.sqrt(ge()),it=O+Math.cos(U)*R,ft=G+Math.sin(U)*R;!s.isSand(it,ft)||!g(it,ft)||(ut%3?Nt:nt).push([it,e.at(it,ft),ft])}};ct(s.lounger.x,s.lounger.z,1.8,60),ct(s.bench.x,s.bench.z,1.5,30),ct(s.campfire.x,s.campfire.z,1.6,30);for(const O of[-1,1])ct(O*1.7,s.pierRect.z0+.4,.9,30);for(const[O,G]of s.palms)ct(O,G,1.2,16);const Mt=Nt.length,vt=nt.length;for(let O=0;O<4e4&&(Nt.length<Mt+260||nt.length<vt+110||Z.length<6);O++){const G=(ge()*2-1)*12,K=3+ge()*9;if(!s.isSand(G,K)||h(G,K))continue;const ht=e.at(G,K);if(e.normalY(G,K,.12)<.9)continue;const ut=-d.at(G,K);if(ut<.35)continue;const U=ut<1.6;Nt.length<Mt+260&&(U||ge()<.12)?Nt.push([G,ht,K]):nt.length<vt+110&&U?nt.push([G,ht,K]):Z.length<6&&ut>1&&ut<2.4&&ge()<.05&&Z.push([G,ht,K])}const Bt=(O,G,K,ht)=>{const ut=new Pn(O,K,Math.max(1,G.length));return ut.count=G.length,G.forEach((U,R)=>{ht(U,R,ut),ut.setMatrixAt(R,v)}),ut.receiveShadow=!0,ut.computeBoundingSphere(),t.add(ut),ut},Ht=new dn,Y=Bt(new Hs(1,1),Nt,new Pe({roughness:.9}),([O,G,K],ht,ut)=>{const U=.007+Math.pow(ge(),3)*.02;M.setFromEuler(Ht.set(0,ge()*6.28,0)),v.compose(S.set(O,G+U*.15,K),M,y.set(U*1.3,U*.55,U)),ut.setColorAt(ht,E.setHSL(.07+ge()*.04,.15+ge()*.15,.35+ge()*.2))}),bt=new Ye(1,10,4,0,Math.PI,0,Math.PI/2),_t=bt.attributes.position;for(let O=0;O<_t.count;O++){const G=Math.atan2(_t.getZ(O),_t.getX(O)),K=1+.08*Math.sin(G*12);_t.setXYZ(O,_t.getX(O)*K,_t.getY(O)*.35,_t.getZ(O)*K)}bt.computeVertexNormals();const yt=Bt(bt,[],new Pe({roughness:.7,side:we}),([O,G,K],ht,ut)=>{const U=.015+ge()*.016;M.setFromEuler(Ht.set((ge()-.5)*.3,ge()*6.28,0)),v.compose(S.set(O,G+.002,K),M,y.set(U,U,U)),ut.setColorAt(ht,E.set([16180948,15910056,15258288,16446698][ht%4]))}),W=Bt(new He(.014,.022,1,8).rotateZ(Math.PI/2),Z,new Pe({color:12098684,roughness:1}),([O,G,K])=>{const ht=.18+ge()*.16;M.setFromEuler(Ht.set(0,ge()*6.28,0)),v.compose(S.set(O,G+.008,K),M,y.set(ht,.8,1))});if(W.castShadow=!0,s.coreTerrain){const O=new de,G=new L;for(const K of t.children)n.has(K)||K.traverse(ht=>{if(!ht.isInstancedMesh)return;let ut=!1;for(let U=0;U<ht.count;U++){ht.getMatrixAt(U,O),G.setFromMatrixPosition(O);const R=s.terrain.at(G.x,G.z)-e.at(G.x,G.z);R>.01&&(O.elements[13]+=R,ht.setMatrixAt(U,O),ut=!0)}ut&&(ht.instanceMatrix.needsUpdate=!0,ht.computeBoundingSphere())})}return{grass:_,flowers:q,clover:rt,moss:St,pebble:Y,shell:yt,wood:W,counts:{grass:u.length+x.length,clover:Q.length,moss:xt.length,flowers:P.length,pebbles:Nt.length,shells:nt.length,woods:Z.length,...B.counts},colorAt:i,flora:B}}class pn{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.s=[]}v(t,e,n,i,o,r,a,l=0){return this.p.push(t,e,n),this.n.push(i,o,r),this.c.push(a.r,a.g,a.b),this.s.push(l),this.p.length/3-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}add(t,e,n,i){const o=t,r=o.attributes.position,a=o.attributes.normal,l=new Ee().getNormalMatrix(e),c=this.p.length/3,h=new L,u=new L,f=new Et;for(let d=0;d<r.count;d++)h.fromBufferAttribute(r,d).applyMatrix4(e),u.fromBufferAttribute(a,d).applyMatrix3(l).normalize(),n(h,u,f),this.v(h.x,h.y,h.z,u.x,u.y,u.z,f,i?i(h):0);if(o.index)for(let d=0;d<o.index.count;d++)this.i.push(c+o.index.getX(d));else for(let d=0;d<r.count;d++)this.i.push(c+d)}limb(t,e,n,i,o=8,r=7,a){const l=new Hh(t.map(g=>new L(...g))),c=l.computeFrenetFrames(o,!1),h=this.p.length/3,u=new Et,f=new L,d=new L;for(let g=0;g<=o;g++){const x=g/o;l.getPointAt(x,f);const p=e+(n-e)*x;for(let m=0;m<=r;m++){const v=m/r*Math.PI*2;d.copy(c.normals[g]).multiplyScalar(Math.cos(v)).addScaledVector(c.binormals[g],Math.sin(v));const M=f.x+d.x*p,y=f.y+d.y*p,S=f.z+d.z*p;if(u.copy(i),a&&a(u,x,v,M,y,S),this.v(M,y,S,d.x,d.y,d.z,u),g<o&&m<r){const T=h+g*(r+1)+m,E=T+r+1;this.i.push(T,T+1,E,T+1,E+1,E)}}}}leaf(t,e,n,i,o,r,a,l,c=1){const h=this.v(t.x,t.y,t.z,l.x,l.y,l.z,r,c*.6),u=(m,v,M)=>(Nf.copy(r).lerp(a,M),this.v(t.x+e.x*i*m+n.x*o*v,t.y+e.y*i*m+n.y*o*v,t.z+e.z*i*m+n.z*o*v,l.x,l.y,l.z,Nf,c)),f=u(.3,.9,.3),d=u(.7,.75,.7),g=u(1,0,1),x=u(.7,-.75,.7),p=u(.3,-.9,.3);this.i.push(h,f,d,h,d,g,h,g,x,h,x,p)}build(){const t=new Re;return t.setAttribute("position",new se(this.p,3)),t.setAttribute("normal",new se(this.n,3)),t.setAttribute("color",new se(this.c,3)),t.setAttribute("aSway",new se(this.s,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}}const Nf=new Et,nr=(s,t,e,n=1,i=n,o=n,r=0,a=0,l=0)=>new de().compose(new L(s,t,e),new Ne().setFromEuler(new dn(a,r,l,"YXZ")),new L(n,i,o)),c2=new L;function hr(s=1,t=2,e=.22){let n=new Hs(1,t);n.deleteAttribute("normal"),n.deleteAttribute("uv"),n=d0(n);const i=n.attributes.position,o=new L;for(let r=0;r<i.count;r++){o.fromBufferAttribute(i,r);const a=Xn(o.x*1.3+s*3.1+o.y*.7,o.z*1.3-o.y*.9+s,3)-.5,l=Ti(o.x*3+s+o.y*2,o.z*3-o.y)-.5;o.multiplyScalar(1+a*e*2+l*e*.5);for(let c=0;c<5;c++){const h=s*1.7+c*1.3,u=Math.cos(h),f=Math.sin(h),d=c%2?.4:-.1,g=Math.hypot(u,d,f),x=(o.x*u+o.y*d+o.z*f)/g;x>.72&&o.addScaledVector(c2.set(u/g,d/g,f/g),-(x-.72)*.7)}o.x*=1+Math.sin(o.y*9+s)*.03,o.z*=1+Math.sin(o.y*9+s)*.03,o.y<-.3&&(o.y=-.3+(o.y+.3)*.5),i.setXYZ(r,o.x,o.y,o.z)}return n.computeVertexNormals(),n}function b0(s,t=.4){const e=new Et(s),n=new Et(7178810);return(i,o,r)=>{const a=Xn(i.x*1.7+i.y,i.z*1.7-i.y*.6,2);r.copy(e).multiplyScalar(.85+.3*a),r.lerp(n,xe(o.y+(a-.5)*.6,.55,.9)*t)}}const fl=(()=>{let s=new Hs(1,1);return s.deleteAttribute("normal"),s.deleteAttribute("uv"),s=d0(s),s.computeVertexNormals(),s})();function ti(s,t,e,n,i,o,r,a,l,{leaves:c=40,leafLen:h=.5,crown:u=null,core:f=!0,sway:d=1}={}){const[g,x,p]=l,m=u||[e,n,i,o],v=(A,C,z)=>{const P=Fs(A*.55+.45+(C-.5)*.35,0,1);return P<.5?z.copy(g).lerp(x,P*2):z.copy(x).lerp(p,(P-.5)*2)},M=(A,C,z,P)=>(P.set((A-e)/o*.6+(A-m[0])/m[3]*.5,(C-n)/r*.6+(C-m[1])/m[3]*.5+.35,(z-i)/a*.6+(z-m[2])/m[3]*.5),P.normalize()),y=new L,S=new Et,T=new Et;if(f){const A=fl.attributes.position,C=s.p.length/3;for(let z=0;z<A.count;z++){const P=e+A.getX(z)*o*.82,q=n+A.getY(z)*r*.82,I=i+A.getZ(z)*a*.82;M(P,q,I,y),v(A.getY(z)-.25,.4,S),s.v(P,q,I,y.x,y.y,y.z,S,d*.5)}for(let z=0;z<fl.index.count;z++)s.i.push(C+fl.index.getX(z))}const E=new L,_=new L,b=new L,w=new L;for(let A=0;A<c;A++){const C=t()*Math.PI*2,z=Math.acos(1-t()*1.75),P=Math.sin(z)*Math.cos(C),q=Math.cos(z),I=Math.sin(z)*Math.sin(C),k=.72+t()*.22;E.set(e+P*o*k,n+q*r*k,i+I*a*k),M(E.x,E.y,E.z,y);const B=t()*Math.PI*2;w.set(Math.cos(B),(t()-.5)*.8,Math.sin(B)),_.set(P,q,I).multiplyScalar(.45).addScaledVector(w,.8).normalize(),b.crossVectors(_,y).normalize(),b.lengthSq()<.1&&b.set(1,0,0);const X=t();v(q*.7+(E.y-m[1])/m[3]*.4,X,T),S.copy(T).multiplyScalar(.82);const Q=h*(.75+t()*.5);s.leaf(E,_,b,Q,Q*.42,S,T,y,d)}}const Os=(s,t,e)=>[new Et(s),new Et(t),new Et(e)];function ds(s,{amp:t=.06,key:e="leaf",height:n=0,side:i=we,tintMask:o=!1}={}){const r=new Pe({vertexColors:!0,roughness:.92,metalness:0,side:i});return r.onBeforeCompile=a=>{a.uniforms.uWind=s,Object.assign(a.uniforms,is),a.vertexShader=`uniform float uWind; attribute float aSway;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        mat3 fim = mat3(instanceMatrix);
        vec3 ip = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
      #else
        mat3 fim = mat3(1.);
        vec3 ip = (modelMatrix * vec4(position, 1.)).xyz;
      #endif
      float ph = ip.x * .35 + ip.z * .25;
      float gust = sin(uWind * 1.2 - ph) * .6 + sin(uWind * 2.7 + ph * 2.1 + position.x) * .25 + .35;
      float sw = aSway;
      ${n?`sw *= clamp(position.y / ${n.toFixed(2)}, 0., 1.); sw *= sw;`:""}
      vec3 wv = vec3(.8, .15 * sin(uWind * 3. + position.z * 2.), .6) * gust * ${t.toFixed(3)} * sw;
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);`),o&&(a.vertexShader=a.vertexShader.replace("#include <color_vertex>",`
        vColor = vec3(1.);
        vColor *= color;
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz *= mix(vec3(1.), instanceColor.xyz, step(.99, color.r) * step(.99, color.g));
        #endif`)),a.fragmentShader=`uniform vec3 uPaintFill;
`+a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",gs+`
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"leaf-v11-"+e,r}function mo(s="rock",{strata:t=1,moss:e=0}={}){const n=new Pe({vertexColors:!0,roughness:.95,metalness:0});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,is),i.vertexShader=`varying vec3 vSW; varying vec3 vSN;
`+i.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      #ifdef USE_INSTANCING
        mat4 sm = modelMatrix * instanceMatrix;
      #else
        mat4 sm = modelMatrix;
      #endif
      vSW = (sm * vec4(transformed, 1.)).xyz; vSN = normalize(mat3(sm) * objectNormal);`),i.fragmentShader=`varying vec3 vSW; varying vec3 vSN;
`+gc+i.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        {
          float st = pNoise(vSW * vec3(1.2, 3.5, 1.2)) * .6 + pNoise(vSW * 4.) * .4;
          vec3 c = diffuseColor.rgb * (1. + (st - .5) * ${(.35*t).toFixed(3)});
          c *= mix(vec3(1.), uPaintWarm, .3);
          ${e?`float mn = pNoise(vSW * 1.5) ; c = mix(c, vec3(.2, .32, .08), smoothstep(.5, .9, normalize(vSN).y) * smoothstep(.4, .7, mn) * ${e.toFixed(2)});`:""}
          diffuseColor.rgb = c;
        }`).replace("#include <opaque_fragment>",gs+`
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"solid-v11-"+s,n}function Zn(s,t,e,n,{cast:i=!1,receive:o=!0}={}){const r=new Pn(s,t,Math.max(1,e.length));r.count=e.length;const a=new de;return e.forEach((l,c)=>{n(l,c,a,r),r.setMatrixAt(c,a)}),r.castShadow=i,r.receiveShadow=o,r.computeBoundingSphere(),r}function l2(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Ii(s);return n.colorSpace=Be,n}const Ds=s=>new Et(s);function yr(s,t=.18){return(e,n,i,o,r,a)=>{e.multiplyScalar(1-t/2+t*(.5+.5*Math.sin(i*5+r*1.3+s)))}}function h2(s=11){const t=Ci(s),e=new pn,n=new pn,i=7;e.limb([[0,-.4,0],[.03,2,0],[-.02,5,.02],[0,i,0]],.24,.04,Ds(9063988),10,8,yr(s));const o=Os(2050612,3107392,6065992),r=8;for(let a=0;a<r;a++){const l=a/(r-1),c=1.7+l*(i-2),h=1.5*(1-l*.82)+.15,u=Math.max(4,Math.round(7-l*3)),f=t()*6.28;for(let d=0;d<u;d++){const g=f+d/u*Math.PI*2+(t()-.5)*.3,x=h*(.55+t()*.15),p=Math.cos(g)*x,m=Math.sin(g)*x;e.limb([[0,c+.25,0],[p*.6,c+.05,m*.6],[p,c-.1,m]],.05,.015,Ds(8013360),3,4);const v=.42+h*.32;ti(n,t,p,c-.05,m,v*1.15,v*.42,v*1.15,o,{leaves:30,leafLen:.32,crown:[0,c+.4,0,h+.4]})}ti(n,t,0,c+.15,0,h*.5+.2,.35,h*.5+.2,o,{leaves:14,leafLen:.4,crown:[0,c+.4,0,h+.4]})}return ti(n,t,0,i+.1,0,.28,.5,.28,o,{leaves:16,leafLen:.35}),{trunk:e.build(),leaves:n.build(),r:.28,h:i}}function u2(s=21){const t=Ci(s),e=new pn,n=new pn,i=Ds(8018500);e.limb([[0,-.5,0],[.08,.8,.02],[-.05,1.8,.06],[.05,2.8,0]],.62,.36,i,10,10,yr(s,.25));for(let l=0;l<5;l++){const c=l/5*6.28+t()*.4;e.limb([[Math.cos(c)*.2,.6,Math.sin(c)*.2],[Math.cos(c)*.6,.1,Math.sin(c)*.6],[Math.cos(c)*1,-.25,Math.sin(c)*1]],.26,.06,i,5,6,yr(l))}const o=Os(2906666,5212724,10272846),r=[0,4.6,0,3.2],a=[[0,5.6,0,1.7]];for(let l=0;l<7;l++){const c=l/7*6.28+t()*.4,h=1.5+t()*.6;a.push([Math.cos(c)*h,4.1+t()*1,Math.sin(c)*h,1.15+t()*.35])}for(let l=0;l<4;l++){const c=l/4*6.28+.5,h=.9;a.push([Math.cos(c)*h,5.3+t()*.5,Math.sin(c)*h,1.2])}for(const[l,c,h,u]of a){e.limb([[0,2.4,0],[l*.45,3.1+(c-4)*.3,h*.45],[l*.85,c-.3,h*.85]],.22,.06,i,6,6,yr(l)),ti(n,t,l,c,h,u,u*.8,u,o,{leaves:110,leafLen:.42,crown:r});for(let f=0;f<3;f++){const d=t()*6.28;ti(n,t,l+Math.cos(d)*u*.7,c+(t()-.2)*u*.6,h+Math.sin(d)*u*.7,u*.55,u*.45,u*.55,o,{leaves:36,leafLen:.36,crown:r})}}return{trunk:e.build(),leaves:n.build(),r:.62,h:7}}function f2(s=31){const t=Ci(s),e=new pn,n=new pn,i=Ds(15656660),o=Ds(4866104),r=6.4,a=(t()-.5)*.4,l=[[0,-.3,0],[a*.3,1.8,.05],[a*.7,3.8,-.04],[a,r,0]];e.limb(l,.13,.035,i,28,8,(u,f,d,g,x)=>{Math.sin(x*9+s)*Math.sin(d*2+x*3.1+s)>.62&&u.lerp(o,.75),x<.4&&u.lerp(o,.25)});const c=Os(5208628,8826440,12900464),h=[a,4.8,0,1.8];for(let u=0;u<11;u++){const f=u/10,d=2.6+f*3.2,g=u*2.4+t()*.5,x=(1.25-f*.6)*(.8+t()*.4),p=a*(d/r),m=p+Math.cos(g)*x,v=Math.sin(g)*x,M=d+.7;e.limb([[p,d,0],[p+(m-p)*.5,d+.4,v*.5],[m,M,v]],.04,.012,Ds(13616304),4,4);const y=.55+t()*.25;ti(n,t,m,M,v,y,y*.85,y,c,{leaves:60,leafLen:.26,crown:h,core:!1}),ti(n,t,m*1.05+.2,M-.35,v+.15,y*.6,y*.6,y*.6,c,{leaves:22,leafLen:.24,crown:h,core:!1})}return ti(n,t,a,r+.2,0,.6,.6,.6,c,{leaves:30,leafLen:.34,crown:h}),{trunk:e.build(),leaves:n.build(),r:.16,h:r}}function d2(s=41){const t=Ci(s),e=new pn,n=new pn;e.limb([[0,-.4,0],[.2,1.2,.1],[.1,2.4,0]],.22,.1,Ds(7230528),6,6,yr(s));const i=Os(2775598,5016120,9616464),o=[0,3,0,1.8];for(let r=0;r<6;r++){const a=r/6*6.28,l=r?.9:0;ti(n,t,Math.cos(a)*l,2.7+t()*.8+(r?0:.6),Math.sin(a)*l,.95,.75,.95,i,{leaves:50,leafLen:.36,crown:o})}return{trunk:e.build(),leaves:n.build(),r:.24,h:4.2}}function w0(s=51,t=Os(3103788,5934648,10667098)){const e=Ci(s),n=new pn,i=[0,.3,0,.7];ti(n,e,0,.32,0,.55,.42,.55,t,{leaves:50,leafLen:.2,crown:i,sway:.6});for(let o=0;o<3;o++){const r=o*2.1+e();ti(n,e,Math.cos(r)*.35,.22,Math.sin(r)*.35,.36,.3,.36,t,{leaves:18,leafLen:.22,crown:i,sway:.6})}return n.build()}class ei{constructor(){this.parts=[]}add(t,e,n=0,i=0,o=0,r=0,a=0,l=0,c=1,h=c,u=c){let f=t.index?t.toNonIndexed():t.clone();for(const m of Object.keys(f.attributes))m!=="position"&&m!=="normal"&&f.deleteAttribute(m);f.attributes.normal||f.computeVertexNormals();const d=new de().compose(new L(n,i,o),new Ne().setFromEuler(new dn(r,a,l,"YXZ")),new L(c,h,u));f.applyMatrix4(d);const g=new Et(e),x=f.attributes.position.count,p=new Float32Array(x*3);for(let m=0;m<x;m++)p[m*3]=g.r,p[m*3+1]=g.g,p[m*3+2]=g.b;return f.setAttribute("color",new Fe(p,3)),this.parts.push(f),this}box(t,e,n,i,o,r,a,l=0,c=0,h=0){return this.add(new Bn(t,e,n),i,o,r,a,c,l,h)}cyl(t,e,n,i,o,r,a,l=12,c=0,h=0,u=0){return this.add(new He(t,e,n,l),i,o,r,a,c,h,u)}ball(t,e,n,i,o,r=1,a=1,l=1,c=10){return this.add(new Ye(t,c,Math.max(4,c>>1)),e,n,i,o,0,0,0,r,a,l)}tube(t,e,n,i=16,o=5){const r=new Hh(t.map(a=>new L(...a)));return this.add(new Gh(r,i,e,o,!1),n)}coil(t,e,n,i,o,r,a,l,c=0){const h=[],u=Math.ceil(o*14);for(let f=0;f<=u;f++){const d=f/u,g=d*o*Math.PI*2,x=i+Math.sin(g*3)*c;h.push([t+Math.cos(g)*x,e+d*o*r+Math.sin(g*2)*c,n+Math.sin(g)*x])}return this.tube(h,a,l,u*2,5)}build(t="soft",{cast:e=!0,side:n=Ri}={}){const i=ic(this.parts),o=new Pe({vertexColors:!0,roughness:.95,side:n});Wr(o,t);const r=new Ot(i,o);return r.castShadow=e,r.receiveShadow=!0,r}}function p2(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.15,"rgba(255,255,255,.55)"),e.addColorStop(.4,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Ii(s);return n.colorSpace=Be,n}let dl=null;function oc(s,t,e=.4){dl||(dl=p2());const n=new pi(new Pi({map:dl,color:s,transparent:!0,opacity:e,blending:en,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n.renderOrder=7,n}function m2(s,t,e,n,i=1){s.cyl(.07*i,.08*i,.025*i,4864560,t,e,n,8),s.cyl(.012*i,.09*i,.07*i,4864560,t,e+.21*i,n,8),s.cyl(.085*i,.085*i,.018*i,10122308,t,e+.17*i,n,8);for(let l=0;l<4;l++){const c=l*Math.PI/2+Math.PI/4;s.box(.012*i,.16*i,.012*i,4864560,t+Math.cos(c)*.065*i,e+.09*i,n+Math.sin(c)*.065*i)}s.add(new Ai(.025*i,.006*i,5,12),4864560,t,e+.265*i,n);const a=new Ot(new He(.055*i,.055*i,.15*i,8),new Ze({color:16760944,toneMapped:!1}));return a.position.set(t,e+.09*i,n),a}const Ls=s=>new Et(s);function g2(){const s=Ci(7),t=new pn,e=Ls(3103270),n=Ls(7313976),i=Ls(13030502),o=new Et;for(let r=0;r<7;r++){const a=s()*6.28,l=s()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,u=.32+s()*.26,f=.018+s()*.012,d=.08+s()*.12,g=s()*6.28,x=Math.cos(g),p=Math.sin(g),m=t.p.length/3,v=3;for(let M=0;M<=v;M++){const y=M/v;y<.5?o.copy(e).lerp(n,y*2):o.copy(n).lerp(i,(y-.5)*2);const S=c+x*d*y*y,T=u*y*(1-.1*y),E=h+p*d*y*y,_=f*(1-y*.95);if(t.v(S-p*_,T,E+x*_,x*.25,1,p*.25,o,y),t.v(S+p*_,T,E-x*_,x*.25,1,p*.25,o,y),M<v){const b=m+M*2;t.i.push(b,b+1,b+2,b+1,b+3,b+2)}}}return t.build()}function x2(s){const t=new Pe({vertexColors:!0,roughness:.9,side:we});return t.onBeforeCompile=e=>{e.uniforms.uWind=s,Object.assign(e.uniforms,is),e.vertexShader=`uniform float uWind; attribute float aSway; varying float vWave;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 ip = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
      vec2 wd = normalize(vec2(.8, .6));
      float along = dot(ip.xz, wd);
      float wave = sin(along * .55 - uWind * 1.6 + sin(ip.z * .3 + ip.x * .2) * 1.5) * .5 + .5;
      float wave2 = sin(along * 1.3 - uWind * 2.4 + ip.x * .7) * .5 + .5;
      float gust = .25 + wave * .75 + wave2 * .25;
      float k = aSway * aSway;
      vec3 wv = vec3(wd.x, 0., wd.y) * gust * .2 * k;
      wv.y = -gust * .05 * k;
      wv.x += sin(uWind * 4. + ip.x * 3. + position.z * 9.) * .015 * k;
      mat3 fim = mat3(instanceMatrix);
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);
      vWave = wave * aSway;`),e.fragmentShader=`uniform vec3 uPaintFill; varying float vWave;
`+e.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight *= .92 + .16 * vWave;
`+gs+`
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"meadow-grass-v11",t}function Df(s){const t=Ci(s==="daisy"?3:5),e=new pn,n=Ls(5208622),i=Ls(16777215),o=Ls(15773744),r=new L,a=new L,l=new L,c=new L(0,1,0),h=4;for(let u=0;u<h;u++){const f=t()*6.28,d=.05+t()*.12,g=(s==="daisy"?.55:.42)*(.8+t()*.4),x=Math.cos(f)*d*.4,p=Math.sin(f)*d*.4,m=Math.cos(f)*d,v=Math.sin(f)*d;for(const[b,w]of[[.006,0],[0,.006]]){const A=e.v(x-b,0,p-w,0,1,0,n,0),C=e.v(x+b,0,p+w,0,1,0,n,0),z=e.v(m+b,g,v+w,0,1,0,n,1),P=e.v(m-b,g,v-w,0,1,0,n,1);e.quad(A,C,z,P)}const M=s==="daisy"?10:5,y=s==="daisy"?.05:.04,S=.3+t()*.4,T=t()*6.28;r.set(m,g,v);for(let b=0;b<M;b++){const w=b/M*6.28+T;a.set(Math.cos(w),Math.sin(w)*S+(s==="daisy"?.05:.3),Math.sin(w)).normalize(),l.set(-Math.sin(w),0,Math.cos(w)),e.leaf(r,a,l,y,y*(s==="daisy"?.22:.5),i,i,c,1)}const E=e.v(m,g+.008,v,0,1,0,o,1),_=[];for(let b=0;b<6;b++){const w=b/6*6.28;_.push(e.v(m+Math.cos(w)*y*.3,g+.006,v+Math.sin(w)*y*.3,0,1,0,o,1))}for(let b=0;b<6;b++)e.tri(E,_[b],_[(b+1)%6]);r.set(x,.05,p),a.set(Math.cos(f),.8,Math.sin(f)).normalize(),l.set(-Math.sin(f),0,Math.cos(f)),e.leaf(r,a,l,.14,.02,n,Ls(8364106),c,.3)}return e.build()}function ur(s,t){const e=Math.hypot((s-fn.x)/(fn.rx+2),(t-fn.z)/(fn.rz+2)),[n,i]=re.l(s,t);return(1-xe(e,.85,1.15))*xe(Fi(n,i),2.1,2.6)}function v2(s){const{group:t,terrain:e,colliders:n,wind:i,occluders:o}=s,r=Ci(2026),a=new ue;a.name="meadow",t.add(a);const l={},c=(Z,ct)=>e.at(Z,ct),h=(Z,ct,Mt)=>($i(Z,ct,l),l.d>l.w+Mt),u={pine:[],oak:[],birch:[]},f=[],d=(Z,ct,Mt,vt)=>{let Bt=c(ct,Mt);for(let Y=0;Y<6;Y++){const bt=Y*1.047;Bt=Math.min(Bt,c(ct+Math.cos(bt)*.4*vt,Mt+Math.sin(bt)*.4*vt))}const Ht={kind:Z,x:ct,y:Bt-.05,z:Mt,s:vt,ry:r()*6.28};return u[Z].push(Ht),f.push(Ht),Ht},g=d("oak",sc.x-.8,sc.z-1,1.05),x=[["pine",-13,-20.5,.8],["pine",-12.2,-18,.68],["pine",-2.4,-27.4,.8],["pine",.2,-26.4,.7],["pine",3.6,-23.8,.75],["pine",5,-21.6,.65],["oak",1.8,-21.6,.72],["birch",-1.6,-19.4,.8],["birch",-.7,-20.3,.7],["birch",-2,-20.8,.72],["birch",3.8,-18.4,.75],["birch",4.6,-19.4,.65],["birch",-10.4,-15.6,.72],["birch",-9.4,-14.8,.62],["birch",-4.8,-26.2,.75]];for(const[Z,ct,Mt,vt]of x)d(Z,ct,Mt,vt);const p={pine:h2(),oak:u2(),birch:f2()},m=mo("bark",{strata:.6}),v=ds(i,{amp:.07,key:"tree"}),M=new Ne,y=new L,S=new L,T=new L(0,1,0),E=new Et;for(const Z of Object.keys(u)){const ct=p[Z],Mt=(vt,Bt,Ht,Y)=>{M.setFromAxisAngle(T,vt.ry),Ht.compose(y.set(vt.x,vt.y,vt.z),M,S.setScalar(vt.s))};a.add(Zn(ct.trunk,m,u[Z],Mt,{cast:!0})),a.add(Zn(ct.leaves,v,u[Z],(vt,Bt,Ht,Y)=>{Mt(vt,Bt,Ht),Y.setColorAt(Bt,E.setRGB(.94+r()*.12,.95+r()*.1,.92+r()*.1))},{cast:!0}));for(const vt of u[Z])n.push({type:"circle",x:vt.x,z:vt.z,r:ct.r*vt.s+.05,tag:"tree"}),o.push({x:vt.x,z:vt.z,r:ct.r*vt.s+.15,y0:vt.y-1,y1:vt.y+ct.h*vt.s*.5})}const _=g.x+1.6,b=g.z+1.3,w=Math.atan2(.55,.83);let A=1/0;for(const[Z,ct]of[[-.5,0],[.5,0],[0,-.2],[0,.2]])A=Math.min(A,c(_+Z,b+ct));const C=new ei;C.box(1.2,.07,.36,10120778,0,.3,0);for(const Z of[-.45,.45])C.box(.1,.5,.3,8017464,Z,.05,0);const z=new ue;z.add(C.build("wood")),z.position.set(_,A,b),z.rotation.y=w,a.add(z),n.push({type:"box",x:_,z:b,yaw:w,hx:.62,hz:.2,ox:0,oz:0,tag:"oakBench"});const P=(Z,ct,Mt)=>f.some(vt=>Math.hypot(Z-vt.x,ct-vt.z)<p[vt.kind].r*vt.s+Mt)||Math.hypot(Z-_,ct-b)<1+Mt,q=[];for(let Z=0;Z<800&&q.length<16;Z++){const ct=fn.x+(r()*2-1)*fn.rx,Mt=fn.z+(r()*2-1)*fn.rz;if(ur(ct,Mt)<.8||!h(ct,Mt,1.4)||P(ct,Mt,1.5)||q.some(Ht=>Math.hypot(Ht.x-ct,Ht.z-Mt)<3))continue;const vt=.35+r()*.5;let Bt=c(ct,Mt);for(let Ht=0;Ht<6;Ht++)Bt=Math.min(Bt,c(ct+Math.cos(Ht)*vt,Mt+Math.sin(Ht)*vt));q.push({x:ct,y:Bt-vt*.15,z:Mt,s:vt,ry:r()*6.28}),n.push({type:"circle",x:ct,z:Mt,r:vt*.95,tag:"meadowRock"})}const I=new pn;I.add(hr(5,3,.16),new de,b0(13157044,.25));const k=mo("meadowRock",{strata:.5});a.add(Zn(I.build(),k,q,(Z,ct,Mt)=>{M.setFromAxisAngle(T,Z.ry),Mt.compose(y.set(Z.x,Z.y,Z.z),M,S.set(Z.s*1.2,Z.s*.7,Z.s))},{cast:!0}));const B=[];for(let Z=0;Z<1500&&B.length<34;Z++){const ct=fn.x+(r()*2-1)*(fn.rx+1),Mt=fn.z+(r()*2-1)*(fn.rz+1);ur(ct,Mt)<.6||!h(ct,Mt,1)||P(ct,Mt,.8)||c(ct,Mt)<2||q.some(vt=>Math.hypot(vt.x-ct,vt.z-Mt)<vt.s+.6)||B.push({x:ct,y:c(ct,Mt)-.08,z:Mt,s:.7+r()*.7,ry:r()*6.28})}a.add(Zn(w0(),ds(i,{amp:.04,key:"bush"}),B,(Z,ct,Mt)=>{M.setFromAxisAngle(T,Z.ry),Mt.compose(y.set(Z.x,Z.y,Z.z),M,S.setScalar(Z.s))},{cast:!0}));const X=new Map,Q=.17;for(let Z=ms.z0;Z<-4;Z+=Q)for(let ct=ms.x0;ct<ms.x1;ct+=Q){const Mt=ct+r()*Q,vt=Z+r()*Q,Bt=c(Mt,vt);if(Bt<1||!e.isNew(Mt,vt))continue;const[Ht,Y]=re.l(Mt,vt),bt=Fi(Ht,Y);if(bt<2&&!(bt>1.08&&bt<1.3&&Bt<re.shore+.3&&r()<.25)||bt<2&&(Rn(Mt,vt,.3)||Math.abs(Ht)<3&&Y<-4)||e.normalY(Mt,vt,.2)<.8)continue;$i(Mt,vt,l);const _t=l.d-l.w+(Ti(Mt*2,vt*2)-.5)*.4;if(_t<-.3)continue;const yt=bt<2?.6:Math.max(ur(Mt,vt),.4*xe(-vt,5,10));if(r()>yt)continue;const W=Math.hypot(Mt-_,vt-b);if(W<.35)continue;const O=Math.floor(Mt/8)+","+Math.floor(vt/8);X.has(O)||X.set(O,[]),X.get(O).push([Mt,Bt-.03,vt,(.55+.45*yt)*(.5+.5*xe(_t,-.3,.7))*(.35+.65*xe(W,.6,1.6))])}const rt=g2(),xt=x2(i);let at=0;for(const Z of X.values())at+=Z.length,a.add(Zn(rt,xt,Z,([ct,Mt,vt,Bt],Ht,Y,bt)=>{const _t=(.8+r()*.5)*Bt;M.setFromAxisAngle(T,r()*6.28),Y.compose(y.set(ct,Mt,vt),M,S.set(_t*1.3,_t*(.8+Xn(ct*.3,vt*.3,2)*.6),_t*1.3));const yt=Xn(ct*.18+4,vt*.18,2);bt.setColorAt(Ht,E.setRGB(.9+yt*.2,.95+yt*.1,.85+(1-yt)*.15))}));const St=[],Nt=[];for(let Z=0;Z<110;Z++){const ct=fn.x+(r()*2-1)*fn.rx,Mt=fn.z+(r()*2-1)*fn.rz,vt=Z%3!==2,Bt=[16767050,16163008,16757370][Z%9%3],Ht=8+Math.floor(r()*10);for(let Y=0;Y<Ht;Y++){const bt=r()*6.28,_t=Math.sqrt(r())*1.3,yt=ct+Math.cos(bt)*_t,W=Mt+Math.sin(bt)*_t;if(ur(yt,W)<.7||!h(yt,W,.1)||P(yt,W,.3))continue;const O=c(yt,W);O<1.5||e.normalY(yt,W,.2)<.8||(vt?St:Nt).push([yt,O-.02,W,Bt])}}const nt=ds(i,{amp:.12,key:"flower",tintMask:!0});return a.add(Zn(Df("daisy"),nt,St,([Z,ct,Mt],vt,Bt,Ht)=>{M.setFromAxisAngle(T,r()*6.28),Bt.compose(y.set(Z,ct,Mt),M,S.setScalar(.85+r()*.4)),Ht.setColorAt(vt,E.set(16777215))})),a.add(Zn(Df("wild"),nt,Nt,([Z,ct,Mt,vt],Bt,Ht,Y)=>{M.setFromAxisAngle(T,r()*6.28),Ht.compose(y.set(Z,ct,Mt),M,S.setScalar(.9+r()*.4)),Y.setColorAt(Bt,E.set(vt))})),{group:a,trees:u,hero:g,bench:z,rocks:q,counts:{grass:at,daisies:St.length,wild:Nt.length,trees:f.length}}}const yc={morning:{label:"清晨",sun:[-.62,.38,.72],sunColor:16769208,sunI:2.35,hemiSky:13624570,hemiGround:11770488,hemiI:1.4,top:4165586,horizon:15654863,cloud:16774372,cloudShade:11122904,shallow:6477508,mid:2535104,deep:2058408,exposure:1,fill:[.035,.05,.07]},noon:{label:"正午",sun:[-.35,.8,.5],sunColor:16774108,sunI:2.4,hemiSky:13166335,hemiGround:11969150,hemiI:1.45,top:3903448,horizon:14085364,cloud:16777215,cloudShade:11453668,shallow:7005394,mid:2538699,deep:2059440,exposure:1.02,fill:[.03,.05,.065]},dusk:{label:"黄昏",sun:[-.98,.12,-.18],sunColor:16752736,sunI:2.5,hemiSky:15249588,hemiGround:9071216,hemiI:1.2,top:4082830,horizon:16163956,cloud:16758928,cloudShade:9071258,shallow:7245468,mid:4876946,deep:2899568,exposure:1.05,dusk:1,fill:[.05,.035,.05]}},Uf=`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;function y2(s,t){const e={uTime:{value:0},uDusk:{value:0},uSun:{value:new L},uSunColor:{value:new Et},uTop:{value:new Et},uHorizon:{value:new Et},uCloud:{value:new Et},uShallow:{value:new Et},uMid:{value:new Et},uCloudShade:{value:new Et},uDeep:{value:new Et},...Fn},n=new Ot(new Ye(400,48,24),new Le({uniforms:e,side:kn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }",fragmentShader:`
        uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uCloud, uCloudShade; varying vec3 vDir;
        ${Uf}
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
        }`}));n.renderOrder=-10,n.frustumCulled=!1,s.add(n);const i=(()=>{const m=new an(2,2,220,220);m.rotateX(-Math.PI/2);const v=m.attributes.position,M=y=>{const S=Math.abs(y);return Math.sign(y)*(S*34+Math.pow(S,4)*386)};for(let y=0;y<v.count;y++)v.setXYZ(y,M(v.getX(y)),0,M(v.getZ(y)));return m.computeBoundingSphere(),m})(),o=`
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
  `,r=new Ot(i,new Le({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime; varying vec3 vW;
      ${Or}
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
      ${Uf}
      ${Or}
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
      }`}));r.renderOrder=0,r.name="ocean",r.frustumCulled=!1,s.add(r);const a=new fh(16777215,2.5);a.castShadow=!0,a.shadow.mapSize.set(2048,2048);const l=a.shadow.camera,c=16;l.left=-c,l.right=c,l.top=c,l.bottom=-c,l.near=1,l.far=90,a.shadow.bias=-3e-4,a.shadow.normalBias=.018,a.shadow.radius=1.5,a.shadow.intensity=.9,s.add(a,a.target);const h=new ig(16777215,8947848,1.2);s.add(h),s.fog=new Nh(16777215,50,260);const u=new fh(12574975,.35);s.add(u,u.target);let f="noon";function d(x){const p=yc[x];f=x,e.uDusk.value=p.dusk||0,e.uSun.value.set(...p.sun).normalize(),e.uSunColor.value.set(p.sunColor),e.uTop.value.set(p.top),e.uHorizon.value.set(p.horizon),e.uCloud.value.set(p.cloud),e.uShallow.value.set(p.shallow),e.uMid.value.set(p.mid),e.uCloudShade.value.set(p.cloudShade),is.uPaintFill.value.setRGB(...p.fill),e.uDeep.value.set(p.deep),Fn.uShoreSun.value.copy(e.uSun.value),Fn.uShoreSunC.value.set(p.sunColor),Fn.uShoreSky.value.set(p.horizon),Fn.uShoreDusk.value=p.dusk||0,a.color.set(p.sunColor),a.intensity=p.sunI,h.color.set(p.hemiSky),h.groundColor.set(p.hemiGround),h.intensity=p.hemiI,s.fog.color.set(p.horizon),u.color.set(p.hemiSky),u.intensity=p.dusk?.25:.3,u.position.set(-p.sun[0]*20,12,-p.sun[2]*20),t.toneMappingExposure=p.exposure}d("morning");function g(x,p,m){e.uTime.value=x,Fn.uShoreT.value=x,n.position.copy(p.position);const v=2*c/2048,M=Ft.clamp(m.x*.35,-2.5,2.5),y=Ft.clamp(3+(m.z-3)*.3,.5,5.5),S=Ft.smoothstep(Math.max(-m.z-6,Math.abs(m.x)-8),0,8),T=Ft.lerp(M,m.x,S),E=Ft.lerp(y,m.z,S),_=Ft.lerp(0,Math.max(0,m.y),S);a.target.position.set(Math.round(T/v)*v,Math.round(_*4)/4,Math.round(E/v)*v),a.position.copy(a.target.position).addScaledVector(e.uSun.value,45)}return{water:r,sky:n,sun:a,hemi:h,setTime:d,update:g,get time(){return f}}}const _i=s=>new Et(s),ir=new L(0,1,0);function M2(s){return s.position.set(re.cx,0,re.cz),s.rotation.y=re.yaw,s}function _2(s){const{group:t,terrain:e,colliders:n,wind:i}=s,o=Ci(777),r=new ue;r.name="grotto",t.add(r);const a=M2(new ue);r.add(a),a.updateMatrixWorld(!0);const l=(D,V)=>{const[N,H]=re.w(D,V);return e.at(N,H)},c={uTime:i,uDusk:{value:0},uSun:{value:new L},uSunC:{value:new Et},uTop:{value:new Et},uHor:{value:new Et}},h=new pn,u=_i(10783858),f=_i(6969418),d=_i(6258486),g=26,x=30,p=(D,V,N)=>{const H=V*Math.PI,j=(Xn(D*.45+3,V*3.2,3)-.5)*1.3+(Ti(D*1.6,V*9)-.5)*.35,st=.35*xe(Math.abs(D-(Xt.v0+Xt.v1)/2),1.2,2.4),et=Xt.half+st+j*.5+N,lt=Xt.height+st*.6+j*.6+N,pt=Math.cos(H),Pt=Math.sin(H),ee=-Math.sign(pt)*Math.pow(Math.abs(pt),.8)*et,Zt=Xt.floor-.4+Math.pow(Math.max(Pt,0),.75)*(lt+.4);return[ee,Zt]},m=new Et,v=(D,V,N)=>{const H=h.p.length/3;for(let j=0;j<=g;j++){const st=Te(Xt.v0-N,Xt.v1+N,j/g);for(let et=0;et<=x;et++){const lt=et/x,[pt,Pt]=p(st,lt,D),[ee,Zt]=p(st,Math.min(1,lt+.01),D),[Jt,kt]=p(st+.05,lt,D),be=new L(-(ee-pt),Zt-Pt,0),pe=new L(-(Jt-pt),kt-Pt,.05),Ue=be.cross(pe).normalize(),$e=new L(pt,Xt.floor+1.2-Pt,0);Ue.dot($e)<0&&Ue.negate(),V&&Ue.negate();const Qe=Xn(st*.8+pt,Pt*.8,2);if(m.copy(f).lerp(u,.35+Qe*.75),V||m.lerp(d,xe(Xn(st*.9+7,lt*5,2),.55,.7)*.45),V&&m.lerp(d,xe(Ue.y+(Qe-.5),.4,.9)*.7),h.v(-pt,Pt,st,Ue.x,Ue.y,Ue.z,m),et<x&&j<g){const ii=H+j*(x+1)+et,ze=ii+x+1;h.i.push(ii,ze,ii+1,ii+1,ze,ze+1)}}}return H},M=v(0,!1,0),y=v(1.6,!0,.5);for(const D of[0,g])for(let V=0;V<x;V++){const N=M+D*(x+1)+V,H=y+D*(x+1)+V;h.i.push(N,H,N+1,N+1,H,H+1)}const S=h.build();S.computeVertexNormals();{const D=S.attributes.position,V=S.attributes.normal;for(let N=0;N<D.count;N++){const H=D.getX(N),j=D.getY(N),st=-H,et=Xt.floor+1.2-j,lt=V.getX(N)*st+V.getY(N)*et,pt=N<y?1:-1;lt*pt<0&&V.setXYZ(N,-V.getX(N),-V.getY(N),-V.getZ(N))}}const T=mo("cave",{strata:1.1,moss:.5});T.side=we;const E=new Ot(S,T);E.castShadow=E.receiveShadow=!0,a.add(E);const _=new pn,b=[hr(1,2),hr(2,2),hr(3,2),hr(4,3,.18)],w=b0(9666668,.8),A=(D,V,N,H,j,st,et=o()*6.28)=>_.add(b[Math.floor(o()*b.length)],nr(-D,V,N,H,j,st,et),w);for(const D of[-1,1]){for(let V=Xt.v0-.6;V<=Xt.v1+.6;V+=1.1)A(D*(Xt.half+1.5),Xt.floor+.6+o()*.8,V,1.3,1.6+o()*.8,1.2),A(D*(Xt.half+1.1),Xt.floor+2.6+o()*.5,V+.4,1,1.1,1);for(let V=Xt.v0;V<=Xt.v1;V+=.9){const[N,H]=re.w(D*(Xt.half+.55),V);n.push({type:"circle",x:N,z:H,r:.75,tag:"caveWall"})}}for(let D=Xt.v0;D<=Xt.v1;D+=1.2)A((o()-.5)*2,Xt.floor+Xt.height+1.5,D,2.2,.9,1.3);for(let D=0;D<46;D++){const V=D/46*Math.PI*2+o()*.12,N=Math.cos(V),H=Math.sin(V);let j=1,st=0,et=0;for(;j<2.2&&(st=N*6.2*j,et=.4+H*5.4*j,!(l(st,et)>re.shore+.8));j+=.03);if(j>=2.2||Math.abs(st)<Xt.half+1.8&&et<-4||Math.abs(st-ke.u)<2.6&&et>3)continue;const[lt,pt]=re.w(st,et);if(Rn(lt,pt,1.2))continue;const Pt=.4+o()*.8;if(A(st+N*.4,re.shore+Pt*.1,et+H*.4,Pt*1.3,Pt*.9,Pt),o()<.7){const ee=st+N*1,Zt=et+H*1,Jt=l(ee,Zt);A(ee+N*.3,Jt-.8,Zt+H*.3,Pt*1.2,Pt*1.6,Pt*1.1)}}const C=[[ke.v+.15,3.2],[ke.v+1.45,5.6],[ke.v+2.75,8.6]];for(const[D,V]of C)for(const N of[-1,1])A(ke.u+N*1.9,V-1,D+.3,.8,1.4,.9),A(ke.u+N*2.6,V-.2,D+.9,1.2,1.1,1.1),A(ke.u+N*1.5,V+.05,D+.6,.45,.35,.6);A(ke.u,9.4,ke.v+5.2,2.8,1.3,1.1,0);for(const D of[-1,1])A(ke.u+D*1.5,9,ke.v+3.6,.8,.9,1),A(ke.u+D*2.2,9.3,ke.v+4.2,1.1,1.1,1);for(let D=0;D<40;D++){const V=o()<.5?-1:1,N=V*(1.3+o()*1),H=Te(Xt.v0-.5,Xt.v1+.8,o()),j=.06+o()*.14;A(N,l(N,H)-.01,H,j*1.3,j*.6,j)}for(let D=0;D<70;D++){const V=-Math.PI/2+(o()-.5)*2.2;let N=Math.cos(V)*6.2,H=.4+Math.sin(V)*6.4;const j=Fi(N,H);N/=j,H=.4+(H-.4)/j;const st=.97+o()*.08;N*=st,H=.4+(H-.4)*st;const[et,lt]=re.w(N,H);if(Rn(et,lt,.5))continue;const pt=.08+o()*.16;A(N,l(N,H)-.03,H,pt*1.4,pt*.55,pt)}for(let D=0;D<26;D++){const V=o()*6.28;let N=Math.cos(V)*6.2,H=.4+Math.sin(V)*5.4;const j=Fi(N,H);N/=j,H=.4+(H-.4)/j;const[st,et]=re.w(N,H);if(Rn(st,et,.8)||Math.abs(N)<2.5&&H<-3)continue;const lt=.15+o()*.25;A(N,l(N,H)-.02,H,lt*1.3,lt*.7,lt)}const z=new Ot(_.build(),mo("grottoRock",{strata:1,moss:.45}));z.castShadow=z.receiveShadow=!0,a.add(z);const P=new an(15,16,100,106).rotateX(-Math.PI/2);{const D=P.attributes.position,V=new Float32Array(D.count);for(let N=0;N<D.count;N++){const H=-D.getX(N),j=D.getZ(N)-.2;D.setZ(N,j),D.setY(N,re.water),V[N]=re.water-l(H,j)}P.setAttribute("aDepth",new Fe(V,1))}const q=re.w(ke.u,ke.v-.4),I=new Le({uniforms:{...c,...Fn,uFall:{value:new Rt(...q)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aDepth; varying float vD; varying vec3 vW; uniform float uTime;
      void main(){ vD = aDepth; vec4 w = modelMatrix * vec4(position, 1.);
        w.y += sin(w.x * 1.3 + uTime * 1.1) * .008 + sin(w.z * 1.7 - uTime * .9) * .006;
        vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime, uDusk; uniform vec3 uSun, uSunC, uTop, uHor; uniform vec2 uFall;
      varying float vD; varying vec3 vW;
      ${Or}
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
      }`}),k=new Ot(P,I);k.renderOrder=1,a.add(k);const B=new Le({uniforms:{...c},transparent:!0,depthWrite:!1,side:we,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime, uDusk; uniform vec3 uSunC; varying vec2 vUv; varying vec3 vW;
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
      }`}),X=new Le({uniforms:{...c},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uTime, uDusk; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 d = vUv - .5; float r = length(d) * 2.; float an = atan(d.y, d.x);
        float rings = sin(r * 14. - uTime * 3.5) * .5 + .5;
        float nz = n(vec2(an * 4., r * 6. - uTime * 1.5));
        float a = (1. - smoothstep(.2, 1., r)) * (.35 + .65 * rings * nz) + (1. - smoothstep(0., .35, r)) * .5;
        gl_FragColor = vec4(mix(vec3(1.), vec3(1., .82, .7), uDusk), clamp(a, 0., .9) * (1. - smoothstep(.8, 1., r)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),Q=[],rt=[[ke.v+2.75,8.6,5.6,1.7],[ke.v+1.45,5.6,3.2,2],[ke.v+.15,3.2,re.water,2.3]];for(const[D,V,N,H]of rt){const j=[],st=[],et=[];for(let kt=0;kt<=14;kt++){const be=kt/14,pe=Te(V+.08,N-.02,be),Ue=D-.2-Math.sqrt(be)*.5;for(let $e=0;$e<=8;$e++){const Qe=$e/8,ii=ke.u+(Qe-.5)*H*(1+be*.15);if(j.push(-ii,pe,Ue+Math.sin(Qe*Math.PI)*-.08),st.push(Qe,be),$e<8&&kt<14){const ze=kt*9+$e;et.push(ze,ze+8+1,ze+1,ze+1,ze+8+1,ze+8+2)}}}const Pt=new Re;Pt.setAttribute("position",new se(j,3)),Pt.setAttribute("uv",new se(st,2)),Pt.setIndex(et);const ee=new Ot(Pt,B);ee.renderOrder=3,a.add(ee);const Zt=new Ot(new an(H*.8,1).rotateX(-Math.PI/2),B);Zt.position.set(-3.4,V+.05,D+.3),Zt.renderOrder=3,a.add(Zt);const Jt=new Ot(new an(H*1.5,H*1.1).rotateX(-Math.PI/2),X);Jt.position.set(-3.4,N+.1,D-.7),Jt.renderOrder=4,a.add(Jt),Q.push(re.v3(ke.u,N,D-.7))}const xt=l2(),at=[];for(let D=0;D<26;D++){const V=new pi(new Pi({map:xt,color:16055295,transparent:!0,opacity:0,depthWrite:!1}));V.renderOrder=5,r.add(V),at.push({s:V,base:Q[D%3===0?1:D%5===0?0:2],ph:o(),ox:(o()-.5)*2.2,oz:(o()-.5)*1.2,sz:.8+o()*1})}const St=new ei,Nt=[10121296,9069638,10910808,8280640],nt=(D,V,N,H,j)=>{if(j){for(let st=D;st<V-.05;st+=.24){const et=Math.min(.22,V-st);St.box(et,.07,H-N+(o()-.5)*.06,Nt[Math.floor(o()*4)],-(st+et/2),wn.y-.035,(N+H)/2+(o()-.5)*.03,(o()-.5)*.03)}for(const st of[N+.15,H-.15])St.box(V-D,.1,.1,6965812,-(D+V)/2,wn.y-.12,st)}else{for(let st=N;st<H-.05;st+=.24){const et=Math.min(.22,H-st);St.box(V-D+(o()-.5)*.06,.07,et,Nt[Math.floor(o()*4)],-(D+V)/2+(o()-.5)*.03,wn.y-.035,st+et/2,(o()-.5)*.03)}for(const st of[D+.15,V-.15])St.box(.1,.1,H-N,6965812,-st,wn.y-.12,(N+H)/2)}},[Z,ct]=wn.rects;nt(Z.u0,Z.u1,Z.v0,Z.v1,!0),nt(ct.u0,ct.u1,ct.v0,ct.v1,!1);const Mt=[];for(let D=Z.u0+.6;D<=Z.u1;D+=1.15)for(const V of[Z.v0+.08,Z.v1-.08])Mt.push([D,V]);for(let D=ct.v0+.6;D<=ct.v1;D+=1.1)for(const V of[ct.u0+.08,ct.u1-.08])Mt.push([V,D]);for(const[D,V]of Mt){const N=l(D,V)-.2,H=wn.y-.05;H-N>.05&&St.cyl(.07,.08,H-N,7229496,-D,(H+N)/2,V,8)}const vt=D=>{for(const[V,N]of D)St.cyl(.045,.05,.62,8018496,-V,wn.y+.31,N,7);for(let V=0;V<D.length-1;V++){const[N,H]=D[V],[j,st]=D[V+1];for(const et of[.55,.3])St.tube([[-N,wn.y+et,H],[-(N+j)/2,wn.y+et-.02,(H+st)/2],[-j,wn.y+et,st]],.03,9070664,4,5)}};vt([[Z.u0+1,Z.v0+.05],[Z.u0+2.2,Z.v0+.05],[Z.u0+3.4,Z.v0+.05]]),vt([[ct.u0+.05,ct.v0+.4],[ct.u0+.05,ct.v0+1.6],[ct.u0+.05,ct.v1-.1]]);const Bt=St.build("wood");a.add(Bt);const Ht=(D,V,N,H)=>{const[j,st]=re.w((D+N)/2,(V+H)/2);n.push({type:"box",x:j,z:st,yaw:re.yaw,hx:Math.abs(N-D)/2+.04,hz:Math.abs(H-V)/2+.04,ox:0,oz:0,tag:"dockRail"})};Ht(Z.u0+1,Z.v0+.05,Z.u0+3.4,Z.v0+.05),Ht(ct.u0+.05,ct.v0+.4,ct.u0+.05,ct.v1-.1);const Y=new ue,bt=new Ot(new Bn(.8,.05,.6));bt.position.set(0,.5-.025,-.3),Y.add(bt);const _t=ct.u1-.02,yt=ct.v1-.9,[W,O]=re.w(_t,yt);Y.position.set(W,wn.y-.5,O),Y.rotation.y=Math.atan2(re.rx,re.rz),Y.visible=!1,r.add(Y);const G=new pn;{const D=_i(4160058),V=_i(6987850),N=18,H=G.v(0,0,0,0,1,0,V);let j=-1;for(let st=0;st<=N;st++){const et=.25+st/N*(Math.PI*2-.5),lt=G.v(Math.cos(et)*.3,.01,Math.sin(et)*.3,0,1,0,D);j>=0&&G.tri(H,lt,j),j=lt}}const K=new pn;{const D=new L(0,.02,0),V=new L,N=new L,H=new L;for(let j=0;j<3;j++){const st=8-j,et=.13-j*.025,lt=.35+j*.4;for(let pt=0;pt<st;pt++){const Pt=pt/st*6.28+j*.4;V.set(Math.cos(Pt),lt*1.6,Math.sin(Pt)).normalize(),N.set(-Math.sin(Pt),0,Math.cos(Pt)),H.set(Math.cos(Pt)*.5,1,Math.sin(Pt)*.5).normalize(),K.leaf(D,V,N,et,et*.38,_i(16773364),_i(15760040),H,0)}}K.add(new Ye(.03,8,6),nr(0,.06,0),(j,st,et)=>et.set(16171072))}const ht=[],ut=[],U=[[1,3.4],[4.6,2.2],[-.6,3.9],[5,-.6],[.6,1.8],[-1.2,2.6]];for(const[D,V]of U)for(let N=0;N<9;N++){const H=D+(o()-.5)*2,j=V+(o()-.5)*1.6,[st,et]=re.w(H,j);if(Fi(H,j)>.9||Rn(st,et,.4))continue;const lt=.7+o()*.7;ht.push([H,j,lt]),o()<.5&&ut.push([H+.05,j,1.3+o()*.7])}const R=new Ne,it=new L,ft=new L,At=Zn(G.build(),ds(i,{amp:0,key:"pad"}),ht,([D,V,N],H,j)=>{R.setFromAxisAngle(ir,o()*6.28),j.compose(it.set(-D,re.water+.02,V),R,ft.setScalar(N))}),wt=Zn(K.build(),ds(i,{amp:0,key:"lotus"}),ut,([D,V,N],H,j)=>{R.setFromAxisAngle(ir,o()*6.28),j.compose(it.set(-D,re.water+.02,V),R,ft.setScalar(N))});a.add(At,wt);const Kt=new pn;{const D=Ci(9),V=_i(14704762),N=_i(16752808),H=(j,st,et,lt,pt)=>{const Pt=[j[0]+st[0]*et,j[1]+st[1]*et,j[2]+st[2]*et];if(Kt.limb([j,[(j[0]+Pt[0])/2,(j[1]+Pt[1])/2+.02,(j[2]+Pt[2])/2],Pt],lt,lt*.65,V.clone().lerp(N,1-pt/3),3,5),pt<=0){Kt.add(new Ye(lt*.9,6,4),nr(...Pt),(ee,Zt,Jt)=>Jt.copy(N));return}for(let ee=0;ee<2+(D()<.4?1:0);ee++){const Zt=new L(st[0]+(D()-.5)*1.1,st[1]+.2,st[2]+(D()-.5)*1.1).normalize();H(Pt,[Zt.x,Zt.y,Zt.z],et*.7,lt*.65,pt-1)}};for(let j=0;j<3;j++){const st=j*2.1;H([0,-.05,0],[Math.cos(st)*.35,1,Math.sin(st)*.35],.28,.035,3)}}const Ut=Kt.build(),$t=[],he=[[-7.4,-4.2],[-8,-.8],[-7.2,-5],[-6.4,-4.6],[-8.3,.4],[-6,-5.2],[6.6,-2.5],[6.9,.2],[-4.6,-6]];for(const[D,V]of he){const[N,H]=re.w(D,V);Rn(N,H,.3)||$t.push([D,l(D,V)-.03,V,1.3+o()*.8])}a.add(Zn(Ut,mo("coral",{strata:.3}),$t,([D,V,N,H],j,st)=>{R.setFromAxisAngle(ir,o()*6.28),st.compose(it.set(-D,V,N),R,ft.setScalar(H))},{cast:!0}));const Lt=new pn,qt=_i(3107372),fe=_i(8368202),oe=new L,Yt=new L,ce=new L,$=new L,zt=new Et,Vt=(D,V,N,H,j=1)=>{const st=o()*6.28,et=Math.ceil(H/.09);let lt=null;for(let pt=0;pt<=et;pt++){const Pt=pt/et,ee=-D+Math.sin(Pt*4+st)*.05,Zt=V-H*Pt,Jt=N+Math.cos(Pt*3+st)*.05;if(lt){const be=Lt.v(lt[0]-.008,lt[1],lt[2],0,1,0,qt,lt[3]),pe=Lt.v(lt[0]+.008,lt[1],lt[2],0,1,0,qt,lt[3]),Ue=Lt.v(ee+.008,Zt,Jt,0,1,0,qt,Pt*j),$e=Lt.v(ee-.008,Zt,Jt,0,1,0,qt,Pt*j);Lt.quad(be,pe,Ue,$e)}lt=[ee,Zt,Jt,Pt*j];const kt=pt*2.4+st;oe.set(ee,Zt,Jt),Yt.set(Math.cos(kt),-.5,Math.sin(kt)).normalize(),ce.set(-Math.sin(kt),.3,Math.cos(kt)).normalize(),$.set(Math.cos(kt)*.4,1,Math.sin(kt)*.4).normalize(),zt.copy(qt).lerp(fe,o()*.8),Lt.leaf(oe,Yt,ce,.14+o()*.08,.065,qt,zt,$,Pt*j)}};for(let D=0;D<120;D++){const V=Te(Xt.v0-.1,Xt.v1+.1,o()),N=.08+o()*.84,[H,j]=p(V,N,-.02),st=j-(Xt.floor+2.3),et=Math.abs(H)>1.5?.8+o()*1.6:Math.max(.2,Math.min(st,.3+o()*.9));Vt(H,j,V,Math.min(et,j-Xt.floor-.1))}const Qt=Os(2775594,5212728,9419858);for(const D of[Xt.v0-.2,Xt.v1+.2])for(let V=0;V<=16;V++){const N=.1+V/16*.8,[H,j]=p(Fs(D,Xt.v0,Xt.v1),N,.35);ti(Lt,o,-H,j,D,.55,.4,.45,Qt,{leaves:18,leafLen:.3,sway:.4})}for(let D=0;D<40;D++){const V=Te(Xt.v0,Xt.v1,o()),N=o()<.5?.05+o()*.25:.7+o()*.25,[H,j]=p(V,N,-.05);ti(Lt,o,-H,j,V,.3,.4,.35,Qt,{leaves:12,leafLen:.24,core:!1,sway:.3})}for(const D of[Xt.v0-.3,Xt.v1+.3])for(let V=0;V<40;V++){const N=.12+o()*.76,[H,j]=p(Fs(D,Xt.v0,Xt.v1),N,.15),st=Math.abs(H)>1.6?1+o()*1.8:.3+o()*.8;Vt(H,j,D,Math.min(st,j-Xt.floor-.1))}for(let D=0;D<110;D++){const V=o()*6.28,N=Math.cos(V),H=Math.sin(V);let j=1.1,st=0,et=0;for(;j<2.3&&(st=N*6.2*j,et=.4+H*5.4*j,!(l(st,et)>re.shore+2.5));j+=.03);if(j>=2.3||Math.abs(st-ke.u)<1.8&&et>3||Math.abs(st)<3&&et<-4)continue;const lt=l(st+N*.4,et+H*.4);Vt(st-N*.1,lt,et-H*.1,Math.min(2.2,lt-re.shore-.3)*(.5+o()*.5),.5)}const Dt=new Ot(Lt.build(),ds(i,{amp:.05,key:"vine"}));Dt.receiveShadow=!0,a.add(Dt);const Ct=d2(),Wt=[],te=[];for(let D=0;D<1500&&Wt.length<40;D++){const V=o()*6.28,N=1.45+o()*.9,H=Math.cos(V)*6.2*N,j=.4+Math.sin(V)*5.4*N;if(Math.abs(H)<4&&j<-5||Math.abs(H-ke.u)<3&&j>3)continue;const[st,et]=re.w(H,j),lt=e.at(st,et);if(lt<3.2||e.normalY(st,et,.4)<.55||Wt.some(Zt=>Math.hypot(Zt[0]-H,Zt[2]-j)<1.9))continue;const pt=$i(st,et);if(pt.d<pt.w+1.2)continue;let Pt=lt;for(let Zt=0;Zt<6;Zt++)Pt=Math.min(Pt,e.at(st+Math.cos(Zt)*.3,et+Math.sin(Zt)*.3));const ee=.8+o()*.6;Wt.push([H,Pt-.1,j,ee]),n.push({type:"circle",x:st,z:et,r:.25*ee,tag:"tree"})}Wt.push([.6,Xt.floor+Xt.height+2,(Xt.v0+Xt.v1)/2,.8]);for(let D=0;D<4e3&&te.length<230;D++){const V=o()*6.28,N=1.15+o()*1.35,H=Math.cos(V)*6.2*N,j=.4+Math.sin(V)*5.4*N;if(Math.abs(H)<Xt.half+.8&&j<-4||Math.abs(H-ke.u)<2&&j>3)continue;const[st,et]=re.w(H,j);if(Rn(st,et,.8))continue;const lt=e.at(st,et);if(lt<re.shore+.3)continue;const pt=$i(st,et);pt.d<pt.w+.5||te.push([H,lt-.2,j,.9+o()*1.1])}for(let D=0;D<14;D++){const V=Te(Xt.v0,Xt.v1,o()),N=(o()-.5)*4;te.push([N,Xt.floor+Xt.height+1.9-Math.abs(N)*.3,V,.9+o()*.6])}for(const D of[-1,1])for(let V=0;V<3;V++){const N=ke.u+D*(2.3+V*.5),H=ke.v+.8+V*1.4;te.push([N,l(N,H)-.2,H,1.2+o()*.5])}for(let D=-2;D<=2;D++){const V=ke.u+D*1.1,N=ke.v+5;te.push([V,l(V,N)+.6,N,1.6])}for(let D=0;D<1600;D++){const V=o()*6.28,N=1.9+o()*.8,H=Math.cos(V)*6.2*N,j=.4+Math.sin(V)*5.4*N,[st,et]=re.w(H,j),lt=e.at(st,et);if(lt<.8||lt>9)continue;const pt=$i(st,et);if(!(pt.d<pt.w+.6)&&!(Math.abs(H)<3.5&&j<-5)&&!(e.normalY(st,et,.3)>.85&&o()<.6)&&(te.push([H,lt-.25,j,1+o()*1]),te.length>420))break}const Me=Ci(4242);for(let D=0,V=0;D<3e3&&V<70;D++){const N=4+Me()*12,H=-15+Me()*12;if(!e.isNew(N,H)||e.base.at(N,H)>-.2)continue;const j=e.at(N,H);if(j<.7)continue;const st=$i(N,H);if(st.d<st.w+.8)continue;const[et,lt]=re.l(N,H);Math.abs(et)<Xt.half+1.2&&lt>Xt.v0-3||Fi(et,lt)<1.5||(te.push([et,j-.2,lt,.8+Me()*.8]),V++)}for(let D=0,V=0;D<4e3&&V<160;D++){const N=Me()*6.28,H=1.8+Me()*.9,j=Math.cos(N)*6.2*H,st=.4+Math.sin(N)*5.4*H,[et,lt]=re.w(j,st),pt=e.at(et,lt);if(pt<.6||!e.isNew(et,lt)||Math.abs(j)<4&&st<-5)continue;const Pt=$i(et,lt);Pt.d<Pt.w+.8||e.normalY(et,lt,.3)>.8||(te.push([j,pt-.35,st,1.1+Me()*1.1]),V++)}for(const D of[-1,1])for(let V=0;V<10;V++){const N=Te(Xt.v0-.4,Xt.v1,Me()),H=D*(Xt.half+2.6+Me()*.8),j=Xt.floor+Me()*3.2;te.push([H,j,N,1+Me()*.7])}const Se=([D,V,N,H],j,st)=>{R.setFromAxisAngle(ir,o()*6.28),st.compose(it.set(-D,V,N),R,ft.setScalar(H))},vn=Wt.map(()=>o()*6.28),bn=([D,V,N,H],j,st)=>{R.setFromAxisAngle(ir,vn[j]),st.compose(it.set(-D,V,N),R,ft.setScalar(H))};a.add(Zn(Ct.trunk,mo("bark",{strata:.6}),Wt,bn,{cast:!0})),a.add(Zn(Ct.leaves,ds(i,{amp:.06,key:"ctree"}),Wt,bn,{cast:!0})),a.add(Zn(w0(61,Os(2775598,5213242,9879638)),ds(i,{amp:.04,key:"gbush"}),te,Se,{cast:!0}));const qn=new Le({uniforms:{...c,uA:{value:.3}},transparent:!0,depthWrite:!1,blending:en,side:we,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uA, uTime; uniform vec3 uSunC; varying vec2 vUv;
      void main(){ float x = abs(vUv.x - .5) * 2.;
        float edge = 1. - smoothstep(.1, 1., x);
        float streak = .7 + .3 * sin(vUv.x * 18. + uTime * .3) * sin(vUv.x * 7. - uTime * .2);
        float along = smoothstep(0., .3, vUv.y) * smoothstep(1., .6, vUv.y);
        float a = edge * along * streak * uA;
        gl_FragColor = vec4(mix(vec3(1., .88, .62), uSunC, .4) * a, a); }`});for(let D=0;D<7;D++){const N=.9+o()*.9,H=new an(N,11,1,1),j=H.attributes.position;for(let lt=0;lt<j.count;lt++)j.getY(lt)<0&&j.setX(lt,j.getX(lt)*1.7);const st=-5+D*1.6+o()*.4,et=-1.5+D%3*2.2+o();for(const lt of[0,1.1]){const pt=new Ot(H,qn);pt.position.set(-st,re.water+4.6,et),pt.rotation.set(0,lt,.5,"YXZ"),pt.renderOrder=6,a.add(pt)}}const ln=140,gi=new Float32Array(ln*3),xi=new Float32Array(ln);for(let D=0;D<ln;D++)gi.set([(o()-.5)*12,re.water+.4+o()*6,(o()-.5)*12-2],D*3),xi[D]=o();const Vn=new Re;Vn.setAttribute("position",new Fe(gi,3)),Vn.setAttribute("aSeed",new Fe(xi,1));const ni=new Nr(Vn,new Le({uniforms:{...c,uPx:{value:Math.min(devicePixelRatio,2)}},transparent:!0,depthWrite:!1,blending:en,vertexShader:`uniform float uTime, uPx; attribute float aSeed; varying float vA;
      void main(){ vec3 p = position; float t = uTime * (.2 + aSeed * .3) + aSeed * 40.;
        p += vec3(sin(t) * .6, sin(t * .7) * .4, cos(t * .8) * .6);
        vec4 mv = modelViewMatrix * vec4(p, 1.); float d = -mv.z;
        vA = (.5 + .5 * sin(t * 2.)) * smoothstep(.5, 2., d) * (1. - smoothstep(18., 30., d));
        gl_PointSize = clamp(14. * uPx * 2. / max(d, .5), 1., 8. * uPx); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform float uDusk; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(0., 1., r)) * vA * .7 * (1. - uDusk * .6); gl_FragColor = vec4(1., .93, .75, a); }"}));ni.frustumCulled=!1,ni.renderOrder=6,a.add(ni);const J=M0(),tt=[];[[-1.2,2.6,Xt.v1+.6],[1.4,2.2,Xt.v1+1.2],[-5.5,1,-2.3],[-3,1.1,.2],[-6.8,1.2,-4],[.2,2.8,Xt.v0+1.5],[-4.2,.9,-1]].forEach(([D,V,N],H)=>{const j=new Ze({vertexColors:!0,color:H%2?4892927:6998271,side:we}),st={value:H*1.3};j.onBeforeCompile=lt=>{lt.uniforms.uT=i,lt.uniforms.uP=st,lt.vertexShader=`uniform float uT, uP;
`+lt.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float fl = .25 + .8 * (.5 + .5 * sin(uT * 14. + uP));
        float ax = abs(position.x);
        transformed.x = sign(position.x) * ax * cos(fl);
        transformed.y = ax * sin(fl);`)},j.customProgramCacheKey=()=>"butterfly-v9";const et=new Ot(J,j);et.scale.setScalar(1.7),a.add(et),tt.push({m:et,u:D,y:re.shore+V,v:N,i:H})});const Tt=new pn;Tt.add(new Ye(1,10,6),nr(0,0,0,.025,.04,.1),(D,V,N)=>N.setRGB(.75+V.y*.2,.82+V.y*.15,.9)),Tt.add(new Dr(.035,.06,4),nr(0,0,-.12,.3,1,1,0,Math.PI/2),(D,V,N)=>N.setRGB(.7,.78,.86));const It=new Pe({vertexColors:!0,roughness:.35,metalness:.3,emissive:3160128}),Gt=Tt.build(),ae=[],ve=()=>new Ze({color:16777215,transparent:!0,opacity:0,depthWrite:!1,side:we}),le=new Ao(.8,1,24).rotateX(-Math.PI/2),Je=new Ye(.015,5,4),F=new Ze({color:15400191,transparent:!0,opacity:.85});[[-1.4,-.6],[1.6,1.2],[-1.6,2.4],[2.6,-1.8]].forEach(([D,V],N)=>{const H=new Ot(Gt,It);H.visible=!1,a.add(H);const j=[0,1].map(()=>{const et=new Ot(le,ve());return et.renderOrder=4,a.add(et),et}),st=Array.from({length:6},()=>{const et=new Ot(Je,F);return et.visible=!1,a.add(et),et});ae.push({f:H,rings:j,drops:st,u:D,v:V,i:N,period:5+N*1.3,off:N*1.7,dir:o()*6.28})});function ot(D){const V=yc[D];c.uDusk.value=V.dusk||0,c.uSun.value.set(...V.sun).normalize(),c.uSunC.value.set(V.sunColor),c.uTop.value.set(V.top),c.uHor.value.set(V.horizon),qn.uniforms.uA.value=D==="dusk"?.12:D==="noon"?.24:.32;for(const N of at)N.s.material.color.set(D==="dusk"?16765104:16055295)}ot("morning");function mt(D){for(const V of at){const N=(D*.22+V.ph)%1;V.s.position.set(V.base.x+V.ox*(.6+N*.6)-re.fx*N*.8,V.base.y+.2+N*1.6,V.base.z+V.oz*(.6+N*.6)-re.fz*N*.8),V.s.scale.setScalar(V.sz*(.7+N*1.1)),V.s.material.opacity=Math.sin(N*Math.PI)*.3}for(const V of tt){const N=D*.4+V.i*2.1,H=-V.u+Math.sin(N)*.6+Math.sin(N*2.3)*.15,j=V.v+Math.cos(N*.8)*.5,st=V.y+Math.sin(D*1.3+V.i)*.18+Math.sin(D*5+V.i)*.02,et=-V.u+Math.sin(N+.05)*.6+Math.sin((N+.05)*2.3)*.15,lt=V.v+Math.cos((N+.05)*.8)*.5;V.m.position.set(H,st,j),V.m.rotation.set(-.25,Math.atan2(et-H,lt-j),0,"YXZ")}for(const V of ae){const N=(D+V.off)/V.period,H=Math.floor(N),j=(N-H)*V.period,st=V.dir+H*1.9,et=Math.cos(st),lt=Math.sin(st),pt=.7,Pt=.8,ee=-V.u-et*pt/2,Zt=V.v-lt*pt/2,Jt=j/Pt;V.f.visible=Jt<1,Jt<1&&(V.f.position.set(ee+et*pt*Jt,re.water-.05+Math.sin(Jt*Math.PI)*.45,Zt+lt*pt*Jt),V.f.rotation.set(-Math.cos(Jt*Math.PI)*1,Math.atan2(et,lt),0,"YXZ")),V.rings.forEach((pe,Ue)=>{const $e=j-Ue*Pt,Qe=$e>0&&$e<1.4;pe.visible=Qe,Qe&&(pe.position.set(ee+et*pt*Ue,re.water+.025,Zt+lt*pt*Ue),pe.scale.setScalar(.05+$e*.35),pe.material.opacity=(1-$e/1.4)*.6)});const kt=j<Pt?j:j-Pt,be=j<Pt?0:1;V.drops.forEach((pe,Ue)=>{if(pe.visible=kt<.45,!pe.visible)return;const $e=Ue/6*6.28;pe.position.set(ee+et*pt*be+Math.cos($e)*kt*.4,re.water+kt*1.4-kt*kt*3.2,Zt+lt*pt*be+Math.sin($e)*kt*.4)})}}mt(0);function gt(D){const[V,N]=re.l(D.x,D.z);if(N<Xt.v0-.6||N>Xt.v1+.6)return!1;const H=Math.abs(V),j=D.y-Xt.floor;return H>Xt.half+2.4||j>Xt.height+2.2||j<-.5?!1:(H/(Xt.half-.2))**2+(Math.max(0,j)/(Xt.height-.25))**2>1}return{group:r,frame:a,seat:Y,lagoon:k,dock:Bt,falls:Q,update:mt,setTime:ot,occludes:gt,counts:{pads:ht.length,lotuses:ut.length,trees:Wt.length,bushes:te.length}}}function b2(s){const t=[],e={...s,occluders:t},n=v2(e),i=_2(e);function o(l,c){if(i.occludes(l))return!0;for(const h of t){if(Math.abs(l.x-h.x)>h.r||Math.abs(l.z-h.z)>h.r||l.y<h.y0||l.y>h.y1)continue;const u=Math.hypot(l.x-h.x,l.z-h.z);if(!(u>=h.r)&&!(c&&Math.hypot(c.x-h.x,c.z-h.z)<h.r&&u>=Math.hypot(c.x-h.x,c.z-h.z)-.01))return!0}return!1}function r(l,c){const[h,u]=re.l(l,c);return Fi(h,u)<1.7&&u>Xt.v1-.5?"grotto":ur(l,c)>.6&&c<-15?"meadow":null}const a=[{id:"dockEdge",label:"坐在栈道边看瀑布",obj:i.seat,probe:-.25,approachZ:-.55},{id:"oakBench",label:"在大橡树下歇歇脚",obj:n.bench,probe:0}];return{meadow:n,grotto:i,seats:a,occludes:o,zoneAt:r,update:l=>i.update(l),setTime:l=>i.setTime(l)}}function w2(s,t,e,n){const i=s.holder.position,o=5.8,r=.74,a=1.62;s.inner.traverse(k=>{if(!k.isMesh||!k.geometry.index)return;const B=k.geometry.attributes.position,X=k.geometry.index.array,Q=[];for(let rt=0;rt<X.length;rt+=3){let xt=0,at=0,St=0;for(let Nt=0;Nt<3;Nt++)xt+=B.getX(X[rt+Nt]),at+=B.getY(X[rt+Nt]),St+=B.getZ(X[rt+Nt]);xt/=3,at/=3,St/=3,!(at>5.8&&at<6.36&&Math.hypot(xt,St)>.78)&&Q.push(X[rt],X[rt+1],X[rt+2])}k.geometry.setIndex(Q)});const l=new ue;l.name="lighthouseGallery",l.position.set(i.x,i.y+o,i.z);const c=s.yaw+Math.atan2(.7,.72);l.rotation.y=c,t.add(l);const h=document.createElement("canvas");h.width=h.height=256;const u=h.getContext("2d");for(let k=0;k<8;k++){const B=.85+k*37%10/40;u.fillStyle=`rgb(${150*B},${104*B},${66*B})`,u.fillRect(0,k*32,256,32),u.fillStyle="rgba(50,28,12,.6)",u.fillRect(0,k*32,256,2);for(let X=0;X<12;X++)u.fillStyle="rgba(60,30,10,.12)",u.fillRect(Math.random()*256,k*32+Math.random()*30,60,1.5)}const f=new Ii(h);f.colorSpace=Be,f.wrapS=f.wrapT=ns,f.repeat.set(3,3);const d=new Pe({map:f,roughness:.9}),g=new Pe({color:5914154,roughness:.85}),x=new Pe({color:12168858,roughness:1}),p=new Pe({color:11028538,roughness:.8}),m=(k,B,X=0,Q=0,rt=0,xt=l)=>{const at=new Ot(k,B);return at.position.set(X,Q,rt),at.castShadow=at.receiveShadow=!0,xt.add(at),at},v=new Bs;v.absarc(0,0,a+.06,0,Math.PI*2);const M=new nc;M.absarc(0,0,.6,0,Math.PI*2,!0),v.holes.push(M);const y=new uc(v,{depth:.1,bevelEnabled:!1,curveSegments:48});y.rotateX(Math.PI/2),m(y,d);const S=new He(a+.02,1.05,.32,48,1,!0);m(S,x,0,-.26,0).material.side=we,m(new Ai(a+.06,.05,8,64).rotateX(Math.PI/2),x,0,-.05,0);for(let k=0;k<12;k++){const B=k/12*Math.PI*2,X=m(new Bn(.1,.1,.85),g,Math.sin(B)*1.3,-.32,Math.cos(B)*1.3);X.rotation.order="YXZ",X.rotation.y=B,X.rotation.x=-.55}const T=.55;m(new Ai(a,.04,8,72).rotateX(Math.PI/2),g,0,T,0),m(new Ai(a,.022,6,72).rotateX(Math.PI/2),g,0,.16,0);const E=36,_=new Pn(new He(.018,.018,T,6),g,E),b=new de;for(let k=0;k<E;k++){const B=k/E*Math.PI*2;b.makeTranslation(Math.sin(B)*a,T/2,Math.cos(B)*a),_.setMatrixAt(k,b)}_.castShadow=!0,l.add(_);for(let k=0;k<12;k++){const B=k/12*Math.PI*2;m(new He(.04,.045,T+.06,8),g,Math.sin(B)*a,(T+.06)/2,Math.cos(B)*a),m(new Ye(.055,10,8),p,Math.sin(B)*a,T+.08,Math.cos(B)*a)}const w=new ue;w.position.set(0,0,.7),l.add(w),m(new Bn(.5,.95,.06),g,0,.475,0,w),m(new Bn(.4,.86,.04),p,0,.45,.03,w),m(new Ye(.03,8,6),new Pe({color:14200928,roughness:.4}),.13,.45,.07,w),l.updateMatrixWorld(!0);const A=i.y+o,C=new L(Math.sin(c),0,Math.cos(c)),z=(k,B=0)=>new L(i.x+Math.sin(c+B)*k,A,i.z+Math.cos(c+B)*k),P=r+qe.child.radius+.04,q=a-qe.child.radius-.06;let I=null;for(let k=1.9;k<4.2&&!I;k+=.1)for(const B of[0,.15,-.15,.3,-.3,.45,-.45,.6,-.6]){const X=i.x+Math.sin(c+B)*k,Q=i.z+Math.cos(c+B)*k;if(n(X,Q)){I=new L(X,e(X,Q),Q);break}}return I||(I=new L(.2,e(.2,-6.6),-6.6)),{group:l,y:A,doorYaw:c,dir:C,entry:I,at:z,top:z(1.3,.35),exit:z(1.05,0),getTerrainHeight:()=>A,canWalk(k,B,X,Q){const rt=Math.hypot(X-i.x,Q-i.z);return rt>=P&&rt<=q},occludes(k){const B=Math.hypot(k.x-i.x,k.z-i.z),X=k.y-A;return X>-.4&&X<2.5&&B<.95||X<.15&&B<a+.2}}}function zf(s,t=!1){s.roughnessMap=null,s.roughness=.95,s.normalScale&&s.normalScale.set(.2,.2),s.onBeforeCompile=e=>{Object.assign(e.uniforms,Fn,is),e.vertexShader=`varying vec3 vSandW; varying vec3 vSandN;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`varying vec3 vSandW; varying vec3 vSandN;
`+Or+gc+e.fragmentShader.replace("#include <map_fragment>",`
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
        ${gs}
        outgoingLight *= mix(vec3(1.), vec3(.55, .5, .5), contact * .75);
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>"sand-v10"+t,s.needsUpdate=!0}function S2(s,t,e,n=null){const i=n?ul(n,{N:512,R:28,upload:!1}):null,o=n?ul(e,{N:1024,R:56}):ul(e),r=(x,p)=>-o.depthOf(Math.max(0,o.at(x,p)))-.02,a=i||o,l=(x,p)=>-a.depthOf(Math.max(0,a.at(x,p)))-.02;t.updateMatrixWorld(!0),t.traverse(x=>{if(!x.isMesh)return;for(const P of Array.isArray(x.material)?x.material:[x.material])zf(P);const p=x.geometry.attributes.position,m=new L,v=x.matrixWorld.clone().invert();for(let P=0;P<p.count;P++){if(m.fromBufferAttribute(p,P).applyMatrix4(x.matrixWorld),m.y>=.12)continue;const q=a.at(m.x,m.z),I=l(m.x,m.z)-.06*Ft.smoothstep(q,0,.6);if(m.y<0)m.y=Math.min(m.y,I);else if(q>-.8){const k=.004-q*.14,B=Ft.smoothstep(q,-.8,-.1)*(1-Ft.smoothstep(m.y,.06,.12));m.y=Ft.lerp(m.y,Math.min(m.y,Math.max(I,k)),B)}m.applyMatrix4(v),p.setXYZ(P,m.x,m.y,m.z)}p.needsUpdate=!0;const M=x.geometry,y=M.attributes.normal,S=M.index,T=P=>Math.round(p.getX(P)*2e3)+","+Math.round(p.getY(P)*2e3)+","+Math.round(p.getZ(P)*2e3),E=new Array(p.count),_=new Map,b=new Uint8Array(p.count);for(let P=0;P<p.count;P++)E[P]=T(P),m.fromBufferAttribute(p,P).applyMatrix4(x.matrixWorld),b[P]=m.y<.5&&y.getY(P)>.3?1:0;const w=new L,A=new L,C=new L,z=S?S.count:p.count;for(let P=0;P<z;P+=3){const q=S?S.getX(P):P,I=S?S.getX(P+1):P+1,k=S?S.getX(P+2):P+2;if(!(!b[q]&&!b[I]&&!b[k])&&(w.fromBufferAttribute(p,q),A.fromBufferAttribute(p,I),C.fromBufferAttribute(p,k),C.sub(A),w.sub(A),C.cross(w),!(C.y<=0)))for(const B of[q,I,k]){let X=_.get(E[B]);X||_.set(E[B],X=new L),X.add(C)}}for(let P=0;P<p.count;P++){if(!b[P])continue;const q=_.get(E[P]);if(!q||q.lengthSq()===0||(w.copy(q).normalize(),w.y<.6))continue;m.fromBufferAttribute(p,P).applyMatrix4(x.matrixWorld);const I=1-Ft.smoothstep(m.y,.3,.5);A.fromBufferAttribute(y,P).lerp(w,I).normalize(),y.setXYZ(P,A.x,A.y,A.z)}y.needsUpdate=!0,x.geometry.computeBoundingSphere()});const c=n?112:56,h=n?360:220,u=new an(c,c,h,h).rotateX(-Math.PI/2),f=u.attributes.position;for(let x=0;x<f.count;x++){const p=f.getX(x),m=f.getZ(x),v=o.at(p,m);let M=r(p,m);const y=e.at(p,m);v<=0&&(M=Math.min(-.04,y-.12)),M+=Math.sin(p*1.3+m*.7)*.015*Math.min(1,Math.max(0,v)),f.setY(x,M)}u.computeVertexNormals();const d=new Pe({color:14729360,roughness:1});zf(d,!0);const g=new Ot(u,d);return g.name="seabed",g.receiveShadow=!0,s.add(g),{shore:o,coreShore:i||o,bed:g}}function T2(s){return x0(s,"drift")}function E2(s,t){s.updateMatrixWorld(!0);const e=[],n=new L;s.traverse(r=>{if(!r.isMesh)return;const a=r.geometry.attributes.position;for(let l=0;l<a.count;l++)n.fromBufferAttribute(a,l).applyMatrix4(r.matrixWorld),n.y>t+.1&&e.push(n.x,n.y,n.z)});const i=[];for(let r=0;r<e.length;r+=3){const a=e[r],l=e[r+1],c=e[r+2];if(l<t+.2)continue;let h=i.find(u=>Math.hypot(u.sx/u.n-a,u.sz/u.n-c)<.45);h||i.push(h={sx:0,sz:0,n:0}),h.sx+=a,h.sz+=c,h.n++}const o=[];for(const r of i){if(r.n<20)continue;let a=r.sx/r.n,l=r.sz/r.n;const c=[];for(let v=0;v<e.length;v+=3)Math.hypot(e[v]-a,e[v+2]-l)<.5&&c.push([e[v],e[v+1],e[v+2]]);const h=c.filter(v=>v[1]>t+.2);let u=1/0,f=-1/0,d=1/0,g=-1/0,x=-1/0;for(const[v,M,y]of h)u=Math.min(u,v),f=Math.max(f,v),d=Math.min(d,y),g=Math.max(g,y),x=Math.max(x,M);a=(u+f)/2,l=(d+g)/2;const p=c.filter(v=>v[1]>t+.12).map(v=>Math.hypot(v[0]-a,v[2]-l)).sort((v,M)=>v-M),m=p[Math.floor(p.length*.98)];o.push({x:a,z:l,radius:m,topY:x})}return o.sort((r,a)=>r.z-a.z||r.x-a.x)}function A2(s,t){const{nx:e,nz:n,data:i}=s,o=new Float32Array(i.length);for(let r=0;r<n;r++)for(let a=0;a<e;a++){const l=[];for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){const u=a+h,f=r+c;if(u<0||f<0||u>=e||f>=n)continue;const d=i[f*e+u];d>t-.12&&d<t+.08&&l.push(d)}if(!l.length){o[r*e+a]=t;continue}l.sort((c,h)=>c-h),o[r*e+a]=l[Math.floor(l.length*.7)]}return(r,a)=>{const l=Ft.clamp((r-s.x0)/s.cell,0,e-1.001),c=Ft.clamp((a-s.z0)/s.cell,0,n-1.001),h=Math.floor(l),u=Math.floor(c),f=l-h,d=c-u,g=u*e+h;return(o[g]*(1-f)+o[g+1]*f)*(1-d)+(o[g+e]*(1-f)+o[g+e+1]*f)*d}}function C2(s,t,e,n){s.updateMatrixWorld(!0);const i=new L,o=new Map,r=.25;s.traverse(l=>{if(!l.isMesh)return;const c=l.geometry.attributes.position;for(let h=0;h<c.count;h++){if(i.fromBufferAttribute(c,h).applyMatrix4(l.matrixWorld),i.y>e+.1||i.y<-.1)continue;const u=Math.floor(i.z/r),f=o.get(u)||{x0:1/0,x1:-1/0};f.x0=Math.min(f.x0,i.x),f.x1=Math.max(f.x1,i.x),o.set(u,f)}});const a=[];for(const[l,c]of o){const h=(l+.5)*r;if(!(h<t.z0-.2||h>t.z1))for(const u of[-1,1]){const f=u<0?c.x0:c.x1,d=u<0?t.x0:t.x1;if((f-d)*u<.02||n(f+u*.2,h)<.05)continue;const g=d+u*.16;if((f-g)*u<.01)continue;const x=Math.min(f,g),p=Math.max(f,g);a.push({type:"box",x:(x+p)/2,z:h,yaw:0,hx:(p-x)/2,hz:r/2,ox:0,oz:0,tag:"pierSide",standable:!0,pad:.04})}}return a}const Ff=`
float fh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(fh(i), fh(i+vec2(1,0)), f.x), mix(fh(i+vec2(0,1)), fh(i+vec2(1,1)), f.x), f.y); }
float ff(vec2 p){ return fn(p)*.55 + fn(p*2.1+3.)*.3 + fn(p*4.3+7.)*.15; }
`;function Of(s,t){const e=new cg,n=new an(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position),e.setAttribute("uv",n.attributes.uv);const i=new Float32Array(s*4);for(let o=0;o<s;o++)i.set(t(o),o*4);return e.setAttribute("aI",new Lr(i,4)),e.instanceCount=s,e}function R2(){const s=new ue;s.name="campfireFx";let t=31;const e=()=>(t=t*16807%2147483647)/2147483647,n={uT:{value:0},uDusk:{value:0},uBoost:{value:0},uBurst:{value:9}},i=new Le({uniforms:n,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uT, uDusk; varying vec3 vP; varying vec3 vN; ${Ff}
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
      }`}),o=new ei;for(let y=0;y<46;y++){const S=e()*6.28,T=Math.sqrt(e())*.3;o.add(new Hs(.03+e()*.025,0),16777215,Math.cos(S)*T,.15+(.3-T)*.2+e()*.02,Math.sin(S)*T,e()*3,e()*3,0,1.2,.7,1)}const r=o.build();r.material=i,r.castShadow=!1,s.add(r);const a=new ei;for(let y=0;y<5;y++){const S=y/5*Math.PI*2+.3,T=new He(.03,.038,.32,8);T.translate(0,.16,0),a.add(T,y%2?4863530:5914672,Math.cos(S)*.26,.17,Math.sin(S)*.26,0,-S+Math.PI,-1.15)}const l=a.build("drift");s.add(l);const c=new Le({uniforms:n,transparent:!0,depthWrite:!1,side:we,vertexShader:`attribute vec4 aI; uniform float uT, uBoost; varying vec2 vUv; varying vec4 vI;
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
      }`,fragmentShader:`uniform float uT, uDusk; varying vec2 vUv; varying vec4 vI; ${Ff}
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
      }`}),h=new Ot(Of(11,y=>[y*2.4,y===0?0:.05+e()*.14,y===0?.8:.38+e()*.32,e()*20]),c);h.frustumCulled=!1,h.renderOrder=4,s.add(h);const u=new Le({uniforms:n,transparent:!0,depthWrite:!1,blending:en,vertexShader:`attribute vec4 aI; uniform float uT, uDusk, uBoost, uBurst; varying vec2 vUv; varying float vA;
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
      }`}),f=new Ot(Of(40,()=>[e(),e(),e()*6.28,e()]),u);f.frustumCulled=!1,f.renderOrder=6,s.add(f);const d=document.createElement("canvas");d.width=d.height=64;const g=d.getContext("2d");for(let y=0;y<7;y++){const S=y*2.4,T=y?9:0,E=32+Math.cos(S)*T,_=32+Math.sin(S)*T,b=y?16:22,w=g.createRadialGradient(E,_,0,E,_,b);w.addColorStop(0,"rgba(255,255,255,.55)"),w.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=w,g.fillRect(0,0,64,64)}const x=new Ii(d);x.colorSpace=Be;const p=[];for(let y=0;y<12;y++){const S=new pi(new Pi({map:x,color:14210256,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));S.renderOrder=5,s.add(S),p.push({m:S,o:y/12,a:e()*6.28,b:e()})}const m=oc(16747066,1.6,.3);m.position.y=.4,s.add(m);const v=new Ot(new an(3.2,3.2).rotateX(-Math.PI/2),new Ze({map:m.material.map,color:16747066,transparent:!0,opacity:.2,blending:en,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));v.position.y=.06,v.renderOrder=3,s.add(v);const M=new Ns(16747066,3,7,1.5);return M.position.y=.75,s.add(M),{group:s,light:M,dusk:0,stoked:-99,stoke(){this.stoked=n.uT.value},get boost(){return n.uBoost.value},update(y){n.uT.value=y,n.uDusk.value=this.dusk;const S=y-this.stoked,T=S<0?0:Ft.smoothstep(S,0,.4)*(1-Ft.smoothstep(S,6,8.5));n.uBoost.value=T,n.uBurst.value=S<0?9:S;const E=1+Math.sin(y*11)*.08+Math.sin(y*7.3)*.07+Math.sin(y*17.1)*.04;M.intensity=(1.4+this.dusk*7+T*3)*E,m.material.opacity=(.16+this.dusk*.4+T*.2)*E,m.scale.setScalar(1.3+this.dusk*1.4+T*.6),v.material.opacity=(.08+this.dusk*.3+T*.12)*E;for(const _ of p){const b=(y*.12+_.o)%1;_.m.position.set(b*b*1.2+Math.sin(b*7+y*.6)*.12*b,.85+b*1.8,b*b*.8+Math.cos(b*6+y*.5)*.1*b),_.m.scale.setScalar(.22+b*.6),_.m.material.rotation=_.a+y*.2,_.m.material.opacity=Ft.smoothstep(b,0,.12)*(1-Ft.smoothstep(b,.4,1))*(this.dusk?.22:.26),_.m.material.color.setHex(this.dusk?14725288:14473428)}}}}const P2=["island_base","coconut_palm","wooden_cabin_open","wooden_pier","lighthouse","bench","campfire","campfire_log","lounge_chair"];function S0(s="rgba(255,255,255,1)"){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,s),n.addColorStop(.4,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new Ii(t);return i.colorSpace=Be,i}const Xr=S0,kf=`
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.16;
        float gust = sin(uWind*1.1 + ph) * .7 + sin(uWind*2.3 + ph*1.7) * .3;
        transformed.x += gust * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(3.8, 6.2, position.y) * smoothstep(.3, 1.8, length(position.xz - vec2(.45, .39)));
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7 + ph) * .07 * leaf;
        transformed.x += sin(uWind*2.1 + position.z*2.4 + ph) * .05 * leaf;
`;function I2(s,t){s.traverse(e=>{if(!e.isMesh)return;e.material=e.material.clone(),e.material.userData={},Wr(e.material,"palm"),e.material.customProgramCacheKey=()=>"palm-v8",e.material.onBeforeCompile=i=>{xc(i,"palm"),i.uniforms.uWind=t,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+kf)};const n=new n0({depthPacking:Rd,map:e.material.alphaTest>0?e.material.map:null,alphaTest:e.material.alphaTest,side:e.material.side});n.onBeforeCompile=i=>{i.uniforms.uWind=t,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+kf)},n.customProgramCacheKey=()=>"palm-depth-v9",e.customDepthMaterial=n})}async function L2(s){const t=Object.fromEntries(await Promise.all(P2.map(async J=>[J,await Ya(J)]))),e=new ue;e.name="island",s.add(e);const n=Ca(t.island_base.scene);e.add(n);const i=new vr(n,{cell:.08}),o=YM(i),r=new BM(i,o),a=S2(e,n,r,i),l=_0(n);e.add(KM(o,i,l));const c=[],h={};function u(J,{x:tt,z:dt,yaw:Tt=0,scale:It=1,sink:Gt=.01,foot:ae=.8}){const ve=Ca(t[J].scene);x0(ve,{wooden_cabin_open:"wood",lighthouse:"stone",bench:"wood",campfire:"stone",campfire_log:"drift",lounge_chair:"chair"}[J]||"soft");const le=new ue;le.name=J,typeof It=="number"?ve.scale.setScalar(It):ve.scale.set(...It),le.add(ve),le.updateMatrixWorld(!0);const Je=new mi().setFromObject(ve);ve.position.y-=Je.min.y;const F=Je.getSize(new L);le.rotation.y=Tt;const ot=Math.cos(Tt),mt=Math.sin(Tt);let gt=1/0;for(let V=-2;V<=2;V++)for(let N=-2;N<=2;N++){const H=V/2*F.x/2*ae,j=N/2*F.z/2*ae,st=i.at(tt+H*ot+j*mt,dt-H*mt+j*ot);st>-1&&(gt=Math.min(gt,st))}le.position.set(tt,gt-Gt,dt),e.add(le),le.updateMatrixWorld(!0);const D={holder:le,inner:ve,size:F,x:tt,z:dt,yaw:Tt};return h[J]=D,D}const f=(J,tt,dt,Tt=0,It=0,Gt={})=>c.push({type:"box",x:J.x,z:J.z,yaw:J.yaw,hx:tt,hz:dt,ox:Tt,oz:It,...Gt}),d=T2(Ca(t.wooden_pier.scene)),g=new ue;g.add(d);const x=1.35,p=12.4,m=i.at(0,p-3.8)+.1;g.position.set(0,m-x,p),e.add(g),g.updateMatrixWorld(!0);const v=new vr(g,{cell:.05}),M={x0:-.95,x1:.95,z0:p-3.75,z1:p+3.45},y=E2(g,m),S=.24;for(const J of y)c.push({type:"circle",x:J.x,z:J.z,r:J.radius+S,topY:J.topY,tag:"pierPost"});const T=A2(v,m);c.push(...C2(g,M,m,(J,tt)=>i.at(J,tt)));const E=u("lighthouse",{x:-2,z:-8,yaw:.25,sink:.25,foot:.6});c.push({type:"circle",x:-2,z:-8,r:1.12});const _=u("wooden_cabin_open",{x:6,z:.9,yaw:-.5,scale:qe.cabin.exteriorScale,sink:.08,foot:.75});h.wooden_cabin=_,_.holder.name="wooden_cabin";const b=(J,tt,dt)=>new L(J,tt,dt).applyMatrix4(_.holder.matrixWorld);_.holder.updateMatrixWorld(!0);const w=b(.16*ye,0,2.8*ye);_.holder.position.y=i.at(w.x,w.z)-.1,_.holder.updateMatrixWorld(!0);const A=document.createElement("canvas");A.width=512,A.height=256;const C=A.getContext("2d");C.fillStyle="#9c8a72",C.fillRect(0,0,512,256);for(let J=0;J<4;J++)for(let tt=-(J%2)*40;tt<512;tt+=80){const dt=190+(tt*7+J*31)%24;C.fillStyle=`rgb(${dt},${dt-22},${dt-50})`,C.beginPath(),C.roundRect(tt+4,J*64+4,72,56,18),C.fill()}const z=new Ii(A);z.colorSpace=Be,z.wrapS=z.wrapT=ns,z.repeat.set(3,1);const P=new Ot(new Bn(3.5*ye,1.4,3.62*ye),new Pe({map:z,roughness:1}));P.position.set(-.03*ye,-.66,-.66*ye),P.scale.set(.97,1,.97),Wr(P.material,"stone"),P.material.onBeforeCompile=J=>{xc(J,"stone"),J.fragmentShader=J.fragmentShader.replace("diffuseColor.rgb = c;","c *= mix(vec3(.62, .66, .52), vec3(.9, .88, .84), smoothstep(-.3, .1, vPaintW.y - "+_.holder.position.y.toFixed(3)+`));
diffuseColor.rgb = c;`)},P.material.customProgramCacheKey=()=>"plinth-v9",P.receiveShadow=!0,_.holder.add(P);const q=new Ot(new Bn(2.6*ye,1.2,.95*ye),P.material);q.position.set(-.18*ye,-.5,1.58*ye),q.receiveShadow=!0,_.holder.add(q),_.inner.traverse(J=>{J.isMesh&&(J.material.side=we)});for(const[J,tt,dt,Tt]of po.walls)f(_,(tt-J)/2,(Tt-dt)/2,(J+tt)/2,(dt+Tt)/2);const I=_.holder.position.y,k=b(y0,po.deck.y,1.5*ye),B=u("campfire",{x:-4.4,z:7.2,scale:.74,sink:.02,foot:.7});c.push({type:"circle",x:B.x,z:B.z,r:.7,tag:"campfire"}),B.inner.traverse(J=>{if(!J.isMesh||!J.geometry.index)return;const tt=J.geometry.attributes.position,dt=J.geometry.index.array,Tt=[];for(let It=0;It<dt.length;It+=3){let Gt=0,ae=0,ve=0;for(let le=0;le<3;le++)Gt+=tt.getX(dt[It+le]),ae+=tt.getY(dt[It+le]),ve+=tt.getZ(dt[It+le]);ae/3<.03&&Math.hypot(Gt/3,ve/3)>.62||Tt.push(dt[It],dt[It+1],dt[It+2])}J.geometry.setIndex(Tt)});{const J=new L;let tt=0;B.inner.traverse(dt=>{if(!dt.isMesh||!dt.geometry.index)return;const Tt=dt.geometry.attributes.position,It=dt.geometry.index.array;for(let Gt=0;Gt<It.length;Gt+=3)J.fromBufferAttribute(Tt,It[Gt]).applyMatrix4(dt.matrixWorld),tt=Math.max(tt,Math.hypot(J.x-B.x,J.z-B.z))}),c.find(dt=>dt.tag==="campfire").r=Math.max(.7,tt)+.06}const X=R2();X.group.position.copy(B.holder.position),e.add(X.group);const Q=-5.9,rt=6.2,xt=Math.atan2(B.x-Q,B.z-rt),at=u("campfire_log",{x:Q,z:rt,yaw:xt,scale:[.76,.66,.66],sink:.01});f(at,at.size.x/2+.03,at.size.z/2+.03,0,0,{standable:!0});const St=u("bench",{x:2.6,z:7.4,yaw:-.15,scale:[qe.bench.width/2,qe.bench.height/1.206,qe.bench.depth/.948],sink:.005});f(St,St.size.x/2+.04,St.size.z/2+.04,0,0,{standable:!0}),f(St,St.size.x/2,.03,0,-.13,{low:!0});const Nt=qe.lounger,nt=u("lounge_chair",{x:5.6,z:7,yaw:-.3,scale:[Nt.width/1.052,Nt.height/1.276,Nt.length/1.65],sink:.005});f(nt,nt.size.x/2+.05,nt.size.z/2+.05);const Z=(()=>{const dt=Math.cos(nt.yaw),Tt=Math.sin(nt.yaw),It=nt.x+-.78*dt+-.12*Tt,Gt=nt.z- -.78*Tt+-.12*dt;let ae=1/0;for(const[ve,le]of[[0,0],[.18,.14],[-.18,.14],[.18,-.14],[-.18,-.14]])ae=Math.min(ae,i.at(It+ve,Gt+le));return c.push({type:"circle",x:It,z:Gt,r:.24,tag:"sideTable"}),{x:It,y:ae,z:Gt}})(),ct={value:0},Mt=[[9.6,5.6,.95,.5],[9.3,-3,.9,2.1],[-8.2,4.8,1.02,-.8],[-7.4,-.4,.9,1.5],[3.6,-5.4,.95,-2.2],[-6.4,-5.6,.86,.9]];Ca(t.coconut_palm.scene);const vt=[];for(const[J,tt,dt,Tt]of Mt){const It=new ue,Gt=t.coconut_palm.scene.clone(!0);Gt.scale.setScalar(dt),Gt.position.set(-.45*dt,0,-.39*dt),It.add(Gt),It.rotation.y=Tt;let ae=1/0;for(const[le,Je]of[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]])ae=Math.min(ae,i.at(J+le,tt+Je));It.position.set(J,ae-.08,tt),I2(Gt,ct),e.add(It),vt.push(It),It.updateMatrixWorld(!0);const ve=new L;for(const[le,Je]of[[0,.45],[.45,.95]]){let F=1/0,ot=-1/0,mt=1/0,gt=-1/0;Gt.traverse(D=>{if(!D.isMesh)return;const V=D.geometry.attributes.position;for(let N=0;N<V.count;N++){ve.fromBufferAttribute(V,N).applyMatrix4(D.matrixWorld);const H=(ve.y-It.position.y)/dt;H<le||H>=Je||Math.hypot(ve.x-J,ve.z-tt)>.9*dt||(F=Math.min(F,ve.x),ot=Math.max(ot,ve.x),mt=Math.min(mt,ve.z),gt=Math.max(gt,ve.z))}}),F!==1/0&&c.push({type:"circle",x:(F+ot)/2,z:(mt+gt)/2,r:Math.max(ot-F,gt-mt)/2+.04,tag:"palm"})}}const Bt=new pi(new Pi({map:S0(),color:16769184,transparent:!0,opacity:.5,blending:en,depthWrite:!1}));Bt.position.set(E.x,E.holder.position.y+6.7,E.z),Bt.scale.set(2.4,2.4,1),e.add(Bt);{const J=[],tt=(Tt,It,Gt,ae={})=>J.push({x:Tt.x,z:Tt.z,yaw:Tt.yaw,hx:It,hz:Gt,...ae}),dt=(Tt,It,Gt,ae,ve)=>{const le=b(Tt,0,It);J.push({x:le.x,z:le.z,yaw:_.yaw,hx:Gt,hz:ae,...ve})};dt(-.03*ye,-.66*ye,1.8*ye,1.85*ye,{soft:.8,soil:1}),dt(-.18*ye,1.6*ye,1.4*ye,.5*ye,{soft:.6,soil:.8}),dt(.16*ye,2.4*ye,.5*ye,.3*ye,{soft:.35,k:.7}),tt(E,1.6,1.6,{round:!0,soft:.8,soil:1}),tt(B,.6,.6,{round:!0,soft:.45,k:.8}),tt(at,at.size.x/2,at.size.z/2,{soft:.35}),tt(St,St.size.x/2,St.size.z/2,{soft:.3,k:.7}),tt(nt,nt.size.x/2,nt.size.z/2,{soft:.35,k:.65}),J.push({x:Z.x,z:Z.z,hx:.2,round:!0,soft:.25,k:.6});for(const[Tt,It,Gt]of Mt)J.push({x:Tt,z:It,hx:.3*Gt,round:!0,soft:.7,soil:1});for(const Tt of y)J.push({x:Tt.x,z:Tt.z,hx:Tt.radius,round:!0,soft:.35});J.push({x:0,z:p,hx:1,hz:3.6,soft:.5,k:.8});for(let Tt=-11;Tt<11;Tt+=.5)for(let It=-11;It<11;It+=.5){const Gt=i.at(It,Tt);if(Gt<.1)continue;let ae=0;for(const[ve,le]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])ae=Math.max(ae,i.at(It+ve,Tt+le)-Gt);ae>.25&&i.normalY(It,Tt,.12)>.8&&J.push({x:It,z:Tt,hx:.15,round:!0,soft:.4,k:.45,soil:.5})}g0(J)}function Ht(J,tt){return J>M.x0&&J<M.x1&&tt>M.z0&&tt<M.z1}const Y=[];for(let J=-7.5;J<=.5;J+=.1){let tt=0,dt=0;for(let Tt=-.3;Tt<=.31;Tt+=.1)for(const It of[-.6,-.4,-.2])tt+=i.at(It,J+Tt),dt++;Y.push(tt/dt)}function bt(J){const tt=Ft.clamp((J+7.5)/.1,0,Y.length-1.001),dt=Math.floor(tt);return Y[dt]+(Y[dt+1]-Y[dt])*(tt-dt)}function _t(J,tt){const dt=r.at(J,tt);if(Rn(J,tt))return Math.max(dt,wn.y);if(tt<-.4&&tt>-6.8&&li(J,tt)){const Tt=Ft.smoothstep(-tt,.4,.9)*(1-Ft.smoothstep(-tt,6.2,6.8));return dt+(bt(tt)-dt)*Tt}return Ht(J,tt)?Math.max(dt,T(J,tt)):dt}const yt=new HM(_t),W=(J,tt,dt)=>yt.addBox({x:_.x,z:_.z,yaw:_.yaw,x0:J.x0,x1:J.x1,z0:J.z0,z1:J.z1,y:I+J.y,tag:tt,walk:dt});W(po.deck,"porch",!0);for(const J of po.steps)W(J,"steps",!0);const O=(J,tt,dt={})=>{J.userData.standable=tt;const Tt=new vr(J,{cell:.04,floor:-5,maxY:dt.maxY??1/0});return yt.addField(Tt,{tag:tt,accept:dt.accept,cap:dt.cap})};O(at.holder,"log"),St.holder.userData.standable="bench",yt.addBox({x:St.x,z:St.z,yaw:St.yaw,x0:-.62,x1:.62,z0:-.08,z1:.14,y:St.holder.position.y+.35,tag:"bench"}),O(E.holder,"lighthouseBase",{maxY:E.holder.position.y+2.1,accept:(J,tt)=>Math.hypot(J-E.x,tt-E.z)>1}),yt.addField(v,{tag:"pier",cap:m+.06,accept:(J,tt,dt)=>!Ht(J,tt)&&dt>m-.12&&dt<m+.1&&Math.abs(J)<1.6});const G={};function K(J,tt){return yt.sample(J,tt,1/0,G).y}const ht=(J,tt)=>yt.sample(J,tt,1/0,G).layer,ut=Math.cos(_.yaw),U=Math.sin(_.yaw),R=(J,tt)=>{const dt=J-_.x,Tt=tt-_.z,It=dt*ut-Tt*U,Gt=dt*U+Tt*ut;return It>-.9*ye&&It<1.2*ye&&Gt>2.6*ye&&Gt<3.4*ye},it=(J,tt)=>{const dt=ht(J,tt);return dt?dt.walk:R(J,tt)},ft=new Map,At=4;let wt=0;function Kt(J,tt){if(wt!==c.length){ft.clear();for(const dt of c){const Tt=(dt.type==="circle"?dt.r:Math.hypot(Math.abs(dt.ox)+dt.hx,Math.abs(dt.oz)+dt.hz)+(dt.pad||0))+.6;for(let It=Math.floor((dt.x-Tt)/At);It<=Math.floor((dt.x+Tt)/At);It++)for(let Gt=Math.floor((dt.z-Tt)/At);Gt<=Math.floor((dt.z+Tt)/At);Gt++){const ae=It*1e3+Gt;let ve=ft.get(ae);ve||ft.set(ae,ve=[]),ve.push(dt)}}wt=c.length}return ft.get(Math.floor(J/At)*1e3+Math.floor(tt/At))}function Ut(J,tt,dt=qe.child.radius,Tt=!1){const It=dt<=.6?Kt(J,tt):c;if(!It)return!1;for(const Gt of It)if(!(Tt&&Gt.standable))if(Gt.type==="circle"){if(Math.hypot(J-Gt.x,tt-Gt.z)<Gt.r+dt)return!0}else{const ae=J-Gt.x,ve=tt-Gt.z,le=Math.cos(Gt.yaw),Je=Math.sin(Gt.yaw),F=ae*le-ve*Je-Gt.ox,ot=ae*Je+ve*le-Gt.oz,mt=Gt.low?Math.min(dt,.06):dt,gt=Gt.pad||0;if(Math.abs(F)<Gt.hx+mt+gt&&Math.abs(ot)<Gt.hz+mt+gt)return!0}return!1}const $t=(J,tt)=>Ut(J,tt,qe.child.radius,!0);function he(J,tt,dt,Tt){for(const It of y){const Gt=It.radius+S+qe.child.radius+.002;if(Math.hypot(dt-It.x,Tt-It.z)>=Gt)continue;const ae=Math.hypot(dt-J,Tt-tt);let ve=J-It.x,le=tt-It.z;const Je=Math.hypot(ve,le)||1;ve/=Je,le/=Je;let F=-le,ot=ve;const mt=dt-J,gt=Tt-tt;let D=F*mt+ot*gt;Math.abs(D)<ae*.3&&(D=-Math.sign(It.x)*F),D<0&&(F=-F,ot=-ot);let V=J+F*ae-It.x,N=tt+ot*ae-It.z;const H=Math.hypot(V,N)||1,j=Math.max(Gt,H);return[It.x+V/H*j,It.z+N/H*j]}return null}function Lt(J,tt,dt){if(dt>re.water+.05)return!1;const[Tt,It]=re.l(J,tt);return Fi(Tt,It)<1.3&&dt<re.water-.06}const qt=qe.sea+.14,fe=1.15;function oe(J,tt,dt=K(J,tt)){if(Ht(J,tt))return dt>=.03;if(Rn(J,tt))return!0;if(Lt(J,tt,dt))return!1;const Tt=ht(J,tt);return Tt&&Tt.tag==="pier"?dt>=.03:!(dt<qt||dt<.4&&-(r.isNew(J,tt)?a.shore:a.coreShore).at(J,tt)<fe)}function Yt(J,tt,dt=r.at(J,tt)){if(Rn(J,tt,.25)&&Math.abs(K(J,tt)-wn.y)<.2||Ht(J,tt)||Ht(J,tt+.3)||li(J,tt)||it(J,tt)||ht(J,tt))return!1;for(let Tt=0;Tt<8;Tt++){const It=Tt/8*Math.PI*2,Gt=J+Math.cos(It)*.14,ae=tt+Math.sin(It)*.14;if(!(li(Gt,ae)||it(Gt,ae))&&r.at(Gt,ae)-dt>.13)return!0}return!1}const ce=b2({group:e,terrain:r,colliders:c,wind:ct}),$=ZM(K,(J,tt)=>Ut(J,tt)||ht(J,tt)&&!it(J,tt)||Yt(J,tt),[0,7.5],{free:(J,tt)=>Ht(J,tt)||Ht(J,tt+.3)||Rn(J,tt),stairs:(J,tt)=>it(J,tt)||Rn(J,tt,.25)&&Math.abs(K(J,tt)-wn.y)<.2,solid:$t,dry:oe,bounds:ms}),zt=.85;function Vt(J,tt){let dt=K(J,tt);for(let Tt=0;Tt<6;Tt++){const It=Tt/6*Math.PI*2,Gt=K(J+Math.cos(It)*.1,tt+Math.sin(It)*.1);Gt>dt&&(dt=Gt)}return dt}function Qt(J,tt,dt,Tt){const It=K(J,tt),Gt=K(dt,Tt);if(!oe(dt,Tt,Gt)&&(oe(J,tt,It)||Gt<=It)||$t(dt,Tt))return!1;if(Ht(dt,Tt)&&Ht(J,tt)&&Math.abs(Gt-It)<.15)return!0;const ae=it(dt,Tt)||it(J,tt),ve=li(dt,Tt)||li(J,tt)||ae,le=Gt-It,Je=ae?.26:ve?.55:qe.step+.06;if(le>Je)return!1;const F=ht(dt,Tt),ot=ht(J,tt);if(F&&!F.walk&&(!ot||ot!==F)&&le>.05||Ut(dt,Tt)&&!(ot&&F===ot)&&!(ot&&!F)&&!Ut(J,tt))return!1;if($.at(dt,Tt))return le>-(ve?.55:.3)||(!!ot||!$.at(J,tt)||$.climber)&&le>-2.5;const gt=!$.at(J,tt)||!!ot||Ut(J,tt)||$.climber;if(!$.canStand(dt,Tt)){if(!gt)return!1;if(!$.canStand(J,tt)&&$.nearStand(dt,Tt)&&le<.1)return!0;if(le>.04||le<-2.5)return!1;const D=dt-J,V=Tt-tt,N=Math.hypot(D,V)||1;for(const H of[.1,.2,.3,.4,.5]){const j=dt+D/N*H,st=Tt+V/N*H;if($t(j,st))return!1;if($.canStand(j,st)){const et=K(j,st);return oe(j,st,et)&&et<=It+.2&&et>It-2.5}}return!1}return!gt&&!ae?!1:le>-2.5}function Dt(J,tt,dt,Tt,It,Gt){if($t(dt,Tt))return!1;const ae=K(dt,Tt);return Ht(dt,Tt)&&Ht(J,tt)&&ae<=It+.15?!0:oe(dt,Tt,ae)?!$.at(dt,Tt)&&!$.canStand(dt,Tt)?ae>It+.05||ae<Gt-2.5||Ut(dt,Tt)?!1:$.nearStand(dt,Tt):!(ae>It+.15||ae>Gt+zt||Ut(dt,Tt)&&Vt(dt,Tt)>It+.15||ae<Gt-($.climber?2.5:1.6)||Ut(dt,Tt,0)&&!ht(dt,Tt)&&!Ut(J,tt,0)):!1}const Ct=J=>{const tt=J.y-E.holder.position.y;return tt>-1&&tt<8.3&&Math.hypot(J.x-E.x,J.z-E.z)<(tt<2||tt>5.4&&tt<6.6?1.9:1.2)},Wt=J=>{const tt=J.y-_.holder.position.y;if(tt<=-1||tt>=4.8*ye)return!1;const dt=J.x-_.x,Tt=J.z-_.z,It=Math.cos(_.yaw),Gt=Math.sin(_.yaw),ae=(dt*It-Tt*Gt)/ye,ve=(dt*Gt+Tt*It)/ye,le=tt/ye>2.2;return Math.abs(ae)<(le?2.2:1.95)&&ve>(le?-2.9:-2.55)&&ve<(le?2.45:1.25)},te=[[.02,0,.42],[.01,-.11,.33],[-.02,-.33,.27],[-.07,-.48,.24],[-.13,-.6,.22],[-.19,-.62,.2],[-.26,-.58,.19],[-.4,-.5,.3],[-.3,-.5,.4],[-.2,-.46,.4]],Me=Mt.map(([J,tt,dt,Tt],It)=>({x:J,z:tt,s:dt,y:vt[It].position.y,c:Math.cos(Tt),n:Math.sin(Tt)}));function Se(J,tt){const dt=(J.y-tt.y)/tt.s;if(dt<-1||dt>7.2)return 1/0;const Tt=Ft.clamp(dt/.5-.25,0,te.length-1.001),It=Math.floor(Tt),Gt=Tt-It,ae=te[It],ve=te[It+1],le=(ae[0]+(ve[0]-ae[0])*Gt)*tt.s,Je=(ae[1]+(ve[1]-ae[1])*Gt)*tt.s,F=tt.x+le*tt.c+Je*tt.n,ot=tt.z-le*tt.n+Je*tt.c,mt=Math.hypot(J.x-F,J.z-ot),gt=(ae[2]+(ve[2]-ae[2])*Gt)*tt.s+.12;return dt>4&&dt<6.6?mt-1.6*tt.s:mt-gt}function vn(J,tt){if(J.y<r.at(J.x,J.z)+.2||J.z<-6&&ce.occludes(J,tt)||Ct(J)&&!(tt&&Ct(tt))||Wt(J)&&!(tt&&Wt(tt)))return!0;for(const dt of Me){if(Math.abs(J.x-dt.x)>3||Math.abs(J.z-dt.z)>3)continue;const Tt=Se(J,dt);if(!(Tt>=0)){if(tt){const It=Se(tt,dt);if(It<0&&Tt>=It-.01)continue}return!0}}return!1}function bn(J,tt){if(Ht(J,tt)||li(J,tt))return!1;const dt=r.at(J,tt);return dt>.02&&dt<.42&&tt>3.5}function qn(J,tt){if(Ht(J,tt)&&tt>p)return new L(0,0,1);if(r.at(J,tt)>1||Rn(J,tt))return null;let dt=null,Tt=99;for(let It=0;It<32;It++){const Gt=It/32*Math.PI*2,ae=Math.sin(Gt),ve=Math.cos(Gt);for(let le=.3;le<3;le+=.15)if(r.at(J+ae*le,tt+ve*le)<-.02){le<Tt&&r.at(J+ae*(le+4),tt+ve*(le+4))<-.02&&(Tt=le,dt=new L(ae,0,ve));break}}return dt}const ln=w2(E,e,(J,tt)=>K(J,tt),(J,tt)=>!!$.at(J,tt));function gi(J){ct.value=J,ce.update(J),X.update(J),Bt.material.opacity=(X.dusk?.95:.4)+Math.sin(J*1.5)*.1,Bt.scale.setScalar(X.dusk?3.6:2.4)}function xi(J,tt,dt){(!$.at(J,tt)||K(J,tt)>dt+.15)&&($.climber||($.climbBase=dt),$.climber=!0)}function Vn(J,tt){if(!(!$.climber||!$.at(J,tt))){if(K(J,tt)<$.climbBase+.12){$.climber=!1;return}for(let dt=0;dt<8;dt++){const Tt=dt/8*Math.PI*2;if(!$.at(J+Math.cos(Tt)*.6,tt+Math.sin(Tt)*.6))return}$.climber=!1}}return{group:e,base:n,terrain:r,expansion:ce,coreTerrain:i,ext:o,colorAt:l,worldBounds:ms,beach:a,props:h,palms:Mt,palmHolders:vt,isSand:bn,pier:g,pierRect:M,pierPosts:y,deckY:m,cabinDoor:k,cabinLocal:b,campfire:B,log:at,bench:St,lounger:nt,sideTable:Z,lamp:Bt,occludes:vn,getTerrainHeight:K,baseHeight:_t,surfaceAt:(J,tt)=>Ht(J,tt)||Rn(J,tt)||ht(J,tt)?K(J,tt):r.at(J,tt),canWalk:Qt,canAir:Dt,onLanded:xi,onGround:Vn,slideAround:he,dry:oe,nav:$,colliders:c,surfaces:yt,layerAt:ht,solid:$t,gallery:ln,wind:ct,fire:X,onPier:Ht,seaDirection:qn,update:gi}}const sr=new L;function ai(s,t,e,n,i,o){const r=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;sr.copy(t),sr[n]=0,sr.normalize();const c=.5*r/(r+a),h=1-sr.angleTo(s)/l;return Math.sign(sr[e])===1?h*c:a/(r+a)+c+c*(1-h)}class Yh extends Bn{constructor(t=1,e=1,n=1,i=2,o=.1){const r=i*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(o),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,p=.5/r;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*o,u[m+1]=h.y*Math.sign(l.y)+c.y*o,u[m+2]=h.z*Math.sign(l.z)+c.z*o,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[v+0]=ai(x,c,"z","y",o,n),d[v+1]=1-ai(x,c,"y","z",o,e);break;case 1:x.set(-1,0,0),d[v+0]=1-ai(x,c,"z","y",o,n),d[v+1]=1-ai(x,c,"y","z",o,e);break;case 2:x.set(0,1,0),d[v+0]=1-ai(x,c,"x","z",o,t),d[v+1]=ai(x,c,"z","x",o,n);break;case 3:x.set(0,-1,0),d[v+0]=1-ai(x,c,"x","z",o,t),d[v+1]=1-ai(x,c,"z","x",o,n);break;case 4:x.set(0,0,1),d[v+0]=1-ai(x,c,"x","y",o,t),d[v+1]=1-ai(x,c,"y","x",o,e);break;case 5:x.set(0,0,-1),d[v+0]=ai(x,c,"x","y",o,t),d[v+1]=1-ai(x,c,"y","x",o,e);break}}static fromJSON(t){return new Yh(t.width,t.height,t.depth,t.segments,t.radius)}}const un=640,_n=480;function N2(s){return()=>(s=s*16807%2147483647)/2147483647}const $n=(s,t)=>{const e=parseInt(s.slice(1),16);return`rgba(${e>>16},${e>>8&255},${e&255},${t})`};function jh(s){const t=document.createElement("canvas");t.width=un,t.height=_n;const e=t.getContext("2d"),n=N2(s);e.fillStyle="#f7f0e0",e.fillRect(0,0,un,_n),e.lineCap="round",e.lineJoin="round";function i(d,g,x,p,m,v=.18,M=5,y=.18){const T=Array.from({length:18},()=>1+(n()-.5)*y*2);for(let E=0;E<M;E++){const _=T.map((b,w)=>{const A=w/18*Math.PI*2,C=b*(.92+n()*.16);return[d+Math.cos(A)*x*C,g+Math.sin(A)*p*C]});e.beginPath();for(let b=0;b<=18;b++){const w=_[b%18],A=_[(b+1)%18],C=(w[0]+A[0])/2,z=(w[1]+A[1])/2;b===0?e.moveTo(C,z):e.quadraticCurveTo(w[0],w[1],C,z)}e.closePath(),e.fillStyle=$n(m,v),e.fill(),e.strokeStyle=$n(m,v*.7),e.lineWidth=1.5,e.stroke()}}function o(d,g,x,p,m=.85){const v=e.createLinearGradient(0,d,0,g);v.addColorStop(0,$n(x,m)),v.addColorStop(1,$n(p,m)),e.save(),e.beginPath(),e.rect(0,d,un,g-d),e.clip(),e.fillStyle=v,e.fillRect(0,d,un,g-d);for(let M=0;M<26;M++){const y=d+n()*(g-d);i(n()*un,y,50+n()*110,10+n()*26,n()<.5?x:p,.06,2,.3)}e.restore()}function r(d,g,x=.5,p=3,m=2){for(let v=0;v<p;v++)e.beginPath(),d.forEach(([M,y],S)=>{const T=M+(n()-.5)*m,E=y+(n()-.5)*m;S?e.lineTo(T,E):e.moveTo(T,E)}),e.closePath(),e.fillStyle=$n(g,x),e.fill(),e.strokeStyle=$n(g,Math.min(1,x+.1)),e.lineWidth=1.2,e.stroke()}function a(d,g,x,p,m,v,M,y,S=.7){e.strokeStyle=$n(M,S),e.lineWidth=y,e.beginPath(),e.moveTo(d,g),e.quadraticCurveTo(x,p,m,v),e.stroke()}function l(d,g=.35,x=1.6){e.strokeStyle=$n("#4a3a34",g),e.lineWidth=x,e.beginPath(),d.forEach(([p,m],v)=>v?e.lineTo(p+(n()-.5),m+(n()-.5)):e.moveTo(p,m)),e.stroke()}function c(d,g,x,p,m=.4){for(let v=0;v<p;v++){const M=n(),y=d+M*(g-d),S=n()*un,T=8+M*40*n()+6;a(S,y,S+T/2,y-2,S+T,y,x,1+M*2.2,m*(.5+n()*.5))}}function h(d,g,x,p="#ffffff",m=.22){for(let v=0;v<6;v++)i(d+(v-2.5)*26*x,g+Math.abs(v-2.5)*5*x-n()*8,34*x,18*x,p,m,3,.25)}function u(d,g,x,p="#4a3a40"){a(d-12*x,g,d-6*x,g-8*x,d,g,p,2.2*x,.7),a(d,g,d+6*x,g-8*x,d+12*x,g,p,2.2*x,.7)}function f(){const d=e.getImageData(0,0,un,_n),g=d.data;for(let m=0;m<_n;m++)for(let v=0;v<un;v++){const M=(m*un+v)*4,y=(n()-.5)*14+Math.sin(v*.9+m*.3)*2;g[M]+=y,g[M+1]+=y,g[M+2]+=y}e.putImageData(d,0,0);const x=e.createRadialGradient(un/2,_n/2,_n*.35,un/2,_n/2,un*.62);x.addColorStop(0,"rgba(247,240,224,0)"),x.addColorStop(1,"rgba(247,240,224,.15)"),e.fillStyle=x,e.fillRect(0,0,un,_n);const p=new Ii(t);return p.colorSpace=Be,p.anisotropy=8,p}return{g:e,r:n,blob:i,wash:o,poly:r,stroke:a,ink:l,ripples:c,cloud:h,gull:u,finish:f}}function D2(){const s=jh(11),{g:t,r:e,blob:n,wash:i,poly:o,stroke:r,ink:a,ripples:l,cloud:c,gull:h}=s,u=300;i(0,u,"#6f5fa8","#f58a3c",.95),n(430,280,260,90,"#ffcf70",.16,4),c(150,90,1.1,"#e7a0a8",.16),c(500,120,.9,"#f2b08a",.16),n(440,282,70,70,"#ffe6a0",.2,4,.05),t.fillStyle="#fff2c8",t.beginPath(),t.arc(440,284,42,Math.PI,0),t.fill(),i(u,_n,"#c07a78","#3a4a80",.95);for(let m=0;m<22;m++){const v=u+6+m*8,M=70-m*2.2+e()*20;r(440-M/2+(e()-.5)*16,v,440,v+1,440+M/2,v,"#ffd98a",3.5,.75-m*.025)}l(u+8,_n,"#f3c6a8",50,.35),o([[0,470],[0,350],[60,318],[120,296],[190,288],[250,298],[300,330],[330,370],[300,410],[200,440],[100,460]],"#5e4c60",.7,3,4),n(150,370,110,40,"#7a6270",.25,3),n(90,420,90,30,"#3e3450",.25,3),n(185,300,105,18,"#7f8f55",.45,4),r(300,400,220,440,60,465,"#f3c6a8",4,.5);const d=190,g=296,x=110,p=[[d-30,g],[d+30,g],[d+18,x],[d-18,x]];o(p,"#fbf1de",.85,2,1);for(const[m,v]of[[.18,.34],[.55,.71]]){const M=g+(x-g)*m,y=g+(x-g)*v,S=30-12*m,T=30-12*v;o([[d-S,M],[d+S,M],[d+T,y],[d-T,y]],"#c4503e",.75,2,1)}return o([[d-30,g],[d-8,g],[d-5,x],[d-18,x]],"#6a5a80",.22,2,1),a(p.concat([p[0]]),.4),o([[d-28,x],[d+28,x],[d+28,x-10],[d-28,x-10]],"#3e3a4a",.85,2,1),o([[d+12,x-26],[un,x-70],[un,x+10],[d+12,x-16]],"#ffe7a0",.16,2,0),n(d,x-22,46,40,"#ffd870",.2,4,.08),o([[d-15,x-10],[d+15,x-10],[d+15,x-36],[d-15,x-36]],"#ffe08a",.95,2,.5),a([[d,x-10],[d,x-36]],.5),o([[d-20,x-36],[d+20,x-36],[d,x-62]],"#b8443a",.85,2,1),o([[d-7,g],[d+7,g],[d+7,g-20],[d-7,g-20]],"#4a3a40",.8,1,.5),h(330,120,1.1),h(370,100,.8),h(300,90,.7),s.finish()}function U2(){const s=jh(23),{g:t,r:e,blob:n,wash:i,poly:o,stroke:r,ink:a,ripples:l,cloud:c,gull:h}=s,u=130;i(0,u,"#5fa8d4","#d8ecf0",.95),c(140,50,.9),c(480,70,.7),n(90,u+4,140,22,"#7fa89a",.35,3),n(560,u+6,110,16,"#8fb3a8",.3,3),i(u,_n,"#1f7f9a","#3fb8b0",1),n(320,330,300,110,"#2a9aa8",.12,3),l(u+6,_n,"#e8fbf6",70,.45),l(u+10,_n,"#2f7f96",30,.25);const f=[[120,390,1.5],[270,320,1.15],[385,268,.9],[470,230,.7],[535,204,.55],[585,186,.42]];for(const[x,p,m]of f){for(let v=1;v<=4;v++)t.strokeStyle=$n("#ffffff",1-v*.15),t.lineWidth=(5-v*.7)*m+.8,t.beginPath(),t.ellipse(x,p,v*20*m,v*7*m,0,0,Math.PI*2),t.stroke(),t.strokeStyle=$n("#145a70",.45),t.lineWidth=2*m,t.beginPath(),t.ellipse(x,p+2*m,v*20*m+2,v*7*m+1,0,.1,Math.PI-.1),t.stroke();for(let v=0;v<6;v++)t.fillStyle=$n("#ffffff",.8),t.beginPath(),t.arc(x+(e()-.5)*30*m,p-e()*22*m,(1.5+e()*2)*m,0,7),t.fill()}t.setLineDash([6,8]);for(let x=0;x<f.length-1;x++){const[p,m,v]=f[x],[M,y]=f[x+1];r(p,m-4,(p+M)/2,Math.min(m,y)-80*v,M,y-4,"#fff6d8",3.2*v+.8,.95)}t.setLineDash([]);const[d,g]=[195,285];t.fillStyle="rgba(20,70,90,.35)",t.beginPath(),t.ellipse(d,352,26,7,0,0,7),t.fill(),t.fillStyle="#4f4c55",t.beginPath(),t.ellipse(d,g,30,12,-.18,0,7),t.fill(),r(d-18,g-3,d,g-11,d+18,g-8,"#b8b4c0",3,.8);for(let x=0;x<3;x++)r(d-70,g+30+x*10,d-50,g+14+x*10,d-36,g+6+x*10,"#ffffff",2.5,.7);o([[0,_n],[0,430],[90,440],[200,470],[260,_n]],"#e6cc98",.8,2,3);for(const[x,p]of[[40,456],[70,462],[55,448]])t.fillStyle=$n("#6b6870",.9),t.beginPath(),t.ellipse(x,p,14,6,.1,0,7),t.fill(),r(x-8,p-3,x,p-5,x+8,p-3,"#c8c4c8",1.5,.7);return a([[0,u],[un,u]],.12,1.2),h(300,70,.9,"#3a5060"),s.finish()}function z2(){const s=jh(37),{g:t,r:e,blob:n,wash:i,poly:o,stroke:r,ink:a,ripples:l,cloud:c,gull:h}=s,u=230;i(0,u,"#4f9fd4","#e6f0ec",.95),c(380,70,1.2),c(560,130,.7),n(520,60,30,30,"#ffe7a0",.35,4,.05),i(u,420,"#2a78a8","#5cc0c8",1),l(u+6,370,"#f4fbf8",50,.45);const f=480,d=u+18;t.save(),t.translate(f,d),t.scale(1.5,1.5),t.translate(-f,-d),o([[f-26,d],[f+26,d],[f+18,d+10],[f-18,d+10]],"#8a4a3a",.9,2,.8),o([[f-2,d-4],[f-2,d-62],[f-26,d-6]],"#fffaf0",.95,2,.8),o([[f+3,d-4],[f+3,d-50],[f+24,d-6]],"#f2e6d0",.95,2,.8),a([[f,d],[f,d-64]],.6,1.8),r(f-20,d+16,f,d+18,f+20,d+16,"#ffffff",2,.6),t.restore(),t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,un,400),t.lineTo(un,_n),t.lineTo(0,_n),t.closePath();const g=t.createLinearGradient(0,300,0,_n);g.addColorStop(0,"#f0d49a"),g.addColorStop(1,"#cf9f62"),t.fillStyle=g,t.fill(),t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=6,t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,un,400),t.stroke();for(let p=0;p<40;p++){const m=e()*un,v=410+e()*70;r(m,v,m+8,v-1,m+16,v,"#b8925a",1.5,.3)}const x=(p,m,v,M,y)=>{const S=p+M,T=m-v;for(let E=0;E<24;E++){const _=E/24,b=(E+1)/24,w=q=>[p+M*q*q,m-v*q],[A,C]=w(_),[z,P]=w(b);t.strokeStyle=E%2?"#9a7048":"#86603c",t.lineWidth=(20-10*_)*y,t.beginPath(),t.moveTo(A,C),t.lineTo(z,P),t.stroke()}for(let E=0;E<8;E++){const _=-Math.PI+E/7*Math.PI,b=(95+e()*25)*y,w=S+Math.cos(_)*b,A=T+Math.sin(_)*b*.5+45*y,C=S+Math.cos(_)*b*.55,z=T-50*y+Math.sin(_)*20*y,P=E%2?"#3f8a4e":"#5aa05a";t.beginPath(),t.moveTo(S,T),t.quadraticCurveTo(C,z-16*y,w,A),t.quadraticCurveTo(C,z+14*y,S,T+4),t.fillStyle=$n(P,.85),t.fill(),r(S,T,C,z,w,A,"#2f6a3e",2*y,.6)}for(const[E,_]of[[-6,8],[6,9],[0,14]])t.fillStyle="#6a4a2a",t.beginPath(),t.arc(S+E*y,T+_*y,6*y,0,7),t.fill()};n(150,410,110,16,"#a8845a",.2,3),x(110,410,290,70,1.15),x(230,400,190,50,.8),t.fillStyle="#e07a5a",t.beginPath();for(let p=0;p<10;p++){const m=p/10*Math.PI*2,v=p%2?5:12;t.lineTo(420+Math.cos(m)*v,445+Math.sin(m)*v*.7)}return t.fill(),h(330,150,.9,"#3a5060"),h(360,135,.7,"#3a5060"),s.finish()}const pl={sunsetLighthouse:D2,skippingStones:U2,palmBeach:z2};function kr(s,t,e,n=[1,1]){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const o=new Ii(i);return o.colorSpace=Be,o.wrapS=o.wrapT=ns,o.repeat.set(...n),o.anisotropy=4,o}let Bf=7;const on=()=>(Bf=Bf*16807%2147483647)/2147483647;function Hf(s,t){return kr(512,512,(e,n,i)=>{for(let r=0;r<8;r++){const a=.88+on()*.2,l=new Et(s).multiplyScalar(a);e.fillStyle="#"+l.getHexString(),e.fillRect(0,r*i/8,n,i/8);for(let c=0;c<40;c++){e.strokeStyle=`rgba(60,30,10,${.05+on()*.08})`,e.lineWidth=1+on()*2;const h=r*i/8+on()*i/8;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+4,n*.6,h-4,n,h),e.stroke()}e.fillStyle="rgba(50,25,10,.45)",e.fillRect(0,r*i/8,n,2),e.fillRect(on()*n,r*i/8,2,i/8)}},t)}const je=(s,t={})=>new Pe({color:s,roughness:.85,metalness:0,...t});function me(s,t,e,n,i,o,r,a,l=0){const c=l>0?new Yh(t,e,n,3,Math.min(l,t/2,e/2,n/2)):new Bn(t,e,n),h=new Ot(c,i);return h.position.set(o,r,a),h.castShadow=h.receiveShadow=!0,s.add(h),h}function F2(s,t,e){const n=new Ye(1,40,24),i=n.attributes.position;for(let o=0;o<i.count;o++){let r=i.getX(o),a=i.getY(o),l=i.getZ(o);const c=Math.sign(r)*Math.pow(Math.abs(r),.45),h=Math.sign(l)*Math.pow(Math.abs(l),.45);i.setXYZ(o,c*s/2,a*t/2*(1-.25*Math.abs(r)*Math.abs(l)),h*e/2)}return n.computeVertexNormals(),n}function or(s,t,e){return kr(512,512,(n,i,o)=>{t&&(n.translate(i,0),n.rotate(Math.PI/2));const r=6,a=o/r;for(let l=0;l<r;l++){const c=new Et(s).multiplyScalar(.82+on()*.3),h=n.createLinearGradient(0,l*a,0,(l+1)*a);h.addColorStop(0,"#"+c.clone().multiplyScalar(1.12).getHexString()),h.addColorStop(.5,"#"+c.getHexString()),h.addColorStop(1,"#"+c.clone().multiplyScalar(.72).getHexString()),n.fillStyle=h,n.fillRect(0,l*a,i,a);for(let u=0;u<70;u++){n.strokeStyle=on()<.7?`rgba(40,20,8,${.08+on()*.14})`:`rgba(255,220,170,${.04+on()*.06})`,n.lineWidth=1+on()*2.5;const f=l*a+on()*a;n.beginPath(),n.moveTo(0,f),n.bezierCurveTo(i*.3,f+6,i*.6,f-6,i,f+2),n.stroke()}if(on()<.7){const u=on()*i,f=l*a+a*(.3+on()*.4);for(let d=4;d>0;d--)n.strokeStyle="rgba(40,20,8,.25)",n.lineWidth=1.5,n.beginPath(),n.ellipse(u,f,d*5,d*2.2,0,0,7),n.stroke()}n.fillStyle="rgba(25,12,4,.7)",n.fillRect(0,l*a,i,4),n.fillStyle="rgba(255,220,170,.12)",n.fillRect(0,l*a+4,i,2)}},e)}function O2(s){return kr(512,256,(t,e,n)=>{t.fillStyle="#4a443c",t.fillRect(0,0,e,n);const i=3,o=n/i;for(let r=0;r<i;r++){let a=-on()*40;for(;a<e;){const l=60+on()*50,c=120+on()*40,h=a+l/2,u=r*o+o/2,f=t.createRadialGradient(h-l*.15,u-o*.2,2,h,u,l*.6);f.addColorStop(0,`rgb(${c+30},${c+22},${c+8})`),f.addColorStop(1,`rgb(${c-35},${c-40},${c-46})`),t.fillStyle=f,t.beginPath(),t.roundRect(a+3,r*o+3,l-6,o-6,16+on()*10),t.fill();for(let d=0;d<12;d++)t.fillStyle="rgba(40,35,30,.15)",t.fillRect(a+8+on()*(l-16),r*o+8+on()*(o-16),3,3);a+=l}}},s)}function ml(s,t,e,n,i){const o=[s,t],r=[e,n];for(const h of i){for(const u of[h.u0,h.u1])u>s&&u<t&&o.push(u);for(const u of[h.v0,h.v1])u>e&&u<n&&r.push(u)}const a=[...new Set(o)].sort((h,u)=>h-u),l=[...new Set(r)].sort((h,u)=>h-u),c=[];for(let h=0;h<l.length-1;h++){let u=null;for(let f=0;f<=a.length-1;f++){const d=(a[f]+a[f+1])/2,g=(l[h]+l[h+1])/2,x=f<a.length-1&&!i.some(p=>d>p.u0&&d<p.u1&&g>p.v0&&g<p.v1);x&&u===null&&(u=a[f]),!x&&u!==null&&(c.push([u,a[f],l[h],l[h+1]]),u=null)}}return c}function gl(s,t,e,n,i,o,r,a,l=2.4,c=1.6){const h=new Bn(e-t,i-n,o);h.translate((t+e)/2,(n+i)/2,r);const u=h.attributes.position,f=h.attributes.uv;for(let g=0;g<u.count;g++)f.setXY(g,u.getX(g)/l,u.getY(g)/c);const d=new Ot(h,a);return d.castShadow=d.receiveShadow=!0,s.add(d),d}function k2(s,t){const{width:e,depth:n,height:i}=qe.cabin,o=JM,r=N=>o-(o-i)*Math.abs(N)/(e/2),a=new ue;a.name="cabinInterior",a.position.set(Kn.x,Kn.y,Kn.z),t.holder.add(a);const l=t.yaw,c=je(16777215,{map:Hf(10120260,[1.5,1.5])}),h=je(6175522),u=je(16777215,{map:or(5913122,!1,[1,1])}),f=je(16777215,{map:Hf(10119746,[1,1])}),d=je(16051938,{roughness:.95}),g=je(16777215,{map:or(9068090,!1,[1,1]),roughness:.9}),x=je(16777215,{map:O2([1,1]),roughness:1});me(a,e+.06,.1,n+.06,c,0,-.05,0);const p=new ue;a.add(p);const m=.5,v=v0,M=(N,H,j,st,et,lt=[])=>{const pt=new ue;pt.position.set(H,0,j),pt.rotation.y=st,p.add(pt),pt.updateMatrix();const Pt=pt.matrix.clone().invert(),ee=et.map(Jt=>{const kt=new L(Jt.ix,Jt.iy,Jt.iz).applyMatrix4(Pt);return{u0:kt.x-Jt.w/2,u1:kt.x+Jt.w/2,v0:kt.y-Jt.h/2,v1:kt.y+Jt.h/2}});for(const[Jt,kt,be,pe]of ml(-N/2,N/2,m,i,ee))gl(pt,Jt,kt,be,pe,.03,-.015,g);const Zt=ee.slice(ee.length-lt.length);for(const[Jt,kt,be,pe]of ml(-N/2,N/2,0,m,Zt))gl(pt,Jt,kt,be,pe,.06,0,x,1.1,m),me(pt,kt-Jt,.05,.07,h,(Jt+kt)/2,m+.025,.01);return me(pt,N,.12,.1,u,0,i-.06,.02),pt};M(e+.06,0,-n/2,0,[]);const y={x0:er.x0-Kn.x,x1:er.x1-Kn.x,y0:er.y0-Kn.y,y1:er.y1-Kn.y,z:er.z-Kn.z},S={ix:(y.x0+y.x1)/2,iy:y.y1/2,iz:n/2,w:y.x1-y.x0,h:y.y1};M(e+.06,0,n/2,Math.PI,[v.front,S],[S]),M(n,-e/2,0,Math.PI/2,[v.left]),M(n,e/2,0,-Math.PI/2,[v.right]);for(const N of[-1,1])for(const H of[-1,1])me(a,.12,i,.12,u,N*(e/2-.05),i/2,H*(n/2-.05));const T=je(16777215,{map:or(9068090,!0,[1,1]),roughness:.9});for(const N of[-1,1]){const H=new Bs;if(H.moveTo(-e/2-.03,i),H.lineTo(e/2+.03,i),H.lineTo(0,o+.03),H.closePath(),N>0){const pt=v.attic,Pt=new nc;Pt.moveTo(pt.ix-pt.w/2,pt.iy-pt.h/2),Pt.lineTo(pt.ix-pt.w/2,pt.iy+pt.h/2),Pt.lineTo(pt.ix+pt.w/2,pt.iy+pt.h/2),Pt.lineTo(pt.ix+pt.w/2,pt.iy-pt.h/2),Pt.closePath(),H.holes.push(Pt)}const j=new uc(H,{depth:.03,bevelEnabled:!1}),st=j.attributes.position,et=j.attributes.uv;for(let pt=0;pt<st.count;pt++)et.setXY(pt,st.getX(pt)/2.4,st.getY(pt)/1.6);const lt=new Ot(j,T);lt.position.z=N<0?-n/2-.03:n/2,lt.receiveShadow=!0,lt.castShadow=!0,p.add(lt)}const E=Math.atan2(o-i,e/2),_=Math.hypot(e/2,o-i),b=je(16777215,{map:or(8016434,!1,[n/2,1.6]),roughness:.95});for(const N of[-1,1]){const H=me(a,_+.06,.04,n+.06,b,N*e/4,(i+o)/2+.02,0);H.rotation.z=-N*E;for(let st=0;st<=5;st++){const et=-n/2+.15+st*(n-.3)/5,lt=me(a,_,.11,.08,u,N*(e/4-Math.sin(E)*.06),(i+o)/2-Math.cos(E)*.06,et);lt.rotation.z=-N*E}const j=me(a,.08,.1,n,u,N*e/4,(i+o)/2-.13,0);j.rotation.z=-N*E}me(a,.14,.16,n,u,0,o-.1,0);for(const N of[-.8,.5]){const H=i+.55,j=e*(o-H)/(o-i);me(a,j,.1,.1,u,0,H,N),me(a,.08,o-H-.08,.08,u,0,(o+H)/2,N)}const w=Xr(),A=new Gn({color:14676735,transparent:!0,opacity:.14,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.05,specularIntensity:1,reflectivity:.6,side:we,depthWrite:!1,envMapIntensity:1.2}),C=je(7227948),z={},P=N=>{const H=new ue,j=N.wall==="front"?Math.PI:N.wall==="left"?Math.PI/2:-Math.PI/2,st=N.wall==="front"?N.ix:N.wall==="left"?-e/2:e/2,et=N.wall==="front"?n/2:N.iz;H.position.set(st,N.iy,et),H.rotation.y=j,a.add(H);const lt=N.wall==="front"?N.iz-n/2:N.wall==="left"?-e/2-N.ix:N.ix-e/2,{w:pt,h:Pt}=N,ee=.025,Zt=lt+.02,Jt=-lt/2;me(H,pt+ee*2,ee,Zt,C,0,Pt/2+ee/2,Jt),me(H,pt+ee*2,ee,Zt,C,0,-Pt/2-ee/2,Jt);for(const pe of[-1,1])me(H,ee,Pt,Zt,C,pe*(pt/2+ee/2),0,Jt);me(H,pt+.12,.06,.05,h,0,Pt/2+.03,.025),me(H,pt+.18,.05,.12,h,0,-Pt/2-.025,.05);for(const pe of[-1,1])me(H,.06,Pt,.05,h,pe*(pt/2+.03),0,.025);const kt=-lt+.015;me(H,.035,Pt,.035,h,0,0,kt),me(H,pt,.035,.035,h,0,0,kt);const be=new Ot(new an(pt,Pt),A);return be.position.z=kt,be.renderOrder=3,H.add(be),z[N.name]=H,H};for(const N of Object.values(v))N.name!=="door"&&P(N);const q=y0-Kn.x,I=y.x1-y.x0,k=y.y1,B=new ue;B.position.set(q,0,n/2),B.rotation.y=Math.PI,a.add(B);const X=y.z-n/2+.03;for(const N of[-1,1])me(B,.08,k+.08,.1,h,N*(I/2+.04),(k+.08)/2,.04),me(B,.08,k+.04,X,C,N*(I/2+.035),(k+.04)/2,-X/2+.01);me(B,I+.16,.08,.1,h,0,k+.04,.04),me(B,I+.1,.06,X,C,0,k+.025,-X/2+.01),me(B,I,.04,X+.04,h,0,-.02,-X/2);const Q=new ue;Q.position.set(y.x1,0,y.z-.03),a.add(Q);const rt=new ue;rt.position.set(-y.x1,0,-(y.z-.03)),Q.add(rt);const xt=new ue;xt.position.set(q,0,y.z-.06),xt.rotation.y=Math.PI,rt.add(xt);const at=v.door,St=-(at.ix-q),Nt=[{u0:St-at.w/2,u1:St+at.w/2,v0:at.iy-at.h/2,v1:at.iy+at.h/2}],nt=je(16777215,{map:or(8015404,!0,[1,1])});for(const[N,H,j,st]of ml(-I/2-.01,I/2+.01,y.y0,k+.01,Nt))gl(xt,N,H,j,st,.05,-.025,nt,1.2,1.6);me(B,I,y.y0+.01,X,h,0,y.y0/2-.005,-X/2+.01);for(const N of[.35,.85])me(xt,I-.12,.06,.03,h,0,N,.015);me(xt,.04,.12,.05,je(3814448,{metalness:.4,roughness:.5}),.26,.8,.03);const Z=new ue;Z.position.set(at.ix,at.iy,y.z-.03),rt.add(Z),me(Z,.03,at.h,.05,h,0,0,0),me(Z,at.w,.03,.05,h,0,0,0);const ct=new Ot(new an(at.w,at.h),A);ct.renderOrder=3,Z.add(ct),z.door=Z;const Mt=t.inner.getObjectByName("cabin_door");Mt&&(a.updateMatrixWorld(!0),rt.attach(Mt));let vt=0;const Bt=N=>{vt=N,Q.rotation.y=-N*1.65};me(a,.8,.015,.4,je(9071176,{roughness:1}),q,.008,n/2-.3).castShadow=!1;const Ht=new Ot(new an(1,.9).rotateX(-Math.PI/2),new Ze({map:w,color:16763008,transparent:!0,opacity:.25,blending:en,depthWrite:!1}));Ht.position.set(v.front.ix-.1,.02,n/2-.9),Ht.renderOrder=4,a.add(Ht);const Y=kr(512,360,(N,H,j)=>{N.fillStyle="#b9604a",N.fillRect(0,0,H,j),["#e9d3a8","#4f7f8a","#e9d3a8","#d9a24a"].forEach((et,lt)=>{N.strokeStyle=et,N.lineWidth=lt%2?12:8,N.strokeRect(16+lt*16,16+lt*16,H-32-lt*32,j-32-lt*32)});for(let et=0;et<5;et++){const lt=120+et*68,pt=j/2;N.fillStyle=et%2?"#4f7f8a":"#e9d3a8",N.beginPath(),N.moveTo(lt,pt-46),N.lineTo(lt+30,pt),N.lineTo(lt,pt+46),N.lineTo(lt-30,pt),N.fill(),N.fillStyle="#d9a24a",N.beginPath(),N.arc(lt,pt,9,0,7),N.fill()}for(let et=0;et<j;et+=3)N.fillStyle=`rgba(40,20,10,${.06+on()*.08})`,N.fillRect(0,et,H,1.5);for(let et=0;et<H;et+=4)N.fillStyle="rgba(255,240,220,.06)",N.fillRect(et,0,2,j)}),bt=-.15,_t=.75;me(a,1.2,.012,.84,je(16777215,{map:Y,roughness:1}),bt,.006,_t);const yt=je(15720640,{roughness:1});for(const N of[-1,1])for(let H=0;H<15;H++)me(a,.05,.006,.015,yt,bt+N*.625,.003,_t-.39+H*.055).castShadow=!1;const W=qe.bed,O=new ue;O.position.set(e/2-W.width/2-.08,0,-n/2+W.length/2+.08),a.add(O);const G=W.mattressTop;for(const N of[-1,1])for(const H of[-1,1]){const j=H<0?1:.55;me(O,.07,j,.07,h,N*(W.width/2-.035),j/2,H*(W.length/2-.035),.01)}me(O,W.width-.04,.1,W.length-.04,f,0,.22,0),me(O,W.width-.1,.55,.04,f,0,.68,-W.length/2+.035,.01),me(O,W.width-.1,.2,.04,f,0,.42,W.length/2-.035,.01);const K=me(O,W.width-.08,G-.27,W.length-.12,d,0,(G+.27)/2,0,.05),ht=new Ot(F2(.68,.13,.4),je(16775920,{roughness:1}));ht.position.set(0,G+.06,-W.length/2+.3),ht.castShadow=ht.receiveShadow=!0,O.add(ht);const ut=kr(256,256,(N,H,j)=>{const et=H/8;for(let lt=0;lt<8;lt++)for(let pt=0;pt<8;pt++)N.fillStyle=(lt+pt)%2?"#efe4cc":"#c9705c",N.fillRect(lt*et,pt*et,et,et),(lt+pt)%2===0&&(N.fillStyle="rgba(255,240,220,.25)",N.fillRect(lt*et+et*.4,pt*et,et*.2,et),N.fillRect(lt*et,pt*et+et*.4,et,et*.2))},[1.5,2.2]),U=je(16777215,{map:ut,roughness:1,side:we}),R=48,it=64,ft=new an(1,1,R,it);ft.rotateX(-Math.PI/2);const At=new Ot(ft,U);At.castShadow=At.receiveShadow=!0,At.frustumCulled=!1,O.add(At);const wt=Float32Array.from(ft.attributes.position.array),Kt=ut.clone();Kt.repeat.set(1.2,.6),Kt.needsUpdate=!0;const Ut=me(O,W.width-.12,.1,.42,je(16777215,{map:Kt,roughness:1}),0,G+.05,W.length/2-.32,.04),$t=Float32Array.from(ft.attributes.uv.array);function he(N,H,j){const st=ft.attributes.position,et=ft.attributes.uv,lt=W.width/2-.02;for(let pt=0;pt<st.count;pt++){const Pt=wt[pt*3],ee=wt[pt*3+2],Zt=Pt*2*lt,Jt=H+(ee+.5)*(j-H),kt=.012*Math.sin(Zt*9+Jt*5)*.5+.006*Math.sin(Jt*17+Zt*3);let be=Math.max(G+.04,N(Zt,Jt))+kt+.012;const pe=Math.max(0,(Math.abs(Pt)-.43)/.07);be-=pe*pe*.14;const Ue=Math.max(0,(ee-.46)/.04);be-=Ue*.06,st.setXYZ(pt,Zt,be,Jt),et.setXY(pt,$t[pt*2]+Math.sign(Pt)*pe*pe*.14/(2*lt),$t[pt*2+1]-Ue*.06/(j-H))}et.needsUpdate=!0,st.needsUpdate=!0,ft.computeVertexNormals(),At.visible=!0,Ut.visible=!1}function Lt(){At.visible=!1,Ut.visible=!0}Lt();const qt=-1,fe=new ue;fe.position.set(O.position.x+qt*(W.width/2+.32),0,-n/2+.32),a.add(fe),me(fe,.5,.5,.46,f,0,.25,0,.015),me(fe,.54,.04,.5,h,0,.52,0,.01),me(fe,.4,.14,.02,h,0,.36,.235);const oe=new L(fe.position.x,.54,fe.position.z),Yt=new L(O.position.x+qt*(W.width/2+.3),0,O.position.z+.55),ce=qe.desk,$=new ue;$.position.set(-e/2+ce.depth/2+.06,0,v.left.iz-.25),$.rotation.y=Math.PI/2,a.add($),me($,ce.width,.04,ce.depth,f,0,ce.height-.02,0,.01);for(const N of[-1,1])for(const H of[-1,1])me($,.045,ce.height-.04,.045,h,N*(ce.width/2-.045),(ce.height-.04)/2,H*(ce.depth/2-.045));me($,.26,.035,.19,je(5208714),.28,ce.height+.018,-.06,.005),me($,.21,.028,.16,je(12082248),.27,ce.height+.05,-.06,.005);const zt=-.33,Vt=new Ot(new He(.06,.08,.03,16),h);Vt.position.set(zt,ce.height+.015,-.1),$.add(Vt);const Qt=new Ot(new He(.012,.012,.24,8),h);Qt.position.set(zt,ce.height+.14,-.1),$.add(Qt);const Dt=je(16178346,{emissive:16758880,emissiveIntensity:1.4,side:we}),Ct=new Ot(new He(.07,.11,.14,20,1,!0),Dt);Ct.position.set(zt,ce.height+.3,-.1),$.add(Ct);const Wt=qe.chair,te=new ue;te.position.set($.position.x+ce.depth/2+.3,0,$.position.z),te.rotation.y=-Math.PI/2,a.add(te),me(te,Wt.width,.035,Wt.depth,f,0,Wt.seat-.0175,0,.01);for(const N of[-1,1])for(const H of[-1,1]){const j=H<0?Wt.back:Wt.seat-.035;me(te,.035,j,.035,h,N*(Wt.width/2-.025),j/2,H*(Wt.depth/2-.025))}me(te,Wt.width-.04,.1,.03,f,0,Wt.back-.07,-Wt.depth/2+.025,.01),me(te,Wt.width-.04,.07,.03,f,0,Wt.seat+.12,-Wt.depth/2+.025,.01);const Me=new ue;Me.position.set(-e/2+.62,0,-n/2+.2),a.add(Me),me(Me,.7,1,.03,f,0,.5,-.135);for(const N of[-1,1])me(Me,.04,1,.3,f,N*.33,.5,0);for(let N=0;N<4;N++)me(Me,.7,.04,.3,f,0,.04+N*.31,0);for(let N=0;N<3;N++)for(let H=0;H<5;H++){const j=.18+on()*.07;me(Me,.07,j,.2,je([9194044,5074810,13214282,6257226][(H+N)%4]),-.22+H*.1,.06+N*.31+j/2,0)}const Se=new ue;Se.position.set(v.front.ix+.05,0,n/2-.27),a.add(Se),me(Se,.8,.42,.4,f,0,.21,0,.015),me(Se,.84,.04,.44,h,0,.44,0,.01);const vn=new Ot(new He(.1,.08,.16,16),je(12085832));vn.position.set(Se.position.x+.22,.54,Se.position.z),a.add(vn);const bn=je(6130250);for(let N=0;N<7;N++){const H=new Ot(new Ye(.08,10,8),bn),j=N*.9;H.scale.set(.5,1.6,.3),H.position.set(vn.position.x+Math.cos(j)*.05,.72+N%3*.04,vn.position.z+Math.sin(j)*.05),H.rotation.set(Math.sin(j)*.5,j,Math.cos(j)*.5),a.add(H)}const qn=new pi(new Pi({map:w,color:16756816,transparent:!0,opacity:.55,blending:en,depthWrite:!1}));qn.position.set(zt,ce.height+.28,-.1),qn.scale.setScalar(.6),$.add(qn);const ln=new ue;ln.position.set(fe.position.x,1.2,-n/2),a.add(ln),me(ln,.1,.16,.03,h,0,0,.015,.01),me(ln,.025,.025,.16,h,0,0,.09);const gi=new Ot(new He(.07,.11,.14,20,1,!0),Dt);gi.position.set(0,.06,.18),ln.add(gi);const xi=new pi(qn.material);xi.position.set(0,.05,.22),xi.scale.setScalar(.7),ln.add(xi);const Vn=new ue;Vn.position.set(0,i+.55,.5),a.add(Vn),me(Vn,.015,.4,.015,h,0,-.22,0);const ni=new Ot(new He(.08,.18,.16,20,1,!0),Dt);ni.position.y=-.48,Vn.add(ni);const J=new pi(qn.material);J.position.y=-.52,J.scale.setScalar(.8),Vn.add(J);const tt=(N,H,j,st,et,lt,pt)=>{const Pt=pt(),ee=new ue;ee.position.set(N,H,j),ee.rotation.y=st,a.add(ee),me(ee,et+.08,lt+.08,.04,h,0,0,.02,.01),me(ee,et,lt,.01,je(16183264),0,0,.042);const Zt=new Ot(new an(et-.1,lt-.1),je(16777215,{map:Pt,emissive:16777215,emissiveMap:Pt,emissiveIntensity:.18,roughness:.9}));Zt.position.z=.049,ee.add(Zt)};tt(O.position.x,1.55,-n/2,0,.8,.62,pl.sunsetLighthouse),tt(Me.position.x,1.55,-n/2,0,.76,.58,pl.palmBeach),tt(e/2,1.45,-n/2+.62,-Math.PI/2,.7,.54,pl.skippingStones);const dt=new Ns(16765600,7,4.2,1.2);dt.position.set(0,i-.15,.3),a.add(dt);const Tt=new Ns(16763024,3,3.2,1.3);Tt.position.set(.3,1.5,-1),a.add(Tt);const It=new Ns(16758880,2.2,2.4,1.5);It.position.set($.position.x+.1,ce.height+.35,$.position.z-zt),a.add(It),a.updateMatrixWorld(!0);const Gt=a.matrixWorld.clone(),ae=Gt.clone().invert(),ve=a.getWorldPosition(new L),le=N=>N.clone().applyMatrix4(Gt),Je=new L,F=N=>Je.copy(N).applyMatrix4(ae),ot=[{x:O.position.x,z:O.position.z,hx:W.width/2,hz:W.length/2},{x:fe.position.x,z:fe.position.z,hx:.27,hz:.25},{x:$.position.x,z:$.position.z,hx:ce.depth/2,hz:ce.width/2},{x:te.position.x,z:te.position.z,hx:Wt.depth/2,hz:Wt.width/2},{x:Me.position.x,z:Me.position.z,hx:.35,hz:.16},{x:Se.position.x,z:Se.position.z,hx:.42,hz:.22}],mt=new L;function gt(N,H,j,st){const et=F(mt.set(j,ve.y,st)),lt=qe.child.radius;return Math.abs(et.x)>e/2-lt-.05||Math.abs(et.z)>n/2-lt-.06?!1:!ot.some(pt=>Math.abs(et.x-pt.x)<pt.hx+lt&&Math.abs(et.z-pt.z)<pt.hz+lt)}function D(N){const H=F(N);H.x=Ft.clamp(H.x,-e/2+.16,e/2-.16),H.z=Ft.clamp(H.z,-n/2+.16,n/2-.16);const j=Math.min(i+.3,r(H.x)-.3);return H.y=Ft.clamp(H.y,.25,Math.max(i-.25,j)),N.copy(H).applyMatrix4(Gt)}function V(N){const H=N==="dusk";dt.intensity=H?11:7,Tt.intensity=H?4:3,Ht.visible=!H}return{room:a,bed:O,mattress:K,pillow:ht,quilt:At,chair:te,desk:$,nightstand:fe,bedSide:qt,chairSide:.5,yaw:l,windows:z,glassM:A,toWorld:le,toLocal:N=>N.clone().applyMatrix4(ae),setTime:V,drapeQuilt:he,foldQuilt:Lt,canWalk:gt,clampCamera:D,jumpV:3.6,setDoor:Bt,get doorOpen(){return vt},getTerrainHeight:()=>ve.y,hatAnchor:le(oe),sandalAnchor:le(Yt),entry:le(new L(q+.15,0,n/2-.8)),exit:le(new L(q,0,n/2-.3))}}const Na=["Root","Pelvis","Spine","Chest","Neck","Head","UpperArmL","ForearmL","HandL","UpperArmR","ForearmR","HandR","ThighL","ShinL","FootL","ThighR","ShinR","FootR"],xl=new Ne,B2=new Ne,H2=new L(0,1,0),G2=new dn,V2=new L,ja={slope:.3136,offset:.791,cut:-.008};function W2(s,t,e){return t>ja.slope*e+ja.offset+ja.cut||t>.72&&Math.hypot(s,e)>.165}class Gf{constructor(t){this.model=t.scene,this.model.scale.setScalar(qe.child.modelScale),this.bones={},this.meshes=[],this.model.traverse(n=>{if(n.isBone&&(this.bones[n.name]=n),n.isSkinnedMesh&&n.name==="HairCrown"){this.crown=n,n.visible=!1,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;return}n.isSkinnedMesh&&(this.meshes.push(n),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1)});for(const n of Na)if(!this.bones[n])throw new Error("缺少骨骼 "+n);this.body=this.meshes.reduce((n,i)=>n.geometry.attributes.position.count>i.geometry.attributes.position.count?n:i),this.model.updateMatrixWorld(!0);const e=this.model.getWorldQuaternion(new Ne).invert();this.rest={};for(const n of Na){const i=this.bones[n],o=i.getWorldQuaternion(new Ne).premultiply(e);this.rest[n]={q:i.quaternion.clone(),p:i.position.clone(),s:i.scale.clone(),w:o,wi:o.clone().invert()}}this.restPos={};for(const n of Na)this.restPos[n]=this.bones[n].getWorldPosition(new L);this.clips=Object.fromEntries(t.animations.map(n=>[n.name,n])),this.splitHat(),this.buildSamples()}splitHat(){const t=this.body.geometry,e=t.attributes.position,n=t.index.array,i=[],o=[],r=new Set(this.crown?.userData.hide||[]);for(let a=0;a<n.length;a+=3){let l=0,c=0,h=0;for(let u=0;u<3;u++){const f=n[a+u];l+=e.getX(f),c+=e.getY(f),h+=e.getZ(f)}W2(l/3,c/3,h/3)?i.push(n[a],n[a+1],n[a+2]):r.has(a/3)||o.push(n[a],n[a+1],n[a+2])}this.fullIndex=t.index,this.hatlessIndex=new Fe(new n.constructor(o),1),this.hatTris=i,this.bodyVerts=new Set(o)}setHat(t){this.body.geometry.setIndex(t?this.fullIndex:this.hatlessIndex),this.crown&&(this.crown.visible=!t)}buildSamples(){this.samples=[];for(const t of this.meshes){const e=t.geometry,n=e.attributes.skinIndex,i=e.attributes.skinWeight,o=Math.max(1,Math.floor(e.attributes.position.count/2500));for(let r=0;r<e.attributes.position.count;r+=o){let a=0,l=-1;for(let h=0;h<4;h++){const u=i.getComponent(r,h);u>l&&(l=u,a=n.getComponent(r,h))}const c=t===this.body&&!this.bodyVerts.has(r);this.samples.push({m:t,i:r,bone:t.skeleton.bones[a].name,hat:c})}}}points(t=null,e=!0){this.model.updateMatrixWorld(!0);for(const i of this.meshes)i.skeleton.update();const n=[];for(const i of this.samples){if(i.hat&&!e||t&&!t(i.bone))continue;const o=new L;i.m.getVertexPosition(i.i,o),i.m.localToWorld(o),o.bone=i.bone,n.push(o)}if(!e&&this.crown&&(!t||t("Head"))){const i=this.crown.geometry.attributes.position;this.crown.skeleton.update();for(let o=0;o<i.count;o+=23){const r=new L;this.crown.getVertexPosition(o,r),this.crown.localToWorld(r),r.bone="Head",n.push(r)}}return n}reset(){for(const t of Na){const e=this.bones[t],n=this.rest[t];e.quaternion.copy(n.q),e.position.copy(n.p),e.scale.copy(n.s)}}rot(t,e=0,n=0,i=0,o=0){if(!e&&!n&&!i&&!o)return;const r=this.rest[t];xl.setFromEuler(G2.set(e,n,i,"YXZ")),o&&xl.multiply(B2.setFromAxisAngle(H2,o));const a=r.wi.clone().multiply(xl).multiply(r.w);this.bones[t].quaternion.multiply(a)}pelvisOffset(t,e,n){const i=qe.child.modelScale;this.bones.Pelvis.position.copy(this.rest.Pelvis.p).add(V2.set(t/i,e/i,n/i))}applyPose(t){if(this.reset(),!!t)for(const[e,n]of Object.entries(t))e==="offset"?this.pelvisOffset(...n):this.rot(e,n[0],n[1],n[2],n[3]||0)}bonePos(t,e=new L){return this.bones[t].getWorldPosition(e)}}function Si(s,t,e){const n={};for(const i of new Set([...Object.keys(s),...Object.keys(t)])){const o=s[i]||[0,0,0],r=t[i]||[0,0,0];n[i]=[o[0]+(r[0]-o[0])*e,o[1]+(r[1]-o[1])*e,o[2]+(r[2]-o[2])*e],(o[3]||r[3])&&(n[i][3]=(o[3]||0)+((r[3]||0)-(o[3]||0))*e)}return n}function rn(s,t,e=0,n=0,i=0){return s[t+"L"]=[e,n,i],s[t+"R"]=[e,-n,-i],s}function T0(s){s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>",Ae.lights_physical_fragment.replace("float specularIntensityFactor = specularIntensity;","float specularIntensityFactor = specularIntensity * texelRoughness.r;").replace("material.sheenColor = sheenColor;","material.sheenColor = sheenColor * texelRoughness.b * mix(vec3(1.0), diffuseColor.rgb * 1.6, 0.55);"))}function Vf(s,{sheen:t=15905946,sheenRoughness:e=.88,normal:n=.45}={}){const i=new Gn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:1,metalness:0,specularIntensity:1,clearcoat:0,sheen:1,sheenRoughness:e,sheenColor:new Et(t),envMapIntensity:.28,side:s.side,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest});return i.normalScale.set(n,n),i.map&&(i.map.anisotropy=4),i.onBeforeCompile=T0,i.customProgramCacheKey=()=>"boy-matte-v7",i}function Wf(s){const t=s.clone();return t.onBeforeCompile=T0,t.customProgramCacheKey=()=>"boy-matte-v7",t}function X2(s){const t=new Gn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughness:.76,metalness:0,specularIntensity:.3,clearcoat:0,sheen:.1,sheenRoughness:.85,sheenColor:new Et(13146736),envMapIntensity:.28,side:s.side});return t.normalScale.set(.45,.45),t}const Mc=qe.child.modelScale,fs=.1204*Mc,Cs=.1131*Mc,Br=.305*Mc,Hr=.072*Mc,rr=Math.PI*2,Mn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),_e=(s,t,e)=>s+(t-s)*e,E0=s=>_e(.6,.36,s),Xf=s=>_e(.34,.64,s);function A0(s,t){const e=(fs+Cs)*.996,n=Math.min(Math.max(Math.hypot(s,t),.07),e),i=Math.atan2(s,t),o=Math.acos(Math.min(1,Math.max(-1,(fs*fs+n*n-Cs*Cs)/(2*fs*n)))),r=Math.acos(Math.min(1,Math.max(-1,(fs*fs+Cs*Cs-n*n)/(2*fs*Cs)))),a=-(i+o),l=Math.PI-r;return{thigh:a,knee:l}}function Kh(s,t,e,n,i,o=0){const{thigh:r,knee:a}=A0(e,n),l=s.Pelvis?s.Pelvis[0]:0,c=t==="L"?1:-1;s["Thigh"+t]=[r-l,0,o*c],s["Shin"+t]=[a,0,0],s["Foot"+t]=[-(r+a)+i,0,-o*c]}function q2(s,t,e,n){if(s<t){const d=s/t,g=e*(.5-d),x=(1-Mn(d/.18))*_e(-.14,-.08,n),p=Mn((d-_e(.62,.5,n))/_e(.38,.5,n));return{z:g,lift:p*_e(.008,.03,n),pitch:x+p*_e(.26,.6,n)}}const i=(s-t)/(1-t),o=e*(-.5+Mn(i)),r=Math.sin(Math.PI*Math.pow(i,.8))*.012+.006*(1-Mn(i/.3)),a=_e(.26,-.14,Mn((i-.1)/.85)),l=e*(-.5+Mn((i-.15)/.75))+.05*Math.sin(Math.PI*Mn((i-.35)/.65)),c=Math.sin(Math.PI*Math.min(1,i/.62)),h=Math.sin(Math.PI*Mn((i-.3)/.7)),u=.03*(1-Mn(i/.25))+Math.max(c*.105,h*.09),f=_e(.6,-.08,Mn((i-.35)/.6))+c*.25;return{z:_e(o,l,n),lift:_e(r,u,n),pitch:_e(a,f,n)}}function $h(s,t,e,n=0,i=null){const o={},r=n,a=E0(r),l=t*a,c=e,h={},u={};for(const[_,b]of[["L",0],["R",.5]]){const w=q2((s+b)%1,a,l,r);u[_]=w;const A=w.z*c,C=i?typeof i=="function"?i(_,A):i[_]:0;h[_]=Math.max(-.01,Math.min(.01,C))*.3}const f=Math.min(0,h.L,h.R),d=Math.cos((s-a*.5)*rr*2),g=(fs+Cs)*.99;let x=0;for(const[_,b]of[["L",0],["R",.5]]){if((s+b)%1>=a)continue;const w=u[_].z*c;x=Math.max(x,Br-Hr-Math.sqrt(Math.max(0,g*g-w*w)))}const p=-Math.min(.018,Math.max(.002,x)),m=-.022*d,v=f+_e(p,-.026+m,r)*c,M=Math.cos((s-a*.5)*rr)*_e(.01,.006,r)*c;o.offset=[M,v,0];const S=Math.cos(s*rr)*_e(.07,.2,r)*c,T=_e(.045,.3,r)*c,E=Math.cos((s-a*.5)*rr)*_e(.02,.03,r)*c;o.Pelvis=[T*.45,-S*_e(1,.55,r),E],o.Spine=[T*.35,S*_e(.9,.6,r),-E*.6],o.Chest=[T*.2+d*.012*r*c,S*_e(.9,.85,r),-E*.4],o.Neck=[-T*.25,-S*.45,0],o.Head=[-T*.3-d*.02*r*c,-S*.4,0];for(const[_,b,w]of[["L",0,1],["R",.5,-1]]){const A=(s+b)%1,C=u[_],z=C.z*c,P=C.lift*c,q=C.pitch*c,I=Br+v-Hr-P-h[_];if(Kh(o,_,z,I,q,.02*c),r>0&&A>=a){const rt=(A-a)/(1-a),xt=r*c*Mn(rt/.22)*(1-Mn((rt-.72)/.28)),at=_e(.5,-1.2,Mn((rt-.08)/.62)),St=.35+1.13*Math.sin(Math.PI*Math.min(1,rt*1.05+.08)),Nt=o.Pelvis[0],nt=o["Thigh"+_],Z=o["Shin"+_],ct=o["Foot"+_],Mt=_e(nt[0]+Nt,at,xt),vt=_e(Z[0],Math.min(1.48,St),xt);nt[0]=Mt-Nt,Z[0]=vt,ct[0]=-(Mt+vt)+q}const k=Math.cos(A*rr-_e(.35,.25,r)),B=_e(.31,.78,r)*c,X=_e(0,.05,r)*c;o["UpperArm"+_]=[k*B+X-T*_e(1,.2,r),0,_e(-.14,-.02,r)*w];const Q=_e(.22+.04*-k,1.4+.12*-k,r);o["Forearm"+_]=[-_e(.1,Q,c),0,-_e(0,.18,r)*w*c],o["Hand"+_]=[_e(.02,.05,r)*c,0,0]}return o}function Y2(s,t,e=0){const n={},i=1-Mn(s/.12),o=Mn(s/.16),r=Mn(-t/4),a=o*(1-r*.55);n.offset=[0,.01*i,0],n.Pelvis=[_e(-.06,.08,o),0,0],n.Spine=[_e(-.06,.06,o)+e*.05,0,0],n.Chest=[_e(-.05,.02,o),0,0],n.Neck=[-.05,0,0],n.Head=[_e(-.12,-.04,r),0,0];const l=n.Pelvis[0];n.ThighL=[_e(-.05,-1.15,a)-l,0,.08*o],n.ShinL=[_e(.08,1.45,a),0,0],n.FootL=[_e(.55,.3,a),0,0],n.ThighR=[_e(.1,-.15,a)-l,0,-.08*o],n.ShinR=[_e(.08,1.25,a),0,0],n.FootR=[_e(.6,.45,a),0,0];const c=o*(1-r*.3);return n.UpperArmL=[_e(-.7,-.45,o),0,_e(.2,.55,c)],n.UpperArmR=[_e(-.7,-.22,o),0,-_e(.2,.6,c)],n.ForearmL=[-.75,0,.35*c],n.ForearmR=[-.6,0,-.4*c],n.HandL=[0,0,.1],n.HandR=[0,0,-.1],n}function j2(s){const t={},e=.075*s;t.offset=[0,-e,0],t.Pelvis=[.12*s,0,0],t.Spine=[.14*s,0,0],t.Chest=[.06*s,0,0],t.Neck=[-.1*s,0,0],t.Head=[-.1*s,0,0];for(const[n,i]of[["L",1],["R",-1]])Kh(t,n,.01*s,Br-e-Hr,0,.05*s),t["UpperArm"+n]=[-.25*s,0,_e(-.12,.3,s)*i],t["Forearm"+n]=[-_e(.08,.45,s),0,0];return t}function K2(s){const t={},e=.11*s;t.offset=[0,-e,0],t.Pelvis=[.22*s,0,0],t.Spine=[.3*s,0,0],t.Chest=[.16*s,0,0],t.Neck=[-.12*s,0,0],t.Head=[-.08*s,0,0];for(const[n,i]of[["L",1],["R",-1]])Kh(t,n,.01*s,Br-e-Hr,0,.06*s);return t.UpperArmR=[-.85*s,0,.12-.2*s],t.ForearmR=[-.08-.15*s,0,0],t.UpperArmL=[-.3*s,0,-.12+.25*s],t.ForearmL=[-.08-.4*s,0,0],t}function $2(s,t=0){const e=ks(t),n=Math.sin(t*5)*.05*s;e.Spine=[.08*s,0,0],e.Head=[.06*s,0,.05*s];for(const[i,o]of[["L",1],["R",-1]])e["UpperArm"+i]=[-1.05*s+n*o,-.25*s*o,-.12*o],e["Forearm"+i]=[-.08-.3*s,0,0],e["Hand"+i]=[-.3*s,0,0];return e}function Z2(s,t=0){const e=ks(t);return e.UpperArmR=[-1.5*s,0,.12-.25*s],e.ForearmR=[-.08-.5*s,0,0],e.Head=[-.1*s,0,0],e}function J2(s,t,e){if(Math.abs(t)<.01&&Math.abs(e)<.01)return s;t=Math.max(-.02,Math.min(.02,t)),e=Math.max(-.02,Math.min(.02,e));const n=Math.min(0,t,e);s.offset=[0,n,0];for(const[i,o]of[["L",t],["R",e]]){const{thigh:r,knee:a}=A0(0,Br+n-Hr-o);s["Thigh"+i]=[r,0,0],s["Shin"+i]=[a,0,0],s["Foot"+i]=[-(r+a),0,0]}return s}function ks(s){const t=Math.sin(s*1.8);return{Spine:[t*.012,0,0],Chest:[t*.01,0,0],Head:[0,Math.sin(s*.37)*.12,0],UpperArmL:[0,0,-.12+t*.01],UpperArmR:[0,0,.12-t*.01],ForearmL:[-.08,0,0],ForearmR:[-.08,0,0]}}function Q2(s,t=1){const e=ks(s),n=Math.sin(s*1.6),i=7,o=Math.floor(s/i),r=s%i/i,a=Math.sin(o*12.9898)*43758.5453,l=a-Math.floor(a),c=l<.5?1:-1,h=Mn(Math.min(1,Math.max(0,(r-.15)/.15)))*(1-Mn(Math.min(1,Math.max(0,(r-.6)/.18)))),u=c*(.35+l*.25)*h*t,f=(l>.6?-.1:.06)*h*t;return e.Spine=[n*.018,u*.12,Math.sin(s*.5)*.012],e.Chest=[-n*.03,u*.2,0],e.Neck=[n*.01,u*.3,0],e.Head=[f+n*.01,u*.5+Math.sin(s*.37)*.05,c*.06*h*t],e.UpperArmL=[n*.015,0,-.12+n*.02],e.UpperArmR=[n*.015,0,.12-n*.02],e}const tn=640,qf=[{cx:148,cy:253,s:-1},{cx:492,cy:253,s:1}],Yf=[{cx:135,cy:88,s:-1},{cx:505,cy:88,s:1}],t_={lid:0,low:0,slant:0,arc:0,scale:1,browY:0,browR:0,browX:0,mw:100,mc:34,mo:0,my:0,blush:.25,spark:0},co=s=>({...t_,...s}),Da={idle:co({lid:.04,low:.06,mw:104,mc:40,blush:.3,spark:.4}),blink:co({lid:1,low:.06,mw:104,mc:40,blush:.3}),focus:co({lid:.28,low:.14,slant:.6,browY:24,browR:.36,browX:12,mw:58,mc:-10,mo:0,my:6,blush:.15,spark:.6}),happy:co({scale:1.07,low:.1,browY:-3,browR:-.1,mw:96,mc:28,mo:.5,my:-4,blush:.6,spark:1}),celebrate:co({arc:1,browY:-4,browR:-.12,mw:112,mc:30,mo:.85,my:-6,blush:.9}),cozy:co({lid:.4,low:.1,slant:-.15,browY:6,browR:-.12,mw:92,mc:42,blush:.5,spark:.3})},Ts=(s,t)=>{const e=document.createElement("canvas");return e.width=s,e.height=t,e};class e_{constructor(t){const e=t.image,n=Ts(tn*3,tn),i=n.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);const o=i.getImageData(0,0,tn,tn),r=i.getImageData(tn*2,0,tn,tn);for(let l=0;l<tn*tn;l++){const c=l*4;r.data[c]=0,r.data[c+2]=0,r.data[c+3]=255}this.skin=Ts(tn,tn),this.skin.getContext("2d").putImageData(o,0,0),this.cov=Ts(tn,tn),this.cov.getContext("2d").putImageData(r,0,0);const a=(l,c,h,u)=>{const f=Ts(h,u);return f.getContext("2d").drawImage(n,tn+l,c,h,u,0,0,h,u),f};this.eyes=qf.map(l=>a(l.cx-90,l.cy-105,180,210)),this.brows=Yf.map(l=>a(l.cx-95,l.cy-50,190,100)),this.eyeMask=this.eyes.map(l=>{const c=Ts(l.width,l.height),h=c.getContext("2d");return h.drawImage(l,0,0),h.globalCompositeOperation="source-in",h.fillStyle="#f00",h.fillRect(0,0,l.width,l.height),c}),this.browMask=this.brows.map(l=>{const c=Ts(l.width,l.height),h=c.getContext("2d");return h.drawImage(l,0,0),h.globalCompositeOperation="source-in",h.fillStyle="#0f0",h.fillRect(0,0,l.width,l.height),c}),this.canvas=Ts(tn*2,tn),this.g=this.canvas.getContext("2d"),this.texture=new Ii(this.canvas),this.texture.flipY=!1,this.texture.colorSpace=Be,this.texture.anisotropy=4,this.texture.generateMipmaps=!0,this.uniform={value:this.texture},this.cur={...Da.idle},this.name="idle",this.base="idle",this.timed=null,this.forced=null,this.blinkT=2.5,this.blinkU=-1,this.double=!1,this.gaze={x:0,y:0,tx:0,ty:0,t:1},this.key="",this.draw(this.cur,0)}attach(t){const e=t.onBeforeCompile,n=this.uniform;return t.onBeforeCompile=(i,o)=>{e.call(t,i,o),i.uniforms.uFace=n,i.vertexShader=`varying vec3 vFaceP;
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
          normal = normalize(mix(normal, faceN0, max(faceK, flatK)));`)},t.customProgramCacheKey=()=>"boy-matte-face-v10",t.needsUpdate=!0,t}set(t){Da[t]&&(this.base=t)}flash(t,e=1.8){this.timed={name:t,t:e}}force(t){this.forced=t,t&&(this.cur={...Da[t]},this.blinkU=-1,this.gaze.x=this.gaze.y=0,this.draw(this.cur,0))}update(t){if(this.forced)return;this.timed&&(this.timed.t-=t)<=0&&(this.timed=null),this.name=this.timed?this.timed.name:this.base;const e=Da[this.name],n=1-Math.exp(-t*11);for(const a in e)this.cur[a]+=(e[a]-this.cur[a])*n;let i=0;if(this.blinkU<0)this.blinkT-=t,this.blinkT<=0&&(this.blinkU=0,this.double=Math.random()<.22);else{const a=this.name==="cozy"?.34:.17;this.blinkU+=t/a;const l=this.blinkU;i=l<.4?l/.4:Math.max(0,1-(l-.4)/.6),i=i*i*(3-2*i),l>=1.3&&(this.double?(this.double=!1,this.blinkU=0):(this.blinkU=-1,this.blinkT=3.2+Math.random()*2.3),i=0)}const o=this.gaze;o.t-=t,o.t<=0&&(o.t=1.2+Math.random()*2.5,o.tx=(Math.random()-.5)*7,o.ty=(Math.random()-.5)*4),o.x+=(o.tx-o.x)*Math.min(1,t*10),o.y+=(o.ty-o.y)*Math.min(1,t*10);const r=Object.values(this.cur).map(a=>Math.round(a*(Math.abs(a)>3?1:60))).join(",")+"|"+Math.round(i*12)+"|"+Math.round(o.x)+","+Math.round(o.y);r!==this.key&&(this.key=r,this.draw(this.cur,i))}draw(t,e){const n=this.g;n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation="source-over",n.globalAlpha=1,n.drawImage(this.skin,0,0),n.drawImage(this.cov,tn,0);const i=o=>{n.save(),n.beginPath(),n.rect(0,0,tn,tn),n.clip(),o(!1),n.restore(),n.save(),n.beginPath(),n.rect(tn,0,tn,tn),n.clip(),n.translate(tn,0),n.globalCompositeOperation="lighter",o(!0),n.restore()};if(t.blush>.01)for(const o of[128,512]){const r=n.createRadialGradient(o,405,4,o,405,78);r.addColorStop(0,`rgba(240,110,100,${.32*t.blush})`),r.addColorStop(1,"rgba(240,110,100,0)"),n.fillStyle=r,n.fillRect(o-80,325,160,160),i(a=>{if(!a)return;const l=n.createRadialGradient(o,405,4,o,405,78);l.addColorStop(0,"rgba(0,255,0,.9)"),l.addColorStop(1,"rgba(0,255,0,0)"),n.fillStyle=l,n.fillRect(o-80,325,160,160)})}qf.forEach((o,r)=>this.eye(n,i,o,r,t,e)),Yf.forEach((o,r)=>{i(a=>{n.translate(o.cx-o.s*t.browX,o.cy+t.browY+e*4),n.rotate(-o.s*t.browR),n.drawImage(a?this.browMask[r]:this.brows[r],-95,-50)})}),this.mouth(n,i,t),this.texture.needsUpdate=!0}eye(t,e,n,i,o,r){const{cx:a,cy:l,s:c}=n,h=o.arc,u=Math.min(1,o.lid+(1-o.lid)*r),f=1-h,d=o.scale,g=-96*d,x=94*d,p=82*d,m=this.gaze.x,v=this.gaze.y;if(f>.02&&u<.97){const M=g+(x-g)*u*.92,y=x-(x-g)*o.low,S=o.slant*46,T=-c,E=M+S,_=M-S*.6,b=()=>{t.beginPath();const w=a+c*(p+14),A=a+T*(p+14);t.moveTo(w,l+_),t.quadraticCurveTo(a,l+M-44*(1-u*.6),A,l+E),t.lineTo(A,l+y+10),t.quadraticCurveTo(a,l+y-22*Math.min(1,o.low*5),w,l+y+10),t.closePath()};e(w=>{t.globalAlpha=f,b(),t.clip(),t.translate(a+m,l+v),t.scale(d,d),t.drawImage(w?this.eyeMask[i]:this.eyes[i],-90,-105),!w&&o.spark>.05&&(t.fillStyle=`rgba(255,255,255,${.85*o.spark})`,t.beginPath(),t.arc(c<0?38:-6,34,5+4*o.spark,0,7),t.fill())}),(u>.08||o.slant>.1)&&e(w=>{t.globalAlpha=f*Math.min(1,(u+o.slant*.5)*6),t.strokeStyle=w?"#0f0":"#3a1d12",t.lineCap="round",t.lineWidth=10,t.beginPath(),t.moveTo(a+c*p*.9,l+_+10),t.quadraticCurveTo(a,l+M-44*(1-u*.6),a+T*p*.86,l+E+10),t.stroke()})}if(f>.02&&u>.75){const M=f*Ft.smoothstep(u,.75,1);e(y=>{t.globalAlpha=M,t.strokeStyle=y?"#0f0":"#3a1d12",t.lineCap="round",t.lineWidth=11,t.beginPath(),t.moveTo(a-p*.85,l+40),t.quadraticCurveTo(a,l+92,a+p*.85,l+40),t.stroke()})}h>.02&&e(M=>{t.globalAlpha=h,t.strokeStyle=M?"#0f0":"#3a1d12",t.lineCap="round",t.lineJoin="round",t.lineWidth=17,t.beginPath(),t.moveTo(a-66,l+40),t.quadraticCurveTo(a,l-78,a+66,l+40),t.stroke(),t.lineWidth=9,t.beginPath(),t.moveTo(a+c*62,l+30),t.lineTo(a+c*80,l+18),t.stroke()})}mouth(t,e,n){const o=488+n.my,r=n.mw,a=n.mc,l=n.mo;if(l>.04){const c=16+l*80,h=()=>{t.beginPath(),t.moveTo(320-r,o-8),t.quadraticCurveTo(320,o+a*.7,320+r,o-8),t.bezierCurveTo(320+r*.85,o+c*.9,320+r*.4,o+c,320,o+c),t.bezierCurveTo(320-r*.4,o+c,320-r*.85,o+c*.9,320-r,o-8),t.closePath()};e(u=>{if(h(),u){t.fillStyle="#0f0",t.strokeStyle="#0f0",t.lineWidth=12,t.fill(),t.stroke();return}t.fillStyle="#8c3428",t.fill(),t.save(),h(),t.clip(),t.fillStyle="#e8807a",t.beginPath(),t.ellipse(320,o+c+4,r*.6,c*.48,0,0,7),t.fill(),t.strokeStyle="#fff4ea",t.lineWidth=10+8*l,t.beginPath(),t.moveTo(320-r*.8,o-4),t.quadraticCurveTo(320,o+a*.7+4,320+r*.8,o-4),t.stroke(),t.restore(),h(),t.strokeStyle="#9a4632",t.lineWidth=5,t.lineJoin="round",t.stroke()});return}e(c=>{if(t.strokeStyle=c?"#0f0":"#a8503a",t.lineCap="round",t.lineWidth=c?14:8,t.beginPath(),t.moveTo(320-r,o-6),t.quadraticCurveTo(320,o+a*1.6,320+r,o-6),t.stroke(),!c&&a>10){t.lineWidth=5,t.globalAlpha=.6;for(const h of[-1,1])t.beginPath(),t.arc(320+h*(r+2),o-10,7,h>0?-1.2:2.2,h>0?.9:4.3),t.stroke()}})}}const n_=5,i_=14;class Zh{static async create(t){const[e,n,i,o,r,a,l]=await Promise.all([Ya("straw_hat_boy_rigged"),Ya("character_barefoot_welded"),Ya("sandals_pair_opt"),Aa("straw_hat_boy_sleeping_basecolor.png"),Aa("straw_hat_boy_sleeping_normal.png",!1),Aa("straw_hat_boy_sleeping_rm.png",!1),Aa("boy_face_atlas.png")]);return new Zh(t,{shod:e,bare:n,sandals:i,sleepMap:o,sleepNormal:r,sleepRM:a,faceAtlas:l})}constructor(t,e){this.scene=t,this.root=new ue,this.root.name="boy",this.pivot=new ue,this.root.add(this.pivot),t.add(this.root),this.shod=new Gf(e.shod),this.bare=new Gf(e.bare);for(const o of[this.shod,this.bare]){for(const r of o.meshes)r.material=Vf(r.material);o.crown&&(o.crown.material=Vf(o.crown.material,{sheen:12089936,sheenRoughness:.8,normal:.7})),this.pivot.add(o.model)}this.rig=this.shod,this.bare.model.visible=!1,this.awakeMaterial=this.bare.body.material,this.sleepMaterial=Wf(this.awakeMaterial),this.sleepMaterial.name="sleepMaterial",this.sleepMaterial.map=e.sleepMap,this.sleepMaterial.normalMap=e.sleepNormal,this.sleepMaterial.roughnessMap=e.sleepRM,this.sleepMaterial.needsUpdate=!0,this.face=new e_(e.faceAtlas),this.face.attach(this.shod.body.material),this.face.attach(this.awakeMaterial),this.gesture=null,this.lookTarget=null,this.look={yaw:0,pitch:0,w:0},this.hatProp=this.makeHatProp(),t.add(this.hatProp),this.sandals=e.sandals.scene;const n=new mi().setFromObject(this.sandals),i=n.max.z-n.min.z;this.sandals.scale.setScalar(.19/i),this.sandals.traverse(o=>{o.isMesh&&(o.material=X2(o.material),o.castShadow=o.receiveShadow=!0)}),this.sandals.visible=!1,t.add(this.sandals),this.position=new L,this.yaw=0,this.speed=0,this.phase=0,this.gaitAmt=0,this.jog=0,this.locked=!1,this.pose={},this.override=null,this.onStep=null,this.time=0,this.stride=Xf(0),this.resetJump()}makeHatProp(){const t=this.shod.body.geometry,e=qe.child.modelScale,n=this.shod.hatTris,i=new Map,o=[],r=[],a=[],l=[];for(const x of n){let p=i.get(x);p===void 0&&(p=o.length/3,i.set(x,p),o.push(t.attributes.position.getX(x)*e,t.attributes.position.getY(x)*e,t.attributes.position.getZ(x)*e),r.push(t.attributes.normal.getX(x),t.attributes.normal.getY(x),t.attributes.normal.getZ(x)),a.push(t.attributes.uv.getX(x),t.attributes.uv.getY(x))),l.push(p)}const c=new Re;c.setAttribute("position",new se(o,3)),c.setAttribute("normal",new se(r,3)),c.setAttribute("uv",new se(a,2)),c.setIndex(l),c.rotateX(Math.atan(ja.slope)),c.computeBoundingBox();const h=c.boundingBox,u=h.getCenter(new L);c.translate(-u.x,-h.min.y,-u.z);const f=Wf(this.shod.body.material);f.side=we;const d=new Ot(c,f);d.castShadow=d.receiveShadow=!0;const g=new Ot(new To(.15*e,32).rotateX(Math.PI/2),new Pe({color:9071168,roughness:1,side:we}));return g.position.y=.012,d.add(g),d.visible=!1,d}setBarefoot(t){const e=t?this.bare:this.shod;e!==this.rig&&(this.rig.model.visible=!1,e.model.visible=!0,this.rig=e,this.rig.applyPose(this.pose))}setHatWorn(t){this.bare.setHat(t),this.shod.setHat(t),this.hatOn=t,this.rig&&this.pose&&this.rig.applyPose(this.pose)}setEyesClosed(t){this.bare.body.material=t?this.sleepMaterial:this.awakeMaterial}get hatWorn(){return this.hatOn!==!1}setPose(t){this.pose=t,this.rig.applyPose(t)}place(t,e,n,i=this.yaw){this.position.set(t,e,n),this.yaw=i,this.resetJump(),this.root.position.copy(this.position),this.root.rotation.set(0,i,0),this.pivot.position.set(0,0,0),this.pivot.rotation.set(0,0,0),this.root.updateMatrixWorld(!0)}jump(){this.locked||(this.jumpBuffer=.1)}get airborne(){return this.air}resetJump(){this.air=!1,this.vy=0,this.airT=0,this.landT=1,this.jumpBuffer=0,this.coyote=.1,this.airBlend=0,this.groundY=this.position.y,this.takeoff=this.position.y}update(t,e,n,i){if(this.time+=t,this.locked)return;const o=Math.min(1,e.length()),r=o>.05?i?2.05:.95*Math.max(.5,Math.min(1,o/.6)):0;if(this.air?r?this.speed+=(Math.max(r,1.3)-this.speed)*(1-Math.exp(-t*5)):this.speed*=Math.exp(-t*4):(this.speed+=(r-this.speed)*(1-Math.exp(-t*(r>this.speed?7:9))),this.speed<.02&&!r&&(this.speed=0)),r){let p=Math.atan2(e.x,e.z)-this.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),this.yaw+=p*(1-Math.exp(-t*(this.air?5:11)))}const a=i&&r?1:0;this.air||(this.jog+=(a-this.jog)*(1-Math.exp(-t*(a?6:5)))),this.stride=Xf(this.jog);const l=this.speed*t;if(l>0){const{x,z:p}=this.position;let m=0;const v=n.slideAround?.(x,p,x+Math.sin(this.yaw)*l,p+Math.cos(this.yaw)*l);v&&(this.air&&n.canAir?n.canAir(x,p,v[0],v[1],this.position.y,this.takeoff):n.canWalk(x,p,v[0],v[1]))&&(m=l,this.position.x=v[0],this.position.z=v[1]);for(const M of m?[]:[0,.5,-.5,1,-1,1.35,-1.35]){const y=l*Math.cos(M*.6),S=Math.sin(this.yaw+M),T=Math.cos(this.yaw+M),E=x+S*y,_=p+T*y;if(this.air&&n.canAir?n.canAir(x,p,E,_,this.position.y,this.takeoff):n.canWalk(x,p,E,_)&&(!this.air||n.getTerrainHeight(E,_)<this.position.y+.12)){m=y,this.position.x=E,this.position.z=_;break}}if(this.blocked=m===0,this.blocked&&(this.speed*=.8),!this.air){const M=this.phase;this.phase=(this.phase+m/this.stride)%1,(M<.5&&this.phase>=.5||this.phase<M)&&this.onStep?.(this.phase<M?"L":"R")}}let c=n.getTerrainHeight(this.position.x,this.position.z);if(n.surfaceAt){const x=n.surfaceAt(this.position.x,this.position.z);Math.abs(x-c)<.3&&(c+=(x-c)*(1-Ft.smoothstep(this.speed,.1,.6)))}if(!this.air&&n.isSand?.(this.position.x,this.position.z)&&n.surfaceAt){let x=c;const p=Math.cos(this.yaw),m=Math.sin(this.yaw);for(const v of[-.07,.07])x=Math.max(x,n.surfaceAt(this.position.x+p*v,this.position.z-m*v));c+=Math.min(.03,x-c)*.5}this.groundY=c,this.jumpBuffer>0&&this.coyote>0&&!this.override&&(this.air=!0,this.vy=n.jumpV||n_,this.airT=0,this.jumpBuffer=0,this.coyote=0,this.takeoff=this.position.y,this.onJump?.()),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.air&&n.canAir&&c<this.position.y-.3&&(this.air=!0,this.vy=0,this.airT=.15,this.coyote=.1,this.takeoff=this.position.y),this.air?(this.airT+=t,this.coyote=Math.max(0,this.coyote-t),this.vy-=i_*t,this.position.y+=this.vy*t,(this.vy<=0||this.position.y<c-.05)&&this.position.y<=c&&(this.position.y=c,this.air=!1,this.vy=0,this.landT=0,this.coyote=.1,n.onLanded?.(this.position.x,this.position.z,this.takeoff),this.onLand?.())):(this.coyote=.1,this.landT+=t,n.onGround?.(this.position.x,this.position.z),this.position.y+=(c-this.position.y)*Math.min(1,t*18),Math.abs(c-this.position.y)>.5&&(this.position.y=c)),this.root.position.copy(this.position),this.root.rotation.set(0,this.yaw,0),this.gaitAmt+=((this.speed>.05?Math.min(1,this.speed/.7):0)-this.gaitAmt)*(1-Math.exp(-t*8));const h=Math.sin(this.yaw),u=Math.cos(this.yaw),f=n.surfaceAt||n.getTerrainHeight,d=(x,p)=>{const m=x==="L"?.07:-.07,v=f(this.position.x+h*p+u*m,this.position.z+u*p-h*m);return Ft.clamp(v-this.position.y,-.05,.05)};this.idleT=this.speed>.05||this.override||this.air?0:(this.idleT||0)+t,this.lookAmt=(this.lookAmt||0)+((this.idleT>1.2?1:0)-(this.lookAmt||0))*Math.min(1,t*3);let g=J2(Q2(this.time,this.lookAmt*(1-this.look.w*.8)),this.air?0:d("L",0),this.air?0:d("R",0));if(this.applyLook(g,t),this.gaitAmt>.01&&(g=Si(g,$h(this.phase,this.stride,this.gaitAmt,this.jog,this.air?null:d),Math.min(1,this.gaitAmt*2))),this.air&&(this.lastAir=Y2(this.airT,this.vy,this.gaitAmt)),this.airBlend+=((this.air?1:0)-this.airBlend)*(1-Math.exp(-t*(this.air?22:16))),this.lastAir&&this.airBlend>.01&&(g=Si(g,this.lastAir,this.airBlend)),!this.air&&this.landT<.3){const x=this.landT/.3,p=Math.sin(Math.min(1,x*3.5)*Math.PI/2)*(1-Ft.smoothstep(x,.25,1));g=Si(g,j2(p),Math.min(1,p*1.4)*(1-this.gaitAmt*.45))}if(this.gesture){const x=this.gesture;x.t+=t;const p=x.t/x.dur;if(p>=1||this.override||this.air||this.speed>.4)this.gesture=null;else{const m=Ft.smoothstep(p,0,x.kind==="pickup"?.35:.15)*(1-Ft.smoothstep(p,x.kind==="pickup"?.5:.8,1)),v=x.kind==="pickup"?K2:x.kind==="warm"?$2:Z2;g=Si(g,v(m,this.time),Math.min(1,m*3))}}this.override&&(g=this.override(g,t)||g),this.setPose(g)}act(t,e,n=null){n&&(this.yaw=Math.atan2(n.x-this.position.x,n.z-this.position.z)),this.speed=0,this.gesture={kind:t,dur:e,t:0}}applyLook(t,e){const n=this.look,i=this.lookTarget;let o=0,r=0,a=0;if(i&&!this.override&&!this.air&&!this.gesture){const h=i.x-this.position.x,u=i.z-this.position.z;let f=Math.atan2(h,u)-this.yaw;f=Math.atan2(Math.sin(f),Math.cos(f)),Math.abs(f)<1.9&&(o=Ft.clamp(f,-.75,.75),r=Ft.clamp(Math.atan2(this.position.y+.85-i.y,Math.max(.4,Math.hypot(h,u))),-.25,.4),a=1)}const l=1-Math.exp(-e*4);if(n.w+=(a-n.w)*l,a&&(n.yaw+=(o-n.yaw)*l,n.pitch+=(r-n.pitch)*l),n.w<.01)return;const c=(h,u,f)=>{const d=t[h]||[0,0,0];t[h]=[d[0]+u,d[1]+f,d[2],d[3]||0]};c("Chest",0,n.yaw*.15*n.w),c("Neck",n.pitch*.4*n.w,n.yaw*.35*n.w),c("Head",n.pitch*.6*n.w,n.yaw*.5*n.w)}}class s_{constructor(t,e){this.camera=t,this.yaw=0,this.pitch=.32,this.dist=4.2,this.target=new L,this.fixed=null,this.clamp=null;let n=null;e.addEventListener("pointerdown",o=>{if(n)return;const r=o.pointerType==="touch";if(!(r&&o.clientX<innerWidth*.5)&&(n={x:o.clientX,y:o.clientY,id:o.pointerId,k:r?1.2:1},r)){o.preventDefault();try{e.setPointerCapture(o.pointerId)}catch{}}}),window.addEventListener("pointermove",o=>{!n||o.pointerId!==n.id||this.blockDrag||(this.yaw-=(o.clientX-n.x)*.006*n.k,this.pitch=Ft.clamp(this.pitch+(o.clientY-n.y)*.005*n.k,-.1,1.35),n.x=o.clientX,n.y=o.clientY)});const i=o=>{n&&o.pointerId===n.id&&(n=null)};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),e.addEventListener("wheel",o=>{o.preventDefault(),this.dist=Ft.clamp(this.dist*(1+Math.sign(o.deltaY)*.1),1.4,14)},{passive:!1})}follow(t,e,n=!1){if(this.fixed){this.camera.position.copy(this.fixed.pos),this.camera.lookAt(this.fixed.look);return}const i=n?1:1-Math.exp(-e*8);this.target.lerp(t,i);const o=(c,h)=>{const u=Math.cos(h);return new L(Math.sin(c)*u,Math.sin(h),Math.cos(c)*u)};let r=o(this.yaw,this.pitch),a=this.dist;if(this.occlude){const c=new L,h=x=>{for(let p=.05;p<this.dist+.08;p+=.08)if(c.copy(this.target).addScaledVector(x,Math.min(p,this.dist)),this.occlude(c,this.target))return Math.max(0,p-.2);return this.dist};a=h(r);const u=Math.min(1.8,this.dist);let f=0,d=0;if(a<u){let x=a;const p=[];for(const m of[.35,.7,1.05,1.4,1.8])for(const v of[1,-1])p.push([m*v,0],[m*v,.3]);for(const m of[.3,.6,.9,1.1])p.push([0,m]);p.sort((m,v)=>Math.abs(m[0])+m[1]*1.2-Math.abs(v[0])-v[1]*1.2);for(const[m,v]of p){const M=h(o(this.yaw+m,Math.min(1.4,this.pitch+v)));if(M>x+.25&&(x=M,f=m,d=v,M>=u))break}}const g=this.avoid||(this.avoid={y:0,p:0});if(n)g.y=f,g.p=d;else{const x=1-Math.exp(-e*6);g.y+=(f-g.y)*x,g.p+=(d-g.p)*x}if((g.y||g.p)&&(r=o(this.yaw+g.y,Math.min(1.4,this.pitch+g.p)),a=h(r),a<.4&&(f!==g.y||d!==g.p))){const x=o(this.yaw+f,Math.min(1.4,this.pitch+d)),p=h(x);p>a&&(g.y=f,g.p=d,r=x,a=p)}}else this.avoid&&(this.avoid.y=this.avoid.p=0);n||this.cur==null||a<this.cur?this.cur=a:this.cur+=(a-this.cur)*Math.min(1,e*3);const l=r.multiplyScalar(Math.max(this.cur,.01)).add(this.target);if(this.clamp){const c=l.clone();this.clamp(l),this.occlude&&this.occlude(l,this.target)&&l.copy(c)}this.camera.position.copy(l),this.camera.lookAt(this.target)}forward(){return new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}}const o_=qe.child.modelScale,fr=Math.PI/180,Sn=(s,t,e)=>new L(s,t,e),Tn=(s,t,e)=>s+(t-s)*e,Io=s=>Math.min(1,Math.max(0,s)),C0=s=>(s=Io(s),s*s*(3-2*s)),Xe={Pelvis:Sn(0,.305,-.01),Spine:Sn(0,.39,-.008),Chest:Sn(0,.485,-.005),UpperArmR:Sn(-.095,.56,-.01),ForearmR:Sn(-.138,.455,-.016),HandR:Sn(-.16,.36,-.006),ThighR:Sn(-.062,.305,-.012),ShinR:Sn(-.065,.185,-.022),FootR:Sn(-.07,.072,-.024)};for(const s of Object.keys(Xe))Xe[s].multiplyScalar(o_),s.endsWith("R")&&(Xe[s.slice(0,-1)+"L"]=Sn(-Xe[s].x,Xe[s].y,Xe[s].z));const vl=s=>new Ne().setFromEuler(new dn(s[0],s[1],s[2],"YXZ")),Is=s=>{const t=new dn().setFromQuaternion(s,"YXZ");return[t.x,t.y,t.z]};function jf(s,t){const e=s.clone().normalize();let n=t.clone().addScaledVector(e,-t.dot(e));n.lengthSq()<1e-8&&(n=Sn(1,0,0).addScaledVector(e,-e.x)),n.normalize();const i=new L().crossVectors(n,e);return new Ne().setFromRotationMatrix(new de().makeBasis(n,e,i))}function Kf(s,t,e,n){return jf(e,n).multiply(jf(s,t).invert())}function r_(s,t,e,n,i,o,r,a=null){const l=s.distanceTo(t),c=t.distanceTo(e),h=i.clone().sub(n),u=Ft.clamp(h.length(),Math.abs(l-c)+.01,(l+c)*.995),f=h.normalize(),d=(l*l-c*c+u*u)/(2*u),g=Math.sqrt(Math.max(0,l*l-d*d)),x=o.clone().addScaledVector(f,-o.dot(f)).normalize(),p=n.clone().addScaledVector(f,d).addScaledVector(x,g),m=n.clone().addScaledVector(f,u),v=new L().crossVectors(f,x).normalize(),M=t.clone().sub(s).normalize(),y=e.clone().sub(t).normalize(),S=new L().crossVectors(M,r).normalize();let T=Kf(M,S,p.clone().sub(n),v),E=Kf(y,S,m.clone().sub(p),v);if(a){const _=(b,w,A)=>new Ne().setFromUnitVectors(b.clone().applyQuaternion(A),w.clone().normalize()).multiply(A);T=_(M,p.clone().sub(n),a),E=_(y,m.clone().sub(p),T)}return{q1:T,q2:E,mid:p,end:m}}const Ua=[{p:0,knee:8,coil:10,lean:4,dip:2,spread:.02,stride:.03,r:[.55,-.8,-.2],rb:[.1,-.6,.8],rf:36,l:[.5,-.8,.3],lb:[-.3,.4,.8],lf:30},{p:.3,knee:18,coil:22,lean:8,dip:4,spread:.035,stride:.05,r:[.68,-.66,-.3],rb:[.1,-.65,.75],rf:44,l:[.48,-.66,.58],lb:[-.4,.5,.75],lf:36},{p:.6,knee:34,coil:40,lean:14,dip:8,spread:.05,stride:.08,r:[.78,-.54,-.32],rb:[.1,-.7,.7],rf:50,l:[.44,-.6,.68],lb:[-.4,.55,.7],lf:42},{p:.9,knee:52,coil:54,lean:19,dip:11,spread:.07,stride:.1,r:[.85,-.45,-.28],rb:[.1,-.7,.7],rf:55,l:[.4,-.55,.75],lb:[-.4,.6,.7],lf:45},{p:1,knee:56,coil:58,lean:21,dip:12,spread:.075,stride:.1,r:[.86,-.42,-.3],rb:[.1,-.7,.7],rf:58,l:[.4,-.53,.76],lb:[-.4,.6,.7],lf:46}];function Jh(s){const t=Io(s);let e=0;for(;e<Ua.length-2&&t>Ua[e+1].p;)e++;const n=Ua[e],i=Ua[e+1],o=Io((t-n.p)/(i.p-n.p)),r={};for(const a of Object.keys(n))r[a]=Array.isArray(n[a])?n[a].map((l,c)=>Tn(l,i[a][c],o)):Tn(n[a],i[a],o);return r}function $f(s,t,e,n,i,o,r){const a=Xe["Forearm"+t].clone().sub(Xe["UpperArm"+t]).normalize(),l=Xe["Hand"+t].clone().sub(Xe["Forearm"+t]).normalize(),c=Sn(n[0]*e,n[1],n[2]).normalize().applyQuaternion(r),h=Sn(i[0]*e,i[1],i[2]).applyQuaternion(r);h.addScaledVector(c,-h.dot(c)).normalize();const u=o*fr,f=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(h,Math.sin(u)).normalize(),d=new Ne().setFromUnitVectors(a,c),g=Sn(0,0,1).applyQuaternion(d);g.addScaledVector(c,-g.dot(c)).normalize();const x=Math.atan2(new L().crossVectors(g,h).dot(c),g.dot(h));d.premultiply(new Ne().setFromAxisAngle(c,Ft.clamp(x*.6,-.9,.9)));const p=new Ne().setFromUnitVectors(l.clone().applyQuaternion(d),f).multiply(d);s["UpperArm"+t]=Is(d),s["Forearm"+t]=Is(d.clone().invert().multiply(p))}function Qh(s){const t={},e=s.coil*fr,n=s.lean*fr,i=s.dip*fr,o=Xe.ThighL.distanceTo(Xe.ShinL),r=Xe.ShinL.distanceTo(Xe.FootL),a=s.knee*fr,l=Math.sqrt(o*o+r*r+2*o*r*Math.cos(a)),c=Xe.ThighL.distanceTo(Xe.FootL),h=Math.max(0,c-Math.sqrt(Math.max(.01,l*l-s.stride*s.stride-s.spread*s.spread))),u=Sn(s.shiftX||0,-h,s.shiftZ||0);t.offset=u.toArray();const f=[n*.3,-e*.35,0],d=[n*.4,-e*.35,i*.55],g=[n*.3,-e*.3,i*.45];t.Pelvis=f,t.Spine=d,t.Chest=g;const x=vl(f),p=x.clone().multiply(vl(d)),m=p.clone().multiply(vl(g)),v=Xe.Pelvis.clone().add(u),M=Xe.Spine.clone().sub(Xe.Pelvis).applyQuaternion(x).add(v);Xe.Chest.clone().sub(Xe.Spine).applyQuaternion(p).add(M);const y=new Ne().setFromEuler(new dn(.06,0,0,"YXZ")),S=m.clone().invert().multiply(y),T=new Ne().slerp(S,.45);t.Neck=Is(T),t.Head=Is(T.clone().invert().multiply(S));for(const[_,b]of[["L",1],["R",-1]]){const w=Xe["Thigh"+_].clone().sub(Xe.Pelvis).applyQuaternion(x).add(v),A=Xe["Foot"+_].clone();A.x+=b*s.spread,A.z+=b*s.stride,_==="R"&&s.heel&&(A.y+=s.heel);const C=Sn(b*.2,0,1),z=r_(Xe["Thigh"+_],Xe["Shin"+_],Xe["Foot"+_],w,A,C,Sn(0,0,1));t["Thigh"+_]=Is(x.clone().invert().multiply(z.q1)),t["Shin"+_]=Is(z.q1.clone().invert().multiply(z.q2));const P=new Ne().setFromEuler(new dn(_==="R"&&s.heel?s.heel*8:0,b*.1,0,"YXZ"));t["Foot"+_]=Is(z.q2.clone().invert().multiply(P))}const E=_=>m.clone().invert().multiply(new Ne().slerp(m,_));return $f(t,"R",-1,s.r,s.rb,s.rf,E(s.rFollow??.6)),$f(t,"L",1,s.l,s.lb,s.lf,E(s.lFollow??.35)),t.HandR=s.handR||[0,0,0],t.HandL=s.handL||[-.05,0,0],t}const Zf=(s,t,e)=>s.map((n,i)=>Tn(n,t[i],e));function Jf(s,t=0){const e=Jh(s);e.shiftZ=-.03*Io(s),e.handR=[-.1-.08*s,-.15,0];const n=C0((s-.65)/.3);return n>0&&(e.rf+=Math.sin(t*38)*1.2*n,e.coil+=Math.sin(t*31)*.6*n),Qh(e)}function Qf(s){const t=Io(s),e=Jh(s);return e.coil=Tn(2,-8,t),e.knee=Tn(10,32,t),e.lean=Tn(6,16,t),e.dip=Tn(2,10,t),e.shiftZ=Tn(.01,.05,t),e.r=[.75,-.5,.42],e.rb=[-.3,.15,1],e.rf=Tn(35,30,t),e.rFollow=1,e.lFollow=1,e.l=[.6,-.75,.1],e.lb=[-.2,.1,1],e.lf=40,e.handR=[.1,-.3,0],e.heel=.01*t,Qh(e)}function td(s){const t=Io(s),e=Jh(s),n=C0((t-.1)/.8);return e.coil=-Tn(6,40,n),e.knee=Tn(10,28,n),e.lean=Tn(6,18,n),e.dip=Tn(0,-5,n),e.shiftZ=Tn(.01,.07,n),e.r=Zf([.4,-.75,.52],[.05,-.55,.83],n),e.rb=[-1,.15,.3],e.rf=Tn(35,50,n),e.rFollow=1,e.lFollow=1,e.l=Zf([.5,-.85,.05],[.6,-.75,-.3],n),e.lb=[-.1,0,1],e.lf=Tn(30,42,n),e.handR=[Tn(.3,.22,n),0,0],e.heel=.025*n,Qh(e)}const ed={diameter:.055,thickness:.016};function a_(){const s=new Ye(1,28,16),t=s.attributes.position,e=new Float32Array(t.count*3),n=new Et(10128508),i=new Et(7694944),o=new Et(12102554),r=new Et;for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),f=Math.atan2(u,c),d=1+.07*Math.sin(f*2+.4)+.04*Math.sin(f*3+1.7),g=Math.sign(h)*Math.pow(Math.abs(h),.8),x=ed.diameter/2;t.setXYZ(l,c*x*d,g*ed.thickness/2+8e-4*c,u*x*.84*d);const p=.5+.5*Math.sin(c*9.1+u*7.3+h*5)*Math.sin(u*13-c*4);r.copy(i).lerp(n,.55+.45*p).lerp(o,Math.max(0,h)*.25),e.set([r.r,r.g,r.b],l*3)}s.setAttribute("color",new Fe(e,3)),s.computeVertexNormals();const a=new Ot(s,new Pe({vertexColors:!0,roughness:.55,metalness:0}));return a.castShadow=!0,a.receiveShadow=!0,a}const za=9.8;function c_(s,t){const e=4.5+s*13.5,n=-.06+t*.34;return{speed:e,lift:n}}const nd=[.72,.9],vh=s=>s>=nd[0]&&s<=nd[1];function l_(s,t,e,n,i,o,r=0,a=0){const{speed:l,lift:c}=c_(e,n),h=s.clone(),u=t.clone().multiplyScalar(l);u.y=l*c;const f=v=>(v+Math.sqrt(v*v+2*za*s.y))/za;if(r>0&&f(u.y)*l<r){const v=r/l;u.y=(.5*za*v*v-s.y)/v}const d=[h.clone()],g=[],x=1/120;let p=0,m=0;for(;m<8;){if(u.y-=za*x,h.addScaledVector(u,x),m+=x,h.y<=0){if(h.y=0,!i(h.x,h.z)){o?.("land",h.clone(),m,0);break}const v=Math.hypot(u.x,u.z),M=Math.atan2(-u.y,v),y=p===0&&r>0?Math.min(M,.22+n*.3):M,S=Ft.clamp(1-(y-.14)/.5+a,0,1);if(v<3.8-a*4||S<=.02||p>=16||p===0&&e<.15){o?.("sink",h.clone(),m,v);break}p++,g.push(h.clone()),o?.("skip",h.clone(),m,v);const T=1-Math.min(1,Math.abs(n-.2)/.6),E=.55+.17*S+.12*T+(vh(e)?.035:0)+a*.15;u.x*=E,u.z*=E,u.y=.5+v*.09*(.6+.4*S)}d.push(h.clone())}return{path:d,hits:g,skips:p,time:m}}const rc=s=>1-Math.pow(1-Ft.clamp(s,0,1),3);function h_(){return new Le({uniforms:{uA:{value:0},uC:{value:new Et(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`})}function u_(){return new Le({uniforms:{uA:{value:0},uS:{value:Math.random()*10},uC:{value:new Et(.85,.97,1)}},transparent:!0,depthWrite:!1,side:we,vertexShader:`uniform float uS; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position;
      float a=uv.x*6.2832; float sp=.6+.4*sin(a*9.+uS)*sin(a*5.+uS*2.);
      p.y*=mix(1., sp, uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA, uS; uniform vec3 uC; varying vec2 vUv;
      void main(){ float a=vUv.x*6.2832;
        float streak=.55+.45*sin(a*23.+uS);
        float al = (1.-vUv.y*.75)*streak*smoothstep(0.,.1,vUv.y);
        gl_FragColor=vec4(mix(uC, vec3(1.), vUv.y), al*uA);
        #include <colorspace_fragment>
      }`})}class f_{constructor(t){this.scene=t,this.items=[],this.tex=Xr(),this.ringGeo=new Ao(.68,1,72).rotateX(-Math.PI/2),this.dropGeo=new Ye(.02,8,6),this.dropMat=new Pe({color:14217471,emissive:8368328,emissiveIntensity:.6,roughness:.05,metalness:.2,transparent:!0,opacity:.85}),this.crownGeo=new He(1,.5,1,48,4,!0).translate(0,.5,0),this.foamGeo=new an(1,1).rotateX(-Math.PI/2),this.colGeo=new He(.35,1,1,24,4,!0).translate(0,.5,0),this.tint=new Et(1,1,1)}add(t,e,n,i=0,o=!1){return t.visible=!1,this.scene.add(t),this.items.push({o:t,t:-i,life:e,f:n,keep:o}),t}ring(t,e,n=0,i=2,o=1,r=null){const a=new Ot(this.ringGeo,h_());a.material.uniforms.uC.value.copy(r||this.tint),a.position.set(t.x,.02,t.z),a.renderOrder=3,this.add(a,i,l=>{const c=.1+e*(1-Math.pow(1-l,2.2));a.scale.set(c,1,c),a.material.uniforms.uA.value=o*Math.pow(1-l,1.3)*Math.min(1,l*10)},n)}crown(t,e,n,i,o,r=0,a=this.crownGeo){const l=new Ot(a,u_());l.material.uniforms.uC.value.copy(this.tint).multiply(new Et(.75,.92,1)),l.position.set(t.x,0,t.z),l.renderOrder=4,this.add(l,o,c=>{const h=e+(n-e)*rc(c);l.scale.set(h,i*Math.sin(Math.min(1,c*1.15)*Math.PI)+.001,h),l.material.uniforms.uA.value=.85*(1-c*c)},r)}drops(t,e,n,i,o,r,a=.9,l=1){const c=new Pn(this.dropGeo,this.dropMat,e);c.frustumCulled=!1;const h=Array.from({length:e},()=>{const f=Math.random()*Math.PI*2,d=n*(.3+Math.random());return{v:new L(Math.cos(f)*d+o.x*r*Math.random(),i*(.5+Math.random()*.8),Math.sin(f)*d+o.z*r*Math.random()),s:l*(.5+Math.random())}}),u=new de;this.add(c,a,f=>{const d=f*a;h.forEach((g,x)=>{const p=g.v.y*d-4.9*d*d,m=p<0?0:g.s*(1-f*f);u.makeScale(m,m*1.5,m).setPosition(t.x+g.v.x*d,Math.max(0,p),t.z+g.v.z*d),c.setMatrixAt(x,u)}),c.instanceMatrix.needsUpdate=!0},0,!0)}mist(t,e,n){const i=new pi(new Pi({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1,opacity:0}));i.position.set(t.x,.15,t.z),this.add(i,n,o=>{i.scale.setScalar(e*(.5+o)),i.position.y=.12+o*.25,i.material.opacity=.45*(1-o)})}splash(t,e,n){const i=1.05+e*.9;this.drops(t,Math.round(22+e*20),.8*i,1.7*i,n,1*e,.7),this.drops(t,10,.35*i,2.2*i,n,.4,.8,.8),this.crown(t,.08,.42*i,.38*i,.5),this.crown(t,.05,.26*i,.55*i,.42,.03),this.crown(t,.12,.6*i,.18*i,.6,.06),this.mist(t,.8*i,.6);const o=new Ot(this.foamGeo,new Ze({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1}));o.position.set(t.x,.015,t.z),o.renderOrder=2,this.add(o,1.6,r=>{const a=(.5+.9*rc(r))*i;o.scale.set(a,1,a),o.material.opacity=.9*(1-r)});for(let r=0;r<4;r++)this.ring(t,(1.5-r*.25)*i,r*.16,2.2-r*.2,1-r*.15)}plume(t){this.splash(t,1.1,new L),this.crown(t,.12,.16,1,.8,.08,this.colGeo),this.crown(t,.07,.1,1.3,.7,.12,this.colGeo),this.drops(t,30,.45,3.8,new L,0,1.2,1.1),this.mist(t,1.3,.9);for(let e=0;e<3;e++)this.ring(t,2.4-e*.4,.3+e*.25,2.6)}update(t){this.items=this.items.filter(e=>{if(e.t+=t,e.t<0)return e.o.visible=!1,!0;e.o.visible=!0;const n=e.t/e.life;return n>=1?(this.scene.remove(e.o),e.keep?e.o.dispose():e.o.material.dispose(),!1):(e.f(n),!0)})}clear(){this.update(100)}}function d_(s){return s>=10?`${s} 跳 · 绝佳！`:s>=6?`${s} 跳 · 漂亮！`:s>=3?`${s} 跳！`:`${s} 跳`}class p_{constructor({scene:t,boy:e,island:n,hud:i,audio:o}){Object.assign(this,{scene:t,boy:e,island:n,hud:i,audio:o}),this.state="idle",this.power=0,this.angle=.2,this.aimYaw=0,this.best=Number(localStorage.getItem("island.best")||0),this.fx=new f_(t),this.stone=a_(),this.stone.visible=!1,t.add(this.stone),this.glint=new pi(new Pi({map:Xr(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,blending:en,toneMapped:!1})),this.glint.scale.setScalar(.11),this.glint.visible=!1,t.add(this.glint),this.trailN=6;const r=new He(1,1,1,6,1,!0).translate(0,.5,0);this.trail=new Pn(r,new Ze({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:en,toneMapped:!1,side:we}),this.trailN),this.trail.frustumCulled=!1,this.trail.visible=!1,t.add(this.trail),this.arcN=18,this.arc=new Pn(new Ye(.028,10,8),new Ze({color:16773296,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),this.arcN);const a=new Le({uniforms:{uC:{value:new Et(16762976)},uA:{value:.5}},transparent:!0,depthWrite:!1,blending:en,vertexShader:"varying vec2 vU; void main(){ vU=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0,0,0,1); float s=length(instanceMatrix[0].xyz); c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float r=length(vU-.5)*2.; float a=pow(max(0.,1.-r),2.)*uA; gl_FragColor=vec4(uC*a,a); }"});this.arcGlow=new Pn(new an(.2,.2),a,this.arcN);for(const h of[this.arc,this.arcGlow])h.frustumCulled=!1,h.visible=!1,h.renderOrder=6,t.add(h);this.marker=new ue;const l=new Ze({color:16769162,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});this.marker.add(new Ot(new Ao(.3,.38,48).rotateX(-Math.PI/2),l)),this.marker.add(new Ot(new Ao(.1,.15,32).rotateX(-Math.PI/2),l)),this.markerGlow=new Ot(new an(1.2,1.2).rotateX(-Math.PI/2),new Ze({map:this.fx.tex,color:16762976,transparent:!0,opacity:.5,depthWrite:!1,blending:en})),this.marker.add(this.markerGlow),this.marker.visible=!1,t.add(this.marker);const c=n.pierRect;this.pierEnd=c.z1+.35,this.isWater=(h,u)=>n.terrain.at(h,u)<-.01&&!(Math.abs(h)<1.75&&u>c.z0-.1&&u<this.pierEnd),this.forced=!1,i.setBest(this.best)}onPier(){const t=this.boy.position;return this.island.onPier(t.x,t.z)&&t.z>this.pierEnd-4.5}zone(){const t=this.boy.position;if(this.onPier())return new L(0,0,1);if(this.island.onPier(t.x,t.z))return this.forced?new L(0,0,1):null;const e=this.island.seaDirection(t.x,t.z);if(e)return e;if(this.forced){const n=new L(t.x,0,t.z);return n.lengthSq()>.01?n.normalize():new L(0,0,1)}return null}get busy(){return this.state!=="idle"}begin(){if(this.state!=="idle"||this.boy.locked)return!1;const t=this.zone();return t?(this.pier=this.island.onPier(this.boy.position.x,this.boy.position.z),this.baseYaw=Math.atan2(t.x,t.z),this.aimYaw=0,this.angle=.2,this.state="charge",this.t=0,this.power=0,this.boy.yaw=this.baseYaw,this.boy.speed=0,this.boy.override=e=>this.poseFor(e),!0):!1}dir(){const t=this.baseYaw+this.aimYaw;return new L(Math.sin(t),0,Math.cos(t))}origin(){const t=this.dir(),e=new L(-t.z,0,t.x);return this.boy.position.clone().addScaledVector(t,.3).addScaledVector(e,.15).add(new L(0,.55,0))}minDist(t,e){let n=0;for(let i=0;i<14;i+=.1){const o=t.x+e.x*i,r=t.z+e.z*i;if(!this.isWater(o,r))n=i;else if(i>n+1.2)break}if(this.pier){const i=(this.pierEnd+1.8-t.z)/Math.max(.5,e.z);return Math.max(i,n+1.5)}return n>0?n+1:0}run(t){const e=this.origin(),n=this.dir();return l_(e,n,this.power,this.angle,this.isWater,t,this.minDist(e,n),this.special?.08:0)}poseFor(t){const e=this.power;if(this.state==="charge")return Si(t,Jf(e,this.t),rc(this.t*6));if(this.state==="throw"){const n=Ft.clamp(this.t/this.throwTime,0,1);return Si(Jf(e,0),Qf(e),n*n*(3-2*n))}if(this.state==="fly"){const n=Si(Qf(e),td(e),rc(this.t/.1));return Si(n,t,Ft.smoothstep(this.t,.55,1.3))}return this.state==="done"&&this.sim.time<1.3?Si(td(e),t,Ft.smoothstep(this.sim.time+this.t,.55,1.3)):t}get throwTime(){return .16-.07*this.power}holdStone(){const t=this.boy.rig.bones.HandR;this.stone.parent!==t&&t.add(this.stone);const e=qe.child.modelScale;this.stone.scale.setScalar(1/e),this.stone.position.set(-.023,.085,.012),this.stone.rotation.set(0,.3,Math.PI/2),this.stone.visible=!0}freeStone(){this.stone.parent!==this.scene&&this.scene.add(this.stone),this.stone.scale.setScalar(1)}showArc(t){this.arc.visible=this.arcGlow.visible=t,t||(this.marker.visible=!1)}preview(){const t=this.run(),e=t.hits[0];let n=t.path.length-1;e&&(n=t.path.findIndex((a,l)=>l>0&&a.y<=1e-4)),n<1&&(n=t.path.length-1);const i=new de,o=vh(this.power);this.arc.material.color.set(o?16774856:16769696),this.arcGlow.material.uniforms.uC.value.set(o?16756800:16767120),this.arcGlow.material.uniforms.uA.value=o?.9:.6;const r=this.t*2.5%1;for(let a=0;a<this.arcN;a++){const l=(a+r)/this.arcN,c=l*n,h=Math.floor(c),u=t.path[h].clone().lerp(t.path[Math.min(n,h+1)],c-h),f=.8+l*1.1;i.makeScale(f,f,f).setPosition(u),this.arc.setMatrixAt(a,i),this.arcGlow.setMatrixAt(a,i)}this.arc.instanceMatrix.needsUpdate=this.arcGlow.instanceMatrix.needsUpdate=!0,this.showArc(!0),this.marker.visible=!!e,e&&(this.marker.position.set(e.x,.03,e.z),this.marker.scale.setScalar(1+Math.sin(this.t*8)*.12))}nudgeAim(t,e){if(this.state!=="charge")return;const n=this.pier?.45:.8;this.aimYaw=Ft.clamp(this.aimYaw+t,-n,n),this.angle=Ft.clamp(this.angle+e,0,1),this.boy.yaw=this.baseYaw+this.aimYaw}release(){this.state==="charge"&&(this.power=Math.max(.08,this.power),this.state="throw",this.t=0,this.showArc(!1),this.hud.setCharge(null))}launch(){this.events=[],this.flyDir=this.dir(),this.sim=this.run((n,i,o,r)=>this.events.push({type:n,p:i,t:o,s:r})),this.state="fly",this.t=0,this.count=0,this.boy.root.updateMatrixWorld(!0),this.handOff=this.stone.parent!==this.scene?this.stone.getWorldPosition(new L).sub(this.sim.path[0]):new L,this.freeStone(),this.stone.position.copy(this.sim.path[0]).add(this.handOff),this.glint.position.copy(this.stone.position);const t=new de().makeScale(0,0,0);for(let n=0;n<this.trailN;n++)this.trail.setMatrixAt(n,t);this.trail.instanceMatrix.needsUpdate=!0,this.stone.visible=!0,this.trail.visible=!0,this.glint.visible=!0,this.hud.setSkips(0),this.buoyHit=!1,this.lastI=0;const e=this.special?this.special.trail:16777215;this.trail.material.color.set(e),this.glint.material.color.set(e),this.glint.scale.setScalar(this.special?.16:.11)}setSpecial(t){this.special=t;const e=this.stone.material;t?(e.color.set(t.tint),e.emissive.set(t.trail),e.emissiveIntensity=.25):(e.color.set(16777215),e.emissive.set(0),e.emissiveIntensity=1)}update(t,e=0,n=0){if(this.fx.update(t),this.state!=="idle")if(this.t+=t,this.state==="charge"){const i=this.t/1.4%2;this.power=i<1?i:2-i;const o=this.pier?.45:.8;this.aimYaw=Ft.clamp(this.aimYaw+e*t*1.2,-o,o),this.angle=Ft.clamp(this.angle+n*t*.8,0,1),this.boy.yaw=this.baseYaw+this.aimYaw,this.preview(),this.holdStone(),this.stone.visible=this.t>.12,this.hud.setCharge(this.power,this.angle,vh(this.power))}else if(this.state==="throw")this.holdStone(),this.t>=this.throwTime&&this.launch();else if(this.state==="fly"){const i=Math.min(this.sim.path.length-1,Math.floor(this.t*120)),o=(d,g)=>g.copy(this.sim.path[d]).addScaledVector(this.handOff,1-Ft.smoothstep(d/120,0,.12));o(i,this.stone.position),this.stone.rotation.set(.15,this.t*40,0),this.glint.position.copy(this.stone.position);const r=new de,a=new L,l=new L,c=new L,h=new Ne,u=new L,f=new L(0,1,0);for(let d=0;d<this.trailN;d++){o(Math.max(0,i-d),a),o(Math.max(0,i-d-1),l),c.subVectors(l,a);const g=c.length(),x=g>1e-5?(this.special?.013:.007)*(1-d/this.trailN):0;h.setFromUnitVectors(f,g>1e-5?c.divideScalar(g):f),r.compose(a,h,u.set(x,g,x)),this.trail.setMatrixAt(d,r)}if(this.trail.instanceMatrix.needsUpdate=!0,this.special?.rainbow&&(this.trail.material.color.setHSL(this.t*.8%1,.7,.7),this.glint.material.color.copy(this.trail.material.color)),this.buoy&&!this.buoyHit)for(let d=this.lastI;d<=i;d++){const g=this.sim.path[d];if(Math.hypot(g.x-this.buoy.x,g.z-this.buoy.z)<1.4){this.buoyHit=!0,this.onBuoy?.(this.buoy);break}}for(this.lastI=i;this.events.length&&this.events[0].t<=this.t;){const d=this.events.shift();d.type==="skip"?(this.count++,this.fx.splash(d.p,Ft.clamp(d.s/14,.35,1.2),this.flyDir),this.special&&this.fx.ring(d.p,.9,.05,1.4,.8,this.trail.material.color),this.audio.skip(this.count),this.hud.setSkips(this.count,d_(this.count),[3,6,10].includes(this.count))):d.type==="sink"&&(this.fx.plume(d.p),this.audio.sink())}this.t>=this.sim.time&&this.finish()}else this.state==="done"&&this.t>1.8&&(this.state="idle",this.boy.override=null,this.hud.setSkips(null))}finish(){this.endPos=this.stone.position.clone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.state="done",this.t=0;const t=this.count,e=t>this.best;e&&(this.best=t,localStorage.setItem("island.best",String(t)),this.hud.setBest(t)),t===0?this.hud.toast("扑通……石子沉下去了"):e?this.hud.pop("新纪录！",!0):t<3&&this.hud.toast("轻轻跳了几下，再试试吧"),(t>=5||e&&t>0)&&this.audio.chime(),this.onFinish?.(t,e)}cancel(){this.state="idle",this.boy.override=null,this.showArc(!1),this.freeStone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.hud.setCharge(null),this.hud.setSkips(null)}}function yl(s=-.08){const t=s*.5,e={Pelvis:[t,0,0],Spine:[s*.35,0,0],Chest:[s*.15,0,0],Neck:[-s*.45,0,0],Head:[-s*.4+.03,0,0]};return rn(e,"Thigh",-1.55-t,0,.08),rn(e,"Shin",1.48,0,0),rn(e,"Foot",.18,0,0),rn(e,"UpperArm",-.12-s,0,-.1),rn(e,"Forearm",-.55,0,-.12),rn(e,"Hand",.15,0,0),e}function m_(s,t){const e={...s},n=Math.sin(t*1.7),i=(r,a,l=0,c=0)=>{const h=s[r]||[0,0,0];e[r]=[h[0]+a,(h[1]||0)+l,(h[2]||0)+c,h[3]||0]};i("Chest",-n*.02),i("Spine",n*.008),i("Head",n*.01,Math.sin(t*.4)*.1);const o=Math.sin(t*2.1);return i("ShinL",-.12*Math.max(0,o)-.02),i("ShinR",-.12*Math.max(0,-o)-.02),i("FootL",.06*o),i("FootR",-.06*o),e}function id(){const s={Spine:[.25,0,0],Chest:[.1,0,0],Head:[-.2,0,0]};return s.ThighL=[-1.1,0,.1],s.ShinL=[1.2,0,0],s.ThighR=[-.3,0,-.05],s.ShinR=[.5,0,0],rn(s,"UpperArm",-.6,0,.15),rn(s,"Forearm",-.4,0,0),s}function g_(){const s={Spine:[.08,0,0],Head:[-.05,0,0]};return s.ThighL=[-1.5,.7,0,1.35],s.ThighR=[-1.62,-.7,0,-1.35],rn(s,"Shin",1.9,0,0),rn(s,"Foot",.5,0,0),rn(s,"UpperArm",-.4,0,-.05),rn(s,"Forearm",-.6,0,0),s}function x_(){const s={Neck:[.12,0,0],Head:[.08,0,0]};return rn(s,"UpperArm",0,0,-.2),rn(s,"Forearm",-.15,0,0),rn(s,"Thigh",-.04,0,.02),rn(s,"Shin",.06,0,0),rn(s,"Foot",.75,0,0),s}function v_(s){const t={Spine:[.05,0,0],Chest:[.04,0,0],Neck:[.1,0,0],Head:[.08,0,0]};return rn(t,"Thigh",-s,0,.04),rn(t,"Shin",.08,0,0),rn(t,"Foot",.3,0,0),rn(t,"UpperArm",.05,0,-.05),rn(t,"Forearm",-.25,0,0),t}const lo=s=>(s=Ft.clamp(s,0,1),s*s*(3-2*s)),Fa=s=>s==="Pelvis"||s.startsWith("Thigh"),sd=new L,Ml=s=>s==="Pelvis"||s==="Spine"||s==="Chest";function y_(s){s.updateMatrixWorld(!0);const t=s.getWorldPosition(new L),e=s.getWorldQuaternion(new Ne),n=new dn().setFromQuaternion(e,"YXZ").y,i=new de().compose(t,new Ne().setFromAxisAngle(new L(0,1,0),n),new L(1,1,1));return{pos:t,yaw:n,m:i,inv:i.clone().invert(),toWorld:o=>o.clone().applyMatrix4(i)}}class M_{constructor({boy:t,island:e,cabin:n,hud:i}){this.boy=t,this.island=e,this.cabin=n,this.hud=i,this.active=null,this.items=[],this.build()}build(){const{island:t,cabin:e}=this,n=(i,o,r,a,l,c={})=>{const h=y_(a),u=new vr(a,{cell:.01,floor:-1,matrix:h.inv}),f={id:i,label:o,kind:r,obj:a,space:l,f:h,field:u,...c};return this.items.push(f),f};n("bench","坐上长椅","seat",t.bench.holder,"island",{probe:.04,backrest:!0}),n("log","坐在原木上烤火","seat",t.log.holder,"island",{probe:0}),n("lounger","躺上沙滩椅","lounge",t.lounger.holder,"island"),n("chair","坐到书桌前","seat",e.chair,"cabin",{probe:.04,side:e.chairSide??-.5,backrest:!0}),n("bed","上床睡觉","bed",e.bed,"cabin");for(const i of t.expansion?.seats||[])n(i.id,i.label,"seat",i.obj,"island",{probe:i.probe,approachZ:i.approachZ});for(const i of this.items)this.solve(i);this.reset()}stage(t,e){const n=this.boy;n.root.position.copy(t.f.pos),n.root.rotation.set(0,t.f.yaw,0),n.pivot.position.copy(e.pos),n.pivot.rotation.set(e.tilt||0,e.yaw||0,0,"YXZ"),n.setPose(e.pose),n.root.updateMatrixWorld(!0)}localPoints(t,e){return this.boy.rig.points(e,this.boy.hatWorn).map(n=>(n.applyMatrix4(t.f.inv),n))}minY(t){let e=1/0;for(const n of t)e=Math.min(e,n.y);return e}solve(t){const e=this.boy;if(t.kind==="seat"){const n=c=>{let h=-1;for(let u=-.15;u<=.15;u+=.03)h=Math.max(h,t.field.at(u,c));return h},i=n(t.probe);let o=t.probe,r=t.probe;for(let c=t.probe;c<1;c+=.01){const h=n(c);if(Math.abs(h-i)<.05)o=c;else if(c-o>.08)break}for(let c=t.probe;c>-1;c-=.01){const h=n(c);if(h>i+.08)break;if(Math.abs(h-i)<.05)r=c;else if(r-c>.08)break}const a={pos:new L(0,i,0),pose:yl(t.backrest?-.12:.02),yaw:0},l=()=>{this.stage(t,a);const c=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.z+=o+(t.backrest?0:.025)-c.z,this.stage(t,a);const h=this.localPoints(t,Fa).filter(u=>u.z<o-.01&&u.z>r);a.pos.y+=i-.004-this.minY(h.length?h:this.localPoints(t,Fa)),this.stage(t,a);for(let u=0;u<10&&this.localPoints(t,d=>d.startsWith("Shin")||d.startsWith("Foot")).some(d=>d.z<o+.005&&d.y>i-.08&&d.y<i+.01);u++)a.pos.z+=.01,this.stage(t,a)};if(l(),t.backrest){const c=this.backrestProfile(t,i),h=()=>{let f=1/0;for(const d of this.localPoints(t,g=>g==="Spine"||g==="Chest"||g==="Pelvis")){const g=c(d.y);g!=null&&(f=Math.min(f,d.z-g))}return f};let u=-.12;for(let f=0;f<8;f++){const d=h();if(!isFinite(d)||Math.abs(d-.005)<.006)break;const g=Ft.clamp(u-d*2.2,-.3,.05);if(Math.abs(g-u)<1e-4)break;u=g,a.pose=yl(u),l()}t.backGap=h()}this.restHands(t,a),t.seat=a,t.back=r,t.seatY=i,t.front=o,t.approach=t.f.toWorld(t.approachZ!=null?new L(0,0,t.approachZ):t.side?new L(t.side,0,.05):new L(0,0,o+.32)),t.approach.y=(t.space==="cabin"?this.cabin:this.island).getTerrainHeight(t.approach.x,t.approach.z)}else t.kind==="lounge"?this.solveLounge(t):t.kind==="bed"&&this.solveBed(t)}backrestProfile(t,e){const n=new Map,i=new L;return t.obj.updateMatrixWorld(!0),t.obj.traverse(o=>{if(!o.isMesh)return;const r=new de().multiplyMatrices(t.f.inv,o.matrixWorld),a=o.geometry.attributes.position,l=o.geometry.index,c=l?l.count:a.count,h=new L,u=new L,f=new L,d=(g,x)=>x.fromBufferAttribute(a,l?l.getX(g):g).applyMatrix4(r);for(let g=0;g<c;g+=3){if(d(g,h),d(g+1,u),d(g+2,f),Math.max(h.y,u.y,f.y)<e+.04||Math.min(h.x,u.x,f.x)>.14||Math.max(h.x,u.x,f.x)<-.14)continue;const x=Math.min(12,Math.max(1,Math.ceil(Math.max(h.distanceTo(u),u.distanceTo(f),f.distanceTo(h))/.02)));for(let p=0;p<=x;p++)for(let m=0;m<=x-p;m++){if(i.copy(h).addScaledVector(sd.copy(u).sub(h),p/x).addScaledVector(sd.copy(f).sub(h),m/x),Math.abs(i.x)>.14||i.y<e+.04)continue;const v=Math.round(i.y/.02);n.set(v,Math.max(n.get(v)??-1/0,i.z))}}}),o=>{const r=Math.round(o/.02);let a=-1/0;for(let l=-1;l<=1;l++)n.has(r+l)&&(a=Math.max(a,n.get(r+l)));return isFinite(a)?a:null}}restHands(t,e){const n=this.boy.rig,i=new de;this.stage(t,e),i.copy(this.boy.pivot.matrixWorld).invert();const o=r=>n.bonePos(r).applyMatrix4(i);for(const[r,a]of[["L",1],["R",-1]]){const l=o("Thigh"+r),c=o("Shin"+r),h=l.clone().lerp(c,.75).add(new L(.01*a,.07,.02));let u=null,f=1/0;const d=(v,M,y,S)=>{const T={...e.pose,["UpperArm"+r]:[v,0,M*a],["Forearm"+r]:[y,0,S*a]};n.applyPose(T),this.boy.root.updateMatrixWorld(!0);const E=o("Hand"+r),_=o("Forearm"+r),b=E.distanceToSquared(h)+Math.max(0,.1-_.x*a)**2*4+Math.max(0,_.z-E.z)**2*2;b<f&&(f=b,u=[v,M,y,S])};for(let v=-.7;v<=.2;v+=.15)for(let M=-.3;M<=.1;M+=.1)for(let y=-1.2;y<=-.35;y+=.17)for(const S of[-.35,-.15])d(v,M,y,S);for(const v of[.08,.04]){const M=u;for(let y=0;y<4;y++)for(const S of[-v,v]){const T=[...M];T[y]+=S,d(...T)}}const[g,x,p,m]=u;e.pose["UpperArm"+r]=[g,0,x*a],e.pose["Forearm"+r]=[p,0,m*a],e.pose["Hand"+r]=[.2,0,0]}this.stage(t,e)}solveLounge(t){const e=this.boy,n=x=>{let p=-1;for(const m of[-.1,-.05,0,.05,.1])p=Math.max(p,t.field.at(m,x));return p},i=qe.lounger.length/1.92,o=.02*i,r=n(o),a=o-.4*i,l=Math.atan2(n(a)-r,o-a),c=-(Math.PI/2-l),h=o+.32*i,u=Math.atan2(r-n(h),h-o),f={pos:new L(0,r,o),tilt:c,pose:v_(l-u),yaw:0};this.stage(t,f);const d=e.rig.bonePos("Pelvis").applyMatrix4(t.f.inv);f.pos.y+=r+.08-d.y,f.pos.z+=o-d.z,this.stage(t,f);const g=x=>{let p=1/0;for(const m of this.localPoints(t,x)){const v=n(m.z);v>0&&(p=Math.min(p,m.y-v))}return p};f.pos.y-=g(x=>Ml(x))+.005,this.stage(t,f);for(let x=0;x<15;x++){const p=g(m=>m==="Head");if(Math.abs(p)<.006)break;f.pose.Neck[0]=Ft.clamp(f.pose.Neck[0]-p*3,-.1,.3),this.stage(t,f)}for(let x=0;x<15;x++){const p=g(v=>v.startsWith("Shin")||v.startsWith("Foot"));if(Math.abs(p)<.006)break;const m=Ft.clamp(f.pose.ThighL[0]+p*2.5,-1.2,.1);f.pose.ThighL[0]=m,f.pose.ThighR[0]=m,this.stage(t,f)}t.seat=f,t.approach=t.f.toWorld(new L(qe.lounger.width/2+.3,0,.2)),t.approach.y=this.island.getTerrainHeight(t.approach.x,t.approach.z)}solveBed(t){const e=this.boy,n=qe.bed,i=n.mattressTop;e.setBarefoot(!0),e.setHatWorn(!1);const o=n.width/2-.04,r=this.cabin.bedSide||1,a={pos:new L(r*(o-.1),i,.15),yaw:r*Math.PI/2,pose:yl(.02)};this.stage(t,a);const l=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.x+=r*(o+.05)-l.x,this.stage(t,a),a.pos.y+=i-this.minY(this.localPoints(t,Fa).filter(I=>I.x*r<o-.01)),this.stage(t,a),this.restHands(t,a);const c={pos:new L(0,i,-.05),yaw:0,pose:g_()};this.stage(t,c),c.pos.y+=i-this.minY(this.localPoints(t,I=>Fa(I)||I.startsWith("Shin")||I.startsWith("Foot")));const h=this.cabin.pillow,u=h.position.z,f={pos:new L(0,i,0),tilt:-Math.PI/2,yaw:0,pose:x_()};this.stage(t,f);const d=e.rig.bonePos("Head").applyMatrix4(t.f.inv);f.pos.z+=u+.1-d.z,this.stage(t,f),f.pos.y+=i-this.minY(this.localPoints(t,Ml))-.01,this.stage(t,f),f.pose.Neck=[.3,0,0],f.pose.Head=[.1,0,0],f.tilt=-Math.PI/2+.03,this.stage(t,f),f.pos.y+=i-.02-this.minY(this.localPoints(t,Ml)),this.stage(t,f);const g=this.localPoints(t,I=>I==="Head"),x=this.minY(g);let p=0,m=0;for(const I of g)I.y<x+.02&&(p+=I.z,m++);p/=m;const v=i-.02,M=x+.018;t.pillowRest={y:h.position.y,z:u,s:1},t.pillowPressed={y:(v+M)/2,z:p,s:(M-v)/.13};for(let I=0;I<15;I++){const k=this.minY(this.localPoints(t,B=>B.startsWith("Shin")||B.startsWith("Foot")))-(i-.005);if(Math.abs(k)<.005)break;f.pose.ThighL[0]+=k*2.5,f.pose.ThighR[0]+=k*2.5,this.stage(t,f)}t.edge=a,t.cross=c,t.seat=f;const y=this.localPoints(t,I=>I!=="Head"&&I!=="Neck"&&I!=="Root"),T=e.rig.bonePos("Chest").applyMatrix4(t.f.inv).z+.02,E=n.length/2-.08,_=.02,b=-.5,w=51,A=Math.ceil((E-T)/_)+1,C=new Float32Array(w*A);for(const I of y){const k=Math.round((I.x-b)/_),B=Math.round((I.z-T)/_);k<0||B<0||k>=w||B>=A||(C[B*w+k]=Math.max(C[B*w+k],I.y+.03))}const z=new Float32Array(w*A),P=i+.04;for(let I=0;I<A;I++)for(let k=0;k<w;k++){let B=P;for(let X=-9;X<=9;X++)for(let Q=-9;Q<=9;Q++){const rt=k+Q,xt=I+X;if(rt<0||xt<0||rt>=w||xt>=A)continue;const at=C[xt*w+rt];at&&(B=Math.max(B,at+.02-Math.max(0,Math.hypot(Q,X)-2)*.012))}z[I*w+k]=B}let q=z;for(let I=0;I<8;I++){const k=new Float32Array(w*A);for(let B=0;B<A;B++)for(let X=0;X<w;X++){let Q=0,rt=0;for(let xt=-2;xt<=2;xt++)for(let at=-2;at<=2;at++){const St=X+at,Nt=B+xt;St<0||Nt<0||St>=w||Nt>=A||(Q+=q[Nt*w+St],rt++)}k[B*w+X]=I<7?Math.max(Q/rt,C[B*w+X]+.01):Math.max(Q/rt,C[B*w+X])}q=k}t.quilt={z0:T,z1:E,at:(I,k)=>{const B=Ft.clamp((I-b)/_,0,w-1.001),X=Ft.clamp((k-T)/_,0,A-1.001),Q=Math.floor(B),rt=Math.floor(X),xt=B-Q,at=X-rt,St=rt*w+Q,Nt=(q[St]*(1-xt)+q[St+1]*xt)*(1-at)+(q[St+w]*(1-xt)+q[St+w+1]*xt)*at;return Math.max(Nt,C[Math.round(X)*w+Math.round(B)])}},t.approach=t.f.toWorld(new L(r*(n.width/2+.3),0,.15)),e.setHatWorn(!0),e.setBarefoot(!1)}reset(){this.active=null,this.undress(!1),this.boy.setEyesClosed(!1);const t=this.items.find(e=>e.kind==="bed");t?.pillowRest&&this.sleep(t,!1),this.cabin.foldQuilt(),this.boy.locked=!1}undress(t){const e=this.boy,n=this.cabin;e.setBarefoot(t),e.setHatWorn(!t),e.sandals.visible=t,e.hatProp.visible=t,t&&(e.sandals.position.copy(n.sandalAnchor),e.sandals.rotation.set(0,(n.yaw||0)+(n.bedSide||1)*Math.PI/2+.2,0),e.hatProp.position.copy(n.hatAnchor),e.hatProp.rotation.set(0,(n.yaw||0)+.4,0))}nearest(t){let e=null,n=1.1;for(const i of this.items){if(i.space!==t||Math.abs(i.approach.y-this.boy.position.y)>.6)continue;const o=Math.hypot(i.approach.x-this.boy.position.x,i.approach.z-this.boy.position.z);o<n&&(n=o,e=i)}return e}standStage(t){const e=t.approach.clone().applyMatrix4(t.f.inv),n=t.side?t.side<0?Math.PI/2:-Math.PI/2:t.kind==="seat"?0:t.kind==="bed"?(this.cabin.bedSide||1)*Math.PI/2:-Math.PI/2;return{pos:e,yaw:n,tilt:0,pose:ks(0)}}sequence(t){const e=this.standStage(t),n=(i,o,r)=>({pos:i.pos.clone().lerp(o.pos,.55).add(new L(0,.06,0)),yaw:o.yaw,tilt:(o.tilt||0)*.3,pose:r});return t.kind==="bed"?[{s:e,t:0},{s:e,t:.8,on:()=>this.undress(!0),off:()=>this.undress(!1)},{s:n(e,t.edge,id()),t:.6},{s:t.edge,t:.6},{s:t.cross,t:.9},{s:t.seat,t:1},{s:t.seat,t:.6,on:()=>this.sleep(t,!0),off:()=>this.sleep(t,!1)}]:[{s:e,t:0},{s:n(e,t.seat,id()),t:.55},{s:t.seat,t:.65}]}sleep(t,e){this.boy.setEyesClosed(e);const n=e?t.pillowPressed:t.pillowRest;this.cabin.pillow.position.y=n.y,this.cabin.pillow.position.z=n.z,this.cabin.pillow.scale.y=n.s,e?this.cabin.drapeQuilt(t.quilt.at,t.quilt.z0,t.quilt.z1):this.cabin.foldQuilt()}enter(t,e=!1){this.boy.locked=!0,this.boy.speed=0;const n=this.sequence(t);if(this.active={it:t,seq:n,i:0,t:0,dir:1},!e){const i={pos:this.boy.position.clone().applyMatrix4(t.f.inv),yaw:this.boy.yaw-t.f.yaw,tilt:0,pose:this.boy.pose};this.active.walk={from:i,t:0,d:Math.max(.25,i.pos.distanceTo(n[0].s.pos)/1.2)}}if(e){for(const i of n)i.on?.();this.active.i=n.length-1,this.stage(t,n[n.length-1].s)}}exit(){this.active&&this.active.dir===1&&this.active.i===this.active.seq.length-1&&(this.active.dir=-1)}toggle(t){if(this.active)return this.exit();const e=this.nearest(t);e&&this.enter(e)}update(t){const e=this.active;if(!e)return;const{seq:n,it:i}=e;if(e.walk){e.walk.t+=t/e.walk.d;const o=e.walk,r=n[0].s,a=Math.min(1,o.t),l=Math.hypot(r.pos.x-o.from.pos.x,r.pos.z-o.from.pos.z);if(l>.15){const c=Math.atan2(r.pos.x-o.from.pos.x,r.pos.z-o.from.pos.z),h=(m,v,M)=>{const y=Math.atan2(Math.sin(v-m),Math.cos(v-m));return m+y*M},u=a<.7?h(o.from.yaw,c,lo(a/.25)):h(c,r.yaw,lo((a-.7)/.3)),f=Math.sin(Math.min(1,a/.85)*Math.PI),d=o.from.pos.clone().lerp(r.pos,lo(a/.85)),g=i.space==="cabin"?this.cabin:this.island,x=i.f.toWorld(d);d.y=g.getTerrainHeight(x.x,x.z)-i.f.pos.y;const p=Si(ks(0),$h(a*l/.34%1,.34,Math.max(.01,f)),Math.min(1,f*2));this.stage(i,{pos:d,yaw:u,tilt:0,pose:p})}else this.lerpStage(i,o.from,r,lo(a));e.walk.t>=1&&(e.walk=null);return}if(e.dir===1&&e.i<n.length-1){const o=n[e.i].s,r=n[e.i+1];e.t+=t/r.t,this.lerpStage(i,o,r.s,lo(e.t)),e.t>=1&&(r.on?.(),e.i++,e.t=0)}else if(e.dir===-1){const o=n[e.i],r=n[e.i-1].s;if(e.t===0&&o.off?.(),e.t+=t/o.t,this.lerpStage(i,o.s,r,lo(e.t)),e.t>=1&&(e.i--,e.t=0,e.i===0)){const a=n[0].s;this.reset(),this.boy.place(i.approach.x,i.approach.y,i.approach.z,i.f.yaw+a.yaw)}}else{const o=n[e.i].s;e.rest=(e.rest||0)+t;const r=Math.sin(e.rest*1.1)*.015,a=o.pose.Chest||[0,0,0],l=i.kind==="seat"?m_(o.pose,e.rest):{...o.pose,Chest:[a[0]+r,a[1]||0,a[2]||0,a[3]||0]};this.stage(i,{...o,pose:l})}}lerpStage(t,e,n,i){let o=(n.yaw||0)-(e.yaw||0);o=Math.atan2(Math.sin(o),Math.cos(o)),this.stage(t,{pos:e.pos.clone().lerp(n.pos,i),yaw:(e.yaw||0)+o*i,tilt:(e.tilt||0)+((n.tilt||0)-(e.tilt||0))*i,pose:Si(e.pose,n.pose,i)})}focus(){return this.boy.rig.bonePos("Chest")}get(t){return this.items.find(e=>e.id===t)}}class __{constructor(){this.ctx=null,this.muted=!1,this.seaLevel=1,this.fireLevel=0}init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let c=0;c<n;c++)i[c]=Math.random()*2-1;const o=e.createBufferSource();o.buffer=this.noise,o.loop=!0;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=520,this.sea=e.createGain(),this.sea.gain.value=.12;const a=e.createOscillator();a.frequency.value=.11;const l=e.createGain();l.gain.value=.07,a.connect(l).connect(this.sea.gain),this.seaOut=e.createGain(),o.connect(r).connect(this.sea).connect(this.seaOut).connect(this.master),o.start(),a.start()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}burst(t,e,n,i="bandpass",o=1){const r=this.ctx;if(!r||this.muted)return;const a=r.createBufferSource();a.buffer=this.noise;const l=r.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=o;const c=r.createGain(),h=r.currentTime;c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+e),a.connect(l).connect(c).connect(this.master),a.start(h,Math.random()),a.stop(h+e+.02)}tone(t,e,n,i,o=0){const r=this.ctx;if(!r||this.muted)return;const a=r.createOscillator(),l=r.createGain(),c=r.currentTime+o;a.type="sine",a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+n),a.connect(l).connect(this.master),a.start(c),a.stop(c+n+.02)}skip(t){this.tone(500+t*45,1100+t*50,.09,.12),this.burst(1800,.18,.12,"bandpass",.8)}sink(){this.tone(320,120,.25,.14),this.burst(700,.5,.18,"lowpass")}step(t){this.burst(t?420:900,t?.07:.1,t?.08:.035,t?"bandpass":"lowpass",t?3:1)}chime(){[660,880,1100].forEach((t,e)=>this.tone(t,t,.5,.06,e*.09))}pickup(){[784,988,1175,1568].forEach((t,e)=>this.tone(t,t,.7,.05,e*.07))}paper(){this.burst(2600,.25,.06,"bandpass",.7),this.tone(523,523,.8,.04,.1),this.tone(784,784,.9,.035,.22)}bell(t=880,e=.07){for(const[n,i,o]of[[1,1,2.2],[2,.5,1.6],[2.76,.35,1.1],[5.4,.15,.6]])this.tone(t*n,t*n*.998,o,e*i)}buoy(){this.bell(1046,.06),setTimeout(()=>this.bell(1318,.05),160)}towerBell(){this.bell(392,.1),setTimeout(()=>this.bell(392,.07),700)}conch(){const t=this.ctx;if(!t||this.muted)return;const e=t.currentTime,n=t.createGain(),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=900,n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.35),n.gain.setValueAtTime(.09,e+1.1),n.gain.exponentialRampToValueAtTime(1e-4,e+1.9),i.connect(n).connect(this.master);for(const[o,r,a]of[[220,"sawtooth",.5],[330,"triangle",.6],[440,"sine",.3]]){const l=t.createOscillator(),c=t.createGain();l.type=r,l.frequency.setValueAtTime(o*.94,e),l.frequency.exponentialRampToValueAtTime(o,e+.4),c.gain.value=a,l.connect(c).connect(i),l.start(e),l.stop(e+2)}this.burst(600,1.2,.03,"bandpass",2)}crackle(){this.burst(500,.6,.12,"lowpass");for(let t=0;t<14;t++)setTimeout(()=>this.burst(1500+Math.random()*3e3,.03,.09,"highpass"),t*60+Math.random()*50)}update(t,e,n){this.ctx&&(this.seaOut.gain.value+=(e-this.seaOut.gain.value)*Math.min(1,t*2),n>.02&&Math.random()<t*9*n&&this.burst(1500+Math.random()*2500,.03,.05*n,"highpass"))}}const Cn=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n};class b_{constructor({times:t,onTime:e,onMute:n,onAction:i,onSkipToggle:o,onThrowStart:r,onThrowEnd:a}){this.root=Cn("div","hud"),this.title=Cn("div","title panel",'<h1>海岛打水漂</h1><p class="best"></p>'),this.best=this.title.querySelector(".best");const l=Cn("div","tools panel");this.timeBtns={};for(const[d,g]of Object.entries(t)){const x=Cn("button","",g.label);x.onclick=()=>{e(d),this.setTime(d),x.blur()},this.timeBtns[d]=x,l.append(x)}this.skipBtn=Cn("button","","打水漂"),this.skipBtn.onclick=()=>{this.skipBtn.classList.toggle("on",o()),this.skipBtn.blur()},this.muteBtn=Cn("button","","声音");let c=!1;this.muteBtn.onclick=()=>{c=!c,n(c),this.muteBtn.textContent=c?"静音":"声音",this.muteBtn.blur()},l.append(this.skipBtn,this.muteBtn);const h=Cn("div","bottom");this.charge=Cn("div","charge panel hidden",'<div class="charge-top"><span></span><b></b></div><div class="bar"><em class="sweet"></em><i></i></div><div class="charge-hint"></div>'),this.prompt=Cn("div","prompt panel hidden"),this.prompt.onclick=()=>i(),h.append(this.charge,this.prompt),this.skips=Cn("div","skips hidden"),this.pops=Cn("div","pops"),this.toastEl=Cn("div","toast panel hidden"),this.help=Cn("div","help panel",'WASD 移动 · Shift 跑步 · 空格 跳跃 · E 互动 · 长按F/投掷 打水漂<br><span class="help-sub">拖动 环视 · 滚轮 缩放 · 水边按住鼠标左键也可蓄力</span>'),this.throwBtn=Cn("button","desk-throw hidden","投掷");let u=null;this.throwBtn.addEventListener("pointerdown",d=>{d.preventDefault(),u=d.pointerId,this.throwBtn.setPointerCapture(d.pointerId),r?.()});const f=d=>{u===null||d.pointerId!==u||(u=null,a?.())};this.throwBtn.addEventListener("pointerup",f),this.throwBtn.addEventListener("pointercancel",f),this.throwBtn.addEventListener("lostpointercapture",f),this.root.append(this.title,l,h,this.skips,this.pops,this.toastEl,this.help,this.throwBtn),this.fade=Cn("div","fade"),document.body.append(this.root,this.fade)}setTime(t){for(const[e,n]of Object.entries(this.timeBtns))n.classList.toggle("on",e===t)}setThrow(t,e){this.throwBtn.classList.toggle("hidden",!t),this.throwBtn.classList.toggle("down",!!e)}setBest(t){this.best.textContent=`最高纪录 ${t} 次`}setPrompt(t,e){const n=e?`<kbd>${t}</kbd>${e}`:"";n!==this._p&&(this._p=n,this.prompt.innerHTML=n,this.prompt.classList.toggle("hidden",!e))}setCharge(t,e=0,n=!1){this.charge.classList.toggle("hidden",t==null),t!=null&&(this.charge.querySelector("span").textContent=`力度 ${Math.round(t*100)}% · 角度 ${Math.round(e*100)}%`,this.charge.querySelector("b").textContent=n?"最佳！":"",this.charge.classList.toggle("in-sweet",n),this.charge.querySelector("i").style.width=`${t*100}%`,this.charge.querySelector(".charge-hint").textContent=document.body.classList.contains("touch")?"拖动投掷键或摇杆瞄准 · 松手投出":"A/D 瞄准 · W/S 调角 · 松开投掷")}setSkips(t,e,n=!1){if(this.skips.classList.toggle("hidden",t==null||t===0),!t)return;const i=(e||"").replace(/^\d+ 跳/,"");this.skips.innerHTML=`${t}<small>跳${i}</small>`,this.skips.classList.toggle("great",t>=6),this.skips.classList.toggle("superb",t>=10),this.skips.classList.toggle("cheer",n);const o=n?[{transform:"translate(-50%, 18px) scale(.7)",opacity:.4},{transform:"translate(-50%, -8px) scale(1.3)",opacity:1,offset:.3},{transform:"translate(-50%, 0) scale(1)",opacity:1}]:[{transform:"translateX(-50%) scale(1.25)"},{transform:"translateX(-50%) scale(1)"}];this.skips.animate(o,{duration:n?700:260,easing:"ease-out"})}pop(t,e=!1){e||this.pops.querySelectorAll(".pop:not(.big)").forEach(i=>i.remove());const n=Cn("div","pop"+(e?" big":""),t);this.pops.append(n),setTimeout(()=>n.remove(),1600)}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),clearTimeout(this._tt),this._tt=setTimeout(()=>this.toastEl.classList.add("hidden"),2200)}setFade(t){this.fade.style.opacity=t?1:0}}function w_(s){const{boy:t,island:e,cabin:n,furniture:i,skip:o,orbit:r,ocean:a,hud:l}=s,c=(_,b,w)=>new L(_,b,w);function h(_="island"){o.cancel(),o.fx.clear(),s.prints.clear(),s.dust.clear(),t.speed=0,t.gaitAmt=0,t.jog=0,i.reset(),r.fixed=null,s.camera.fov=s.camera.aspect<1?68:50,s.camera.updateProjectionMatrix(),s.setSpace(_),s.setTime("morning"),l.toastEl.classList.add("hidden"),s.zones.add("grotto"),s.zones.add("meadow"),l.pops.replaceChildren(),t.setPose(ks(0)),t.face.force(null),t.face.timed=null,t.gesture=null,t.lookTarget=null,t.look.w=0,s.explore.reset(),s.life.reset(),e.fire.stoked=-99,s.atmo.call.at=-99,l.root.style.visibility=""}function u(_,b){r.fixed={pos:_,look:b},r.follow(b,0,!0)}function f(_=2){for(let b=0;b<_;b++)s.step(1/60);s.render()}function d(_){const b=i.get(_);return i.enter(b,!0),b}function g(_,b,w,A,C,z){t.place(_,e.getTerrainHeight(_,b),b,Math.atan2(w,A));const P=c(w,0,A).normalize();for(let q=0;q<C;q++)s.time+=1/60,t.update(1/60,P,e,z),s.prints.update(s.time),s.dust.update(1/60);return a.update(s.time,x(),t.position),P}const x=()=>s.camera,p=(_,b,w,A=!1)=>{for(let C=0;C<w;C++){const z=c(_-t.position.x,0,b-t.position.z);if(z.length()<.05)break;t.update(1/60,z.normalize(),e,A)}},m=c(0,1,0),v=(_,b,w)=>t.position.clone().add(c(_,b,w).applyAxisAngle(m,t.yaw));function M(_,b=1.2){h();const w=e.pierRect.z1-b;t.place(0,e.getTerrainHeight(0,w),w,0),o.begin(),o.t=_*1.4,s.step(0),o.showArc(!1),l.setCharge(null)}const y=(_,b,w)=>t.place(_,e.getTerrainHeight(_,b),b,w),S=(_,b,w)=>{const[A,C]=re.w(_,b);y(A,C,w)},T=(_,b,w=50)=>{s.camera.fov=w,s.camera.updateProjectionMatrix(),u(_,b),f(),l.setPrompt(null),l.toastEl.classList.add("hidden"),a.update(s.time,s.camera,b),s.render()},E={v11_cave(){h(),s.time=6.2,S(-3.05,.4,re.yaw+.8),T(re.v3(0,Xt.floor+1.45,Xt.v0+1.8),re.v3(.3,3.1,4),66)},v11_dock(){h(),s.time=2.1,S(-3.05,.2,re.yaw+.6),T(re.v3(-.4,3.1,-5.8),re.v3(-2.4,2.4,1.6),66)},v11_meadow(){h(),s.time=5,y(-4.6,-18,Math.PI*.8);const _=e.getTerrainHeight(-1,-14);T(c(-1,_+1.6,-14),c(-8,e.getTerrainHeight(-8,-22)+.8,-22),58)},v11_forest(){h(),s.time=5,y(-4.4,-17.6,Math.PI*.85);const _=e.getTerrainHeight(-1.2,-13.2);T(c(-1.2,_+3.4,-13.2),c(-6.5,8.6,-26),66)},v11_overview(){h(),s.time=5,y(0,8,0),T(c(22,22,38),c(4,6,-14),58)},v11_seat(){h(),s.time=3;const _=d("dockEdge");T(_.f.toWorld(c(1.8,1.6,1.6)),_.f.toWorld(c(0,.8,0)),50)},v11_bench(){h(),s.time=3;const _=d("oakBench");T(_.f.toWorld(c(1.6,1.3,2.2)),_.f.toWorld(c(0,.6,0)),50)},v11_beach(){h(),s.time=4,y(1.2,7.4,.4),T(c(-7.5,2.6,13.5),c(2.5,1,4.5),55)},v10_face(_="celebrate"){h(),s.setTime("morning"),t.place(1.2,e.getTerrainHeight(1.2,7.6),7.6,-.7),s.time=3,f(),t.setPose(ks(0)),t.face.force(_);const b=t.rig.bonePos("Head").add(c(0,.1,0));u(b.clone().add(v(.06,-.02,.62).sub(t.position)),b),a.update(s.time,s.camera,t.position),l.setPrompt(null),s.render()},v10_beach(){h(),t.place(0,e.getTerrainHeight(0,5),5,0);const _=s.life.crabs[0],b=s.life.crabs[1];_.frozen=b.frozen=!0,_.phase=1.2,b.phase=2.4,b.pos.set(_.pos.x-.3,0,_.pos.z-.22),_.yaw=.35,b.yaw=-.5;const w=_.pos.clone();w.y=e.terrain.at(w.x,w.z),u(w.clone().add(c(.05,.42,.78)),w.clone().add(c(0,0,.08))),f(),l.setPrompt(null)},v10_water(){h(),t.place(0,e.getTerrainHeight(0,5),5,0),s.time=4,u(c(-6.4,1.7,7.6),c(-9.6,-.15,11.2)),f(),l.setPrompt(null)},v10_explore(){h();const _=s.explore.bottles[0],b=_.pos.x+1,w=_.pos.z-.2;t.place(b,e.getTerrainHeight(b,w),w,-1.2),s.time=.55,u(_.pos.clone().add(c(.3,1.45,-2.4)),_.pos.clone().add(c(-.35,.15,2.2))),f()},v10_card(){E.v10_explore(),s.explore.read(s.explore.bottles[0]),l.setPrompt(null)},v10_pickup(){E.v10_explore();const _=s.explore.items[0];t.place(_.pos.x+.35,e.getTerrainHeight(_.pos.x+.35,_.pos.z),_.pos.z,0),s.explore.pick(_);for(let b=0;b<20;b++)s.step(1/60);u(t.position.clone().add(c(.3,.8,1.3)),t.position.clone().add(c(0,.4,0))),s.render()},v10_fire(){h();const _=e.campfire;t.place(_.x+1.3,e.getTerrainHeight(_.x+1.3,_.z),_.z,0),s.explore.stoke();for(let b=0;b<40;b++)s.step(1/60);u(c(_.x+.6,t.position.y+1.1,_.z+2.4),c(_.x+.6,t.position.y+.5,_.z)),s.render()},v10_bell(){h("lighthouse");const _=s.explore.bellPos;t.place(_.x,_.y,_.z,0),s.explore.ringBell();for(let w=0;w<30;w++)s.step(1/60);const b=e.gallery.at(3.6,2);b.y+=1,u(b,_.clone().add(c(0,.7,0))),s.render()},v10_bare(){E.v10_face("happy"),t.setBarefoot(!0),t.setHatWorn(!1),s.render()},v10_journal(){E.v10_explore();for(const _ of[0,1,4,6])s.explore.items[_].found=!0;s.explore.bottles[0].found=!0,s.explore.equip(s.explore.items[4],!0),s.explore.refresh(),s.explore.ui.openJournal()},v9_beach(){h(),t.place(-2.6,e.getTerrainHeight(-2.6,8.4),8.4,.6),s.time=4.6,u(c(-9.6,2.4,5.6),c(-1.2,1.3,11.6)),f(),l.setPrompt(null)},v9_chair(){h();const _=e.lounger;t.place(0,e.getTerrainHeight(0,4),4,0),s.time=5;const b=e.terrain.at(_.x,_.z),w=c(_.x-2.3,0,_.z+1.3);w.y=e.terrain.at(w.x,w.z)+1.15,u(w,c(_.x+.3,b+.4,_.z-.2)),f(),l.setPrompt(null)},v9_cabin(){h();const _=e.cabinLocal(-1.9,0,4.4);t.place(_.x,e.getTerrainHeight(_.x,_.z),_.z,n.yaw+.5),s.time=6;const b=e.cabinLocal(-3,0,8.4);b.y=Math.max(e.terrain.at(b.x,b.z),0)+1.9,u(b,e.cabinLocal(.3,1.2,1.4)),f(),l.setPrompt(null)},v9_dusk(){h(),s.setTime("dusk"),t.place(-1.5,e.getTerrainHeight(-1.5,8),8,-1.4),s.time=7,s.camera.fov=58,s.camera.updateProjectionMatrix(),u(c(15.5,6,17.5),c(-1.5,2.6,3)),f(),l.setPrompt(null)},v9_pier(){h();const _=e.pierRect.z1-1.6;t.place(-.25,e.getTerrainHeight(-.25,_),_,-2.5),s.time=3.4,u(c(-2.2,1.5,_-3.2),c(.4,.8,_+.5)),f(),l.setPrompt(null)},v8_throw(){E.v7_throw()},v8_noon(){E.v8_beach(),s.setTime("noon"),s.render()},v8_dusk(){E.v8_beach(),s.setTime("dusk"),s.render()},v8_throw30(){M(.3);const _=t.rig.bonePos("Chest").add(c(0,.08,0));u(_.clone().add(v(-.85,.12,.45).sub(t.position)),_),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_throwback(){M(.9);const _=t.rig.bonePos("Chest");u(_.clone().add(v(.9,.5,-1.4).sub(t.position)),_),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_beach(){h(),t.place(-3.2,e.getTerrainHeight(-3.2,8.6),8.6,.4),s.time=4.2,u(c(-9.8,2.6,6.2),c(-1.5,1,12)),f(),l.setPrompt(null)},v8_chair(){h();const _=e.lounger;t.place(0,e.getTerrainHeight(0,6),6,0),s.time=5;const b=e.terrain.at(_.x,_.z),w=c(_.x-2.8,0,_.z-.9);w.y=e.terrain.at(w.x,w.z)+1.45,u(w,c(_.x+2,b+.45,_.z+1.7)),f(),l.setPrompt(null)},v8_cabin(){h();const _=e.cabinLocal(-1.2,0,4.6);t.place(_.x,e.getTerrainHeight(_.x,_.z),_.z,n.yaw+.4),s.time=6;const b=e.cabinLocal(-4,0,7.8);b.y=Math.max(e.terrain.at(b.x,b.z),0)+2,u(b,e.cabinLocal(.3,1.5,.8)),f(),l.setPrompt(null)},v7_walk(){h();const _=g(-6.6,8.7,1,0,45,!0);for(let w=0;w<80&&Math.abs(t.phase-.02)>.02;w++)s.time+=1/120,t.update(1/120,_,e,!0),s.prints.update(s.time);s.dust.clear();const b=t.rig.bonePos("Chest").add(c(0,.06,0));u(b.clone().add(v(-.95,.18,.35).sub(t.position)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_wide(){h();const _=e.pierRect.z1-1.6;t.place(0,e.getTerrainHeight(0,_),_,0),t.jump();for(let w=0;w<18;w++)t.update(1/60,c(0,0,0),e,!1);const b=t.rig.bonePos("Chest").add(c(0,.08,0));u(b.clone().add(v(-.6,.1,.85).sub(t.position)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_cabin(){E.v5_head()},v7_throw(){M(.9);const _=t.rig.bonePos("Chest").add(c(0,.08,0));u(_.clone().add(v(-.85,.12,.45).sub(t.position)),_),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_head(){h("cabin");const _=d("bed");i.sleep(_,!1),i.active.i=3,i.active.t=0,i.stage(_,_.edge),f(1),i.stage(_,_.edge),t.root.updateMatrixWorld(!0);const b=t.rig.bonePos("Head").add(c(0,.1,0)),w=t.root.rotation.y+t.pivot.rotation.y+1.15;u(b.clone().add(c(Math.sin(w)*.85,.06,Math.cos(w)*.85)),b),s.render(),l.setPrompt(null)},v5_pier(){h();const _=e.pierPosts[e.pierPosts.length-2];t.place(0,e.getTerrainHeight(0,_.z),_.z,Math.sign(_.x)*Math.PI/2);for(let w=0;w<120;w++)t.update(1/60,c(Math.sign(_.x),0,0),e,!1);for(let w=0;w<40;w++)t.update(1/60,c(0,0,0),e,!1);const b=t.position.clone().lerp(c(_.x,t.position.y,_.z),.4).add(c(0,.45,0));u(b.clone().add(c(-Math.sign(_.x)*.4,.45,-1.6)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_low(){M(.25),u(v(-1.45,.7,.45),v(-.05,.48,-.03)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_high(){M(.9),u(v(-1.3,.68,.42),v(-.1,.5,-.06)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_follow(){h(),t.place(-6.5,e.getTerrainHeight(-6.5,9.6),9.6,0);const _=o.forced;for(o.forced=!0,o.begin(),o.forced=_,o.t=.85*1.4,s.step(0),o.release();o.state==="throw";)s.step(1/120);for(;o.t<.1;)s.step(1/120);l.setSkips(null),u(v(-2,1.15,1.25),v(-.1,.42,.85)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_porch(){h();const _=e.cabinLocal(.19,0,3.9),b=e.cabinLocal(.19,0,2);t.place(_.x,e.getTerrainHeight(_.x,_.z),_.z,n.yaw+Math.PI),p(b.x,b.z,240);for(let w=0;w<40;w++)t.update(1/60,c(0,0,0),e,!1);t.place(t.position.x,t.position.y,t.position.z,n.yaw+.3);for(let w=0;w<30;w++)t.update(1/60,c(0,0,0),e,!1);u(e.cabinLocal(1.6,2.3,6.4),e.cabinLocal(.1,1.2,2.1)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_jump(){h();const _=e.log,b=_.x,w=_.z,A=b+Math.sin(_.yaw)*.75,C=w+Math.cos(_.yaw)*.75;t.place(A,e.getTerrainHeight(A,C),C,_.yaw+Math.PI),t.speed=1,t.jump();for(let P=0;P<100;P++){const q=c(b-t.position.x,0,w-t.position.z);t.update(1/60,q.length()>.05?q.normalize():c(0,0,0),e,!1)}t.place(t.position.x,t.position.y,t.position.z,_.yaw+.5);for(let P=0;P<30;P++)t.update(1/60,c(0,0,0),e,!1);const z=t.position.clone();u(z.clone().add(c(.9,.75,2.3)),z.clone().add(c(0,.3,0))),a.update(s.time,s.camera,z),s.render(),l.setPrompt(null)},v4_inside(){h("cabin");const _=n.toWorld(c(.05,0,1.25));t.place(_.x,_.y,_.z,n.yaw+.7),s.camera.fov=60,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.4,.6)),n.toWorld(c(.6,1.2,1.87))),f(),l.setPrompt(null)},v4_outside(){h(),s.camera.fov=55,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-3,1.8,.6)),n.toWorld(c(0,.7,-.6))),f(),l.setPrompt(null)},v4_lighthouse(){h("lighthouse");const _=e.gallery,b=_.at(1.25,.6);t.place(b.x,b.y,b.z,_.doorYaw+.6);const w=_.at(3.6,1.5);w.y+=1.7;const A=b.clone().add(c(.6,.2,1.2));u(w,A),f(),l.setPrompt(null)},v4_grass(){h();const _=e.terrain;u(c(1.2,_.at(1.2,2.6)+.75,2.6),c(3.2,_.at(3.2,4.6)-.2,4.8)),f(),l.setPrompt(null)},v4_walk(){h();const _=g(-6.4,8.6,1,0,60,!1);for(let w=0;w<80&&Math.abs(t.phase-.04)>.015;w++)s.time+=1/120,t.update(1/120,_,e,!1),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.7,.65,1.7)),b.clone().add(c(0,.55,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_shore(){h(),t.place(0,e.getTerrainHeight(0,6),6,0),s.time=3.1,u(c(-6.2,2.3,5.4),c(-9.6,0,8.6)),f(1),l.setPrompt(null)},v3_run(){h();const _=g(-6.6,8.7,1,0,45,!0);for(let w=0;w<40&&(t.phase+.5)%.5>.04;w++)s.time+=1/120,t.update(1/120,_,e,!0),s.dust.update(1/120),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.45,.7,1.75)),b.clone().add(c(-.15,.52,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_jump(){h();const _=-7,b=8.6;t.place(_,e.getTerrainHeight(_,b),b,.9),t.jump();for(let A=0;A<17;A++)t.update(1/60,c(0,0,0),e,!1);const w=t.position.clone();u(c(w.x+2.3,t.groundY+1.05,w.z+.9),c(w.x,t.groundY+.95,w.z)),a.update(s.time,s.camera,w),s.render(),l.setPrompt(null)},v3_bench(){h();const _=d("bench");u(_.f.toWorld(c(.85,.8,1.55)),_.f.toWorld(c(0,.48,0))),f(),l.setPrompt(null)},v3_cabin(){h("cabin"),s.camera.fov=78,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.8,-1.6)),n.toWorld(c(-.8,1.4,1.6))),f(),l.setPrompt(null)},dusk_overview(){h(),s.setTime("dusk");const _=i.get("log");t.place(_.approach.x+.2,e.getTerrainHeight(_.approach.x+.2,_.approach.z+1.2),_.approach.z+1.2,.6),u(c(17,7.2,19),c(-2.5,3.4,.5)),s.time=3.2,f(),s.atmo.beacon.rotation.y=1.1,s.render(),l.setPrompt(null)},skip_charge(){h();const _=e.pierRect.z1-.6;for(t.place(0,e.getTerrainHeight(0,_),_,0),o.begin();o.power<.8;)s.step(1/60);u(c(-2.3,t.position.y+1.45,_-1.6),c(.1,.55,_+2.6)),s.step(0),s.render()},skip_splash(){h();const _=e.pierRect.z1-.6;t.place(0,e.getTerrainHeight(0,_),_,0),o.begin(),o.power=.8,o.angle=.2,o.release(),o.launch();const b=o.events.filter(z=>z.type==="skip"),w=b[5].t+(b[6].t-b[5].t)*.6;for(;o.t<w;)s.step(1/120);const A=b[5].p,C=b[4].p;u(c(C.x-3,1.8,C.z-2.2),c(A.x-.1,.25,A.z-.9)),s.render()},cabin_cozy(){h("cabin"),d("bed"),s.camera.fov=64,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-.5,1.9,1.6)),n.toWorld(c(.6,.7,-1))),f()},cabin_paintings(){h("cabin"),d("bed"),s.camera.fov=66,s.camera.updateProjectionMatrix(),u(n.toWorld(c(0,1.6,1.6)),n.toWorld(c(0,1.2,-1.2))),f(),l.setPrompt(null)},footprints_fireflies(){h(),s.setTime("dusk");const _=-6.2,b=9;t.place(_,e.getTerrainHeight(_,b),b,Math.atan2(-.3,-.95));const w=c(-.3,0,-.95).normalize();for(let C=0;C<150;C++)s.time+=1/60,t.update(1/60,w,e,!1),s.prints.update(s.time);const A=t.position.clone();u(A.clone().add(c(-1.6,1.6,2.6)),A.clone().add(c(.3,.5,-.4))),f(1),l.setPrompt(null)},overview(){h(),t.place(.4,e.getTerrainHeight(.4,9),9,.3),u(c(14,7.5,25),c(0,2.6,1)),f()},skipping(){h();const _=e.pierRect.z1-.35;t.place(0,e.getTerrainHeight(0,_),_,0),o.begin(),o.power=.6,o.angle=.2,o.release(),o.launch();const b=o.events.filter(C=>C.type==="skip"),w=b[2].t+.08;for(;o.t<w;)s.step(1/60);const A=b[1].p;u(c(-1.6,t.position.y+1.7,_-2.8),c(.15,.3,(_+A.z)/2+.3)),s.render()},barefoot_closeup(){h("cabin");const _=i.get("bed");for(t.place(_.approach.x,_.approach.y,_.approach.z,_.f.yaw+Math.PI/2),i.enter(_);i.active.i<1;)i.update(1/60);i.active.t=0;const w=_.approach.clone().clone().lerp(n.sandalAnchor,.5);u(w.clone().add(c(.75*n.bedSide,.38,.55).applyAxisAngle(c(0,1,0),n.yaw)),w.clone().add(c(0,.06,0))),f()},bed_sleep_closeup(){h("cabin"),d("bed");const _=c(0,1,0),b=t.rig.bonePos("Head").add(c(0,.1,-.08).applyAxisAngle(_,n.yaw));u(b.clone().add(c(.18,.62,.32).applyAxisAngle(_,n.yaw)),b),f()},bed_sleep_full(){h("cabin");const _=d("bed"),b=_.f.toWorld(c(.3,.45,-.1));u(_.f.toWorld(c(1.9*n.bedSide,1.8,1.4)),b),f()},lounger(){h();const _=d("lounger");u(_.f.toWorld(c(1.7,1.15,1.3)),_.f.toWorld(c(0,.45,0))),f()},bench(){h();const b=d("bench").f.pos,w=e.campfire.holder.position,A=b.clone().addScaledVector(b.clone().sub(w).setY(0).normalize(),2.2).add(c(0,1,1.3));u(A,b.clone().lerp(w,.18).add(c(0,.5,0))),f()},campfire(){h();const _=d("log");u(_.f.toWorld(c(2.3,1.2,1.9)),_.f.toWorld(c(0,.4,.8))),f()},chair(){h("cabin");const _=d("chair");u(_.f.toWorld(c(1.3,.95,-.5)),_.f.toWorld(c(0,.4,.1))),f()}};window.__ISLAND_QA__={ready:!0,shots:Object.keys(E),shot(_){return s.paused=!0,E[_](),_},resume(){h(),s.paused=!1},game:s}}function S_(s,t){const e=new ue;e.name="mountains",s.add(e);const n=new Le({uniforms:{...t},fog:!1,side:we,vertexShader:`attribute float aH; attribute float aL; varying float vH; varying float vL; varying vec3 vN; varying vec3 vW;
      void main(){ vH = aH; vL = aL; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform vec3 uHaze, uLand, uLit, uSun; uniform float uDusk; varying float vH; varying float vL; varying vec3 vN; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec3 N = normalize(vN);
        vec3 L = normalize(vec3(uSun.x, max(uSun.y, .35), uSun.z));
        float lit = smoothstep(-.2, .6, dot(N, L));
        float nz = n(vW.xz * .08 + vW.y * .05) * .6 + n(vW.xy * .2) * .4;
        vec3 rock = mix(vec3(.08, .12, .22) * mix(1., .7, uDusk), vec3(.18, .26, .44) + uLit * .05, lit);
        rock *= .85 + .3 * nz;
        rock = mix(rock, vec3(.1, .18, .14) * mix(1., .5, uDusk), (1. - smoothstep(.1, .4, vH)) * .6);
        float snow = smoothstep(.6, .68, vH + (nz - .5) * .3 + N.y * .06);
        vec3 snowC = mix(vec3(.32, .4, .6), mix(vec3(.85), uLit, .3), lit);
        vec3 c = mix(rock, snowC, snow);
        float haze = clamp(.18 + vL * .2 + (1. - smoothstep(0., .35, vH)) * .5, 0., .85);
        c = mix(c, mix(uHaze, vec3(.45, .62, .85), .35 * (1. - uDusk)), haze);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=(o,r,a,l,c,h,u)=>{const g=[],x=[],p=[],m=[],v=[];for(let S=0;S<9;S++)v.push([o+(r-o)*((S+.5+(Ti(S,c)-.5)*.6)/9),.55+Ti(S*3.1,c+4)*.6,.08+Ti(S,c+9)*.08]);for(let S=0;S<=16;S++)for(let T=0;T<=180;T++){const E=T/180,_=Te(o,r,E),b=S/16,w=Math.pow(Math.sin(E*Math.PI),.6);let A=0;for(const[B,X,Q]of v)A=Math.max(A,X*Math.max(0,1-Math.abs(_-B)/(Q*1.6)));const C=.35+.3*Xn(_*6+c,c,3),z=Math.max(A,C*.8),P=Math.sin(b*Math.PI),q=(Xn(_*30+c,b*4,3)-.5)*.3+Math.abs(Ti(_*60+c,b*6)-.5)*-.12,I=Math.max(0,l*w*(z+q)*Math.pow(P,.8)),k=a+(b-.5)*h;if(g.push(Math.sin(_)*k,I-2,Math.cos(_)*k),x.push(I/l),p.push(u),T<180&&S<16){const B=S*181+T;m.push(B,B+180+1,B+1,B+1,B+180+1,B+180+2)}}const M=new Re;M.setAttribute("position",new se(g,3)),M.setAttribute("aH",new se(x,1)),M.setAttribute("aL",new se(p,1)),M.setIndex(m),M.computeVertexNormals();const y=new Ot(M,n);y.frustumCulled=!1,y.renderOrder=-9,e.add(y)};return i(Math.PI-.5,Math.PI+1.3,230,70,3,70,.5),i(Math.PI-.6,Math.PI+1.2,190,36,8,50,.1),e}let yh=77;const cn=()=>(yh=yh*16807%2147483647)/2147483647;function T_(){const n=new Uint8Array(2097152),i=(l,c)=>{const h=Math.sin(l*127.1+c*311.7)*43758.5453;return h-Math.floor(h)},o=(l,c)=>{const h=Math.floor(l),u=Math.floor(c);let f=l-h,d=c-u;f=f*f*(3-2*f),d=d*d*(3-2*d);const g=i(h,u),x=i(h+1,u),p=i(h,u+1),m=i(h+1,u+1);return g+(x-g)*f+(p-g)*d+(g-x-p+m)*f*d},r=(l,c)=>o(l,c)*.5+o(l*2.1+5,c*2.1)*.28+o(l*4.3+9,c*4.3)*.15+o(l*8.7,c*8.7+3)*.07;for(let l=0;l<4;l++){const c=[];for(let m=0;m<10;m++)c.push({x:.3+m*.155,y:.2+cn()*.03,r:.15+cn()*.04});const h=2+l%2;for(let m=0;m<h;m++){const v=.55+(m+.2+cn()*.6)/h*1,M=.5+cn()*.25;for(let y=0;y<8;y++){const S=y/7;c.push({x:v+(cn()-.5)*.3*(1-S*.5),y:.22+S*(M-.22),r:.17-S*.07+cn()*.03})}}const u=c.slice();for(let m=0;m<26;m++){const v=u[Math.floor(cn()*u.length)],M=cn()*Math.PI;c.push({x:v.x+Math.cos(M)*v.r*.55,y:Math.max(.16,v.y+Math.sin(M)*v.r*.55),r:v.r*(.55+cn()*.3)})}const f=new Float32Array(512*256),d=new Float32Array(512*256),g=new Float32Array(512*256),x=new Float32Array(512*256);for(const m of c){const v=m.x/2*512,M=(1-m.y)*256,y=m.r*256,S=cn()*.03+(1-m.y)*.06,T=Math.max(0,Math.floor(v-y)),E=Math.min(511,Math.ceil(v+y)),_=Math.max(0,Math.floor(M-y)),b=Math.min(255,Math.ceil(M+y));for(let w=_;w<=b;w++)for(let A=T;A<=E;A++){const C=(A-v)/y,z=(w-M)/y,P=C*C+z*z;if(P>=1)continue;const q=Math.sqrt(1-P),I=q*m.r+S*q,k=w*512+A,B=.06,X=I-f[k],Q=Ft.clamp(.5+X/(2*B),0,1);d[k]+=(C-d[k])*Q,g[k]+=(-z-g[k])*Q,x[k]+=(q-x[k])*Q;const rt=Math.max(B-Math.abs(X),0)/B;f[k]=Math.max(f[k],I)+rt*rt*B*.25}}const p=(m,v)=>f[Math.min(255,Math.max(0,v))*512+Math.min(511,Math.max(0,m))];for(let m=0;m<256;m++)for(let v=0;v<512;v++){const M=m*512+v,y=(l*256+m)*512+v,S=1-m/256,T=f[M],E=r(v/26+l*11,m/26),_=Math.hypot(d[M],g[M],x[M])||1,b=(d[M]*-.45+g[M]*.8+x[M]*.4)/_;let w=0;for(let k=1;k<=4;k++)w+=Math.max(0,p(v-k*5,m-k*9)-T);const A=Math.min(.25,w*1.2),C=Ft.clamp(b*.6+.4-A,0,1),z=Ft.clamp(C*.5+Ft.smoothstep(S,.1,.7)*.52+(E-.5)*.2,0,1),P=Ft.smoothstep(T+(E-.5)*.03,0,.045),q=Ft.smoothstep(S,.06,.22),I=Ft.smoothstep(Math.min(v,511-v),0,30)*Ft.smoothstep(m,0,16);n[y*4]=z*255,n[y*4+1]=(1-Ft.smoothstep(T,0,.05))*Ft.clamp(g[M]*1.5+.2,0,1)*255,n[y*4+3]=(T>0?P:0)*q*I*255}}const a=new zo(n,512,256*4,On);return a.magFilter=In,a.minFilter=Ui,a.generateMipmaps=!0,a.needsUpdate=!0,a}function E_(s,t,e){const i=[],o=[],r=[];for(let l=0;l<=96;l++){const c=l/96,h=(c-.5)*s,u=Math.pow(Math.sin(c*Math.PI),.8),f=.55+.3*Math.sin(c*7+e)+.12*Math.sin(c*17+e*2)+.05*Math.sin(c*41+e),d=t*u*Math.max(.15,f);if(i.push(h,-1.5,0,h,d,0),r.push(c,0,c,1),l<96){const g=l*2;o.push(g,g+2,g+1,g+1,g+2,g+3)}}const a=new Re;return a.setAttribute("position",new se(i,3)),a.setAttribute("uv",new se(r,2)),a.setIndex(o),a}function A_(s){yh=77;const t=new ue;t.name="horizon",s.add(t);const e={uLit:{value:new Et},uShade:{value:new Et},uRim:{value:new Et},uHaze:{value:new Et},uLand:{value:new Et},uDusk:{value:0},uSun:{value:new L(0,1,0)},map:{value:T_()}},n=[],i=(C,z,P,q,I,k,B)=>n.push({az:C,r:z,y:P,w:q,h:I,v:k,flip:B});for(let C=0;C<12;C++){const z=C/12*Math.PI*2+cn()*.25,P=140+cn()*80;i(z,300+cn()*30,4+cn()*8,P,P*(.4+cn()*.1),C%4,cn()<.5)}for(let C=0;C<6;C++){const z=C/6*Math.PI*2+.3+cn()*.3,P=90+cn()*50;i(z,270+cn()*20,38+cn()*18,P,P*.42,(C+2)%4,cn()<.5)}n.sort((C,z)=>z.r-C.r);const o=[],r=[],a=[],l=[];n.forEach((C,z)=>{const P=Math.sin(C.az)*C.r,q=Math.cos(C.az)*C.r,I=Math.cos(C.az),k=-Math.sin(C.az),B=[[-.5,0],[.5,0],[-.5,1],[.5,1]];for(const[Q,rt]of B){o.push(P+I*Q*C.w,C.y+rt*C.h,q+k*Q*C.w);const xt=C.flip?.5-Q:Q+.5;r.push(xt,(C.v+(1-rt))/4),l.push(P,C.y+C.h*.5,q)}const X=z*4;a.push(X,X+1,X+2,X+2,X+1,X+3)});const c=new Re;c.setAttribute("position",new se(o,3)),c.setAttribute("uv",new se(r,2)),c.setAttribute("aC",new se(l,3)),c.setIndex(a);const h=new Le({uniforms:e,transparent:!0,depthWrite:!1,side:we,fog:!1,vertexShader:`attribute vec3 aC; varying vec2 vUv; varying vec3 vW; varying vec3 vC;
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
      }`}),u=new Ot(c,h);u.renderOrder=-8,u.frustumCulled=!1;const f=new ue;f.add(u),t.add(f);const d=new Le({uniforms:e,transparent:!0,depthWrite:!1,side:we,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uLand, uHaze, uLit; varying vec2 vUv;
      void main(){
        vec3 c = mix(uHaze, uLand, smoothstep(.0, .7, vUv.y) * .7);
        c = mix(c, uLit, smoothstep(.85, 1., vUv.y) * .12);
        float a = smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x);
        gl_FragColor = vec4(c, a * .9);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),g=[];for(const[C,z,P,q,I]of[[.55,270,150,16,1.3],[1.35,290,110,11,4.1],[-1.9,280,130,13,2.2]]){const k=new Ot(E_(P,q,I),d);k.position.set(Math.sin(C)*z,0,Math.cos(C)*z),k.rotation.y=C,k.renderOrder=1,k.frustumCulled=!1,t.add(k),g.push(k)}const x=S_(t,e),p=new ue,m=new Ze({color:16775920,side:we,fog:!1,transparent:!0,opacity:.92,depthWrite:!1}),v=new Ze({color:9071192,fog:!1,transparent:!0,opacity:.85,depthWrite:!1}),M=new Ot(new Ye(1,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),v);M.scale.set(2.6,.8,.8),M.position.y=.55,p.add(M);const y=new Ot(new He(.06,.08,6.5,5),v);y.position.y=3.6,p.add(y);const S=C=>{const z=new Bs;return z.moveTo(...C[0]),z.quadraticCurveTo(...C[1],...C[2]),z.lineTo(...C[3]),z.closePath(),new Gr(z,8)},T=new Ot(S([[.1,1.1],[1.6,3.6],[.1,6.7],[2.4,1.1]]),m),E=new Ot(S([[-.15,1],[-1.2,3.4],[-.15,6],[-2.3,1]]),m);p.add(T,E),p.traverse(C=>{C.isMesh&&(C.renderOrder=2,C.frustumCulled=!1)});const _=1.02,b=95;p.scale.setScalar(1.15),t.add(p);function w(C){const z=yc[C],P=C==="dusk";e.uDusk.value=P?1:0,e.uSun.value.set(...z.sun).normalize(),e.uHaze.value.set(z.horizon),P?(e.uLit.value.setRGB(1.35,.58,.36),e.uShade.value.setRGB(.3,.2,.4),e.uRim.value.setRGB(1.3,.7,.35),e.uLand.value.setRGB(.3,.2,.36),m.color.setRGB(1.1,.72,.55),v.color.setRGB(.25,.16,.2)):C==="noon"?(e.uLit.value.setRGB(1.25,1.24,1.2),e.uShade.value.setRGB(.55,.64,.86),e.uRim.value.setRGB(.9,.9,.85),e.uLand.value.setRGB(.3,.45,.6),m.color.setRGB(1.2,1.2,1.18),v.color.setRGB(.35,.3,.3)):(e.uLit.value.setRGB(1.4,1.2,.95),e.uShade.value.setRGB(.52,.56,.82),e.uRim.value.setRGB(1.1,.9,.6),e.uLand.value.setRGB(.38,.46,.62),m.color.setRGB(1.25,1.15,1),v.color.setRGB(.4,.32,.3))}function A(C,z){z&&f.position.set(z.position.x*.9,0,z.position.z*.9),f.rotation.y=C*.0015;const P=_+Math.sin(C*.01)*.05;p.position.set(Math.sin(P)*b,.05+Math.sin(C*.9)*.08,Math.cos(P)*b),p.rotation.set(0,P+.5,Math.sin(C*.7)*.03)}return w("morning"),{group:t,boat:p,lands:g,cloudMesh:u,mountains:x,setTime:w,update:A}}function C_(){const s=new ue,t=new Pe({color:16513266,roughness:.8,side:we,emissive:3815994}),e=new Pe({color:9279651,roughness:.8,side:we,emissive:2236962}),n=new Ot(new Ye(.1,10,8),t);n.scale.set(.8,.7,2.6),s.add(n);const i=new Ot(new Ye(.065,8,6),t);i.position.set(0,.04,.24),s.add(i);const o=new Ot(new Dr(.02,.08,6).rotateX(Math.PI/2),new Pe({color:15245376}));o.position.set(0,.03,.33),s.add(o);const r=new Ot(new Dr(.07,.18,4).rotateX(-Math.PI/2),t);r.scale.y=.3,r.position.z=-.3,s.add(r);const a=(c,h,u)=>{const f=new Bs;return f.moveTo(0,h*.5),f.lineTo(c,u*.4),f.lineTo(c,-u*.6),f.lineTo(0,-h*.5),new Gr(f).rotateX(Math.PI/2)},l=[];for(const c of[-1,1]){const h=new ue;h.position.set(c*.05,.02,.03),h.scale.x=c,s.add(h);const u=new ue,f=new Ot(a(.32,.2,.15),t);u.add(f);const d=new ue;d.position.x=.32,u.add(d),d.add(new Ot(a(.3,.15,.04),e)),h.add(u),l.push({root:u,tip:d})}return s.scale.setScalar(1.25),{g:s,wings:l}}function R_(){return new Le({uniforms:{uA:{value:0}},transparent:!0,depthWrite:!1,blending:en,side:we,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along = 1.-vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.1);
        float a = pow(1.-along, 1.4) * smoothstep(0., .04, along) * edge * uA;
        gl_FragColor = vec4(vec3(1., .82, .5) * a, a); }`})}function P_(s){const t=new ue;s.group.add(t);const e=Xr(),n=A_(t),i=[];[[2,4,9,11.5,.12],[-3,0,12,13,-.1],[4,14,8,8.5,.14],[-6,12,10,10,.11],[-2,-8,6,11,-.12],[10,20,9,7.5,-.1]].forEach(([X,Q,rt,xt,at],St)=>{const Nt=C_();t.add(Nt.g),i.push({...Nt,cx:X,cz:Q,r:rt,y:xt,sp:at,ph:St*1.7})});const r=s.props.lighthouse,a=new ue;a.position.set(r.x,r.holder.position.y+6.55,r.z),t.add(a);const l=R_();for(const X of[0,Math.PI]){const rt=new He(.18,2.6,22,32,1,!0);rt.translate(0,-22/2,0),rt.rotateZ(Math.PI/2);const xt=new Ot(rt,l);xt.rotation.y=X,xt.rotation.z=-.06,xt.renderOrder=5,a.add(xt)}const c=new pi(new Pi({map:e,color:16760944,transparent:!0,blending:en,depthWrite:!1,opacity:0}));c.position.copy(a.position),c.scale.setScalar(3.6),c.renderOrder=7,t.add(c);const h=new Ot(new He(.62,.62,.7,16,1,!0),new Ze({color:16760944,transparent:!0,opacity:.85,blending:en,depthWrite:!1,side:we,fog:!1,toneMapped:!1}));h.position.copy(a.position),h.renderOrder=6,t.add(h);const u=s.props.wooden_cabin,f=new Pi({map:e,color:16752704,transparent:!0,opacity:0,blending:en,depthWrite:!1}),d=new pi(f);d.position.set(-1.216*ye,1.9*ye,1.2*ye),d.scale.setScalar(.9),u.holder.add(d);const g=new Ns(16754768,0,6,1.5);g.position.set(.1*ye,1.8*ye,1.9*ye),u.holder.add(g);const x=[];let p=91;const m=()=>(p=p*16807%2147483647)/2147483647,v=(X,Q,rt,xt)=>{for(let at=0,St=0;at<xt&&St<xt*6;St++){const Nt=m()*Math.PI*2,nt=.5+m()*rt,Z=X+Math.cos(Nt)*nt,ct=Q+Math.sin(Nt)*nt,Mt=s.terrain.at(Z,ct);Mt<.05||s.onPier(Z,ct)||(x.push({x:Z,y:Mt+.35+m()*1.3,z:ct,ph:m()*6.28,sp:.4+m()*.5,r:.25+m()*.45}),at++)}};for(const[X,Q]of s.palms)v(X,Q,2.4,16);v(s.cabinDoor.x,s.cabinDoor.z,2,14);for(const[X,Q]of[[-3,2.5],[2.5,3.5],[-1.5,.5],[4,-2.5],[-4.5,0],[.5,4.5]])v(X,Q,1.8,8);const M=new Float32Array(x.length*3),y=new Float32Array(x.length*3),S=new Re;S.setAttribute("position",new Fe(M,3).setUsage(xo)),S.setAttribute("color",new Fe(y,3).setUsage(xo));const T=new Nr(S,new Fh({map:e,size:.3,vertexColors:!0,transparent:!0,depthWrite:!1,blending:en,toneMapped:!1,fog:!1}));T.frustumCulled=!1,T.renderOrder=6,t.add(T);const E=160,_=new Float32Array(E*3),b=new Float32Array(E);for(let X=0;X<E;X++){const Q=(m()*2-1)*13,rt=-10+m()*24,xt=Math.max(0,s.terrain.at(Q,rt));_.set([Q,xt+.3+m()*2.6,rt],X*3),b[X]=m()}const w=new Re;w.setAttribute("position",new Fe(_,3)),w.setAttribute("aSeed",new Fe(b,1));const A=new Le({uniforms:{uT:{value:0},uC:{value:new Et(1,.95,.8)},uA:{value:.7},uPx:{value:Math.min(devicePixelRatio,2)}},transparent:!0,depthWrite:!1,blending:en,vertexShader:`uniform float uT, uPx; attribute float aSeed; varying float vA;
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
        gl_FragColor = vec4(uC, a); }`}),C=new Nr(w,A);C.frustumCulled=!1,C.renderOrder=6,t.add(C);let z=0;function P(X){A.uniforms.uC.value.set(X==="dusk"?16763024:X==="noon"?16776168:16773320),A.uniforms.uA.value=X==="dusk"?.25:.4,z=X==="dusk"?1:0,T.visible=z>0,l.uniforms.uA.value=z*1.1,a.visible=c.visible=h.visible=z>0,f.opacity=z*.7,g.intensity=z*6,s.fire.dusk=z,n.setTime(X)}P("morning");const q={at:-99,x:0,y:0,z:0};let I=0;function k(X){q.at=I,q.x=X.x,q.y=Math.max(X.y,3),q.z=X.z}function B(X,Q){I=X,n.update(X,Q),A.uniforms.uT.value=X;const rt=X-q.at,xt=rt<0?0:Ft.smoothstep(rt,0,3)*(1-Ft.smoothstep(rt,9,13));for(const at of i){const St=at.ph+X*at.sp+xt*.8*Math.sign(at.sp),Nt=Ft.lerp(at.cx,q.x,xt*.75),nt=Ft.lerp(at.cz,q.z,xt*.75),Z=at.r*(1-xt*.45),ct=Nt+Math.cos(St)*Z,Mt=nt+Math.sin(St)*Z,vt=Ft.lerp(at.y,q.y+2.5+at.ph%2,xt*.8)+Math.sin(X*.3+at.ph)*.8,Bt=s.terrain.isNew?.(ct,Mt)?Math.max(0,s.terrain.at(ct,Mt)+9-vt):0;at.lift=(at.lift??Bt)+(Bt-(at.lift??Bt))*.02,at.g.position.set(ct,vt+at.lift,Mt);const Ht=Math.sign(at.sp);at.g.rotation.set(0,Math.atan2(-Math.sin(St)*Ht,Math.cos(St)*Ht),0),at.g.rotateZ(.28*Ht);const Y=Math.max(xt*.8,Ft.smoothstep(Math.sin(X*.45+at.ph*2),.55,.9)),bt=Math.sin(X*7+at.ph)*.55*Y;for(const _t of at.wings)_t.root.rotation.z=.12+bt,_t.tip.rotation.z=-.22+bt*.6}if(z&&(x.forEach((at,St)=>{const Nt=X*at.sp+at.ph;M[St*3]=at.x+Math.sin(Nt*.7)*at.r,M[St*3+1]=at.y+Math.sin(Nt*1.3+at.ph)*.18,M[St*3+2]=at.z+Math.cos(Nt*.55)*at.r;const nt=.4+.6*Math.pow(.5+.5*Math.sin(X*1.4*at.sp+at.ph*3),1.5);y[St*3]=1.6*nt,y[St*3+1]=1.15*nt,y[St*3+2]=.4*nt}),S.attributes.position.needsUpdate=!0,S.attributes.color.needsUpdate=!0),a.rotation.y=X*.45,c.material.opacity=z*(.8+Math.sin(X*2)*.1),Q&&z){c.position.copy(a.position);const at=Q.position.x-a.position.x,St=Q.position.z-a.position.z,Nt=Math.hypot(at,St)||1;c.position.x+=at/Nt*1.1,c.position.z+=St/Nt*1.1}}return{group:t,horizon:n,beacon:a,gulls:i,fireflies:T,motes:C,setTime:P,update:B,callGulls:k,call:q}}class I_{constructor({onAction:t,onThrowStart:e,onThrowEnd:n,onThrowAim:i,onJump:o,onWake:r}){this.x=0,this.y=0;const a=this.root=document.createElement("div");a.className="touch-ui",a.innerHTML='<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn jump-btn">跳跃</button><button class="tbtn throw-btn">投掷</button></div>',document.body.append(a);const l=a.querySelector(".stick"),c=a.querySelector(".knob");let h=null,u=0,f=0;const d=46,g=T=>{let E=T.clientX-u,_=T.clientY-f;const b=Math.hypot(E,_);b>d&&(E*=d/b,_*=d/b),this.x=E/d,this.y=-_/d,c.style.transform=`translate(${E}px, ${_}px)`},x=T=>{T.pointerId===h&&(h=null,this.x=this.y=0,c.style.transform="")};l.addEventListener("pointerdown",T=>{if(T.preventDefault(),T.stopPropagation(),r(),h!==null)return;h=T.pointerId,l.setPointerCapture(h);const E=l.getBoundingClientRect();u=E.left+E.width/2,f=E.top+E.height/2,g(T)}),l.addEventListener("pointermove",T=>{T.pointerId===h&&g(T)}),l.addEventListener("pointerup",x),l.addEventListener("pointercancel",x),l.addEventListener("lostpointercapture",x),this.act=a.querySelector(".act-btn"),this.act.addEventListener("pointerdown",T=>{T.preventDefault(),T.stopPropagation(),r(),t()}),this.jmp=a.querySelector(".jump-btn"),this.jmp.addEventListener("pointerdown",T=>{T.preventDefault(),T.stopPropagation(),r(),o?.()}),this.thr=a.querySelector(".throw-btn");let p=null,m=0,v=0,M=!1;this.thr.addEventListener("pointerdown",T=>{T.preventDefault(),T.stopPropagation(),r(),p===null&&(p=T.pointerId,m=T.clientX,v=T.clientY,M=!1,this.thr.setPointerCapture(p),this.thr.classList.add("down"),e())}),this.thr.addEventListener("pointermove",T=>{if(T.pointerId!==p)return;const E=T.clientX-m,_=T.clientY-v;!M&&Math.hypot(E,_)<12||(M=!0,i?.(E,_),m=T.clientX,v=T.clientY)});const y=T=>{T.pointerId===p&&(p=null,this.thr.classList.remove("down"),n())};addEventListener("pointerup",y),addEventListener("pointercancel",y),this.thr.addEventListener("lostpointercapture",y),this.reset=()=>{h=null,this.x=this.y=0,c.style.transform="",p!==null&&(p=null,this.thr.classList.remove("down"),n())},addEventListener("blur",this.reset),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),a.addEventListener("contextmenu",T=>T.preventDefault());const S=()=>{const T=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||innerWidth<=768;document.body.classList.toggle("touch",T),T||this.reset()};addEventListener("resize",S),S()}get active(){return document.body.classList.contains("touch")}update(t,e,n,i=!0){if(!this.active)return;this.act.classList.toggle("off",!t),this.thr.classList.toggle("off",!e),this.jmp.classList.toggle("off",!i);const o=n&&n.length<=2?n:"互动";this.act.textContent!==o&&(this.act.textContent=o)}}const ho=64,od=12;function L_(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d"),e=(i,o,r,a,l)=>{t.save(),t.translate(i,o),t.scale(r/32,a/32);const c=t.createRadialGradient(0,0,0,0,0,32);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.6,`rgba(255,255,255,${l*.8})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,32,0,7),t.fill(),t.restore()};return e(32,44,28,38,1),e(32,96,22,26,.9),e(30,70,16,22,.6),new Ii(s)}function N_(s){const t=new an(.1,.18).rotateX(-Math.PI/2),e=new Lr(new Float32Array(ho),1);e.setUsage(xo),t.setAttribute("aAlpha",e);const n=new Le({uniforms:{map:{value:L_()},uColor:{value:new Et(7031340)}},vertexShader:`attribute float aAlpha; varying vec2 vUv; varying float vA;
      void main(){ vUv = uv; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; varying float vA;
      void main(){ float a = texture2D(map, vUv).a * vA; if (a < .003) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),i=new Pn(t,n,ho);i.frustumCulled=!1,i.renderOrder=1,i.name="footprints",s.group.add(i);const o=new Float32Array(ho).fill(-1e9);let r=0,a=0;const l=new de,c=new Ne,h=new L,u=new L(0,1,0),f=new Ne,d=new L,g=new L;for(let M=0;M<ho;M++)i.setMatrixAt(M,l.makeScale(0,0,0));function x(M,y,S,T,E=1){if(!s.isSand(M,y))return;const _=s.terrain,b=.1,w=_.at(M,y);h.set(_.at(M-b,y)-_.at(M+b,y),2*b,_.at(M,y-b)-_.at(M,y+b)).normalize(),!(h.y<.85)&&(c.setFromUnitVectors(u,h),f.setFromAxisAngle(u,S+Math.PI+(T==="L"?.08:-.08)),c.multiply(f),d.set(M,w+.012,y),g.set(T==="L"?1:-1,1,1),l.compose(d,c,g),i.setMatrixAt(r,l),i.instanceMatrix.needsUpdate=!0,o[r]=a-(1-E)*3,r=(r+1)%ho)}function p(M){a=M;for(let y=0;y<ho;y++){const S=M-o[y],T=S<0||S>od?0:Math.min(1,S/.12)*(1-Ft.smoothstep(S,2,od));e.setX(y,T*.5)}e.needsUpdate=!0}function m(){o.fill(-1e9),e.array.fill(0),e.needsUpdate=!0}function v(M){n.uniforms.uColor.value.set(M==="dusk"?3809302:6176548)}return{mesh:i,add:x,update:p,clear:m,setTime:v}}const uo=48;function D_(s){const t=new Float32Array(uo*3).fill(-100),e=new Float32Array(uo),n=new Float32Array(uo),i=new Re;i.setAttribute("position",new Fe(t,3).setUsage(xo)),i.setAttribute("aSize",new Fe(e,1).setUsage(xo)),i.setAttribute("aAlpha",new Fe(n,1).setUsage(xo));const o=new Le({uniforms:{map:{value:Xr()},uColor:{value:new Et(15257508)},uScale:{value:600}},vertexShader:`attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uScale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),r=new Nr(i,o);r.frustumCulled=!1,r.renderOrder=3,r.name="sandDust",r.onBeforeRender=(g,x,p)=>{o.uniforms.uScale.value=g.domElement.height*.5*p.projectionMatrix.elements[5]},s.group.add(r);const a=Array.from({length:uo},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.1}));let l=0;function c(g,x,p,m,v=3,M=1){if(!s.isSand(g,x))return;const y=s.terrain.at(g,x);for(let S=0;S<v;S++){const T=a[l];l=(l+1)%uo;const E=Math.random()*Math.PI*2,_=.15+Math.random()*.2;T.age=0,T.life=.55+Math.random()*.35,T.x=g+(Math.random()-.5)*.06,T.y=y+.05,T.z=x+(Math.random()-.5)*.06,T.vx=(p*.35+Math.cos(E)*_)*M,T.vz=(m*.35+Math.sin(E)*_)*M,T.vy=(.18+Math.random()*.22)*M,T.s=(.12+Math.random()*.07)*(.8+M*.3)}}function h(g,x){for(let p=0;p<8;p++){const m=p/8*Math.PI*2;c(g+Math.cos(m)*.08,x+Math.sin(m)*.08,Math.cos(m),Math.sin(m),1,1.2)}}function u(g){for(let x=0;x<uo;x++){const p=a[x];if(p.age>=p.life){n[x]=0,e[x]=0;continue}p.age+=g;const m=Math.min(1,p.age/p.life),v=Math.exp(-g*3.5);p.vx*=v,p.vz*=v,p.vy*=Math.exp(-g*2.5),p.x+=p.vx*g,p.y+=p.vy*g,p.z+=p.vz*g,t[x*3]=p.x,t[x*3+1]=p.y,t[x*3+2]=p.z,e[x]=p.s*(.7+m*1.5),n[x]=.7*Math.min(1,m*8)*(1-m)*(1-m*.5)}i.attributes.position.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0,i.attributes.aAlpha.needsUpdate=!0}function f(){for(const g of a)g.age=9;u(0)}function d(g){o.uniforms.uColor.value.set(g==="dusk"?12618344:15125922)}return{pts:r,puff:c,burst:h,update:u,clear:f,setTime:d}}const rd=13808780,ad=12557942,Oa=13215864,cd=11768415;function ld(s,t,e,n,i,o){s.cyl(.09*i,.065*i,.14*i,12873802,t,e+.07*i,n,14),s.cyl(.1*i,.1*i,.03*i,13664346,t,e+.14*i,n,14),s.cyl(.085*i,.085*i,.01*i,5914672,t,e+.155*i,n,12);for(let r=0;r<9;r++){const a=r*2.4,l=.05*i;s.add(new Ye(.035*i,6,4),r%2?6261306:7774278,t+Math.cos(a)*l,e+.19*i+r%3*.015*i,n+Math.sin(a)*l,.4,a,0,1.4,.5,.8)}o.forEach((r,a)=>{const l=a/o.length*6.28+.4,c=(a?.06:0)*i,h=t+Math.cos(l)*c,u=n+Math.sin(l)*c,f=e+(.27+a%2*.04+(a?0:.05))*i;s.tube([[t,e+.16*i,n],[(t+h)/2,(e+.16*i+f)/2,(n+u)/2],[h,f,u]],.005*i,6193718,4,3);for(let d=0;d<5;d++){const g=d/5*6.28;s.ball(.018*i,r,h+Math.cos(g)*.018*i,f,u+Math.sin(g)*.018*i,1,.45,1,6)}s.ball(.011*i,15906354,h,f+.006*i,u,1,.7,1,6)})}function _l(s,t,e,n,i,o,r){s.add(new Ye(.03*i,10,4,0,Math.PI,0,Math.PI/2),o,t,e,n,0,r,0,1,.45,1)}function U_(s){const t=new ue;t.name="decor",s.group.add(t);const e=[],n=(x,p,m,v=0,M=5)=>{x.add(p);const y=oc(16754768,m,.2);y.position.copy(p.position),x.add(y);let S=null;return v&&(S=new Ns(16754768,0,M,1.6),S.position.copy(p.position),x.add(S)),e.push({glass:p,h:y,pl:S,lightI:v,size:m}),y},i=s.sideTable,o=new ue;o.position.set(i.x,i.y,i.z),o.rotation.y=s.lounger.yaw+.25,t.add(o);{const x=new ei,p=.4;x.cyl(.21,.2,.03,rd,0,p,0,24),x.cyl(.17,.17,.02,ad,0,p-.025,0,20);for(let E=0;E<3;E++){const _=E/3*Math.PI*2+.5;x.tube([[Math.cos(_)*.12,p-.02,Math.sin(_)*.12],[Math.cos(_)*.15,p*.5,Math.sin(_)*.15],[Math.cos(_)*.18,-.05,Math.sin(_)*.18]],.018,ad,4,6)}x.cyl(.14,.14,.018,rd,0,.14,0,18);for(let E=0;E<3;E++){const _=.158+E*.017,b=.4+E*.05;x.box(.19,.016,.13,16446178,0,_,0,b),x.add(new He(.008,.008,.13,8),16446178,Math.cos(b)*.095,_,-Math.sin(b)*.095,Math.PI/2,b,0);for(const w of[-.055,0,.055])x.box(.018,.0175,.132,w?6993088:15769736,Math.cos(b)*w,_,-Math.sin(b)*w,b)}const m=p+.015,v=.08,M=-.06;x.add(new Ye(.055,16,12,0,Math.PI*2,.6,Math.PI-.6),9402952,v,m+.048,M,0,0,0,1,.92,1),x.cyl(.032,.032,.004,16512224,v,m+.089,M,14),x.tube([[v,m+.08,M],[v+.015,m+.15,M],[v+.035,m+.17,M]],.004,15759978,8,5);for(let E=0;E<5;E++){const _=E*1.256;x.ball(.01,16761036,v-.03+Math.cos(_)*.01,m+.095,M+.012+Math.sin(_)*.01,1,.4,1,5)}x.ball(.006,15906354,v-.03,m+.1,M+.012,1,1,1,5);const y=-.07,S=.03,T=.3;x.box(.16,.006,.11,4161420,y,m+.003,S,T);for(const E of[-1,1]){const _=Math.cos(T)*E*.038,b=-Math.sin(T)*E*.038;x.box(.074,.01,.1,16775400,y+_,m+.012,S+b,T,0,E*.08);for(let w=0;w<4;w++){const A=-.03+w*.02;x.box(.046,.002,.003,12892324,y+_+Math.sin(T)*A,m+.018,S+b+Math.cos(T)*A,T)}}_l(x,.09,m,.08,.8,15910056,.6),_l(x,.13,m,.03,.6,16446698,2.1),_l(x,-.08,m,-.11,.7,15258288,1.2),o.add(x.build("soft",{side:we}))}const r=s.props.wooden_cabin,a=new ue;r.holder.add(a);const l=x=>x*ye;{const x=new ei;ld(x,l(-.85),l(1.205),l(2.065),1.35,[16162996,16774888,16765502,16162996,10270964]),ld(x,l(-1.335),l(1.195),l(1.6),1.25,[16765502,16774888,10270964,16765502]);const p=l(.8),m=l(1.42),v=po.deck.y;x.add(new He(.15,.12,.26,14,1,!0),11041360,p,v+.13,m),x.cyl(.12,.12,.02,9068608,p,v+.01,m,14),x.cyl(.135,.135,.01,6990008,p,v+.2,m,14);for(const E of[.06,.2])x.add(new Ai(E<.1?.128:.145,.01,5,16),5918792,p,v+E,m,Math.PI/2);x.add(new Ai(.15,.008,5,14,Math.PI),5918792,p,v+.26,m,0,.5,0);const M=l(.78),y=l(1.72),S=po.deck.y;for(let E=0;E<4;E++)x.coil(M,S+.016+E*.026,y,.11-E*.01,1.05,0,.016,E%2?Oa:cd,.005);x.tube([[M-.1,S+.018,y],[M-.16,S+.015,y+.05],[M-.18,S+.015,y+.12]],.014,Oa,8,5);const T=new Ot(new He(.05,.05,.14,8),new Ze({color:16760944,toneMapped:!1}));T.position.set(l(-1.175),l(1.9),l(1.24)),a.add(x.build("soft",{side:we})),n(a,T,1.4)}const c=new Le({uniforms:{uA:{value:.1}},transparent:!0,depthWrite:!1,blending:en,side:Ri,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uA; varying vec2 vUv;
      void main(){ vec2 q = vUv - .5; float r = length(q * vec2(1., 1.2));
        float a = (1. - smoothstep(.1, .75, r)) * .6 + .4;
        gl_FragColor = vec4(vec3(1.6, .85, .32) * a * uA, a * uA); }`}),h=[];for(const x of Object.values(v0)){if(x.name==="door")continue;const p=new Ot(new an(x.w,x.h),c),m=.03;x.wall==="front"?p.position.set(x.x,x.y,x.z+m):x.wall==="left"?(p.position.set(x.x-m,x.y,x.z),p.rotation.y=-Math.PI/2):(p.position.set(x.x+m,x.y,x.z),p.rotation.y=Math.PI/2),p.renderOrder=4,a.add(p);const v=oc(16754768,Math.max(x.w,x.h)*1.8,0);v.position.copy(p.position);const M=new L(0,0,.25).applyEuler(p.rotation);v.position.add(M),a.add(v),h.push(v)}const u=new ue;t.add(u);{const x=new ei,p=s.pierPosts,m=s.deckY,v=[p.filter(b=>b.x<0),p.filter(b=>b.x>0)];for(const b of v)b.forEach((w,A)=>{const C=Math.min(.23,w.radius)+.012,z=m+(w.topY-m)*.55;x.coil(w.x,z,w.z,C,2.2,.035,.016,Oa,.004);const P=b[A+1];if(P&&A>0){const q=Math.sign(w.x),I=Math.min(.23,P.radius)+.012,k=m+(P.topY-m)*.55,B=[];for(let X=0;X<=10;X++){const Q=X/10,rt=Ft.lerp(w.x+q*C,P.x+q*I,Q),xt=Ft.lerp(w.z,P.z,Q),at=Ft.lerp(z,k,Q)-Math.sin(Q*Math.PI)*.16;B.push([rt,at,xt])}x.tube(B,.014,cd,20,5)}});const M=[[-1,12.5,15900810],[-1,14.6,9226432],[1,12.4,15253626],[1,14.6,16038064]];for(const[b,w,A]of M){const C=b*1.42,z=Math.max(.16,m-.2);x.ball(.1,A,C,z,w,1,1.25,1,12),x.cyl(.103,.103,.04,16446178,C,z,w,12),x.cyl(.03,.04,.04,6969930,C,z+.13,w,8),x.tube([[C,z+.14,w],[C-b*.06,m-.02,w],[C-b*.16,m+.015,w+.02]],.012,Oa,8,4)}const y=v[1][v[1].length-1],S=y.x,T=y.z,E=y.topY-.03;x.cyl(.04,.055,.7,9071180,S,E+.35,T,8),x.cyl(.06,.06,.04,4864560,S,E+.04,T,8);const _=m2(x,S,E+.71,T,1.3);u.add(x.build("drift")),n(u,_,1.6,4.5,6.5)}s.pier.traverse(x=>{if(!x.isMesh)return;const p=x.material;p.onBeforeCompile=m=>{xc(m,"drift"),m.fragmentShader=m.fragmentShader.replace("diffuseColor.rgb = c;",`
        float tide = 1. - smoothstep(.06, .2, vPaintW.y + (pNoise(vPaintW * 9.) - .5) * .08);
        c = mix(c, c * vec3(.5, .52, .46), tide * .85);
        c = mix(c, vec3(.16, .2, .1), (1. - smoothstep(-.02, .08, vPaintW.y)) * .35);
        diffuseColor.rgb = c;`)},p.customProgramCacheKey=()=>"pier-tide-v9",p.needsUpdate=!0});let f=0;function d(x){f=x==="dusk"?1:0;const p=x==="noon";c.uniforms.uA.value=f?1:p?.04:.14;for(const m of h)m.material.opacity=f?.4:0;for(const m of e)m.glass.material.color.set(f?16763e3:p?15255712:16765072),m.h.material.opacity=f?.85:p?.08:.32,m.h.scale.setScalar(m.size*(f?1.5:1)),m.pl&&(m.pl.intensity=f?m.lightI:0)}function g(x){f&&e.forEach((p,m)=>{p.h.material.opacity=.85+Math.sin(x*5+m)*.04})}return d("morning"),{group:t,table:o,porch:a,pierG:u,setTime:d,update:g}}const Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const z_=new pc(-1,1,1,-1,0,1);class F_ extends Re{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const O_=new F_;class tu{constructor(t){this._mesh=new Ot(O_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,z_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class k_ extends Ho{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Pr.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new tu(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class hd extends Ho{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class B_ extends Ho{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class H_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Rt);this._width=n.width,this._height=n.height,e=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new k_(Ka),this.copyPass.material.blending=ts,this.clock=new ug}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}hd!==void 0&&(r instanceof hd?n=!0:r instanceof B_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class G_ extends Ho{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const V_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Lo extends Ho{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new di(o,r,{type:Oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new di(o,r,{type:Oi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new di(o,r,{type:Oi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}const a=V_;this.highPassUniforms=Pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pr.clone(Ka.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,blending:en,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Ze,this._fsQuad=new tu(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Lo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Lo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Lo.BlurDirectionX=new Rt(1,0);Lo.BlurDirectionY=new Rt(0,1);const ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class W_ extends Ho{constructor(){super(),this.uniforms=Pr.clone(ka.uniforms),this.material=new Gm({name:ka.name,uniforms:this.uniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader}),this._fsQuad=new tu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},De.getTransfer(this._outputColorSpace)===Ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===md?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function X_(s,t,e){const n=s.getDrawingBufferSize(new Rt),i=new di(n.x,n.y,{type:Oi,samples:4}),o=new H_(s,i);o.setPixelRatio(s.getPixelRatio()),o.setSize(innerWidth,innerHeight),o.addPass(new G_(t,e));const r=new Lo(new Rt(innerWidth/2,innerHeight/2),.24,.55,.86);return o.addPass(r),o.addPass(new W_),{composer:o,bloom:r,render(){o.render()},resize(a,l){o.setPixelRatio(s.getPixelRatio()),o.setSize(a,l)},setTime(a){r.strength=a==="dusk"?.3:.22,r.threshold=a==="dusk"?.82:.88}}}const Qn=s=>new Et(s);function No(s,t,e,{closeU:n=!1,flip:i=!1}={}){const o=[],r=[],a=[],l={p:new L,c:new Et};for(let u=0;u<=t;u++)for(let f=0;f<=s;f++)e(f/s,u/t,l),o.push(l.p.x,l.p.y,l.p.z),r.push(l.c.r,l.c.g,l.c.b);const c=s+1;for(let u=0;u<t;u++)for(let f=0;f<s;f++){const d=u*c+f,g=d+1,x=d+c,p=x+1;i?a.push(d,x,g,g,x,p):a.push(d,g,x,g,p,x)}const h=new Re;if(h.setAttribute("position",new se(o,3)),h.setAttribute("color",new se(r,3)),h.setIndex(a),h.computeVertexNormals(),n){const u=h.attributes.normal;for(let f=0;f<=t;f++){const d=f*c,g=d+s,x=new L(u.getX(d)+u.getX(g),u.getY(d)+u.getY(g),u.getZ(d)+u.getZ(g)).normalize();u.setXYZ(d,x.x,x.y,x.z),u.setXYZ(g,x.x,x.y,x.z)}}return h}function qr(s){const t=s.map(e=>{const n=e.index?e.toNonIndexed():e;for(const i of Object.keys(n.attributes))["position","normal","color"].includes(i)||n.deleteAttribute(i);return n});return ic(t)}function R0(s,t,e){const n=s.index?s.toNonIndexed():s.clone();e&&n.applyMatrix4(e);const i=Qn(t),o=n.attributes.position.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r.set([i.r,i.g,i.b],a*3);return n.setAttribute("color",new Fe(r,3)),n}function Yr(s){s.computeBoundingBox();const t=s.boundingBox;return s.translate(-(t.min.x+t.max.x)/2,-t.min.y,-(t.min.z+t.max.z)/2),s.computeBoundingBox(),s.computeBoundingSphere(),s}function ac({body:s=15983304,band:t=13208162,lip:e=15900832,detail:n=1}={}){const i=Qn(s),o=Qn(t),r=Qn(e),a=Math.round(28*n),l=Math.round(48*n),c=d=>{const g=.03+.5*Math.pow(Math.min(1,d/.62),1.15),x=d>.62?Math.pow(1-(d-.62)/.38,.75):1;return g*x+.015},h=No(a,l,(d,g,x)=>{const p=d*Math.PI*2,m=g*6.5-d,v=m-Math.floor(m),M=Math.sin(v*Math.PI),y=1-Ft.smoothstep(g,.55,.7),S=Math.sin(p*12)*.04*(1-y*.5),T=Math.pow(Math.max(0,Math.sin(p*8)),4)*Math.exp(-Math.pow((g-.6)/.04,2))*.16,E=c(g)*(1+y*(M*.22-.08)+S+T);x.p.set(Math.cos(p)*E,1.8*(1-g),Math.sin(p)*E);const _=(1-Ft.smoothstep(Math.min(v,1-v),0,.12))*y,b=Ft.smoothstep(.5+.5*Math.sin(g*40+p*2),.55,.9),w=Ft.smoothstep(Math.sin(p*7+g*23)*Math.sin(g*31-p*3),.3,.7);x.c.copy(i).lerp(o,Math.min(1,b*.55+w*.5+_*.6))},{closeU:!0}),u=No(Math.round(20*n),8,(d,g,x)=>{const p=d*Math.PI*2,m=1.8*(1-.74),v=.2,M=.36,y=1.25-g*1.2,S=Math.cos(p)*v*y,T=m+Math.sin(p)*M*y,E=c(1-T/1.8),_=Math.sqrt(Math.max(.002,E*E-S*S))+.03-g*.08;x.p.set(S,T,_),x.c.copy(r).lerp(Qn(10109008),Ft.smoothstep(g,.2,1)*.85)},{closeU:!0,flip:!0}),f=qr([h,u]);return f.rotateZ(Math.PI/2+.12),f.rotateX(-.9),Yr(f)}function Mr({base:s=16180428,band:t=15245448,detail:e=1}={}){const n=Qn(s),i=Qn(t),o=11,r=Math.round(o*4*e),a=Math.round(10*e),l=1.15,c=No(r,a,(f,d,g)=>{const x=(f-.5)*2*l,p=Math.cos(f*o*Math.PI*2),m=1-.18*Math.pow(Math.abs(f-.5)*2,2)+p*.025,v=.04+d*m,y=Math.sin(Math.min(1,d)*Math.PI*.92)*.32*(1-Math.pow(Math.abs(f-.5)*2,3)*.7)+p*.05*d+.02;g.p.set(Math.sin(x)*v,Math.max(0,y)*(1-Ft.smoothstep(d,.94,1)*.8),Math.cos(x)*v);const S=.5+.5*Math.sin(d*16);g.c.copy(n).lerp(i,(.25+.45*Ft.smoothstep(S,.4,.9))*(.5+.5*d)),g.c.multiplyScalar(.86+.14*(p*.5+.5))},{flip:!0}),h=new He(.16,.2,.06,3),u=[-1,1].map(f=>R0(h,s,new de().compose(new L(f*.16,.04,-.02),new Ne().setFromEuler(new dn(0,f*.5,0)),new L(1.3,1,.8))));return Yr(qr([c,...u]))}function _r({base:s=14705738,bump:t=16762010,detail:e=1}={}){const n=Qn(s),i=Qn(t),o=n.clone().multiplyScalar(.7),r=Math.round(80*e),a=Math.round(12*e),l=d=>.36+.64*Math.pow(Math.abs(Math.cos(d*2.5)),1.6),c=(d,g)=>d+.18*g*g,u=[No(r,a,(d,g,x)=>{const p=d*Math.PI*2,m=l(p),v=g*m,M=c(p,v),S=.02+.36*Math.pow(1-g*.8,.7)*Math.sqrt(Math.max(0,1-g*g))+.03*Math.sin(g*Math.PI);x.p.set(Math.cos(M)*v,S,Math.sin(M)*v);const T=Math.pow(Math.abs(Math.cos(p*2.5)),8);x.c.copy(o).lerp(n,.55+.45*(1-g*.6)).lerp(i,T*.25*(1-g))},{closeU:!0})],f=new Hs(1,0);for(let d=0;d<5;d++){const g=d/5*Math.PI*2;for(let x=0;x<6;x++){const p=.18+x*.13;for(const m of x<4?[-.16,0,.16]:[0]){const v=g+m*(1-p*.6),M=l(v),y=p*M,S=c(v,y),E=.02+.36*Math.pow(1-p*.8,.7)*Math.sqrt(Math.max(0,1-p*p))+.03*Math.sin(p*Math.PI),_=.045*(1-p*.55);u.push(R0(f,t,new de().compose(new L(Math.cos(S)*y,E,Math.sin(S)*y),new Ne,new L(_,_*.7,_))))}}}return Yr(qr(u))}function P0({base:s=15721680,mark:t=12098170}={}){const e=Qn(s),n=Qn(t);return Yr(qr([No(60,12,(i,o,r)=>{const a=i*Math.PI*2,l=o*(1+.03*Math.cos(a*5));r.p.set(Math.cos(a)*l,.01+.12*Math.sqrt(Math.max(0,1-o*o)),Math.sin(a)*l);const c=Math.pow(Math.abs(Math.cos(a*2.5)),6)*Ft.smoothstep(o,.08,.2)*(1-Ft.smoothstep(o,.5,.62));r.c.copy(e).lerp(n,c*.8+Ft.smoothstep(o,.85,1)*.3)},{closeU:!0})]))}function Mh({base:s=16051430,band:t=13154520,detail:e=1}={}){const n=Qn(s),i=Qn(t);return Yr(qr([No(Math.round(32*e),Math.round(10*e),(o,r,a)=>{const l=o*Math.PI*2,c=Math.sin(r*Math.PI/2);a.p.set(Math.cos(l)*c,.01+.32*Math.cos(r*Math.PI/2)*(1+.15*Math.sin(l)),Math.sin(l)*c*.78);const h=.5+.5*Math.sin(r*22);a.c.copy(n).lerp(i,h*.45*r+.1)},{closeU:!0})]))}let _h=977;const sn=()=>(_h=_h*16807%2147483647)/2147483647;function I0(s=.7){const t=new Pe({vertexColors:!0,roughness:s,side:we});return Wr(t,"soft"),t.roughness=s,t}function q_(s){const t=new ue,e=new ue;t.add(e);const n=new Et(15764058).offsetHSL(s,0,0),i=n.clone().offsetHSL(-.01,.05,-.1),o=new Et(16507072),r=new ei;r.ball(.05,n,0,.032,0,1.35,.62,1,16),r.ball(.044,o,0,.022,.004,1.25,.45,.95,12);for(const[c,h,u]of[[-.025,-.01,.008],[.022,-.014,.007],[0,.008,.006],[-.04,.01,.005],[.042,.008,.005]])r.ball(u,i,c,.06-Math.abs(c)*.3,h,1,.5,1,6);for(const c of[-1,1])r.cyl(.004,.005,.026,n,c*.018,.064,.032,6,.2,0,-c*.15),r.ball(.011,16775920,c*.02,.08,.035,1,1,1,10),r.ball(.0065,1971216,c*.021,.081,.044,1,1.1,.7,8),r.ball(.0022,16777215,c*.021+.002,.084,.049,1,1,1,4),r.ball(.007,16751242,c*.036,.036,.04,1,.6,.5,6);r.box(.012,.003,.003,6957594,0,.03,.05),e.add(r.build("soft"));const a=[-1,1].map(c=>{const h=new ei;h.cyl(.006,.007,.03,n,0,0,.012,6,Math.PI/2),h.ball(.016,n,c*.004,.004,.034,1,.85,1.25,10),h.ball(.007,i,c*.004,.011,.054,.8,.7,1.5,6),h.ball(.006,i,c*.004,-.002,.052,.8,.7,1.4,6);const u=h.build("soft");return u.position.set(c*.045,.03,.03),u.rotation.y=c*.35,e.add(u),u}),l=[];for(const c of[-1,1])for(let h=0;h<4;h++){const u=new ei;u.tube([[0,0,0],[c*.022,.012,0],[c*.04,-.004,0],[c*.046,-.026,0]],.0042,h%2?n:i,6,4);const f=u.build("soft",{cast:!1});f.position.set(c*.05,.026,.022-h*.016),f.rotation.y=c*(.5-h*.33),e.add(f),l.push({m:f,s:c,i:h,base:f.rotation.y})}return t.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)}),{root:t,body:e,claws:a,legs:l}}function Y_(){const s=new ei;for(let e=0;e<14;e++){const n=e/14*Math.PI*2,i=.07+e*7%3*.006;s.ball(.02+e%4*.004,14070924,Math.cos(n)*i,0,Math.sin(n)*i,1.2,.35,1.1,6)}return s.add(new To(.06,18).rotateX(-Math.PI/2),10123864,0,.004,0),s.build("soft",{cast:!1})}function j_(s,t){_h=977;const{terrain:e}=s,n=s.beach.coreShore,i=new ue;i.name="beachLife",s.group.add(i);const o=(A,C,z=0)=>{if(Math.abs(A)<1.9+z&&C>s.pierRect.z0-.6)return!1;for(const P of s.colliders){const q=P.type==="circle"?P.r:Math.hypot(P.hx,P.hz);if(Math.hypot(A-P.x,C-P.z)<q+.1+z)return!1}return!0},r=(A,C,z=0)=>s.isSand(A,C)&&e.normalY(A,C,.12)>.88&&o(A,C,z)&&-n.at(A,C)>.25,a={conch:{geo:ac({detail:.6}),list:[],size:[.045,.065]},conch2:{geo:ac({body:16312536,band:14191242,lip:16751272,detail:.6}),list:[],size:[.04,.055]},scallop:{geo:Mr({detail:.75}),list:[],size:[.04,.06]},scallop2:{geo:Mr({base:15916266,band:13146824,detail:.75}),list:[],size:[.035,.055]},scallop3:{geo:Mr({base:16773336,band:15773824,detail:.75}),list:[],size:[.035,.05]},star:{geo:_r({detail:.7}),list:[],size:[.06,.085]},star2:{geo:_r({base:13131834,bump:15773832,detail:.7}),list:[],size:[.055,.075]},star3:{geo:_r({base:15899226,bump:16769200,detail:.7}),list:[],size:[.055,.08]},dollar:{geo:P0(),list:[],size:[.03,.042]},clam:{geo:Mh({detail:.7}),list:[],size:[.022,.034]},clam2:{geo:Mh({base:16313568,band:14723216,detail:.7}),list:[],size:[.022,.032]}},l=A=>A[Math.floor(sn()*A.length)],c=[],h=(A,C,z,P)=>{if(!r(C,z)||c.some(I=>Math.hypot(I[0]-C,I[1]-z)<.11))return!1;const q=a[A];return q.list.push([C,e.at(C,z),z,q.size[0]+sn()*(q.size[1]-q.size[0]),sn()*6.28]),c.push([C,z]),!0},u=[];for(let A=0;A<4e3&&u.length<26;A++){const C=(sn()*2-1)*11,z=4+sn()*7,P=-n.at(C,z);P<.4||P>2.4||!r(C,z,.1)||u.some(q=>Math.hypot(q[0]-C,q[1]-z)<1.1)||u.push([C,z])}for(const[A,C]of u){const z=4+Math.floor(sn()*5);for(let P=0;P<z;P++){const q=sn()*6.28,I=.08+sn()*.45;h(l(["conch","conch2","scallop","scallop","scallop2","scallop3","clam","clam2","dollar"]),A+Math.cos(q)*I,C+Math.sin(q)*I)}sn()<.6&&h(l(["star","star2","star3"]),A+(sn()-.5)*.6,C+(sn()-.5)*.6)}for(let A=0;A<3e3;A++){const C=(sn()*2-1)*11,z=4+sn()*7,P=-n.at(C,z);P>.3&&P<1.1&&sn()<.08&&h(l(["dollar","clam","clam2","scallop"]),C,z)}const f={x:-2.3,z:8.3};[["conch",-.28,.12,.07],["scallop",.22,.22,.065],["star",-.12,.32,.09],["scallop2",.34,-.02,.055],["dollar",.08,.36,.045],["clam",-.36,.3,.035],["conch2",.42,.3,.055],["scallop3",-.42,-.05,.055],["clam2",.2,.42,.03]].forEach(([A,C,z,P],q)=>{const I=f.x+C,k=f.z+z;for(const B of Object.values(a))B.list=B.list.filter(X=>Math.hypot(X[0]-I,X[2]-k)>.1);a[A].list.push([I,e.at(I,k),k,P,A.startsWith("conch")?.5+q*.4:sn()*6.28])});for(const A of Object.values(a))A.list=A.list.filter(C=>Math.hypot(C[0]-f.x,C[2]-f.z)>.16);const g=I0(),x=new de,p=new Ne,m=new L(0,1,0),v=new L,M=new L,y=[];for(const[A,C]of Object.entries(a)){const z=new Pn(C.geo,g,Math.max(1,C.list.length));z.count=C.list.length,C.list.forEach(([P,q,I,k,B],X)=>{x.compose(v.set(P,q-k*.04,I),p.setFromAxisAngle(m,B),M.setScalar(k)),z.setMatrixAt(X,x)}),z.castShadow=A.startsWith("conch")||A.startsWith("star"),z.receiveShadow=!0,z.computeBoundingSphere(),z.name="shell_"+A,i.add(z),y.push(z)}const T=[[-2.3,8.3],[-2.75,8.05],[3.4,9],[7.6,7.9],[-7.2,7.6],[-5.6,8.1]].map(([A,C],z)=>{let P=A,q=C;for(let X=0;X<200&&!r(P,q,.15);X++)P=A+(sn()-.5)*1.2,q=C+(sn()-.5)*1.2;const I=q_((z%3-1)*.012),k=1.25+z%3*.12;I.root.scale.setScalar(k),i.add(I.root);const B=Y_();return B.position.set(P+.3,e.at(P+.3,q-.22)-.004,q-.22),B.scale.setScalar(1),i.add(B),{...I,i:z,k,home:new L(P,0,q),pos:new L(P,0,q),hole:B,yaw:sn()*6.28,state:"idle",t:sn()*2,target:new L(P,0,q),phase:0,hide:0,kick:0,shy:z%2===1}}),E=(A,C)=>r(A,C,.05)&&-n.at(A,C)>.3;function _(A,C,z,P,q){const I=C-A.pos.x,k=z-A.pos.z,B=Math.hypot(I,k);if(B<.02)return!0;const X=Math.min(B,P*q),Q=A.pos.x+I/B*X,rt=A.pos.z+k/B*X;if(!E(Q,rt))return!0;A.pos.x=Q,A.pos.z=rt;let xt=Math.atan2(I,k)+Math.PI/2,at=Math.atan2(Math.sin(xt-A.yaw),Math.cos(xt-A.yaw));return Math.abs(at)>Math.PI/2&&(at=Math.atan2(Math.sin(at+Math.PI),Math.cos(at+Math.PI))),A.yaw+=at*Math.min(1,q*10),A.phase+=X*90,!1}function b(A,C,z){for(const P of T){const q=z?Math.hypot(z.x-P.pos.x,z.z-P.pos.z):99,I=P.pos.clone();if(P.t-=A,!P.frozen)if(P.state==="hide")(z?Math.hypot(z.x-P.hole.position.x,z.z-P.hole.position.z):99)>2.8&&P.t<=0&&(P.state="emerge",P.t=.8);else if(P.state==="emerge")q<2.2?(P.state="hide",P.t=1.5):P.t<=0&&(P.state="idle",P.t=.6);else if(q<2.2&&P.state!=="flee"&&P.state!=="burrow"){const X=Math.hypot(P.hole.position.x-P.pos.x,P.hole.position.z-P.pos.z);P.state=P.shy&&X<1.6?"burrow":"flee",P.t=1.2}else if(P.state==="burrow")(_(P,P.hole.position.x,P.hole.position.z,1.5,A)||P.t<-1)&&(Math.hypot(P.hole.position.x-P.pos.x,P.hole.position.z-P.pos.z)<.06?(P.state="hide",P.t=1.8,t?.puff(P.pos.x,P.pos.z,0,0,3,.4)):(P.state="flee",P.t=1));else if(P.state==="flee"){const X=P.pos.x-z.x,Q=P.pos.z-z.z,rt=Math.hypot(X,Q)||1;let xt=!1;for(const at of[0,.6,-.6,1.2,-1.2]){const St=Math.cos(at),Nt=Math.sin(at),nt=(X*St-Q*Nt)/rt,Z=(X*Nt+Q*St)/rt;if(E(P.pos.x+nt*.15,P.pos.z+Z*.15)){_(P,P.pos.x+nt,P.pos.z+Z,1.5,A),xt=!0;break}}P.kick-=A,P.kick<=0&&(P.kick=.12,t?.puff(P.pos.x,P.pos.z,-X/rt,-Q/rt,1,.35)),xt?P.t<=0&&q>2.8&&(P.state="idle",P.t=1.5):(P.state="burrow",P.t=.5)}else if(P.state==="idle"){if(P.t<=0){const X=sn()*6.28,Q=.2+sn()*.6;P.target.set(P.home.x+Math.cos(X)*Q,0,P.home.z+Math.sin(X)*Q),P.state="walk",P.t=4}}else P.state==="walk"&&(_(P,P.target.x,P.target.z,.28,A)||P.t<=0)&&(P.state="idle",P.t=.8+sn()*2.5);const k=I.distanceToSquared(P.pos)>1e-9||P.frozen;P.hide+=((P.state==="hide"?1:0)-P.hide)*Math.min(1,A*(P.state==="hide"?9:3));const B=e.at(P.pos.x,P.pos.z);P.root.position.set(P.pos.x,B-P.hide*.13*P.k,P.pos.z),P.root.rotation.y=P.yaw,P.root.visible=P.hide<.97,P.hole.visible=P.hide>.02||P.state==="burrow"||P.state==="emerge",P.body.position.y=k?Math.abs(Math.sin(P.phase))*.004:Math.sin(C*2+P.i)*.001;for(const X of P.legs){const Q=P.phase+X.i*1.6+(X.s>0?0:Math.PI);X.m.rotation.z=k?X.s*Math.max(0,Math.sin(Q))*.35:0,X.m.rotation.y=X.base+(k?Math.cos(Q)*.25:0)}P.claws.forEach((X,Q)=>{const rt=P.state==="flee"?.5:Math.max(0,Math.sin(C*1.3+P.i*2+Q))*.35;X.rotation.x=-rt})}}function w(){for(const A of T)A.pos.copy(A.home),A.state="idle",A.t=.5,A.hide=0,A.frozen=!1}return b(0,0,null),{group:i,crabs:T,meshes:y,clusters:u,showcase:f,update:b,reset:w,count:c.length,sandy:r}}const bi=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n},ud={conch:'<path d="M20 6c10 2 16 12 13 22-2 6-8 8-13 6-6-2-9-8-8-14 1-6 4-11 8-14z" fill="currentColor" opacity=".85"/><path d="M20 8c-2 8 4 12 10 12M16 16c2 6 8 8 14 7M14 24c3 5 9 6 14 4" stroke="#fff8ee" stroke-width="1.6" fill="none"/>',scallop:'<path d="M20 34L6 16c4-9 24-9 28 0z" fill="currentColor" opacity=".85"/><path d="M20 33L11 13M20 33V10M20 33l9-20M20 33l-5-22M20 33l5-22" stroke="#fff8ee" stroke-width="1.4"/>',star:'<path d="M20 5l4.5 10 10.5 1.2-7.8 7.2 2.2 10.6L20 28.6 10.6 34l2.2-10.6L5 16.2 15.5 15z" fill="currentColor" opacity=".9" stroke-linejoin="round"/>',glass:'<circle cx="20" cy="20" r="11" fill="currentColor" opacity=".8"/><circle cx="16" cy="16" r="3.5" fill="#fff" opacity=".8"/>',stone:'<ellipse cx="20" cy="22" rx="14" ry="8" fill="currentColor" opacity=".9"/><ellipse cx="16" cy="19" rx="6" ry="2" fill="#fff" opacity=".6"/>',heart:'<path d="M20 33C8 25 5 18 8 13c3-5 9-4 12 1 3-5 9-6 12-1 3 5 0 12-12 20z" fill="currentColor" opacity=".9"/>',dollar:'<circle cx="20" cy="20" r="13" fill="currentColor" opacity=".85"/><path d="M20 20l0-9M20 20l8-3M20 20l5 8M20 20l-5 8M20 20l-8-3" stroke="#a08060" stroke-width="2" stroke-linecap="round"/>',clam:'<path d="M5 22c0-10 30-10 30 0s-30 10-30 0z" fill="currentColor" opacity=".9"/><path d="M9 22c4-5 18-5 22 0" stroke="#fff" stroke-width="1.5" fill="none"/>',bottle:'<path d="M17 5h6v8c5 3 6 6 6 10v11a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V23c0-4 1-7 6-10z" fill="currentColor" opacity=".55"/><rect x="16" y="21" width="8" height="11" rx="2" fill="#f3e2c0"/><rect x="17" y="3" width="6" height="4" fill="#a8784a"/>'},Ba=(s,t)=>`<svg viewBox="0 0 40 40" style="color:${t}">${ud[s]||ud.stone}</svg>`,K_=`<svg class="pc-sketch" viewBox="0 0 320 70" fill="none" stroke-linecap="round">
  <circle cx="250" cy="22" r="11" fill="#f6c98a" opacity=".8"/>
  <path d="M10 46c20-8 30 8 50 0s30 8 50 0 30 8 50 0 30 8 50 0 30 8 50 0 30 8 50 0" stroke="#7fb8c4" stroke-width="2"/>
  <path d="M30 58c20-6 30 6 50 0s30 6 50 0 30 6 50 0 30 6 50 0" stroke="#a8d0d6" stroke-width="1.6"/>
  <path d="M60 20q5-5 10 0q5-5 10 0M92 12q4-4 8 0q4-4 8 0" stroke="#8a7a6a" stroke-width="1.6"/>
  <path d="M120 40q12-14 24 0q8-9 16 0q5-5 10 0" stroke="#c8a070" stroke-width="1.4" stroke-dasharray="3 4"/>
</svg>`;class $_{constructor(t,e){this.hud=t,this.onClose=e,this.pill=bi("button","collect panel"),this.pill.onclick=()=>{this.pill.blur(),this.openJournal?.()},t.root.append(this.pill),this.layer=bi("div","modal hidden"),this.layer.addEventListener("click",n=>{n.target===this.layer&&this.close()}),document.body.append(this.layer),this.banner=bi("div","banner hidden"),t.root.append(this.banner)}get open(){return!this.layer.classList.contains("hidden")}setCount(t,e){this.pill.innerHTML=`${Ba("scallop","#e08a4f")}<span>收集 ${t}/${e}</span>`}show(t){this.layer.replaceChildren(t),this.layer.classList.remove("hidden"),this.hud.setPrompt(null)}close(){this.open&&(this.layer.classList.add("hidden"),this.layer.replaceChildren(),this.onClose?.())}closeBtn(){const t=bi("button","modal-x","×");return t.setAttribute("aria-label","关闭"),t.onclick=()=>this.close(),t}postcard(t,e,n){const i=bi("div","postcard",`
      <div class="pc-head"><span class="pc-tag">漂流瓶 · ${e+1}/${n}</span><span class="pc-stamp">${Ba("bottle","#6aa8b8")}</span></div>
      <h2>${t.title}</h2>
      ${K_}
      <div class="pc-body">${t.text.map(o=>`<p>${o}</p>`).join("")}</div>
      <div class="pc-sign">—— ${t.from}</div>
      <div class="pc-hint">按 E 或 Esc 收起</div>`);i.append(this.closeBtn()),this.show(i)}journal(t,e,n,i){const o=bi("div","journal panel"),r=t.filter(c=>c.found).length;o.innerHTML=`<h2>海岛手账</h2><p class="j-sub">已收集 ${r}/${t.length} 件宝物 · 漂流瓶 ${e.filter(c=>c.found).length}/${e.length}</p>`;const a=bi("div","j-grid");for(const c of t){const h=bi(c.found&&c.special?"button":"div","j-cell"+(c.found?"":" locked")+(n===c?" on":""));h.innerHTML=`${Ba(c.icon,c.found?c.color:"#b8b0a4")}<b>${c.found?c.name:"？？？"}</b><small>${c.found?c.desc:c.hint}</small>`,c.found&&c.special&&(h.onclick=()=>{i(n===c?null:c),this.journal(t,e,n===c?null:c,i)}),a.append(h)}o.append(a);const l=bi("div","j-bottles");e.forEach((c,h)=>{const u=bi(c.found?"button":"div","j-bottle"+(c.found?"":" locked"),`${Ba("bottle",c.found?"#6aa8b8":"#b8b0a4")}<span>${c.found?c.title:"未找到的漂流瓶"}</span>`);c.found&&(u.onclick=()=>this.postcard(c,h,e.length)),l.append(u)}),o.append(l),t.some(c=>c.found&&c.special)&&o.append(bi("p","j-sub","点选特制水漂石即可换上使用")),o.append(this.closeBtn()),this.show(o)}cheer(t){this.banner.textContent=t,this.banner.classList.remove("hidden"),this.banner.animate([{opacity:0,transform:"translate(-50%, 10px) scale(.9)"},{opacity:1,transform:"translate(-50%, 0) scale(1)"}],{duration:300,easing:"ease-out"}),clearTimeout(this._bt),this._bt=setTimeout(()=>this.banner.classList.add("hidden"),2e3)}}const Z_=[{id:"conch",name:"粉纹大海螺",icon:"conch",color:"#f0a0a8",at:[-4.6,8.3],hint:"篝火旁的沙滩",desc:"贴在耳边能听见海风",conch:!0},{id:"star",name:"珊瑚海星",icon:"star",color:"#e8705a",at:[4.2,9.3],hint:"栈桥东侧的浅滩",desc:"暖暖的珊瑚红"},{id:"scallop",name:"珍珠扇贝",icon:"scallop",color:"#d8b8e0",at:[-8.6,6.4],hint:"西边椰树下的海湾",desc:"泛着淡淡的珠光"},{id:"glass",name:"海蓝玻璃珠",icon:"glass",color:"#5ab0d0",at:[8.4,7.6],hint:"沙滩椅东边的岸边",desc:"被海浪磨圆的蓝"},{id:"jade",name:"玉白扁鹅卵石",icon:"stone",color:"#c8d8b0",at:[.45,12.4],hint:"栈桥中段",desc:"特制水漂石 · 更稳",special:{tint:16774880,trail:16765562}},{id:"heart",name:"幸运心形石",icon:"heart",color:"#e88a8a",at:[-4.6,1.2],hint:"石阶西侧的草坡",desc:"特制水漂石 · 好运",special:{tint:16763072,trail:16756896}},{id:"iris",name:"虹彩海玻璃",icon:"glass",color:"#9ad8c0",at:[2.2,-9.6],hint:"灯塔旁的高台",desc:"特制水漂石 · 虹光拖尾",special:{tint:13168895,trail:10545407,rainbow:!0}},{id:"dollar",name:"花纹沙钱",icon:"dollar",color:"#e8d8b8",at:[-10,3],hint:"西岸的小沙湾",desc:"藏着一朵五瓣花"},{id:"clam",name:"月白珍珠蛤",icon:"clam",color:"#e8dcf0",at:[10,2],hint:"木屋后的东岸",desc:"像一小片月光"},{id:"conch2",name:"琥珀小螺",icon:"conch",color:"#e0a060",at:[2.6,3.6],hint:"通往木屋的小路",desc:"琥珀色的螺旋",conch:!0},{id:"star2",name:"橘色海星",icon:"star",color:"#f0a060",at:[-1.6,-3.2],hint:"上灯塔的石阶边",desc:"晒过太阳的颜色"},{id:"scallop2",name:"蜜桃扇贝",icon:"scallop",color:"#f4b088",at:[.8,4.6],hint:"草坡下的沙地",desc:"蜜桃色的细纹"}],J_=[{id:"b1",at:[-3.6,8.8],title:"写给海风的信",from:"一个路过的夏天",text:["如果你捡到这封信，就在沙滩上坐一会儿吧。","海风会把烦恼吹得很轻，浪花一遍遍把脚印抹平。","今天什么都不用着急，听一听潮水就好。"]},{id:"b2",at:[7,8.6],title:"夏日午后",from:"灯塔看守人",text:["午后的阳光落在海面上，碎成一片一片的金子。","我常常在这里打水漂，看石子一跳一跳跑向远方。","愿你也有这样一个慢悠悠的下午。"]},{id:"b3",at:[-9.6,5.2],title:"石子的旅行",from:"海边的孩子",text:["每一颗扁扁的石子，都想去海的那一边看看。","就算只跳了一下，也已经在水面上画过圆圈啦。","下次来的时候，记得和螃蟹打个招呼哦。"]}];function Q_(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,250,230,.5)"),e.addColorStop(1,"rgba(255,250,230,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.fillStyle="rgba(255,255,255,.9)",t.beginPath(),t.moveTo(32,2),t.lineTo(35,29),t.lineTo(62,32),t.lineTo(35,35),t.lineTo(32,62),t.lineTo(29,35),t.lineTo(2,32),t.lineTo(29,29),t.fill();const n=new Ii(s);return n.colorSpace=Be,n}function tb(s){const t=new Ye(1,28,14),e=t.attributes.position,n=[],i=new Et;for(let o=0;o<e.count;o++){let r=e.getX(o),a=e.getY(o),l=e.getZ(o);if(s==="heart"){const c=Math.atan2(l,r),h=Math.hypot(r,l),u=16*Math.pow(Math.sin(c),3)/17,f=-(13*Math.cos(c)-5*Math.cos(2*c)-2*Math.cos(3*c)-Math.cos(4*c))/17;r=u*h,l=f*h,i.set(15241354).lerp(new Et(16765120),Math.max(0,a)*.5)}else s==="iris"?i.setHSL(.45+.25*Math.sin(r*3+l*2),.55,.72):i.set(15920348).lerp(new Et(13162688),.5+.5*Math.sin(r*5+l*3));e.setXYZ(o,r,a*.32+.32,l*(s==="heart"?1:.85)),n.push(i.r,i.g,i.b)}return t.setAttribute("color",new se(n,3)),t.computeVertexNormals(),t}function eb(s,t){const e=s.id;let n,i=.1;if(e==="conch")n=ac({body:16509148,band:15239834,lip:16748448}),i=.09;else if(e==="conch2")n=ac({body:16178352,band:12614202,lip:15773824}),i=.075;else if(e==="star")n=_r({base:15229002}),i=.12;else if(e==="star2")n=_r({base:15899216,bump:16769712}),i=.11;else if(e==="scallop")n=Mr({base:16050420,band:13148376}),i=.1;else if(e==="scallop2")n=Mr({base:16771280,band:15769712}),i=.1;else if(e==="dollar")n=P0(),i=.08;else if(e==="clam")n=Mh({base:16446704,band:13680872}),i=.07;else if(e==="glass"){const r=new Ot(new Ye(.045,20,14),new Gn({color:5945568,roughness:.15,clearcoat:1,emissive:1724528,emissiveIntensity:.4}));return r.position.y=.04,r.castShadow=!0,r}else n=tb(e),i=.075;const o=new Ot(n,t);return o.scale.setScalar(i),o.castShadow=o.receiveShadow=!0,o}function nb(){const s=new ue,t=new ue;s.add(t);const e=[[0,0],[.05,0],[.058,.01],[.06,.15],[.05,.19],[.024,.23],[.022,.29],[.027,.3],[.024,.31]].map(([a,l])=>new Rt(a,l)),n=new Ot(new fc(e,20),new Gn({color:10148048,roughness:.08,transparent:!0,opacity:.42,clearcoat:1,depthWrite:!1,side:we}));n.renderOrder=2;const i=new Ot(new He(.026,.026,.13,12),new Pe({color:15983296,roughness:.9}));i.position.y=.09;const o=new Ot(new Ai(.027,.004,6,14).rotateX(Math.PI/2),new Pe({color:12603466,roughness:.8}));o.position.y=.09;const r=new Ot(new He(.022,.019,.04,12),new Pe({color:11569240,roughness:1}));return r.position.y=.32,t.add(i,o,r,n),t.rotation.z=Math.PI/2-.12,t.position.set(.15,.055,0),s.traverse(a=>{a.isMesh&&(a.castShadow=a!==n)}),s}function ib(){const s=new ue,t=new ei;t.cyl(.42,.36,.5,13125690,0,.05,0,20),t.cyl(.43,.43,.16,16183524,0,.38,0,20),t.cyl(.3,.42,.3,13125690,0,.61,0,20),t.cyl(.2,.3,.2,16183524,0,.86,0,20),t.cyl(.05,.06,.7,9069636,0,1.3,0,8),t.ball(.1,15777888,0,1.7,0,1,1,1,12),t.add(new Ai(.62,.1,10,32).rotateX(Math.PI/2),16183524,0,.04,0);for(let i=0;i<4;i++){const o=i*Math.PI/2;t.add(new Ai(.62,.105,10,6,Math.PI/4).rotateX(Math.PI/2),13125690,0,.04,0,0,o,0)}t.coil(0,.95,0,.08,3,.03,.015,14205080);const e=new Bs;e.moveTo(0,0),e.lineTo(.4,-.1),e.lineTo(0,-.22);const n=new Ot(new Gr(e),new Pe({color:15773760,side:we,roughness:.9}));return n.position.set(.05,1.6,0),s.add(t.build("soft"),n),s.userData.flag=n,s}class sb{constructor(t){this.game=t;const{island:e,hud:n,scene:i}=t;this.island=e,this.group=new ue,this.group.name="exploration",e.group.add(this.group);const o=I0(.55),r=Q_(),a=(y,S,T=16773832)=>{const E=new pi(new Pi({map:r,color:T,transparent:!0,depthWrite:!1,blending:en,toneMapped:!1}));return E.position.y=S,E.renderOrder=8,y.add(E),E};let l={};try{l=JSON.parse(localStorage.getItem("island.explore")||"{}")}catch{}const c=new Set(l.found||[]);this.persist=!new URLSearchParams(location.search).has("qa"),this.persist||c.clear(),this.items=Z_.map((y,S)=>{const T=this.snap(y.at[0],y.at[1]),E=new ue;E.position.copy(T),E.rotation.y=S*1.7;const _=eb(y,o);E.add(_);const b=a(E,.16,y.special?16769184:16774360);return this.group.add(E),{...y,pos:T,g:E,m:_,gl:b,found:c.has(y.id),i:S}}),this.bottles=J_.map((y,S)=>{const T=this.snap(y.at[0],y.at[1],!0),E=new ue;E.position.copy(T),E.rotation.y=.8+S*2.1;const _=nb();E.add(_);const b=a(E,.14,14218495);return this.group.add(E),{...y,pos:T,g:E,m:_,gl:b,found:c.has(y.id),i:S}});for(const y of this.items)y.g.visible=!y.found;this.buoy=ib(),this.buoy.position.set(-4.2,0,22.5),i.add(this.buoy),this.buoyGlow=oc(16765056,1.2,.25),this.buoyGlow.position.y=1.7,this.buoy.add(this.buoyGlow),this.buoyRing=0,t.skip.buoy=this.buoy.position,t.skip.onBuoy=()=>this.hitBuoy(),t.skip.onFinish=(y,S)=>{(y>=4||S&&y>0)&&t.boy.face.flash("celebrate",2.4)};const h=e.gallery;this.bellPos=h.at(1.2,2);const u=new ue;u.position.copy(h.at(1.62,2.4)),u.rotation.y=h.doorYaw+2.4;const f=new ei;f.cyl(.025,.03,1.45,5914154,0,.72,0,8),f.box(.04,.04,.36,5914154,0,1.42,-.15),u.add(f.build("wood"));const d=new ue;d.position.set(0,1.4,-.24),u.add(d);const g=[[0,0],[.04,-.01],[.06,-.06],[.07,-.14],[.1,-.19],[.1,-.2]].map(([y,S])=>new Rt(y,S)),x=new Pe({color:13146696,roughness:.45,metalness:.4,side:we}),p=new Ot(new fc(g,18),x);p.position.y=-.04,p.castShadow=!0;const m=new Ot(new Ye(.02,8,6),x);m.position.y=-.24;const v=new Ot(new He(.008,.008,.06,6),x);v.position.y=-.02,d.add(p,m,v),this.group.add(u),this.bellSwing=d,this.bellT=9,this.ui=new $_(n,()=>{}),this.ui.openJournal=()=>this.ui.journal(this.items,this.bottles,this.special,y=>this.equip(y)),this.special=null;const M=this.items.find(y=>y.id===l.special&&y.found);M&&this.equip(M,!0),this.refresh(),this.lookT=0}snap(t,e,n=!1){const i=this.island,o=(c,h)=>i.nav.at(c,h)&&!i.solid(c,h)&&(i.onPier(c,h)||!i.layerAt(c,h));let r=null;for(let c=0;c<4&&!r;c+=.1)for(let h=0;h<24;h++){const u=h/24*Math.PI*2,f=t+Math.cos(u)*c,d=e+Math.sin(u)*c;if(o(f,d)){r=[f,d];break}if(c===0)break}r||(r=[t,e]);let[a,l]=r;if(n){const c=new Rt(a,l).normalize();for(let h=0;h<.6;h+=.05){const u=a+c.x*.05,f=l+c.y*.05;if(i.terrain.at(u,f)<.06||i.solid(u,f))break;a=u,l=f}}return new L(a,i.getTerrainHeight(a,l),l)}save(){this.persist&&localStorage.setItem("island.explore",JSON.stringify({found:[...this.items,...this.bottles].filter(t=>t.found).map(t=>t.id),special:this.special?.id}))}refresh(){this.ui.setCount(this.items.filter(t=>t.found).length,this.items.length)}equip(t,e){this.special=t,this.game.skip.setSpecial(t?t.special:null),e||this.save()}get modal(){return this.ui.open}context(t){const e=this.game.boy.position,n=this.island;if(t==="lighthouse")return Math.hypot(e.x-this.bellPos.x,e.z-this.bellPos.z)<.9?{key:"E",text:"敲响灯塔钟",fn:()=>this.ringBell()}:null;if(t!=="island")return null;let i=null,o=1.05;for(const a of this.items){if(a.found||Math.abs(a.pos.y-e.y)>.8)continue;const l=Math.hypot(a.pos.x-e.x,a.pos.z-e.z);l<o&&(o=l,i={key:"E",text:"拾取 · "+a.name,fn:()=>this.pick(a),d:l})}for(const a of this.bottles){const l=Math.hypot(a.pos.x-e.x,a.pos.z-e.z);l<Math.max(o,1.3)&&(!i||l<o)&&Math.abs(a.pos.y-e.y)<.8&&(o=l,i={key:"E",text:a.found?"再读漂流瓶":"打开漂流瓶",fn:()=>this.read(a),d:l})}if(i)return i;const r=n.campfire;return Math.hypot(e.x-r.x,e.z-r.z)<1.75&&n.fire.boost<.5?{key:"E",text:"添柴烤火",fn:()=>this.stoke()}:n.onPier(e.x,e.z)&&e.z>n.pierRect.z0+1.5&&e.z<n.pierRect.z0+3.2&&this.items.some(a=>a.conch&&a.found)?{key:"E",text:"吹响海螺",fn:()=>this.blowConch()}:null}pick(t){const{boy:e,audio:n,hud:i}=this.game;t.found||(t.found=!0,e.act("pickup",.8,t.pos),e.face.flash("happy",2.2),n.pickup(),t.taking=0,t.special?(this.equip(t,!0),i.toast(`拾到 ${t.name} · 打水漂更稳啦`)):i.toast(`拾到 ${t.name}`),this.refresh(),this.save(),this.items.every(o=>o.found)&&(e.face.flash("celebrate",3),this.ui.cheer("海岛宝物全部集齐！")))}read(t){const{boy:e,audio:n}=this.game;t.found=!0,this.save(),e.yaw=Math.atan2(t.pos.x-e.position.x,t.pos.z-e.position.z),e.face.flash("happy",1.6),n.paper(),this.ui.postcard(t,t.i,this.bottles.length)}stoke(){const{boy:t,audio:e,hud:n}=this.game,i=this.island.campfire;this.island.fire.stoke(),e.crackle(),t.act("warm",3.2,i),t.face.flash("cozy",4),n.toast("添了一把柴，火光暖洋洋的")}ringBell(){const{boy:t,audio:e,atmo:n,hud:i}=this.game;this.bellT=0,e.towerBell(),n.callGulls(this.bellPos),t.act("reach",1.2,this.island.gallery.at(1.62,2.4)),t.face.flash("cozy",3),i.toast("钟声传向远方，海鸥飞近了")}blowConch(){const{boy:t,audio:e,atmo:n,hud:i}=this.game;e.conch(),n.callGulls(t.position),t.act("reach",1.8),t.face.flash("happy",2.4),i.toast("海螺声悠悠响起，海鸥盘旋而来")}hitBuoy(){const{audio:t,skip:e,boy:n}=this.game;t.buoy(),this.buoyRing=1;const i=new Et(1,.82,.4);for(let o=0;o<4;o++)e.fx.ring(this.buoy.position,1.6+o*.7,o*.14,1.8,1,i);this.ui.cheer("+完美掠过浮标!"),n.face.flash("celebrate",2.6)}update(t,e){const{boy:n,skip:i,furniture:o,space:r}=this.game;for(const c of[...this.items,...this.bottles]){const h=e*1.6+c.i*1.3+(c.title?.7:0),u=Math.pow(Math.max(0,Math.sin(h)),6),f=c.title&&c.found?.35:1;if(c.gl.material.opacity=(.25+.75*u)*f,c.gl.scale.setScalar(.1+.16*u),c.gl.material.rotation=e*.8+c.i,c.taking!=null){c.taking+=t;const d=Ft.clamp((c.taking-.25)/.45,0,1);c.g.position.y=c.pos.y+d*.35,c.g.scale.setScalar(Math.max(.001,1-d)),d>=1&&(c.g.visible=!1,c.taking=null,c.g.scale.setScalar(1),c.g.position.y=c.pos.y)}}this.buoyRing=Math.max(0,this.buoyRing-t*.8);const a=this.buoy;a.position.y=Math.sin(e*1.3)*.05-.05,a.rotation.set(Math.sin(e*1.1)*.07+Math.sin(e*14)*.15*this.buoyRing,e*.05,Math.cos(e*.9)*.07),a.userData.flag.rotation.y=Math.sin(e*3)*.3,this.buoyGlow.material.opacity=.2+this.buoyRing*.6+(this.game.ocean.time==="dusk"?.4:0),this.bellT+=t,this.bellSwing.rotation.z=Math.sin(this.bellT*7)*.3*Math.exp(-this.bellT*1.2);let l="idle";i.state==="charge"||i.state==="throw"?l="focus":i.state==="fly"?l=i.count>=4?"celebrate":"focus":o.active?l=o.active.it.kind==="bed"?"idle":"cozy":n.airborne||n.jog>.5?l="happy":r==="lighthouse"&&n.idleT>1.5&&(l="cozy"),n.face.set(l),n.face.update(t),this.lookT-=t,this.lookT<=0&&(this.lookT=.3,n.lookTarget=r==="island"?this.interest(e):null)}interest(t){const e=this.game.boy.position;let n=null,i=3.2;for(const o of this.game.life.crabs){if(o.hide>.5)continue;const r=Math.hypot(o.pos.x-e.x,o.pos.z-e.z);r<i&&(i=r,n=o.root.position)}for(const o of[...this.items,...this.bottles]){if(o.found)continue;const r=Math.hypot(o.pos.x-e.x,o.pos.z-e.z);r<i&&(i=r,n=o.pos)}if(n)return n;if(this.game.boy.idleT>2.5&&t%9<4.5){const o=new L(e.x,0,e.z);return o.lengthSq()<1&&o.set(0,0,1),o.normalize(),new L(e.x+o.x*12,e.y+.9,e.z+o.z*12)}return null}reset(){for(const t of this.items)t.found=!1,t.taking=null,t.g.visible=!0,t.g.scale.setScalar(1),t.g.position.y=t.pos.y;for(const t of this.bottles)t.found=!1;this.equip(null,!0),this.ui.close(),this.ui.banner.classList.add("hidden"),this.refresh()}}const Do=document.createElement("div");Do.className="loading";Do.textContent="正在登上小岛……";document.body.append(Do);async function ob(){const s=document.getElementById("app"),t=new iM({antialias:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=wh,t.toneMapping=Sh,t.outputColorSpace=Be,s.append(t.domElement);const e=new tm,n=new zn(50,innerWidth/innerHeight,.05,900),i=new s_(n,t.domElement),o=new __,[r,a]=await Promise.all([L2(e),Zh.create(e)]),l=y2(e,t),c=k2(e,r.props.wooden_cabin),h=a2(r),u=P_(r),f=N_(r),d=D_(r),g=U_(r),x=X_(t,e,n),p={renderer:t,scene:e,camera:n,orbit:i,island:r,ocean:l,cabin:c,foliage:h,atmo:u,prints:f,dust:d,decor:g,post:x,boy:a,audio:o,space:"island",time:0,paused:!1},m=new b_({times:yc,onTime:I=>p.setTime(I),onMute:I=>o.setMuted(I),onAction:()=>p.action(),onSkipToggle:()=>p.skip.forced=!p.skip.forced,onThrowStart:()=>{o.init(),p.throwStart()},onThrowEnd:()=>p.skip.release()});p.hud=m,p.setTime=I=>{l.setTime(I),u.setTime(I),f.setTime(I),d.setTime(I),m.setTime(I),c.setTime(I),g.setTime(I),x.setTime(I),r.expansion.setTime(I),p.skip&&p.skip.fx.tint.set(I==="dusk"?16767152:16777215)},m.setTime(l.time);const v=p.furniture=new M_({boy:a,island:r,cabin:c,hud:m}),M=p.skip=new p_({scene:e,boy:a,island:r,hud:m,audio:o}),y=p.life=j_(r,d),S=p.explore=new sb(p),T=new L;a.onStep=I=>{const k=r.layerAt(a.position.x,a.position.z);if(o.step(p.space!=="island"||r.onPier(a.position.x,a.position.z)||Rn(a.position.x,a.position.z)||!!k),p.space!=="island"||a.gaitAmt<.3||k)return;const B=E0(a.jog),X=a.stride*B*.5*a.gaitAmt+.02,Q=I==="L"?.08:-.08,rt=Math.sin(a.yaw),xt=Math.cos(a.yaw);if(T.set(a.position.x+rt*X+xt*Q,0,a.position.z+xt*X-rt*Q),f.add(T.x,T.z,a.yaw,I),a.jog>.45){const at=-a.stride*B*.5-.04;d.puff(a.position.x+rt*at-xt*Q,a.position.z+xt*at+rt*Q,-rt,-xt,4,a.jog)}},a.onLand=()=>{const I=a.position,k=r.layerAt(I.x,I.z);o.step(p.space!=="island"||r.onPier(I.x,I.z)||Rn(I.x,I.z)||!!k),p.space==="island"&&!k&&d.burst(I.x,I.z)};const E=r.gallery;p.world=()=>p.space==="cabin"?c:p.space==="lighthouse"?E:r,p.setSpace=(I,k=!1)=>{const B=p.space;p.space=I,p.camTween=null,k||(p.doorWalk=null,p.busy=!1,c.setDoor(0)),r.nav.climber=!1;const X=I==="cabin",Q=I==="lighthouse";i.clamp=X?at=>c.clampCamera(at):Q?null:at=>{const St=r.getTerrainHeight(at.x,at.z);at.y=Math.max(at.y,Math.max(St,0)+.3)},i.occlude=X?null:Q?at=>E.occludes(at):(at,St)=>r.occludes(at,St);const rt={yaw:i.yaw,dist:i.dist,pitch:i.pitch};let xt;if(X)a.place(c.entry.x,c.entry.y,c.entry.z,c.yaw+Math.PI),xt={yaw:c.yaw+Math.PI-.35,dist:2.2,pitch:.42};else if(Q)a.place(E.top.x,E.top.y,E.top.z,E.doorYaw+.35),xt={yaw:E.doorYaw+.35+1.25,dist:3,pitch:.3};else if(B==="lighthouse"){const at=E.entry;a.place(at.x,at.y,at.z,E.doorYaw),xt={yaw:a.yaw-Math.PI*.5,dist:4.2,pitch:.32}}else{const at=r.cabinDoor;a.place(at.x,at.y,at.z,c.yaw),xt={yaw:a.yaw+.35,dist:3.6,pitch:.3}}k?(xt.yaw=rt.yaw+Math.atan2(Math.sin(xt.yaw-rt.yaw),Math.cos(xt.yaw-rt.yaw)),p.camTween={from:rt,to:xt,t:0}):(Object.assign(i,xt),i.follow(a.position.clone().add(new L(0,.7,0)),0,!0))};const _=I=>{if(p.busy)return;const k=I==="lighthouse"||p.space==="lighthouse";if(p.busy=!0,k){m.setFade(!0),setTimeout(()=>{p.setSpace(I),m.setFade(!1),p.busy=!1},220);return}const B=a.position.clone(),X=(I==="cabin"?c.entry:r.cabinDoor).clone(),Q=I==="cabin"?[r.cabinDoor.clone(),X]:[c.exit.clone(),X];p.doorWalk={path:[B,...Q],space:I,t:0}};p.transition=_,p.context=()=>{if(p.busy||S.modal)return null;if(v.active)return v.active.i===v.active.seq.length-1?{key:"E",text:v.active.it.kind==="bed"?"起床":"起身",fn:()=>v.exit()}:null;if(M.busy)return null;const I=a.position;if(p.space==="cabin"&&Math.hypot(I.x-c.exit.x,I.z-c.exit.z)<.6)return{key:"E",text:"走出木屋",fn:()=>_("island")};const k=S.context(p.space);if(k?.d!=null)return k;const B=v.nearest(p.space);return B?{key:"E",text:B.label,fn:()=>v.enter(B)}:p.space==="lighthouse"?Math.hypot(I.x-E.exit.x,I.z-E.exit.z)<.75?{key:"E",text:"下灯塔",fn:()=>_("island")}:k:k||(p.space==="island"&&Math.hypot(I.x-r.cabinDoor.x,I.z-r.cabinDoor.z)<1.1&&Math.abs(I.y-r.cabinDoor.y)<.3?{key:"E",text:"进入木屋",fn:()=>_("cabin")}:p.space==="island"&&Math.hypot(I.x-E.entry.x,I.z-E.entry.z)<1.5?{key:"E",text:"登塔观景",fn:()=>_("lighthouse")}:p.space==="island"&&M.zone()?{key:"F",text:"按住蓄力打水漂",fn:()=>{M.begin()&&setTimeout(()=>M.release(),900)}}:null)},p.action=()=>p.context()?.fn();const b=new Set;addEventListener("keydown",I=>{if(o.init(),S.modal){(I.code==="Escape"||I.code==="KeyE")&&!I.repeat&&S.ui.close();return}if(b.add(I.code),I.code==="Space"&&(I.preventDefault(),I.repeat||p.jump()),I.code==="KeyF"&&!I.repeat&&p.throwStart(),I.code==="KeyE"&&!I.repeat){const k=p.context();k?.key==="E"&&k.fn()}}),addEventListener("keyup",I=>{b.delete(I.code),I.code==="KeyF"&&M.release()}),addEventListener("blur",()=>{b.clear(),M.release()}),p.canThrow=()=>!S.modal&&p.space==="island"&&!v.active&&!p.busy&&!M.busy&&!a.airborne&&!!M.zone(),p.throwStart=()=>{p.canThrow()&&M.begin()},p.canJump=()=>!S.modal&&!v.active&&!p.busy&&!M.busy&&!a.locked,p.jump=()=>{p.canJump()&&a.jump()};const w=p.touch=new I_({onWake:()=>o.init(),onAction:()=>{const I=p.context();I?.key==="E"&&I.fn()},onThrowStart:()=>{p.canThrow()?M.begin():p.space==="island"&&!M.busy&&!v.active&&m.toast("走到海边或栈桥尽头再打水漂吧")},onThrowEnd:()=>M.release(),onThrowAim:(I,k)=>M.nudgeAim(-I*.006,-k*.004),onJump:()=>p.jump()});let A=null;t.domElement.addEventListener("pointerdown",I=>{if(o.init(),!(I.button!==0||I.pointerType!=="mouse"||!p.canThrow())){if(M.forced){M.begin()&&(i.blockDrag=!0);return}A={x:I.clientX,y:I.clientY,t:setTimeout(()=>{A=null,p.canThrow()&&M.begin()&&(i.blockDrag=!0)},220)}}}),addEventListener("pointermove",I=>{A&&Math.hypot(I.clientX-A.x,I.clientY-A.y)>6&&(clearTimeout(A.t),A=null)}),addEventListener("pointerup",()=>{A&&(clearTimeout(A.t),A=null),i.blockDrag&&(i.blockDrag=!1,M.release())});const C=()=>{t.setSize(innerWidth,innerHeight),x.resize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<1?68:50,n.updateProjectionMatrix()};addEventListener("resize",C),C();const z=(...I)=>I.some(k=>b.has(k))?1:0;p.zones=new Set,p.step=I=>{p.time+=I;const k=z("KeyW","ArrowUp")-z("KeyS","ArrowDown")||w.y,B=z("KeyD","ArrowRight")-z("KeyA","ArrowLeft")||w.x,X=new L;if(!M.busy&&!p.busy&&!S.modal&&(k||B)){const nt=i.forward(),Z=new L(-nt.z,0,nt.x);X.addScaledVector(nt,k).addScaledVector(Z,B),X.length()>1&&X.normalize()}M.update(I,M.state==="charge"?-B:0,M.state==="charge"?k:0);const Q=!!z("ShiftLeft","ShiftRight")||Math.hypot(w.x,w.y)>=.65;if(p.doorWalk){const nt=p.doorWalk;nt.t=Math.min(1,nt.t+I/1.1);const[Z,ct,Mt]=nt.path,vt=Z.distanceTo(ct),Bt=ct.distanceTo(Mt),Ht=vt+Bt||1,Y=Ft.smoothstep(nt.t,.12,1),bt=Y*Ht,[_t,yt,W]=bt<vt?[Z,ct,bt/(vt||1)]:[ct,Mt,(bt-vt)/(Bt||1)],O=_t.clone().lerp(yt,W),G=Math.atan2(yt.x-_t.x,yt.z-_t.z);a.place(O.x,O.y,O.z,G),a.phase=(a.phase+I*2.4)%1,a.setPose($h(a.phase,.36,.3+.7*Math.sin(Math.PI*Y),0)),c.setDoor(Ft.smoothstep(nt.t,0,.3)),nt.t>=1&&(p.doorWalk=null,p.setSpace(nt.space,!0),p.busy=!1)}else c.doorOpen>0&&c.setDoor(Math.max(0,c.doorOpen-I*2.2)),a.update(I,X,p.world(),Q);if(p.camTween){const nt=p.camTween;nt.t=Math.min(1,nt.t+I/.8);const Z=nt.t*nt.t*(3-2*nt.t);for(const ct of["yaw","dist","pitch"])i[ct]=nt.from[ct]+(nt.to[ct]-nt.from[ct])*Z;nt.t>=1&&(p.camTween=null)}if(v.update(I),r.update(p.time),y.update(I,p.time,p.space==="island"?a.position:null),S.update(I,p.time),p.space==="island"){const nt=r.expansion.zoneAt(a.position.x,a.position.z);nt&&!p.zones.has(nt)&&(p.zones.add(nt),m.toast(nt==="grotto"?"发现了「秘境瀑布泻湖」":"发现了「风吹丘陵草甸」"))}u.update(p.time,n),h.flora.update(p.time),g.update(p.time),u.motes.visible=p.space!=="cabin",f.update(p.time),d.update(I);const rt=v.active?v.focus():a.position.clone().add(new L(0,.7,0));if(!v.active&&a.airborne&&(rt.y=a.groundY+.7+(a.position.y-a.groundY)*.45),M.busy&&!i.fixed){const nt=M.state==="fly"||M.state==="done"?M.flyDir:M.dir(),Z=Math.atan2(-nt.x,-nt.z)+(n.aspect<1?.25:.55),ct=Math.atan2(Math.sin(Z-i.yaw),Math.cos(Z-i.yaw));if((M.state==="charge"||M.state==="throw")&&(i.yaw+=ct*Math.min(1,I*4),i.pitch+=(.38-i.pitch)*Math.min(1,I*3),i.dist+=(4.6-i.dist)*Math.min(1,I*3)),rt.addScaledVector(nt,.8),M.state==="fly"||M.state==="done"){const Mt=M.state==="fly"?M.stone.position:M.endPos,vt=M.state==="fly"?Ft.smoothstep(M.t,.25,1.1):1-Ft.smoothstep(M.t,.7,1.8),Bt=Mt.clone().addScaledVector(nt,-1).setY(.2);rt.lerp(Bt,vt*.92),i.yaw+=ct*Math.min(1,I*2),i.pitch+=((vt>.3?.3:.38)-i.pitch)*Math.min(1,I*2),i.dist+=((vt>.3?5:4.6)-i.dist)*Math.min(1,I*2)}}i.follow(rt,I),l.update(p.time,n,a.position),u.horizon.update(p.time,n);const xt=p.context(),at=w.active&&xt?.key==="F"?null:xt;m.setPrompt(at?.key,at?.text);const St=M.state==="charge"||p.canThrow();m.setThrow(St,M.state==="charge"),w.update(xt?.key==="E",St,xt?.key==="E"?xt.text:"",p.canJump());const Nt=Math.hypot(a.position.x-r.campfire.x,a.position.z-r.campfire.z);o.update(I,p.space==="cabin"?.35:1,p.space==="cabin"?0:Math.max(0,1-Nt/6)*(1+r.fire.boost))},p.render=()=>x.render();const P=new L(0,0,8);p.setSpace("island"),a.place(P.x,r.getTerrainHeight(P.x,P.z),P.z,0),i.yaw=Math.PI,i.follow(a.position.clone().add(new L(0,.7,0)),0,!0),w_(p);let q=performance.now();t.setAnimationLoop(I=>{const k=Math.min(.05,(I-q)/1e3);q=I,!p.paused&&(p.step(k),p.render())}),Do.style.opacity=0,setTimeout(()=>Do.remove(),700)}ob().catch(s=>{console.error(s),Do.textContent="加载失败："+s.message});
