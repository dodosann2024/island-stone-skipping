(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Qc="180",Of=0,Ll=1,zf=2,Ru=1,Cu=2,pi=3,Si=0,bn=1,Ne=2,Ii=0,bs=1,Mn=2,Il=3,Dl=4,Bf=5,qi=100,kf=101,Hf=102,Vf=103,Gf=104,Wf=200,Xf=201,qf=202,Yf=203,ec=204,nc=205,jf=206,Kf=207,$f=208,Zf=209,Jf=210,Qf=211,td=212,ed=213,nd=214,ic=0,sc=1,rc=2,Rs=3,oc=4,ac=5,cc=6,lc=7,Pu=0,id=1,sd=2,Di=0,rd=1,od=2,ad=3,Lu=4,cd=5,ld=6,hd=7,Nl="attached",ud="detached",Iu=300,Cs=301,Ps=302,hc=303,uc=304,jo=306,bi=1e3,gi=1001,Fo=1002,gn=1003,Du=1004,cr=1005,Sn=1006,Ao=1007,xi=1008,ri=1009,Nu=1010,Uu=1011,vr=1012,tl=1013,Ki=1014,Wn=1015,Nr=1016,el=1017,nl=1018,_r=1020,Fu=35902,Ou=35899,zu=1021,Bu=1022,En=1023,yr=1026,Mr=1027,Ko=1028,il=1029,ku=1030,sl=1031,rl=1033,Ro=33776,Co=33777,Po=33778,Lo=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,_c=37808,yc=37809,Mc=37810,Sc=37811,bc=37812,wc=37813,Tc=37814,Ec=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Lc=37820,Ic=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,zc=36285,Bc=36286,Sr=2300,br=2301,sa=2302,Ul=2400,Fl=2401,Ol=2402,fd=2500,dd=0,Hu=1,kc=2,pd=3200,md=3201,Vu=0,gd=1,mi="",Fe="srgb",wn="srgb-linear",Oo="linear",Re="srgb",Qi=7680,zl=519,xd=512,vd=513,_d=514,Gu=515,yd=516,Md=517,Sd=518,bd=519,Hc=35044,ws=35048,Bl="300 es",si=2e3,zo=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kl=1234567;const fr=Math.PI/180,Ls=180/Math.PI;function Xn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ve(s,t,e){return Math.max(t,Math.min(e,s))}function ol(s,t){return(s%t+t)%t}function wd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Td(s,t,e){return s!==t?(e-s)/(t-s):0}function dr(s,t,e){return(1-e)*s+e*t}function Ed(s,t,e,n){return dr(s,t,1-Math.exp(-e*n))}function Ad(s,t=1){return t-Math.abs(ol(s,t*2)-t)}function Rd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Cd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Pd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ld(s,t){return s+Math.random()*(t-s)}function Id(s){return s*(.5-Math.random())}function Dd(s){s!==void 0&&(kl=s);let t=kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nd(s){return s*fr}function Ud(s){return s*Ls}function Fd(s){return(s&s-1)===0&&s!==0}function Od(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bd(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ce={DEG2RAD:fr,RAD2DEG:Ls,generateUUID:Xn,clamp:ve,euclideanModulo:ol,mapLinear:wd,inverseLerp:Td,lerp:dr,damp:Ed,pingpong:Ad,smoothstep:Rd,smootherstep:Cd,randInt:Pd,randFloat:Ld,randFloatSpread:Id,seededRandom:Dd,degToRad:Nd,radToDeg:Ud,isPowerOfTwo:Fd,ceilPowerOfTwo:Od,floorPowerOfTwo:zd,setQuaternionFromProperEuler:Bd,normalize:Ee,denormalize:Jn};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ce{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*x,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const y=Math.sqrt(M),S=Math.atan2(y,m*v);g=Math.sin(g*S)/y,a=Math.sin(a*S)/y}const _=a*v;if(l=l*g+d*_,c=c*g+f*_,h=h*g+p*_,u=u*g+x*_,g===1-a){const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ra=new P,Hl=new Ce;class ge{constructor(t,e,n,i,r,o,a,l,c){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],M=i[4],_=i[7],y=i[2],S=i[5],w=i[8];return r[0]=o*x+a*v+l*y,r[3]=o*g+a*M+l*S,r[6]=o*m+a*_+l*w,r[1]=c*x+h*v+u*y,r[4]=c*g+h*M+u*S,r[7]=c*m+h*_+u*w,r[2]=d*x+f*v+p*y,r[5]=d*g+f*M+p*S,r[8]=d*m+f*_+p*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oa.makeScale(t,e)),this}rotate(t){return this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new ge;function Wu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kd(){const s=wr("canvas");return s.style.display="block",s}const Vl={};function Tr(s){s in Vl||(Vl[s]=!0,console.warn(s))}function Hd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Gl=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const s={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?Oo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[wn]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:Gl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Gl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}const be=Vd();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ts;class Gd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=wr("canvas")),ts.width=t.width,ts.height=t.height;const i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wd=0;class al{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(aa(i[o].image)):r.push(aa(i[o]))}else r=aa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function aa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;const ca=new P;class je extends Bs{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=gi,i=gi,r=Sn,o=xi,a=En,l=ri,c=je.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Xn(),this.name="",this.source=new al(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Iu;je.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,i=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,y=(m+1)/2,S=(h+d)/4,w=(u+x)/4,R=(p+g)/4;return M>_&&M>y?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=w/n):_>y?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=R/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=w/r,i=R/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new je(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new al(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends qd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xu extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),kr.subVectors(this.max,qs),es.subVectors(t.a,qs),ns.subVectors(t.b,qs),is.subVectors(t.c,qs),wi.subVectors(ns,es),Ti.subVectors(is,ns),Fi.subVectors(es,is);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Fi.z,Fi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Fi.z,0,-Fi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Fi.y,Fi.x,0];return!la(e,es,ns,is,kr)||(e=[1,0,0,0,1,0,0,0,1],!la(e,es,ns,is,kr))?!1:(Hr.crossVectors(wi,Ti),e=[Hr.x,Hr.y,Hr.z],la(e,es,ns,is,kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new P,new P,new P,new P,new P,new P,new P,new P],jn=new P,Br=new qn,es=new P,ns=new P,is=new P,wi=new P,Ti=new P,Fi=new P,qs=new P,kr=new P,Hr=new P,Oi=new P;function la(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Oi.fromArray(s,r);const a=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jd=new qn,Ys=new P,ha=new P;class oi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(ha)),this.expandByPoint(Ys.copy(t.center).sub(ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const li=new P,ua=new P,Vr=new P,Ei=new P,fa=new P,Gr=new P,da=new P;class $o{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ua.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(ua);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Vr),a=Ei.dot(this.direction),l=-Ei.dot(Vr),c=Ei.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ua).addScaledVector(Vr,d),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);const n=li.dot(this.direction),i=li.dot(li)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,i,r){fa.subVectors(e,t),Gr.subVectors(n,t),da.crossVectors(fa,Gr);let o=this.direction.dot(da),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);const l=a*this.direction.dot(Gr.crossVectors(Ei,Gr));if(l<0)return null;const c=a*this.direction.dot(fa.cross(Ei));if(c<0||l+c>o)return null;const h=-a*Ei.dot(da);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,$d)}lookAt(t,e,n){const i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ai.crossVectors(n,Cn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ai.crossVectors(n,Cn)),Ai.normalize(),Wr.crossVectors(Cn,Ai),i[0]=Ai.x,i[4]=Wr.x,i[8]=Cn.x,i[1]=Ai.y,i[5]=Wr.y,i[9]=Cn.y,i[2]=Ai.z,i[6]=Wr.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],_=n[11],y=n[15],S=i[0],w=i[4],R=i[8],T=i[12],b=i[1],L=i[5],A=i[9],U=i[13],V=i[2],N=i[6],B=i[10],k=i[14],D=i[3],X=i[7],tt=i[11],ot=i[15];return r[0]=o*S+a*b+l*V+c*D,r[4]=o*w+a*L+l*N+c*X,r[8]=o*R+a*A+l*B+c*tt,r[12]=o*T+a*U+l*k+c*ot,r[1]=h*S+u*b+d*V+f*D,r[5]=h*w+u*L+d*N+f*X,r[9]=h*R+u*A+d*B+f*tt,r[13]=h*T+u*U+d*k+f*ot,r[2]=p*S+x*b+g*V+m*D,r[6]=p*w+x*L+g*N+m*X,r[10]=p*R+x*A+g*B+m*tt,r[14]=p*T+x*U+g*k+m*ot,r[3]=v*S+M*b+_*V+y*D,r[7]=v*w+M*L+_*N+y*X,r[11]=v*R+M*A+_*B+y*tt,r[15]=v*T+M*U+_*k+y*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,M=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,_=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,y=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,S=e*v+n*M+i*_+r*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return t[0]=v*w,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*m-n*d*m)*w,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*m+n*l*m)*w,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*w,t[4]=M*w,t[5]=(h*g*r-p*d*r+p*i*f-e*g*f-h*i*m+e*d*m)*w,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*m-e*l*m)*w,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*w,t[8]=_*w,t[9]=(p*u*r-h*x*r-p*n*f+e*x*f+h*n*m-e*u*m)*w,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*w,t[12]=y*w,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*g+e*u*g)*w,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*g-e*a*g)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,M=l*h,_=l*u,y=n.x,S=n.y,w=n.z;return i[0]=(1-(x+m))*y,i[1]=(f+_)*y,i[2]=(p-M)*y,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+M)*w,i[9]=(g-v)*w,i[10]=(1-(d+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ss.set(i[0],i[1],i[2]).length();const o=ss.set(i[4],i[5],i[6]).length(),a=ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Kn.copy(this);const c=1/r,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=si,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=si,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===si)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===zo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new P,Kn=new ne,Kd=new P(0,0,0),$d=new P(1,1,1),Ai=new P,Wr=new P,Cn=new P,Xl=new ne,ql=new Ce;class hn{constructor(t=0,e=0,n=0,i=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zd=0;const Yl=new P,rs=new Ce,hi=new ne,Xr=new P,js=new P,Jd=new P,Qd=new Ce,jl=new P(1,0,0),Kl=new P(0,1,0),$l=new P(0,0,1),Zl={type:"added"},tp={type:"removed"},os={type:"childadded",child:null},pa={type:"childremoved",child:null};class Oe extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new P,e=new hn,n=new Ce,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new ge}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(js,Xr,this.up):hi.lookAt(Xr,js,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(hi),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Oe.DEFAULT_UP=new P(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new P,ui=new P,ma=new P,fi=new P,as=new P,cs=new P,Jl=new P,ga=new P,xa=new P,va=new P,_a=new Te,ya=new Te,Ma=new Te;class Gn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$n.subVectors(t,e),i.cross($n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){$n.subVectors(i,e),ui.subVectors(n,e),ma.subVectors(t,e);const o=$n.dot($n),a=$n.dot(ui),l=$n.dot(ma),c=ui.dot(ui),h=ui.dot(ma),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return _a.setScalar(0),ya.setScalar(0),Ma.setScalar(0),_a.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),Ma.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(ya,r.y),o.addScaledVector(Ma,r.z),o}static isFrontFacing(t,e,n,i){return $n.subVectors(n,e),ui.subVectors(t,e),$n.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),$n.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;as.subVectors(i,n),cs.subVectors(r,n),ga.subVectors(t,n);const l=as.dot(ga),c=cs.dot(ga);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,i);const h=as.dot(xa),u=cs.dot(xa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(as,o);va.subVectors(t,r);const f=as.dot(va),p=cs.dot(va);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(cs,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Jl.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Jl,a);const m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Sa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=be.workingColorSpace){if(t=ol(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sa(o,r,t+1/3),this.g=Sa(o,r,t),this.b=Sa(o,r,t-1/3)}return be.colorSpaceToWorking(this,i),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return be.workingToColorSpace(dn.copy(this),t),Math.round(ve(dn.r*255,0,255))*65536+Math.round(ve(dn.g*255,0,255))*256+Math.round(ve(dn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(dn.copy(this),e);const n=dn.r,i=dn.g,r=dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Fe){be.workingToColorSpace(dn.copy(this),t);const e=dn.r,n=dn.g,i=dn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(qr);const n=dr(Ri.h,qr.h,e),i=dr(Ri.s,qr.s,e),r=dr(Ri.l,qr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Ut;Ut.NAMES=Yu;let ep=0;class Qn extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=bs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Nn extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new P,Yr=new Et;let np=0;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hc&&(t.usage=this.usage),t}}class ju extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ku extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class _e extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ip=0;const Bn=new ne,ba=new Oe,ls=new P,Pn=new qn,Ks=new qn,en=new P;class Ue extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wu(t)?Ku:ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return ba.lookAt(t),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Pn.min,Ks.min),Pn.expandByPoint(en),en.addVectors(Pn.max,Ks.max),Pn.expandByPoint(en)):(Pn.expandByPoint(Ks.min),Pn.expandByPoint(Ks.max))}Pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(t,c),en.add(ls)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;const c=new P,h=new P,u=new P,d=new Et,f=new Et,p=new Et,x=new P,g=new P;function m(R,T,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(L),a[R].add(x),a[T].add(x),a[b].add(x),l[R].add(g),l[T].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,T=v.length;R<T;++R){const b=v[R],L=b.start,A=b.count;for(let U=L,V=L+A;U<V;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new P,_=new P,y=new P,S=new P;function w(R){y.fromBufferAttribute(i,R),S.copy(y);const T=a[R];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),_.crossVectors(S,T);const L=_.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,T=v.length;R<T;++R){const b=v[R],L=b.start,A=b.count;for(let U=L,V=L+A;U<V;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new ne,zi=new $o,jr=new oi,th=new P,Kr=new P,$r=new P,Zr=new P,wa=new P,Jr=new P,eh=new P,Qr=new P;class se extends Oe{constructor(t=new Ue,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(wa.fromBufferAttribute(u,t),o?Jr.addScaledVector(wa,h):Jr.addScaledVector(wa.sub(e),h))}e.add(Jr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(jr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(jr,th)===null||zi.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,y=M;_<y;_+=3){const S=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);i=to(this,m,t,n,c,h,u,S,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const v=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);i=to(this,o,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,y=M;_<y;_+=3){const S=_,w=_+1,R=_+2;i=to(this,m,t,n,c,h,u,S,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const v=g,M=g+1,_=g+2;i=to(this,o,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function sp(s,t,e,n,i,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Si,a),l===null)return null;Qr.copy(a),Qr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Qr);return c<e.near||c>e.far?null:{distance:c,point:Qr.clone(),object:s}}function to(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Kr),s.getVertexPosition(l,$r),s.getVertexPosition(c,Zr);const h=sp(s,t,e,n,Kr,$r,Zr,eh);if(h){const u=new P;Gn.getBarycoord(eh,Kr,$r,Zr,u),i&&(h.uv=Gn.getInterpolatedAttribute(i,a,l,c,u,new Et)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=Gn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};Gn.getNormal(Kr,$r,Zr,d.normal),h.face=d,h.barycoord=u}return h}class Un extends Ue{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function p(x,g,m,v,M,_,y,S,w,R,T){const b=_/w,L=y/R,A=_/2,U=y/2,V=S/2,N=w+1,B=R+1;let k=0,D=0;const X=new P;for(let tt=0;tt<B;tt++){const ot=tt*L-U;for(let ct=0;ct<N;ct++){const mt=ct*b-A;X[x]=mt*v,X[g]=ot*M,X[m]=V,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(ct/w),u.push(1-tt/R),k+=1}}for(let tt=0;tt<R;tt++)for(let ot=0;ot<w;ot++){const ct=d+ot+N*tt,mt=d+ot+N*(tt+1),Pt=d+(ot+1)+N*(tt+1),Gt=d+(ot+1)+N*tt;l.push(ct,mt,Gt),l.push(mt,Pt,Gt),D+=6}a.addGroup(f,D,T),f+=D,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Is(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function _n(s){const t={};for(let e=0;e<s.length;e++){const n=Is(s[e]);for(const i in n)t[i]=n[i]}return t}function rp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $u(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const op={clone:Is,merge:_n};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zu extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new P,nh=new Et,ih=new Et;class yn extends Zu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class lp extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new yn(hs,us,t,e);i.layers=this.layers,this.add(i);const r=new yn(hs,us,t,e);r.layers=this.layers,this.add(r);const o=new yn(hs,us,t,e);o.layers=this.layers,this.add(o);const a=new yn(hs,us,t,e);a.layers=this.layers,this.add(a);const l=new yn(hs,us,t,e);l.layers=this.layers,this.add(l);const c=new yn(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ju extends je{constructor(t=[],e=Cs,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hp extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ju(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Un(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ii});r.uniforms.tEquirect.value=e;const o=new se(i,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Sn),new lp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class me extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const up={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(up)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fp extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vn=new P;class Er{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Er(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ni extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const $s=new P,ds=new P,ps=new P,ms=new Et,Zs=new Et,tf=new ne,eo=new P,Js=new P,no=new P,sh=new Et,Ea=new Et,rh=new Et;class Mi extends Oe{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qu(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Er(n,3,0,!1)),fs.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new Et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;io(eo.set(-.5,-.5,0),ps,o,ds,i,r),io(Js.set(.5,-.5,0),ps,o,ds,i,r),io(no.set(.5,.5,0),ps,o,ds,i,r),sh.set(0,0),Ea.set(1,0),rh.set(1,1);let a=t.ray.intersectTriangle(eo,Js,no,!1,$s);if(a===null&&(io(Js.set(-.5,.5,0),ps,o,ds,i,r),Ea.set(0,1),a=t.ray.intersectTriangle(eo,no,Js,!1,$s),a===null))return;const l=t.ray.origin.distanceTo($s);l<t.near||l>t.far||e.push({distance:l,point:$s.clone(),uv:Gn.getInterpolation($s,eo,Js,no,sh,Ea,rh,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function io(s,t,e,n,i,r){ms.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Zs.x=r*ms.x-i*ms.y,Zs.y=i*ms.x+r*ms.y):Zs.copy(ms),s.copy(t),s.x+=Zs.x,s.y+=Zs.y,s.applyMatrix4(tf)}const oh=new P,ah=new Te,ch=new Te,dp=new P,lh=new ne,so=new P,Aa=new oi,hh=new ne,Ra=new $o;class pp extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nl,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,so),this.boundingBox.expandByPoint(so)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,so),this.boundingSphere.expandByPoint(so)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),t.ray.intersectsSphere(Aa)!==!1&&(hh.copy(i).invert(),Ra.copy(t.ray).applyMatrix4(hh),!(this.boundingBox!==null&&Ra.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ra)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ud?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ah.fromBufferAttribute(i.attributes.skinIndex,t),ch.fromBufferAttribute(i.attributes.skinWeight,t),oh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=ch.getComponent(r);if(o!==0){const a=ah.getComponent(r);lh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(dp.copy(oh).applyMatrix4(lh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class ef extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ur extends je{constructor(t=null,e=1,n=1,i,r,o,a,l,c=gn,h=gn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uh=new ne,mp=new ne;class ll{constructor(t=[],e=[]){this.uuid=Xn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ne;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:mp;uh.multiplyMatrices(a,e[r]),uh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ll(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ur(e,t,t,En,Wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ef),this.bones.push(o),this.boneInverses.push(new ne().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Bo extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new ne,fh=new ne,ro=[],dh=new qn,gp=new ne,Qs=new se,tr=new oi;class Dn extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),dh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(dh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),tr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),fh.multiplyMatrices(n,gs),Qs.matrixWorld=fh,Qs.raycast(t,ro);for(let o=0,a=ro.length;o<a;o++){const l=ro[o];l.instanceId=r,l.object=this,e.push(l)}ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(i*this.count),i,this.count,Ko,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ca=new P,xp=new P,vp=new ge;class Gi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ca.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ca),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vp.getNormalMatrix(t),i=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new oi,_p=new Et(.5,.5),oo=new P;class hl{constructor(t=new Gi,e=new Gi,n=new Gi,i=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],_=r[14],y=r[15];if(i[0].setComponents(c-o,f-h,m-p,y-v).normalize(),i[1].setComponents(c+o,f+h,m+p,y+v).normalize(),i[2].setComponents(c+a,f+u,m+x,y+M).normalize(),i[3].setComponents(c-a,f-u,m-x,y-M).normalize(),n)i[4].setComponents(l,d,g,_).normalize(),i[5].setComponents(c-l,f-d,m-g,y-_).normalize();else if(i[4].setComponents(c-l,f-d,m-g,y-_).normalize(),e===si)i[5].setComponents(c+l,f+d,m+g,y+_).normalize();else if(e===zo)i[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);const e=_p.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(oo.x=i.normal.x>0?t.max.x:t.min.x,oo.y=i.normal.y>0?t.max.y:t.min.y,oo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nf extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ko=new P,Ho=new P,ph=new ne,er=new $o,ao=new oi,Pa=new P,mh=new P;class ul extends Oe{constructor(t=new Ue,e=new nf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ko.fromBufferAttribute(e,i-1),Ho.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Ho);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;ph.copy(i).invert(),er.copy(t.ray).applyMatrix4(ph);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),v=h.getX(x+1),M=co(this,t,er,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=co(this,t,er,l,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=co(this,t,er,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=co(this,t,er,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function co(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(ko.fromBufferAttribute(a,i),Ho.fromBufferAttribute(a,r),e.distanceSqToSegment(ko,Ho,Pa,mh)>n)return;Pa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Pa);if(!(c<t.near||c>t.far))return{distance:c,point:mh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const gh=new P,xh=new P;class yp extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)gh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gh.distanceTo(xh);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mp extends ul{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Zo extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vh=new ne,Vc=new $o,lo=new oi,ho=new P;class Ar extends Oe{constructor(t=new Ue,e=new Zo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;vh.copy(i).invert(),Vc.copy(t.ray).applyMatrix4(vh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);ho.fromBufferAttribute(u,g),_h(ho,g,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)ho.fromBufferAttribute(u,p),_h(ho,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _h(s,t,e,n,i,r,o){const a=Vc.distanceSqToPoint(s);if(a<e){const l=new P;Vc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ks extends je{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sf extends je{constructor(t,e,n=Ki,i,r,o,a=gn,l=gn,c,h=yr,u=1){if(h!==yr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new al(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class rf extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Rr extends Ue{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends Ue{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const x=[],g=n/2;let m=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function v(){const _=new P,y=new P;let S=0;const w=(e-t)/n;for(let R=0;R<=r;R++){const T=[],b=R/r,L=b*(e-t)+t;for(let A=0;A<=i;A++){const U=A/i,V=U*l+a,N=Math.sin(V),B=Math.cos(V);y.x=L*N,y.y=-b*n+g,y.z=L*B,u.push(y.x,y.y,y.z),_.set(N,w,B).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-b),T.push(p++)}x.push(T)}for(let R=0;R<i;R++)for(let T=0;T<r;T++){const b=x[T][R],L=x[T+1][R],A=x[T+1][R+1],U=x[T][R+1];(t>0||T!==0)&&(h.push(b,L,U),S+=3),(e>0||T!==r-1)&&(h.push(L,A,U),S+=3)}c.addGroup(m,S,0),m+=S}function M(_){const y=p,S=new Et,w=new P;let R=0;const T=_===!0?t:e,b=_===!0?1:-1;for(let A=1;A<=i;A++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),p++;const L=p;for(let A=0;A<=i;A++){const V=A/i*l+a,N=Math.cos(V),B=Math.sin(V);w.x=T*B,w.y=g*b,w.z=T*N,u.push(w.x,w.y,w.z),d.push(0,b,0),S.x=N*.5+.5,S.y=B*.5*b+.5,f.push(S.x,S.y),p++}for(let A=0;A<i;A++){const U=y+A,V=L+A;_===!0?h.push(V,V+1,U):h.push(V+1,V,U),R+=3}c.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vo extends rn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Vo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fl extends Ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new P,_=new P,y=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],_),f(e[S+2],y),l(M,_,y,v)}function l(v,M,_,y){const S=y+1,w=[];for(let R=0;R<=S;R++){w[R]=[];const T=v.clone().lerp(_,R/S),b=M.clone().lerp(_,R/S),L=S-R;for(let A=0;A<=L;A++)A===0&&R===S?w[R][A]=T:w[R][A]=T.clone().lerp(b,A/L)}for(let R=0;R<S;R++)for(let T=0;T<2*(S-R)-1;T++){const b=Math.floor(T/2);T%2===0?(d(w[R][b+1]),d(w[R+1][b]),d(w[R][b])):(d(w[R][b+1]),d(w[R+1][b+1]),d(w[R+1][b]))}}function c(v){const M=new P;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const v=new P;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const _=g(v)/2/Math.PI+.5,y=m(v)/Math.PI+.5;o.push(_,1-y)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const M=o[v+0],_=o[v+2],y=o[v+4],S=Math.max(M,_,y),w=Math.min(M,_,y);S>.9&&w<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),y<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){const v=new P,M=new P,_=new P,y=new P,S=new Et,w=new Et,R=new Et;for(let T=0,b=0;T<r.length;T+=9,b+=6){v.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),S.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),y.copy(v).add(M).add(_).divideScalar(3);const L=g(y);x(S,b+0,v,L),x(w,b+2,M,L),x(R,b+4,_,L)}}function x(v,M,_,y){y<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=y/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.vertices,t.indices,t.radius,t.details)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Et:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],r=[],o=[],a=new P,l=new ne;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ve(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dl extends ai{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sp extends dl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function pl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const uo=new P,La=new pl,Ia=new pl,Da=new pl;class bp extends ai{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(uo.subVectors(i[0],i[1]).add(i[0]),c=uo);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(uo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=uo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),La.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Ia.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Da.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(La.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ia.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Da.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(La.calc(l),Ia.calc(l),Da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function wp(s,t){const e=1-s;return e*e*t}function Tp(s,t){return 2*(1-s)*s*t}function Ep(s,t){return s*s*t}function pr(s,t,e,n){return wp(s,t)+Tp(s,e)+Ep(s,n)}function Ap(s,t){const e=1-s;return e*e*e*t}function Rp(s,t){const e=1-s;return 3*e*e*s*t}function Cp(s,t){return 3*(1-s)*s*s*t}function Pp(s,t){return s*s*s*t}function mr(s,t,e,n,i){return Ap(s,t)+Rp(s,e)+Cp(s,n)+Pp(s,i)}class of extends ai{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,i.x,r.x,o.x,a.x),mr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lp extends ai{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,i.x,r.x,o.x,a.x),mr(t,i.y,r.y,o.y,a.y),mr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class af extends ai{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ip extends ai{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cf extends ai{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,i.x,r.x,o.x),pr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dp extends ai{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,i.x,r.x,o.x),pr(t,i.y,r.y,o.y),pr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lf extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yh(a,l.x,c.x,h.x,u.x),yh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Et().fromArray(i))}return this}}var Gc=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:bp,CubicBezierCurve:of,CubicBezierCurve3:Lp,EllipseCurve:dl,LineCurve:af,LineCurve3:Ip,QuadraticBezierCurve:cf,QuadraticBezierCurve3:Dp,SplineCurve:lf});class Np extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Gc[i.type]().fromJSON(i))}return this}}class Go extends Np{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new af(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new cf(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new of(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new lf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new dl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fr extends Go{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Go().fromJSON(i))}return this}}function Up(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=hf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=kp(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Cr(r,o,e,a,l,c,0),o}function hf(s,t,e,n,i){let r;if(i===Zp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Mh(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Mh(o/n|0,s[o],s[o+1],r);return r&&Ds(r,r.next)&&(Lr(r),r=r.next),r}function Zi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||He(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Xp(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Op(s,n,i,r):Fp(s)){t.push(l.i,s.i,c.i),Lr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=zp(Zi(s),t),Cr(s,t,e,n,i,r,2)):o===2&&Bp(s,t,e,n,i,r):Cr(Zi(s),t,e,n,i,r,1);break}}}function Fp(s){const t=s.prev,e=s,n=s.next;if(He(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&lr(i,a,r,l,o,c,p.x,p.y)&&He(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Op(s,t,e,n){const i=s.prev,r=s,o=s.next;if(He(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),m=Wc(f,p,t,e,n),v=Wc(x,g,t,e,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&lr(a,h,l,u,c,d,M.x,M.y)&&He(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&lr(a,h,l,u,c,d,_.x,_.y)&&He(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&lr(a,h,l,u,c,d,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&lr(a,h,l,u,c,d,_.x,_.y)&&He(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Ds(n,i)&&ff(n,e,e.next,i)&&Pr(n,i)&&Pr(i,n)&&(t.push(n.i,e.i,i.i),Lr(e),Lr(e.next),e=s=i),e=e.next}while(e!==s);return Zi(e)}function Bp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jp(o,a)){let l=df(o,a);o=Zi(o,o.next),l=Zi(l,l.next),Cr(o,t,e,n,i,r,0),Cr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function kp(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=hf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Yp(c))}i.sort(Hp);for(let r=0;r<i.length;r++)e=Vp(i[r],e);return e}function Hp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Vp(s,t){const e=Gp(s,t);if(!e)return t;const n=df(e,s);return Zi(n,n.next),Zi(e,e.next)}function Gp(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Ds(s,e))return e;do{if(Ds(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&uf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Pr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Wp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Wp(s,t){return He(s.prev,s,t.prev)<0&&He(t.next,s,s.next)<0}function Xp(s,t,e,n){let i=s;do i.z===0&&(i.z=Wc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qp(i)}function qp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Wc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Yp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function uf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function lr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&uf(s,t,e,n,i,r,o,a)}function jp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Kp(s,t)&&(Pr(s,t)&&Pr(t,s)&&$p(s,t)&&(He(s.prev,s,t.prev)||He(s,t.prev,t))||Ds(s,t)&&He(s.prev,s,s.next)>0&&He(t.prev,t,t.next)>0)}function He(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ds(s,t){return s.x===t.x&&s.y===t.y}function ff(s,t,e,n){const i=po(He(s,t,e)),r=po(He(s,t,n)),o=po(He(e,n,s)),a=po(He(e,n,t));return!!(i!==r&&o!==a||i===0&&fo(s,e,t)||r===0&&fo(s,n,t)||o===0&&fo(e,s,n)||a===0&&fo(e,t,n))}function fo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function po(s){return s>0?1:s<0?-1:0}function Kp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ff(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pr(s,t){return He(s.prev,s,s.next)<0?He(s,t,s.next)>=0&&He(s,s.prev,t)>=0:He(s,t,s.prev)<0||He(s,s.next,t)<0}function $p(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function df(s,t){const e=Xc(s.i,s.x,s.y),n=Xc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mh(s,t,e,n){const i=Xc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Xc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Jp{static triangulate(t,e,n=2){return Up(t,e,n)}}class vi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return vi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Sh(t),bh(n,t);let o=t.length;e.forEach(Sh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,bh(n,e[l]);const a=Jp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Sh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function bh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Jo extends Ue{constructor(t=new Fr([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new _e(i,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Qp;let M,_=!1,y,S,w,R;m&&(M=m.getSpacedPoints(h),_=!0,d=!1,y=m.computeFrenetFrames(h,!1),S=new P,w=new P,R=new P),d||(g=0,f=0,p=0,x=0);const T=a.extractPoints(c);let b=T.shape;const L=T.holes;if(!vi.isClockWise(b)){b=b.reverse();for(let gt=0,ft=L.length;gt<ft;gt++){const O=L[gt];vi.isClockWise(O)&&(L[gt]=O.reverse())}}function U(gt){const O=10000000000000001e-36;let z=gt[0];for(let K=1;K<=gt.length;K++){const J=K%gt.length,Q=gt[J],_t=Q.x-z.x,It=Q.y-z.y,I=_t*_t+It*It,E=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(z.x),Math.abs(z.y)),$=O*E*E;if(I<=$){gt.splice(J,1),K--;continue}z=Q}}U(b),L.forEach(U);const V=L.length,N=b;for(let gt=0;gt<V;gt++){const ft=L[gt];b=b.concat(ft)}function B(gt,ft,O){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(ft,O)}const k=b.length;function D(gt,ft,O){let z,K,J;const Q=gt.x-ft.x,_t=gt.y-ft.y,It=O.x-gt.x,I=O.y-gt.y,E=Q*Q+_t*_t,$=Q*I-_t*It;if(Math.abs($)>Number.EPSILON){const et=Math.sqrt(E),ut=Math.sqrt(It*It+I*I),at=ft.x-_t/et,Rt=ft.y+Q/et,Ct=O.x-I/ut,qt=O.y+It/ut,Yt=((Ct-at)*I-(qt-Rt)*It)/(Q*I-_t*It);z=at+Q*Yt-gt.x,K=Rt+_t*Yt-gt.y;const bt=z*z+K*K;if(bt<=2)return new Et(z,K);J=Math.sqrt(bt/2)}else{let et=!1;Q>Number.EPSILON?It>Number.EPSILON&&(et=!0):Q<-Number.EPSILON?It<-Number.EPSILON&&(et=!0):Math.sign(_t)===Math.sign(I)&&(et=!0),et?(z=-_t,K=Q,J=Math.sqrt(E)):(z=Q,K=_t,J=Math.sqrt(E/2))}return new Et(z/J,K/J)}const X=[];for(let gt=0,ft=N.length,O=ft-1,z=gt+1;gt<ft;gt++,O++,z++)O===ft&&(O=0),z===ft&&(z=0),X[gt]=D(N[gt],N[O],N[z]);const tt=[];let ot,ct=X.concat();for(let gt=0,ft=V;gt<ft;gt++){const O=L[gt];ot=[];for(let z=0,K=O.length,J=K-1,Q=z+1;z<K;z++,J++,Q++)J===K&&(J=0),Q===K&&(Q=0),ot[z]=D(O[z],O[J],O[Q]);tt.push(ot),ct=ct.concat(ot)}let mt;if(g===0)mt=vi.triangulateShape(N,L);else{const gt=[],ft=[];for(let O=0;O<g;O++){const z=O/g,K=f*Math.cos(z*Math.PI/2),J=p*Math.sin(z*Math.PI/2)+x;for(let Q=0,_t=N.length;Q<_t;Q++){const It=B(N[Q],X[Q],J);kt(It.x,It.y,-K),z===0&&gt.push(It)}for(let Q=0,_t=V;Q<_t;Q++){const It=L[Q];ot=tt[Q];const I=[];for(let E=0,$=It.length;E<$;E++){const et=B(It[E],ot[E],J);kt(et.x,et.y,-K),z===0&&I.push(et)}z===0&&ft.push(I)}}mt=vi.triangulateShape(gt,ft)}const Pt=mt.length,Gt=p+x;for(let gt=0;gt<k;gt++){const ft=d?B(b[gt],ct[gt],Gt):b[gt];_?(w.copy(y.normals[0]).multiplyScalar(ft.x),S.copy(y.binormals[0]).multiplyScalar(ft.y),R.copy(M[0]).add(w).add(S),kt(R.x,R.y,R.z)):kt(ft.x,ft.y,0)}for(let gt=1;gt<=h;gt++)for(let ft=0;ft<k;ft++){const O=d?B(b[ft],ct[ft],Gt):b[ft];_?(w.copy(y.normals[gt]).multiplyScalar(O.x),S.copy(y.binormals[gt]).multiplyScalar(O.y),R.copy(M[gt]).add(w).add(S),kt(R.x,R.y,R.z)):kt(O.x,O.y,u/h*gt)}for(let gt=g-1;gt>=0;gt--){const ft=gt/g,O=f*Math.cos(ft*Math.PI/2),z=p*Math.sin(ft*Math.PI/2)+x;for(let K=0,J=N.length;K<J;K++){const Q=B(N[K],X[K],z);kt(Q.x,Q.y,u+O)}for(let K=0,J=L.length;K<J;K++){const Q=L[K];ot=tt[K];for(let _t=0,It=Q.length;_t<It;_t++){const I=B(Q[_t],ot[_t],z);_?kt(I.x,I.y+M[h-1].y,M[h-1].x+O):kt(I.x,I.y,u+O)}}}st(),lt();function st(){const gt=i.length/3;if(d){let ft=0,O=k*ft;for(let z=0;z<Pt;z++){const K=mt[z];Ot(K[2]+O,K[1]+O,K[0]+O)}ft=h+g*2,O=k*ft;for(let z=0;z<Pt;z++){const K=mt[z];Ot(K[0]+O,K[1]+O,K[2]+O)}}else{for(let ft=0;ft<Pt;ft++){const O=mt[ft];Ot(O[2],O[1],O[0])}for(let ft=0;ft<Pt;ft++){const O=mt[ft];Ot(O[0]+k*h,O[1]+k*h,O[2]+k*h)}}n.addGroup(gt,i.length/3-gt,0)}function lt(){const gt=i.length/3;let ft=0;At(N,ft),ft+=N.length;for(let O=0,z=L.length;O<z;O++){const K=L[O];At(K,ft),ft+=K.length}n.addGroup(gt,i.length/3-gt,1)}function At(gt,ft){let O=gt.length;for(;--O>=0;){const z=O;let K=O-1;K<0&&(K=gt.length-1);for(let J=0,Q=h+g*2;J<Q;J++){const _t=k*J,It=k*(J+1),I=ft+z+_t,E=ft+K+_t,$=ft+K+It,et=ft+z+It;he(I,E,$,et)}}}function kt(gt,ft,O){l.push(gt),l.push(ft),l.push(O)}function Ot(gt,ft,O){ue(gt),ue(ft),ue(O);const z=i.length/3,K=v.generateTopUV(n,i,z-3,z-2,z-1);F(K[0]),F(K[1]),F(K[2])}function he(gt,ft,O,z){ue(gt),ue(ft),ue(z),ue(ft),ue(O),ue(z);const K=i.length/3,J=v.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);F(J[0]),F(J[1]),F(J[3]),F(J[1]),F(J[2]),F(J[3])}function ue(gt){i.push(l[gt*3+0]),i.push(l[gt*3+1]),i.push(l[gt*3+2])}function F(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return t0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gc[i.type]().fromJSON(i)),new Jo(n,t.options)}}const Qp={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-u),new Et(d,1-p),new Et(x,1-m)]:[new Et(a,1-l),new Et(h,1-u),new Et(f,1-p),new Et(g,1-m)]}};function t0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ml extends fl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ml(t.radius,t.detail)}}class mn extends Ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const v=m*d-o;for(let M=0;M<c;M++){const _=M*u-r;p.push(_,-v,0),x.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const M=v+c*m,_=v+c*(m+1),y=v+1+c*(m+1),S=v+1+c*m;f.push(M,_,S),f.push(_,y,S)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ir extends Ue{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new P,p=new Et;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){const g=x*(n+1);for(let m=0;m<n;m++){const v=m+g,M=v,_=v+n+1,y=v+n+2,S=v+1;a.push(M,_,S),a.push(_,y,S)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class gl extends Ue{constructor(t=new Fr([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new _e(i,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;vi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const v=p[g];vi.isClockWise(v)===!0&&(p[g]=v.reverse())}const x=vi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){const v=f[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){const v=x[g],M=v[0]+u,_=v[1]+u,y=v[2]+u;n.push(M,_,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return e0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new gl(n,t.curveSegments)}}function e0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class An extends Ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const v=[],M=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const S=y/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+_,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],_=h[m][v],y=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(M,_,S),(m!==n-1||l<Math.PI)&&f.push(_,y,S)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gr extends Ue{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const x=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xe extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fn extends Xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class n0 extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class i0 extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function mo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function s0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function r0(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function wh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function pf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Or{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class o0 extends Or{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=t,a=2*e-n;break;case Ol:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:o=t,l=2*n-e;break;case Ol:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let y=0;y!==a;++y)r[y]=m*o[h+y]+v*o[c+y]+M*o[l+y]+_*o[u+y];return r}}class a0 extends Or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class c0 extends Or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ti{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new c0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new a0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new o0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case br:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&s0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sa,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=br;class Hs extends ti{constructor(t,e,n){super(t,e,n)}}Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Sr;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class mf extends ti{constructor(t,e,n,i){super(t,e,n,i)}}mf.prototype.ValueTypeName="color";class Ns extends ti{constructor(t,e,n,i){super(t,e,n,i)}}Ns.prototype.ValueTypeName="number";class l0 extends Or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ce.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Us extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new l0(this.times,this.values,this.getValueSize(),t)}}Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends ti{constructor(t,e,n){super(t,e,n)}}Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Sr;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends ti{constructor(t,e,n,i){super(t,e,n,i)}}Fs.prototype.ValueTypeName="vector";class h0{constructor(t="",e=-1,n=[],i=fd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(f0(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=r0(l);l=wh(l,1,h),c=wh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ns(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,x){if(f.length!==0){const g=[],m=[];pf(f,g,m,p),g.length!==0&&x.push(new u(d,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(const x in f){const g=[],m=[];for(let v=0;v!==d[p].morphTargets.length;++v){const M=d[p];g.push(M.time),m.push(M.morphTarget===x?1:0)}i.push(new Ns(".morphTargetInfluence["+x+"]",g,m))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Fs,f+".position",d,"pos",i),n(Us,f+".quaternion",d,"rot",i),n(Fs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function u0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ns;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return mf;case"quaternion":return Us;case"bool":case"boolean":return Hs;case"string":return Vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function f0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=u0(s.type);if(s.times===void 0){const e=[],n=[];pf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const _i={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class d0{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const p0=new d0;class Gs{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";const di={};class m0 extends Error{constructor(t,e){super(t),this.response=e}}class gf extends Gs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=_i.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(di[t]!==void 0){di[t].push({onLoad:e,onProgress:n,onError:i});return}di[t]=[],di[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=di[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let x=0;const g=new ReadableStream({start(m){v();function v(){u.read().then(({done:M,value:_})=>{if(M)m.close();else{x+=_.byteLength;const y=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,w=h.length;S<w;S++){const R=h[S];R.onProgress&&R.onProgress(y)}m.enqueue(_),v()}},M=>{m.error(M)})}}});return new Response(g)}else throw new m0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{_i.add(`file:${t}`,c);const h=di[t];delete di[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=di[t];if(h===void 0)throw this.manager.itemError(t),c;delete di[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xs=new WeakMap;class g0 extends Gs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=_i.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=xs.get(o);u===void 0&&(u=[],xs.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=wr("img");function l(){h(),e&&e(this);const u=xs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}xs.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),_i.remove(`image:${t}`);const d=xs.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_i.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class xf extends Gs{constructor(t){super(t)}load(t,e,n,i){const r=new je,o=new g0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Qo extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class x0 extends Qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new ne,Th=new P,Eh=new P;class xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class v0 extends xl{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ls*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class _0 extends Qo{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new v0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ah=new ne,nr=new P,Ua=new P;class y0 extends xl{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Ua.copy(n.position),Ua.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ua),n.updateMatrixWorld(),i.makeTranslation(-nr.x,-nr.y,-nr.z),Ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,n.coordinateSystem,n.reversedDepth)}}class Es extends Qo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vl extends Zu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class M0 extends xl{constructor(){super(new vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qc extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new M0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Fa=new WeakMap;class S0 extends Gs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=_i.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(Fa.has(o)===!0)i&&i(Fa.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Fa.set(l,c),_i.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});_i.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class b0 extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const _l="\\[\\]\\.:\\/",w0=new RegExp("["+_l+"]","g"),yl="[^"+_l+"]",T0="[^"+_l.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",yl),A0=/(WCOD+)?/.source.replace("WCOD",T0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),P0=new RegExp("^"+E0+A0+R0+C0+"$"),L0=["material","materials","bones","map"];class I0{constructor(t,e,n){const i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ae{constructor(t,e,n){this.path=e,this.parsedPath=n||Ae.parseTrackName(e),this.node=Ae.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ae.Composite(t,e,n):new Ae(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){const e=P0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ae.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ae.Composite=I0;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Rh(s,t,e,n){const i=D0(n);switch(e){case zu:return s*t;case Ko:return s*t/i.components*i.byteLength;case il:return s*t/i.components*i.byteLength;case ku:return s*t*2/i.components*i.byteLength;case sl:return s*t*2/i.components*i.byteLength;case Bu:return s*t*3/i.components*i.byteLength;case En:return s*t*4/i.components*i.byteLength;case rl:return s*t*4/i.components*i.byteLength;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(s,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(s,8)*Math.max(t,8)/2;case gc:case xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zc:case Bc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(s){switch(s){case ri:case Nu:return{byteLength:1,components:1};case vr:case Uu:case Nr:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case Ki:case tl:case Wn:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);function vf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function N0(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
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
}`,Nm=`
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,tx=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ox=`#define TOON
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
}`,ax=`#define TOON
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
}`,cx=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:U0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:z0,alphatest_fragment:B0,alphatest_pars_fragment:k0,aomap_fragment:H0,aomap_pars_fragment:V0,batching_pars_vertex:G0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:j0,bumpmap_pars_fragment:K0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:Q0,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,cube_uv_reflection_fragment:rm,defaultnormal_vertex:om,displacementmap_pars_vertex:am,displacementmap_vertex:cm,emissivemap_fragment:lm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:dm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:xm,fog_vertex:vm,fog_pars_vertex:_m,fog_fragment:ym,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:bm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Im,lights_physical_pars_fragment:Dm,lights_fragment_begin:Nm,lights_fragment_maps:Um,lights_fragment_end:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:km,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:jm,morphnormal_vertex:Km,morphtarget_pars_vertex:$m,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:Qm,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:cg,packing:lg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:vg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Ig,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:zg,cube_frag:Bg,depth_vert:kg,depth_frag:Hg,distanceRGBA_vert:Vg,distanceRGBA_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:jg,meshbasic_frag:Kg,meshlambert_vert:$g,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:Qg,meshnormal_vert:tx,meshnormal_frag:ex,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ox,meshtoon_frag:ax,points_vert:cx,points_frag:lx,shadow_vert:hx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},Bt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ni={basic:{uniforms:_n([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:_n([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:_n([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:_n([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:_n([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:_n([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:_n([Bt.points,Bt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:_n([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:_n([Bt.common,Bt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:_n([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:_n([Bt.sprite,Bt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:_n([Bt.common,Bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:_n([Bt.lights,Bt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ni.physical={uniforms:_n([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const go={r:0,b:0,g:0},ki=new hn,px=new ne;function mx(s,t,e,n,i,r,o){const a=new Ut(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const y=p(M);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,_){const y=p(_);y&&(y.isCubeTexture||y.mapping===jo)?(h===void 0&&(h=new se(new Un(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Is(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ki.copy(_.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(ki)),h.material.toneMapped=be.getTransfer(y.colorSpace)!==Re,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new se(new mn(2,2),new on({name:"BackgroundMaterial",uniforms:Is(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=be.getTransfer(y.colorSpace)!==Re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(go,$u(s)),n.buffers.color.setClear(go.r,go.g,go.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:g,dispose:v}}function gx(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(b,L,A,U,V){let N=!1;const B=u(U,A,L);r!==B&&(r=B,c(r.object)),N=f(b,U,A,V),N&&p(b,U,A,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(b,L,A,U),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,L,A){const U=A.wireframe===!0;let V=n[b.id];V===void 0&&(V={},n[b.id]=V);let N=V[L.id];N===void 0&&(N={},V[L.id]=N);let B=N[U];return B===void 0&&(B=d(l()),N[U]=B),B}function d(b){const L=[],A=[],U=[];for(let V=0;V<e;V++)L[V]=0,A[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:A,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,L,A,U){const V=r.attributes,N=L.attributes;let B=0;const k=A.getAttributes();for(const D in k)if(k[D].location>=0){const tt=V[D];let ot=N[D];if(ot===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(b,L,A,U){const V={},N=L.attributes;let B=0;const k=A.getAttributes();for(const D in k)if(k[D].location>=0){let tt=N[D];tt===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),V[D]=ot,B++}r.attributes=V,r.attributesNum=B,r.index=U}function x(){const b=r.newAttributes;for(let L=0,A=b.length;L<A;L++)b[L]=0}function g(b){m(b,0)}function m(b,L){const A=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;A[b]=1,U[b]===0&&(s.enableVertexAttribArray(b),U[b]=1),V[b]!==L&&(s.vertexAttribDivisor(b,L),V[b]=L)}function v(){const b=r.newAttributes,L=r.enabledAttributes;for(let A=0,U=L.length;A<U;A++)L[A]!==b[A]&&(s.disableVertexAttribArray(A),L[A]=0)}function M(b,L,A,U,V,N,B){B===!0?s.vertexAttribIPointer(b,L,A,V,N):s.vertexAttribPointer(b,L,A,U,V,N)}function _(b,L,A,U){x();const V=U.attributes,N=A.getAttributes(),B=L.defaultAttributeValues;for(const k in N){const D=N[k];if(D.location>=0){let X=V[k];if(X===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){const tt=X.normalized,ot=X.itemSize,ct=t.get(X);if(ct===void 0)continue;const mt=ct.buffer,Pt=ct.type,Gt=ct.bytesPerElement,st=Pt===s.INT||Pt===s.UNSIGNED_INT||X.gpuType===tl;if(X.isInterleavedBufferAttribute){const lt=X.data,At=lt.stride,kt=X.offset;if(lt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<D.locationSize;Ot++)m(D.location+Ot,lt.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ot=0;Ot<D.locationSize;Ot++)g(D.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Ot=0;Ot<D.locationSize;Ot++)M(D.location+Ot,ot/D.locationSize,Pt,tt,At*Gt,(kt+ot/D.locationSize*Ot)*Gt,st)}else{if(X.isInstancedBufferAttribute){for(let lt=0;lt<D.locationSize;lt++)m(D.location+lt,X.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let lt=0;lt<D.locationSize;lt++)g(D.location+lt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let lt=0;lt<D.locationSize;lt++)M(D.location+lt,ot/D.locationSize,Pt,tt,ot*Gt,ot/D.locationSize*lt*Gt,st)}}else if(B!==void 0){const tt=B[k];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(D.location,tt);break;case 3:s.vertexAttrib3fv(D.location,tt);break;case 4:s.vertexAttrib4fv(D.location,tt);break;default:s.vertexAttrib1fv(D.location,tt)}}}}v()}function y(){R();for(const b in n){const L=n[b];for(const A in L){const U=L[A];for(const V in U)h(U[V].object),delete U[V];delete L[A]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const A in L){const U=L[A];for(const V in U)h(U[V].object),delete U[V];delete L[A]}delete n[b.id]}function w(b){for(const L in n){const A=n[L];if(A[b.id]===void 0)continue;const U=A[b.id];for(const V in U)h(U[V].object),delete U[V];delete A[b.id]}}function R(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function xx(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==En&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ri&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Wn&&!R)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:y,maxSamples:S}}function _x(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Gi,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const v=r?0:n,M=v*4;let _=m.clippingState||null;l.value=_,_=h(p,d,M,f);for(let y=0;y!==M;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function yx(s){let t=new WeakMap;function e(o,a){return a===hc?o.mapping=Cs:a===uc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===hc||a===uc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hp(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ss=4,Ch=[.125,.215,.35,.446,.526,.582],Yi=20,Oa=new vl,Ph=new Ut;let za=null,Ba=0,ka=0,Ha=!1;const Wi=(1+Math.sqrt(5))/2,vs=1/Wi,Lh=[new P(-Wi,vs,0),new P(Wi,vs,0),new P(-vs,0,Wi),new P(vs,0,Wi),new P(0,Wi,-vs),new P(0,Wi,vs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Mx=new P;class Ih{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Mx}=r;za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,Ba,ka),this._renderer.xr.enabled=Ha,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Nr,format:En,colorSpace:wn,depthBuffer:!1},i=Dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(r)),this._blurMaterial=bx(r,t,e)}return i}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,i,r){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ph),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new Nn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new se(new Un,x);let m=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Ph),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const y=this._cubeSize;xo(i,_*y,M>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Cs||t.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lh[(i-r-1)%Lh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Yi;g>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);const m=[];let v=0;for(let w=0;w<Yi;++w){const R=w/x,T=Math.exp(-R*R/2);m.push(T),w===0?v+=T:w<g&&(v+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;const _=this._sizeLods[i],y=3*_*(i>M-Ss?i-M+Ss:0),S=4*(this._cubeSize-_);xo(e,y,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Oa)}}function Sx(s){const t=[],e=[],n=[];let i=s;const r=s-Ss+1+Ch.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ss?l=Ch[o-s+Ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*f),M=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let S=0;S<f;S++){const w=S%3*2/3-1,R=S>2?0:-1,T=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(T,x*p*S),M.set(d,g*p*S);const b=[S,S,S,S,S,S];_.set(b,m*p*S)}const y=new Ue;y.setAttribute("position",new Ie(v,x)),y.setAttribute("uv",new Ie(M,g)),y.setAttribute("faceIndex",new Ie(_,m)),t.push(y),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dh(s,t,e){const n=new $i(s,t,e);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function bx(s,t,e){const n=new Float32Array(Yi),i=new P(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Nh(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Uh(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function wx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===hc||l===uc,h=l===Cs||l===Ps;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ih(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ih(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ex(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){const y=v[M+0],S=v[M+1],w=v[M+2];d.push(y,S,S,w,w,y)}}else if(p!==void 0){const v=p.array;x=p.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const y=M+0,S=M+1,w=M+2;d.push(y,S,S,w,w,y)}}else return;const g=new(Wu(d)?Ku:ju)(d,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ax(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Cx(s,t,e){const n=new WeakMap,i=new Te;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const w=new Float32Array(y*S*4*u),R=new Xu(w,y,S,u);R.type=Wn,R.needsUpdate=!0;const T=_*4;for(let L=0;L<u;L++){const A=m[L],U=v[L],V=M[L],N=y*S*4*L;for(let B=0;B<A.count;B++){const k=B*T;p===!0&&(i.fromBufferAttribute(A,B),w[N+k+0]=i.x,w[N+k+1]=i.y,w[N+k+2]=i.z,w[N+k+3]=0),x===!0&&(i.fromBufferAttribute(U,B),w[N+k+4]=i.x,w[N+k+5]=i.y,w[N+k+6]=i.z,w[N+k+7]=0),g===!0&&(i.fromBufferAttribute(V,B),w[N+k+8]=i.x,w[N+k+9]=i.y,w[N+k+10]=i.z,w[N+k+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new Et(y,S)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Px(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const _f=new je,Fh=new sf(1,1),yf=new Xu,Mf=new Yd,Sf=new Ju,Oh=[],zh=[],Bh=new Float32Array(16),kh=new Float32Array(9),Hh=new Float32Array(4);function Ws(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Oh[i];if(r===void 0&&(r=new Float32Array(i),Oh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ta(s,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ix(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function Dx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function Nx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function Ux(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Hh.set(n),s.uniformMatrix2fv(this.addr,!1,Hh),$e(e,n)}}function Fx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;kh.set(n),s.uniformMatrix3fv(this.addr,!1,kh),$e(e,n)}}function Ox(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Bh.set(n),s.uniformMatrix4fv(this.addr,!1,Bh),$e(e,n)}}function zx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function kx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function Hx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function Vx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function Wx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function Xx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function qx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fh.compareFunction=Gu,r=Fh):r=_f,e.setTexture2D(t||r,i)}function Yx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mf,i)}function jx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sf,i)}function Kx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yf,i)}function $x(s){switch(s){case 5126:return Lx;case 35664:return Ix;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return zx;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Kx}}function Zx(s,t){s.uniform1fv(this.addr,t)}function Jx(s,t){const e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function Qx(s,t){const e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function tv(s,t){const e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function ev(s,t){const e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function nv(s,t){const e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function iv(s,t){const e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function sv(s,t){s.uniform1iv(this.addr,t)}function rv(s,t){s.uniform2iv(this.addr,t)}function ov(s,t){s.uniform3iv(this.addr,t)}function av(s,t){s.uniform4iv(this.addr,t)}function cv(s,t){s.uniform1uiv(this.addr,t)}function lv(s,t){s.uniform2uiv(this.addr,t)}function hv(s,t){s.uniform3uiv(this.addr,t)}function uv(s,t){s.uniform4uiv(this.addr,t)}function fv(s,t,e){const n=this.cache,i=t.length,r=ta(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||_f,r[o])}function dv(s,t,e){const n=this.cache,i=t.length,r=ta(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Mf,r[o])}function pv(s,t,e){const n=this.cache,i=t.length,r=ta(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Sf,r[o])}function mv(s,t,e){const n=this.cache,i=t.length,r=ta(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||yf,r[o])}function gv(s){switch(s){case 5126:return Zx;case 35664:return Jx;case 35665:return Qx;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return cv;case 36294:return lv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}class xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$x(e.type)}}class vv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}}class _v{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function Vh(s,t){s.seq.push(t),s.map[t.id]=t}function yv(s,t,e){const n=s.name,i=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),o=Va.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Vh(e,c===void 0?new xv(a,s,t):new vv(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new _v(a),Vh(e,u)),e=u}}}class Io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);yv(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Gh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Mv=37297;let Sv=0;function bv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Wh=new ge;function wv(s){be._getMatrix(Wh,be.workingColorSpace,s);const t=`mat3( ${Wh.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(s)){case Oo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bv(s.getShaderSource(t),a)}else return r}function Tv(s,t){const e=wv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ev(s,t){let e;switch(t){case rd:e="Linear";break;case od:e="Reinhard";break;case ad:e="Cineon";break;case Lu:e="ACESFilmic";break;case ld:e="AgX";break;case hd:e="Neutral";break;case cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vo=new P;function Av(){be.getLuminanceCoefficients(vo);const s=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Cv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function hr(s){return s!==""}function qh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(s){return s.replace(Lv,Dv)}const Iv=new Map;function Dv(s,t){let e=pe[t];if(e===void 0){const n=Iv.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(s){return s.replace(Nv,Uv)}function Uv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Fv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ov(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Bv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Pu:t="ENVMAP_BLENDING_MULTIPLY";break;case id:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function kv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hv(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Fv(e),c=Ov(e),h=zv(e),u=Bv(e),d=kv(e),f=Rv(e),p=Cv(r),x=i.createProgram();let g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hr).join(`
`),m.length>0&&(m+=`
`)):(g=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),m=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?pe.tonemapping_pars_fragment:"",e.toneMapping!==Di?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Tv("linearToOutputTexel",e.outputColorSpace),Av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),o=Yc(o),o=qh(o,e),o=Yh(o,e),a=Yc(a),a=qh(a,e),a=Yh(a,e),o=jh(o),a=jh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=v+g+o,_=v+m+a,y=Gh(i,i.VERTEX_SHADER,M),S=Gh(i,i.FRAGMENT_SHADER,_);i.attachShader(x,y),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(L){if(s.debug.checkShaderErrors){const A=i.getProgramInfoLog(x)||"",U=i.getShaderInfoLog(y)||"",V=i.getShaderInfoLog(S)||"",N=A.trim(),B=U.trim(),k=V.trim();let D=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,y,S);else{const tt=Xh(i,y,"vertex"),ot=Xh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+tt+`
`+ot)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||k==="")&&(X=!1);X&&(L.diagnostics={runnable:D,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:k,prefix:m}})}i.deleteShader(y),i.deleteShader(S),R=new Io(i,x),T=Pv(i,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,Mv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=S,this}let Vv=0;class Gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wv(t),e.set(t,n)),n}}class Wv{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}}function Xv(s,t,e,n,i,r,o){const a=new qu,l=new Gv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,b,L,A,U){const V=A.fog,N=U.geometry,B=T.isMeshStandardMaterial?A.environment:null,k=(T.isMeshStandardMaterial?e:t).get(T.envMap||B),D=k&&k.mapping===jo?k.image.height:null,X=p[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=tt!==void 0?tt.length:0;let ct=0;N.morphAttributes.position!==void 0&&(ct=1),N.morphAttributes.normal!==void 0&&(ct=2),N.morphAttributes.color!==void 0&&(ct=3);let mt,Pt,Gt,st;if(X){const G=ni[X];mt=G.vertexShader,Pt=G.fragmentShader}else mt=T.vertexShader,Pt=T.fragmentShader,l.update(T),Gt=l.getVertexShaderID(T),st=l.getFragmentShaderID(T);const lt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),kt=U.isInstancedMesh===!0,Ot=U.isBatchedMesh===!0,he=!!T.map,ue=!!T.matcap,F=!!k,gt=!!T.aoMap,ft=!!T.lightMap,O=!!T.bumpMap,z=!!T.normalMap,K=!!T.displacementMap,J=!!T.emissiveMap,Q=!!T.metalnessMap,_t=!!T.roughnessMap,It=T.anisotropy>0,I=T.clearcoat>0,E=T.dispersion>0,$=T.iridescence>0,et=T.sheen>0,ut=T.transmission>0,at=It&&!!T.anisotropyMap,Rt=I&&!!T.clearcoatMap,Ct=I&&!!T.clearcoatNormalMap,qt=I&&!!T.clearcoatRoughnessMap,Yt=$&&!!T.iridescenceMap,bt=$&&!!T.iridescenceThicknessMap,Dt=et&&!!T.sheenColorMap,Kt=et&&!!T.sheenRoughnessMap,$t=!!T.specularMap,Ft=!!T.specularColorMap,Zt=!!T.specularIntensityMap,W=ut&&!!T.transmissionMap,wt=ut&&!!T.thicknessMap,Lt=!!T.gradientMap,Wt=!!T.alphaMap,Mt=T.alphaTest>0,dt=!!T.alphaHash,Nt=!!T.extensions;let ee=Di;T.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ee=s.toneMapping);const H={shaderID:X,shaderType:T.type,shaderName:T.name,vertexShader:mt,fragmentShader:Pt,defines:T.defines,customVertexShaderID:Gt,customFragmentShaderID:st,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&U._colorsTexture!==null,instancing:kt,instancingColor:kt&&U.instanceColor!==null,instancingMorph:kt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:wn,alphaToCoverage:!!T.alphaToCoverage,map:he,matcap:ue,envMap:F,envMapMode:F&&k.mapping,envMapCubeUVHeight:D,aoMap:gt,lightMap:ft,bumpMap:O,normalMap:z,displacementMap:d&&K,emissiveMap:J,normalMapObjectSpace:z&&T.normalMapType===gd,normalMapTangentSpace:z&&T.normalMapType===Vu,metalnessMap:Q,roughnessMap:_t,anisotropy:It,anisotropyMap:at,clearcoat:I,clearcoatMap:Rt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:qt,dispersion:E,iridescence:$,iridescenceMap:Yt,iridescenceThicknessMap:bt,sheen:et,sheenColorMap:Dt,sheenRoughnessMap:Kt,specularMap:$t,specularColorMap:Ft,specularIntensityMap:Zt,transmission:ut,transmissionMap:W,thicknessMap:wt,gradientMap:Lt,opaque:T.transparent===!1&&T.blending===bs&&T.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Mt,alphaHash:dt,combine:T.combine,mapUv:he&&x(T.map.channel),aoMapUv:gt&&x(T.aoMap.channel),lightMapUv:ft&&x(T.lightMap.channel),bumpMapUv:O&&x(T.bumpMap.channel),normalMapUv:z&&x(T.normalMap.channel),displacementMapUv:K&&x(T.displacementMap.channel),emissiveMapUv:J&&x(T.emissiveMap.channel),metalnessMapUv:Q&&x(T.metalnessMap.channel),roughnessMapUv:_t&&x(T.roughnessMap.channel),anisotropyMapUv:at&&x(T.anisotropyMap.channel),clearcoatMapUv:Rt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(T.sheenRoughnessMap.channel),specularMapUv:$t&&x(T.specularMap.channel),specularColorMapUv:Ft&&x(T.specularColorMap.channel),specularIntensityMapUv:Zt&&x(T.specularIntensityMap.channel),transmissionMapUv:W&&x(T.transmissionMap.channel),thicknessMapUv:wt&&x(T.thicknessMap.channel),alphaMapUv:Wt&&x(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(z||It),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(he||Wt),fog:!!V,useFog:T.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ee,decodeVideoTexture:he&&T.map.isVideoTexture===!0&&be.getTransfer(T.map.colorSpace)===Re,decodeVideoTextureEmissive:J&&T.emissiveMap.isVideoTexture===!0&&be.getTransfer(T.emissiveMap.colorSpace)===Re,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ne,flipSided:T.side===bn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Nt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&T.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H}function m(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const L in T.defines)b.push(L),b.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(v(b,T),M(b,T),b.push(s.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function v(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function M(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const b=p[T.type];let L;if(b){const A=ni[b];L=op.clone(A.uniforms)}else L=T.uniforms;return L}function y(T,b){let L;for(let A=0,U=h.length;A<U;A++){const V=h[A];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new Hv(s,b,T,r),h.push(L)),L}function S(T){if(--T.usedTimes===0){const b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:R}}function qv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Yv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function $h(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Zh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){const m=o(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,p,x,g){const m=o(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Yv),n.length>1&&n.sort(d||$h),i.length>1&&i.sort(d||$h)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function jv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Zh,s.set(n,[o])):i>=r.length?(o=new Zh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Kv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ut};break;case"SpotLight":e={position:new P,direction:new P,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function $v(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Zv=0;function Jv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Qv(s){const t=new Kv,e=$v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new ne,o=new ne;function a(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,M=0,_=0,y=0,S=0,w=0;c.sort(Jv);for(let T=0,b=c.length;T<b;T++){const L=c[T],A=L.color,U=L.intensity,V=L.distance,N=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=A.r*U,u+=A.g*U,d+=A.b*U;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],U);w++}else if(L.isDirectionalLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const k=L.shadow,D=e.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=B,f++}else if(L.isSpotLight){const B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(A).multiplyScalar(U),B.distance=V,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[x]=B;const k=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,k.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[x]=k.matrix,L.castShadow){const D=e.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=N,_++}x++}else if(L.isRectAreaLight){const B=t.get(L);B.color.copy(A).multiplyScalar(U),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=B,g++}else if(L.isPointLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const k=L.shadow,D=e.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,n.pointShadow[p]=D,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=B,p++}else if(L.isHemisphereLight){const B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(U),B.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[m]=B,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==y||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,R.directionalLength=f,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=y,R.numLightProbes=w,n.version=Zv++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Jh(s){const t=new Qv(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t_(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Jh(s),t.set(i,[a])):r>=o.length?(a=new Jh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`;function i_(s,t,e){let n=new hl;const i=new Et,r=new Et,o=new Te,a=new n0({depthPacking:md}),l=new i0,c={},h=e.maxTextureSize,u={[Si]:bn,[bn]:Si,[Ne]:Ne},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ue;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new se(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let m=this.type;this.render=function(S,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const T=s.getRenderTarget(),b=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Ii),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const U=m!==pi&&this.type===pi,V=m===pi&&this.type!==pi;for(let N=0,B=S.length;N<B;N++){const k=S[N],D=k.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const X=D.getFrameExtents();if(i.multiply(X),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,D.mapSize.y=r.y)),D.map===null||U===!0||V===!0){const ot=this.type!==pi?{minFilter:gn,magFilter:gn}:{};D.map!==null&&D.map.dispose(),D.map=new $i(i.x,i.y,ot),D.map.texture.name=k.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const tt=D.getViewportCount();for(let ot=0;ot<tt;ot++){const ct=D.getViewport(ot);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),A.viewport(o),D.updateMatrices(k,ot),n=D.getFrustum(),_(w,R,D.camera,k,this.type)}D.isPointLightShadow!==!0&&this.type===pi&&v(D,R),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(T,b,L)};function v(S,w){const R=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $i(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(w,null,R,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(w,null,R,f,x,null)}function M(S,w,R,T){let b=null;const L=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)b=L;else if(b=R.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const A=b.uuid,U=w.uuid;let V=c[A];V===void 0&&(V={},c[A]=V);let N=V[U];N===void 0&&(N=b.clone(),V[U]=N,w.addEventListener("dispose",y)),b=N}if(b.visible=w.visible,b.wireframe=w.wireframe,T===pi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const A=s.properties.get(b);A.light=R}return b}function _(S,w,R,T,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const U=t.update(S),V=S.material;if(Array.isArray(V)){const N=U.groups;for(let B=0,k=N.length;B<k;B++){const D=N[B],X=V[D.materialIndex];if(X&&X.visible){const tt=M(S,X,T,b);S.onBeforeShadow(s,S,w,R,U,tt,D),s.renderBufferDirect(R,null,U,tt,S,D),S.onAfterShadow(s,S,w,R,U,tt,D)}}}else if(V.visible){const N=M(S,V,T,b);S.onBeforeShadow(s,S,w,R,U,N,null),s.renderBufferDirect(R,null,U,N,S,null),S.onAfterShadow(s,S,w,R,U,N,null)}}const A=S.children;for(let U=0,V=A.length;U<V;U++)_(A[U],w,R,T,b)}function y(S){S.target.removeEventListener("dispose",y);for(const R in c){const T=c[R],b=S.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const s_={[ic]:sc,[rc]:cc,[oc]:lc,[Rs]:ac,[sc]:ic,[cc]:rc,[lc]:oc,[ac]:Rs};function r_(s,t){function e(){let W=!1;const wt=new Te;let Lt=null;const Wt=new Te(0,0,0,0);return{setMask:function(Mt){Lt!==Mt&&!W&&(s.colorMask(Mt,Mt,Mt,Mt),Lt=Mt)},setLocked:function(Mt){W=Mt},setClear:function(Mt,dt,Nt,ee,H){H===!0&&(Mt*=ee,dt*=ee,Nt*=ee),wt.set(Mt,dt,Nt,ee),Wt.equals(wt)===!1&&(s.clearColor(Mt,dt,Nt,ee),Wt.copy(wt))},reset:function(){W=!1,Lt=null,Wt.set(-1,0,0,0)}}}function n(){let W=!1,wt=!1,Lt=null,Wt=null,Mt=null;return{setReversed:function(dt){if(wt!==dt){const Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),wt=dt;const ee=Mt;Mt=null,this.setClear(ee)}},getReversed:function(){return wt},setTest:function(dt){dt?lt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(dt){Lt!==dt&&!W&&(s.depthMask(dt),Lt=dt)},setFunc:function(dt){if(wt&&(dt=s_[dt]),Wt!==dt){switch(dt){case ic:s.depthFunc(s.NEVER);break;case sc:s.depthFunc(s.ALWAYS);break;case rc:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case oc:s.depthFunc(s.EQUAL);break;case ac:s.depthFunc(s.GEQUAL);break;case cc:s.depthFunc(s.GREATER);break;case lc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Wt=dt}},setLocked:function(dt){W=dt},setClear:function(dt){Mt!==dt&&(wt&&(dt=1-dt),s.clearDepth(dt),Mt=dt)},reset:function(){W=!1,Lt=null,Wt=null,Mt=null,wt=!1}}}function i(){let W=!1,wt=null,Lt=null,Wt=null,Mt=null,dt=null,Nt=null,ee=null,H=null;return{setTest:function(G){W||(G?lt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(G){wt!==G&&!W&&(s.stencilMask(G),wt=G)},setFunc:function(G,Z,ht){(Lt!==G||Wt!==Z||Mt!==ht)&&(s.stencilFunc(G,Z,ht),Lt=G,Wt=Z,Mt=ht)},setOp:function(G,Z,ht){(dt!==G||Nt!==Z||ee!==ht)&&(s.stencilOp(G,Z,ht),dt=G,Nt=Z,ee=ht)},setLocked:function(G){W=G},setClear:function(G){H!==G&&(s.clearStencil(G),H=G)},reset:function(){W=!1,wt=null,Lt=null,Wt=null,Mt=null,dt=null,Nt=null,ee=null,H=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,M=null,_=null,y=null,S=null,w=new Ut(0,0,0),R=0,T=!1,b=null,L=null,A=null,U=null,V=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,k=0;const D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),B=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),B=k>=2);let X=null,tt={};const ot=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),mt=new Te().fromArray(ot),Pt=new Te().fromArray(ct);function Gt(W,wt,Lt,Wt){const Mt=new Uint8Array(4),dt=s.createTexture();s.bindTexture(W,dt),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<Lt;Nt++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,Wt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(wt+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return dt}const st={};st[s.TEXTURE_2D]=Gt(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=Gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=Gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=Gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(Rs),O(!1),z(Ll),lt(s.CULL_FACE),gt(Ii);function lt(W){h[W]!==!0&&(s.enable(W),h[W]=!0)}function At(W){h[W]!==!1&&(s.disable(W),h[W]=!1)}function kt(W,wt){return u[W]!==wt?(s.bindFramebuffer(W,wt),u[W]=wt,W===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=wt),W===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ot(W,wt){let Lt=f,Wt=!1;if(W){Lt=d.get(wt),Lt===void 0&&(Lt=[],d.set(wt,Lt));const Mt=W.textures;if(Lt.length!==Mt.length||Lt[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Nt=Mt.length;dt<Nt;dt++)Lt[dt]=s.COLOR_ATTACHMENT0+dt;Lt.length=Mt.length,Wt=!0}}else Lt[0]!==s.BACK&&(Lt[0]=s.BACK,Wt=!0);Wt&&s.drawBuffers(Lt)}function he(W){return p!==W?(s.useProgram(W),p=W,!0):!1}const ue={[qi]:s.FUNC_ADD,[kf]:s.FUNC_SUBTRACT,[Hf]:s.FUNC_REVERSE_SUBTRACT};ue[Vf]=s.MIN,ue[Gf]=s.MAX;const F={[Wf]:s.ZERO,[Xf]:s.ONE,[qf]:s.SRC_COLOR,[ec]:s.SRC_ALPHA,[Jf]:s.SRC_ALPHA_SATURATE,[$f]:s.DST_COLOR,[jf]:s.DST_ALPHA,[Yf]:s.ONE_MINUS_SRC_COLOR,[nc]:s.ONE_MINUS_SRC_ALPHA,[Zf]:s.ONE_MINUS_DST_COLOR,[Kf]:s.ONE_MINUS_DST_ALPHA,[Qf]:s.CONSTANT_COLOR,[td]:s.ONE_MINUS_CONSTANT_COLOR,[ed]:s.CONSTANT_ALPHA,[nd]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(W,wt,Lt,Wt,Mt,dt,Nt,ee,H,G){if(W===Ii){x===!0&&(At(s.BLEND),x=!1);return}if(x===!1&&(lt(s.BLEND),x=!0),W!==Bf){if(W!==g||G!==T){if((m!==qi||_!==qi)&&(s.blendEquation(s.FUNC_ADD),m=qi,_=qi),G)switch(W){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFunc(s.ONE,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,M=null,y=null,S=null,w.set(0,0,0),R=0,g=W,T=G}return}Mt=Mt||wt,dt=dt||Lt,Nt=Nt||Wt,(wt!==m||Mt!==_)&&(s.blendEquationSeparate(ue[wt],ue[Mt]),m=wt,_=Mt),(Lt!==v||Wt!==M||dt!==y||Nt!==S)&&(s.blendFuncSeparate(F[Lt],F[Wt],F[dt],F[Nt]),v=Lt,M=Wt,y=dt,S=Nt),(ee.equals(w)===!1||H!==R)&&(s.blendColor(ee.r,ee.g,ee.b,H),w.copy(ee),R=H),g=W,T=!1}function ft(W,wt){W.side===Ne?At(s.CULL_FACE):lt(s.CULL_FACE);let Lt=W.side===bn;wt&&(Lt=!Lt),O(Lt),W.blending===bs&&W.transparent===!1?gt(Ii):gt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const Wt=W.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),J(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function O(W){b!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),b=W)}function z(W){W!==Of?(lt(s.CULL_FACE),W!==L&&(W===Ll?s.cullFace(s.BACK):W===zf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),L=W}function K(W){W!==A&&(B&&s.lineWidth(W),A=W)}function J(W,wt,Lt){W?(lt(s.POLYGON_OFFSET_FILL),(U!==wt||V!==Lt)&&(s.polygonOffset(wt,Lt),U=wt,V=Lt)):At(s.POLYGON_OFFSET_FILL)}function Q(W){W?lt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function _t(W){W===void 0&&(W=s.TEXTURE0+N-1),X!==W&&(s.activeTexture(W),X=W)}function It(W,wt,Lt){Lt===void 0&&(X===null?Lt=s.TEXTURE0+N-1:Lt=X);let Wt=tt[Lt];Wt===void 0&&(Wt={type:void 0,texture:void 0},tt[Lt]=Wt),(Wt.type!==W||Wt.texture!==wt)&&(X!==Lt&&(s.activeTexture(Lt),X=Lt),s.bindTexture(W,wt||st[W]),Wt.type=W,Wt.texture=wt)}function I(){const W=tt[X];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{s.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{s.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{s.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{s.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{s.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{s.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(W){mt.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),mt.copy(W))}function Kt(W){Pt.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),Pt.copy(W))}function $t(W,wt){let Lt=c.get(wt);Lt===void 0&&(Lt=new WeakMap,c.set(wt,Lt));let Wt=Lt.get(W);Wt===void 0&&(Wt=s.getUniformBlockIndex(wt,W.name),Lt.set(W,Wt))}function Ft(W,wt){const Wt=c.get(wt).get(W);l.get(wt)!==Wt&&(s.uniformBlockBinding(wt,Wt,W.__bindingPointIndex),l.set(wt,Wt))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,tt={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,M=null,_=null,y=null,S=null,w=new Ut(0,0,0),R=0,T=!1,b=null,L=null,A=null,U=null,V=null,mt.set(0,0,s.canvas.width,s.canvas.height),Pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:At,bindFramebuffer:kt,drawBuffers:Ot,useProgram:he,setBlending:gt,setMaterial:ft,setFlipSided:O,setCullFace:z,setLineWidth:K,setPolygonOffset:J,setScissorTest:Q,activeTexture:_t,bindTexture:It,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Yt,texImage3D:bt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Ct,texStorage3D:qt,texSubImage2D:et,texSubImage3D:ut,compressedTexSubImage2D:at,compressedTexSubImage3D:Rt,scissor:Dt,viewport:Kt,reset:Zt}}function o_(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return f?new OffscreenCanvas(I,E):wr("canvas")}function x(I,E,$){let et=1;const ut=It(I);if((ut.width>$||ut.height>$)&&(et=$/Math.max(ut.width,ut.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const at=Math.floor(et*ut.width),Rt=Math.floor(et*ut.height);u===void 0&&(u=p(at,Rt));const Ct=E?p(at,Rt):u;return Ct.width=at,Ct.height=Rt,Ct.getContext("2d").drawImage(I,0,0,at,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+Rt+")."),Ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,E,$,et,ut=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let at=E;if(E===s.RED&&($===s.FLOAT&&(at=s.R32F),$===s.HALF_FLOAT&&(at=s.R16F),$===s.UNSIGNED_BYTE&&(at=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.R8UI),$===s.UNSIGNED_SHORT&&(at=s.R16UI),$===s.UNSIGNED_INT&&(at=s.R32UI),$===s.BYTE&&(at=s.R8I),$===s.SHORT&&(at=s.R16I),$===s.INT&&(at=s.R32I)),E===s.RG&&($===s.FLOAT&&(at=s.RG32F),$===s.HALF_FLOAT&&(at=s.RG16F),$===s.UNSIGNED_BYTE&&(at=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.RG8UI),$===s.UNSIGNED_SHORT&&(at=s.RG16UI),$===s.UNSIGNED_INT&&(at=s.RG32UI),$===s.BYTE&&(at=s.RG8I),$===s.SHORT&&(at=s.RG16I),$===s.INT&&(at=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.RGB8UI),$===s.UNSIGNED_SHORT&&(at=s.RGB16UI),$===s.UNSIGNED_INT&&(at=s.RGB32UI),$===s.BYTE&&(at=s.RGB8I),$===s.SHORT&&(at=s.RGB16I),$===s.INT&&(at=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),$===s.UNSIGNED_INT&&(at=s.RGBA32UI),$===s.BYTE&&(at=s.RGBA8I),$===s.SHORT&&(at=s.RGBA16I),$===s.INT&&(at=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),E===s.RGBA){const Rt=ut?Oo:be.getTransfer(et);$===s.FLOAT&&(at=s.RGBA32F),$===s.HALF_FLOAT&&(at=s.RGBA16F),$===s.UNSIGNED_BYTE&&(at=Rt===Re?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(I,E){let $;return I?E===null||E===Ki||E===_r?$=s.DEPTH24_STENCIL8:E===Wn?$=s.DEPTH32F_STENCIL8:E===vr&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===_r?$=s.DEPTH_COMPONENT24:E===Wn?$=s.DEPTH_COMPONENT32F:E===vr&&($=s.DEPTH_COMPONENT16),$}function y(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Sn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){const E=I.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&h.delete(E)}function w(I){const E=I.target;E.removeEventListener("dispose",w),b(E)}function R(I){const E=n.get(I);if(E.__webglInit===void 0)return;const $=I.source,et=d.get($);if(et){const ut=et[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&T(I),Object.keys(et).length===0&&d.delete($)}n.remove(I)}function T(I){const E=n.get(I);s.deleteTexture(E.__webglTexture);const $=I.source,et=d.get($);delete et[E.__cacheKey],o.memory.textures--}function b(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ut=0;ut<E.__webglFramebuffer[et].length;ut++)s.deleteFramebuffer(E.__webglFramebuffer[et][ut]);else s.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)s.deleteFramebuffer(E.__webglFramebuffer[et]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=I.textures;for(let et=0,ut=$.length;et<ut;et++){const at=n.get($[et]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove($[et])}n.remove(I)}let L=0;function A(){L=0}function U(){const I=L;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function V(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function N(I,E){const $=n.get(I);if(I.isVideoTexture&&Q(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){const et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st($,I,E);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function B(I,E){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){st($,I,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function k(I,E){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){st($,I,E);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function D(I,E){const $=n.get(I);if(I.version>0&&$.__version!==I.version){lt($,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}const X={[bi]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[Fo]:s.MIRRORED_REPEAT},tt={[gn]:s.NEAREST,[Du]:s.NEAREST_MIPMAP_NEAREST,[cr]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Ao]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},ot={[xd]:s.NEVER,[bd]:s.ALWAYS,[vd]:s.LESS,[Gu]:s.LEQUAL,[_d]:s.EQUAL,[Sd]:s.GEQUAL,[yd]:s.GREATER,[Md]:s.NOTEQUAL};function ct(I,E){if(E.type===Wn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Sn||E.magFilter===Ao||E.magFilter===cr||E.magFilter===xi||E.minFilter===Sn||E.minFilter===Ao||E.minFilter===cr||E.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,X[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,X[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,X[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,tt[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gn||E.minFilter!==cr&&E.minFilter!==xi||E.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function mt(I,E){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));const et=E.source;let ut=d.get(et);ut===void 0&&(ut={},d.set(et,ut));const at=V(E);if(at!==I.__cacheKey){ut[at]===void 0&&(ut[at]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ut[at].usedTimes++;const Rt=ut[I.__cacheKey];Rt!==void 0&&(ut[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&T(E)),I.__cacheKey=at,I.__webglTexture=ut[at].texture}return $}function Pt(I,E,$){return Math.floor(Math.floor(I/$)/E)}function Gt(I,E,$,et){const at=I.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,et,E.data);else{at.sort((bt,Dt)=>bt.start-Dt.start);let Rt=0;for(let bt=1;bt<at.length;bt++){const Dt=at[Rt],Kt=at[bt],$t=Dt.start+Dt.count,Ft=Pt(Kt.start,E.width,4),Zt=Pt(Dt.start,E.width,4);Kt.start<=$t+1&&Ft===Zt&&Pt(Kt.start+Kt.count-1,E.width,4)===Ft?Dt.count=Math.max(Dt.count,Kt.start+Kt.count-Dt.start):(++Rt,at[Rt]=Kt)}at.length=Rt+1;const Ct=s.getParameter(s.UNPACK_ROW_LENGTH),qt=s.getParameter(s.UNPACK_SKIP_PIXELS),Yt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let bt=0,Dt=at.length;bt<Dt;bt++){const Kt=at[bt],$t=Math.floor(Kt.start/4),Ft=Math.ceil(Kt.count/4),Zt=$t%E.width,W=Math.floor($t/E.width),wt=Ft,Lt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Zt),s.pixelStorei(s.UNPACK_SKIP_ROWS,W),e.texSubImage2D(s.TEXTURE_2D,0,Zt,W,wt,Lt,$,et,E.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ct),s.pixelStorei(s.UNPACK_SKIP_PIXELS,qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Yt)}}function st(I,E,$){let et=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=s.TEXTURE_3D);const ut=mt(I,E),at=E.source;e.bindTexture(et,I.__webglTexture,s.TEXTURE0+$);const Rt=n.get(at);if(at.version!==Rt.__version||ut===!0){e.activeTexture(s.TEXTURE0+$);const Ct=be.getPrimaries(be.workingColorSpace),qt=E.colorSpace===mi?null:be.getPrimaries(E.colorSpace),Yt=E.colorSpace===mi||Ct===qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let bt=x(E.image,!1,i.maxTextureSize);bt=_t(E,bt);const Dt=r.convert(E.format,E.colorSpace),Kt=r.convert(E.type);let $t=M(E.internalFormat,Dt,Kt,E.colorSpace,E.isVideoTexture);ct(et,E);let Ft;const Zt=E.mipmaps,W=E.isVideoTexture!==!0,wt=Rt.__version===void 0||ut===!0,Lt=at.dataReady,Wt=y(E,bt);if(E.isDepthTexture)$t=_(E.format===Mr,E.type),wt&&(W?e.texStorage2D(s.TEXTURE_2D,1,$t,bt.width,bt.height):e.texImage2D(s.TEXTURE_2D,0,$t,bt.width,bt.height,0,Dt,Kt,null));else if(E.isDataTexture)if(Zt.length>0){W&&wt&&e.texStorage2D(s.TEXTURE_2D,Wt,$t,Zt[0].width,Zt[0].height);for(let Mt=0,dt=Zt.length;Mt<dt;Mt++)Ft=Zt[Mt],W?Lt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Ft.width,Ft.height,Dt,Kt,Ft.data):e.texImage2D(s.TEXTURE_2D,Mt,$t,Ft.width,Ft.height,0,Dt,Kt,Ft.data);E.generateMipmaps=!1}else W?(wt&&e.texStorage2D(s.TEXTURE_2D,Wt,$t,bt.width,bt.height),Lt&&Gt(E,bt,Dt,Kt)):e.texImage2D(s.TEXTURE_2D,0,$t,bt.width,bt.height,0,Dt,Kt,bt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){W&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,$t,Zt[0].width,Zt[0].height,bt.depth);for(let Mt=0,dt=Zt.length;Mt<dt;Mt++)if(Ft=Zt[Mt],E.format!==En)if(Dt!==null)if(W){if(Lt)if(E.layerUpdates.size>0){const Nt=Rh(Ft.width,Ft.height,E.format,E.type);for(const ee of E.layerUpdates){const H=Ft.data.subarray(ee*Nt/Ft.data.BYTES_PER_ELEMENT,(ee+1)*Nt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,ee,Ft.width,Ft.height,1,Dt,H)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,Ft.width,Ft.height,bt.depth,Dt,Ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,$t,Ft.width,Ft.height,bt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,Ft.width,Ft.height,bt.depth,Dt,Kt,Ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Mt,$t,Ft.width,Ft.height,bt.depth,0,Dt,Kt,Ft.data)}else{W&&wt&&e.texStorage2D(s.TEXTURE_2D,Wt,$t,Zt[0].width,Zt[0].height);for(let Mt=0,dt=Zt.length;Mt<dt;Mt++)Ft=Zt[Mt],E.format!==En?Dt!==null?W?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,Ft.width,Ft.height,Dt,Ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Mt,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Lt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Ft.width,Ft.height,Dt,Kt,Ft.data):e.texImage2D(s.TEXTURE_2D,Mt,$t,Ft.width,Ft.height,0,Dt,Kt,Ft.data)}else if(E.isDataArrayTexture)if(W){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,$t,bt.width,bt.height,bt.depth),Lt)if(E.layerUpdates.size>0){const Mt=Rh(bt.width,bt.height,E.format,E.type);for(const dt of E.layerUpdates){const Nt=bt.data.subarray(dt*Mt/bt.data.BYTES_PER_ELEMENT,(dt+1)*Mt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,dt,bt.width,bt.height,1,Dt,Kt,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Dt,Kt,bt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$t,bt.width,bt.height,bt.depth,0,Dt,Kt,bt.data);else if(E.isData3DTexture)W?(wt&&e.texStorage3D(s.TEXTURE_3D,Wt,$t,bt.width,bt.height,bt.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Dt,Kt,bt.data)):e.texImage3D(s.TEXTURE_3D,0,$t,bt.width,bt.height,bt.depth,0,Dt,Kt,bt.data);else if(E.isFramebufferTexture){if(wt)if(W)e.texStorage2D(s.TEXTURE_2D,Wt,$t,bt.width,bt.height);else{let Mt=bt.width,dt=bt.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,$t,Mt,dt,0,Dt,Kt,null),Mt>>=1,dt>>=1}}else if(Zt.length>0){if(W&&wt){const Mt=It(Zt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,$t,Mt.width,Mt.height)}for(let Mt=0,dt=Zt.length;Mt<dt;Mt++)Ft=Zt[Mt],W?Lt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Dt,Kt,Ft):e.texImage2D(s.TEXTURE_2D,Mt,$t,Dt,Kt,Ft);E.generateMipmaps=!1}else if(W){if(wt){const Mt=It(bt);e.texStorage2D(s.TEXTURE_2D,Wt,$t,Mt.width,Mt.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Dt,Kt,bt)}else e.texImage2D(s.TEXTURE_2D,0,$t,Dt,Kt,bt);g(E)&&m(et),Rt.__version=at.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function lt(I,E,$){if(E.image.length!==6)return;const et=mt(I,E),ut=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+$);const at=n.get(ut);if(ut.version!==at.__version||et===!0){e.activeTexture(s.TEXTURE0+$);const Rt=be.getPrimaries(be.workingColorSpace),Ct=E.colorSpace===mi?null:be.getPrimaries(E.colorSpace),qt=E.colorSpace===mi||Rt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);const Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,bt=E.image[0]&&E.image[0].isDataTexture,Dt=[];for(let dt=0;dt<6;dt++)!Yt&&!bt?Dt[dt]=x(E.image[dt],!0,i.maxCubemapSize):Dt[dt]=bt?E.image[dt].image:E.image[dt],Dt[dt]=_t(E,Dt[dt]);const Kt=Dt[0],$t=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),Zt=M(E.internalFormat,$t,Ft,E.colorSpace),W=E.isVideoTexture!==!0,wt=at.__version===void 0||et===!0,Lt=ut.dataReady;let Wt=y(E,Kt);ct(s.TEXTURE_CUBE_MAP,E);let Mt;if(Yt){W&&wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,Zt,Kt.width,Kt.height);for(let dt=0;dt<6;dt++){Mt=Dt[dt].mipmaps;for(let Nt=0;Nt<Mt.length;Nt++){const ee=Mt[Nt];E.format!==En?$t!==null?W?Lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,ee.width,ee.height,$t,ee.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,Zt,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,ee.width,ee.height,$t,Ft,ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,Zt,ee.width,ee.height,0,$t,Ft,ee.data)}}}else{if(Mt=E.mipmaps,W&&wt){Mt.length>0&&Wt++;const dt=It(Dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,Zt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(bt){W?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Dt[dt].width,Dt[dt].height,$t,Ft,Dt[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Zt,Dt[dt].width,Dt[dt].height,0,$t,Ft,Dt[dt].data);for(let Nt=0;Nt<Mt.length;Nt++){const H=Mt[Nt].image[dt].image;W?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,H.width,H.height,$t,Ft,H.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,Zt,H.width,H.height,0,$t,Ft,H.data)}}else{W?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$t,Ft,Dt[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Zt,$t,Ft,Dt[dt]);for(let Nt=0;Nt<Mt.length;Nt++){const ee=Mt[Nt];W?Lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,$t,Ft,ee.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,Zt,$t,Ft,ee.image[dt])}}}g(E)&&m(s.TEXTURE_CUBE_MAP),at.__version=ut.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function At(I,E,$,et,ut,at){const Rt=r.convert($.format,$.colorSpace),Ct=r.convert($.type),qt=M($.internalFormat,Rt,Ct,$.colorSpace),Yt=n.get(E),bt=n.get($);if(bt.__renderTarget=E,!Yt.__hasExternalTextures){const Dt=Math.max(1,E.width>>at),Kt=Math.max(1,E.height>>at);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,qt,Dt,Kt,E.depth,0,Rt,Ct,null):e.texImage2D(ut,at,qt,Dt,Kt,0,Rt,Ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),J(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ut,bt.__webglTexture,0,K(E)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,ut,bt.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(I,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){const et=E.depthTexture,ut=et&&et.isDepthTexture?et.type:null,at=_(E.stencilBuffer,ut),Rt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=K(E);J(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct,at,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,at,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,at,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,I)}else{const et=E.textures;for(let ut=0;ut<et.length;ut++){const at=et[ut],Rt=r.convert(at.format,at.colorSpace),Ct=r.convert(at.type),qt=M(at.internalFormat,Rt,Ct,at.colorSpace),Yt=K(E);$&&J(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,qt,E.width,E.height):J(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,qt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,qt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);const ut=et.__webglTexture,at=K(E);if(E.depthTexture.format===yr)J(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(E.depthTexture.format===Mr)J(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function he(I){const E=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",ut)};et.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=et}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const et=I.texture.mipmaps;et&&et.length>0?Ot(E.__webglFramebuffer[0],I):Ot(E.__webglFramebuffer,I)}else if($){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=s.createRenderbuffer(),kt(E.__webglDepthbuffer[et],I,!1);else{const ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,at)}}else{const et=I.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),kt(E.__webglDepthbuffer,I,!1);else{const ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,at)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(I,E,$){const et=n.get(I);E!==void 0&&At(et.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&he(I)}function F(I){const E=I.texture,$=n.get(I),et=n.get(E);I.addEventListener("dispose",w);const ut=I.textures,at=I.isWebGLCubeRenderTarget===!0,Rt=ut.length>1;if(Rt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=E.version,o.memory.textures++),at){$.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[Ct]=[];for(let qt=0;qt<E.mipmaps.length;qt++)$.__webglFramebuffer[Ct][qt]=s.createFramebuffer()}else $.__webglFramebuffer[Ct]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)$.__webglFramebuffer[Ct]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let Ct=0,qt=ut.length;Ct<qt;Ct++){const Yt=n.get(ut[Ct]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&J(I)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ct=0;Ct<ut.length;Ct++){const qt=ut[Ct];$.__webglColorRenderbuffer[Ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[Ct]);const Yt=r.convert(qt.format,qt.colorSpace),bt=r.convert(qt.type),Dt=M(qt.internalFormat,Yt,bt,qt.colorSpace,I.isXRRenderTarget===!0),Kt=K(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Dt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,$.__webglColorRenderbuffer[Ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),kt($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ct(s.TEXTURE_CUBE_MAP,E);for(let Ct=0;Ct<6;Ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)At($.__webglFramebuffer[Ct][qt],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,qt);else At($.__webglFramebuffer[Ct],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);g(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let Ct=0,qt=ut.length;Ct<qt;Ct++){const Yt=ut[Ct],bt=n.get(Yt);let Dt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Dt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Dt,bt.__webglTexture),ct(Dt,Yt),At($.__webglFramebuffer,I,Yt,s.COLOR_ATTACHMENT0+Ct,Dt,0),g(Yt)&&m(Dt)}e.unbindTexture()}else{let Ct=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ct,et.__webglTexture),ct(Ct,E),E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)At($.__webglFramebuffer[qt],I,E,s.COLOR_ATTACHMENT0,Ct,qt);else At($.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,Ct,0);g(E)&&m(Ct),e.unbindTexture()}I.depthBuffer&&he(I)}function gt(I){const E=I.textures;for(let $=0,et=E.length;$<et;$++){const ut=E[$];if(g(ut)){const at=v(I),Rt=n.get(ut).__webglTexture;e.bindTexture(at,Rt),m(at),e.unbindTexture()}}}const ft=[],O=[];function z(I){if(I.samples>0){if(J(I)===!1){const E=I.textures,$=I.width,et=I.height;let ut=s.COLOR_BUFFER_BIT;const at=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(I),Ct=E.length>1;if(Ct)for(let Yt=0;Yt<E.length;Yt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const qt=I.texture.mipmaps;qt&&qt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Yt=0;Yt<E.length;Yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),Ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Yt]);const bt=n.get(E[Yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,$,et,0,0,$,et,ut,s.NEAREST),l===!0&&(ft.length=0,O.length=0,ft.push(s.COLOR_ATTACHMENT0+Yt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ft.push(at),O.push(at),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ct)for(let Yt=0;Yt<E.length;Yt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Yt]);const bt=n.get(E[Yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function K(I){return Math.min(i.maxSamples,I.samples)}function J(I){const E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Q(I){const E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function _t(I,E){const $=I.colorSpace,et=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==wn&&$!==mi&&(be.getTransfer($)===Re?(et!==En||ut!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function It(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=A,this.setTexture2D=N,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=D,this.rebindTextures=ue,this.setupRenderTarget=F,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=At,this.useMultisampledRTT=J}function a_(s,t){function e(n,i=mi){let r;const o=be.getTransfer(i);if(n===ri)return s.UNSIGNED_BYTE;if(n===el)return s.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return s.BYTE;if(n===Uu)return s.SHORT;if(n===vr)return s.UNSIGNED_SHORT;if(n===tl)return s.INT;if(n===Ki)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===Nr)return s.HALF_FLOAT;if(n===zu)return s.ALPHA;if(n===Bu)return s.RGB;if(n===En)return s.RGBA;if(n===yr)return s.DEPTH_COMPONENT;if(n===Mr)return s.DEPTH_STENCIL;if(n===Ko)return s.RED;if(n===il)return s.RED_INTEGER;if(n===ku)return s.RG;if(n===sl)return s.RG_INTEGER;if(n===rl)return s.RGBA_INTEGER;if(n===Ro||n===Co||n===Po||n===Lo)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_c||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===zc||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new rf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends Bs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new h_,m={},v=e.getContextAttributes();let M=null,_=null;const y=[],S=[],w=new Et;let R=null;const T=new yn;T.viewport=new Te;const b=new yn;b.viewport=new Te;const L=[T,b],A=new b0;let U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let lt=y[st];return lt===void 0&&(lt=new Ta,y[st]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(st){let lt=y[st];return lt===void 0&&(lt=new Ta,y[st]=lt),lt.getGripSpace()},this.getHand=function(st){let lt=y[st];return lt===void 0&&(lt=new Ta,y[st]=lt),lt.getHandSpace()};function N(st){const lt=S.indexOf(st.inputSource);if(lt===-1)return;const At=y[lt];At!==void 0&&(At.update(st.inputSource,st.frame,c||o),At.dispatchEvent({type:st.type,data:st.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",k);for(let st=0;st<y.length;st++){const lt=S[st];lt!==null&&(S[st]=null,y[st].disconnect(lt))}U=null,V=null,g.reset();for(const st in m)delete m[st];t.setRenderTarget(M),f=null,d=null,u=null,i=null,_=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(st){if(i=st,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,kt=null,Ot=null;v.depth&&(Ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?Mr:yr,kt=v.stencil?_r:Ki);const he={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(he),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new $i(d.textureWidth,d.textureHeight,{format:En,type:ri,depthTexture:new sf(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,At),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $i(f.framebufferWidth,f.framebufferHeight,{format:En,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(st){for(let lt=0;lt<st.removed.length;lt++){const At=st.removed[lt],kt=S.indexOf(At);kt>=0&&(S[kt]=null,y[kt].disconnect(At))}for(let lt=0;lt<st.added.length;lt++){const At=st.added[lt];let kt=S.indexOf(At);if(kt===-1){for(let he=0;he<y.length;he++)if(he>=S.length){S.push(At),kt=he;break}else if(S[he]===null){S[he]=At,kt=he;break}if(kt===-1)break}const Ot=y[kt];Ot&&Ot.connect(At)}}const D=new P,X=new P;function tt(st,lt,At){D.setFromMatrixPosition(lt.matrixWorld),X.setFromMatrixPosition(At.matrixWorld);const kt=D.distanceTo(X),Ot=lt.projectionMatrix.elements,he=At.projectionMatrix.elements,ue=Ot[14]/(Ot[10]-1),F=Ot[14]/(Ot[10]+1),gt=(Ot[9]+1)/Ot[5],ft=(Ot[9]-1)/Ot[5],O=(Ot[8]-1)/Ot[0],z=(he[8]+1)/he[0],K=ue*O,J=ue*z,Q=kt/(-O+z),_t=Q*-O;if(lt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(_t),st.translateZ(Q),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Ot[10]===-1)st.projectionMatrix.copy(lt.projectionMatrix),st.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const It=ue+Q,I=F+Q,E=K-_t,$=J+(kt-_t),et=gt*F/I*It,ut=ft*F/I*It;st.projectionMatrix.makePerspective(E,$,et,ut,It,I),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function ot(st,lt){lt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(lt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(i===null)return;let lt=st.near,At=st.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),A.near=b.near=T.near=lt,A.far=b.far=T.far=At,(U!==A.near||V!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,V=A.far),A.layers.mask=st.layers.mask|6,T.layers.mask=A.layers.mask&3,b.layers.mask=A.layers.mask&5;const kt=st.parent,Ot=A.cameras;ot(A,kt);for(let he=0;he<Ot.length;he++)ot(Ot[he],kt);Ot.length===2?tt(A,T,b):A.projectionMatrix.copy(T.projectionMatrix),ct(st,A,kt)};function ct(st,lt,At){At===null?st.matrix.copy(lt.matrixWorld):(st.matrix.copy(At.matrixWorld),st.matrix.invert(),st.matrix.multiply(lt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(lt.projectionMatrix),st.projectionMatrixInverse.copy(lt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Ls*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(st){l=st,d!==null&&(d.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(st){return m[st]};let mt=null;function Pt(st,lt){if(h=lt.getViewerPose(c||o),p=lt,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;At.length!==A.cameras.length&&(A.cameras.length=0,kt=!0);for(let F=0;F<At.length;F++){const gt=At[F];let ft=null;if(f!==null)ft=f.getViewport(gt);else{const z=u.getViewSubImage(d,gt);ft=z.viewport,F===0&&(t.setRenderTargetTextures(_,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(_))}let O=L[F];O===void 0&&(O=new yn,O.layers.enable(F),O.viewport=new Te,L[F]=O),O.matrix.fromArray(gt.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(gt.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ft.x,ft.y,ft.width,ft.height),F===0&&(A.matrix.copy(O.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),kt===!0&&A.cameras.push(O)}const Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const F=u.getDepthInformation(At[0]);F&&F.isValid&&F.texture&&g.init(F,i.renderState)}if(Ot&&Ot.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<At.length;F++){const gt=At[F].camera;if(gt){let ft=m[gt];ft||(ft=new rf,m[gt]=ft);const O=u.getCameraImage(gt);ft.sourceTexture=O}}}}for(let At=0;At<y.length;At++){const kt=S[At],Ot=y[At];kt!==null&&Ot!==void 0&&Ot.update(kt,lt,c||o)}mt&&mt(st,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}const Gt=new vf;Gt.setAnimationLoop(Pt),this.setAnimationLoop=function(st){mt=st},this.dispose=function(){}}}const Hi=new hn,f_=new ne;function d_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$u(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(Hi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function p_(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function c(v,M){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));const y=M.program;n.updateUBOMapping(v,y);const S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){const M=u();v.__bindingPointIndex=M;const _=s.createBuffer(),y=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=i[v.id],_=v.uniforms,y=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,w=_.length;S<w;S++){const R=Array.isArray(_[S])?_[S]:[_[S]];for(let T=0,b=R.length;T<b;T++){const L=R[T];if(f(L,S,T,y)===!0){const A=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let N=0;N<U.length;N++){const B=U[N],k=x(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,A+V,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,V),V+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,A,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,M,_,y){const S=v.value,w=M+"_"+_;if(y[w]===void 0)return typeof S=="number"||typeof S=="boolean"?y[w]=S:y[w]=S.clone(),!0;{const R=y[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return y[w]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function p(v){const M=v.uniforms;let _=0;const y=16;for(let w=0,R=M.length;w<R;w++){const T=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,L=T.length;b<L;b++){const A=T[b],U=Array.isArray(A.value)?A.value:[A.value];for(let V=0,N=U.length;V<N;V++){const B=U[V],k=x(B),D=_%y,X=D%k.boundary,tt=D+X;_+=X,tt!==0&&y-tt<k.storage&&(_+=y-tt),A.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=_,_+=k.storage}}}const S=_%y;return S>0&&(_+=y-S),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){const M=v.target;M.removeEventListener("dispose",g);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class m_{constructor(t={}){const{canvas:e=kd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=Fe;let S=0,w=0,R=null,T=-1,b=null;const L=new Te,A=new Te;let U=null;const V=new Ut(0);let N=0,B=e.width,k=e.height,D=1,X=null,tt=null;const ot=new Te(0,0,B,k),ct=new Te(0,0,B,k);let mt=!1;const Pt=new hl;let Gt=!1,st=!1;const lt=new ne,At=new P,kt=new Te,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function ue(){return R===null?D:1}let F=n;function gt(C,Y){return e.getContext(C,Y)}try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){const Y="webgl2";if(F=gt(Y,C),F===null)throw gt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ft,O,z,K,J,Q,_t,It,I,E,$,et,ut,at,Rt,Ct,qt,Yt,bt,Dt,Kt,$t,Ft,Zt;function W(){ft=new Tx(F),ft.init(),$t=new a_(F,ft),O=new vx(F,ft,t,$t),z=new r_(F,ft),O.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),K=new Rx(F),J=new qv,Q=new o_(F,ft,z,J,O,$t,K),_t=new yx(_),It=new wx(_),I=new N0(F),Ft=new gx(F,I),E=new Ex(F,I,K,Ft),$=new Px(F,E,I,K),bt=new Cx(F,O,Q),Ct=new _x(J),et=new Xv(_,_t,It,ft,O,Ft,Ct),ut=new d_(_,J),at=new jv,Rt=new t_(ft),Yt=new mx(_,_t,It,z,$,f,l),qt=new i_(_,$,O),Zt=new p_(F,K,O,z),Dt=new xx(F,ft,K),Kt=new Ax(F,ft,K),K.programs=et.programs,_.capabilities=O,_.extensions=ft,_.properties=J,_.renderLists=at,_.shadowMap=qt,_.state=z,_.info=K}W();const wt=new u_(_,F);this.xr=wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(B,k,!1))},this.getSize=function(C){return C.set(B,k)},this.setSize=function(C,Y,it=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,k=Y,e.width=Math.floor(C*D),e.height=Math.floor(Y*D),it===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(B*D,k*D).floor()},this.setDrawingBufferSize=function(C,Y,it){B=C,k=Y,D=it,e.width=Math.floor(C*it),e.height=Math.floor(Y*it),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,Y,it,rt){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,Y,it,rt),z.viewport(L.copy(ot).multiplyScalar(D).round())},this.getScissor=function(C){return C.copy(ct)},this.setScissor=function(C,Y,it,rt){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,Y,it,rt),z.scissor(A.copy(ct).multiplyScalar(D).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(C){z.setScissorTest(mt=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,it=!0){let rt=0;if(C){let j=!1;if(R!==null){const Tt=R.texture.format;j=Tt===rl||Tt===sl||Tt===il}if(j){const Tt=R.texture.type,q=Tt===ri||Tt===Ki||Tt===vr||Tt===_r||Tt===el||Tt===nl,nt=Yt.getClearColor(),xt=Yt.getClearAlpha(),Ht=nt.r,St=nt.g,yt=nt.b;q?(p[0]=Ht,p[1]=St,p[2]=yt,p[3]=xt,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=Ht,x[1]=St,x[2]=yt,x[3]=xt,F.clearBufferiv(F.COLOR,0,x))}else rt|=F.COLOR_BUFFER_BIT}Y&&(rt|=F.DEPTH_BUFFER_BIT),it&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Yt.dispose(),at.dispose(),Rt.dispose(),J.dispose(),_t.dispose(),It.dispose(),$.dispose(),Ft.dispose(),Zt.dispose(),et.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",ht),wt.removeEventListener("sessionend",pt),zt.stop()};function Lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const C=K.autoReset,Y=qt.enabled,it=qt.autoUpdate,rt=qt.needsUpdate,j=qt.type;W(),K.autoReset=C,qt.enabled=Y,qt.autoUpdate=it,qt.needsUpdate=rt,qt.type=j}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){const Y=C.target;Y.removeEventListener("dispose",dt),Nt(Y)}function Nt(C){ee(C),J.remove(C)}function ee(C){const Y=J.get(C).programs;Y!==void 0&&(Y.forEach(function(it){et.releaseProgram(it)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,it,rt,j,Tt){Y===null&&(Y=Ot);const q=j.isMesh&&j.matrixWorld.determinant()<0,nt=Ze(C,Y,it,rt,j);z.setMaterial(rt,q);let xt=it.index,Ht=1;if(rt.wireframe===!0){if(xt=E.getWireframeAttribute(it),xt===void 0)return;Ht=2}const St=it.drawRange,yt=it.attributes.position;let vt=St.start*Ht,ie=(St.start+St.count)*Ht;Tt!==null&&(vt=Math.max(vt,Tt.start*Ht),ie=Math.min(ie,(Tt.start+Tt.count)*Ht)),xt!==null?(vt=Math.max(vt,0),ie=Math.min(ie,xt.count)):yt!=null&&(vt=Math.max(vt,0),ie=Math.min(ie,yt.count));const fe=ie-vt;if(fe<0||fe===1/0)return;Ft.setup(j,rt,nt,it,xt);let xe,ae=Dt;if(xt!==null&&(xe=I.get(xt),ae=Kt,ae.setIndex(xe)),j.isMesh)rt.wireframe===!0?(z.setLineWidth(rt.wireframeLinewidth*ue()),ae.setMode(F.LINES)):ae.setMode(F.TRIANGLES);else if(j.isLine){let Xt=rt.linewidth;Xt===void 0&&(Xt=1),z.setLineWidth(Xt*ue()),j.isLineSegments?ae.setMode(F.LINES):j.isLineLoop?ae.setMode(F.LINE_LOOP):ae.setMode(F.LINE_STRIP)}else j.isPoints?ae.setMode(F.POINTS):j.isSprite&&ae.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ae.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Xt=j._multiDrawStarts,Me=j._multiDrawCounts,de=j._multiDrawCount,un=xt?I.get(xt).bytesPerElement:1,Ji=J.get(rt).currentProgram.getUniforms();for(let Rn=0;Rn<de;Rn++)Ji.setValue(F,"_gl_DrawID",Rn),ae.render(Xt[Rn]/un,Me[Rn])}else if(j.isInstancedMesh)ae.renderInstances(vt,fe,j.count);else if(it.isInstancedBufferGeometry){const Xt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Me=Math.min(it.instanceCount,Xt);ae.renderInstances(vt,fe,Me)}else ae.render(vt,fe)};function H(C,Y,it){C.transparent===!0&&C.side===Ne&&C.forceSinglePass===!1?(C.side=bn,C.needsUpdate=!0,Se(C,Y,it),C.side=Si,C.needsUpdate=!0,Se(C,Y,it),C.side=Ne):Se(C,Y,it)}this.compile=function(C,Y,it=null){it===null&&(it=C),m=Rt.get(it),m.init(Y),M.push(m),it.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),C!==it&&C.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const rt=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let q=0;q<Tt.length;q++){const nt=Tt[q];H(nt,it,j),rt.add(nt)}else H(Tt,it,j),rt.add(Tt)}),m=M.pop(),rt},this.compileAsync=function(C,Y,it=null){const rt=this.compile(C,Y,it);return new Promise(j=>{function Tt(){if(rt.forEach(function(q){J.get(q).currentProgram.isReady()&&rt.delete(q)}),rt.size===0){j(C);return}setTimeout(Tt,10)}ft.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let G=null;function Z(C){G&&G(C)}function ht(){zt.stop()}function pt(){zt.start()}const zt=new vf;zt.setAnimationLoop(Z),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(C){G=C,wt.setAnimationLoop(C),C===null?zt.stop():zt.start()},wt.addEventListener("sessionstart",ht),wt.addEventListener("sessionend",pt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(Y),Y=wt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Y,R),m=Rt.get(C,M.length),m.init(Y),M.push(m),lt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Pt.setFromProjectionMatrix(lt,si,Y.reversedDepth),st=this.localClippingEnabled,Gt=Ct.init(this.clippingPlanes,st),g=at.get(C,v.length),g.init(),v.push(g),wt.enabled===!0&&wt.isPresenting===!0){const Tt=_.xr.getDepthSensingMesh();Tt!==null&&Jt(Tt,Y,-1/0,_.sortObjects)}Jt(C,Y,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(X,tt),he=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,he&&Yt.addToRenderList(g,C),this.info.render.frame++,Gt===!0&&Ct.beginShadows();const it=m.state.shadowsArray;qt.render(it,C,Y),Gt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=g.opaque,j=g.transmissive;if(m.setupLights(),Y.isArrayCamera){const Tt=Y.cameras;if(j.length>0)for(let q=0,nt=Tt.length;q<nt;q++){const xt=Tt[q];jt(rt,j,C,xt)}he&&Yt.render(C);for(let q=0,nt=Tt.length;q<nt;q++){const xt=Tt[q];re(g,C,xt,xt.viewport)}}else j.length>0&&jt(rt,j,C,Y),he&&Yt.render(C),re(g,C,Y);R!==null&&w===0&&(Q.updateMultisampleRenderTarget(R),Q.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,Y),Ft.resetDefaultState(),T=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],Gt===!0&&Ct.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Jt(C,Y,it,rt){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Pt.intersectsSprite(C)){rt&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);const q=$.update(C),nt=C.material;nt.visible&&g.push(C,q,nt,it,kt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Pt.intersectsObject(C))){const q=$.update(C),nt=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),kt.copy(q.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(nt)){const xt=q.groups;for(let Ht=0,St=xt.length;Ht<St;Ht++){const yt=xt[Ht],vt=nt[yt.materialIndex];vt&&vt.visible&&g.push(C,q,vt,it,kt.z,yt)}}else nt.visible&&g.push(C,q,nt,it,kt.z,null)}}const Tt=C.children;for(let q=0,nt=Tt.length;q<nt;q++)Jt(Tt[q],Y,it,rt)}function re(C,Y,it,rt){const j=C.opaque,Tt=C.transmissive,q=C.transparent;m.setupLightsView(it),Gt===!0&&Ct.setGlobalState(_.clippingPlanes,it),rt&&z.viewport(L.copy(rt)),j.length>0&&ze(j,Y,it),Tt.length>0&&ze(Tt,Y,it),q.length>0&&ze(q,Y,it),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function jt(C,Y,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[rt.id]===void 0&&(m.state.transmissionRenderTarget[rt.id]=new $i(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Nr:ri,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const Tt=m.state.transmissionRenderTarget[rt.id],q=rt.viewport||L;Tt.setSize(q.z*_.transmissionResolutionScale,q.w*_.transmissionResolutionScale);const nt=_.getRenderTarget(),xt=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(Tt),_.getClearColor(V),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),he&&Yt.render(it);const St=_.toneMapping;_.toneMapping=Di;const yt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),m.setupLightsView(rt),Gt===!0&&Ct.setGlobalState(_.clippingPlanes,rt),ze(C,it,rt),Q.updateMultisampleRenderTarget(Tt),Q.updateRenderTargetMipmap(Tt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let ie=0,fe=Y.length;ie<fe;ie++){const xe=Y[ie],ae=xe.object,Xt=xe.geometry,Me=xe.material,de=xe.group;if(Me.side===Ne&&ae.layers.test(rt.layers)){const un=Me.side;Me.side=bn,Me.needsUpdate=!0,we(ae,it,rt,Xt,Me,de),Me.side=un,Me.needsUpdate=!0,vt=!0}}vt===!0&&(Q.updateMultisampleRenderTarget(Tt),Q.updateRenderTargetMipmap(Tt))}_.setRenderTarget(nt,xt,Ht),_.setClearColor(V,N),yt!==void 0&&(rt.viewport=yt),_.toneMapping=St}function ze(C,Y,it){const rt=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Tt=C.length;j<Tt;j++){const q=C[j],nt=q.object,xt=q.geometry,Ht=q.group;let St=q.material;St.allowOverride===!0&&rt!==null&&(St=rt),nt.layers.test(it.layers)&&we(nt,Y,it,xt,St,Ht)}}function we(C,Y,it,rt,j,Tt){C.onBeforeRender(_,Y,it,rt,j,Tt),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(_,Y,it,rt,C,Tt),j.transparent===!0&&j.side===Ne&&j.forceSinglePass===!1?(j.side=bn,j.needsUpdate=!0,_.renderBufferDirect(it,Y,rt,j,C,Tt),j.side=Si,j.needsUpdate=!0,_.renderBufferDirect(it,Y,rt,j,C,Tt),j.side=Ne):_.renderBufferDirect(it,Y,rt,j,C,Tt),C.onAfterRender(_,Y,it,rt,j,Tt)}function Se(C,Y,it){Y.isScene!==!0&&(Y=Ot);const rt=J.get(C),j=m.state.lights,Tt=m.state.shadowsArray,q=j.state.version,nt=et.getParameters(C,j.state,Tt,Y,it),xt=et.getProgramCacheKey(nt);let Ht=rt.programs;rt.environment=C.isMeshStandardMaterial?Y.environment:null,rt.fog=Y.fog,rt.envMap=(C.isMeshStandardMaterial?It:_t).get(C.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",dt),Ht=new Map,rt.programs=Ht);let St=Ht.get(xt);if(St!==void 0){if(rt.currentProgram===St&&rt.lightsStateVersion===q)return Ve(C,nt),St}else nt.uniforms=et.getUniforms(C),C.onBeforeCompile(nt,_),St=et.acquireProgram(nt,xt),Ht.set(xt,St),rt.uniforms=nt.uniforms;const yt=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(yt.clippingPlanes=Ct.uniform),Ve(C,nt),rt.needsLights=Qe(C),rt.lightsStateVersion=q,rt.needsLights&&(yt.ambientLightColor.value=j.state.ambient,yt.lightProbe.value=j.state.probe,yt.directionalLights.value=j.state.directional,yt.directionalLightShadows.value=j.state.directionalShadow,yt.spotLights.value=j.state.spot,yt.spotLightShadows.value=j.state.spotShadow,yt.rectAreaLights.value=j.state.rectArea,yt.ltc_1.value=j.state.rectAreaLTC1,yt.ltc_2.value=j.state.rectAreaLTC2,yt.pointLights.value=j.state.point,yt.pointLightShadows.value=j.state.pointShadow,yt.hemisphereLights.value=j.state.hemi,yt.directionalShadowMap.value=j.state.directionalShadowMap,yt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,yt.spotShadowMap.value=j.state.spotShadowMap,yt.spotLightMatrix.value=j.state.spotLightMatrix,yt.spotLightMap.value=j.state.spotLightMap,yt.pointShadowMap.value=j.state.pointShadowMap,yt.pointShadowMatrix.value=j.state.pointShadowMatrix),rt.currentProgram=St,rt.uniformsList=null,St}function Be(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Io.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ve(C,Y){const it=J.get(C);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function Ze(C,Y,it,rt,j){Y.isScene!==!0&&(Y=Ot),Q.resetTextureUnits();const Tt=Y.fog,q=rt.isMeshStandardMaterial?Y.environment:null,nt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wn,xt=(rt.isMeshStandardMaterial?It:_t).get(rt.envMap||q),Ht=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,St=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),yt=!!it.morphAttributes.position,vt=!!it.morphAttributes.normal,ie=!!it.morphAttributes.color;let fe=Di;rt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(fe=_.toneMapping);const xe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ae=xe!==void 0?xe.length:0,Xt=J.get(rt),Me=m.state.lights;if(Gt===!0&&(st===!0||C!==b)){const xn=C===b&&rt.id===T;Ct.setState(rt,C,xn)}let de=!1;rt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Me.state.version||Xt.outputColorSpace!==nt||j.isBatchedMesh&&Xt.batching===!1||!j.isBatchedMesh&&Xt.batching===!0||j.isBatchedMesh&&Xt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xt.instancing===!1||!j.isInstancedMesh&&Xt.instancing===!0||j.isSkinnedMesh&&Xt.skinning===!1||!j.isSkinnedMesh&&Xt.skinning===!0||j.isInstancedMesh&&Xt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xt.instancingMorph===!1&&j.morphTexture!==null||Xt.envMap!==xt||rt.fog===!0&&Xt.fog!==Tt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Ct.numPlanes||Xt.numIntersection!==Ct.numIntersection)||Xt.vertexAlphas!==Ht||Xt.vertexTangents!==St||Xt.morphTargets!==yt||Xt.morphNormals!==vt||Xt.morphColors!==ie||Xt.toneMapping!==fe||Xt.morphTargetsCount!==ae)&&(de=!0):(de=!0,Xt.__version=rt.version);let un=Xt.currentProgram;de===!0&&(un=Se(rt,Y,j));let Ji=!1,Rn=!1,Xs=!1;const ke=un.getUniforms(),On=Xt.uniforms;if(z.useProgram(un.program)&&(Ji=!0,Rn=!0,Xs=!0),rt.id!==T&&(T=rt.id,Rn=!0),Ji||b!==C){z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ke.setValue(F,"projectionMatrix",C.projectionMatrix),ke.setValue(F,"viewMatrix",C.matrixWorldInverse);const Tn=ke.map.cameraPosition;Tn!==void 0&&Tn.setValue(F,At.setFromMatrixPosition(C.matrixWorld)),O.logarithmicDepthBuffer&&ke.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ke.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Rn=!0,Xs=!0)}if(j.isSkinnedMesh){ke.setOptional(F,j,"bindMatrix"),ke.setOptional(F,j,"bindMatrixInverse");const xn=j.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ke.setValue(F,"boneTexture",xn.boneTexture,Q))}j.isBatchedMesh&&(ke.setOptional(F,j,"batchingTexture"),ke.setValue(F,"batchingTexture",j._matricesTexture,Q),ke.setOptional(F,j,"batchingIdTexture"),ke.setValue(F,"batchingIdTexture",j._indirectTexture,Q),ke.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&ke.setValue(F,"batchingColorTexture",j._colorsTexture,Q));const zn=it.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&bt.update(j,it,un),(Rn||Xt.receiveShadow!==j.receiveShadow)&&(Xt.receiveShadow=j.receiveShadow,ke.setValue(F,"receiveShadow",j.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(On.envMap.value=xt,On.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Y.environment!==null&&(On.envMapIntensity.value=Y.environmentIntensity),Rn&&(ke.setValue(F,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&Je(On,Xs),Tt&&rt.fog===!0&&ut.refreshFogUniforms(On,Tt),ut.refreshMaterialUniforms(On,rt,D,k,m.state.transmissionRenderTarget[C.id]),Io.upload(F,Be(Xt),On,Q)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Io.upload(F,Be(Xt),On,Q),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ke.setValue(F,"center",j.center),ke.setValue(F,"modelViewMatrix",j.modelViewMatrix),ke.setValue(F,"normalMatrix",j.normalMatrix),ke.setValue(F,"modelMatrix",j.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const xn=rt.uniformsGroups;for(let Tn=0,ia=xn.length;Tn<ia;Tn++){const Ui=xn[Tn];Zt.update(Ui,un),Zt.bind(Ui,un)}}return un}function Je(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Qe(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Y,it){const rt=J.get(C);rt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),J.get(C.texture).__webglTexture=Y,J.get(C.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:it,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const it=J.get(C);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0};const an=F.createFramebuffer();this.setRenderTarget=function(C,Y=0,it=0){R=C,S=Y,w=it;let rt=!0,j=null,Tt=!1,q=!1;if(C){const xt=J.get(C);if(xt.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(xt.__webglFramebuffer===void 0)Q.setupRenderTarget(C);else if(xt.__hasExternalTextures)Q.rebindTextures(C,J.get(C.texture).__webglTexture,J.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const yt=C.depthTexture;if(xt.__boundDepthTexture!==yt){if(yt!==null&&J.has(yt)&&(C.width!==yt.image.width||C.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(C)}}const Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(q=!0);const St=J.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(St[Y])?j=St[Y][it]:j=St[Y],Tt=!0):C.samples>0&&Q.useMultisampledRTT(C)===!1?j=J.get(C).__webglMultisampledFramebuffer:Array.isArray(St)?j=St[it]:j=St,L.copy(C.viewport),A.copy(C.scissor),U=C.scissorTest}else L.copy(ot).multiplyScalar(D).floor(),A.copy(ct).multiplyScalar(D).floor(),U=mt;if(it!==0&&(j=an),z.bindFramebuffer(F.FRAMEBUFFER,j)&&rt&&z.drawBuffers(C,j),z.viewport(L),z.scissor(A),z.setScissorTest(U),Tt){const xt=J.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xt.__webglTexture,it)}else if(q){const xt=Y;for(let Ht=0;Ht<C.textures.length;Ht++){const St=J.get(C.textures[Ht]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ht,St.__webglTexture,it,xt)}}else if(C!==null&&it!==0){const xt=J.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,it)}T=-1},this.readRenderTargetPixels=function(C,Y,it,rt,j,Tt,q,nt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&q!==void 0&&(xt=xt[q]),xt){z.bindFramebuffer(F.FRAMEBUFFER,xt);try{const Ht=C.textures[nt],St=Ht.format,yt=Ht.type;if(!O.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-rt&&it>=0&&it<=C.height-j&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+nt),F.readPixels(Y,it,rt,j,$t.convert(St),$t.convert(yt),Tt))}finally{const Ht=R!==null?J.get(R).__webglFramebuffer:null;z.bindFramebuffer(F.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,Y,it,rt,j,Tt,q,nt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&q!==void 0&&(xt=xt[q]),xt)if(Y>=0&&Y<=C.width-rt&&it>=0&&it<=C.height-j){z.bindFramebuffer(F.FRAMEBUFFER,xt);const Ht=C.textures[nt],St=Ht.format,yt=Ht.type;if(!O.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+nt),F.readPixels(Y,it,rt,j,$t.convert(St),$t.convert(yt),0);const ie=R!==null?J.get(R).__webglFramebuffer:null;z.bindFramebuffer(F.FRAMEBUFFER,ie);const fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Hd(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.deleteBuffer(vt),F.deleteSync(fe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,it=0){const rt=Math.pow(2,-it),j=Math.floor(C.image.width*rt),Tt=Math.floor(C.image.height*rt),q=Y!==null?Y.x:0,nt=Y!==null?Y.y:0;Q.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,q,nt,j,Tt),z.unbindTexture()};const tn=F.createFramebuffer(),Yn=F.createFramebuffer();this.copyTextureToTexture=function(C,Y,it=null,rt=null,j=0,Tt=null){Tt===null&&(j!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=j,j=0):Tt=0);let q,nt,xt,Ht,St,yt,vt,ie,fe;const xe=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(it!==null)q=it.max.x-it.min.x,nt=it.max.y-it.min.y,xt=it.isBox3?it.max.z-it.min.z:1,Ht=it.min.x,St=it.min.y,yt=it.isBox3?it.min.z:0;else{const zn=Math.pow(2,-j);q=Math.floor(xe.width*zn),nt=Math.floor(xe.height*zn),C.isDataArrayTexture?xt=xe.depth:C.isData3DTexture?xt=Math.floor(xe.depth*zn):xt=1,Ht=0,St=0,yt=0}rt!==null?(vt=rt.x,ie=rt.y,fe=rt.z):(vt=0,ie=0,fe=0);const ae=$t.convert(Y.format),Xt=$t.convert(Y.type);let Me;Y.isData3DTexture?(Q.setTexture3D(Y,0),Me=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Q.setTexture2DArray(Y,0),Me=F.TEXTURE_2D_ARRAY):(Q.setTexture2D(Y,0),Me=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);const de=F.getParameter(F.UNPACK_ROW_LENGTH),un=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ji=F.getParameter(F.UNPACK_SKIP_PIXELS),Rn=F.getParameter(F.UNPACK_SKIP_ROWS),Xs=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),F.pixelStorei(F.UNPACK_SKIP_ROWS,St),F.pixelStorei(F.UNPACK_SKIP_IMAGES,yt);const ke=C.isDataArrayTexture||C.isData3DTexture,On=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const zn=J.get(C),xn=J.get(Y),Tn=J.get(zn.__renderTarget),ia=J.get(xn.__renderTarget);z.bindFramebuffer(F.READ_FRAMEBUFFER,Tn.__webglFramebuffer),z.bindFramebuffer(F.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let Ui=0;Ui<xt;Ui++)ke&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(C).__webglTexture,j,yt+Ui),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(Y).__webglTexture,Tt,fe+Ui)),F.blitFramebuffer(Ht,St,q,nt,vt,ie,q,nt,F.DEPTH_BUFFER_BIT,F.NEAREST);z.bindFramebuffer(F.READ_FRAMEBUFFER,null),z.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||J.has(C)){const zn=J.get(C),xn=J.get(Y);z.bindFramebuffer(F.READ_FRAMEBUFFER,tn),z.bindFramebuffer(F.DRAW_FRAMEBUFFER,Yn);for(let Tn=0;Tn<xt;Tn++)ke?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zn.__webglTexture,j,yt+Tn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zn.__webglTexture,j),On?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xn.__webglTexture,Tt,fe+Tn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xn.__webglTexture,Tt),j!==0?F.blitFramebuffer(Ht,St,q,nt,vt,ie,q,nt,F.COLOR_BUFFER_BIT,F.NEAREST):On?F.copyTexSubImage3D(Me,Tt,vt,ie,fe+Tn,Ht,St,q,nt):F.copyTexSubImage2D(Me,Tt,vt,ie,Ht,St,q,nt);z.bindFramebuffer(F.READ_FRAMEBUFFER,null),z.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else On?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Me,Tt,vt,ie,fe,q,nt,xt,ae,Xt,xe.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,Tt,vt,ie,fe,q,nt,xt,ae,xe.data):F.texSubImage3D(Me,Tt,vt,ie,fe,q,nt,xt,ae,Xt,xe):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,vt,ie,q,nt,ae,Xt,xe.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,vt,ie,xe.width,xe.height,ae,xe.data):F.texSubImage2D(F.TEXTURE_2D,Tt,vt,ie,q,nt,ae,Xt,xe);F.pixelStorei(F.UNPACK_ROW_LENGTH,de),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,un),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ji),F.pixelStorei(F.UNPACK_SKIP_ROWS,Rn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Xs),Tt===0&&Y.generateMipmaps&&F.generateMipmap(Me),z.unbindTexture()},this.initRenderTarget=function(C){J.get(C).__webglFramebuffer===void 0&&Q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Q.setTextureCube(C,0):C.isData3DTexture?Q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Q.setTexture2DArray(C,0):Q.setTexture2D(C,0),z.unbindTexture()},this.resetState=function(){S=0,w=0,R=null,z.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}const bf=s=>(Object.values(s).forEach(t=>t&&typeof t=="object"&&bf(t)),Object.freeze(s)),Le=bf({unit:1,child:{factor:.85,heightWithHat:1.124,modelScale:1.1475,radius:.16},cabin:{width:3.02*1.2,depth:3.12*1.2,height:2.09*1.2,exteriorScale:1.15*1.2},bed:{length:1.95,width:1,mattressTop:.45},lounger:{length:1.62,width:.62,height:.86},bench:{width:1.3,height:.66,depth:.29},desk:{height:.56,width:1,depth:.5},chair:{seat:.3,width:.38,depth:.26,back:.62},step:.154,railing:.95,sea:0});function Qh(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ue;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const p=tu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function tu(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ie(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function eu(s,t){if(t===dd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===kc||t===Hu){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===kc)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class g_ extends Gs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new M_(e)}),this.register(function(e){return new S_(e)}),this.register(function(e){return new L_(e)}),this.register(function(e){return new I_(e)}),this.register(function(e){return new D_(e)}),this.register(function(e){return new w_(e)}),this.register(function(e){return new T_(e)}),this.register(function(e){return new E_(e)}),this.register(function(e){return new A_(e)}),this.register(function(e){return new y_(e)}),this.register(function(e){return new R_(e)}),this.register(function(e){return new b_(e)}),this.register(function(e){return new P_(e)}),this.register(function(e){return new C_(e)}),this.register(function(e){return new v_(e)}),this.register(function(e){return new N_(e)}),this.register(function(e){return new U_(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=xr.extractUrlBase(t);o=xr.resolveURL(c,this.path)}else o=xr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new gf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===wf){try{o[ye.KHR_BINARY_GLTF]=new F_(t)}catch(u){i&&i(u);return}r=JSON.parse(o[ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new K_(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ye.KHR_MATERIALS_UNLIT:o[u]=new __;break;case ye.KHR_DRACO_MESH_COMPRESSION:o[u]=new O_(r,this.dracoLoader);break;case ye.KHR_TEXTURE_TRANSFORM:o[u]=new z_;break;case ye.KHR_MESH_QUANTIZATION:o[u]=new B_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function x_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class v_{constructor(t){this.parser=t,this.name=ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new Ut(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Es(h),c.distance=u;break;case"spot":c=new _0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ei(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class __{constructor(){this.name=ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Nn}extendParams(t,e,n){const i=[];t.color=new Ut(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],wn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Fe))}return Promise.all(i)}}class y_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class M_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Et(a,a)}return Promise.all(r)}}class S_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class b_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class w_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Ut(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],wn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Fe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class T_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class E_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ut().setRGB(a[0],a[1],a[2],wn),Promise.all(r)}}class A_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class R_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ut().setRGB(a[0],a[1],a[2],wn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Fe)),Promise.all(r)}}class C_{constructor(t){this.parser=t,this.name=ye.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class P_{constructor(t){this.parser=t,this.name=ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class L_{constructor(t){this.parser=t,this.name=ye.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class I_{constructor(t){this.parser=t,this.name=ye.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class D_{constructor(t){this.parser=t,this.name=ye.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class N_{constructor(t){this.name=ye.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class U_{constructor(t){this.name=ye.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const x=new ne,g=new P,m=new Ce,v=new P(1,1,1),M=new Dn(p.geometry,p.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(g,m,v));for(const _ in l)if(_==="_COLOR_0"){const y=l[_];M.instanceColor=new Bo(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);Oe.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const wf="glTF",ir=12,nu={JSON:1313821514,BIN:5130562};class F_{constructor(t){this.name=ye.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,ir),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==wf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ir,r=new DataView(t,ir);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===nu.JSON){const c=new Uint8Array(t,ir+o,a);this.content=n.decode(c)}else if(l===nu.BIN){const c=ir+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class O_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ye.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=jc[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=jc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=As[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,wn,d)})})}}class z_{constructor(){this.name=ye.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class B_{constructor(){this.name=ye.KHR_MESH_QUANTIZATION}}class Tf extends Or{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,x=p-c,g=-2*f+3*d,m=f-d,v=1-g,M=m-d+u;for(let _=0;_!==a;_++){const y=o[x+_+a],S=o[x+_+l]*h,w=o[p+_+a],R=o[p+_]*h;r[_]=v*y+M*S+g*w+m*R}return r}}const k_=new Ce;class H_ extends Tf{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return k_.fromArray(r).normalize().toArray(r),r}}const Hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},As={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},iu={9728:gn,9729:Sn,9984:Du,9985:Ao,9986:cr,9987:xi},su={33071:gi,33648:Fo,10497:bi},Ga={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},V_={CUBICSPLINE:void 0,LINEAR:br,STEP:Sr},Wa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function G_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),s.DefaultMaterial}function Vi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ei(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function W_(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function X_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function q_(s){let t;const e=s.extensions&&s.extensions[ye.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xa(e.attributes):t=s.indices+":"+Xa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Xa(s.targets[n]);return t}function Xa(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Kc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Y_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const j_=new ne;class K_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new x_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new xf(this.options.manager):this.textureLoader=new S0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Vi(r,a,i),ei(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ye.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(xr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ga[i.type],a=As[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ie(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Ga[i.type],c=As[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let x,g;if(f&&f!==u){const m=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=e.cache.get(v);M||(x=new c(a,m*f,i.count*f/h),M=new Qu(x,f/h),e.cache.add(v,M)),g=new Er(M,l,d%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),g=new Ie(x,l,p);if(i.sparse!==void 0){const m=Ga.SCALAR,v=As[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,y=new v(o[1],M,i.sparse.count*m),S=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new Ie(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,R=y.length;w<R;w++){const T=y[w];if(g.setX(T,S[w*l]),l>=2&&g.setY(T,S[w*l+1]),l>=3&&g.setZ(T,S[w*l+2]),l>=4&&g.setW(T,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=iu[d.magFilter]||Sn,h.minFilter=iu[d.minFilter]||xi,h.wrapS=su[d.wrapS]||bi,h.wrapT=su[d.wrapT]||bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==Sn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;e.isImageBitmapLoader===!0&&(p=function(x){const g=new je(x);g.needsUpdate=!0,d(g)}),e.load(xr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ei(u,o),u.userData.mimeType=o.mimeType||Y_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ye.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ye.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Zo,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new nf,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Xe}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ye.KHR_MATERIALS_UNLIT]){const u=i[ye.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Ut(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],wn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Fe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ne);const h=r.alphaMode||Wa.OPAQUE;if(h===Wa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wa.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Et(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nn){const u=r.emissiveFactor;a.emissive=new Ut().setRGB(u[0],u[1],u[2],wn)}return r.emissiveTexture!==void 0&&o!==Nn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Fe)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),ei(u,r),e.associations.set(u,{materials:t}),r.extensions&&Vi(i,u,r),u})}createUniqueName(t){const e=Ae.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return ru(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=q_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ye.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ru(new Ue,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?G_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const x=h[f],g=o[f];let m;const v=c[f];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new pp(x,v):new se(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Hn.TRIANGLE_STRIP?m.geometry=eu(m.geometry,Hu):g.mode===Hn.TRIANGLE_FAN&&(m.geometry=eu(m.geometry,kc));else if(g.mode===Hn.LINES)m=new yp(x,v);else if(g.mode===Hn.LINE_STRIP)m=new ul(x,v);else if(g.mode===Hn.LINE_LOOP)m=new Mp(x,v);else if(g.mode===Hn.POINTS)m=new Ar(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&X_(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),ei(m,r),g.extensions&&Vi(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Vi(i,u[0],r),u[0];const d=new me;r.extensions&&Vi(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new yn(ce.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new vl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ei(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new ne;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ll(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let M=0,_=d.length;M<_;M++){const y=d[M],S=f[M],w=p[M],R=x[M],T=g[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,S,w,R,T);if(b)for(let L=0;L<b.length;L++)m.push(b[L])}const v=new h0(r,void 0,m);return ei(v,i),v})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,j_)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ef:c.length>1?h=new me:c.length===1?h=c[0]:h=new Oe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ei(h,r),r.extensions&&Vi(n,h,r),r.matrix!==void 0){const u=new ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new me;n.name&&(r.name=i.createUniqueName(n.name)),ei(r,n),n.extensions&&Vi(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Qn||d instanceof je)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];Pi[r.path]===Pi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Pi[r.path]){case Pi.weights:c=Ns;break;case Pi.rotation:c=Us;break;case Pi.translation:case Pi.scale:c=Fs;break;default:n.itemSize===1?c=Ns:c=Fs;break}const h=i.interpolation!==void 0?V_[i.interpolation]:br,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+Pi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Kc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Us?H_:Tf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $_(s,t,e){const n=t.attributes,i=new qn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=Kc(As[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const x=Kc(As[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new oi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ru(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=jc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return be.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${be.workingColorSpace}" not supported.`),ei(s,t),$_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?W_(s,t.targets,e):s})}const Z_=new g_,qa=new Map;function Do(s){return qa.has(s)||qa.set(s,Z_.loadAsync(`./models/${s}.glb`)),qa.get(s)}function Ya(s,t=!0){return new xf().loadAsync(`./models/${s}`).then(e=>(e.flipY=!1,e.colorSpace=t?Fe:mi,e.anisotropy=4,e.needsUpdate=!0,e))}function _o(s,{cast:t=!0,receive:e=!0}={}){return s.traverse(n=>{if(!n.isMesh)return;n.castShadow=t,n.receiveShadow=e;const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i)r.metalness=0,r.metalnessMap=null,r.roughness=.92,r.normalScale&&r.normalScale.set(.45,.45),r.map&&(r.map.anisotropy=4)}),s}class No{constructor(t,{cell:e=.1,floor:n=-2,matrix:i=null,maxY:r=1/0,normals:o=!1}={}){this.maxY=r,t.updateMatrixWorld(!0);const a=[],l=new qn,c=new P;t.traverse(h=>{if(!h.isMesh)return;const u=i?new ne().multiplyMatrices(i,h.matrixWorld):h.matrixWorld,d=h.geometry.attributes.position,f=h.geometry.index,p=new Float32Array(d.count*3);for(let m=0;m<d.count;m++)c.fromBufferAttribute(d,m).applyMatrix4(u),p[m*3]=c.x,p[m*3+1]=c.y,p[m*3+2]=c.z,l.expandByPoint(c);const x=f?f.count:d.count,g=new Float32Array(x*3);for(let m=0;m<x;m++){const v=f?f.getX(m):m;g[m*3]=p[v*3],g[m*3+1]=p[v*3+1],g[m*3+2]=p[v*3+2]}a.push(g)}),this.cell=e,this.floor=n,this.x0=l.min.x-e,this.z0=l.min.z-e,this.nx=Math.ceil((l.max.x-this.x0)/e)+2,this.nz=Math.ceil((l.max.z-this.z0)/e)+2,this.data=new Float32Array(this.nx*this.nz).fill(n),this.ny=o?new Float32Array(this.nx*this.nz):null;for(const h of a)for(let u=0;u<h.length;u+=9)this.raster(h,u)}raster(t,e){const n=this.cell,i=(t[e]-this.x0)/n,r=(t[e+2]-this.z0)/n,o=(t[e+3]-this.x0)/n,a=(t[e+5]-this.z0)/n,l=(t[e+6]-this.x0)/n,c=(t[e+8]-this.z0)/n,h=(a-c)*(i-l)+(l-o)*(r-c);if(Math.abs(h)<1e-9)return;let u=1;if(this.ny){const g=t[e+3]-t[e],m=t[e+4]-t[e+1],v=t[e+5]-t[e+2],M=t[e+6]-t[e],_=t[e+7]-t[e+1],y=t[e+8]-t[e+2],S=m*y-v*_,w=v*M-g*y,R=g*_-m*M;u=Math.abs(w)/(Math.hypot(S,w,R)||1)}const d=Math.max(0,Math.ceil(Math.min(i,o,l))),f=Math.min(this.nx-1,Math.floor(Math.max(i,o,l))),p=Math.max(0,Math.ceil(Math.min(r,a,c))),x=Math.min(this.nz-1,Math.floor(Math.max(r,a,c)));for(let g=p;g<=x;g++)for(let m=d;m<=f;m++){const v=((a-c)*(m-l)+(l-o)*(g-c))/h,M=((c-r)*(m-l)+(i-l)*(g-c))/h,_=1-v-M;if(v<-1e-4||M<-1e-4||_<-1e-4)continue;const y=v*t[e+1]+M*t[e+4]+_*t[e+7],S=g*this.nx+m;y>this.data[S]&&y<=this.maxY&&(this.data[S]=y,this.ny&&(this.ny[S]=u))}}at(t,e){const n=(t-this.x0)/this.cell,i=(e-this.z0)/this.cell,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.floor;const a=o*this.nx+r,l=this.data,c=n-r,h=i-o,u=l[a],d=l[a+1],f=l[a+this.nx],p=l[a+this.nx+1];return Math.max(u,d,f,p)-Math.min(u,d,f,p)>.25?c<.5?h<.5?u:f:h<.5?d:p:(u*(1-c)+d*c)*(1-h)+(f*(1-c)+p*c)*h}normalY(t,e,n=.12){const i=(this.at(t+n,e)-this.at(t-n,e))/(2*n),r=(this.at(t,e+n)-this.at(t,e-n))/(2*n);return 1/Math.sqrt(1+i*i+r*r)}toTexture(){const t=new Ur(this.data,this.nx,this.nz,Ko,Wn);return t.magFilter=t.minFilter=gn,t.needsUpdate=!0,t}}class J_{constructor(t){this.ground=t,this.layers=[]}addBox({x:t,z:e,yaw:n=0,x0:i,x1:r,z0:o,z1:a,y:l,walk:c=!1,tag:h="prop"}){const u=Math.cos(n),d=Math.sin(n),f=(i+r)/2,p=(o+a)/2,x={tag:h,walk:c,y:l,cx:t+f*u+p*d,cz:e-f*d+p*u,r:Math.hypot(r-i,a-o)/2,at(g,m){const v=g-t,M=m-e,_=v*u-M*d,y=v*d+M*u;return _>=i&&_<=r&&y>=o&&y<=a?l:-1/0}};return this.layers.push(x),x}addField(t,{tag:e="prop",walk:n=!1,accept:i=()=>!0,cap:r=1/0}={}){const o=t.nx*t.cell,a=t.nz*t.cell,l={tag:e,walk:n,field:t,cx:t.x0+o/2,cz:t.z0+a/2,r:Math.hypot(o,a)/2,at(c,h){const u=t.at(c,h);return u<=t.floor||!i(c,h,u)?-1/0:Math.min(u,r)}};return this.layers.push(l),l}sample(t,e,n=1/0,i={}){let r=this.ground(t,e),o=null;for(const a of this.layers){if(Math.abs(t-a.cx)>a.r||Math.abs(e-a.cz)>a.r)continue;const l=a.at(t,e);l>r&&l<=n&&(r=l,o=a)}return i.y=r,i.layer=o,i}top(t,e){return this.sample(t,e).y}}const oe=Le.cabin.exteriorScale/1.15,Vt=s=>s*oe,Ln={x:Vt(-.04),y:Vt(.66),z:Vt(-.64)},Q_=Vt(4.22)-Ln.y,yo=.008,ty={front:{wall:"front",a0:.466,a1:.91,y0:1.504,y1:1.984,d:.982},door:{wall:"front",a0:-.68,a1:-.356,y0:1.582,y1:1.924,d:.998},attic:{wall:"front",a0:-.284,a1:.146,y0:3.268,y1:3.638,d:1.043},left:{wall:"left",a0:-.906,a1:-.25,y0:1.472,y1:2.07,d:-1.593},right:{wall:"right",a0:-.902,a1:-.246,y0:1.468,y1:2.058,d:1.515}},ey=Object.fromEntries(Object.entries(ty).map(([s,t])=>{const e=Vt(t.a0-yo),n=Vt(t.a1+yo),i=Vt(t.y0-yo),r=Vt(t.y1+yo),o=Vt(t.d),a=t.wall!=="front",l=a?o:(e+n)/2,c=a?(e+n)/2:o,h=(i+r)/2;return[s,{name:s,wall:t.wall,w:n-e,h:r-i,x:l,y:h,z:c,ix:l-Ln.x,iy:h-Ln.y,iz:c-Ln.z}]})),Ef=Vt(-.495),sr={x0:Vt(-.815),x1:Vt(-.175),y0:Vt(.72),y1:Vt(2.17),z:Vt(1.03)},Mo={deck:{x0:Vt(-1.55),x1:Vt(1.22),z0:Vt(1.1),z1:Vt(2.12),y:Vt(.66)},steps:[{x0:Vt(-.26),x1:Vt(.58),z0:Vt(2.08),z1:Vt(2.3),y:Vt(.495)},{x0:Vt(-.26),x1:Vt(.58),z0:Vt(2.3),z1:Vt(2.48),y:Vt(.33)},{x0:Vt(-.26),x1:Vt(.58),z0:Vt(2.48),z1:Vt(2.68),y:Vt(.165)}],walls:[[Vt(-1.86),Vt(1.8),Vt(-2.46),Vt(1.14)],[Vt(-1.42),Vt(-1.26),Vt(1.1),Vt(2.12)],[Vt(.98),Vt(1.16),Vt(1.1),Vt(2.02)],[Vt(-1.56),Vt(-.38),Vt(2),Vt(2.16)],[Vt(.74),Vt(1.22),Vt(1.86),Vt(2.04)],[Vt(-1.38),Vt(-1.23),Vt(1.9),Vt(2.04)],[Vt(.97),Vt(1.2),Vt(1.87),Vt(2.03)],[Vt(-.4),Vt(-.27),Vt(2.14),Vt(2.7)],[Vt(.59),Vt(.73),Vt(2.1),Vt(2.7)]]};function ny(s,t,e,n){const i=s.holder.position,r=5.8,o=.74,a=1.62;s.inner.traverse(k=>{if(!k.isMesh||!k.geometry.index)return;const D=k.geometry.attributes.position,X=k.geometry.index.array,tt=[];for(let ot=0;ot<X.length;ot+=3){let ct=0,mt=0,Pt=0;for(let Gt=0;Gt<3;Gt++)ct+=D.getX(X[ot+Gt]),mt+=D.getY(X[ot+Gt]),Pt+=D.getZ(X[ot+Gt]);ct/=3,mt/=3,Pt/=3,!(mt>5.8&&mt<6.36&&Math.hypot(ct,Pt)>.78)&&tt.push(X[ot],X[ot+1],X[ot+2])}k.geometry.setIndex(tt)});const l=new me;l.name="lighthouseGallery",l.position.set(i.x,i.y+r,i.z);const c=s.yaw+Math.atan2(.7,.72);l.rotation.y=c,t.add(l);const h=document.createElement("canvas");h.width=h.height=256;const u=h.getContext("2d");for(let k=0;k<8;k++){const D=.85+k*37%10/40;u.fillStyle=`rgb(${150*D},${104*D},${66*D})`,u.fillRect(0,k*32,256,32),u.fillStyle="rgba(50,28,12,.6)",u.fillRect(0,k*32,256,2);for(let X=0;X<12;X++)u.fillStyle="rgba(60,30,10,.12)",u.fillRect(Math.random()*256,k*32+Math.random()*30,60,1.5)}const d=new ks(h);d.colorSpace=Fe,d.wrapS=d.wrapT=bi,d.repeat.set(3,3);const f=new Xe({map:d,roughness:.9}),p=new Xe({color:5914154,roughness:.85}),x=new Xe({color:12168858,roughness:1}),g=new Xe({color:11028538,roughness:.8}),m=(k,D,X=0,tt=0,ot=0,ct=l)=>{const mt=new se(k,D);return mt.position.set(X,tt,ot),mt.castShadow=mt.receiveShadow=!0,ct.add(mt),mt},v=new Fr;v.absarc(0,0,a+.06,0,Math.PI*2);const M=new Go;M.absarc(0,0,.6,0,Math.PI*2,!0),v.holes.push(M);const _=new Jo(v,{depth:.1,bevelEnabled:!1,curveSegments:48});_.rotateX(Math.PI/2),m(_,f);const y=new rn(a+.02,1.05,.32,48,1,!0);m(y,x,0,-.26,0).material.side=Ne,m(new gr(a+.06,.05,8,64).rotateX(Math.PI/2),x,0,-.05,0);for(let k=0;k<12;k++){const D=k/12*Math.PI*2,X=m(new Un(.1,.1,.85),p,Math.sin(D)*1.3,-.32,Math.cos(D)*1.3);X.rotation.order="YXZ",X.rotation.y=D,X.rotation.x=-.55}const S=.55;m(new gr(a,.04,8,72).rotateX(Math.PI/2),p,0,S,0),m(new gr(a,.022,6,72).rotateX(Math.PI/2),p,0,.16,0);const w=36,R=new Dn(new rn(.018,.018,S,6),p,w),T=new ne;for(let k=0;k<w;k++){const D=k/w*Math.PI*2;T.makeTranslation(Math.sin(D)*a,S/2,Math.cos(D)*a),R.setMatrixAt(k,T)}R.castShadow=!0,l.add(R);for(let k=0;k<12;k++){const D=k/12*Math.PI*2;m(new rn(.04,.045,S+.06,8),p,Math.sin(D)*a,(S+.06)/2,Math.cos(D)*a),m(new An(.055,10,8),g,Math.sin(D)*a,S+.08,Math.cos(D)*a)}const b=new me;b.position.set(0,0,.7),l.add(b),m(new Un(.5,.95,.06),p,0,.475,0,b),m(new Un(.4,.86,.04),g,0,.45,.03,b),m(new An(.03,8,6),new Xe({color:14200928,roughness:.4}),.13,.45,.07,b),l.updateMatrixWorld(!0);const L=i.y+r,A=new P(Math.sin(c),0,Math.cos(c)),U=(k,D=0)=>new P(i.x+Math.sin(c+D)*k,L,i.z+Math.cos(c+D)*k),V=o+Le.child.radius+.04,N=a-Le.child.radius-.06;let B=null;for(let k=1.9;k<4.2&&!B;k+=.1)for(const D of[0,.15,-.15,.3,-.3,.45,-.45,.6,-.6]){const X=i.x+Math.sin(c+D)*k,tt=i.z+Math.cos(c+D)*k;if(n(X,tt)){B=new P(X,e(X,tt),tt);break}}return B||(B=new P(.2,e(.2,-6.6),-6.6)),{group:l,y:L,doorYaw:c,dir:A,entry:B,at:U,top:U(1.3,.35),exit:U(1.05,0),getTerrainHeight:()=>L,canWalk(k,D,X,tt){const ot=Math.hypot(X-i.x,tt-i.z);return ot>=V&&ot<=N},occludes(k){const D=Math.hypot(k.x-i.x,k.z-i.z),X=k.y-L;return X>-.4&&X<2.5&&D<.95||X<.15&&D<a+.2}}}function Zn(s,t){if(t>5.4||t<-7.2)return!1;if(t<-6)return s>-.8&&s<1.2;const e=t>3.6?-.45:-.4,n=t>3.8?.5:t>-.8?.7:.48;return Math.abs(s-e)<n}function iy(s,t,e,{cell:n=.1,R:i=13,zMax:r=17,free:o=()=>!1,stairs:a=()=>!1,surface:l=null,solid:c=t,reach:h=.85,dry:u=(d,f,p)=>p>=.03}={}){const d=-i,f=-i,p=Math.round(2*i/n),x=Math.round((r-f)/n),g=new Float32Array(p*x);for(let A=0;A<x;A++)for(let U=0;U<p;U++)g[A*p+U]=s(d+U*n,f+A*n);const m=new Uint8Array(p*x),v=3;for(let A=v;A<x-v;A++)for(let U=v;U<p-v;U++){const V=A*p+U,N=g[V],B=d+U*n,k=f+A*n;if(!u(B,k,N)||t(B,k))continue;if(Zn(B,k)||a(B,k)){m[V]=2;continue}if(o(B,k)){m[V]=1;continue}const D=(g[V+v]-g[V-v])/(2*v*n),X=(g[V+v*p]-g[V-v*p])/(2*v*n),tt=Math.hypot(D,X);let ot=0;for(const ct of[1,-1,p,-p,2,-2,2*p,-2*p])ot=Math.max(ot,Math.abs(g[V+ct]-N));tt<.62&&ot<.2&&(m[V]=1)}const M=new Uint8Array(p*x),y=((A,U)=>Math.round((U-f)/n)*p+Math.round((A-d)/n))(e[0],e[1]),S=[y];for(M[y]=1;S.length;){const A=S.pop();for(const U of[1,-1,p,-p]){const V=A+U;if(M[V]||!m[V])continue;const N=m[V]===2||m[A]===2?.55:.2;Math.abs(g[V]-g[A])>N||(M[V]=1,S.push(V))}}const w=new Uint8Array(p*x),R=new Float32Array(p*x),T=new Uint8Array(p*x);for(let A=2;A<x-2;A++)for(let U=2;U<p-2;U++){const V=A*p+U,N=d+U*n,B=f+A*n;R[V]=l?l(N,B):g[V]}for(let A=3;A<x-3;A++)for(let U=3;U<p-3;U++){const V=A*p+U,N=R[V],B=d+U*n,k=f+A*n;if(!u(B,k,N)||c(B,k))continue;const D=Math.min(Math.abs(R[V+1]-N),Math.abs(R[V-1]-N))/n,X=Math.min(Math.abs(R[V+p]-N),Math.abs(R[V-p]-N))/n;1/Math.sqrt(1+D*D+X*X)>.6&&(T[V]=1)}const b=[];for(let A=0;A<p*x;A++)M[A]&&(w[A]=1,b.push(A));const L=[];for(let A=-5;A<=5;A++)for(let U=-5;U<=5;U++){const V=Math.hypot(U,A);V>0&&V<=5.01&&(V<=1.5||U%2===0&&A%2===0||U===0||A===0)&&L.push([U,A,V])}for(;b.length;){const A=b.pop(),U=A%p,V=(A-U)/p;for(const[N,B,k]of L){const D=U+N,X=V+B;if(D<3||X<3||D>=p-3||X>=x-3)continue;const tt=X*p+D;if(w[tt]||!T[tt])continue;const ot=R[tt]-R[A];if(!(ot>h||ot<-1.2)){if(k>1.5){let ct=!1;for(let mt=1;mt<k;mt++){const Pt=Math.round(V+B*mt/k)*p+Math.round(U+N*mt/k);if(R[Pt]>Math.max(R[A],R[tt])+.1||c(d+Pt%p*n,f+Math.floor(Pt/p)*n)){ct=!0;break}}if(ct)continue}w[tt]=1,b.push(tt)}}}return{H:g,S:R,seen:M,ok:m,climb:w,nx:p,nz:x,x0:d,z0:f,cell:n,canStand(A,U){const V=Math.round((A-d)/n),N=Math.round((U-f)/n);return V<0||N<0||V>=p||N>=x?!1:w[N*p+V]===1},nearStand(A,U){const V=Math.round((A-d)/n),N=Math.round((U-f)/n);for(let B=-2;B<=2;B++)for(let k=-2;k<=2;k++){const D=V+k,X=N+B;if(D>=0&&X>=0&&D<p&&X<x&&w[X*p+D])return!0}return!1},at(A,U){const V=Math.round((A-d)/n),N=Math.round((U-f)/n);if(V<0||N<0||V>=p||N>=x)return 0;const B=N*p+V;return M[B]?m[B]:0}}}const Vn={uShoreT:{value:0},uShoreSun:{value:new P(-.6,.3,.7).normalize()},uShoreSunC:{value:new Ut(16767150)},uShoreSky:{value:new Ut(15260882)},uShoreDusk:{value:0},uShoreMap:{value:null},uShoreR:{value:28},uGroundAO:{value:null},uGroundR:{value:16}},$c=`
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
// 泡沫蕾丝
float lace(vec2 p, float t){
  vec2 q = p * 3.2 + vec2(sNoise(p * 1.3 + t * .2), sNoise(p * 1.3 - t * .2 + 4.)) * 1.4;
  float a = abs(sNoise(q + t * .15) - .5);
  float b = abs(sNoise(q * 2.3 - t * .2) - .5);
  float c = abs(sNoise(q * 4.1 + 7. - t * .1) - .5);
  return 1. - smoothstep(.0, .1, min(min(a, b * 1.2), c * 1.8));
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
`;function ou(s,t,e,n){const i=new Float32Array(t*t).fill(1e6);for(let r=0;r<t*t;r++)s[r]===n&&(i[r]=0);for(let r=0;r<2;r++){const o=r?-1:1;for(let a=0;a<t;a++)for(let l=0;l<t;l++){const c=r?t-1-l:l,h=r?t-1-a:a,u=h*t+c,d=(f,p,x)=>{f>=0&&p>=0&&f<t&&p<t&&(i[u]=Math.min(i[u],i[p*t+f]+x))};d(c-o,h,e),d(c,h-o,e),d(c-o,h-o,e*1.414),d(c+o,h-o,e*1.414)}}return i}function sy(s,t,e,n){let i=s;for(let r=0;r<n;r++){const o=new Float32Array(t*t),a=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=i[l*t+Math.min(t-1,Math.max(0,c+u))];o[l*t+c]=h/(2*e+1)}for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=o[Math.min(t-1,Math.max(0,l+u))*t+c];a[l*t+c]=h/(2*e+1)}i=a}return i}function Af(s){const e=Vn.uGroundR.value,n=2*e/512,i=new Float32Array(512*512),r=new Float32Array(512*512);for(const l of s){const c=Math.cos(l.yaw||0),h=Math.sin(l.yaw||0),u=l.hx,d=l.hz??l.hx,f=l.soft??.5,p=Math.hypot(u,d)+f*2.2,x=Math.max(0,Math.floor((l.x-p+e)/n)),g=Math.min(511,Math.ceil((l.x+p+e)/n)),m=Math.max(0,Math.floor((l.z-p+e)/n)),v=Math.min(511,Math.ceil((l.z+p+e)/n));for(let M=m;M<=v;M++)for(let _=x;_<=g;_++){const y=-e+(_+.5)*n-l.x,S=-e+(M+.5)*n-l.z,w=Math.abs(y*c-S*h),R=Math.abs(y*h+S*c),T=l.round?(Math.hypot(w/u,R/d)-1)*Math.min(u,d):Math.hypot(Math.max(w-u,0),Math.max(R-d,0)),b=M*512+_,L=(1-ce.smoothstep(T,-.05,f))*(l.k??1);i[b]=Math.max(i[b],L),l.soil&&(r[b]=Math.max(r[b],(1-ce.smoothstep(T,0,f*2))*l.soil))}}const o=new Uint8Array(512*512*4);for(let l=0;l<512*512;l++)o[l*4]=i[l]*255,o[l*4+1]=r[l]*255,o[l*4+3]=255;const a=new Ur(o,512,512,En);a.magFilter=a.minFilter=Sn,a.needsUpdate=!0,Vn.uGroundAO.value=a}function ry(s){Vn.uGroundAO.value||Af([]);const t=512,e=Vn.uShoreR.value,n=2*e/t,i=new Uint8Array(t*t);for(let f=0;f<t;f++)for(let p=0;p<t;p++){const x=-e+(p+.5)*n,g=-e+(f+.5)*n;i[f*t+p]=s.at(x,g)>0?1:0}const r=ou(i,t,n,1),o=ou(i,t,n,0),a=new Float32Array(t*t);for(let f=0;f<t*t;f++)a[f]=i[f]?-o[f]:r[f];const l=sy(a,t,3,3),c=f=>f<=0?0:.02+3.9*(1-Math.exp(-f*.075)),h=new Uint8Array(t*t*4);for(let f=0;f<t*t;f++){const p=l[f];h[f*4]=ce.clamp(Math.round((p+6)/20*255),0,255),h[f*4+1]=Math.round(c(p)/4*255),h[f*4+3]=255}const u=new Ur(h,t,t,En);return u.magFilter=u.minFilter=Sn,u.wrapS=u.wrapT=gi,u.needsUpdate=!0,Vn.uShoreMap.value=u,{at:(f,p)=>{const x=ce.clamp(Math.floor((f+e)/n),0,t-1),g=ce.clamp(Math.floor((p+e)/n),0,t-1);return l[g*t+x]},depthOf:c}}const ea={uPaintFill:{value:new Ut(.05,.07,.09)},uPaintWarm:{value:new Ut(1,.95,.86)}},Rf=`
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
`,Sl=`
{
  float pl = dot(outgoingLight, vec3(.299, .587, .114));
  float al = max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
  float shade = 1. - smoothstep(.15, .9, pl / al);
  outgoingLight += diffuseColor.rgb * uPaintFill * (.35 + shade);
}
`,au={wood:{tint:12094050,tintK:.22,lift:.045,sat:1,blur:.7},drift:{tint:11832422,tintK:.25,lift:.04,sat:1,blur:.6},stone:{tint:13351066,tintK:.22,lift:.045,sat:1,blur:.6},palm:{tint:11901546,tintK:.1,lift:.035,sat:.95,blur:.5},chair:{tint:14731432,tintK:.14,lift:.04,sat:.9,blur:.5},soft:{tint:14205088,tintK:.15,lift:.05,sat:.95,blur:.8}};function Cf(s,t){const e=au[t]||au.soft;Object.assign(s.uniforms,ea,{uTint:{value:new Ut(e.tint)},uGrade:{value:new Te(e.tintK,e.lift,e.sat,e.blur)}}),s.vertexShader=`varying vec3 vPaintW;
`+s.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vPaintW = (modelMatrix * vec4(transformed, 1.)).xyz;`),s.fragmentShader=`varying vec3 vPaintW; uniform vec3 uTint; uniform vec4 uGrade;
`+Rf+s.fragmentShader.replace("#include <map_fragment>",`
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
    `).replace("#include <opaque_fragment>",Sl+`
#include <opaque_fragment>`)}function bl(s,t){return!s.isMeshStandardMaterial||s.userData.painted||(s.userData.painted=t,s.roughnessMap=null,s.roughness=.95,s.metalness=0,s.normalScale&&s.normalScale.set(.3,.3),s.aoMap&&(s.aoMapIntensity=.5),s.onBeforeCompile=e=>Cf(e,t),s.customProgramCacheKey=()=>"paint-v8-"+t,s.needsUpdate=!0),s}function Pf(s,t){return s.traverse(e=>{if(e.isMesh)for(const n of Array.isArray(e.material)?e.material:[e.material])bl(n,t)}),s}function cu(s,t=!1){s.roughnessMap=null,s.roughness=.95,s.normalScale&&s.normalScale.set(.2,.2),s.onBeforeCompile=e=>{Object.assign(e.uniforms,Vn,ea),e.vertexShader=`varying vec3 vSandW; varying vec3 vSandN;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`varying vec3 vSandW; varying vec3 vSandN;
`+$c+Rf+e.fragmentShader.replace("#include <map_fragment>",`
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
        sandC *= .94 + .1 * ripple * ripM;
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
          float dr = cos(rp) * 13. * .0025 * ripM;
          vec2 gN = wd * dr;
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
          outgoingLight = mix(outgoingLight, uShoreSky * .9, clamp(fr * wetM * .4, 0., .35));
          vec3 Rw = reflect(-V, normalize(Nw + vec3((sNoise(sp * 6.) - .5) * .15, 0., (sNoise(sp * 6. + 3.) - .5) * .15)));
          outgoingLight += uShoreSunC * pow(max(dot(Rw, L), 0.), 40.) * wetM * .28;
          // 冲上沙滩的薄水层与泡沫
          float behind = reach - inland;
          float front = (1. - smoothstep(0., .16, abs(behind - .06))) * (.55 + .45 * sNoise(sp * 3. + uShoreT * .3));
          float lc = lace(sp + vec2(0., sw * .2), uShoreT);
          float ph2 = swashPhase(sp);
          float recede = smoothstep(.3, .45, ph2);
          float foam = wash * (front * (.5 + .35 * lc) * (1. - recede * .5) + lc * .3 * (1. - smoothstep(0., .6, behind)));
          // 退潮后留在湿沙上慢慢消散的泡沫
          float residue = recede * (1. - smoothstep(.4, .95, ph2)) * (1. - smoothstep(.55, .8, inland)) * smoothstep(-.2, .1, inland) * lc * .25 * step(-.5, vSandW.y);
          foam = max(foam, ${t?"0.":"residue * (1. - smoothstep(.08, .15, vSandW.y))"});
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
        ${Sl}
        outgoingLight *= mix(vec3(1.), vec3(.55, .5, .5), contact * .75);
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>"sand-v8"+t,s.needsUpdate=!0}function oy(s,t,e){const n=ry(e),i=(u,d)=>-n.depthOf(Math.max(0,n.at(u,d)))-.02;t.updateMatrixWorld(!0),t.traverse(u=>{if(!u.isMesh)return;for(const b of Array.isArray(u.material)?u.material:[u.material])cu(b);const d=u.geometry.attributes.position,f=new P,p=u.matrixWorld.clone().invert();for(let b=0;b<d.count;b++){if(f.fromBufferAttribute(d,b).applyMatrix4(u.matrixWorld),f.y>=.12)continue;const L=n.at(f.x,f.z),A=i(f.x,f.z)-.06*ce.smoothstep(L,0,.6);if(f.y<0)f.y=Math.min(f.y,A);else if(L>-.8){const U=.004-L*.14,V=ce.smoothstep(L,-.8,-.1)*(1-ce.smoothstep(f.y,.06,.12));f.y=ce.lerp(f.y,Math.min(f.y,Math.max(A,U)),V)}f.applyMatrix4(p),d.setXYZ(b,f.x,f.y,f.z)}d.needsUpdate=!0;const x=u.geometry,g=x.attributes.normal,m=x.index,v=b=>Math.round(d.getX(b)*2e3)+","+Math.round(d.getY(b)*2e3)+","+Math.round(d.getZ(b)*2e3),M=new Array(d.count),_=new Map,y=new Uint8Array(d.count);for(let b=0;b<d.count;b++)M[b]=v(b),f.fromBufferAttribute(d,b).applyMatrix4(u.matrixWorld),y[b]=f.y<.5&&g.getY(b)>.3?1:0;const S=new P,w=new P,R=new P,T=m?m.count:d.count;for(let b=0;b<T;b+=3){const L=m?m.getX(b):b,A=m?m.getX(b+1):b+1,U=m?m.getX(b+2):b+2;if(!(!y[L]&&!y[A]&&!y[U])&&(S.fromBufferAttribute(d,L),w.fromBufferAttribute(d,A),R.fromBufferAttribute(d,U),R.sub(w),S.sub(w),R.cross(S),!(R.y<=0)))for(const V of[L,A,U]){let N=_.get(M[V]);N||_.set(M[V],N=new P),N.add(R)}}for(let b=0;b<d.count;b++){if(!y[b])continue;const L=_.get(M[b]);if(!L||L.lengthSq()===0||(S.copy(L).normalize(),S.y<.6))continue;f.fromBufferAttribute(d,b).applyMatrix4(u.matrixWorld);const A=1-ce.smoothstep(f.y,.3,.5);w.fromBufferAttribute(g,b).lerp(S,A).normalize(),g.setXYZ(b,w.x,w.y,w.z)}g.needsUpdate=!0,u.geometry.computeBoundingSphere()});const r=56,o=220,a=new mn(r,r,o,o).rotateX(-Math.PI/2),l=a.attributes.position;for(let u=0;u<l.count;u++){const d=l.getX(u),f=l.getZ(u),p=n.at(d,f);let x=i(d,f);const g=e.at(d,f);p<=0&&(x=Math.min(-.04,g-.12)),x+=Math.sin(d*1.3+f*.7)*.015*Math.min(1,Math.max(0,p)),l.setY(u,x)}a.computeVertexNormals();const c=new Xe({color:14729360,roughness:1});cu(c,!0);const h=new se(a,c);return h.name="seabed",h.receiveShadow=!0,s.add(h),{shore:n,bed:h}}function ay(s){return Pf(s,"drift")}function cy(s,t){s.updateMatrixWorld(!0);const e=[],n=new P;s.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let l=0;l<a.count;l++)n.fromBufferAttribute(a,l).applyMatrix4(o.matrixWorld),n.y>t+.1&&e.push(n.x,n.y,n.z)});const i=[];for(let o=0;o<e.length;o+=3){const a=e[o],l=e[o+1],c=e[o+2];if(l<t+.2)continue;let h=i.find(u=>Math.hypot(u.sx/u.n-a,u.sz/u.n-c)<.45);h||i.push(h={sx:0,sz:0,n:0}),h.sx+=a,h.sz+=c,h.n++}const r=[];for(const o of i){if(o.n<20)continue;let a=o.sx/o.n,l=o.sz/o.n;const c=[];for(let v=0;v<e.length;v+=3)Math.hypot(e[v]-a,e[v+2]-l)<.5&&c.push([e[v],e[v+1],e[v+2]]);const h=c.filter(v=>v[1]>t+.2);let u=1/0,d=-1/0,f=1/0,p=-1/0,x=-1/0;for(const[v,M,_]of h)u=Math.min(u,v),d=Math.max(d,v),f=Math.min(f,_),p=Math.max(p,_),x=Math.max(x,M);a=(u+d)/2,l=(f+p)/2;const g=c.filter(v=>v[1]>t+.12).map(v=>Math.hypot(v[0]-a,v[2]-l)).sort((v,M)=>v-M),m=g[Math.floor(g.length*.98)];r.push({x:a,z:l,radius:m,topY:x})}return r.sort((o,a)=>o.z-a.z||o.x-a.x)}function ly(s,t){const{nx:e,nz:n,data:i}=s,r=new Float32Array(i.length);for(let o=0;o<n;o++)for(let a=0;a<e;a++){const l=[];for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){const u=a+h,d=o+c;if(u<0||d<0||u>=e||d>=n)continue;const f=i[d*e+u];f>t-.12&&f<t+.08&&l.push(f)}if(!l.length){r[o*e+a]=t;continue}l.sort((c,h)=>c-h),r[o*e+a]=l[Math.floor(l.length*.7)]}return(o,a)=>{const l=ce.clamp((o-s.x0)/s.cell,0,e-1.001),c=ce.clamp((a-s.z0)/s.cell,0,n-1.001),h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,p=u*e+h;return(r[p]*(1-d)+r[p+1]*d)*(1-f)+(r[p+e]*(1-d)+r[p+e+1]*d)*f}}function hy(s,t,e,n){s.updateMatrixWorld(!0);const i=new P,r=new Map,o=.25;s.traverse(l=>{if(!l.isMesh)return;const c=l.geometry.attributes.position;for(let h=0;h<c.count;h++){if(i.fromBufferAttribute(c,h).applyMatrix4(l.matrixWorld),i.y>e+.1||i.y<-.1)continue;const u=Math.floor(i.z/o),d=r.get(u)||{x0:1/0,x1:-1/0};d.x0=Math.min(d.x0,i.x),d.x1=Math.max(d.x1,i.x),r.set(u,d)}});const a=[];for(const[l,c]of r){const h=(l+.5)*o;if(!(h<t.z0-.2||h>t.z1))for(const u of[-1,1]){const d=u<0?c.x0:c.x1,f=u<0?t.x0:t.x1;if((d-f)*u<.02||n(d+u*.2,h)<.05)continue;const p=f+u*.16;if((d-p)*u<.01)continue;const x=Math.min(d,p),g=Math.max(d,p);a.push({type:"box",x:(x+g)/2,z:h,yaw:0,hx:(g-x)/2,hz:o/2,ox:0,oz:0,tag:"pierSide",standable:!0,pad:.04})}}return a}const uy=["island_base","coconut_palm","wooden_cabin_open","wooden_pier","lighthouse","bench","campfire","campfire_log","lounge_chair"];function wl(s="rgba(255,255,255,1)"){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,s),n.addColorStop(.4,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new ks(t);return i.colorSpace=Fe,i}const zr=wl;function fy(){const s=new me,t=wl(),e=[],n=new on({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,side:Ne,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vF=abs(dot(normalize(normalMatrix*normal), normalize(-mv.xyz))); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; varying vec2 vUv; varying float vF;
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
      }`});for(let d=0;d<4;d++){const f=new se(new mn(.7,.85),n);f.position.y=.46,f.rotation.y=d*Math.PI/4,s.add(f),e.push(f)}const i=new Mi(new Ni({map:t,color:16751168,transparent:!0,opacity:.35,blending:Mn,depthWrite:!1}));i.position.y=.62,i.scale.set(1,.8,1),s.add(i);const r=40,o=new Float32Array(r*3),a=Array.from({length:r},()=>Math.random()*10),l=new Ue;l.setAttribute("position",new Ie(o,3));const c=new Float32Array(r*3);l.setAttribute("color",new Ie(c,3));const h=new Ar(l,new Zo({map:t,vertexColors:!0,size:.05,opacity:.95,transparent:!0,depthWrite:!1,toneMapped:!1}));h.frustumCulled=!1,s.add(h);const u=new Es(16747066,3,8,1.4);return u.position.y=.7,s.add(u),{group:s,light:u,dusk:0,update(d){n.uniforms.uTime.value=d;const f=1+Math.sin(d*11)*.1+Math.sin(d*7.3)*.08+Math.sin(d*17.1)*.05;e.forEach((p,x)=>{p.scale.y=1+Math.sin(d*(6+x)+x*2)*.12,p.position.y=.12+.425*p.scale.y}),u.intensity=(1.6+this.dusk*6.4)*f,i.material.opacity=(.1+this.dusk*.35)*f,i.scale.setScalar(1.1+this.dusk*.8),i.position.y=.25+i.scale.y*.42,h.material.size=.05+this.dusk*.025;for(let p=0;p<r;p++){const x=a[p],g=(d*.45+x)%1;o[p*3]=Math.sin(x*3.1+d)*.25*(.4+g),o[p*3+1]=.35+g*1.3,o[p*3+2]=Math.cos(x*1.7+d*.8)*.25*(.4+g),(p<16+this.dusk*24?1:0)*Math.min(1,g*8)*(1-g)*(.75+.25*Math.sin(d*13+x))<.12&&(o[p*3+1]=-50),c[p*3]=1,c[p*3+1]=.55+.2*this.dusk-.3*g,c[p*3+2]=.06+.08*this.dusk}l.attributes.position.needsUpdate=!0,l.attributes.color.needsUpdate=!0}}}function dy(s,t){s.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.userData={},bl(e.material,"palm"),e.material.customProgramCacheKey=()=>"palm-v8",e.material.onBeforeCompile=n=>{Cf(n,"palm"),n.uniforms.uWind=t,n.vertexShader=`uniform float uWind;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.16;
        float gust = sin(uWind*1.1 + ph) * .7 + sin(uWind*2.3 + ph*1.7) * .3;
        transformed.x += gust * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(3.8, 6.2, position.y) * smoothstep(.3, 1.8, length(position.xz - vec2(.45, .39)));
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7 + ph) * .07 * leaf;
        transformed.x += sin(uWind*2.1 + position.z*2.4 + ph) * .05 * leaf;
      `)})})}async function py(s){const t=Object.fromEntries(await Promise.all(uy.map(async H=>[H,await Do(H)]))),e=new me;e.name="island",s.add(e);const n=_o(t.island_base.scene);e.add(n);const i=new No(n,{cell:.08}),r=oy(e,n,i),o=[],a={};function l(H,{x:G,z:Z,yaw:ht=0,scale:pt=1,sink:zt=.01,foot:Jt=.8}){const re=_o(t[H].scene);Pf(re,{wooden_cabin_open:"wood",lighthouse:"stone",bench:"wood",campfire:"stone",campfire_log:"drift",lounge_chair:"chair"}[H]||"soft");const jt=new me;jt.name=H,typeof pt=="number"?re.scale.setScalar(pt):re.scale.set(...pt),jt.add(re),jt.updateMatrixWorld(!0);const ze=new qn().setFromObject(re);re.position.y-=ze.min.y;const we=ze.getSize(new P);jt.rotation.y=ht;const Se=Math.cos(ht),Be=Math.sin(ht);let Ve=1/0;for(let Je=-2;Je<=2;Je++)for(let Qe=-2;Qe<=2;Qe++){const an=Je/2*we.x/2*Jt,tn=Qe/2*we.z/2*Jt,Yn=i.at(G+an*Se+tn*Be,Z-an*Be+tn*Se);Yn>-1&&(Ve=Math.min(Ve,Yn))}jt.position.set(G,Ve-zt,Z),e.add(jt),jt.updateMatrixWorld(!0);const Ze={holder:jt,inner:re,size:we,x:G,z:Z,yaw:ht};return a[H]=Ze,Ze}const c=(H,G,Z,ht=0,pt=0,zt={})=>o.push({type:"box",x:H.x,z:H.z,yaw:H.yaw,hx:G,hz:Z,ox:ht,oz:pt,...zt}),h=ay(_o(t.wooden_pier.scene)),u=new me;u.add(h);const d=1.35,f=12.4,p=i.at(0,f-3.8)+.1;u.position.set(0,p-d,f),e.add(u),u.updateMatrixWorld(!0);const x=new No(u,{cell:.05}),g={x0:-.95,x1:.95,z0:f-3.75,z1:f+3.45},m=cy(u,p),v=.24;for(const H of m)o.push({type:"circle",x:H.x,z:H.z,r:H.radius+v,topY:H.topY,tag:"pierPost"});const M=ly(x,p);o.push(...hy(u,g,p,(H,G)=>i.at(H,G)));const _=l("lighthouse",{x:-2,z:-8,yaw:.25,sink:.25,foot:.6});o.push({type:"circle",x:-2,z:-8,r:1.12});const y=l("wooden_cabin_open",{x:6,z:.9,yaw:-.5,scale:Le.cabin.exteriorScale,sink:.08,foot:.75});a.wooden_cabin=y,y.holder.name="wooden_cabin";const S=(H,G,Z)=>new P(H,G,Z).applyMatrix4(y.holder.matrixWorld);y.holder.updateMatrixWorld(!0);const w=S(.16*oe,0,2.8*oe);y.holder.position.y=i.at(w.x,w.z)-.1,y.holder.updateMatrixWorld(!0);const R=document.createElement("canvas");R.width=512,R.height=256;const T=R.getContext("2d");T.fillStyle="#9c8a72",T.fillRect(0,0,512,256);for(let H=0;H<4;H++)for(let G=-(H%2)*40;G<512;G+=80){const Z=190+(G*7+H*31)%24;T.fillStyle=`rgb(${Z},${Z-22},${Z-50})`,T.beginPath(),T.roundRect(G+4,H*64+4,72,56,18),T.fill()}const b=new ks(R);b.colorSpace=Fe,b.wrapS=b.wrapT=bi,b.repeat.set(3,1);const L=new se(new Un(3.5*oe,1.4,3.62*oe),new Xe({map:b,roughness:1}));L.position.set(-.03*oe,-.66,-.66*oe),L.scale.set(.97,1,.97),bl(L.material,"stone"),L.receiveShadow=!0,y.holder.add(L);const A=new se(new Un(2.6*oe,1.2,.95*oe),L.material);A.position.set(-.18*oe,-.5,1.58*oe),A.receiveShadow=!0,y.holder.add(A),y.inner.traverse(H=>{H.isMesh&&(H.material.side=Ne)});for(const[H,G,Z,ht]of Mo.walls)c(y,(G-H)/2,(ht-Z)/2,(H+G)/2,(Z+ht)/2);const U=y.holder.position.y,V=S(Ef,Mo.deck.y,1.5*oe),N=l("campfire",{x:-4.4,z:7.2,scale:.74,sink:.02,foot:.7});o.push({type:"circle",x:N.x,z:N.z,r:.7,tag:"campfire"}),N.inner.traverse(H=>{if(!H.isMesh||!H.geometry.index)return;const G=H.geometry.attributes.position,Z=H.geometry.index.array,ht=[];for(let pt=0;pt<Z.length;pt+=3){let zt=0,Jt=0,re=0;for(let jt=0;jt<3;jt++)zt+=G.getX(Z[pt+jt]),Jt+=G.getY(Z[pt+jt]),re+=G.getZ(Z[pt+jt]);Jt/3<.03&&Math.hypot(zt/3,re/3)>.62||ht.push(Z[pt],Z[pt+1],Z[pt+2])}H.geometry.setIndex(ht)});{const H=new P;let G=0;N.inner.traverse(Z=>{if(!Z.isMesh||!Z.geometry.index)return;const ht=Z.geometry.attributes.position,pt=Z.geometry.index.array;for(let zt=0;zt<pt.length;zt+=3)H.fromBufferAttribute(ht,pt[zt]).applyMatrix4(Z.matrixWorld),G=Math.max(G,Math.hypot(H.x-N.x,H.z-N.z))}),o.find(Z=>Z.tag==="campfire").r=Math.max(.7,G)+.06}const B=fy();B.group.position.copy(N.holder.position),e.add(B.group);const k=-5.9,D=6.2,X=Math.atan2(N.x-k,N.z-D),tt=l("campfire_log",{x:k,z:D,yaw:X,scale:[.76,.66,.66],sink:.01});c(tt,tt.size.x/2+.03,tt.size.z/2+.03,0,0,{standable:!0});const ot=l("bench",{x:2.6,z:7.4,yaw:-.15,scale:[Le.bench.width/2,Le.bench.height/1.206,Le.bench.depth/.948],sink:.005});c(ot,ot.size.x/2+.04,ot.size.z/2+.04,0,0,{standable:!0}),c(ot,ot.size.x/2,.03,0,-.13,{low:!0});const ct=Le.lounger,mt=l("lounge_chair",{x:5.6,z:7,yaw:-.3,scale:[ct.width/1.052,ct.height/1.276,ct.length/1.65],sink:.005});c(mt,mt.size.x/2+.05,mt.size.z/2+.05);const Pt={value:0},Gt=[[9.6,5.6,.95,.5],[9.3,-3,.9,2.1],[-8.2,4.8,1.02,-.8],[-7.4,-.4,.9,1.5],[3.6,-5.4,.95,-2.2],[-6.4,-5.6,.86,.9]];_o(t.coconut_palm.scene);const st=[];for(const[H,G,Z,ht]of Gt){const pt=new me,zt=t.coconut_palm.scene.clone(!0);zt.scale.setScalar(Z),zt.position.set(-.45*Z,0,-.39*Z),pt.add(zt),pt.rotation.y=ht;let Jt=1/0;for(const[jt,ze]of[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]])Jt=Math.min(Jt,i.at(H+jt,G+ze));pt.position.set(H,Jt-.08,G),dy(zt,Pt),e.add(pt),st.push(pt),pt.updateMatrixWorld(!0);const re=new P;for(const[jt,ze]of[[0,.45],[.45,.95]]){let we=1/0,Se=-1/0,Be=1/0,Ve=-1/0;zt.traverse(Ze=>{if(!Ze.isMesh)return;const Je=Ze.geometry.attributes.position;for(let Qe=0;Qe<Je.count;Qe++){re.fromBufferAttribute(Je,Qe).applyMatrix4(Ze.matrixWorld);const an=(re.y-pt.position.y)/Z;an<jt||an>=ze||Math.hypot(re.x-H,re.z-G)>.9*Z||(we=Math.min(we,re.x),Se=Math.max(Se,re.x),Be=Math.min(Be,re.z),Ve=Math.max(Ve,re.z))}}),we!==1/0&&o.push({type:"circle",x:(we+Se)/2,z:(Be+Ve)/2,r:Math.max(Se-we,Ve-Be)/2+.04,tag:"palm"})}}const lt=new Mi(new Ni({map:wl(),color:16769184,transparent:!0,opacity:.5,blending:Mn,depthWrite:!1}));lt.position.set(_.x,_.holder.position.y+6.7,_.z),lt.scale.set(2.4,2.4,1),e.add(lt);{const H=[],G=(ht,pt,zt,Jt={})=>H.push({x:ht.x,z:ht.z,yaw:ht.yaw,hx:pt,hz:zt,...Jt}),Z=(ht,pt,zt,Jt,re)=>{const jt=S(ht,0,pt);H.push({x:jt.x,z:jt.z,yaw:y.yaw,hx:zt,hz:Jt,...re})};Z(-.03*oe,-.66*oe,1.8*oe,1.85*oe,{soft:.8,soil:1}),Z(-.18*oe,1.6*oe,1.4*oe,.5*oe,{soft:.6,soil:.8}),Z(.16*oe,2.4*oe,.5*oe,.3*oe,{soft:.35,k:.7}),G(_,1.6,1.6,{round:!0,soft:.8,soil:1}),G(N,.6,.6,{round:!0,soft:.45,k:.8}),G(tt,tt.size.x/2,tt.size.z/2,{soft:.35}),G(ot,ot.size.x/2,ot.size.z/2,{soft:.3,k:.7}),G(mt,mt.size.x/2,mt.size.z/2,{soft:.35,k:.65});for(const[ht,pt,zt]of Gt)H.push({x:ht,z:pt,hx:.3*zt,round:!0,soft:.7,soil:1});for(const ht of m)H.push({x:ht.x,z:ht.z,hx:ht.radius,round:!0,soft:.35});H.push({x:0,z:f,hx:1,hz:3.6,soft:.5,k:.8});for(let ht=-11;ht<11;ht+=.5)for(let pt=-11;pt<11;pt+=.5){const zt=i.at(pt,ht);if(zt<.1)continue;let Jt=0;for(const[re,jt]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])Jt=Math.max(Jt,i.at(pt+re,ht+jt)-zt);Jt>.25&&i.normalY(pt,ht,.12)>.8&&H.push({x:pt,z:ht,hx:.15,round:!0,soft:.4,k:.45,soil:.5})}Af(H)}function At(H,G){return H>g.x0&&H<g.x1&&G>g.z0&&G<g.z1}const kt=[];for(let H=-7.5;H<=.5;H+=.1){let G=0,Z=0;for(let ht=-.3;ht<=.31;ht+=.1)for(const pt of[-.6,-.4,-.2])G+=i.at(pt,H+ht),Z++;kt.push(G/Z)}function Ot(H){const G=ce.clamp((H+7.5)/.1,0,kt.length-1.001),Z=Math.floor(G);return kt[Z]+(kt[Z+1]-kt[Z])*(G-Z)}function he(H,G){const Z=i.at(H,G);if(G<-.4&&G>-6.8&&Zn(H,G)){const ht=ce.smoothstep(-G,.4,.9)*(1-ce.smoothstep(-G,6.2,6.8));return Z+(Ot(G)-Z)*ht}return At(H,G)?Math.max(Z,M(H,G)):Z}const ue=new J_(he),F=(H,G,Z)=>ue.addBox({x:y.x,z:y.z,yaw:y.yaw,x0:H.x0,x1:H.x1,z0:H.z0,z1:H.z1,y:U+H.y,tag:G,walk:Z});F(Mo.deck,"porch",!0);for(const H of Mo.steps)F(H,"steps",!0);const gt=(H,G,Z={})=>{H.userData.standable=G;const ht=new No(H,{cell:.04,floor:-5,maxY:Z.maxY??1/0});return ue.addField(ht,{tag:G,accept:Z.accept,cap:Z.cap})};gt(tt.holder,"log"),ot.holder.userData.standable="bench",ue.addBox({x:ot.x,z:ot.z,yaw:ot.yaw,x0:-.62,x1:.62,z0:-.08,z1:.14,y:ot.holder.position.y+.35,tag:"bench"}),gt(_.holder,"lighthouseBase",{maxY:_.holder.position.y+2.1,accept:(H,G)=>Math.hypot(H-_.x,G-_.z)>1}),ue.addField(x,{tag:"pier",cap:p+.06,accept:(H,G,Z)=>!At(H,G)&&Z>p-.12&&Z<p+.1&&Math.abs(H)<1.6});const ft={};function O(H,G){return ue.sample(H,G,1/0,ft).y}const z=(H,G)=>ue.sample(H,G,1/0,ft).layer,K=Math.cos(y.yaw),J=Math.sin(y.yaw),Q=(H,G)=>{const Z=H-y.x,ht=G-y.z,pt=Z*K-ht*J,zt=Z*J+ht*K;return pt>-.9*oe&&pt<1.2*oe&&zt>2.6*oe&&zt<3.4*oe},_t=(H,G)=>{const Z=z(H,G);return Z?Z.walk:Q(H,G)};function It(H,G,Z=Le.child.radius,ht=!1){for(const pt of o)if(!(ht&&pt.standable))if(pt.type==="circle"){if(Math.hypot(H-pt.x,G-pt.z)<pt.r+Z)return!0}else{const zt=H-pt.x,Jt=G-pt.z,re=Math.cos(pt.yaw),jt=Math.sin(pt.yaw),ze=zt*re-Jt*jt-pt.ox,we=zt*jt+Jt*re-pt.oz,Se=pt.low?Math.min(Z,.06):Z,Be=pt.pad||0;if(Math.abs(ze)<pt.hx+Se+Be&&Math.abs(we)<pt.hz+Se+Be)return!0}return!1}const I=(H,G)=>It(H,G,Le.child.radius,!0);function E(H,G,Z,ht){for(const pt of m){const zt=pt.radius+v+Le.child.radius+.002;if(Math.hypot(Z-pt.x,ht-pt.z)>=zt)continue;const Jt=Math.hypot(Z-H,ht-G);let re=H-pt.x,jt=G-pt.z;const ze=Math.hypot(re,jt)||1;re/=ze,jt/=ze;let we=-jt,Se=re;const Be=Z-H,Ve=ht-G;let Ze=we*Be+Se*Ve;Math.abs(Ze)<Jt*.3&&(Ze=-Math.sign(pt.x)*we),Ze<0&&(we=-we,Se=-Se);let Je=H+we*Jt-pt.x,Qe=G+Se*Jt-pt.z;const an=Math.hypot(Je,Qe)||1,tn=Math.max(zt,an);return[pt.x+Je/an*tn,pt.z+Qe/an*tn]}return null}const $=Le.sea+.14,et=1.15;function ut(H,G,Z=O(H,G)){if(At(H,G))return Z>=.03;const ht=z(H,G);return ht&&ht.tag==="pier"?Z>=.03:!(Z<$||Z<.4&&-r.shore.at(H,G)<et)}function at(H,G,Z=i.at(H,G)){if(At(H,G)||At(H,G+.3)||Zn(H,G)||_t(H,G)||z(H,G))return!1;for(let ht=0;ht<8;ht++){const pt=ht/8*Math.PI*2,zt=H+Math.cos(pt)*.14,Jt=G+Math.sin(pt)*.14;if(!(Zn(zt,Jt)||_t(zt,Jt))&&i.at(zt,Jt)-Z>.13)return!0}return!1}const Rt=iy(O,(H,G)=>It(H,G)||z(H,G)&&!_t(H,G)||at(H,G),[0,7.5],{free:(H,G)=>At(H,G)||At(H,G+.3),stairs:_t,solid:I,dry:ut}),Ct=.85;function qt(H,G){let Z=O(H,G);for(let ht=0;ht<6;ht++){const pt=ht/6*Math.PI*2,zt=O(H+Math.cos(pt)*.1,G+Math.sin(pt)*.1);zt>Z&&(Z=zt)}return Z}function Yt(H,G,Z,ht){const pt=O(H,G),zt=O(Z,ht);if(!ut(Z,ht,zt)&&(ut(H,G,pt)||zt<=pt)||I(Z,ht))return!1;if(At(Z,ht)&&At(H,G)&&Math.abs(zt-pt)<.15)return!0;const Jt=_t(Z,ht)||_t(H,G),re=Zn(Z,ht)||Zn(H,G)||Jt,jt=zt-pt,ze=Jt?.26:re?.55:Le.step+.06;if(jt>ze)return!1;const we=z(Z,ht),Se=z(H,G);if(we&&!we.walk&&(!Se||Se!==we)&&jt>.05||It(Z,ht)&&!(Se&&we===Se)&&!(Se&&!we)&&!It(H,G))return!1;if(Rt.at(Z,ht))return jt>-(re?.55:.3)||(!!Se||!Rt.at(H,G)||Rt.climber)&&jt>-2.5;const Ve=!Rt.at(H,G)||!!Se||It(H,G)||Rt.climber;if(!Rt.canStand(Z,ht)){if(!Ve)return!1;if(!Rt.canStand(H,G)&&Rt.nearStand(Z,ht)&&jt<.1)return!0;if(jt>.04||jt<-2.5)return!1;const Ze=Z-H,Je=ht-G,Qe=Math.hypot(Ze,Je)||1;for(const an of[.1,.2,.3,.4,.5]){const tn=Z+Ze/Qe*an,Yn=ht+Je/Qe*an;if(I(tn,Yn))return!1;if(Rt.canStand(tn,Yn)){const C=O(tn,Yn);return ut(tn,Yn,C)&&C<=pt+.2&&C>pt-2.5}}return!1}return!Ve&&!Jt?!1:jt>-2.5}function bt(H,G,Z,ht,pt,zt){if(I(Z,ht))return!1;const Jt=O(Z,ht);return At(Z,ht)&&At(H,G)&&Jt<=pt+.15?!0:ut(Z,ht,Jt)?!Rt.at(Z,ht)&&!Rt.canStand(Z,ht)?Jt>pt+.05||Jt<zt-2.5||It(Z,ht)?!1:Rt.nearStand(Z,ht):!(Jt>pt+.15||Jt>zt+Ct||It(Z,ht)&&qt(Z,ht)>pt+.15||Jt<zt-(Rt.climber?2.5:1.6)||It(Z,ht,0)&&!z(Z,ht)&&!It(H,G,0)):!1}const Dt=H=>{const G=H.y-_.holder.position.y;return G>-1&&G<8.3&&Math.hypot(H.x-_.x,H.z-_.z)<(G<2||G>5.4&&G<6.6?1.9:1.2)},Kt=H=>{const G=H.y-y.holder.position.y;if(G<=-1||G>=4.8*oe)return!1;const Z=H.x-y.x,ht=H.z-y.z,pt=Math.cos(y.yaw),zt=Math.sin(y.yaw),Jt=(Z*pt-ht*zt)/oe,re=(Z*zt+ht*pt)/oe,jt=G/oe>2.2;return Math.abs(Jt)<(jt?2.2:1.95)&&re>(jt?-2.9:-2.55)&&re<(jt?2.45:1.25)},$t=[[.02,0,.42],[.01,-.11,.33],[-.02,-.33,.27],[-.07,-.48,.24],[-.13,-.6,.22],[-.19,-.62,.2],[-.26,-.58,.19],[-.4,-.5,.3],[-.3,-.5,.4],[-.2,-.46,.4]],Ft=Gt.map(([H,G,Z,ht],pt)=>({x:H,z:G,s:Z,y:st[pt].position.y,c:Math.cos(ht),n:Math.sin(ht)}));function Zt(H,G){const Z=(H.y-G.y)/G.s;if(Z<-1||Z>7.2)return 1/0;const ht=ce.clamp(Z/.5-.25,0,$t.length-1.001),pt=Math.floor(ht),zt=ht-pt,Jt=$t[pt],re=$t[pt+1],jt=(Jt[0]+(re[0]-Jt[0])*zt)*G.s,ze=(Jt[1]+(re[1]-Jt[1])*zt)*G.s,we=G.x+jt*G.c+ze*G.n,Se=G.z-jt*G.n+ze*G.c,Be=Math.hypot(H.x-we,H.z-Se),Ve=(Jt[2]+(re[2]-Jt[2])*zt)*G.s+.12;return Z>4&&Z<6.6?Be-1.6*G.s:Be-Ve}function W(H,G){if(H.y<i.at(H.x,H.z)+.2||Dt(H)&&!(G&&Dt(G))||Kt(H)&&!(G&&Kt(G)))return!0;for(const Z of Ft){if(Math.abs(H.x-Z.x)>3||Math.abs(H.z-Z.z)>3)continue;const ht=Zt(H,Z);if(!(ht>=0)){if(G){const pt=Zt(G,Z);if(pt<0&&ht>=pt-.01)continue}return!0}}return!1}function wt(H,G){if(At(H,G)||Zn(H,G))return!1;const Z=i.at(H,G);return Z>.02&&Z<.42&&G>3.5}function Lt(H,G){if(At(H,G)&&G>f)return new P(0,0,1);if(i.at(H,G)>1)return null;let Z=null,ht=99;for(let pt=0;pt<32;pt++){const zt=pt/32*Math.PI*2,Jt=Math.sin(zt),re=Math.cos(zt);for(let jt=.3;jt<3;jt+=.15)if(i.at(H+Jt*jt,G+re*jt)<-.02){jt<ht&&i.at(H+Jt*(jt+4),G+re*(jt+4))<-.02&&(ht=jt,Z=new P(Jt,0,re));break}}return Z}const Wt=ny(_,e,(H,G)=>O(H,G),(H,G)=>!!Rt.at(H,G));function Mt(H){Pt.value=H,B.update(H),lt.material.opacity=.4+Math.sin(H*1.5)*.1}function dt(H,G,Z){(!Rt.at(H,G)||O(H,G)>Z+.15)&&(Rt.climber||(Rt.climbBase=Z),Rt.climber=!0)}function Nt(H,G){if(!(!Rt.climber||!Rt.at(H,G))){if(O(H,G)<Rt.climbBase+.12){Rt.climber=!1;return}for(let Z=0;Z<8;Z++){const ht=Z/8*Math.PI*2;if(!Rt.at(H+Math.cos(ht)*.6,G+Math.sin(ht)*.6))return}Rt.climber=!1}}return{group:e,base:n,terrain:i,beach:r,props:a,palms:Gt,palmHolders:st,isSand:wt,pier:u,pierRect:g,pierPosts:m,deckY:p,cabinDoor:V,cabinLocal:S,campfire:N,log:tt,bench:ot,lounger:mt,occludes:W,getTerrainHeight:O,baseHeight:he,surfaceAt:(H,G)=>At(H,G)||z(H,G)?O(H,G):i.at(H,G),canWalk:Yt,canAir:bt,onLanded:dt,onGround:Nt,slideAround:E,dry:ut,nav:Rt,colliders:o,surfaces:ue,layerAt:z,solid:I,gallery:Wt,wind:Pt,fire:B,onPier:At,seaDirection:Lt,update:Mt}}const Lf={morning:{label:"清晨",sun:[-.62,.38,.72],sunColor:16769208,sunI:2.35,hemiSky:13624570,hemiGround:11770488,hemiI:1.4,top:4165586,horizon:15654863,cloud:16774372,cloudShade:11122904,shallow:6477508,mid:2535104,deep:2058408,exposure:1,fill:[.035,.05,.07]},noon:{label:"正午",sun:[-.35,.8,.5],sunColor:16774108,sunI:2.4,hemiSky:13166335,hemiGround:11969150,hemiI:1.45,top:3903448,horizon:14085364,cloud:16777215,cloudShade:11453668,shallow:7005394,mid:2538699,deep:2059440,exposure:1.02,fill:[.03,.05,.065]},dusk:{label:"黄昏",sun:[-.92,.14,-.36],sunColor:16754790,sunI:2.3,hemiSky:15250608,hemiGround:9071216,hemiI:1.25,top:3951242,horizon:16031856,cloud:16758928,cloudShade:9071258,shallow:6982810,mid:4876944,deep:2899566,exposure:1.05,dusk:1,fill:[.05,.035,.05]}},lu=`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;function my(s,t){const e={uTime:{value:0},uDusk:{value:0},uSun:{value:new P},uSunColor:{value:new Ut},uTop:{value:new Ut},uHorizon:{value:new Ut},uCloud:{value:new Ut},uShallow:{value:new Ut},uMid:{value:new Ut},uCloudShade:{value:new Ut},uDeep:{value:new Ut},...Vn},n=new se(new An(400,48,24),new on({uniforms:e,side:bn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }",fragmentShader:`
        uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uCloud, uCloudShade; varying vec3 vDir;
        ${lu}
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0., 1.);
          vec3 c = mix(uHorizon, uTop, pow(smoothstep(0., .38, h), .6));
          float s = max(dot(d, normalize(uSun)), 0.);
          c += uSunColor * (pow(s, 12.)*.12 + pow(s, 90.)*.3) * (1. - uDusk*.7);
          c += vec3(1., .38, .1) * uDusk * (pow(s, 6.)*.16 + pow(s, 60.)*.22 + pow(s, 600.)*.5) * (1. - h*.6);
          c = mix(c, vec3(.55,.32,.5), uDusk * smoothstep(.08,.3,h) * (1.-smoothstep(.3,.6,h)) * .35);
          c = mix(c, mix(vec3(1.,.98,.92), vec3(1.5,.7,.22), uDusk), smoothstep(.9985 + uDusk*.0009, .9993 + uDusk*.0003, s));
          if (d.y > 0.) {
            vec2 uv = d.xz / (d.y + .16) * 1.05 + vec2(uTime*.01, uTime*.003);
            float warp = fbm(uv * .8 + 3.);
            vec2 cu = uv + (warp - .5) * .5;
            float n = fbm(cu);
            float puff = fbm(cu * 3.1 + 5.);
            float dens = n * .82 + puff * .25;
            float cl = smoothstep(.55, .63, dens) * smoothstep(.0, .07, d.y) * (1. - uDusk*smoothstep(.97, .995, s));
            vec2 lo = normalize(uSun.xz + 1e-4) * .07;
            float lit = fbm(cu + lo) * .82 + noise(cu * 3.1 + 5. + lo) * .25;
            float shadeK = smoothstep(-.06, .08, lit - dens);
            float body2 = smoothstep(.52, .75, dens);
            vec3 cc = mix(uCloud * 1.15, uCloudShade, clamp(shadeK * .8, 0., 1.));
            cc += uSunColor * pow(s, 8.) * .15 * (1. - body2);
            cc = mix(cc, mix(vec3(.5,.36,.52), vec3(1.2,.66,.38), 1. - shadeK + pow(s,6.)), uDusk*.75);
            cc = mix(cc, uHorizon, (1. - smoothstep(.02, .15, d.y)) * .4);
            c = mix(c, cc, cl*.92);
            // 高空淡淡的卷云
            float ci = smoothstep(.55, .85, noise(vec2(uv.x * .6, uv.y * 2.4) + 11.)) * smoothstep(.1, .4, d.y);
            c = mix(c, uCloud, ci * .18 * (1. - cl));
          }
          c = mix(c, uHorizon, (1. - smoothstep(0., .06, abs(d.y))) * .6);
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));n.renderOrder=-10,n.frustumCulled=!1,s.add(n);const i=(()=>{const g=new mn(2,2,220,220);g.rotateX(-Math.PI/2);const m=g.attributes.position,v=M=>{const _=Math.abs(M);return Math.sign(M)*(_*34+Math.pow(_,4)*386)};for(let M=0;M<m.count;M++)m.setXYZ(M,v(m.getX(M)),0,v(m.getZ(M)));return g.computeBoundingSphere(),g})(),r=`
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
  `,o=new se(i,new on({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime; varying vec3 vW;
      ${$c}
      ${r}
      void main(){
        vec4 w = modelMatrix*vec4(position,1.);
        float sd = shoreAt(w.xz).x;
        float amp = smoothstep(.6, 4., sd) * (1. - smoothstep(30., 70., length(w.xz)));
        w.y += swell(w.xz, uTime, sd).x * amp * .8;
        vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uMid, uDeep, uCloud;
      varying vec3 vW;
      ${lu}
      ${$c}
      ${r}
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
        // 近岸浪脊
        float fn = fbm(p*1.2 + uTime*.12);
        float rollPh = sd * .5 + uTime * .13 + fn * .5 + tongue(p) * .4;
        float roll = fract(rollPh);
        float rollM = (1. - smoothstep(.8, 3.4, sd)) * smoothstep(.05, .6, sd);
        float ridge = smoothstep(.55, .92, roll) * (1. - smoothstep(.92, 1., roll));
        vec2 outward = normalize(p + 1e-3);
        g += outward * (ridge - .3) * .25 * rollM;
        g *= mix(.3, 1., fade);
        g *= mix(.4, 1., smoothstep(0., 1.5, sd));
        vec3 N = normalize(vec3(-g.x, 1., -g.y));

        float dd = max(0., depth + (fbm(p*.3)-.5)*.12 * smoothstep(0., 1., sd));
        float trans = exp(-dd * 2.0);
        vec3 shallowC = mix(uShallow * vec3(1.08, 1.02, .9), uShallow, smoothstep(.05, .4, dd));
        vec3 body = mix(shallowC, uMid, smoothstep(.2, 1.2, dd));
        body = mix(body, uDeep, smoothstep(1.0, 3.2, dd));
        body = mix(body, uDeep*.85, smoothstep(18., 120., length(p)));
        body *= .94 + .12*noise(p*.08 + uTime*.02);
        vec3 L = normalize(uSun);
        body *= mix(vec3(1.), uSunColor, .16);
        // 浪峰透光
        float back = pow(max(dot(-V, normalize(vec3(L.x, .2, L.z))), 0.), 2.);
        float sss = smoothstep(.1, .9, crestH) * (.35 + .65 * back) + ridge * rollM * .6;
        body += mix(uShallow, uMid, .3) * sss * .28 * (1. - uDusk * .6);
        body *= .9 + .16 * smoothstep(-.8, .8, crestH) * fade;
        float ca = caustic(p + g * 2., uTime);
        body += uSunColor * ca * .22 * (1.-smoothstep(.1, 1.2, dd)) * (1. - smoothstep(8., 22., dist)) * (1.-uDusk*.7);

        float fres = .02 + .98*pow(1.-max(dot(N,V),0.), 5.);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y);
        vec3 skyc = mix(uHorizon, uTop, pow(smoothstep(0., .5, R.y), .55));
        float s = max(dot(R, L), 0.);
        skyc += uSunColor * pow(s, 10.) * .12;
        vec3 c = mix(body, skyc, clamp(fres*.65, 0., .6));
        float sparkle = smoothstep(.62, .86, sNoise(p*14. + uTime*1.8) * .6 + sNoise(p*31. - uTime*2.2) * .5);
        float glint = smoothstep(.96, .997, s) * sparkle;
        c += mix(vec3(1.,.92,.75), uSunColor, .5) * (glint*1.4 + pow(s, 120.)*.22);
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
          float band = exp(-(1.-az) / (width*.12));
          vec3 Nb = normalize(vec3(-g.x*3., 1., -g.y*3.));
          float rb = max(dot(reflect(-V, Nb), L), 0.);
          float sh1 = noise(vec2(p.x*2.5 + uTime*.6, p.y*5. - uTime*.4));
          float sh2 = noise(vec2(p.x*7. - uTime*.9, p.y*11. + uTime*.7));
          float glit = smoothstep(.45, .75, sh1*.6 + sh2*.5);
          float path = band * (.3 + 1.1*glit) + pow(rb, 24.)*.5;
          c = mix(c, c*vec3(1.,.8,.78), .6*uDusk);
          c += vec3(1.5, .75, .3) * path * uDusk * smoothstep(2., 12., dist);
          c += vec3(1., .5, .2) * exp(-(1.-az)/.03) * .08 * uDusk;
        }

        float alpha = 1. - trans * .8;
        alpha = max(alpha, fres * .9 * smoothstep(0., .3, sd));
        float tg = tongue(p);
        alpha *= smoothstep(-.05, .4, sd + tg * .3);

        // 有机泡沫：破碎的浪舌与消散的蕾丝
        float sw = swashAt(p);
        float lc = lace(p + g, uTime);
        float lc2 = lace(p * .55 + 11., uTime * .7);
        float breakup = smoothstep(.3, .62, fbm(p * .7 + vec2(uTime * .05, 0.)));
        float shoreBand = 1. - smoothstep(.0, .55 + fn*.7, sd + tg * .5);
        float edgeFoam = shoreBand * (.35 + .55 * max(lc, lc2*.7)) * (.65 + .35 * sw) * (.6 + .4 * fn);
        float crest = smoothstep(.84, .95, roll) * (1. - smoothstep(.95, 1., roll));
        float tail = smoothstep(.65, .93, roll) * (1. - smoothstep(.93, 1., roll));
        float foam = clamp(edgeFoam * .9 + (crest * .6 * (.5 + .6 * lc2) + tail * .45 * lc) * rollM * breakup, 0., 1.);
        // 远处浪尖零星白沫
        foam = max(foam, smoothstep(.75, 1., crestH) * lc2 * .25 * fade * smoothstep(4., 10., sd) * breakup);
        vec3 foamC = mix(vec3(1.,.99,.96), vec3(.98,.74,.58), uDusk);
        c = mix(c, foamC, foam*.85);
        alpha = max(alpha, foam * .9 * smoothstep(-.05, .15, sd));

        c = mix(c, uHorizon, smoothstep(70., 360., dist) * .9);
        gl_FragColor = vec4(c, clamp(alpha, 0., 1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.renderOrder=0,o.name="ocean",o.frustumCulled=!1,s.add(o);const a=new qc(16777215,2.5);a.castShadow=!0,a.shadow.mapSize.set(2048,2048);const l=a.shadow.camera;l.left=-16,l.right=16,l.top=16,l.bottom=-16,l.near=1,l.far=80,a.shadow.bias=-4e-4,a.shadow.normalBias=.02,a.shadow.radius=4,a.shadow.intensity=.88,s.add(a,a.target);const c=new x0(16777215,8947848,1.2);s.add(c),s.fog=new cl(16777215,50,260);const h=new qc(12574975,.35);s.add(h,h.target);let u="noon";function d(p){const x=Lf[p];u=p,e.uDusk.value=x.dusk||0,e.uSun.value.set(...x.sun).normalize(),e.uSunColor.value.set(x.sunColor),e.uTop.value.set(x.top),e.uHorizon.value.set(x.horizon),e.uCloud.value.set(x.cloud),e.uShallow.value.set(x.shallow),e.uMid.value.set(x.mid),e.uCloudShade.value.set(x.cloudShade),ea.uPaintFill.value.setRGB(...x.fill),e.uDeep.value.set(x.deep),Vn.uShoreSun.value.copy(e.uSun.value),Vn.uShoreSunC.value.set(x.sunColor),Vn.uShoreSky.value.set(x.horizon),Vn.uShoreDusk.value=x.dusk||0,a.color.set(x.sunColor),a.intensity=x.sunI,c.color.set(x.hemiSky),c.groundColor.set(x.hemiGround),c.intensity=x.hemiI,s.fog.color.set(x.horizon),h.color.set(x.hemiSky),h.intensity=x.dusk?.25:.3,h.position.set(-x.sun[0]*20,12,-x.sun[2]*20),t.toneMappingExposure=x.exposure}d("morning");function f(p,x,g){e.uTime.value=p,Vn.uShoreT.value=p,n.position.copy(x.position),a.target.position.set(g.x,0,g.z),a.position.copy(a.target.position).addScaledVector(e.uSun.value,35)}return{water:o,sky:n,sun:a,hemi:c,setTime:d,update:f,get time(){return u}}}const rr=new P;function kn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;rr.copy(t),rr[n]=0,rr.normalize();const c=.5*o/(o+a),h=1-rr.angleTo(s)/l;return Math.sign(rr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Tl extends Un{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new P,g=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[v+0]=kn(x,c,"z","y",r,n),f[v+1]=1-kn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-kn(x,c,"z","y",r,n),f[v+1]=1-kn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-kn(x,c,"x","z",r,t),f[v+1]=kn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-kn(x,c,"x","z",r,t),f[v+1]=1-kn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-kn(x,c,"x","y",r,t),f[v+1]=1-kn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=kn(x,c,"x","y",r,t),f[v+1]=1-kn(x,c,"y","x",r,e);break}}static fromJSON(t){return new Tl(t.width,t.height,t.depth,t.segments,t.radius)}}const Ye=640,sn=480;function gy(s){return()=>(s=s*16807%2147483647)/2147483647}const In=(s,t)=>{const e=parseInt(s.slice(1),16);return`rgba(${e>>16},${e>>8&255},${e&255},${t})`};function El(s){const t=document.createElement("canvas");t.width=Ye,t.height=sn;const e=t.getContext("2d"),n=gy(s);e.fillStyle="#f7f0e0",e.fillRect(0,0,Ye,sn),e.lineCap="round",e.lineJoin="round";function i(f,p,x,g,m,v=.18,M=5,_=.18){const S=Array.from({length:18},()=>1+(n()-.5)*_*2);for(let w=0;w<M;w++){const R=S.map((T,b)=>{const L=b/18*Math.PI*2,A=T*(.92+n()*.16);return[f+Math.cos(L)*x*A,p+Math.sin(L)*g*A]});e.beginPath();for(let T=0;T<=18;T++){const b=R[T%18],L=R[(T+1)%18],A=(b[0]+L[0])/2,U=(b[1]+L[1])/2;T===0?e.moveTo(A,U):e.quadraticCurveTo(b[0],b[1],A,U)}e.closePath(),e.fillStyle=In(m,v),e.fill(),e.strokeStyle=In(m,v*.7),e.lineWidth=1.5,e.stroke()}}function r(f,p,x,g,m=.85){const v=e.createLinearGradient(0,f,0,p);v.addColorStop(0,In(x,m)),v.addColorStop(1,In(g,m)),e.save(),e.beginPath(),e.rect(0,f,Ye,p-f),e.clip(),e.fillStyle=v,e.fillRect(0,f,Ye,p-f);for(let M=0;M<26;M++){const _=f+n()*(p-f);i(n()*Ye,_,50+n()*110,10+n()*26,n()<.5?x:g,.06,2,.3)}e.restore()}function o(f,p,x=.5,g=3,m=2){for(let v=0;v<g;v++)e.beginPath(),f.forEach(([M,_],y)=>{const S=M+(n()-.5)*m,w=_+(n()-.5)*m;y?e.lineTo(S,w):e.moveTo(S,w)}),e.closePath(),e.fillStyle=In(p,x),e.fill(),e.strokeStyle=In(p,Math.min(1,x+.1)),e.lineWidth=1.2,e.stroke()}function a(f,p,x,g,m,v,M,_,y=.7){e.strokeStyle=In(M,y),e.lineWidth=_,e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(x,g,m,v),e.stroke()}function l(f,p=.35,x=1.6){e.strokeStyle=In("#4a3a34",p),e.lineWidth=x,e.beginPath(),f.forEach(([g,m],v)=>v?e.lineTo(g+(n()-.5),m+(n()-.5)):e.moveTo(g,m)),e.stroke()}function c(f,p,x,g,m=.4){for(let v=0;v<g;v++){const M=n(),_=f+M*(p-f),y=n()*Ye,S=8+M*40*n()+6;a(y,_,y+S/2,_-2,y+S,_,x,1+M*2.2,m*(.5+n()*.5))}}function h(f,p,x,g="#ffffff",m=.22){for(let v=0;v<6;v++)i(f+(v-2.5)*26*x,p+Math.abs(v-2.5)*5*x-n()*8,34*x,18*x,g,m,3,.25)}function u(f,p,x,g="#4a3a40"){a(f-12*x,p,f-6*x,p-8*x,f,p,g,2.2*x,.7),a(f,p,f+6*x,p-8*x,f+12*x,p,g,2.2*x,.7)}function d(){const f=e.getImageData(0,0,Ye,sn),p=f.data;for(let m=0;m<sn;m++)for(let v=0;v<Ye;v++){const M=(m*Ye+v)*4,_=(n()-.5)*14+Math.sin(v*.9+m*.3)*2;p[M]+=_,p[M+1]+=_,p[M+2]+=_}e.putImageData(f,0,0);const x=e.createRadialGradient(Ye/2,sn/2,sn*.35,Ye/2,sn/2,Ye*.62);x.addColorStop(0,"rgba(247,240,224,0)"),x.addColorStop(1,"rgba(247,240,224,.15)"),e.fillStyle=x,e.fillRect(0,0,Ye,sn);const g=new ks(t);return g.colorSpace=Fe,g.anisotropy=8,g}return{g:e,r:n,blob:i,wash:r,poly:o,stroke:a,ink:l,ripples:c,cloud:h,gull:u,finish:d}}function xy(){const s=El(11),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=300;i(0,u,"#6f5fa8","#f58a3c",.95),n(430,280,260,90,"#ffcf70",.16,4),c(150,90,1.1,"#e7a0a8",.16),c(500,120,.9,"#f2b08a",.16),n(440,282,70,70,"#ffe6a0",.2,4,.05),t.fillStyle="#fff2c8",t.beginPath(),t.arc(440,284,42,Math.PI,0),t.fill(),i(u,sn,"#c07a78","#3a4a80",.95);for(let m=0;m<22;m++){const v=u+6+m*8,M=70-m*2.2+e()*20;o(440-M/2+(e()-.5)*16,v,440,v+1,440+M/2,v,"#ffd98a",3.5,.75-m*.025)}l(u+8,sn,"#f3c6a8",50,.35),r([[0,470],[0,350],[60,318],[120,296],[190,288],[250,298],[300,330],[330,370],[300,410],[200,440],[100,460]],"#5e4c60",.7,3,4),n(150,370,110,40,"#7a6270",.25,3),n(90,420,90,30,"#3e3450",.25,3),n(185,300,105,18,"#7f8f55",.45,4),o(300,400,220,440,60,465,"#f3c6a8",4,.5);const f=190,p=296,x=110,g=[[f-30,p],[f+30,p],[f+18,x],[f-18,x]];r(g,"#fbf1de",.85,2,1);for(const[m,v]of[[.18,.34],[.55,.71]]){const M=p+(x-p)*m,_=p+(x-p)*v,y=30-12*m,S=30-12*v;r([[f-y,M],[f+y,M],[f+S,_],[f-S,_]],"#c4503e",.75,2,1)}return r([[f-30,p],[f-8,p],[f-5,x],[f-18,x]],"#6a5a80",.22,2,1),a(g.concat([g[0]]),.4),r([[f-28,x],[f+28,x],[f+28,x-10],[f-28,x-10]],"#3e3a4a",.85,2,1),r([[f+12,x-26],[Ye,x-70],[Ye,x+10],[f+12,x-16]],"#ffe7a0",.16,2,0),n(f,x-22,46,40,"#ffd870",.2,4,.08),r([[f-15,x-10],[f+15,x-10],[f+15,x-36],[f-15,x-36]],"#ffe08a",.95,2,.5),a([[f,x-10],[f,x-36]],.5),r([[f-20,x-36],[f+20,x-36],[f,x-62]],"#b8443a",.85,2,1),r([[f-7,p],[f+7,p],[f+7,p-20],[f-7,p-20]],"#4a3a40",.8,1,.5),h(330,120,1.1),h(370,100,.8),h(300,90,.7),s.finish()}function vy(){const s=El(23),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=130;i(0,u,"#5fa8d4","#d8ecf0",.95),c(140,50,.9),c(480,70,.7),n(90,u+4,140,22,"#7fa89a",.35,3),n(560,u+6,110,16,"#8fb3a8",.3,3),i(u,sn,"#1f7f9a","#3fb8b0",1),n(320,330,300,110,"#2a9aa8",.12,3),l(u+6,sn,"#e8fbf6",70,.45),l(u+10,sn,"#2f7f96",30,.25);const d=[[120,390,1.5],[270,320,1.15],[385,268,.9],[470,230,.7],[535,204,.55],[585,186,.42]];for(const[x,g,m]of d){for(let v=1;v<=4;v++)t.strokeStyle=In("#ffffff",1-v*.15),t.lineWidth=(5-v*.7)*m+.8,t.beginPath(),t.ellipse(x,g,v*20*m,v*7*m,0,0,Math.PI*2),t.stroke(),t.strokeStyle=In("#145a70",.45),t.lineWidth=2*m,t.beginPath(),t.ellipse(x,g+2*m,v*20*m+2,v*7*m+1,0,.1,Math.PI-.1),t.stroke();for(let v=0;v<6;v++)t.fillStyle=In("#ffffff",.8),t.beginPath(),t.arc(x+(e()-.5)*30*m,g-e()*22*m,(1.5+e()*2)*m,0,7),t.fill()}t.setLineDash([6,8]);for(let x=0;x<d.length-1;x++){const[g,m,v]=d[x],[M,_]=d[x+1];o(g,m-4,(g+M)/2,Math.min(m,_)-80*v,M,_-4,"#fff6d8",3.2*v+.8,.95)}t.setLineDash([]);const[f,p]=[195,285];t.fillStyle="rgba(20,70,90,.35)",t.beginPath(),t.ellipse(f,352,26,7,0,0,7),t.fill(),t.fillStyle="#4f4c55",t.beginPath(),t.ellipse(f,p,30,12,-.18,0,7),t.fill(),o(f-18,p-3,f,p-11,f+18,p-8,"#b8b4c0",3,.8);for(let x=0;x<3;x++)o(f-70,p+30+x*10,f-50,p+14+x*10,f-36,p+6+x*10,"#ffffff",2.5,.7);r([[0,sn],[0,430],[90,440],[200,470],[260,sn]],"#e6cc98",.8,2,3);for(const[x,g]of[[40,456],[70,462],[55,448]])t.fillStyle=In("#6b6870",.9),t.beginPath(),t.ellipse(x,g,14,6,.1,0,7),t.fill(),o(x-8,g-3,x,g-5,x+8,g-3,"#c8c4c8",1.5,.7);return a([[0,u],[Ye,u]],.12,1.2),h(300,70,.9,"#3a5060"),s.finish()}function _y(){const s=El(37),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=230;i(0,u,"#4f9fd4","#e6f0ec",.95),c(380,70,1.2),c(560,130,.7),n(520,60,30,30,"#ffe7a0",.35,4,.05),i(u,420,"#2a78a8","#5cc0c8",1),l(u+6,370,"#f4fbf8",50,.45);const d=480,f=u+18;t.save(),t.translate(d,f),t.scale(1.5,1.5),t.translate(-d,-f),r([[d-26,f],[d+26,f],[d+18,f+10],[d-18,f+10]],"#8a4a3a",.9,2,.8),r([[d-2,f-4],[d-2,f-62],[d-26,f-6]],"#fffaf0",.95,2,.8),r([[d+3,f-4],[d+3,f-50],[d+24,f-6]],"#f2e6d0",.95,2,.8),a([[d,f],[d,f-64]],.6,1.8),o(d-20,f+16,d,f+18,d+20,f+16,"#ffffff",2,.6),t.restore(),t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,Ye,400),t.lineTo(Ye,sn),t.lineTo(0,sn),t.closePath();const p=t.createLinearGradient(0,300,0,sn);p.addColorStop(0,"#f0d49a"),p.addColorStop(1,"#cf9f62"),t.fillStyle=p,t.fill(),t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=6,t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,Ye,400),t.stroke();for(let g=0;g<40;g++){const m=e()*Ye,v=410+e()*70;o(m,v,m+8,v-1,m+16,v,"#b8925a",1.5,.3)}const x=(g,m,v,M,_)=>{const y=g+M,S=m-v;for(let w=0;w<24;w++){const R=w/24,T=(w+1)/24,b=N=>[g+M*N*N,m-v*N],[L,A]=b(R),[U,V]=b(T);t.strokeStyle=w%2?"#9a7048":"#86603c",t.lineWidth=(20-10*R)*_,t.beginPath(),t.moveTo(L,A),t.lineTo(U,V),t.stroke()}for(let w=0;w<8;w++){const R=-Math.PI+w/7*Math.PI,T=(95+e()*25)*_,b=y+Math.cos(R)*T,L=S+Math.sin(R)*T*.5+45*_,A=y+Math.cos(R)*T*.55,U=S-50*_+Math.sin(R)*20*_,V=w%2?"#3f8a4e":"#5aa05a";t.beginPath(),t.moveTo(y,S),t.quadraticCurveTo(A,U-16*_,b,L),t.quadraticCurveTo(A,U+14*_,y,S+4),t.fillStyle=In(V,.85),t.fill(),o(y,S,A,U,b,L,"#2f6a3e",2*_,.6)}for(const[w,R]of[[-6,8],[6,9],[0,14]])t.fillStyle="#6a4a2a",t.beginPath(),t.arc(y+w*_,S+R*_,6*_,0,7),t.fill()};n(150,410,110,16,"#a8845a",.2,3),x(110,410,290,70,1.15),x(230,400,190,50,.8),t.fillStyle="#e07a5a",t.beginPath();for(let g=0;g<10;g++){const m=g/10*Math.PI*2,v=g%2?5:12;t.lineTo(420+Math.cos(m)*v,445+Math.sin(m)*v*.7)}return t.fill(),h(330,150,.9,"#3a5060"),h(360,135,.7,"#3a5060"),s.finish()}const ja={sunsetLighthouse:xy,skippingStones:vy,palmBeach:_y};function Dr(s,t,e,n=[1,1]){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new ks(i);return r.colorSpace=Fe,r.wrapS=r.wrapT=bi,r.repeat.set(...n),r.anisotropy=4,r}let hu=7;const Ge=()=>(hu=hu*16807%2147483647)/2147483647;function uu(s,t){return Dr(512,512,(e,n,i)=>{for(let o=0;o<8;o++){const a=.88+Ge()*.2,l=new Ut(s).multiplyScalar(a);e.fillStyle="#"+l.getHexString(),e.fillRect(0,o*i/8,n,i/8);for(let c=0;c<40;c++){e.strokeStyle=`rgba(60,30,10,${.05+Ge()*.08})`,e.lineWidth=1+Ge()*2;const h=o*i/8+Ge()*i/8;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+4,n*.6,h-4,n,h),e.stroke()}e.fillStyle="rgba(50,25,10,.45)",e.fillRect(0,o*i/8,n,2),e.fillRect(Ge()*n,o*i/8,2,i/8)}},t)}const De=(s,t={})=>new Xe({color:s,roughness:.85,metalness:0,...t});function Qt(s,t,e,n,i,r,o,a,l=0){const c=l>0?new Tl(t,e,n,3,Math.min(l,t/2,e/2,n/2)):new Un(t,e,n),h=new se(c,i);return h.position.set(r,o,a),h.castShadow=h.receiveShadow=!0,s.add(h),h}function yy(s,t,e){const n=new An(1,40,24),i=n.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r);const c=Math.sign(o)*Math.pow(Math.abs(o),.45),h=Math.sign(l)*Math.pow(Math.abs(l),.45);i.setXYZ(r,c*s/2,a*t/2*(1-.25*Math.abs(o)*Math.abs(l)),h*e/2)}return n.computeVertexNormals(),n}function or(s,t,e){return Dr(512,512,(n,i,r)=>{t&&(n.translate(i,0),n.rotate(Math.PI/2));const o=6,a=r/o;for(let l=0;l<o;l++){const c=new Ut(s).multiplyScalar(.82+Ge()*.3),h=n.createLinearGradient(0,l*a,0,(l+1)*a);h.addColorStop(0,"#"+c.clone().multiplyScalar(1.12).getHexString()),h.addColorStop(.5,"#"+c.getHexString()),h.addColorStop(1,"#"+c.clone().multiplyScalar(.72).getHexString()),n.fillStyle=h,n.fillRect(0,l*a,i,a);for(let u=0;u<70;u++){n.strokeStyle=Ge()<.7?`rgba(40,20,8,${.08+Ge()*.14})`:`rgba(255,220,170,${.04+Ge()*.06})`,n.lineWidth=1+Ge()*2.5;const d=l*a+Ge()*a;n.beginPath(),n.moveTo(0,d),n.bezierCurveTo(i*.3,d+6,i*.6,d-6,i,d+2),n.stroke()}if(Ge()<.7){const u=Ge()*i,d=l*a+a*(.3+Ge()*.4);for(let f=4;f>0;f--)n.strokeStyle="rgba(40,20,8,.25)",n.lineWidth=1.5,n.beginPath(),n.ellipse(u,d,f*5,f*2.2,0,0,7),n.stroke()}n.fillStyle="rgba(25,12,4,.7)",n.fillRect(0,l*a,i,4),n.fillStyle="rgba(255,220,170,.12)",n.fillRect(0,l*a+4,i,2)}},e)}function My(s){return Dr(512,256,(t,e,n)=>{t.fillStyle="#4a443c",t.fillRect(0,0,e,n);const i=3,r=n/i;for(let o=0;o<i;o++){let a=-Ge()*40;for(;a<e;){const l=60+Ge()*50,c=120+Ge()*40,h=a+l/2,u=o*r+r/2,d=t.createRadialGradient(h-l*.15,u-r*.2,2,h,u,l*.6);d.addColorStop(0,`rgb(${c+30},${c+22},${c+8})`),d.addColorStop(1,`rgb(${c-35},${c-40},${c-46})`),t.fillStyle=d,t.beginPath(),t.roundRect(a+3,o*r+3,l-6,r-6,16+Ge()*10),t.fill();for(let f=0;f<12;f++)t.fillStyle="rgba(40,35,30,.15)",t.fillRect(a+8+Ge()*(l-16),o*r+8+Ge()*(r-16),3,3);a+=l}}},s)}function Ka(s,t,e,n,i){const r=[s,t],o=[e,n];for(const h of i){for(const u of[h.u0,h.u1])u>s&&u<t&&r.push(u);for(const u of[h.v0,h.v1])u>e&&u<n&&o.push(u)}const a=[...new Set(r)].sort((h,u)=>h-u),l=[...new Set(o)].sort((h,u)=>h-u),c=[];for(let h=0;h<l.length-1;h++){let u=null;for(let d=0;d<=a.length-1;d++){const f=(a[d]+a[d+1])/2,p=(l[h]+l[h+1])/2,x=d<a.length-1&&!i.some(g=>f>g.u0&&f<g.u1&&p>g.v0&&p<g.v1);x&&u===null&&(u=a[d]),!x&&u!==null&&(c.push([u,a[d],l[h],l[h+1]]),u=null)}}return c}function $a(s,t,e,n,i,r,o,a,l=2.4,c=1.6){const h=new Un(e-t,i-n,r);h.translate((t+e)/2,(n+i)/2,o);const u=h.attributes.position,d=h.attributes.uv;for(let p=0;p<u.count;p++)d.setXY(p,u.getX(p)/l,u.getY(p)/c);const f=new se(h,a);return f.castShadow=f.receiveShadow=!0,s.add(f),f}function Sy(s,t){const{width:e,depth:n,height:i}=Le.cabin,r=Q_,o=q=>r-(r-i)*Math.abs(q)/(e/2),a=new me;a.name="cabinInterior",a.position.set(Ln.x,Ln.y,Ln.z),t.holder.add(a);const l=t.yaw,c=De(16777215,{map:uu(10120260,[1.5,1.5])}),h=De(6175522),u=De(16777215,{map:or(5913122,!1,[1,1])}),d=De(16777215,{map:uu(10119746,[1,1])}),f=De(16051938,{roughness:.95}),p=De(16777215,{map:or(9068090,!1,[1,1]),roughness:.9}),x=De(16777215,{map:My([1,1]),roughness:1});Qt(a,e+.06,.1,n+.06,c,0,-.05,0);const g=new me;a.add(g);const m=.5,v=ey,M=(q,nt,xt,Ht,St,yt=[])=>{const vt=new me;vt.position.set(nt,0,xt),vt.rotation.y=Ht,g.add(vt),vt.updateMatrix();const ie=vt.matrix.clone().invert(),fe=St.map(ae=>{const Xt=new P(ae.ix,ae.iy,ae.iz).applyMatrix4(ie);return{u0:Xt.x-ae.w/2,u1:Xt.x+ae.w/2,v0:Xt.y-ae.h/2,v1:Xt.y+ae.h/2}});for(const[ae,Xt,Me,de]of Ka(-q/2,q/2,m,i,fe))$a(vt,ae,Xt,Me,de,.03,-.015,p);const xe=fe.slice(fe.length-yt.length);for(const[ae,Xt,Me,de]of Ka(-q/2,q/2,0,m,xe))$a(vt,ae,Xt,Me,de,.06,0,x,1.1,m),Qt(vt,Xt-ae,.05,.07,h,(ae+Xt)/2,m+.025,.01);return Qt(vt,q,.12,.1,u,0,i-.06,.02),vt};M(e+.06,0,-n/2,0,[]);const _={x0:sr.x0-Ln.x,x1:sr.x1-Ln.x,y0:sr.y0-Ln.y,y1:sr.y1-Ln.y,z:sr.z-Ln.z},y={ix:(_.x0+_.x1)/2,iy:_.y1/2,iz:n/2,w:_.x1-_.x0,h:_.y1};M(e+.06,0,n/2,Math.PI,[v.front,y],[y]),M(n,-e/2,0,Math.PI/2,[v.left]),M(n,e/2,0,-Math.PI/2,[v.right]);for(const q of[-1,1])for(const nt of[-1,1])Qt(a,.12,i,.12,u,q*(e/2-.05),i/2,nt*(n/2-.05));const S=De(16777215,{map:or(9068090,!0,[1,1]),roughness:.9});for(const q of[-1,1]){const nt=new Fr;if(nt.moveTo(-e/2-.03,i),nt.lineTo(e/2+.03,i),nt.lineTo(0,r+.03),nt.closePath(),q>0){const vt=v.attic,ie=new Go;ie.moveTo(vt.ix-vt.w/2,vt.iy-vt.h/2),ie.lineTo(vt.ix-vt.w/2,vt.iy+vt.h/2),ie.lineTo(vt.ix+vt.w/2,vt.iy+vt.h/2),ie.lineTo(vt.ix+vt.w/2,vt.iy-vt.h/2),ie.closePath(),nt.holes.push(ie)}const xt=new Jo(nt,{depth:.03,bevelEnabled:!1}),Ht=xt.attributes.position,St=xt.attributes.uv;for(let vt=0;vt<Ht.count;vt++)St.setXY(vt,Ht.getX(vt)/2.4,Ht.getY(vt)/1.6);const yt=new se(xt,S);yt.position.z=q<0?-n/2-.03:n/2,yt.receiveShadow=!0,yt.castShadow=!0,g.add(yt)}const w=Math.atan2(r-i,e/2),R=Math.hypot(e/2,r-i),T=De(16777215,{map:or(8016434,!1,[n/2,1.6]),roughness:.95});for(const q of[-1,1]){const nt=Qt(a,R+.06,.04,n+.06,T,q*e/4,(i+r)/2+.02,0);nt.rotation.z=-q*w;for(let Ht=0;Ht<=5;Ht++){const St=-n/2+.15+Ht*(n-.3)/5,yt=Qt(a,R,.11,.08,u,q*(e/4-Math.sin(w)*.06),(i+r)/2-Math.cos(w)*.06,St);yt.rotation.z=-q*w}const xt=Qt(a,.08,.1,n,u,q*e/4,(i+r)/2-.13,0);xt.rotation.z=-q*w}Qt(a,.14,.16,n,u,0,r-.1,0);for(const q of[-.8,.5]){const nt=i+.55,xt=e*(r-nt)/(r-i);Qt(a,xt,.1,.1,u,0,nt,q),Qt(a,.08,r-nt-.08,.08,u,0,(r+nt)/2,q)}const b=zr(),L=new Fn({color:14676735,transparent:!0,opacity:.14,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.05,specularIntensity:1,reflectivity:.6,side:Ne,depthWrite:!1,envMapIntensity:1.2}),A=De(7227948),U={},V=q=>{const nt=new me,xt=q.wall==="front"?Math.PI:q.wall==="left"?Math.PI/2:-Math.PI/2,Ht=q.wall==="front"?q.ix:q.wall==="left"?-e/2:e/2,St=q.wall==="front"?n/2:q.iz;nt.position.set(Ht,q.iy,St),nt.rotation.y=xt,a.add(nt);const yt=q.wall==="front"?q.iz-n/2:q.wall==="left"?-e/2-q.ix:q.ix-e/2,{w:vt,h:ie}=q,fe=.025,xe=yt+.02,ae=-yt/2;Qt(nt,vt+fe*2,fe,xe,A,0,ie/2+fe/2,ae),Qt(nt,vt+fe*2,fe,xe,A,0,-ie/2-fe/2,ae);for(const de of[-1,1])Qt(nt,fe,ie,xe,A,de*(vt/2+fe/2),0,ae);Qt(nt,vt+.12,.06,.05,h,0,ie/2+.03,.025),Qt(nt,vt+.18,.05,.12,h,0,-ie/2-.025,.05);for(const de of[-1,1])Qt(nt,.06,ie,.05,h,de*(vt/2+.03),0,.025);const Xt=-yt+.015;Qt(nt,.035,ie,.035,h,0,0,Xt),Qt(nt,vt,.035,.035,h,0,0,Xt);const Me=new se(new mn(vt,ie),L);return Me.position.z=Xt,Me.renderOrder=3,nt.add(Me),U[q.name]=nt,nt};for(const q of Object.values(v))q.name!=="door"&&V(q);const N=Ef-Ln.x,B=_.x1-_.x0,k=_.y1,D=new me;D.position.set(N,0,n/2),D.rotation.y=Math.PI,a.add(D);const X=_.z-n/2+.03;for(const q of[-1,1])Qt(D,.08,k+.08,.1,h,q*(B/2+.04),(k+.08)/2,.04),Qt(D,.08,k+.04,X,A,q*(B/2+.035),(k+.04)/2,-X/2+.01);Qt(D,B+.16,.08,.1,h,0,k+.04,.04),Qt(D,B+.1,.06,X,A,0,k+.025,-X/2+.01),Qt(D,B,.04,X+.04,h,0,-.02,-X/2);const tt=new me;tt.position.set(_.x1,0,_.z-.03),a.add(tt);const ot=new me;ot.position.set(-_.x1,0,-(_.z-.03)),tt.add(ot);const ct=new me;ct.position.set(N,0,_.z-.06),ct.rotation.y=Math.PI,ot.add(ct);const mt=v.door,Pt=-(mt.ix-N),Gt=[{u0:Pt-mt.w/2,u1:Pt+mt.w/2,v0:mt.iy-mt.h/2,v1:mt.iy+mt.h/2}],st=De(16777215,{map:or(8015404,!0,[1,1])});for(const[q,nt,xt,Ht]of Ka(-B/2-.01,B/2+.01,_.y0,k+.01,Gt))$a(ct,q,nt,xt,Ht,.05,-.025,st,1.2,1.6);Qt(D,B,_.y0+.01,X,h,0,_.y0/2-.005,-X/2+.01);for(const q of[.35,.85])Qt(ct,B-.12,.06,.03,h,0,q,.015);Qt(ct,.04,.12,.05,De(3814448,{metalness:.4,roughness:.5}),.26,.8,.03);const lt=new me;lt.position.set(mt.ix,mt.iy,_.z-.03),ot.add(lt),Qt(lt,.03,mt.h,.05,h,0,0,0),Qt(lt,mt.w,.03,.05,h,0,0,0);const At=new se(new mn(mt.w,mt.h),L);At.renderOrder=3,lt.add(At),U.door=lt;const kt=t.inner.getObjectByName("cabin_door");kt&&(a.updateMatrixWorld(!0),ot.attach(kt));let Ot=0;const he=q=>{Ot=q,tt.rotation.y=-q*1.65};Qt(a,.8,.015,.4,De(9071176,{roughness:1}),N,.008,n/2-.3).castShadow=!1;const ue=new se(new mn(1,.9).rotateX(-Math.PI/2),new Nn({map:b,color:16763008,transparent:!0,opacity:.25,blending:Mn,depthWrite:!1}));ue.position.set(v.front.ix-.1,.02,n/2-.9),ue.renderOrder=4,a.add(ue);const F=Dr(512,360,(q,nt,xt)=>{q.fillStyle="#b9604a",q.fillRect(0,0,nt,xt),["#e9d3a8","#4f7f8a","#e9d3a8","#d9a24a"].forEach((St,yt)=>{q.strokeStyle=St,q.lineWidth=yt%2?12:8,q.strokeRect(16+yt*16,16+yt*16,nt-32-yt*32,xt-32-yt*32)});for(let St=0;St<5;St++){const yt=120+St*68,vt=xt/2;q.fillStyle=St%2?"#4f7f8a":"#e9d3a8",q.beginPath(),q.moveTo(yt,vt-46),q.lineTo(yt+30,vt),q.lineTo(yt,vt+46),q.lineTo(yt-30,vt),q.fill(),q.fillStyle="#d9a24a",q.beginPath(),q.arc(yt,vt,9,0,7),q.fill()}for(let St=0;St<xt;St+=3)q.fillStyle=`rgba(40,20,10,${.06+Ge()*.08})`,q.fillRect(0,St,nt,1.5);for(let St=0;St<nt;St+=4)q.fillStyle="rgba(255,240,220,.06)",q.fillRect(St,0,2,xt)}),gt=-.15,ft=.75;Qt(a,1.2,.012,.84,De(16777215,{map:F,roughness:1}),gt,.006,ft);const O=De(15720640,{roughness:1});for(const q of[-1,1])for(let nt=0;nt<15;nt++)Qt(a,.05,.006,.015,O,gt+q*.625,.003,ft-.39+nt*.055).castShadow=!1;const z=Le.bed,K=new me;K.position.set(e/2-z.width/2-.08,0,-n/2+z.length/2+.08),a.add(K);const J=z.mattressTop;for(const q of[-1,1])for(const nt of[-1,1]){const xt=nt<0?1:.55;Qt(K,.07,xt,.07,h,q*(z.width/2-.035),xt/2,nt*(z.length/2-.035),.01)}Qt(K,z.width-.04,.1,z.length-.04,d,0,.22,0),Qt(K,z.width-.1,.55,.04,d,0,.68,-z.length/2+.035,.01),Qt(K,z.width-.1,.2,.04,d,0,.42,z.length/2-.035,.01);const Q=Qt(K,z.width-.08,J-.27,z.length-.12,f,0,(J+.27)/2,0,.05),_t=new se(yy(.68,.13,.4),De(16775920,{roughness:1}));_t.position.set(0,J+.06,-z.length/2+.3),_t.castShadow=_t.receiveShadow=!0,K.add(_t);const It=Dr(256,256,(q,nt,xt)=>{const St=nt/8;for(let yt=0;yt<8;yt++)for(let vt=0;vt<8;vt++)q.fillStyle=(yt+vt)%2?"#efe4cc":"#c9705c",q.fillRect(yt*St,vt*St,St,St),(yt+vt)%2===0&&(q.fillStyle="rgba(255,240,220,.25)",q.fillRect(yt*St+St*.4,vt*St,St*.2,St),q.fillRect(yt*St,vt*St+St*.4,St,St*.2))},[1.5,2.2]),I=De(16777215,{map:It,roughness:1,side:Ne}),E=48,$=64,et=new mn(1,1,E,$);et.rotateX(-Math.PI/2);const ut=new se(et,I);ut.castShadow=ut.receiveShadow=!0,ut.frustumCulled=!1,K.add(ut);const at=Float32Array.from(et.attributes.position.array),Rt=It.clone();Rt.repeat.set(1.2,.6),Rt.needsUpdate=!0;const Ct=Qt(K,z.width-.12,.1,.42,De(16777215,{map:Rt,roughness:1}),0,J+.05,z.length/2-.32,.04),qt=Float32Array.from(et.attributes.uv.array);function Yt(q,nt,xt){const Ht=et.attributes.position,St=et.attributes.uv,yt=z.width/2-.02;for(let vt=0;vt<Ht.count;vt++){const ie=at[vt*3],fe=at[vt*3+2],xe=ie*2*yt,ae=nt+(fe+.5)*(xt-nt),Xt=.012*Math.sin(xe*9+ae*5)*.5+.006*Math.sin(ae*17+xe*3);let Me=Math.max(J+.04,q(xe,ae))+Xt+.012;const de=Math.max(0,(Math.abs(ie)-.43)/.07);Me-=de*de*.14;const un=Math.max(0,(fe-.46)/.04);Me-=un*.06,Ht.setXYZ(vt,xe,Me,ae),St.setXY(vt,qt[vt*2]+Math.sign(ie)*de*de*.14/(2*yt),qt[vt*2+1]-un*.06/(xt-nt))}St.needsUpdate=!0,Ht.needsUpdate=!0,et.computeVertexNormals(),ut.visible=!0,Ct.visible=!1}function bt(){ut.visible=!1,Ct.visible=!0}bt();const Dt=-1,Kt=new me;Kt.position.set(K.position.x+Dt*(z.width/2+.32),0,-n/2+.32),a.add(Kt),Qt(Kt,.5,.5,.46,d,0,.25,0,.015),Qt(Kt,.54,.04,.5,h,0,.52,0,.01),Qt(Kt,.4,.14,.02,h,0,.36,.235);const $t=new P(Kt.position.x,.54,Kt.position.z),Ft=new P(K.position.x+Dt*(z.width/2+.3),0,K.position.z+.55),Zt=Le.desk,W=new me;W.position.set(-e/2+Zt.depth/2+.06,0,v.left.iz-.25),W.rotation.y=Math.PI/2,a.add(W),Qt(W,Zt.width,.04,Zt.depth,d,0,Zt.height-.02,0,.01);for(const q of[-1,1])for(const nt of[-1,1])Qt(W,.045,Zt.height-.04,.045,h,q*(Zt.width/2-.045),(Zt.height-.04)/2,nt*(Zt.depth/2-.045));Qt(W,.26,.035,.19,De(5208714),.28,Zt.height+.018,-.06,.005),Qt(W,.21,.028,.16,De(12082248),.27,Zt.height+.05,-.06,.005);const wt=-.33,Lt=new se(new rn(.06,.08,.03,16),h);Lt.position.set(wt,Zt.height+.015,-.1),W.add(Lt);const Wt=new se(new rn(.012,.012,.24,8),h);Wt.position.set(wt,Zt.height+.14,-.1),W.add(Wt);const Mt=De(16178346,{emissive:16758880,emissiveIntensity:1.4,side:Ne}),dt=new se(new rn(.07,.11,.14,20,1,!0),Mt);dt.position.set(wt,Zt.height+.3,-.1),W.add(dt);const Nt=Le.chair,ee=new me;ee.position.set(W.position.x+Zt.depth/2+.3,0,W.position.z),ee.rotation.y=-Math.PI/2,a.add(ee),Qt(ee,Nt.width,.035,Nt.depth,d,0,Nt.seat-.0175,0,.01);for(const q of[-1,1])for(const nt of[-1,1]){const xt=nt<0?Nt.back:Nt.seat-.035;Qt(ee,.035,xt,.035,h,q*(Nt.width/2-.025),xt/2,nt*(Nt.depth/2-.025))}Qt(ee,Nt.width-.04,.1,.03,d,0,Nt.back-.07,-Nt.depth/2+.025,.01),Qt(ee,Nt.width-.04,.07,.03,d,0,Nt.seat+.12,-Nt.depth/2+.025,.01);const H=new me;H.position.set(-e/2+.62,0,-n/2+.2),a.add(H),Qt(H,.7,1,.03,d,0,.5,-.135);for(const q of[-1,1])Qt(H,.04,1,.3,d,q*.33,.5,0);for(let q=0;q<4;q++)Qt(H,.7,.04,.3,d,0,.04+q*.31,0);for(let q=0;q<3;q++)for(let nt=0;nt<5;nt++){const xt=.18+Ge()*.07;Qt(H,.07,xt,.2,De([9194044,5074810,13214282,6257226][(nt+q)%4]),-.22+nt*.1,.06+q*.31+xt/2,0)}const G=new me;G.position.set(v.front.ix+.05,0,n/2-.27),a.add(G),Qt(G,.8,.42,.4,d,0,.21,0,.015),Qt(G,.84,.04,.44,h,0,.44,0,.01);const Z=new se(new rn(.1,.08,.16,16),De(12085832));Z.position.set(G.position.x+.22,.54,G.position.z),a.add(Z);const ht=De(6130250);for(let q=0;q<7;q++){const nt=new se(new An(.08,10,8),ht),xt=q*.9;nt.scale.set(.5,1.6,.3),nt.position.set(Z.position.x+Math.cos(xt)*.05,.72+q%3*.04,Z.position.z+Math.sin(xt)*.05),nt.rotation.set(Math.sin(xt)*.5,xt,Math.cos(xt)*.5),a.add(nt)}const pt=new Mi(new Ni({map:b,color:16756816,transparent:!0,opacity:.55,blending:Mn,depthWrite:!1}));pt.position.set(wt,Zt.height+.28,-.1),pt.scale.setScalar(.6),W.add(pt);const zt=new me;zt.position.set(Kt.position.x,1.2,-n/2),a.add(zt),Qt(zt,.1,.16,.03,h,0,0,.015,.01),Qt(zt,.025,.025,.16,h,0,0,.09);const Jt=new se(new rn(.07,.11,.14,20,1,!0),Mt);Jt.position.set(0,.06,.18),zt.add(Jt);const re=new Mi(pt.material);re.position.set(0,.05,.22),re.scale.setScalar(.7),zt.add(re);const jt=new me;jt.position.set(0,i+.55,.5),a.add(jt),Qt(jt,.015,.4,.015,h,0,-.22,0);const ze=new se(new rn(.08,.18,.16,20,1,!0),Mt);ze.position.y=-.48,jt.add(ze);const we=new Mi(pt.material);we.position.y=-.52,we.scale.setScalar(.8),jt.add(we);const Se=(q,nt,xt,Ht,St,yt,vt)=>{const ie=vt(),fe=new me;fe.position.set(q,nt,xt),fe.rotation.y=Ht,a.add(fe),Qt(fe,St+.08,yt+.08,.04,h,0,0,.02,.01),Qt(fe,St,yt,.01,De(16183264),0,0,.042);const xe=new se(new mn(St-.1,yt-.1),De(16777215,{map:ie,emissive:16777215,emissiveMap:ie,emissiveIntensity:.18,roughness:.9}));xe.position.z=.049,fe.add(xe)};Se(K.position.x,1.55,-n/2,0,.8,.62,ja.sunsetLighthouse),Se(H.position.x,1.55,-n/2,0,.76,.58,ja.palmBeach),Se(e/2,1.45,-n/2+.62,-Math.PI/2,.7,.54,ja.skippingStones);const Be=new Es(16765600,7,4.2,1.2);Be.position.set(0,i-.15,.3),a.add(Be);const Ve=new Es(16763024,3,3.2,1.3);Ve.position.set(.3,1.5,-1),a.add(Ve);const Ze=new Es(16758880,2.2,2.4,1.5);Ze.position.set(W.position.x+.1,Zt.height+.35,W.position.z-wt),a.add(Ze),a.updateMatrixWorld(!0);const Je=a.matrixWorld.clone(),Qe=Je.clone().invert(),an=a.getWorldPosition(new P),tn=q=>q.clone().applyMatrix4(Je),Yn=new P,C=q=>Yn.copy(q).applyMatrix4(Qe),Y=[{x:K.position.x,z:K.position.z,hx:z.width/2,hz:z.length/2},{x:Kt.position.x,z:Kt.position.z,hx:.27,hz:.25},{x:W.position.x,z:W.position.z,hx:Zt.depth/2,hz:Zt.width/2},{x:ee.position.x,z:ee.position.z,hx:Nt.depth/2,hz:Nt.width/2},{x:H.position.x,z:H.position.z,hx:.35,hz:.16},{x:G.position.x,z:G.position.z,hx:.42,hz:.22}],it=new P;function rt(q,nt,xt,Ht){const St=C(it.set(xt,an.y,Ht)),yt=Le.child.radius;return Math.abs(St.x)>e/2-yt-.05||Math.abs(St.z)>n/2-yt-.06?!1:!Y.some(vt=>Math.abs(St.x-vt.x)<vt.hx+yt&&Math.abs(St.z-vt.z)<vt.hz+yt)}function j(q){const nt=C(q);nt.x=ce.clamp(nt.x,-e/2+.16,e/2-.16),nt.z=ce.clamp(nt.z,-n/2+.16,n/2-.16);const xt=Math.min(i+.3,o(nt.x)-.3);return nt.y=ce.clamp(nt.y,.25,Math.max(i-.25,xt)),q.copy(nt).applyMatrix4(Je)}function Tt(q){const nt=q==="dusk";Be.intensity=nt?9:7,Ve.intensity=nt?4:3,ue.visible=!nt}return{room:a,bed:K,mattress:Q,pillow:_t,quilt:ut,chair:ee,desk:W,nightstand:Kt,bedSide:Dt,chairSide:.5,yaw:l,windows:U,glassM:L,toWorld:tn,toLocal:q=>q.clone().applyMatrix4(Qe),setTime:Tt,drapeQuilt:Yt,foldQuilt:bt,canWalk:rt,clampCamera:j,jumpV:3.6,setDoor:he,get doorOpen(){return Ot},getTerrainHeight:()=>an.y,hatAnchor:tn($t),sandalAnchor:tn(Ft),entry:tn(new P(N+.15,0,n/2-.8)),exit:tn(new P(N,0,n/2-.3))}}const So=["Root","Pelvis","Spine","Chest","Neck","Head","UpperArmL","ForearmL","HandL","UpperArmR","ForearmR","HandR","ThighL","ShinL","FootL","ThighR","ShinR","FootR"],Za=new Ce,by=new Ce,wy=new P(0,1,0),Ty=new hn,Ey=new P,Uo={slope:.3136,offset:.791,cut:-.008};function Ay(s,t,e){return t>Uo.slope*e+Uo.offset+Uo.cut||t>.72&&Math.hypot(s,e)>.165}class fu{constructor(t){this.model=t.scene,this.model.scale.setScalar(Le.child.modelScale),this.bones={},this.meshes=[],this.model.traverse(n=>{if(n.isBone&&(this.bones[n.name]=n),n.isSkinnedMesh&&n.name==="HairCrown"){this.crown=n,n.visible=!1,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;return}n.isSkinnedMesh&&(this.meshes.push(n),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1)});for(const n of So)if(!this.bones[n])throw new Error("缺少骨骼 "+n);this.body=this.meshes.reduce((n,i)=>n.geometry.attributes.position.count>i.geometry.attributes.position.count?n:i),this.model.updateMatrixWorld(!0);const e=this.model.getWorldQuaternion(new Ce).invert();this.rest={};for(const n of So){const i=this.bones[n],r=i.getWorldQuaternion(new Ce).premultiply(e);this.rest[n]={q:i.quaternion.clone(),p:i.position.clone(),s:i.scale.clone(),w:r,wi:r.clone().invert()}}this.restPos={};for(const n of So)this.restPos[n]=this.bones[n].getWorldPosition(new P);this.clips=Object.fromEntries(t.animations.map(n=>[n.name,n])),this.splitHat(),this.buildSamples()}splitHat(){const t=this.body.geometry,e=t.attributes.position,n=t.index.array,i=[],r=[],o=new Set(this.crown?.userData.hide||[]);for(let a=0;a<n.length;a+=3){let l=0,c=0,h=0;for(let u=0;u<3;u++){const d=n[a+u];l+=e.getX(d),c+=e.getY(d),h+=e.getZ(d)}Ay(l/3,c/3,h/3)?i.push(n[a],n[a+1],n[a+2]):o.has(a/3)||r.push(n[a],n[a+1],n[a+2])}this.fullIndex=t.index,this.hatlessIndex=new Ie(new n.constructor(r),1),this.hatTris=i,this.bodyVerts=new Set(r)}setHat(t){this.body.geometry.setIndex(t?this.fullIndex:this.hatlessIndex),this.crown&&(this.crown.visible=!t)}buildSamples(){this.samples=[];for(const t of this.meshes){const e=t.geometry,n=e.attributes.skinIndex,i=e.attributes.skinWeight,r=Math.max(1,Math.floor(e.attributes.position.count/2500));for(let o=0;o<e.attributes.position.count;o+=r){let a=0,l=-1;for(let h=0;h<4;h++){const u=i.getComponent(o,h);u>l&&(l=u,a=n.getComponent(o,h))}const c=t===this.body&&!this.bodyVerts.has(o);this.samples.push({m:t,i:o,bone:t.skeleton.bones[a].name,hat:c})}}}points(t=null,e=!0){this.model.updateMatrixWorld(!0);for(const i of this.meshes)i.skeleton.update();const n=[];for(const i of this.samples){if(i.hat&&!e||t&&!t(i.bone))continue;const r=new P;i.m.getVertexPosition(i.i,r),i.m.localToWorld(r),r.bone=i.bone,n.push(r)}if(!e&&this.crown&&(!t||t("Head"))){const i=this.crown.geometry.attributes.position;this.crown.skeleton.update();for(let r=0;r<i.count;r+=23){const o=new P;this.crown.getVertexPosition(r,o),this.crown.localToWorld(o),o.bone="Head",n.push(o)}}return n}reset(){for(const t of So){const e=this.bones[t],n=this.rest[t];e.quaternion.copy(n.q),e.position.copy(n.p),e.scale.copy(n.s)}}rot(t,e=0,n=0,i=0,r=0){if(!e&&!n&&!i&&!r)return;const o=this.rest[t];Za.setFromEuler(Ty.set(e,n,i,"YXZ")),r&&Za.multiply(by.setFromAxisAngle(wy,r));const a=o.wi.clone().multiply(Za).multiply(o.w);this.bones[t].quaternion.multiply(a)}pelvisOffset(t,e,n){const i=Le.child.modelScale;this.bones.Pelvis.position.copy(this.rest.Pelvis.p).add(Ey.set(t/i,e/i,n/i))}applyPose(t){if(this.reset(),!!t)for(const[e,n]of Object.entries(t))e==="offset"?this.pelvisOffset(...n):this.rot(e,n[0],n[1],n[2],n[3]||0)}bonePos(t,e=new P){return this.bones[t].getWorldPosition(e)}}function ii(s,t,e){const n={};for(const i of new Set([...Object.keys(s),...Object.keys(t)])){const r=s[i]||[0,0,0],o=t[i]||[0,0,0];n[i]=[r[0]+(o[0]-r[0])*e,r[1]+(o[1]-r[1])*e,r[2]+(o[2]-r[2])*e],(r[3]||o[3])&&(n[i][3]=(r[3]||0)+((o[3]||0)-(r[3]||0))*e)}return n}function We(s,t,e=0,n=0,i=0){return s[t+"L"]=[e,n,i],s[t+"R"]=[e,-n,-i],s}function If(s){s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>",pe.lights_physical_fragment.replace("float specularIntensityFactor = specularIntensity;","float specularIntensityFactor = specularIntensity * texelRoughness.r;").replace("material.sheenColor = sheenColor;","material.sheenColor = sheenColor * texelRoughness.b * mix(vec3(1.0), diffuseColor.rgb * 1.6, 0.55);"))}function du(s,{sheen:t=15905946,sheenRoughness:e=.88,normal:n=.45}={}){const i=new Fn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:1,metalness:0,specularIntensity:1,clearcoat:0,sheen:1,sheenRoughness:e,sheenColor:new Ut(t),envMapIntensity:.28,side:s.side,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest});return i.normalScale.set(n,n),i.map&&(i.map.anisotropy=4),i.onBeforeCompile=If,i.customProgramCacheKey=()=>"boy-matte-v7",i}function pu(s){const t=s.clone();return t.onBeforeCompile=If,t.customProgramCacheKey=()=>"boy-matte-v7",t}function Ry(s){const t=new Fn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughness:.76,metalness:0,specularIntensity:.3,clearcoat:0,sheen:.1,sheenRoughness:.85,sheenColor:new Ut(13146736),envMapIntensity:.28,side:s.side});return t.normalScale.set(.45,.45),t}const na=Le.child.modelScale,Li=.1204*na,Xi=.1131*na,Wo=.305*na,Xo=.072*na,ar=Math.PI*2,nn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),le=(s,t,e)=>s+(t-s)*e,Df=s=>le(.6,.36,s),mu=s=>le(.34,.64,s);function Nf(s,t){const e=(Li+Xi)*.996,n=Math.min(Math.max(Math.hypot(s,t),.07),e),i=Math.atan2(s,t),r=Math.acos(Math.min(1,Math.max(-1,(Li*Li+n*n-Xi*Xi)/(2*Li*n)))),o=Math.acos(Math.min(1,Math.max(-1,(Li*Li+Xi*Xi-n*n)/(2*Li*Xi)))),a=-(i+r),l=Math.PI-o;return{thigh:a,knee:l}}function Uf(s,t,e,n,i,r=0){const{thigh:o,knee:a}=Nf(e,n),l=s.Pelvis?s.Pelvis[0]:0,c=t==="L"?1:-1;s["Thigh"+t]=[o-l,0,r*c],s["Shin"+t]=[a,0,0],s["Foot"+t]=[-(o+a)+i,0,-r*c]}function Cy(s,t,e,n){if(s<t){const f=s/t,p=e*(.5-f),x=(1-nn(f/.18))*le(-.14,-.08,n),g=nn((f-le(.62,.5,n))/le(.38,.5,n));return{z:p,lift:g*le(.008,.03,n),pitch:x+g*le(.26,.6,n)}}const i=(s-t)/(1-t),r=e*(-.5+nn(i)),o=Math.sin(Math.PI*Math.pow(i,.8))*.012+.006*(1-nn(i/.3)),a=le(.26,-.14,nn((i-.1)/.85)),l=e*(-.5+nn((i-.15)/.75))+.05*Math.sin(Math.PI*nn((i-.35)/.65)),c=Math.sin(Math.PI*Math.min(1,i/.62)),h=Math.sin(Math.PI*nn((i-.3)/.7)),u=.03*(1-nn(i/.25))+Math.max(c*.105,h*.09),d=le(.6,-.08,nn((i-.35)/.6))+c*.25;return{z:le(r,l,n),lift:le(o,u,n),pitch:le(a,d,n)}}function Al(s,t,e,n=0,i=null){const r={},o=n,a=Df(o),l=t*a,c=e,h={},u={};for(const[R,T]of[["L",0],["R",.5]]){const b=Cy((s+T)%1,a,l,o);u[R]=b;const L=b.z*c,A=i?typeof i=="function"?i(R,L):i[R]:0;h[R]=Math.max(-.01,Math.min(.01,A))*.3}const d=Math.min(0,h.L,h.R),f=Math.cos((s-a*.5)*ar*2),p=(Li+Xi)*.99;let x=0;for(const[R,T]of[["L",0],["R",.5]]){if((s+T)%1>=a)continue;const b=u[R].z*c;x=Math.max(x,Wo-Xo-Math.sqrt(Math.max(0,p*p-b*b)))}const g=-Math.min(.018,Math.max(.002,x)),m=-.022*f,v=d+le(g,-.026+m,o)*c,M=Math.cos((s-a*.5)*ar)*le(.01,.006,o)*c;r.offset=[M,v,0];const y=Math.cos(s*ar)*le(.07,.2,o)*c,S=le(.045,.3,o)*c,w=Math.cos((s-a*.5)*ar)*le(.02,.03,o)*c;r.Pelvis=[S*.45,-y*le(1,.55,o),w],r.Spine=[S*.35,y*le(.9,.6,o),-w*.6],r.Chest=[S*.2+f*.012*o*c,y*le(.9,.85,o),-w*.4],r.Neck=[-S*.25,-y*.45,0],r.Head=[-S*.3-f*.02*o*c,-y*.4,0];for(const[R,T,b]of[["L",0,1],["R",.5,-1]]){const L=(s+T)%1,A=u[R],U=A.z*c,V=A.lift*c,N=A.pitch*c,B=Wo+v-Xo-V-h[R];if(Uf(r,R,U,B,N,.02*c),o>0&&L>=a){const ot=(L-a)/(1-a),ct=o*c*nn(ot/.22)*(1-nn((ot-.72)/.28)),mt=le(.5,-1.2,nn((ot-.08)/.62)),Pt=.35+1.13*Math.sin(Math.PI*Math.min(1,ot*1.05+.08)),Gt=r.Pelvis[0],st=r["Thigh"+R],lt=r["Shin"+R],At=r["Foot"+R],kt=le(st[0]+Gt,mt,ct),Ot=le(lt[0],Math.min(1.48,Pt),ct);st[0]=kt-Gt,lt[0]=Ot,At[0]=-(kt+Ot)+N}const k=Math.cos(L*ar-le(.35,.25,o)),D=le(.31,.78,o)*c,X=le(0,.05,o)*c;r["UpperArm"+R]=[k*D+X-S*le(1,.2,o),0,le(-.14,-.02,o)*b];const tt=le(.22+.04*-k,1.4+.12*-k,o);r["Forearm"+R]=[-le(.1,tt,c),0,-le(0,.18,o)*b*c],r["Hand"+R]=[le(.02,.05,o)*c,0,0]}return r}function Py(s,t,e=0){const n={},i=1-nn(s/.12),r=nn(s/.16),o=nn(-t/4),a=r*(1-o*.55);n.offset=[0,.01*i,0],n.Pelvis=[le(-.06,.08,r),0,0],n.Spine=[le(-.06,.06,r)+e*.05,0,0],n.Chest=[le(-.05,.02,r),0,0],n.Neck=[-.05,0,0],n.Head=[le(-.12,-.04,o),0,0];const l=n.Pelvis[0];n.ThighL=[le(-.05,-1.15,a)-l,0,.08*r],n.ShinL=[le(.08,1.45,a),0,0],n.FootL=[le(.55,.3,a),0,0],n.ThighR=[le(.1,-.15,a)-l,0,-.08*r],n.ShinR=[le(.08,1.25,a),0,0],n.FootR=[le(.6,.45,a),0,0];const c=r*(1-o*.3);return n.UpperArmL=[le(-.7,-.45,r),0,le(.2,.55,c)],n.UpperArmR=[le(-.7,-.22,r),0,-le(.2,.6,c)],n.ForearmL=[-.75,0,.35*c],n.ForearmR=[-.6,0,-.4*c],n.HandL=[0,0,.1],n.HandR=[0,0,-.1],n}function Ly(s){const t={},e=.075*s;t.offset=[0,-e,0],t.Pelvis=[.12*s,0,0],t.Spine=[.14*s,0,0],t.Chest=[.06*s,0,0],t.Neck=[-.1*s,0,0],t.Head=[-.1*s,0,0];for(const[n,i]of[["L",1],["R",-1]])Uf(t,n,.01*s,Wo-e-Xo,0,.05*s),t["UpperArm"+n]=[-.25*s,0,le(-.12,.3,s)*i],t["Forearm"+n]=[-le(.08,.45,s),0,0];return t}function Iy(s,t,e){if(Math.abs(t)<.01&&Math.abs(e)<.01)return s;t=Math.max(-.02,Math.min(.02,t)),e=Math.max(-.02,Math.min(.02,e));const n=Math.min(0,t,e);s.offset=[0,n,0];for(const[i,r]of[["L",t],["R",e]]){const{thigh:o,knee:a}=Nf(0,Wo+n-Xo-r);s["Thigh"+i]=[o,0,0],s["Shin"+i]=[a,0,0],s["Foot"+i]=[-(o+a),0,0]}return s}function qo(s){const t=Math.sin(s*1.8);return{Spine:[t*.012,0,0],Chest:[t*.01,0,0],Head:[0,Math.sin(s*.37)*.12,0],UpperArmL:[0,0,-.12+t*.01],UpperArmR:[0,0,.12-t*.01],ForearmL:[-.08,0,0],ForearmR:[-.08,0,0]}}function Dy(s,t=1){const e=qo(s),n=Math.sin(s*1.6),i=7,r=Math.floor(s/i),o=s%i/i,a=Math.sin(r*12.9898)*43758.5453,l=a-Math.floor(a),c=l<.5?1:-1,h=nn(Math.min(1,Math.max(0,(o-.15)/.15)))*(1-nn(Math.min(1,Math.max(0,(o-.6)/.18)))),u=c*(.35+l*.25)*h*t,d=(l>.6?-.1:.06)*h*t;return e.Spine=[n*.018,u*.12,Math.sin(s*.5)*.012],e.Chest=[-n*.03,u*.2,0],e.Neck=[n*.01,u*.3,0],e.Head=[d+n*.01,u*.5+Math.sin(s*.37)*.05,c*.06*h*t],e.UpperArmL=[n*.015,0,-.12+n*.02],e.UpperArmR=[n*.015,0,.12-n*.02],e}const Ny=5,Uy=14;class Rl{static async create(t){const[e,n,i,r,o,a]=await Promise.all([Do("straw_hat_boy_rigged"),Do("character_barefoot_welded"),Do("sandals_pair_opt"),Ya("straw_hat_boy_sleeping_basecolor.png"),Ya("straw_hat_boy_sleeping_normal.png",!1),Ya("straw_hat_boy_sleeping_rm.png",!1)]);return new Rl(t,{shod:e,bare:n,sandals:i,sleepMap:r,sleepNormal:o,sleepRM:a})}constructor(t,e){this.scene=t,this.root=new me,this.root.name="boy",this.pivot=new me,this.root.add(this.pivot),t.add(this.root),this.shod=new fu(e.shod),this.bare=new fu(e.bare);for(const r of[this.shod,this.bare]){for(const o of r.meshes)o.material=du(o.material);r.crown&&(r.crown.material=du(r.crown.material,{sheen:12089936,sheenRoughness:.8,normal:.7})),this.pivot.add(r.model)}this.rig=this.shod,this.bare.model.visible=!1,this.awakeMaterial=this.bare.body.material,this.sleepMaterial=pu(this.awakeMaterial),this.sleepMaterial.name="sleepMaterial",this.sleepMaterial.map=e.sleepMap,this.sleepMaterial.normalMap=e.sleepNormal,this.sleepMaterial.roughnessMap=e.sleepRM,this.sleepMaterial.needsUpdate=!0,this.hatProp=this.makeHatProp(),t.add(this.hatProp),this.sandals=e.sandals.scene;const n=new qn().setFromObject(this.sandals),i=n.max.z-n.min.z;this.sandals.scale.setScalar(.19/i),this.sandals.traverse(r=>{r.isMesh&&(r.material=Ry(r.material),r.castShadow=r.receiveShadow=!0)}),this.sandals.visible=!1,t.add(this.sandals),this.position=new P,this.yaw=0,this.speed=0,this.phase=0,this.gaitAmt=0,this.jog=0,this.locked=!1,this.pose={},this.override=null,this.onStep=null,this.time=0,this.stride=mu(0),this.resetJump()}makeHatProp(){const t=this.shod.body.geometry,e=Le.child.modelScale,n=this.shod.hatTris,i=new Map,r=[],o=[],a=[],l=[];for(const x of n){let g=i.get(x);g===void 0&&(g=r.length/3,i.set(x,g),r.push(t.attributes.position.getX(x)*e,t.attributes.position.getY(x)*e,t.attributes.position.getZ(x)*e),o.push(t.attributes.normal.getX(x),t.attributes.normal.getY(x),t.attributes.normal.getZ(x)),a.push(t.attributes.uv.getX(x),t.attributes.uv.getY(x))),l.push(g)}const c=new Ue;c.setAttribute("position",new _e(r,3)),c.setAttribute("normal",new _e(o,3)),c.setAttribute("uv",new _e(a,2)),c.setIndex(l),c.rotateX(Math.atan(Uo.slope)),c.computeBoundingBox();const h=c.boundingBox,u=h.getCenter(new P);c.translate(-u.x,-h.min.y,-u.z);const d=pu(this.shod.body.material);d.side=Ne;const f=new se(c,d);f.castShadow=f.receiveShadow=!0;const p=new se(new Rr(.15*e,32).rotateX(Math.PI/2),new Xe({color:9071168,roughness:1,side:Ne}));return p.position.y=.012,f.add(p),f.visible=!1,f}setBarefoot(t){const e=t?this.bare:this.shod;e!==this.rig&&(this.rig.model.visible=!1,e.model.visible=!0,this.rig=e,this.rig.applyPose(this.pose))}setHatWorn(t){this.bare.setHat(t),this.shod.setHat(t),this.hatOn=t,this.rig&&this.pose&&this.rig.applyPose(this.pose)}setEyesClosed(t){this.bare.body.material=t?this.sleepMaterial:this.awakeMaterial}get hatWorn(){return this.hatOn!==!1}setPose(t){this.pose=t,this.rig.applyPose(t)}place(t,e,n,i=this.yaw){this.position.set(t,e,n),this.yaw=i,this.resetJump(),this.root.position.copy(this.position),this.root.rotation.set(0,i,0),this.pivot.position.set(0,0,0),this.pivot.rotation.set(0,0,0),this.root.updateMatrixWorld(!0)}jump(){this.locked||(this.jumpBuffer=.1)}get airborne(){return this.air}resetJump(){this.air=!1,this.vy=0,this.airT=0,this.landT=1,this.jumpBuffer=0,this.coyote=.1,this.airBlend=0,this.groundY=this.position.y,this.takeoff=this.position.y}update(t,e,n,i){if(this.time+=t,this.locked)return;const r=Math.min(1,e.length()),o=r>.05?i?2.05:.95*Math.max(.5,Math.min(1,r/.6)):0;if(this.air?o?this.speed+=(Math.max(o,1.3)-this.speed)*(1-Math.exp(-t*5)):this.speed*=Math.exp(-t*4):(this.speed+=(o-this.speed)*(1-Math.exp(-t*(o>this.speed?7:9))),this.speed<.02&&!o&&(this.speed=0)),o){let g=Math.atan2(e.x,e.z)-this.yaw;g=Math.atan2(Math.sin(g),Math.cos(g)),this.yaw+=g*(1-Math.exp(-t*(this.air?5:11)))}const a=i&&o?1:0;this.air||(this.jog+=(a-this.jog)*(1-Math.exp(-t*(a?6:5)))),this.stride=mu(this.jog);const l=this.speed*t;if(l>0){const{x,z:g}=this.position;let m=0;const v=n.slideAround?.(x,g,x+Math.sin(this.yaw)*l,g+Math.cos(this.yaw)*l);v&&(this.air&&n.canAir?n.canAir(x,g,v[0],v[1],this.position.y,this.takeoff):n.canWalk(x,g,v[0],v[1]))&&(m=l,this.position.x=v[0],this.position.z=v[1]);for(const M of m?[]:[0,.5,-.5,1,-1,1.35,-1.35]){const _=l*Math.cos(M*.6),y=Math.sin(this.yaw+M),S=Math.cos(this.yaw+M),w=x+y*_,R=g+S*_;if(this.air&&n.canAir?n.canAir(x,g,w,R,this.position.y,this.takeoff):n.canWalk(x,g,w,R)&&(!this.air||n.getTerrainHeight(w,R)<this.position.y+.12)){m=_,this.position.x=w,this.position.z=R;break}}if(this.blocked=m===0,this.blocked&&(this.speed*=.8),!this.air){const M=this.phase;this.phase=(this.phase+m/this.stride)%1,(M<.5&&this.phase>=.5||this.phase<M)&&this.onStep?.(this.phase<M?"L":"R")}}let c=n.getTerrainHeight(this.position.x,this.position.z);if(n.surfaceAt){const x=n.surfaceAt(this.position.x,this.position.z);Math.abs(x-c)<.3&&(c+=(x-c)*(1-ce.smoothstep(this.speed,.1,.6)))}if(!this.air&&n.isSand?.(this.position.x,this.position.z)&&n.surfaceAt){let x=c;const g=Math.cos(this.yaw),m=Math.sin(this.yaw);for(const v of[-.07,.07])x=Math.max(x,n.surfaceAt(this.position.x+g*v,this.position.z-m*v));c+=Math.min(.03,x-c)*.5}this.groundY=c,this.jumpBuffer>0&&this.coyote>0&&!this.override&&(this.air=!0,this.vy=n.jumpV||Ny,this.airT=0,this.jumpBuffer=0,this.coyote=0,this.takeoff=this.position.y,this.onJump?.()),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.air&&n.canAir&&c<this.position.y-.3&&(this.air=!0,this.vy=0,this.airT=.15,this.coyote=.1,this.takeoff=this.position.y),this.air?(this.airT+=t,this.coyote=Math.max(0,this.coyote-t),this.vy-=Uy*t,this.position.y+=this.vy*t,(this.vy<=0||this.position.y<c-.05)&&this.position.y<=c&&(this.position.y=c,this.air=!1,this.vy=0,this.landT=0,this.coyote=.1,n.onLanded?.(this.position.x,this.position.z,this.takeoff),this.onLand?.())):(this.coyote=.1,this.landT+=t,n.onGround?.(this.position.x,this.position.z),this.position.y+=(c-this.position.y)*Math.min(1,t*18),Math.abs(c-this.position.y)>.5&&(this.position.y=c)),this.root.position.copy(this.position),this.root.rotation.set(0,this.yaw,0),this.gaitAmt+=((this.speed>.05?Math.min(1,this.speed/.7):0)-this.gaitAmt)*(1-Math.exp(-t*8));const h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=n.surfaceAt||n.getTerrainHeight,f=(x,g)=>{const m=x==="L"?.07:-.07,v=d(this.position.x+h*g+u*m,this.position.z+u*g-h*m);return ce.clamp(v-this.position.y,-.05,.05)};this.idleT=this.speed>.05||this.override||this.air?0:(this.idleT||0)+t,this.lookAmt=(this.lookAmt||0)+((this.idleT>1.2?1:0)-(this.lookAmt||0))*Math.min(1,t*3);let p=Iy(Dy(this.time,this.lookAmt),this.air?0:f("L",0),this.air?0:f("R",0));if(this.gaitAmt>.01&&(p=ii(p,Al(this.phase,this.stride,this.gaitAmt,this.jog,this.air?null:f),Math.min(1,this.gaitAmt*2))),this.air&&(this.lastAir=Py(this.airT,this.vy,this.gaitAmt)),this.airBlend+=((this.air?1:0)-this.airBlend)*(1-Math.exp(-t*(this.air?22:16))),this.lastAir&&this.airBlend>.01&&(p=ii(p,this.lastAir,this.airBlend)),!this.air&&this.landT<.3){const x=this.landT/.3,g=Math.sin(Math.min(1,x*3.5)*Math.PI/2)*(1-ce.smoothstep(x,.25,1));p=ii(p,Ly(g),Math.min(1,g*1.4)*(1-this.gaitAmt*.45))}this.override&&(p=this.override(p,t)||p),this.setPose(p)}}class Fy{constructor(t,e){this.camera=t,this.yaw=0,this.pitch=.32,this.dist=4.2,this.target=new P,this.fixed=null,this.clamp=null;let n=null;e.addEventListener("pointerdown",r=>{if(n)return;const o=r.pointerType==="touch";if(!(o&&r.clientX<innerWidth*.5)&&(n={x:r.clientX,y:r.clientY,id:r.pointerId,k:o?1.2:1},o)){r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}}}),window.addEventListener("pointermove",r=>{!n||r.pointerId!==n.id||this.blockDrag||(this.yaw-=(r.clientX-n.x)*.006*n.k,this.pitch=ce.clamp(this.pitch+(r.clientY-n.y)*.005*n.k,-.1,1.35),n.x=r.clientX,n.y=r.clientY)});const i=r=>{n&&r.pointerId===n.id&&(n=null)};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),e.addEventListener("wheel",r=>{r.preventDefault(),this.dist=ce.clamp(this.dist*(1+Math.sign(r.deltaY)*.1),1.4,14)},{passive:!1})}follow(t,e,n=!1){if(this.fixed){this.camera.position.copy(this.fixed.pos),this.camera.lookAt(this.fixed.look);return}const i=n?1:1-Math.exp(-e*8);this.target.lerp(t,i);const r=(c,h)=>{const u=Math.cos(h);return new P(Math.sin(c)*u,Math.sin(h),Math.cos(c)*u)};let o=r(this.yaw,this.pitch),a=this.dist;if(this.occlude){const c=new P,h=x=>{for(let g=.05;g<this.dist+.08;g+=.08)if(c.copy(this.target).addScaledVector(x,Math.min(g,this.dist)),this.occlude(c,this.target))return Math.max(0,g-.2);return this.dist};a=h(o);const u=Math.min(1.8,this.dist);let d=0,f=0;if(a<u){let x=a;const g=[];for(const m of[.35,.7,1.05,1.4,1.8])for(const v of[1,-1])g.push([m*v,0],[m*v,.3]);for(const m of[.3,.6,.9,1.1])g.push([0,m]);g.sort((m,v)=>Math.abs(m[0])+m[1]*1.2-Math.abs(v[0])-v[1]*1.2);for(const[m,v]of g){const M=h(r(this.yaw+m,Math.min(1.4,this.pitch+v)));if(M>x+.25&&(x=M,d=m,f=v,M>=u))break}}const p=this.avoid||(this.avoid={y:0,p:0});if(n)p.y=d,p.p=f;else{const x=1-Math.exp(-e*6);p.y+=(d-p.y)*x,p.p+=(f-p.p)*x}if((p.y||p.p)&&(o=r(this.yaw+p.y,Math.min(1.4,this.pitch+p.p)),a=h(o),a<.4&&(d!==p.y||f!==p.p))){const x=r(this.yaw+d,Math.min(1.4,this.pitch+f)),g=h(x);g>a&&(p.y=d,p.p=f,o=x,a=g)}}else this.avoid&&(this.avoid.y=this.avoid.p=0);n||this.cur==null||a<this.cur?this.cur=a:this.cur+=(a-this.cur)*Math.min(1,e*3);const l=o.multiplyScalar(Math.max(this.cur,.01)).add(this.target);if(this.clamp){const c=l.clone();this.clamp(l),this.occlude&&this.occlude(l,this.target)&&l.copy(c)}this.camera.position.copy(l),this.camera.lookAt(this.target)}forward(){return new P(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}}const Oy=Le.child.modelScale,ur=Math.PI/180,cn=(s,t,e)=>new P(s,t,e),ln=(s,t,e)=>s+(t-s)*e,Os=s=>Math.min(1,Math.max(0,s)),Ff=s=>(s=Os(s),s*s*(3-2*s)),Pe={Pelvis:cn(0,.305,-.01),Spine:cn(0,.39,-.008),Chest:cn(0,.485,-.005),UpperArmR:cn(-.095,.56,-.01),ForearmR:cn(-.138,.455,-.016),HandR:cn(-.16,.36,-.006),ThighR:cn(-.062,.305,-.012),ShinR:cn(-.065,.185,-.022),FootR:cn(-.07,.072,-.024)};for(const s of Object.keys(Pe))Pe[s].multiplyScalar(Oy),s.endsWith("R")&&(Pe[s.slice(0,-1)+"L"]=cn(-Pe[s].x,Pe[s].y,Pe[s].z));const Ja=s=>new Ce().setFromEuler(new hn(s[0],s[1],s[2],"YXZ")),ji=s=>{const t=new hn().setFromQuaternion(s,"YXZ");return[t.x,t.y,t.z]};function gu(s,t){const e=s.clone().normalize();let n=t.clone().addScaledVector(e,-t.dot(e));n.lengthSq()<1e-8&&(n=cn(1,0,0).addScaledVector(e,-e.x)),n.normalize();const i=new P().crossVectors(n,e);return new Ce().setFromRotationMatrix(new ne().makeBasis(n,e,i))}function xu(s,t,e,n){return gu(e,n).multiply(gu(s,t).invert())}function zy(s,t,e,n,i,r,o,a=null){const l=s.distanceTo(t),c=t.distanceTo(e),h=i.clone().sub(n),u=ce.clamp(h.length(),Math.abs(l-c)+.01,(l+c)*.995),d=h.normalize(),f=(l*l-c*c+u*u)/(2*u),p=Math.sqrt(Math.max(0,l*l-f*f)),x=r.clone().addScaledVector(d,-r.dot(d)).normalize(),g=n.clone().addScaledVector(d,f).addScaledVector(x,p),m=n.clone().addScaledVector(d,u),v=new P().crossVectors(d,x).normalize(),M=t.clone().sub(s).normalize(),_=e.clone().sub(t).normalize(),y=new P().crossVectors(M,o).normalize();let S=xu(M,y,g.clone().sub(n),v),w=xu(_,y,m.clone().sub(g),v);if(a){const R=(T,b,L)=>new Ce().setFromUnitVectors(T.clone().applyQuaternion(L),b.clone().normalize()).multiply(L);S=R(M,g.clone().sub(n),a),w=R(_,m.clone().sub(g),S)}return{q1:S,q2:w,mid:g,end:m}}const bo=[{p:0,knee:8,coil:10,lean:4,dip:2,spread:.02,stride:.03,r:[.55,-.8,-.2],rb:[.1,-.6,.8],rf:36,l:[.5,-.8,.3],lb:[-.3,.4,.8],lf:30},{p:.3,knee:18,coil:22,lean:8,dip:4,spread:.035,stride:.05,r:[.68,-.66,-.3],rb:[.1,-.65,.75],rf:44,l:[.48,-.66,.58],lb:[-.4,.5,.75],lf:36},{p:.6,knee:34,coil:40,lean:14,dip:8,spread:.05,stride:.08,r:[.78,-.54,-.32],rb:[.1,-.7,.7],rf:50,l:[.44,-.6,.68],lb:[-.4,.55,.7],lf:42},{p:.9,knee:52,coil:54,lean:19,dip:11,spread:.07,stride:.1,r:[.85,-.45,-.28],rb:[.1,-.7,.7],rf:55,l:[.4,-.55,.75],lb:[-.4,.6,.7],lf:45},{p:1,knee:56,coil:58,lean:21,dip:12,spread:.075,stride:.1,r:[.86,-.42,-.3],rb:[.1,-.7,.7],rf:58,l:[.4,-.53,.76],lb:[-.4,.6,.7],lf:46}];function Cl(s){const t=Os(s);let e=0;for(;e<bo.length-2&&t>bo[e+1].p;)e++;const n=bo[e],i=bo[e+1],r=Os((t-n.p)/(i.p-n.p)),o={};for(const a of Object.keys(n))o[a]=Array.isArray(n[a])?n[a].map((l,c)=>ln(l,i[a][c],r)):ln(n[a],i[a],r);return o}function vu(s,t,e,n,i,r,o){const a=Pe["Forearm"+t].clone().sub(Pe["UpperArm"+t]).normalize(),l=Pe["Hand"+t].clone().sub(Pe["Forearm"+t]).normalize(),c=cn(n[0]*e,n[1],n[2]).normalize().applyQuaternion(o),h=cn(i[0]*e,i[1],i[2]).applyQuaternion(o);h.addScaledVector(c,-h.dot(c)).normalize();const u=r*ur,d=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(h,Math.sin(u)).normalize(),f=new Ce().setFromUnitVectors(a,c),p=cn(0,0,1).applyQuaternion(f);p.addScaledVector(c,-p.dot(c)).normalize();const x=Math.atan2(new P().crossVectors(p,h).dot(c),p.dot(h));f.premultiply(new Ce().setFromAxisAngle(c,ce.clamp(x*.6,-.9,.9)));const g=new Ce().setFromUnitVectors(l.clone().applyQuaternion(f),d).multiply(f);s["UpperArm"+t]=ji(f),s["Forearm"+t]=ji(f.clone().invert().multiply(g))}function Pl(s){const t={},e=s.coil*ur,n=s.lean*ur,i=s.dip*ur,r=Pe.ThighL.distanceTo(Pe.ShinL),o=Pe.ShinL.distanceTo(Pe.FootL),a=s.knee*ur,l=Math.sqrt(r*r+o*o+2*r*o*Math.cos(a)),c=Pe.ThighL.distanceTo(Pe.FootL),h=Math.max(0,c-Math.sqrt(Math.max(.01,l*l-s.stride*s.stride-s.spread*s.spread))),u=cn(s.shiftX||0,-h,s.shiftZ||0);t.offset=u.toArray();const d=[n*.3,-e*.35,0],f=[n*.4,-e*.35,i*.55],p=[n*.3,-e*.3,i*.45];t.Pelvis=d,t.Spine=f,t.Chest=p;const x=Ja(d),g=x.clone().multiply(Ja(f)),m=g.clone().multiply(Ja(p)),v=Pe.Pelvis.clone().add(u),M=Pe.Spine.clone().sub(Pe.Pelvis).applyQuaternion(x).add(v);Pe.Chest.clone().sub(Pe.Spine).applyQuaternion(g).add(M);const _=new Ce().setFromEuler(new hn(.06,0,0,"YXZ")),y=m.clone().invert().multiply(_),S=new Ce().slerp(y,.45);t.Neck=ji(S),t.Head=ji(S.clone().invert().multiply(y));for(const[R,T]of[["L",1],["R",-1]]){const b=Pe["Thigh"+R].clone().sub(Pe.Pelvis).applyQuaternion(x).add(v),L=Pe["Foot"+R].clone();L.x+=T*s.spread,L.z+=T*s.stride,R==="R"&&s.heel&&(L.y+=s.heel);const A=cn(T*.2,0,1),U=zy(Pe["Thigh"+R],Pe["Shin"+R],Pe["Foot"+R],b,L,A,cn(0,0,1));t["Thigh"+R]=ji(x.clone().invert().multiply(U.q1)),t["Shin"+R]=ji(U.q1.clone().invert().multiply(U.q2));const V=new Ce().setFromEuler(new hn(R==="R"&&s.heel?s.heel*8:0,T*.1,0,"YXZ"));t["Foot"+R]=ji(U.q2.clone().invert().multiply(V))}const w=R=>m.clone().invert().multiply(new Ce().slerp(m,R));return vu(t,"R",-1,s.r,s.rb,s.rf,w(s.rFollow??.6)),vu(t,"L",1,s.l,s.lb,s.lf,w(s.lFollow??.35)),t.HandR=s.handR||[0,0,0],t.HandL=s.handL||[-.05,0,0],t}const _u=(s,t,e)=>s.map((n,i)=>ln(n,t[i],e));function yu(s,t=0){const e=Cl(s);e.shiftZ=-.03*Os(s),e.handR=[-.1-.08*s,-.15,0];const n=Ff((s-.65)/.3);return n>0&&(e.rf+=Math.sin(t*38)*1.2*n,e.coil+=Math.sin(t*31)*.6*n),Pl(e)}function Mu(s){const t=Os(s),e=Cl(s);return e.coil=ln(2,-8,t),e.knee=ln(10,32,t),e.lean=ln(6,16,t),e.dip=ln(2,10,t),e.shiftZ=ln(.01,.05,t),e.r=[.75,-.5,.42],e.rb=[-.3,.15,1],e.rf=ln(35,30,t),e.rFollow=1,e.lFollow=1,e.l=[.6,-.75,.1],e.lb=[-.2,.1,1],e.lf=40,e.handR=[.1,-.3,0],e.heel=.01*t,Pl(e)}function Su(s){const t=Os(s),e=Cl(s),n=Ff((t-.1)/.8);return e.coil=-ln(6,40,n),e.knee=ln(10,28,n),e.lean=ln(6,18,n),e.dip=ln(0,-5,n),e.shiftZ=ln(.01,.07,n),e.r=_u([.4,-.75,.52],[.05,-.55,.83],n),e.rb=[-1,.15,.3],e.rf=ln(35,50,n),e.rFollow=1,e.lFollow=1,e.l=_u([.5,-.85,.05],[.6,-.75,-.3],n),e.lb=[-.1,0,1],e.lf=ln(30,42,n),e.handR=[ln(.3,.22,n),0,0],e.heel=.025*n,Pl(e)}const bu={diameter:.055,thickness:.016};function By(){const s=new An(1,28,16),t=s.attributes.position,e=new Float32Array(t.count*3),n=new Ut(10128508),i=new Ut(7694944),r=new Ut(12102554),o=new Ut;for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),d=Math.atan2(u,c),f=1+.07*Math.sin(d*2+.4)+.04*Math.sin(d*3+1.7),p=Math.sign(h)*Math.pow(Math.abs(h),.8),x=bu.diameter/2;t.setXYZ(l,c*x*f,p*bu.thickness/2+8e-4*c,u*x*.84*f);const g=.5+.5*Math.sin(c*9.1+u*7.3+h*5)*Math.sin(u*13-c*4);o.copy(i).lerp(n,.55+.45*g).lerp(r,Math.max(0,h)*.25),e.set([o.r,o.g,o.b],l*3)}s.setAttribute("color",new Ie(e,3)),s.computeVertexNormals();const a=new se(s,new Xe({vertexColors:!0,roughness:.55,metalness:0}));return a.castShadow=!0,a.receiveShadow=!0,a}const wo=9.8;function ky(s,t){const e=4.5+s*13.5,n=-.06+t*.34;return{speed:e,lift:n}}const wu=[.72,.9],Zc=s=>s>=wu[0]&&s<=wu[1];function Hy(s,t,e,n,i,r,o=0){const{speed:a,lift:l}=ky(e,n),c=s.clone(),h=t.clone().multiplyScalar(a);h.y=a*l;const u=m=>(m+Math.sqrt(m*m+2*wo*s.y))/wo;if(o>0&&u(h.y)*a<o){const m=o/a;h.y=(.5*wo*m*m-s.y)/m}const d=[c.clone()],f=[],p=1/120;let x=0,g=0;for(;g<8;){if(h.y-=wo*p,c.addScaledVector(h,p),g+=p,c.y<=0){if(c.y=0,!i(c.x,c.z)){r?.("land",c.clone(),g,0);break}const m=Math.hypot(h.x,h.z),v=Math.atan2(-h.y,m),M=x===0&&o>0?Math.min(v,.22+n*.3):v,_=ce.clamp(1-(M-.14)/.5,0,1);if(m<3.8||_<=.02||x>=16||x===0&&e<.15){r?.("sink",c.clone(),g,m);break}x++,f.push(c.clone()),r?.("skip",c.clone(),g,m);const y=1-Math.min(1,Math.abs(n-.2)/.6),S=.55+.17*_+.12*y+(Zc(e)?.035:0);h.x*=S,h.z*=S,h.y=.5+m*.09*(.6+.4*_)}d.push(c.clone())}return{path:d,hits:f,skips:x,time:g}}const Yo=s=>1-Math.pow(1-ce.clamp(s,0,1),3);function Vy(){return new on({uniforms:{uA:{value:0},uC:{value:new Ut(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`})}function Gy(){return new on({uniforms:{uA:{value:0},uS:{value:Math.random()*10},uC:{value:new Ut(.85,.97,1)}},transparent:!0,depthWrite:!1,side:Ne,vertexShader:`uniform float uS; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position;
      float a=uv.x*6.2832; float sp=.6+.4*sin(a*9.+uS)*sin(a*5.+uS*2.);
      p.y*=mix(1., sp, uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA, uS; uniform vec3 uC; varying vec2 vUv;
      void main(){ float a=vUv.x*6.2832;
        float streak=.55+.45*sin(a*23.+uS);
        float al = (1.-vUv.y*.75)*streak*smoothstep(0.,.1,vUv.y);
        gl_FragColor=vec4(mix(uC, vec3(1.), vUv.y), al*uA);
        #include <colorspace_fragment>
      }`})}class Wy{constructor(t){this.scene=t,this.items=[],this.tex=zr(),this.ringGeo=new Ir(.68,1,72).rotateX(-Math.PI/2),this.dropGeo=new An(.02,8,6),this.dropMat=new Xe({color:14217471,emissive:8368328,emissiveIntensity:.6,roughness:.05,metalness:.2,transparent:!0,opacity:.85}),this.crownGeo=new rn(1,.5,1,48,4,!0).translate(0,.5,0),this.foamGeo=new mn(1,1).rotateX(-Math.PI/2),this.colGeo=new rn(.35,1,1,24,4,!0).translate(0,.5,0),this.tint=new Ut(1,1,1)}add(t,e,n,i=0,r=!1){return t.visible=!1,this.scene.add(t),this.items.push({o:t,t:-i,life:e,f:n,keep:r}),t}ring(t,e,n=0,i=2,r=1){const o=new se(this.ringGeo,Vy());o.material.uniforms.uC.value.copy(this.tint),o.position.set(t.x,.02,t.z),o.renderOrder=3,this.add(o,i,a=>{const l=.1+e*(1-Math.pow(1-a,2.2));o.scale.set(l,1,l),o.material.uniforms.uA.value=r*Math.pow(1-a,1.3)*Math.min(1,a*10)},n)}crown(t,e,n,i,r,o=0,a=this.crownGeo){const l=new se(a,Gy());l.material.uniforms.uC.value.copy(this.tint).multiply(new Ut(.75,.92,1)),l.position.set(t.x,0,t.z),l.renderOrder=4,this.add(l,r,c=>{const h=e+(n-e)*Yo(c);l.scale.set(h,i*Math.sin(Math.min(1,c*1.15)*Math.PI)+.001,h),l.material.uniforms.uA.value=.85*(1-c*c)},o)}drops(t,e,n,i,r,o,a=.9,l=1){const c=new Dn(this.dropGeo,this.dropMat,e);c.frustumCulled=!1;const h=Array.from({length:e},()=>{const d=Math.random()*Math.PI*2,f=n*(.3+Math.random());return{v:new P(Math.cos(d)*f+r.x*o*Math.random(),i*(.5+Math.random()*.8),Math.sin(d)*f+r.z*o*Math.random()),s:l*(.5+Math.random())}}),u=new ne;this.add(c,a,d=>{const f=d*a;h.forEach((p,x)=>{const g=p.v.y*f-4.9*f*f,m=g<0?0:p.s*(1-d*d);u.makeScale(m,m*1.5,m).setPosition(t.x+p.v.x*f,Math.max(0,g),t.z+p.v.z*f),c.setMatrixAt(x,u)}),c.instanceMatrix.needsUpdate=!0},0,!0)}mist(t,e,n){const i=new Mi(new Ni({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1,opacity:0}));i.position.set(t.x,.15,t.z),this.add(i,n,r=>{i.scale.setScalar(e*(.5+r)),i.position.y=.12+r*.25,i.material.opacity=.45*(1-r)})}splash(t,e,n){const i=1.05+e*.9;this.drops(t,Math.round(22+e*20),.8*i,1.7*i,n,1*e,.7),this.drops(t,10,.35*i,2.2*i,n,.4,.8,.8),this.crown(t,.08,.42*i,.38*i,.5),this.crown(t,.05,.26*i,.55*i,.42,.03),this.crown(t,.12,.6*i,.18*i,.6,.06),this.mist(t,.8*i,.6);const r=new se(this.foamGeo,new Nn({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1}));r.position.set(t.x,.015,t.z),r.renderOrder=2,this.add(r,1.6,o=>{const a=(.5+.9*Yo(o))*i;r.scale.set(a,1,a),r.material.opacity=.9*(1-o)});for(let o=0;o<4;o++)this.ring(t,(1.5-o*.25)*i,o*.16,2.2-o*.2,1-o*.15)}plume(t){this.splash(t,1.1,new P),this.crown(t,.12,.16,1,.8,.08,this.colGeo),this.crown(t,.07,.1,1.3,.7,.12,this.colGeo),this.drops(t,30,.45,3.8,new P,0,1.2,1.1),this.mist(t,1.3,.9);for(let e=0;e<3;e++)this.ring(t,2.4-e*.4,.3+e*.25,2.6)}update(t){this.items=this.items.filter(e=>{if(e.t+=t,e.t<0)return e.o.visible=!1,!0;e.o.visible=!0;const n=e.t/e.life;return n>=1?(this.scene.remove(e.o),e.keep?e.o.dispose():e.o.material.dispose(),!1):(e.f(n),!0)})}clear(){this.update(100)}}function Xy(s){return s>=10?`${s} 跳 · 绝佳！`:s>=6?`${s} 跳 · 漂亮！`:s>=3?`${s} 跳！`:`${s} 跳`}class qy{constructor({scene:t,boy:e,island:n,hud:i,audio:r}){Object.assign(this,{scene:t,boy:e,island:n,hud:i,audio:r}),this.state="idle",this.power=0,this.angle=.2,this.aimYaw=0,this.best=Number(localStorage.getItem("island.best")||0),this.fx=new Wy(t),this.stone=By(),this.stone.visible=!1,t.add(this.stone),this.glint=new Mi(new Ni({map:zr(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,blending:Mn,toneMapped:!1})),this.glint.scale.setScalar(.11),this.glint.visible=!1,t.add(this.glint),this.trailN=6;const o=new rn(1,1,1,6,1,!0).translate(0,.5,0);this.trail=new Dn(o,new Nn({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:Mn,toneMapped:!1,side:Ne}),this.trailN),this.trail.frustumCulled=!1,this.trail.visible=!1,t.add(this.trail),this.arcN=18,this.arc=new Dn(new An(.028,10,8),new Nn({color:16773296,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),this.arcN);const a=new on({uniforms:{uC:{value:new Ut(16762976)},uA:{value:.5}},transparent:!0,depthWrite:!1,blending:Mn,vertexShader:"varying vec2 vU; void main(){ vU=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0,0,0,1); float s=length(instanceMatrix[0].xyz); c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float r=length(vU-.5)*2.; float a=pow(max(0.,1.-r),2.)*uA; gl_FragColor=vec4(uC*a,a); }"});this.arcGlow=new Dn(new mn(.2,.2),a,this.arcN);for(const h of[this.arc,this.arcGlow])h.frustumCulled=!1,h.visible=!1,h.renderOrder=6,t.add(h);this.marker=new me;const l=new Nn({color:16769162,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});this.marker.add(new se(new Ir(.3,.38,48).rotateX(-Math.PI/2),l)),this.marker.add(new se(new Ir(.1,.15,32).rotateX(-Math.PI/2),l)),this.markerGlow=new se(new mn(1.2,1.2).rotateX(-Math.PI/2),new Nn({map:this.fx.tex,color:16762976,transparent:!0,opacity:.5,depthWrite:!1,blending:Mn})),this.marker.add(this.markerGlow),this.marker.visible=!1,t.add(this.marker);const c=n.pierRect;this.pierEnd=c.z1+.35,this.isWater=(h,u)=>n.terrain.at(h,u)<-.01&&!(Math.abs(h)<1.75&&u>c.z0-.1&&u<this.pierEnd),this.forced=!1,i.setBest(this.best)}onPier(){const t=this.boy.position;return this.island.onPier(t.x,t.z)&&t.z>this.pierEnd-4.5}zone(){const t=this.boy.position;if(this.onPier())return new P(0,0,1);if(this.island.onPier(t.x,t.z))return this.forced?new P(0,0,1):null;const e=this.island.seaDirection(t.x,t.z);if(e)return e;if(this.forced){const n=new P(t.x,0,t.z);return n.lengthSq()>.01?n.normalize():new P(0,0,1)}return null}get busy(){return this.state!=="idle"}begin(){if(this.state!=="idle"||this.boy.locked)return!1;const t=this.zone();return t?(this.pier=this.island.onPier(this.boy.position.x,this.boy.position.z),this.baseYaw=Math.atan2(t.x,t.z),this.aimYaw=0,this.angle=.2,this.state="charge",this.t=0,this.power=0,this.boy.yaw=this.baseYaw,this.boy.speed=0,this.boy.override=e=>this.poseFor(e),!0):!1}dir(){const t=this.baseYaw+this.aimYaw;return new P(Math.sin(t),0,Math.cos(t))}origin(){const t=this.dir(),e=new P(-t.z,0,t.x);return this.boy.position.clone().addScaledVector(t,.3).addScaledVector(e,.15).add(new P(0,.55,0))}minDist(t,e){let n=0;for(let i=0;i<14;i+=.1){const r=t.x+e.x*i,o=t.z+e.z*i;if(!this.isWater(r,o))n=i;else if(i>n+1.2)break}if(this.pier){const i=(this.pierEnd+1.8-t.z)/Math.max(.5,e.z);return Math.max(i,n+1.5)}return n>0?n+1:0}run(t){const e=this.origin(),n=this.dir();return Hy(e,n,this.power,this.angle,this.isWater,t,this.minDist(e,n))}poseFor(t){const e=this.power;if(this.state==="charge")return ii(t,yu(e,this.t),Yo(this.t*6));if(this.state==="throw"){const n=ce.clamp(this.t/this.throwTime,0,1);return ii(yu(e,0),Mu(e),n*n*(3-2*n))}if(this.state==="fly"){const n=ii(Mu(e),Su(e),Yo(this.t/.1));return ii(n,t,ce.smoothstep(this.t,.55,1.3))}return this.state==="done"&&this.sim.time<1.3?ii(Su(e),t,ce.smoothstep(this.sim.time+this.t,.55,1.3)):t}get throwTime(){return .16-.07*this.power}holdStone(){const t=this.boy.rig.bones.HandR;this.stone.parent!==t&&t.add(this.stone);const e=Le.child.modelScale;this.stone.scale.setScalar(1/e),this.stone.position.set(-.023,.085,.012),this.stone.rotation.set(0,.3,Math.PI/2),this.stone.visible=!0}freeStone(){this.stone.parent!==this.scene&&this.scene.add(this.stone),this.stone.scale.setScalar(1)}showArc(t){this.arc.visible=this.arcGlow.visible=t,t||(this.marker.visible=!1)}preview(){const t=this.run(),e=t.hits[0];let n=t.path.length-1;e&&(n=t.path.findIndex((a,l)=>l>0&&a.y<=1e-4)),n<1&&(n=t.path.length-1);const i=new ne,r=Zc(this.power);this.arc.material.color.set(r?16774856:16769696),this.arcGlow.material.uniforms.uC.value.set(r?16756800:16767120),this.arcGlow.material.uniforms.uA.value=r?.9:.6;const o=this.t*2.5%1;for(let a=0;a<this.arcN;a++){const l=(a+o)/this.arcN,c=l*n,h=Math.floor(c),u=t.path[h].clone().lerp(t.path[Math.min(n,h+1)],c-h),d=.8+l*1.1;i.makeScale(d,d,d).setPosition(u),this.arc.setMatrixAt(a,i),this.arcGlow.setMatrixAt(a,i)}this.arc.instanceMatrix.needsUpdate=this.arcGlow.instanceMatrix.needsUpdate=!0,this.showArc(!0),this.marker.visible=!!e,e&&(this.marker.position.set(e.x,.03,e.z),this.marker.scale.setScalar(1+Math.sin(this.t*8)*.12))}nudgeAim(t,e){if(this.state!=="charge")return;const n=this.pier?.45:.8;this.aimYaw=ce.clamp(this.aimYaw+t,-n,n),this.angle=ce.clamp(this.angle+e,0,1),this.boy.yaw=this.baseYaw+this.aimYaw}release(){this.state==="charge"&&(this.power=Math.max(.08,this.power),this.state="throw",this.t=0,this.showArc(!1),this.hud.setCharge(null))}launch(){this.events=[],this.flyDir=this.dir(),this.sim=this.run((e,n,i,r)=>this.events.push({type:e,p:n,t:i,s:r})),this.state="fly",this.t=0,this.count=0,this.boy.root.updateMatrixWorld(!0),this.handOff=this.stone.parent!==this.scene?this.stone.getWorldPosition(new P).sub(this.sim.path[0]):new P,this.freeStone(),this.stone.position.copy(this.sim.path[0]).add(this.handOff),this.glint.position.copy(this.stone.position);const t=new ne().makeScale(0,0,0);for(let e=0;e<this.trailN;e++)this.trail.setMatrixAt(e,t);this.trail.instanceMatrix.needsUpdate=!0,this.stone.visible=!0,this.trail.visible=!0,this.glint.visible=!0,this.hud.setSkips(0)}update(t,e=0,n=0){if(this.fx.update(t),this.state!=="idle")if(this.t+=t,this.state==="charge"){const i=this.t/1.4%2;this.power=i<1?i:2-i;const r=this.pier?.45:.8;this.aimYaw=ce.clamp(this.aimYaw+e*t*1.2,-r,r),this.angle=ce.clamp(this.angle+n*t*.8,0,1),this.boy.yaw=this.baseYaw+this.aimYaw,this.preview(),this.holdStone(),this.stone.visible=this.t>.12,this.hud.setCharge(this.power,this.angle,Zc(this.power))}else if(this.state==="throw")this.holdStone(),this.t>=this.throwTime&&this.launch();else if(this.state==="fly"){const i=Math.min(this.sim.path.length-1,Math.floor(this.t*120)),r=(f,p)=>p.copy(this.sim.path[f]).addScaledVector(this.handOff,1-ce.smoothstep(f/120,0,.12));r(i,this.stone.position),this.stone.rotation.set(.15,this.t*40,0),this.glint.position.copy(this.stone.position);const o=new ne,a=new P,l=new P,c=new P,h=new Ce,u=new P,d=new P(0,1,0);for(let f=0;f<this.trailN;f++){r(Math.max(0,i-f),a),r(Math.max(0,i-f-1),l),c.subVectors(l,a);const p=c.length(),x=p>1e-5?.007*(1-f/this.trailN):0;h.setFromUnitVectors(d,p>1e-5?c.divideScalar(p):d),o.compose(a,h,u.set(x,p,x)),this.trail.setMatrixAt(f,o)}for(this.trail.instanceMatrix.needsUpdate=!0;this.events.length&&this.events[0].t<=this.t;){const f=this.events.shift();f.type==="skip"?(this.count++,this.fx.splash(f.p,ce.clamp(f.s/14,.35,1.2),this.flyDir),this.audio.skip(this.count),this.hud.setSkips(this.count,Xy(this.count),[3,6,10].includes(this.count))):f.type==="sink"&&(this.fx.plume(f.p),this.audio.sink())}this.t>=this.sim.time&&this.finish()}else this.state==="done"&&this.t>1.8&&(this.state="idle",this.boy.override=null,this.hud.setSkips(null))}finish(){this.endPos=this.stone.position.clone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.state="done",this.t=0;const t=this.count,e=t>this.best;e&&(this.best=t,localStorage.setItem("island.best",String(t)),this.hud.setBest(t)),t===0?this.hud.toast("扑通……石子沉下去了"):e?this.hud.pop("新纪录！",!0):t<3&&this.hud.toast("轻轻跳了几下，再试试吧"),(t>=5||e&&t>0)&&this.audio.chime()}cancel(){this.state="idle",this.boy.override=null,this.showArc(!1),this.freeStone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.hud.setCharge(null),this.hud.setSkips(null)}}function Qa(s=-.08){const t=s*.5,e={Pelvis:[t,0,0],Spine:[s*.35,0,0],Chest:[s*.15,0,0],Neck:[-s*.45,0,0],Head:[-s*.4+.03,0,0]};return We(e,"Thigh",-1.55-t,0,.08),We(e,"Shin",1.48,0,0),We(e,"Foot",.18,0,0),We(e,"UpperArm",-.12-s,0,-.1),We(e,"Forearm",-.55,0,-.12),We(e,"Hand",.15,0,0),e}function Yy(s,t){const e={...s},n=Math.sin(t*1.7),i=(o,a,l=0,c=0)=>{const h=s[o]||[0,0,0];e[o]=[h[0]+a,(h[1]||0)+l,(h[2]||0)+c,h[3]||0]};i("Chest",-n*.02),i("Spine",n*.008),i("Head",n*.01,Math.sin(t*.4)*.1);const r=Math.sin(t*2.1);return i("ShinL",-.12*Math.max(0,r)-.02),i("ShinR",-.12*Math.max(0,-r)-.02),i("FootL",.06*r),i("FootR",-.06*r),e}function Tu(){const s={Spine:[.25,0,0],Chest:[.1,0,0],Head:[-.2,0,0]};return s.ThighL=[-1.1,0,.1],s.ShinL=[1.2,0,0],s.ThighR=[-.3,0,-.05],s.ShinR=[.5,0,0],We(s,"UpperArm",-.6,0,.15),We(s,"Forearm",-.4,0,0),s}function jy(){const s={Spine:[.08,0,0],Head:[-.05,0,0]};return s.ThighL=[-1.5,.7,0,1.35],s.ThighR=[-1.62,-.7,0,-1.35],We(s,"Shin",1.9,0,0),We(s,"Foot",.5,0,0),We(s,"UpperArm",-.4,0,-.05),We(s,"Forearm",-.6,0,0),s}function Ky(){const s={Neck:[.12,0,0],Head:[.08,0,0]};return We(s,"UpperArm",0,0,-.2),We(s,"Forearm",-.15,0,0),We(s,"Thigh",-.04,0,.02),We(s,"Shin",.06,0,0),We(s,"Foot",.75,0,0),s}function $y(s){const t={Spine:[.05,0,0],Chest:[.04,0,0],Neck:[.1,0,0],Head:[.08,0,0]};return We(t,"Thigh",-s,0,.04),We(t,"Shin",.08,0,0),We(t,"Foot",.3,0,0),We(t,"UpperArm",.05,0,-.05),We(t,"Forearm",-.25,0,0),t}const _s=s=>(s=ce.clamp(s,0,1),s*s*(3-2*s)),To=s=>s==="Pelvis"||s.startsWith("Thigh"),Eu=new P,tc=s=>s==="Pelvis"||s==="Spine"||s==="Chest";function Zy(s){s.updateMatrixWorld(!0);const t=s.getWorldPosition(new P),e=s.getWorldQuaternion(new Ce),n=new hn().setFromQuaternion(e,"YXZ").y,i=new ne().compose(t,new Ce().setFromAxisAngle(new P(0,1,0),n),new P(1,1,1));return{pos:t,yaw:n,m:i,inv:i.clone().invert(),toWorld:r=>r.clone().applyMatrix4(i)}}class Jy{constructor({boy:t,island:e,cabin:n,hud:i}){this.boy=t,this.island=e,this.cabin=n,this.hud=i,this.active=null,this.items=[],this.build()}build(){const{island:t,cabin:e}=this,n=(i,r,o,a,l,c={})=>{const h=Zy(a),u=new No(a,{cell:.01,floor:-1,matrix:h.inv}),d={id:i,label:r,kind:o,obj:a,space:l,f:h,field:u,...c};return this.items.push(d),d};n("bench","坐上长椅","seat",t.bench.holder,"island",{probe:.04,backrest:!0}),n("log","坐在原木上烤火","seat",t.log.holder,"island",{probe:0}),n("lounger","躺上沙滩椅","lounge",t.lounger.holder,"island"),n("chair","坐到书桌前","seat",e.chair,"cabin",{probe:.04,side:e.chairSide??-.5,backrest:!0}),n("bed","上床睡觉","bed",e.bed,"cabin");for(const i of this.items)this.solve(i);this.reset()}stage(t,e){const n=this.boy;n.root.position.copy(t.f.pos),n.root.rotation.set(0,t.f.yaw,0),n.pivot.position.copy(e.pos),n.pivot.rotation.set(e.tilt||0,e.yaw||0,0,"YXZ"),n.setPose(e.pose),n.root.updateMatrixWorld(!0)}localPoints(t,e){return this.boy.rig.points(e,this.boy.hatWorn).map(n=>(n.applyMatrix4(t.f.inv),n))}minY(t){let e=1/0;for(const n of t)e=Math.min(e,n.y);return e}solve(t){const e=this.boy;if(t.kind==="seat"){const n=c=>{let h=-1;for(let u=-.15;u<=.15;u+=.03)h=Math.max(h,t.field.at(u,c));return h},i=n(t.probe);let r=t.probe,o=t.probe;for(let c=t.probe;c<1;c+=.01){const h=n(c);if(Math.abs(h-i)<.05)r=c;else if(c-r>.08)break}for(let c=t.probe;c>-1;c-=.01){const h=n(c);if(h>i+.08)break;if(Math.abs(h-i)<.05)o=c;else if(o-c>.08)break}const a={pos:new P(0,i,0),pose:Qa(t.backrest?-.12:.02),yaw:0},l=()=>{this.stage(t,a);const c=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.z+=r+(t.backrest?0:.025)-c.z,this.stage(t,a);const h=this.localPoints(t,To).filter(u=>u.z<r-.01&&u.z>o);a.pos.y+=i-.004-this.minY(h.length?h:this.localPoints(t,To)),this.stage(t,a);for(let u=0;u<10&&this.localPoints(t,f=>f.startsWith("Shin")||f.startsWith("Foot")).some(f=>f.z<r+.005&&f.y>i-.08&&f.y<i+.01);u++)a.pos.z+=.01,this.stage(t,a)};if(l(),t.backrest){const c=this.backrestProfile(t,i),h=()=>{let d=1/0;for(const f of this.localPoints(t,p=>p==="Spine"||p==="Chest"||p==="Pelvis")){const p=c(f.y);p!=null&&(d=Math.min(d,f.z-p))}return d};let u=-.12;for(let d=0;d<8;d++){const f=h();if(!isFinite(f)||Math.abs(f-.005)<.006)break;const p=ce.clamp(u-f*2.2,-.3,.05);if(Math.abs(p-u)<1e-4)break;u=p,a.pose=Qa(u),l()}t.backGap=h()}this.restHands(t,a),t.seat=a,t.back=o,t.seatY=i,t.front=r,t.approach=t.f.toWorld(t.side?new P(t.side,0,.05):new P(0,0,r+.32)),t.approach.y=(t.space==="cabin"?this.cabin:this.island).getTerrainHeight(t.approach.x,t.approach.z)}else t.kind==="lounge"?this.solveLounge(t):t.kind==="bed"&&this.solveBed(t)}backrestProfile(t,e){const n=new Map,i=new P;return t.obj.updateMatrixWorld(!0),t.obj.traverse(r=>{if(!r.isMesh)return;const o=new ne().multiplyMatrices(t.f.inv,r.matrixWorld),a=r.geometry.attributes.position,l=r.geometry.index,c=l?l.count:a.count,h=new P,u=new P,d=new P,f=(p,x)=>x.fromBufferAttribute(a,l?l.getX(p):p).applyMatrix4(o);for(let p=0;p<c;p+=3){if(f(p,h),f(p+1,u),f(p+2,d),Math.max(h.y,u.y,d.y)<e+.04||Math.min(h.x,u.x,d.x)>.14||Math.max(h.x,u.x,d.x)<-.14)continue;const x=Math.min(12,Math.max(1,Math.ceil(Math.max(h.distanceTo(u),u.distanceTo(d),d.distanceTo(h))/.02)));for(let g=0;g<=x;g++)for(let m=0;m<=x-g;m++){if(i.copy(h).addScaledVector(Eu.copy(u).sub(h),g/x).addScaledVector(Eu.copy(d).sub(h),m/x),Math.abs(i.x)>.14||i.y<e+.04)continue;const v=Math.round(i.y/.02);n.set(v,Math.max(n.get(v)??-1/0,i.z))}}}),r=>{const o=Math.round(r/.02);let a=-1/0;for(let l=-1;l<=1;l++)n.has(o+l)&&(a=Math.max(a,n.get(o+l)));return isFinite(a)?a:null}}restHands(t,e){const n=this.boy.rig,i=new ne;this.stage(t,e),i.copy(this.boy.pivot.matrixWorld).invert();const r=o=>n.bonePos(o).applyMatrix4(i);for(const[o,a]of[["L",1],["R",-1]]){const l=r("Thigh"+o),c=r("Shin"+o),h=l.clone().lerp(c,.75).add(new P(.01*a,.07,.02));let u=null,d=1/0;const f=(v,M,_,y)=>{const S={...e.pose,["UpperArm"+o]:[v,0,M*a],["Forearm"+o]:[_,0,y*a]};n.applyPose(S),this.boy.root.updateMatrixWorld(!0);const w=r("Hand"+o),R=r("Forearm"+o),T=w.distanceToSquared(h)+Math.max(0,.1-R.x*a)**2*4+Math.max(0,R.z-w.z)**2*2;T<d&&(d=T,u=[v,M,_,y])};for(let v=-.7;v<=.2;v+=.15)for(let M=-.3;M<=.1;M+=.1)for(let _=-1.2;_<=-.35;_+=.17)for(const y of[-.35,-.15])f(v,M,_,y);for(const v of[.08,.04]){const M=u;for(let _=0;_<4;_++)for(const y of[-v,v]){const S=[...M];S[_]+=y,f(...S)}}const[p,x,g,m]=u;e.pose["UpperArm"+o]=[p,0,x*a],e.pose["Forearm"+o]=[g,0,m*a],e.pose["Hand"+o]=[.2,0,0]}this.stage(t,e)}solveLounge(t){const e=this.boy,n=x=>{let g=-1;for(const m of[-.1,-.05,0,.05,.1])g=Math.max(g,t.field.at(m,x));return g},i=Le.lounger.length/1.92,r=.02*i,o=n(r),a=r-.4*i,l=Math.atan2(n(a)-o,r-a),c=-(Math.PI/2-l),h=r+.32*i,u=Math.atan2(o-n(h),h-r),d={pos:new P(0,o,r),tilt:c,pose:$y(l-u),yaw:0};this.stage(t,d);const f=e.rig.bonePos("Pelvis").applyMatrix4(t.f.inv);d.pos.y+=o+.08-f.y,d.pos.z+=r-f.z,this.stage(t,d);const p=x=>{let g=1/0;for(const m of this.localPoints(t,x)){const v=n(m.z);v>0&&(g=Math.min(g,m.y-v))}return g};d.pos.y-=p(x=>tc(x))+.005,this.stage(t,d);for(let x=0;x<15;x++){const g=p(m=>m==="Head");if(Math.abs(g)<.006)break;d.pose.Neck[0]=ce.clamp(d.pose.Neck[0]-g*3,-.1,.3),this.stage(t,d)}for(let x=0;x<15;x++){const g=p(v=>v.startsWith("Shin")||v.startsWith("Foot"));if(Math.abs(g)<.006)break;const m=ce.clamp(d.pose.ThighL[0]+g*2.5,-1.2,.1);d.pose.ThighL[0]=m,d.pose.ThighR[0]=m,this.stage(t,d)}t.seat=d,t.approach=t.f.toWorld(new P(Le.lounger.width/2+.3,0,.2)),t.approach.y=this.island.getTerrainHeight(t.approach.x,t.approach.z)}solveBed(t){const e=this.boy,n=Le.bed,i=n.mattressTop;e.setBarefoot(!0),e.setHatWorn(!1);const r=n.width/2-.04,o=this.cabin.bedSide||1,a={pos:new P(o*(r-.1),i,.15),yaw:o*Math.PI/2,pose:Qa(.02)};this.stage(t,a);const l=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.x+=o*(r+.05)-l.x,this.stage(t,a),a.pos.y+=i-this.minY(this.localPoints(t,To).filter(B=>B.x*o<r-.01)),this.stage(t,a),this.restHands(t,a);const c={pos:new P(0,i,-.05),yaw:0,pose:jy()};this.stage(t,c),c.pos.y+=i-this.minY(this.localPoints(t,B=>To(B)||B.startsWith("Shin")||B.startsWith("Foot")));const h=this.cabin.pillow,u=h.position.z,d={pos:new P(0,i,0),tilt:-Math.PI/2,yaw:0,pose:Ky()};this.stage(t,d);const f=e.rig.bonePos("Head").applyMatrix4(t.f.inv);d.pos.z+=u+.1-f.z,this.stage(t,d),d.pos.y+=i-this.minY(this.localPoints(t,tc))-.01,this.stage(t,d),d.pose.Neck=[.3,0,0],d.pose.Head=[.1,0,0],d.tilt=-Math.PI/2+.03,this.stage(t,d),d.pos.y+=i-.02-this.minY(this.localPoints(t,tc)),this.stage(t,d);const p=this.localPoints(t,B=>B==="Head"),x=this.minY(p);let g=0,m=0;for(const B of p)B.y<x+.02&&(g+=B.z,m++);g/=m;const v=i-.02,M=x+.018;t.pillowRest={y:h.position.y,z:u,s:1},t.pillowPressed={y:(v+M)/2,z:g,s:(M-v)/.13};for(let B=0;B<15;B++){const k=this.minY(this.localPoints(t,D=>D.startsWith("Shin")||D.startsWith("Foot")))-(i-.005);if(Math.abs(k)<.005)break;d.pose.ThighL[0]+=k*2.5,d.pose.ThighR[0]+=k*2.5,this.stage(t,d)}t.edge=a,t.cross=c,t.seat=d;const _=this.localPoints(t,B=>B!=="Head"&&B!=="Neck"&&B!=="Root"),S=e.rig.bonePos("Chest").applyMatrix4(t.f.inv).z+.02,w=n.length/2-.08,R=.02,T=-.5,b=51,L=Math.ceil((w-S)/R)+1,A=new Float32Array(b*L);for(const B of _){const k=Math.round((B.x-T)/R),D=Math.round((B.z-S)/R);k<0||D<0||k>=b||D>=L||(A[D*b+k]=Math.max(A[D*b+k],B.y+.03))}const U=new Float32Array(b*L),V=i+.04;for(let B=0;B<L;B++)for(let k=0;k<b;k++){let D=V;for(let X=-9;X<=9;X++)for(let tt=-9;tt<=9;tt++){const ot=k+tt,ct=B+X;if(ot<0||ct<0||ot>=b||ct>=L)continue;const mt=A[ct*b+ot];mt&&(D=Math.max(D,mt+.02-Math.max(0,Math.hypot(tt,X)-2)*.012))}U[B*b+k]=D}let N=U;for(let B=0;B<8;B++){const k=new Float32Array(b*L);for(let D=0;D<L;D++)for(let X=0;X<b;X++){let tt=0,ot=0;for(let ct=-2;ct<=2;ct++)for(let mt=-2;mt<=2;mt++){const Pt=X+mt,Gt=D+ct;Pt<0||Gt<0||Pt>=b||Gt>=L||(tt+=N[Gt*b+Pt],ot++)}k[D*b+X]=B<7?Math.max(tt/ot,A[D*b+X]+.01):Math.max(tt/ot,A[D*b+X])}N=k}t.quilt={z0:S,z1:w,at:(B,k)=>{const D=ce.clamp((B-T)/R,0,b-1.001),X=ce.clamp((k-S)/R,0,L-1.001),tt=Math.floor(D),ot=Math.floor(X),ct=D-tt,mt=X-ot,Pt=ot*b+tt,Gt=(N[Pt]*(1-ct)+N[Pt+1]*ct)*(1-mt)+(N[Pt+b]*(1-ct)+N[Pt+b+1]*ct)*mt;return Math.max(Gt,A[Math.round(X)*b+Math.round(D)])}},t.approach=t.f.toWorld(new P(o*(n.width/2+.3),0,.15)),e.setHatWorn(!0),e.setBarefoot(!1)}reset(){this.active=null,this.undress(!1),this.boy.setEyesClosed(!1);const t=this.items.find(e=>e.kind==="bed");t?.pillowRest&&this.sleep(t,!1),this.cabin.foldQuilt(),this.boy.locked=!1}undress(t){const e=this.boy,n=this.cabin;e.setBarefoot(t),e.setHatWorn(!t),e.sandals.visible=t,e.hatProp.visible=t,t&&(e.sandals.position.copy(n.sandalAnchor),e.sandals.rotation.set(0,(n.yaw||0)+(n.bedSide||1)*Math.PI/2+.2,0),e.hatProp.position.copy(n.hatAnchor),e.hatProp.rotation.set(0,(n.yaw||0)+.4,0))}nearest(t){let e=null,n=1.1;for(const i of this.items){if(i.space!==t||Math.abs(i.approach.y-this.boy.position.y)>.6)continue;const r=Math.hypot(i.approach.x-this.boy.position.x,i.approach.z-this.boy.position.z);r<n&&(n=r,e=i)}return e}standStage(t){const e=t.approach.clone().applyMatrix4(t.f.inv),n=t.side?t.side<0?Math.PI/2:-Math.PI/2:t.kind==="seat"?0:t.kind==="bed"?(this.cabin.bedSide||1)*Math.PI/2:-Math.PI/2;return{pos:e,yaw:n,tilt:0,pose:qo(0)}}sequence(t){const e=this.standStage(t),n=(i,r,o)=>({pos:i.pos.clone().lerp(r.pos,.55).add(new P(0,.06,0)),yaw:r.yaw,tilt:(r.tilt||0)*.3,pose:o});return t.kind==="bed"?[{s:e,t:0},{s:e,t:.8,on:()=>this.undress(!0),off:()=>this.undress(!1)},{s:n(e,t.edge,Tu()),t:.6},{s:t.edge,t:.6},{s:t.cross,t:.9},{s:t.seat,t:1},{s:t.seat,t:.6,on:()=>this.sleep(t,!0),off:()=>this.sleep(t,!1)}]:[{s:e,t:0},{s:n(e,t.seat,Tu()),t:.55},{s:t.seat,t:.65}]}sleep(t,e){this.boy.setEyesClosed(e);const n=e?t.pillowPressed:t.pillowRest;this.cabin.pillow.position.y=n.y,this.cabin.pillow.position.z=n.z,this.cabin.pillow.scale.y=n.s,e?this.cabin.drapeQuilt(t.quilt.at,t.quilt.z0,t.quilt.z1):this.cabin.foldQuilt()}enter(t,e=!1){this.boy.locked=!0,this.boy.speed=0;const n=this.sequence(t);if(this.active={it:t,seq:n,i:0,t:0,dir:1},!e){const i={pos:this.boy.position.clone().applyMatrix4(t.f.inv),yaw:this.boy.yaw-t.f.yaw,tilt:0,pose:this.boy.pose};this.active.walk={from:i,t:0,d:Math.max(.25,i.pos.distanceTo(n[0].s.pos)/1.2)}}if(e){for(const i of n)i.on?.();this.active.i=n.length-1,this.stage(t,n[n.length-1].s)}}exit(){this.active&&this.active.dir===1&&this.active.i===this.active.seq.length-1&&(this.active.dir=-1)}toggle(t){if(this.active)return this.exit();const e=this.nearest(t);e&&this.enter(e)}update(t){const e=this.active;if(!e)return;const{seq:n,it:i}=e;if(e.walk){e.walk.t+=t/e.walk.d;const r=e.walk,o=n[0].s,a=Math.min(1,r.t),l=Math.hypot(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z);if(l>.15){const c=Math.atan2(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z),h=(m,v,M)=>{const _=Math.atan2(Math.sin(v-m),Math.cos(v-m));return m+_*M},u=a<.7?h(r.from.yaw,c,_s(a/.25)):h(c,o.yaw,_s((a-.7)/.3)),d=Math.sin(Math.min(1,a/.85)*Math.PI),f=r.from.pos.clone().lerp(o.pos,_s(a/.85)),p=i.space==="cabin"?this.cabin:this.island,x=i.f.toWorld(f);f.y=p.getTerrainHeight(x.x,x.z)-i.f.pos.y;const g=ii(qo(0),Al(a*l/.34%1,.34,Math.max(.01,d)),Math.min(1,d*2));this.stage(i,{pos:f,yaw:u,tilt:0,pose:g})}else this.lerpStage(i,r.from,o,_s(a));e.walk.t>=1&&(e.walk=null);return}if(e.dir===1&&e.i<n.length-1){const r=n[e.i].s,o=n[e.i+1];e.t+=t/o.t,this.lerpStage(i,r,o.s,_s(e.t)),e.t>=1&&(o.on?.(),e.i++,e.t=0)}else if(e.dir===-1){const r=n[e.i],o=n[e.i-1].s;if(e.t===0&&r.off?.(),e.t+=t/r.t,this.lerpStage(i,r.s,o,_s(e.t)),e.t>=1&&(e.i--,e.t=0,e.i===0)){const a=n[0].s;this.reset(),this.boy.place(i.approach.x,i.approach.y,i.approach.z,i.f.yaw+a.yaw)}}else{const r=n[e.i].s;e.rest=(e.rest||0)+t;const o=Math.sin(e.rest*1.1)*.015,a=r.pose.Chest||[0,0,0],l=i.kind==="seat"?Yy(r.pose,e.rest):{...r.pose,Chest:[a[0]+o,a[1]||0,a[2]||0,a[3]||0]};this.stage(i,{...r,pose:l})}}lerpStage(t,e,n,i){let r=(n.yaw||0)-(e.yaw||0);r=Math.atan2(Math.sin(r),Math.cos(r)),this.stage(t,{pos:e.pos.clone().lerp(n.pos,i),yaw:(e.yaw||0)+r*i,tilt:(e.tilt||0)+((n.tilt||0)-(e.tilt||0))*i,pose:ii(e.pose,n.pose,i)})}focus(){return this.boy.rig.bonePos("Chest")}get(t){return this.items.find(e=>e.id===t)}}class Qy{constructor(){this.ctx=null,this.muted=!1,this.seaLevel=1,this.fireLevel=0}init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let c=0;c<n;c++)i[c]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=this.noise,r.loop=!0;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=520,this.sea=e.createGain(),this.sea.gain.value=.12;const a=e.createOscillator();a.frequency.value=.11;const l=e.createGain();l.gain.value=.07,a.connect(l).connect(this.sea.gain),this.seaOut=e.createGain(),r.connect(o).connect(this.sea).connect(this.seaOut).connect(this.master),r.start(),a.start()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}burst(t,e,n,i="bandpass",r=1){const o=this.ctx;if(!o||this.muted)return;const a=o.createBufferSource();a.buffer=this.noise;const l=o.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=r;const c=o.createGain(),h=o.currentTime;c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+e),a.connect(l).connect(c).connect(this.master),a.start(h,Math.random()),a.stop(h+e+.02)}tone(t,e,n,i,r=0){const o=this.ctx;if(!o||this.muted)return;const a=o.createOscillator(),l=o.createGain(),c=o.currentTime+r;a.type="sine",a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+n),a.connect(l).connect(this.master),a.start(c),a.stop(c+n+.02)}skip(t){this.tone(500+t*45,1100+t*50,.09,.12),this.burst(1800,.18,.12,"bandpass",.8)}sink(){this.tone(320,120,.25,.14),this.burst(700,.5,.18,"lowpass")}step(t){this.burst(t?420:900,t?.07:.1,t?.08:.035,t?"bandpass":"lowpass",t?3:1)}chime(){[660,880,1100].forEach((t,e)=>this.tone(t,t,.5,.06,e*.09))}update(t,e,n){this.ctx&&(this.seaOut.gain.value+=(e-this.seaOut.gain.value)*Math.min(1,t*2),n>.02&&Math.random()<t*9*n&&this.burst(1500+Math.random()*2500,.03,.05*n,"highpass"))}}const pn=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n};class tM{constructor({times:t,onTime:e,onMute:n,onAction:i,onSkipToggle:r,onThrowStart:o,onThrowEnd:a}){this.root=pn("div","hud"),this.title=pn("div","title panel",'<h1>海岛打水漂</h1><p class="best"></p>'),this.best=this.title.querySelector(".best");const l=pn("div","tools panel");this.timeBtns={};for(const[f,p]of Object.entries(t)){const x=pn("button","",p.label);x.onclick=()=>{e(f),this.setTime(f),x.blur()},this.timeBtns[f]=x,l.append(x)}this.skipBtn=pn("button","","打水漂"),this.skipBtn.onclick=()=>{this.skipBtn.classList.toggle("on",r()),this.skipBtn.blur()},this.muteBtn=pn("button","","声音");let c=!1;this.muteBtn.onclick=()=>{c=!c,n(c),this.muteBtn.textContent=c?"静音":"声音",this.muteBtn.blur()},l.append(this.skipBtn,this.muteBtn);const h=pn("div","bottom");this.charge=pn("div","charge panel hidden",'<div class="charge-top"><span></span><b></b></div><div class="bar"><em class="sweet"></em><i></i></div><div class="charge-hint"></div>'),this.prompt=pn("div","prompt panel hidden"),this.prompt.onclick=()=>i(),h.append(this.charge,this.prompt),this.skips=pn("div","skips hidden"),this.pops=pn("div","pops"),this.toastEl=pn("div","toast panel hidden"),this.help=pn("div","help panel",'WASD 移动 · Shift 跑步 · 空格 跳跃 · E 互动 · 长按F/投掷 打水漂<br><span class="help-sub">拖动 环视 · 滚轮 缩放 · 水边按住鼠标左键也可蓄力</span>'),this.throwBtn=pn("button","desk-throw hidden","投掷");let u=null;this.throwBtn.addEventListener("pointerdown",f=>{f.preventDefault(),u=f.pointerId,this.throwBtn.setPointerCapture(f.pointerId),o?.()});const d=f=>{u===null||f.pointerId!==u||(u=null,a?.())};this.throwBtn.addEventListener("pointerup",d),this.throwBtn.addEventListener("pointercancel",d),this.throwBtn.addEventListener("lostpointercapture",d),this.root.append(this.title,l,h,this.skips,this.pops,this.toastEl,this.help,this.throwBtn),this.fade=pn("div","fade"),document.body.append(this.root,this.fade)}setTime(t){for(const[e,n]of Object.entries(this.timeBtns))n.classList.toggle("on",e===t)}setThrow(t,e){this.throwBtn.classList.toggle("hidden",!t),this.throwBtn.classList.toggle("down",!!e)}setBest(t){this.best.textContent=`最高纪录 ${t} 次`}setPrompt(t,e){const n=e?`<kbd>${t}</kbd>${e}`:"";n!==this._p&&(this._p=n,this.prompt.innerHTML=n,this.prompt.classList.toggle("hidden",!e))}setCharge(t,e=0,n=!1){this.charge.classList.toggle("hidden",t==null),t!=null&&(this.charge.querySelector("span").textContent=`力度 ${Math.round(t*100)}% · 角度 ${Math.round(e*100)}%`,this.charge.querySelector("b").textContent=n?"最佳！":"",this.charge.classList.toggle("in-sweet",n),this.charge.querySelector("i").style.width=`${t*100}%`,this.charge.querySelector(".charge-hint").textContent=document.body.classList.contains("touch")?"拖动投掷键或摇杆瞄准 · 松手投出":"A/D 瞄准 · W/S 调角 · 松开投掷")}setSkips(t,e,n=!1){if(this.skips.classList.toggle("hidden",t==null||t===0),!t)return;const i=(e||"").replace(/^\d+ 跳/,"");this.skips.innerHTML=`${t}<small>跳${i}</small>`,this.skips.classList.toggle("great",t>=6),this.skips.classList.toggle("superb",t>=10),this.skips.classList.toggle("cheer",n);const r=n?[{transform:"translate(-50%, 18px) scale(.7)",opacity:.4},{transform:"translate(-50%, -8px) scale(1.3)",opacity:1,offset:.3},{transform:"translate(-50%, 0) scale(1)",opacity:1}]:[{transform:"translateX(-50%) scale(1.25)"},{transform:"translateX(-50%) scale(1)"}];this.skips.animate(r,{duration:n?700:260,easing:"ease-out"})}pop(t,e=!1){e||this.pops.querySelectorAll(".pop:not(.big)").forEach(i=>i.remove());const n=pn("div","pop"+(e?" big":""),t);this.pops.append(n),setTimeout(()=>n.remove(),1600)}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),clearTimeout(this._tt),this._tt=setTimeout(()=>this.toastEl.classList.add("hidden"),2200)}setFade(t){this.fade.style.opacity=t?1:0}}function eM(s){const{boy:t,island:e,cabin:n,furniture:i,skip:r,orbit:o,ocean:a,hud:l}=s,c=(y,S,w)=>new P(y,S,w);function h(y="island"){r.cancel(),r.fx.clear(),s.prints.clear(),s.dust.clear(),t.speed=0,t.gaitAmt=0,t.jog=0,i.reset(),o.fixed=null,s.camera.fov=s.camera.aspect<1?68:50,s.camera.updateProjectionMatrix(),s.setSpace(y),s.setTime("morning"),l.toastEl.classList.add("hidden"),l.pops.replaceChildren(),t.setPose(qo(0))}function u(y,S){o.fixed={pos:y,look:S},o.follow(S,0,!0)}function d(y=2){for(let S=0;S<y;S++)s.step(1/60);s.render()}function f(y){const S=i.get(y);return i.enter(S,!0),S}function p(y,S,w,R,T,b){t.place(y,e.getTerrainHeight(y,S),S,Math.atan2(w,R));const L=c(w,0,R).normalize();for(let A=0;A<T;A++)s.time+=1/60,t.update(1/60,L,e,b),s.prints.update(s.time),s.dust.update(1/60);return a.update(s.time,x(),t.position),L}const x=()=>s.camera,g=(y,S,w,R=!1)=>{for(let T=0;T<w;T++){const b=c(y-t.position.x,0,S-t.position.z);if(b.length()<.05)break;t.update(1/60,b.normalize(),e,R)}},m=c(0,1,0),v=(y,S,w)=>t.position.clone().add(c(y,S,w).applyAxisAngle(m,t.yaw));function M(y,S=1.2){h();const w=e.pierRect.z1-S;t.place(0,e.getTerrainHeight(0,w),w,0),r.begin(),r.t=y*1.4,s.step(0),r.showArc(!1),l.setCharge(null)}const _={v8_throw(){_.v7_throw()},v8_noon(){_.v8_beach(),s.setTime("noon"),s.render()},v8_dusk(){_.v8_beach(),s.setTime("dusk"),s.render()},v8_throw30(){M(.3);const y=t.rig.bonePos("Chest").add(c(0,.08,0));u(y.clone().add(v(-.85,.12,.45).sub(t.position)),y),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_throwback(){M(.9);const y=t.rig.bonePos("Chest");u(y.clone().add(v(.9,.5,-1.4).sub(t.position)),y),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_beach(){h(),t.place(-3.2,e.getTerrainHeight(-3.2,8.6),8.6,.4),s.time=4.2,u(c(-9.8,2.6,6.2),c(-1.5,1,12)),d(),l.setPrompt(null)},v8_chair(){h();const y=e.lounger;t.place(0,e.getTerrainHeight(0,6),6,0),s.time=5;const S=e.terrain.at(y.x,y.z),w=c(y.x-2.8,0,y.z-.9);w.y=e.terrain.at(w.x,w.z)+1.45,u(w,c(y.x+2,S+.45,y.z+1.7)),d(),l.setPrompt(null)},v8_cabin(){h();const y=e.cabinLocal(-1.2,0,4.6);t.place(y.x,e.getTerrainHeight(y.x,y.z),y.z,n.yaw+.4),s.time=6;const S=e.cabinLocal(-4,0,7.8);S.y=Math.max(e.terrain.at(S.x,S.z),0)+2,u(S,e.cabinLocal(.3,1.5,.8)),d(),l.setPrompt(null)},v7_walk(){h();const y=p(-6.6,8.7,1,0,45,!0);for(let w=0;w<80&&Math.abs(t.phase-.02)>.02;w++)s.time+=1/120,t.update(1/120,y,e,!0),s.prints.update(s.time);s.dust.clear();const S=t.rig.bonePos("Chest").add(c(0,.06,0));u(S.clone().add(v(-.95,.18,.35).sub(t.position)),S),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_wide(){h();const y=e.pierRect.z1-1.6;t.place(0,e.getTerrainHeight(0,y),y,0),t.jump();for(let w=0;w<18;w++)t.update(1/60,c(0,0,0),e,!1);const S=t.rig.bonePos("Chest").add(c(0,.08,0));u(S.clone().add(v(-.6,.1,.85).sub(t.position)),S),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_cabin(){_.v5_head()},v7_throw(){M(.9);const y=t.rig.bonePos("Chest").add(c(0,.08,0));u(y.clone().add(v(-.85,.12,.45).sub(t.position)),y),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_head(){h("cabin");const y=f("bed");i.sleep(y,!1),i.active.i=3,i.active.t=0,i.stage(y,y.edge),d(1),i.stage(y,y.edge),t.root.updateMatrixWorld(!0);const S=t.rig.bonePos("Head").add(c(0,.1,0)),w=t.root.rotation.y+t.pivot.rotation.y+1.15;u(S.clone().add(c(Math.sin(w)*.85,.06,Math.cos(w)*.85)),S),s.render(),l.setPrompt(null)},v5_pier(){h();const y=e.pierPosts[e.pierPosts.length-2];t.place(0,e.getTerrainHeight(0,y.z),y.z,Math.sign(y.x)*Math.PI/2);for(let w=0;w<120;w++)t.update(1/60,c(Math.sign(y.x),0,0),e,!1);for(let w=0;w<40;w++)t.update(1/60,c(0,0,0),e,!1);const S=t.position.clone().lerp(c(y.x,t.position.y,y.z),.4).add(c(0,.45,0));u(S.clone().add(c(-Math.sign(y.x)*.4,.45,-1.6)),S),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_low(){M(.25),u(v(-1.45,.7,.45),v(-.05,.48,-.03)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_high(){M(.9),u(v(-1.3,.68,.42),v(-.1,.5,-.06)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_follow(){h(),t.place(-6.5,e.getTerrainHeight(-6.5,9.6),9.6,0);const y=r.forced;for(r.forced=!0,r.begin(),r.forced=y,r.t=.85*1.4,s.step(0),r.release();r.state==="throw";)s.step(1/120);for(;r.t<.1;)s.step(1/120);l.setSkips(null),u(v(-2,1.15,1.25),v(-.1,.42,.85)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_porch(){h();const y=e.cabinLocal(.19,0,3.9),S=e.cabinLocal(.19,0,2);t.place(y.x,e.getTerrainHeight(y.x,y.z),y.z,n.yaw+Math.PI),g(S.x,S.z,240);for(let w=0;w<40;w++)t.update(1/60,c(0,0,0),e,!1);t.place(t.position.x,t.position.y,t.position.z,n.yaw+.3);for(let w=0;w<30;w++)t.update(1/60,c(0,0,0),e,!1);u(e.cabinLocal(1.6,2.3,6.4),e.cabinLocal(.1,1.2,2.1)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_jump(){h();const y=e.log,S=y.x,w=y.z,R=S+Math.sin(y.yaw)*.75,T=w+Math.cos(y.yaw)*.75;t.place(R,e.getTerrainHeight(R,T),T,y.yaw+Math.PI),t.speed=1,t.jump();for(let L=0;L<100;L++){const A=c(S-t.position.x,0,w-t.position.z);t.update(1/60,A.length()>.05?A.normalize():c(0,0,0),e,!1)}t.place(t.position.x,t.position.y,t.position.z,y.yaw+.5);for(let L=0;L<30;L++)t.update(1/60,c(0,0,0),e,!1);const b=t.position.clone();u(b.clone().add(c(.9,.75,2.3)),b.clone().add(c(0,.3,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v4_inside(){h("cabin");const y=n.toWorld(c(.05,0,1.25));t.place(y.x,y.y,y.z,n.yaw+.7),s.camera.fov=60,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.4,.6)),n.toWorld(c(.6,1.2,1.87))),d(),l.setPrompt(null)},v4_outside(){h(),s.camera.fov=55,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-3,1.8,.6)),n.toWorld(c(0,.7,-.6))),d(),l.setPrompt(null)},v4_lighthouse(){h("lighthouse");const y=e.gallery,S=y.at(1.25,.6);t.place(S.x,S.y,S.z,y.doorYaw+.6);const w=y.at(3.6,1.5);w.y+=1.7;const R=S.clone().add(c(.6,.2,1.2));u(w,R),d(),l.setPrompt(null)},v4_grass(){h();const y=e.terrain;u(c(1.2,y.at(1.2,2.6)+.75,2.6),c(3.2,y.at(3.2,4.6)-.2,4.8)),d(),l.setPrompt(null)},v4_walk(){h();const y=p(-6.4,8.6,1,0,60,!1);for(let w=0;w<80&&Math.abs(t.phase-.04)>.015;w++)s.time+=1/120,t.update(1/120,y,e,!1),s.prints.update(s.time);const S=t.position.clone();u(S.clone().add(c(.7,.65,1.7)),S.clone().add(c(0,.55,0))),a.update(s.time,s.camera,S),s.render(),l.setPrompt(null)},v3_shore(){h(),t.place(0,e.getTerrainHeight(0,6),6,0),s.time=3.1,u(c(-6.2,2.3,5.4),c(-9.6,0,8.6)),d(1),l.setPrompt(null)},v3_run(){h();const y=p(-6.6,8.7,1,0,45,!0);for(let w=0;w<40&&(t.phase+.5)%.5>.04;w++)s.time+=1/120,t.update(1/120,y,e,!0),s.dust.update(1/120),s.prints.update(s.time);const S=t.position.clone();u(S.clone().add(c(.45,.7,1.75)),S.clone().add(c(-.15,.52,0))),a.update(s.time,s.camera,S),s.render(),l.setPrompt(null)},v3_jump(){h();const y=-7,S=8.6;t.place(y,e.getTerrainHeight(y,S),S,.9),t.jump();for(let R=0;R<17;R++)t.update(1/60,c(0,0,0),e,!1);const w=t.position.clone();u(c(w.x+2.3,t.groundY+1.05,w.z+.9),c(w.x,t.groundY+.95,w.z)),a.update(s.time,s.camera,w),s.render(),l.setPrompt(null)},v3_bench(){h();const y=f("bench");u(y.f.toWorld(c(.85,.8,1.55)),y.f.toWorld(c(0,.48,0))),d(),l.setPrompt(null)},v3_cabin(){h("cabin"),s.camera.fov=78,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.8,-1.6)),n.toWorld(c(-.8,1.4,1.6))),d(),l.setPrompt(null)},dusk_overview(){h(),s.setTime("dusk");const y=i.get("log");t.place(y.approach.x+.2,e.getTerrainHeight(y.approach.x+.2,y.approach.z+1.2),y.approach.z+1.2,.6),u(c(17,7.2,19),c(-2.5,3.4,.5)),s.time=3.2,d(),s.atmo.beacon.rotation.y=1.1,s.render(),l.setPrompt(null)},skip_charge(){h();const y=e.pierRect.z1-.6;for(t.place(0,e.getTerrainHeight(0,y),y,0),r.begin();r.power<.8;)s.step(1/60);u(c(-2.3,t.position.y+1.45,y-1.6),c(.1,.55,y+2.6)),s.step(0),s.render()},skip_splash(){h();const y=e.pierRect.z1-.6;t.place(0,e.getTerrainHeight(0,y),y,0),r.begin(),r.power=.8,r.angle=.2,r.release(),r.launch();const S=r.events.filter(b=>b.type==="skip"),w=S[5].t+(S[6].t-S[5].t)*.6;for(;r.t<w;)s.step(1/120);const R=S[5].p,T=S[4].p;u(c(T.x-3,1.8,T.z-2.2),c(R.x-.1,.25,R.z-.9)),s.render()},cabin_cozy(){h("cabin"),f("bed"),s.camera.fov=64,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-.5,1.9,1.6)),n.toWorld(c(.6,.7,-1))),d()},cabin_paintings(){h("cabin"),f("bed"),s.camera.fov=66,s.camera.updateProjectionMatrix(),u(n.toWorld(c(0,1.6,1.6)),n.toWorld(c(0,1.2,-1.2))),d(),l.setPrompt(null)},footprints_fireflies(){h(),s.setTime("dusk");const y=-6.2,S=9;t.place(y,e.getTerrainHeight(y,S),S,Math.atan2(-.3,-.95));const w=c(-.3,0,-.95).normalize();for(let T=0;T<150;T++)s.time+=1/60,t.update(1/60,w,e,!1),s.prints.update(s.time);const R=t.position.clone();u(R.clone().add(c(-1.6,1.6,2.6)),R.clone().add(c(.3,.5,-.4))),d(1),l.setPrompt(null)},overview(){h(),t.place(.4,e.getTerrainHeight(.4,9),9,.3),u(c(14,7.5,25),c(0,2.6,1)),d()},skipping(){h();const y=e.pierRect.z1-.35;t.place(0,e.getTerrainHeight(0,y),y,0),r.begin(),r.power=.6,r.angle=.2,r.release(),r.launch();const S=r.events.filter(T=>T.type==="skip"),w=S[2].t+.08;for(;r.t<w;)s.step(1/60);const R=S[1].p;u(c(-1.6,t.position.y+1.7,y-2.8),c(.15,.3,(y+R.z)/2+.3)),s.render()},barefoot_closeup(){h("cabin");const y=i.get("bed");for(t.place(y.approach.x,y.approach.y,y.approach.z,y.f.yaw+Math.PI/2),i.enter(y);i.active.i<1;)i.update(1/60);i.active.t=0;const w=y.approach.clone().clone().lerp(n.sandalAnchor,.5);u(w.clone().add(c(.75*n.bedSide,.38,.55).applyAxisAngle(c(0,1,0),n.yaw)),w.clone().add(c(0,.06,0))),d()},bed_sleep_closeup(){h("cabin"),f("bed");const y=c(0,1,0),S=t.rig.bonePos("Head").add(c(0,.1,-.08).applyAxisAngle(y,n.yaw));u(S.clone().add(c(.18,.62,.32).applyAxisAngle(y,n.yaw)),S),d()},bed_sleep_full(){h("cabin");const y=f("bed"),S=y.f.toWorld(c(.3,.45,-.1));u(y.f.toWorld(c(1.9*n.bedSide,1.8,1.4)),S),d()},lounger(){h();const y=f("lounger");u(y.f.toWorld(c(1.7,1.15,1.3)),y.f.toWorld(c(0,.45,0))),d()},bench(){h();const S=f("bench").f.pos,w=e.campfire.holder.position,R=S.clone().addScaledVector(S.clone().sub(w).setY(0).normalize(),2.2).add(c(0,1,1.3));u(R,S.clone().lerp(w,.18).add(c(0,.5,0))),d()},campfire(){h();const y=f("log");u(y.f.toWorld(c(2.3,1.2,1.9)),y.f.toWorld(c(0,.4,.8))),d()},chair(){h("cabin");const y=f("chair");u(y.f.toWorld(c(1.3,.95,-.5)),y.f.toWorld(c(0,.4,.1))),d()}};window.__ISLAND_QA__={ready:!0,shots:Object.keys(_),shot(y){return s.paused=!0,_[y](),y},resume(){h(),s.paused=!1},game:s}}function nM(){const s=new me,t=new Xe({color:16513266,roughness:.8,side:Ne,emissive:3815994}),e=new Xe({color:9279651,roughness:.8,side:Ne,emissive:2236962}),n=new se(new An(.1,10,8),t);n.scale.set(.8,.7,2.6),s.add(n);const i=new se(new An(.065,8,6),t);i.position.set(0,.04,.24),s.add(i);const r=new se(new Vo(.02,.08,6).rotateX(Math.PI/2),new Xe({color:15245376}));r.position.set(0,.03,.33),s.add(r);const o=new se(new Vo(.07,.18,4).rotateX(-Math.PI/2),t);o.scale.y=.3,o.position.z=-.3,s.add(o);const a=(c,h,u)=>{const d=new Fr;return d.moveTo(0,h*.5),d.lineTo(c,u*.4),d.lineTo(c,-u*.6),d.lineTo(0,-h*.5),new gl(d).rotateX(Math.PI/2)},l=[];for(const c of[-1,1]){const h=new me;h.position.set(c*.05,.02,.03),h.scale.x=c,s.add(h);const u=new me,d=new se(a(.32,.2,.15),t);u.add(d);const f=new me;f.position.x=.32,u.add(f),f.add(new se(a(.3,.15,.04),e)),h.add(u),l.push({root:u,tip:f})}return s.scale.setScalar(1.25),{g:s,wings:l}}function iM(){return new on({uniforms:{uA:{value:0}},transparent:!0,depthWrite:!1,blending:Mn,side:Ne,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along = 1.-vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.1);
        float a = pow(1.-along, 1.4) * smoothstep(0., .04, along) * edge * uA;
        gl_FragColor = vec4(vec3(1., .82, .5) * a, a); }`})}function sM(s){const t=new me;s.group.add(t);const e=zr(),n=[];[[2,4,9,11.5,.12],[-3,0,12,13,-.1],[4,14,8,8.5,.14],[-6,12,10,10,.11],[-2,-8,6,11,-.12],[10,20,9,7.5,-.1]].forEach(([V,N,B,k,D],X)=>{const tt=nM();t.add(tt.g),n.push({...tt,cx:V,cz:N,r:B,y:k,sp:D,ph:X*1.7})});const r=s.props.lighthouse,o=new me;o.position.set(r.x,r.holder.position.y+6.55,r.z),t.add(o);const a=iM();for(const V of[0,Math.PI]){const B=new rn(.18,2.6,22,32,1,!0);B.translate(0,-22/2,0),B.rotateZ(Math.PI/2);const k=new se(B,a);k.rotation.y=V,k.rotation.z=-.06,k.renderOrder=5,o.add(k)}const l=new Mi(new Ni({map:e,color:16760944,transparent:!0,blending:Mn,depthWrite:!1,opacity:0}));l.position.copy(o.position),l.scale.setScalar(3.2),t.add(l);const c=s.props.wooden_cabin,h=new Ni({map:e,color:16752704,transparent:!0,opacity:0,blending:Mn,depthWrite:!1}),u=new Mi(h);u.position.set(-1.216*oe,1.9*oe,1.2*oe),u.scale.setScalar(.9),c.holder.add(u);const d=new Es(16754768,0,6,1.5);d.position.set(.1*oe,1.8*oe,1.9*oe),c.holder.add(d);const f=[];let p=91;const x=()=>(p=p*16807%2147483647)/2147483647,g=(V,N,B,k)=>{for(let D=0,X=0;D<k&&X<k*6;X++){const tt=x()*Math.PI*2,ot=.5+x()*B,ct=V+Math.cos(tt)*ot,mt=N+Math.sin(tt)*ot,Pt=s.terrain.at(ct,mt);Pt<.05||s.onPier(ct,mt)||(f.push({x:ct,y:Pt+.35+x()*1.3,z:mt,ph:x()*6.28,sp:.4+x()*.5,r:.25+x()*.45}),D++)}};for(const[V,N]of s.palms)g(V,N,2.4,16);g(s.cabinDoor.x,s.cabinDoor.z,2,14);for(const[V,N]of[[-3,2.5],[2.5,3.5],[-1.5,.5],[4,-2.5],[-4.5,0],[.5,4.5]])g(V,N,1.8,8);const m=new Float32Array(f.length*3),v=new Float32Array(f.length*3),M=new Ue;M.setAttribute("position",new Ie(m,3).setUsage(ws)),M.setAttribute("color",new Ie(v,3).setUsage(ws));const _=new Ar(M,new Zo({map:e,size:.3,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Mn,toneMapped:!1,fog:!1}));_.frustumCulled=!1,_.renderOrder=6,t.add(_);const y=160,S=new Float32Array(y*3),w=new Float32Array(y);for(let V=0;V<y;V++){const N=(x()*2-1)*13,B=-10+x()*24,k=Math.max(0,s.terrain.at(N,B));S.set([N,k+.3+x()*2.6,B],V*3),w[V]=x()}const R=new Ue;R.setAttribute("position",new Ie(S,3)),R.setAttribute("aSeed",new Ie(w,1));const T=new on({uniforms:{uT:{value:0},uC:{value:new Ut(1,.95,.8)},uA:{value:.7},uPx:{value:Math.min(devicePixelRatio,2)}},transparent:!0,depthWrite:!1,blending:Mn,vertexShader:`uniform float uT, uPx; attribute float aSeed; varying float vA;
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
        gl_FragColor = vec4(uC, a); }`}),b=new Ar(R,T);b.frustumCulled=!1,b.renderOrder=6,t.add(b);let L=0;function A(V){T.uniforms.uC.value.set(V==="dusk"?16763024:V==="noon"?16776168:16773320),T.uniforms.uA.value=V==="dusk"?.25:.4,L=V==="dusk"?1:0,_.visible=L>0,a.uniforms.uA.value=L*.85,o.visible=l.visible=L>0,h.opacity=L*.5,d.intensity=L*4,s.fire.dusk=L}A("morning");function U(V){T.uniforms.uT.value=V;for(const N of n){const B=N.ph+V*N.sp,k=N.cx+Math.cos(B)*N.r,D=N.cz+Math.sin(B)*N.r,X=N.y+Math.sin(V*.3+N.ph)*.8;N.g.position.set(k,X,D);const tt=Math.sign(N.sp);N.g.rotation.set(0,Math.atan2(-Math.sin(B)*tt,Math.cos(B)*tt),0),N.g.rotateZ(.28*tt);const ot=ce.smoothstep(Math.sin(V*.45+N.ph*2),.55,.9),ct=Math.sin(V*7+N.ph)*.55*ot;for(const mt of N.wings)mt.root.rotation.z=.12+ct,mt.tip.rotation.z=-.22+ct*.6}L&&(f.forEach((N,B)=>{const k=V*N.sp+N.ph;m[B*3]=N.x+Math.sin(k*.7)*N.r,m[B*3+1]=N.y+Math.sin(k*1.3+N.ph)*.18,m[B*3+2]=N.z+Math.cos(k*.55)*N.r;const D=.4+.6*Math.pow(.5+.5*Math.sin(V*1.4*N.sp+N.ph*3),1.5);v[B*3]=1.6*D,v[B*3+1]=1.15*D,v[B*3+2]=.4*D}),M.attributes.position.needsUpdate=!0,M.attributes.color.needsUpdate=!0),o.rotation.y=V*.45,l.material.opacity=L*(.75+Math.sin(V*2)*.1)}return{group:t,beacon:o,gulls:n,fireflies:_,motes:b,setTime:A,update:U}}class rM{constructor({onAction:t,onThrowStart:e,onThrowEnd:n,onThrowAim:i,onJump:r,onWake:o}){this.x=0,this.y=0;const a=this.root=document.createElement("div");a.className="touch-ui",a.innerHTML='<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn jump-btn">跳跃</button><button class="tbtn throw-btn">投掷</button></div>',document.body.append(a);const l=a.querySelector(".stick"),c=a.querySelector(".knob");let h=null,u=0,d=0;const f=46,p=S=>{let w=S.clientX-u,R=S.clientY-d;const T=Math.hypot(w,R);T>f&&(w*=f/T,R*=f/T),this.x=w/f,this.y=-R/f,c.style.transform=`translate(${w}px, ${R}px)`},x=S=>{S.pointerId===h&&(h=null,this.x=this.y=0,c.style.transform="")};l.addEventListener("pointerdown",S=>{if(S.preventDefault(),S.stopPropagation(),o(),h!==null)return;h=S.pointerId,l.setPointerCapture(h);const w=l.getBoundingClientRect();u=w.left+w.width/2,d=w.top+w.height/2,p(S)}),l.addEventListener("pointermove",S=>{S.pointerId===h&&p(S)}),l.addEventListener("pointerup",x),l.addEventListener("pointercancel",x),l.addEventListener("lostpointercapture",x),this.act=a.querySelector(".act-btn"),this.act.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),o(),t()}),this.jmp=a.querySelector(".jump-btn"),this.jmp.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),o(),r?.()}),this.thr=a.querySelector(".throw-btn");let g=null,m=0,v=0,M=!1;this.thr.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),o(),g===null&&(g=S.pointerId,m=S.clientX,v=S.clientY,M=!1,this.thr.setPointerCapture(g),this.thr.classList.add("down"),e())}),this.thr.addEventListener("pointermove",S=>{if(S.pointerId!==g)return;const w=S.clientX-m,R=S.clientY-v;!M&&Math.hypot(w,R)<12||(M=!0,i?.(w,R),m=S.clientX,v=S.clientY)});const _=S=>{S.pointerId===g&&(g=null,this.thr.classList.remove("down"),n())};addEventListener("pointerup",_),addEventListener("pointercancel",_),this.thr.addEventListener("lostpointercapture",_),this.reset=()=>{h=null,this.x=this.y=0,c.style.transform="",g!==null&&(g=null,this.thr.classList.remove("down"),n())},addEventListener("blur",this.reset),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),a.addEventListener("contextmenu",S=>S.preventDefault());const y=()=>{const S=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||innerWidth<=768;document.body.classList.toggle("touch",S),S||this.reset()};addEventListener("resize",y),y()}get active(){return document.body.classList.contains("touch")}update(t,e,n,i=!0){if(!this.active)return;this.act.classList.toggle("off",!t),this.thr.classList.toggle("off",!e),this.jmp.classList.toggle("off",!i);const r=n&&n.length<=2?n:"互动";this.act.textContent!==r&&(this.act.textContent=r)}}const ys=64,Au=12;function oM(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d"),e=(i,r,o,a,l)=>{t.save(),t.translate(i,r),t.scale(o/32,a/32);const c=t.createRadialGradient(0,0,0,0,0,32);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.6,`rgba(255,255,255,${l*.8})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,32,0,7),t.fill(),t.restore()};return e(32,44,28,38,1),e(32,96,22,26,.9),e(30,70,16,22,.6),new ks(s)}function aM(s){const t=new mn(.1,.18).rotateX(-Math.PI/2),e=new Bo(new Float32Array(ys),1);e.setUsage(ws),t.setAttribute("aAlpha",e);const n=new on({uniforms:{map:{value:oM()},uColor:{value:new Ut(7031340)}},vertexShader:`attribute float aAlpha; varying vec2 vUv; varying float vA;
      void main(){ vUv = uv; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; varying float vA;
      void main(){ float a = texture2D(map, vUv).a * vA; if (a < .003) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:Ne,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),i=new Dn(t,n,ys);i.frustumCulled=!1,i.renderOrder=1,i.name="footprints",s.group.add(i);const r=new Float32Array(ys).fill(-1e9);let o=0,a=0;const l=new ne,c=new Ce,h=new P,u=new P(0,1,0),d=new Ce,f=new P,p=new P;for(let M=0;M<ys;M++)i.setMatrixAt(M,l.makeScale(0,0,0));function x(M,_,y,S,w=1){if(!s.isSand(M,_))return;const R=s.terrain,T=.1,b=R.at(M,_);h.set(R.at(M-T,_)-R.at(M+T,_),2*T,R.at(M,_-T)-R.at(M,_+T)).normalize(),!(h.y<.85)&&(c.setFromUnitVectors(u,h),d.setFromAxisAngle(u,y+Math.PI+(S==="L"?.08:-.08)),c.multiply(d),f.set(M,b+.012,_),p.set(S==="L"?1:-1,1,1),l.compose(f,c,p),i.setMatrixAt(o,l),i.instanceMatrix.needsUpdate=!0,r[o]=a-(1-w)*3,o=(o+1)%ys)}function g(M){a=M;for(let _=0;_<ys;_++){const y=M-r[_],S=y<0||y>Au?0:Math.min(1,y/.12)*(1-ce.smoothstep(y,2,Au));e.setX(_,S*.5)}e.needsUpdate=!0}function m(){r.fill(-1e9),e.array.fill(0),e.needsUpdate=!0}function v(M){n.uniforms.uColor.value.set(M==="dusk"?3809302:6176548)}return{mesh:i,add:x,update:g,clear:m,setTime:v}}const Ms=48;function cM(s){const t=new Float32Array(Ms*3).fill(-100),e=new Float32Array(Ms),n=new Float32Array(Ms),i=new Ue;i.setAttribute("position",new Ie(t,3).setUsage(ws)),i.setAttribute("aSize",new Ie(e,1).setUsage(ws)),i.setAttribute("aAlpha",new Ie(n,1).setUsage(ws));const r=new on({uniforms:{map:{value:zr()},uColor:{value:new Ut(15257508)},uScale:{value:600}},vertexShader:`attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uScale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),o=new Ar(i,r);o.frustumCulled=!1,o.renderOrder=3,o.name="sandDust",o.onBeforeRender=(p,x,g)=>{r.uniforms.uScale.value=p.domElement.height*.5*g.projectionMatrix.elements[5]},s.group.add(o);const a=Array.from({length:Ms},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.1}));let l=0;function c(p,x,g,m,v=3,M=1){if(!s.isSand(p,x))return;const _=s.terrain.at(p,x);for(let y=0;y<v;y++){const S=a[l];l=(l+1)%Ms;const w=Math.random()*Math.PI*2,R=.15+Math.random()*.2;S.age=0,S.life=.55+Math.random()*.35,S.x=p+(Math.random()-.5)*.06,S.y=_+.05,S.z=x+(Math.random()-.5)*.06,S.vx=(g*.35+Math.cos(w)*R)*M,S.vz=(m*.35+Math.sin(w)*R)*M,S.vy=(.18+Math.random()*.22)*M,S.s=(.12+Math.random()*.07)*(.8+M*.3)}}function h(p,x){for(let g=0;g<8;g++){const m=g/8*Math.PI*2;c(p+Math.cos(m)*.08,x+Math.sin(m)*.08,Math.cos(m),Math.sin(m),1,1.2)}}function u(p){for(let x=0;x<Ms;x++){const g=a[x];if(g.age>=g.life){n[x]=0,e[x]=0;continue}g.age+=p;const m=Math.min(1,g.age/g.life),v=Math.exp(-p*3.5);g.vx*=v,g.vz*=v,g.vy*=Math.exp(-p*2.5),g.x+=g.vx*p,g.y+=g.vy*p,g.z+=g.vz*p,t[x*3]=g.x,t[x*3+1]=g.y,t[x*3+2]=g.z,e[x]=g.s*(.7+m*1.5),n[x]=.7*Math.min(1,m*8)*(1-m)*(1-m*.5)}i.attributes.position.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0,i.attributes.aAlpha.needsUpdate=!0}function d(){for(const p of a)p.age=9;u(0)}function f(p){r.uniforms.uColor.value.set(p==="dusk"?12618344:15125922)}return{pts:o,puff:c,burst:h,update:u,clear:d,setTime:f}}let Jc=2027;const te=()=>(Jc=Jc*16807%2147483647)/2147483647;function lM(s,t=13,e=.1){const n=Math.round(2*t/e),i=new Uint8Array(n*n*3),r=new Float32Array(n*n).fill(-99);return s.updateMatrixWorld(!0),s.traverse(o=>{if(!o.isMesh||!o.material.map?.image)return;const a=o.material.map.image,l=512,c=document.createElement("canvas");c.width=c.height=l;const h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(a,0,0,l,l);const u=h.getImageData(0,0,l,l).data,d=o.material.map.flipY,f=o.geometry.attributes.position,p=o.geometry.attributes.uv,x=o.geometry.index,g=new Float32Array(f.count*3),m=new P;for(let M=0;M<f.count;M++)m.fromBufferAttribute(f,M).applyMatrix4(o.matrixWorld),g[M*3]=m.x,g[M*3+1]=m.y,g[M*3+2]=m.z;const v=x?x.count:f.count;for(let M=0;M<v;M+=3){const _=x?x.getX(M):M,y=x?x.getX(M+1):M+1,S=x?x.getX(M+2):M+2,w=(g[_*3]+t)/e,R=(g[_*3+2]+t)/e,T=(g[y*3]+t)/e,b=(g[y*3+2]+t)/e,L=(g[S*3]+t)/e,A=(g[S*3+2]+t)/e,U=(b-A)*(w-L)+(L-T)*(R-A);if(Math.abs(U)<1e-9)continue;const V=Math.max(0,Math.ceil(Math.min(w,T,L))),N=Math.min(n-1,Math.floor(Math.max(w,T,L))),B=Math.max(0,Math.ceil(Math.min(R,b,A))),k=Math.min(n-1,Math.floor(Math.max(R,b,A)));for(let D=B;D<=k;D++)for(let X=V;X<=N;X++){const tt=((b-A)*(X-L)+(L-T)*(D-A))/U,ot=((A-R)*(X-L)+(w-L)*(D-A))/U,ct=1-tt-ot;if(tt<0||ot<0||ct<0)continue;const mt=tt*g[_*3+1]+ot*g[y*3+1]+ct*g[S*3+1],Pt=D*n+X;if(mt<=r[Pt])continue;r[Pt]=mt;const Gt=tt*p.getX(_)+ot*p.getX(y)+ct*p.getX(S);let st=tt*p.getY(_)+ot*p.getY(y)+ct*p.getY(S);d&&(st=1-st);const lt=(Math.min(l-1,Math.max(0,st*l|0))*l+Math.min(l-1,Math.max(0,Gt*l|0)))*4;i[Pt*3]=u[lt],i[Pt*3+1]=u[lt+1],i[Pt*3+2]=u[lt+2]}}}),(o,a,l)=>{const c=Math.round((o+t)/e),h=Math.round((a+t)/e);if(c<0||h<0||c>=n||h>=n)return l[0]=l[1]=l[2]=0,l;const u=(h*n+c)*3;return l[0]=i[u],l[1]=i[u+1],l[2]=i[u+2],l}}function hM(){const s=[],t=[],e=[],n=[];for(let o=0;o<9;o++){const a=o/9*Math.PI*2+te()*.8,l=.015+te()*.05,c=.08+te()*.11,h=.01+te()*.007,u=.04+te()*.07,d=Math.cos(a)*l,f=Math.sin(a)*l,p=Math.cos(a),x=Math.sin(a),g=-x,m=p,v=s.length/3,M=3;for(let _=0;_<=M;_++){const y=_/M,S=h*(1-y*.92),w=d+p*u*y*y,R=f+x*u*y*y,T=c*y;for(const b of[-1,1]){s.push(w+g*S*b,T,R+m*S*b),e.push(p*.3,1,x*.3);const L=.62+y*.55;t.push(L*(.9+y*.25),L,L*(.85-y*.2))}if(_<M){const b=v+_*2;n.push(b,b+1,b+2,b+1,b+3,b+2)}}}const r=new Ue;return r.setAttribute("position",new _e(s,3)),r.setAttribute("normal",new _e(e,3)),r.setAttribute("color",new _e(t,3)),r.setIndex(n),r}function Eo(s,t,e){const n=new Xe({roughness:.9,metalness:0,side:Ne,...t});return n.onBeforeCompile=i=>{i.uniforms.uWind=s,Object.assign(i.uniforms,ea),i.vertexShader=`uniform float uWind;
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
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",Sl+`
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"foliage-v8"+e,n}function uM(s){Jc=2027;const{terrain:t,group:e}=s,n=lM(s.base),i=[0,0,0],r=s.props.wooden_cabin,o=s.props.lighthouse,a=Math.cos(r.yaw),l=Math.sin(r.yaw),c=(O,z)=>{if(Zn(O,z)||Zn(O+.15,z)||Zn(O-.15,z)||s.onPier(O,z))return!0;const K=O-r.x,J=z-r.z,Q=K*a-J*l,_t=K*l+J*a;if(Math.abs(Q)<2.35&&_t>-3.1&&_t<1.6||Q>-2&&Q<1.6&&_t>=1.6&&_t<2.7||Q>-.6&&Q<1&&_t>=2.7&&_t<3.5||Math.hypot(O-o.x,z-o.z)<2.3)return!0;for(const[It,I]of s.palms)if(Math.hypot(O-It,z-I)<.4)return!0;for(const It of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(O-It.x,z-It.z)<.9)return!0;return!1},h=[],u=(O,z,K)=>z>O*.92&&z>K*1.6&&z>45;for(let O=0;O<9e4&&h.length<3600;O++){const z=(te()*2-1)*12,K=-12+te()*20,J=t.at(z,K);J<.45||(n(z,K,i),!u(i[0],i[1],i[2]))||t.normalY(z,K,.15)<.82||c(z,K)||Math.sin(z*1.3+K*.7)*Math.sin(K*1.1-z*.4)<-.55&&te()<.6||h.push([z,J,K,i[0],i[1],i[2]])}const d=s.beach.shore,f=(O,z)=>{if(Zn(O,z)||s.onPier(O,z)||Math.abs(O)<1.25&&z>s.pierRect.z0-.1)return!1;const K=O-r.x,J=z-r.z,Q=K*a-J*l,_t=K*l+J*a;if(Math.abs(Q)<1.95*oe&&_t>-2.55*oe&&_t<1.2*oe||Q>-1.65*oe&&Q<1.3*oe&&_t>=1.2*oe&&_t<2.2*oe||Q>-.5*oe&&Q<.85*oe&&_t>=2.2*oe&&_t<2.9*oe||Math.hypot(O-o.x,z-o.z)<1.9)return!1;for(const[I,E]of s.palms)if(Math.hypot(O-I,z-E)<.32)return!1;for(const I of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(O-I.x,z-I.z)<.75)return!1;return t.at(O,z)>.08&&d.at(O,z)<-.6&&t.normalY(O,z,.12)>.75},p=[],x=(O,z,K,J,Q,_t=1)=>{for(let It=0,I=0;It<Q&&I<Q*5;I++){const E=te()*Math.PI*2,$=K+(J-K)*te()*te(),et=O+Math.cos(E)*$,ut=z+Math.sin(E)*$;f(et,ut)&&(p.push([et,t.at(et,ut),ut,_t]),It++)}};for(const[O,z,K]of s.palms)x(O,z,.32,1.3*K,70,1.25);x(o.x,o.z,1.9,2.8,120,1.2);const g=(O,z,K,J=.35)=>{const Q=s.cabinLocal(O*oe,0,z*oe);x(Q.x,Q.z,0,J,K,1.2)};for(let O=-2.5;O<=1.2;O+=.35)g(-2.1,O,6),g(2.1,O,6);for(let O=-2;O<=2;O+=.35)g(O,-2.7,6);for(const O of[-1.8,-1.3,-.8,1,1.45])g(O,2.4,8);g(-.65,2.75,6,.2),g(1,2.75,6,.2);for(let O=-6.5;O<5.2;O+=.22)for(const z of[-1,1]){const K=-.42+z*(.78+te()*.3);f(K,O)&&te()<.8&&p.push([K,t.at(K,O),O+te()*.2,1.05])}for(let O=0,z=0;O<3e4&&z<1100;O++){const K=(te()*2-1)*11.5,J=-11+te()*21,Q=t.at(K,J);let _t=0;for(const[I,E]of[[.35,0],[-.35,0],[0,.35],[0,-.35]])_t=Math.max(_t,t.at(K+I,J+E)-Q);const It=Q>.38&&Q<.6&&J>3&&Math.sin(K*1.9+J*1.3)>.4;(_t>.22||It&&te()<.12)&&(Q<.3&&te()<.7||f(K,J)&&(p.push([K,Q,J,1.1]),z++))}for(const O of[-1,1])x(O*1.5,s.pierRect.z0+.1,.05,.45,10,.8);x(s.lounger.x+.6,s.lounger.z-1.3,.05,.5,12,.8),x(s.bench.x+.9,s.bench.z-.6,.05,.4,8,.75),x(s.log.x,s.log.z,.8,1,6,.7);const m=new ne,v=new Ce,M=new P,_=new P,y=new P(0,1,0),S=new Ut,w=new Dn(hM(),Eo(s.wind,{vertexColors:!0},.06),Math.max(1,h.length+p.length));w.count=h.length+p.length;const R=new Ut(7576130);h.forEach(([O,z,K,J,Q,_t],It)=>{const I=.6+te()*.75;v.setFromAxisAngle(y,te()*Math.PI*2),m.compose(_.set(O,z-.01,K),v,M.set(I*1.2,I*(.7+te()*.5),I*1.2)),w.setMatrixAt(It,m),S.setRGB(J/255,Q/255,_t/255,Fe),S.lerp(R,.45).offsetHSL((te()-.5)*.04,.02,(te()-.4)*.05),w.setColorAt(It,S)});const T=new Ut(10135130);p.forEach(([O,z,K,J],Q)=>{const _t=h.length+Q,It=(.6+te()*.55)*J*(z<.45?.75:1);v.setFromAxisAngle(y,te()*Math.PI*2),m.compose(_.set(O,z-.012,K),v,M.set(It*1.3,It*(.8+te()*.6),It*1.3)),w.setMatrixAt(_t,m),S.copy(R).lerp(T,z<.5?.6:te()*.3).offsetHSL((te()-.5)*.04,0,(te()-.5)*.06),w.setColorAt(_t,S)}),w.receiveShadow=!0,w.computeBoundingSphere(),e.add(w);const b=[];for(let O=0;O<5;O++){const z=O/5*Math.PI*2;b.push(new Rr(.014,6).rotateX(-Math.PI/2+.25).rotateY(-z).translate(Math.cos(z)*.014,.15,Math.sin(z)*.014))}const L=Qh(b),A=new rn(.003,.004,.15,3,1,!0).translate(0,.075,0),U=[];for(let O=0;O<h.length&&U.length<420;O+=1){const z=h[O*7919%h.length];Math.sin(z[0]*.9+1.3)*Math.cos(z[2]*1.1)<.15||te()<.4||U.push(z)}for(const O of p)O[1]>.4&&te()<.09&&U.push(O);const V=new Dn(L,Eo(s.wind,{emissive:2763306},.06),Math.max(1,U.length)),N=new Dn(A,Eo(s.wind,{color:6982202},.06),Math.max(1,U.length));V.count=N.count=U.length;const B=[16774364,16766042,11063536,16774364,16763976,12114164];U.forEach(([O,z,K],J)=>{const Q=.95+te()*.6;v.setFromAxisAngle(y,te()*6.28),m.compose(_.set(O+.03,z-.01,K),v,M.set(Q,Q,Q)),V.setMatrixAt(J,m),N.setMatrixAt(J,m),V.setColorAt(J,S.set(B[Math.floor(te()*B.length)]))});for(const O of[V,N])O.receiveShadow=!0,O.computeBoundingSphere(),e.add(O);const k=Qh([0,1,2].map(O=>new Rr(.018,7).rotateX(-Math.PI/2).translate(Math.cos(O*2.1)*.016,.03,Math.sin(O*2.1)*.016))),D=[];for(let O=0;O<h.length&&D.length<500;O+=7){const z=h[O];if(!(Math.sin(z[0]*1.7)*Math.cos(z[2]*1.3+1)<.2))for(let K=0;K<4;K++){const J=z[0]+(te()-.5)*.3,Q=z[2]+(te()-.5)*.3;f(J,Q)&&D.push([J,t.at(J,Q),Q])}}const X=new Dn(k,Eo(s.wind,{},.02),Math.max(1,D.length));X.count=D.length,D.forEach(([O,z,K],J)=>{const Q=.8+te()*.7;v.setFromAxisAngle(y,te()*6.28),m.compose(_.set(O,z,K),v,M.set(Q,Q,Q)),X.setMatrixAt(J,m),X.setColorAt(J,S.set(7313992).offsetHSL(0,0,(te()-.5)*.06))}),X.receiveShadow=!0,X.computeBoundingSphere(),e.add(X);const tt=p.filter((O,z)=>z%5===0&&O[1]>.7&&O[2]<4.5&&(n(O[0],O[2],i),u(i[0],i[1],i[2]))),ot=new An(1,8,4,0,Math.PI*2,0,Math.PI/2),ct=new Dn(ot,new Xe({roughness:1}),Math.max(1,tt.length));ct.count=tt.length,tt.forEach(([O,z,K],J)=>{const Q=.05+te()*.08;v.setFromAxisAngle(y,te()*6.28),m.compose(_.set(O,z-.01,K),v,M.set(Q*1.3,Q*.4,Q)),ct.setMatrixAt(J,m),ct.setColorAt(J,S.set(7179326).offsetHSL((te()-.5)*.03,0,(te()-.5)*.05))}),ct.receiveShadow=!0,ct.computeBoundingSphere(),e.add(ct);const mt=[],Pt=[],Gt=[],st=(O,z,K,J)=>{for(let Q=0;Q<J;Q++){const _t=te()*6.28,It=K*Math.sqrt(te()),I=O+Math.cos(_t)*It,E=z+Math.sin(_t)*It;!s.isSand(I,E)||!f(I,E)||(Q%3?mt:Pt).push([I,t.at(I,E),E])}};st(s.lounger.x,s.lounger.z,1.8,60),st(s.bench.x,s.bench.z,1.5,30),st(s.campfire.x,s.campfire.z,1.6,30);for(const O of[-1,1])st(O*1.7,s.pierRect.z0+.4,.9,30);for(const[O,z]of s.palms)st(O,z,1.2,16);const lt=mt.length,At=Pt.length;for(let O=0;O<4e4&&(mt.length<lt+260||Pt.length<At+110||Gt.length<6);O++){const z=(te()*2-1)*12,K=3+te()*9;if(!s.isSand(z,K)||c(z,K))continue;const J=t.at(z,K);if(t.normalY(z,K,.12)<.9)continue;const Q=-d.at(z,K);if(Q<.35)continue;const _t=Q<1.6;mt.length<lt+260&&(_t||te()<.12)?mt.push([z,J,K]):Pt.length<At+110&&_t?Pt.push([z,J,K]):Gt.length<6&&Q>1&&Q<2.4&&te()<.05&&Gt.push([z,J,K])}const kt=(O,z,K,J)=>{const Q=new Dn(O,K,Math.max(1,z.length));return Q.count=z.length,z.forEach((_t,It)=>{J(_t,It,Q),Q.setMatrixAt(It,m)}),Q.receiveShadow=!0,Q.computeBoundingSphere(),e.add(Q),Q},Ot=new hn,he=kt(new ml(1,1),mt,new Xe({roughness:.9}),([O,z,K],J,Q)=>{const _t=.007+Math.pow(te(),3)*.02;v.setFromEuler(Ot.set(0,te()*6.28,0)),m.compose(_.set(O,z+_t*.15,K),v,M.set(_t*1.3,_t*.55,_t)),Q.setColorAt(J,S.setHSL(.07+te()*.04,.15+te()*.15,.35+te()*.2))}),ue=new An(1,10,4,0,Math.PI,0,Math.PI/2),F=ue.attributes.position;for(let O=0;O<F.count;O++){const z=Math.atan2(F.getZ(O),F.getX(O)),K=1+.08*Math.sin(z*12);F.setXYZ(O,F.getX(O)*K,F.getY(O)*.35,F.getZ(O)*K)}ue.computeVertexNormals();const gt=kt(ue,Pt,new Xe({roughness:.7,side:Ne}),([O,z,K],J,Q)=>{const _t=.015+te()*.016;v.setFromEuler(Ot.set((te()-.5)*.3,te()*6.28,0)),m.compose(_.set(O,z+.002,K),v,M.set(_t,_t,_t)),Q.setColorAt(J,S.set([16180948,15910056,15258288,16446698][J%4]))}),ft=kt(new rn(.014,.022,1,8).rotateZ(Math.PI/2),Gt,new Xe({color:12098684,roughness:1}),([O,z,K])=>{const J=.18+te()*.16;v.setFromEuler(Ot.set(0,te()*6.28,0)),m.compose(_.set(O,z+.008,K),v,M.set(J,.8,1))});return ft.castShadow=!0,{grass:w,flowers:V,clover:X,moss:ct,pebble:he,shell:gt,wood:ft,counts:{grass:h.length+p.length,clover:D.length,moss:tt.length,flowers:U.length,pebbles:mt.length,shells:Pt.length,woods:Gt.length},colorAt:n}}const zs=document.createElement("div");zs.className="loading";zs.textContent="正在登上小岛……";document.body.append(zs);async function fM(){const s=document.getElementById("app"),t=new m_({antialias:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=Cu,t.toneMapping=Lu,t.outputColorSpace=Fe,s.append(t.domElement);const e=new fp,n=new yn(50,innerWidth/innerHeight,.05,900),i=new Fy(n,t.domElement),r=new Qy,[o,a]=await Promise.all([py(e),Rl.create(e)]),l=my(e,t),c=Sy(e,o.props.wooden_cabin),h=uM(o),u=sM(o),d=aM(o),f=cM(o),p={renderer:t,scene:e,camera:n,orbit:i,island:o,ocean:l,cabin:c,foliage:h,atmo:u,prints:d,dust:f,boy:a,audio:r,space:"island",time:0,paused:!1},x=new tM({times:Lf,onTime:A=>p.setTime(A),onMute:A=>r.setMuted(A),onAction:()=>p.action(),onSkipToggle:()=>p.skip.forced=!p.skip.forced,onThrowStart:()=>{r.init(),p.throwStart()},onThrowEnd:()=>p.skip.release()});p.hud=x,p.setTime=A=>{l.setTime(A),u.setTime(A),d.setTime(A),f.setTime(A),x.setTime(A),c.setTime(A),p.skip&&p.skip.fx.tint.set(A==="dusk"?16767152:16777215)},x.setTime(l.time);const g=p.furniture=new Jy({boy:a,island:o,cabin:c,hud:x}),m=p.skip=new qy({scene:e,boy:a,island:o,hud:x,audio:r}),v=new P;a.onStep=A=>{const U=o.layerAt(a.position.x,a.position.z);if(r.step(p.space!=="island"||o.onPier(a.position.x,a.position.z)||!!U),p.space!=="island"||a.gaitAmt<.3||U)return;const V=Df(a.jog),N=a.stride*V*.5*a.gaitAmt+.02,B=A==="L"?.08:-.08,k=Math.sin(a.yaw),D=Math.cos(a.yaw);if(v.set(a.position.x+k*N+D*B,0,a.position.z+D*N-k*B),d.add(v.x,v.z,a.yaw,A),a.jog>.45){const X=-a.stride*V*.5-.04;f.puff(a.position.x+k*X-D*B,a.position.z+D*X+k*B,-k,-D,4,a.jog)}},a.onLand=()=>{const A=a.position,U=o.layerAt(A.x,A.z);r.step(p.space!=="island"||o.onPier(A.x,A.z)||!!U),p.space==="island"&&!U&&f.burst(A.x,A.z)};const M=o.gallery;p.world=()=>p.space==="cabin"?c:p.space==="lighthouse"?M:o,p.setSpace=(A,U=!1)=>{const V=p.space;p.space=A,p.camTween=null,U||(p.doorWalk=null,p.busy=!1,c.setDoor(0)),o.nav.climber=!1;const N=A==="cabin",B=A==="lighthouse";i.clamp=N?X=>c.clampCamera(X):B?null:X=>{const tt=o.getTerrainHeight(X.x,X.z);X.y=Math.max(X.y,Math.max(tt,0)+.3)},i.occlude=N?null:B?X=>M.occludes(X):(X,tt)=>o.occludes(X,tt);const k={yaw:i.yaw,dist:i.dist,pitch:i.pitch};let D;if(N)a.place(c.entry.x,c.entry.y,c.entry.z,c.yaw+Math.PI),D={yaw:c.yaw+Math.PI-.35,dist:2.2,pitch:.42};else if(B)a.place(M.top.x,M.top.y,M.top.z,M.doorYaw+.35),D={yaw:M.doorYaw+.35+1.25,dist:3,pitch:.3};else if(V==="lighthouse"){const X=M.entry;a.place(X.x,X.y,X.z,M.doorYaw),D={yaw:a.yaw-Math.PI*.5,dist:4.2,pitch:.32}}else{const X=o.cabinDoor;a.place(X.x,X.y,X.z,c.yaw),D={yaw:a.yaw+.35,dist:3.6,pitch:.3}}U?(D.yaw=k.yaw+Math.atan2(Math.sin(D.yaw-k.yaw),Math.cos(D.yaw-k.yaw)),p.camTween={from:k,to:D,t:0}):(Object.assign(i,D),i.follow(a.position.clone().add(new P(0,.7,0)),0,!0))};const _=A=>{if(p.busy)return;const U=A==="lighthouse"||p.space==="lighthouse";if(p.busy=!0,U){x.setFade(!0),setTimeout(()=>{p.setSpace(A),x.setFade(!1),p.busy=!1},220);return}const V=a.position.clone(),N=(A==="cabin"?c.entry:o.cabinDoor).clone(),B=A==="cabin"?[o.cabinDoor.clone(),N]:[c.exit.clone(),N];p.doorWalk={path:[V,...B],space:A,t:0}};p.transition=_,p.context=()=>{if(p.busy)return null;if(g.active)return g.active.i===g.active.seq.length-1?{key:"E",text:g.active.it.kind==="bed"?"起床":"起身",fn:()=>g.exit()}:null;if(m.busy)return null;const A=a.position;if(p.space==="cabin"&&Math.hypot(A.x-c.exit.x,A.z-c.exit.z)<.6)return{key:"E",text:"走出木屋",fn:()=>_("island")};const U=g.nearest(p.space);return U?{key:"E",text:U.label,fn:()=>g.enter(U)}:p.space==="lighthouse"?Math.hypot(A.x-M.exit.x,A.z-M.exit.z)<.75?{key:"E",text:"下灯塔",fn:()=>_("island")}:null:p.space==="island"&&Math.hypot(A.x-o.cabinDoor.x,A.z-o.cabinDoor.z)<1.1&&Math.abs(A.y-o.cabinDoor.y)<.3?{key:"E",text:"进入木屋",fn:()=>_("cabin")}:p.space==="island"&&Math.hypot(A.x-M.entry.x,A.z-M.entry.z)<1.5?{key:"E",text:"登塔观景",fn:()=>_("lighthouse")}:p.space==="island"&&m.zone()?{key:"F",text:"按住蓄力打水漂",fn:()=>{m.begin()&&setTimeout(()=>m.release(),900)}}:null},p.action=()=>p.context()?.fn();const y=new Set;addEventListener("keydown",A=>{if(r.init(),y.add(A.code),A.code==="Space"&&(A.preventDefault(),A.repeat||p.jump()),A.code==="KeyF"&&!A.repeat&&p.throwStart(),A.code==="KeyE"&&!A.repeat){const U=p.context();U?.key==="E"&&U.fn()}}),addEventListener("keyup",A=>{y.delete(A.code),A.code==="KeyF"&&m.release()}),addEventListener("blur",()=>{y.clear(),m.release()}),p.canThrow=()=>p.space==="island"&&!g.active&&!p.busy&&!m.busy&&!a.airborne&&!!m.zone(),p.throwStart=()=>{p.canThrow()&&m.begin()},p.canJump=()=>!g.active&&!p.busy&&!m.busy&&!a.locked,p.jump=()=>{p.canJump()&&a.jump()};const S=p.touch=new rM({onWake:()=>r.init(),onAction:()=>{const A=p.context();A?.key==="E"&&A.fn()},onThrowStart:()=>{p.canThrow()?m.begin():p.space==="island"&&!m.busy&&!g.active&&x.toast("走到海边或栈桥尽头再打水漂吧")},onThrowEnd:()=>m.release(),onThrowAim:(A,U)=>m.nudgeAim(-A*.006,-U*.004),onJump:()=>p.jump()});let w=null;t.domElement.addEventListener("pointerdown",A=>{if(r.init(),!(A.button!==0||A.pointerType!=="mouse"||!p.canThrow())){if(m.forced){m.begin()&&(i.blockDrag=!0);return}w={x:A.clientX,y:A.clientY,t:setTimeout(()=>{w=null,p.canThrow()&&m.begin()&&(i.blockDrag=!0)},220)}}}),addEventListener("pointermove",A=>{w&&Math.hypot(A.clientX-w.x,A.clientY-w.y)>6&&(clearTimeout(w.t),w=null)}),addEventListener("pointerup",()=>{w&&(clearTimeout(w.t),w=null),i.blockDrag&&(i.blockDrag=!1,m.release())});const R=()=>{t.setSize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<1?68:50,n.updateProjectionMatrix()};addEventListener("resize",R),R();const T=(...A)=>A.some(U=>y.has(U))?1:0;p.step=A=>{p.time+=A;const U=T("KeyW","ArrowUp")-T("KeyS","ArrowDown")||S.y,V=T("KeyD","ArrowRight")-T("KeyA","ArrowLeft")||S.x,N=new P;if(!m.busy&&!p.busy&&(U||V)){const ct=i.forward(),mt=new P(-ct.z,0,ct.x);N.addScaledVector(ct,U).addScaledVector(mt,V),N.length()>1&&N.normalize()}m.update(A,m.state==="charge"?-V:0,m.state==="charge"?U:0);const B=!!T("ShiftLeft","ShiftRight")||Math.hypot(S.x,S.y)>=.65;if(p.doorWalk){const ct=p.doorWalk;ct.t=Math.min(1,ct.t+A/1.1);const[mt,Pt,Gt]=ct.path,st=mt.distanceTo(Pt),lt=Pt.distanceTo(Gt),At=st+lt||1,kt=ce.smoothstep(ct.t,.12,1),Ot=kt*At,[he,ue,F]=Ot<st?[mt,Pt,Ot/(st||1)]:[Pt,Gt,(Ot-st)/(lt||1)],gt=he.clone().lerp(ue,F),ft=Math.atan2(ue.x-he.x,ue.z-he.z);a.place(gt.x,gt.y,gt.z,ft),a.phase=(a.phase+A*2.4)%1,a.setPose(Al(a.phase,.36,.3+.7*Math.sin(Math.PI*kt),0)),c.setDoor(ce.smoothstep(ct.t,0,.3)),ct.t>=1&&(p.doorWalk=null,p.setSpace(ct.space,!0),p.busy=!1)}else c.doorOpen>0&&c.setDoor(Math.max(0,c.doorOpen-A*2.2)),a.update(A,N,p.world(),B);if(p.camTween){const ct=p.camTween;ct.t=Math.min(1,ct.t+A/.8);const mt=ct.t*ct.t*(3-2*ct.t);for(const Pt of["yaw","dist","pitch"])i[Pt]=ct.from[Pt]+(ct.to[Pt]-ct.from[Pt])*mt;ct.t>=1&&(p.camTween=null)}g.update(A),o.update(p.time),u.update(p.time),u.motes.visible=p.space!=="cabin",d.update(p.time),f.update(A);const k=g.active?g.focus():a.position.clone().add(new P(0,.7,0));if(!g.active&&a.airborne&&(k.y=a.groundY+.7+(a.position.y-a.groundY)*.45),m.busy&&!i.fixed){const ct=m.state==="fly"||m.state==="done"?m.flyDir:m.dir(),mt=Math.atan2(-ct.x,-ct.z)+(n.aspect<1?.25:.55),Pt=Math.atan2(Math.sin(mt-i.yaw),Math.cos(mt-i.yaw));if((m.state==="charge"||m.state==="throw")&&(i.yaw+=Pt*Math.min(1,A*4),i.pitch+=(.38-i.pitch)*Math.min(1,A*3),i.dist+=(4.6-i.dist)*Math.min(1,A*3)),k.addScaledVector(ct,.8),m.state==="fly"||m.state==="done"){const Gt=m.state==="fly"?m.stone.position:m.endPos,st=m.state==="fly"?ce.smoothstep(m.t,.25,1.1):1-ce.smoothstep(m.t,.7,1.8),lt=Gt.clone().addScaledVector(ct,-1).setY(.2);k.lerp(lt,st*.92),i.yaw+=Pt*Math.min(1,A*2),i.pitch+=((st>.3?.3:.38)-i.pitch)*Math.min(1,A*2),i.dist+=((st>.3?5:4.6)-i.dist)*Math.min(1,A*2)}}i.follow(k,A),l.update(p.time,n,a.position);const D=p.context(),X=S.active&&D?.key==="F"?null:D;x.setPrompt(X?.key,X?.text);const tt=m.state==="charge"||p.canThrow();x.setThrow(tt,m.state==="charge"),S.update(D?.key==="E",tt,D?.key==="E"?D.text:"",p.canJump());const ot=Math.hypot(a.position.x-o.campfire.x,a.position.z-o.campfire.z);r.update(A,p.space==="cabin"?.35:1,p.space==="cabin"?0:Math.max(0,1-ot/6))},p.render=()=>t.render(e,n);const b=new P(0,0,8);p.setSpace("island"),a.place(b.x,o.getTerrainHeight(b.x,b.z),b.z,0),i.yaw=Math.PI,i.follow(a.position.clone().add(new P(0,.7,0)),0,!0),eM(p);let L=performance.now();t.setAnimationLoop(A=>{const U=Math.min(.05,(A-L)/1e3);L=A,!p.paused&&(p.step(U),p.render())}),zs.style.opacity=0,setTimeout(()=>zs.remove(),700)}fM().catch(s=>{console.error(s),zs.textContent="加载失败："+s.message});
