(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Zc="180",Rf=0,El=1,Cf=2,Mu=1,Su=2,di=3,Si=0,Mn=1,Ie=2,Ii=0,bs=1,wn=2,Al=3,Rl=4,Pf=5,Yi=100,Lf=101,If=102,Df=103,Nf=104,Uf=200,Ff=201,Of=202,zf=203,tc=204,ec=205,Bf=206,kf=207,Hf=208,Vf=209,Gf=210,Wf=211,Xf=212,qf=213,Yf=214,nc=0,ic=1,sc=2,Rs=3,rc=4,oc=5,ac=6,cc=7,bu=0,jf=1,Kf=2,Di=0,Zf=1,$f=2,Jf=3,wu=4,Qf=5,td=6,ed=7,Cl="attached",nd="detached",Tu=300,Cs=301,Ps=302,lc=303,hc=304,Wo=306,bi=1e3,gi=1001,Io=1002,gn=1003,Eu=1004,cr=1005,Tn=1006,bo=1007,xi=1008,si=1009,Au=1010,Ru=1011,_r=1012,$c=1013,Ki=1014,Vn=1015,Ir=1016,Jc=1017,Qc=1018,vr=1020,Cu=35902,Pu=35899,Lu=1021,Iu=1022,Ln=1023,yr=1026,Mr=1027,Xo=1028,tl=1029,Du=1030,el=1031,nl=1033,wo=33776,To=33777,Eo=33778,Ao=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37808,vc=37809,yc=37810,Mc=37811,Sc=37812,bc=37813,wc=37814,Tc=37815,Ec=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Lc=37821,Ic=36492,Dc=36494,Nc=36495,Uc=36283,Fc=36284,Oc=36285,zc=36286,Sr=2300,br=2301,na=2302,Pl=2400,Ll=2401,Il=2402,id=2500,sd=0,Nu=1,Bc=2,rd=3200,od=3201,Uu=0,ad=1,mi="",Ne="srgb",Sn="srgb-linear",Do="linear",Re="srgb",Qi=7680,Dl=519,cd=512,ld=513,hd=514,Fu=515,ud=516,fd=517,dd=518,pd=519,kc=35044,ws=35048,Nl="300 es",ii=2e3,No=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ul=1234567;const fr=Math.PI/180,Ls=180/Math.PI;function Gn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function il(s,t){return(s%t+t)%t}function md(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function gd(s,t,e){return s!==t?(e-s)/(t-s):0}function dr(s,t,e){return(1-e)*s+e*t}function xd(s,t,e,n){return dr(s,t,1-Math.exp(-e*n))}function _d(s,t=1){return t-Math.abs(il(s,t*2)-t)}function vd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function yd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Md(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Sd(s,t){return s+Math.random()*(t-s)}function bd(s){return s*(.5-Math.random())}function wd(s){s!==void 0&&(Ul=s);let t=Ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Td(s){return s*fr}function Ed(s){return s*Ls}function Ad(s){return(s&s-1)===0&&s!==0}function Rd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Cd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pd(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Kn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oe={DEG2RAD:fr,RAD2DEG:Ls,generateUUID:Gn,clamp:ge,euclideanModulo:il,mapLinear:md,inverseLerp:gd,lerp:dr,damp:xd,pingpong:_d,smoothstep:vd,smootherstep:yd,randInt:Md,randFloat:Sd,randFloatSpread:bd,seededRandom:wd,degToRad:Td,radToDeg:Ed,isPowerOfTwo:Ad,ceilPowerOfTwo:Rd,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Pd,normalize:Ee,denormalize:Kn};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*x,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const y=Math.sqrt(M),b=Math.atan2(y,m*_);g=Math.sin(g*b)/y,a=Math.sin(a*b)/y}const v=a*_;if(l=l*g+d*v,c=c*g+f*v,h=h*g+p*v,u=u*g+x*v,g===1-a){const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new L,Fl=new De;class pe{constructor(t,e,n,i,r,o,a,l,c){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],M=i[4],v=i[7],y=i[2],b=i[5],T=i[8];return r[0]=o*x+a*_+l*y,r[3]=o*g+a*M+l*b,r[6]=o*m+a*v+l*T,r[1]=c*x+h*_+u*y,r[4]=c*g+h*M+u*b,r[7]=c*m+h*v+u*T,r[2]=d*x+f*_+p*y,r[5]=d*g+f*M+p*b,r[8]=d*m+f*v+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new pe;function Ou(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ld(){const s=wr("canvas");return s.style.display="block",s}const Ol={};function Tr(s){s in Ol||(Ol[s]=!0,console.warn(s))}function Id(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const zl=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const s={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?Do:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Sn]:{primaries:t,whitePoint:n,transfer:Do,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}const Me=Dd();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ts;class Nd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=wr("canvas")),ts.width=t.width,ts.height=t.height;const i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ud=0;class sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ra(i[o].image)):r.push(ra(i[o]))}else r=ra(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ra(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;const oa=new L;class Ke extends Bs{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=gi,i=gi,r=Tn,o=xi,a=Ln,l=si,c=Ke.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Gn(),this.name="",this.source=new sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Tu;Ke.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,i=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,y=(m+1)/2,b=(h+d)/4,T=(u+x)/4,E=(p+g)/4;return M>v&&M>y?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=T/n):v>y?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=E/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=T/r,i=E/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ke(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new sl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends Od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zu extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zd extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Or.subVectors(this.max,qs),es.subVectors(t.a,qs),ns.subVectors(t.b,qs),is.subVectors(t.c,qs),wi.subVectors(ns,es),Ti.subVectors(is,ns),Fi.subVectors(es,is);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Fi.z,Fi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Fi.z,0,-Fi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Fi.y,Fi.x,0];return!aa(e,es,ns,is,Or)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,es,ns,is,Or))?!1:(zr.crossVectors(wi,Ti),e=[zr.x,zr.y,zr.z],aa(e,es,ns,is,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new L,new L,new L,new L,new L,new L,new L,new L],qn=new L,Fr=new Wn,es=new L,ns=new L,is=new L,wi=new L,Ti=new L,Fi=new L,qs=new L,Or=new L,zr=new L,Oi=new L;function aa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Oi.fromArray(s,r);const a=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Bd=new Wn,Ys=new L,ca=new L;class ri{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(ca)),this.expandByPoint(Ys.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ci=new L,la=new L,Br=new L,Ei=new L,ha=new L,kr=new L,ua=new L;class qo{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){la.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(la);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),a=Ei.dot(this.direction),l=-Ei.dot(Br),c=Ei.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(la).addScaledVector(Br,d),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,r){ha.subVectors(e,t),kr.subVectors(n,t),ua.crossVectors(ha,kr);let o=this.direction.dot(ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);const l=a*this.direction.dot(kr.crossVectors(Ei,kr));if(l<0)return null;const c=a*this.direction.dot(ha.cross(Ei));if(c<0||l+c>o)return null;const h=-a*Ei.dot(ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Hd)}lookAt(t,e,n){const i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ai.crossVectors(n,An),Ai.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ai.crossVectors(n,An)),Ai.normalize(),Hr.crossVectors(An,Ai),i[0]=Ai.x,i[4]=Hr.x,i[8]=An.x,i[1]=Ai.y,i[5]=Hr.y,i[9]=An.y,i[2]=Ai.z,i[6]=Hr.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],M=n[7],v=n[11],y=n[15],b=i[0],T=i[4],E=i[8],w=i[12],S=i[1],C=i[5],A=i[9],N=i[13],k=i[2],B=i[6],O=i[10],F=i[14],D=i[3],W=i[7],it=i[11],X=i[15];return r[0]=o*b+a*S+l*k+c*D,r[4]=o*T+a*C+l*B+c*W,r[8]=o*E+a*A+l*O+c*it,r[12]=o*w+a*N+l*F+c*X,r[1]=h*b+u*S+d*k+f*D,r[5]=h*T+u*C+d*B+f*W,r[9]=h*E+u*A+d*O+f*it,r[13]=h*w+u*N+d*F+f*X,r[2]=p*b+x*S+g*k+m*D,r[6]=p*T+x*C+g*B+m*W,r[10]=p*E+x*A+g*O+m*it,r[14]=p*w+x*N+g*F+m*X,r[3]=_*b+M*S+v*k+y*D,r[7]=_*T+M*C+v*B+y*W,r[11]=_*E+M*A+v*O+y*it,r[15]=_*w+M*N+v*F+y*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,M=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,v=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,y=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,b=e*_+n*M+i*v+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=_*T,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*m-n*d*m)*T,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*m+n*l*m)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=M*T,t[5]=(h*g*r-p*d*r+p*i*f-e*g*f-h*i*m+e*d*m)*T,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*m-e*l*m)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=v*T,t[9]=(p*u*r-h*x*r-p*n*f+e*x*f+h*n*m-e*u*m)*T,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=y*T,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*g+e*u*g)*T,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=l*c,M=l*h,v=l*u,y=n.x,b=n.y,T=n.z;return i[0]=(1-(x+m))*y,i[1]=(f+v)*y,i[2]=(p-M)*y,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+m))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+M)*T,i[9]=(g-_)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ss.set(i[0],i[1],i[2]).length();const o=ss.set(i[4],i[5],i[6]).length(),a=ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Yn.copy(this);const c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ii,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ii)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===No)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ii,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ii)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===No)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new L,Yn=new te,kd=new L(0,0,0),Hd=new L(1,1,1),Ai=new L,Hr=new L,An=new L,kl=new te,Hl=new De;class ln{constructor(t=0,e=0,n=0,i=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vd=0;const Vl=new L,rs=new De,li=new te,Vr=new L,js=new L,Gd=new L,Wd=new De,Gl=new L(1,0,0),Wl=new L(0,1,0),Xl=new L(0,0,1),ql={type:"added"},Xd={type:"removed"},os={type:"childadded",child:null},fa={type:"childremoved",child:null};class Ue extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new L,e=new ln,n=new De,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new pe}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Gl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(Xl,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(Xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(js,Vr,this.up):li.lookAt(Vr,js,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(li),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ql),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ql),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ue.DEFAULT_UP=new L(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new L,hi=new L,da=new L,ui=new L,as=new L,cs=new L,Yl=new L,pa=new L,ma=new L,ga=new L,xa=new Te,_a=new Te,va=new Te;class Hn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),jn.subVectors(t,e),i.cross(jn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){jn.subVectors(i,e),hi.subVectors(n,e),da.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(hi),l=jn.dot(da),c=hi.dot(hi),h=hi.dot(da),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return xa.setScalar(0),_a.setScalar(0),va.setScalar(0),xa.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),va.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xa,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(t,e,n,i){return jn.subVectors(n,e),hi.subVectors(t,e),jn.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),jn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;as.subVectors(i,n),cs.subVectors(r,n),pa.subVectors(t,n);const l=as.dot(pa),c=cs.dot(pa);if(l<=0&&c<=0)return e.copy(n);ma.subVectors(t,i);const h=as.dot(ma),u=cs.dot(ma);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(as,o);ga.subVectors(t,r);const f=as.dot(ga),p=cs.dot(ga);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(cs,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Yl.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Yl,a);const m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function ya(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=il(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ya(o,r,t+1/3),this.g=ya(o,r,t),this.b=ya(o,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Me.workingToColorSpace(dn.copy(this),t),Math.round(ge(dn.r*255,0,255))*65536+Math.round(ge(dn.g*255,0,255))*256+Math.round(ge(dn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(dn.copy(this),e);const n=dn.r,i=dn.g,r=dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ne){Me.workingToColorSpace(dn.copy(this),t);const e=dn.r,n=dn.g,i=dn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Gr);const n=dr(Ri.h,Gr.h,e),i=dr(Ri.s,Gr.s,e),r=dr(Ri.l,Gr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new kt;kt.NAMES=ku;let qd=0;class $n extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=bs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class In extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new L,Wr=new Et;let Yd=0;class Fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}}class Hu extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vu extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let jd=0;const zn=new te,Ma=new Ue,ls=new L,Rn=new Wn,Ks=new Wn,nn=new L;class Oe extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Vu:Hu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Rn.min,Ks.min),Rn.expandByPoint(nn),nn.addVectors(Rn.max,Ks.max),Rn.expandByPoint(nn)):(Rn.expandByPoint(Ks.min),Rn.expandByPoint(Ks.max))}Rn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(t,c),nn.add(ls)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new L,l[E]=new L;const c=new L,h=new L,u=new L,d=new Et,f=new Et,p=new Et,x=new L,g=new L;function m(E,w,S){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[E].add(x),a[w].add(x),a[S].add(x),l[E].add(g),l[w].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,w=_.length;E<w;++E){const S=_[E],C=S.start,A=S.count;for(let N=C,k=C+A;N<k;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new L,v=new L,y=new L,b=new L;function T(E){y.fromBufferAttribute(i,E),b.copy(y);const w=a[E];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),v.crossVectors(b,w);const C=v.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,C)}for(let E=0,w=_.length;E<w;++E){const S=_[E],C=S.start,A=S.count;for(let N=C,k=C+A;N<k;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new te,zi=new qo,Xr=new ri,Kl=new L,qr=new L,Yr=new L,jr=new L,Sa=new L,Kr=new L,Zl=new L,Zr=new L;class ie extends Ue{constructor(t=new Oe,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Sa.fromBufferAttribute(u,t),o?Kr.addScaledVector(Sa,h):Kr.addScaledVector(Sa.sub(e),h))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(Xr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Xr,Kl)===null||zi.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(jl.copy(r).invert(),zi.copy(t.ray).applyMatrix4(jl),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,y=M;v<y;v+=3){const b=a.getX(v),T=a.getX(v+1),E=a.getX(v+2);i=$r(this,m,t,n,c,h,u,b,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const _=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);i=$r(this,o,t,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,y=M;v<y;v+=3){const b=v,T=v+1,E=v+2;i=$r(this,m,t,n,c,h,u,b,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const _=g,M=g+1,v=g+2;i=$r(this,o,t,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Kd(s,t,e,n,i,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Si,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:s}}function $r(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,qr),s.getVertexPosition(l,Yr),s.getVertexPosition(c,jr);const h=Kd(s,t,e,n,qr,Yr,jr,Zl);if(h){const u=new L;Hn.getBarycoord(Zl,qr,Yr,jr,u),i&&(h.uv=Hn.getInterpolatedAttribute(i,a,l,c,u,new Et)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};Hn.getNormal(qr,Yr,jr,d.normal),h.face=d,h.barycoord=u}return h}class Dn extends Oe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function p(x,g,m,_,M,v,y,b,T,E,w){const S=v/T,C=y/E,A=v/2,N=y/2,k=b/2,B=T+1,O=E+1;let F=0,D=0;const W=new L;for(let it=0;it<O;it++){const X=it*C-N;for(let K=0;K<B;K++){const rt=K*S-A;W[x]=rt*_,W[g]=X*M,W[m]=k,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(K/T),u.push(1-it/E),F+=1}}for(let it=0;it<E;it++)for(let X=0;X<T;X++){const K=d+X+B*it,rt=d+X+B*(it+1),_t=d+(X+1)+B*(it+1),At=d+(X+1)+B*it;l.push(K,rt,At),l.push(rt,_t,At),D+=6}a.addGroup(f,D,w),f+=D,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Is(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function vn(s){const t={};for(let e=0;e<s.length;e++){const n=Is(s[e]);for(const i in n)t[i]=n[i]}return t}function Zd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const $d={clone:Is,merge:vn};var Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new L,$l=new Et,Jl=new Et;class yn extends Wu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,$l,Jl),e.subVectors(Jl,$l)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class tp extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new yn(hs,us,t,e);i.layers=this.layers,this.add(i);const r=new yn(hs,us,t,e);r.layers=this.layers,this.add(r);const o=new yn(hs,us,t,e);o.layers=this.layers,this.add(o);const a=new yn(hs,us,t,e);a.layers=this.layers,this.add(a);const l=new yn(hs,us,t,e);l.layers=this.layers,this.add(l);const c=new yn(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Xu extends Ke{constructor(t=[],e=Cs,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ep extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xu(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dn(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ii});r.uniforms.tEquirect.value=e;const o=new ie(i,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Tn),new tp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class de extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const np={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(np)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class rl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new rl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ip extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new L;class Er{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Er(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ni extends $n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const Zs=new L,ds=new L,ps=new L,ms=new Et,$s=new Et,Yu=new te,Jr=new L,Js=new L,Qr=new L,Ql=new Et,wa=new Et,th=new Et;class Mi extends Ue{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qu(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Er(n,3,0,!1)),fs.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new Et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;to(Jr.set(-.5,-.5,0),ps,o,ds,i,r),to(Js.set(.5,-.5,0),ps,o,ds,i,r),to(Qr.set(.5,.5,0),ps,o,ds,i,r),Ql.set(0,0),wa.set(1,0),th.set(1,1);let a=t.ray.intersectTriangle(Jr,Js,Qr,!1,Zs);if(a===null&&(to(Js.set(-.5,.5,0),ps,o,ds,i,r),wa.set(0,1),a=t.ray.intersectTriangle(Jr,Qr,Js,!1,Zs),a===null))return;const l=t.ray.origin.distanceTo(Zs);l<t.near||l>t.far||e.push({distance:l,point:Zs.clone(),uv:Hn.getInterpolation(Zs,Jr,Js,Qr,Ql,wa,th,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function to(s,t,e,n,i,r){ms.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?($s.x=r*ms.x-i*ms.y,$s.y=i*ms.x+r*ms.y):$s.copy(ms),s.copy(t),s.x+=$s.x,s.y+=$s.y,s.applyMatrix4(Yu)}const eh=new L,nh=new Te,ih=new Te,sp=new L,sh=new te,eo=new L,Ta=new ri,rh=new te,Ea=new qo;class rp extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cl,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eo),this.boundingBox.expandByPoint(eo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eo),this.boundingSphere.expandByPoint(eo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),t.ray.intersectsSphere(Ta)!==!1&&(rh.copy(i).invert(),Ea.copy(t.ray).applyMatrix4(rh),!(this.boundingBox!==null&&Ea.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ea)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Cl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;nh.fromBufferAttribute(i.attributes.skinIndex,t),ih.fromBufferAttribute(i.attributes.skinWeight,t),eh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=ih.getComponent(r);if(o!==0){const a=nh.getComponent(r);sh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(sp.copy(eh).applyMatrix4(sh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class ju extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yo extends Ke{constructor(t=null,e=1,n=1,i,r,o,a,l,c=gn,h=gn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const oh=new te,op=new te;class ol{constructor(t=[],e=[]){this.uuid=Gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:op;oh.multiplyMatrices(a,e[r]),oh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ol(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Yo(e,t,t,Ln,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ju),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Uo extends Fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new te,ah=new te,no=[],ch=new Wn,ap=new te,Qs=new ie,tr=new ri;class Zn extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ap)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),ch.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(ch)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),tr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),ah.multiplyMatrices(n,gs),Qs.matrixWorld=ah,Qs.raycast(t,no);for(let o=0,a=no.length;o<a;o++){const l=no[o];l.instanceId=r,l.object=this,e.push(l)}no.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yo(new Float32Array(i*this.count),i,this.count,Xo,Vn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Aa=new L,cp=new L,lp=new pe;class Wi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Aa.subVectors(n,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Aa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lp.getNormalMatrix(t),i=this.coplanarPoint(Aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new ri,hp=new Et(.5,.5),io=new L;class al{constructor(t=new Wi,e=new Wi,n=new Wi,i=new Wi,r=new Wi,o=new Wi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],M=r[13],v=r[14],y=r[15];if(i[0].setComponents(c-o,f-h,m-p,y-_).normalize(),i[1].setComponents(c+o,f+h,m+p,y+_).normalize(),i[2].setComponents(c+a,f+u,m+x,y+M).normalize(),i[3].setComponents(c-a,f-u,m-x,y-M).normalize(),n)i[4].setComponents(l,d,g,v).normalize(),i[5].setComponents(c-l,f-d,m-g,y-v).normalize();else if(i[4].setComponents(c-l,f-d,m-g,y-v).normalize(),e===ii)i[5].setComponents(c+l,f+d,m+g,y+v).normalize();else if(e===No)i[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);const e=hp.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(io.x=i.normal.x>0?t.max.x:t.min.x,io.y=i.normal.y>0?t.max.y:t.min.y,io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ku extends $n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fo=new L,Oo=new L,lh=new te,er=new qo,so=new ri,Ra=new L,hh=new L;class cl extends Ue{constructor(t=new Oe,e=new Ku){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Fo.fromBufferAttribute(e,i-1),Oo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fo.distanceTo(Oo);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;lh.copy(i).invert(),er.copy(t.ray).applyMatrix4(lh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),_=h.getX(x+1),M=ro(this,t,er,l,m,_,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=ro(this,t,er,l,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=ro(this,t,er,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=ro(this,t,er,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ro(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Fo.fromBufferAttribute(a,i),Oo.fromBufferAttribute(a,r),e.distanceSqToSegment(Fo,Oo,Ra,hh)>n)return;Ra.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ra);if(!(c<t.near||c>t.far))return{distance:c,point:hh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const uh=new L,fh=new L;class up extends cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)uh.fromBufferAttribute(e,i),fh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+uh.distanceTo(fh);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fp extends cl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class jo extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dh=new te,Hc=new qo,oo=new ri,ao=new L;class Ko extends Ue{constructor(t=new Oe,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;dh.copy(i).invert(),Hc.copy(t.ray).applyMatrix4(dh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);ao.fromBufferAttribute(u,g),ph(ao,g,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)ao.fromBufferAttribute(u,p),ph(ao,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ph(s,t,e,n,i,r,o){const a=Hc.distanceSqToPoint(s);if(a<e){const l=new L;Hc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ks extends Ke{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zu extends Ke{constructor(t,e,n=Ki,i,r,o,a=gn,l=gn,c,h=yr,u=1){if(h!==yr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $u extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zo extends Oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class on extends Oe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const x=[],g=n/2;let m=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function _(){const v=new L,y=new L;let b=0;const T=(e-t)/n;for(let E=0;E<=r;E++){const w=[],S=E/r,C=S*(e-t)+t;for(let A=0;A<=i;A++){const N=A/i,k=N*l+a,B=Math.sin(k),O=Math.cos(k);y.x=C*B,y.y=-S*n+g,y.z=C*O,u.push(y.x,y.y,y.z),v.set(B,T,O).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-S),w.push(p++)}x.push(w)}for(let E=0;E<i;E++)for(let w=0;w<r;w++){const S=x[w][E],C=x[w+1][E],A=x[w+1][E+1],N=x[w][E+1];(t>0||w!==0)&&(h.push(S,C,N),b+=3),(e>0||w!==r-1)&&(h.push(C,A,N),b+=3)}c.addGroup(m,b,0),m+=b}function M(v){const y=p,b=new Et,T=new L;let E=0;const w=v===!0?t:e,S=v===!0?1:-1;for(let A=1;A<=i;A++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const C=p;for(let A=0;A<=i;A++){const k=A/i*l+a,B=Math.cos(k),O=Math.sin(k);T.x=w*O,T.y=g*S,T.z=w*B,u.push(T.x,T.y,T.z),d.push(0,S,0),b.x=B*.5+.5,b.y=O*.5*S+.5,f.push(b.x,b.y),p++}for(let A=0;A<i;A++){const N=y+A,k=C+A;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zo extends on{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new zo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ll extends Oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new L,v=new L,y=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],y),l(M,v,y,_)}function l(_,M,v,y){const b=y+1,T=[];for(let E=0;E<=b;E++){T[E]=[];const w=_.clone().lerp(v,E/b),S=M.clone().lerp(v,E/b),C=b-E;for(let A=0;A<=C;A++)A===0&&E===b?T[E][A]=w:T[E][A]=w.clone().lerp(S,A/C)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){const S=Math.floor(w/2);w%2===0?(d(T[E][S+1]),d(T[E+1][S]),d(T[E][S])):(d(T[E][S+1]),d(T[E+1][S+1]),d(T[E+1][S]))}}function c(_){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const v=g(_)/2/Math.PI+.5,y=m(_)/Math.PI+.5;o.push(v,1-y)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){const M=o[_+0],v=o[_+2],y=o[_+4],b=Math.max(M,v,y),T=Math.min(M,v,y);b>.9&&T<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){const v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){const _=new L,M=new L,v=new L,y=new L,b=new Et,T=new Et,E=new Et;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),y.copy(_).add(M).add(v).divideScalar(3);const C=g(y);x(b,S+0,_,C),x(T,S+2,M,C),x(E,S+4,v,C)}}function x(_,M,v,y){y<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=y/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.vertices,t.indices,t.radius,t.details)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Et:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],o=[],a=new L,l=new te;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ge(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ge(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hl extends oi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dp extends hl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ul(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const co=new L,Ca=new ul,Pa=new ul,La=new ul;class pp extends oi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(co.subVectors(i[0],i[1]).add(i[0]),c=co);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(co.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ca.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Pa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),La.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Pa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),La.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ca.calc(l),Pa.calc(l),La.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function mp(s,t){const e=1-s;return e*e*t}function gp(s,t){return 2*(1-s)*s*t}function xp(s,t){return s*s*t}function pr(s,t,e,n){return mp(s,t)+gp(s,e)+xp(s,n)}function _p(s,t){const e=1-s;return e*e*e*t}function vp(s,t){const e=1-s;return 3*e*e*s*t}function yp(s,t){return 3*(1-s)*s*s*t}function Mp(s,t){return s*s*s*t}function mr(s,t,e,n,i){return _p(s,t)+vp(s,e)+yp(s,n)+Mp(s,i)}class Ju extends oi{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,i.x,r.x,o.x,a.x),mr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sp extends oi{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,i.x,r.x,o.x,a.x),mr(t,i.y,r.y,o.y,a.y),mr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qu extends oi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bp extends oi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends oi{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,i.x,r.x,o.x),pr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends oi{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,i.x,r.x,o.x),pr(t,i.y,r.y,o.y),pr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ef extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(mh(a,l.x,c.x,h.x,u.x),mh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Et().fromArray(i))}return this}}var Vc=Object.freeze({__proto__:null,ArcCurve:dp,CatmullRomCurve3:pp,CubicBezierCurve:Ju,CubicBezierCurve3:Sp,EllipseCurve:hl,LineCurve:Qu,LineCurve3:bp,QuadraticBezierCurve:tf,QuadraticBezierCurve3:wp,SplineCurve:ef});class Tp extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Vc[i.type]().fromJSON(i))}return this}}class Bo extends Tp{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Qu(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new tf(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Ju(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ef(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new hl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Dr extends Bo{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Bo().fromJSON(i))}return this}}function Ep(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=nf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lp(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ar(r,o,e,a,l,c,0),o}function nf(s,t,e,n,i){let r;if(i===Vp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=gh(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gh(o/n|0,s[o],s[o+1],r);return r&&Ds(r,r.next)&&(Cr(r),r=r.next),r}function $i(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Fp(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Rp(s,n,i,r):Ap(s)){t.push(l.i,s.i,c.i),Cr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Cp($i(s),t),Ar(s,t,e,n,i,r,2)):o===2&&Pp(s,t,e,n,i,r):Ar($i(s),t,e,n,i,r,1);break}}}function Ap(s){const t=s.prev,e=s,n=s.next;if(Ve(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&lr(i,a,r,l,o,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rp(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ve(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),m=Gc(f,p,t,e,n),_=Gc(x,g,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&lr(a,h,l,u,c,d,M.x,M.y)&&Ve(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&lr(a,h,l,u,c,d,v.x,v.y)&&Ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&lr(a,h,l,u,c,d,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&lr(a,h,l,u,c,d,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Cp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Ds(n,i)&&rf(n,e,e.next,i)&&Rr(n,i)&&Rr(i,n)&&(t.push(n.i,e.i,i.i),Cr(e),Cr(e.next),e=s=i),e=e.next}while(e!==s);return $i(e)}function Pp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bp(o,a)){let l=of(o,a);o=$i(o,o.next),l=$i(l,l.next),Ar(o,t,e,n,i,r,0),Ar(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Lp(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=nf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(zp(c))}i.sort(Ip);for(let r=0;r<i.length;r++)e=Dp(i[r],e);return e}function Ip(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Dp(s,t){const e=Np(s,t);if(!e)return t;const n=of(e,s);return $i(n,n.next),$i(e,e.next)}function Np(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Ds(s,e))return e;do{if(Ds(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Rr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Up(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Up(s,t){return Ve(s.prev,s,t.prev)<0&&Ve(t.next,s,s.next)<0}function Fp(s,t,e,n){let i=s;do i.z===0&&(i.z=Gc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Op(i)}function Op(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Gc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function zp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function sf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function lr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&sf(s,t,e,n,i,r,o,a)}function Bp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!kp(s,t)&&(Rr(s,t)&&Rr(t,s)&&Hp(s,t)&&(Ve(s.prev,s,t.prev)||Ve(s,t.prev,t))||Ds(s,t)&&Ve(s.prev,s,s.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ds(s,t){return s.x===t.x&&s.y===t.y}function rf(s,t,e,n){const i=ho(Ve(s,t,e)),r=ho(Ve(s,t,n)),o=ho(Ve(e,n,s)),a=ho(Ve(e,n,t));return!!(i!==r&&o!==a||i===0&&lo(s,e,t)||r===0&&lo(s,n,t)||o===0&&lo(e,s,n)||a===0&&lo(e,t,n))}function lo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ho(s){return s>0?1:s<0?-1:0}function kp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Rr(s,t){return Ve(s.prev,s,s.next)<0?Ve(s,t,s.next)>=0&&Ve(s,s.prev,t)>=0:Ve(s,t,s.prev)<0||Ve(s,s.next,t)<0}function Hp(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function of(s,t){const e=Wc(s.i,s.x,s.y),n=Wc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gh(s,t,e,n){const i=Wc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Cr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Gp{static triangulate(t,e,n=2){return Ep(t,e,n)}}class _i{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return _i.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];xh(t),_h(n,t);let o=t.length;e.forEach(xh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,_h(n,e[l]);const a=Gp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function xh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _h(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class $o extends Oe{constructor(t=new Dr([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Wp;let M,v=!1,y,b,T,E;m&&(M=m.getSpacedPoints(h),v=!0,d=!1,y=m.computeFrenetFrames(h,!1),b=new L,T=new L,E=new L),d||(g=0,f=0,p=0,x=0);const w=a.extractPoints(c);let S=w.shape;const C=w.holes;if(!_i.isClockWise(S)){S=S.reverse();for(let ut=0,ct=C.length;ut<ct;ut++){const at=C[ut];_i.isClockWise(at)&&(C[ut]=at.reverse())}}function N(ut){const at=10000000000000001e-36;let J=ut[0];for(let mt=1;mt<=ut.length;mt++){const gt=mt%ut.length,Pt=ut[gt],Jt=Pt.x-J.x,$t=Pt.y-J.y,I=Jt*Jt+$t*$t,R=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(J.x),Math.abs(J.y)),j=at*R*R;if(I<=j){ut.splice(gt,1),mt--;continue}J=Pt}}N(S),C.forEach(N);const k=C.length,B=S;for(let ut=0;ut<k;ut++){const ct=C[ut];S=S.concat(ct)}function O(ut,ct,at){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(ct,at)}const F=S.length;function D(ut,ct,at){let J,mt,gt;const Pt=ut.x-ct.x,Jt=ut.y-ct.y,$t=at.x-ut.x,I=at.y-ut.y,R=Pt*Pt+Jt*Jt,j=Pt*I-Jt*$t;if(Math.abs(j)>Number.EPSILON){const tt=Math.sqrt(R),lt=Math.sqrt($t*$t+I*I),ot=ct.x-Jt/tt,Rt=ct.y+Pt/tt,Ct=at.x-I/lt,Wt=at.y+$t/lt,Xt=((Ct-ot)*I-(Wt-Rt)*$t)/(Pt*I-Jt*$t);J=ot+Pt*Xt-ut.x,mt=Rt+Jt*Xt-ut.y;const St=J*J+mt*mt;if(St<=2)return new Et(J,mt);gt=Math.sqrt(St/2)}else{let tt=!1;Pt>Number.EPSILON?$t>Number.EPSILON&&(tt=!0):Pt<-Number.EPSILON?$t<-Number.EPSILON&&(tt=!0):Math.sign(Jt)===Math.sign(I)&&(tt=!0),tt?(J=-Jt,mt=Pt,gt=Math.sqrt(R)):(J=Pt,mt=Jt,gt=Math.sqrt(R/2))}return new Et(J/gt,mt/gt)}const W=[];for(let ut=0,ct=B.length,at=ct-1,J=ut+1;ut<ct;ut++,at++,J++)at===ct&&(at=0),J===ct&&(J=0),W[ut]=D(B[ut],B[at],B[J]);const it=[];let X,K=W.concat();for(let ut=0,ct=k;ut<ct;ut++){const at=C[ut];X=[];for(let J=0,mt=at.length,gt=mt-1,Pt=J+1;J<mt;J++,gt++,Pt++)gt===mt&&(gt=0),Pt===mt&&(Pt=0),X[J]=D(at[J],at[gt],at[Pt]);it.push(X),K=K.concat(X)}let rt;if(g===0)rt=_i.triangulateShape(B,C);else{const ut=[],ct=[];for(let at=0;at<g;at++){const J=at/g,mt=f*Math.cos(J*Math.PI/2),gt=p*Math.sin(J*Math.PI/2)+x;for(let Pt=0,Jt=B.length;Pt<Jt;Pt++){const $t=O(B[Pt],W[Pt],gt);Bt($t.x,$t.y,-mt),J===0&&ut.push($t)}for(let Pt=0,Jt=k;Pt<Jt;Pt++){const $t=C[Pt];X=it[Pt];const I=[];for(let R=0,j=$t.length;R<j;R++){const tt=O($t[R],X[R],gt);Bt(tt.x,tt.y,-mt),J===0&&I.push(tt)}J===0&&ct.push(I)}}rt=_i.triangulateShape(ut,ct)}const _t=rt.length,At=p+x;for(let ut=0;ut<F;ut++){const ct=d?O(S[ut],K[ut],At):S[ut];v?(T.copy(y.normals[0]).multiplyScalar(ct.x),b.copy(y.binormals[0]).multiplyScalar(ct.y),E.copy(M[0]).add(T).add(b),Bt(E.x,E.y,E.z)):Bt(ct.x,ct.y,0)}for(let ut=1;ut<=h;ut++)for(let ct=0;ct<F;ct++){const at=d?O(S[ct],K[ct],At):S[ct];v?(T.copy(y.normals[ut]).multiplyScalar(at.x),b.copy(y.binormals[ut]).multiplyScalar(at.y),E.copy(M[ut]).add(T).add(b),Bt(E.x,E.y,E.z)):Bt(at.x,at.y,u/h*ut)}for(let ut=g-1;ut>=0;ut--){const ct=ut/g,at=f*Math.cos(ct*Math.PI/2),J=p*Math.sin(ct*Math.PI/2)+x;for(let mt=0,gt=B.length;mt<gt;mt++){const Pt=O(B[mt],W[mt],J);Bt(Pt.x,Pt.y,u+at)}for(let mt=0,gt=C.length;mt<gt;mt++){const Pt=C[mt];X=it[mt];for(let Jt=0,$t=Pt.length;Jt<$t;Jt++){const I=O(Pt[Jt],X[Jt],J);v?Bt(I.x,I.y+M[h-1].y,M[h-1].x+at):Bt(I.x,I.y,u+at)}}}Z(),st();function Z(){const ut=i.length/3;if(d){let ct=0,at=F*ct;for(let J=0;J<_t;J++){const mt=rt[J];Ot(mt[2]+at,mt[1]+at,mt[0]+at)}ct=h+g*2,at=F*ct;for(let J=0;J<_t;J++){const mt=rt[J];Ot(mt[0]+at,mt[1]+at,mt[2]+at)}}else{for(let ct=0;ct<_t;ct++){const at=rt[ct];Ot(at[2],at[1],at[0])}for(let ct=0;ct<_t;ct++){const at=rt[ct];Ot(at[0]+F*h,at[1]+F*h,at[2]+F*h)}}n.addGroup(ut,i.length/3-ut,0)}function st(){const ut=i.length/3;let ct=0;wt(B,ct),ct+=B.length;for(let at=0,J=C.length;at<J;at++){const mt=C[at];wt(mt,ct),ct+=mt.length}n.addGroup(ut,i.length/3-ut,1)}function wt(ut,ct){let at=ut.length;for(;--at>=0;){const J=at;let mt=at-1;mt<0&&(mt=ut.length-1);for(let gt=0,Pt=h+g*2;gt<Pt;gt++){const Jt=F*gt,$t=F*(gt+1),I=ct+J+Jt,R=ct+mt+Jt,j=ct+mt+$t,tt=ct+J+$t;ce(I,R,j,tt)}}}function Bt(ut,ct,at){l.push(ut),l.push(ct),l.push(at)}function Ot(ut,ct,at){ue(ut),ue(ct),ue(at);const J=i.length/3,mt=_.generateTopUV(n,i,J-3,J-2,J-1);U(mt[0]),U(mt[1]),U(mt[2])}function ce(ut,ct,at,J){ue(ut),ue(ct),ue(J),ue(ct),ue(at),ue(J);const mt=i.length/3,gt=_.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);U(gt[0]),U(gt[1]),U(gt[3]),U(gt[1]),U(gt[2]),U(gt[3])}function ue(ut){i.push(l[ut*3+0]),i.push(l[ut*3+1]),i.push(l[ut*3+2])}function U(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Vc[i.type]().fromJSON(i)),new $o(n,t.options)}}const Wp={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-u),new Et(d,1-p),new Et(x,1-m)]:[new Et(a,1-l),new Et(h,1-u),new Et(f,1-p),new Et(g,1-m)]}};function Xp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fl extends ll{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fl(t.radius,t.detail)}}class mn extends Oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const _=m*d-o;for(let M=0;M<c;M++){const v=M*u-r;p.push(v,-_,0),x.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const M=_+c*m,v=_+c*(m+1),y=_+1+c*(m+1),b=_+1+c*m;f.push(M,v,b),f.push(v,y,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pr extends Oe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new L,p=new Et;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){const g=x*(n+1);for(let m=0;m<n;m++){const _=m+g,M=_,v=_+n+1,y=_+n+2,b=_+1;a.push(M,v,b),a.push(v,y,b)}}this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class dl extends Oe{constructor(t=new Dr([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new xe(i,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const _=p[g];_i.isClockWise(_)===!0&&(p[g]=_.reverse())}const x=_i.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){const _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){const _=x[g],M=_[0]+u,v=_[1]+u,y=_[2]+u;n.push(M,v,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return qp(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new dl(n,t.curveSegments)}}function qp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Nn extends Oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const _=[],M=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){const b=y/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const M=h[m][_+1],v=h[m][_],y=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&f.push(M,v,b),(m!==n-1||l<Math.PI)&&f.push(v,y,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gr extends Oe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const x=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qe extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Un extends qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Yp extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jp extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function uo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zp(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function vh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function af(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Nr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class $p extends Nr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ll:r=t,a=2*e-n;break;case Il:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:o=t,l=2*n-e;break;case Il:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let y=0;y!==a;++y)r[y]=m*o[h+y]+_*o[c+y]+M*o[l+y]+v*o[u+y];return r}}class Jp extends Nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class Qp extends Nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Jn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uo(e,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:uo(t.times,Array),values:uo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $p(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case br:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Kp(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===na,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=br;class Hs extends Jn{constructor(t,e,n){super(t,e,n)}}Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Sr;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class cf extends Jn{constructor(t,e,n,i){super(t,e,n,i)}}cf.prototype.ValueTypeName="color";class Ns extends Jn{constructor(t,e,n,i){super(t,e,n,i)}}Ns.prototype.ValueTypeName="number";class t0 extends Nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)De.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Us extends Jn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new t0(this.times,this.values,this.getValueSize(),t)}}Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends Jn{constructor(t,e,n){super(t,e,n)}}Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Sr;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends Jn{constructor(t,e,n,i){super(t,e,n,i)}}Fs.prototype.ValueTypeName="vector";class e0{constructor(t="",e=-1,n=[],i=id){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(i0(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Jn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Zp(l);l=vh(l,1,h),c=vh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ns(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,x){if(f.length!==0){const g=[],m=[];af(f,g,m,p),g.length!==0&&x.push(new u(d,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(const x in f){const g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){const M=d[p];g.push(M.time),m.push(M.morphTarget===x?1:0)}i.push(new Ns(".morphTargetInfluence["+x+"]",g,m))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Fs,f+".position",d,"pos",i),n(Us,f+".quaternion",d,"rot",i),n(Fs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function n0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ns;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return cf;case"quaternion":return Us;case"bool":case"boolean":return Hs;case"string":return Vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function i0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=n0(s.type);if(s.times===void 0){const e=[],n=[];af(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const vi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class s0{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const r0=new s0;class Gs{constructor(t){this.manager=t!==void 0?t:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";const fi={};class o0 extends Error{constructor(t,e){super(t),this.response=e}}class lf extends Gs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=vi.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(fi[t]!==void 0){fi[t].push({onLoad:e,onProgress:n,onError:i});return}fi[t]=[],fi[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=fi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let x=0;const g=new ReadableStream({start(m){_();function _(){u.read().then(({done:M,value:v})=>{if(M)m.close();else{x+=v.byteLength;const y=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,T=h.length;b<T;b++){const E=h[b];E.onProgress&&E.onProgress(y)}m.enqueue(v),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new o0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{vi.add(`file:${t}`,c);const h=fi[t];delete fi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=fi[t];if(h===void 0)throw this.manager.itemError(t),c;delete fi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xs=new WeakMap;class a0 extends Gs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=vi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=xs.get(o);u===void 0&&(u=[],xs.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=wr("img");function l(){h(),e&&e(this);const u=xs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}xs.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),vi.remove(`image:${t}`);const d=xs.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class hf extends Gs{constructor(t){super(t)}load(t,e,n,i){const r=new Ke,o=new a0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Jo extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class c0 extends Jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ia=new te,yh=new L,Mh=new L;class pl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(yh),Mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mh),e.updateMatrixWorld(),Ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class l0 extends pl{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ls*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class h0 extends Jo{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new l0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sh=new te,nr=new L,Da=new L;class u0 extends pl{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Da.copy(n.position),Da.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Da),n.updateMatrixWorld(),i.makeTranslation(-nr.x,-nr.y,-nr.z),Sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,n.coordinateSystem,n.reversedDepth)}}class Es extends Jo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new u0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ml extends Wu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class f0 extends pl{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uf extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new f0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Na=new WeakMap;class d0 extends Gs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=vi.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(Na.has(o)===!0)i&&i(Na.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Na.set(l,c),vi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});vi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class p0 extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const gl="\\[\\]\\.:\\/",m0=new RegExp("["+gl+"]","g"),xl="[^"+gl+"]",g0="[^"+gl.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",xl),_0=/(WCOD+)?/.source.replace("WCOD",g0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),M0=new RegExp("^"+x0+_0+v0+y0+"$"),S0=["material","materials","bones","map"];class b0{constructor(t,e,n){const i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ae{constructor(t,e,n){this.path=e,this.parsedPath=n||Ae.parseTrackName(e),this.node=Ae.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ae.Composite(t,e,n):new Ae(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(t){const e=M0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ae.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ae.Composite=b0;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function bh(s,t,e,n){const i=w0(n);switch(e){case Lu:return s*t;case Xo:return s*t/i.components*i.byteLength;case tl:return s*t/i.components*i.byteLength;case Du:return s*t*2/i.components*i.byteLength;case el:return s*t*2/i.components*i.byteLength;case Iu:return s*t*3/i.components*i.byteLength;case Ln:return s*t*4/i.components*i.byteLength;case nl:return s*t*4/i.components*i.byteLength;case wo:case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(s,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(s,8)*Math.max(t,8)/2;case mc:case gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Dc:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Oc:case zc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w0(s){switch(s){case si:case Au:return{byteLength:1,components:1};case _r:case Ru:case Ir:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case Ki:case $c:case Vn:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);function ff(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function T0(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,Z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:E0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:L0,aomap_fragment:I0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:U0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:z0,iridescence_fragment:B0,bumpmap_pars_fragment:k0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:j0,common:K0,cube_uv_reflection_fragment:Z0,defaultnormal_vertex:$0,displacementmap_pars_vertex:J0,displacementmap_vertex:Q0,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:_m,envmap_vertex:cm,fog_vertex:lm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Em,lights_fragment_end:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Lm,map_fragment:Im,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:zm,morphcolor_vertex:Bm,morphnormal_vertex:km,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Jm,opaque_fragment:Qm,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:cg,shadowmap_vertex:lg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:wg,background_vert:Tg,background_frag:Eg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Lg,depth_frag:Ig,distanceRGBA_vert:Dg,distanceRGBA_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:zg,meshbasic_vert:Bg,meshbasic_frag:kg,meshlambert_vert:Hg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:jg,meshphysical_vert:Kg,meshphysical_frag:Zg,meshtoon_vert:$g,meshtoon_frag:Jg,points_vert:Qg,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Ut={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},ti={basic:{uniforms:vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:vn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:vn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:vn([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:vn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:vn([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:vn([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:vn([Ut.common,Ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:vn([Ut.lights,Ut.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ti.physical={uniforms:vn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const fo={r:0,b:0,g:0},ki=new ln,rx=new te;function ox(s,t,e,n,i,r,o){const a=new kt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const y=p(M);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const y=p(v);y&&(y.isCubeTexture||y.mapping===Wo)?(h===void 0&&(h=new ie(new Dn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Is(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ki.copy(v.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(ki)),h.material.toneMapped=Me.getTransfer(y.colorSpace)!==Re,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ie(new mn(2,2),new hn({name:"BackgroundMaterial",uniforms:Is(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Me.getTransfer(y.colorSpace)!==Re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(fo,Gu(s)),n.buffers.color.setClear(fo.r,fo.g,fo.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:g,dispose:_}}function ax(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,C,A,N,k){let B=!1;const O=u(N,A,C);r!==O&&(r=O,c(r.object)),B=f(S,N,A,k),B&&p(S,N,A,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(S,C,A,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,C,A){const N=A.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let B=k[C.id];B===void 0&&(B={},k[C.id]=B);let O=B[N];return O===void 0&&(O=d(l()),B[N]=O),O}function d(S){const C=[],A=[],N=[];for(let k=0;k<e;k++)C[k]=0,A[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:A,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,C,A,N){const k=r.attributes,B=C.attributes;let O=0;const F=A.getAttributes();for(const D in F)if(F[D].location>=0){const it=k[D];let X=B[D];if(X===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),it===void 0||it.attribute!==X||X&&it.data!==X.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(S,C,A,N){const k={},B=C.attributes;let O=0;const F=A.getAttributes();for(const D in F)if(F[D].location>=0){let it=B[D];it===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(it=S.instanceColor));const X={};X.attribute=it,it&&it.data&&(X.data=it.data),k[D]=X,O++}r.attributes=k,r.attributesNum=O,r.index=N}function x(){const S=r.newAttributes;for(let C=0,A=S.length;C<A;C++)S[C]=0}function g(S){m(S,0)}function m(S,C){const A=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;A[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),k[S]!==C&&(s.vertexAttribDivisor(S,C),k[S]=C)}function _(){const S=r.newAttributes,C=r.enabledAttributes;for(let A=0,N=C.length;A<N;A++)C[A]!==S[A]&&(s.disableVertexAttribArray(A),C[A]=0)}function M(S,C,A,N,k,B,O){O===!0?s.vertexAttribIPointer(S,C,A,k,B):s.vertexAttribPointer(S,C,A,N,k,B)}function v(S,C,A,N){x();const k=N.attributes,B=A.getAttributes(),O=C.defaultAttributeValues;for(const F in B){const D=B[F];if(D.location>=0){let W=k[F];if(W===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const it=W.normalized,X=W.itemSize,K=t.get(W);if(K===void 0)continue;const rt=K.buffer,_t=K.type,At=K.bytesPerElement,Z=_t===s.INT||_t===s.UNSIGNED_INT||W.gpuType===$c;if(W.isInterleavedBufferAttribute){const st=W.data,wt=st.stride,Bt=W.offset;if(st.isInstancedInterleavedBuffer){for(let Ot=0;Ot<D.locationSize;Ot++)m(D.location+Ot,st.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ot=0;Ot<D.locationSize;Ot++)g(D.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let Ot=0;Ot<D.locationSize;Ot++)M(D.location+Ot,X/D.locationSize,_t,it,wt*At,(Bt+X/D.locationSize*Ot)*At,Z)}else{if(W.isInstancedBufferAttribute){for(let st=0;st<D.locationSize;st++)m(D.location+st,W.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let st=0;st<D.locationSize;st++)g(D.location+st);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let st=0;st<D.locationSize;st++)M(D.location+st,X/D.locationSize,_t,it,X*At,X/D.locationSize*st*At,Z)}}else if(O!==void 0){const it=O[F];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(D.location,it);break;case 3:s.vertexAttrib3fv(D.location,it);break;case 4:s.vertexAttrib4fv(D.location,it);break;default:s.vertexAttrib1fv(D.location,it)}}}}_()}function y(){E();for(const S in n){const C=n[S];for(const A in C){const N=C[A];for(const k in N)h(N[k].object),delete N[k];delete C[A]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const A in C){const N=C[A];for(const k in N)h(N[k].object),delete N[k];delete C[A]}delete n[S.id]}function T(S){for(const C in n){const A=n[C];if(A[S.id]===void 0)continue;const N=A[S.id];for(const k in N)h(N[k].object),delete N[k];delete A[S.id]}}function E(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function cx(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Ln&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==si&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vn&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:y,maxSamples:b}}function hx(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Wi,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const _=r?0:n,M=_*4;let v=m.clippingState||null;l.value=v,v=h(p,d,M,f);for(let y=0;y!==M;++y)v[y]=e[y];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function ux(s){let t=new WeakMap;function e(o,a){return a===lc?o.mapping=Cs:a===hc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===lc||a===hc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ep(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ss=4,wh=[.125,.215,.35,.446,.526,.582],ji=20,Ua=new ml,Th=new kt;let Fa=null,Oa=0,za=0,Ba=!1;const Xi=(1+Math.sqrt(5))/2,_s=1/Xi,Eh=[new L(-Xi,_s,0),new L(Xi,_s,0),new L(-_s,0,Xi),new L(_s,0,Xi),new L(0,Xi,-_s),new L(0,Xi,_s),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],fx=new L;class Ah{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=fx}=r;Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fa,Oa,za),this._renderer.xr.enabled=Ba,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ir,format:Ln,colorSpace:Sn,depthBuffer:!1},i=Rh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dx(r)),this._blurMaterial=px(r,t,e)}return i}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,n,i,r){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Th),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new In({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new ie(new Dn,x);let m=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(Th),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const y=this._cubeSize;po(i,v*y,M>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Cs||t.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eh[(i-r-1)%Eh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ji;g>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);const m=[];let _=0;for(let T=0;T<ji;++T){const E=T/x,w=Math.exp(-E*E/2);m.push(w),T===0?_+=w:T<g&&(_+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;const v=this._sizeLods[i],y=3*v*(i>M-Ss?i-M+Ss:0),b=4*(this._cubeSize-v);po(e,y,b,3*v,2*v),l.setRenderTarget(e),l.render(u,Ua)}}function dx(s){const t=[],e=[],n=[];let i=s;const r=s-Ss+1+wh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ss?l=wh[o-s+Ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),M=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,E=b>2?0:-1,w=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(w,x*p*b),M.set(d,g*p*b);const S=[b,b,b,b,b,b];v.set(S,m*p*b)}const y=new Oe;y.setAttribute("position",new Fe(_,x)),y.setAttribute("uv",new Fe(M,g)),y.setAttribute("faceIndex",new Fe(v,m)),t.push(y),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rh(s,t,e){const n=new Zi(s,t,e);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function px(s,t,e){const n=new Float32Array(ji),i=new L(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_l(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ch(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ph(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function mx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===lc||l===hc,h=l===Cs||l===Ps;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ah(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ah(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function gx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xx(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let M=0,v=_.length;M<v;M+=3){const y=_[M+0],b=_[M+1],T=_[M+2];d.push(y,b,b,T,T,y)}}else if(p!==void 0){const _=p.array;x=p.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const y=M+0,b=M+1,T=M+2;d.push(y,b,b,T,T,y)}}else return;const g=new(Ou(d)?Vu:Hu)(d,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _x(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function yx(s,t,e){const n=new WeakMap,i=new Te;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*b*4*u),E=new zu(T,y,b,u);E.type=Vn,E.needsUpdate=!0;const w=v*4;for(let C=0;C<u;C++){const A=m[C],N=_[C],k=M[C],B=y*b*4*C;for(let O=0;O<A.count;O++){const F=O*w;p===!0&&(i.fromBufferAttribute(A,O),T[B+F+0]=i.x,T[B+F+1]=i.y,T[B+F+2]=i.z,T[B+F+3]=0),x===!0&&(i.fromBufferAttribute(N,O),T[B+F+4]=i.x,T[B+F+5]=i.y,T[B+F+6]=i.z,T[B+F+7]=0),g===!0&&(i.fromBufferAttribute(k,O),T[B+F+8]=i.x,T[B+F+9]=i.y,T[B+F+10]=i.z,T[B+F+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new Et(y,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Mx(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const df=new Ke,Lh=new Zu(1,1),pf=new zu,mf=new zd,gf=new Xu,Ih=[],Dh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function Ws(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ih[i];if(r===void 0&&(r=new Float32Array(i),Ih[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qo(s,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Sx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function bx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function wx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function Tx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function Ex(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Fh.set(n),s.uniformMatrix2fv(this.addr,!1,Fh),$e(e,n)}}function Ax(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Uh.set(n),s.uniformMatrix3fv(this.addr,!1,Uh),$e(e,n)}}function Rx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Nh.set(n),s.uniformMatrix4fv(this.addr,!1,Nh),$e(e,n)}}function Cx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Px(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function Lx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function Ix(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function Dx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Nx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function Ux(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function Fx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function Ox(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lh.compareFunction=Fu,r=Lh):r=df,e.setTexture2D(t||r,i)}function zx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mf,i)}function Bx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gf,i)}function kx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pf,i)}function Hx(s){switch(s){case 5126:return Sx;case 35664:return bx;case 35665:return wx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Lx;case 35669:case 35673:return Ix;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}function Vx(s,t){s.uniform1fv(this.addr,t)}function Gx(s,t){const e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function Wx(s,t){const e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function Xx(s,t){const e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function qx(s,t){const e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Yx(s,t){const e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jx(s,t){const e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Kx(s,t){s.uniform1iv(this.addr,t)}function Zx(s,t){s.uniform2iv(this.addr,t)}function $x(s,t){s.uniform3iv(this.addr,t)}function Jx(s,t){s.uniform4iv(this.addr,t)}function Qx(s,t){s.uniform1uiv(this.addr,t)}function t_(s,t){s.uniform2uiv(this.addr,t)}function e_(s,t){s.uniform3uiv(this.addr,t)}function n_(s,t){s.uniform4uiv(this.addr,t)}function i_(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||df,r[o])}function s_(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||mf,r[o])}function r_(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||gf,r[o])}function o_(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||pf,r[o])}function a_(s){switch(s){case 5126:return Vx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Zx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return Qx;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}class c_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hx(e.type)}}class l_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a_(e.type)}}class h_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function Oh(s,t){s.seq.push(t),s.map[t.id]=t}function u_(s,t,e){const n=s.name,i=n.length;for(ka.lastIndex=0;;){const r=ka.exec(n),o=ka.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Oh(e,c===void 0?new c_(a,s,t):new l_(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new h_(a),Oh(e,u)),e=u}}}class Ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);u_(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function zh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const f_=37297;let d_=0;function p_(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Bh=new pe;function m_(s){Me._getMatrix(Bh,Me.workingColorSpace,s);const t=`mat3( ${Bh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case Do:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p_(s.getShaderSource(t),a)}else return r}function g_(s,t){const e=m_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x_(s,t){let e;switch(t){case Zf:e="Linear";break;case $f:e="Reinhard";break;case Jf:e="Cineon";break;case wu:e="ACESFilmic";break;case td:e="AgX";break;case ed:e="Neutral";break;case Qf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mo=new L;function __(){Me.getLuminanceCoefficients(mo);const s=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function y_(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function hr(s){return s!==""}function Hh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(s){return s.replace(S_,w_)}const b_=new Map;function w_(s,t){let e=fe[t];if(e===void 0){const n=b_.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xc(e)}const T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(s){return s.replace(T_,E_)}function E_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function A_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function R_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C_(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function P_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bu:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function L_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I_(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=A_(e),c=R_(e),h=C_(e),u=P_(e),d=L_(e),f=v_(e),p=y_(r),x=i.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hr).join(`
`),m.length>0&&(m+=`
`)):(g=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),m=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?fe.tonemapping_pars_fragment:"",e.toneMapping!==Di?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),o=Xc(o),o=Hh(o,e),o=Vh(o,e),a=Xc(a),a=Hh(a,e),a=Vh(a,e),o=Gh(o),a=Gh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=_+g+o,v=_+m+a,y=zh(i,i.VERTEX_SHADER,M),b=zh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,y),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(C){if(s.debug.checkShaderErrors){const A=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(y)||"",k=i.getShaderInfoLog(b)||"",B=A.trim(),O=N.trim(),F=k.trim();let D=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,y,b);else{const it=kh(i,y,"vertex"),X=kh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+it+`
`+X)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||F==="")&&(W=!1);W&&(C.diagnostics={runnable:D,programLog:B,vertexShader:{log:O,prefix:g},fragmentShader:{log:F,prefix:m}})}i.deleteShader(y),i.deleteShader(b),E=new Ro(i,x),w=M_(i,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,f_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=b,this}let D_=0;class N_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new U_(t),e.set(t,n)),n}}class U_{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}}function F_(s,t,e,n,i,r,o){const a=new Bu,l=new N_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,C,A,N){const k=A.fog,B=N.geometry,O=w.isMeshStandardMaterial?A.environment:null,F=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),D=F&&F.mapping===Wo?F.image.height:null,W=p[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,X=it!==void 0?it.length:0;let K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let rt,_t,At,Z;if(W){const H=ti[W];rt=H.vertexShader,_t=H.fragmentShader}else rt=w.vertexShader,_t=w.fragmentShader,l.update(w),At=l.getVertexShaderID(w),Z=l.getFragmentShaderID(w);const st=s.getRenderTarget(),wt=s.state.buffers.depth.getReversed(),Bt=N.isInstancedMesh===!0,Ot=N.isBatchedMesh===!0,ce=!!w.map,ue=!!w.matcap,U=!!F,ut=!!w.aoMap,ct=!!w.lightMap,at=!!w.bumpMap,J=!!w.normalMap,mt=!!w.displacementMap,gt=!!w.emissiveMap,Pt=!!w.metalnessMap,Jt=!!w.roughnessMap,$t=w.anisotropy>0,I=w.clearcoat>0,R=w.dispersion>0,j=w.iridescence>0,tt=w.sheen>0,lt=w.transmission>0,ot=$t&&!!w.anisotropyMap,Rt=I&&!!w.clearcoatMap,Ct=I&&!!w.clearcoatNormalMap,Wt=I&&!!w.clearcoatRoughnessMap,Xt=j&&!!w.iridescenceMap,St=j&&!!w.iridescenceThicknessMap,It=tt&&!!w.sheenColorMap,qt=tt&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Nt=!!w.specularColorMap,jt=!!w.specularIntensityMap,V=lt&&!!w.transmissionMap,bt=lt&&!!w.thicknessMap,Lt=!!w.gradientMap,Ht=!!w.alphaMap,yt=w.alphaTest>0,ht=!!w.alphaHash,Dt=!!w.extensions;let Qt=Di;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Qt=s.toneMapping);const z={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:rt,fragmentShader:_t,defines:w.defines,customVertexShaderID:At,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&N._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&N.instanceColor!==null,instancingMorph:Bt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Sn,alphaToCoverage:!!w.alphaToCoverage,map:ce,matcap:ue,envMap:U,envMapMode:U&&F.mapping,envMapCubeUVHeight:D,aoMap:ut,lightMap:ct,bumpMap:at,normalMap:J,displacementMap:d&&mt,emissiveMap:gt,normalMapObjectSpace:J&&w.normalMapType===ad,normalMapTangentSpace:J&&w.normalMapType===Uu,metalnessMap:Pt,roughnessMap:Jt,anisotropy:$t,anisotropyMap:ot,clearcoat:I,clearcoatMap:Rt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Wt,dispersion:R,iridescence:j,iridescenceMap:Xt,iridescenceThicknessMap:St,sheen:tt,sheenColorMap:It,sheenRoughnessMap:qt,specularMap:Yt,specularColorMap:Nt,specularIntensityMap:jt,transmission:lt,transmissionMap:V,thicknessMap:bt,gradientMap:Lt,opaque:w.transparent===!1&&w.blending===bs&&w.alphaToCoverage===!1,alphaMap:Ht,alphaTest:yt,alphaHash:ht,combine:w.combine,mapUv:ce&&x(w.map.channel),aoMapUv:ut&&x(w.aoMap.channel),lightMapUv:ct&&x(w.lightMap.channel),bumpMapUv:at&&x(w.bumpMap.channel),normalMapUv:J&&x(w.normalMap.channel),displacementMapUv:mt&&x(w.displacementMap.channel),emissiveMapUv:gt&&x(w.emissiveMap.channel),metalnessMapUv:Pt&&x(w.metalnessMap.channel),roughnessMapUv:Jt&&x(w.roughnessMap.channel),anisotropyMapUv:ot&&x(w.anisotropyMap.channel),clearcoatMapUv:Rt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:St&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:qt&&x(w.sheenRoughnessMap.channel),specularMapUv:Yt&&x(w.specularMap.channel),specularColorMapUv:Nt&&x(w.specularColorMap.channel),specularIntensityMapUv:jt&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:bt&&x(w.thicknessMap.channel),alphaMapUv:Ht&&x(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(J||$t),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(ce||Ht),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Qt,decodeVideoTexture:ce&&w.map.isVideoTexture===!0&&Me.getTransfer(w.map.colorSpace)===Re,decodeVideoTextureEmissive:gt&&w.emissiveMap.isVideoTexture===!0&&Me.getTransfer(w.emissiveMap.colorSpace)===Re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ie,flipSided:w.side===Mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z}function m(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)S.push(C),S.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(S,w),M(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const S=p[w.type];let C;if(S){const A=ti[S];C=$d.clone(A.uniforms)}else C=w.uniforms;return C}function y(w,S){let C;for(let A=0,N=h.length;A<N;A++){const k=h[A];if(k.cacheKey===S){C=k,++C.usedTimes;break}}return C===void 0&&(C=new I_(s,S,w,r),h.push(C)),C}function b(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:E}}function O_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function z_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){const m=o(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,p,x,g){const m=o(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||z_),n.length>1&&n.sort(d||Xh),i.length>1&&i.sort(d||Xh)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function B_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new qh,s.set(n,[o])):i>=r.length?(o=new qh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function k_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new kt};break;case"SpotLight":e={position:new L,direction:new L,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function H_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let V_=0;function G_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function W_(s){const t=new k_,e=H_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new te,o=new te;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,M=0,v=0,y=0,b=0,T=0;c.sort(G_);for(let w=0,S=c.length;w<S;w++){const C=c[w],A=C.color,N=C.intensity,k=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=A.r*N,u+=A.g*N,d+=A.b*N;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],N);T++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const F=C.shadow,D=e.get(C);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=O,f++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(A).multiplyScalar(N),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;const F=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,F.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=F.matrix,C.castShadow){const D=e.get(C);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=B,v++}x++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(A).multiplyScalar(N),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=O,g++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const F=C.shadow,D=e.get(C);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,n.pointShadow[p]=D,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=C.shadow.matrix,M++}n.point[p]=O,p++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(N),O.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=O,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==_||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==y||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,E.directionalLength=f,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=_,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=y,E.numLightProbes=T,n.version=V_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const M=c[m];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Yh(s){const t=new W_(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function X_(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Yh(s),t.set(i,[a])):r>=o.length?(a=new Yh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function j_(s,t,e){let n=new al;const i=new Et,r=new Et,o=new Te,a=new Yp({depthPacking:od}),l=new jp,c={},h=e.maxTextureSize,u={[Si]:Mn,[Mn]:Si,[Ie]:Ie},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Oe;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ie(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let m=this.type;this.render=function(b,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Ii),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const N=m!==di&&this.type===di,k=m===di&&this.type!==di;for(let B=0,O=b.length;B<O;B++){const F=b[B],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const W=D.getFrameExtents();if(i.multiply(W),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/W.x),i.x=r.x*W.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/W.y),i.y=r.y*W.y,D.mapSize.y=r.y)),D.map===null||N===!0||k===!0){const X=this.type!==di?{minFilter:gn,magFilter:gn}:{};D.map!==null&&D.map.dispose(),D.map=new Zi(i.x,i.y,X),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const it=D.getViewportCount();for(let X=0;X<it;X++){const K=D.getViewport(X);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),A.viewport(o),D.updateMatrices(F,X),n=D.getFrustum(),v(T,E,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===di&&_(D,E),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,S,C)};function _(b,T){const E=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Zi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,E,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,E,f,x,null)}function M(b,T,E,w){let S=null;const C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=E.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const A=S.uuid,N=T.uuid;let k=c[A];k===void 0&&(k={},c[A]=k);let B=k[N];B===void 0&&(B=S.clone(),k[N]=B,T.addEventListener("dispose",y)),S=B}if(S.visible=T.visible,S.wireframe=T.wireframe,w===di?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const A=s.properties.get(S);A.light=E}return S}function v(b,T,E,w,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===di)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const N=t.update(b),k=b.material;if(Array.isArray(k)){const B=N.groups;for(let O=0,F=B.length;O<F;O++){const D=B[O],W=k[D.materialIndex];if(W&&W.visible){const it=M(b,W,w,S);b.onBeforeShadow(s,b,T,E,N,it,D),s.renderBufferDirect(E,null,N,it,b,D),b.onAfterShadow(s,b,T,E,N,it,D)}}}else if(k.visible){const B=M(b,k,w,S);b.onBeforeShadow(s,b,T,E,N,B,null),s.renderBufferDirect(E,null,N,B,b,null),b.onAfterShadow(s,b,T,E,N,B,null)}}const A=b.children;for(let N=0,k=A.length;N<k;N++)v(A[N],T,E,w,S)}function y(b){b.target.removeEventListener("dispose",y);for(const E in c){const w=c[E],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const K_={[nc]:ic,[sc]:ac,[rc]:cc,[Rs]:oc,[ic]:nc,[ac]:sc,[cc]:rc,[oc]:Rs};function Z_(s,t){function e(){let V=!1;const bt=new Te;let Lt=null;const Ht=new Te(0,0,0,0);return{setMask:function(yt){Lt!==yt&&!V&&(s.colorMask(yt,yt,yt,yt),Lt=yt)},setLocked:function(yt){V=yt},setClear:function(yt,ht,Dt,Qt,z){z===!0&&(yt*=Qt,ht*=Qt,Dt*=Qt),bt.set(yt,ht,Dt,Qt),Ht.equals(bt)===!1&&(s.clearColor(yt,ht,Dt,Qt),Ht.copy(bt))},reset:function(){V=!1,Lt=null,Ht.set(-1,0,0,0)}}}function n(){let V=!1,bt=!1,Lt=null,Ht=null,yt=null;return{setReversed:function(ht){if(bt!==ht){const Dt=t.get("EXT_clip_control");ht?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),bt=ht;const Qt=yt;yt=null,this.setClear(Qt)}},getReversed:function(){return bt},setTest:function(ht){ht?st(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(ht){Lt!==ht&&!V&&(s.depthMask(ht),Lt=ht)},setFunc:function(ht){if(bt&&(ht=K_[ht]),Ht!==ht){switch(ht){case nc:s.depthFunc(s.NEVER);break;case ic:s.depthFunc(s.ALWAYS);break;case sc:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case rc:s.depthFunc(s.EQUAL);break;case oc:s.depthFunc(s.GEQUAL);break;case ac:s.depthFunc(s.GREATER);break;case cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ht=ht}},setLocked:function(ht){V=ht},setClear:function(ht){yt!==ht&&(bt&&(ht=1-ht),s.clearDepth(ht),yt=ht)},reset:function(){V=!1,Lt=null,Ht=null,yt=null,bt=!1}}}function i(){let V=!1,bt=null,Lt=null,Ht=null,yt=null,ht=null,Dt=null,Qt=null,z=null;return{setTest:function(H){V||(H?st(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(H){bt!==H&&!V&&(s.stencilMask(H),bt=H)},setFunc:function(H,$,pt){(Lt!==H||Ht!==$||yt!==pt)&&(s.stencilFunc(H,$,pt),Lt=H,Ht=$,yt=pt)},setOp:function(H,$,pt){(ht!==H||Dt!==$||Qt!==pt)&&(s.stencilOp(H,$,pt),ht=H,Dt=$,Qt=pt)},setLocked:function(H){V=H},setClear:function(H){z!==H&&(s.clearStencil(H),z=H)},reset:function(){V=!1,bt=null,Lt=null,Ht=null,yt=null,ht=null,Dt=null,Qt=null,z=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,M=null,v=null,y=null,b=null,T=new kt(0,0,0),E=0,w=!1,S=null,C=null,A=null,N=null,k=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,F=0;const D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),O=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),O=F>=2);let W=null,it={};const X=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),rt=new Te().fromArray(X),_t=new Te().fromArray(K);function At(V,bt,Lt,Ht){const yt=new Uint8Array(4),ht=s.createTexture();s.bindTexture(V,ht),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<Lt;Dt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(bt,0,s.RGBA,1,1,Ht,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(bt+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return ht}const Z={};Z[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(Rs),at(!1),J(El),st(s.CULL_FACE),ut(Ii);function st(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function wt(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Bt(V,bt){return u[V]!==bt?(s.bindFramebuffer(V,bt),u[V]=bt,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=bt),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=bt),!0):!1}function Ot(V,bt){let Lt=f,Ht=!1;if(V){Lt=d.get(bt),Lt===void 0&&(Lt=[],d.set(bt,Lt));const yt=V.textures;if(Lt.length!==yt.length||Lt[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Dt=yt.length;ht<Dt;ht++)Lt[ht]=s.COLOR_ATTACHMENT0+ht;Lt.length=yt.length,Ht=!0}}else Lt[0]!==s.BACK&&(Lt[0]=s.BACK,Ht=!0);Ht&&s.drawBuffers(Lt)}function ce(V){return p!==V?(s.useProgram(V),p=V,!0):!1}const ue={[Yi]:s.FUNC_ADD,[Lf]:s.FUNC_SUBTRACT,[If]:s.FUNC_REVERSE_SUBTRACT};ue[Df]=s.MIN,ue[Nf]=s.MAX;const U={[Uf]:s.ZERO,[Ff]:s.ONE,[Of]:s.SRC_COLOR,[tc]:s.SRC_ALPHA,[Gf]:s.SRC_ALPHA_SATURATE,[Hf]:s.DST_COLOR,[Bf]:s.DST_ALPHA,[zf]:s.ONE_MINUS_SRC_COLOR,[ec]:s.ONE_MINUS_SRC_ALPHA,[Vf]:s.ONE_MINUS_DST_COLOR,[kf]:s.ONE_MINUS_DST_ALPHA,[Wf]:s.CONSTANT_COLOR,[Xf]:s.ONE_MINUS_CONSTANT_COLOR,[qf]:s.CONSTANT_ALPHA,[Yf]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(V,bt,Lt,Ht,yt,ht,Dt,Qt,z,H){if(V===Ii){x===!0&&(wt(s.BLEND),x=!1);return}if(x===!1&&(st(s.BLEND),x=!0),V!==Pf){if(V!==g||H!==w){if((m!==Yi||v!==Yi)&&(s.blendEquation(s.FUNC_ADD),m=Yi,v=Yi),H)switch(V){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wn:s.blendFunc(s.ONE,s.ONE);break;case Al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,M=null,y=null,b=null,T.set(0,0,0),E=0,g=V,w=H}return}yt=yt||bt,ht=ht||Lt,Dt=Dt||Ht,(bt!==m||yt!==v)&&(s.blendEquationSeparate(ue[bt],ue[yt]),m=bt,v=yt),(Lt!==_||Ht!==M||ht!==y||Dt!==b)&&(s.blendFuncSeparate(U[Lt],U[Ht],U[ht],U[Dt]),_=Lt,M=Ht,y=ht,b=Dt),(Qt.equals(T)===!1||z!==E)&&(s.blendColor(Qt.r,Qt.g,Qt.b,z),T.copy(Qt),E=z),g=V,w=!1}function ct(V,bt){V.side===Ie?wt(s.CULL_FACE):st(s.CULL_FACE);let Lt=V.side===Mn;bt&&(Lt=!Lt),at(Lt),V.blending===bs&&V.transparent===!1?ut(Ii):ut(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const Ht=V.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),gt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(V){S!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),S=V)}function J(V){V!==Rf?(st(s.CULL_FACE),V!==C&&(V===El?s.cullFace(s.BACK):V===Cf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),C=V}function mt(V){V!==A&&(O&&s.lineWidth(V),A=V)}function gt(V,bt,Lt){V?(st(s.POLYGON_OFFSET_FILL),(N!==bt||k!==Lt)&&(s.polygonOffset(bt,Lt),N=bt,k=Lt)):wt(s.POLYGON_OFFSET_FILL)}function Pt(V){V?st(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function Jt(V){V===void 0&&(V=s.TEXTURE0+B-1),W!==V&&(s.activeTexture(V),W=V)}function $t(V,bt,Lt){Lt===void 0&&(W===null?Lt=s.TEXTURE0+B-1:Lt=W);let Ht=it[Lt];Ht===void 0&&(Ht={type:void 0,texture:void 0},it[Lt]=Ht),(Ht.type!==V||Ht.texture!==bt)&&(W!==Lt&&(s.activeTexture(Lt),W=Lt),s.bindTexture(V,bt||Z[V]),Ht.type=V,Ht.texture=bt)}function I(){const V=it[W];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{s.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{s.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{s.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{s.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{s.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{s.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{s.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(V){rt.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),rt.copy(V))}function qt(V){_t.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),_t.copy(V))}function Yt(V,bt){let Lt=c.get(bt);Lt===void 0&&(Lt=new WeakMap,c.set(bt,Lt));let Ht=Lt.get(V);Ht===void 0&&(Ht=s.getUniformBlockIndex(bt,V.name),Lt.set(V,Ht))}function Nt(V,bt){const Ht=c.get(bt).get(V);l.get(bt)!==Ht&&(s.uniformBlockBinding(bt,Ht,V.__bindingPointIndex),l.set(bt,Ht))}function jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},W=null,it={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,M=null,v=null,y=null,b=null,T=new kt(0,0,0),E=0,w=!1,S=null,C=null,A=null,N=null,k=null,rt.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:wt,bindFramebuffer:Bt,drawBuffers:Ot,useProgram:ce,setBlending:ut,setMaterial:ct,setFlipSided:at,setCullFace:J,setLineWidth:mt,setPolygonOffset:gt,setScissorTest:Pt,activeTexture:Jt,bindTexture:$t,unbindTexture:I,compressedTexImage2D:R,compressedTexImage3D:j,texImage2D:Xt,texImage3D:St,updateUBOMapping:Yt,uniformBlockBinding:Nt,texStorage2D:Ct,texStorage3D:Wt,texSubImage2D:tt,texSubImage3D:lt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Rt,scissor:It,viewport:qt,reset:jt}}function $_(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,R){return f?new OffscreenCanvas(I,R):wr("canvas")}function x(I,R,j){let tt=1;const lt=$t(I);if((lt.width>j||lt.height>j)&&(tt=j/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ot=Math.floor(tt*lt.width),Rt=Math.floor(tt*lt.height);u===void 0&&(u=p(ot,Rt));const Ct=R?p(ot,Rt):u;return Ct.width=ot,Ct.height=Rt,Ct.getContext("2d").drawImage(I,0,0,ot,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+ot+"x"+Rt+")."),Ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,R,j,tt,lt=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=R;if(R===s.RED&&(j===s.FLOAT&&(ot=s.R32F),j===s.HALF_FLOAT&&(ot=s.R16F),j===s.UNSIGNED_BYTE&&(ot=s.R8)),R===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.R8UI),j===s.UNSIGNED_SHORT&&(ot=s.R16UI),j===s.UNSIGNED_INT&&(ot=s.R32UI),j===s.BYTE&&(ot=s.R8I),j===s.SHORT&&(ot=s.R16I),j===s.INT&&(ot=s.R32I)),R===s.RG&&(j===s.FLOAT&&(ot=s.RG32F),j===s.HALF_FLOAT&&(ot=s.RG16F),j===s.UNSIGNED_BYTE&&(ot=s.RG8)),R===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RG8UI),j===s.UNSIGNED_SHORT&&(ot=s.RG16UI),j===s.UNSIGNED_INT&&(ot=s.RG32UI),j===s.BYTE&&(ot=s.RG8I),j===s.SHORT&&(ot=s.RG16I),j===s.INT&&(ot=s.RG32I)),R===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),j===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),j===s.UNSIGNED_INT&&(ot=s.RGB32UI),j===s.BYTE&&(ot=s.RGB8I),j===s.SHORT&&(ot=s.RGB16I),j===s.INT&&(ot=s.RGB32I)),R===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),j===s.UNSIGNED_INT&&(ot=s.RGBA32UI),j===s.BYTE&&(ot=s.RGBA8I),j===s.SHORT&&(ot=s.RGBA16I),j===s.INT&&(ot=s.RGBA32I)),R===s.RGB&&(j===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),R===s.RGBA){const Rt=lt?Do:Me.getTransfer(tt);j===s.FLOAT&&(ot=s.RGBA32F),j===s.HALF_FLOAT&&(ot=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ot=Rt===Re?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(I,R){let j;return I?R===null||R===Ki||R===vr?j=s.DEPTH24_STENCIL8:R===Vn?j=s.DEPTH32F_STENCIL8:R===_r&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ki||R===vr?j=s.DEPTH_COMPONENT24:R===Vn?j=s.DEPTH_COMPONENT32F:R===_r&&(j=s.DEPTH_COMPONENT16),j}function y(I,R){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Tn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function b(I){const R=I.target;R.removeEventListener("dispose",b),E(R),R.isVideoTexture&&h.delete(R)}function T(I){const R=I.target;R.removeEventListener("dispose",T),S(R)}function E(I){const R=n.get(I);if(R.__webglInit===void 0)return;const j=I.source,tt=d.get(j);if(tt){const lt=tt[R.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(I),Object.keys(tt).length===0&&d.delete(j)}n.remove(I)}function w(I){const R=n.get(I);s.deleteTexture(R.__webglTexture);const j=I.source,tt=d.get(j);delete tt[R.__cacheKey],o.memory.textures--}function S(I){const R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let lt=0;lt<R.__webglFramebuffer[tt].length;lt++)s.deleteFramebuffer(R.__webglFramebuffer[tt][lt]);else s.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)s.deleteFramebuffer(R.__webglFramebuffer[tt]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const j=I.textures;for(let tt=0,lt=j.length;tt<lt;tt++){const ot=n.get(j[tt]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(j[tt])}n.remove(I)}let C=0;function A(){C=0}function N(){const I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function k(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function B(I,R){const j=n.get(I);if(I.isVideoTexture&&Pt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){const tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(j,I,R);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+R)}function O(I,R){const j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){Z(j,I,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+R)}function F(I,R){const j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){Z(j,I,R);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+R)}function D(I,R){const j=n.get(I);if(I.version>0&&j.__version!==I.version){st(j,I,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+R)}const W={[bi]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[Io]:s.MIRRORED_REPEAT},it={[gn]:s.NEAREST,[Eu]:s.NEAREST_MIPMAP_NEAREST,[cr]:s.NEAREST_MIPMAP_LINEAR,[Tn]:s.LINEAR,[bo]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},X={[cd]:s.NEVER,[pd]:s.ALWAYS,[ld]:s.LESS,[Fu]:s.LEQUAL,[hd]:s.EQUAL,[dd]:s.GEQUAL,[ud]:s.GREATER,[fd]:s.NOTEQUAL};function K(I,R){if(R.type===Vn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Tn||R.magFilter===bo||R.magFilter===cr||R.magFilter===xi||R.minFilter===Tn||R.minFilter===bo||R.minFilter===cr||R.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,W[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,W[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,W[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,it[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,it[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,X[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===gn||R.minFilter!==cr&&R.minFilter!==xi||R.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function rt(I,R){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",b));const tt=R.source;let lt=d.get(tt);lt===void 0&&(lt={},d.set(tt,lt));const ot=k(R);if(ot!==I.__cacheKey){lt[ot]===void 0&&(lt[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),lt[ot].usedTimes++;const Rt=lt[I.__cacheKey];Rt!==void 0&&(lt[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(R)),I.__cacheKey=ot,I.__webglTexture=lt[ot].texture}return j}function _t(I,R,j){return Math.floor(Math.floor(I/j)/R)}function At(I,R,j,tt){const ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,j,tt,R.data);else{ot.sort((St,It)=>St.start-It.start);let Rt=0;for(let St=1;St<ot.length;St++){const It=ot[Rt],qt=ot[St],Yt=It.start+It.count,Nt=_t(qt.start,R.width,4),jt=_t(It.start,R.width,4);qt.start<=Yt+1&&Nt===jt&&_t(qt.start+qt.count-1,R.width,4)===Nt?It.count=Math.max(It.count,qt.start+qt.count-It.start):(++Rt,ot[Rt]=qt)}ot.length=Rt+1;const Ct=s.getParameter(s.UNPACK_ROW_LENGTH),Wt=s.getParameter(s.UNPACK_SKIP_PIXELS),Xt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let St=0,It=ot.length;St<It;St++){const qt=ot[St],Yt=Math.floor(qt.start/4),Nt=Math.ceil(qt.count/4),jt=Yt%R.width,V=Math.floor(Yt/R.width),bt=Nt,Lt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,jt),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),e.texSubImage2D(s.TEXTURE_2D,0,jt,V,bt,Lt,j,tt,R.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ct),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Xt)}}function Z(I,R,j){let tt=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(tt=s.TEXTURE_3D);const lt=rt(I,R),ot=R.source;e.bindTexture(tt,I.__webglTexture,s.TEXTURE0+j);const Rt=n.get(ot);if(ot.version!==Rt.__version||lt===!0){e.activeTexture(s.TEXTURE0+j);const Ct=Me.getPrimaries(Me.workingColorSpace),Wt=R.colorSpace===mi?null:Me.getPrimaries(R.colorSpace),Xt=R.colorSpace===mi||Ct===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let St=x(R.image,!1,i.maxTextureSize);St=Jt(R,St);const It=r.convert(R.format,R.colorSpace),qt=r.convert(R.type);let Yt=M(R.internalFormat,It,qt,R.colorSpace,R.isVideoTexture);K(tt,R);let Nt;const jt=R.mipmaps,V=R.isVideoTexture!==!0,bt=Rt.__version===void 0||lt===!0,Lt=ot.dataReady,Ht=y(R,St);if(R.isDepthTexture)Yt=v(R.format===Mr,R.type),bt&&(V?e.texStorage2D(s.TEXTURE_2D,1,Yt,St.width,St.height):e.texImage2D(s.TEXTURE_2D,0,Yt,St.width,St.height,0,It,qt,null));else if(R.isDataTexture)if(jt.length>0){V&&bt&&e.texStorage2D(s.TEXTURE_2D,Ht,Yt,jt[0].width,jt[0].height);for(let yt=0,ht=jt.length;yt<ht;yt++)Nt=jt[yt],V?Lt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Nt.width,Nt.height,It,qt,Nt.data):e.texImage2D(s.TEXTURE_2D,yt,Yt,Nt.width,Nt.height,0,It,qt,Nt.data);R.generateMipmaps=!1}else V?(bt&&e.texStorage2D(s.TEXTURE_2D,Ht,Yt,St.width,St.height),Lt&&At(R,St,It,qt)):e.texImage2D(s.TEXTURE_2D,0,Yt,St.width,St.height,0,It,qt,St.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,Yt,jt[0].width,jt[0].height,St.depth);for(let yt=0,ht=jt.length;yt<ht;yt++)if(Nt=jt[yt],R.format!==Ln)if(It!==null)if(V){if(Lt)if(R.layerUpdates.size>0){const Dt=bh(Nt.width,Nt.height,R.format,R.type);for(const Qt of R.layerUpdates){const z=Nt.data.subarray(Qt*Dt/Nt.data.BYTES_PER_ELEMENT,(Qt+1)*Dt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,Qt,Nt.width,Nt.height,1,It,z)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,Nt.width,Nt.height,St.depth,It,Nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,Yt,Nt.width,Nt.height,St.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,Nt.width,Nt.height,St.depth,It,qt,Nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,Yt,Nt.width,Nt.height,St.depth,0,It,qt,Nt.data)}else{V&&bt&&e.texStorage2D(s.TEXTURE_2D,Ht,Yt,jt[0].width,jt[0].height);for(let yt=0,ht=jt.length;yt<ht;yt++)Nt=jt[yt],R.format!==Ln?It!==null?V?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,Nt.width,Nt.height,It,Nt.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,Yt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Lt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Nt.width,Nt.height,It,qt,Nt.data):e.texImage2D(s.TEXTURE_2D,yt,Yt,Nt.width,Nt.height,0,It,qt,Nt.data)}else if(R.isDataArrayTexture)if(V){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,Yt,St.width,St.height,St.depth),Lt)if(R.layerUpdates.size>0){const yt=bh(St.width,St.height,R.format,R.type);for(const ht of R.layerUpdates){const Dt=St.data.subarray(ht*yt/St.data.BYTES_PER_ELEMENT,(ht+1)*yt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,St.width,St.height,1,It,qt,Dt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,It,qt,St.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Yt,St.width,St.height,St.depth,0,It,qt,St.data);else if(R.isData3DTexture)V?(bt&&e.texStorage3D(s.TEXTURE_3D,Ht,Yt,St.width,St.height,St.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,It,qt,St.data)):e.texImage3D(s.TEXTURE_3D,0,Yt,St.width,St.height,St.depth,0,It,qt,St.data);else if(R.isFramebufferTexture){if(bt)if(V)e.texStorage2D(s.TEXTURE_2D,Ht,Yt,St.width,St.height);else{let yt=St.width,ht=St.height;for(let Dt=0;Dt<Ht;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Yt,yt,ht,0,It,qt,null),yt>>=1,ht>>=1}}else if(jt.length>0){if(V&&bt){const yt=$t(jt[0]);e.texStorage2D(s.TEXTURE_2D,Ht,Yt,yt.width,yt.height)}for(let yt=0,ht=jt.length;yt<ht;yt++)Nt=jt[yt],V?Lt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,It,qt,Nt):e.texImage2D(s.TEXTURE_2D,yt,Yt,It,qt,Nt);R.generateMipmaps=!1}else if(V){if(bt){const yt=$t(St);e.texStorage2D(s.TEXTURE_2D,Ht,Yt,yt.width,yt.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,It,qt,St)}else e.texImage2D(s.TEXTURE_2D,0,Yt,It,qt,St);g(R)&&m(tt),Rt.__version=ot.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function st(I,R,j){if(R.image.length!==6)return;const tt=rt(I,R),lt=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+j);const ot=n.get(lt);if(lt.version!==ot.__version||tt===!0){e.activeTexture(s.TEXTURE0+j);const Rt=Me.getPrimaries(Me.workingColorSpace),Ct=R.colorSpace===mi?null:Me.getPrimaries(R.colorSpace),Wt=R.colorSpace===mi||Rt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const Xt=R.isCompressedTexture||R.image[0].isCompressedTexture,St=R.image[0]&&R.image[0].isDataTexture,It=[];for(let ht=0;ht<6;ht++)!Xt&&!St?It[ht]=x(R.image[ht],!0,i.maxCubemapSize):It[ht]=St?R.image[ht].image:R.image[ht],It[ht]=Jt(R,It[ht]);const qt=It[0],Yt=r.convert(R.format,R.colorSpace),Nt=r.convert(R.type),jt=M(R.internalFormat,Yt,Nt,R.colorSpace),V=R.isVideoTexture!==!0,bt=ot.__version===void 0||tt===!0,Lt=lt.dataReady;let Ht=y(R,qt);K(s.TEXTURE_CUBE_MAP,R);let yt;if(Xt){V&&bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,jt,qt.width,qt.height);for(let ht=0;ht<6;ht++){yt=It[ht].mipmaps;for(let Dt=0;Dt<yt.length;Dt++){const Qt=yt[Dt];R.format!==Ln?Yt!==null?V?Lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt,0,0,Qt.width,Qt.height,Yt,Qt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt,jt,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt,0,0,Qt.width,Qt.height,Yt,Nt,Qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt,jt,Qt.width,Qt.height,0,Yt,Nt,Qt.data)}}}else{if(yt=R.mipmaps,V&&bt){yt.length>0&&Ht++;const ht=$t(It[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,jt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(St){V?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,It[ht].width,It[ht].height,Yt,Nt,It[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,jt,It[ht].width,It[ht].height,0,Yt,Nt,It[ht].data);for(let Dt=0;Dt<yt.length;Dt++){const z=yt[Dt].image[ht].image;V?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt+1,0,0,z.width,z.height,Yt,Nt,z.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt+1,jt,z.width,z.height,0,Yt,Nt,z.data)}}else{V?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Yt,Nt,It[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,jt,Yt,Nt,It[ht]);for(let Dt=0;Dt<yt.length;Dt++){const Qt=yt[Dt];V?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt+1,0,0,Yt,Nt,Qt.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Dt+1,jt,Yt,Nt,Qt.image[ht])}}}g(R)&&m(s.TEXTURE_CUBE_MAP),ot.__version=lt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function wt(I,R,j,tt,lt,ot){const Rt=r.convert(j.format,j.colorSpace),Ct=r.convert(j.type),Wt=M(j.internalFormat,Rt,Ct,j.colorSpace),Xt=n.get(R),St=n.get(j);if(St.__renderTarget=R,!Xt.__hasExternalTextures){const It=Math.max(1,R.width>>ot),qt=Math.max(1,R.height>>ot);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,ot,Wt,It,qt,R.depth,0,Rt,Ct,null):e.texImage2D(lt,ot,Wt,It,qt,0,Rt,Ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),gt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,lt,St.__webglTexture,0,mt(R)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,lt,St.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(I,R,j){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){const tt=R.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,ot=v(R.stencilBuffer,lt),Rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=mt(R);gt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct,ot,R.width,R.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,ot,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ot,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,I)}else{const tt=R.textures;for(let lt=0;lt<tt.length;lt++){const ot=tt[lt],Rt=r.convert(ot.format,ot.colorSpace),Ct=r.convert(ot.type),Wt=M(ot.internalFormat,Rt,Ct,ot.colorSpace),Xt=mt(R);j&&gt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Wt,R.width,R.height):gt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,Wt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Wt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(R.depthTexture);tt.__renderTarget=R,(!tt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);const lt=tt.__webglTexture,ot=mt(R);if(R.depthTexture.format===yr)gt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(R.depthTexture.format===Mr)gt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ce(I){const R=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const tt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),tt){const lt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),R.__depthDisposeCallback=lt}R.__boundDepthTexture=tt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const tt=I.texture.mipmaps;tt&&tt.length>0?Ot(R.__webglFramebuffer[0],I):Ot(R.__webglFramebuffer,I)}else if(j){R.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[tt]),R.__webglDepthbuffer[tt]===void 0)R.__webglDepthbuffer[tt]=s.createRenderbuffer(),Bt(R.__webglDepthbuffer[tt],I,!1);else{const lt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=R.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,ot)}}else{const tt=I.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Bt(R.__webglDepthbuffer,I,!1);else{const lt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,ot)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(I,R,j){const tt=n.get(I);R!==void 0&&wt(tt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&ce(I)}function U(I){const R=I.texture,j=n.get(I),tt=n.get(R);I.addEventListener("dispose",T);const lt=I.textures,ot=I.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=R.version,o.memory.textures++),ot){j.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[Ct]=[];for(let Wt=0;Wt<R.mipmaps.length;Wt++)j.__webglFramebuffer[Ct][Wt]=s.createFramebuffer()}else j.__webglFramebuffer[Ct]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ct=0;Ct<R.mipmaps.length;Ct++)j.__webglFramebuffer[Ct]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let Ct=0,Wt=lt.length;Ct<Wt;Ct++){const Xt=n.get(lt[Ct]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&gt(I)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ct=0;Ct<lt.length;Ct++){const Wt=lt[Ct];j.__webglColorRenderbuffer[Ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[Ct]);const Xt=r.convert(Wt.format,Wt.colorSpace),St=r.convert(Wt.type),It=M(Wt.internalFormat,Xt,St,Wt.colorSpace,I.isXRRenderTarget===!0),qt=mt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,It,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,j.__webglColorRenderbuffer[Ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Bt(j.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),K(s.TEXTURE_CUBE_MAP,R);for(let Ct=0;Ct<6;Ct++)if(R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)wt(j.__webglFramebuffer[Ct][Wt],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt);else wt(j.__webglFramebuffer[Ct],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);g(R)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let Ct=0,Wt=lt.length;Ct<Wt;Ct++){const Xt=lt[Ct],St=n.get(Xt);let It=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(It,St.__webglTexture),K(It,Xt),wt(j.__webglFramebuffer,I,Xt,s.COLOR_ATTACHMENT0+Ct,It,0),g(Xt)&&m(It)}e.unbindTexture()}else{let Ct=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ct,tt.__webglTexture),K(Ct,R),R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)wt(j.__webglFramebuffer[Wt],I,R,s.COLOR_ATTACHMENT0,Ct,Wt);else wt(j.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,Ct,0);g(R)&&m(Ct),e.unbindTexture()}I.depthBuffer&&ce(I)}function ut(I){const R=I.textures;for(let j=0,tt=R.length;j<tt;j++){const lt=R[j];if(g(lt)){const ot=_(I),Rt=n.get(lt).__webglTexture;e.bindTexture(ot,Rt),m(ot),e.unbindTexture()}}}const ct=[],at=[];function J(I){if(I.samples>0){if(gt(I)===!1){const R=I.textures,j=I.width,tt=I.height;let lt=s.COLOR_BUFFER_BIT;const ot=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(I),Ct=R.length>1;if(Ct)for(let Xt=0;Xt<R.length;Xt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Wt=I.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Xt=0;Xt<R.length;Xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),Ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Xt]);const St=n.get(R[Xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,j,tt,0,0,j,tt,lt,s.NEAREST),l===!0&&(ct.length=0,at.length=0,ct.push(s.COLOR_ATTACHMENT0+Xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ct.push(ot),at.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,at)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ct)for(let Xt=0;Xt<R.length;Xt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Xt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Xt]);const St=n.get(R[Xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Xt,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function mt(I){return Math.min(i.maxSamples,I.samples)}function gt(I){const R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Pt(I){const R=o.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Jt(I,R){const j=I.colorSpace,tt=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Sn&&j!==mi&&(Me.getTransfer(j)===Re?(tt!==Ln||lt!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=A,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=ue,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=gt}function J_(s,t){function e(n,i=mi){let r;const o=Me.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===Jc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return s.BYTE;if(n===Ru)return s.SHORT;if(n===_r)return s.UNSIGNED_SHORT;if(n===$c)return s.INT;if(n===Ki)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===Ir)return s.HALF_FLOAT;if(n===Lu)return s.ALPHA;if(n===Iu)return s.RGB;if(n===Ln)return s.RGBA;if(n===yr)return s.DEPTH_COMPONENT;if(n===Mr)return s.DEPTH_STENCIL;if(n===Xo)return s.RED;if(n===tl)return s.RED_INTEGER;if(n===Du)return s.RG;if(n===el)return s.RG_INTEGER;if(n===nl)return s.RGBA_INTEGER;if(n===wo||n===To||n===Eo||n===Ao)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===Oc||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`;class ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new $u(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hn({vertexShader:Q_,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nv extends Bs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new ev,m={},_=e.getContextAttributes();let M=null,v=null;const y=[],b=[],T=new Et;let E=null;const w=new yn;w.viewport=new Te;const S=new yn;S.viewport=new Te;const C=[w,S],A=new p0;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=y[Z];return st===void 0&&(st=new ba,y[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=y[Z];return st===void 0&&(st=new ba,y[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=y[Z];return st===void 0&&(st=new ba,y[Z]=st),st.getHandSpace()};function B(Z){const st=b.indexOf(Z.inputSource);if(st===-1)return;const wt=y[st];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",F);for(let Z=0;Z<y.length;Z++){const st=b[Z];st!==null&&(b[Z]=null,y[Z].disconnect(st))}N=null,k=null,g.reset();for(const Z in m)delete m[Z];t.setRenderTarget(M),f=null,d=null,u=null,i=null,v=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",O),i.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,Ot=null;_.depth&&(Ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Mr:yr,Bt=_.stencil?vr:Ki);const ce={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ce),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Zi(d.textureWidth,d.textureHeight,{format:Ln,type:si,depthTexture:new Zu(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Zi(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:si,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),At.setContext(i),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(Z){for(let st=0;st<Z.removed.length;st++){const wt=Z.removed[st],Bt=b.indexOf(wt);Bt>=0&&(b[Bt]=null,y[Bt].disconnect(wt))}for(let st=0;st<Z.added.length;st++){const wt=Z.added[st];let Bt=b.indexOf(wt);if(Bt===-1){for(let ce=0;ce<y.length;ce++)if(ce>=b.length){b.push(wt),Bt=ce;break}else if(b[ce]===null){b[ce]=wt,Bt=ce;break}if(Bt===-1)break}const Ot=y[Bt];Ot&&Ot.connect(wt)}}const D=new L,W=new L;function it(Z,st,wt){D.setFromMatrixPosition(st.matrixWorld),W.setFromMatrixPosition(wt.matrixWorld);const Bt=D.distanceTo(W),Ot=st.projectionMatrix.elements,ce=wt.projectionMatrix.elements,ue=Ot[14]/(Ot[10]-1),U=Ot[14]/(Ot[10]+1),ut=(Ot[9]+1)/Ot[5],ct=(Ot[9]-1)/Ot[5],at=(Ot[8]-1)/Ot[0],J=(ce[8]+1)/ce[0],mt=ue*at,gt=ue*J,Pt=Bt/(-at+J),Jt=Pt*-at;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Jt),Z.translateZ(Pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ot[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const $t=ue+Pt,I=U+Pt,R=mt-Jt,j=gt+(Bt-Jt),tt=ut*U/I*$t,lt=ct*U/I*$t;Z.projectionMatrix.makePerspective(R,j,tt,lt,$t,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function X(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,wt=Z.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),A.near=S.near=w.near=st,A.far=S.far=w.far=wt,(N!==A.near||k!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),N=A.near,k=A.far),A.layers.mask=Z.layers.mask|6,w.layers.mask=A.layers.mask&3,S.layers.mask=A.layers.mask&5;const Bt=Z.parent,Ot=A.cameras;X(A,Bt);for(let ce=0;ce<Ot.length;ce++)X(Ot[ce],Bt);Ot.length===2?it(A,w,S):A.projectionMatrix.copy(w.projectionMatrix),K(Z,A,Bt)};function K(Z,st,wt){wt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ls*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Z){return m[Z]};let rt=null;function _t(Z,st){if(h=st.getViewerPose(c||o),p=st,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Bt=!1;wt.length!==A.cameras.length&&(A.cameras.length=0,Bt=!0);for(let U=0;U<wt.length;U++){const ut=wt[U];let ct=null;if(f!==null)ct=f.getViewport(ut);else{const J=u.getViewSubImage(d,ut);ct=J.viewport,U===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let at=C[U];at===void 0&&(at=new yn,at.layers.enable(U),at.viewport=new Te,C[U]=at),at.matrix.fromArray(ut.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ut.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ct.x,ct.y,ct.width,ct.height),U===0&&(A.matrix.copy(at.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Bt===!0&&A.cameras.push(at)}const Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const U=u.getDepthInformation(wt[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(Ot&&Ot.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<wt.length;U++){const ut=wt[U].camera;if(ut){let ct=m[ut];ct||(ct=new $u,m[ut]=ct);const at=u.getCameraImage(ut);ct.sourceTexture=at}}}}for(let wt=0;wt<y.length;wt++){const Bt=b[wt],Ot=y[wt];Bt!==null&&Ot!==void 0&&Ot.update(Bt,st,c||o)}rt&&rt(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const At=new ff;At.setAnimationLoop(_t),this.setAnimationLoop=function(Z){rt=Z},this.dispose=function(){}}}const Hi=new ln,iv=new te;function sv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Gu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(Hi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function rv(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const v=M.program;n.uniformBlockBinding(_,v)}function c(_,M){let v=i[_.id];v===void 0&&(p(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));const y=M.program;n.updateUBOMapping(_,y);const b=t.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function h(_){const M=u();_.__bindingPointIndex=M;const v=s.createBuffer(),y=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=i[_.id],v=_.uniforms,y=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,T=v.length;b<T;b++){const E=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,S=E.length;w<S;w++){const C=E[w];if(f(C,b,w,y)===!0){const A=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let B=0;B<N.length;B++){const O=N[B],F=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,A+k,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,k),k+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,A,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,M,v,y){const b=_.value,T=M+"_"+v;if(y[T]===void 0)return typeof b=="number"||typeof b=="boolean"?y[T]=b:y[T]=b.clone(),!0;{const E=y[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function p(_){const M=_.uniforms;let v=0;const y=16;for(let T=0,E=M.length;T<E;T++){const w=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,C=w.length;S<C;S++){const A=w[S],N=Array.isArray(A.value)?A.value:[A.value];for(let k=0,B=N.length;k<B;k++){const O=N[k],F=x(O),D=v%y,W=D%F.boundary,it=D+W;v+=W,it!==0&&y-it<F.storage&&(v+=y-it),A.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=v,v+=F.storage}}}const b=v%y;return b>0&&(v+=y-b),_.__size=v,_.__cache={},this}function x(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){const M=_.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class ov{constructor(t={}){const{canvas:e=Ld(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let y=!1;this._outputColorSpace=Ne;let b=0,T=0,E=null,w=-1,S=null;const C=new Te,A=new Te;let N=null;const k=new kt(0);let B=0,O=e.width,F=e.height,D=1,W=null,it=null;const X=new Te(0,0,O,F),K=new Te(0,0,O,F);let rt=!1;const _t=new al;let At=!1,Z=!1;const st=new te,wt=new L,Bt=new Te,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function ue(){return E===null?D:1}let U=n;function ut(P,q){return e.getContext(P,q)}try{const P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){const q="webgl2";if(U=ut(q,P),U===null)throw ut(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ct,at,J,mt,gt,Pt,Jt,$t,I,R,j,tt,lt,ot,Rt,Ct,Wt,Xt,St,It,qt,Yt,Nt,jt;function V(){ct=new gx(U),ct.init(),Yt=new J_(U,ct),at=new lx(U,ct,t,Yt),J=new Z_(U,ct),at.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),mt=new vx(U),gt=new O_,Pt=new $_(U,ct,J,gt,at,Yt,mt),Jt=new ux(v),$t=new mx(v),I=new T0(U),Nt=new ax(U,I),R=new xx(U,I,mt,Nt),j=new Mx(U,R,I,mt),St=new yx(U,at,Pt),Ct=new hx(gt),tt=new F_(v,Jt,$t,ct,at,Nt,Ct),lt=new sv(v,gt),ot=new B_,Rt=new X_(ct),Xt=new ox(v,Jt,$t,J,j,f,l),Wt=new j_(v,j,at),jt=new rv(U,mt,at,J),It=new cx(U,ct,mt),qt=new _x(U,ct,mt),mt.programs=tt.programs,v.capabilities=at,v.extensions=ct,v.properties=gt,v.renderLists=ot,v.shadowMap=Wt,v.state=J,v.info=mt}V();const bt=new nv(v,U);this.xr=bt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=ct.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ct.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(P){P!==void 0&&(D=P,this.setSize(O,F,!1))},this.getSize=function(P){return P.set(O,F)},this.setSize=function(P,q,et=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,F=q,e.width=Math.floor(P*D),e.height=Math.floor(q*D),et===!0&&(e.style.width=P+"px",e.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(O*D,F*D).floor()},this.setDrawingBufferSize=function(P,q,et){O=P,F=q,D=et,e.width=Math.floor(P*et),e.height=Math.floor(q*et),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,q,et,nt){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,q,et,nt),J.viewport(C.copy(X).multiplyScalar(D).round())},this.getScissor=function(P){return P.copy(K)},this.setScissor=function(P,q,et,nt){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,q,et,nt),J.scissor(A.copy(K).multiplyScalar(D).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(P){J.setScissorTest(rt=P)},this.setOpaqueSort=function(P){W=P},this.setTransparentSort=function(P){it=P},this.getClearColor=function(P){return P.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,et=!0){let nt=0;if(P){let Y=!1;if(E!==null){const Tt=E.texture.format;Y=Tt===nl||Tt===el||Tt===tl}if(Y){const Tt=E.texture.type,G=Tt===si||Tt===Ki||Tt===_r||Tt===vr||Tt===Jc||Tt===Qc,Q=Xt.getClearColor(),ft=Xt.getClearAlpha(),Ft=Q.r,Mt=Q.g,vt=Q.b;G?(p[0]=Ft,p[1]=Mt,p[2]=vt,p[3]=ft,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Ft,x[1]=Mt,x[2]=vt,x[3]=ft,U.clearBufferiv(U.COLOR,0,x))}else nt|=U.COLOR_BUFFER_BIT}q&&(nt|=U.DEPTH_BUFFER_BIT),et&&(nt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Xt.dispose(),ot.dispose(),Rt.dispose(),gt.dispose(),Jt.dispose(),$t.dispose(),j.dispose(),Nt.dispose(),jt.dispose(),tt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",pt),bt.removeEventListener("sessionend",xt),Gt.stop()};function Lt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const P=mt.autoReset,q=Wt.enabled,et=Wt.autoUpdate,nt=Wt.needsUpdate,Y=Wt.type;V(),mt.autoReset=P,Wt.enabled=q,Wt.autoUpdate=et,Wt.needsUpdate=nt,Wt.type=Y}function yt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ht(P){const q=P.target;q.removeEventListener("dispose",ht),Dt(q)}function Dt(P){Qt(P),gt.remove(P)}function Qt(P){const q=gt.get(P).programs;q!==void 0&&(q.forEach(function(et){tt.releaseProgram(et)}),P.isShaderMaterial&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,et,nt,Y,Tt){q===null&&(q=Ot);const G=Y.isMesh&&Y.matrixWorld.determinant()<0,Q=Je(P,q,et,nt,Y);J.setMaterial(nt,G);let ft=et.index,Ft=1;if(nt.wireframe===!0){if(ft=R.getWireframeAttribute(et),ft===void 0)return;Ft=2}const Mt=et.drawRange,vt=et.attributes.position;let dt=Mt.start*Ft,ee=(Mt.start+Mt.count)*Ft;Tt!==null&&(dt=Math.max(dt,Tt.start*Ft),ee=Math.min(ee,(Tt.start+Tt.count)*Ft)),ft!==null?(dt=Math.max(dt,0),ee=Math.min(ee,ft.count)):vt!=null&&(dt=Math.max(dt,0),ee=Math.min(ee,vt.count));const le=ee-dt;if(le<0||le===1/0)return;Nt.setup(Y,nt,Q,et,ft);let me,se=It;if(ft!==null&&(me=I.get(ft),se=qt,se.setIndex(me)),Y.isMesh)nt.wireframe===!0?(J.setLineWidth(nt.wireframeLinewidth*ue()),se.setMode(U.LINES)):se.setMode(U.TRIANGLES);else if(Y.isLine){let Vt=nt.linewidth;Vt===void 0&&(Vt=1),J.setLineWidth(Vt*ue()),Y.isLineSegments?se.setMode(U.LINES):Y.isLineLoop?se.setMode(U.LINE_LOOP):se.setMode(U.LINE_STRIP)}else Y.isPoints?se.setMode(U.POINTS):Y.isSprite&&se.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))se.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Vt=Y._multiDrawStarts,ve=Y._multiDrawCounts,he=Y._multiDrawCount,un=ft?I.get(ft).bytesPerElement:1,Ji=gt.get(nt).currentProgram.getUniforms();for(let En=0;En<he;En++)Ji.setValue(U,"_gl_DrawID",En),se.render(Vt[En]/un,ve[En])}else if(Y.isInstancedMesh)se.renderInstances(dt,le,Y.count);else if(et.isInstancedBufferGeometry){const Vt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,ve=Math.min(et.instanceCount,Vt);se.renderInstances(dt,le,ve)}else se.render(dt,le)};function z(P,q,et){P.transparent===!0&&P.side===Ie&&P.forceSinglePass===!1?(P.side=Mn,P.needsUpdate=!0,ye(P,q,et),P.side=Si,P.needsUpdate=!0,ye(P,q,et),P.side=Ie):ye(P,q,et)}this.compile=function(P,q,et=null){et===null&&(et=P),m=Rt.get(et),m.init(q),M.push(m),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),P!==et&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const nt=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let G=0;G<Tt.length;G++){const Q=Tt[G];z(Q,et,Y),nt.add(Q)}else z(Tt,et,Y),nt.add(Tt)}),m=M.pop(),nt},this.compileAsync=function(P,q,et=null){const nt=this.compile(P,q,et);return new Promise(Y=>{function Tt(){if(nt.forEach(function(G){gt.get(G).currentProgram.isReady()&&nt.delete(G)}),nt.size===0){Y(P);return}setTimeout(Tt,10)}ct.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let H=null;function $(P){H&&H(P)}function pt(){Gt.stop()}function xt(){Gt.start()}const Gt=new ff;Gt.setAnimationLoop($),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(P){H=P,bt.setAnimationLoop(P),P===null?Gt.stop():Gt.start()},bt.addEventListener("sessionstart",pt),bt.addEventListener("sessionend",xt),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(q),q=bt.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,q,E),m=Rt.get(P,M.length),m.init(q),M.push(m),st.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),_t.setFromProjectionMatrix(st,ii,q.reversedDepth),Z=this.localClippingEnabled,At=Ct.init(this.clippingPlanes,Z),g=ot.get(P,_.length),g.init(),_.push(g),bt.enabled===!0&&bt.isPresenting===!0){const Tt=v.xr.getDepthSensingMesh();Tt!==null&&ne(Tt,q,-1/0,v.sortObjects)}ne(P,q,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(W,it),ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ce&&Xt.addToRenderList(g,P),this.info.render.frame++,At===!0&&Ct.beginShadows();const et=m.state.shadowsArray;Wt.render(et,P,q),At===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=g.opaque,Y=g.transmissive;if(m.setupLights(),q.isArrayCamera){const Tt=q.cameras;if(Y.length>0)for(let G=0,Q=Tt.length;G<Q;G++){const ft=Tt[G];Kt(nt,Y,P,ft)}ce&&Xt.render(P);for(let G=0,Q=Tt.length;G<Q;G++){const ft=Tt[G];ae(g,P,ft,ft.viewport)}}else Y.length>0&&Kt(nt,Y,P,q),ce&&Xt.render(P),ae(g,P,q);E!==null&&T===0&&(Pt.updateMultisampleRenderTarget(E),Pt.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(v,P,q),Nt.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],At===!0&&Ct.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ne(P,q,et,nt){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||_t.intersectsSprite(P)){nt&&Bt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(st);const G=j.update(P),Q=P.material;Q.visible&&g.push(P,G,Q,et,Bt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||_t.intersectsObject(P))){const G=j.update(P),Q=P.material;if(nt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Bt.copy(P.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),Bt.copy(G.boundingSphere.center)),Bt.applyMatrix4(P.matrixWorld).applyMatrix4(st)),Array.isArray(Q)){const ft=G.groups;for(let Ft=0,Mt=ft.length;Ft<Mt;Ft++){const vt=ft[Ft],dt=Q[vt.materialIndex];dt&&dt.visible&&g.push(P,G,dt,et,Bt.z,vt)}}else Q.visible&&g.push(P,G,Q,et,Bt.z,null)}}const Tt=P.children;for(let G=0,Q=Tt.length;G<Q;G++)ne(Tt[G],q,et,nt)}function ae(P,q,et,nt){const Y=P.opaque,Tt=P.transmissive,G=P.transparent;m.setupLightsView(et),At===!0&&Ct.setGlobalState(v.clippingPlanes,et),nt&&J.viewport(C.copy(nt)),Y.length>0&&ze(Y,q,et),Tt.length>0&&ze(Tt,q,et),G.length>0&&ze(G,q,et),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Kt(P,q,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[nt.id]===void 0&&(m.state.transmissionRenderTarget[nt.id]=new Zi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Ir:si,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const Tt=m.state.transmissionRenderTarget[nt.id],G=nt.viewport||C;Tt.setSize(G.z*v.transmissionResolutionScale,G.w*v.transmissionResolutionScale);const Q=v.getRenderTarget(),ft=v.getActiveCubeFace(),Ft=v.getActiveMipmapLevel();v.setRenderTarget(Tt),v.getClearColor(k),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),ce&&Xt.render(et);const Mt=v.toneMapping;v.toneMapping=Di;const vt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),m.setupLightsView(nt),At===!0&&Ct.setGlobalState(v.clippingPlanes,nt),ze(P,et,nt),Pt.updateMultisampleRenderTarget(Tt),Pt.updateRenderTargetMipmap(Tt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let ee=0,le=q.length;ee<le;ee++){const me=q[ee],se=me.object,Vt=me.geometry,ve=me.material,he=me.group;if(ve.side===Ie&&se.layers.test(nt.layers)){const un=ve.side;ve.side=Mn,ve.needsUpdate=!0,Se(se,et,nt,Vt,ve,he),ve.side=un,ve.needsUpdate=!0,dt=!0}}dt===!0&&(Pt.updateMultisampleRenderTarget(Tt),Pt.updateRenderTargetMipmap(Tt))}v.setRenderTarget(Q,ft,Ft),v.setClearColor(k,B),vt!==void 0&&(nt.viewport=vt),v.toneMapping=Mt}function ze(P,q,et){const nt=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Tt=P.length;Y<Tt;Y++){const G=P[Y],Q=G.object,ft=G.geometry,Ft=G.group;let Mt=G.material;Mt.allowOverride===!0&&nt!==null&&(Mt=nt),Q.layers.test(et.layers)&&Se(Q,q,et,ft,Mt,Ft)}}function Se(P,q,et,nt,Y,Tt){P.onBeforeRender(v,q,et,nt,Y,Tt),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(v,q,et,nt,P,Tt),Y.transparent===!0&&Y.side===Ie&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,v.renderBufferDirect(et,q,nt,Y,P,Tt),Y.side=Si,Y.needsUpdate=!0,v.renderBufferDirect(et,q,nt,Y,P,Tt),Y.side=Ie):v.renderBufferDirect(et,q,nt,Y,P,Tt),P.onAfterRender(v,q,et,nt,Y,Tt)}function ye(P,q,et){q.isScene!==!0&&(q=Ot);const nt=gt.get(P),Y=m.state.lights,Tt=m.state.shadowsArray,G=Y.state.version,Q=tt.getParameters(P,Y.state,Tt,q,et),ft=tt.getProgramCacheKey(Q);let Ft=nt.programs;nt.environment=P.isMeshStandardMaterial?q.environment:null,nt.fog=q.fog,nt.envMap=(P.isMeshStandardMaterial?$t:Jt).get(P.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Ft===void 0&&(P.addEventListener("dispose",ht),Ft=new Map,nt.programs=Ft);let Mt=Ft.get(ft);if(Mt!==void 0){if(nt.currentProgram===Mt&&nt.lightsStateVersion===G)return Ge(P,Q),Mt}else Q.uniforms=tt.getUniforms(P),P.onBeforeCompile(Q,v),Mt=tt.acquireProgram(Q,ft),Ft.set(ft,Mt),nt.uniforms=Q.uniforms;const vt=nt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(vt.clippingPlanes=Ct.uniform),Ge(P,Q),nt.needsLights=tn(P),nt.lightsStateVersion=G,nt.needsLights&&(vt.ambientLightColor.value=Y.state.ambient,vt.lightProbe.value=Y.state.probe,vt.directionalLights.value=Y.state.directional,vt.directionalLightShadows.value=Y.state.directionalShadow,vt.spotLights.value=Y.state.spot,vt.spotLightShadows.value=Y.state.spotShadow,vt.rectAreaLights.value=Y.state.rectArea,vt.ltc_1.value=Y.state.rectAreaLTC1,vt.ltc_2.value=Y.state.rectAreaLTC2,vt.pointLights.value=Y.state.point,vt.pointLightShadows.value=Y.state.pointShadow,vt.hemisphereLights.value=Y.state.hemi,vt.directionalShadowMap.value=Y.state.directionalShadowMap,vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,vt.spotShadowMap.value=Y.state.spotShadowMap,vt.spotLightMatrix.value=Y.state.spotLightMatrix,vt.spotLightMap.value=Y.state.spotLightMap,vt.pointShadowMap.value=Y.state.pointShadowMap,vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),nt.currentProgram=Mt,nt.uniformsList=null,Mt}function Be(P){if(P.uniformsList===null){const q=P.currentProgram.getUniforms();P.uniformsList=Ro.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Ge(P,q){const et=gt.get(P);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function Je(P,q,et,nt,Y){q.isScene!==!0&&(q=Ot),Pt.resetTextureUnits();const Tt=q.fog,G=nt.isMeshStandardMaterial?q.environment:null,Q=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Sn,ft=(nt.isMeshStandardMaterial?$t:Jt).get(nt.envMap||G),Ft=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Mt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),vt=!!et.morphAttributes.position,dt=!!et.morphAttributes.normal,ee=!!et.morphAttributes.color;let le=Di;nt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(le=v.toneMapping);const me=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,se=me!==void 0?me.length:0,Vt=gt.get(nt),ve=m.state.lights;if(At===!0&&(Z===!0||P!==S)){const xn=P===S&&nt.id===w;Ct.setState(nt,P,xn)}let he=!1;nt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ve.state.version||Vt.outputColorSpace!==Q||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==ft||nt.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Ct.numPlanes||Vt.numIntersection!==Ct.numIntersection)||Vt.vertexAlphas!==Ft||Vt.vertexTangents!==Mt||Vt.morphTargets!==vt||Vt.morphNormals!==dt||Vt.morphColors!==ee||Vt.toneMapping!==le||Vt.morphTargetsCount!==se)&&(he=!0):(he=!0,Vt.__version=nt.version);let un=Vt.currentProgram;he===!0&&(un=ye(nt,q,Y));let Ji=!1,En=!1,Xs=!1;const ke=un.getUniforms(),Fn=Vt.uniforms;if(J.useProgram(un.program)&&(Ji=!0,En=!0,Xs=!0),nt.id!==w&&(w=nt.id,En=!0),Ji||S!==P){J.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ke.setValue(U,"projectionMatrix",P.projectionMatrix),ke.setValue(U,"viewMatrix",P.matrixWorldInverse);const bn=ke.map.cameraPosition;bn!==void 0&&bn.setValue(U,wt.setFromMatrixPosition(P.matrixWorld)),at.logarithmicDepthBuffer&&ke.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ke.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,En=!0,Xs=!0)}if(Y.isSkinnedMesh){ke.setOptional(U,Y,"bindMatrix"),ke.setOptional(U,Y,"bindMatrixInverse");const xn=Y.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ke.setValue(U,"boneTexture",xn.boneTexture,Pt))}Y.isBatchedMesh&&(ke.setOptional(U,Y,"batchingTexture"),ke.setValue(U,"batchingTexture",Y._matricesTexture,Pt),ke.setOptional(U,Y,"batchingIdTexture"),ke.setValue(U,"batchingIdTexture",Y._indirectTexture,Pt),ke.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ke.setValue(U,"batchingColorTexture",Y._colorsTexture,Pt));const On=et.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&St.update(Y,et,un),(En||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,ke.setValue(U,"receiveShadow",Y.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Fn.envMap.value=ft,Fn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&q.environment!==null&&(Fn.envMapIntensity.value=q.environmentIntensity),En&&(ke.setValue(U,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&Qe(Fn,Xs),Tt&&nt.fog===!0&&lt.refreshFogUniforms(Fn,Tt),lt.refreshMaterialUniforms(Fn,nt,D,F,m.state.transmissionRenderTarget[P.id]),Ro.upload(U,Be(Vt),Fn,Pt)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Ro.upload(U,Be(Vt),Fn,Pt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ke.setValue(U,"center",Y.center),ke.setValue(U,"modelViewMatrix",Y.modelViewMatrix),ke.setValue(U,"normalMatrix",Y.normalMatrix),ke.setValue(U,"modelMatrix",Y.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const xn=nt.uniformsGroups;for(let bn=0,ea=xn.length;bn<ea;bn++){const Ui=xn[bn];jt.update(Ui,un),jt.bind(Ui,un)}}return un}function Qe(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function tn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,q,et){const nt=gt.get(P);nt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),gt.get(P.texture).__webglTexture=q,gt.get(P.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){const et=gt.get(P);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0};const an=U.createFramebuffer();this.setRenderTarget=function(P,q=0,et=0){E=P,b=q,T=et;let nt=!0,Y=null,Tt=!1,G=!1;if(P){const ft=gt.get(P);if(ft.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(U.FRAMEBUFFER,null),nt=!1;else if(ft.__webglFramebuffer===void 0)Pt.setupRenderTarget(P);else if(ft.__hasExternalTextures)Pt.rebindTextures(P,gt.get(P.texture).__webglTexture,gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const vt=P.depthTexture;if(ft.__boundDepthTexture!==vt){if(vt!==null&&gt.has(vt)&&(P.width!==vt.image.width||P.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(P)}}const Ft=P.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(G=!0);const Mt=gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Mt[q])?Y=Mt[q][et]:Y=Mt[q],Tt=!0):P.samples>0&&Pt.useMultisampledRTT(P)===!1?Y=gt.get(P).__webglMultisampledFramebuffer:Array.isArray(Mt)?Y=Mt[et]:Y=Mt,C.copy(P.viewport),A.copy(P.scissor),N=P.scissorTest}else C.copy(X).multiplyScalar(D).floor(),A.copy(K).multiplyScalar(D).floor(),N=rt;if(et!==0&&(Y=an),J.bindFramebuffer(U.FRAMEBUFFER,Y)&&nt&&J.drawBuffers(P,Y),J.viewport(C),J.scissor(A),J.setScissorTest(N),Tt){const ft=gt.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+q,ft.__webglTexture,et)}else if(G){const ft=q;for(let Ft=0;Ft<P.textures.length;Ft++){const Mt=gt.get(P.textures[Ft]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ft,Mt.__webglTexture,et,ft)}}else if(P!==null&&et!==0){const ft=gt.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,et)}w=-1},this.readRenderTargetPixels=function(P,q,et,nt,Y,Tt,G,Q=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&G!==void 0&&(ft=ft[G]),ft){J.bindFramebuffer(U.FRAMEBUFFER,ft);try{const Ft=P.textures[Q],Mt=Ft.format,vt=Ft.type;if(!at.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-nt&&et>=0&&et<=P.height-Y&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Q),U.readPixels(q,et,nt,Y,Yt.convert(Mt),Yt.convert(vt),Tt))}finally{const Ft=E!==null?gt.get(E).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(P,q,et,nt,Y,Tt,G,Q=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&G!==void 0&&(ft=ft[G]),ft)if(q>=0&&q<=P.width-nt&&et>=0&&et<=P.height-Y){J.bindFramebuffer(U.FRAMEBUFFER,ft);const Ft=P.textures[Q],Mt=Ft.format,vt=Ft.type;if(!at.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,dt),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Q),U.readPixels(q,et,nt,Y,Yt.convert(Mt),Yt.convert(vt),0);const ee=E!==null?gt.get(E).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,ee);const le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Id(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,dt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.deleteBuffer(dt),U.deleteSync(le),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,et=0){const nt=Math.pow(2,-et),Y=Math.floor(P.image.width*nt),Tt=Math.floor(P.image.height*nt),G=q!==null?q.x:0,Q=q!==null?q.y:0;Pt.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,G,Q,Y,Tt),J.unbindTexture()};const en=U.createFramebuffer(),Xn=U.createFramebuffer();this.copyTextureToTexture=function(P,q,et=null,nt=null,Y=0,Tt=null){Tt===null&&(Y!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=Y,Y=0):Tt=0);let G,Q,ft,Ft,Mt,vt,dt,ee,le;const me=P.isCompressedTexture?P.mipmaps[Tt]:P.image;if(et!==null)G=et.max.x-et.min.x,Q=et.max.y-et.min.y,ft=et.isBox3?et.max.z-et.min.z:1,Ft=et.min.x,Mt=et.min.y,vt=et.isBox3?et.min.z:0;else{const On=Math.pow(2,-Y);G=Math.floor(me.width*On),Q=Math.floor(me.height*On),P.isDataArrayTexture?ft=me.depth:P.isData3DTexture?ft=Math.floor(me.depth*On):ft=1,Ft=0,Mt=0,vt=0}nt!==null?(dt=nt.x,ee=nt.y,le=nt.z):(dt=0,ee=0,le=0);const se=Yt.convert(q.format),Vt=Yt.convert(q.type);let ve;q.isData3DTexture?(Pt.setTexture3D(q,0),ve=U.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Pt.setTexture2DArray(q,0),ve=U.TEXTURE_2D_ARRAY):(Pt.setTexture2D(q,0),ve=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment);const he=U.getParameter(U.UNPACK_ROW_LENGTH),un=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ji=U.getParameter(U.UNPACK_SKIP_PIXELS),En=U.getParameter(U.UNPACK_SKIP_ROWS),Xs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),U.pixelStorei(U.UNPACK_SKIP_ROWS,Mt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,vt);const ke=P.isDataArrayTexture||P.isData3DTexture,Fn=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){const On=gt.get(P),xn=gt.get(q),bn=gt.get(On.__renderTarget),ea=gt.get(xn.__renderTarget);J.bindFramebuffer(U.READ_FRAMEBUFFER,bn.__webglFramebuffer),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let Ui=0;Ui<ft;Ui++)ke&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(P).__webglTexture,Y,vt+Ui),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(q).__webglTexture,Tt,le+Ui)),U.blitFramebuffer(Ft,Mt,G,Q,dt,ee,G,Q,U.DEPTH_BUFFER_BIT,U.NEAREST);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||gt.has(P)){const On=gt.get(P),xn=gt.get(q);J.bindFramebuffer(U.READ_FRAMEBUFFER,en),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xn);for(let bn=0;bn<ft;bn++)ke?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,On.__webglTexture,Y,vt+bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,On.__webglTexture,Y),Fn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xn.__webglTexture,Tt,le+bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xn.__webglTexture,Tt),Y!==0?U.blitFramebuffer(Ft,Mt,G,Q,dt,ee,G,Q,U.COLOR_BUFFER_BIT,U.NEAREST):Fn?U.copyTexSubImage3D(ve,Tt,dt,ee,le+bn,Ft,Mt,G,Q):U.copyTexSubImage2D(ve,Tt,dt,ee,Ft,Mt,G,Q);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Fn?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(ve,Tt,dt,ee,le,G,Q,ft,se,Vt,me.data):q.isCompressedArrayTexture?U.compressedTexSubImage3D(ve,Tt,dt,ee,le,G,Q,ft,se,me.data):U.texSubImage3D(ve,Tt,dt,ee,le,G,Q,ft,se,Vt,me):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Tt,dt,ee,G,Q,se,Vt,me.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Tt,dt,ee,me.width,me.height,se,me.data):U.texSubImage2D(U.TEXTURE_2D,Tt,dt,ee,G,Q,se,Vt,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,he),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,un),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ji),U.pixelStorei(U.UNPACK_SKIP_ROWS,En),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xs),Tt===0&&q.generateMipmaps&&U.generateMipmap(ve),J.unbindTexture()},this.initRenderTarget=function(P){gt.get(P).__webglFramebuffer===void 0&&Pt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Pt.setTextureCube(P,0):P.isData3DTexture?Pt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Pt.setTexture2DArray(P,0):Pt.setTexture2D(P,0),J.unbindTexture()},this.resetState=function(){b=0,T=0,E=null,J.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const xf=s=>(Object.values(s).forEach(t=>t&&typeof t=="object"&&xf(t)),Object.freeze(s)),Ce=xf({unit:1,child:{factor:.85,heightWithHat:1.124,modelScale:1.1475,radius:.16},cabin:{width:3.02*1.2,depth:3.12*1.2,height:2.09*1.2,exteriorScale:1.15*1.2},bed:{length:1.95,width:1,mattressTop:.45},lounger:{length:1.62,width:.62,height:.86},bench:{width:1.3,height:.66,depth:.29},desk:{height:.56,width:1,depth:.5},chair:{seat:.3,width:.38,depth:.26,back:.62},step:.154,railing:.95,sea:0});function av(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Oe;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=jh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const p=jh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function jh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Fe(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Kh(s,t){if(t===sd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Bc||t===Nu){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Bc)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class cv extends Gs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new dv(e)}),this.register(function(e){return new pv(e)}),this.register(function(e){return new bv(e)}),this.register(function(e){return new wv(e)}),this.register(function(e){return new Tv(e)}),this.register(function(e){return new gv(e)}),this.register(function(e){return new xv(e)}),this.register(function(e){return new _v(e)}),this.register(function(e){return new vv(e)}),this.register(function(e){return new fv(e)}),this.register(function(e){return new yv(e)}),this.register(function(e){return new mv(e)}),this.register(function(e){return new Sv(e)}),this.register(function(e){return new Mv(e)}),this.register(function(e){return new hv(e)}),this.register(function(e){return new Ev(e)}),this.register(function(e){return new Av(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=xr.extractUrlBase(t);o=xr.resolveURL(c,this.path)}else o=xr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new lf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===_f){try{o[_e.KHR_BINARY_GLTF]=new Rv(t)}catch(u){i&&i(u);return}r=JSON.parse(o[_e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Hv(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case _e.KHR_MATERIALS_UNLIT:o[u]=new uv;break;case _e.KHR_DRACO_MESH_COMPRESSION:o[u]=new Cv(r,this.dracoLoader);break;case _e.KHR_TEXTURE_TRANSFORM:o[u]=new Pv;break;case _e.KHR_MESH_QUANTIZATION:o[u]=new Lv;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function lv(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const _e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class hv{constructor(t){this.parser=t,this.name=_e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new kt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Sn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new uf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Es(h),c.distance=u;break;case"spot":c=new h0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class uv{constructor(){this.name=_e.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(t,e,n){const i=[];t.color=new kt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Sn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ne))}return Promise.all(i)}}class fv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class dv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Et(a,a)}return Promise.all(r)}}class pv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class mv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class gv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new kt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Sn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ne)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class xv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class _v{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new kt().setRGB(a[0],a[1],a[2],Sn),Promise.all(r)}}class vv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class yv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new kt().setRGB(a[0],a[1],a[2],Sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ne)),Promise.all(r)}}class Mv{constructor(t){this.parser=t,this.name=_e.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Sv{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class bv{constructor(t){this.parser=t,this.name=_e.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class wv{constructor(t){this.parser=t,this.name=_e.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Tv{constructor(t){this.parser=t,this.name=_e.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Ev{constructor(t){this.name=_e.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Av{constructor(t){this.name=_e.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const x=new te,g=new L,m=new De,_=new L(1,1,1),M=new Zn(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(g,m,_));for(const v in l)if(v==="_COLOR_0"){const y=l[v];M.instanceColor=new Uo(y.array,y.itemSize,y.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Ue.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const _f="glTF",ir=12,Zh={JSON:1313821514,BIN:5130562};class Rv{constructor(t){this.name=_e.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,ir),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==_f)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ir,r=new DataView(t,ir);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Zh.JSON){const c=new Uint8Array(t,ir+o,a);this.content=n.decode(c)}else if(l===Zh.BIN){const c=ir+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Cv{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_e.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=qc[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=qc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=As[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,Sn,d)})})}}class Pv{constructor(){this.name=_e.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Lv{constructor(){this.name=_e.KHR_MESH_QUANTIZATION}}class vf extends Nr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,x=p-c,g=-2*f+3*d,m=f-d,_=1-g,M=m-d+u;for(let v=0;v!==a;v++){const y=o[x+v+a],b=o[x+v+l]*h,T=o[p+v+a],E=o[p+v]*h;r[v]=_*y+M*b+g*T+m*E}return r}}const Iv=new De;class Dv extends vf{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return Iv.fromArray(r).normalize().toArray(r),r}}const kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},As={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$h={9728:gn,9729:Tn,9984:Eu,9985:bo,9986:cr,9987:xi},Jh={33071:gi,33648:Io,10497:bi},Ha={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nv={CUBICSPLINE:void 0,LINEAR:br,STEP:Sr},Va={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Uv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),s.DefaultMaterial}function Vi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Qn(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Fv(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ov(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zv(s){let t;const e=s.extensions&&s.extensions[_e.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ga(e.attributes):t=s.indices+":"+Ga(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Ga(s.targets[n]);return t}function Ga(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Yc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const kv=new te;class Hv{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new lv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new hf(this.options.manager):this.textureLoader=new d0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Vi(r,a,i),Qn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[_e.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(xr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ha[i.type],a=As[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Fe(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Ha[i.type],c=As[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let x,g;if(f&&f!==u){const m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=e.cache.get(_);M||(x=new c(a,m*f,i.count*f/h),M=new qu(x,f/h),e.cache.add(_,M)),g=new Er(M,l,d%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),g=new Fe(x,l,p);if(i.sparse!==void 0){const m=Ha.SCALAR,_=As[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,y=new _(o[1],M,i.sparse.count*m),b=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new Fe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,E=y.length;T<E;T++){const w=y[T];if(g.setX(w,b[T*l]),l>=2&&g.setY(w,b[T*l+1]),l>=3&&g.setZ(w,b[T*l+2]),l>=4&&g.setW(w,b[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=$h[d.magFilter]||Tn,h.minFilter=$h[d.minFilter]||xi,h.wrapS=Jh[d.wrapS]||bi,h.wrapT=Jh[d.wrapT]||bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==Tn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;e.isImageBitmapLoader===!0&&(p=function(x){const g=new Ke(x);g.needsUpdate=!0,d(g)}),e.load(xr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Qn(u,o),u.userData.mimeType=o.mimeType||Bv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_e.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[_e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[_e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new jo,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ku,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return qe}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[_e.KHR_MATERIALS_UNLIT]){const u=i[_e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new kt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Sn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ne)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ie);const h=r.alphaMode||Va.OPAQUE;if(h===Va.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Va.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==In&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Et(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==In&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==In){const u=r.emissiveFactor;a.emissive=new kt().setRGB(u[0],u[1],u[2],Sn)}return r.emissiveTexture!==void 0&&o!==In&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ne)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Qn(u,r),e.associations.set(u,{materials:t}),r.extensions&&Vi(i,u,r),u})}createUniqueName(t){const e=Ae.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[_e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Qh(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=zv(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[_e.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Qh(new Oe,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Uv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const x=h[f],g=o[f];let m;const _=c[f];if(g.mode===kn.TRIANGLES||g.mode===kn.TRIANGLE_STRIP||g.mode===kn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new rp(x,_):new ie(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===kn.TRIANGLE_STRIP?m.geometry=Kh(m.geometry,Nu):g.mode===kn.TRIANGLE_FAN&&(m.geometry=Kh(m.geometry,Bc));else if(g.mode===kn.LINES)m=new up(x,_);else if(g.mode===kn.LINE_STRIP)m=new cl(x,_);else if(g.mode===kn.LINE_LOOP)m=new fp(x,_);else if(g.mode===kn.POINTS)m=new Ko(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ov(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Qn(m,r),g.extensions&&Vi(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Vi(i,u[0],r),u[0];const d=new de;r.extensions&&Vi(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new yn(oe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ml(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Qn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new te;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ol(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let M=0,v=d.length;M<v;M++){const y=d[M],b=f[M],T=p[M],E=x[M],w=g[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const S=n._createAnimationTracks(y,b,T,E,w);if(S)for(let C=0;C<S.length;C++)m.push(S[C])}const _=new e0(r,void 0,m);return Qn(_,i),_})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,kv)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ju:c.length>1?h=new de:c.length===1?h=c[0]:h=new Ue,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Qn(h,r),r.extensions&&Vi(n,h,r),r.matrix!==void 0){const u=new te;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new de;n.name&&(r.name=i.createUniqueName(n.name)),Qn(r,n),n.extensions&&Vi(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof $n||d instanceof Ke)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];Pi[r.path]===Pi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Pi[r.path]){case Pi.weights:c=Ns;break;case Pi.rotation:c=Us;break;case Pi.translation:case Pi.scale:c=Fs;break;default:n.itemSize===1?c=Ns:c=Fs;break}const h=i.interpolation!==void 0?Nv[i.interpolation]:br,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+Pi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Yc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Us?Dv:vf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Vv(s,t,e){const n=t.attributes,i=new Wn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){const h=Yc(As[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const x=Yc(As[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ri;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Qh(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=qc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return Me.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Me.workingColorSpace}" not supported.`),Qn(s,t),Vv(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Fv(s,t.targets,e):s})}const Gv=new cv,Wa=new Map;function Co(s){return Wa.has(s)||Wa.set(s,Gv.loadAsync(`./models/${s}.glb`)),Wa.get(s)}function Xa(s,t=!0){return new hf().loadAsync(`./models/${s}`).then(e=>(e.flipY=!1,e.colorSpace=t?Ne:mi,e.anisotropy=4,e.needsUpdate=!0,e))}function go(s,{cast:t=!0,receive:e=!0}={}){return s.traverse(n=>{if(!n.isMesh)return;n.castShadow=t,n.receiveShadow=e;const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i)r.metalness=0,r.metalnessMap=null,r.roughness=.92,r.normalScale&&r.normalScale.set(.45,.45),r.map&&(r.map.anisotropy=4)}),s}class Po{constructor(t,{cell:e=.1,floor:n=-2,matrix:i=null,maxY:r=1/0,normals:o=!1}={}){this.maxY=r,t.updateMatrixWorld(!0);const a=[],l=new Wn,c=new L;t.traverse(h=>{if(!h.isMesh)return;const u=i?new te().multiplyMatrices(i,h.matrixWorld):h.matrixWorld,d=h.geometry.attributes.position,f=h.geometry.index,p=new Float32Array(d.count*3);for(let m=0;m<d.count;m++)c.fromBufferAttribute(d,m).applyMatrix4(u),p[m*3]=c.x,p[m*3+1]=c.y,p[m*3+2]=c.z,l.expandByPoint(c);const x=f?f.count:d.count,g=new Float32Array(x*3);for(let m=0;m<x;m++){const _=f?f.getX(m):m;g[m*3]=p[_*3],g[m*3+1]=p[_*3+1],g[m*3+2]=p[_*3+2]}a.push(g)}),this.cell=e,this.floor=n,this.x0=l.min.x-e,this.z0=l.min.z-e,this.nx=Math.ceil((l.max.x-this.x0)/e)+2,this.nz=Math.ceil((l.max.z-this.z0)/e)+2,this.data=new Float32Array(this.nx*this.nz).fill(n),this.ny=o?new Float32Array(this.nx*this.nz):null;for(const h of a)for(let u=0;u<h.length;u+=9)this.raster(h,u)}raster(t,e){const n=this.cell,i=(t[e]-this.x0)/n,r=(t[e+2]-this.z0)/n,o=(t[e+3]-this.x0)/n,a=(t[e+5]-this.z0)/n,l=(t[e+6]-this.x0)/n,c=(t[e+8]-this.z0)/n,h=(a-c)*(i-l)+(l-o)*(r-c);if(Math.abs(h)<1e-9)return;let u=1;if(this.ny){const g=t[e+3]-t[e],m=t[e+4]-t[e+1],_=t[e+5]-t[e+2],M=t[e+6]-t[e],v=t[e+7]-t[e+1],y=t[e+8]-t[e+2],b=m*y-_*v,T=_*M-g*y,E=g*v-m*M;u=Math.abs(T)/(Math.hypot(b,T,E)||1)}const d=Math.max(0,Math.ceil(Math.min(i,o,l))),f=Math.min(this.nx-1,Math.floor(Math.max(i,o,l))),p=Math.max(0,Math.ceil(Math.min(r,a,c))),x=Math.min(this.nz-1,Math.floor(Math.max(r,a,c)));for(let g=p;g<=x;g++)for(let m=d;m<=f;m++){const _=((a-c)*(m-l)+(l-o)*(g-c))/h,M=((c-r)*(m-l)+(i-l)*(g-c))/h,v=1-_-M;if(_<-1e-4||M<-1e-4||v<-1e-4)continue;const y=_*t[e+1]+M*t[e+4]+v*t[e+7],b=g*this.nx+m;y>this.data[b]&&y<=this.maxY&&(this.data[b]=y,this.ny&&(this.ny[b]=u))}}at(t,e){const n=(t-this.x0)/this.cell,i=(e-this.z0)/this.cell,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.floor;const a=o*this.nx+r,l=this.data,c=n-r,h=i-o,u=l[a],d=l[a+1],f=l[a+this.nx],p=l[a+this.nx+1];return Math.max(u,d,f,p)-Math.min(u,d,f,p)>.25?c<.5?h<.5?u:f:h<.5?d:p:(u*(1-c)+d*c)*(1-h)+(f*(1-c)+p*c)*h}normalY(t,e,n=.12){const i=(this.at(t+n,e)-this.at(t-n,e))/(2*n),r=(this.at(t,e+n)-this.at(t,e-n))/(2*n);return 1/Math.sqrt(1+i*i+r*r)}toTexture(){const t=new Yo(this.data,this.nx,this.nz,Xo,Vn);return t.magFilter=t.minFilter=gn,t.needsUpdate=!0,t}}class Wv{constructor(t){this.ground=t,this.layers=[]}addBox({x:t,z:e,yaw:n=0,x0:i,x1:r,z0:o,z1:a,y:l,walk:c=!1,tag:h="prop"}){const u=Math.cos(n),d=Math.sin(n),f=(i+r)/2,p=(o+a)/2,x={tag:h,walk:c,y:l,cx:t+f*u+p*d,cz:e-f*d+p*u,r:Math.hypot(r-i,a-o)/2,at(g,m){const _=g-t,M=m-e,v=_*u-M*d,y=_*d+M*u;return v>=i&&v<=r&&y>=o&&y<=a?l:-1/0}};return this.layers.push(x),x}addField(t,{tag:e="prop",walk:n=!1,accept:i=()=>!0,cap:r=1/0}={}){const o=t.nx*t.cell,a=t.nz*t.cell,l={tag:e,walk:n,field:t,cx:t.x0+o/2,cz:t.z0+a/2,r:Math.hypot(o,a)/2,at(c,h){const u=t.at(c,h);return u<=t.floor||!i(c,h,u)?-1/0:Math.min(u,r)}};return this.layers.push(l),l}sample(t,e,n=1/0,i={}){let r=this.ground(t,e),o=null;for(const a of this.layers){if(Math.abs(t-a.cx)>a.r||Math.abs(e-a.cz)>a.r)continue;const l=a.at(t,e);l>r&&l<=n&&(r=l,o=a)}return i.y=r,i.layer=o,i}top(t,e){return this.sample(t,e).y}}const Le=Ce.cabin.exteriorScale/1.15,zt=s=>s*Le,Cn={x:zt(-.04),y:zt(.66),z:zt(-.64)},Xv=zt(4.22)-Cn.y,xo=.008,qv={front:{wall:"front",a0:.466,a1:.91,y0:1.504,y1:1.984,d:.982},door:{wall:"front",a0:-.68,a1:-.356,y0:1.582,y1:1.924,d:.998},attic:{wall:"front",a0:-.284,a1:.146,y0:3.268,y1:3.638,d:1.043},left:{wall:"left",a0:-.906,a1:-.25,y0:1.472,y1:2.07,d:-1.593},right:{wall:"right",a0:-.902,a1:-.246,y0:1.468,y1:2.058,d:1.515}},Yv=Object.fromEntries(Object.entries(qv).map(([s,t])=>{const e=zt(t.a0-xo),n=zt(t.a1+xo),i=zt(t.y0-xo),r=zt(t.y1+xo),o=zt(t.d),a=t.wall!=="front",l=a?o:(e+n)/2,c=a?(e+n)/2:o,h=(i+r)/2;return[s,{name:s,wall:t.wall,w:n-e,h:r-i,x:l,y:h,z:c,ix:l-Cn.x,iy:h-Cn.y,iz:c-Cn.z}]})),yf=zt(-.495),sr={x0:zt(-.815),x1:zt(-.175),y0:zt(.72),y1:zt(2.17),z:zt(1.03)},_o={deck:{x0:zt(-1.55),x1:zt(1.22),z0:zt(1.1),z1:zt(2.12),y:zt(.66)},steps:[{x0:zt(-.26),x1:zt(.58),z0:zt(2.08),z1:zt(2.3),y:zt(.495)},{x0:zt(-.26),x1:zt(.58),z0:zt(2.3),z1:zt(2.48),y:zt(.33)},{x0:zt(-.26),x1:zt(.58),z0:zt(2.48),z1:zt(2.68),y:zt(.165)}],walls:[[zt(-1.86),zt(1.8),zt(-2.46),zt(1.14)],[zt(-1.42),zt(-1.26),zt(1.1),zt(2.12)],[zt(.98),zt(1.16),zt(1.1),zt(2.02)],[zt(-1.56),zt(-.38),zt(2),zt(2.16)],[zt(.74),zt(1.22),zt(1.86),zt(2.04)],[zt(-1.38),zt(-1.23),zt(1.9),zt(2.04)],[zt(.97),zt(1.2),zt(1.87),zt(2.03)],[zt(-.4),zt(-.27),zt(2.14),zt(2.7)],[zt(.59),zt(.73),zt(2.1),zt(2.7)]]};function jv(s,t,e,n){const i=s.holder.position,r=5.8,o=.74,a=1.62;s.inner.traverse(F=>{if(!F.isMesh||!F.geometry.index)return;const D=F.geometry.attributes.position,W=F.geometry.index.array,it=[];for(let X=0;X<W.length;X+=3){let K=0,rt=0,_t=0;for(let At=0;At<3;At++)K+=D.getX(W[X+At]),rt+=D.getY(W[X+At]),_t+=D.getZ(W[X+At]);K/=3,rt/=3,_t/=3,!(rt>5.8&&rt<6.36&&Math.hypot(K,_t)>.78)&&it.push(W[X],W[X+1],W[X+2])}F.geometry.setIndex(it)});const l=new de;l.name="lighthouseGallery",l.position.set(i.x,i.y+r,i.z);const c=s.yaw+Math.atan2(.7,.72);l.rotation.y=c,t.add(l);const h=document.createElement("canvas");h.width=h.height=256;const u=h.getContext("2d");for(let F=0;F<8;F++){const D=.85+F*37%10/40;u.fillStyle=`rgb(${150*D},${104*D},${66*D})`,u.fillRect(0,F*32,256,32),u.fillStyle="rgba(50,28,12,.6)",u.fillRect(0,F*32,256,2);for(let W=0;W<12;W++)u.fillStyle="rgba(60,30,10,.12)",u.fillRect(Math.random()*256,F*32+Math.random()*30,60,1.5)}const d=new ks(h);d.colorSpace=Ne,d.wrapS=d.wrapT=bi,d.repeat.set(3,3);const f=new qe({map:d,roughness:.9}),p=new qe({color:5914154,roughness:.85}),x=new qe({color:12168858,roughness:1}),g=new qe({color:11028538,roughness:.8}),m=(F,D,W=0,it=0,X=0,K=l)=>{const rt=new ie(F,D);return rt.position.set(W,it,X),rt.castShadow=rt.receiveShadow=!0,K.add(rt),rt},_=new Dr;_.absarc(0,0,a+.06,0,Math.PI*2);const M=new Bo;M.absarc(0,0,.6,0,Math.PI*2,!0),_.holes.push(M);const v=new $o(_,{depth:.1,bevelEnabled:!1,curveSegments:48});v.rotateX(Math.PI/2),m(v,f);const y=new on(a+.02,1.05,.32,48,1,!0);m(y,x,0,-.26,0).material.side=Ie,m(new gr(a+.06,.05,8,64).rotateX(Math.PI/2),x,0,-.05,0);for(let F=0;F<12;F++){const D=F/12*Math.PI*2,W=m(new Dn(.1,.1,.85),p,Math.sin(D)*1.3,-.32,Math.cos(D)*1.3);W.rotation.order="YXZ",W.rotation.y=D,W.rotation.x=-.55}const b=.55;m(new gr(a,.04,8,72).rotateX(Math.PI/2),p,0,b,0),m(new gr(a,.022,6,72).rotateX(Math.PI/2),p,0,.16,0);const T=36,E=new Zn(new on(.018,.018,b,6),p,T),w=new te;for(let F=0;F<T;F++){const D=F/T*Math.PI*2;w.makeTranslation(Math.sin(D)*a,b/2,Math.cos(D)*a),E.setMatrixAt(F,w)}E.castShadow=!0,l.add(E);for(let F=0;F<12;F++){const D=F/12*Math.PI*2;m(new on(.04,.045,b+.06,8),p,Math.sin(D)*a,(b+.06)/2,Math.cos(D)*a),m(new Nn(.055,10,8),g,Math.sin(D)*a,b+.08,Math.cos(D)*a)}const S=new de;S.position.set(0,0,.7),l.add(S),m(new Dn(.5,.95,.06),p,0,.475,0,S),m(new Dn(.4,.86,.04),g,0,.45,.03,S),m(new Nn(.03,8,6),new qe({color:14200928,roughness:.4}),.13,.45,.07,S),l.updateMatrixWorld(!0);const C=i.y+r,A=new L(Math.sin(c),0,Math.cos(c)),N=(F,D=0)=>new L(i.x+Math.sin(c+D)*F,C,i.z+Math.cos(c+D)*F),k=o+Ce.child.radius+.04,B=a-Ce.child.radius-.06;let O=null;for(let F=1.9;F<4.2&&!O;F+=.1)for(const D of[0,.15,-.15,.3,-.3,.45,-.45,.6,-.6]){const W=i.x+Math.sin(c+D)*F,it=i.z+Math.cos(c+D)*F;if(n(W,it)){O=new L(W,e(W,it),it);break}}return O||(O=new L(.2,e(.2,-6.6),-6.6)),{group:l,y:C,doorYaw:c,dir:A,entry:O,at:N,top:N(1.3,.35),exit:N(1.05,0),getTerrainHeight:()=>C,canWalk(F,D,W,it){const X=Math.hypot(W-i.x,it-i.z);return X>=k&&X<=B},occludes(F){const D=Math.hypot(F.x-i.x,F.z-i.z),W=F.y-C;return W>-.4&&W<2.5&&D<.95||W<.15&&D<a+.2}}}function ei(s,t){if(t>5.4||t<-7.2)return!1;if(t<-6)return s>-.8&&s<1.2;const e=t>3.6?-.45:-.4,n=t>3.8?.5:t>-.8?.7:.48;return Math.abs(s-e)<n}function Kv(s,t,e,{cell:n=.1,R:i=13,zMax:r=17,free:o=()=>!1,stairs:a=()=>!1,surface:l=null,solid:c=t,reach:h=.85,dry:u=(d,f,p)=>p>=.03}={}){const d=-i,f=-i,p=Math.round(2*i/n),x=Math.round((r-f)/n),g=new Float32Array(p*x);for(let A=0;A<x;A++)for(let N=0;N<p;N++)g[A*p+N]=s(d+N*n,f+A*n);const m=new Uint8Array(p*x),_=3;for(let A=_;A<x-_;A++)for(let N=_;N<p-_;N++){const k=A*p+N,B=g[k],O=d+N*n,F=f+A*n;if(!u(O,F,B)||t(O,F))continue;if(ei(O,F)||a(O,F)){m[k]=2;continue}if(o(O,F)){m[k]=1;continue}const D=(g[k+_]-g[k-_])/(2*_*n),W=(g[k+_*p]-g[k-_*p])/(2*_*n),it=Math.hypot(D,W);let X=0;for(const K of[1,-1,p,-p,2,-2,2*p,-2*p])X=Math.max(X,Math.abs(g[k+K]-B));it<.62&&X<.2&&(m[k]=1)}const M=new Uint8Array(p*x),y=((A,N)=>Math.round((N-f)/n)*p+Math.round((A-d)/n))(e[0],e[1]),b=[y];for(M[y]=1;b.length;){const A=b.pop();for(const N of[1,-1,p,-p]){const k=A+N;if(M[k]||!m[k])continue;const B=m[k]===2||m[A]===2?.55:.2;Math.abs(g[k]-g[A])>B||(M[k]=1,b.push(k))}}const T=new Uint8Array(p*x),E=new Float32Array(p*x),w=new Uint8Array(p*x);for(let A=2;A<x-2;A++)for(let N=2;N<p-2;N++){const k=A*p+N,B=d+N*n,O=f+A*n;E[k]=l?l(B,O):g[k]}for(let A=3;A<x-3;A++)for(let N=3;N<p-3;N++){const k=A*p+N,B=E[k],O=d+N*n,F=f+A*n;if(!u(O,F,B)||c(O,F))continue;const D=Math.min(Math.abs(E[k+1]-B),Math.abs(E[k-1]-B))/n,W=Math.min(Math.abs(E[k+p]-B),Math.abs(E[k-p]-B))/n;1/Math.sqrt(1+D*D+W*W)>.6&&(w[k]=1)}const S=[];for(let A=0;A<p*x;A++)M[A]&&(T[A]=1,S.push(A));const C=[];for(let A=-5;A<=5;A++)for(let N=-5;N<=5;N++){const k=Math.hypot(N,A);k>0&&k<=5.01&&(k<=1.5||N%2===0&&A%2===0||N===0||A===0)&&C.push([N,A,k])}for(;S.length;){const A=S.pop(),N=A%p,k=(A-N)/p;for(const[B,O,F]of C){const D=N+B,W=k+O;if(D<3||W<3||D>=p-3||W>=x-3)continue;const it=W*p+D;if(T[it]||!w[it])continue;const X=E[it]-E[A];if(!(X>h||X<-1.2)){if(F>1.5){let K=!1;for(let rt=1;rt<F;rt++){const _t=Math.round(k+O*rt/F)*p+Math.round(N+B*rt/F);if(E[_t]>Math.max(E[A],E[it])+.1||c(d+_t%p*n,f+Math.floor(_t/p)*n)){K=!0;break}}if(K)continue}T[it]=1,S.push(it)}}}return{H:g,S:E,seen:M,ok:m,climb:T,nx:p,nz:x,x0:d,z0:f,cell:n,canStand(A,N){const k=Math.round((A-d)/n),B=Math.round((N-f)/n);return k<0||B<0||k>=p||B>=x?!1:T[B*p+k]===1},nearStand(A,N){const k=Math.round((A-d)/n),B=Math.round((N-f)/n);for(let O=-2;O<=2;O++)for(let F=-2;F<=2;F++){const D=k+F,W=B+O;if(D>=0&&W>=0&&D<p&&W<x&&T[W*p+D])return!0}return!1},at(A,N){const k=Math.round((A-d)/n),B=Math.round((N-f)/n);if(k<0||B<0||k>=p||B>=x)return 0;const O=B*p+k;return M[O]?m[O]:0}}}const pi={uShoreT:{value:0},uShoreSun:{value:new L(-.6,.3,.7).normalize()},uShoreSunC:{value:new kt(16767150)},uShoreSky:{value:new kt(15260882)},uShoreDusk:{value:0},uShoreMap:{value:null},uShoreR:{value:28}},Mf=`
uniform float uShoreT, uShoreR, uShoreDusk;
uniform vec3 uShoreSun, uShoreSunC, uShoreSky;
uniform sampler2D uShoreMap;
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
float swashAt(vec2 p){
  float c = fract(uShoreT * .16 + sNoise(p * .08) * 1.6);
  return c < .35 ? smoothstep(0., .35, c) : 1. - smoothstep(.35, 1., c);
}
// 泡沫蕾丝
float lace(vec2 p, float t){
  vec2 q = p * 3.2 + vec2(sNoise(p * 1.3 + t * .2), sNoise(p * 1.3 - t * .2 + 4.)) * 1.4;
  float a = abs(sNoise(q + t * .15) - .5);
  float b = abs(sNoise(q * 2.3 - t * .2) - .5);
  return 1. - smoothstep(.0, .09, min(a, b * 1.3));
}
// 焦散
float caustic(vec2 p, float t){
  float c = 0.;
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    vec2 w = p * (1.7 + fi * .9) + vec2(t * (.35 - fi * .6), t * (.2 + fi * .15));
    w += vec2(sNoise(w * .7 + t * .3), sNoise(w * .7 - t * .25 + 7.)) * 1.2;
    float v = abs(sNoise(w) - sNoise(w * 1.13 + 3.1));
    c += 1. - smoothstep(0., .07, v);
  }
  return c * .5;
}
`;function tu(s,t,e,n){const i=new Float32Array(t*t).fill(1e6);for(let r=0;r<t*t;r++)s[r]===n&&(i[r]=0);for(let r=0;r<2;r++){const o=r?-1:1;for(let a=0;a<t;a++)for(let l=0;l<t;l++){const c=r?t-1-l:l,h=r?t-1-a:a,u=h*t+c,d=(f,p,x)=>{f>=0&&p>=0&&f<t&&p<t&&(i[u]=Math.min(i[u],i[p*t+f]+x))};d(c-o,h,e),d(c,h-o,e),d(c-o,h-o,e*1.414),d(c+o,h-o,e*1.414)}}return i}function Zv(s,t,e,n){let i=s;for(let r=0;r<n;r++){const o=new Float32Array(t*t),a=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=i[l*t+Math.min(t-1,Math.max(0,c+u))];o[l*t+c]=h/(2*e+1)}for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=o[Math.min(t-1,Math.max(0,l+u))*t+c];a[l*t+c]=h/(2*e+1)}i=a}return i}function $v(s){const e=pi.uShoreR.value,n=2*e/512,i=new Uint8Array(512*512);for(let f=0;f<512;f++)for(let p=0;p<512;p++){const x=-e+(p+.5)*n,g=-e+(f+.5)*n;i[f*512+p]=s.at(x,g)>0?1:0}const r=tu(i,512,n,1),o=tu(i,512,n,0),a=new Float32Array(512*512);for(let f=0;f<512*512;f++)a[f]=i[f]?-o[f]:r[f];const l=Zv(a,512,3,3),c=f=>f<=0?0:.02+3.9*(1-Math.exp(-f*.075)),h=new Uint8Array(512*512*4);for(let f=0;f<512*512;f++){const p=l[f];h[f*4]=oe.clamp(Math.round((p+6)/20*255),0,255),h[f*4+1]=Math.round(c(p)/4*255),h[f*4+3]=255}const u=new Yo(h,512,512,Ln);return u.magFilter=u.minFilter=Tn,u.wrapS=u.wrapT=gi,u.needsUpdate=!0,pi.uShoreMap.value=u,{at:(f,p)=>{const x=oe.clamp(Math.floor((f+e)/n),0,511),g=oe.clamp(Math.floor((p+e)/n),0,511);return l[g*512+x]},depthOf:c}}function eu(s,t=!1){s.roughnessMap=null,s.roughness=.95,s.onBeforeCompile=e=>{Object.assign(e.uniforms,pi),e.vertexShader=`varying vec3 vSandW; varying vec3 vSandN;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`varying vec3 vSandW; varying vec3 vSandN;
`+Mf+e.fragmentShader.replace("#include <map_fragment>",`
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
        vec3 cleanSand = vec3(.66, .45, .24);
        vec3 sandC = mix(base, cleanSand * (.85 + .35 * dot(base, vec3(.33))), .6);
        // 岸边用干净的沙色盖掉原贴图里的三角色块
        float cleanK = ${t?"0.":"(1. - smoothstep(.12, .3, vSandW.y)) * (1. - smoothstep(1.6, 3.2, -sd))"};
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
        float grassM = ${t?"0.":"smoothstep(-.06, .0, base.g - base.r) * smoothstep(.0, .04, base.g - base.b) * smoothstep(.35, .6, vSandW.y) * smoothstep(.5, .8, normalize(vSandN).y)"};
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
        float wash = ${t?"0.":"(1. - smoothstep(reach - .12, reach + .04, inland)) * (1. - smoothstep(.08, .15, vSandW.y + (macro - .5) * .03)) * step(-.5, vSandW.y)"};
        float wetM = ${t?".35":"wet * max(sandM, .35 * lowH)"};
        diffuseColor.rgb *= mix(vec3(1.), vec3(.58, .5, .42), wetM * .9);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.8, .95, .95), wash * .6);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, .4, wetM * .9);
        roughnessFactor = mix(roughnessFactor, .12, wash);
      `).replace("#include <normal_fragment_maps>",`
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
      `)},s.customProgramCacheKey=()=>"sand"+t,s.needsUpdate=!0}function Jv(s,t,e){const n=$v(e),i=(u,d)=>-n.depthOf(Math.max(0,n.at(u,d)))-.02;t.updateMatrixWorld(!0),t.traverse(u=>{if(!u.isMesh)return;for(const S of Array.isArray(u.material)?u.material:[u.material])eu(S);const d=u.geometry.attributes.position,f=new L,p=u.matrixWorld.clone().invert();for(let S=0;S<d.count;S++){if(f.fromBufferAttribute(d,S).applyMatrix4(u.matrixWorld),f.y>=.12)continue;const C=n.at(f.x,f.z),A=i(f.x,f.z)-.06*oe.smoothstep(C,0,.6);if(f.y<0)f.y=Math.min(f.y,A);else if(C>-.8){const N=.004-C*.14,k=oe.smoothstep(C,-.8,-.1)*(1-oe.smoothstep(f.y,.06,.12));f.y=oe.lerp(f.y,Math.min(f.y,Math.max(A,N)),k)}f.applyMatrix4(p),d.setXYZ(S,f.x,f.y,f.z)}d.needsUpdate=!0;const x=u.geometry,g=x.attributes.normal,m=x.index,_=S=>Math.round(d.getX(S)*2e3)+","+Math.round(d.getY(S)*2e3)+","+Math.round(d.getZ(S)*2e3),M=new Array(d.count),v=new Map,y=new Uint8Array(d.count);for(let S=0;S<d.count;S++)M[S]=_(S),f.fromBufferAttribute(d,S).applyMatrix4(u.matrixWorld),y[S]=f.y<.5&&g.getY(S)>.3?1:0;const b=new L,T=new L,E=new L,w=m?m.count:d.count;for(let S=0;S<w;S+=3){const C=m?m.getX(S):S,A=m?m.getX(S+1):S+1,N=m?m.getX(S+2):S+2;if(!(!y[C]&&!y[A]&&!y[N])&&(b.fromBufferAttribute(d,C),T.fromBufferAttribute(d,A),E.fromBufferAttribute(d,N),E.sub(T),b.sub(T),E.cross(b),!(E.y<=0)))for(const k of[C,A,N]){let B=v.get(M[k]);B||v.set(M[k],B=new L),B.add(E)}}for(let S=0;S<d.count;S++){if(!y[S])continue;const C=v.get(M[S]);if(!C||C.lengthSq()===0||(b.copy(C).normalize(),b.y<.6))continue;f.fromBufferAttribute(d,S).applyMatrix4(u.matrixWorld);const A=1-oe.smoothstep(f.y,.3,.5);T.fromBufferAttribute(g,S).lerp(b,A).normalize(),g.setXYZ(S,T.x,T.y,T.z)}g.needsUpdate=!0,u.geometry.computeBoundingSphere()});const r=56,o=220,a=new mn(r,r,o,o).rotateX(-Math.PI/2),l=a.attributes.position;for(let u=0;u<l.count;u++){const d=l.getX(u),f=l.getZ(u),p=n.at(d,f);let x=i(d,f);const g=e.at(d,f);p<=0&&(x=Math.min(-.04,g-.12)),x+=Math.sin(d*1.3+f*.7)*.015*Math.min(1,Math.max(0,p)),l.setY(u,x)}a.computeVertexNormals();const c=new qe({color:14729360,roughness:1});eu(c,!0);const h=new ie(a,c);return h.name="seabed",h.receiveShadow=!0,s.add(h),{shore:n,bed:h}}function Qv(s,t){s.updateMatrixWorld(!0);const e=[],n=new L;s.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let l=0;l<a.count;l++)n.fromBufferAttribute(a,l).applyMatrix4(o.matrixWorld),n.y>t+.1&&e.push(n.x,n.y,n.z)});const i=[];for(let o=0;o<e.length;o+=3){const a=e[o],l=e[o+1],c=e[o+2];if(l<t+.2)continue;let h=i.find(u=>Math.hypot(u.sx/u.n-a,u.sz/u.n-c)<.45);h||i.push(h={sx:0,sz:0,n:0}),h.sx+=a,h.sz+=c,h.n++}const r=[];for(const o of i){if(o.n<20)continue;let a=o.sx/o.n,l=o.sz/o.n;const c=[];for(let _=0;_<e.length;_+=3)Math.hypot(e[_]-a,e[_+2]-l)<.5&&c.push([e[_],e[_+1],e[_+2]]);const h=c.filter(_=>_[1]>t+.2);let u=1/0,d=-1/0,f=1/0,p=-1/0,x=-1/0;for(const[_,M,v]of h)u=Math.min(u,_),d=Math.max(d,_),f=Math.min(f,v),p=Math.max(p,v),x=Math.max(x,M);a=(u+d)/2,l=(f+p)/2;const g=c.filter(_=>_[1]>t+.12).map(_=>Math.hypot(_[0]-a,_[2]-l)).sort((_,M)=>_-M),m=g[Math.floor(g.length*.98)];r.push({x:a,z:l,radius:m,topY:x})}return r.sort((o,a)=>o.z-a.z||o.x-a.x)}function ty(s,t){const{nx:e,nz:n,data:i}=s,r=new Float32Array(i.length);for(let o=0;o<n;o++)for(let a=0;a<e;a++){const l=[];for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){const u=a+h,d=o+c;if(u<0||d<0||u>=e||d>=n)continue;const f=i[d*e+u];f>t-.12&&f<t+.08&&l.push(f)}if(!l.length){r[o*e+a]=t;continue}l.sort((c,h)=>c-h),r[o*e+a]=l[Math.floor(l.length*.7)]}return(o,a)=>{const l=oe.clamp((o-s.x0)/s.cell,0,e-1.001),c=oe.clamp((a-s.z0)/s.cell,0,n-1.001),h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,p=u*e+h;return(r[p]*(1-d)+r[p+1]*d)*(1-f)+(r[p+e]*(1-d)+r[p+e+1]*d)*f}}function ey(s,t,e,n){s.updateMatrixWorld(!0);const i=new L,r=new Map,o=.25;s.traverse(l=>{if(!l.isMesh)return;const c=l.geometry.attributes.position;for(let h=0;h<c.count;h++){if(i.fromBufferAttribute(c,h).applyMatrix4(l.matrixWorld),i.y>e+.1||i.y<-.1)continue;const u=Math.floor(i.z/o),d=r.get(u)||{x0:1/0,x1:-1/0};d.x0=Math.min(d.x0,i.x),d.x1=Math.max(d.x1,i.x),r.set(u,d)}});const a=[];for(const[l,c]of r){const h=(l+.5)*o;if(!(h<t.z0-.2||h>t.z1))for(const u of[-1,1]){const d=u<0?c.x0:c.x1,f=u<0?t.x0:t.x1;if((d-f)*u<.02||n(d+u*.2,h)<.05)continue;const p=f+u*.16;if((d-p)*u<.01)continue;const x=Math.min(d,p),g=Math.max(d,p);a.push({type:"box",x:(x+g)/2,z:h,yaw:0,hx:(g-x)/2,hz:o/2,ox:0,oz:0,tag:"pierSide",standable:!0,pad:.04})}}return a}const ny=["island_base","coconut_palm","wooden_cabin_open","wooden_pier","lighthouse","bench","campfire","campfire_log","lounge_chair"];function vl(s="rgba(255,255,255,1)"){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,s),n.addColorStop(.4,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new ks(t);return i.colorSpace=Ne,i}const Ur=vl;function iy(){const s=new de,t=vl(),e=[],n=new hn({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,side:Ie,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vF=abs(dot(normalize(normalMatrix*normal), normalize(-mv.xyz))); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; varying vec2 vUv; varying float vF;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec2 u=vUv; float y=u.y; float x=(u.x-.5)*2.;
        float w=n(vec2(u.x*3., y*3.-uTime*3.2));
        x += (w-.5)*.5*y;
        float shape = pow(1.-y,.7)*(.95+.3*w);
        float a = smoothstep(shape, shape*.35, abs(x)) * smoothstep(0.,.12,y) * (1.-smoothstep(.5,1.,y));
        a *= .75 + .35*n(vec2(u.x*7., y*5.-uTime*4.5));
        vec3 c = mix(vec3(1.,.22,.03), vec3(1.,.7,.18), smoothstep(.4,1.,a)*(1.-y*.8));
        a *= smoothstep(.15, .55, vF);
        gl_FragColor=vec4(c*1.1, min(.9, a*.95));
        #include <colorspace_fragment>
      }`});for(let d=0;d<4;d++){const f=new ie(new mn(.7,.85),n);f.position.y=.46,f.rotation.y=d*Math.PI/4,s.add(f),e.push(f)}const i=new Mi(new Ni({map:t,color:16751168,transparent:!0,opacity:.35,blending:wn,depthWrite:!1}));i.position.y=.62,i.scale.set(1,.8,1),s.add(i);const r=40,o=new Float32Array(r*3),a=Array.from({length:r},()=>Math.random()*10),l=new Oe;l.setAttribute("position",new Fe(o,3));const c=new Float32Array(r*3);l.setAttribute("color",new Fe(c,3));const h=new Ko(l,new jo({map:t,vertexColors:!0,size:.05,opacity:.95,transparent:!0,depthWrite:!1,toneMapped:!1}));h.frustumCulled=!1,s.add(h);const u=new Es(16747066,3,8,1.4);return u.position.y=.7,s.add(u),{group:s,light:u,dusk:0,update(d){n.uniforms.uTime.value=d;const f=1+Math.sin(d*11)*.1+Math.sin(d*7.3)*.08+Math.sin(d*17.1)*.05;e.forEach((p,x)=>{p.scale.y=1+Math.sin(d*(6+x)+x*2)*.12,p.position.y=.12+.425*p.scale.y}),u.intensity=(1.6+this.dusk*6.4)*f,i.material.opacity=(.1+this.dusk*.35)*f,i.scale.setScalar(1.1+this.dusk*.8),i.position.y=.25+i.scale.y*.42,h.material.size=.05+this.dusk*.025;for(let p=0;p<r;p++){const x=a[p],g=(d*.45+x)%1;o[p*3]=Math.sin(x*3.1+d)*.25*(.4+g),o[p*3+1]=.35+g*1.3,o[p*3+2]=Math.cos(x*1.7+d*.8)*.25*(.4+g),(p<16+this.dusk*24?1:0)*Math.min(1,g*8)*(1-g)*(.75+.25*Math.sin(d*13+x))<.12&&(o[p*3+1]=-50),c[p*3]=1,c[p*3+1]=.55+.2*this.dusk-.3*g,c[p*3+2]=.06+.08*this.dusk}l.attributes.position.needsUpdate=!0,l.attributes.color.needsUpdate=!0}}}function sy(s,t){s.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.onBeforeCompile=n=>{n.uniforms.uWind=t,n.vertexShader=`uniform float uWind;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.12;
        transformed.x += sin(uWind*1.1 + ph) * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(4.2, 6.5, position.y);
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7) * .025 * leaf;
      `)})})}async function ry(s){const t=Object.fromEntries(await Promise.all(ny.map(async z=>[z,await Co(z)]))),e=new de;e.name="island",s.add(e);const n=go(t.island_base.scene);e.add(n);const i=new Po(n,{cell:.08}),r=Jv(e,n,i),o=[],a={};function l(z,{x:H,z:$,yaw:pt=0,scale:xt=1,sink:Gt=.01,foot:ne=.8}){const ae=go(t[z].scene),Kt=new de;Kt.name=z,typeof xt=="number"?ae.scale.setScalar(xt):ae.scale.set(...xt),Kt.add(ae),Kt.updateMatrixWorld(!0);const ze=new Wn().setFromObject(ae);ae.position.y-=ze.min.y;const Se=ze.getSize(new L);Kt.rotation.y=pt;const ye=Math.cos(pt),Be=Math.sin(pt);let Ge=1/0;for(let Qe=-2;Qe<=2;Qe++)for(let tn=-2;tn<=2;tn++){const an=Qe/2*Se.x/2*ne,en=tn/2*Se.z/2*ne,Xn=i.at(H+an*ye+en*Be,$-an*Be+en*ye);Xn>-1&&(Ge=Math.min(Ge,Xn))}Kt.position.set(H,Ge-Gt,$),e.add(Kt),Kt.updateMatrixWorld(!0);const Je={holder:Kt,inner:ae,size:Se,x:H,z:$,yaw:pt};return a[z]=Je,Je}const c=(z,H,$,pt=0,xt=0,Gt={})=>o.push({type:"box",x:z.x,z:z.z,yaw:z.yaw,hx:H,hz:$,ox:pt,oz:xt,...Gt}),h=go(t.wooden_pier.scene),u=new de;u.add(h);const d=1.35,f=12.4,p=i.at(0,f-3.8)+.1;u.position.set(0,p-d,f),e.add(u),u.updateMatrixWorld(!0);const x=new Po(u,{cell:.05}),g={x0:-.95,x1:.95,z0:f-3.75,z1:f+3.45},m=Qv(u,p),_=.24;for(const z of m)o.push({type:"circle",x:z.x,z:z.z,r:z.radius+_,topY:z.topY,tag:"pierPost"});const M=ty(x,p);o.push(...ey(u,g,p,(z,H)=>i.at(z,H)));const v=l("lighthouse",{x:-2,z:-8,yaw:.25,sink:.25,foot:.6});o.push({type:"circle",x:-2,z:-8,r:1.12});const y=l("wooden_cabin_open",{x:6,z:.9,yaw:-.5,scale:Ce.cabin.exteriorScale,sink:.08,foot:.75});a.wooden_cabin=y,y.holder.name="wooden_cabin";const b=(z,H,$)=>new L(z,H,$).applyMatrix4(y.holder.matrixWorld);y.holder.updateMatrixWorld(!0);const T=b(.16*Le,0,2.8*Le);y.holder.position.y=i.at(T.x,T.z)-.1,y.holder.updateMatrixWorld(!0);const E=document.createElement("canvas");E.width=512,E.height=256;const w=E.getContext("2d");w.fillStyle="#5c574e",w.fillRect(0,0,512,256);for(let z=0;z<4;z++)for(let H=-(z%2)*40;H<512;H+=80){const $=120+(H*7+z*31)%30;w.fillStyle=`rgb(${$},${$-6},${$-16})`,w.beginPath(),w.roundRect(H+4,z*64+4,72,56,18),w.fill()}const S=new ks(E);S.colorSpace=Ne,S.wrapS=S.wrapT=bi,S.repeat.set(3,1);const C=new ie(new Dn(3.5*Le,1.4,3.62*Le),new qe({map:S,roughness:1}));C.position.set(-.03*Le,-.6,-.66*Le),C.receiveShadow=!0,y.holder.add(C);const A=new ie(new Dn(2.6*Le,1.2,.95*Le),C.material);A.position.set(-.18*Le,-.5,1.58*Le),A.receiveShadow=!0,y.holder.add(A),y.inner.traverse(z=>{z.isMesh&&(z.material.side=Ie)});for(const[z,H,$,pt]of _o.walls)c(y,(H-z)/2,(pt-$)/2,(z+H)/2,($+pt)/2);const N=y.holder.position.y,k=b(yf,_o.deck.y,1.5*Le),B=l("campfire",{x:-4.4,z:7.2,scale:.74,sink:.02,foot:.7});o.push({type:"circle",x:B.x,z:B.z,r:.7,tag:"campfire"}),B.inner.traverse(z=>{if(!z.isMesh||!z.geometry.index)return;const H=z.geometry.attributes.position,$=z.geometry.index.array,pt=[];for(let xt=0;xt<$.length;xt+=3){let Gt=0,ne=0,ae=0;for(let Kt=0;Kt<3;Kt++)Gt+=H.getX($[xt+Kt]),ne+=H.getY($[xt+Kt]),ae+=H.getZ($[xt+Kt]);ne/3<.03&&Math.hypot(Gt/3,ae/3)>.62||pt.push($[xt],$[xt+1],$[xt+2])}z.geometry.setIndex(pt)});{const z=new L;let H=0;B.inner.traverse($=>{if(!$.isMesh||!$.geometry.index)return;const pt=$.geometry.attributes.position,xt=$.geometry.index.array;for(let Gt=0;Gt<xt.length;Gt+=3)z.fromBufferAttribute(pt,xt[Gt]).applyMatrix4($.matrixWorld),H=Math.max(H,Math.hypot(z.x-B.x,z.z-B.z))}),o.find($=>$.tag==="campfire").r=Math.max(.7,H)+.06}const O=iy();O.group.position.copy(B.holder.position),e.add(O.group);const F=-5.9,D=6.2,W=Math.atan2(B.x-F,B.z-D),it=l("campfire_log",{x:F,z:D,yaw:W,scale:[.76,.66,.66],sink:.01});c(it,it.size.x/2+.03,it.size.z/2+.03,0,0,{standable:!0});const X=l("bench",{x:2.6,z:7.4,yaw:-.15,scale:[Ce.bench.width/2,Ce.bench.height/1.206,Ce.bench.depth/.948],sink:.005});c(X,X.size.x/2+.04,X.size.z/2+.04,0,0,{standable:!0}),c(X,X.size.x/2,.03,0,-.13,{low:!0});const K=Ce.lounger,rt=l("lounge_chair",{x:5.6,z:7,yaw:-.3,scale:[K.width/1.052,K.height/1.276,K.length/1.65],sink:.005});c(rt,rt.size.x/2+.05,rt.size.z/2+.05);const _t={value:0},At=[[9.6,5.6,.95,.5],[9.3,-3,.9,2.1],[-8.2,4.8,1.02,-.8],[-7.4,-.4,.9,1.5],[3.6,-5.4,.95,-2.2],[-6.4,-5.6,.86,.9]];go(t.coconut_palm.scene);const Z=[];for(const[z,H,$,pt]of At){const xt=new de,Gt=t.coconut_palm.scene.clone(!0);Gt.scale.setScalar($),Gt.position.set(-.45*$,0,-.39*$),xt.add(Gt),xt.rotation.y=pt;let ne=1/0;for(const[Kt,ze]of[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]])ne=Math.min(ne,i.at(z+Kt,H+ze));xt.position.set(z,ne-.08,H),sy(Gt,_t),e.add(xt),Z.push(xt),xt.updateMatrixWorld(!0);const ae=new L;for(const[Kt,ze]of[[0,.45],[.45,.95]]){let Se=1/0,ye=-1/0,Be=1/0,Ge=-1/0;Gt.traverse(Je=>{if(!Je.isMesh)return;const Qe=Je.geometry.attributes.position;for(let tn=0;tn<Qe.count;tn++){ae.fromBufferAttribute(Qe,tn).applyMatrix4(Je.matrixWorld);const an=(ae.y-xt.position.y)/$;an<Kt||an>=ze||Math.hypot(ae.x-z,ae.z-H)>.9*$||(Se=Math.min(Se,ae.x),ye=Math.max(ye,ae.x),Be=Math.min(Be,ae.z),Ge=Math.max(Ge,ae.z))}}),Se!==1/0&&o.push({type:"circle",x:(Se+ye)/2,z:(Be+Ge)/2,r:Math.max(ye-Se,Ge-Be)/2+.04,tag:"palm"})}}const st=new Mi(new Ni({map:vl(),color:16769184,transparent:!0,opacity:.5,blending:wn,depthWrite:!1}));st.position.set(v.x,v.holder.position.y+6.7,v.z),st.scale.set(2.4,2.4,1),e.add(st);function wt(z,H){return z>g.x0&&z<g.x1&&H>g.z0&&H<g.z1}const Bt=[];for(let z=-7.5;z<=.5;z+=.1){let H=0,$=0;for(let pt=-.3;pt<=.31;pt+=.1)for(const xt of[-.6,-.4,-.2])H+=i.at(xt,z+pt),$++;Bt.push(H/$)}function Ot(z){const H=oe.clamp((z+7.5)/.1,0,Bt.length-1.001),$=Math.floor(H);return Bt[$]+(Bt[$+1]-Bt[$])*(H-$)}function ce(z,H){const $=i.at(z,H);if(H<-.4&&H>-6.8&&ei(z,H)){const pt=oe.smoothstep(-H,.4,.9)*(1-oe.smoothstep(-H,6.2,6.8));return $+(Ot(H)-$)*pt}return wt(z,H)?Math.max($,M(z,H)):$}const ue=new Wv(ce),U=(z,H,$)=>ue.addBox({x:y.x,z:y.z,yaw:y.yaw,x0:z.x0,x1:z.x1,z0:z.z0,z1:z.z1,y:N+z.y,tag:H,walk:$});U(_o.deck,"porch",!0);for(const z of _o.steps)U(z,"steps",!0);const ut=(z,H,$={})=>{z.userData.standable=H;const pt=new Po(z,{cell:.04,floor:-5,maxY:$.maxY??1/0});return ue.addField(pt,{tag:H,accept:$.accept,cap:$.cap})};ut(it.holder,"log"),X.holder.userData.standable="bench",ue.addBox({x:X.x,z:X.z,yaw:X.yaw,x0:-.62,x1:.62,z0:-.08,z1:.14,y:X.holder.position.y+.35,tag:"bench"}),ut(v.holder,"lighthouseBase",{maxY:v.holder.position.y+2.1,accept:(z,H)=>Math.hypot(z-v.x,H-v.z)>1}),ue.addField(x,{tag:"pier",cap:p+.06,accept:(z,H,$)=>!wt(z,H)&&$>p-.12&&$<p+.1&&Math.abs(z)<1.6});const ct={};function at(z,H){return ue.sample(z,H,1/0,ct).y}const J=(z,H)=>ue.sample(z,H,1/0,ct).layer,mt=Math.cos(y.yaw),gt=Math.sin(y.yaw),Pt=(z,H)=>{const $=z-y.x,pt=H-y.z,xt=$*mt-pt*gt,Gt=$*gt+pt*mt;return xt>-.9*Le&&xt<1.2*Le&&Gt>2.6*Le&&Gt<3.4*Le},Jt=(z,H)=>{const $=J(z,H);return $?$.walk:Pt(z,H)};function $t(z,H,$=Ce.child.radius,pt=!1){for(const xt of o)if(!(pt&&xt.standable))if(xt.type==="circle"){if(Math.hypot(z-xt.x,H-xt.z)<xt.r+$)return!0}else{const Gt=z-xt.x,ne=H-xt.z,ae=Math.cos(xt.yaw),Kt=Math.sin(xt.yaw),ze=Gt*ae-ne*Kt-xt.ox,Se=Gt*Kt+ne*ae-xt.oz,ye=xt.low?Math.min($,.06):$,Be=xt.pad||0;if(Math.abs(ze)<xt.hx+ye+Be&&Math.abs(Se)<xt.hz+ye+Be)return!0}return!1}const I=(z,H)=>$t(z,H,Ce.child.radius,!0);function R(z,H,$,pt){for(const xt of m){const Gt=xt.radius+_+Ce.child.radius+.002;if(Math.hypot($-xt.x,pt-xt.z)>=Gt)continue;const ne=Math.hypot($-z,pt-H);let ae=z-xt.x,Kt=H-xt.z;const ze=Math.hypot(ae,Kt)||1;ae/=ze,Kt/=ze;let Se=-Kt,ye=ae;const Be=$-z,Ge=pt-H;let Je=Se*Be+ye*Ge;Math.abs(Je)<ne*.3&&(Je=-Math.sign(xt.x)*Se),Je<0&&(Se=-Se,ye=-ye);let Qe=z+Se*ne-xt.x,tn=H+ye*ne-xt.z;const an=Math.hypot(Qe,tn)||1,en=Math.max(Gt,an);return[xt.x+Qe/an*en,xt.z+tn/an*en]}return null}const j=Ce.sea+.14,tt=1.15;function lt(z,H,$=at(z,H)){if(wt(z,H))return $>=.03;const pt=J(z,H);return pt&&pt.tag==="pier"?$>=.03:!($<j||$<.4&&-r.shore.at(z,H)<tt)}function ot(z,H,$=i.at(z,H)){if(wt(z,H)||wt(z,H+.3)||ei(z,H)||Jt(z,H)||J(z,H))return!1;for(let pt=0;pt<8;pt++){const xt=pt/8*Math.PI*2,Gt=z+Math.cos(xt)*.14,ne=H+Math.sin(xt)*.14;if(!(ei(Gt,ne)||Jt(Gt,ne))&&i.at(Gt,ne)-$>.13)return!0}return!1}const Rt=Kv(at,(z,H)=>$t(z,H)||J(z,H)&&!Jt(z,H)||ot(z,H),[0,7.5],{free:(z,H)=>wt(z,H)||wt(z,H+.3),stairs:Jt,solid:I,dry:lt}),Ct=.85;function Wt(z,H){let $=at(z,H);for(let pt=0;pt<6;pt++){const xt=pt/6*Math.PI*2,Gt=at(z+Math.cos(xt)*.1,H+Math.sin(xt)*.1);Gt>$&&($=Gt)}return $}function Xt(z,H,$,pt){const xt=at(z,H),Gt=at($,pt);if(!lt($,pt,Gt)&&(lt(z,H,xt)||Gt<=xt)||I($,pt))return!1;if(wt($,pt)&&wt(z,H)&&Math.abs(Gt-xt)<.15)return!0;const ne=Jt($,pt)||Jt(z,H),ae=ei($,pt)||ei(z,H)||ne,Kt=Gt-xt,ze=ne?.26:ae?.55:Ce.step+.06;if(Kt>ze)return!1;const Se=J($,pt),ye=J(z,H);if(Se&&!Se.walk&&(!ye||ye!==Se)&&Kt>.05||$t($,pt)&&!(ye&&Se===ye)&&!(ye&&!Se)&&!$t(z,H))return!1;if(Rt.at($,pt))return Kt>-(ae?.55:.3)||(!!ye||!Rt.at(z,H)||Rt.climber)&&Kt>-2.5;const Ge=!Rt.at(z,H)||!!ye||$t(z,H)||Rt.climber;if(!Rt.canStand($,pt)){if(!Ge)return!1;if(!Rt.canStand(z,H)&&Rt.nearStand($,pt)&&Kt<.1)return!0;if(Kt>.04||Kt<-2.5)return!1;const Je=$-z,Qe=pt-H,tn=Math.hypot(Je,Qe)||1;for(const an of[.1,.2,.3,.4,.5]){const en=$+Je/tn*an,Xn=pt+Qe/tn*an;if(I(en,Xn))return!1;if(Rt.canStand(en,Xn)){const P=at(en,Xn);return lt(en,Xn,P)&&P<=xt+.2&&P>xt-2.5}}return!1}return!Ge&&!ne?!1:Kt>-2.5}function St(z,H,$,pt,xt,Gt){if(I($,pt))return!1;const ne=at($,pt);return wt($,pt)&&wt(z,H)&&ne<=xt+.15?!0:lt($,pt,ne)?!Rt.at($,pt)&&!Rt.canStand($,pt)?ne>xt+.05||ne<Gt-2.5||$t($,pt)?!1:Rt.nearStand($,pt):!(ne>xt+.15||ne>Gt+Ct||$t($,pt)&&Wt($,pt)>xt+.15||ne<Gt-(Rt.climber?2.5:1.6)||$t($,pt,0)&&!J($,pt)&&!$t(z,H,0)):!1}const It=z=>{const H=z.y-v.holder.position.y;return H>-1&&H<8.3&&Math.hypot(z.x-v.x,z.z-v.z)<(H<2||H>5.4&&H<6.6?1.9:1.2)},qt=z=>{const H=z.y-y.holder.position.y;if(H<=-1||H>=4.8*Le)return!1;const $=z.x-y.x,pt=z.z-y.z,xt=Math.cos(y.yaw),Gt=Math.sin(y.yaw),ne=($*xt-pt*Gt)/Le,ae=($*Gt+pt*xt)/Le,Kt=H/Le>2.2;return Math.abs(ne)<(Kt?2.2:1.95)&&ae>(Kt?-2.9:-2.55)&&ae<(Kt?2.45:1.25)},Yt=[[.02,0,.42],[.01,-.11,.33],[-.02,-.33,.27],[-.07,-.48,.24],[-.13,-.6,.22],[-.19,-.62,.2],[-.26,-.58,.19],[-.4,-.5,.3],[-.3,-.5,.4],[-.2,-.46,.4]],Nt=At.map(([z,H,$,pt],xt)=>({x:z,z:H,s:$,y:Z[xt].position.y,c:Math.cos(pt),n:Math.sin(pt)}));function jt(z,H){const $=(z.y-H.y)/H.s;if($<-1||$>7.2)return 1/0;const pt=oe.clamp($/.5-.25,0,Yt.length-1.001),xt=Math.floor(pt),Gt=pt-xt,ne=Yt[xt],ae=Yt[xt+1],Kt=(ne[0]+(ae[0]-ne[0])*Gt)*H.s,ze=(ne[1]+(ae[1]-ne[1])*Gt)*H.s,Se=H.x+Kt*H.c+ze*H.n,ye=H.z-Kt*H.n+ze*H.c,Be=Math.hypot(z.x-Se,z.z-ye),Ge=(ne[2]+(ae[2]-ne[2])*Gt)*H.s+.12;return $>4&&$<6.6?Be-1.6*H.s:Be-Ge}function V(z,H){if(z.y<i.at(z.x,z.z)+.2||It(z)&&!(H&&It(H))||qt(z)&&!(H&&qt(H)))return!0;for(const $ of Nt){if(Math.abs(z.x-$.x)>3||Math.abs(z.z-$.z)>3)continue;const pt=jt(z,$);if(!(pt>=0)){if(H){const xt=jt(H,$);if(xt<0&&pt>=xt-.01)continue}return!0}}return!1}function bt(z,H){if(wt(z,H)||ei(z,H))return!1;const $=i.at(z,H);return $>.02&&$<.42&&H>3.5}function Lt(z,H){if(wt(z,H)&&H>f)return new L(0,0,1);if(i.at(z,H)>1)return null;let $=null,pt=99;for(let xt=0;xt<32;xt++){const Gt=xt/32*Math.PI*2,ne=Math.sin(Gt),ae=Math.cos(Gt);for(let Kt=.3;Kt<3;Kt+=.15)if(i.at(z+ne*Kt,H+ae*Kt)<-.02){Kt<pt&&i.at(z+ne*(Kt+4),H+ae*(Kt+4))<-.02&&(pt=Kt,$=new L(ne,0,ae));break}}return $}const Ht=jv(v,e,(z,H)=>at(z,H),(z,H)=>!!Rt.at(z,H));function yt(z){_t.value=z,O.update(z),st.material.opacity=.4+Math.sin(z*1.5)*.1}function ht(z,H,$){(!Rt.at(z,H)||at(z,H)>$+.15)&&(Rt.climber||(Rt.climbBase=$),Rt.climber=!0)}function Dt(z,H){if(!(!Rt.climber||!Rt.at(z,H))){if(at(z,H)<Rt.climbBase+.12){Rt.climber=!1;return}for(let $=0;$<8;$++){const pt=$/8*Math.PI*2;if(!Rt.at(z+Math.cos(pt)*.6,H+Math.sin(pt)*.6))return}Rt.climber=!1}}return{group:e,base:n,terrain:i,beach:r,props:a,palms:At,isSand:bt,pier:u,pierRect:g,pierPosts:m,deckY:p,cabinDoor:k,cabinLocal:b,campfire:B,log:it,bench:X,lounger:rt,occludes:V,getTerrainHeight:at,baseHeight:ce,surfaceAt:(z,H)=>wt(z,H)||J(z,H)?at(z,H):i.at(z,H),canWalk:Xt,canAir:St,onLanded:ht,onGround:Dt,slideAround:R,dry:lt,nav:Rt,colliders:o,surfaces:ue,layerAt:J,solid:I,gallery:Ht,wind:_t,fire:O,onPier:wt,seaDirection:Lt,update:yt}}const Sf={morning:{label:"清晨",sun:[-.62,.32,.72],sunColor:16767150,sunI:2.3,hemiSky:14543096,hemiGround:10126952,hemiI:1.2,top:5936328,horizon:15260882,cloud:16773344,shallow:6737858,deep:2252954,exposure:1},noon:{label:"正午",sun:[-.35,.85,.45],sunColor:16774886,sunI:2.5,hemiSky:13954303,hemiGround:11049592,hemiI:1.3,top:3835596,horizon:12902638,cloud:16777215,shallow:5232328,deep:1333402,exposure:1},dusk:{label:"黄昏",sun:[-.92,.12,-.36],sunColor:16751184,sunI:2.4,hemiSky:15247504,hemiGround:5915728,hemiI:.85,top:2898552,horizon:15764042,cloud:16754808,shallow:5205124,deep:1977944,exposure:1,dusk:1}},nu=`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;function oy(s,t){const e={uTime:{value:0},uDusk:{value:0},uSun:{value:new L},uSunColor:{value:new kt},uTop:{value:new kt},uHorizon:{value:new kt},uCloud:{value:new kt},uShallow:{value:new kt},uDeep:{value:new kt},...pi},n=new ie(new Nn(400,48,24),new hn({uniforms:e,side:Mn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }",fragmentShader:`
        uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uCloud; varying vec3 vDir;
        ${nu}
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
        }`}));n.renderOrder=-10,n.frustumCulled=!1,s.add(n);const i=new mn(800,800,1,1);i.rotateX(-Math.PI/2);const r=new ie(i,new hn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uDeep;
      varying vec3 vW;
      ${nu}
      ${Mf}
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
      }`}));r.renderOrder=0,r.name="ocean",s.add(r);const o=new uf(16777215,2.5);o.castShadow=!0,o.shadow.mapSize.set(2048,2048);const a=o.shadow.camera;a.left=-16,a.right=16,a.top=16,a.bottom=-16,a.near=1,a.far=80,o.shadow.bias=-4e-4,o.shadow.normalBias=.02,o.shadow.radius=3,s.add(o,o.target);const l=new c0(16777215,8947848,1.2);s.add(l),s.fog=new rl(16777215,60,260);let c="noon";function h(d){const f=Sf[d];c=d,e.uDusk.value=f.dusk||0,e.uSun.value.set(...f.sun).normalize(),e.uSunColor.value.set(f.sunColor),e.uTop.value.set(f.top),e.uHorizon.value.set(f.horizon),e.uCloud.value.set(f.cloud),e.uShallow.value.set(f.shallow),e.uDeep.value.set(f.deep),pi.uShoreSun.value.copy(e.uSun.value),pi.uShoreSunC.value.set(f.sunColor),pi.uShoreSky.value.set(f.horizon),pi.uShoreDusk.value=f.dusk||0,o.color.set(f.sunColor),o.intensity=f.sunI,l.color.set(f.hemiSky),l.groundColor.set(f.hemiGround),l.intensity=f.hemiI,s.fog.color.set(f.horizon),t.toneMappingExposure=f.exposure}h("morning");function u(d,f,p){e.uTime.value=d,pi.uShoreT.value=d,n.position.copy(f.position),o.target.position.set(p.x,0,p.z),o.position.copy(o.target.position).addScaledVector(e.uSun.value,35)}return{water:r,sky:n,sun:o,hemi:l,setTime:h,update:u,get time(){return c}}}const rr=new L;function Bn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;rr.copy(t),rr[n]=0,rr.normalize();const c=.5*o/(o+a),h=1-rr.angleTo(s)/l;return Math.sign(rr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class yl extends Dn{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new L,g=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=Bn(x,c,"z","y",r,n),f[_+1]=1-Bn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-Bn(x,c,"z","y",r,n),f[_+1]=1-Bn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-Bn(x,c,"x","z",r,t),f[_+1]=Bn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-Bn(x,c,"x","z",r,t),f[_+1]=1-Bn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-Bn(x,c,"x","y",r,t),f[_+1]=1-Bn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=Bn(x,c,"x","y",r,t),f[_+1]=1-Bn(x,c,"y","x",r,e);break}}static fromJSON(t){return new yl(t.width,t.height,t.depth,t.segments,t.radius)}}const je=640,rn=480;function ay(s){return()=>(s=s*16807%2147483647)/2147483647}const Pn=(s,t)=>{const e=parseInt(s.slice(1),16);return`rgba(${e>>16},${e>>8&255},${e&255},${t})`};function Ml(s){const t=document.createElement("canvas");t.width=je,t.height=rn;const e=t.getContext("2d"),n=ay(s);e.fillStyle="#f7f0e0",e.fillRect(0,0,je,rn),e.lineCap="round",e.lineJoin="round";function i(f,p,x,g,m,_=.18,M=5,v=.18){const b=Array.from({length:18},()=>1+(n()-.5)*v*2);for(let T=0;T<M;T++){const E=b.map((w,S)=>{const C=S/18*Math.PI*2,A=w*(.92+n()*.16);return[f+Math.cos(C)*x*A,p+Math.sin(C)*g*A]});e.beginPath();for(let w=0;w<=18;w++){const S=E[w%18],C=E[(w+1)%18],A=(S[0]+C[0])/2,N=(S[1]+C[1])/2;w===0?e.moveTo(A,N):e.quadraticCurveTo(S[0],S[1],A,N)}e.closePath(),e.fillStyle=Pn(m,_),e.fill(),e.strokeStyle=Pn(m,_*.7),e.lineWidth=1.5,e.stroke()}}function r(f,p,x,g,m=.85){const _=e.createLinearGradient(0,f,0,p);_.addColorStop(0,Pn(x,m)),_.addColorStop(1,Pn(g,m)),e.save(),e.beginPath(),e.rect(0,f,je,p-f),e.clip(),e.fillStyle=_,e.fillRect(0,f,je,p-f);for(let M=0;M<26;M++){const v=f+n()*(p-f);i(n()*je,v,50+n()*110,10+n()*26,n()<.5?x:g,.06,2,.3)}e.restore()}function o(f,p,x=.5,g=3,m=2){for(let _=0;_<g;_++)e.beginPath(),f.forEach(([M,v],y)=>{const b=M+(n()-.5)*m,T=v+(n()-.5)*m;y?e.lineTo(b,T):e.moveTo(b,T)}),e.closePath(),e.fillStyle=Pn(p,x),e.fill(),e.strokeStyle=Pn(p,Math.min(1,x+.1)),e.lineWidth=1.2,e.stroke()}function a(f,p,x,g,m,_,M,v,y=.7){e.strokeStyle=Pn(M,y),e.lineWidth=v,e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(x,g,m,_),e.stroke()}function l(f,p=.35,x=1.6){e.strokeStyle=Pn("#4a3a34",p),e.lineWidth=x,e.beginPath(),f.forEach(([g,m],_)=>_?e.lineTo(g+(n()-.5),m+(n()-.5)):e.moveTo(g,m)),e.stroke()}function c(f,p,x,g,m=.4){for(let _=0;_<g;_++){const M=n(),v=f+M*(p-f),y=n()*je,b=8+M*40*n()+6;a(y,v,y+b/2,v-2,y+b,v,x,1+M*2.2,m*(.5+n()*.5))}}function h(f,p,x,g="#ffffff",m=.22){for(let _=0;_<6;_++)i(f+(_-2.5)*26*x,p+Math.abs(_-2.5)*5*x-n()*8,34*x,18*x,g,m,3,.25)}function u(f,p,x,g="#4a3a40"){a(f-12*x,p,f-6*x,p-8*x,f,p,g,2.2*x,.7),a(f,p,f+6*x,p-8*x,f+12*x,p,g,2.2*x,.7)}function d(){const f=e.getImageData(0,0,je,rn),p=f.data;for(let m=0;m<rn;m++)for(let _=0;_<je;_++){const M=(m*je+_)*4,v=(n()-.5)*14+Math.sin(_*.9+m*.3)*2;p[M]+=v,p[M+1]+=v,p[M+2]+=v}e.putImageData(f,0,0);const x=e.createRadialGradient(je/2,rn/2,rn*.35,je/2,rn/2,je*.62);x.addColorStop(0,"rgba(247,240,224,0)"),x.addColorStop(1,"rgba(247,240,224,.15)"),e.fillStyle=x,e.fillRect(0,0,je,rn);const g=new ks(t);return g.colorSpace=Ne,g.anisotropy=8,g}return{g:e,r:n,blob:i,wash:r,poly:o,stroke:a,ink:l,ripples:c,cloud:h,gull:u,finish:d}}function cy(){const s=Ml(11),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=300;i(0,u,"#6f5fa8","#f58a3c",.95),n(430,280,260,90,"#ffcf70",.16,4),c(150,90,1.1,"#e7a0a8",.16),c(500,120,.9,"#f2b08a",.16),n(440,282,70,70,"#ffe6a0",.2,4,.05),t.fillStyle="#fff2c8",t.beginPath(),t.arc(440,284,42,Math.PI,0),t.fill(),i(u,rn,"#c07a78","#3a4a80",.95);for(let m=0;m<22;m++){const _=u+6+m*8,M=70-m*2.2+e()*20;o(440-M/2+(e()-.5)*16,_,440,_+1,440+M/2,_,"#ffd98a",3.5,.75-m*.025)}l(u+8,rn,"#f3c6a8",50,.35),r([[0,470],[0,350],[60,318],[120,296],[190,288],[250,298],[300,330],[330,370],[300,410],[200,440],[100,460]],"#5e4c60",.7,3,4),n(150,370,110,40,"#7a6270",.25,3),n(90,420,90,30,"#3e3450",.25,3),n(185,300,105,18,"#7f8f55",.45,4),o(300,400,220,440,60,465,"#f3c6a8",4,.5);const f=190,p=296,x=110,g=[[f-30,p],[f+30,p],[f+18,x],[f-18,x]];r(g,"#fbf1de",.85,2,1);for(const[m,_]of[[.18,.34],[.55,.71]]){const M=p+(x-p)*m,v=p+(x-p)*_,y=30-12*m,b=30-12*_;r([[f-y,M],[f+y,M],[f+b,v],[f-b,v]],"#c4503e",.75,2,1)}return r([[f-30,p],[f-8,p],[f-5,x],[f-18,x]],"#6a5a80",.22,2,1),a(g.concat([g[0]]),.4),r([[f-28,x],[f+28,x],[f+28,x-10],[f-28,x-10]],"#3e3a4a",.85,2,1),r([[f+12,x-26],[je,x-70],[je,x+10],[f+12,x-16]],"#ffe7a0",.16,2,0),n(f,x-22,46,40,"#ffd870",.2,4,.08),r([[f-15,x-10],[f+15,x-10],[f+15,x-36],[f-15,x-36]],"#ffe08a",.95,2,.5),a([[f,x-10],[f,x-36]],.5),r([[f-20,x-36],[f+20,x-36],[f,x-62]],"#b8443a",.85,2,1),r([[f-7,p],[f+7,p],[f+7,p-20],[f-7,p-20]],"#4a3a40",.8,1,.5),h(330,120,1.1),h(370,100,.8),h(300,90,.7),s.finish()}function ly(){const s=Ml(23),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=130;i(0,u,"#5fa8d4","#d8ecf0",.95),c(140,50,.9),c(480,70,.7),n(90,u+4,140,22,"#7fa89a",.35,3),n(560,u+6,110,16,"#8fb3a8",.3,3),i(u,rn,"#1f7f9a","#3fb8b0",1),n(320,330,300,110,"#2a9aa8",.12,3),l(u+6,rn,"#e8fbf6",70,.45),l(u+10,rn,"#2f7f96",30,.25);const d=[[120,390,1.5],[270,320,1.15],[385,268,.9],[470,230,.7],[535,204,.55],[585,186,.42]];for(const[x,g,m]of d){for(let _=1;_<=4;_++)t.strokeStyle=Pn("#ffffff",1-_*.15),t.lineWidth=(5-_*.7)*m+.8,t.beginPath(),t.ellipse(x,g,_*20*m,_*7*m,0,0,Math.PI*2),t.stroke(),t.strokeStyle=Pn("#145a70",.45),t.lineWidth=2*m,t.beginPath(),t.ellipse(x,g+2*m,_*20*m+2,_*7*m+1,0,.1,Math.PI-.1),t.stroke();for(let _=0;_<6;_++)t.fillStyle=Pn("#ffffff",.8),t.beginPath(),t.arc(x+(e()-.5)*30*m,g-e()*22*m,(1.5+e()*2)*m,0,7),t.fill()}t.setLineDash([6,8]);for(let x=0;x<d.length-1;x++){const[g,m,_]=d[x],[M,v]=d[x+1];o(g,m-4,(g+M)/2,Math.min(m,v)-80*_,M,v-4,"#fff6d8",3.2*_+.8,.95)}t.setLineDash([]);const[f,p]=[195,285];t.fillStyle="rgba(20,70,90,.35)",t.beginPath(),t.ellipse(f,352,26,7,0,0,7),t.fill(),t.fillStyle="#4f4c55",t.beginPath(),t.ellipse(f,p,30,12,-.18,0,7),t.fill(),o(f-18,p-3,f,p-11,f+18,p-8,"#b8b4c0",3,.8);for(let x=0;x<3;x++)o(f-70,p+30+x*10,f-50,p+14+x*10,f-36,p+6+x*10,"#ffffff",2.5,.7);r([[0,rn],[0,430],[90,440],[200,470],[260,rn]],"#e6cc98",.8,2,3);for(const[x,g]of[[40,456],[70,462],[55,448]])t.fillStyle=Pn("#6b6870",.9),t.beginPath(),t.ellipse(x,g,14,6,.1,0,7),t.fill(),o(x-8,g-3,x,g-5,x+8,g-3,"#c8c4c8",1.5,.7);return a([[0,u],[je,u]],.12,1.2),h(300,70,.9,"#3a5060"),s.finish()}function hy(){const s=Ml(37),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=230;i(0,u,"#4f9fd4","#e6f0ec",.95),c(380,70,1.2),c(560,130,.7),n(520,60,30,30,"#ffe7a0",.35,4,.05),i(u,420,"#2a78a8","#5cc0c8",1),l(u+6,370,"#f4fbf8",50,.45);const d=480,f=u+18;t.save(),t.translate(d,f),t.scale(1.5,1.5),t.translate(-d,-f),r([[d-26,f],[d+26,f],[d+18,f+10],[d-18,f+10]],"#8a4a3a",.9,2,.8),r([[d-2,f-4],[d-2,f-62],[d-26,f-6]],"#fffaf0",.95,2,.8),r([[d+3,f-4],[d+3,f-50],[d+24,f-6]],"#f2e6d0",.95,2,.8),a([[d,f],[d,f-64]],.6,1.8),o(d-20,f+16,d,f+18,d+20,f+16,"#ffffff",2,.6),t.restore(),t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,je,400),t.lineTo(je,rn),t.lineTo(0,rn),t.closePath();const p=t.createLinearGradient(0,300,0,rn);p.addColorStop(0,"#f0d49a"),p.addColorStop(1,"#cf9f62"),t.fillStyle=p,t.fill(),t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=6,t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,je,400),t.stroke();for(let g=0;g<40;g++){const m=e()*je,_=410+e()*70;o(m,_,m+8,_-1,m+16,_,"#b8925a",1.5,.3)}const x=(g,m,_,M,v)=>{const y=g+M,b=m-_;for(let T=0;T<24;T++){const E=T/24,w=(T+1)/24,S=B=>[g+M*B*B,m-_*B],[C,A]=S(E),[N,k]=S(w);t.strokeStyle=T%2?"#9a7048":"#86603c",t.lineWidth=(20-10*E)*v,t.beginPath(),t.moveTo(C,A),t.lineTo(N,k),t.stroke()}for(let T=0;T<8;T++){const E=-Math.PI+T/7*Math.PI,w=(95+e()*25)*v,S=y+Math.cos(E)*w,C=b+Math.sin(E)*w*.5+45*v,A=y+Math.cos(E)*w*.55,N=b-50*v+Math.sin(E)*20*v,k=T%2?"#3f8a4e":"#5aa05a";t.beginPath(),t.moveTo(y,b),t.quadraticCurveTo(A,N-16*v,S,C),t.quadraticCurveTo(A,N+14*v,y,b+4),t.fillStyle=Pn(k,.85),t.fill(),o(y,b,A,N,S,C,"#2f6a3e",2*v,.6)}for(const[T,E]of[[-6,8],[6,9],[0,14]])t.fillStyle="#6a4a2a",t.beginPath(),t.arc(y+T*v,b+E*v,6*v,0,7),t.fill()};n(150,410,110,16,"#a8845a",.2,3),x(110,410,290,70,1.15),x(230,400,190,50,.8),t.fillStyle="#e07a5a",t.beginPath();for(let g=0;g<10;g++){const m=g/10*Math.PI*2,_=g%2?5:12;t.lineTo(420+Math.cos(m)*_,445+Math.sin(m)*_*.7)}return t.fill(),h(330,150,.9,"#3a5060"),h(360,135,.7,"#3a5060"),s.finish()}const qa={sunsetLighthouse:cy,skippingStones:ly,palmBeach:hy};function Lr(s,t,e,n=[1,1]){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new ks(i);return r.colorSpace=Ne,r.wrapS=r.wrapT=bi,r.repeat.set(...n),r.anisotropy=4,r}let iu=7;const We=()=>(iu=iu*16807%2147483647)/2147483647;function su(s,t){return Lr(512,512,(e,n,i)=>{for(let o=0;o<8;o++){const a=.88+We()*.2,l=new kt(s).multiplyScalar(a);e.fillStyle="#"+l.getHexString(),e.fillRect(0,o*i/8,n,i/8);for(let c=0;c<40;c++){e.strokeStyle=`rgba(60,30,10,${.05+We()*.08})`,e.lineWidth=1+We()*2;const h=o*i/8+We()*i/8;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+4,n*.6,h-4,n,h),e.stroke()}e.fillStyle="rgba(50,25,10,.45)",e.fillRect(0,o*i/8,n,2),e.fillRect(We()*n,o*i/8,2,i/8)}},t)}const Pe=(s,t={})=>new qe({color:s,roughness:.85,metalness:0,...t});function Zt(s,t,e,n,i,r,o,a,l=0){const c=l>0?new yl(t,e,n,3,Math.min(l,t/2,e/2,n/2)):new Dn(t,e,n),h=new ie(c,i);return h.position.set(r,o,a),h.castShadow=h.receiveShadow=!0,s.add(h),h}function uy(s,t,e){const n=new Nn(1,40,24),i=n.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r);const c=Math.sign(o)*Math.pow(Math.abs(o),.45),h=Math.sign(l)*Math.pow(Math.abs(l),.45);i.setXYZ(r,c*s/2,a*t/2*(1-.25*Math.abs(o)*Math.abs(l)),h*e/2)}return n.computeVertexNormals(),n}function or(s,t,e){return Lr(512,512,(n,i,r)=>{t&&(n.translate(i,0),n.rotate(Math.PI/2));const o=6,a=r/o;for(let l=0;l<o;l++){const c=new kt(s).multiplyScalar(.82+We()*.3),h=n.createLinearGradient(0,l*a,0,(l+1)*a);h.addColorStop(0,"#"+c.clone().multiplyScalar(1.12).getHexString()),h.addColorStop(.5,"#"+c.getHexString()),h.addColorStop(1,"#"+c.clone().multiplyScalar(.72).getHexString()),n.fillStyle=h,n.fillRect(0,l*a,i,a);for(let u=0;u<70;u++){n.strokeStyle=We()<.7?`rgba(40,20,8,${.08+We()*.14})`:`rgba(255,220,170,${.04+We()*.06})`,n.lineWidth=1+We()*2.5;const d=l*a+We()*a;n.beginPath(),n.moveTo(0,d),n.bezierCurveTo(i*.3,d+6,i*.6,d-6,i,d+2),n.stroke()}if(We()<.7){const u=We()*i,d=l*a+a*(.3+We()*.4);for(let f=4;f>0;f--)n.strokeStyle="rgba(40,20,8,.25)",n.lineWidth=1.5,n.beginPath(),n.ellipse(u,d,f*5,f*2.2,0,0,7),n.stroke()}n.fillStyle="rgba(25,12,4,.7)",n.fillRect(0,l*a,i,4),n.fillStyle="rgba(255,220,170,.12)",n.fillRect(0,l*a+4,i,2)}},e)}function fy(s){return Lr(512,256,(t,e,n)=>{t.fillStyle="#4a443c",t.fillRect(0,0,e,n);const i=3,r=n/i;for(let o=0;o<i;o++){let a=-We()*40;for(;a<e;){const l=60+We()*50,c=120+We()*40,h=a+l/2,u=o*r+r/2,d=t.createRadialGradient(h-l*.15,u-r*.2,2,h,u,l*.6);d.addColorStop(0,`rgb(${c+30},${c+22},${c+8})`),d.addColorStop(1,`rgb(${c-35},${c-40},${c-46})`),t.fillStyle=d,t.beginPath(),t.roundRect(a+3,o*r+3,l-6,r-6,16+We()*10),t.fill();for(let f=0;f<12;f++)t.fillStyle="rgba(40,35,30,.15)",t.fillRect(a+8+We()*(l-16),o*r+8+We()*(r-16),3,3);a+=l}}},s)}function Ya(s,t,e,n,i){const r=[s,t],o=[e,n];for(const h of i){for(const u of[h.u0,h.u1])u>s&&u<t&&r.push(u);for(const u of[h.v0,h.v1])u>e&&u<n&&o.push(u)}const a=[...new Set(r)].sort((h,u)=>h-u),l=[...new Set(o)].sort((h,u)=>h-u),c=[];for(let h=0;h<l.length-1;h++){let u=null;for(let d=0;d<=a.length-1;d++){const f=(a[d]+a[d+1])/2,p=(l[h]+l[h+1])/2,x=d<a.length-1&&!i.some(g=>f>g.u0&&f<g.u1&&p>g.v0&&p<g.v1);x&&u===null&&(u=a[d]),!x&&u!==null&&(c.push([u,a[d],l[h],l[h+1]]),u=null)}}return c}function ja(s,t,e,n,i,r,o,a,l=2.4,c=1.6){const h=new Dn(e-t,i-n,r);h.translate((t+e)/2,(n+i)/2,o);const u=h.attributes.position,d=h.attributes.uv;for(let p=0;p<u.count;p++)d.setXY(p,u.getX(p)/l,u.getY(p)/c);const f=new ie(h,a);return f.castShadow=f.receiveShadow=!0,s.add(f),f}function dy(s,t){const{width:e,depth:n,height:i}=Ce.cabin,r=Xv,o=G=>r-(r-i)*Math.abs(G)/(e/2),a=new de;a.name="cabinInterior",a.position.set(Cn.x,Cn.y,Cn.z),t.holder.add(a);const l=t.yaw,c=Pe(16777215,{map:su(10120260,[1.5,1.5])}),h=Pe(6175522),u=Pe(16777215,{map:or(5913122,!1,[1,1])}),d=Pe(16777215,{map:su(10119746,[1,1])}),f=Pe(16051938,{roughness:.95}),p=Pe(16777215,{map:or(9068090,!1,[1,1]),roughness:.9}),x=Pe(16777215,{map:fy([1,1]),roughness:1});Zt(a,e+.06,.1,n+.06,c,0,-.05,0);const g=new de;a.add(g);const m=.5,_=Yv,M=(G,Q,ft,Ft,Mt,vt=[])=>{const dt=new de;dt.position.set(Q,0,ft),dt.rotation.y=Ft,g.add(dt),dt.updateMatrix();const ee=dt.matrix.clone().invert(),le=Mt.map(se=>{const Vt=new L(se.ix,se.iy,se.iz).applyMatrix4(ee);return{u0:Vt.x-se.w/2,u1:Vt.x+se.w/2,v0:Vt.y-se.h/2,v1:Vt.y+se.h/2}});for(const[se,Vt,ve,he]of Ya(-G/2,G/2,m,i,le))ja(dt,se,Vt,ve,he,.03,-.015,p);const me=le.slice(le.length-vt.length);for(const[se,Vt,ve,he]of Ya(-G/2,G/2,0,m,me))ja(dt,se,Vt,ve,he,.06,0,x,1.1,m),Zt(dt,Vt-se,.05,.07,h,(se+Vt)/2,m+.025,.01);return Zt(dt,G,.12,.1,u,0,i-.06,.02),dt};M(e+.06,0,-n/2,0,[]);const v={x0:sr.x0-Cn.x,x1:sr.x1-Cn.x,y0:sr.y0-Cn.y,y1:sr.y1-Cn.y,z:sr.z-Cn.z},y={ix:(v.x0+v.x1)/2,iy:v.y1/2,iz:n/2,w:v.x1-v.x0,h:v.y1};M(e+.06,0,n/2,Math.PI,[_.front,y],[y]),M(n,-e/2,0,Math.PI/2,[_.left]),M(n,e/2,0,-Math.PI/2,[_.right]);for(const G of[-1,1])for(const Q of[-1,1])Zt(a,.12,i,.12,u,G*(e/2-.05),i/2,Q*(n/2-.05));const b=Pe(16777215,{map:or(9068090,!0,[1,1]),roughness:.9});for(const G of[-1,1]){const Q=new Dr;if(Q.moveTo(-e/2-.03,i),Q.lineTo(e/2+.03,i),Q.lineTo(0,r+.03),Q.closePath(),G>0){const dt=_.attic,ee=new Bo;ee.moveTo(dt.ix-dt.w/2,dt.iy-dt.h/2),ee.lineTo(dt.ix-dt.w/2,dt.iy+dt.h/2),ee.lineTo(dt.ix+dt.w/2,dt.iy+dt.h/2),ee.lineTo(dt.ix+dt.w/2,dt.iy-dt.h/2),ee.closePath(),Q.holes.push(ee)}const ft=new $o(Q,{depth:.03,bevelEnabled:!1}),Ft=ft.attributes.position,Mt=ft.attributes.uv;for(let dt=0;dt<Ft.count;dt++)Mt.setXY(dt,Ft.getX(dt)/2.4,Ft.getY(dt)/1.6);const vt=new ie(ft,b);vt.position.z=G<0?-n/2-.03:n/2,vt.receiveShadow=!0,vt.castShadow=!0,g.add(vt)}const T=Math.atan2(r-i,e/2),E=Math.hypot(e/2,r-i),w=Pe(16777215,{map:or(8016434,!1,[n/2,1.6]),roughness:.95});for(const G of[-1,1]){const Q=Zt(a,E+.06,.04,n+.06,w,G*e/4,(i+r)/2+.02,0);Q.rotation.z=-G*T;for(let Ft=0;Ft<=5;Ft++){const Mt=-n/2+.15+Ft*(n-.3)/5,vt=Zt(a,E,.11,.08,u,G*(e/4-Math.sin(T)*.06),(i+r)/2-Math.cos(T)*.06,Mt);vt.rotation.z=-G*T}const ft=Zt(a,.08,.1,n,u,G*e/4,(i+r)/2-.13,0);ft.rotation.z=-G*T}Zt(a,.14,.16,n,u,0,r-.1,0);for(const G of[-.8,.5]){const Q=i+.55,ft=e*(r-Q)/(r-i);Zt(a,ft,.1,.1,u,0,Q,G),Zt(a,.08,r-Q-.08,.08,u,0,(r+Q)/2,G)}const S=Ur(),C=new Un({color:14676735,transparent:!0,opacity:.14,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.05,specularIntensity:1,reflectivity:.6,side:Ie,depthWrite:!1,envMapIntensity:1.2}),A=Pe(7227948),N={},k=G=>{const Q=new de,ft=G.wall==="front"?Math.PI:G.wall==="left"?Math.PI/2:-Math.PI/2,Ft=G.wall==="front"?G.ix:G.wall==="left"?-e/2:e/2,Mt=G.wall==="front"?n/2:G.iz;Q.position.set(Ft,G.iy,Mt),Q.rotation.y=ft,a.add(Q);const vt=G.wall==="front"?G.iz-n/2:G.wall==="left"?-e/2-G.ix:G.ix-e/2,{w:dt,h:ee}=G,le=.025,me=vt+.02,se=-vt/2;Zt(Q,dt+le*2,le,me,A,0,ee/2+le/2,se),Zt(Q,dt+le*2,le,me,A,0,-ee/2-le/2,se);for(const he of[-1,1])Zt(Q,le,ee,me,A,he*(dt/2+le/2),0,se);Zt(Q,dt+.12,.06,.05,h,0,ee/2+.03,.025),Zt(Q,dt+.18,.05,.12,h,0,-ee/2-.025,.05);for(const he of[-1,1])Zt(Q,.06,ee,.05,h,he*(dt/2+.03),0,.025);const Vt=-vt+.015;Zt(Q,.035,ee,.035,h,0,0,Vt),Zt(Q,dt,.035,.035,h,0,0,Vt);const ve=new ie(new mn(dt,ee),C);return ve.position.z=Vt,ve.renderOrder=3,Q.add(ve),N[G.name]=Q,Q};for(const G of Object.values(_))G.name!=="door"&&k(G);const B=yf-Cn.x,O=v.x1-v.x0,F=v.y1,D=new de;D.position.set(B,0,n/2),D.rotation.y=Math.PI,a.add(D);const W=v.z-n/2+.03;for(const G of[-1,1])Zt(D,.08,F+.08,.1,h,G*(O/2+.04),(F+.08)/2,.04),Zt(D,.08,F+.04,W,A,G*(O/2+.035),(F+.04)/2,-W/2+.01);Zt(D,O+.16,.08,.1,h,0,F+.04,.04),Zt(D,O+.1,.06,W,A,0,F+.025,-W/2+.01),Zt(D,O,.04,W+.04,h,0,-.02,-W/2);const it=new de;it.position.set(v.x1,0,v.z-.03),a.add(it);const X=new de;X.position.set(-v.x1,0,-(v.z-.03)),it.add(X);const K=new de;K.position.set(B,0,v.z-.06),K.rotation.y=Math.PI,X.add(K);const rt=_.door,_t=-(rt.ix-B),At=[{u0:_t-rt.w/2,u1:_t+rt.w/2,v0:rt.iy-rt.h/2,v1:rt.iy+rt.h/2}],Z=Pe(16777215,{map:or(8015404,!0,[1,1])});for(const[G,Q,ft,Ft]of Ya(-O/2-.01,O/2+.01,v.y0,F+.01,At))ja(K,G,Q,ft,Ft,.05,-.025,Z,1.2,1.6);Zt(D,O,v.y0+.01,W,h,0,v.y0/2-.005,-W/2+.01);for(const G of[.35,.85])Zt(K,O-.12,.06,.03,h,0,G,.015);Zt(K,.04,.12,.05,Pe(3814448,{metalness:.4,roughness:.5}),.26,.8,.03);const st=new de;st.position.set(rt.ix,rt.iy,v.z-.03),X.add(st),Zt(st,.03,rt.h,.05,h,0,0,0),Zt(st,rt.w,.03,.05,h,0,0,0);const wt=new ie(new mn(rt.w,rt.h),C);wt.renderOrder=3,st.add(wt),N.door=st;const Bt=t.inner.getObjectByName("cabin_door");Bt&&(a.updateMatrixWorld(!0),X.attach(Bt));let Ot=0;const ce=G=>{Ot=G,it.rotation.y=-G*1.65};Zt(a,.8,.015,.4,Pe(9071176,{roughness:1}),B,.008,n/2-.3).castShadow=!1;const ue=new ie(new mn(1,.9).rotateX(-Math.PI/2),new In({map:S,color:16763008,transparent:!0,opacity:.25,blending:wn,depthWrite:!1}));ue.position.set(_.front.ix-.1,.02,n/2-.9),ue.renderOrder=4,a.add(ue);const U=Lr(512,360,(G,Q,ft)=>{G.fillStyle="#b9604a",G.fillRect(0,0,Q,ft),["#e9d3a8","#4f7f8a","#e9d3a8","#d9a24a"].forEach((Mt,vt)=>{G.strokeStyle=Mt,G.lineWidth=vt%2?12:8,G.strokeRect(16+vt*16,16+vt*16,Q-32-vt*32,ft-32-vt*32)});for(let Mt=0;Mt<5;Mt++){const vt=120+Mt*68,dt=ft/2;G.fillStyle=Mt%2?"#4f7f8a":"#e9d3a8",G.beginPath(),G.moveTo(vt,dt-46),G.lineTo(vt+30,dt),G.lineTo(vt,dt+46),G.lineTo(vt-30,dt),G.fill(),G.fillStyle="#d9a24a",G.beginPath(),G.arc(vt,dt,9,0,7),G.fill()}for(let Mt=0;Mt<ft;Mt+=3)G.fillStyle=`rgba(40,20,10,${.06+We()*.08})`,G.fillRect(0,Mt,Q,1.5);for(let Mt=0;Mt<Q;Mt+=4)G.fillStyle="rgba(255,240,220,.06)",G.fillRect(Mt,0,2,ft)}),ut=-.15,ct=.75;Zt(a,1.2,.012,.84,Pe(16777215,{map:U,roughness:1}),ut,.006,ct);const at=Pe(15720640,{roughness:1});for(const G of[-1,1])for(let Q=0;Q<15;Q++)Zt(a,.05,.006,.015,at,ut+G*.625,.003,ct-.39+Q*.055).castShadow=!1;const J=Ce.bed,mt=new de;mt.position.set(e/2-J.width/2-.08,0,-n/2+J.length/2+.08),a.add(mt);const gt=J.mattressTop;for(const G of[-1,1])for(const Q of[-1,1]){const ft=Q<0?1:.55;Zt(mt,.07,ft,.07,h,G*(J.width/2-.035),ft/2,Q*(J.length/2-.035),.01)}Zt(mt,J.width-.04,.1,J.length-.04,d,0,.22,0),Zt(mt,J.width-.1,.55,.04,d,0,.68,-J.length/2+.035,.01),Zt(mt,J.width-.1,.2,.04,d,0,.42,J.length/2-.035,.01);const Pt=Zt(mt,J.width-.08,gt-.27,J.length-.12,f,0,(gt+.27)/2,0,.05),Jt=new ie(uy(.68,.13,.4),Pe(16775920,{roughness:1}));Jt.position.set(0,gt+.06,-J.length/2+.3),Jt.castShadow=Jt.receiveShadow=!0,mt.add(Jt);const $t=Lr(256,256,(G,Q,ft)=>{const Mt=Q/8;for(let vt=0;vt<8;vt++)for(let dt=0;dt<8;dt++)G.fillStyle=(vt+dt)%2?"#efe4cc":"#c9705c",G.fillRect(vt*Mt,dt*Mt,Mt,Mt),(vt+dt)%2===0&&(G.fillStyle="rgba(255,240,220,.25)",G.fillRect(vt*Mt+Mt*.4,dt*Mt,Mt*.2,Mt),G.fillRect(vt*Mt,dt*Mt+Mt*.4,Mt,Mt*.2))},[1.5,2.2]),I=Pe(16777215,{map:$t,roughness:1,side:Ie}),R=48,j=64,tt=new mn(1,1,R,j);tt.rotateX(-Math.PI/2);const lt=new ie(tt,I);lt.castShadow=lt.receiveShadow=!0,lt.frustumCulled=!1,mt.add(lt);const ot=Float32Array.from(tt.attributes.position.array),Rt=$t.clone();Rt.repeat.set(1.2,.6),Rt.needsUpdate=!0;const Ct=Zt(mt,J.width-.12,.1,.42,Pe(16777215,{map:Rt,roughness:1}),0,gt+.05,J.length/2-.32,.04),Wt=Float32Array.from(tt.attributes.uv.array);function Xt(G,Q,ft){const Ft=tt.attributes.position,Mt=tt.attributes.uv,vt=J.width/2-.02;for(let dt=0;dt<Ft.count;dt++){const ee=ot[dt*3],le=ot[dt*3+2],me=ee*2*vt,se=Q+(le+.5)*(ft-Q),Vt=.012*Math.sin(me*9+se*5)*.5+.006*Math.sin(se*17+me*3);let ve=Math.max(gt+.04,G(me,se))+Vt+.012;const he=Math.max(0,(Math.abs(ee)-.43)/.07);ve-=he*he*.14;const un=Math.max(0,(le-.46)/.04);ve-=un*.06,Ft.setXYZ(dt,me,ve,se),Mt.setXY(dt,Wt[dt*2]+Math.sign(ee)*he*he*.14/(2*vt),Wt[dt*2+1]-un*.06/(ft-Q))}Mt.needsUpdate=!0,Ft.needsUpdate=!0,tt.computeVertexNormals(),lt.visible=!0,Ct.visible=!1}function St(){lt.visible=!1,Ct.visible=!0}St();const It=-1,qt=new de;qt.position.set(mt.position.x+It*(J.width/2+.32),0,-n/2+.32),a.add(qt),Zt(qt,.5,.5,.46,d,0,.25,0,.015),Zt(qt,.54,.04,.5,h,0,.52,0,.01),Zt(qt,.4,.14,.02,h,0,.36,.235);const Yt=new L(qt.position.x,.54,qt.position.z),Nt=new L(mt.position.x+It*(J.width/2+.3),0,mt.position.z+.55),jt=Ce.desk,V=new de;V.position.set(-e/2+jt.depth/2+.06,0,_.left.iz-.25),V.rotation.y=Math.PI/2,a.add(V),Zt(V,jt.width,.04,jt.depth,d,0,jt.height-.02,0,.01);for(const G of[-1,1])for(const Q of[-1,1])Zt(V,.045,jt.height-.04,.045,h,G*(jt.width/2-.045),(jt.height-.04)/2,Q*(jt.depth/2-.045));Zt(V,.26,.035,.19,Pe(5208714),.28,jt.height+.018,-.06,.005),Zt(V,.21,.028,.16,Pe(12082248),.27,jt.height+.05,-.06,.005);const bt=-.33,Lt=new ie(new on(.06,.08,.03,16),h);Lt.position.set(bt,jt.height+.015,-.1),V.add(Lt);const Ht=new ie(new on(.012,.012,.24,8),h);Ht.position.set(bt,jt.height+.14,-.1),V.add(Ht);const yt=Pe(16178346,{emissive:16758880,emissiveIntensity:1.4,side:Ie}),ht=new ie(new on(.07,.11,.14,20,1,!0),yt);ht.position.set(bt,jt.height+.3,-.1),V.add(ht);const Dt=Ce.chair,Qt=new de;Qt.position.set(V.position.x+jt.depth/2+.3,0,V.position.z),Qt.rotation.y=-Math.PI/2,a.add(Qt),Zt(Qt,Dt.width,.035,Dt.depth,d,0,Dt.seat-.0175,0,.01);for(const G of[-1,1])for(const Q of[-1,1]){const ft=Q<0?Dt.back:Dt.seat-.035;Zt(Qt,.035,ft,.035,h,G*(Dt.width/2-.025),ft/2,Q*(Dt.depth/2-.025))}Zt(Qt,Dt.width-.04,.1,.03,d,0,Dt.back-.07,-Dt.depth/2+.025,.01),Zt(Qt,Dt.width-.04,.07,.03,d,0,Dt.seat+.12,-Dt.depth/2+.025,.01);const z=new de;z.position.set(-e/2+.62,0,-n/2+.2),a.add(z),Zt(z,.7,1,.03,d,0,.5,-.135);for(const G of[-1,1])Zt(z,.04,1,.3,d,G*.33,.5,0);for(let G=0;G<4;G++)Zt(z,.7,.04,.3,d,0,.04+G*.31,0);for(let G=0;G<3;G++)for(let Q=0;Q<5;Q++){const ft=.18+We()*.07;Zt(z,.07,ft,.2,Pe([9194044,5074810,13214282,6257226][(Q+G)%4]),-.22+Q*.1,.06+G*.31+ft/2,0)}const H=new de;H.position.set(_.front.ix+.05,0,n/2-.27),a.add(H),Zt(H,.8,.42,.4,d,0,.21,0,.015),Zt(H,.84,.04,.44,h,0,.44,0,.01);const $=new ie(new on(.1,.08,.16,16),Pe(12085832));$.position.set(H.position.x+.22,.54,H.position.z),a.add($);const pt=Pe(6130250);for(let G=0;G<7;G++){const Q=new ie(new Nn(.08,10,8),pt),ft=G*.9;Q.scale.set(.5,1.6,.3),Q.position.set($.position.x+Math.cos(ft)*.05,.72+G%3*.04,$.position.z+Math.sin(ft)*.05),Q.rotation.set(Math.sin(ft)*.5,ft,Math.cos(ft)*.5),a.add(Q)}const xt=new Mi(new Ni({map:S,color:16756816,transparent:!0,opacity:.55,blending:wn,depthWrite:!1}));xt.position.set(bt,jt.height+.28,-.1),xt.scale.setScalar(.6),V.add(xt);const Gt=new de;Gt.position.set(qt.position.x,1.2,-n/2),a.add(Gt),Zt(Gt,.1,.16,.03,h,0,0,.015,.01),Zt(Gt,.025,.025,.16,h,0,0,.09);const ne=new ie(new on(.07,.11,.14,20,1,!0),yt);ne.position.set(0,.06,.18),Gt.add(ne);const ae=new Mi(xt.material);ae.position.set(0,.05,.22),ae.scale.setScalar(.7),Gt.add(ae);const Kt=new de;Kt.position.set(0,i+.55,.5),a.add(Kt),Zt(Kt,.015,.4,.015,h,0,-.22,0);const ze=new ie(new on(.08,.18,.16,20,1,!0),yt);ze.position.y=-.48,Kt.add(ze);const Se=new Mi(xt.material);Se.position.y=-.52,Se.scale.setScalar(.8),Kt.add(Se);const ye=(G,Q,ft,Ft,Mt,vt,dt)=>{const ee=dt(),le=new de;le.position.set(G,Q,ft),le.rotation.y=Ft,a.add(le),Zt(le,Mt+.08,vt+.08,.04,h,0,0,.02,.01),Zt(le,Mt,vt,.01,Pe(16183264),0,0,.042);const me=new ie(new mn(Mt-.1,vt-.1),Pe(16777215,{map:ee,emissive:16777215,emissiveMap:ee,emissiveIntensity:.18,roughness:.9}));me.position.z=.049,le.add(me)};ye(mt.position.x,1.55,-n/2,0,.8,.62,qa.sunsetLighthouse),ye(z.position.x,1.55,-n/2,0,.76,.58,qa.palmBeach),ye(e/2,1.45,-n/2+.62,-Math.PI/2,.7,.54,qa.skippingStones);const Be=new Es(16765600,7,4.2,1.2);Be.position.set(0,i-.15,.3),a.add(Be);const Ge=new Es(16763024,3,3.2,1.3);Ge.position.set(.3,1.5,-1),a.add(Ge);const Je=new Es(16758880,2.2,2.4,1.5);Je.position.set(V.position.x+.1,jt.height+.35,V.position.z-bt),a.add(Je),a.updateMatrixWorld(!0);const Qe=a.matrixWorld.clone(),tn=Qe.clone().invert(),an=a.getWorldPosition(new L),en=G=>G.clone().applyMatrix4(Qe),Xn=new L,P=G=>Xn.copy(G).applyMatrix4(tn),q=[{x:mt.position.x,z:mt.position.z,hx:J.width/2,hz:J.length/2},{x:qt.position.x,z:qt.position.z,hx:.27,hz:.25},{x:V.position.x,z:V.position.z,hx:jt.depth/2,hz:jt.width/2},{x:Qt.position.x,z:Qt.position.z,hx:Dt.depth/2,hz:Dt.width/2},{x:z.position.x,z:z.position.z,hx:.35,hz:.16},{x:H.position.x,z:H.position.z,hx:.42,hz:.22}],et=new L;function nt(G,Q,ft,Ft){const Mt=P(et.set(ft,an.y,Ft)),vt=Ce.child.radius;return Math.abs(Mt.x)>e/2-vt-.05||Math.abs(Mt.z)>n/2-vt-.06?!1:!q.some(dt=>Math.abs(Mt.x-dt.x)<dt.hx+vt&&Math.abs(Mt.z-dt.z)<dt.hz+vt)}function Y(G){const Q=P(G);Q.x=oe.clamp(Q.x,-e/2+.16,e/2-.16),Q.z=oe.clamp(Q.z,-n/2+.16,n/2-.16);const ft=Math.min(i+.3,o(Q.x)-.3);return Q.y=oe.clamp(Q.y,.25,Math.max(i-.25,ft)),G.copy(Q).applyMatrix4(Qe)}function Tt(G){const Q=G==="dusk";Be.intensity=Q?9:7,Ge.intensity=Q?4:3,ue.visible=!Q}return{room:a,bed:mt,mattress:Pt,pillow:Jt,quilt:lt,chair:Qt,desk:V,nightstand:qt,bedSide:It,chairSide:.5,yaw:l,windows:N,glassM:C,toWorld:en,toLocal:G=>G.clone().applyMatrix4(tn),setTime:Tt,drapeQuilt:Xt,foldQuilt:St,canWalk:nt,clampCamera:Y,jumpV:3.6,setDoor:ce,get doorOpen(){return Ot},getTerrainHeight:()=>an.y,hatAnchor:en(Yt),sandalAnchor:en(Nt),entry:en(new L(B+.15,0,n/2-.8)),exit:en(new L(B,0,n/2-.3))}}const vo=["Root","Pelvis","Spine","Chest","Neck","Head","UpperArmL","ForearmL","HandL","UpperArmR","ForearmR","HandR","ThighL","ShinL","FootL","ThighR","ShinR","FootR"],Ka=new De,py=new De,my=new L(0,1,0),gy=new ln,xy=new L,Lo={slope:.3136,offset:.791,cut:-.008};function _y(s,t,e){return t>Lo.slope*e+Lo.offset+Lo.cut||t>.72&&Math.hypot(s,e)>.165}class ru{constructor(t){this.model=t.scene,this.model.scale.setScalar(Ce.child.modelScale),this.bones={},this.meshes=[],this.model.traverse(n=>{if(n.isBone&&(this.bones[n.name]=n),n.isSkinnedMesh&&n.name==="HairCrown"){this.crown=n,n.visible=!1,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;return}n.isSkinnedMesh&&(this.meshes.push(n),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1)});for(const n of vo)if(!this.bones[n])throw new Error("缺少骨骼 "+n);this.body=this.meshes.reduce((n,i)=>n.geometry.attributes.position.count>i.geometry.attributes.position.count?n:i),this.model.updateMatrixWorld(!0);const e=this.model.getWorldQuaternion(new De).invert();this.rest={};for(const n of vo){const i=this.bones[n],r=i.getWorldQuaternion(new De).premultiply(e);this.rest[n]={q:i.quaternion.clone(),p:i.position.clone(),s:i.scale.clone(),w:r,wi:r.clone().invert()}}this.restPos={};for(const n of vo)this.restPos[n]=this.bones[n].getWorldPosition(new L);this.clips=Object.fromEntries(t.animations.map(n=>[n.name,n])),this.splitHat(),this.buildSamples()}splitHat(){const t=this.body.geometry,e=t.attributes.position,n=t.index.array,i=[],r=[],o=new Set(this.crown?.userData.hide||[]);for(let a=0;a<n.length;a+=3){let l=0,c=0,h=0;for(let u=0;u<3;u++){const d=n[a+u];l+=e.getX(d),c+=e.getY(d),h+=e.getZ(d)}_y(l/3,c/3,h/3)?i.push(n[a],n[a+1],n[a+2]):o.has(a/3)||r.push(n[a],n[a+1],n[a+2])}this.fullIndex=t.index,this.hatlessIndex=new Fe(new n.constructor(r),1),this.hatTris=i,this.bodyVerts=new Set(r)}setHat(t){this.body.geometry.setIndex(t?this.fullIndex:this.hatlessIndex),this.crown&&(this.crown.visible=!t)}buildSamples(){this.samples=[];for(const t of this.meshes){const e=t.geometry,n=e.attributes.skinIndex,i=e.attributes.skinWeight,r=Math.max(1,Math.floor(e.attributes.position.count/2500));for(let o=0;o<e.attributes.position.count;o+=r){let a=0,l=-1;for(let h=0;h<4;h++){const u=i.getComponent(o,h);u>l&&(l=u,a=n.getComponent(o,h))}const c=t===this.body&&!this.bodyVerts.has(o);this.samples.push({m:t,i:o,bone:t.skeleton.bones[a].name,hat:c})}}}points(t=null,e=!0){this.model.updateMatrixWorld(!0);for(const i of this.meshes)i.skeleton.update();const n=[];for(const i of this.samples){if(i.hat&&!e||t&&!t(i.bone))continue;const r=new L;i.m.getVertexPosition(i.i,r),i.m.localToWorld(r),r.bone=i.bone,n.push(r)}if(!e&&this.crown&&(!t||t("Head"))){const i=this.crown.geometry.attributes.position;this.crown.skeleton.update();for(let r=0;r<i.count;r+=23){const o=new L;this.crown.getVertexPosition(r,o),this.crown.localToWorld(o),o.bone="Head",n.push(o)}}return n}reset(){for(const t of vo){const e=this.bones[t],n=this.rest[t];e.quaternion.copy(n.q),e.position.copy(n.p),e.scale.copy(n.s)}}rot(t,e=0,n=0,i=0,r=0){if(!e&&!n&&!i&&!r)return;const o=this.rest[t];Ka.setFromEuler(gy.set(e,n,i,"YXZ")),r&&Ka.multiply(py.setFromAxisAngle(my,r));const a=o.wi.clone().multiply(Ka).multiply(o.w);this.bones[t].quaternion.multiply(a)}pelvisOffset(t,e,n){const i=Ce.child.modelScale;this.bones.Pelvis.position.copy(this.rest.Pelvis.p).add(xy.set(t/i,e/i,n/i))}applyPose(t){if(this.reset(),!!t)for(const[e,n]of Object.entries(t))e==="offset"?this.pelvisOffset(...n):this.rot(e,n[0],n[1],n[2],n[3]||0)}bonePos(t,e=new L){return this.bones[t].getWorldPosition(e)}}function ni(s,t,e){const n={};for(const i of new Set([...Object.keys(s),...Object.keys(t)])){const r=s[i]||[0,0,0],o=t[i]||[0,0,0];n[i]=[r[0]+(o[0]-r[0])*e,r[1]+(o[1]-r[1])*e,r[2]+(o[2]-r[2])*e],(r[3]||o[3])&&(n[i][3]=(r[3]||0)+((o[3]||0)-(r[3]||0))*e)}return n}function Xe(s,t,e=0,n=0,i=0){return s[t+"L"]=[e,n,i],s[t+"R"]=[e,-n,-i],s}function bf(s){s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>",fe.lights_physical_fragment.replace("float specularIntensityFactor = specularIntensity;","float specularIntensityFactor = specularIntensity * texelRoughness.r;").replace("material.sheenColor = sheenColor;","material.sheenColor = sheenColor * texelRoughness.b * mix(vec3(1.0), diffuseColor.rgb * 1.6, 0.55);"))}function ou(s,{sheen:t=15905946,sheenRoughness:e=.88,normal:n=.45}={}){const i=new Un({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:1,metalness:0,specularIntensity:1,clearcoat:0,sheen:1,sheenRoughness:e,sheenColor:new kt(t),envMapIntensity:.28,side:s.side,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest});return i.normalScale.set(n,n),i.map&&(i.map.anisotropy=4),i.onBeforeCompile=bf,i.customProgramCacheKey=()=>"boy-matte-v7",i}function au(s){const t=s.clone();return t.onBeforeCompile=bf,t.customProgramCacheKey=()=>"boy-matte-v7",t}function vy(s){const t=new Un({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughness:.76,metalness:0,specularIntensity:.3,clearcoat:0,sheen:.1,sheenRoughness:.85,sheenColor:new kt(13146736),envMapIntensity:.28,side:s.side});return t.normalScale.set(.45,.45),t}const ta=Ce.child.modelScale,Li=.1204*ta,qi=.1131*ta,ko=.305*ta,Ho=.072*ta,ar=Math.PI*2,sn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),re=(s,t,e)=>s+(t-s)*e,wf=s=>re(.6,.36,s),cu=s=>re(.34,.64,s);function Tf(s,t){const e=(Li+qi)*.996,n=Math.min(Math.max(Math.hypot(s,t),.07),e),i=Math.atan2(s,t),r=Math.acos(Math.min(1,Math.max(-1,(Li*Li+n*n-qi*qi)/(2*Li*n)))),o=Math.acos(Math.min(1,Math.max(-1,(Li*Li+qi*qi-n*n)/(2*Li*qi)))),a=-(i+r),l=Math.PI-o;return{thigh:a,knee:l}}function Ef(s,t,e,n,i,r=0){const{thigh:o,knee:a}=Tf(e,n),l=s.Pelvis?s.Pelvis[0]:0,c=t==="L"?1:-1;s["Thigh"+t]=[o-l,0,r*c],s["Shin"+t]=[a,0,0],s["Foot"+t]=[-(o+a)+i,0,-r*c]}function yy(s,t,e,n){if(s<t){const f=s/t,p=e*(.5-f),x=(1-sn(f/.18))*re(-.14,-.08,n),g=sn((f-re(.62,.5,n))/re(.38,.5,n));return{z:p,lift:g*re(.008,.03,n),pitch:x+g*re(.26,.6,n)}}const i=(s-t)/(1-t),r=e*(-.5+sn(i)),o=Math.sin(Math.PI*Math.pow(i,.8))*.012+.006*(1-sn(i/.3)),a=re(.26,-.14,sn((i-.1)/.85)),l=e*(-.5+sn((i-.15)/.75))+.05*Math.sin(Math.PI*sn((i-.35)/.65)),c=Math.sin(Math.PI*Math.min(1,i/.62)),h=Math.sin(Math.PI*sn((i-.3)/.7)),u=.03*(1-sn(i/.25))+Math.max(c*.105,h*.09),d=re(.6,-.08,sn((i-.35)/.6))+c*.25;return{z:re(r,l,n),lift:re(o,u,n),pitch:re(a,d,n)}}function Sl(s,t,e,n=0,i=null){const r={},o=n,a=wf(o),l=t*a,c=e,h={},u={};for(const[E,w]of[["L",0],["R",.5]]){const S=yy((s+w)%1,a,l,o);u[E]=S;const C=S.z*c,A=i?typeof i=="function"?i(E,C):i[E]:0;h[E]=Math.max(-.01,Math.min(.01,A))*.3}const d=Math.min(0,h.L,h.R),f=Math.cos((s-a*.5)*ar*2),p=(Li+qi)*.99;let x=0;for(const[E,w]of[["L",0],["R",.5]]){if((s+w)%1>=a)continue;const S=u[E].z*c;x=Math.max(x,ko-Ho-Math.sqrt(Math.max(0,p*p-S*S)))}const g=-Math.min(.018,Math.max(.002,x)),m=-.022*f,_=d+re(g,-.026+m,o)*c,M=Math.cos((s-a*.5)*ar)*re(.01,.006,o)*c;r.offset=[M,_,0];const y=Math.cos(s*ar)*re(.07,.2,o)*c,b=re(.045,.3,o)*c,T=Math.cos((s-a*.5)*ar)*re(.02,.03,o)*c;r.Pelvis=[b*.45,-y*re(1,.55,o),T],r.Spine=[b*.35,y*re(.9,.6,o),-T*.6],r.Chest=[b*.2+f*.012*o*c,y*re(.9,.85,o),-T*.4],r.Neck=[-b*.25,-y*.45,0],r.Head=[-b*.3-f*.02*o*c,-y*.4,0];for(const[E,w,S]of[["L",0,1],["R",.5,-1]]){const C=(s+w)%1,A=u[E],N=A.z*c,k=A.lift*c,B=A.pitch*c,O=ko+_-Ho-k-h[E];if(Ef(r,E,N,O,B,.02*c),o>0&&C>=a){const X=(C-a)/(1-a),K=o*c*sn(X/.22)*(1-sn((X-.72)/.28)),rt=re(.5,-1.2,sn((X-.08)/.62)),_t=.35+1.13*Math.sin(Math.PI*Math.min(1,X*1.05+.08)),At=r.Pelvis[0],Z=r["Thigh"+E],st=r["Shin"+E],wt=r["Foot"+E],Bt=re(Z[0]+At,rt,K),Ot=re(st[0],Math.min(1.48,_t),K);Z[0]=Bt-At,st[0]=Ot,wt[0]=-(Bt+Ot)+B}const F=Math.cos(C*ar-re(.35,.25,o)),D=re(.31,.78,o)*c,W=re(0,.05,o)*c;r["UpperArm"+E]=[F*D+W-b*re(1,.2,o),0,re(-.14,-.02,o)*S];const it=re(.22+.04*-F,1.4+.12*-F,o);r["Forearm"+E]=[-re(.1,it,c),0,-re(0,.18,o)*S*c],r["Hand"+E]=[re(.02,.05,o)*c,0,0]}return r}function My(s,t,e=0){const n={},i=1-sn(s/.12),r=sn(s/.16),o=sn(-t/4),a=r*(1-o*.55);n.offset=[0,.01*i,0],n.Pelvis=[re(-.06,.08,r),0,0],n.Spine=[re(-.06,.06,r)+e*.05,0,0],n.Chest=[re(-.05,.02,r),0,0],n.Neck=[-.05,0,0],n.Head=[re(-.12,-.04,o),0,0];const l=n.Pelvis[0];n.ThighL=[re(-.05,-1.15,a)-l,0,.08*r],n.ShinL=[re(.08,1.45,a),0,0],n.FootL=[re(.55,.3,a),0,0],n.ThighR=[re(.1,-.15,a)-l,0,-.08*r],n.ShinR=[re(.08,1.25,a),0,0],n.FootR=[re(.6,.45,a),0,0];const c=r*(1-o*.3);return n.UpperArmL=[re(-.7,-.45,r),0,re(.2,.55,c)],n.UpperArmR=[re(-.7,-.22,r),0,-re(.2,.6,c)],n.ForearmL=[-.75,0,.35*c],n.ForearmR=[-.6,0,-.4*c],n.HandL=[0,0,.1],n.HandR=[0,0,-.1],n}function Sy(s){const t={},e=.075*s;t.offset=[0,-e,0],t.Pelvis=[.12*s,0,0],t.Spine=[.14*s,0,0],t.Chest=[.06*s,0,0],t.Neck=[-.1*s,0,0],t.Head=[-.1*s,0,0];for(const[n,i]of[["L",1],["R",-1]])Ef(t,n,.01*s,ko-e-Ho,0,.05*s),t["UpperArm"+n]=[-.25*s,0,re(-.12,.3,s)*i],t["Forearm"+n]=[-re(.08,.45,s),0,0];return t}function by(s,t,e){if(Math.abs(t)<.01&&Math.abs(e)<.01)return s;t=Math.max(-.02,Math.min(.02,t)),e=Math.max(-.02,Math.min(.02,e));const n=Math.min(0,t,e);s.offset=[0,n,0];for(const[i,r]of[["L",t],["R",e]]){const{thigh:o,knee:a}=Tf(0,ko+n-Ho-r);s["Thigh"+i]=[o,0,0],s["Shin"+i]=[a,0,0],s["Foot"+i]=[-(o+a),0,0]}return s}function Vo(s){const t=Math.sin(s*1.8);return{Spine:[t*.012,0,0],Chest:[t*.01,0,0],Head:[0,Math.sin(s*.37)*.12,0],UpperArmL:[0,0,-.12+t*.01],UpperArmR:[0,0,.12-t*.01],ForearmL:[-.08,0,0],ForearmR:[-.08,0,0]}}function wy(s,t=1){const e=Vo(s),n=Math.sin(s*1.6),i=7,r=Math.floor(s/i),o=s%i/i,a=Math.sin(r*12.9898)*43758.5453,l=a-Math.floor(a),c=l<.5?1:-1,h=sn(Math.min(1,Math.max(0,(o-.15)/.15)))*(1-sn(Math.min(1,Math.max(0,(o-.6)/.18)))),u=c*(.35+l*.25)*h*t,d=(l>.6?-.1:.06)*h*t;return e.Spine=[n*.018,u*.12,Math.sin(s*.5)*.012],e.Chest=[-n*.03,u*.2,0],e.Neck=[n*.01,u*.3,0],e.Head=[d+n*.01,u*.5+Math.sin(s*.37)*.05,c*.06*h*t],e.UpperArmL=[n*.015,0,-.12+n*.02],e.UpperArmR=[n*.015,0,.12-n*.02],e}const Ty=5,Ey=14;class bl{static async create(t){const[e,n,i,r,o,a]=await Promise.all([Co("straw_hat_boy_rigged"),Co("character_barefoot_welded"),Co("sandals_pair_opt"),Xa("straw_hat_boy_sleeping_basecolor.png"),Xa("straw_hat_boy_sleeping_normal.png",!1),Xa("straw_hat_boy_sleeping_rm.png",!1)]);return new bl(t,{shod:e,bare:n,sandals:i,sleepMap:r,sleepNormal:o,sleepRM:a})}constructor(t,e){this.scene=t,this.root=new de,this.root.name="boy",this.pivot=new de,this.root.add(this.pivot),t.add(this.root),this.shod=new ru(e.shod),this.bare=new ru(e.bare);for(const r of[this.shod,this.bare]){for(const o of r.meshes)o.material=ou(o.material);r.crown&&(r.crown.material=ou(r.crown.material,{sheen:12089936,sheenRoughness:.8,normal:.7})),this.pivot.add(r.model)}this.rig=this.shod,this.bare.model.visible=!1,this.awakeMaterial=this.bare.body.material,this.sleepMaterial=au(this.awakeMaterial),this.sleepMaterial.name="sleepMaterial",this.sleepMaterial.map=e.sleepMap,this.sleepMaterial.normalMap=e.sleepNormal,this.sleepMaterial.roughnessMap=e.sleepRM,this.sleepMaterial.needsUpdate=!0,this.hatProp=this.makeHatProp(),t.add(this.hatProp),this.sandals=e.sandals.scene;const n=new Wn().setFromObject(this.sandals),i=n.max.z-n.min.z;this.sandals.scale.setScalar(.19/i),this.sandals.traverse(r=>{r.isMesh&&(r.material=vy(r.material),r.castShadow=r.receiveShadow=!0)}),this.sandals.visible=!1,t.add(this.sandals),this.position=new L,this.yaw=0,this.speed=0,this.phase=0,this.gaitAmt=0,this.jog=0,this.locked=!1,this.pose={},this.override=null,this.onStep=null,this.time=0,this.stride=cu(0),this.resetJump()}makeHatProp(){const t=this.shod.body.geometry,e=Ce.child.modelScale,n=this.shod.hatTris,i=new Map,r=[],o=[],a=[],l=[];for(const x of n){let g=i.get(x);g===void 0&&(g=r.length/3,i.set(x,g),r.push(t.attributes.position.getX(x)*e,t.attributes.position.getY(x)*e,t.attributes.position.getZ(x)*e),o.push(t.attributes.normal.getX(x),t.attributes.normal.getY(x),t.attributes.normal.getZ(x)),a.push(t.attributes.uv.getX(x),t.attributes.uv.getY(x))),l.push(g)}const c=new Oe;c.setAttribute("position",new xe(r,3)),c.setAttribute("normal",new xe(o,3)),c.setAttribute("uv",new xe(a,2)),c.setIndex(l),c.rotateX(Math.atan(Lo.slope)),c.computeBoundingBox();const h=c.boundingBox,u=h.getCenter(new L);c.translate(-u.x,-h.min.y,-u.z);const d=au(this.shod.body.material);d.side=Ie;const f=new ie(c,d);f.castShadow=f.receiveShadow=!0;const p=new ie(new Zo(.15*e,32).rotateX(Math.PI/2),new qe({color:9071168,roughness:1,side:Ie}));return p.position.y=.012,f.add(p),f.visible=!1,f}setBarefoot(t){const e=t?this.bare:this.shod;e!==this.rig&&(this.rig.model.visible=!1,e.model.visible=!0,this.rig=e,this.rig.applyPose(this.pose))}setHatWorn(t){this.bare.setHat(t),this.shod.setHat(t),this.hatOn=t,this.rig&&this.pose&&this.rig.applyPose(this.pose)}setEyesClosed(t){this.bare.body.material=t?this.sleepMaterial:this.awakeMaterial}get hatWorn(){return this.hatOn!==!1}setPose(t){this.pose=t,this.rig.applyPose(t)}place(t,e,n,i=this.yaw){this.position.set(t,e,n),this.yaw=i,this.resetJump(),this.root.position.copy(this.position),this.root.rotation.set(0,i,0),this.pivot.position.set(0,0,0),this.pivot.rotation.set(0,0,0),this.root.updateMatrixWorld(!0)}jump(){this.locked||(this.jumpBuffer=.1)}get airborne(){return this.air}resetJump(){this.air=!1,this.vy=0,this.airT=0,this.landT=1,this.jumpBuffer=0,this.coyote=.1,this.airBlend=0,this.groundY=this.position.y,this.takeoff=this.position.y}update(t,e,n,i){if(this.time+=t,this.locked)return;const r=Math.min(1,e.length()),o=r>.05?i?2.05:.95*Math.max(.5,Math.min(1,r/.6)):0;if(this.air?o?this.speed+=(Math.max(o,1.3)-this.speed)*(1-Math.exp(-t*5)):this.speed*=Math.exp(-t*4):(this.speed+=(o-this.speed)*(1-Math.exp(-t*(o>this.speed?7:9))),this.speed<.02&&!o&&(this.speed=0)),o){let g=Math.atan2(e.x,e.z)-this.yaw;g=Math.atan2(Math.sin(g),Math.cos(g)),this.yaw+=g*(1-Math.exp(-t*(this.air?5:11)))}const a=i&&o?1:0;this.air||(this.jog+=(a-this.jog)*(1-Math.exp(-t*(a?6:5)))),this.stride=cu(this.jog);const l=this.speed*t;if(l>0){const{x,z:g}=this.position;let m=0;const _=n.slideAround?.(x,g,x+Math.sin(this.yaw)*l,g+Math.cos(this.yaw)*l);_&&(this.air&&n.canAir?n.canAir(x,g,_[0],_[1],this.position.y,this.takeoff):n.canWalk(x,g,_[0],_[1]))&&(m=l,this.position.x=_[0],this.position.z=_[1]);for(const M of m?[]:[0,.5,-.5,1,-1,1.35,-1.35]){const v=l*Math.cos(M*.6),y=Math.sin(this.yaw+M),b=Math.cos(this.yaw+M),T=x+y*v,E=g+b*v;if(this.air&&n.canAir?n.canAir(x,g,T,E,this.position.y,this.takeoff):n.canWalk(x,g,T,E)&&(!this.air||n.getTerrainHeight(T,E)<this.position.y+.12)){m=v,this.position.x=T,this.position.z=E;break}}if(this.blocked=m===0,this.blocked&&(this.speed*=.8),!this.air){const M=this.phase;this.phase=(this.phase+m/this.stride)%1,(M<.5&&this.phase>=.5||this.phase<M)&&this.onStep?.(this.phase<M?"L":"R")}}let c=n.getTerrainHeight(this.position.x,this.position.z);if(n.surfaceAt){const x=n.surfaceAt(this.position.x,this.position.z);Math.abs(x-c)<.3&&(c+=(x-c)*(1-oe.smoothstep(this.speed,.1,.6)))}if(!this.air&&n.isSand?.(this.position.x,this.position.z)&&n.surfaceAt){let x=c;const g=Math.cos(this.yaw),m=Math.sin(this.yaw);for(const _ of[-.07,.07])x=Math.max(x,n.surfaceAt(this.position.x+g*_,this.position.z-m*_));c+=Math.min(.03,x-c)*.5}this.groundY=c,this.jumpBuffer>0&&this.coyote>0&&!this.override&&(this.air=!0,this.vy=n.jumpV||Ty,this.airT=0,this.jumpBuffer=0,this.coyote=0,this.takeoff=this.position.y,this.onJump?.()),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.air&&n.canAir&&c<this.position.y-.3&&(this.air=!0,this.vy=0,this.airT=.15,this.coyote=.1,this.takeoff=this.position.y),this.air?(this.airT+=t,this.coyote=Math.max(0,this.coyote-t),this.vy-=Ey*t,this.position.y+=this.vy*t,(this.vy<=0||this.position.y<c-.05)&&this.position.y<=c&&(this.position.y=c,this.air=!1,this.vy=0,this.landT=0,this.coyote=.1,n.onLanded?.(this.position.x,this.position.z,this.takeoff),this.onLand?.())):(this.coyote=.1,this.landT+=t,n.onGround?.(this.position.x,this.position.z),this.position.y+=(c-this.position.y)*Math.min(1,t*18),Math.abs(c-this.position.y)>.5&&(this.position.y=c)),this.root.position.copy(this.position),this.root.rotation.set(0,this.yaw,0),this.gaitAmt+=((this.speed>.05?Math.min(1,this.speed/.7):0)-this.gaitAmt)*(1-Math.exp(-t*8));const h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=n.surfaceAt||n.getTerrainHeight,f=(x,g)=>{const m=x==="L"?.07:-.07,_=d(this.position.x+h*g+u*m,this.position.z+u*g-h*m);return oe.clamp(_-this.position.y,-.05,.05)};this.idleT=this.speed>.05||this.override||this.air?0:(this.idleT||0)+t,this.lookAmt=(this.lookAmt||0)+((this.idleT>1.2?1:0)-(this.lookAmt||0))*Math.min(1,t*3);let p=by(wy(this.time,this.lookAmt),this.air?0:f("L",0),this.air?0:f("R",0));if(this.gaitAmt>.01&&(p=ni(p,Sl(this.phase,this.stride,this.gaitAmt,this.jog,this.air?null:f),Math.min(1,this.gaitAmt*2))),this.air&&(this.lastAir=My(this.airT,this.vy,this.gaitAmt)),this.airBlend+=((this.air?1:0)-this.airBlend)*(1-Math.exp(-t*(this.air?22:16))),this.lastAir&&this.airBlend>.01&&(p=ni(p,this.lastAir,this.airBlend)),!this.air&&this.landT<.3){const x=this.landT/.3,g=Math.sin(Math.min(1,x*3.5)*Math.PI/2)*(1-oe.smoothstep(x,.25,1));p=ni(p,Sy(g),Math.min(1,g*1.4)*(1-this.gaitAmt*.45))}this.override&&(p=this.override(p,t)||p),this.setPose(p)}}class Ay{constructor(t,e){this.camera=t,this.yaw=0,this.pitch=.32,this.dist=4.2,this.target=new L,this.fixed=null,this.clamp=null;let n=null;e.addEventListener("pointerdown",r=>{if(n)return;const o=r.pointerType==="touch";if(!(o&&r.clientX<innerWidth*.5)&&(n={x:r.clientX,y:r.clientY,id:r.pointerId,k:o?1.2:1},o)){r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}}}),window.addEventListener("pointermove",r=>{!n||r.pointerId!==n.id||this.blockDrag||(this.yaw-=(r.clientX-n.x)*.006*n.k,this.pitch=oe.clamp(this.pitch+(r.clientY-n.y)*.005*n.k,-.1,1.35),n.x=r.clientX,n.y=r.clientY)});const i=r=>{n&&r.pointerId===n.id&&(n=null)};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),e.addEventListener("wheel",r=>{r.preventDefault(),this.dist=oe.clamp(this.dist*(1+Math.sign(r.deltaY)*.1),1.4,14)},{passive:!1})}follow(t,e,n=!1){if(this.fixed){this.camera.position.copy(this.fixed.pos),this.camera.lookAt(this.fixed.look);return}const i=n?1:1-Math.exp(-e*8);this.target.lerp(t,i);const r=(c,h)=>{const u=Math.cos(h);return new L(Math.sin(c)*u,Math.sin(h),Math.cos(c)*u)};let o=r(this.yaw,this.pitch),a=this.dist;if(this.occlude){const c=new L,h=x=>{for(let g=.05;g<this.dist+.08;g+=.08)if(c.copy(this.target).addScaledVector(x,Math.min(g,this.dist)),this.occlude(c,this.target))return Math.max(0,g-.2);return this.dist};a=h(o);const u=Math.min(1.8,this.dist);let d=0,f=0;if(a<u){let x=a;const g=[];for(const m of[.35,.7,1.05,1.4,1.8])for(const _ of[1,-1])g.push([m*_,0],[m*_,.3]);for(const m of[.3,.6,.9,1.1])g.push([0,m]);g.sort((m,_)=>Math.abs(m[0])+m[1]*1.2-Math.abs(_[0])-_[1]*1.2);for(const[m,_]of g){const M=h(r(this.yaw+m,Math.min(1.4,this.pitch+_)));if(M>x+.25&&(x=M,d=m,f=_,M>=u))break}}const p=this.avoid||(this.avoid={y:0,p:0});if(n)p.y=d,p.p=f;else{const x=1-Math.exp(-e*6);p.y+=(d-p.y)*x,p.p+=(f-p.p)*x}if((p.y||p.p)&&(o=r(this.yaw+p.y,Math.min(1.4,this.pitch+p.p)),a=h(o),a<.4&&(d!==p.y||f!==p.p))){const x=r(this.yaw+d,Math.min(1.4,this.pitch+f)),g=h(x);g>a&&(p.y=d,p.p=f,o=x,a=g)}}else this.avoid&&(this.avoid.y=this.avoid.p=0);n||this.cur==null||a<this.cur?this.cur=a:this.cur+=(a-this.cur)*Math.min(1,e*3);const l=o.multiplyScalar(Math.max(this.cur,.01)).add(this.target);if(this.clamp){const c=l.clone();this.clamp(l),this.occlude&&this.occlude(l,this.target)&&l.copy(c)}this.camera.position.copy(l),this.camera.lookAt(this.target)}forward(){return new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}}const Ry=Ce.child.modelScale,ur=Math.PI/180,cn=(s,t,e)=>new L(s,t,e),He=(s,t,e)=>s+(t-s)*e,Os=s=>Math.min(1,Math.max(0,s)),Af=s=>(s=Os(s),s*s*(3-2*s)),be={Pelvis:cn(0,.305,-.01),Spine:cn(0,.39,-.008),Chest:cn(0,.485,-.005),UpperArmR:cn(-.095,.56,-.01),ForearmR:cn(-.138,.455,-.016),HandR:cn(-.16,.36,-.006),ThighR:cn(-.062,.305,-.012),ShinR:cn(-.065,.185,-.022),FootR:cn(-.07,.072,-.024)};for(const s of Object.keys(be))be[s].multiplyScalar(Ry),s.endsWith("R")&&(be[s.slice(0,-1)+"L"]=cn(-be[s].x,be[s].y,be[s].z));const Za=s=>new De().setFromEuler(new ln(s[0],s[1],s[2],"YXZ")),Gi=s=>{const t=new ln().setFromQuaternion(s,"YXZ");return[t.x,t.y,t.z]};function lu(s,t){const e=s.clone().normalize();let n=t.clone().addScaledVector(e,-t.dot(e));n.lengthSq()<1e-8&&(n=cn(1,0,0).addScaledVector(e,-e.x)),n.normalize();const i=new L().crossVectors(n,e);return new De().setFromRotationMatrix(new te().makeBasis(n,e,i))}function hu(s,t,e,n){return lu(e,n).multiply(lu(s,t).invert())}function uu(s,t,e,n,i,r,o,a=null){const l=s.distanceTo(t),c=t.distanceTo(e),h=i.clone().sub(n),u=oe.clamp(h.length(),Math.abs(l-c)+.01,(l+c)*.995),d=h.normalize(),f=(l*l-c*c+u*u)/(2*u),p=Math.sqrt(Math.max(0,l*l-f*f)),x=r.clone().addScaledVector(d,-r.dot(d)).normalize(),g=n.clone().addScaledVector(d,f).addScaledVector(x,p),m=n.clone().addScaledVector(d,u),_=new L().crossVectors(d,x).normalize(),M=t.clone().sub(s).normalize(),v=e.clone().sub(t).normalize(),y=new L().crossVectors(M,o).normalize();let b=hu(M,y,g.clone().sub(n),_),T=hu(v,y,m.clone().sub(g),_);if(a){const E=(w,S,C)=>new De().setFromUnitVectors(w.clone().applyQuaternion(C),S.clone().normalize()).multiply(C);b=E(M,g.clone().sub(n),a),T=E(v,m.clone().sub(g),b)}return{q1:b,q2:T,mid:g,end:m}}const yo=[{p:0,knee:8,coil:10,lean:4,dip:2,spread:.02,stride:.03,r:[-.25,.42,-.05],l:[.22,.42,.05]},{p:.25,knee:13,coil:19,lean:7,dip:4,spread:.03,stride:.05,r:[-.28,.44,-.1],l:[.21,.47,.15]},{p:.5,knee:28,coil:42,lean:14,dip:9,spread:.05,stride:.08,r:[-.3,.46,-.2],l:[.14,.52,.27]},{p:.85,knee:62,coil:67,lean:26,dip:18,spread:.08,stride:.1,r:[-.3,.47,-.27],l:[.1,.54,.33]},{p:1,knee:66,coil:72,lean:28,dip:20,spread:.085,stride:.1,r:[-.29,.47,-.29],l:[.09,.54,.34]}];function wl(s){const t=Os(s);let e=0;for(;e<yo.length-2&&t>yo[e+1].p;)e++;const n=yo[e],i=yo[e+1],r=Os((t-n.p)/(i.p-n.p)),o={};for(const a of Object.keys(n))o[a]=Array.isArray(n[a])?n[a].map((l,c)=>He(l,i[a][c],r)):He(n[a],i[a],r);return o}const fu=50*ur;function Tl(s){const t={},e=s.coil*ur,n=s.lean*ur,i=s.dip*ur,r=be.ThighL.distanceTo(be.ShinL),o=be.ShinL.distanceTo(be.FootL),a=s.knee*ur,l=Math.sqrt(r*r+o*o+2*r*o*Math.cos(a)),c=be.ThighL.distanceTo(be.FootL),h=Math.max(0,c-Math.sqrt(Math.max(.01,l*l-s.stride*s.stride-s.spread*s.spread))),u=cn(s.shiftX||0,-h,s.shiftZ||0);t.offset=u.toArray();const d=[n*.3,-e*.35,0],f=[n*.4,-e*.35,i*.55],p=[n*.3,-e*.3,i*.45];t.Pelvis=d,t.Spine=f,t.Chest=p;const x=Za(d),g=x.clone().multiply(Za(f)),m=g.clone().multiply(Za(p)),_=be.Pelvis.clone().add(u),M=be.Spine.clone().sub(be.Pelvis).applyQuaternion(x).add(_),v=be.Chest.clone().sub(be.Spine).applyQuaternion(g).add(M),y=new De().setFromEuler(new ln(.06,0,0,"YXZ")),b=m.clone().invert().multiply(y),T=new De().slerp(b,.45);t.Neck=Gi(T),t.Head=Gi(T.clone().invert().multiply(b));for(const[E,w]of[["L",1],["R",-1]]){const S=be["Thigh"+E].clone().sub(be.Pelvis).applyQuaternion(x).add(_),C=be["Foot"+E].clone();C.x+=w*s.spread,C.z+=w*s.stride,E==="R"&&s.heel&&(C.y+=s.heel);const A=cn(w*.2,0,1),N=uu(be["Thigh"+E],be["Shin"+E],be["Foot"+E],S,C,A,cn(0,0,1));t["Thigh"+E]=Gi(x.clone().invert().multiply(N.q1)),t["Shin"+E]=Gi(N.q1.clone().invert().multiply(N.q2));const k=new De().setFromEuler(new ln(E==="R"&&s.heel?s.heel*8:0,w*.1,0,"YXZ"));t["Foot"+E]=Gi(N.q2.clone().invert().multiply(k))}for(const[E,w,S,C]of[["R",-1,s.r,s.rp||[-.7,.1,-.7]],["L",1,s.l,s.lp||[.5,-1,-.2]]]){const A=be["UpperArm"+E].clone().sub(be.Chest).applyQuaternion(m).add(v),N=cn(S[0],S[1]-h*(s.armDrop??.6),S[2]),k=uu(be["UpperArm"+E],be["Forearm"+E],be["Hand"+E],A,N,cn(...C),cn(0,0,-1),m);let O=m.clone().invert().clone().multiply(k.q1);const F=2*Math.acos(Math.min(1,Math.abs(O.w)));if(F>fu){O=new De().slerp(O,fu/F);const D=m.clone().multiply(O),W=be["Forearm"+E].clone().sub(be["UpperArm"+E]).applyQuaternion(D).add(A),it=be["Hand"+E].clone().sub(be["Forearm"+E]).normalize(),X=new De().setFromUnitVectors(it.applyQuaternion(D),k.end.clone().sub(W).normalize()).multiply(D);k.q1=D,k.q2=X}t["UpperArm"+E]=Gi(O),t["Forearm"+E]=Gi(k.q1.clone().invert().multiply(k.q2))}return t.HandR=s.handR||[0,0,0],t.HandL=[-.1,0,0],t}function du(s,t=0){const e=wl(s);e.shiftZ=-.03*Os(s),e.handR=[-.2-.12*s,-.8,.1];const n=Af((s-.65)/.3);if(n>0){const i=Math.sin(t*38)*.004*n,r=Math.sin(t*29+1)*.003*n;e.r=[e.r[0]+i,e.r[1]+r,e.r[2]],e.coil+=Math.sin(t*31)*.6*n}return Tl(e)}function pu(s){const t=Os(s),e=wl(s);return e.coil=He(2,-8,t),e.knee=He(10,34,t),e.lean=He(6,18,t),e.dip=He(2,12,t),e.shiftZ=He(.01,.05,t),e.r=[He(-.26,-.3,t),He(.44,.46,t),He(.12,.16,t)],e.rp=[-.3,-1,-.3],e.l=[.26,.48,He(.08,-.02,t)],e.handR=[.1,-.6,0],e.heel=.01*t,Tl(e)}function mu(s){const t=Os(s),e=wl(s),n=Af((t-.1)/.8);return e.coil=-He(6,45,n),e.knee=He(10,30,n),e.lean=He(6,20,n),e.dip=He(0,-6,n),e.shiftZ=He(.01,.07,n),e.r=[He(-.14,.16,n),He(.46,.5,n),He(.24,.3,n)],e.rp=[-.4,-1,.2],e.l=[He(.24,.24,n),He(.42,.44,n),He(.04,-.12,n)],e.handR=[He(.35,.25,n),0,0],e.heel=.025*n,Tl(e)}const gu={diameter:.055,thickness:.016};function Cy(){const s=new Nn(1,28,16),t=s.attributes.position,e=new Float32Array(t.count*3),n=new kt(10128508),i=new kt(7694944),r=new kt(12102554),o=new kt;for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),d=Math.atan2(u,c),f=1+.07*Math.sin(d*2+.4)+.04*Math.sin(d*3+1.7),p=Math.sign(h)*Math.pow(Math.abs(h),.8),x=gu.diameter/2;t.setXYZ(l,c*x*f,p*gu.thickness/2+8e-4*c,u*x*.84*f);const g=.5+.5*Math.sin(c*9.1+u*7.3+h*5)*Math.sin(u*13-c*4);o.copy(i).lerp(n,.55+.45*g).lerp(r,Math.max(0,h)*.25),e.set([o.r,o.g,o.b],l*3)}s.setAttribute("color",new Fe(e,3)),s.computeVertexNormals();const a=new ie(s,new qe({vertexColors:!0,roughness:.55,metalness:0}));return a.castShadow=!0,a.receiveShadow=!0,a}const Mo=9.8;function Py(s,t){const e=4.5+s*13.5,n=-.06+t*.34;return{speed:e,lift:n}}const xu=[.72,.9],jc=s=>s>=xu[0]&&s<=xu[1];function Ly(s,t,e,n,i,r,o=0){const{speed:a,lift:l}=Py(e,n),c=s.clone(),h=t.clone().multiplyScalar(a);h.y=a*l;const u=m=>(m+Math.sqrt(m*m+2*Mo*s.y))/Mo;if(o>0&&u(h.y)*a<o){const m=o/a;h.y=(.5*Mo*m*m-s.y)/m}const d=[c.clone()],f=[],p=1/120;let x=0,g=0;for(;g<8;){if(h.y-=Mo*p,c.addScaledVector(h,p),g+=p,c.y<=0){if(c.y=0,!i(c.x,c.z)){r?.("land",c.clone(),g,0);break}const m=Math.hypot(h.x,h.z),_=Math.atan2(-h.y,m),M=x===0&&o>0?Math.min(_,.22+n*.3):_,v=oe.clamp(1-(M-.14)/.5,0,1);if(m<3.8||v<=.02||x>=16||x===0&&e<.15){r?.("sink",c.clone(),g,m);break}x++,f.push(c.clone()),r?.("skip",c.clone(),g,m);const y=1-Math.min(1,Math.abs(n-.2)/.6),b=.55+.17*v+.12*y+(jc(e)?.035:0);h.x*=b,h.z*=b,h.y=.5+m*.09*(.6+.4*v)}d.push(c.clone())}return{path:d,hits:f,skips:x,time:g}}const Go=s=>1-Math.pow(1-oe.clamp(s,0,1),3);function Iy(){return new hn({uniforms:{uA:{value:0},uC:{value:new kt(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`})}function Dy(){return new hn({uniforms:{uA:{value:0},uS:{value:Math.random()*10},uC:{value:new kt(.85,.97,1)}},transparent:!0,depthWrite:!1,side:Ie,vertexShader:`uniform float uS; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position;
      float a=uv.x*6.2832; float sp=.6+.4*sin(a*9.+uS)*sin(a*5.+uS*2.);
      p.y*=mix(1., sp, uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA, uS; uniform vec3 uC; varying vec2 vUv;
      void main(){ float a=vUv.x*6.2832;
        float streak=.55+.45*sin(a*23.+uS);
        float al = (1.-vUv.y*.75)*streak*smoothstep(0.,.1,vUv.y);
        gl_FragColor=vec4(mix(uC, vec3(1.), vUv.y), al*uA);
        #include <colorspace_fragment>
      }`})}class Ny{constructor(t){this.scene=t,this.items=[],this.tex=Ur(),this.ringGeo=new Pr(.68,1,72).rotateX(-Math.PI/2),this.dropGeo=new Nn(.02,8,6),this.dropMat=new qe({color:14217471,emissive:8368328,emissiveIntensity:.6,roughness:.05,metalness:.2,transparent:!0,opacity:.85}),this.crownGeo=new on(1,.5,1,48,4,!0).translate(0,.5,0),this.foamGeo=new mn(1,1).rotateX(-Math.PI/2),this.colGeo=new on(.35,1,1,24,4,!0).translate(0,.5,0),this.tint=new kt(1,1,1)}add(t,e,n,i=0,r=!1){return t.visible=!1,this.scene.add(t),this.items.push({o:t,t:-i,life:e,f:n,keep:r}),t}ring(t,e,n=0,i=2,r=1){const o=new ie(this.ringGeo,Iy());o.material.uniforms.uC.value.copy(this.tint),o.position.set(t.x,.02,t.z),o.renderOrder=3,this.add(o,i,a=>{const l=.1+e*(1-Math.pow(1-a,2.2));o.scale.set(l,1,l),o.material.uniforms.uA.value=r*Math.pow(1-a,1.3)*Math.min(1,a*10)},n)}crown(t,e,n,i,r,o=0,a=this.crownGeo){const l=new ie(a,Dy());l.material.uniforms.uC.value.copy(this.tint).multiply(new kt(.75,.92,1)),l.position.set(t.x,0,t.z),l.renderOrder=4,this.add(l,r,c=>{const h=e+(n-e)*Go(c);l.scale.set(h,i*Math.sin(Math.min(1,c*1.15)*Math.PI)+.001,h),l.material.uniforms.uA.value=.85*(1-c*c)},o)}drops(t,e,n,i,r,o,a=.9,l=1){const c=new Zn(this.dropGeo,this.dropMat,e);c.frustumCulled=!1;const h=Array.from({length:e},()=>{const d=Math.random()*Math.PI*2,f=n*(.3+Math.random());return{v:new L(Math.cos(d)*f+r.x*o*Math.random(),i*(.5+Math.random()*.8),Math.sin(d)*f+r.z*o*Math.random()),s:l*(.5+Math.random())}}),u=new te;this.add(c,a,d=>{const f=d*a;h.forEach((p,x)=>{const g=p.v.y*f-4.9*f*f,m=g<0?0:p.s*(1-d*d);u.makeScale(m,m*1.5,m).setPosition(t.x+p.v.x*f,Math.max(0,g),t.z+p.v.z*f),c.setMatrixAt(x,u)}),c.instanceMatrix.needsUpdate=!0},0,!0)}mist(t,e,n){const i=new Mi(new Ni({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1,opacity:0}));i.position.set(t.x,.15,t.z),this.add(i,n,r=>{i.scale.setScalar(e*(.5+r)),i.position.y=.12+r*.25,i.material.opacity=.45*(1-r)})}splash(t,e,n){const i=1.05+e*.9;this.drops(t,Math.round(22+e*20),.8*i,1.7*i,n,1*e,.7),this.drops(t,10,.35*i,2.2*i,n,.4,.8,.8),this.crown(t,.08,.42*i,.38*i,.5),this.crown(t,.05,.26*i,.55*i,.42,.03),this.crown(t,.12,.6*i,.18*i,.6,.06),this.mist(t,.8*i,.6);const r=new ie(this.foamGeo,new In({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1}));r.position.set(t.x,.015,t.z),r.renderOrder=2,this.add(r,1.6,o=>{const a=(.5+.9*Go(o))*i;r.scale.set(a,1,a),r.material.opacity=.9*(1-o)});for(let o=0;o<4;o++)this.ring(t,(1.5-o*.25)*i,o*.16,2.2-o*.2,1-o*.15)}plume(t){this.splash(t,1.1,new L),this.crown(t,.12,.16,1,.8,.08,this.colGeo),this.crown(t,.07,.1,1.3,.7,.12,this.colGeo),this.drops(t,30,.45,3.8,new L,0,1.2,1.1),this.mist(t,1.3,.9);for(let e=0;e<3;e++)this.ring(t,2.4-e*.4,.3+e*.25,2.6)}update(t){this.items=this.items.filter(e=>{if(e.t+=t,e.t<0)return e.o.visible=!1,!0;e.o.visible=!0;const n=e.t/e.life;return n>=1?(this.scene.remove(e.o),e.keep?e.o.dispose():e.o.material.dispose(),!1):(e.f(n),!0)})}clear(){this.update(100)}}function Uy(s){return s>=10?`${s} 跳 · 绝佳！`:s>=6?`${s} 跳 · 漂亮！`:s>=3?`${s} 跳！`:`${s} 跳`}class Fy{constructor({scene:t,boy:e,island:n,hud:i,audio:r}){Object.assign(this,{scene:t,boy:e,island:n,hud:i,audio:r}),this.state="idle",this.power=0,this.angle=.2,this.aimYaw=0,this.best=Number(localStorage.getItem("island.best")||0),this.fx=new Ny(t),this.stone=Cy(),this.stone.visible=!1,t.add(this.stone),this.glint=new Mi(new Ni({map:Ur(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,blending:wn,toneMapped:!1})),this.glint.scale.setScalar(.11),this.glint.visible=!1,t.add(this.glint),this.trailN=6;const o=new on(1,1,1,6,1,!0).translate(0,.5,0);this.trail=new Zn(o,new In({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:wn,toneMapped:!1,side:Ie}),this.trailN),this.trail.frustumCulled=!1,this.trail.visible=!1,t.add(this.trail),this.arcN=18,this.arc=new Zn(new Nn(.028,10,8),new In({color:16773296,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),this.arcN);const a=new hn({uniforms:{uC:{value:new kt(16762976)},uA:{value:.5}},transparent:!0,depthWrite:!1,blending:wn,vertexShader:"varying vec2 vU; void main(){ vU=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0,0,0,1); float s=length(instanceMatrix[0].xyz); c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float r=length(vU-.5)*2.; float a=pow(max(0.,1.-r),2.)*uA; gl_FragColor=vec4(uC*a,a); }"});this.arcGlow=new Zn(new mn(.2,.2),a,this.arcN);for(const h of[this.arc,this.arcGlow])h.frustumCulled=!1,h.visible=!1,h.renderOrder=6,t.add(h);this.marker=new de;const l=new In({color:16769162,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});this.marker.add(new ie(new Pr(.3,.38,48).rotateX(-Math.PI/2),l)),this.marker.add(new ie(new Pr(.1,.15,32).rotateX(-Math.PI/2),l)),this.markerGlow=new ie(new mn(1.2,1.2).rotateX(-Math.PI/2),new In({map:this.fx.tex,color:16762976,transparent:!0,opacity:.5,depthWrite:!1,blending:wn})),this.marker.add(this.markerGlow),this.marker.visible=!1,t.add(this.marker);const c=n.pierRect;this.pierEnd=c.z1+.35,this.isWater=(h,u)=>n.terrain.at(h,u)<-.01&&!(Math.abs(h)<1.75&&u>c.z0-.1&&u<this.pierEnd),this.forced=!1,i.setBest(this.best)}onPier(){const t=this.boy.position;return this.island.onPier(t.x,t.z)&&t.z>this.pierEnd-4.5}zone(){const t=this.boy.position;if(this.onPier())return new L(0,0,1);if(this.island.onPier(t.x,t.z))return this.forced?new L(0,0,1):null;const e=this.island.seaDirection(t.x,t.z);if(e)return e;if(this.forced){const n=new L(t.x,0,t.z);return n.lengthSq()>.01?n.normalize():new L(0,0,1)}return null}get busy(){return this.state!=="idle"}begin(){if(this.state!=="idle"||this.boy.locked)return!1;const t=this.zone();return t?(this.pier=this.island.onPier(this.boy.position.x,this.boy.position.z),this.baseYaw=Math.atan2(t.x,t.z),this.aimYaw=0,this.angle=.2,this.state="charge",this.t=0,this.power=0,this.boy.yaw=this.baseYaw,this.boy.speed=0,this.boy.override=e=>this.poseFor(e),!0):!1}dir(){const t=this.baseYaw+this.aimYaw;return new L(Math.sin(t),0,Math.cos(t))}origin(){const t=this.dir(),e=new L(-t.z,0,t.x);return this.boy.position.clone().addScaledVector(t,.3).addScaledVector(e,.15).add(new L(0,.55,0))}minDist(t,e){let n=0;for(let i=0;i<14;i+=.1){const r=t.x+e.x*i,o=t.z+e.z*i;if(!this.isWater(r,o))n=i;else if(i>n+1.2)break}if(this.pier){const i=(this.pierEnd+1.8-t.z)/Math.max(.5,e.z);return Math.max(i,n+1.5)}return n>0?n+1:0}run(t){const e=this.origin(),n=this.dir();return Ly(e,n,this.power,this.angle,this.isWater,t,this.minDist(e,n))}poseFor(t){const e=this.power;if(this.state==="charge")return ni(t,du(e,this.t),Go(this.t*6));if(this.state==="throw"){const n=oe.clamp(this.t/this.throwTime,0,1);return ni(du(e,0),pu(e),n*n*(3-2*n))}if(this.state==="fly"){const n=ni(pu(e),mu(e),Go(this.t/.1));return ni(n,t,oe.smoothstep(this.t,.55,1.3))}return this.state==="done"&&this.sim.time<1.3?ni(mu(e),t,oe.smoothstep(this.sim.time+this.t,.55,1.3)):t}get throwTime(){return .16-.07*this.power}holdStone(){const t=this.boy.rig.bones.HandR;this.stone.parent!==t&&t.add(this.stone);const e=Ce.child.modelScale;this.stone.scale.setScalar(1/e),this.stone.position.set(-.023,.085,.012),this.stone.rotation.set(0,.3,Math.PI/2),this.stone.visible=!0}freeStone(){this.stone.parent!==this.scene&&this.scene.add(this.stone),this.stone.scale.setScalar(1)}showArc(t){this.arc.visible=this.arcGlow.visible=t,t||(this.marker.visible=!1)}preview(){const t=this.run(),e=t.hits[0];let n=t.path.length-1;e&&(n=t.path.findIndex((a,l)=>l>0&&a.y<=1e-4)),n<1&&(n=t.path.length-1);const i=new te,r=jc(this.power);this.arc.material.color.set(r?16774856:16769696),this.arcGlow.material.uniforms.uC.value.set(r?16756800:16767120),this.arcGlow.material.uniforms.uA.value=r?.9:.6;const o=this.t*2.5%1;for(let a=0;a<this.arcN;a++){const l=(a+o)/this.arcN,c=l*n,h=Math.floor(c),u=t.path[h].clone().lerp(t.path[Math.min(n,h+1)],c-h),d=.8+l*1.1;i.makeScale(d,d,d).setPosition(u),this.arc.setMatrixAt(a,i),this.arcGlow.setMatrixAt(a,i)}this.arc.instanceMatrix.needsUpdate=this.arcGlow.instanceMatrix.needsUpdate=!0,this.showArc(!0),this.marker.visible=!!e,e&&(this.marker.position.set(e.x,.03,e.z),this.marker.scale.setScalar(1+Math.sin(this.t*8)*.12))}nudgeAim(t,e){if(this.state!=="charge")return;const n=this.pier?.45:.8;this.aimYaw=oe.clamp(this.aimYaw+t,-n,n),this.angle=oe.clamp(this.angle+e,0,1),this.boy.yaw=this.baseYaw+this.aimYaw}release(){this.state==="charge"&&(this.power=Math.max(.08,this.power),this.state="throw",this.t=0,this.showArc(!1),this.hud.setCharge(null))}launch(){this.events=[],this.flyDir=this.dir(),this.sim=this.run((e,n,i,r)=>this.events.push({type:e,p:n,t:i,s:r})),this.state="fly",this.t=0,this.count=0,this.boy.root.updateMatrixWorld(!0),this.handOff=this.stone.parent!==this.scene?this.stone.getWorldPosition(new L).sub(this.sim.path[0]):new L,this.freeStone(),this.stone.position.copy(this.sim.path[0]).add(this.handOff),this.glint.position.copy(this.stone.position);const t=new te().makeScale(0,0,0);for(let e=0;e<this.trailN;e++)this.trail.setMatrixAt(e,t);this.trail.instanceMatrix.needsUpdate=!0,this.stone.visible=!0,this.trail.visible=!0,this.glint.visible=!0,this.hud.setSkips(0)}update(t,e=0,n=0){if(this.fx.update(t),this.state!=="idle")if(this.t+=t,this.state==="charge"){const i=this.t/1.4%2;this.power=i<1?i:2-i;const r=this.pier?.45:.8;this.aimYaw=oe.clamp(this.aimYaw+e*t*1.2,-r,r),this.angle=oe.clamp(this.angle+n*t*.8,0,1),this.boy.yaw=this.baseYaw+this.aimYaw,this.preview(),this.holdStone(),this.stone.visible=this.t>.12,this.hud.setCharge(this.power,this.angle,jc(this.power))}else if(this.state==="throw")this.holdStone(),this.t>=this.throwTime&&this.launch();else if(this.state==="fly"){const i=Math.min(this.sim.path.length-1,Math.floor(this.t*120)),r=(f,p)=>p.copy(this.sim.path[f]).addScaledVector(this.handOff,1-oe.smoothstep(f/120,0,.12));r(i,this.stone.position),this.stone.rotation.set(.15,this.t*40,0),this.glint.position.copy(this.stone.position);const o=new te,a=new L,l=new L,c=new L,h=new De,u=new L,d=new L(0,1,0);for(let f=0;f<this.trailN;f++){r(Math.max(0,i-f),a),r(Math.max(0,i-f-1),l),c.subVectors(l,a);const p=c.length(),x=p>1e-5?.007*(1-f/this.trailN):0;h.setFromUnitVectors(d,p>1e-5?c.divideScalar(p):d),o.compose(a,h,u.set(x,p,x)),this.trail.setMatrixAt(f,o)}for(this.trail.instanceMatrix.needsUpdate=!0;this.events.length&&this.events[0].t<=this.t;){const f=this.events.shift();f.type==="skip"?(this.count++,this.fx.splash(f.p,oe.clamp(f.s/14,.35,1.2),this.flyDir),this.audio.skip(this.count),this.hud.setSkips(this.count,Uy(this.count),[3,6,10].includes(this.count))):f.type==="sink"&&(this.fx.plume(f.p),this.audio.sink())}this.t>=this.sim.time&&this.finish()}else this.state==="done"&&this.t>1.8&&(this.state="idle",this.boy.override=null,this.hud.setSkips(null))}finish(){this.endPos=this.stone.position.clone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.state="done",this.t=0;const t=this.count,e=t>this.best;e&&(this.best=t,localStorage.setItem("island.best",String(t)),this.hud.setBest(t)),t===0?this.hud.toast("扑通……石子沉下去了"):e?this.hud.pop("新纪录！",!0):t<3&&this.hud.toast("轻轻跳了几下，再试试吧"),(t>=5||e&&t>0)&&this.audio.chime()}cancel(){this.state="idle",this.boy.override=null,this.showArc(!1),this.freeStone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.hud.setCharge(null),this.hud.setSkips(null)}}function $a(s=-.08){const t=s*.5,e={Pelvis:[t,0,0],Spine:[s*.35,0,0],Chest:[s*.15,0,0],Neck:[-s*.45,0,0],Head:[-s*.4+.03,0,0]};return Xe(e,"Thigh",-1.55-t,0,.08),Xe(e,"Shin",1.48,0,0),Xe(e,"Foot",.18,0,0),Xe(e,"UpperArm",-.12-s,0,-.1),Xe(e,"Forearm",-.55,0,-.12),Xe(e,"Hand",.15,0,0),e}function Oy(s,t){const e={...s},n=Math.sin(t*1.7),i=(o,a,l=0,c=0)=>{const h=s[o]||[0,0,0];e[o]=[h[0]+a,(h[1]||0)+l,(h[2]||0)+c,h[3]||0]};i("Chest",-n*.02),i("Spine",n*.008),i("Head",n*.01,Math.sin(t*.4)*.1);const r=Math.sin(t*2.1);return i("ShinL",-.12*Math.max(0,r)-.02),i("ShinR",-.12*Math.max(0,-r)-.02),i("FootL",.06*r),i("FootR",-.06*r),e}function _u(){const s={Spine:[.25,0,0],Chest:[.1,0,0],Head:[-.2,0,0]};return s.ThighL=[-1.1,0,.1],s.ShinL=[1.2,0,0],s.ThighR=[-.3,0,-.05],s.ShinR=[.5,0,0],Xe(s,"UpperArm",-.6,0,.15),Xe(s,"Forearm",-.4,0,0),s}function zy(){const s={Spine:[.08,0,0],Head:[-.05,0,0]};return s.ThighL=[-1.5,.7,0,1.35],s.ThighR=[-1.62,-.7,0,-1.35],Xe(s,"Shin",1.9,0,0),Xe(s,"Foot",.5,0,0),Xe(s,"UpperArm",-.4,0,-.05),Xe(s,"Forearm",-.6,0,0),s}function By(){const s={Neck:[.12,0,0],Head:[.08,0,0]};return Xe(s,"UpperArm",0,0,-.2),Xe(s,"Forearm",-.15,0,0),Xe(s,"Thigh",-.04,0,.02),Xe(s,"Shin",.06,0,0),Xe(s,"Foot",.75,0,0),s}function ky(s){const t={Spine:[.05,0,0],Chest:[.04,0,0],Neck:[.1,0,0],Head:[.08,0,0]};return Xe(t,"Thigh",-s,0,.04),Xe(t,"Shin",.08,0,0),Xe(t,"Foot",.3,0,0),Xe(t,"UpperArm",.05,0,-.05),Xe(t,"Forearm",-.25,0,0),t}const vs=s=>(s=oe.clamp(s,0,1),s*s*(3-2*s)),So=s=>s==="Pelvis"||s.startsWith("Thigh"),vu=new L,Ja=s=>s==="Pelvis"||s==="Spine"||s==="Chest";function Hy(s){s.updateMatrixWorld(!0);const t=s.getWorldPosition(new L),e=s.getWorldQuaternion(new De),n=new ln().setFromQuaternion(e,"YXZ").y,i=new te().compose(t,new De().setFromAxisAngle(new L(0,1,0),n),new L(1,1,1));return{pos:t,yaw:n,m:i,inv:i.clone().invert(),toWorld:r=>r.clone().applyMatrix4(i)}}class Vy{constructor({boy:t,island:e,cabin:n,hud:i}){this.boy=t,this.island=e,this.cabin=n,this.hud=i,this.active=null,this.items=[],this.build()}build(){const{island:t,cabin:e}=this,n=(i,r,o,a,l,c={})=>{const h=Hy(a),u=new Po(a,{cell:.01,floor:-1,matrix:h.inv}),d={id:i,label:r,kind:o,obj:a,space:l,f:h,field:u,...c};return this.items.push(d),d};n("bench","坐上长椅","seat",t.bench.holder,"island",{probe:.04,backrest:!0}),n("log","坐在原木上烤火","seat",t.log.holder,"island",{probe:0}),n("lounger","躺上沙滩椅","lounge",t.lounger.holder,"island"),n("chair","坐到书桌前","seat",e.chair,"cabin",{probe:.04,side:e.chairSide??-.5,backrest:!0}),n("bed","上床睡觉","bed",e.bed,"cabin");for(const i of this.items)this.solve(i);this.reset()}stage(t,e){const n=this.boy;n.root.position.copy(t.f.pos),n.root.rotation.set(0,t.f.yaw,0),n.pivot.position.copy(e.pos),n.pivot.rotation.set(e.tilt||0,e.yaw||0,0,"YXZ"),n.setPose(e.pose),n.root.updateMatrixWorld(!0)}localPoints(t,e){return this.boy.rig.points(e,this.boy.hatWorn).map(n=>(n.applyMatrix4(t.f.inv),n))}minY(t){let e=1/0;for(const n of t)e=Math.min(e,n.y);return e}solve(t){const e=this.boy;if(t.kind==="seat"){const n=c=>{let h=-1;for(let u=-.15;u<=.15;u+=.03)h=Math.max(h,t.field.at(u,c));return h},i=n(t.probe);let r=t.probe,o=t.probe;for(let c=t.probe;c<1;c+=.01){const h=n(c);if(Math.abs(h-i)<.05)r=c;else if(c-r>.08)break}for(let c=t.probe;c>-1;c-=.01){const h=n(c);if(h>i+.08)break;if(Math.abs(h-i)<.05)o=c;else if(o-c>.08)break}const a={pos:new L(0,i,0),pose:$a(t.backrest?-.12:.02),yaw:0},l=()=>{this.stage(t,a);const c=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.z+=r+(t.backrest?0:.025)-c.z,this.stage(t,a);const h=this.localPoints(t,So).filter(u=>u.z<r-.01&&u.z>o);a.pos.y+=i-.004-this.minY(h.length?h:this.localPoints(t,So)),this.stage(t,a);for(let u=0;u<10&&this.localPoints(t,f=>f.startsWith("Shin")||f.startsWith("Foot")).some(f=>f.z<r+.005&&f.y>i-.08&&f.y<i+.01);u++)a.pos.z+=.01,this.stage(t,a)};if(l(),t.backrest){const c=this.backrestProfile(t,i),h=()=>{let d=1/0;for(const f of this.localPoints(t,p=>p==="Spine"||p==="Chest"||p==="Pelvis")){const p=c(f.y);p!=null&&(d=Math.min(d,f.z-p))}return d};let u=-.12;for(let d=0;d<8;d++){const f=h();if(!isFinite(f)||Math.abs(f-.005)<.006)break;const p=oe.clamp(u-f*2.2,-.3,.05);if(Math.abs(p-u)<1e-4)break;u=p,a.pose=$a(u),l()}t.backGap=h()}this.restHands(t,a),t.seat=a,t.back=o,t.seatY=i,t.front=r,t.approach=t.f.toWorld(t.side?new L(t.side,0,.05):new L(0,0,r+.32)),t.approach.y=(t.space==="cabin"?this.cabin:this.island).getTerrainHeight(t.approach.x,t.approach.z)}else t.kind==="lounge"?this.solveLounge(t):t.kind==="bed"&&this.solveBed(t)}backrestProfile(t,e){const n=new Map,i=new L;return t.obj.updateMatrixWorld(!0),t.obj.traverse(r=>{if(!r.isMesh)return;const o=new te().multiplyMatrices(t.f.inv,r.matrixWorld),a=r.geometry.attributes.position,l=r.geometry.index,c=l?l.count:a.count,h=new L,u=new L,d=new L,f=(p,x)=>x.fromBufferAttribute(a,l?l.getX(p):p).applyMatrix4(o);for(let p=0;p<c;p+=3){if(f(p,h),f(p+1,u),f(p+2,d),Math.max(h.y,u.y,d.y)<e+.04||Math.min(h.x,u.x,d.x)>.14||Math.max(h.x,u.x,d.x)<-.14)continue;const x=Math.min(12,Math.max(1,Math.ceil(Math.max(h.distanceTo(u),u.distanceTo(d),d.distanceTo(h))/.02)));for(let g=0;g<=x;g++)for(let m=0;m<=x-g;m++){if(i.copy(h).addScaledVector(vu.copy(u).sub(h),g/x).addScaledVector(vu.copy(d).sub(h),m/x),Math.abs(i.x)>.14||i.y<e+.04)continue;const _=Math.round(i.y/.02);n.set(_,Math.max(n.get(_)??-1/0,i.z))}}}),r=>{const o=Math.round(r/.02);let a=-1/0;for(let l=-1;l<=1;l++)n.has(o+l)&&(a=Math.max(a,n.get(o+l)));return isFinite(a)?a:null}}restHands(t,e){const n=this.boy.rig,i=new te;this.stage(t,e),i.copy(this.boy.pivot.matrixWorld).invert();const r=o=>n.bonePos(o).applyMatrix4(i);for(const[o,a]of[["L",1],["R",-1]]){const l=r("Thigh"+o),c=r("Shin"+o),h=l.clone().lerp(c,.75).add(new L(.01*a,.07,.02));let u=null,d=1/0;const f=(_,M,v,y)=>{const b={...e.pose,["UpperArm"+o]:[_,0,M*a],["Forearm"+o]:[v,0,y*a]};n.applyPose(b),this.boy.root.updateMatrixWorld(!0);const T=r("Hand"+o),E=r("Forearm"+o),w=T.distanceToSquared(h)+Math.max(0,.1-E.x*a)**2*4+Math.max(0,E.z-T.z)**2*2;w<d&&(d=w,u=[_,M,v,y])};for(let _=-.7;_<=.2;_+=.15)for(let M=-.3;M<=.1;M+=.1)for(let v=-1.2;v<=-.35;v+=.17)for(const y of[-.35,-.15])f(_,M,v,y);for(const _ of[.08,.04]){const M=u;for(let v=0;v<4;v++)for(const y of[-_,_]){const b=[...M];b[v]+=y,f(...b)}}const[p,x,g,m]=u;e.pose["UpperArm"+o]=[p,0,x*a],e.pose["Forearm"+o]=[g,0,m*a],e.pose["Hand"+o]=[.2,0,0]}this.stage(t,e)}solveLounge(t){const e=this.boy,n=x=>{let g=-1;for(const m of[-.1,-.05,0,.05,.1])g=Math.max(g,t.field.at(m,x));return g},i=Ce.lounger.length/1.92,r=.02*i,o=n(r),a=r-.4*i,l=Math.atan2(n(a)-o,r-a),c=-(Math.PI/2-l),h=r+.32*i,u=Math.atan2(o-n(h),h-r),d={pos:new L(0,o,r),tilt:c,pose:ky(l-u),yaw:0};this.stage(t,d);const f=e.rig.bonePos("Pelvis").applyMatrix4(t.f.inv);d.pos.y+=o+.08-f.y,d.pos.z+=r-f.z,this.stage(t,d);const p=x=>{let g=1/0;for(const m of this.localPoints(t,x)){const _=n(m.z);_>0&&(g=Math.min(g,m.y-_))}return g};d.pos.y-=p(x=>Ja(x))+.005,this.stage(t,d);for(let x=0;x<15;x++){const g=p(m=>m==="Head");if(Math.abs(g)<.006)break;d.pose.Neck[0]=oe.clamp(d.pose.Neck[0]-g*3,-.1,.3),this.stage(t,d)}for(let x=0;x<15;x++){const g=p(_=>_.startsWith("Shin")||_.startsWith("Foot"));if(Math.abs(g)<.006)break;const m=oe.clamp(d.pose.ThighL[0]+g*2.5,-1.2,.1);d.pose.ThighL[0]=m,d.pose.ThighR[0]=m,this.stage(t,d)}t.seat=d,t.approach=t.f.toWorld(new L(Ce.lounger.width/2+.3,0,.2)),t.approach.y=this.island.getTerrainHeight(t.approach.x,t.approach.z)}solveBed(t){const e=this.boy,n=Ce.bed,i=n.mattressTop;e.setBarefoot(!0),e.setHatWorn(!1);const r=n.width/2-.04,o=this.cabin.bedSide||1,a={pos:new L(o*(r-.1),i,.15),yaw:o*Math.PI/2,pose:$a(.02)};this.stage(t,a);const l=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.x+=o*(r+.05)-l.x,this.stage(t,a),a.pos.y+=i-this.minY(this.localPoints(t,So).filter(O=>O.x*o<r-.01)),this.stage(t,a),this.restHands(t,a);const c={pos:new L(0,i,-.05),yaw:0,pose:zy()};this.stage(t,c),c.pos.y+=i-this.minY(this.localPoints(t,O=>So(O)||O.startsWith("Shin")||O.startsWith("Foot")));const h=this.cabin.pillow,u=h.position.z,d={pos:new L(0,i,0),tilt:-Math.PI/2,yaw:0,pose:By()};this.stage(t,d);const f=e.rig.bonePos("Head").applyMatrix4(t.f.inv);d.pos.z+=u+.1-f.z,this.stage(t,d),d.pos.y+=i-this.minY(this.localPoints(t,Ja))-.01,this.stage(t,d),d.pose.Neck=[.3,0,0],d.pose.Head=[.1,0,0],d.tilt=-Math.PI/2+.03,this.stage(t,d),d.pos.y+=i-.02-this.minY(this.localPoints(t,Ja)),this.stage(t,d);const p=this.localPoints(t,O=>O==="Head"),x=this.minY(p);let g=0,m=0;for(const O of p)O.y<x+.02&&(g+=O.z,m++);g/=m;const _=i-.02,M=x+.018;t.pillowRest={y:h.position.y,z:u,s:1},t.pillowPressed={y:(_+M)/2,z:g,s:(M-_)/.13};for(let O=0;O<15;O++){const F=this.minY(this.localPoints(t,D=>D.startsWith("Shin")||D.startsWith("Foot")))-(i-.005);if(Math.abs(F)<.005)break;d.pose.ThighL[0]+=F*2.5,d.pose.ThighR[0]+=F*2.5,this.stage(t,d)}t.edge=a,t.cross=c,t.seat=d;const v=this.localPoints(t,O=>O!=="Head"&&O!=="Neck"&&O!=="Root"),b=e.rig.bonePos("Chest").applyMatrix4(t.f.inv).z+.02,T=n.length/2-.08,E=.02,w=-.5,S=51,C=Math.ceil((T-b)/E)+1,A=new Float32Array(S*C);for(const O of v){const F=Math.round((O.x-w)/E),D=Math.round((O.z-b)/E);F<0||D<0||F>=S||D>=C||(A[D*S+F]=Math.max(A[D*S+F],O.y+.03))}const N=new Float32Array(S*C),k=i+.04;for(let O=0;O<C;O++)for(let F=0;F<S;F++){let D=k;for(let W=-9;W<=9;W++)for(let it=-9;it<=9;it++){const X=F+it,K=O+W;if(X<0||K<0||X>=S||K>=C)continue;const rt=A[K*S+X];rt&&(D=Math.max(D,rt+.02-Math.max(0,Math.hypot(it,W)-2)*.012))}N[O*S+F]=D}let B=N;for(let O=0;O<8;O++){const F=new Float32Array(S*C);for(let D=0;D<C;D++)for(let W=0;W<S;W++){let it=0,X=0;for(let K=-2;K<=2;K++)for(let rt=-2;rt<=2;rt++){const _t=W+rt,At=D+K;_t<0||At<0||_t>=S||At>=C||(it+=B[At*S+_t],X++)}F[D*S+W]=O<7?Math.max(it/X,A[D*S+W]+.01):Math.max(it/X,A[D*S+W])}B=F}t.quilt={z0:b,z1:T,at:(O,F)=>{const D=oe.clamp((O-w)/E,0,S-1.001),W=oe.clamp((F-b)/E,0,C-1.001),it=Math.floor(D),X=Math.floor(W),K=D-it,rt=W-X,_t=X*S+it,At=(B[_t]*(1-K)+B[_t+1]*K)*(1-rt)+(B[_t+S]*(1-K)+B[_t+S+1]*K)*rt;return Math.max(At,A[Math.round(W)*S+Math.round(D)])}},t.approach=t.f.toWorld(new L(o*(n.width/2+.3),0,.15)),e.setHatWorn(!0),e.setBarefoot(!1)}reset(){this.active=null,this.undress(!1),this.boy.setEyesClosed(!1);const t=this.items.find(e=>e.kind==="bed");t?.pillowRest&&this.sleep(t,!1),this.cabin.foldQuilt(),this.boy.locked=!1}undress(t){const e=this.boy,n=this.cabin;e.setBarefoot(t),e.setHatWorn(!t),e.sandals.visible=t,e.hatProp.visible=t,t&&(e.sandals.position.copy(n.sandalAnchor),e.sandals.rotation.set(0,(n.yaw||0)+(n.bedSide||1)*Math.PI/2+.2,0),e.hatProp.position.copy(n.hatAnchor),e.hatProp.rotation.set(0,(n.yaw||0)+.4,0))}nearest(t){let e=null,n=1.1;for(const i of this.items){if(i.space!==t||Math.abs(i.approach.y-this.boy.position.y)>.6)continue;const r=Math.hypot(i.approach.x-this.boy.position.x,i.approach.z-this.boy.position.z);r<n&&(n=r,e=i)}return e}standStage(t){const e=t.approach.clone().applyMatrix4(t.f.inv),n=t.side?t.side<0?Math.PI/2:-Math.PI/2:t.kind==="seat"?0:t.kind==="bed"?(this.cabin.bedSide||1)*Math.PI/2:-Math.PI/2;return{pos:e,yaw:n,tilt:0,pose:Vo(0)}}sequence(t){const e=this.standStage(t),n=(i,r,o)=>({pos:i.pos.clone().lerp(r.pos,.55).add(new L(0,.06,0)),yaw:r.yaw,tilt:(r.tilt||0)*.3,pose:o});return t.kind==="bed"?[{s:e,t:0},{s:e,t:.8,on:()=>this.undress(!0),off:()=>this.undress(!1)},{s:n(e,t.edge,_u()),t:.6},{s:t.edge,t:.6},{s:t.cross,t:.9},{s:t.seat,t:1},{s:t.seat,t:.6,on:()=>this.sleep(t,!0),off:()=>this.sleep(t,!1)}]:[{s:e,t:0},{s:n(e,t.seat,_u()),t:.55},{s:t.seat,t:.65}]}sleep(t,e){this.boy.setEyesClosed(e);const n=e?t.pillowPressed:t.pillowRest;this.cabin.pillow.position.y=n.y,this.cabin.pillow.position.z=n.z,this.cabin.pillow.scale.y=n.s,e?this.cabin.drapeQuilt(t.quilt.at,t.quilt.z0,t.quilt.z1):this.cabin.foldQuilt()}enter(t,e=!1){this.boy.locked=!0,this.boy.speed=0;const n=this.sequence(t);if(this.active={it:t,seq:n,i:0,t:0,dir:1},!e){const i={pos:this.boy.position.clone().applyMatrix4(t.f.inv),yaw:this.boy.yaw-t.f.yaw,tilt:0,pose:this.boy.pose};this.active.walk={from:i,t:0,d:Math.max(.25,i.pos.distanceTo(n[0].s.pos)/1.2)}}if(e){for(const i of n)i.on?.();this.active.i=n.length-1,this.stage(t,n[n.length-1].s)}}exit(){this.active&&this.active.dir===1&&this.active.i===this.active.seq.length-1&&(this.active.dir=-1)}toggle(t){if(this.active)return this.exit();const e=this.nearest(t);e&&this.enter(e)}update(t){const e=this.active;if(!e)return;const{seq:n,it:i}=e;if(e.walk){e.walk.t+=t/e.walk.d;const r=e.walk,o=n[0].s,a=Math.min(1,r.t),l=Math.hypot(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z);if(l>.15){const c=Math.atan2(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z),h=(m,_,M)=>{const v=Math.atan2(Math.sin(_-m),Math.cos(_-m));return m+v*M},u=a<.7?h(r.from.yaw,c,vs(a/.25)):h(c,o.yaw,vs((a-.7)/.3)),d=Math.sin(Math.min(1,a/.85)*Math.PI),f=r.from.pos.clone().lerp(o.pos,vs(a/.85)),p=i.space==="cabin"?this.cabin:this.island,x=i.f.toWorld(f);f.y=p.getTerrainHeight(x.x,x.z)-i.f.pos.y;const g=ni(Vo(0),Sl(a*l/.34%1,.34,Math.max(.01,d)),Math.min(1,d*2));this.stage(i,{pos:f,yaw:u,tilt:0,pose:g})}else this.lerpStage(i,r.from,o,vs(a));e.walk.t>=1&&(e.walk=null);return}if(e.dir===1&&e.i<n.length-1){const r=n[e.i].s,o=n[e.i+1];e.t+=t/o.t,this.lerpStage(i,r,o.s,vs(e.t)),e.t>=1&&(o.on?.(),e.i++,e.t=0)}else if(e.dir===-1){const r=n[e.i],o=n[e.i-1].s;if(e.t===0&&r.off?.(),e.t+=t/r.t,this.lerpStage(i,r.s,o,vs(e.t)),e.t>=1&&(e.i--,e.t=0,e.i===0)){const a=n[0].s;this.reset(),this.boy.place(i.approach.x,i.approach.y,i.approach.z,i.f.yaw+a.yaw)}}else{const r=n[e.i].s;e.rest=(e.rest||0)+t;const o=Math.sin(e.rest*1.1)*.015,a=r.pose.Chest||[0,0,0],l=i.kind==="seat"?Oy(r.pose,e.rest):{...r.pose,Chest:[a[0]+o,a[1]||0,a[2]||0,a[3]||0]};this.stage(i,{...r,pose:l})}}lerpStage(t,e,n,i){let r=(n.yaw||0)-(e.yaw||0);r=Math.atan2(Math.sin(r),Math.cos(r)),this.stage(t,{pos:e.pos.clone().lerp(n.pos,i),yaw:(e.yaw||0)+r*i,tilt:(e.tilt||0)+((n.tilt||0)-(e.tilt||0))*i,pose:ni(e.pose,n.pose,i)})}focus(){return this.boy.rig.bonePos("Chest")}get(t){return this.items.find(e=>e.id===t)}}class Gy{constructor(){this.ctx=null,this.muted=!1,this.seaLevel=1,this.fireLevel=0}init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let c=0;c<n;c++)i[c]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=this.noise,r.loop=!0;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=520,this.sea=e.createGain(),this.sea.gain.value=.12;const a=e.createOscillator();a.frequency.value=.11;const l=e.createGain();l.gain.value=.07,a.connect(l).connect(this.sea.gain),this.seaOut=e.createGain(),r.connect(o).connect(this.sea).connect(this.seaOut).connect(this.master),r.start(),a.start()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}burst(t,e,n,i="bandpass",r=1){const o=this.ctx;if(!o||this.muted)return;const a=o.createBufferSource();a.buffer=this.noise;const l=o.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=r;const c=o.createGain(),h=o.currentTime;c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+e),a.connect(l).connect(c).connect(this.master),a.start(h,Math.random()),a.stop(h+e+.02)}tone(t,e,n,i,r=0){const o=this.ctx;if(!o||this.muted)return;const a=o.createOscillator(),l=o.createGain(),c=o.currentTime+r;a.type="sine",a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+n),a.connect(l).connect(this.master),a.start(c),a.stop(c+n+.02)}skip(t){this.tone(500+t*45,1100+t*50,.09,.12),this.burst(1800,.18,.12,"bandpass",.8)}sink(){this.tone(320,120,.25,.14),this.burst(700,.5,.18,"lowpass")}step(t){this.burst(t?420:900,t?.07:.1,t?.08:.035,t?"bandpass":"lowpass",t?3:1)}chime(){[660,880,1100].forEach((t,e)=>this.tone(t,t,.5,.06,e*.09))}update(t,e,n){this.ctx&&(this.seaOut.gain.value+=(e-this.seaOut.gain.value)*Math.min(1,t*2),n>.02&&Math.random()<t*9*n&&this.burst(1500+Math.random()*2500,.03,.05*n,"highpass"))}}const pn=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n};class Wy{constructor({times:t,onTime:e,onMute:n,onAction:i,onSkipToggle:r,onThrowStart:o,onThrowEnd:a}){this.root=pn("div","hud"),this.title=pn("div","title panel",'<h1>海岛打水漂</h1><p class="best"></p>'),this.best=this.title.querySelector(".best");const l=pn("div","tools panel");this.timeBtns={};for(const[f,p]of Object.entries(t)){const x=pn("button","",p.label);x.onclick=()=>{e(f),this.setTime(f),x.blur()},this.timeBtns[f]=x,l.append(x)}this.skipBtn=pn("button","","打水漂"),this.skipBtn.onclick=()=>{this.skipBtn.classList.toggle("on",r()),this.skipBtn.blur()},this.muteBtn=pn("button","","声音");let c=!1;this.muteBtn.onclick=()=>{c=!c,n(c),this.muteBtn.textContent=c?"静音":"声音",this.muteBtn.blur()},l.append(this.skipBtn,this.muteBtn);const h=pn("div","bottom");this.charge=pn("div","charge panel hidden",'<div class="charge-top"><span></span><b></b></div><div class="bar"><em class="sweet"></em><i></i></div><div class="charge-hint"></div>'),this.prompt=pn("div","prompt panel hidden"),this.prompt.onclick=()=>i(),h.append(this.charge,this.prompt),this.skips=pn("div","skips hidden"),this.pops=pn("div","pops"),this.toastEl=pn("div","toast panel hidden"),this.help=pn("div","help panel",'WASD 移动 · Shift 跑步 · 空格 跳跃 · E 互动 · 长按F/投掷 打水漂<br><span class="help-sub">拖动 环视 · 滚轮 缩放 · 水边按住鼠标左键也可蓄力</span>'),this.throwBtn=pn("button","desk-throw hidden","投掷");let u=null;this.throwBtn.addEventListener("pointerdown",f=>{f.preventDefault(),u=f.pointerId,this.throwBtn.setPointerCapture(f.pointerId),o?.()});const d=f=>{u===null||f.pointerId!==u||(u=null,a?.())};this.throwBtn.addEventListener("pointerup",d),this.throwBtn.addEventListener("pointercancel",d),this.throwBtn.addEventListener("lostpointercapture",d),this.root.append(this.title,l,h,this.skips,this.pops,this.toastEl,this.help,this.throwBtn),this.fade=pn("div","fade"),document.body.append(this.root,this.fade)}setTime(t){for(const[e,n]of Object.entries(this.timeBtns))n.classList.toggle("on",e===t)}setThrow(t,e){this.throwBtn.classList.toggle("hidden",!t),this.throwBtn.classList.toggle("down",!!e)}setBest(t){this.best.textContent=`最高纪录 ${t} 次`}setPrompt(t,e){const n=e?`<kbd>${t}</kbd>${e}`:"";n!==this._p&&(this._p=n,this.prompt.innerHTML=n,this.prompt.classList.toggle("hidden",!e))}setCharge(t,e=0,n=!1){this.charge.classList.toggle("hidden",t==null),t!=null&&(this.charge.querySelector("span").textContent=`力度 ${Math.round(t*100)}% · 角度 ${Math.round(e*100)}%`,this.charge.querySelector("b").textContent=n?"最佳！":"",this.charge.classList.toggle("in-sweet",n),this.charge.querySelector("i").style.width=`${t*100}%`,this.charge.querySelector(".charge-hint").textContent=document.body.classList.contains("touch")?"拖动投掷键或摇杆瞄准 · 松手投出":"A/D 瞄准 · W/S 调角 · 松开投掷")}setSkips(t,e,n=!1){if(this.skips.classList.toggle("hidden",t==null||t===0),!t)return;const i=(e||"").replace(/^\d+ 跳/,"");this.skips.innerHTML=`${t}<small>跳${i}</small>`,this.skips.classList.toggle("great",t>=6),this.skips.classList.toggle("superb",t>=10),this.skips.classList.toggle("cheer",n);const r=n?[{transform:"translate(-50%, 18px) scale(.7)",opacity:.4},{transform:"translate(-50%, -8px) scale(1.3)",opacity:1,offset:.3},{transform:"translate(-50%, 0) scale(1)",opacity:1}]:[{transform:"translateX(-50%) scale(1.25)"},{transform:"translateX(-50%) scale(1)"}];this.skips.animate(r,{duration:n?700:260,easing:"ease-out"})}pop(t,e=!1){e||this.pops.querySelectorAll(".pop:not(.big)").forEach(i=>i.remove());const n=pn("div","pop"+(e?" big":""),t);this.pops.append(n),setTimeout(()=>n.remove(),1600)}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),clearTimeout(this._tt),this._tt=setTimeout(()=>this.toastEl.classList.add("hidden"),2200)}setFade(t){this.fade.style.opacity=t?1:0}}function Xy(s){const{boy:t,island:e,cabin:n,furniture:i,skip:r,orbit:o,ocean:a,hud:l}=s,c=(y,b,T)=>new L(y,b,T);function h(y="island"){r.cancel(),r.fx.clear(),s.prints.clear(),s.dust.clear(),t.speed=0,t.gaitAmt=0,t.jog=0,i.reset(),o.fixed=null,s.camera.fov=s.camera.aspect<1?68:50,s.camera.updateProjectionMatrix(),s.setSpace(y),s.setTime("morning"),l.toastEl.classList.add("hidden"),l.pops.replaceChildren(),t.setPose(Vo(0))}function u(y,b){o.fixed={pos:y,look:b},o.follow(b,0,!0)}function d(y=2){for(let b=0;b<y;b++)s.step(1/60);s.render()}function f(y){const b=i.get(y);return i.enter(b,!0),b}function p(y,b,T,E,w,S){t.place(y,e.getTerrainHeight(y,b),b,Math.atan2(T,E));const C=c(T,0,E).normalize();for(let A=0;A<w;A++)s.time+=1/60,t.update(1/60,C,e,S),s.prints.update(s.time),s.dust.update(1/60);return a.update(s.time,x(),t.position),C}const x=()=>s.camera,g=(y,b,T,E=!1)=>{for(let w=0;w<T;w++){const S=c(y-t.position.x,0,b-t.position.z);if(S.length()<.05)break;t.update(1/60,S.normalize(),e,E)}},m=c(0,1,0),_=(y,b,T)=>t.position.clone().add(c(y,b,T).applyAxisAngle(m,t.yaw));function M(y,b=1.2){h();const T=e.pierRect.z1-b;t.place(0,e.getTerrainHeight(0,T),T,0),r.begin(),r.t=y*1.4,s.step(0),r.showArc(!1),l.setCharge(null)}const v={v7_walk(){h();const y=p(-6.6,8.7,1,0,45,!0);for(let T=0;T<80&&Math.abs(t.phase-.02)>.02;T++)s.time+=1/120,t.update(1/120,y,e,!0),s.prints.update(s.time);s.dust.clear();const b=t.rig.bonePos("Chest").add(c(0,.06,0));u(b.clone().add(_(-.95,.18,.35).sub(t.position)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_wide(){h();const y=e.pierRect.z1-1.6;t.place(0,e.getTerrainHeight(0,y),y,0),t.jump();for(let T=0;T<18;T++)t.update(1/60,c(0,0,0),e,!1);const b=t.rig.bonePos("Chest").add(c(0,.08,0));u(b.clone().add(_(-.6,.1,.85).sub(t.position)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_cabin(){v.v5_head()},v7_throw(){M(.9);const y=t.rig.bonePos("Chest").add(c(0,.08,0));u(y.clone().add(_(-.85,.12,.45).sub(t.position)),y),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_head(){h("cabin");const y=f("bed");i.sleep(y,!1),i.active.i=3,i.active.t=0,i.stage(y,y.edge),d(1),i.stage(y,y.edge),t.root.updateMatrixWorld(!0);const b=t.rig.bonePos("Head").add(c(0,.1,0)),T=t.root.rotation.y+t.pivot.rotation.y+1.15;u(b.clone().add(c(Math.sin(T)*.85,.06,Math.cos(T)*.85)),b),s.render(),l.setPrompt(null)},v5_pier(){h();const y=e.pierPosts[e.pierPosts.length-2];t.place(0,e.getTerrainHeight(0,y.z),y.z,Math.sign(y.x)*Math.PI/2);for(let T=0;T<120;T++)t.update(1/60,c(Math.sign(y.x),0,0),e,!1);for(let T=0;T<40;T++)t.update(1/60,c(0,0,0),e,!1);const b=t.position.clone().lerp(c(y.x,t.position.y,y.z),.4).add(c(0,.45,0));u(b.clone().add(c(-Math.sign(y.x)*.4,.45,-1.6)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_low(){M(.25),u(_(-1.45,.7,.45),_(-.05,.48,-.03)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_high(){M(.9),u(_(-1.3,.68,.42),_(-.1,.5,-.06)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_follow(){h(),t.place(-6.5,e.getTerrainHeight(-6.5,9.6),9.6,0);const y=r.forced;for(r.forced=!0,r.begin(),r.forced=y,r.t=.85*1.4,s.step(0),r.release();r.state==="throw";)s.step(1/120);for(;r.t<.1;)s.step(1/120);l.setSkips(null),u(_(-2,1.15,1.25),_(-.1,.42,.85)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_porch(){h();const y=e.cabinLocal(.19,0,3.9),b=e.cabinLocal(.19,0,2);t.place(y.x,e.getTerrainHeight(y.x,y.z),y.z,n.yaw+Math.PI),g(b.x,b.z,240);for(let T=0;T<40;T++)t.update(1/60,c(0,0,0),e,!1);t.place(t.position.x,t.position.y,t.position.z,n.yaw+.3);for(let T=0;T<30;T++)t.update(1/60,c(0,0,0),e,!1);u(e.cabinLocal(1.6,2.3,6.4),e.cabinLocal(.1,1.2,2.1)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_jump(){h();const y=e.log,b=y.x,T=y.z,E=b+Math.sin(y.yaw)*.75,w=T+Math.cos(y.yaw)*.75;t.place(E,e.getTerrainHeight(E,w),w,y.yaw+Math.PI),t.speed=1,t.jump();for(let C=0;C<100;C++){const A=c(b-t.position.x,0,T-t.position.z);t.update(1/60,A.length()>.05?A.normalize():c(0,0,0),e,!1)}t.place(t.position.x,t.position.y,t.position.z,y.yaw+.5);for(let C=0;C<30;C++)t.update(1/60,c(0,0,0),e,!1);const S=t.position.clone();u(S.clone().add(c(.9,.75,2.3)),S.clone().add(c(0,.3,0))),a.update(s.time,s.camera,S),s.render(),l.setPrompt(null)},v4_inside(){h("cabin");const y=n.toWorld(c(.05,0,1.25));t.place(y.x,y.y,y.z,n.yaw+.7),s.camera.fov=60,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.4,.6)),n.toWorld(c(.6,1.2,1.87))),d(),l.setPrompt(null)},v4_outside(){h(),s.camera.fov=55,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-3,1.8,.6)),n.toWorld(c(0,.7,-.6))),d(),l.setPrompt(null)},v4_lighthouse(){h("lighthouse");const y=e.gallery,b=y.at(1.25,.6);t.place(b.x,b.y,b.z,y.doorYaw+.6);const T=y.at(3.6,1.5);T.y+=1.7;const E=b.clone().add(c(.6,.2,1.2));u(T,E),d(),l.setPrompt(null)},v4_grass(){h();const y=e.terrain;u(c(1.2,y.at(1.2,2.6)+.75,2.6),c(3.2,y.at(3.2,4.6)-.2,4.8)),d(),l.setPrompt(null)},v4_walk(){h();const y=p(-6.4,8.6,1,0,60,!1);for(let T=0;T<80&&Math.abs(t.phase-.04)>.015;T++)s.time+=1/120,t.update(1/120,y,e,!1),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.7,.65,1.7)),b.clone().add(c(0,.55,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_shore(){h(),t.place(0,e.getTerrainHeight(0,6),6,0),s.time=3.1,u(c(-6.2,2.3,5.4),c(-9.6,0,8.6)),d(1),l.setPrompt(null)},v3_run(){h();const y=p(-6.6,8.7,1,0,45,!0);for(let T=0;T<40&&(t.phase+.5)%.5>.04;T++)s.time+=1/120,t.update(1/120,y,e,!0),s.dust.update(1/120),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.45,.7,1.75)),b.clone().add(c(-.15,.52,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_jump(){h();const y=-7,b=8.6;t.place(y,e.getTerrainHeight(y,b),b,.9),t.jump();for(let E=0;E<17;E++)t.update(1/60,c(0,0,0),e,!1);const T=t.position.clone();u(c(T.x+2.3,t.groundY+1.05,T.z+.9),c(T.x,t.groundY+.95,T.z)),a.update(s.time,s.camera,T),s.render(),l.setPrompt(null)},v3_bench(){h();const y=f("bench");u(y.f.toWorld(c(.85,.8,1.55)),y.f.toWorld(c(0,.48,0))),d(),l.setPrompt(null)},v3_cabin(){h("cabin"),s.camera.fov=78,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.8,-1.6)),n.toWorld(c(-.8,1.4,1.6))),d(),l.setPrompt(null)},dusk_overview(){h(),s.setTime("dusk");const y=i.get("log");t.place(y.approach.x+.2,e.getTerrainHeight(y.approach.x+.2,y.approach.z+1.2),y.approach.z+1.2,.6),u(c(17,7.2,19),c(-2.5,3.4,.5)),s.time=3.2,d(),s.atmo.beacon.rotation.y=1.1,s.render(),l.setPrompt(null)},skip_charge(){h();const y=e.pierRect.z1-.6;for(t.place(0,e.getTerrainHeight(0,y),y,0),r.begin();r.power<.8;)s.step(1/60);u(c(-2.3,t.position.y+1.45,y-1.6),c(.1,.55,y+2.6)),s.step(0),s.render()},skip_splash(){h();const y=e.pierRect.z1-.6;t.place(0,e.getTerrainHeight(0,y),y,0),r.begin(),r.power=.8,r.angle=.2,r.release(),r.launch();const b=r.events.filter(S=>S.type==="skip"),T=b[5].t+(b[6].t-b[5].t)*.6;for(;r.t<T;)s.step(1/120);const E=b[5].p,w=b[4].p;u(c(w.x-3,1.8,w.z-2.2),c(E.x-.1,.25,E.z-.9)),s.render()},cabin_cozy(){h("cabin"),f("bed"),s.camera.fov=64,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-.5,1.9,1.6)),n.toWorld(c(.6,.7,-1))),d()},cabin_paintings(){h("cabin"),f("bed"),s.camera.fov=66,s.camera.updateProjectionMatrix(),u(n.toWorld(c(0,1.6,1.6)),n.toWorld(c(0,1.2,-1.2))),d(),l.setPrompt(null)},footprints_fireflies(){h(),s.setTime("dusk");const y=-6.2,b=9;t.place(y,e.getTerrainHeight(y,b),b,Math.atan2(-.3,-.95));const T=c(-.3,0,-.95).normalize();for(let w=0;w<150;w++)s.time+=1/60,t.update(1/60,T,e,!1),s.prints.update(s.time);const E=t.position.clone();u(E.clone().add(c(-1.6,1.6,2.6)),E.clone().add(c(.3,.5,-.4))),d(1),l.setPrompt(null)},overview(){h(),t.place(.4,e.getTerrainHeight(.4,9),9,.3),u(c(14,7.5,25),c(0,2.6,1)),d()},skipping(){h();const y=e.pierRect.z1-.35;t.place(0,e.getTerrainHeight(0,y),y,0),r.begin(),r.power=.6,r.angle=.2,r.release(),r.launch();const b=r.events.filter(w=>w.type==="skip"),T=b[2].t+.08;for(;r.t<T;)s.step(1/60);const E=b[1].p;u(c(-1.6,t.position.y+1.7,y-2.8),c(.15,.3,(y+E.z)/2+.3)),s.render()},barefoot_closeup(){h("cabin");const y=i.get("bed");for(t.place(y.approach.x,y.approach.y,y.approach.z,y.f.yaw+Math.PI/2),i.enter(y);i.active.i<1;)i.update(1/60);i.active.t=0;const T=y.approach.clone().clone().lerp(n.sandalAnchor,.5);u(T.clone().add(c(.75*n.bedSide,.38,.55).applyAxisAngle(c(0,1,0),n.yaw)),T.clone().add(c(0,.06,0))),d()},bed_sleep_closeup(){h("cabin"),f("bed");const y=c(0,1,0),b=t.rig.bonePos("Head").add(c(0,.1,-.08).applyAxisAngle(y,n.yaw));u(b.clone().add(c(.18,.62,.32).applyAxisAngle(y,n.yaw)),b),d()},bed_sleep_full(){h("cabin");const y=f("bed"),b=y.f.toWorld(c(.3,.45,-.1));u(y.f.toWorld(c(1.9*n.bedSide,1.8,1.4)),b),d()},lounger(){h();const y=f("lounger");u(y.f.toWorld(c(1.7,1.15,1.3)),y.f.toWorld(c(0,.45,0))),d()},bench(){h();const b=f("bench").f.pos,T=e.campfire.holder.position,E=b.clone().addScaledVector(b.clone().sub(T).setY(0).normalize(),2.2).add(c(0,1,1.3));u(E,b.clone().lerp(T,.18).add(c(0,.5,0))),d()},campfire(){h();const y=f("log");u(y.f.toWorld(c(2.3,1.2,1.9)),y.f.toWorld(c(0,.4,.8))),d()},chair(){h("cabin");const y=f("chair");u(y.f.toWorld(c(1.3,.95,-.5)),y.f.toWorld(c(0,.4,.1))),d()}};window.__ISLAND_QA__={ready:!0,shots:Object.keys(v),shot(y){return s.paused=!0,v[y](),y},resume(){h(),s.paused=!1},game:s}}function qy(){const s=new de,t=new qe({color:16513266,roughness:.8,side:Ie,emissive:3815994}),e=new qe({color:9279651,roughness:.8,side:Ie,emissive:2236962}),n=new ie(new Nn(.1,10,8),t);n.scale.set(.8,.7,2.6),s.add(n);const i=new ie(new Nn(.065,8,6),t);i.position.set(0,.04,.24),s.add(i);const r=new ie(new zo(.02,.08,6).rotateX(Math.PI/2),new qe({color:15245376}));r.position.set(0,.03,.33),s.add(r);const o=new ie(new zo(.07,.18,4).rotateX(-Math.PI/2),t);o.scale.y=.3,o.position.z=-.3,s.add(o);const a=(c,h,u)=>{const d=new Dr;return d.moveTo(0,h*.5),d.lineTo(c,u*.4),d.lineTo(c,-u*.6),d.lineTo(0,-h*.5),new dl(d).rotateX(Math.PI/2)},l=[];for(const c of[-1,1]){const h=new de;h.position.set(c*.05,.02,.03),h.scale.x=c,s.add(h);const u=new de,d=new ie(a(.32,.2,.15),t);u.add(d);const f=new de;f.position.x=.32,u.add(f),f.add(new ie(a(.3,.15,.04),e)),h.add(u),l.push({root:u,tip:f})}return s.scale.setScalar(1.25),{g:s,wings:l}}function Yy(){return new hn({uniforms:{uA:{value:0}},transparent:!0,depthWrite:!1,blending:wn,side:Ie,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along = 1.-vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.1);
        float a = pow(1.-along, 1.4) * smoothstep(0., .04, along) * edge * uA;
        gl_FragColor = vec4(vec3(1., .82, .5) * a, a); }`})}function jy(s){const t=new de;s.group.add(t);const e=Ur(),n=[];[[2,4,9,11.5,.16],[-3,0,12,13,-.12],[4,10,7,9.5,.2],[-6,6,10,12,.14],[0,-4,14,15,-.1]].forEach(([E,w,S,C,A],N)=>{const k=qy();t.add(k.g),n.push({...k,cx:E,cz:w,r:S,y:C,sp:A,ph:N*1.7})});const r=s.props.lighthouse,o=new de;o.position.set(r.x,r.holder.position.y+6.55,r.z),t.add(o);const a=Yy();for(const E of[0,Math.PI]){const S=new on(.18,2.6,22,32,1,!0);S.translate(0,-22/2,0),S.rotateZ(Math.PI/2);const C=new ie(S,a);C.rotation.y=E,C.rotation.z=-.06,C.renderOrder=5,o.add(C)}const l=new Mi(new Ni({map:e,color:16760944,transparent:!0,blending:wn,depthWrite:!1,opacity:0}));l.position.copy(o.position),l.scale.setScalar(3.2),t.add(l);const c=s.props.wooden_cabin,h=new Ni({map:e,color:16752704,transparent:!0,opacity:0,blending:wn,depthWrite:!1}),u=new Mi(h);u.position.set(-1.216*Le,1.9*Le,1.2*Le),u.scale.setScalar(.9),c.holder.add(u);const d=new Es(16754768,0,6,1.5);d.position.set(.1*Le,1.8*Le,1.9*Le),c.holder.add(d);const f=[];let p=91;const x=()=>(p=p*16807%2147483647)/2147483647,g=(E,w,S,C)=>{for(let A=0,N=0;A<C&&N<C*6;N++){const k=x()*Math.PI*2,B=.5+x()*S,O=E+Math.cos(k)*B,F=w+Math.sin(k)*B,D=s.terrain.at(O,F);D<.05||s.onPier(O,F)||(f.push({x:O,y:D+.35+x()*1.3,z:F,ph:x()*6.28,sp:.4+x()*.5,r:.25+x()*.45}),A++)}};for(const[E,w]of s.palms)g(E,w,2.4,16);g(s.cabinDoor.x,s.cabinDoor.z,2,14);for(const[E,w]of[[-3,2.5],[2.5,3.5],[-1.5,.5],[4,-2.5],[-4.5,0],[.5,4.5]])g(E,w,1.8,8);const m=new Float32Array(f.length*3),_=new Float32Array(f.length*3),M=new Oe;M.setAttribute("position",new Fe(m,3).setUsage(ws)),M.setAttribute("color",new Fe(_,3).setUsage(ws));const v=new Ko(M,new jo({map:e,size:.3,vertexColors:!0,transparent:!0,depthWrite:!1,blending:wn,toneMapped:!1,fog:!1}));v.frustumCulled=!1,v.renderOrder=6,t.add(v);let y=0;function b(E){y=E==="dusk"?1:0,v.visible=y>0,a.uniforms.uA.value=y*.85,o.visible=l.visible=y>0,h.opacity=y*.5,d.intensity=y*4,s.fire.dusk=y}b("morning");function T(E){for(const w of n){const S=w.ph+E*w.sp,C=w.cx+Math.cos(S)*w.r,A=w.cz+Math.sin(S)*w.r,N=w.y+Math.sin(E*.3+w.ph)*.8;w.g.position.set(C,N,A);const k=Math.sign(w.sp);w.g.rotation.set(0,Math.atan2(-Math.sin(S)*k,Math.cos(S)*k),0),w.g.rotateZ(.28*k);const B=oe.smoothstep(Math.sin(E*.45+w.ph*2),.55,.9),O=Math.sin(E*7+w.ph)*.55*B;for(const F of w.wings)F.root.rotation.z=.12+O,F.tip.rotation.z=-.22+O*.6}y&&(f.forEach((w,S)=>{const C=E*w.sp+w.ph;m[S*3]=w.x+Math.sin(C*.7)*w.r,m[S*3+1]=w.y+Math.sin(C*1.3+w.ph)*.18,m[S*3+2]=w.z+Math.cos(C*.55)*w.r;const A=.4+.6*Math.pow(.5+.5*Math.sin(E*1.4*w.sp+w.ph*3),1.5);_[S*3]=1.6*A,_[S*3+1]=1.15*A,_[S*3+2]=.4*A}),M.attributes.position.needsUpdate=!0,M.attributes.color.needsUpdate=!0),o.rotation.y=E*.45,l.material.opacity=y*(.75+Math.sin(E*2)*.1)}return{group:t,beacon:o,gulls:n,fireflies:v,setTime:b,update:T}}class Ky{constructor({onAction:t,onThrowStart:e,onThrowEnd:n,onThrowAim:i,onJump:r,onWake:o}){this.x=0,this.y=0;const a=this.root=document.createElement("div");a.className="touch-ui",a.innerHTML='<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn jump-btn">跳跃</button><button class="tbtn throw-btn">投掷</button></div>',document.body.append(a);const l=a.querySelector(".stick"),c=a.querySelector(".knob");let h=null,u=0,d=0;const f=46,p=b=>{let T=b.clientX-u,E=b.clientY-d;const w=Math.hypot(T,E);w>f&&(T*=f/w,E*=f/w),this.x=T/f,this.y=-E/f,c.style.transform=`translate(${T}px, ${E}px)`},x=b=>{b.pointerId===h&&(h=null,this.x=this.y=0,c.style.transform="")};l.addEventListener("pointerdown",b=>{if(b.preventDefault(),b.stopPropagation(),o(),h!==null)return;h=b.pointerId,l.setPointerCapture(h);const T=l.getBoundingClientRect();u=T.left+T.width/2,d=T.top+T.height/2,p(b)}),l.addEventListener("pointermove",b=>{b.pointerId===h&&p(b)}),l.addEventListener("pointerup",x),l.addEventListener("pointercancel",x),l.addEventListener("lostpointercapture",x),this.act=a.querySelector(".act-btn"),this.act.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),o(),t()}),this.jmp=a.querySelector(".jump-btn"),this.jmp.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),o(),r?.()}),this.thr=a.querySelector(".throw-btn");let g=null,m=0,_=0,M=!1;this.thr.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),o(),g===null&&(g=b.pointerId,m=b.clientX,_=b.clientY,M=!1,this.thr.setPointerCapture(g),this.thr.classList.add("down"),e())}),this.thr.addEventListener("pointermove",b=>{if(b.pointerId!==g)return;const T=b.clientX-m,E=b.clientY-_;!M&&Math.hypot(T,E)<12||(M=!0,i?.(T,E),m=b.clientX,_=b.clientY)});const v=b=>{b.pointerId===g&&(g=null,this.thr.classList.remove("down"),n())};addEventListener("pointerup",v),addEventListener("pointercancel",v),this.thr.addEventListener("lostpointercapture",v),this.reset=()=>{h=null,this.x=this.y=0,c.style.transform="",g!==null&&(g=null,this.thr.classList.remove("down"),n())},addEventListener("blur",this.reset),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),a.addEventListener("contextmenu",b=>b.preventDefault());const y=()=>{const b=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||innerWidth<=768;document.body.classList.toggle("touch",b),b||this.reset()};addEventListener("resize",y),y()}get active(){return document.body.classList.contains("touch")}update(t,e,n,i=!0){if(!this.active)return;this.act.classList.toggle("off",!t),this.thr.classList.toggle("off",!e),this.jmp.classList.toggle("off",!i);const r=n&&n.length<=2?n:"互动";this.act.textContent!==r&&(this.act.textContent=r)}}const ys=64,yu=12;function Zy(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d"),e=(i,r,o,a,l)=>{t.save(),t.translate(i,r),t.scale(o/32,a/32);const c=t.createRadialGradient(0,0,0,0,0,32);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.6,`rgba(255,255,255,${l*.8})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,32,0,7),t.fill(),t.restore()};return e(32,44,28,38,1),e(32,96,22,26,.9),e(30,70,16,22,.6),new ks(s)}function $y(s){const t=new mn(.1,.18).rotateX(-Math.PI/2),e=new Uo(new Float32Array(ys),1);e.setUsage(ws),t.setAttribute("aAlpha",e);const n=new hn({uniforms:{map:{value:Zy()},uColor:{value:new kt(7031340)}},vertexShader:`attribute float aAlpha; varying vec2 vUv; varying float vA;
      void main(){ vUv = uv; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; varying float vA;
      void main(){ float a = texture2D(map, vUv).a * vA; if (a < .003) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:Ie,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),i=new Zn(t,n,ys);i.frustumCulled=!1,i.renderOrder=1,i.name="footprints",s.group.add(i);const r=new Float32Array(ys).fill(-1e9);let o=0,a=0;const l=new te,c=new De,h=new L,u=new L(0,1,0),d=new De,f=new L,p=new L;for(let M=0;M<ys;M++)i.setMatrixAt(M,l.makeScale(0,0,0));function x(M,v,y,b,T=1){if(!s.isSand(M,v))return;const E=s.terrain,w=.1,S=E.at(M,v);h.set(E.at(M-w,v)-E.at(M+w,v),2*w,E.at(M,v-w)-E.at(M,v+w)).normalize(),!(h.y<.85)&&(c.setFromUnitVectors(u,h),d.setFromAxisAngle(u,y+Math.PI+(b==="L"?.08:-.08)),c.multiply(d),f.set(M,S+.012,v),p.set(b==="L"?1:-1,1,1),l.compose(f,c,p),i.setMatrixAt(o,l),i.instanceMatrix.needsUpdate=!0,r[o]=a-(1-T)*3,o=(o+1)%ys)}function g(M){a=M;for(let v=0;v<ys;v++){const y=M-r[v],b=y<0||y>yu?0:Math.min(1,y/.12)*(1-oe.smoothstep(y,2,yu));e.setX(v,b*.5)}e.needsUpdate=!0}function m(){r.fill(-1e9),e.array.fill(0),e.needsUpdate=!0}function _(M){n.uniforms.uColor.value.set(M==="dusk"?3809302:6176548)}return{mesh:i,add:x,update:g,clear:m,setTime:_}}const Ms=48;function Jy(s){const t=new Float32Array(Ms*3).fill(-100),e=new Float32Array(Ms),n=new Float32Array(Ms),i=new Oe;i.setAttribute("position",new Fe(t,3).setUsage(ws)),i.setAttribute("aSize",new Fe(e,1).setUsage(ws)),i.setAttribute("aAlpha",new Fe(n,1).setUsage(ws));const r=new hn({uniforms:{map:{value:Ur()},uColor:{value:new kt(15257508)},uScale:{value:600}},vertexShader:`attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uScale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),o=new Ko(i,r);o.frustumCulled=!1,o.renderOrder=3,o.name="sandDust",o.onBeforeRender=(p,x,g)=>{r.uniforms.uScale.value=p.domElement.height*.5*g.projectionMatrix.elements[5]},s.group.add(o);const a=Array.from({length:Ms},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.1}));let l=0;function c(p,x,g,m,_=3,M=1){if(!s.isSand(p,x))return;const v=s.terrain.at(p,x);for(let y=0;y<_;y++){const b=a[l];l=(l+1)%Ms;const T=Math.random()*Math.PI*2,E=.15+Math.random()*.2;b.age=0,b.life=.55+Math.random()*.35,b.x=p+(Math.random()-.5)*.06,b.y=v+.05,b.z=x+(Math.random()-.5)*.06,b.vx=(g*.35+Math.cos(T)*E)*M,b.vz=(m*.35+Math.sin(T)*E)*M,b.vy=(.18+Math.random()*.22)*M,b.s=(.12+Math.random()*.07)*(.8+M*.3)}}function h(p,x){for(let g=0;g<8;g++){const m=g/8*Math.PI*2;c(p+Math.cos(m)*.08,x+Math.sin(m)*.08,Math.cos(m),Math.sin(m),1,1.2)}}function u(p){for(let x=0;x<Ms;x++){const g=a[x];if(g.age>=g.life){n[x]=0,e[x]=0;continue}g.age+=p;const m=Math.min(1,g.age/g.life),_=Math.exp(-p*3.5);g.vx*=_,g.vz*=_,g.vy*=Math.exp(-p*2.5),g.x+=g.vx*p,g.y+=g.vy*p,g.z+=g.vz*p,t[x*3]=g.x,t[x*3+1]=g.y,t[x*3+2]=g.z,e[x]=g.s*(.7+m*1.5),n[x]=.7*Math.min(1,m*8)*(1-m)*(1-m*.5)}i.attributes.position.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0,i.attributes.aAlpha.needsUpdate=!0}function d(){for(const p of a)p.age=9;u(0)}function f(p){r.uniforms.uColor.value.set(p==="dusk"?12618344:15125922)}return{pts:o,puff:c,burst:h,update:u,clear:d,setTime:f}}let Kc=2027;const we=()=>(Kc=Kc*16807%2147483647)/2147483647;function Qy(s,t=13,e=.1){const n=Math.round(2*t/e),i=new Uint8Array(n*n*3),r=new Float32Array(n*n).fill(-99);return s.updateMatrixWorld(!0),s.traverse(o=>{if(!o.isMesh||!o.material.map?.image)return;const a=o.material.map.image,l=512,c=document.createElement("canvas");c.width=c.height=l;const h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(a,0,0,l,l);const u=h.getImageData(0,0,l,l).data,d=o.material.map.flipY,f=o.geometry.attributes.position,p=o.geometry.attributes.uv,x=o.geometry.index,g=new Float32Array(f.count*3),m=new L;for(let M=0;M<f.count;M++)m.fromBufferAttribute(f,M).applyMatrix4(o.matrixWorld),g[M*3]=m.x,g[M*3+1]=m.y,g[M*3+2]=m.z;const _=x?x.count:f.count;for(let M=0;M<_;M+=3){const v=x?x.getX(M):M,y=x?x.getX(M+1):M+1,b=x?x.getX(M+2):M+2,T=(g[v*3]+t)/e,E=(g[v*3+2]+t)/e,w=(g[y*3]+t)/e,S=(g[y*3+2]+t)/e,C=(g[b*3]+t)/e,A=(g[b*3+2]+t)/e,N=(S-A)*(T-C)+(C-w)*(E-A);if(Math.abs(N)<1e-9)continue;const k=Math.max(0,Math.ceil(Math.min(T,w,C))),B=Math.min(n-1,Math.floor(Math.max(T,w,C))),O=Math.max(0,Math.ceil(Math.min(E,S,A))),F=Math.min(n-1,Math.floor(Math.max(E,S,A)));for(let D=O;D<=F;D++)for(let W=k;W<=B;W++){const it=((S-A)*(W-C)+(C-w)*(D-A))/N,X=((A-E)*(W-C)+(T-C)*(D-A))/N,K=1-it-X;if(it<0||X<0||K<0)continue;const rt=it*g[v*3+1]+X*g[y*3+1]+K*g[b*3+1],_t=D*n+W;if(rt<=r[_t])continue;r[_t]=rt;const At=it*p.getX(v)+X*p.getX(y)+K*p.getX(b);let Z=it*p.getY(v)+X*p.getY(y)+K*p.getY(b);d&&(Z=1-Z);const st=(Math.min(l-1,Math.max(0,Z*l|0))*l+Math.min(l-1,Math.max(0,At*l|0)))*4;i[_t*3]=u[st],i[_t*3+1]=u[st+1],i[_t*3+2]=u[st+2]}}}),(o,a,l)=>{const c=Math.round((o+t)/e),h=Math.round((a+t)/e);if(c<0||h<0||c>=n||h>=n)return l[0]=l[1]=l[2]=0,l;const u=(h*n+c)*3;return l[0]=i[u],l[1]=i[u+1],l[2]=i[u+2],l}}function tM(){const s=[],t=[],e=[],n=[];for(let o=0;o<9;o++){const a=o/9*Math.PI*2+we()*.8,l=.015+we()*.05,c=.07+we()*.1,h=.008+we()*.006,u=.04+we()*.07,d=Math.cos(a)*l,f=Math.sin(a)*l,p=Math.cos(a),x=Math.sin(a),g=-x,m=p,_=s.length/3,M=3;for(let v=0;v<=M;v++){const y=v/M,b=h*(1-y*.92),T=d+p*u*y*y,E=f+x*u*y*y,w=c*y;for(const S of[-1,1]){s.push(T+g*b*S,w,E+m*b*S),e.push(p*.3,1,x*.3);const C=.5+y*.7;t.push(C*(.9+y*.25),C,C*(.85-y*.2))}if(v<M){const S=_+v*2;n.push(S,S+1,S+2,S+1,S+3,S+2)}}}const r=new Oe;return r.setAttribute("position",new xe(s,3)),r.setAttribute("normal",new xe(e,3)),r.setAttribute("color",new xe(t,3)),r.setIndex(n),r}function Qa(s,t,e){const n=new qe({roughness:.9,metalness:0,side:Ie,...t});return n.onBeforeCompile=i=>{i.uniforms.uWind=s,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 ip = vec3(instanceMatrix[3]);
      float hk = clamp(position.y / 0.16, 0., 1.);
      float ph = ip.x * 0.9 + ip.z * 0.6;
      float gust = sin(uWind * 1.7 + ph) * 0.6 + sin(uWind * 3.1 + ph * 2.3) * 0.25 + 0.35;
      vec3 wv = vec3(0.8, 0., 0.6) * gust * AMP * hk * hk;
      mat3 fim = mat3(instanceMatrix);
      transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);
    `.replace("AMP",e.toFixed(3))),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},n.customProgramCacheKey=()=>"foliage"+e,n}function eM(s){Kc=2027;const{terrain:t,group:e}=s,n=Qy(s.base),i=[0,0,0],r=s.props.wooden_cabin,o=s.props.lighthouse,a=Math.cos(r.yaw),l=Math.sin(r.yaw),c=(X,K)=>{if(ei(X,K)||ei(X+.15,K)||ei(X-.15,K)||s.onPier(X,K))return!0;const rt=X-r.x,_t=K-r.z,At=rt*a-_t*l,Z=rt*l+_t*a;if(Math.abs(At)<2.35&&Z>-3.1&&Z<1.6||At>-2&&At<1.6&&Z>=1.6&&Z<2.7||At>-.6&&At<1&&Z>=2.7&&Z<3.5||Math.hypot(X-o.x,K-o.z)<2.3)return!0;for(const[st,wt]of s.palms)if(Math.hypot(X-st,K-wt)<.4)return!0;for(const st of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(X-st.x,K-st.z)<.9)return!0;return!1},h=[],u=(X,K,rt)=>K>X*.92&&K>rt*1.6&&K>45;for(let X=0;X<9e4&&h.length<3600;X++){const K=(we()*2-1)*12,rt=-12+we()*20,_t=t.at(K,rt);_t<.45||(n(K,rt,i),!u(i[0],i[1],i[2]))||t.normalY(K,rt,.15)<.82||c(K,rt)||Math.sin(K*1.3+rt*.7)*Math.sin(rt*1.1-K*.4)<-.55&&we()<.6||h.push([K,_t,rt,i[0],i[1],i[2]])}const d=new te,f=new De,p=new L,x=new L,g=new L(0,1,0),m=new kt,_=new Zn(tM(),Qa(s.wind,{vertexColors:!0},.045),Math.max(1,h.length));_.count=h.length,h.forEach(([X,K,rt,_t,At,Z],st)=>{const wt=.6+we()*.75;f.setFromAxisAngle(g,we()*Math.PI*2),d.compose(x.set(X,K-.01,rt),f,p.set(wt*1.2,wt*(.7+we()*.5),wt*1.2)),_.setMatrixAt(st,d),m.setRGB(_t/255,At/255,Z/255,Ne),m.offsetHSL((we()-.5)*.04,.04,(we()-.4)*.04),_.setColorAt(st,m)}),_.receiveShadow=!0,_.computeBoundingSphere(),e.add(_);const M=[];for(let X=0;X<5;X++){const K=X/5*Math.PI*2;M.push(new Zo(.014,6).rotateX(-Math.PI/2+.25).rotateY(-K).translate(Math.cos(K)*.014,.15,Math.sin(K)*.014))}const v=av(M),y=new on(.003,.004,.15,3,1,!0).translate(0,.075,0),b=[];for(let X=0;X<h.length&&b.length<260;X+=1){const K=h[X*7919%h.length];Math.sin(K[0]*.9+1.3)*Math.cos(K[2]*1.1)<.3||we()<.4||b.push(K)}const T=new Zn(v,Qa(s.wind,{emissive:2236962},.04),Math.max(1,b.length)),E=new Zn(y,Qa(s.wind,{color:5204522},.04),Math.max(1,b.length));T.count=E.count=b.length;const w=[16774888,16765530,16747120,16774888,16763210];b.forEach(([X,K,rt],_t)=>{const At=.8+we()*.5;f.setFromAxisAngle(g,we()*6.28),d.compose(x.set(X+.03,K-.01,rt),f,p.set(At,At,At)),T.setMatrixAt(_t,d),E.setMatrixAt(_t,d),T.setColorAt(_t,m.set(w[Math.floor(we()*w.length)]))});for(const X of[T,E])X.receiveShadow=!0,X.computeBoundingSphere(),e.add(X);const S=s.beach.shore,C=[],A=[],N=[];for(let X=0;X<4e4&&(C.length<260||A.length<110||N.length<6);X++){const K=(we()*2-1)*12,rt=3+we()*9;if(!s.isSand(K,rt)||c(K,rt))continue;const _t=t.at(K,rt);if(t.normalY(K,rt,.12)<.9)continue;const At=-S.at(K,rt);if(At<.35)continue;const Z=At<1.6;C.length<260&&(Z||we()<.12)?C.push([K,_t,rt]):A.length<110&&Z?A.push([K,_t,rt]):N.length<6&&At>1&&At<2.4&&we()<.05&&N.push([K,_t,rt])}const k=(X,K,rt,_t)=>{const At=new Zn(X,rt,Math.max(1,K.length));return At.count=K.length,K.forEach((Z,st)=>{_t(Z,st,At),At.setMatrixAt(st,d)}),At.receiveShadow=!0,At.computeBoundingSphere(),e.add(At),At},B=new ln,O=k(new fl(1,1),C,new qe({roughness:.7}),([X,K,rt],_t,At)=>{const Z=.005+Math.pow(we(),3)*.016;f.setFromEuler(B.set(0,we()*6.28,0)),d.compose(x.set(X,K+Z*.15,rt),f,p.set(Z*1.3,Z*.55,Z)),At.setColorAt(_t,m.setHSL(.07+we()*.04,.15+we()*.15,.22+we()*.2))}),F=new Nn(1,10,4,0,Math.PI,0,Math.PI/2),D=F.attributes.position;for(let X=0;X<D.count;X++){const K=Math.atan2(D.getZ(X),D.getX(X)),rt=1+.08*Math.sin(K*12);D.setXYZ(X,D.getX(X)*rt,D.getY(X)*.35,D.getZ(X)*rt)}F.computeVertexNormals();const W=k(F,A,new qe({roughness:.45,side:Ie}),([X,K,rt],_t,At)=>{const Z=.012+we()*.014;f.setFromEuler(B.set((we()-.5)*.3,we()*6.28,0)),d.compose(x.set(X,K+.002,rt),f,p.set(Z,Z,Z)),At.setColorAt(_t,m.set([16180948,15910056,15258288,16446698][_t%4]))}),it=k(new on(.014,.022,1,8).rotateZ(Math.PI/2),N,new qe({color:10126440,roughness:1}),([X,K,rt])=>{const _t=.18+we()*.16;f.setFromEuler(B.set(0,we()*6.28,0)),d.compose(x.set(X,K+.008,rt),f,p.set(_t,.8,1))});return it.castShadow=!0,{grass:_,flowers:T,pebble:O,shell:W,wood:it,counts:{grass:h.length,flowers:b.length,pebbles:C.length,shells:A.length,woods:N.length},colorAt:n}}const zs=document.createElement("div");zs.className="loading";zs.textContent="正在登上小岛……";document.body.append(zs);async function nM(){const s=document.getElementById("app"),t=new ov({antialias:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=Su,t.toneMapping=wu,t.outputColorSpace=Ne,s.append(t.domElement);const e=new ip,n=new yn(50,innerWidth/innerHeight,.05,900),i=new Ay(n,t.domElement),r=new Gy,[o,a]=await Promise.all([ry(e),bl.create(e)]),l=oy(e,t),c=dy(e,o.props.wooden_cabin),h=eM(o),u=jy(o),d=$y(o),f=Jy(o),p={renderer:t,scene:e,camera:n,orbit:i,island:o,ocean:l,cabin:c,foliage:h,atmo:u,prints:d,dust:f,boy:a,audio:r,space:"island",time:0,paused:!1},x=new Wy({times:Sf,onTime:A=>p.setTime(A),onMute:A=>r.setMuted(A),onAction:()=>p.action(),onSkipToggle:()=>p.skip.forced=!p.skip.forced,onThrowStart:()=>{r.init(),p.throwStart()},onThrowEnd:()=>p.skip.release()});p.hud=x,p.setTime=A=>{l.setTime(A),u.setTime(A),d.setTime(A),f.setTime(A),x.setTime(A),c.setTime(A),p.skip&&p.skip.fx.tint.set(A==="dusk"?16767152:16777215)},x.setTime(l.time);const g=p.furniture=new Vy({boy:a,island:o,cabin:c,hud:x}),m=p.skip=new Fy({scene:e,boy:a,island:o,hud:x,audio:r}),_=new L;a.onStep=A=>{const N=o.layerAt(a.position.x,a.position.z);if(r.step(p.space!=="island"||o.onPier(a.position.x,a.position.z)||!!N),p.space!=="island"||a.gaitAmt<.3||N)return;const k=wf(a.jog),B=a.stride*k*.5*a.gaitAmt+.02,O=A==="L"?.08:-.08,F=Math.sin(a.yaw),D=Math.cos(a.yaw);if(_.set(a.position.x+F*B+D*O,0,a.position.z+D*B-F*O),d.add(_.x,_.z,a.yaw,A),a.jog>.45){const W=-a.stride*k*.5-.04;f.puff(a.position.x+F*W-D*O,a.position.z+D*W+F*O,-F,-D,4,a.jog)}},a.onLand=()=>{const A=a.position,N=o.layerAt(A.x,A.z);r.step(p.space!=="island"||o.onPier(A.x,A.z)||!!N),p.space==="island"&&!N&&f.burst(A.x,A.z)};const M=o.gallery;p.world=()=>p.space==="cabin"?c:p.space==="lighthouse"?M:o,p.setSpace=(A,N=!1)=>{const k=p.space;p.space=A,p.camTween=null,N||(p.doorWalk=null,p.busy=!1,c.setDoor(0)),o.nav.climber=!1;const B=A==="cabin",O=A==="lighthouse";i.clamp=B?W=>c.clampCamera(W):O?null:W=>{const it=o.getTerrainHeight(W.x,W.z);W.y=Math.max(W.y,Math.max(it,0)+.3)},i.occlude=B?null:O?W=>M.occludes(W):(W,it)=>o.occludes(W,it);const F={yaw:i.yaw,dist:i.dist,pitch:i.pitch};let D;if(B)a.place(c.entry.x,c.entry.y,c.entry.z,c.yaw+Math.PI),D={yaw:c.yaw+Math.PI-.35,dist:2.2,pitch:.42};else if(O)a.place(M.top.x,M.top.y,M.top.z,M.doorYaw+.35),D={yaw:M.doorYaw+.35+1.25,dist:3,pitch:.3};else if(k==="lighthouse"){const W=M.entry;a.place(W.x,W.y,W.z,M.doorYaw),D={yaw:a.yaw-Math.PI*.5,dist:4.2,pitch:.32}}else{const W=o.cabinDoor;a.place(W.x,W.y,W.z,c.yaw),D={yaw:a.yaw+.35,dist:3.6,pitch:.3}}N?(D.yaw=F.yaw+Math.atan2(Math.sin(D.yaw-F.yaw),Math.cos(D.yaw-F.yaw)),p.camTween={from:F,to:D,t:0}):(Object.assign(i,D),i.follow(a.position.clone().add(new L(0,.7,0)),0,!0))};const v=A=>{if(p.busy)return;const N=A==="lighthouse"||p.space==="lighthouse";if(p.busy=!0,N){x.setFade(!0),setTimeout(()=>{p.setSpace(A),x.setFade(!1),p.busy=!1},220);return}const k=a.position.clone(),B=(A==="cabin"?c.entry:o.cabinDoor).clone(),O=A==="cabin"?[o.cabinDoor.clone(),B]:[c.exit.clone(),B];p.doorWalk={path:[k,...O],space:A,t:0}};p.transition=v,p.context=()=>{if(p.busy)return null;if(g.active)return g.active.i===g.active.seq.length-1?{key:"E",text:g.active.it.kind==="bed"?"起床":"起身",fn:()=>g.exit()}:null;if(m.busy)return null;const A=a.position;if(p.space==="cabin"&&Math.hypot(A.x-c.exit.x,A.z-c.exit.z)<.6)return{key:"E",text:"走出木屋",fn:()=>v("island")};const N=g.nearest(p.space);return N?{key:"E",text:N.label,fn:()=>g.enter(N)}:p.space==="lighthouse"?Math.hypot(A.x-M.exit.x,A.z-M.exit.z)<.75?{key:"E",text:"下灯塔",fn:()=>v("island")}:null:p.space==="island"&&Math.hypot(A.x-o.cabinDoor.x,A.z-o.cabinDoor.z)<1.1&&Math.abs(A.y-o.cabinDoor.y)<.3?{key:"E",text:"进入木屋",fn:()=>v("cabin")}:p.space==="island"&&Math.hypot(A.x-M.entry.x,A.z-M.entry.z)<1.5?{key:"E",text:"登塔观景",fn:()=>v("lighthouse")}:p.space==="island"&&m.zone()?{key:"F",text:"按住蓄力打水漂",fn:()=>{m.begin()&&setTimeout(()=>m.release(),900)}}:null},p.action=()=>p.context()?.fn();const y=new Set;addEventListener("keydown",A=>{if(r.init(),y.add(A.code),A.code==="Space"&&(A.preventDefault(),A.repeat||p.jump()),A.code==="KeyF"&&!A.repeat&&p.throwStart(),A.code==="KeyE"&&!A.repeat){const N=p.context();N?.key==="E"&&N.fn()}}),addEventListener("keyup",A=>{y.delete(A.code),A.code==="KeyF"&&m.release()}),addEventListener("blur",()=>{y.clear(),m.release()}),p.canThrow=()=>p.space==="island"&&!g.active&&!p.busy&&!m.busy&&!a.airborne&&!!m.zone(),p.throwStart=()=>{p.canThrow()&&m.begin()},p.canJump=()=>!g.active&&!p.busy&&!m.busy&&!a.locked,p.jump=()=>{p.canJump()&&a.jump()};const b=p.touch=new Ky({onWake:()=>r.init(),onAction:()=>{const A=p.context();A?.key==="E"&&A.fn()},onThrowStart:()=>{p.canThrow()?m.begin():p.space==="island"&&!m.busy&&!g.active&&x.toast("走到海边或栈桥尽头再打水漂吧")},onThrowEnd:()=>m.release(),onThrowAim:(A,N)=>m.nudgeAim(-A*.006,-N*.004),onJump:()=>p.jump()});let T=null;t.domElement.addEventListener("pointerdown",A=>{if(r.init(),!(A.button!==0||A.pointerType!=="mouse"||!p.canThrow())){if(m.forced){m.begin()&&(i.blockDrag=!0);return}T={x:A.clientX,y:A.clientY,t:setTimeout(()=>{T=null,p.canThrow()&&m.begin()&&(i.blockDrag=!0)},220)}}}),addEventListener("pointermove",A=>{T&&Math.hypot(A.clientX-T.x,A.clientY-T.y)>6&&(clearTimeout(T.t),T=null)}),addEventListener("pointerup",()=>{T&&(clearTimeout(T.t),T=null),i.blockDrag&&(i.blockDrag=!1,m.release())});const E=()=>{t.setSize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<1?68:50,n.updateProjectionMatrix()};addEventListener("resize",E),E();const w=(...A)=>A.some(N=>y.has(N))?1:0;p.step=A=>{p.time+=A;const N=w("KeyW","ArrowUp")-w("KeyS","ArrowDown")||b.y,k=w("KeyD","ArrowRight")-w("KeyA","ArrowLeft")||b.x,B=new L;if(!m.busy&&!p.busy&&(N||k)){const K=i.forward(),rt=new L(-K.z,0,K.x);B.addScaledVector(K,N).addScaledVector(rt,k),B.length()>1&&B.normalize()}m.update(A,m.state==="charge"?-k:0,m.state==="charge"?N:0);const O=!!w("ShiftLeft","ShiftRight")||Math.hypot(b.x,b.y)>=.65;if(p.doorWalk){const K=p.doorWalk;K.t=Math.min(1,K.t+A/1.1);const[rt,_t,At]=K.path,Z=rt.distanceTo(_t),st=_t.distanceTo(At),wt=Z+st||1,Bt=oe.smoothstep(K.t,.12,1),Ot=Bt*wt,[ce,ue,U]=Ot<Z?[rt,_t,Ot/(Z||1)]:[_t,At,(Ot-Z)/(st||1)],ut=ce.clone().lerp(ue,U),ct=Math.atan2(ue.x-ce.x,ue.z-ce.z);a.place(ut.x,ut.y,ut.z,ct),a.phase=(a.phase+A*2.4)%1,a.setPose(Sl(a.phase,.36,.3+.7*Math.sin(Math.PI*Bt),0)),c.setDoor(oe.smoothstep(K.t,0,.3)),K.t>=1&&(p.doorWalk=null,p.setSpace(K.space,!0),p.busy=!1)}else c.doorOpen>0&&c.setDoor(Math.max(0,c.doorOpen-A*2.2)),a.update(A,B,p.world(),O);if(p.camTween){const K=p.camTween;K.t=Math.min(1,K.t+A/.8);const rt=K.t*K.t*(3-2*K.t);for(const _t of["yaw","dist","pitch"])i[_t]=K.from[_t]+(K.to[_t]-K.from[_t])*rt;K.t>=1&&(p.camTween=null)}g.update(A),o.update(p.time),u.update(p.time),d.update(p.time),f.update(A);const F=g.active?g.focus():a.position.clone().add(new L(0,.7,0));if(!g.active&&a.airborne&&(F.y=a.groundY+.7+(a.position.y-a.groundY)*.45),m.busy&&!i.fixed){const K=m.state==="fly"||m.state==="done"?m.flyDir:m.dir(),rt=Math.atan2(-K.x,-K.z)+(n.aspect<1?.25:.55),_t=Math.atan2(Math.sin(rt-i.yaw),Math.cos(rt-i.yaw));if((m.state==="charge"||m.state==="throw")&&(i.yaw+=_t*Math.min(1,A*4),i.pitch+=(.38-i.pitch)*Math.min(1,A*3),i.dist+=(4.6-i.dist)*Math.min(1,A*3)),F.addScaledVector(K,.8),m.state==="fly"||m.state==="done"){const At=m.state==="fly"?m.stone.position:m.endPos,Z=m.state==="fly"?oe.smoothstep(m.t,.25,1.1):1-oe.smoothstep(m.t,.7,1.8),st=At.clone().addScaledVector(K,-1).setY(.2);F.lerp(st,Z*.92),i.yaw+=_t*Math.min(1,A*2),i.pitch+=((Z>.3?.3:.38)-i.pitch)*Math.min(1,A*2),i.dist+=((Z>.3?5:4.6)-i.dist)*Math.min(1,A*2)}}i.follow(F,A),l.update(p.time,n,a.position);const D=p.context(),W=b.active&&D?.key==="F"?null:D;x.setPrompt(W?.key,W?.text);const it=m.state==="charge"||p.canThrow();x.setThrow(it,m.state==="charge"),b.update(D?.key==="E",it,D?.key==="E"?D.text:"",p.canJump());const X=Math.hypot(a.position.x-o.campfire.x,a.position.z-o.campfire.z);r.update(A,p.space==="cabin"?.35:1,p.space==="cabin"?0:Math.max(0,1-X/6))},p.render=()=>t.render(e,n);const S=new L(0,0,8);p.setSpace("island"),a.place(S.x,o.getTerrainHeight(S.x,S.z),S.z,0),i.yaw=Math.PI,i.follow(a.position.clone().add(new L(0,.7,0)),0,!0),Xy(p);let C=performance.now();t.setAnimationLoop(A=>{const N=Math.min(.05,(A-C)/1e3);C=A,!p.paused&&(p.step(N),p.render())}),zs.style.opacity=0,setTimeout(()=>zs.remove(),700)}nM().catch(s=>{console.error(s),zs.textContent="加载失败："+s.message});
