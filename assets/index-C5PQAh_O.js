(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Sl="180",yd=0,th=1,Md=2,bl=1,Sd=2,Si=3,si=0,Rn=1,Te=2,Ai=0,Is=1,en=2,eh=3,nh=4,bd=5,Qi=100,wd=101,Td=102,Ed=103,Ad=104,Rd=200,Cd=201,Pd=202,Id=203,Mc=204,Sc=205,Ld=206,Dd=207,Nd=208,Ud=209,Fd=210,zd=211,Od=212,Bd=213,kd=214,bc=0,wc=1,Tc=2,Us=3,Ec=4,Ac=5,Rc=6,Cc=7,rf=0,Hd=1,Vd=2,Bi=0,of=1,af=2,cf=3,wl=4,lf=5,hf=6,uf=7,ih="attached",Gd="detached",ff=300,Fs=301,zs=302,Pc=303,Ic=304,aa=306,Ci=1e3,wi=1001,jo=1002,Sn=1003,df=1004,vr=1005,Mn=1006,Oo=1007,li=1008,di=1009,pf=1010,mf=1011,Rr=1012,Tl=1013,is=1014,Kn=1015,ui=1016,El=1017,Al=1018,Cr=1020,gf=35902,xf=35899,vf=1021,_f=1022,An=1023,Pr=1026,Ir=1027,ca=1028,Rl=1029,yf=1030,Cl=1031,Pl=1033,Bo=33776,ko=33777,Ho=33778,Vo=33779,Lc=35840,Dc=35841,Nc=35842,Uc=35843,Fc=36196,zc=37492,Oc=37496,Bc=37808,kc=37809,Hc=37810,Vc=37811,Gc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,jc=37817,Kc=37818,$c=37819,Zc=37820,Jc=37821,Qc=36492,tl=36494,el=36495,nl=36283,il=36284,sl=36285,rl=36286,Lr=2300,Dr=2301,Sa=2302,sh=2400,rh=2401,oh=2402,Wd=2500,Xd=0,Mf=1,ol=2,qd=3200,Sf=3201,bf=0,Yd=1,bi="",ze="srgb",Cn="srgb-linear",Ko="linear",Le="srgb",os=7680,ah=519,jd=512,Kd=513,$d=514,wf=515,Zd=516,Jd=517,Qd=518,tp=519,al=35044,Ls=35048,ch="300 es",hi=2e3,$o=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lh=1234567;const Sr=Math.PI/180,Os=180/Math.PI;function $n(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ye(s,t,e){return Math.max(t,Math.min(e,s))}function Il(s,t){return(s%t+t)%t}function ep(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function np(s,t,e){return s!==t?(e-s)/(t-s):0}function br(s,t,e){return(1-e)*s+e*t}function ip(s,t,e,n){return br(s,t,1-Math.exp(-e*n))}function sp(s,t=1){return t-Math.abs(Il(s,t*2)-t)}function rp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function op(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ap(s,t){return s+Math.floor(Math.random()*(t-s+1))}function cp(s,t){return s+Math.random()*(t-s)}function lp(s){return s*(.5-Math.random())}function hp(s){s!==void 0&&(lh=s);let t=lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(s){return s*Sr}function fp(s){return s*Os}function dp(s){return(s&s-1)===0&&s!==0}function pp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gp(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ni(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function De(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const qt={DEG2RAD:Sr,RAD2DEG:Os,generateUUID:$n,clamp:ye,euclideanModulo:Il,mapLinear:ep,inverseLerp:np,lerp:br,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:cp,randFloatSpread:lp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:dp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:De,denormalize:ni};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const M=Math.sqrt(y),S=Math.atan2(M,m*v);p=Math.sin(p*S)/M,a=Math.sin(a*S)/M}const _=a*v;if(l=l*p+d*_,c=c*p+f*_,h=h*p+g*_,u=u*p+x*_,p===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new P,hh=new Pe;class ve{constructor(t,e,n,i,r,o,a,l,c){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],v=i[1],y=i[4],_=i[7],M=i[2],S=i[5],w=i[8];return r[0]=o*x+a*v+l*M,r[3]=o*p+a*y+l*S,r[6]=o*m+a*_+l*w,r[1]=c*x+h*v+u*M,r[4]=c*p+h*y+u*S,r[7]=c*m+h*_+u*w,r[2]=d*x+f*v+g*M,r[5]=d*p+f*y+g*S,r[8]=d*m+f*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wa.makeScale(t,e)),this}rotate(t){return this.premultiply(wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new ve;function Tf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xp(){const s=Nr("canvas");return s.style.display="block",s}const uh={};function Ur(s){s in uh||(uh[s]=!0,console.warn(s))}function vp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const fh=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){const s={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Ko:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Cn]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),s}const we=_p();function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let as;class yp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=Nr("canvas")),as.width=t.width,as.height=t.height;const i=as.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mp=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ta(i[o].image)):r.push(Ta(i[o]))}else r=Ta(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ta(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sp=0;const Ea=new P;class rn extends Ys{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=wi,i=wi,r=Mn,o=li,a=An,l=di,c=rn.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=$n(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ff;rn.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,i=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,M=(m+1)/2,S=(h+d)/4,w=(u+x)/4,R=(g+p)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=w/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=R/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=w/r,i=R/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bp extends Ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new rn(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends bp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ef extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Kr.subVectors(this.max,nr),cs.subVectors(t.a,nr),ls.subVectors(t.b,nr),hs.subVectors(t.c,nr),Ii.subVectors(ls,cs),Li.subVectors(hs,ls),Gi.subVectors(cs,hs);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Gi.z,Gi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Gi.z,0,-Gi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Gi.y,Gi.x,0];return!Aa(e,cs,ls,hs,Kr)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,cs,ls,hs,Kr))?!1:($r.crossVectors(Ii,Li),e=[$r.x,$r.y,$r.z],Aa(e,cs,ls,hs,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new P,new P,new P,new P,new P,new P,new P,new P],Qn=new P,jr=new Jn,cs=new P,ls=new P,hs=new P,Ii=new P,Li=new P,Gi=new P,nr=new P,Kr=new P,$r=new P,Wi=new P;function Aa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Wi.fromArray(s,r);const a=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Tp=new Jn,ir=new P,Ra=new P;class pi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Tp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Ra)),this.expandByPoint(ir.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xi=new P,Ca=new P,Zr=new P,Di=new P,Pa=new P,Jr=new P,Ia=new P;class la{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ca.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Ca);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=Di.dot(this.direction),l=-Di.dot(Zr),c=Di.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ca).addScaledVector(Zr,d),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,i,r){Pa.subVectors(e,t),Jr.subVectors(n,t),Ia.crossVectors(Pa,Jr);let o=this.direction.dot(Ia),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);const l=a*this.direction.dot(Jr.crossVectors(Di,Jr));if(l<0)return null;const c=a*this.direction.dot(Pa.cross(Di));if(c<0||l+c>o)return null;const h=-a*Di.dot(Ia);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,p){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,p)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Ap)}lookAt(t,e,n){const i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ni.crossVectors(n,Un),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ni.crossVectors(n,Un)),Ni.normalize(),Qr.crossVectors(Un,Ni),i[0]=Ni.x,i[4]=Qr.x,i[8]=Un.x,i[1]=Ni.y,i[5]=Qr.y,i[9]=Un.y,i[2]=Ni.z,i[6]=Qr.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],y=n[7],_=n[11],M=n[15],S=i[0],w=i[4],R=i[8],T=i[12],b=i[1],C=i[5],D=i[9],z=i[13],U=i[2],H=i[6],O=i[10],k=i[14],F=i[3],X=i[7],$=i[11],J=i[15];return r[0]=o*S+a*b+l*U+c*F,r[4]=o*w+a*C+l*H+c*X,r[8]=o*R+a*D+l*O+c*$,r[12]=o*T+a*z+l*k+c*J,r[1]=h*S+u*b+d*U+f*F,r[5]=h*w+u*C+d*H+f*X,r[9]=h*R+u*D+d*O+f*$,r[13]=h*T+u*z+d*k+f*J,r[2]=g*S+x*b+p*U+m*F,r[6]=g*w+x*C+p*H+m*X,r[10]=g*R+x*D+p*O+m*$,r[14]=g*T+x*z+p*k+m*J,r[3]=v*S+y*b+_*U+M*F,r[7]=v*w+y*C+_*H+M*X,r[11]=v*R+y*D+_*O+M*$,r[15]=v*T+y*z+_*k+M*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*c-x*d*c+x*l*f-a*p*f-u*l*m+a*d*m,y=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*m+o*u*m,M=g*u*l-h*x*l-g*a*d+o*x*d+h*a*p-o*u*p,S=e*v+n*y+i*_+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return t[0]=v*w,t[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*m-n*d*m)*w,t[2]=(a*p*r-x*l*r+x*i*c-n*p*c-a*i*m+n*l*m)*w,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*w,t[4]=y*w,t[5]=(h*p*r-g*d*r+g*i*f-e*p*f-h*i*m+e*d*m)*w,t[6]=(g*l*r-o*p*r-g*i*c+e*p*c+o*i*m-e*l*m)*w,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*w,t[8]=_*w,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*m-e*u*m)*w,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*w,t[12]=M*w,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*p+e*u*p)*w,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*p-e*a*p)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,p=o*u,m=a*u,v=l*c,y=l*h,_=l*u,M=n.x,S=n.y,w=n.z;return i[0]=(1-(x+m))*M,i[1]=(f+_)*M,i[2]=(g-y)*M,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+m))*S,i[6]=(p+v)*S,i[7]=0,i[8]=(g+y)*w,i[9]=(p-v)*w,i[10]=(1-(d+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=us.set(i[0],i[1],i[2]).length();const o=us.set(i[4],i[5],i[6]).length(),a=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ti.copy(this);const c=1/r,h=1/o,u=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=hi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$o)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=hi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===hi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===$o)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new P,ti=new oe,Ep=new P(0,0,0),Ap=new P(1,1,1),Ni=new P,Qr=new P,Un=new P,ph=new oe,mh=new Pe;class dn{constructor(t=0,e=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Af{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rp=0;const gh=new P,fs=new Pe,vi=new oe,to=new P,sr=new P,Cp=new P,Pp=new Pe,xh=new P(1,0,0),vh=new P(0,1,0),_h=new P(0,0,1),yh={type:"added"},Ip={type:"removed"},ds={type:"childadded",child:null},La={type:"childremoved",child:null};class Ve extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new P,e=new dn,n=new Pe,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new ve}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(sr,to,this.up):vi.lookAt(to,sr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(vi),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),La.child=t,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new P(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new P,_i=new P,Da=new P,yi=new P,ps=new P,ms=new P,Mh=new P,Na=new P,Ua=new P,Fa=new P,za=new Ce,Oa=new Ce,Ba=new Ce;class jn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ei.subVectors(t,e),i.cross(ei);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ei.subVectors(i,e),_i.subVectors(n,e),Da.subVectors(t,e);const o=ei.dot(ei),a=ei.dot(_i),l=ei.dot(Da),c=_i.dot(_i),h=_i.dot(Da),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return za.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),za.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,n),Ba.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(Oa,r.y),o.addScaledVector(Ba,r.z),o}static isFrontFacing(t,e,n,i){return ei.subVectors(n,e),_i.subVectors(t,e),ei.cross(_i).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ei.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return jn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ps.subVectors(i,n),ms.subVectors(r,n),Na.subVectors(t,n);const l=ps.dot(Na),c=ms.dot(Na);if(l<=0&&c<=0)return e.copy(n);Ua.subVectors(t,i);const h=ps.dot(Ua),u=ms.dot(Ua);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ps,o);Fa.subVectors(t,r);const f=ps.dot(Fa),g=ms.dot(Fa);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ms,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Mh.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Mh,a);const m=1/(p+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},eo={h:0,s:0,l:0};function ka(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Il(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ka(o,r,t+1/3),this.g=ka(o,r,t),this.b=ka(o,r,t-1/3)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return we.workingToColorSpace(_n.copy(this),t),Math.round(ye(_n.r*255,0,255))*65536+Math.round(ye(_n.g*255,0,255))*256+Math.round(ye(_n.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=ze){we.workingToColorSpace(_n.copy(this),t);const e=_n.r,n=_n.g,i=_n.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(eo);const n=br(Ui.h,eo.h,e),i=br(Ui.s,eo.s,e),r=br(Ui.l,eo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new It;It.NAMES=Rf;let Lp=0;class ii extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Is,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==Sc&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $e extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new P,no=new St;let Dp=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}}class Cf extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pf extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Np=0;const Gn=new oe,Ha=new Ve,gs=new P,Fn=new Jn,rr=new Jn,ln=new P;class Ae extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?Pf:Cf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Fn.min,rr.min),Fn.expandByPoint(ln),ln.addVectors(Fn.max,rr.max),Fn.expandByPoint(ln)):(Fn.expandByPoint(rr.min),Fn.expandByPoint(rr.max))}Fn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),ln.add(gs)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;const c=new P,h=new P,u=new P,d=new St,f=new St,g=new St,x=new P,p=new P;function m(R,T,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[T].add(x),a[b].add(x),l[R].add(p),l[T].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,T=v.length;R<T;++R){const b=v[R],C=b.start,D=b.count;for(let z=C,U=C+D;z<U;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new P,_=new P,M=new P,S=new P;function w(R){M.fromBufferAttribute(i,R),S.copy(M);const T=a[R];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),_.crossVectors(S,T);const C=_.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,T=v.length;R<T;++R){const b=v[R],C=b.start,D=b.count;for(let z=C,U=C+D;z<U;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new oe,Xi=new la,io=new pi,bh=new P,so=new P,ro=new P,oo=new P,Va=new P,ao=new P,wh=new P,co=new P;class Yt extends Ve{constructor(t=new Ae,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Va.fromBufferAttribute(u,t),o?ao.addScaledVector(Va,h):ao.addScaledVector(Va.sub(e),h))}e.add(ao)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(io.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(io,bh)===null||Xi.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){const S=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);i=lo(this,m,t,n,c,h,u,S,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=lo(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){const S=_,w=_+1,R=_+2;i=lo(this,m,t,n,c,h,u,S,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=p,y=p+1,_=p+2;i=lo(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Up(s,t,e,n,i,r,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===si,a),l===null)return null;co.copy(a),co.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:s}}function lo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,so),s.getVertexPosition(l,ro),s.getVertexPosition(c,oo);const h=Up(s,t,e,n,so,ro,oo,wh);if(h){const u=new P;jn.getBarycoord(wh,so,ro,oo,u),i&&(h.uv=jn.getInterpolatedAttribute(i,a,l,c,u,new St)),r&&(h.uv1=jn.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};jn.getNormal(so,ro,oo,d.normal),h.face=d,h.barycoord=u}return h}class Dn extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,p,m,v,y,_,M,S,w,R,T){const b=_/w,C=M/R,D=_/2,z=M/2,U=S/2,H=w+1,O=R+1;let k=0,F=0;const X=new P;for(let $=0;$<O;$++){const J=$*C-z;for(let Mt=0;Mt<H;Mt++){const vt=Mt*b-D;X[x]=vt*v,X[p]=J*y,X[m]=U,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Mt/w),u.push(1-$/R),k+=1}}for(let $=0;$<R;$++)for(let J=0;J<w;J++){const Mt=d+J+H*$,vt=d+J+H*($+1),bt=d+(J+1)+H*($+1),Dt=d+(J+1)+H*$;l.push(Mt,vt,Dt),l.push(vt,bt,Dt),F+=6}a.addGroup(f,F,T),f+=F,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Tn(s){const t={};for(let e=0;e<s.length;e++){const n=Bs(s[e]);for(const i in n)t[i]=n[i]}return t}function Fp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function If(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const Fr={clone:Bs,merge:Tn};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Lf extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new P,Th=new St,Eh=new St;class En extends Lf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Eh),e.subVectors(Eh,Th)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xs=-90,vs=1;class Bp extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new En(xs,vs,t,e);i.layers=this.layers,this.add(i);const r=new En(xs,vs,t,e);r.layers=this.layers,this.add(r);const o=new En(xs,vs,t,e);o.layers=this.layers,this.add(o);const a=new En(xs,vs,t,e);a.layers=this.layers,this.add(a);const l=new En(xs,vs,t,e);l.layers=this.layers,this.add(l);const c=new En(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Df extends rn{constructor(t=[],e=Fs,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kp extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Df(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dn(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ai});r.uniforms.tEquirect.value=e;const o=new Yt(i,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=Mn),new Bp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class fe extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Dl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new Dl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vp extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Nf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wn=new P;class zr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),r=De(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pi extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let _s;const or=new P,ys=new P,Ms=new P,Ss=new St,ar=new St,Uf=new oe,ho=new P,cr=new P,uo=new P,Ah=new St,Wa=new St,Rh=new St;class fi extends Ve{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nf(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new zr(n,3,0,!1)),_s.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new St(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),Uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ms.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;fo(ho.set(-.5,-.5,0),Ms,o,ys,i,r),fo(cr.set(.5,-.5,0),Ms,o,ys,i,r),fo(uo.set(.5,.5,0),Ms,o,ys,i,r),Ah.set(0,0),Wa.set(1,0),Rh.set(1,1);let a=t.ray.intersectTriangle(ho,cr,uo,!1,or);if(a===null&&(fo(cr.set(-.5,.5,0),Ms,o,ys,i,r),Wa.set(0,1),a=t.ray.intersectTriangle(ho,uo,cr,!1,or),a===null))return;const l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:jn.getInterpolation(or,ho,cr,uo,Ah,Wa,Rh,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fo(s,t,e,n,i,r){Ss.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ar.x=r*Ss.x-i*Ss.y,ar.y=i*Ss.x+r*Ss.y):ar.copy(Ss),s.copy(t),s.x+=ar.x,s.y+=ar.y,s.applyMatrix4(Uf)}const Ch=new P,Ph=new Ce,Ih=new Ce,Gp=new P,Lh=new oe,po=new P,Xa=new pi,Dh=new oe,qa=new la;class Wp extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),t.ray.intersectsSphere(Xa)!==!1&&(Dh.copy(i).invert(),qa.copy(t.ray).applyMatrix4(Dh),!(this.boundingBox!==null&&qa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ce,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Ph.fromBufferAttribute(i.attributes.skinIndex,t),Ih.fromBufferAttribute(i.attributes.skinWeight,t),Ch.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Ih.getComponent(r);if(o!==0){const a=Ph.getComponent(r);Lh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Gp.copy(Ch).applyMatrix4(Lh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Ff extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class js extends rn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Sn,h=Sn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nh=new oe,Xp=new oe;class Nl{constructor(t=[],e=[]){this.uuid=$n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new oe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Xp;Nh.multiplyMatrices(a,e[r]),Nh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Nl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new js(e,t,t,An,Kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ff),this.bones.push(o),this.boneInverses.push(new oe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Or extends He{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const bs=new oe,Uh=new oe,mo=[],Fh=new Jn,qp=new oe,lr=new Yt,hr=new pi;class Ln extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),Fh.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Fh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),hr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),Uh.multiplyMatrices(n,bs),lr.matrixWorld=Uh,lr.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){const l=mo[o];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(i*this.count),i,this.count,ca,Kn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ya=new P,Yp=new P,jp=new ve;class $i{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ya.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jp.getNormalMatrix(t),i=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new pi,Kp=new St(.5,.5),go=new P;class Ul{constructor(t=new $i,e=new $i,n=new $i,i=new $i,r=new $i,o=new $i){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(i[0].setComponents(c-o,f-h,m-g,M-v).normalize(),i[1].setComponents(c+o,f+h,m+g,M+v).normalize(),i[2].setComponents(c+a,f+u,m+x,M+y).normalize(),i[3].setComponents(c-a,f-u,m-x,M-y).normalize(),n)i[4].setComponents(l,d,p,_).normalize(),i[5].setComponents(c-l,f-d,m-p,M-_).normalize();else if(i[4].setComponents(c-l,f-d,m-p,M-_).normalize(),e===hi)i[5].setComponents(c+l,f+d,m+p,M+_).normalize();else if(e===$o)i[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);const e=Kp.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(go.x=i.normal.x>0?t.max.x:t.min.x,go.y=i.normal.y>0?t.max.y:t.min.y,go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zf extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Zo=new P,Jo=new P,zh=new oe,ur=new la,xo=new pi,ja=new P,Oh=new P;class Fl extends Ve{constructor(t=new Ae,e=new zf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Zo.fromBufferAttribute(e,i-1),Jo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Zo.distanceTo(Jo);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;zh.copy(i).invert(),ur.copy(t.ray).applyMatrix4(zh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){const m=h.getX(x),v=h.getX(x+1),y=vo(this,t,ur,l,m,v,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(f),m=vo(this,t,ur,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){const m=vo(this,t,ur,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=vo(this,t,ur,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vo(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Zo.fromBufferAttribute(a,i),Jo.fromBufferAttribute(a,r),e.distanceSqToSegment(Zo,Jo,ja,Oh)>n)return;ja.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ja);if(!(c<t.near||c>t.far))return{distance:c,point:Oh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Bh=new P,kh=new P;class $p extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Bh.fromBufferAttribute(e,i),kh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bh.distanceTo(kh);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zp extends Fl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class zl extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hh=new oe,cl=new la,_o=new pi,yo=new P;class Qo extends Ve{constructor(t=new Ae,e=new zl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Hh.copy(i).invert(),cl.copy(t.ray).applyMatrix4(Hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const p=c.getX(g);yo.fromBufferAttribute(u,p),Vh(yo,p,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)yo.fromBufferAttribute(u,g),Vh(yo,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vh(s,t,e,n,i,r,o){const a=cl.distanceSqToPoint(s);if(a<e){const l=new P;cl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Hi extends rn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Of extends rn{constructor(t,e,n=is,i,r,o,a=Sn,l=Sn,c,h=Pr,u=1){if(h!==Pr&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Bf extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Br extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Oe extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function v(){const _=new P,M=new P;let S=0;const w=(e-t)/n;for(let R=0;R<=r;R++){const T=[],b=R/r,C=b*(e-t)+t;for(let D=0;D<=i;D++){const z=D/i,U=z*l+a,H=Math.sin(U),O=Math.cos(U);M.x=C*H,M.y=-b*n+p,M.z=C*O,u.push(M.x,M.y,M.z),_.set(H,w,O).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-b),T.push(g++)}x.push(T)}for(let R=0;R<i;R++)for(let T=0;T<r;T++){const b=x[T][R],C=x[T+1][R],D=x[T+1][R+1],z=x[T][R+1];(t>0||T!==0)&&(h.push(b,C,z),S+=3),(e>0||T!==r-1)&&(h.push(C,D,z),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){const M=g,S=new St,w=new P;let R=0;const T=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;const C=g;for(let D=0;D<=i;D++){const U=D/i*l+a,H=Math.cos(U),O=Math.sin(U);w.x=T*O,w.y=p*b,w.z=T*H,u.push(w.x,w.y,w.z),d.push(0,b,0),S.x=H*.5+.5,S.y=O*.5*b+.5,f.push(S.x,S.y),g++}for(let D=0;D<i;D++){const z=M+D,U=C+D;_===!0?h.push(U,U+1,z):h.push(U+1,U,z),R+=3}c.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ta extends Oe{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ta(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ol extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new P,_=new P,M=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],_),f(e[S+2],M),l(y,_,M,v)}function l(v,y,_,M){const S=M+1,w=[];for(let R=0;R<=S;R++){w[R]=[];const T=v.clone().lerp(_,R/S),b=y.clone().lerp(_,R/S),C=S-R;for(let D=0;D<=C;D++)D===0&&R===S?w[R][D]=T:w[R][D]=T.clone().lerp(b,D/C)}for(let R=0;R<S;R++)for(let T=0;T<2*(S-R)-1;T++){const b=Math.floor(T/2);T%2===0?(d(w[R][b+1]),d(w[R+1][b]),d(w[R][b])):(d(w[R][b+1]),d(w[R+1][b+1]),d(w[R+1][b]))}}function c(v){const y=new P;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const _=p(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;o.push(_,1-M)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],M=o[v+4],S=Math.max(y,_,M),w=Math.min(y,_,M);S>.9&&w<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){const _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const v=new P,y=new P,_=new P,M=new P,S=new St,w=new St,R=new St;for(let T=0,b=0;T<r.length;T+=9,b+=6){v.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),S.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),M.copy(v).add(y).add(_).divideScalar(3);const C=p(M);x(S,b+0,v,C),x(w,b+2,y,C),x(R,b+4,_,C)}}function x(v,y,_,M){M<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=M/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.vertices,t.indices,t.radius,t.details)}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new St:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],r=[],o=[],a=new P,l=new oe;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bl extends mi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Jp extends Bl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Mo=new P,Ka=new kl,$a=new kl,Za=new kl;class kf extends mi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Mo.subVectors(i[0],i[1]).add(i[0]),c=Mo);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Mo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ka.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),$a.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),Za.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$a.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Za.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ka.calc(l),$a.calc(l),Za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Qp(s,t){const e=1-s;return e*e*t}function t0(s,t){return 2*(1-s)*s*t}function e0(s,t){return s*s*t}function wr(s,t,e,n){return Qp(s,t)+t0(s,e)+e0(s,n)}function n0(s,t){const e=1-s;return e*e*e*t}function i0(s,t){const e=1-s;return 3*e*e*s*t}function s0(s,t){return 3*(1-s)*s*s*t}function r0(s,t){return s*s*s*t}function Tr(s,t,e,n,i){return n0(s,t)+i0(s,e)+s0(s,n)+r0(s,i)}class Hf extends mi{constructor(t=new St,e=new St,n=new St,i=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new St){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,i.x,r.x,o.x,a.x),Tr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class o0 extends mi{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,i.x,r.x,o.x,a.x),Tr(t,i.y,r.y,o.y,a.y),Tr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vf extends mi{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a0 extends mi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends mi{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,i.x,r.x,o.x),wr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wf extends mi{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,i.x,r.x,o.x),wr(t,i.y,r.y,o.y),wr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Gh(a,l.x,c.x,h.x,u.x),Gh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new St().fromArray(i))}return this}}var ea=Object.freeze({__proto__:null,ArcCurve:Jp,CatmullRomCurve3:kf,CubicBezierCurve:Hf,CubicBezierCurve3:o0,EllipseCurve:Bl,LineCurve:Vf,LineCurve3:a0,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:Wf,SplineCurve:Xf});class c0 extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ea[i.type]().fromJSON(i))}return this}}class na extends c0{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Vf(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Gf(this.currentPoint.clone(),new St(t,e),new St(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Hf(this.currentPoint.clone(),new St(t,e),new St(n,i),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Xf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Bl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ks extends na{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new na().fromJSON(i))}return this}}function l0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=qf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=p0(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],g=s[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return kr(r,o,e,a,l,c,0),o}function qf(s,t,e,n,i){let r;if(i===T0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Wh(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Wh(o/n|0,s[o],s[o+1],r);return r&&ks(r,r.next)&&(Vr(r),r=r.next),r}function ss(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ks(e,e.next)||qe(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&_0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?u0(s,n,i,r):h0(s)){t.push(l.i,s.i,c.i),Vr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=f0(ss(s),t),kr(s,t,e,n,i,r,2)):o===2&&d0(s,t,e,n,i,r):kr(ss(s),t,e,n,i,r,1);break}}}function h0(s){const t=s.prev,e=s,n=s.next;if(qe(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&_r(i,a,r,l,o,c,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(s,t,e,n){const i=s.prev,r=s,o=s.next;if(qe(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),p=Math.max(h,u,d),m=ll(f,g,t,e,n),v=ll(x,p,t,e,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&_r(a,h,l,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&_r(a,h,l,u,c,d,_.x,_.y)&&qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&_r(a,h,l,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&_r(a,h,l,u,c,d,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function f0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ks(n,i)&&jf(n,e,e.next,i)&&Hr(n,i)&&Hr(i,n)&&(t.push(n.i,e.i,i.i),Vr(e),Vr(e.next),e=s=i),e=e.next}while(e!==s);return ss(e)}function d0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let l=Kf(o,a);o=ss(o,o.next),l=ss(l,l.next),kr(o,t,e,n,i,r,0),kr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function p0(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=qf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(M0(c))}i.sort(m0);for(let r=0;r<i.length;r++)e=g0(i[r],e);return e}function m0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function g0(s,t){const e=x0(s,t);if(!e)return t;const n=Kf(e,s);return ss(n,n.next),ss(e,e.next)}function x0(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(ks(s,e))return e;do{if(ks(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Hr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&v0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function v0(s,t){return qe(s.prev,s,t.prev)<0&&qe(t.next,s,s.next)<0}function _0(s,t,e,n){let i=s;do i.z===0&&(i.z=ll(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,y0(i)}function y0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ll(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function M0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Yf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function _r(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Yf(s,t,e,n,i,r,o,a)}function S0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!b0(s,t)&&(Hr(s,t)&&Hr(t,s)&&w0(s,t)&&(qe(s.prev,s,t.prev)||qe(s,t.prev,t))||ks(s,t)&&qe(s.prev,s,s.next)>0&&qe(t.prev,t,t.next)>0)}function qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ks(s,t){return s.x===t.x&&s.y===t.y}function jf(s,t,e,n){const i=bo(qe(s,t,e)),r=bo(qe(s,t,n)),o=bo(qe(e,n,s)),a=bo(qe(e,n,t));return!!(i!==r&&o!==a||i===0&&So(s,e,t)||r===0&&So(s,n,t)||o===0&&So(e,s,n)||a===0&&So(e,t,n))}function So(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function bo(s){return s>0?1:s<0?-1:0}function b0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&jf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Hr(s,t){return qe(s.prev,s,s.next)<0?qe(s,t,s.next)>=0&&qe(s,s.prev,t)>=0:qe(s,t,s.prev)<0||qe(s,s.next,t)<0}function w0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Kf(s,t){const e=hl(s.i,s.x,s.y),n=hl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wh(s,t,e,n){const i=hl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class E0{static triangulate(t,e,n=2){return l0(t,e,n)}}class Ti{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ti.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Xh(t),qh(n,t);let o=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,qh(n,e[l]);const a=E0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Xh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function qh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ha extends Ae{constructor(t=new Ks([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new re(i,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:A0;let y,_=!1,M,S,w,R;m&&(y=m.getSpacedPoints(h),_=!0,d=!1,M=m.computeFrenetFrames(h,!1),S=new P,w=new P,R=new P),d||(p=0,f=0,g=0,x=0);const T=a.extractPoints(c);let b=T.shape;const C=T.holes;if(!Ti.isClockWise(b)){b=b.reverse();for(let ut=0,dt=C.length;ut<dt;ut++){const ht=C[ut];Ti.isClockWise(ht)&&(C[ut]=ht.reverse())}}function z(ut){const ht=10000000000000001e-36;let E=ut[0];for(let N=1;N<=ut.length;N++){const B=N%ut.length,W=ut[B],Q=W.x-E.x,st=W.y-E.y,I=Q*Q+st*st,A=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(E.x),Math.abs(E.y)),K=ht*A*A;if(I<=K){ut.splice(B,1),N--;continue}E=W}}z(b),C.forEach(z);const U=C.length,H=b;for(let ut=0;ut<U;ut++){const dt=C[ut];b=b.concat(dt)}function O(ut,dt,ht){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(dt,ht)}const k=b.length;function F(ut,dt,ht){let E,N,B;const W=ut.x-dt.x,Q=ut.y-dt.y,st=ht.x-ut.x,I=ht.y-ut.y,A=W*W+Q*Q,K=W*I-Q*st;if(Math.abs(K)>Number.EPSILON){const it=Math.sqrt(A),mt=Math.sqrt(st*st+I*I),at=dt.x-Q/it,jt=dt.y+W/it,gt=ht.x-I/mt,Kt=ht.y+st/mt,Zt=((gt-at)*I-(Kt-jt)*st)/(W*I-Q*st);E=at+W*Zt-ut.x,N=jt+Q*Zt-ut.y;const At=E*E+N*N;if(At<=2)return new St(E,N);B=Math.sqrt(At/2)}else{let it=!1;W>Number.EPSILON?st>Number.EPSILON&&(it=!0):W<-Number.EPSILON?st<-Number.EPSILON&&(it=!0):Math.sign(Q)===Math.sign(I)&&(it=!0),it?(E=-Q,N=W,B=Math.sqrt(A)):(E=W,N=Q,B=Math.sqrt(A/2))}return new St(E/B,N/B)}const X=[];for(let ut=0,dt=H.length,ht=dt-1,E=ut+1;ut<dt;ut++,ht++,E++)ht===dt&&(ht=0),E===dt&&(E=0),X[ut]=F(H[ut],H[ht],H[E]);const $=[];let J,Mt=X.concat();for(let ut=0,dt=U;ut<dt;ut++){const ht=C[ut];J=[];for(let E=0,N=ht.length,B=N-1,W=E+1;E<N;E++,B++,W++)B===N&&(B=0),W===N&&(W=0),J[E]=F(ht[E],ht[B],ht[W]);$.push(J),Mt=Mt.concat(J)}let vt;if(p===0)vt=Ti.triangulateShape(H,C);else{const ut=[],dt=[];for(let ht=0;ht<p;ht++){const E=ht/p,N=f*Math.cos(E*Math.PI/2),B=g*Math.sin(E*Math.PI/2)+x;for(let W=0,Q=H.length;W<Q;W++){const st=O(H[W],X[W],B);Lt(st.x,st.y,-N),E===0&&ut.push(st)}for(let W=0,Q=U;W<Q;W++){const st=C[W];J=$[W];const I=[];for(let A=0,K=st.length;A<K;A++){const it=O(st[A],J[A],B);Lt(it.x,it.y,-N),E===0&&I.push(it)}E===0&&dt.push(I)}}vt=Ti.triangulateShape(ut,dt)}const bt=vt.length,Dt=g+x;for(let ut=0;ut<k;ut++){const dt=d?O(b[ut],Mt[ut],Dt):b[ut];_?(w.copy(M.normals[0]).multiplyScalar(dt.x),S.copy(M.binormals[0]).multiplyScalar(dt.y),R.copy(y[0]).add(w).add(S),Lt(R.x,R.y,R.z)):Lt(dt.x,dt.y,0)}for(let ut=1;ut<=h;ut++)for(let dt=0;dt<k;dt++){const ht=d?O(b[dt],Mt[dt],Dt):b[dt];_?(w.copy(M.normals[ut]).multiplyScalar(ht.x),S.copy(M.binormals[ut]).multiplyScalar(ht.y),R.copy(y[ut]).add(w).add(S),Lt(R.x,R.y,R.z)):Lt(ht.x,ht.y,u/h*ut)}for(let ut=p-1;ut>=0;ut--){const dt=ut/p,ht=f*Math.cos(dt*Math.PI/2),E=g*Math.sin(dt*Math.PI/2)+x;for(let N=0,B=H.length;N<B;N++){const W=O(H[N],X[N],E);Lt(W.x,W.y,u+ht)}for(let N=0,B=C.length;N<B;N++){const W=C[N];J=$[N];for(let Q=0,st=W.length;Q<st;Q++){const I=O(W[Q],J[Q],E);_?Lt(I.x,I.y+y[h-1].y,y[h-1].x+ht):Lt(I.x,I.y,u+ht)}}}et(),lt();function et(){const ut=i.length/3;if(d){let dt=0,ht=k*dt;for(let E=0;E<bt;E++){const N=vt[E];Ut(N[2]+ht,N[1]+ht,N[0]+ht)}dt=h+p*2,ht=k*dt;for(let E=0;E<bt;E++){const N=vt[E];Ut(N[0]+ht,N[1]+ht,N[2]+ht)}}else{for(let dt=0;dt<bt;dt++){const ht=vt[dt];Ut(ht[2],ht[1],ht[0])}for(let dt=0;dt<bt;dt++){const ht=vt[dt];Ut(ht[0]+k*h,ht[1]+k*h,ht[2]+k*h)}}n.addGroup(ut,i.length/3-ut,0)}function lt(){const ut=i.length/3;let dt=0;Ct(H,dt),dt+=H.length;for(let ht=0,E=C.length;ht<E;ht++){const N=C[ht];Ct(N,dt),dt+=N.length}n.addGroup(ut,i.length/3-ut,1)}function Ct(ut,dt){let ht=ut.length;for(;--ht>=0;){const E=ht;let N=ht-1;N<0&&(N=ut.length-1);for(let B=0,W=h+p*2;B<W;B++){const Q=k*B,st=k*(B+1),I=dt+E+Q,A=dt+N+Q,K=dt+N+st,it=dt+E+st;ue(I,A,K,it)}}}function Lt(ut,dt,ht){l.push(ut),l.push(dt),l.push(ht)}function Ut(ut,dt,ht){ge(ut),ge(dt),ge(ht);const E=i.length/3,N=v.generateTopUV(n,i,E-3,E-2,E-1);V(N[0]),V(N[1]),V(N[2])}function ue(ut,dt,ht,E){ge(ut),ge(dt),ge(E),ge(dt),ge(ht),ge(E);const N=i.length/3,B=v.generateSideWallUV(n,i,N-6,N-3,N-2,N-1);V(B[0]),V(B[1]),V(B[3]),V(B[1]),V(B[2]),V(B[3])}function ge(ut){i.push(l[ut*3+0]),i.push(l[ut*3+1]),i.push(l[ut*3+2])}function V(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return R0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ea[i.type]().fromJSON(i)),new ha(n,t.options)}}const A0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-g),new St(x,1-m)]:[new St(a,1-l),new St(h,1-u),new St(f,1-g),new St(p,1-m)]}};function R0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ua extends Ol{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ua(t.radius,t.detail)}}class fn extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*d-o;for(let y=0;y<c;y++){const _=y*u-r;g.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const y=v+c*m,_=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;f.push(y,_,S),f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gr extends Ae{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new P,g=new St;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){const p=x*(n+1);for(let m=0;m<n;m++){const v=m+p,y=v,_=v+n+1,M=v+n+2,S=v+1;a.push(y,_,S),a.push(_,M,S)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fa extends Ae{constructor(t=new Ks([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(i,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];Ti.isClockWise(v)===!0&&(g[p]=v.reverse())}const x=Ti.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){const v=f[p];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){const v=x[p],y=v[0]+u,_=v[1]+u,M=v[2]+u;n.push(y,_,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return C0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new fa(n,t.curveSegments)}}function C0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class nn extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const v=[],y=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){const S=M/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(S+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const y=h[m][v+1],_=h[m][v],M=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(y,_,S),(m!==n-1||l<Math.PI)&&f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ki extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,v=(i+1)*f+g;o.push(x,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Hl extends Ae{constructor(t=new Wf(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new St;let h=new P;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),m()}function p(y){h=t.getPointAt(y/e,h);const _=o.normals[y],M=o.binormals[y];for(let S=0;S<=i;S++){const w=S/i*Math.PI*2,R=Math.sin(w),T=-Math.cos(w);l.x=T*_.x+R*M.x,l.y=T*_.y+R*M.y,l.z=T*_.z+R*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){const M=(i+1)*(y-1)+(_-1),S=(i+1)*y+(_-1),w=(i+1)*y+_,R=(i+1)*(y-1)+_;g.push(M,S,R),g.push(S,w,R)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Hl(new ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class P0 extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Be extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kn extends Be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $f extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class I0 extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function wo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function L0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function D0(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Yh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Zf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Xr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class N0 extends Xr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-n;break;case oh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,l=2*n-e;break;case oh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+v*o[c+M]+y*o[l+M]+_*o[u+M];return r}}class U0 extends Xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class F0 extends Xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ri{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new F0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new U0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new N0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case Dr:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&L0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sa,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Dr;class $s extends ri{constructor(t,e,n){super(t,e,n)}}$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Lr;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;class Jf extends ri{constructor(t,e,n,i){super(t,e,n,i)}}Jf.prototype.ValueTypeName="color";class Hs extends ri{constructor(t,e,n,i){super(t,e,n,i)}}Hs.prototype.ValueTypeName="number";class z0 extends Xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Vs extends ri{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new z0(this.times,this.values,this.getValueSize(),t)}}Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends ri{constructor(t,e,n){super(t,e,n)}}Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Lr;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends ri{constructor(t,e,n,i){super(t,e,n,i)}}Gs.prototype.ValueTypeName="vector";class O0{constructor(t="",e=-1,n=[],i=Wd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(k0(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(ri.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=D0(l);l=Yh(l,1,h),c=Yh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Hs(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,x){if(f.length!==0){const p=[],m=[];Zf(f,p,m,g),p.length!==0&&x.push(new u(d,p,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const p=[],m=[];for(let v=0;v!==d[g].morphTargets.length;++v){const y=d[g];p.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new Hs(".morphTargetInfluence["+x+"]",p,m))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Gs,f+".position",d,"pos",i),n(Vs,f+".quaternion",d,"rot",i),n(Gs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function B0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hs;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return Jf;case"quaternion":return Vs;case"bool":case"boolean":return $s;case"string":return Zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function k0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=B0(s.type);if(s.times===void 0){const e=[],n=[];Zf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Ei={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class H0{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const V0=new H0;class Js{constructor(t){this.manager=t!==void 0?t:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Js.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mi={};class G0 extends Error{constructor(t,e){super(t),this.response=e}}class Qf extends Js{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ei.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Mi[t]!==void 0){Mi[t].push({onLoad:e,onProgress:n,onError:i});return}Mi[t]=[],Mi[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Mi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const p=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;const M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let S=0,w=h.length;S<w;S++){const R=h[S];R.onProgress&&R.onProgress(M)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(p)}else throw new G0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ei.add(`file:${t}`,c);const h=Mi[t];delete Mi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Mi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Mi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ws=new WeakMap;class W0 extends Js{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ei.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ws.get(o);u===void 0&&(u=[],ws.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=Nr("img");function l(){h(),e&&e(this);const u=ws.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ws.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Ei.remove(`image:${t}`);const d=ws.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ei.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class td extends Js{constructor(t){super(t)}load(t,e,n,i){const r=new rn,o=new W0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class da extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X0 extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new oe,jh=new P,Kh=new P;class Vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ul,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class q0 extends Vl{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Os*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Y0 extends da{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new q0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const $h=new oe,fr=new P,Qa=new P;class j0 extends Vl{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(fr),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),i.makeTranslation(-fr.x,-fr.y,-fr.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,n.coordinateSystem,n.reversedDepth)}}class ns extends da{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new j0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pa extends Lf{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class K0 extends Vl{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ul extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new K0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Er{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class $0 extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const tc=new WeakMap;class Z0 extends Js{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ei.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(tc.has(o)===!0)i&&i(tc.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),tc.set(l,c),Ei.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ei.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class J0 extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Q0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Gl="\\[\\]\\.:\\/",tm=new RegExp("["+Gl+"]","g"),Wl="[^"+Gl+"]",em="[^"+Gl.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Wl),im=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),om=new RegExp("^"+nm+im+sm+rm+"$"),am=["material","materials","bones","map"];class cm{constructor(t,e,n){const i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ne.Composite(t,e,n):new Ne(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){const e=om.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ne.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=cm;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Zh(s,t,e,n){const i=lm(n);switch(e){case vf:return s*t;case ca:return s*t/i.components*i.byteLength;case Rl:return s*t/i.components*i.byteLength;case yf:return s*t*2/i.components*i.byteLength;case Cl:return s*t*2/i.components*i.byteLength;case _f:return s*t*3/i.components*i.byteLength;case An:return s*t*4/i.components*i.byteLength;case Pl:return s*t*4/i.components*i.byteLength;case Bo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Uc:return Math.max(s,16)*Math.max(t,8)/4;case Lc:case Nc:return Math.max(s,8)*Math.max(t,8)/2;case Fc:case zc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Qc:case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case sl:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(s){switch(s){case di:case pf:return{byteLength:1,components:1};case Rr:case mf:case ui:return{byteLength:2,components:1};case El:case Al:return{byteLength:2,components:4};case is:case Tl:case Kn:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);function ed(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hm(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,lg=`struct PhysicalMaterial {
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
}`,hg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ux=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,_x=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ex=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,zx=`#define TOON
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
}`,Ox=`uniform float size;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Vx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:vm,batching_pars_vertex:_m,batching_vertex:ym,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Pm,color_pars_fragment:Im,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:zm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:km,colorspace_fragment:Hm,colorspace_pars_fragment:Vm,envmap_fragment:Gm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:ig,envmap_vertex:Ym,fog_vertex:jm,fog_pars_vertex:Km,fog_fragment:$m,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:cg,lights_physical_pars_fragment:lg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:fg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:xg,map_pars_fragment:vg,map_particle_fragment:_g,map_particle_pars_fragment:yg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:bg,morphcolor_vertex:wg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Eg,morphtarget_vertex:Ag,normal_fragment_begin:Rg,normal_fragment_maps:Cg,normal_pars_fragment:Pg,normal_pars_vertex:Ig,normal_vertex:Lg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:zg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:kg,project_vertex:Hg,dithering_fragment:Vg,dithering_pars_fragment:Gg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:jg,shadowmask_pars_fragment:Kg,skinbase_vertex:$g,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Qg,specularmap_fragment:tx,specularmap_pars_fragment:ex,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:sx,transmission_pars_fragment:rx,uv_pars_fragment:ox,uv_pars_vertex:ax,uv_vertex:cx,worldpos_vertex:lx,background_vert:hx,background_frag:ux,backgroundCube_vert:fx,backgroundCube_frag:dx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:xx,distanceRGBA_vert:vx,distanceRGBA_frag:_x,equirect_vert:yx,equirect_frag:Mx,linedashed_vert:Sx,linedashed_frag:bx,meshbasic_vert:wx,meshbasic_frag:Tx,meshlambert_vert:Ex,meshlambert_frag:Ax,meshmatcap_vert:Rx,meshmatcap_frag:Cx,meshnormal_vert:Px,meshnormal_frag:Ix,meshphong_vert:Lx,meshphong_frag:Dx,meshphysical_vert:Nx,meshphysical_frag:Ux,meshtoon_vert:Fx,meshtoon_frag:zx,points_vert:Ox,points_frag:Bx,shadow_vert:kx,shadow_frag:Hx,sprite_vert:Vx,sprite_frag:Gx},Bt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ai={basic:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Tn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Tn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new It(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Tn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Tn([Bt.points,Bt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Tn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Tn([Bt.common,Bt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Tn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Tn([Bt.sprite,Bt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Tn([Bt.common,Bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Tn([Bt.lights,Bt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ai.physical={uniforms:Tn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const To={r:0,b:0,g:0},Yi=new dn,Wx=new oe;function Xx(s,t,e,n,i,r,o){const a=new It(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1;const M=g(y);M===null?m(a,l):M&&M.isColor&&(m(M,1),_=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,_){const M=g(_);M&&(M.isCubeTexture||M.mapping===aa)?(h===void 0&&(h=new Yt(new Dn(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Bs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Yi.copy(_.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(Yi)),h.material.toneMapped=we.getTransfer(M.colorSpace)!==Le,(u!==M||d!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Yt(new fn(2,2),new Ie({name:"BackgroundMaterial",uniforms:Bs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=we.getTransfer(M.colorSpace)!==Le,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(To,If(s)),n.buffers.color.setClear(To.r,To.g,To.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:p,dispose:v}}function qx(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(b,C,D,z,U){let H=!1;const O=u(z,D,C);r!==O&&(r=O,c(r.object)),H=f(b,z,D,U),H&&g(b,z,D,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,C,D,z),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,D){const z=D.wireframe===!0;let U=n[b.id];U===void 0&&(U={},n[b.id]=U);let H=U[C.id];H===void 0&&(H={},U[C.id]=H);let O=H[z];return O===void 0&&(O=d(l()),H[z]=O),O}function d(b){const C=[],D=[],z=[];for(let U=0;U<e;U++)C[U]=0,D[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,C,D,z){const U=r.attributes,H=C.attributes;let O=0;const k=D.getAttributes();for(const F in k)if(k[F].location>=0){const $=U[F];let J=H[F];if(J===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),$===void 0||$.attribute!==J||J&&$.data!==J.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function g(b,C,D,z){const U={},H=C.attributes;let O=0;const k=D.getAttributes();for(const F in k)if(k[F].location>=0){let $=H[F];$===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&($=b.instanceColor));const J={};J.attribute=$,$&&$.data&&(J.data=$.data),U[F]=J,O++}r.attributes=U,r.attributesNum=O,r.index=z}function x(){const b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function p(b){m(b,0)}function m(b,C){const D=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;D[b]=1,z[b]===0&&(s.enableVertexAttribArray(b),z[b]=1),U[b]!==C&&(s.vertexAttribDivisor(b,C),U[b]=C)}function v(){const b=r.newAttributes,C=r.enabledAttributes;for(let D=0,z=C.length;D<z;D++)C[D]!==b[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function y(b,C,D,z,U,H,O){O===!0?s.vertexAttribIPointer(b,C,D,U,H):s.vertexAttribPointer(b,C,D,z,U,H)}function _(b,C,D,z){x();const U=z.attributes,H=D.getAttributes(),O=C.defaultAttributeValues;for(const k in H){const F=H[k];if(F.location>=0){let X=U[k];if(X===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){const $=X.normalized,J=X.itemSize,Mt=t.get(X);if(Mt===void 0)continue;const vt=Mt.buffer,bt=Mt.type,Dt=Mt.bytesPerElement,et=bt===s.INT||bt===s.UNSIGNED_INT||X.gpuType===Tl;if(X.isInterleavedBufferAttribute){const lt=X.data,Ct=lt.stride,Lt=X.offset;if(lt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<F.locationSize;Ut++)m(F.location+Ut,lt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<F.locationSize;Ut++)p(F.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,vt);for(let Ut=0;Ut<F.locationSize;Ut++)y(F.location+Ut,J/F.locationSize,bt,$,Ct*Dt,(Lt+J/F.locationSize*Ut)*Dt,et)}else{if(X.isInstancedBufferAttribute){for(let lt=0;lt<F.locationSize;lt++)m(F.location+lt,X.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let lt=0;lt<F.locationSize;lt++)p(F.location+lt);s.bindBuffer(s.ARRAY_BUFFER,vt);for(let lt=0;lt<F.locationSize;lt++)y(F.location+lt,J/F.locationSize,bt,$,J*Dt,J/F.locationSize*lt*Dt,et)}}else if(O!==void 0){const $=O[k];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(F.location,$);break;case 3:s.vertexAttrib3fv(F.location,$);break;case 4:s.vertexAttrib4fv(F.location,$);break;default:s.vertexAttrib1fv(F.location,$)}}}}v()}function M(){R();for(const b in n){const C=n[b];for(const D in C){const z=C[D];for(const U in z)h(z[U].object),delete z[U];delete C[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const D in C){const z=C[D];for(const U in z)h(z[U].object),delete z[U];delete C[D]}delete n[b.id]}function w(b){for(const C in n){const D=n[C];if(D[b.id]===void 0)continue;const z=D[b.id];for(const U in z)h(z[U].object),delete z[U];delete D[b.id]}}function R(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Yx(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==An&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==di&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Kn&&!R)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:S}}function Kx(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new $i,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const v=r?0:n,y=v*4;let _=m.clippingState||null;l.value=_,_=h(g,d,y,f);for(let M=0;M!==y;++M)_[M]=e[M];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function $x(s){let t=new WeakMap;function e(o,a){return a===Pc?o.mapping=Fs:a===Ic&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Pc||a===Ic)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kp(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Cs=4,Jh=[.125,.215,.35,.446,.526,.582],ts=20,ec=new pa,Qh=new It;let nc=null,ic=0,sc=0,rc=!1;const Zi=(1+Math.sqrt(5))/2,Ts=1/Zi,tu=[new P(-Zi,Ts,0),new P(Zi,Ts,0),new P(-Ts,0,Zi),new P(Ts,0,Zi),new P(0,Zi,-Ts),new P(0,Zi,Ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Zx=new P;class eu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Zx}=r;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:ui,format:An,colorSpace:Cn,depthBuffer:!1},i=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=Qx(r,t,e)}return i}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,ec)}_sceneToCubeUV(t,e,n,i,r){const l=new En(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Qh),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new $e({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),p=new Yt(new Dn,x);let m=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Qh),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const M=this._cubeSize;Eo(i,_*M,y>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Fs||t.mapping===zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Eo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ec)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tu[(i-r-1)%tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Yt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ts;p>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ts}`);const m=[];let v=0;for(let w=0;w<ts;++w){const R=w/x,T=Math.exp(-R*R/2);m.push(T),w===0?v+=T:w<p&&(v+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[i],M=3*_*(i>y-Cs?i-y+Cs:0),S=4*(this._cubeSize-_);Eo(e,M,S,3*_,2*_),l.setRenderTarget(e),l.render(u,ec)}}function Jx(s){const t=[],e=[],n=[];let i=s;const r=s-Cs+1+Jh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Cs?l=Jh[o-s+Cs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),y=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let S=0;S<f;S++){const w=S%3*2/3-1,R=S>2?0:-1,T=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(T,x*g*S),y.set(d,p*g*S);const b=[S,S,S,S,S,S];_.set(b,m*g*S)}const M=new Ae;M.setAttribute("position",new He(v,x)),M.setAttribute("uv",new He(y,p)),M.setAttribute("faceIndex",new He(_,m)),t.push(M),i>Cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(s,t,e){const n=new Zn(s,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Qx(s,t,e){const n=new Float32Array(ts),i=new P(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function iu(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function su(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function tv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Pc||l===Ic,h=l===Fs||l===zs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new eu(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new eu(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ev(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nv(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){const M=v[y+0],S=v[y+1],w=v[y+2];d.push(M,S,S,w,w,M)}}else if(g!==void 0){const v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const M=y+0,S=y+1,w=y+2;d.push(M,S,S,w,w,M)}}else return;const p=new(Tf(d)?Pf:Cf)(d,1);p.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function iv(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rv(s,t,e){const n=new WeakMap,i=new Ce;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let M=a.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*S*4*u),R=new Ef(w,M,S,u);R.type=Kn,R.needsUpdate=!0;const T=_*4;for(let C=0;C<u;C++){const D=m[C],z=v[C],U=y[C],H=M*S*4*C;for(let O=0;O<D.count;O++){const k=O*T;g===!0&&(i.fromBufferAttribute(D,O),w[H+k+0]=i.x,w[H+k+1]=i.y,w[H+k+2]=i.z,w[H+k+3]=0),x===!0&&(i.fromBufferAttribute(z,O),w[H+k+4]=i.x,w[H+k+5]=i.y,w[H+k+6]=i.z,w[H+k+7]=0),p===!0&&(i.fromBufferAttribute(U,O),w[H+k+8]=i.x,w[H+k+9]=i.y,w[H+k+10]=i.z,w[H+k+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new St(M,S)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ov(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const nd=new rn,ru=new Of(1,1),id=new Ef,sd=new wp,rd=new Df,ou=[],au=[],cu=new Float32Array(16),lu=new Float32Array(9),hu=new Float32Array(4);function Qs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ou[i];if(r===void 0&&(r=new Float32Array(i),ou[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function an(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ma(s,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function av(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),an(e,t)}}function lv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),an(e,t)}}function hv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),an(e,t)}}function uv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;hu.set(n),s.uniformMatrix2fv(this.addr,!1,hu),an(e,n)}}function fv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;lu.set(n),s.uniformMatrix3fv(this.addr,!1,lu),an(e,n)}}function dv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;cu.set(n),s.uniformMatrix4fv(this.addr,!1,cu),an(e,n)}}function pv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),an(e,t)}}function gv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),an(e,t)}}function xv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),an(e,t)}}function vv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _v(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),an(e,t)}}function yv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),an(e,t)}}function Mv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),an(e,t)}}function Sv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ru.compareFunction=wf,r=ru):r=nd,e.setTexture2D(t||r,i)}function bv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sd,i)}function wv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||rd,i)}function Tv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||id,i)}function Ev(s){switch(s){case 5126:return av;case 35664:return cv;case 35665:return lv;case 35666:return hv;case 35674:return uv;case 35675:return fv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return _v;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Tv}}function Av(s,t){s.uniform1fv(this.addr,t)}function Rv(s,t){const e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function Cv(s,t){const e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Pv(s,t){const e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Iv(s,t){const e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Lv(s,t){const e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Dv(s,t){const e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Nv(s,t){s.uniform1iv(this.addr,t)}function Uv(s,t){s.uniform2iv(this.addr,t)}function Fv(s,t){s.uniform3iv(this.addr,t)}function zv(s,t){s.uniform4iv(this.addr,t)}function Ov(s,t){s.uniform1uiv(this.addr,t)}function Bv(s,t){s.uniform2uiv(this.addr,t)}function kv(s,t){s.uniform3uiv(this.addr,t)}function Hv(s,t){s.uniform4uiv(this.addr,t)}function Vv(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||nd,r[o])}function Gv(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||sd,r[o])}function Wv(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||rd,r[o])}function Xv(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||id,r[o])}function qv(s){switch(s){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return zv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}class Yv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ev(e.type)}}class jv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qv(e.type)}}class Kv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function uu(s,t){s.seq.push(t),s.map[t.id]=t}function $v(s,t,e){const n=s.name,i=n.length;for(oc.lastIndex=0;;){const r=oc.exec(n),o=oc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){uu(e,c===void 0?new Yv(a,s,t):new jv(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Kv(a),uu(e,u)),e=u}}}class Go{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);$v(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function fu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Zv=37297;let Jv=0;function Qv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const du=new ve;function t_(s){we._getMatrix(du,we.workingColorSpace,s);const t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(s)){case Ko:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function pu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qv(s.getShaderSource(t),a)}else return r}function e_(s,t){const e=t_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n_(s,t){let e;switch(t){case of:e="Linear";break;case af:e="Reinhard";break;case cf:e="Cineon";break;case wl:e="ACESFilmic";break;case hf:e="AgX";break;case uf:e="Neutral";break;case lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ao=new P;function i_(){we.getLuminanceCoefficients(Ao);const s=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function r_(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o_(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function yr(s){return s!==""}function mu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(s){return s.replace(a_,l_)}const c_=new Map;function l_(s,t){let e=xe[t];if(e===void 0){const n=c_.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fl(e)}const h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(s){return s.replace(h_,u_)}function u_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function f_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function d_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case zs:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p_(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===zs&&(t="ENVMAP_MODE_REFRACTION"),t}function m_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rf:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function g_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function x_(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=f_(e),c=d_(e),h=p_(e),u=m_(e),d=g_(e),f=s_(e),g=r_(r),x=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`)):(p=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?n_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),i_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=fl(o),o=mu(o,e),o=gu(o,e),a=fl(a),a=mu(a,e),a=gu(a,e),o=xu(o),a=xu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+p+o,_=v+m+a,M=fu(i,i.VERTEX_SHADER,y),S=fu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,M),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(C){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(x)||"",z=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(S)||"",H=D.trim(),O=z.trim(),k=U.trim();let F=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,S);else{const $=pu(i,M,"vertex"),J=pu(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+$+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||k==="")&&(X=!1);X&&(C.diagnostics={runnable:F,programLog:H,vertexShader:{log:O,prefix:p},fragmentShader:{log:k,prefix:m}})}i.deleteShader(M),i.deleteShader(S),R=new Go(i,x),T=o_(i,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,Zv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}let v_=0;class __{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y_(t),e.set(t,n)),n}}class y_{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}}function M_(s,t,e,n,i,r,o){const a=new Af,l=new __,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,b,C,D,z){const U=D.fog,H=z.geometry,O=T.isMeshStandardMaterial?D.environment:null,k=(T.isMeshStandardMaterial?e:t).get(T.envMap||O),F=k&&k.mapping===aa?k.image.height:null,X=g[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const $=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=$!==void 0?$.length:0;let Mt=0;H.morphAttributes.position!==void 0&&(Mt=1),H.morphAttributes.normal!==void 0&&(Mt=2),H.morphAttributes.color!==void 0&&(Mt=3);let vt,bt,Dt,et;if(X){const G=ai[X];vt=G.vertexShader,bt=G.fragmentShader}else vt=T.vertexShader,bt=T.fragmentShader,l.update(T),Dt=l.getVertexShaderID(T),et=l.getFragmentShaderID(T);const lt=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Lt=z.isInstancedMesh===!0,Ut=z.isBatchedMesh===!0,ue=!!T.map,ge=!!T.matcap,V=!!k,ut=!!T.aoMap,dt=!!T.lightMap,ht=!!T.bumpMap,E=!!T.normalMap,N=!!T.displacementMap,B=!!T.emissiveMap,W=!!T.metalnessMap,Q=!!T.roughnessMap,st=T.anisotropy>0,I=T.clearcoat>0,A=T.dispersion>0,K=T.iridescence>0,it=T.sheen>0,mt=T.transmission>0,at=st&&!!T.anisotropyMap,jt=I&&!!T.clearcoatMap,gt=I&&!!T.clearcoatNormalMap,Kt=I&&!!T.clearcoatRoughnessMap,Zt=K&&!!T.iridescenceMap,At=K&&!!T.iridescenceThicknessMap,Ot=it&&!!T.sheenColorMap,Qt=it&&!!T.sheenRoughnessMap,te=!!T.specularMap,Ft=!!T.specularColorMap,ee=!!T.specularIntensityMap,q=mt&&!!T.transmissionMap,Rt=mt&&!!T.thicknessMap,Nt=!!T.gradientMap,Wt=!!T.alphaMap,Tt=T.alphaTest>0,xt=!!T.alphaHash,zt=!!T.extensions;let se=Bi;T.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(se=s.toneMapping);const Me={shaderID:X,shaderType:T.type,shaderName:T.name,vertexShader:vt,fragmentShader:bt,defines:T.defines,customVertexShaderID:Dt,customFragmentShaderID:et,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&z._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&z.instanceColor!==null,instancingMorph:Lt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Cn,alphaToCoverage:!!T.alphaToCoverage,map:ue,matcap:ge,envMap:V,envMapMode:V&&k.mapping,envMapCubeUVHeight:F,aoMap:ut,lightMap:dt,bumpMap:ht,normalMap:E,displacementMap:d&&N,emissiveMap:B,normalMapObjectSpace:E&&T.normalMapType===Yd,normalMapTangentSpace:E&&T.normalMapType===bf,metalnessMap:W,roughnessMap:Q,anisotropy:st,anisotropyMap:at,clearcoat:I,clearcoatMap:jt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Kt,dispersion:A,iridescence:K,iridescenceMap:Zt,iridescenceThicknessMap:At,sheen:it,sheenColorMap:Ot,sheenRoughnessMap:Qt,specularMap:te,specularColorMap:Ft,specularIntensityMap:ee,transmission:mt,transmissionMap:q,thicknessMap:Rt,gradientMap:Nt,opaque:T.transparent===!1&&T.blending===Is&&T.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Tt,alphaHash:xt,combine:T.combine,mapUv:ue&&x(T.map.channel),aoMapUv:ut&&x(T.aoMap.channel),lightMapUv:dt&&x(T.lightMap.channel),bumpMapUv:ht&&x(T.bumpMap.channel),normalMapUv:E&&x(T.normalMap.channel),displacementMapUv:N&&x(T.displacementMap.channel),emissiveMapUv:B&&x(T.emissiveMap.channel),metalnessMapUv:W&&x(T.metalnessMap.channel),roughnessMapUv:Q&&x(T.roughnessMap.channel),anisotropyMapUv:at&&x(T.anisotropyMap.channel),clearcoatMapUv:jt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(T.sheenRoughnessMap.channel),specularMapUv:te&&x(T.specularMap.channel),specularColorMapUv:Ft&&x(T.specularColorMap.channel),specularIntensityMapUv:ee&&x(T.specularIntensityMap.channel),transmissionMapUv:q&&x(T.transmissionMap.channel),thicknessMapUv:Rt&&x(T.thicknessMap.channel),alphaMapUv:Wt&&x(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(E||st),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(ue||Wt),fog:!!U,useFog:T.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ct,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:ue&&T.map.isVideoTexture===!0&&we.getTransfer(T.map.colorSpace)===Le,decodeVideoTextureEmissive:B&&T.emissiveMap.isVideoTexture===!0&&we.getTransfer(T.emissiveMap.colorSpace)===Le,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Te,flipSided:T.side===Rn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:zt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&T.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const C in T.defines)b.push(C),b.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(v(b,T),y(b,T),b.push(s.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function v(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const b=g[T.type];let C;if(b){const D=ai[b];C=Fr.clone(D.uniforms)}else C=T.uniforms;return C}function M(T,b){let C;for(let D=0,z=h.length;D<z;D++){const U=h[D];if(U.cacheKey===b){C=U,++C.usedTimes;break}}return C===void 0&&(C=new x_(s,b,T,r),h.push(C)),C}function S(T){if(--T.usedTimes===0){const b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:R}}function S_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function b_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _u(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){const m=o(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,x,p){const m=o(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||b_),n.length>1&&n.sort(d||_u),i.length>1&&i.sort(d||_u)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function w_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new yu,s.set(n,[o])):i>=r.length?(o=new yu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function T_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new It};break;case"SpotLight":e={position:new P,direction:new P,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function E_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let A_=0;function R_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function C_(s){const t=new T_,e=E_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new oe,o=new oe;function a(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,y=0,_=0,M=0,S=0,w=0;c.sort(R_);for(let T=0,b=c.length;T<b;T++){const C=c[T],D=C.color,z=C.intensity,U=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*z,u+=D.g*z,d+=D.b*z;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],z);w++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,F=e.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=O,f++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(z),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;const k=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,k.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=k.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=H,_++}x++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(D).multiplyScalar(z),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=O,p++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const k=C.shadow,F=e.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=O,g++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(z),O.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[m]=O,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=w,n.version=A_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const y=c[m];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Mu(s){const t=new C_(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function P_(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Mu(s),t.set(i,[a])):r>=o.length?(a=new Mu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`;function D_(s,t,e){let n=new Ul;const i=new St,r=new St,o=new Ce,a=new $f({depthPacking:Sf}),l=new I0,c={},h=e.maxTextureSize,u={[si]:Rn,[Rn]:si,[Te]:Te},d=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:I_,fragmentShader:L_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Yt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let m=this.type;this.render=function(S,w,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const T=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=m!==Si&&this.type===Si,U=m===Si&&this.type!==Si;for(let H=0,O=S.length;H<O;H++){const k=S[H],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const X=F.getFrameExtents();if(i.multiply(X),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||z===!0||U===!0){const J=this.type!==Si?{minFilter:Sn,magFilter:Sn}:{};F.map!==null&&F.map.dispose(),F.map=new Zn(i.x,i.y,J),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const $=F.getViewportCount();for(let J=0;J<$;J++){const Mt=F.getViewport(J);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),D.viewport(o),F.updateMatrices(k,J),n=F.getFrustum(),_(w,R,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===Si&&v(F,R),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(T,b,C)};function v(S,w){const R=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Zn(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(w,null,R,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(w,null,R,f,x,null)}function y(S,w,R,T){let b=null;const C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=b.uuid,z=w.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let H=U[z];H===void 0&&(H=b.clone(),U[z]=H,w.addEventListener("dispose",M)),b=H}if(b.visible=w.visible,b.wireframe=w.wireframe,T===Si?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=s.properties.get(b);D.light=R}return b}function _(S,w,R,T,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Si)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const z=t.update(S),U=S.material;if(Array.isArray(U)){const H=z.groups;for(let O=0,k=H.length;O<k;O++){const F=H[O],X=U[F.materialIndex];if(X&&X.visible){const $=y(S,X,T,b);S.onBeforeShadow(s,S,w,R,z,$,F),s.renderBufferDirect(R,null,z,$,S,F),S.onAfterShadow(s,S,w,R,z,$,F)}}}else if(U.visible){const H=y(S,U,T,b);S.onBeforeShadow(s,S,w,R,z,H,null),s.renderBufferDirect(R,null,z,H,S,null),S.onAfterShadow(s,S,w,R,z,H,null)}}const D=S.children;for(let z=0,U=D.length;z<U;z++)_(D[z],w,R,T,b)}function M(S){S.target.removeEventListener("dispose",M);for(const R in c){const T=c[R],b=S.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const N_={[bc]:wc,[Tc]:Rc,[Ec]:Cc,[Us]:Ac,[wc]:bc,[Rc]:Tc,[Cc]:Ec,[Ac]:Us};function U_(s,t){function e(){let q=!1;const Rt=new Ce;let Nt=null;const Wt=new Ce(0,0,0,0);return{setMask:function(Tt){Nt!==Tt&&!q&&(s.colorMask(Tt,Tt,Tt,Tt),Nt=Tt)},setLocked:function(Tt){q=Tt},setClear:function(Tt,xt,zt,se,Me){Me===!0&&(Tt*=se,xt*=se,zt*=se),Rt.set(Tt,xt,zt,se),Wt.equals(Rt)===!1&&(s.clearColor(Tt,xt,zt,se),Wt.copy(Rt))},reset:function(){q=!1,Nt=null,Wt.set(-1,0,0,0)}}}function n(){let q=!1,Rt=!1,Nt=null,Wt=null,Tt=null;return{setReversed:function(xt){if(Rt!==xt){const zt=t.get("EXT_clip_control");xt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Rt=xt;const se=Tt;Tt=null,this.setClear(se)}},getReversed:function(){return Rt},setTest:function(xt){xt?lt(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(xt){Nt!==xt&&!q&&(s.depthMask(xt),Nt=xt)},setFunc:function(xt){if(Rt&&(xt=N_[xt]),Wt!==xt){switch(xt){case bc:s.depthFunc(s.NEVER);break;case wc:s.depthFunc(s.ALWAYS);break;case Tc:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case Ec:s.depthFunc(s.EQUAL);break;case Ac:s.depthFunc(s.GEQUAL);break;case Rc:s.depthFunc(s.GREATER);break;case Cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Wt=xt}},setLocked:function(xt){q=xt},setClear:function(xt){Tt!==xt&&(Rt&&(xt=1-xt),s.clearDepth(xt),Tt=xt)},reset:function(){q=!1,Nt=null,Wt=null,Tt=null,Rt=!1}}}function i(){let q=!1,Rt=null,Nt=null,Wt=null,Tt=null,xt=null,zt=null,se=null,Me=null;return{setTest:function(G){q||(G?lt(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(G){Rt!==G&&!q&&(s.stencilMask(G),Rt=G)},setFunc:function(G,Y,nt){(Nt!==G||Wt!==Y||Tt!==nt)&&(s.stencilFunc(G,Y,nt),Nt=G,Wt=Y,Tt=nt)},setOp:function(G,Y,nt){(xt!==G||zt!==Y||se!==nt)&&(s.stencilOp(G,Y,nt),xt=G,zt=Y,se=nt)},setLocked:function(G){q=G},setClear:function(G){Me!==G&&(s.clearStencil(G),Me=G)},reset:function(){q=!1,Rt=null,Nt=null,Wt=null,Tt=null,xt=null,zt=null,se=null,Me=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,M=null,S=null,w=new It(0,0,0),R=0,T=!1,b=null,C=null,D=null,z=null,U=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,k=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=k>=2);let X=null,$={};const J=s.getParameter(s.SCISSOR_BOX),Mt=s.getParameter(s.VIEWPORT),vt=new Ce().fromArray(J),bt=new Ce().fromArray(Mt);function Dt(q,Rt,Nt,Wt){const Tt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(q,xt),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<Nt;zt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Rt,0,s.RGBA,1,1,Wt,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(Rt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return xt}const et={};et[s.TEXTURE_2D]=Dt(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=Dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=Dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=Dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(Us),ht(!1),E(th),lt(s.CULL_FACE),ut(Ai);function lt(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function Ct(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function Lt(q,Rt){return u[q]!==Rt?(s.bindFramebuffer(q,Rt),u[q]=Rt,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Rt),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ut(q,Rt){let Nt=f,Wt=!1;if(q){Nt=d.get(Rt),Nt===void 0&&(Nt=[],d.set(Rt,Nt));const Tt=q.textures;if(Nt.length!==Tt.length||Nt[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,zt=Tt.length;xt<zt;xt++)Nt[xt]=s.COLOR_ATTACHMENT0+xt;Nt.length=Tt.length,Wt=!0}}else Nt[0]!==s.BACK&&(Nt[0]=s.BACK,Wt=!0);Wt&&s.drawBuffers(Nt)}function ue(q){return g!==q?(s.useProgram(q),g=q,!0):!1}const ge={[Qi]:s.FUNC_ADD,[wd]:s.FUNC_SUBTRACT,[Td]:s.FUNC_REVERSE_SUBTRACT};ge[Ed]=s.MIN,ge[Ad]=s.MAX;const V={[Rd]:s.ZERO,[Cd]:s.ONE,[Pd]:s.SRC_COLOR,[Mc]:s.SRC_ALPHA,[Fd]:s.SRC_ALPHA_SATURATE,[Nd]:s.DST_COLOR,[Ld]:s.DST_ALPHA,[Id]:s.ONE_MINUS_SRC_COLOR,[Sc]:s.ONE_MINUS_SRC_ALPHA,[Ud]:s.ONE_MINUS_DST_COLOR,[Dd]:s.ONE_MINUS_DST_ALPHA,[zd]:s.CONSTANT_COLOR,[Od]:s.ONE_MINUS_CONSTANT_COLOR,[Bd]:s.CONSTANT_ALPHA,[kd]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(q,Rt,Nt,Wt,Tt,xt,zt,se,Me,G){if(q===Ai){x===!0&&(Ct(s.BLEND),x=!1);return}if(x===!1&&(lt(s.BLEND),x=!0),q!==bd){if(q!==p||G!==T){if((m!==Qi||_!==Qi)&&(s.blendEquation(s.FUNC_ADD),m=Qi,_=Qi),G)switch(q){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case en:s.blendFunc(s.ONE,s.ONE);break;case eh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case en:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,y=null,M=null,S=null,w.set(0,0,0),R=0,p=q,T=G}return}Tt=Tt||Rt,xt=xt||Nt,zt=zt||Wt,(Rt!==m||Tt!==_)&&(s.blendEquationSeparate(ge[Rt],ge[Tt]),m=Rt,_=Tt),(Nt!==v||Wt!==y||xt!==M||zt!==S)&&(s.blendFuncSeparate(V[Nt],V[Wt],V[xt],V[zt]),v=Nt,y=Wt,M=xt,S=zt),(se.equals(w)===!1||Me!==R)&&(s.blendColor(se.r,se.g,se.b,Me),w.copy(se),R=Me),p=q,T=!1}function dt(q,Rt){q.side===Te?Ct(s.CULL_FACE):lt(s.CULL_FACE);let Nt=q.side===Rn;Rt&&(Nt=!Nt),ht(Nt),q.blending===Is&&q.transparent===!1?ut(Ai):ut(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const Wt=q.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),B(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(q){b!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),b=q)}function E(q){q!==yd?(lt(s.CULL_FACE),q!==C&&(q===th?s.cullFace(s.BACK):q===Md?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),C=q}function N(q){q!==D&&(O&&s.lineWidth(q),D=q)}function B(q,Rt,Nt){q?(lt(s.POLYGON_OFFSET_FILL),(z!==Rt||U!==Nt)&&(s.polygonOffset(Rt,Nt),z=Rt,U=Nt)):Ct(s.POLYGON_OFFSET_FILL)}function W(q){q?lt(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function Q(q){q===void 0&&(q=s.TEXTURE0+H-1),X!==q&&(s.activeTexture(q),X=q)}function st(q,Rt,Nt){Nt===void 0&&(X===null?Nt=s.TEXTURE0+H-1:Nt=X);let Wt=$[Nt];Wt===void 0&&(Wt={type:void 0,texture:void 0},$[Nt]=Wt),(Wt.type!==q||Wt.texture!==Rt)&&(X!==Nt&&(s.activeTexture(Nt),X=Nt),s.bindTexture(q,Rt||et[q]),Wt.type=q,Wt.texture=Rt)}function I(){const q=$[X];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function K(){try{s.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{s.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{s.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function jt(){try{s.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{s.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(){try{s.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(){try{s.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{s.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(q){vt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),vt.copy(q))}function Qt(q){bt.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),bt.copy(q))}function te(q,Rt){let Nt=c.get(Rt);Nt===void 0&&(Nt=new WeakMap,c.set(Rt,Nt));let Wt=Nt.get(q);Wt===void 0&&(Wt=s.getUniformBlockIndex(Rt,q.name),Nt.set(q,Wt))}function Ft(q,Rt){const Wt=c.get(Rt).get(q);l.get(Rt)!==Wt&&(s.uniformBlockBinding(Rt,Wt,q.__bindingPointIndex),l.set(Rt,Wt))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,$={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,M=null,S=null,w=new It(0,0,0),R=0,T=!1,b=null,C=null,D=null,z=null,U=null,vt.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ct,bindFramebuffer:Lt,drawBuffers:Ut,useProgram:ue,setBlending:ut,setMaterial:dt,setFlipSided:ht,setCullFace:E,setLineWidth:N,setPolygonOffset:B,setScissorTest:W,activeTexture:Q,bindTexture:st,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:K,texImage2D:Zt,texImage3D:At,updateUBOMapping:te,uniformBlockBinding:Ft,texStorage2D:gt,texStorage3D:Kt,texSubImage2D:it,texSubImage3D:mt,compressedTexSubImage2D:at,compressedTexSubImage3D:jt,scissor:Ot,viewport:Qt,reset:ee}}function F_(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):Nr("canvas")}function x(I,A,K){let it=1;const mt=st(I);if((mt.width>K||mt.height>K)&&(it=K/Math.max(mt.width,mt.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const at=Math.floor(it*mt.width),jt=Math.floor(it*mt.height);u===void 0&&(u=g(at,jt));const gt=A?g(at,jt):u;return gt.width=at,gt.height=jt,gt.getContext("2d").drawImage(I,0,0,at,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+at+"x"+jt+")."),gt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,A,K,it,mt=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let at=A;if(A===s.RED&&(K===s.FLOAT&&(at=s.R32F),K===s.HALF_FLOAT&&(at=s.R16F),K===s.UNSIGNED_BYTE&&(at=s.R8)),A===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.R8UI),K===s.UNSIGNED_SHORT&&(at=s.R16UI),K===s.UNSIGNED_INT&&(at=s.R32UI),K===s.BYTE&&(at=s.R8I),K===s.SHORT&&(at=s.R16I),K===s.INT&&(at=s.R32I)),A===s.RG&&(K===s.FLOAT&&(at=s.RG32F),K===s.HALF_FLOAT&&(at=s.RG16F),K===s.UNSIGNED_BYTE&&(at=s.RG8)),A===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.RG8UI),K===s.UNSIGNED_SHORT&&(at=s.RG16UI),K===s.UNSIGNED_INT&&(at=s.RG32UI),K===s.BYTE&&(at=s.RG8I),K===s.SHORT&&(at=s.RG16I),K===s.INT&&(at=s.RG32I)),A===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.RGB8UI),K===s.UNSIGNED_SHORT&&(at=s.RGB16UI),K===s.UNSIGNED_INT&&(at=s.RGB32UI),K===s.BYTE&&(at=s.RGB8I),K===s.SHORT&&(at=s.RGB16I),K===s.INT&&(at=s.RGB32I)),A===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),K===s.UNSIGNED_INT&&(at=s.RGBA32UI),K===s.BYTE&&(at=s.RGBA8I),K===s.SHORT&&(at=s.RGBA16I),K===s.INT&&(at=s.RGBA32I)),A===s.RGB&&(K===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),A===s.RGBA){const jt=mt?Ko:we.getTransfer(it);K===s.FLOAT&&(at=s.RGBA32F),K===s.HALF_FLOAT&&(at=s.RGBA16F),K===s.UNSIGNED_BYTE&&(at=jt===Le?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(I,A){let K;return I?A===null||A===is||A===Cr?K=s.DEPTH24_STENCIL8:A===Kn?K=s.DEPTH32F_STENCIL8:A===Rr&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===is||A===Cr?K=s.DEPTH_COMPONENT24:A===Kn?K=s.DEPTH_COMPONENT32F:A===Rr&&(K=s.DEPTH_COMPONENT16),K}function M(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){const A=I.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&h.delete(A)}function w(I){const A=I.target;A.removeEventListener("dispose",w),b(A)}function R(I){const A=n.get(I);if(A.__webglInit===void 0)return;const K=I.source,it=d.get(K);if(it){const mt=it[A.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&T(I),Object.keys(it).length===0&&d.delete(K)}n.remove(I)}function T(I){const A=n.get(I);s.deleteTexture(A.__webglTexture);const K=I.source,it=d.get(K);delete it[A.__cacheKey],o.memory.textures--}function b(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let mt=0;mt<A.__webglFramebuffer[it].length;mt++)s.deleteFramebuffer(A.__webglFramebuffer[it][mt]);else s.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)s.deleteFramebuffer(A.__webglFramebuffer[it]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const K=I.textures;for(let it=0,mt=K.length;it<mt;it++){const at=n.get(K[it]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(K[it])}n.remove(I)}let C=0;function D(){C=0}function z(){const I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function U(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){const K=n.get(I);if(I.isVideoTexture&&W(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){const it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(K,I,A);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+A)}function O(I,A){const K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){et(K,I,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+A)}function k(I,A){const K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){et(K,I,A);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+A)}function F(I,A){const K=n.get(I);if(I.version>0&&K.__version!==I.version){lt(K,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+A)}const X={[Ci]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[jo]:s.MIRRORED_REPEAT},$={[Sn]:s.NEAREST,[df]:s.NEAREST_MIPMAP_NEAREST,[vr]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Oo]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},J={[jd]:s.NEVER,[tp]:s.ALWAYS,[Kd]:s.LESS,[wf]:s.LEQUAL,[$d]:s.EQUAL,[Qd]:s.GEQUAL,[Zd]:s.GREATER,[Jd]:s.NOTEQUAL};function Mt(I,A){if(A.type===Kn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Oo||A.magFilter===vr||A.magFilter===li||A.minFilter===Mn||A.minFilter===Oo||A.minFilter===vr||A.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,X[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,X[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,X[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,$[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==vr&&A.minFilter!==li||A.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function vt(I,A){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));const it=A.source;let mt=d.get(it);mt===void 0&&(mt={},d.set(it,mt));const at=U(A);if(at!==I.__cacheKey){mt[at]===void 0&&(mt[at]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),mt[at].usedTimes++;const jt=mt[I.__cacheKey];jt!==void 0&&(mt[I.__cacheKey].usedTimes--,jt.usedTimes===0&&T(A)),I.__cacheKey=at,I.__webglTexture=mt[at].texture}return K}function bt(I,A,K){return Math.floor(Math.floor(I/K)/A)}function Dt(I,A,K,it){const at=I.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,K,it,A.data);else{at.sort((At,Ot)=>At.start-Ot.start);let jt=0;for(let At=1;At<at.length;At++){const Ot=at[jt],Qt=at[At],te=Ot.start+Ot.count,Ft=bt(Qt.start,A.width,4),ee=bt(Ot.start,A.width,4);Qt.start<=te+1&&Ft===ee&&bt(Qt.start+Qt.count-1,A.width,4)===Ft?Ot.count=Math.max(Ot.count,Qt.start+Qt.count-Ot.start):(++jt,at[jt]=Qt)}at.length=jt+1;const gt=s.getParameter(s.UNPACK_ROW_LENGTH),Kt=s.getParameter(s.UNPACK_SKIP_PIXELS),Zt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let At=0,Ot=at.length;At<Ot;At++){const Qt=at[At],te=Math.floor(Qt.start/4),Ft=Math.ceil(Qt.count/4),ee=te%A.width,q=Math.floor(te/A.width),Rt=Ft,Nt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),e.texSubImage2D(s.TEXTURE_2D,0,ee,q,Rt,Nt,K,it,A.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,gt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Zt)}}function et(I,A,K){let it=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=s.TEXTURE_3D);const mt=vt(I,A),at=A.source;e.bindTexture(it,I.__webglTexture,s.TEXTURE0+K);const jt=n.get(at);if(at.version!==jt.__version||mt===!0){e.activeTexture(s.TEXTURE0+K);const gt=we.getPrimaries(we.workingColorSpace),Kt=A.colorSpace===bi?null:we.getPrimaries(A.colorSpace),Zt=A.colorSpace===bi||gt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let At=x(A.image,!1,i.maxTextureSize);At=Q(A,At);const Ot=r.convert(A.format,A.colorSpace),Qt=r.convert(A.type);let te=y(A.internalFormat,Ot,Qt,A.colorSpace,A.isVideoTexture);Mt(it,A);let Ft;const ee=A.mipmaps,q=A.isVideoTexture!==!0,Rt=jt.__version===void 0||mt===!0,Nt=at.dataReady,Wt=M(A,At);if(A.isDepthTexture)te=_(A.format===Ir,A.type),Rt&&(q?e.texStorage2D(s.TEXTURE_2D,1,te,At.width,At.height):e.texImage2D(s.TEXTURE_2D,0,te,At.width,At.height,0,Ot,Qt,null));else if(A.isDataTexture)if(ee.length>0){q&&Rt&&e.texStorage2D(s.TEXTURE_2D,Wt,te,ee[0].width,ee[0].height);for(let Tt=0,xt=ee.length;Tt<xt;Tt++)Ft=ee[Tt],q?Nt&&e.texSubImage2D(s.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Ot,Qt,Ft.data):e.texImage2D(s.TEXTURE_2D,Tt,te,Ft.width,Ft.height,0,Ot,Qt,Ft.data);A.generateMipmaps=!1}else q?(Rt&&e.texStorage2D(s.TEXTURE_2D,Wt,te,At.width,At.height),Nt&&Dt(A,At,Ot,Qt)):e.texImage2D(s.TEXTURE_2D,0,te,At.width,At.height,0,Ot,Qt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){q&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,te,ee[0].width,ee[0].height,At.depth);for(let Tt=0,xt=ee.length;Tt<xt;Tt++)if(Ft=ee[Tt],A.format!==An)if(Ot!==null)if(q){if(Nt)if(A.layerUpdates.size>0){const zt=Zh(Ft.width,Ft.height,A.format,A.type);for(const se of A.layerUpdates){const Me=Ft.data.subarray(se*zt/Ft.data.BYTES_PER_ELEMENT,(se+1)*zt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,se,Ft.width,Ft.height,1,Ot,Me)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,At.depth,Ot,Ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Tt,te,Ft.width,Ft.height,At.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,At.depth,Ot,Qt,Ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Tt,te,Ft.width,Ft.height,At.depth,0,Ot,Qt,Ft.data)}else{q&&Rt&&e.texStorage2D(s.TEXTURE_2D,Wt,te,ee[0].width,ee[0].height);for(let Tt=0,xt=ee.length;Tt<xt;Tt++)Ft=ee[Tt],A.format!==An?Ot!==null?q?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Ot,Ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Tt,te,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Nt&&e.texSubImage2D(s.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Ot,Qt,Ft.data):e.texImage2D(s.TEXTURE_2D,Tt,te,Ft.width,Ft.height,0,Ot,Qt,Ft.data)}else if(A.isDataArrayTexture)if(q){if(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,te,At.width,At.height,At.depth),Nt)if(A.layerUpdates.size>0){const Tt=Zh(At.width,At.height,A.format,A.type);for(const xt of A.layerUpdates){const zt=At.data.subarray(xt*Tt/At.data.BYTES_PER_ELEMENT,(xt+1)*Tt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xt,At.width,At.height,1,Ot,Qt,zt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Ot,Qt,At.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,te,At.width,At.height,At.depth,0,Ot,Qt,At.data);else if(A.isData3DTexture)q?(Rt&&e.texStorage3D(s.TEXTURE_3D,Wt,te,At.width,At.height,At.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Ot,Qt,At.data)):e.texImage3D(s.TEXTURE_3D,0,te,At.width,At.height,At.depth,0,Ot,Qt,At.data);else if(A.isFramebufferTexture){if(Rt)if(q)e.texStorage2D(s.TEXTURE_2D,Wt,te,At.width,At.height);else{let Tt=At.width,xt=At.height;for(let zt=0;zt<Wt;zt++)e.texImage2D(s.TEXTURE_2D,zt,te,Tt,xt,0,Ot,Qt,null),Tt>>=1,xt>>=1}}else if(ee.length>0){if(q&&Rt){const Tt=st(ee[0]);e.texStorage2D(s.TEXTURE_2D,Wt,te,Tt.width,Tt.height)}for(let Tt=0,xt=ee.length;Tt<xt;Tt++)Ft=ee[Tt],q?Nt&&e.texSubImage2D(s.TEXTURE_2D,Tt,0,0,Ot,Qt,Ft):e.texImage2D(s.TEXTURE_2D,Tt,te,Ot,Qt,Ft);A.generateMipmaps=!1}else if(q){if(Rt){const Tt=st(At);e.texStorage2D(s.TEXTURE_2D,Wt,te,Tt.width,Tt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ot,Qt,At)}else e.texImage2D(s.TEXTURE_2D,0,te,Ot,Qt,At);p(A)&&m(it),jt.__version=at.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function lt(I,A,K){if(A.image.length!==6)return;const it=vt(I,A),mt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+K);const at=n.get(mt);if(mt.version!==at.__version||it===!0){e.activeTexture(s.TEXTURE0+K);const jt=we.getPrimaries(we.workingColorSpace),gt=A.colorSpace===bi?null:we.getPrimaries(A.colorSpace),Kt=A.colorSpace===bi||jt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Zt=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Ot=[];for(let xt=0;xt<6;xt++)!Zt&&!At?Ot[xt]=x(A.image[xt],!0,i.maxCubemapSize):Ot[xt]=At?A.image[xt].image:A.image[xt],Ot[xt]=Q(A,Ot[xt]);const Qt=Ot[0],te=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),ee=y(A.internalFormat,te,Ft,A.colorSpace),q=A.isVideoTexture!==!0,Rt=at.__version===void 0||it===!0,Nt=mt.dataReady;let Wt=M(A,Qt);Mt(s.TEXTURE_CUBE_MAP,A);let Tt;if(Zt){q&&Rt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,ee,Qt.width,Qt.height);for(let xt=0;xt<6;xt++){Tt=Ot[xt].mipmaps;for(let zt=0;zt<Tt.length;zt++){const se=Tt[zt];A.format!==An?te!==null?q?Nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,se.width,se.height,te,se.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ee,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,se.width,se.height,te,Ft,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ee,se.width,se.height,0,te,Ft,se.data)}}}else{if(Tt=A.mipmaps,q&&Rt){Tt.length>0&&Wt++;const xt=st(Ot[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,ee,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(At){q?Nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ot[xt].width,Ot[xt].height,te,Ft,Ot[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ee,Ot[xt].width,Ot[xt].height,0,te,Ft,Ot[xt].data);for(let zt=0;zt<Tt.length;zt++){const Me=Tt[zt].image[xt].image;q?Nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,Me.width,Me.height,te,Ft,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ee,Me.width,Me.height,0,te,Ft,Me.data)}}else{q?Nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,te,Ft,Ot[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ee,te,Ft,Ot[xt]);for(let zt=0;zt<Tt.length;zt++){const se=Tt[zt];q?Nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,te,Ft,se.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ee,te,Ft,se.image[xt])}}}p(A)&&m(s.TEXTURE_CUBE_MAP),at.__version=mt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ct(I,A,K,it,mt,at){const jt=r.convert(K.format,K.colorSpace),gt=r.convert(K.type),Kt=y(K.internalFormat,jt,gt,K.colorSpace),Zt=n.get(A),At=n.get(K);if(At.__renderTarget=A,!Zt.__hasExternalTextures){const Ot=Math.max(1,A.width>>at),Qt=Math.max(1,A.height>>at);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,at,Kt,Ot,Qt,A.depth,0,jt,gt,null):e.texImage2D(mt,at,Kt,Ot,Qt,0,jt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),B(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,mt,At.__webglTexture,0,N(A)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,mt,At.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(I,A,K){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const it=A.depthTexture,mt=it&&it.isDepthTexture?it.type:null,at=_(A.stencilBuffer,mt),jt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=N(A);B(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,at,A.width,A.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,at,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,at,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,jt,s.RENDERBUFFER,I)}else{const it=A.textures;for(let mt=0;mt<it.length;mt++){const at=it[mt],jt=r.convert(at.format,at.colorSpace),gt=r.convert(at.type),Kt=y(at.internalFormat,jt,gt,at.colorSpace),Zt=N(A);K&&B(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,Kt,A.width,A.height):B(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,Kt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Kt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(A.depthTexture);it.__renderTarget=A,(!it.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);const mt=it.__webglTexture,at=N(A);if(A.depthTexture.format===Pr)B(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0);else if(A.depthTexture.format===Ir)B(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function ue(I){const A=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const it=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){const mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",mt)};it.addEventListener("dispose",mt),A.__depthDisposeCallback=mt}A.__boundDepthTexture=it}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const it=I.texture.mipmaps;it&&it.length>0?Ut(A.__webglFramebuffer[0],I):Ut(A.__webglFramebuffer,I)}else if(K){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=s.createRenderbuffer(),Lt(A.__webglDepthbuffer[it],I,!1);else{const mt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,at)}}else{const it=I.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Lt(A.__webglDepthbuffer,I,!1);else{const mt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,at)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(I,A,K){const it=n.get(I);A!==void 0&&Ct(it.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&ue(I)}function V(I){const A=I.texture,K=n.get(I),it=n.get(A);I.addEventListener("dispose",w);const mt=I.textures,at=I.isWebGLCubeRenderTarget===!0,jt=mt.length>1;if(jt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=A.version,o.memory.textures++),at){K.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[gt]=[];for(let Kt=0;Kt<A.mipmaps.length;Kt++)K.__webglFramebuffer[gt][Kt]=s.createFramebuffer()}else K.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)K.__webglFramebuffer[gt]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(jt)for(let gt=0,Kt=mt.length;gt<Kt;gt++){const Zt=n.get(mt[gt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&B(I)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let gt=0;gt<mt.length;gt++){const Kt=mt[gt];K.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[gt]);const Zt=r.convert(Kt.format,Kt.colorSpace),At=r.convert(Kt.type),Ot=y(Kt.internalFormat,Zt,At,Kt.colorSpace,I.isXRRenderTarget===!0),Qt=N(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,Ot,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,K.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Ct(K.__webglFramebuffer[gt][Kt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Kt);else Ct(K.__webglFramebuffer[gt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(A)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let gt=0,Kt=mt.length;gt<Kt;gt++){const Zt=mt[gt],At=n.get(Zt);let Ot=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ot=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ot,At.__webglTexture),Mt(Ot,Zt),Ct(K.__webglFramebuffer,I,Zt,s.COLOR_ATTACHMENT0+gt,Ot,0),p(Zt)&&m(Ot)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),Mt(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Ct(K.__webglFramebuffer[Kt],I,A,s.COLOR_ATTACHMENT0,gt,Kt);else Ct(K.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,gt,0);p(A)&&m(gt),e.unbindTexture()}I.depthBuffer&&ue(I)}function ut(I){const A=I.textures;for(let K=0,it=A.length;K<it;K++){const mt=A[K];if(p(mt)){const at=v(I),jt=n.get(mt).__webglTexture;e.bindTexture(at,jt),m(at),e.unbindTexture()}}}const dt=[],ht=[];function E(I){if(I.samples>0){if(B(I)===!1){const A=I.textures,K=I.width,it=I.height;let mt=s.COLOR_BUFFER_BIT;const at=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,jt=n.get(I),gt=A.length>1;if(gt)for(let Zt=0;Zt<A.length;Zt++)e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const Kt=I.texture.mipmaps;Kt&&Kt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Zt=0;Zt<A.length;Zt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,jt.__webglColorRenderbuffer[Zt]);const At=n.get(A[Zt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,K,it,0,0,K,it,mt,s.NEAREST),l===!0&&(dt.length=0,ht.length=0,dt.push(s.COLOR_ATTACHMENT0+Zt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(dt.push(at),ht.push(at),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ht)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let Zt=0;Zt<A.length;Zt++){e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.RENDERBUFFER,jt.__webglColorRenderbuffer[Zt]);const At=n.get(A[Zt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,jt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Zt,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function N(I){return Math.min(i.maxSamples,I.samples)}function B(I){const A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function W(I){const A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Q(I,A){const K=I.colorSpace,it=I.format,mt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Cn&&K!==bi&&(we.getTransfer(K)===Le?(it!==An||mt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=ge,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=E,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=B}function z_(s,t){function e(n,i=bi){let r;const o=we.getTransfer(i);if(n===di)return s.UNSIGNED_BYTE;if(n===El)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return s.BYTE;if(n===mf)return s.SHORT;if(n===Rr)return s.UNSIGNED_SHORT;if(n===Tl)return s.INT;if(n===is)return s.UNSIGNED_INT;if(n===Kn)return s.FLOAT;if(n===ui)return s.HALF_FLOAT;if(n===vf)return s.ALPHA;if(n===_f)return s.RGB;if(n===An)return s.RGBA;if(n===Pr)return s.DEPTH_COMPONENT;if(n===Ir)return s.DEPTH_STENCIL;if(n===ca)return s.RED;if(n===Rl)return s.RED_INTEGER;if(n===yf)return s.RG;if(n===Cl)return s.RG_INTEGER;if(n===Pl)return s.RGBA_INTEGER;if(n===Bo||n===ko||n===Ho||n===Vo)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===zc||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fc||n===zc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===jc||n===Kc||n===$c||n===Zc||n===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`;class k_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Bf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ie({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends Ys{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new k_,m={},v=e.getContextAttributes();let y=null,_=null;const M=[],S=[],w=new St;let R=null;const T=new En;T.viewport=new Ce;const b=new En;b.viewport=new Ce;const C=[T,b],D=new J0;let z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let lt=M[et];return lt===void 0&&(lt=new Ga,M[et]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(et){let lt=M[et];return lt===void 0&&(lt=new Ga,M[et]=lt),lt.getGripSpace()},this.getHand=function(et){let lt=M[et];return lt===void 0&&(lt=new Ga,M[et]=lt),lt.getHandSpace()};function H(et){const lt=S.indexOf(et.inputSource);if(lt===-1)return;const Ct=M[lt];Ct!==void 0&&(Ct.update(et.inputSource,et.frame,c||o),Ct.dispatchEvent({type:et.type,data:et.inputSource}))}function O(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",k);for(let et=0;et<M.length;et++){const lt=S[et];lt!==null&&(S[et]=null,M[et].disconnect(lt))}z=null,U=null,p.reset();for(const et in m)delete m[et];t.setRenderTarget(y),f=null,d=null,u=null,i=null,_=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",O),i.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Lt=null,Ut=null;v.depth&&(Ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=v.stencil?Ir:Pr,Lt=v.stencil?Cr:is);const ue={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ue),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Zn(d.textureWidth,d.textureHeight,{format:An,type:di,depthTexture:new Of(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Zn(f.framebufferWidth,f.framebufferHeight,{format:An,type:di,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Dt.setContext(i),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(et){for(let lt=0;lt<et.removed.length;lt++){const Ct=et.removed[lt],Lt=S.indexOf(Ct);Lt>=0&&(S[Lt]=null,M[Lt].disconnect(Ct))}for(let lt=0;lt<et.added.length;lt++){const Ct=et.added[lt];let Lt=S.indexOf(Ct);if(Lt===-1){for(let ue=0;ue<M.length;ue++)if(ue>=S.length){S.push(Ct),Lt=ue;break}else if(S[ue]===null){S[ue]=Ct,Lt=ue;break}if(Lt===-1)break}const Ut=M[Lt];Ut&&Ut.connect(Ct)}}const F=new P,X=new P;function $(et,lt,Ct){F.setFromMatrixPosition(lt.matrixWorld),X.setFromMatrixPosition(Ct.matrixWorld);const Lt=F.distanceTo(X),Ut=lt.projectionMatrix.elements,ue=Ct.projectionMatrix.elements,ge=Ut[14]/(Ut[10]-1),V=Ut[14]/(Ut[10]+1),ut=(Ut[9]+1)/Ut[5],dt=(Ut[9]-1)/Ut[5],ht=(Ut[8]-1)/Ut[0],E=(ue[8]+1)/ue[0],N=ge*ht,B=ge*E,W=Lt/(-ht+E),Q=W*-ht;if(lt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Q),et.translateZ(W),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ut[10]===-1)et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const st=ge+W,I=V+W,A=N-Q,K=B+(Lt-Q),it=ut*V/I*st,mt=dt*V/I*st;et.projectionMatrix.makePerspective(A,K,it,mt,st,I),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function J(et,lt){lt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(lt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let lt=et.near,Ct=et.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(Ct=p.depthFar)),D.near=b.near=T.near=lt,D.far=b.far=T.far=Ct,(z!==D.near||U!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,U=D.far),D.layers.mask=et.layers.mask|6,T.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const Lt=et.parent,Ut=D.cameras;J(D,Lt);for(let ue=0;ue<Ut.length;ue++)J(Ut[ue],Lt);Ut.length===2?$(D,T,b):D.projectionMatrix.copy(T.projectionMatrix),Mt(et,D,Lt)};function Mt(et,lt,Ct){Ct===null?et.matrix.copy(lt.matrixWorld):(et.matrix.copy(Ct.matrixWorld),et.matrix.invert(),et.matrix.multiply(lt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Os*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(et){return m[et]};let vt=null;function bt(et,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){const Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Lt=!1;Ct.length!==D.cameras.length&&(D.cameras.length=0,Lt=!0);for(let V=0;V<Ct.length;V++){const ut=Ct[V];let dt=null;if(f!==null)dt=f.getViewport(ut);else{const E=u.getViewSubImage(d,ut);dt=E.viewport,V===0&&(t.setRenderTargetTextures(_,E.colorTexture,E.depthStencilTexture),t.setRenderTarget(_))}let ht=C[V];ht===void 0&&(ht=new En,ht.layers.enable(V),ht.viewport=new Ce,C[V]=ht),ht.matrix.fromArray(ut.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ut.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(dt.x,dt.y,dt.width,dt.height),V===0&&(D.matrix.copy(ht.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Lt===!0&&D.cameras.push(ht)}const Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const V=u.getDepthInformation(Ct[0]);V&&V.isValid&&V.texture&&p.init(V,i.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let V=0;V<Ct.length;V++){const ut=Ct[V].camera;if(ut){let dt=m[ut];dt||(dt=new Bf,m[ut]=dt);const ht=u.getCameraImage(ut);dt.sourceTexture=ht}}}}for(let Ct=0;Ct<M.length;Ct++){const Lt=S[Ct],Ut=M[Ct];Lt!==null&&Ut!==void 0&&Ut.update(Lt,lt,c||o)}vt&&vt(et,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Dt=new ed;Dt.setAnimationLoop(bt),this.setAnimationLoop=function(et){vt=et},this.dispose=function(){}}}const ji=new dn,V_=new oe;function G_(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,If(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,ji.copy(_),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),p.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(ji)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function W_(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));const M=y.program;n.updateUBOMapping(v,M);const S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){const y=u();v.__bindingPointIndex=y;const _=s.createBuffer(),M=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,w=_.length;S<w;S++){const R=Array.isArray(_[S])?_[S]:[_[S]];for(let T=0,b=R.length;T<b;T++){const C=R[T];if(f(C,S,T,M)===!0){const D=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let H=0;H<z.length;H++){const O=z[H],k=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+U,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,U),U+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,_,M){const S=v.value,w=y+"_"+_;if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:M[w]=S.clone(),!0;{const R=M[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return M[w]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(v){const y=v.uniforms;let _=0;const M=16;for(let w=0,R=y.length;w<R;w++){const T=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,C=T.length;b<C;b++){const D=T[b],z=Array.isArray(D.value)?D.value:[D.value];for(let U=0,H=z.length;U<H;U++){const O=z[U],k=x(O),F=_%M,X=F%k.boundary,$=F+X;_+=X,$!==0&&M-$<k.storage&&(_+=M-$),D.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=k.storage}}}const S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){const y=v.target;y.removeEventListener("dispose",p);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class X_{constructor(t={}){const{canvas:e=xp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let M=!1;this._outputColorSpace=ze;let S=0,w=0,R=null,T=-1,b=null;const C=new Ce,D=new Ce;let z=null;const U=new It(0);let H=0,O=e.width,k=e.height,F=1,X=null,$=null;const J=new Ce(0,0,O,k),Mt=new Ce(0,0,O,k);let vt=!1;const bt=new Ul;let Dt=!1,et=!1;const lt=new oe,Ct=new P,Lt=new Ce,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function ge(){return R===null?F:1}let V=n;function ut(L,Z){return e.getContext(L,Z)}try{const L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sl}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),V===null){const Z="webgl2";if(V=ut(Z,L),V===null)throw ut(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let dt,ht,E,N,B,W,Q,st,I,A,K,it,mt,at,jt,gt,Kt,Zt,At,Ot,Qt,te,Ft,ee;function q(){dt=new ev(V),dt.init(),te=new z_(V,dt),ht=new jx(V,dt,t,te),E=new U_(V,dt),ht.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),N=new sv(V),B=new S_,W=new F_(V,dt,E,B,ht,te,N),Q=new $x(_),st=new tv(_),I=new hm(V),Ft=new qx(V,I),A=new nv(V,I,N,Ft),K=new ov(V,A,I,N),At=new rv(V,ht,W),gt=new Kx(B),it=new M_(_,Q,st,dt,ht,Ft,gt),mt=new G_(_,B),at=new w_,jt=new P_(dt),Zt=new Xx(_,Q,st,E,K,f,l),Kt=new D_(_,K,ht),ee=new W_(V,N,ht,E),Ot=new Yx(V,dt,N),Qt=new iv(V,dt,N),N.programs=it.programs,_.capabilities=ht,_.extensions=dt,_.properties=B,_.renderLists=at,_.shadowMap=Kt,_.state=E,_.info=N}q();const Rt=new H_(_,V);this.xr=Rt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const L=dt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=dt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(O,k,!1))},this.getSize=function(L){return L.set(O,k)},this.setSize=function(L,Z,ot=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=L,k=Z,e.width=Math.floor(L*F),e.height=Math.floor(Z*F),ot===!0&&(e.style.width=L+"px",e.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(O*F,k*F).floor()},this.setDrawingBufferSize=function(L,Z,ot){O=L,k=Z,F=ot,e.width=Math.floor(L*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(J)},this.setViewport=function(L,Z,ot,ct){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,Z,ot,ct),E.viewport(C.copy(J).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(Mt)},this.setScissor=function(L,Z,ot,ct){L.isVector4?Mt.set(L.x,L.y,L.z,L.w):Mt.set(L,Z,ot,ct),E.scissor(D.copy(Mt).multiplyScalar(F).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(L){E.setScissorTest(vt=L)},this.setOpaqueSort=function(L){X=L},this.setTransparentSort=function(L){$=L},this.getClearColor=function(L){return L.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ot=!0){let ct=0;if(L){let tt=!1;if(R!==null){const Pt=R.texture.format;tt=Pt===Pl||Pt===Cl||Pt===Rl}if(tt){const Pt=R.texture.type,j=Pt===di||Pt===is||Pt===Rr||Pt===Cr||Pt===El||Pt===Al,rt=Zt.getClearColor(),_t=Zt.getClearAlpha(),kt=rt.r,Et=rt.g,wt=rt.b;j?(g[0]=kt,g[1]=Et,g[2]=wt,g[3]=_t,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=kt,x[1]=Et,x[2]=wt,x[3]=_t,V.clearBufferiv(V.COLOR,0,x))}else ct|=V.COLOR_BUFFER_BIT}Z&&(ct|=V.DEPTH_BUFFER_BIT),ot&&(ct|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Zt.dispose(),at.dispose(),jt.dispose(),B.dispose(),Q.dispose(),st.dispose(),K.dispose(),Ft.dispose(),ee.dispose(),it.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",nt),Rt.removeEventListener("sessionend",pt),ft.stop()};function Nt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const L=N.autoReset,Z=Kt.enabled,ot=Kt.autoUpdate,ct=Kt.needsUpdate,tt=Kt.type;q(),N.autoReset=L,Kt.enabled=Z,Kt.autoUpdate=ot,Kt.needsUpdate=ct,Kt.type=tt}function Tt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function xt(L){const Z=L.target;Z.removeEventListener("dispose",xt),zt(Z)}function zt(L){se(L),B.remove(L)}function se(L){const Z=B.get(L).programs;Z!==void 0&&(Z.forEach(function(ot){it.releaseProgram(ot)}),L.isShaderMaterial&&it.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ot,ct,tt,Pt){Z===null&&(Z=Ut);const j=tt.isMesh&&tt.matrixWorld.determinant()<0,rt=Ze(L,Z,ot,ct,tt);E.setMaterial(ct,j);let _t=ot.index,kt=1;if(ct.wireframe===!0){if(_t=A.getWireframeAttribute(ot),_t===void 0)return;kt=2}const Et=ot.drawRange,wt=ot.attributes.position;let yt=Et.start*kt,le=(Et.start+Et.count)*kt;Pt!==null&&(yt=Math.max(yt,Pt.start*kt),le=Math.min(le,(Pt.start+Pt.count)*kt)),_t!==null?(yt=Math.max(yt,0),le=Math.min(le,_t.count)):wt!=null&&(yt=Math.max(yt,0),le=Math.min(le,wt.count));const pe=le-yt;if(pe<0||pe===1/0)return;Ft.setup(tt,ct,rt,ot,_t);let _e,he=Ot;if(_t!==null&&(_e=I.get(_t),he=Qt,he.setIndex(_e)),tt.isMesh)ct.wireframe===!0?(E.setLineWidth(ct.wireframeLinewidth*ge()),he.setMode(V.LINES)):he.setMode(V.TRIANGLES);else if(tt.isLine){let Xt=ct.linewidth;Xt===void 0&&(Xt=1),E.setLineWidth(Xt*ge()),tt.isLineSegments?he.setMode(V.LINES):tt.isLineLoop?he.setMode(V.LINE_LOOP):he.setMode(V.LINE_STRIP)}else tt.isPoints?he.setMode(V.POINTS):tt.isSprite&&he.setMode(V.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))he.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Xt=tt._multiDrawStarts,be=tt._multiDrawCounts,me=tt._multiDrawCount,xn=_t?I.get(_t).bytesPerElement:1,rs=B.get(ct).currentProgram.getUniforms();for(let Nn=0;Nn<me;Nn++)rs.setValue(V,"_gl_DrawID",Nn),he.render(Xt[Nn]/xn,be[Nn])}else if(tt.isInstancedMesh)he.renderInstances(yt,pe,tt.count);else if(ot.isInstancedBufferGeometry){const Xt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,be=Math.min(ot.instanceCount,Xt);he.renderInstances(yt,pe,be)}else he.render(yt,pe)};function Me(L,Z,ot){L.transparent===!0&&L.side===Te&&L.forceSinglePass===!1?(L.side=Rn,L.needsUpdate=!0,Ee(L,Z,ot),L.side=si,L.needsUpdate=!0,Ee(L,Z,ot),L.side=Te):Ee(L,Z,ot)}this.compile=function(L,Z,ot=null){ot===null&&(ot=L),m=jt.get(ot),m.init(Z),y.push(m),ot.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Z.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),L!==ot&&L.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Z.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),m.setupLights();const ct=new Set;return L.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Pt=tt.material;if(Pt)if(Array.isArray(Pt))for(let j=0;j<Pt.length;j++){const rt=Pt[j];Me(rt,ot,tt),ct.add(rt)}else Me(Pt,ot,tt),ct.add(Pt)}),m=y.pop(),ct},this.compileAsync=function(L,Z,ot=null){const ct=this.compile(L,Z,ot);return new Promise(tt=>{function Pt(){if(ct.forEach(function(j){B.get(j).currentProgram.isReady()&&ct.delete(j)}),ct.size===0){tt(L);return}setTimeout(Pt,10)}dt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let G=null;function Y(L){G&&G(L)}function nt(){ft.stop()}function pt(){ft.start()}const ft=new ed;ft.setAnimationLoop(Y),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(L){G=L,Rt.setAnimationLoop(L),L===null?ft.stop():ft.start()},Rt.addEventListener("sessionstart",nt),Rt.addEventListener("sessionend",pt),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(Z),Z=Rt.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,Z,R),m=jt.get(L,y.length),m.init(Z),y.push(m),lt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),bt.setFromProjectionMatrix(lt,hi,Z.reversedDepth),et=this.localClippingEnabled,Dt=gt.init(this.clippingPlanes,et),p=at.get(L,v.length),p.init(),v.push(p),Rt.enabled===!0&&Rt.isPresenting===!0){const Pt=_.xr.getDepthSensingMesh();Pt!==null&&Ht(Pt,Z,-1/0,_.sortObjects)}Ht(L,Z,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(X,$),ue=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,ue&&Zt.addToRenderList(p,L),this.info.render.frame++,Dt===!0&&gt.beginShadows();const ot=m.state.shadowsArray;Kt.render(ot,L,Z),Dt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=p.opaque,tt=p.transmissive;if(m.setupLights(),Z.isArrayCamera){const Pt=Z.cameras;if(tt.length>0)for(let j=0,rt=Pt.length;j<rt;j++){const _t=Pt[j];ae(ct,tt,L,_t)}ue&&Zt.render(L);for(let j=0,rt=Pt.length;j<rt;j++){const _t=Pt[j];Jt(p,L,_t,_t.viewport)}}else tt.length>0&&ae(ct,tt,L,Z),ue&&Zt.render(L),Jt(p,L,Z);R!==null&&w===0&&(W.updateMultisampleRenderTarget(R),W.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(_,L,Z),Ft.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],Dt===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Ht(L,Z,ot,ct){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ot=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||bt.intersectsSprite(L)){ct&&Lt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(lt);const j=K.update(L),rt=L.material;rt.visible&&p.push(L,j,rt,ot,Lt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||bt.intersectsObject(L))){const j=K.update(L),rt=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Lt.copy(L.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),Lt.copy(j.boundingSphere.center)),Lt.applyMatrix4(L.matrixWorld).applyMatrix4(lt)),Array.isArray(rt)){const _t=j.groups;for(let kt=0,Et=_t.length;kt<Et;kt++){const wt=_t[kt],yt=rt[wt.materialIndex];yt&&yt.visible&&p.push(L,j,yt,ot,Lt.z,wt)}}else rt.visible&&p.push(L,j,rt,ot,Lt.z,null)}}const Pt=L.children;for(let j=0,rt=Pt.length;j<rt;j++)Ht(Pt[j],Z,ot,ct)}function Jt(L,Z,ot,ct){const tt=L.opaque,Pt=L.transmissive,j=L.transparent;m.setupLightsView(ot),Dt===!0&&gt.setGlobalState(_.clippingPlanes,ot),ct&&E.viewport(C.copy(ct)),tt.length>0&&$t(tt,Z,ot),Pt.length>0&&$t(Pt,Z,ot),j.length>0&&$t(j,Z,ot),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ae(L,Z,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ct.id]===void 0&&(m.state.transmissionRenderTarget[ct.id]=new Zn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ui:di,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Pt=m.state.transmissionRenderTarget[ct.id],j=ct.viewport||C;Pt.setSize(j.z*_.transmissionResolutionScale,j.w*_.transmissionResolutionScale);const rt=_.getRenderTarget(),_t=_.getActiveCubeFace(),kt=_.getActiveMipmapLevel();_.setRenderTarget(Pt),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ue&&Zt.render(ot);const Et=_.toneMapping;_.toneMapping=Bi;const wt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),m.setupLightsView(ct),Dt===!0&&gt.setGlobalState(_.clippingPlanes,ct),$t(L,ot,ct),W.updateMultisampleRenderTarget(Pt),W.updateRenderTargetMipmap(Pt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let le=0,pe=Z.length;le<pe;le++){const _e=Z[le],he=_e.object,Xt=_e.geometry,be=_e.material,me=_e.group;if(be.side===Te&&he.layers.test(ct.layers)){const xn=be.side;be.side=Rn,be.needsUpdate=!0,Ge(he,ot,ct,Xt,be,me),be.side=xn,be.needsUpdate=!0,yt=!0}}yt===!0&&(W.updateMultisampleRenderTarget(Pt),W.updateRenderTargetMipmap(Pt))}_.setRenderTarget(rt,_t,kt),_.setClearColor(U,H),wt!==void 0&&(ct.viewport=wt),_.toneMapping=Et}function $t(L,Z,ot){const ct=Z.isScene===!0?Z.overrideMaterial:null;for(let tt=0,Pt=L.length;tt<Pt;tt++){const j=L[tt],rt=j.object,_t=j.geometry,kt=j.group;let Et=j.material;Et.allowOverride===!0&&ct!==null&&(Et=ct),rt.layers.test(ot.layers)&&Ge(rt,Z,ot,_t,Et,kt)}}function Ge(L,Z,ot,ct,tt,Pt){L.onBeforeRender(_,Z,ot,ct,tt,Pt),L.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),tt.onBeforeRender(_,Z,ot,ct,L,Pt),tt.transparent===!0&&tt.side===Te&&tt.forceSinglePass===!1?(tt.side=Rn,tt.needsUpdate=!0,_.renderBufferDirect(ot,Z,ct,tt,L,Pt),tt.side=si,tt.needsUpdate=!0,_.renderBufferDirect(ot,Z,ct,tt,L,Pt),tt.side=Te):_.renderBufferDirect(ot,Z,ct,tt,L,Pt),L.onAfterRender(_,Z,ot,ct,tt,Pt)}function Ee(L,Z,ot){Z.isScene!==!0&&(Z=Ut);const ct=B.get(L),tt=m.state.lights,Pt=m.state.shadowsArray,j=tt.state.version,rt=it.getParameters(L,tt.state,Pt,Z,ot),_t=it.getProgramCacheKey(rt);let kt=ct.programs;ct.environment=L.isMeshStandardMaterial?Z.environment:null,ct.fog=Z.fog,ct.envMap=(L.isMeshStandardMaterial?st:Q).get(L.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,kt===void 0&&(L.addEventListener("dispose",xt),kt=new Map,ct.programs=kt);let Et=kt.get(_t);if(Et!==void 0){if(ct.currentProgram===Et&&ct.lightsStateVersion===j)return We(L,rt),Et}else rt.uniforms=it.getUniforms(L),L.onBeforeCompile(rt,_),Et=it.acquireProgram(rt,_t),kt.set(_t,Et),ct.uniforms=rt.uniforms;const wt=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(wt.clippingPlanes=gt.uniform),We(L,rt),ct.needsLights=pn(L),ct.lightsStateVersion=j,ct.needsLights&&(wt.ambientLightColor.value=tt.state.ambient,wt.lightProbe.value=tt.state.probe,wt.directionalLights.value=tt.state.directional,wt.directionalLightShadows.value=tt.state.directionalShadow,wt.spotLights.value=tt.state.spot,wt.spotLightShadows.value=tt.state.spotShadow,wt.rectAreaLights.value=tt.state.rectArea,wt.ltc_1.value=tt.state.rectAreaLTC1,wt.ltc_2.value=tt.state.rectAreaLTC2,wt.pointLights.value=tt.state.point,wt.pointLightShadows.value=tt.state.pointShadow,wt.hemisphereLights.value=tt.state.hemi,wt.directionalShadowMap.value=tt.state.directionalShadowMap,wt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,wt.spotShadowMap.value=tt.state.spotShadowMap,wt.spotLightMatrix.value=tt.state.spotLightMatrix,wt.spotLightMap.value=tt.state.spotLightMap,wt.pointShadowMap.value=tt.state.pointShadowMap,wt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ct.currentProgram=Et,ct.uniformsList=null,Et}function Re(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=Go.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function We(L,Z){const ot=B.get(L);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function Ze(L,Z,ot,ct,tt){Z.isScene!==!0&&(Z=Ut),W.resetTextureUnits();const Pt=Z.fog,j=ct.isMeshStandardMaterial?Z.environment:null,rt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Cn,_t=(ct.isMeshStandardMaterial?st:Q).get(ct.envMap||j),kt=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Et=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),wt=!!ot.morphAttributes.position,yt=!!ot.morphAttributes.normal,le=!!ot.morphAttributes.color;let pe=Bi;ct.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pe=_.toneMapping);const _e=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,he=_e!==void 0?_e.length:0,Xt=B.get(ct),be=m.state.lights;if(Dt===!0&&(et===!0||L!==b)){const bn=L===b&&ct.id===T;gt.setState(ct,L,bn)}let me=!1;ct.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==be.state.version||Xt.outputColorSpace!==rt||tt.isBatchedMesh&&Xt.batching===!1||!tt.isBatchedMesh&&Xt.batching===!0||tt.isBatchedMesh&&Xt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Xt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Xt.instancing===!1||!tt.isInstancedMesh&&Xt.instancing===!0||tt.isSkinnedMesh&&Xt.skinning===!1||!tt.isSkinnedMesh&&Xt.skinning===!0||tt.isInstancedMesh&&Xt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Xt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Xt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Xt.instancingMorph===!1&&tt.morphTexture!==null||Xt.envMap!==_t||ct.fog===!0&&Xt.fog!==Pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==kt||Xt.vertexTangents!==Et||Xt.morphTargets!==wt||Xt.morphNormals!==yt||Xt.morphColors!==le||Xt.toneMapping!==pe||Xt.morphTargetsCount!==he)&&(me=!0):(me=!0,Xt.__version=ct.version);let xn=Xt.currentProgram;me===!0&&(xn=Ee(ct,Z,tt));let rs=!1,Nn=!1,er=!1;const Xe=xn.getUniforms(),Hn=Xt.uniforms;if(E.useProgram(xn.program)&&(rs=!0,Nn=!0,er=!0),ct.id!==T&&(T=ct.id,Nn=!0),rs||b!==L){E.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Xe.setValue(V,"projectionMatrix",L.projectionMatrix),Xe.setValue(V,"viewMatrix",L.matrixWorldInverse);const In=Xe.map.cameraPosition;In!==void 0&&In.setValue(V,Ct.setFromMatrixPosition(L.matrixWorld)),ht.logarithmicDepthBuffer&&Xe.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Xe.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,Nn=!0,er=!0)}if(tt.isSkinnedMesh){Xe.setOptional(V,tt,"bindMatrix"),Xe.setOptional(V,tt,"bindMatrixInverse");const bn=tt.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Xe.setValue(V,"boneTexture",bn.boneTexture,W))}tt.isBatchedMesh&&(Xe.setOptional(V,tt,"batchingTexture"),Xe.setValue(V,"batchingTexture",tt._matricesTexture,W),Xe.setOptional(V,tt,"batchingIdTexture"),Xe.setValue(V,"batchingIdTexture",tt._indirectTexture,W),Xe.setOptional(V,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Xe.setValue(V,"batchingColorTexture",tt._colorsTexture,W));const Vn=ot.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&At.update(tt,ot,xn),(Nn||Xt.receiveShadow!==tt.receiveShadow)&&(Xt.receiveShadow=tt.receiveShadow,Xe.setValue(V,"receiveShadow",tt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Hn.envMap.value=_t,Hn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Z.environment!==null&&(Hn.envMapIntensity.value=Z.environmentIntensity),Nn&&(Xe.setValue(V,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&sn(Hn,er),Pt&&ct.fog===!0&&mt.refreshFogUniforms(Hn,Pt),mt.refreshMaterialUniforms(Hn,ct,F,k,m.state.transmissionRenderTarget[L.id]),Go.upload(V,Re(Xt),Hn,W)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Go.upload(V,Re(Xt),Hn,W),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Xe.setValue(V,"center",tt.center),Xe.setValue(V,"modelViewMatrix",tt.modelViewMatrix),Xe.setValue(V,"normalMatrix",tt.normalMatrix),Xe.setValue(V,"modelMatrix",tt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const bn=ct.uniformsGroups;for(let In=0,Ma=bn.length;In<Ma;In++){const Vi=bn[In];ee.update(Vi,xn),ee.bind(Vi,xn)}}return xn}function sn(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function pn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,Z,ot){const ct=B.get(L);ct.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),B.get(L.texture).__webglTexture=Z,B.get(L.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ot,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){const ot=B.get(L);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0};const cn=V.createFramebuffer();this.setRenderTarget=function(L,Z=0,ot=0){R=L,S=Z,w=ot;let ct=!0,tt=null,Pt=!1,j=!1;if(L){const _t=B.get(L);if(_t.__useDefaultFramebuffer!==void 0)E.bindFramebuffer(V.FRAMEBUFFER,null),ct=!1;else if(_t.__webglFramebuffer===void 0)W.setupRenderTarget(L);else if(_t.__hasExternalTextures)W.rebindTextures(L,B.get(L.texture).__webglTexture,B.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const wt=L.depthTexture;if(_t.__boundDepthTexture!==wt){if(wt!==null&&B.has(wt)&&(L.width!==wt.image.width||L.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(L)}}const kt=L.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(j=!0);const Et=B.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Et[Z])?tt=Et[Z][ot]:tt=Et[Z],Pt=!0):L.samples>0&&W.useMultisampledRTT(L)===!1?tt=B.get(L).__webglMultisampledFramebuffer:Array.isArray(Et)?tt=Et[ot]:tt=Et,C.copy(L.viewport),D.copy(L.scissor),z=L.scissorTest}else C.copy(J).multiplyScalar(F).floor(),D.copy(Mt).multiplyScalar(F).floor(),z=vt;if(ot!==0&&(tt=cn),E.bindFramebuffer(V.FRAMEBUFFER,tt)&&ct&&E.drawBuffers(L,tt),E.viewport(C),E.scissor(D),E.setScissorTest(z),Pt){const _t=B.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t.__webglTexture,ot)}else if(j){const _t=Z;for(let kt=0;kt<L.textures.length;kt++){const Et=B.get(L.textures[kt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+kt,Et.__webglTexture,ot,_t)}}else if(L!==null&&ot!==0){const _t=B.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,ot)}T=-1},this.readRenderTargetPixels=function(L,Z,ot,ct,tt,Pt,j,rt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=B.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&j!==void 0&&(_t=_t[j]),_t){E.bindFramebuffer(V.FRAMEBUFFER,_t);try{const kt=L.textures[rt],Et=kt.format,wt=kt.type;if(!ht.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-ct&&ot>=0&&ot<=L.height-tt&&(L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+rt),V.readPixels(Z,ot,ct,tt,te.convert(Et),te.convert(wt),Pt))}finally{const kt=R!==null?B.get(R).__webglFramebuffer:null;E.bindFramebuffer(V.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ot,ct,tt,Pt,j,rt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=B.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&j!==void 0&&(_t=_t[j]),_t)if(Z>=0&&Z<=L.width-ct&&ot>=0&&ot<=L.height-tt){E.bindFramebuffer(V.FRAMEBUFFER,_t);const kt=L.textures[rt],Et=kt.format,wt=kt.type;if(!ht.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.bufferData(V.PIXEL_PACK_BUFFER,Pt.byteLength,V.STREAM_READ),L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+rt),V.readPixels(Z,ot,ct,tt,te.convert(Et),te.convert(wt),0);const le=R!==null?B.get(R).__webglFramebuffer:null;E.bindFramebuffer(V.FRAMEBUFFER,le);const pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await vp(V,pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pt),V.deleteBuffer(yt),V.deleteSync(pe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ot=0){const ct=Math.pow(2,-ot),tt=Math.floor(L.image.width*ct),Pt=Math.floor(L.image.height*ct),j=Z!==null?Z.x:0,rt=Z!==null?Z.y:0;W.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,ot,0,0,j,rt,tt,Pt),E.unbindTexture()};const Je=V.createFramebuffer(),Pn=V.createFramebuffer();this.copyTextureToTexture=function(L,Z,ot=null,ct=null,tt=0,Pt=null){Pt===null&&(tt!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=tt,tt=0):Pt=0);let j,rt,_t,kt,Et,wt,yt,le,pe;const _e=L.isCompressedTexture?L.mipmaps[Pt]:L.image;if(ot!==null)j=ot.max.x-ot.min.x,rt=ot.max.y-ot.min.y,_t=ot.isBox3?ot.max.z-ot.min.z:1,kt=ot.min.x,Et=ot.min.y,wt=ot.isBox3?ot.min.z:0;else{const Vn=Math.pow(2,-tt);j=Math.floor(_e.width*Vn),rt=Math.floor(_e.height*Vn),L.isDataArrayTexture?_t=_e.depth:L.isData3DTexture?_t=Math.floor(_e.depth*Vn):_t=1,kt=0,Et=0,wt=0}ct!==null?(yt=ct.x,le=ct.y,pe=ct.z):(yt=0,le=0,pe=0);const he=te.convert(Z.format),Xt=te.convert(Z.type);let be;Z.isData3DTexture?(W.setTexture3D(Z,0),be=V.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(W.setTexture2DArray(Z,0),be=V.TEXTURE_2D_ARRAY):(W.setTexture2D(Z,0),be=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);const me=V.getParameter(V.UNPACK_ROW_LENGTH),xn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),rs=V.getParameter(V.UNPACK_SKIP_PIXELS),Nn=V.getParameter(V.UNPACK_SKIP_ROWS),er=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,_e.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,kt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Et),V.pixelStorei(V.UNPACK_SKIP_IMAGES,wt);const Xe=L.isDataArrayTexture||L.isData3DTexture,Hn=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const Vn=B.get(L),bn=B.get(Z),In=B.get(Vn.__renderTarget),Ma=B.get(bn.__renderTarget);E.bindFramebuffer(V.READ_FRAMEBUFFER,In.__webglFramebuffer),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ma.__webglFramebuffer);for(let Vi=0;Vi<_t;Vi++)Xe&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,B.get(L).__webglTexture,tt,wt+Vi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,B.get(Z).__webglTexture,Pt,pe+Vi)),V.blitFramebuffer(kt,Et,j,rt,yt,le,j,rt,V.DEPTH_BUFFER_BIT,V.NEAREST);E.bindFramebuffer(V.READ_FRAMEBUFFER,null),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(tt!==0||L.isRenderTargetTexture||B.has(L)){const Vn=B.get(L),bn=B.get(Z);E.bindFramebuffer(V.READ_FRAMEBUFFER,Je),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,Pn);for(let In=0;In<_t;In++)Xe?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vn.__webglTexture,tt,wt+In):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Vn.__webglTexture,tt),Hn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bn.__webglTexture,Pt,pe+In):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bn.__webglTexture,Pt),tt!==0?V.blitFramebuffer(kt,Et,j,rt,yt,le,j,rt,V.COLOR_BUFFER_BIT,V.NEAREST):Hn?V.copyTexSubImage3D(be,Pt,yt,le,pe+In,kt,Et,j,rt):V.copyTexSubImage2D(be,Pt,yt,le,kt,Et,j,rt);E.bindFramebuffer(V.READ_FRAMEBUFFER,null),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Hn?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(be,Pt,yt,le,pe,j,rt,_t,he,Xt,_e.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(be,Pt,yt,le,pe,j,rt,_t,he,_e.data):V.texSubImage3D(be,Pt,yt,le,pe,j,rt,_t,he,Xt,_e):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pt,yt,le,j,rt,he,Xt,_e.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pt,yt,le,_e.width,_e.height,he,_e.data):V.texSubImage2D(V.TEXTURE_2D,Pt,yt,le,j,rt,he,Xt,_e);V.pixelStorei(V.UNPACK_ROW_LENGTH,me),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,rs),V.pixelStorei(V.UNPACK_SKIP_ROWS,Nn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,er),Pt===0&&Z.generateMipmaps&&V.generateMipmap(be),E.unbindTexture()},this.initRenderTarget=function(L){B.get(L).__webglFramebuffer===void 0&&W.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?W.setTextureCube(L,0):L.isData3DTexture?W.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?W.setTexture2DArray(L,0):W.setTexture2D(L,0),E.unbindTexture()},this.resetState=function(){S=0,w=0,R=null,E.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}const od=s=>(Object.values(s).forEach(t=>t&&typeof t=="object"&&od(t)),Object.freeze(s)),Fe=od({unit:1,child:{factor:.85,heightWithHat:1.124,modelScale:1.1475,radius:.16},cabin:{width:3.02*1.2,depth:3.12*1.2,height:2.09*1.2,exteriorScale:1.15*1.2},bed:{length:1.95,width:1,mattressTop:.45},lounger:{length:1.62,width:.62,height:.86},bench:{width:1.3,height:.66,depth:.29},desk:{height:.56,width:1,depth:.5},chair:{seat:.3,width:.38,depth:.26,back:.62},step:.154,railing:.95,sea:0});function dl(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Su(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const g=Su(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Su(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new He(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function bu(s,t){if(t===Xd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===ol||t===Mf){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===ol)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class q_ extends Js{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Z_(e)}),this.register(function(e){return new J_(e)}),this.register(function(e){return new a1(e)}),this.register(function(e){return new c1(e)}),this.register(function(e){return new l1(e)}),this.register(function(e){return new t1(e)}),this.register(function(e){return new e1(e)}),this.register(function(e){return new n1(e)}),this.register(function(e){return new i1(e)}),this.register(function(e){return new $_(e)}),this.register(function(e){return new s1(e)}),this.register(function(e){return new Q_(e)}),this.register(function(e){return new o1(e)}),this.register(function(e){return new r1(e)}),this.register(function(e){return new j_(e)}),this.register(function(e){return new h1(e)}),this.register(function(e){return new u1(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Er.extractUrlBase(t);o=Er.resolveURL(c,this.path)}else o=Er.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Qf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===ad){try{o[Se.KHR_BINARY_GLTF]=new f1(t)}catch(u){i&&i(u);return}r=JSON.parse(o[Se.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new T1(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Se.KHR_MATERIALS_UNLIT:o[u]=new K_;break;case Se.KHR_DRACO_MESH_COMPRESSION:o[u]=new d1(r,this.dracoLoader);break;case Se.KHR_TEXTURE_TRANSFORM:o[u]=new p1;break;case Se.KHR_MESH_QUANTIZATION:o[u]=new m1;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function Y_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Se={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class j_{constructor(t){this.parser=t,this.name=Se.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new It(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Cn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ul(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ns(h),c.distance=u;break;case"spot":c=new Y0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class K_{constructor(){this.name=Se.KHR_MATERIALS_UNLIT}getMaterialType(){return $e}extendParams(t,e,n){const i=[];t.color=new It(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Cn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,ze))}return Promise.all(i)}}class $_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Z_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new St(a,a)}return Promise.all(r)}}class J_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Q_{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class t1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new It(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Cn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ze)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class e1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class n1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new It().setRGB(a[0],a[1],a[2],Cn),Promise.all(r)}}class i1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class s1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new It().setRGB(a[0],a[1],a[2],Cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ze)),Promise.all(r)}}class r1{constructor(t){this.parser=t,this.name=Se.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class o1{constructor(t){this.parser=t,this.name=Se.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class a1{constructor(t){this.parser=t,this.name=Se.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class c1{constructor(t){this.parser=t,this.name=Se.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class l1{constructor(t){this.parser=t,this.name=Se.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class h1{constructor(t){this.name=Se.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class u1{constructor(t){this.name=Se.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const x=new oe,p=new P,m=new Pe,v=new P(1,1,1),y=new Ln(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(p,m,v));for(const _ in l)if(_==="_COLOR_0"){const M=l[_];y.instanceColor=new Or(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);Ve.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ad="glTF",dr=12,wu={JSON:1313821514,BIN:5130562};class f1{constructor(t){this.name=Se.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,dr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ad)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-dr,r=new DataView(t,dr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===wu.JSON){const c=new Uint8Array(t,dr+o,a);this.content=n.decode(c)}else if(l===wu.BIN){const c=dr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class d1{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Se.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=pl[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=pl[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Ns[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(f)},a,c,Cn,d)})})}}class p1{constructor(){this.name=Se.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class m1{constructor(){this.name=Se.KHR_MESH_QUANTIZATION}}class cd extends Xr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,x=g-c,p=-2*f+3*d,m=f-d,v=1-p,y=m-d+u;for(let _=0;_!==a;_++){const M=o[x+_+a],S=o[x+_+l]*h,w=o[g+_+a],R=o[g+_]*h;r[_]=v*M+y*S+p*w+m*R}return r}}const g1=new Pe;class x1 extends cd{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return g1.fromArray(r).normalize().toArray(r),r}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tu={9728:Sn,9729:Mn,9984:df,9985:Oo,9986:vr,9987:li},Eu={33071:wi,33648:jo,10497:Ci},ac={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v1={CUBICSPLINE:void 0,LINEAR:Dr,STEP:Lr},cc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),s.DefaultMaterial}function Ki(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function oi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function y1(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function M1(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function S1(s){let t;const e=s.extensions&&s.extensions[Se.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+lc(e.attributes):t=s.indices+":"+lc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+lc(s.targets[n]);return t}function lc(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function ml(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function b1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const w1=new oe;class T1{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Y_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new td(this.options.manager):this.textureLoader=new Z0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ki(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Se.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Er.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ac[i.type],a=Ns[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new He(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ac[i.type],c=Ns[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,p;if(f&&f!==u){const m=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let y=e.cache.get(v);y||(x=new c(a,m*f,i.count*f/h),y=new Nf(x,f/h),e.cache.add(v,y)),p=new zr(y,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),p=new He(x,l,g);if(i.sparse!==void 0){const m=ac.SCALAR,v=Ns[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new v(o[1],y,i.sparse.count*m),S=new c(o[2],_,i.sparse.count*l);a!==null&&(p=new He(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,R=M.length;w<R;w++){const T=M[w];if(p.setX(T,S[w*l]),l>=2&&p.setY(T,S[w*l+1]),l>=3&&p.setZ(T,S[w*l+2]),l>=4&&p.setW(T,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Tu[d.magFilter]||Mn,h.minFilter=Tu[d.minFilter]||li,h.wrapS=Eu[d.wrapS]||Ci,h.wrapT=Eu[d.wrapT]||Ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Sn&&h.minFilter!==Mn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){const p=new rn(x);p.needsUpdate=!0,d(p)}),e.load(Er.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),oi(u,o),u.userData.mimeType=o.mimeType||b1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Se.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Se.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Se.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new zl,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new zf,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Be}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[Se.KHR_MATERIALS_UNLIT]){const u=i[Se.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new It(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Cn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,ze)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Te);const h=r.alphaMode||cc.OPAQUE;if(h===cc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===cc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==$e&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new St(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==$e&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==$e){const u=r.emissiveFactor;a.emissive=new It().setRGB(u[0],u[1],u[2],Cn)}return r.emissiveTexture!==void 0&&o!==$e&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,ze)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),oi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ki(i,u,r),u})}createUniqueName(t){const e=Ne.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Se.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Au(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=S1(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Se.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Au(new Ae,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?_1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const x=h[f],p=o[f];let m;const v=c[f];if(p.mode===Xn.TRIANGLES||p.mode===Xn.TRIANGLE_STRIP||p.mode===Xn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Wp(x,v):new Yt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Xn.TRIANGLE_STRIP?m.geometry=bu(m.geometry,Mf):p.mode===Xn.TRIANGLE_FAN&&(m.geometry=bu(m.geometry,ol));else if(p.mode===Xn.LINES)m=new $p(x,v);else if(p.mode===Xn.LINE_STRIP)m=new Fl(x,v);else if(p.mode===Xn.LINE_LOOP)m=new Zp(x,v);else if(p.mode===Xn.POINTS)m=new Qo(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&M1(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),oi(m,r),p.extensions&&Ki(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Ki(i,u[0],r),u[0];const d=new fe;r.extensions&&Ki(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new En(qt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new pa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),oi(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new oe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Nl(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],x=f.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let y=0,_=d.length;y<_;y++){const M=d[y],S=f[y],w=g[y],R=x[y],T=p[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const b=n._createAnimationTracks(M,S,w,R,T);if(b)for(let C=0;C<b.length;C++)m.push(b[C])}const v=new O0(r,void 0,m);return oi(v,i),v})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,w1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ff:c.length>1?h=new fe:c.length===1?h=c[0]:h=new Ve,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),oi(h,r),r.extensions&&Ki(n,h,r),r.matrix!==void 0){const u=new oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new fe;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&Ki(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof ii||d instanceof rn)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];zi[r.path]===zi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(zi[r.path]){case zi.weights:c=Hs;break;case zi.rotation:c=Vs;break;case zi.translation:case zi.scale:c=Gs;break;default:n.itemSize===1?c=Hs:c=Gs;break}const h=i.interpolation!==void 0?v1[i.interpolation]:Dr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+zi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=ml(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Vs?x1:cd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function E1(s,t,e){const n=t.attributes,i=new Jn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=ml(Ns[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=ml(Ns[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new pi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Au(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=pl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return we.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${we.workingColorSpace}" not supported.`),oi(s,t),E1(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?y1(s,t.targets,e):s})}const A1=new q_,hc=new Map;function Wo(s){return hc.has(s)||hc.set(s,A1.loadAsync(`./models/${s}.glb`)),hc.get(s)}function uc(s,t=!0){return new td().loadAsync(`./models/${s}`).then(e=>(e.flipY=!1,e.colorSpace=t?ze:bi,e.anisotropy=4,e.needsUpdate=!0,e))}function Ro(s,{cast:t=!0,receive:e=!0}={}){return s.traverse(n=>{if(!n.isMesh)return;n.castShadow=t,n.receiveShadow=e;const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i)r.metalness=0,r.metalnessMap=null,r.roughness=.92,r.normalScale&&r.normalScale.set(.45,.45),r.map&&(r.map.anisotropy=4)}),s}class Xo{constructor(t,{cell:e=.1,floor:n=-2,matrix:i=null,maxY:r=1/0,normals:o=!1}={}){this.maxY=r,t.updateMatrixWorld(!0);const a=[],l=new Jn,c=new P;t.traverse(h=>{if(!h.isMesh)return;const u=i?new oe().multiplyMatrices(i,h.matrixWorld):h.matrixWorld,d=h.geometry.attributes.position,f=h.geometry.index,g=new Float32Array(d.count*3);for(let m=0;m<d.count;m++)c.fromBufferAttribute(d,m).applyMatrix4(u),g[m*3]=c.x,g[m*3+1]=c.y,g[m*3+2]=c.z,l.expandByPoint(c);const x=f?f.count:d.count,p=new Float32Array(x*3);for(let m=0;m<x;m++){const v=f?f.getX(m):m;p[m*3]=g[v*3],p[m*3+1]=g[v*3+1],p[m*3+2]=g[v*3+2]}a.push(p)}),this.cell=e,this.floor=n,this.x0=l.min.x-e,this.z0=l.min.z-e,this.nx=Math.ceil((l.max.x-this.x0)/e)+2,this.nz=Math.ceil((l.max.z-this.z0)/e)+2,this.data=new Float32Array(this.nx*this.nz).fill(n),this.ny=o?new Float32Array(this.nx*this.nz):null;for(const h of a)for(let u=0;u<h.length;u+=9)this.raster(h,u)}raster(t,e){const n=this.cell,i=(t[e]-this.x0)/n,r=(t[e+2]-this.z0)/n,o=(t[e+3]-this.x0)/n,a=(t[e+5]-this.z0)/n,l=(t[e+6]-this.x0)/n,c=(t[e+8]-this.z0)/n,h=(a-c)*(i-l)+(l-o)*(r-c);if(Math.abs(h)<1e-9)return;let u=1;if(this.ny){const p=t[e+3]-t[e],m=t[e+4]-t[e+1],v=t[e+5]-t[e+2],y=t[e+6]-t[e],_=t[e+7]-t[e+1],M=t[e+8]-t[e+2],S=m*M-v*_,w=v*y-p*M,R=p*_-m*y;u=Math.abs(w)/(Math.hypot(S,w,R)||1)}const d=Math.max(0,Math.ceil(Math.min(i,o,l))),f=Math.min(this.nx-1,Math.floor(Math.max(i,o,l))),g=Math.max(0,Math.ceil(Math.min(r,a,c))),x=Math.min(this.nz-1,Math.floor(Math.max(r,a,c)));for(let p=g;p<=x;p++)for(let m=d;m<=f;m++){const v=((a-c)*(m-l)+(l-o)*(p-c))/h,y=((c-r)*(m-l)+(i-l)*(p-c))/h,_=1-v-y;if(v<-1e-4||y<-1e-4||_<-1e-4)continue;const M=v*t[e+1]+y*t[e+4]+_*t[e+7],S=p*this.nx+m;M>this.data[S]&&M<=this.maxY&&(this.data[S]=M,this.ny&&(this.ny[S]=u))}}at(t,e){const n=(t-this.x0)/this.cell,i=(e-this.z0)/this.cell,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.floor;const a=o*this.nx+r,l=this.data,c=n-r,h=i-o,u=l[a],d=l[a+1],f=l[a+this.nx],g=l[a+this.nx+1];return Math.max(u,d,f,g)-Math.min(u,d,f,g)>.25?c<.5?h<.5?u:f:h<.5?d:g:(u*(1-c)+d*c)*(1-h)+(f*(1-c)+g*c)*h}normalY(t,e,n=.12){const i=(this.at(t+n,e)-this.at(t-n,e))/(2*n),r=(this.at(t,e+n)-this.at(t,e-n))/(2*n);return 1/Math.sqrt(1+i*i+r*r)}toTexture(){const t=new js(this.data,this.nx,this.nz,ca,Kn);return t.magFilter=t.minFilter=Sn,t.needsUpdate=!0,t}}class R1{constructor(t){this.ground=t,this.layers=[]}addBox({x:t,z:e,yaw:n=0,x0:i,x1:r,z0:o,z1:a,y:l,walk:c=!1,tag:h="prop"}){const u=Math.cos(n),d=Math.sin(n),f=(i+r)/2,g=(o+a)/2,x={tag:h,walk:c,y:l,cx:t+f*u+g*d,cz:e-f*d+g*u,r:Math.hypot(r-i,a-o)/2,at(p,m){const v=p-t,y=m-e,_=v*u-y*d,M=v*d+y*u;return _>=i&&_<=r&&M>=o&&M<=a?l:-1/0}};return this.layers.push(x),x}addField(t,{tag:e="prop",walk:n=!1,accept:i=()=>!0,cap:r=1/0}={}){const o=t.nx*t.cell,a=t.nz*t.cell,l={tag:e,walk:n,field:t,cx:t.x0+o/2,cz:t.z0+a/2,r:Math.hypot(o,a)/2,at(c,h){const u=t.at(c,h);return u<=t.floor||!i(c,h,u)?-1/0:Math.min(u,r)}};return this.layers.push(l),l}sample(t,e,n=1/0,i={}){let r=this.ground(t,e),o=null;for(const a of this.layers){if(Math.abs(t-a.cx)>a.r||Math.abs(e-a.cz)>a.r)continue;const l=a.at(t,e);l>r&&l<=n&&(r=l,o=a)}return i.y=r,i.layer=o,i}top(t,e){return this.sample(t,e).y}}const ce=Fe.cabin.exteriorScale/1.15,Vt=s=>s*ce,zn={x:Vt(-.04),y:Vt(.66),z:Vt(-.64)},C1=Vt(4.22)-zn.y,Co=.008,P1={front:{wall:"front",a0:.466,a1:.91,y0:1.504,y1:1.984,d:.982},door:{wall:"front",a0:-.68,a1:-.356,y0:1.582,y1:1.924,d:.998},attic:{wall:"front",a0:-.284,a1:.146,y0:3.268,y1:3.638,d:1.043},left:{wall:"left",a0:-.906,a1:-.25,y0:1.472,y1:2.07,d:-1.593},right:{wall:"right",a0:-.902,a1:-.246,y0:1.468,y1:2.058,d:1.515}},ld=Object.fromEntries(Object.entries(P1).map(([s,t])=>{const e=Vt(t.a0-Co),n=Vt(t.a1+Co),i=Vt(t.y0-Co),r=Vt(t.y1+Co),o=Vt(t.d),a=t.wall!=="front",l=a?o:(e+n)/2,c=a?(e+n)/2:o,h=(i+r)/2;return[s,{name:s,wall:t.wall,w:n-e,h:r-i,x:l,y:h,z:c,ix:l-zn.x,iy:h-zn.y,iz:c-zn.z}]})),hd=Vt(-.495),pr={x0:Vt(-.815),x1:Vt(-.175),y0:Vt(.72),y1:Vt(2.17),z:Vt(1.03)},Ps={deck:{x0:Vt(-1.55),x1:Vt(1.22),z0:Vt(1.1),z1:Vt(2.12),y:Vt(.66)},steps:[{x0:Vt(-.26),x1:Vt(.58),z0:Vt(2.08),z1:Vt(2.3),y:Vt(.495)},{x0:Vt(-.26),x1:Vt(.58),z0:Vt(2.3),z1:Vt(2.48),y:Vt(.33)},{x0:Vt(-.26),x1:Vt(.58),z0:Vt(2.48),z1:Vt(2.68),y:Vt(.165)}],walls:[[Vt(-1.86),Vt(1.8),Vt(-2.46),Vt(1.14)],[Vt(-1.42),Vt(-1.26),Vt(1.1),Vt(2.12)],[Vt(.98),Vt(1.16),Vt(1.1),Vt(2.02)],[Vt(-1.56),Vt(-.38),Vt(2),Vt(2.16)],[Vt(.74),Vt(1.22),Vt(1.86),Vt(2.04)],[Vt(-1.38),Vt(-1.23),Vt(1.9),Vt(2.04)],[Vt(.97),Vt(1.2),Vt(1.87),Vt(2.03)],[Vt(-.4),Vt(-.27),Vt(2.14),Vt(2.7)],[Vt(.59),Vt(.73),Vt(2.1),Vt(2.7)]]};function I1(s,t,e,n){const i=s.holder.position,r=5.8,o=.74,a=1.62;s.inner.traverse(k=>{if(!k.isMesh||!k.geometry.index)return;const F=k.geometry.attributes.position,X=k.geometry.index.array,$=[];for(let J=0;J<X.length;J+=3){let Mt=0,vt=0,bt=0;for(let Dt=0;Dt<3;Dt++)Mt+=F.getX(X[J+Dt]),vt+=F.getY(X[J+Dt]),bt+=F.getZ(X[J+Dt]);Mt/=3,vt/=3,bt/=3,!(vt>5.8&&vt<6.36&&Math.hypot(Mt,bt)>.78)&&$.push(X[J],X[J+1],X[J+2])}k.geometry.setIndex($)});const l=new fe;l.name="lighthouseGallery",l.position.set(i.x,i.y+r,i.z);const c=s.yaw+Math.atan2(.7,.72);l.rotation.y=c,t.add(l);const h=document.createElement("canvas");h.width=h.height=256;const u=h.getContext("2d");for(let k=0;k<8;k++){const F=.85+k*37%10/40;u.fillStyle=`rgb(${150*F},${104*F},${66*F})`,u.fillRect(0,k*32,256,32),u.fillStyle="rgba(50,28,12,.6)",u.fillRect(0,k*32,256,2);for(let X=0;X<12;X++)u.fillStyle="rgba(60,30,10,.12)",u.fillRect(Math.random()*256,k*32+Math.random()*30,60,1.5)}const d=new Hi(h);d.colorSpace=ze,d.wrapS=d.wrapT=Ci,d.repeat.set(3,3);const f=new Be({map:d,roughness:.9}),g=new Be({color:5914154,roughness:.85}),x=new Be({color:12168858,roughness:1}),p=new Be({color:11028538,roughness:.8}),m=(k,F,X=0,$=0,J=0,Mt=l)=>{const vt=new Yt(k,F);return vt.position.set(X,$,J),vt.castShadow=vt.receiveShadow=!0,Mt.add(vt),vt},v=new Ks;v.absarc(0,0,a+.06,0,Math.PI*2);const y=new na;y.absarc(0,0,.6,0,Math.PI*2,!0),v.holes.push(y);const _=new ha(v,{depth:.1,bevelEnabled:!1,curveSegments:48});_.rotateX(Math.PI/2),m(_,f);const M=new Oe(a+.02,1.05,.32,48,1,!0);m(M,x,0,-.26,0).material.side=Te,m(new ki(a+.06,.05,8,64).rotateX(Math.PI/2),x,0,-.05,0);for(let k=0;k<12;k++){const F=k/12*Math.PI*2,X=m(new Dn(.1,.1,.85),g,Math.sin(F)*1.3,-.32,Math.cos(F)*1.3);X.rotation.order="YXZ",X.rotation.y=F,X.rotation.x=-.55}const S=.55;m(new ki(a,.04,8,72).rotateX(Math.PI/2),g,0,S,0),m(new ki(a,.022,6,72).rotateX(Math.PI/2),g,0,.16,0);const w=36,R=new Ln(new Oe(.018,.018,S,6),g,w),T=new oe;for(let k=0;k<w;k++){const F=k/w*Math.PI*2;T.makeTranslation(Math.sin(F)*a,S/2,Math.cos(F)*a),R.setMatrixAt(k,T)}R.castShadow=!0,l.add(R);for(let k=0;k<12;k++){const F=k/12*Math.PI*2;m(new Oe(.04,.045,S+.06,8),g,Math.sin(F)*a,(S+.06)/2,Math.cos(F)*a),m(new nn(.055,10,8),p,Math.sin(F)*a,S+.08,Math.cos(F)*a)}const b=new fe;b.position.set(0,0,.7),l.add(b),m(new Dn(.5,.95,.06),g,0,.475,0,b),m(new Dn(.4,.86,.04),p,0,.45,.03,b),m(new nn(.03,8,6),new Be({color:14200928,roughness:.4}),.13,.45,.07,b),l.updateMatrixWorld(!0);const C=i.y+r,D=new P(Math.sin(c),0,Math.cos(c)),z=(k,F=0)=>new P(i.x+Math.sin(c+F)*k,C,i.z+Math.cos(c+F)*k),U=o+Fe.child.radius+.04,H=a-Fe.child.radius-.06;let O=null;for(let k=1.9;k<4.2&&!O;k+=.1)for(const F of[0,.15,-.15,.3,-.3,.45,-.45,.6,-.6]){const X=i.x+Math.sin(c+F)*k,$=i.z+Math.cos(c+F)*k;if(n(X,$)){O=new P(X,e(X,$),$);break}}return O||(O=new P(.2,e(.2,-6.6),-6.6)),{group:l,y:C,doorYaw:c,dir:D,entry:O,at:z,top:z(1.3,.35),exit:z(1.05,0),getTerrainHeight:()=>C,canWalk(k,F,X,$){const J=Math.hypot(X-i.x,$-i.z);return J>=U&&J<=H},occludes(k){const F=Math.hypot(k.x-i.x,k.z-i.z),X=k.y-C;return X>-.4&&X<2.5&&F<.95||X<.15&&F<a+.2}}}function qn(s,t){if(t>5.4||t<-7.2)return!1;if(t<-6)return s>-.8&&s<1.2;const e=t>3.6?-.45:-.4,n=t>3.8?.5:t>-.8?.7:.48;return Math.abs(s-e)<n}function L1(s,t,e,{cell:n=.1,R:i=13,zMax:r=17,free:o=()=>!1,stairs:a=()=>!1,surface:l=null,solid:c=t,reach:h=.85,dry:u=(d,f,g)=>g>=.03}={}){const d=-i,f=-i,g=Math.round(2*i/n),x=Math.round((r-f)/n),p=new Float32Array(g*x);for(let D=0;D<x;D++)for(let z=0;z<g;z++)p[D*g+z]=s(d+z*n,f+D*n);const m=new Uint8Array(g*x),v=3;for(let D=v;D<x-v;D++)for(let z=v;z<g-v;z++){const U=D*g+z,H=p[U],O=d+z*n,k=f+D*n;if(!u(O,k,H)||t(O,k))continue;if(qn(O,k)||a(O,k)){m[U]=2;continue}if(o(O,k)){m[U]=1;continue}const F=(p[U+v]-p[U-v])/(2*v*n),X=(p[U+v*g]-p[U-v*g])/(2*v*n),$=Math.hypot(F,X);let J=0;for(const Mt of[1,-1,g,-g,2,-2,2*g,-2*g])J=Math.max(J,Math.abs(p[U+Mt]-H));$<.62&&J<.2&&(m[U]=1)}const y=new Uint8Array(g*x),M=((D,z)=>Math.round((z-f)/n)*g+Math.round((D-d)/n))(e[0],e[1]),S=[M];for(y[M]=1;S.length;){const D=S.pop();for(const z of[1,-1,g,-g]){const U=D+z;if(y[U]||!m[U])continue;const H=m[U]===2||m[D]===2?.55:.2;Math.abs(p[U]-p[D])>H||(y[U]=1,S.push(U))}}const w=new Uint8Array(g*x),R=new Float32Array(g*x),T=new Uint8Array(g*x);for(let D=2;D<x-2;D++)for(let z=2;z<g-2;z++){const U=D*g+z,H=d+z*n,O=f+D*n;R[U]=l?l(H,O):p[U]}for(let D=3;D<x-3;D++)for(let z=3;z<g-3;z++){const U=D*g+z,H=R[U],O=d+z*n,k=f+D*n;if(!u(O,k,H)||c(O,k))continue;const F=Math.min(Math.abs(R[U+1]-H),Math.abs(R[U-1]-H))/n,X=Math.min(Math.abs(R[U+g]-H),Math.abs(R[U-g]-H))/n;1/Math.sqrt(1+F*F+X*X)>.6&&(T[U]=1)}const b=[];for(let D=0;D<g*x;D++)y[D]&&(w[D]=1,b.push(D));const C=[];for(let D=-5;D<=5;D++)for(let z=-5;z<=5;z++){const U=Math.hypot(z,D);U>0&&U<=5.01&&(U<=1.5||z%2===0&&D%2===0||z===0||D===0)&&C.push([z,D,U])}for(;b.length;){const D=b.pop(),z=D%g,U=(D-z)/g;for(const[H,O,k]of C){const F=z+H,X=U+O;if(F<3||X<3||F>=g-3||X>=x-3)continue;const $=X*g+F;if(w[$]||!T[$])continue;const J=R[$]-R[D];if(!(J>h||J<-1.2)){if(k>1.5){let Mt=!1;for(let vt=1;vt<k;vt++){const bt=Math.round(U+O*vt/k)*g+Math.round(z+H*vt/k);if(R[bt]>Math.max(R[D],R[$])+.1||c(d+bt%g*n,f+Math.floor(bt/g)*n)){Mt=!0;break}}if(Mt)continue}w[$]=1,b.push($)}}}return{H:p,S:R,seen:y,ok:m,climb:w,nx:g,nz:x,x0:d,z0:f,cell:n,canStand(D,z){const U=Math.round((D-d)/n),H=Math.round((z-f)/n);return U<0||H<0||U>=g||H>=x?!1:w[H*g+U]===1},nearStand(D,z){const U=Math.round((D-d)/n),H=Math.round((z-f)/n);for(let O=-2;O<=2;O++)for(let k=-2;k<=2;k++){const F=U+k,X=H+O;if(F>=0&&X>=0&&F<g&&X<x&&w[X*g+F])return!0}return!1},at(D,z){const U=Math.round((D-d)/n),H=Math.round((z-f)/n);if(U<0||H<0||U>=g||H>=x)return 0;const O=H*g+U;return y[O]?m[O]:0}}}const Yn={uShoreT:{value:0},uShoreSun:{value:new P(-.6,.3,.7).normalize()},uShoreSunC:{value:new It(16767150)},uShoreSky:{value:new It(15260882)},uShoreDusk:{value:0},uShoreMap:{value:null},uShoreR:{value:28},uGroundAO:{value:null},uGroundR:{value:16}},gl=`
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
`;function Ru(s,t,e,n){const i=new Float32Array(t*t).fill(1e6);for(let r=0;r<t*t;r++)s[r]===n&&(i[r]=0);for(let r=0;r<2;r++){const o=r?-1:1;for(let a=0;a<t;a++)for(let l=0;l<t;l++){const c=r?t-1-l:l,h=r?t-1-a:a,u=h*t+c,d=(f,g,x)=>{f>=0&&g>=0&&f<t&&g<t&&(i[u]=Math.min(i[u],i[g*t+f]+x))};d(c-o,h,e),d(c,h-o,e),d(c-o,h-o,e*1.414),d(c+o,h-o,e*1.414)}}return i}function D1(s,t,e,n){let i=s;for(let r=0;r<n;r++){const o=new Float32Array(t*t),a=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=i[l*t+Math.min(t-1,Math.max(0,c+u))];o[l*t+c]=h/(2*e+1)}for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=o[Math.min(t-1,Math.max(0,l+u))*t+c];a[l*t+c]=h/(2*e+1)}i=a}return i}function ud(s){const e=Yn.uGroundR.value,n=2*e/512,i=new Float32Array(512*512),r=new Float32Array(512*512);for(const l of s){const c=Math.cos(l.yaw||0),h=Math.sin(l.yaw||0),u=l.hx,d=l.hz??l.hx,f=l.soft??.5,g=Math.hypot(u,d)+f*2.2,x=Math.max(0,Math.floor((l.x-g+e)/n)),p=Math.min(511,Math.ceil((l.x+g+e)/n)),m=Math.max(0,Math.floor((l.z-g+e)/n)),v=Math.min(511,Math.ceil((l.z+g+e)/n));for(let y=m;y<=v;y++)for(let _=x;_<=p;_++){const M=-e+(_+.5)*n-l.x,S=-e+(y+.5)*n-l.z,w=Math.abs(M*c-S*h),R=Math.abs(M*h+S*c),T=l.round?(Math.hypot(w/u,R/d)-1)*Math.min(u,d):Math.hypot(Math.max(w-u,0),Math.max(R-d,0)),b=y*512+_,C=(1-qt.smoothstep(T,-.05,f))*(l.k??1);i[b]=Math.max(i[b],C),l.soil&&(r[b]=Math.max(r[b],(1-qt.smoothstep(T,0,f*2))*l.soil))}}const o=new Uint8Array(512*512*4);for(let l=0;l<512*512;l++)o[l*4]=i[l]*255,o[l*4+1]=r[l]*255,o[l*4+3]=255;const a=new js(o,512,512,An);a.magFilter=a.minFilter=Mn,a.needsUpdate=!0,Yn.uGroundAO.value=a}function N1(s){Yn.uGroundAO.value||ud([]);const t=512,e=Yn.uShoreR.value,n=2*e/t,i=new Uint8Array(t*t);for(let f=0;f<t;f++)for(let g=0;g<t;g++){const x=-e+(g+.5)*n,p=-e+(f+.5)*n;i[f*t+g]=s.at(x,p)>0?1:0}const r=Ru(i,t,n,1),o=Ru(i,t,n,0),a=new Float32Array(t*t);for(let f=0;f<t*t;f++)a[f]=i[f]?-o[f]:r[f];const l=D1(a,t,3,3),c=f=>f<=0?0:.02+3.9*(1-Math.exp(-f*.075)),h=new Uint8Array(t*t*4);for(let f=0;f<t*t;f++){const g=l[f];h[f*4]=qt.clamp(Math.round((g+6)/20*255),0,255),h[f*4+1]=Math.round(c(g)/4*255),h[f*4+3]=255}const u=new js(h,t,t,An);return u.magFilter=u.minFilter=Mn,u.wrapS=u.wrapT=wi,u.needsUpdate=!0,Yn.uShoreMap.value=u,{at:(f,g)=>{const x=qt.clamp(Math.floor((f+e)/n),0,t-1),p=qt.clamp(Math.floor((g+e)/n),0,t-1);return l[p*t+x]},depthOf:c}}const qr={uPaintFill:{value:new It(.05,.07,.09)},uPaintWarm:{value:new It(1,.95,.86)}},fd=`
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
`,ga=`
{
  float pl = dot(outgoingLight, vec3(.299, .587, .114));
  float al = max(dot(diffuseColor.rgb, vec3(.299, .587, .114)), .02);
  float shade = 1. - smoothstep(.15, .9, pl / al);
  outgoingLight += diffuseColor.rgb * uPaintFill * (.35 + shade);
}
`,Cu={wood:{tint:12094050,tintK:.22,lift:.045,sat:1,blur:.7},drift:{tint:11832422,tintK:.25,lift:.04,sat:1,blur:.6},stone:{tint:13351066,tintK:.22,lift:.045,sat:1,blur:.6},palm:{tint:11901546,tintK:.1,lift:.035,sat:.95,blur:.5},chair:{tint:14731432,tintK:.14,lift:.04,sat:.9,blur:.5},soft:{tint:14205088,tintK:.15,lift:.05,sat:.95,blur:.8}};function xa(s,t){const e=Cu[t]||Cu.soft;Object.assign(s.uniforms,qr,{uTint:{value:new It(e.tint)},uGrade:{value:new Ce(e.tintK,e.lift,e.sat,e.blur)}}),s.vertexShader=`varying vec3 vPaintW;
`+s.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vPaintW = (modelMatrix * vec4(transformed, 1.)).xyz;`),s.fragmentShader=`varying vec3 vPaintW; uniform vec3 uTint; uniform vec4 uGrade;
`+fd+s.fragmentShader.replace("#include <map_fragment>",`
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
    `).replace("#include <opaque_fragment>",ga+`
#include <opaque_fragment>`)}function va(s,t){return!s.isMeshStandardMaterial||s.userData.painted||(s.userData.painted=t,s.roughnessMap=null,s.roughness=.95,s.metalness=0,s.normalScale&&s.normalScale.set(.3,.3),s.aoMap&&(s.aoMapIntensity=.5),s.onBeforeCompile=e=>xa(e,t),s.customProgramCacheKey=()=>"paint-v8-"+t,s.needsUpdate=!0),s}function dd(s,t){return s.traverse(e=>{if(e.isMesh)for(const n of Array.isArray(e.material)?e.material:[e.material])va(n,t)}),s}function Pu(s,t=!1){s.roughnessMap=null,s.roughness=.95,s.normalScale&&s.normalScale.set(.2,.2),s.onBeforeCompile=e=>{Object.assign(e.uniforms,Yn,qr),e.vertexShader=`varying vec3 vSandW; varying vec3 vSandN;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`varying vec3 vSandW; varying vec3 vSandN;
`+gl+fd+e.fragmentShader.replace("#include <map_fragment>",`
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
        ${ga}
        outgoingLight *= mix(vec3(1.), vec3(.55, .5, .5), contact * .75);
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>"sand-v9"+t,s.needsUpdate=!0}function U1(s,t,e){const n=N1(e),i=(u,d)=>-n.depthOf(Math.max(0,n.at(u,d)))-.02;t.updateMatrixWorld(!0),t.traverse(u=>{if(!u.isMesh)return;for(const b of Array.isArray(u.material)?u.material:[u.material])Pu(b);const d=u.geometry.attributes.position,f=new P,g=u.matrixWorld.clone().invert();for(let b=0;b<d.count;b++){if(f.fromBufferAttribute(d,b).applyMatrix4(u.matrixWorld),f.y>=.12)continue;const C=n.at(f.x,f.z),D=i(f.x,f.z)-.06*qt.smoothstep(C,0,.6);if(f.y<0)f.y=Math.min(f.y,D);else if(C>-.8){const z=.004-C*.14,U=qt.smoothstep(C,-.8,-.1)*(1-qt.smoothstep(f.y,.06,.12));f.y=qt.lerp(f.y,Math.min(f.y,Math.max(D,z)),U)}f.applyMatrix4(g),d.setXYZ(b,f.x,f.y,f.z)}d.needsUpdate=!0;const x=u.geometry,p=x.attributes.normal,m=x.index,v=b=>Math.round(d.getX(b)*2e3)+","+Math.round(d.getY(b)*2e3)+","+Math.round(d.getZ(b)*2e3),y=new Array(d.count),_=new Map,M=new Uint8Array(d.count);for(let b=0;b<d.count;b++)y[b]=v(b),f.fromBufferAttribute(d,b).applyMatrix4(u.matrixWorld),M[b]=f.y<.5&&p.getY(b)>.3?1:0;const S=new P,w=new P,R=new P,T=m?m.count:d.count;for(let b=0;b<T;b+=3){const C=m?m.getX(b):b,D=m?m.getX(b+1):b+1,z=m?m.getX(b+2):b+2;if(!(!M[C]&&!M[D]&&!M[z])&&(S.fromBufferAttribute(d,C),w.fromBufferAttribute(d,D),R.fromBufferAttribute(d,z),R.sub(w),S.sub(w),R.cross(S),!(R.y<=0)))for(const U of[C,D,z]){let H=_.get(y[U]);H||_.set(y[U],H=new P),H.add(R)}}for(let b=0;b<d.count;b++){if(!M[b])continue;const C=_.get(y[b]);if(!C||C.lengthSq()===0||(S.copy(C).normalize(),S.y<.6))continue;f.fromBufferAttribute(d,b).applyMatrix4(u.matrixWorld);const D=1-qt.smoothstep(f.y,.3,.5);w.fromBufferAttribute(p,b).lerp(S,D).normalize(),p.setXYZ(b,w.x,w.y,w.z)}p.needsUpdate=!0,u.geometry.computeBoundingSphere()});const r=56,o=220,a=new fn(r,r,o,o).rotateX(-Math.PI/2),l=a.attributes.position;for(let u=0;u<l.count;u++){const d=l.getX(u),f=l.getZ(u),g=n.at(d,f);let x=i(d,f);const p=e.at(d,f);g<=0&&(x=Math.min(-.04,p-.12)),x+=Math.sin(d*1.3+f*.7)*.015*Math.min(1,Math.max(0,g)),l.setY(u,x)}a.computeVertexNormals();const c=new Be({color:14729360,roughness:1});Pu(c,!0);const h=new Yt(a,c);return h.name="seabed",h.receiveShadow=!0,s.add(h),{shore:n,bed:h}}function F1(s){return dd(s,"drift")}function z1(s,t){s.updateMatrixWorld(!0);const e=[],n=new P;s.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let l=0;l<a.count;l++)n.fromBufferAttribute(a,l).applyMatrix4(o.matrixWorld),n.y>t+.1&&e.push(n.x,n.y,n.z)});const i=[];for(let o=0;o<e.length;o+=3){const a=e[o],l=e[o+1],c=e[o+2];if(l<t+.2)continue;let h=i.find(u=>Math.hypot(u.sx/u.n-a,u.sz/u.n-c)<.45);h||i.push(h={sx:0,sz:0,n:0}),h.sx+=a,h.sz+=c,h.n++}const r=[];for(const o of i){if(o.n<20)continue;let a=o.sx/o.n,l=o.sz/o.n;const c=[];for(let v=0;v<e.length;v+=3)Math.hypot(e[v]-a,e[v+2]-l)<.5&&c.push([e[v],e[v+1],e[v+2]]);const h=c.filter(v=>v[1]>t+.2);let u=1/0,d=-1/0,f=1/0,g=-1/0,x=-1/0;for(const[v,y,_]of h)u=Math.min(u,v),d=Math.max(d,v),f=Math.min(f,_),g=Math.max(g,_),x=Math.max(x,y);a=(u+d)/2,l=(f+g)/2;const p=c.filter(v=>v[1]>t+.12).map(v=>Math.hypot(v[0]-a,v[2]-l)).sort((v,y)=>v-y),m=p[Math.floor(p.length*.98)];r.push({x:a,z:l,radius:m,topY:x})}return r.sort((o,a)=>o.z-a.z||o.x-a.x)}function O1(s,t){const{nx:e,nz:n,data:i}=s,r=new Float32Array(i.length);for(let o=0;o<n;o++)for(let a=0;a<e;a++){const l=[];for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){const u=a+h,d=o+c;if(u<0||d<0||u>=e||d>=n)continue;const f=i[d*e+u];f>t-.12&&f<t+.08&&l.push(f)}if(!l.length){r[o*e+a]=t;continue}l.sort((c,h)=>c-h),r[o*e+a]=l[Math.floor(l.length*.7)]}return(o,a)=>{const l=qt.clamp((o-s.x0)/s.cell,0,e-1.001),c=qt.clamp((a-s.z0)/s.cell,0,n-1.001),h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,g=u*e+h;return(r[g]*(1-d)+r[g+1]*d)*(1-f)+(r[g+e]*(1-d)+r[g+e+1]*d)*f}}function B1(s,t,e,n){s.updateMatrixWorld(!0);const i=new P,r=new Map,o=.25;s.traverse(l=>{if(!l.isMesh)return;const c=l.geometry.attributes.position;for(let h=0;h<c.count;h++){if(i.fromBufferAttribute(c,h).applyMatrix4(l.matrixWorld),i.y>e+.1||i.y<-.1)continue;const u=Math.floor(i.z/o),d=r.get(u)||{x0:1/0,x1:-1/0};d.x0=Math.min(d.x0,i.x),d.x1=Math.max(d.x1,i.x),r.set(u,d)}});const a=[];for(const[l,c]of r){const h=(l+.5)*o;if(!(h<t.z0-.2||h>t.z1))for(const u of[-1,1]){const d=u<0?c.x0:c.x1,f=u<0?t.x0:t.x1;if((d-f)*u<.02||n(d+u*.2,h)<.05)continue;const g=f+u*.16;if((d-g)*u<.01)continue;const x=Math.min(d,g),p=Math.max(d,g);a.push({type:"box",x:(x+p)/2,z:h,yaw:0,hx:(p-x)/2,hz:o/2,ox:0,oz:0,tag:"pierSide",standable:!0,pad:.04})}}return a}class Ar{constructor(){this.parts=[]}add(t,e,n=0,i=0,r=0,o=0,a=0,l=0,c=1,h=c,u=c){let d=t.index?t.toNonIndexed():t.clone();for(const m of Object.keys(d.attributes))m!=="position"&&m!=="normal"&&d.deleteAttribute(m);d.attributes.normal||d.computeVertexNormals();const f=new oe().compose(new P(n,i,r),new Pe().setFromEuler(new dn(o,a,l,"YXZ")),new P(c,h,u));d.applyMatrix4(f);const g=new It(e),x=d.attributes.position.count,p=new Float32Array(x*3);for(let m=0;m<x;m++)p[m*3]=g.r,p[m*3+1]=g.g,p[m*3+2]=g.b;return d.setAttribute("color",new He(p,3)),this.parts.push(d),this}box(t,e,n,i,r,o,a,l=0,c=0,h=0){return this.add(new Dn(t,e,n),i,r,o,a,c,l,h)}cyl(t,e,n,i,r,o,a,l=12,c=0,h=0,u=0){return this.add(new Oe(t,e,n,l),i,r,o,a,c,h,u)}ball(t,e,n,i,r,o=1,a=1,l=1,c=10){return this.add(new nn(t,c,Math.max(4,c>>1)),e,n,i,r,0,0,0,o,a,l)}tube(t,e,n,i=16,r=5){const o=new kf(t.map(a=>new P(...a)));return this.add(new Hl(o,i,e,r,!1),n)}coil(t,e,n,i,r,o,a,l,c=0){const h=[],u=Math.ceil(r*14);for(let d=0;d<=u;d++){const f=d/u,g=f*r*Math.PI*2,x=i+Math.sin(g*3)*c;h.push([t+Math.cos(g)*x,e+f*r*o+Math.sin(g*2)*c,n+Math.sin(g)*x])}return this.tube(h,a,l,u*2,5)}build(t="soft",{cast:e=!0,side:n=si}={}){const i=dl(this.parts),r=new Be({vertexColors:!0,roughness:.95,side:n});va(r,t);const o=new Yt(i,r);return o.castShadow=e,o.receiveShadow=!0,o}}function k1(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.15,"rgba(255,255,255,.55)"),e.addColorStop(.4,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Hi(s);return n.colorSpace=ze,n}let fc=null;function xl(s,t,e=.4){fc||(fc=k1());const n=new fi(new Pi({map:fc,color:s,transparent:!0,opacity:e,blending:en,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n.renderOrder=7,n}function H1(s,t,e,n,i=1){s.cyl(.07*i,.08*i,.025*i,4864560,t,e,n,8),s.cyl(.012*i,.09*i,.07*i,4864560,t,e+.21*i,n,8),s.cyl(.085*i,.085*i,.018*i,10122308,t,e+.17*i,n,8);for(let l=0;l<4;l++){const c=l*Math.PI/2+Math.PI/4;s.box(.012*i,.16*i,.012*i,4864560,t+Math.cos(c)*.065*i,e+.09*i,n+Math.sin(c)*.065*i)}s.add(new ki(.025*i,.006*i,5,12),4864560,t,e+.265*i,n);const a=new Yt(new Oe(.055*i,.055*i,.15*i,8),new $e({color:16760944,toneMapped:!1}));return a.position.set(t,e+.09*i,n),a}const Iu=`
float fh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(fh(i), fh(i+vec2(1,0)), f.x), mix(fh(i+vec2(0,1)), fh(i+vec2(1,1)), f.x), f.y); }
float ff(vec2 p){ return fn(p)*.55 + fn(p*2.1+3.)*.3 + fn(p*4.3+7.)*.15; }
`;function Lu(s,t){const e=new $0,n=new fn(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position),e.setAttribute("uv",n.attributes.uv);const i=new Float32Array(s*4);for(let r=0;r<s;r++)i.set(t(r),r*4);return e.setAttribute("aI",new Or(i,4)),e.instanceCount=s,e}function V1(){const s=new fe;s.name="campfireFx";let t=31;const e=()=>(t=t*16807%2147483647)/2147483647,n={uT:{value:0},uDusk:{value:0}},i=new Ie({uniforms:n,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uT, uDusk; varying vec3 vP; varying vec3 vN; ${Iu}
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
      }`}),r=new Ar;for(let _=0;_<46;_++){const M=e()*6.28,S=Math.sqrt(e())*.3;r.add(new ua(.03+e()*.025,0),16777215,Math.cos(M)*S,.15+(.3-S)*.2+e()*.02,Math.sin(M)*S,e()*3,e()*3,0,1.2,.7,1)}const o=r.build();o.material=i,o.castShadow=!1,s.add(o);const a=new Ar;for(let _=0;_<5;_++){const M=_/5*Math.PI*2+.3,S=new Oe(.03,.038,.32,8);S.translate(0,.16,0),a.add(S,_%2?4863530:5914672,Math.cos(M)*.26,.17,Math.sin(M)*.26,0,-M+Math.PI,-1.15)}const l=a.build("drift");s.add(l);const c=new Ie({uniforms:n,transparent:!0,depthWrite:!1,side:Te,vertexShader:`attribute vec4 aI; uniform float uT; varying vec2 vUv; varying vec4 vI;
      void main(){
        vUv = uv; vI = aI;
        vec3 c = vec3(cos(aI.x) * aI.y, .15, sin(aI.x) * aI.y);
        vec4 mv = modelViewMatrix * vec4(c, 1.);
        float h = aI.z * (.88 + .12 * sin(uT * 7. + aI.x * 3.) + .06 * sin(uT * 13. + aI.w));
        float w = aI.z * .42;
        vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
        mv.xyz += vec3(position.x * w, 0., 0.) + up * (position.y + .5) * h;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform float uT, uDusk; varying vec2 vUv; varying vec4 vI; ${Iu}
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
      }`}),h=new Yt(Lu(11,_=>[_*2.4,_===0?0:.05+e()*.14,_===0?.8:.38+e()*.32,e()*20]),c);h.frustumCulled=!1,h.renderOrder=4,s.add(h);const u=new Ie({uniforms:n,transparent:!0,depthWrite:!1,blending:en,vertexShader:`attribute vec4 aI; uniform float uT, uDusk; varying vec2 vUv; varying float vA;
      void main(){
        vUv = uv;
        float k = fract(uT * (.28 + aI.y * .25) + aI.x);
        vec3 p = vec3(cos(aI.z) * .15, .3, sin(aI.z) * .15);
        p.y += k * (1.0 + aI.w * 1.1);
        p.x += k * k * .7 + sin(k * 9. + aI.x * 30.) * .08 * k;
        p.z += k * k * .45 + cos(k * 7. + aI.z) * .07 * k;
        vA = smoothstep(0., .08, k) * (1. - k) * (.6 + .4 * sin(uT * 17. + aI.x * 50.)) * mix(.75, 1.3, uDusk);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        mv.xy += position.xy * (.05 + aI.y * .03) * (1. - k * .5);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec2 vUv; varying float vA;
      void main(){ float r = length(vUv - .5) * 2.; float a = pow(max(0., 1. - r), 1.5) * vA; gl_FragColor = vec4(vec3(3., 1.3, .4) * a, a);
        #include <colorspace_fragment>
      }`}),d=new Yt(Lu(40,()=>[e(),e(),e()*6.28,e()]),u);d.frustumCulled=!1,d.renderOrder=6,s.add(d);const f=document.createElement("canvas");f.width=f.height=64;const g=f.getContext("2d");for(let _=0;_<7;_++){const M=_*2.4,S=_?9:0,w=32+Math.cos(M)*S,R=32+Math.sin(M)*S,T=_?16:22,b=g.createRadialGradient(w,R,0,w,R,T);b.addColorStop(0,"rgba(255,255,255,.55)"),b.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=b,g.fillRect(0,0,64,64)}const x=new Hi(f);x.colorSpace=ze;const p=[];for(let _=0;_<12;_++){const M=new fi(new Pi({map:x,color:14210256,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));M.renderOrder=5,s.add(M),p.push({m:M,o:_/12,a:e()*6.28,b:e()})}const m=xl(16747066,1.6,.3);m.position.y=.4,s.add(m);const v=new Yt(new fn(3.2,3.2).rotateX(-Math.PI/2),new $e({map:m.material.map,color:16747066,transparent:!0,opacity:.2,blending:en,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));v.position.y=.06,v.renderOrder=3,s.add(v);const y=new ns(16747066,3,7,1.5);return y.position.y=.75,s.add(y),{group:s,light:y,dusk:0,update(_){n.uT.value=_,n.uDusk.value=this.dusk;const M=1+Math.sin(_*11)*.08+Math.sin(_*7.3)*.07+Math.sin(_*17.1)*.04;y.intensity=(1.4+this.dusk*7)*M,m.material.opacity=(.16+this.dusk*.4)*M,m.scale.setScalar(1.3+this.dusk*1.4),v.material.opacity=(.08+this.dusk*.3)*M;for(const S of p){const w=(_*.12+S.o)%1;S.m.position.set(w*w*1.2+Math.sin(w*7+_*.6)*.12*w,.85+w*1.8,w*w*.8+Math.cos(w*6+_*.5)*.1*w),S.m.scale.setScalar(.22+w*.6),S.m.material.rotation=S.a+_*.2,S.m.material.opacity=qt.smoothstep(w,0,.12)*(1-qt.smoothstep(w,.4,1))*(this.dusk?.22:.26),S.m.material.color.setHex(this.dusk?14725288:14473428)}}}}const G1=["island_base","coconut_palm","wooden_cabin_open","wooden_pier","lighthouse","bench","campfire","campfire_log","lounge_chair"];function pd(s="rgba(255,255,255,1)"){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,s),n.addColorStop(.4,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new Hi(t);return i.colorSpace=ze,i}const Yr=pd,Du=`
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.16;
        float gust = sin(uWind*1.1 + ph) * .7 + sin(uWind*2.3 + ph*1.7) * .3;
        transformed.x += gust * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(3.8, 6.2, position.y) * smoothstep(.3, 1.8, length(position.xz - vec2(.45, .39)));
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7 + ph) * .07 * leaf;
        transformed.x += sin(uWind*2.1 + position.z*2.4 + ph) * .05 * leaf;
`;function W1(s,t){s.traverse(e=>{if(!e.isMesh)return;e.material=e.material.clone(),e.material.userData={},va(e.material,"palm"),e.material.customProgramCacheKey=()=>"palm-v8",e.material.onBeforeCompile=i=>{xa(i,"palm"),i.uniforms.uWind=t,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Du)};const n=new $f({depthPacking:Sf,map:e.material.alphaTest>0?e.material.map:null,alphaTest:e.material.alphaTest,side:e.material.side});n.onBeforeCompile=i=>{i.uniforms.uWind=t,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Du)},n.customProgramCacheKey=()=>"palm-depth-v9",e.customDepthMaterial=n})}async function X1(s){const t=Object.fromEntries(await Promise.all(G1.map(async G=>[G,await Wo(G)]))),e=new fe;e.name="island",s.add(e);const n=Ro(t.island_base.scene);e.add(n);const i=new Xo(n,{cell:.08}),r=U1(e,n,i),o=[],a={};function l(G,{x:Y,z:nt,yaw:pt=0,scale:ft=1,sink:Ht=.01,foot:Jt=.8}){const ae=Ro(t[G].scene);dd(ae,{wooden_cabin_open:"wood",lighthouse:"stone",bench:"wood",campfire:"stone",campfire_log:"drift",lounge_chair:"chair"}[G]||"soft");const $t=new fe;$t.name=G,typeof ft=="number"?ae.scale.setScalar(ft):ae.scale.set(...ft),$t.add(ae),$t.updateMatrixWorld(!0);const Ge=new Jn().setFromObject(ae);ae.position.y-=Ge.min.y;const Ee=Ge.getSize(new P);$t.rotation.y=pt;const Re=Math.cos(pt),We=Math.sin(pt);let Ze=1/0;for(let pn=-2;pn<=2;pn++)for(let cn=-2;cn<=2;cn++){const Je=pn/2*Ee.x/2*Jt,Pn=cn/2*Ee.z/2*Jt,L=i.at(Y+Je*Re+Pn*We,nt-Je*We+Pn*Re);L>-1&&(Ze=Math.min(Ze,L))}$t.position.set(Y,Ze-Ht,nt),e.add($t),$t.updateMatrixWorld(!0);const sn={holder:$t,inner:ae,size:Ee,x:Y,z:nt,yaw:pt};return a[G]=sn,sn}const c=(G,Y,nt,pt=0,ft=0,Ht={})=>o.push({type:"box",x:G.x,z:G.z,yaw:G.yaw,hx:Y,hz:nt,ox:pt,oz:ft,...Ht}),h=F1(Ro(t.wooden_pier.scene)),u=new fe;u.add(h);const d=1.35,f=12.4,g=i.at(0,f-3.8)+.1;u.position.set(0,g-d,f),e.add(u),u.updateMatrixWorld(!0);const x=new Xo(u,{cell:.05}),p={x0:-.95,x1:.95,z0:f-3.75,z1:f+3.45},m=z1(u,g),v=.24;for(const G of m)o.push({type:"circle",x:G.x,z:G.z,r:G.radius+v,topY:G.topY,tag:"pierPost"});const y=O1(x,g);o.push(...B1(u,p,g,(G,Y)=>i.at(G,Y)));const _=l("lighthouse",{x:-2,z:-8,yaw:.25,sink:.25,foot:.6});o.push({type:"circle",x:-2,z:-8,r:1.12});const M=l("wooden_cabin_open",{x:6,z:.9,yaw:-.5,scale:Fe.cabin.exteriorScale,sink:.08,foot:.75});a.wooden_cabin=M,M.holder.name="wooden_cabin";const S=(G,Y,nt)=>new P(G,Y,nt).applyMatrix4(M.holder.matrixWorld);M.holder.updateMatrixWorld(!0);const w=S(.16*ce,0,2.8*ce);M.holder.position.y=i.at(w.x,w.z)-.1,M.holder.updateMatrixWorld(!0);const R=document.createElement("canvas");R.width=512,R.height=256;const T=R.getContext("2d");T.fillStyle="#9c8a72",T.fillRect(0,0,512,256);for(let G=0;G<4;G++)for(let Y=-(G%2)*40;Y<512;Y+=80){const nt=190+(Y*7+G*31)%24;T.fillStyle=`rgb(${nt},${nt-22},${nt-50})`,T.beginPath(),T.roundRect(Y+4,G*64+4,72,56,18),T.fill()}const b=new Hi(R);b.colorSpace=ze,b.wrapS=b.wrapT=Ci,b.repeat.set(3,1);const C=new Yt(new Dn(3.5*ce,1.4,3.62*ce),new Be({map:b,roughness:1}));C.position.set(-.03*ce,-.66,-.66*ce),C.scale.set(.97,1,.97),va(C.material,"stone"),C.material.onBeforeCompile=G=>{xa(G,"stone"),G.fragmentShader=G.fragmentShader.replace("diffuseColor.rgb = c;","c *= mix(vec3(.62, .66, .52), vec3(.9, .88, .84), smoothstep(-.3, .1, vPaintW.y - "+M.holder.position.y.toFixed(3)+`));
diffuseColor.rgb = c;`)},C.material.customProgramCacheKey=()=>"plinth-v9",C.receiveShadow=!0,M.holder.add(C);const D=new Yt(new Dn(2.6*ce,1.2,.95*ce),C.material);D.position.set(-.18*ce,-.5,1.58*ce),D.receiveShadow=!0,M.holder.add(D),M.inner.traverse(G=>{G.isMesh&&(G.material.side=Te)});for(const[G,Y,nt,pt]of Ps.walls)c(M,(Y-G)/2,(pt-nt)/2,(G+Y)/2,(nt+pt)/2);const z=M.holder.position.y,U=S(hd,Ps.deck.y,1.5*ce),H=l("campfire",{x:-4.4,z:7.2,scale:.74,sink:.02,foot:.7});o.push({type:"circle",x:H.x,z:H.z,r:.7,tag:"campfire"}),H.inner.traverse(G=>{if(!G.isMesh||!G.geometry.index)return;const Y=G.geometry.attributes.position,nt=G.geometry.index.array,pt=[];for(let ft=0;ft<nt.length;ft+=3){let Ht=0,Jt=0,ae=0;for(let $t=0;$t<3;$t++)Ht+=Y.getX(nt[ft+$t]),Jt+=Y.getY(nt[ft+$t]),ae+=Y.getZ(nt[ft+$t]);Jt/3<.03&&Math.hypot(Ht/3,ae/3)>.62||pt.push(nt[ft],nt[ft+1],nt[ft+2])}G.geometry.setIndex(pt)});{const G=new P;let Y=0;H.inner.traverse(nt=>{if(!nt.isMesh||!nt.geometry.index)return;const pt=nt.geometry.attributes.position,ft=nt.geometry.index.array;for(let Ht=0;Ht<ft.length;Ht+=3)G.fromBufferAttribute(pt,ft[Ht]).applyMatrix4(nt.matrixWorld),Y=Math.max(Y,Math.hypot(G.x-H.x,G.z-H.z))}),o.find(nt=>nt.tag==="campfire").r=Math.max(.7,Y)+.06}const O=V1();O.group.position.copy(H.holder.position),e.add(O.group);const k=-5.9,F=6.2,X=Math.atan2(H.x-k,H.z-F),$=l("campfire_log",{x:k,z:F,yaw:X,scale:[.76,.66,.66],sink:.01});c($,$.size.x/2+.03,$.size.z/2+.03,0,0,{standable:!0});const J=l("bench",{x:2.6,z:7.4,yaw:-.15,scale:[Fe.bench.width/2,Fe.bench.height/1.206,Fe.bench.depth/.948],sink:.005});c(J,J.size.x/2+.04,J.size.z/2+.04,0,0,{standable:!0}),c(J,J.size.x/2,.03,0,-.13,{low:!0});const Mt=Fe.lounger,vt=l("lounge_chair",{x:5.6,z:7,yaw:-.3,scale:[Mt.width/1.052,Mt.height/1.276,Mt.length/1.65],sink:.005});c(vt,vt.size.x/2+.05,vt.size.z/2+.05);const bt=(()=>{const nt=Math.cos(vt.yaw),pt=Math.sin(vt.yaw),ft=vt.x+-.78*nt+-.12*pt,Ht=vt.z- -.78*pt+-.12*nt;let Jt=1/0;for(const[ae,$t]of[[0,0],[.18,.14],[-.18,.14],[.18,-.14],[-.18,-.14]])Jt=Math.min(Jt,i.at(ft+ae,Ht+$t));return o.push({type:"circle",x:ft,z:Ht,r:.24,tag:"sideTable"}),{x:ft,y:Jt,z:Ht}})(),Dt={value:0},et=[[9.6,5.6,.95,.5],[9.3,-3,.9,2.1],[-8.2,4.8,1.02,-.8],[-7.4,-.4,.9,1.5],[3.6,-5.4,.95,-2.2],[-6.4,-5.6,.86,.9]];Ro(t.coconut_palm.scene);const lt=[];for(const[G,Y,nt,pt]of et){const ft=new fe,Ht=t.coconut_palm.scene.clone(!0);Ht.scale.setScalar(nt),Ht.position.set(-.45*nt,0,-.39*nt),ft.add(Ht),ft.rotation.y=pt;let Jt=1/0;for(const[$t,Ge]of[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]])Jt=Math.min(Jt,i.at(G+$t,Y+Ge));ft.position.set(G,Jt-.08,Y),W1(Ht,Dt),e.add(ft),lt.push(ft),ft.updateMatrixWorld(!0);const ae=new P;for(const[$t,Ge]of[[0,.45],[.45,.95]]){let Ee=1/0,Re=-1/0,We=1/0,Ze=-1/0;Ht.traverse(sn=>{if(!sn.isMesh)return;const pn=sn.geometry.attributes.position;for(let cn=0;cn<pn.count;cn++){ae.fromBufferAttribute(pn,cn).applyMatrix4(sn.matrixWorld);const Je=(ae.y-ft.position.y)/nt;Je<$t||Je>=Ge||Math.hypot(ae.x-G,ae.z-Y)>.9*nt||(Ee=Math.min(Ee,ae.x),Re=Math.max(Re,ae.x),We=Math.min(We,ae.z),Ze=Math.max(Ze,ae.z))}}),Ee!==1/0&&o.push({type:"circle",x:(Ee+Re)/2,z:(We+Ze)/2,r:Math.max(Re-Ee,Ze-We)/2+.04,tag:"palm"})}}const Ct=new fi(new Pi({map:pd(),color:16769184,transparent:!0,opacity:.5,blending:en,depthWrite:!1}));Ct.position.set(_.x,_.holder.position.y+6.7,_.z),Ct.scale.set(2.4,2.4,1),e.add(Ct);{const G=[],Y=(pt,ft,Ht,Jt={})=>G.push({x:pt.x,z:pt.z,yaw:pt.yaw,hx:ft,hz:Ht,...Jt}),nt=(pt,ft,Ht,Jt,ae)=>{const $t=S(pt,0,ft);G.push({x:$t.x,z:$t.z,yaw:M.yaw,hx:Ht,hz:Jt,...ae})};nt(-.03*ce,-.66*ce,1.8*ce,1.85*ce,{soft:.8,soil:1}),nt(-.18*ce,1.6*ce,1.4*ce,.5*ce,{soft:.6,soil:.8}),nt(.16*ce,2.4*ce,.5*ce,.3*ce,{soft:.35,k:.7}),Y(_,1.6,1.6,{round:!0,soft:.8,soil:1}),Y(H,.6,.6,{round:!0,soft:.45,k:.8}),Y($,$.size.x/2,$.size.z/2,{soft:.35}),Y(J,J.size.x/2,J.size.z/2,{soft:.3,k:.7}),Y(vt,vt.size.x/2,vt.size.z/2,{soft:.35,k:.65}),G.push({x:bt.x,z:bt.z,hx:.2,round:!0,soft:.25,k:.6});for(const[pt,ft,Ht]of et)G.push({x:pt,z:ft,hx:.3*Ht,round:!0,soft:.7,soil:1});for(const pt of m)G.push({x:pt.x,z:pt.z,hx:pt.radius,round:!0,soft:.35});G.push({x:0,z:f,hx:1,hz:3.6,soft:.5,k:.8});for(let pt=-11;pt<11;pt+=.5)for(let ft=-11;ft<11;ft+=.5){const Ht=i.at(ft,pt);if(Ht<.1)continue;let Jt=0;for(const[ae,$t]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])Jt=Math.max(Jt,i.at(ft+ae,pt+$t)-Ht);Jt>.25&&i.normalY(ft,pt,.12)>.8&&G.push({x:ft,z:pt,hx:.15,round:!0,soft:.4,k:.45,soil:.5})}ud(G)}function Lt(G,Y){return G>p.x0&&G<p.x1&&Y>p.z0&&Y<p.z1}const Ut=[];for(let G=-7.5;G<=.5;G+=.1){let Y=0,nt=0;for(let pt=-.3;pt<=.31;pt+=.1)for(const ft of[-.6,-.4,-.2])Y+=i.at(ft,G+pt),nt++;Ut.push(Y/nt)}function ue(G){const Y=qt.clamp((G+7.5)/.1,0,Ut.length-1.001),nt=Math.floor(Y);return Ut[nt]+(Ut[nt+1]-Ut[nt])*(Y-nt)}function ge(G,Y){const nt=i.at(G,Y);if(Y<-.4&&Y>-6.8&&qn(G,Y)){const pt=qt.smoothstep(-Y,.4,.9)*(1-qt.smoothstep(-Y,6.2,6.8));return nt+(ue(Y)-nt)*pt}return Lt(G,Y)?Math.max(nt,y(G,Y)):nt}const V=new R1(ge),ut=(G,Y,nt)=>V.addBox({x:M.x,z:M.z,yaw:M.yaw,x0:G.x0,x1:G.x1,z0:G.z0,z1:G.z1,y:z+G.y,tag:Y,walk:nt});ut(Ps.deck,"porch",!0);for(const G of Ps.steps)ut(G,"steps",!0);const dt=(G,Y,nt={})=>{G.userData.standable=Y;const pt=new Xo(G,{cell:.04,floor:-5,maxY:nt.maxY??1/0});return V.addField(pt,{tag:Y,accept:nt.accept,cap:nt.cap})};dt($.holder,"log"),J.holder.userData.standable="bench",V.addBox({x:J.x,z:J.z,yaw:J.yaw,x0:-.62,x1:.62,z0:-.08,z1:.14,y:J.holder.position.y+.35,tag:"bench"}),dt(_.holder,"lighthouseBase",{maxY:_.holder.position.y+2.1,accept:(G,Y)=>Math.hypot(G-_.x,Y-_.z)>1}),V.addField(x,{tag:"pier",cap:g+.06,accept:(G,Y,nt)=>!Lt(G,Y)&&nt>g-.12&&nt<g+.1&&Math.abs(G)<1.6});const ht={};function E(G,Y){return V.sample(G,Y,1/0,ht).y}const N=(G,Y)=>V.sample(G,Y,1/0,ht).layer,B=Math.cos(M.yaw),W=Math.sin(M.yaw),Q=(G,Y)=>{const nt=G-M.x,pt=Y-M.z,ft=nt*B-pt*W,Ht=nt*W+pt*B;return ft>-.9*ce&&ft<1.2*ce&&Ht>2.6*ce&&Ht<3.4*ce},st=(G,Y)=>{const nt=N(G,Y);return nt?nt.walk:Q(G,Y)};function I(G,Y,nt=Fe.child.radius,pt=!1){for(const ft of o)if(!(pt&&ft.standable))if(ft.type==="circle"){if(Math.hypot(G-ft.x,Y-ft.z)<ft.r+nt)return!0}else{const Ht=G-ft.x,Jt=Y-ft.z,ae=Math.cos(ft.yaw),$t=Math.sin(ft.yaw),Ge=Ht*ae-Jt*$t-ft.ox,Ee=Ht*$t+Jt*ae-ft.oz,Re=ft.low?Math.min(nt,.06):nt,We=ft.pad||0;if(Math.abs(Ge)<ft.hx+Re+We&&Math.abs(Ee)<ft.hz+Re+We)return!0}return!1}const A=(G,Y)=>I(G,Y,Fe.child.radius,!0);function K(G,Y,nt,pt){for(const ft of m){const Ht=ft.radius+v+Fe.child.radius+.002;if(Math.hypot(nt-ft.x,pt-ft.z)>=Ht)continue;const Jt=Math.hypot(nt-G,pt-Y);let ae=G-ft.x,$t=Y-ft.z;const Ge=Math.hypot(ae,$t)||1;ae/=Ge,$t/=Ge;let Ee=-$t,Re=ae;const We=nt-G,Ze=pt-Y;let sn=Ee*We+Re*Ze;Math.abs(sn)<Jt*.3&&(sn=-Math.sign(ft.x)*Ee),sn<0&&(Ee=-Ee,Re=-Re);let pn=G+Ee*Jt-ft.x,cn=Y+Re*Jt-ft.z;const Je=Math.hypot(pn,cn)||1,Pn=Math.max(Ht,Je);return[ft.x+pn/Je*Pn,ft.z+cn/Je*Pn]}return null}const it=Fe.sea+.14,mt=1.15;function at(G,Y,nt=E(G,Y)){if(Lt(G,Y))return nt>=.03;const pt=N(G,Y);return pt&&pt.tag==="pier"?nt>=.03:!(nt<it||nt<.4&&-r.shore.at(G,Y)<mt)}function jt(G,Y,nt=i.at(G,Y)){if(Lt(G,Y)||Lt(G,Y+.3)||qn(G,Y)||st(G,Y)||N(G,Y))return!1;for(let pt=0;pt<8;pt++){const ft=pt/8*Math.PI*2,Ht=G+Math.cos(ft)*.14,Jt=Y+Math.sin(ft)*.14;if(!(qn(Ht,Jt)||st(Ht,Jt))&&i.at(Ht,Jt)-nt>.13)return!0}return!1}const gt=L1(E,(G,Y)=>I(G,Y)||N(G,Y)&&!st(G,Y)||jt(G,Y),[0,7.5],{free:(G,Y)=>Lt(G,Y)||Lt(G,Y+.3),stairs:st,solid:A,dry:at}),Kt=.85;function Zt(G,Y){let nt=E(G,Y);for(let pt=0;pt<6;pt++){const ft=pt/6*Math.PI*2,Ht=E(G+Math.cos(ft)*.1,Y+Math.sin(ft)*.1);Ht>nt&&(nt=Ht)}return nt}function At(G,Y,nt,pt){const ft=E(G,Y),Ht=E(nt,pt);if(!at(nt,pt,Ht)&&(at(G,Y,ft)||Ht<=ft)||A(nt,pt))return!1;if(Lt(nt,pt)&&Lt(G,Y)&&Math.abs(Ht-ft)<.15)return!0;const Jt=st(nt,pt)||st(G,Y),ae=qn(nt,pt)||qn(G,Y)||Jt,$t=Ht-ft,Ge=Jt?.26:ae?.55:Fe.step+.06;if($t>Ge)return!1;const Ee=N(nt,pt),Re=N(G,Y);if(Ee&&!Ee.walk&&(!Re||Re!==Ee)&&$t>.05||I(nt,pt)&&!(Re&&Ee===Re)&&!(Re&&!Ee)&&!I(G,Y))return!1;if(gt.at(nt,pt))return $t>-(ae?.55:.3)||(!!Re||!gt.at(G,Y)||gt.climber)&&$t>-2.5;const Ze=!gt.at(G,Y)||!!Re||I(G,Y)||gt.climber;if(!gt.canStand(nt,pt)){if(!Ze)return!1;if(!gt.canStand(G,Y)&&gt.nearStand(nt,pt)&&$t<.1)return!0;if($t>.04||$t<-2.5)return!1;const sn=nt-G,pn=pt-Y,cn=Math.hypot(sn,pn)||1;for(const Je of[.1,.2,.3,.4,.5]){const Pn=nt+sn/cn*Je,L=pt+pn/cn*Je;if(A(Pn,L))return!1;if(gt.canStand(Pn,L)){const Z=E(Pn,L);return at(Pn,L,Z)&&Z<=ft+.2&&Z>ft-2.5}}return!1}return!Ze&&!Jt?!1:$t>-2.5}function Ot(G,Y,nt,pt,ft,Ht){if(A(nt,pt))return!1;const Jt=E(nt,pt);return Lt(nt,pt)&&Lt(G,Y)&&Jt<=ft+.15?!0:at(nt,pt,Jt)?!gt.at(nt,pt)&&!gt.canStand(nt,pt)?Jt>ft+.05||Jt<Ht-2.5||I(nt,pt)?!1:gt.nearStand(nt,pt):!(Jt>ft+.15||Jt>Ht+Kt||I(nt,pt)&&Zt(nt,pt)>ft+.15||Jt<Ht-(gt.climber?2.5:1.6)||I(nt,pt,0)&&!N(nt,pt)&&!I(G,Y,0)):!1}const Qt=G=>{const Y=G.y-_.holder.position.y;return Y>-1&&Y<8.3&&Math.hypot(G.x-_.x,G.z-_.z)<(Y<2||Y>5.4&&Y<6.6?1.9:1.2)},te=G=>{const Y=G.y-M.holder.position.y;if(Y<=-1||Y>=4.8*ce)return!1;const nt=G.x-M.x,pt=G.z-M.z,ft=Math.cos(M.yaw),Ht=Math.sin(M.yaw),Jt=(nt*ft-pt*Ht)/ce,ae=(nt*Ht+pt*ft)/ce,$t=Y/ce>2.2;return Math.abs(Jt)<($t?2.2:1.95)&&ae>($t?-2.9:-2.55)&&ae<($t?2.45:1.25)},Ft=[[.02,0,.42],[.01,-.11,.33],[-.02,-.33,.27],[-.07,-.48,.24],[-.13,-.6,.22],[-.19,-.62,.2],[-.26,-.58,.19],[-.4,-.5,.3],[-.3,-.5,.4],[-.2,-.46,.4]],ee=et.map(([G,Y,nt,pt],ft)=>({x:G,z:Y,s:nt,y:lt[ft].position.y,c:Math.cos(pt),n:Math.sin(pt)}));function q(G,Y){const nt=(G.y-Y.y)/Y.s;if(nt<-1||nt>7.2)return 1/0;const pt=qt.clamp(nt/.5-.25,0,Ft.length-1.001),ft=Math.floor(pt),Ht=pt-ft,Jt=Ft[ft],ae=Ft[ft+1],$t=(Jt[0]+(ae[0]-Jt[0])*Ht)*Y.s,Ge=(Jt[1]+(ae[1]-Jt[1])*Ht)*Y.s,Ee=Y.x+$t*Y.c+Ge*Y.n,Re=Y.z-$t*Y.n+Ge*Y.c,We=Math.hypot(G.x-Ee,G.z-Re),Ze=(Jt[2]+(ae[2]-Jt[2])*Ht)*Y.s+.12;return nt>4&&nt<6.6?We-1.6*Y.s:We-Ze}function Rt(G,Y){if(G.y<i.at(G.x,G.z)+.2||Qt(G)&&!(Y&&Qt(Y))||te(G)&&!(Y&&te(Y)))return!0;for(const nt of ee){if(Math.abs(G.x-nt.x)>3||Math.abs(G.z-nt.z)>3)continue;const pt=q(G,nt);if(!(pt>=0)){if(Y){const ft=q(Y,nt);if(ft<0&&pt>=ft-.01)continue}return!0}}return!1}function Nt(G,Y){if(Lt(G,Y)||qn(G,Y))return!1;const nt=i.at(G,Y);return nt>.02&&nt<.42&&Y>3.5}function Wt(G,Y){if(Lt(G,Y)&&Y>f)return new P(0,0,1);if(i.at(G,Y)>1)return null;let nt=null,pt=99;for(let ft=0;ft<32;ft++){const Ht=ft/32*Math.PI*2,Jt=Math.sin(Ht),ae=Math.cos(Ht);for(let $t=.3;$t<3;$t+=.15)if(i.at(G+Jt*$t,Y+ae*$t)<-.02){$t<pt&&i.at(G+Jt*($t+4),Y+ae*($t+4))<-.02&&(pt=$t,nt=new P(Jt,0,ae));break}}return nt}const Tt=I1(_,e,(G,Y)=>E(G,Y),(G,Y)=>!!gt.at(G,Y));function xt(G){Dt.value=G,O.update(G),Ct.material.opacity=(O.dusk?.95:.4)+Math.sin(G*1.5)*.1,Ct.scale.setScalar(O.dusk?3.6:2.4)}function zt(G,Y,nt){(!gt.at(G,Y)||E(G,Y)>nt+.15)&&(gt.climber||(gt.climbBase=nt),gt.climber=!0)}function se(G,Y){if(!(!gt.climber||!gt.at(G,Y))){if(E(G,Y)<gt.climbBase+.12){gt.climber=!1;return}for(let nt=0;nt<8;nt++){const pt=nt/8*Math.PI*2;if(!gt.at(G+Math.cos(pt)*.6,Y+Math.sin(pt)*.6))return}gt.climber=!1}}return{group:e,base:n,terrain:i,beach:r,props:a,palms:et,palmHolders:lt,isSand:Nt,pier:u,pierRect:p,pierPosts:m,deckY:g,cabinDoor:U,cabinLocal:S,campfire:H,log:$,bench:J,lounger:vt,sideTable:bt,lamp:Ct,occludes:Rt,getTerrainHeight:E,baseHeight:ge,surfaceAt:(G,Y)=>Lt(G,Y)||N(G,Y)?E(G,Y):i.at(G,Y),canWalk:At,canAir:Ot,onLanded:zt,onGround:se,slideAround:K,dry:at,nav:gt,colliders:o,surfaces:V,layerAt:N,solid:A,gallery:Tt,wind:Dt,fire:O,onPier:Lt,seaDirection:Wt,update:xt}}const ql={morning:{label:"清晨",sun:[-.62,.38,.72],sunColor:16769208,sunI:2.35,hemiSky:13624570,hemiGround:11770488,hemiI:1.4,top:4165586,horizon:15654863,cloud:16774372,cloudShade:11122904,shallow:6477508,mid:2535104,deep:2058408,exposure:1,fill:[.035,.05,.07]},noon:{label:"正午",sun:[-.35,.8,.5],sunColor:16774108,sunI:2.4,hemiSky:13166335,hemiGround:11969150,hemiI:1.45,top:3903448,horizon:14085364,cloud:16777215,cloudShade:11453668,shallow:7005394,mid:2538699,deep:2059440,exposure:1.02,fill:[.03,.05,.065]},dusk:{label:"黄昏",sun:[-.98,.12,-.18],sunColor:16752736,sunI:2.5,hemiSky:15249588,hemiGround:9071216,hemiI:1.2,top:4082830,horizon:16163956,cloud:16758928,cloudShade:9071258,shallow:7245468,mid:4876946,deep:2899568,exposure:1.05,dusk:1,fill:[.05,.035,.05]}},Nu=`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;function q1(s,t){const e={uTime:{value:0},uDusk:{value:0},uSun:{value:new P},uSunColor:{value:new It},uTop:{value:new It},uHorizon:{value:new It},uCloud:{value:new It},uShallow:{value:new It},uMid:{value:new It},uCloudShade:{value:new It},uDeep:{value:new It},...Yn},n=new Yt(new nn(400,48,24),new Ie({uniforms:e,side:Rn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }",fragmentShader:`
        uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uCloud, uCloudShade; varying vec3 vDir;
        ${Nu}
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
        }`}));n.renderOrder=-10,n.frustumCulled=!1,s.add(n);const i=(()=>{const m=new fn(2,2,220,220);m.rotateX(-Math.PI/2);const v=m.attributes.position,y=_=>{const M=Math.abs(_);return Math.sign(_)*(M*34+Math.pow(M,4)*386)};for(let _=0;_<v.count;_++)v.setXYZ(_,y(v.getX(_)),0,y(v.getZ(_)));return m.computeBoundingSphere(),m})(),r=`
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
  `,o=new Yt(i,new Ie({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime; varying vec3 vW;
      ${gl}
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
      ${Nu}
      ${gl}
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
        c += mix(vec3(1.,.92,.75), uSunColor, .5) * (glint*1.6 + pow(s, 120.)*.25) * (1. - uDusk * .6);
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
      }`}));o.renderOrder=0,o.name="ocean",o.frustumCulled=!1,s.add(o);const a=new ul(16777215,2.5);a.castShadow=!0,a.shadow.mapSize.set(2048,2048);const l=a.shadow.camera,c=16;l.left=-c,l.right=c,l.top=c,l.bottom=-c,l.near=1,l.far=90,a.shadow.bias=-3e-4,a.shadow.normalBias=.018,a.shadow.radius=1.5,a.shadow.intensity=.9,s.add(a,a.target);const h=new X0(16777215,8947848,1.2);s.add(h),s.fog=new Dl(16777215,50,260);const u=new ul(12574975,.35);s.add(u,u.target);let d="noon";function f(x){const p=ql[x];d=x,e.uDusk.value=p.dusk||0,e.uSun.value.set(...p.sun).normalize(),e.uSunColor.value.set(p.sunColor),e.uTop.value.set(p.top),e.uHorizon.value.set(p.horizon),e.uCloud.value.set(p.cloud),e.uShallow.value.set(p.shallow),e.uMid.value.set(p.mid),e.uCloudShade.value.set(p.cloudShade),qr.uPaintFill.value.setRGB(...p.fill),e.uDeep.value.set(p.deep),Yn.uShoreSun.value.copy(e.uSun.value),Yn.uShoreSunC.value.set(p.sunColor),Yn.uShoreSky.value.set(p.horizon),Yn.uShoreDusk.value=p.dusk||0,a.color.set(p.sunColor),a.intensity=p.sunI,h.color.set(p.hemiSky),h.groundColor.set(p.hemiGround),h.intensity=p.hemiI,s.fog.color.set(p.horizon),u.color.set(p.hemiSky),u.intensity=p.dusk?.25:.3,u.position.set(-p.sun[0]*20,12,-p.sun[2]*20),t.toneMappingExposure=p.exposure}f("morning");function g(x,p,m){e.uTime.value=x,Yn.uShoreT.value=x,n.position.copy(p.position);const v=2*c/2048,y=qt.clamp(m.x*.35,-2.5,2.5),_=qt.clamp(3+(m.z-3)*.3,.5,5.5);a.target.position.set(Math.round(y/v)*v,0,Math.round(_/v)*v),a.position.copy(a.target.position).addScaledVector(e.uSun.value,45)}return{water:o,sky:n,sun:a,hemi:h,setTime:f,update:g,get time(){return d}}}const mr=new P;function Wn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;mr.copy(t),mr[n]=0,mr.normalize();const c=.5*o/(o+a),h=1-mr.angleTo(s)/l;return Math.sign(mr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Yl extends Dn{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new P,p=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[v+0]=Wn(x,c,"z","y",r,n),f[v+1]=1-Wn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Wn(x,c,"z","y",r,n),f[v+1]=1-Wn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-Wn(x,c,"x","z",r,t),f[v+1]=Wn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Wn(x,c,"x","z",r,t),f[v+1]=1-Wn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Wn(x,c,"x","y",r,t),f[v+1]=1-Wn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=Wn(x,c,"x","y",r,t),f[v+1]=1-Wn(x,c,"y","x",r,e);break}}static fromJSON(t){return new Yl(t.width,t.height,t.depth,t.segments,t.radius)}}const tn=640,un=480;function Y1(s){return()=>(s=s*16807%2147483647)/2147483647}const On=(s,t)=>{const e=parseInt(s.slice(1),16);return`rgba(${e>>16},${e>>8&255},${e&255},${t})`};function jl(s){const t=document.createElement("canvas");t.width=tn,t.height=un;const e=t.getContext("2d"),n=Y1(s);e.fillStyle="#f7f0e0",e.fillRect(0,0,tn,un),e.lineCap="round",e.lineJoin="round";function i(f,g,x,p,m,v=.18,y=5,_=.18){const S=Array.from({length:18},()=>1+(n()-.5)*_*2);for(let w=0;w<y;w++){const R=S.map((T,b)=>{const C=b/18*Math.PI*2,D=T*(.92+n()*.16);return[f+Math.cos(C)*x*D,g+Math.sin(C)*p*D]});e.beginPath();for(let T=0;T<=18;T++){const b=R[T%18],C=R[(T+1)%18],D=(b[0]+C[0])/2,z=(b[1]+C[1])/2;T===0?e.moveTo(D,z):e.quadraticCurveTo(b[0],b[1],D,z)}e.closePath(),e.fillStyle=On(m,v),e.fill(),e.strokeStyle=On(m,v*.7),e.lineWidth=1.5,e.stroke()}}function r(f,g,x,p,m=.85){const v=e.createLinearGradient(0,f,0,g);v.addColorStop(0,On(x,m)),v.addColorStop(1,On(p,m)),e.save(),e.beginPath(),e.rect(0,f,tn,g-f),e.clip(),e.fillStyle=v,e.fillRect(0,f,tn,g-f);for(let y=0;y<26;y++){const _=f+n()*(g-f);i(n()*tn,_,50+n()*110,10+n()*26,n()<.5?x:p,.06,2,.3)}e.restore()}function o(f,g,x=.5,p=3,m=2){for(let v=0;v<p;v++)e.beginPath(),f.forEach(([y,_],M)=>{const S=y+(n()-.5)*m,w=_+(n()-.5)*m;M?e.lineTo(S,w):e.moveTo(S,w)}),e.closePath(),e.fillStyle=On(g,x),e.fill(),e.strokeStyle=On(g,Math.min(1,x+.1)),e.lineWidth=1.2,e.stroke()}function a(f,g,x,p,m,v,y,_,M=.7){e.strokeStyle=On(y,M),e.lineWidth=_,e.beginPath(),e.moveTo(f,g),e.quadraticCurveTo(x,p,m,v),e.stroke()}function l(f,g=.35,x=1.6){e.strokeStyle=On("#4a3a34",g),e.lineWidth=x,e.beginPath(),f.forEach(([p,m],v)=>v?e.lineTo(p+(n()-.5),m+(n()-.5)):e.moveTo(p,m)),e.stroke()}function c(f,g,x,p,m=.4){for(let v=0;v<p;v++){const y=n(),_=f+y*(g-f),M=n()*tn,S=8+y*40*n()+6;a(M,_,M+S/2,_-2,M+S,_,x,1+y*2.2,m*(.5+n()*.5))}}function h(f,g,x,p="#ffffff",m=.22){for(let v=0;v<6;v++)i(f+(v-2.5)*26*x,g+Math.abs(v-2.5)*5*x-n()*8,34*x,18*x,p,m,3,.25)}function u(f,g,x,p="#4a3a40"){a(f-12*x,g,f-6*x,g-8*x,f,g,p,2.2*x,.7),a(f,g,f+6*x,g-8*x,f+12*x,g,p,2.2*x,.7)}function d(){const f=e.getImageData(0,0,tn,un),g=f.data;for(let m=0;m<un;m++)for(let v=0;v<tn;v++){const y=(m*tn+v)*4,_=(n()-.5)*14+Math.sin(v*.9+m*.3)*2;g[y]+=_,g[y+1]+=_,g[y+2]+=_}e.putImageData(f,0,0);const x=e.createRadialGradient(tn/2,un/2,un*.35,tn/2,un/2,tn*.62);x.addColorStop(0,"rgba(247,240,224,0)"),x.addColorStop(1,"rgba(247,240,224,.15)"),e.fillStyle=x,e.fillRect(0,0,tn,un);const p=new Hi(t);return p.colorSpace=ze,p.anisotropy=8,p}return{g:e,r:n,blob:i,wash:r,poly:o,stroke:a,ink:l,ripples:c,cloud:h,gull:u,finish:d}}function j1(){const s=jl(11),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=300;i(0,u,"#6f5fa8","#f58a3c",.95),n(430,280,260,90,"#ffcf70",.16,4),c(150,90,1.1,"#e7a0a8",.16),c(500,120,.9,"#f2b08a",.16),n(440,282,70,70,"#ffe6a0",.2,4,.05),t.fillStyle="#fff2c8",t.beginPath(),t.arc(440,284,42,Math.PI,0),t.fill(),i(u,un,"#c07a78","#3a4a80",.95);for(let m=0;m<22;m++){const v=u+6+m*8,y=70-m*2.2+e()*20;o(440-y/2+(e()-.5)*16,v,440,v+1,440+y/2,v,"#ffd98a",3.5,.75-m*.025)}l(u+8,un,"#f3c6a8",50,.35),r([[0,470],[0,350],[60,318],[120,296],[190,288],[250,298],[300,330],[330,370],[300,410],[200,440],[100,460]],"#5e4c60",.7,3,4),n(150,370,110,40,"#7a6270",.25,3),n(90,420,90,30,"#3e3450",.25,3),n(185,300,105,18,"#7f8f55",.45,4),o(300,400,220,440,60,465,"#f3c6a8",4,.5);const f=190,g=296,x=110,p=[[f-30,g],[f+30,g],[f+18,x],[f-18,x]];r(p,"#fbf1de",.85,2,1);for(const[m,v]of[[.18,.34],[.55,.71]]){const y=g+(x-g)*m,_=g+(x-g)*v,M=30-12*m,S=30-12*v;r([[f-M,y],[f+M,y],[f+S,_],[f-S,_]],"#c4503e",.75,2,1)}return r([[f-30,g],[f-8,g],[f-5,x],[f-18,x]],"#6a5a80",.22,2,1),a(p.concat([p[0]]),.4),r([[f-28,x],[f+28,x],[f+28,x-10],[f-28,x-10]],"#3e3a4a",.85,2,1),r([[f+12,x-26],[tn,x-70],[tn,x+10],[f+12,x-16]],"#ffe7a0",.16,2,0),n(f,x-22,46,40,"#ffd870",.2,4,.08),r([[f-15,x-10],[f+15,x-10],[f+15,x-36],[f-15,x-36]],"#ffe08a",.95,2,.5),a([[f,x-10],[f,x-36]],.5),r([[f-20,x-36],[f+20,x-36],[f,x-62]],"#b8443a",.85,2,1),r([[f-7,g],[f+7,g],[f+7,g-20],[f-7,g-20]],"#4a3a40",.8,1,.5),h(330,120,1.1),h(370,100,.8),h(300,90,.7),s.finish()}function K1(){const s=jl(23),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=130;i(0,u,"#5fa8d4","#d8ecf0",.95),c(140,50,.9),c(480,70,.7),n(90,u+4,140,22,"#7fa89a",.35,3),n(560,u+6,110,16,"#8fb3a8",.3,3),i(u,un,"#1f7f9a","#3fb8b0",1),n(320,330,300,110,"#2a9aa8",.12,3),l(u+6,un,"#e8fbf6",70,.45),l(u+10,un,"#2f7f96",30,.25);const d=[[120,390,1.5],[270,320,1.15],[385,268,.9],[470,230,.7],[535,204,.55],[585,186,.42]];for(const[x,p,m]of d){for(let v=1;v<=4;v++)t.strokeStyle=On("#ffffff",1-v*.15),t.lineWidth=(5-v*.7)*m+.8,t.beginPath(),t.ellipse(x,p,v*20*m,v*7*m,0,0,Math.PI*2),t.stroke(),t.strokeStyle=On("#145a70",.45),t.lineWidth=2*m,t.beginPath(),t.ellipse(x,p+2*m,v*20*m+2,v*7*m+1,0,.1,Math.PI-.1),t.stroke();for(let v=0;v<6;v++)t.fillStyle=On("#ffffff",.8),t.beginPath(),t.arc(x+(e()-.5)*30*m,p-e()*22*m,(1.5+e()*2)*m,0,7),t.fill()}t.setLineDash([6,8]);for(let x=0;x<d.length-1;x++){const[p,m,v]=d[x],[y,_]=d[x+1];o(p,m-4,(p+y)/2,Math.min(m,_)-80*v,y,_-4,"#fff6d8",3.2*v+.8,.95)}t.setLineDash([]);const[f,g]=[195,285];t.fillStyle="rgba(20,70,90,.35)",t.beginPath(),t.ellipse(f,352,26,7,0,0,7),t.fill(),t.fillStyle="#4f4c55",t.beginPath(),t.ellipse(f,g,30,12,-.18,0,7),t.fill(),o(f-18,g-3,f,g-11,f+18,g-8,"#b8b4c0",3,.8);for(let x=0;x<3;x++)o(f-70,g+30+x*10,f-50,g+14+x*10,f-36,g+6+x*10,"#ffffff",2.5,.7);r([[0,un],[0,430],[90,440],[200,470],[260,un]],"#e6cc98",.8,2,3);for(const[x,p]of[[40,456],[70,462],[55,448]])t.fillStyle=On("#6b6870",.9),t.beginPath(),t.ellipse(x,p,14,6,.1,0,7),t.fill(),o(x-8,p-3,x,p-5,x+8,p-3,"#c8c4c8",1.5,.7);return a([[0,u],[tn,u]],.12,1.2),h(300,70,.9,"#3a5060"),s.finish()}function $1(){const s=jl(37),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=230;i(0,u,"#4f9fd4","#e6f0ec",.95),c(380,70,1.2),c(560,130,.7),n(520,60,30,30,"#ffe7a0",.35,4,.05),i(u,420,"#2a78a8","#5cc0c8",1),l(u+6,370,"#f4fbf8",50,.45);const d=480,f=u+18;t.save(),t.translate(d,f),t.scale(1.5,1.5),t.translate(-d,-f),r([[d-26,f],[d+26,f],[d+18,f+10],[d-18,f+10]],"#8a4a3a",.9,2,.8),r([[d-2,f-4],[d-2,f-62],[d-26,f-6]],"#fffaf0",.95,2,.8),r([[d+3,f-4],[d+3,f-50],[d+24,f-6]],"#f2e6d0",.95,2,.8),a([[d,f],[d,f-64]],.6,1.8),o(d-20,f+16,d,f+18,d+20,f+16,"#ffffff",2,.6),t.restore(),t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,tn,400),t.lineTo(tn,un),t.lineTo(0,un),t.closePath();const g=t.createLinearGradient(0,300,0,un);g.addColorStop(0,"#f0d49a"),g.addColorStop(1,"#cf9f62"),t.fillStyle=g,t.fill(),t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=6,t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,tn,400),t.stroke();for(let p=0;p<40;p++){const m=e()*tn,v=410+e()*70;o(m,v,m+8,v-1,m+16,v,"#b8925a",1.5,.3)}const x=(p,m,v,y,_)=>{const M=p+y,S=m-v;for(let w=0;w<24;w++){const R=w/24,T=(w+1)/24,b=H=>[p+y*H*H,m-v*H],[C,D]=b(R),[z,U]=b(T);t.strokeStyle=w%2?"#9a7048":"#86603c",t.lineWidth=(20-10*R)*_,t.beginPath(),t.moveTo(C,D),t.lineTo(z,U),t.stroke()}for(let w=0;w<8;w++){const R=-Math.PI+w/7*Math.PI,T=(95+e()*25)*_,b=M+Math.cos(R)*T,C=S+Math.sin(R)*T*.5+45*_,D=M+Math.cos(R)*T*.55,z=S-50*_+Math.sin(R)*20*_,U=w%2?"#3f8a4e":"#5aa05a";t.beginPath(),t.moveTo(M,S),t.quadraticCurveTo(D,z-16*_,b,C),t.quadraticCurveTo(D,z+14*_,M,S+4),t.fillStyle=On(U,.85),t.fill(),o(M,S,D,z,b,C,"#2f6a3e",2*_,.6)}for(const[w,R]of[[-6,8],[6,9],[0,14]])t.fillStyle="#6a4a2a",t.beginPath(),t.arc(M+w*_,S+R*_,6*_,0,7),t.fill()};n(150,410,110,16,"#a8845a",.2,3),x(110,410,290,70,1.15),x(230,400,190,50,.8),t.fillStyle="#e07a5a",t.beginPath();for(let p=0;p<10;p++){const m=p/10*Math.PI*2,v=p%2?5:12;t.lineTo(420+Math.cos(m)*v,445+Math.sin(m)*v*.7)}return t.fill(),h(330,150,.9,"#3a5060"),h(360,135,.7,"#3a5060"),s.finish()}const dc={sunsetLighthouse:j1,skippingStones:K1,palmBeach:$1};function Wr(s,t,e,n=[1,1]){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new Hi(i);return r.colorSpace=ze,r.wrapS=r.wrapT=Ci,r.repeat.set(...n),r.anisotropy=4,r}let Uu=7;const Ye=()=>(Uu=Uu*16807%2147483647)/2147483647;function Fu(s,t){return Wr(512,512,(e,n,i)=>{for(let o=0;o<8;o++){const a=.88+Ye()*.2,l=new It(s).multiplyScalar(a);e.fillStyle="#"+l.getHexString(),e.fillRect(0,o*i/8,n,i/8);for(let c=0;c<40;c++){e.strokeStyle=`rgba(60,30,10,${.05+Ye()*.08})`,e.lineWidth=1+Ye()*2;const h=o*i/8+Ye()*i/8;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+4,n*.6,h-4,n,h),e.stroke()}e.fillStyle="rgba(50,25,10,.45)",e.fillRect(0,o*i/8,n,2),e.fillRect(Ye()*n,o*i/8,2,i/8)}},t)}const ke=(s,t={})=>new Be({color:s,roughness:.85,metalness:0,...t});function ne(s,t,e,n,i,r,o,a,l=0){const c=l>0?new Yl(t,e,n,3,Math.min(l,t/2,e/2,n/2)):new Dn(t,e,n),h=new Yt(c,i);return h.position.set(r,o,a),h.castShadow=h.receiveShadow=!0,s.add(h),h}function Z1(s,t,e){const n=new nn(1,40,24),i=n.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r);const c=Math.sign(o)*Math.pow(Math.abs(o),.45),h=Math.sign(l)*Math.pow(Math.abs(l),.45);i.setXYZ(r,c*s/2,a*t/2*(1-.25*Math.abs(o)*Math.abs(l)),h*e/2)}return n.computeVertexNormals(),n}function gr(s,t,e){return Wr(512,512,(n,i,r)=>{t&&(n.translate(i,0),n.rotate(Math.PI/2));const o=6,a=r/o;for(let l=0;l<o;l++){const c=new It(s).multiplyScalar(.82+Ye()*.3),h=n.createLinearGradient(0,l*a,0,(l+1)*a);h.addColorStop(0,"#"+c.clone().multiplyScalar(1.12).getHexString()),h.addColorStop(.5,"#"+c.getHexString()),h.addColorStop(1,"#"+c.clone().multiplyScalar(.72).getHexString()),n.fillStyle=h,n.fillRect(0,l*a,i,a);for(let u=0;u<70;u++){n.strokeStyle=Ye()<.7?`rgba(40,20,8,${.08+Ye()*.14})`:`rgba(255,220,170,${.04+Ye()*.06})`,n.lineWidth=1+Ye()*2.5;const d=l*a+Ye()*a;n.beginPath(),n.moveTo(0,d),n.bezierCurveTo(i*.3,d+6,i*.6,d-6,i,d+2),n.stroke()}if(Ye()<.7){const u=Ye()*i,d=l*a+a*(.3+Ye()*.4);for(let f=4;f>0;f--)n.strokeStyle="rgba(40,20,8,.25)",n.lineWidth=1.5,n.beginPath(),n.ellipse(u,d,f*5,f*2.2,0,0,7),n.stroke()}n.fillStyle="rgba(25,12,4,.7)",n.fillRect(0,l*a,i,4),n.fillStyle="rgba(255,220,170,.12)",n.fillRect(0,l*a+4,i,2)}},e)}function J1(s){return Wr(512,256,(t,e,n)=>{t.fillStyle="#4a443c",t.fillRect(0,0,e,n);const i=3,r=n/i;for(let o=0;o<i;o++){let a=-Ye()*40;for(;a<e;){const l=60+Ye()*50,c=120+Ye()*40,h=a+l/2,u=o*r+r/2,d=t.createRadialGradient(h-l*.15,u-r*.2,2,h,u,l*.6);d.addColorStop(0,`rgb(${c+30},${c+22},${c+8})`),d.addColorStop(1,`rgb(${c-35},${c-40},${c-46})`),t.fillStyle=d,t.beginPath(),t.roundRect(a+3,o*r+3,l-6,r-6,16+Ye()*10),t.fill();for(let f=0;f<12;f++)t.fillStyle="rgba(40,35,30,.15)",t.fillRect(a+8+Ye()*(l-16),o*r+8+Ye()*(r-16),3,3);a+=l}}},s)}function pc(s,t,e,n,i){const r=[s,t],o=[e,n];for(const h of i){for(const u of[h.u0,h.u1])u>s&&u<t&&r.push(u);for(const u of[h.v0,h.v1])u>e&&u<n&&o.push(u)}const a=[...new Set(r)].sort((h,u)=>h-u),l=[...new Set(o)].sort((h,u)=>h-u),c=[];for(let h=0;h<l.length-1;h++){let u=null;for(let d=0;d<=a.length-1;d++){const f=(a[d]+a[d+1])/2,g=(l[h]+l[h+1])/2,x=d<a.length-1&&!i.some(p=>f>p.u0&&f<p.u1&&g>p.v0&&g<p.v1);x&&u===null&&(u=a[d]),!x&&u!==null&&(c.push([u,a[d],l[h],l[h+1]]),u=null)}}return c}function mc(s,t,e,n,i,r,o,a,l=2.4,c=1.6){const h=new Dn(e-t,i-n,r);h.translate((t+e)/2,(n+i)/2,o);const u=h.attributes.position,d=h.attributes.uv;for(let g=0;g<u.count;g++)d.setXY(g,u.getX(g)/l,u.getY(g)/c);const f=new Yt(h,a);return f.castShadow=f.receiveShadow=!0,s.add(f),f}function Q1(s,t){const{width:e,depth:n,height:i}=Fe.cabin,r=C1,o=j=>r-(r-i)*Math.abs(j)/(e/2),a=new fe;a.name="cabinInterior",a.position.set(zn.x,zn.y,zn.z),t.holder.add(a);const l=t.yaw,c=ke(16777215,{map:Fu(10120260,[1.5,1.5])}),h=ke(6175522),u=ke(16777215,{map:gr(5913122,!1,[1,1])}),d=ke(16777215,{map:Fu(10119746,[1,1])}),f=ke(16051938,{roughness:.95}),g=ke(16777215,{map:gr(9068090,!1,[1,1]),roughness:.9}),x=ke(16777215,{map:J1([1,1]),roughness:1});ne(a,e+.06,.1,n+.06,c,0,-.05,0);const p=new fe;a.add(p);const m=.5,v=ld,y=(j,rt,_t,kt,Et,wt=[])=>{const yt=new fe;yt.position.set(rt,0,_t),yt.rotation.y=kt,p.add(yt),yt.updateMatrix();const le=yt.matrix.clone().invert(),pe=Et.map(he=>{const Xt=new P(he.ix,he.iy,he.iz).applyMatrix4(le);return{u0:Xt.x-he.w/2,u1:Xt.x+he.w/2,v0:Xt.y-he.h/2,v1:Xt.y+he.h/2}});for(const[he,Xt,be,me]of pc(-j/2,j/2,m,i,pe))mc(yt,he,Xt,be,me,.03,-.015,g);const _e=pe.slice(pe.length-wt.length);for(const[he,Xt,be,me]of pc(-j/2,j/2,0,m,_e))mc(yt,he,Xt,be,me,.06,0,x,1.1,m),ne(yt,Xt-he,.05,.07,h,(he+Xt)/2,m+.025,.01);return ne(yt,j,.12,.1,u,0,i-.06,.02),yt};y(e+.06,0,-n/2,0,[]);const _={x0:pr.x0-zn.x,x1:pr.x1-zn.x,y0:pr.y0-zn.y,y1:pr.y1-zn.y,z:pr.z-zn.z},M={ix:(_.x0+_.x1)/2,iy:_.y1/2,iz:n/2,w:_.x1-_.x0,h:_.y1};y(e+.06,0,n/2,Math.PI,[v.front,M],[M]),y(n,-e/2,0,Math.PI/2,[v.left]),y(n,e/2,0,-Math.PI/2,[v.right]);for(const j of[-1,1])for(const rt of[-1,1])ne(a,.12,i,.12,u,j*(e/2-.05),i/2,rt*(n/2-.05));const S=ke(16777215,{map:gr(9068090,!0,[1,1]),roughness:.9});for(const j of[-1,1]){const rt=new Ks;if(rt.moveTo(-e/2-.03,i),rt.lineTo(e/2+.03,i),rt.lineTo(0,r+.03),rt.closePath(),j>0){const yt=v.attic,le=new na;le.moveTo(yt.ix-yt.w/2,yt.iy-yt.h/2),le.lineTo(yt.ix-yt.w/2,yt.iy+yt.h/2),le.lineTo(yt.ix+yt.w/2,yt.iy+yt.h/2),le.lineTo(yt.ix+yt.w/2,yt.iy-yt.h/2),le.closePath(),rt.holes.push(le)}const _t=new ha(rt,{depth:.03,bevelEnabled:!1}),kt=_t.attributes.position,Et=_t.attributes.uv;for(let yt=0;yt<kt.count;yt++)Et.setXY(yt,kt.getX(yt)/2.4,kt.getY(yt)/1.6);const wt=new Yt(_t,S);wt.position.z=j<0?-n/2-.03:n/2,wt.receiveShadow=!0,wt.castShadow=!0,p.add(wt)}const w=Math.atan2(r-i,e/2),R=Math.hypot(e/2,r-i),T=ke(16777215,{map:gr(8016434,!1,[n/2,1.6]),roughness:.95});for(const j of[-1,1]){const rt=ne(a,R+.06,.04,n+.06,T,j*e/4,(i+r)/2+.02,0);rt.rotation.z=-j*w;for(let kt=0;kt<=5;kt++){const Et=-n/2+.15+kt*(n-.3)/5,wt=ne(a,R,.11,.08,u,j*(e/4-Math.sin(w)*.06),(i+r)/2-Math.cos(w)*.06,Et);wt.rotation.z=-j*w}const _t=ne(a,.08,.1,n,u,j*e/4,(i+r)/2-.13,0);_t.rotation.z=-j*w}ne(a,.14,.16,n,u,0,r-.1,0);for(const j of[-.8,.5]){const rt=i+.55,_t=e*(r-rt)/(r-i);ne(a,_t,.1,.1,u,0,rt,j),ne(a,.08,r-rt-.08,.08,u,0,(r+rt)/2,j)}const b=Yr(),C=new kn({color:14676735,transparent:!0,opacity:.14,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.05,specularIntensity:1,reflectivity:.6,side:Te,depthWrite:!1,envMapIntensity:1.2}),D=ke(7227948),z={},U=j=>{const rt=new fe,_t=j.wall==="front"?Math.PI:j.wall==="left"?Math.PI/2:-Math.PI/2,kt=j.wall==="front"?j.ix:j.wall==="left"?-e/2:e/2,Et=j.wall==="front"?n/2:j.iz;rt.position.set(kt,j.iy,Et),rt.rotation.y=_t,a.add(rt);const wt=j.wall==="front"?j.iz-n/2:j.wall==="left"?-e/2-j.ix:j.ix-e/2,{w:yt,h:le}=j,pe=.025,_e=wt+.02,he=-wt/2;ne(rt,yt+pe*2,pe,_e,D,0,le/2+pe/2,he),ne(rt,yt+pe*2,pe,_e,D,0,-le/2-pe/2,he);for(const me of[-1,1])ne(rt,pe,le,_e,D,me*(yt/2+pe/2),0,he);ne(rt,yt+.12,.06,.05,h,0,le/2+.03,.025),ne(rt,yt+.18,.05,.12,h,0,-le/2-.025,.05);for(const me of[-1,1])ne(rt,.06,le,.05,h,me*(yt/2+.03),0,.025);const Xt=-wt+.015;ne(rt,.035,le,.035,h,0,0,Xt),ne(rt,yt,.035,.035,h,0,0,Xt);const be=new Yt(new fn(yt,le),C);return be.position.z=Xt,be.renderOrder=3,rt.add(be),z[j.name]=rt,rt};for(const j of Object.values(v))j.name!=="door"&&U(j);const H=hd-zn.x,O=_.x1-_.x0,k=_.y1,F=new fe;F.position.set(H,0,n/2),F.rotation.y=Math.PI,a.add(F);const X=_.z-n/2+.03;for(const j of[-1,1])ne(F,.08,k+.08,.1,h,j*(O/2+.04),(k+.08)/2,.04),ne(F,.08,k+.04,X,D,j*(O/2+.035),(k+.04)/2,-X/2+.01);ne(F,O+.16,.08,.1,h,0,k+.04,.04),ne(F,O+.1,.06,X,D,0,k+.025,-X/2+.01),ne(F,O,.04,X+.04,h,0,-.02,-X/2);const $=new fe;$.position.set(_.x1,0,_.z-.03),a.add($);const J=new fe;J.position.set(-_.x1,0,-(_.z-.03)),$.add(J);const Mt=new fe;Mt.position.set(H,0,_.z-.06),Mt.rotation.y=Math.PI,J.add(Mt);const vt=v.door,bt=-(vt.ix-H),Dt=[{u0:bt-vt.w/2,u1:bt+vt.w/2,v0:vt.iy-vt.h/2,v1:vt.iy+vt.h/2}],et=ke(16777215,{map:gr(8015404,!0,[1,1])});for(const[j,rt,_t,kt]of pc(-O/2-.01,O/2+.01,_.y0,k+.01,Dt))mc(Mt,j,rt,_t,kt,.05,-.025,et,1.2,1.6);ne(F,O,_.y0+.01,X,h,0,_.y0/2-.005,-X/2+.01);for(const j of[.35,.85])ne(Mt,O-.12,.06,.03,h,0,j,.015);ne(Mt,.04,.12,.05,ke(3814448,{metalness:.4,roughness:.5}),.26,.8,.03);const lt=new fe;lt.position.set(vt.ix,vt.iy,_.z-.03),J.add(lt),ne(lt,.03,vt.h,.05,h,0,0,0),ne(lt,vt.w,.03,.05,h,0,0,0);const Ct=new Yt(new fn(vt.w,vt.h),C);Ct.renderOrder=3,lt.add(Ct),z.door=lt;const Lt=t.inner.getObjectByName("cabin_door");Lt&&(a.updateMatrixWorld(!0),J.attach(Lt));let Ut=0;const ue=j=>{Ut=j,$.rotation.y=-j*1.65};ne(a,.8,.015,.4,ke(9071176,{roughness:1}),H,.008,n/2-.3).castShadow=!1;const ge=new Yt(new fn(1,.9).rotateX(-Math.PI/2),new $e({map:b,color:16763008,transparent:!0,opacity:.25,blending:en,depthWrite:!1}));ge.position.set(v.front.ix-.1,.02,n/2-.9),ge.renderOrder=4,a.add(ge);const V=Wr(512,360,(j,rt,_t)=>{j.fillStyle="#b9604a",j.fillRect(0,0,rt,_t),["#e9d3a8","#4f7f8a","#e9d3a8","#d9a24a"].forEach((Et,wt)=>{j.strokeStyle=Et,j.lineWidth=wt%2?12:8,j.strokeRect(16+wt*16,16+wt*16,rt-32-wt*32,_t-32-wt*32)});for(let Et=0;Et<5;Et++){const wt=120+Et*68,yt=_t/2;j.fillStyle=Et%2?"#4f7f8a":"#e9d3a8",j.beginPath(),j.moveTo(wt,yt-46),j.lineTo(wt+30,yt),j.lineTo(wt,yt+46),j.lineTo(wt-30,yt),j.fill(),j.fillStyle="#d9a24a",j.beginPath(),j.arc(wt,yt,9,0,7),j.fill()}for(let Et=0;Et<_t;Et+=3)j.fillStyle=`rgba(40,20,10,${.06+Ye()*.08})`,j.fillRect(0,Et,rt,1.5);for(let Et=0;Et<rt;Et+=4)j.fillStyle="rgba(255,240,220,.06)",j.fillRect(Et,0,2,_t)}),ut=-.15,dt=.75;ne(a,1.2,.012,.84,ke(16777215,{map:V,roughness:1}),ut,.006,dt);const ht=ke(15720640,{roughness:1});for(const j of[-1,1])for(let rt=0;rt<15;rt++)ne(a,.05,.006,.015,ht,ut+j*.625,.003,dt-.39+rt*.055).castShadow=!1;const E=Fe.bed,N=new fe;N.position.set(e/2-E.width/2-.08,0,-n/2+E.length/2+.08),a.add(N);const B=E.mattressTop;for(const j of[-1,1])for(const rt of[-1,1]){const _t=rt<0?1:.55;ne(N,.07,_t,.07,h,j*(E.width/2-.035),_t/2,rt*(E.length/2-.035),.01)}ne(N,E.width-.04,.1,E.length-.04,d,0,.22,0),ne(N,E.width-.1,.55,.04,d,0,.68,-E.length/2+.035,.01),ne(N,E.width-.1,.2,.04,d,0,.42,E.length/2-.035,.01);const W=ne(N,E.width-.08,B-.27,E.length-.12,f,0,(B+.27)/2,0,.05),Q=new Yt(Z1(.68,.13,.4),ke(16775920,{roughness:1}));Q.position.set(0,B+.06,-E.length/2+.3),Q.castShadow=Q.receiveShadow=!0,N.add(Q);const st=Wr(256,256,(j,rt,_t)=>{const Et=rt/8;for(let wt=0;wt<8;wt++)for(let yt=0;yt<8;yt++)j.fillStyle=(wt+yt)%2?"#efe4cc":"#c9705c",j.fillRect(wt*Et,yt*Et,Et,Et),(wt+yt)%2===0&&(j.fillStyle="rgba(255,240,220,.25)",j.fillRect(wt*Et+Et*.4,yt*Et,Et*.2,Et),j.fillRect(wt*Et,yt*Et+Et*.4,Et,Et*.2))},[1.5,2.2]),I=ke(16777215,{map:st,roughness:1,side:Te}),A=48,K=64,it=new fn(1,1,A,K);it.rotateX(-Math.PI/2);const mt=new Yt(it,I);mt.castShadow=mt.receiveShadow=!0,mt.frustumCulled=!1,N.add(mt);const at=Float32Array.from(it.attributes.position.array),jt=st.clone();jt.repeat.set(1.2,.6),jt.needsUpdate=!0;const gt=ne(N,E.width-.12,.1,.42,ke(16777215,{map:jt,roughness:1}),0,B+.05,E.length/2-.32,.04),Kt=Float32Array.from(it.attributes.uv.array);function Zt(j,rt,_t){const kt=it.attributes.position,Et=it.attributes.uv,wt=E.width/2-.02;for(let yt=0;yt<kt.count;yt++){const le=at[yt*3],pe=at[yt*3+2],_e=le*2*wt,he=rt+(pe+.5)*(_t-rt),Xt=.012*Math.sin(_e*9+he*5)*.5+.006*Math.sin(he*17+_e*3);let be=Math.max(B+.04,j(_e,he))+Xt+.012;const me=Math.max(0,(Math.abs(le)-.43)/.07);be-=me*me*.14;const xn=Math.max(0,(pe-.46)/.04);be-=xn*.06,kt.setXYZ(yt,_e,be,he),Et.setXY(yt,Kt[yt*2]+Math.sign(le)*me*me*.14/(2*wt),Kt[yt*2+1]-xn*.06/(_t-rt))}Et.needsUpdate=!0,kt.needsUpdate=!0,it.computeVertexNormals(),mt.visible=!0,gt.visible=!1}function At(){mt.visible=!1,gt.visible=!0}At();const Ot=-1,Qt=new fe;Qt.position.set(N.position.x+Ot*(E.width/2+.32),0,-n/2+.32),a.add(Qt),ne(Qt,.5,.5,.46,d,0,.25,0,.015),ne(Qt,.54,.04,.5,h,0,.52,0,.01),ne(Qt,.4,.14,.02,h,0,.36,.235);const te=new P(Qt.position.x,.54,Qt.position.z),Ft=new P(N.position.x+Ot*(E.width/2+.3),0,N.position.z+.55),ee=Fe.desk,q=new fe;q.position.set(-e/2+ee.depth/2+.06,0,v.left.iz-.25),q.rotation.y=Math.PI/2,a.add(q),ne(q,ee.width,.04,ee.depth,d,0,ee.height-.02,0,.01);for(const j of[-1,1])for(const rt of[-1,1])ne(q,.045,ee.height-.04,.045,h,j*(ee.width/2-.045),(ee.height-.04)/2,rt*(ee.depth/2-.045));ne(q,.26,.035,.19,ke(5208714),.28,ee.height+.018,-.06,.005),ne(q,.21,.028,.16,ke(12082248),.27,ee.height+.05,-.06,.005);const Rt=-.33,Nt=new Yt(new Oe(.06,.08,.03,16),h);Nt.position.set(Rt,ee.height+.015,-.1),q.add(Nt);const Wt=new Yt(new Oe(.012,.012,.24,8),h);Wt.position.set(Rt,ee.height+.14,-.1),q.add(Wt);const Tt=ke(16178346,{emissive:16758880,emissiveIntensity:1.4,side:Te}),xt=new Yt(new Oe(.07,.11,.14,20,1,!0),Tt);xt.position.set(Rt,ee.height+.3,-.1),q.add(xt);const zt=Fe.chair,se=new fe;se.position.set(q.position.x+ee.depth/2+.3,0,q.position.z),se.rotation.y=-Math.PI/2,a.add(se),ne(se,zt.width,.035,zt.depth,d,0,zt.seat-.0175,0,.01);for(const j of[-1,1])for(const rt of[-1,1]){const _t=rt<0?zt.back:zt.seat-.035;ne(se,.035,_t,.035,h,j*(zt.width/2-.025),_t/2,rt*(zt.depth/2-.025))}ne(se,zt.width-.04,.1,.03,d,0,zt.back-.07,-zt.depth/2+.025,.01),ne(se,zt.width-.04,.07,.03,d,0,zt.seat+.12,-zt.depth/2+.025,.01);const Me=new fe;Me.position.set(-e/2+.62,0,-n/2+.2),a.add(Me),ne(Me,.7,1,.03,d,0,.5,-.135);for(const j of[-1,1])ne(Me,.04,1,.3,d,j*.33,.5,0);for(let j=0;j<4;j++)ne(Me,.7,.04,.3,d,0,.04+j*.31,0);for(let j=0;j<3;j++)for(let rt=0;rt<5;rt++){const _t=.18+Ye()*.07;ne(Me,.07,_t,.2,ke([9194044,5074810,13214282,6257226][(rt+j)%4]),-.22+rt*.1,.06+j*.31+_t/2,0)}const G=new fe;G.position.set(v.front.ix+.05,0,n/2-.27),a.add(G),ne(G,.8,.42,.4,d,0,.21,0,.015),ne(G,.84,.04,.44,h,0,.44,0,.01);const Y=new Yt(new Oe(.1,.08,.16,16),ke(12085832));Y.position.set(G.position.x+.22,.54,G.position.z),a.add(Y);const nt=ke(6130250);for(let j=0;j<7;j++){const rt=new Yt(new nn(.08,10,8),nt),_t=j*.9;rt.scale.set(.5,1.6,.3),rt.position.set(Y.position.x+Math.cos(_t)*.05,.72+j%3*.04,Y.position.z+Math.sin(_t)*.05),rt.rotation.set(Math.sin(_t)*.5,_t,Math.cos(_t)*.5),a.add(rt)}const pt=new fi(new Pi({map:b,color:16756816,transparent:!0,opacity:.55,blending:en,depthWrite:!1}));pt.position.set(Rt,ee.height+.28,-.1),pt.scale.setScalar(.6),q.add(pt);const ft=new fe;ft.position.set(Qt.position.x,1.2,-n/2),a.add(ft),ne(ft,.1,.16,.03,h,0,0,.015,.01),ne(ft,.025,.025,.16,h,0,0,.09);const Ht=new Yt(new Oe(.07,.11,.14,20,1,!0),Tt);Ht.position.set(0,.06,.18),ft.add(Ht);const Jt=new fi(pt.material);Jt.position.set(0,.05,.22),Jt.scale.setScalar(.7),ft.add(Jt);const ae=new fe;ae.position.set(0,i+.55,.5),a.add(ae),ne(ae,.015,.4,.015,h,0,-.22,0);const $t=new Yt(new Oe(.08,.18,.16,20,1,!0),Tt);$t.position.y=-.48,ae.add($t);const Ge=new fi(pt.material);Ge.position.y=-.52,Ge.scale.setScalar(.8),ae.add(Ge);const Ee=(j,rt,_t,kt,Et,wt,yt)=>{const le=yt(),pe=new fe;pe.position.set(j,rt,_t),pe.rotation.y=kt,a.add(pe),ne(pe,Et+.08,wt+.08,.04,h,0,0,.02,.01),ne(pe,Et,wt,.01,ke(16183264),0,0,.042);const _e=new Yt(new fn(Et-.1,wt-.1),ke(16777215,{map:le,emissive:16777215,emissiveMap:le,emissiveIntensity:.18,roughness:.9}));_e.position.z=.049,pe.add(_e)};Ee(N.position.x,1.55,-n/2,0,.8,.62,dc.sunsetLighthouse),Ee(Me.position.x,1.55,-n/2,0,.76,.58,dc.palmBeach),Ee(e/2,1.45,-n/2+.62,-Math.PI/2,.7,.54,dc.skippingStones);const Re=new ns(16765600,7,4.2,1.2);Re.position.set(0,i-.15,.3),a.add(Re);const We=new ns(16763024,3,3.2,1.3);We.position.set(.3,1.5,-1),a.add(We);const Ze=new ns(16758880,2.2,2.4,1.5);Ze.position.set(q.position.x+.1,ee.height+.35,q.position.z-Rt),a.add(Ze),a.updateMatrixWorld(!0);const sn=a.matrixWorld.clone(),pn=sn.clone().invert(),cn=a.getWorldPosition(new P),Je=j=>j.clone().applyMatrix4(sn),Pn=new P,L=j=>Pn.copy(j).applyMatrix4(pn),Z=[{x:N.position.x,z:N.position.z,hx:E.width/2,hz:E.length/2},{x:Qt.position.x,z:Qt.position.z,hx:.27,hz:.25},{x:q.position.x,z:q.position.z,hx:ee.depth/2,hz:ee.width/2},{x:se.position.x,z:se.position.z,hx:zt.depth/2,hz:zt.width/2},{x:Me.position.x,z:Me.position.z,hx:.35,hz:.16},{x:G.position.x,z:G.position.z,hx:.42,hz:.22}],ot=new P;function ct(j,rt,_t,kt){const Et=L(ot.set(_t,cn.y,kt)),wt=Fe.child.radius;return Math.abs(Et.x)>e/2-wt-.05||Math.abs(Et.z)>n/2-wt-.06?!1:!Z.some(yt=>Math.abs(Et.x-yt.x)<yt.hx+wt&&Math.abs(Et.z-yt.z)<yt.hz+wt)}function tt(j){const rt=L(j);rt.x=qt.clamp(rt.x,-e/2+.16,e/2-.16),rt.z=qt.clamp(rt.z,-n/2+.16,n/2-.16);const _t=Math.min(i+.3,o(rt.x)-.3);return rt.y=qt.clamp(rt.y,.25,Math.max(i-.25,_t)),j.copy(rt).applyMatrix4(sn)}function Pt(j){const rt=j==="dusk";Re.intensity=rt?11:7,We.intensity=rt?4:3,ge.visible=!rt}return{room:a,bed:N,mattress:W,pillow:Q,quilt:mt,chair:se,desk:q,nightstand:Qt,bedSide:Ot,chairSide:.5,yaw:l,windows:z,glassM:C,toWorld:Je,toLocal:j=>j.clone().applyMatrix4(pn),setTime:Pt,drapeQuilt:Zt,foldQuilt:At,canWalk:ct,clampCamera:tt,jumpV:3.6,setDoor:ue,get doorOpen(){return Ut},getTerrainHeight:()=>cn.y,hatAnchor:Je(te),sandalAnchor:Je(Ft),entry:Je(new P(H+.15,0,n/2-.8)),exit:Je(new P(H,0,n/2-.3))}}const Po=["Root","Pelvis","Spine","Chest","Neck","Head","UpperArmL","ForearmL","HandL","UpperArmR","ForearmR","HandR","ThighL","ShinL","FootL","ThighR","ShinR","FootR"],gc=new Pe,ty=new Pe,ey=new P(0,1,0),ny=new dn,iy=new P,qo={slope:.3136,offset:.791,cut:-.008};function sy(s,t,e){return t>qo.slope*e+qo.offset+qo.cut||t>.72&&Math.hypot(s,e)>.165}class zu{constructor(t){this.model=t.scene,this.model.scale.setScalar(Fe.child.modelScale),this.bones={},this.meshes=[],this.model.traverse(n=>{if(n.isBone&&(this.bones[n.name]=n),n.isSkinnedMesh&&n.name==="HairCrown"){this.crown=n,n.visible=!1,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;return}n.isSkinnedMesh&&(this.meshes.push(n),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1)});for(const n of Po)if(!this.bones[n])throw new Error("缺少骨骼 "+n);this.body=this.meshes.reduce((n,i)=>n.geometry.attributes.position.count>i.geometry.attributes.position.count?n:i),this.model.updateMatrixWorld(!0);const e=this.model.getWorldQuaternion(new Pe).invert();this.rest={};for(const n of Po){const i=this.bones[n],r=i.getWorldQuaternion(new Pe).premultiply(e);this.rest[n]={q:i.quaternion.clone(),p:i.position.clone(),s:i.scale.clone(),w:r,wi:r.clone().invert()}}this.restPos={};for(const n of Po)this.restPos[n]=this.bones[n].getWorldPosition(new P);this.clips=Object.fromEntries(t.animations.map(n=>[n.name,n])),this.splitHat(),this.buildSamples()}splitHat(){const t=this.body.geometry,e=t.attributes.position,n=t.index.array,i=[],r=[],o=new Set(this.crown?.userData.hide||[]);for(let a=0;a<n.length;a+=3){let l=0,c=0,h=0;for(let u=0;u<3;u++){const d=n[a+u];l+=e.getX(d),c+=e.getY(d),h+=e.getZ(d)}sy(l/3,c/3,h/3)?i.push(n[a],n[a+1],n[a+2]):o.has(a/3)||r.push(n[a],n[a+1],n[a+2])}this.fullIndex=t.index,this.hatlessIndex=new He(new n.constructor(r),1),this.hatTris=i,this.bodyVerts=new Set(r)}setHat(t){this.body.geometry.setIndex(t?this.fullIndex:this.hatlessIndex),this.crown&&(this.crown.visible=!t)}buildSamples(){this.samples=[];for(const t of this.meshes){const e=t.geometry,n=e.attributes.skinIndex,i=e.attributes.skinWeight,r=Math.max(1,Math.floor(e.attributes.position.count/2500));for(let o=0;o<e.attributes.position.count;o+=r){let a=0,l=-1;for(let h=0;h<4;h++){const u=i.getComponent(o,h);u>l&&(l=u,a=n.getComponent(o,h))}const c=t===this.body&&!this.bodyVerts.has(o);this.samples.push({m:t,i:o,bone:t.skeleton.bones[a].name,hat:c})}}}points(t=null,e=!0){this.model.updateMatrixWorld(!0);for(const i of this.meshes)i.skeleton.update();const n=[];for(const i of this.samples){if(i.hat&&!e||t&&!t(i.bone))continue;const r=new P;i.m.getVertexPosition(i.i,r),i.m.localToWorld(r),r.bone=i.bone,n.push(r)}if(!e&&this.crown&&(!t||t("Head"))){const i=this.crown.geometry.attributes.position;this.crown.skeleton.update();for(let r=0;r<i.count;r+=23){const o=new P;this.crown.getVertexPosition(r,o),this.crown.localToWorld(o),o.bone="Head",n.push(o)}}return n}reset(){for(const t of Po){const e=this.bones[t],n=this.rest[t];e.quaternion.copy(n.q),e.position.copy(n.p),e.scale.copy(n.s)}}rot(t,e=0,n=0,i=0,r=0){if(!e&&!n&&!i&&!r)return;const o=this.rest[t];gc.setFromEuler(ny.set(e,n,i,"YXZ")),r&&gc.multiply(ty.setFromAxisAngle(ey,r));const a=o.wi.clone().multiply(gc).multiply(o.w);this.bones[t].quaternion.multiply(a)}pelvisOffset(t,e,n){const i=Fe.child.modelScale;this.bones.Pelvis.position.copy(this.rest.Pelvis.p).add(iy.set(t/i,e/i,n/i))}applyPose(t){if(this.reset(),!!t)for(const[e,n]of Object.entries(t))e==="offset"?this.pelvisOffset(...n):this.rot(e,n[0],n[1],n[2],n[3]||0)}bonePos(t,e=new P){return this.bones[t].getWorldPosition(e)}}function ci(s,t,e){const n={};for(const i of new Set([...Object.keys(s),...Object.keys(t)])){const r=s[i]||[0,0,0],o=t[i]||[0,0,0];n[i]=[r[0]+(o[0]-r[0])*e,r[1]+(o[1]-r[1])*e,r[2]+(o[2]-r[2])*e],(r[3]||o[3])&&(n[i][3]=(r[3]||0)+((o[3]||0)-(r[3]||0))*e)}return n}function je(s,t,e=0,n=0,i=0){return s[t+"L"]=[e,n,i],s[t+"R"]=[e,-n,-i],s}function md(s){s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>",xe.lights_physical_fragment.replace("float specularIntensityFactor = specularIntensity;","float specularIntensityFactor = specularIntensity * texelRoughness.r;").replace("material.sheenColor = sheenColor;","material.sheenColor = sheenColor * texelRoughness.b * mix(vec3(1.0), diffuseColor.rgb * 1.6, 0.55);"))}function Ou(s,{sheen:t=15905946,sheenRoughness:e=.88,normal:n=.45}={}){const i=new kn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:1,metalness:0,specularIntensity:1,clearcoat:0,sheen:1,sheenRoughness:e,sheenColor:new It(t),envMapIntensity:.28,side:s.side,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest});return i.normalScale.set(n,n),i.map&&(i.map.anisotropy=4),i.onBeforeCompile=md,i.customProgramCacheKey=()=>"boy-matte-v7",i}function Bu(s){const t=s.clone();return t.onBeforeCompile=md,t.customProgramCacheKey=()=>"boy-matte-v7",t}function ry(s){const t=new kn({name:s.name,map:s.map,color:s.color,normalMap:s.normalMap,roughness:.76,metalness:0,specularIntensity:.3,clearcoat:0,sheen:.1,sheenRoughness:.85,sheenColor:new It(13146736),envMapIntensity:.28,side:s.side});return t.normalScale.set(.45,.45),t}const _a=Fe.child.modelScale,Oi=.1204*_a,Ji=.1131*_a,ia=.305*_a,sa=.072*_a,xr=Math.PI*2,hn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),de=(s,t,e)=>s+(t-s)*e,gd=s=>de(.6,.36,s),ku=s=>de(.34,.64,s);function xd(s,t){const e=(Oi+Ji)*.996,n=Math.min(Math.max(Math.hypot(s,t),.07),e),i=Math.atan2(s,t),r=Math.acos(Math.min(1,Math.max(-1,(Oi*Oi+n*n-Ji*Ji)/(2*Oi*n)))),o=Math.acos(Math.min(1,Math.max(-1,(Oi*Oi+Ji*Ji-n*n)/(2*Oi*Ji)))),a=-(i+r),l=Math.PI-o;return{thigh:a,knee:l}}function vd(s,t,e,n,i,r=0){const{thigh:o,knee:a}=xd(e,n),l=s.Pelvis?s.Pelvis[0]:0,c=t==="L"?1:-1;s["Thigh"+t]=[o-l,0,r*c],s["Shin"+t]=[a,0,0],s["Foot"+t]=[-(o+a)+i,0,-r*c]}function oy(s,t,e,n){if(s<t){const f=s/t,g=e*(.5-f),x=(1-hn(f/.18))*de(-.14,-.08,n),p=hn((f-de(.62,.5,n))/de(.38,.5,n));return{z:g,lift:p*de(.008,.03,n),pitch:x+p*de(.26,.6,n)}}const i=(s-t)/(1-t),r=e*(-.5+hn(i)),o=Math.sin(Math.PI*Math.pow(i,.8))*.012+.006*(1-hn(i/.3)),a=de(.26,-.14,hn((i-.1)/.85)),l=e*(-.5+hn((i-.15)/.75))+.05*Math.sin(Math.PI*hn((i-.35)/.65)),c=Math.sin(Math.PI*Math.min(1,i/.62)),h=Math.sin(Math.PI*hn((i-.3)/.7)),u=.03*(1-hn(i/.25))+Math.max(c*.105,h*.09),d=de(.6,-.08,hn((i-.35)/.6))+c*.25;return{z:de(r,l,n),lift:de(o,u,n),pitch:de(a,d,n)}}function Kl(s,t,e,n=0,i=null){const r={},o=n,a=gd(o),l=t*a,c=e,h={},u={};for(const[R,T]of[["L",0],["R",.5]]){const b=oy((s+T)%1,a,l,o);u[R]=b;const C=b.z*c,D=i?typeof i=="function"?i(R,C):i[R]:0;h[R]=Math.max(-.01,Math.min(.01,D))*.3}const d=Math.min(0,h.L,h.R),f=Math.cos((s-a*.5)*xr*2),g=(Oi+Ji)*.99;let x=0;for(const[R,T]of[["L",0],["R",.5]]){if((s+T)%1>=a)continue;const b=u[R].z*c;x=Math.max(x,ia-sa-Math.sqrt(Math.max(0,g*g-b*b)))}const p=-Math.min(.018,Math.max(.002,x)),m=-.022*f,v=d+de(p,-.026+m,o)*c,y=Math.cos((s-a*.5)*xr)*de(.01,.006,o)*c;r.offset=[y,v,0];const M=Math.cos(s*xr)*de(.07,.2,o)*c,S=de(.045,.3,o)*c,w=Math.cos((s-a*.5)*xr)*de(.02,.03,o)*c;r.Pelvis=[S*.45,-M*de(1,.55,o),w],r.Spine=[S*.35,M*de(.9,.6,o),-w*.6],r.Chest=[S*.2+f*.012*o*c,M*de(.9,.85,o),-w*.4],r.Neck=[-S*.25,-M*.45,0],r.Head=[-S*.3-f*.02*o*c,-M*.4,0];for(const[R,T,b]of[["L",0,1],["R",.5,-1]]){const C=(s+T)%1,D=u[R],z=D.z*c,U=D.lift*c,H=D.pitch*c,O=ia+v-sa-U-h[R];if(vd(r,R,z,O,H,.02*c),o>0&&C>=a){const J=(C-a)/(1-a),Mt=o*c*hn(J/.22)*(1-hn((J-.72)/.28)),vt=de(.5,-1.2,hn((J-.08)/.62)),bt=.35+1.13*Math.sin(Math.PI*Math.min(1,J*1.05+.08)),Dt=r.Pelvis[0],et=r["Thigh"+R],lt=r["Shin"+R],Ct=r["Foot"+R],Lt=de(et[0]+Dt,vt,Mt),Ut=de(lt[0],Math.min(1.48,bt),Mt);et[0]=Lt-Dt,lt[0]=Ut,Ct[0]=-(Lt+Ut)+H}const k=Math.cos(C*xr-de(.35,.25,o)),F=de(.31,.78,o)*c,X=de(0,.05,o)*c;r["UpperArm"+R]=[k*F+X-S*de(1,.2,o),0,de(-.14,-.02,o)*b];const $=de(.22+.04*-k,1.4+.12*-k,o);r["Forearm"+R]=[-de(.1,$,c),0,-de(0,.18,o)*b*c],r["Hand"+R]=[de(.02,.05,o)*c,0,0]}return r}function ay(s,t,e=0){const n={},i=1-hn(s/.12),r=hn(s/.16),o=hn(-t/4),a=r*(1-o*.55);n.offset=[0,.01*i,0],n.Pelvis=[de(-.06,.08,r),0,0],n.Spine=[de(-.06,.06,r)+e*.05,0,0],n.Chest=[de(-.05,.02,r),0,0],n.Neck=[-.05,0,0],n.Head=[de(-.12,-.04,o),0,0];const l=n.Pelvis[0];n.ThighL=[de(-.05,-1.15,a)-l,0,.08*r],n.ShinL=[de(.08,1.45,a),0,0],n.FootL=[de(.55,.3,a),0,0],n.ThighR=[de(.1,-.15,a)-l,0,-.08*r],n.ShinR=[de(.08,1.25,a),0,0],n.FootR=[de(.6,.45,a),0,0];const c=r*(1-o*.3);return n.UpperArmL=[de(-.7,-.45,r),0,de(.2,.55,c)],n.UpperArmR=[de(-.7,-.22,r),0,-de(.2,.6,c)],n.ForearmL=[-.75,0,.35*c],n.ForearmR=[-.6,0,-.4*c],n.HandL=[0,0,.1],n.HandR=[0,0,-.1],n}function cy(s){const t={},e=.075*s;t.offset=[0,-e,0],t.Pelvis=[.12*s,0,0],t.Spine=[.14*s,0,0],t.Chest=[.06*s,0,0],t.Neck=[-.1*s,0,0],t.Head=[-.1*s,0,0];for(const[n,i]of[["L",1],["R",-1]])vd(t,n,.01*s,ia-e-sa,0,.05*s),t["UpperArm"+n]=[-.25*s,0,de(-.12,.3,s)*i],t["Forearm"+n]=[-de(.08,.45,s),0,0];return t}function ly(s,t,e){if(Math.abs(t)<.01&&Math.abs(e)<.01)return s;t=Math.max(-.02,Math.min(.02,t)),e=Math.max(-.02,Math.min(.02,e));const n=Math.min(0,t,e);s.offset=[0,n,0];for(const[i,r]of[["L",t],["R",e]]){const{thigh:o,knee:a}=xd(0,ia+n-sa-r);s["Thigh"+i]=[o,0,0],s["Shin"+i]=[a,0,0],s["Foot"+i]=[-(o+a),0,0]}return s}function ra(s){const t=Math.sin(s*1.8);return{Spine:[t*.012,0,0],Chest:[t*.01,0,0],Head:[0,Math.sin(s*.37)*.12,0],UpperArmL:[0,0,-.12+t*.01],UpperArmR:[0,0,.12-t*.01],ForearmL:[-.08,0,0],ForearmR:[-.08,0,0]}}function hy(s,t=1){const e=ra(s),n=Math.sin(s*1.6),i=7,r=Math.floor(s/i),o=s%i/i,a=Math.sin(r*12.9898)*43758.5453,l=a-Math.floor(a),c=l<.5?1:-1,h=hn(Math.min(1,Math.max(0,(o-.15)/.15)))*(1-hn(Math.min(1,Math.max(0,(o-.6)/.18)))),u=c*(.35+l*.25)*h*t,d=(l>.6?-.1:.06)*h*t;return e.Spine=[n*.018,u*.12,Math.sin(s*.5)*.012],e.Chest=[-n*.03,u*.2,0],e.Neck=[n*.01,u*.3,0],e.Head=[d+n*.01,u*.5+Math.sin(s*.37)*.05,c*.06*h*t],e.UpperArmL=[n*.015,0,-.12+n*.02],e.UpperArmR=[n*.015,0,.12-n*.02],e}const uy=5,fy=14;class $l{static async create(t){const[e,n,i,r,o,a]=await Promise.all([Wo("straw_hat_boy_rigged"),Wo("character_barefoot_welded"),Wo("sandals_pair_opt"),uc("straw_hat_boy_sleeping_basecolor.png"),uc("straw_hat_boy_sleeping_normal.png",!1),uc("straw_hat_boy_sleeping_rm.png",!1)]);return new $l(t,{shod:e,bare:n,sandals:i,sleepMap:r,sleepNormal:o,sleepRM:a})}constructor(t,e){this.scene=t,this.root=new fe,this.root.name="boy",this.pivot=new fe,this.root.add(this.pivot),t.add(this.root),this.shod=new zu(e.shod),this.bare=new zu(e.bare);for(const r of[this.shod,this.bare]){for(const o of r.meshes)o.material=Ou(o.material);r.crown&&(r.crown.material=Ou(r.crown.material,{sheen:12089936,sheenRoughness:.8,normal:.7})),this.pivot.add(r.model)}this.rig=this.shod,this.bare.model.visible=!1,this.awakeMaterial=this.bare.body.material,this.sleepMaterial=Bu(this.awakeMaterial),this.sleepMaterial.name="sleepMaterial",this.sleepMaterial.map=e.sleepMap,this.sleepMaterial.normalMap=e.sleepNormal,this.sleepMaterial.roughnessMap=e.sleepRM,this.sleepMaterial.needsUpdate=!0,this.hatProp=this.makeHatProp(),t.add(this.hatProp),this.sandals=e.sandals.scene;const n=new Jn().setFromObject(this.sandals),i=n.max.z-n.min.z;this.sandals.scale.setScalar(.19/i),this.sandals.traverse(r=>{r.isMesh&&(r.material=ry(r.material),r.castShadow=r.receiveShadow=!0)}),this.sandals.visible=!1,t.add(this.sandals),this.position=new P,this.yaw=0,this.speed=0,this.phase=0,this.gaitAmt=0,this.jog=0,this.locked=!1,this.pose={},this.override=null,this.onStep=null,this.time=0,this.stride=ku(0),this.resetJump()}makeHatProp(){const t=this.shod.body.geometry,e=Fe.child.modelScale,n=this.shod.hatTris,i=new Map,r=[],o=[],a=[],l=[];for(const x of n){let p=i.get(x);p===void 0&&(p=r.length/3,i.set(x,p),r.push(t.attributes.position.getX(x)*e,t.attributes.position.getY(x)*e,t.attributes.position.getZ(x)*e),o.push(t.attributes.normal.getX(x),t.attributes.normal.getY(x),t.attributes.normal.getZ(x)),a.push(t.attributes.uv.getX(x),t.attributes.uv.getY(x))),l.push(p)}const c=new Ae;c.setAttribute("position",new re(r,3)),c.setAttribute("normal",new re(o,3)),c.setAttribute("uv",new re(a,2)),c.setIndex(l),c.rotateX(Math.atan(qo.slope)),c.computeBoundingBox();const h=c.boundingBox,u=h.getCenter(new P);c.translate(-u.x,-h.min.y,-u.z);const d=Bu(this.shod.body.material);d.side=Te;const f=new Yt(c,d);f.castShadow=f.receiveShadow=!0;const g=new Yt(new Br(.15*e,32).rotateX(Math.PI/2),new Be({color:9071168,roughness:1,side:Te}));return g.position.y=.012,f.add(g),f.visible=!1,f}setBarefoot(t){const e=t?this.bare:this.shod;e!==this.rig&&(this.rig.model.visible=!1,e.model.visible=!0,this.rig=e,this.rig.applyPose(this.pose))}setHatWorn(t){this.bare.setHat(t),this.shod.setHat(t),this.hatOn=t,this.rig&&this.pose&&this.rig.applyPose(this.pose)}setEyesClosed(t){this.bare.body.material=t?this.sleepMaterial:this.awakeMaterial}get hatWorn(){return this.hatOn!==!1}setPose(t){this.pose=t,this.rig.applyPose(t)}place(t,e,n,i=this.yaw){this.position.set(t,e,n),this.yaw=i,this.resetJump(),this.root.position.copy(this.position),this.root.rotation.set(0,i,0),this.pivot.position.set(0,0,0),this.pivot.rotation.set(0,0,0),this.root.updateMatrixWorld(!0)}jump(){this.locked||(this.jumpBuffer=.1)}get airborne(){return this.air}resetJump(){this.air=!1,this.vy=0,this.airT=0,this.landT=1,this.jumpBuffer=0,this.coyote=.1,this.airBlend=0,this.groundY=this.position.y,this.takeoff=this.position.y}update(t,e,n,i){if(this.time+=t,this.locked)return;const r=Math.min(1,e.length()),o=r>.05?i?2.05:.95*Math.max(.5,Math.min(1,r/.6)):0;if(this.air?o?this.speed+=(Math.max(o,1.3)-this.speed)*(1-Math.exp(-t*5)):this.speed*=Math.exp(-t*4):(this.speed+=(o-this.speed)*(1-Math.exp(-t*(o>this.speed?7:9))),this.speed<.02&&!o&&(this.speed=0)),o){let p=Math.atan2(e.x,e.z)-this.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),this.yaw+=p*(1-Math.exp(-t*(this.air?5:11)))}const a=i&&o?1:0;this.air||(this.jog+=(a-this.jog)*(1-Math.exp(-t*(a?6:5)))),this.stride=ku(this.jog);const l=this.speed*t;if(l>0){const{x,z:p}=this.position;let m=0;const v=n.slideAround?.(x,p,x+Math.sin(this.yaw)*l,p+Math.cos(this.yaw)*l);v&&(this.air&&n.canAir?n.canAir(x,p,v[0],v[1],this.position.y,this.takeoff):n.canWalk(x,p,v[0],v[1]))&&(m=l,this.position.x=v[0],this.position.z=v[1]);for(const y of m?[]:[0,.5,-.5,1,-1,1.35,-1.35]){const _=l*Math.cos(y*.6),M=Math.sin(this.yaw+y),S=Math.cos(this.yaw+y),w=x+M*_,R=p+S*_;if(this.air&&n.canAir?n.canAir(x,p,w,R,this.position.y,this.takeoff):n.canWalk(x,p,w,R)&&(!this.air||n.getTerrainHeight(w,R)<this.position.y+.12)){m=_,this.position.x=w,this.position.z=R;break}}if(this.blocked=m===0,this.blocked&&(this.speed*=.8),!this.air){const y=this.phase;this.phase=(this.phase+m/this.stride)%1,(y<.5&&this.phase>=.5||this.phase<y)&&this.onStep?.(this.phase<y?"L":"R")}}let c=n.getTerrainHeight(this.position.x,this.position.z);if(n.surfaceAt){const x=n.surfaceAt(this.position.x,this.position.z);Math.abs(x-c)<.3&&(c+=(x-c)*(1-qt.smoothstep(this.speed,.1,.6)))}if(!this.air&&n.isSand?.(this.position.x,this.position.z)&&n.surfaceAt){let x=c;const p=Math.cos(this.yaw),m=Math.sin(this.yaw);for(const v of[-.07,.07])x=Math.max(x,n.surfaceAt(this.position.x+p*v,this.position.z-m*v));c+=Math.min(.03,x-c)*.5}this.groundY=c,this.jumpBuffer>0&&this.coyote>0&&!this.override&&(this.air=!0,this.vy=n.jumpV||uy,this.airT=0,this.jumpBuffer=0,this.coyote=0,this.takeoff=this.position.y,this.onJump?.()),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.air&&n.canAir&&c<this.position.y-.3&&(this.air=!0,this.vy=0,this.airT=.15,this.coyote=.1,this.takeoff=this.position.y),this.air?(this.airT+=t,this.coyote=Math.max(0,this.coyote-t),this.vy-=fy*t,this.position.y+=this.vy*t,(this.vy<=0||this.position.y<c-.05)&&this.position.y<=c&&(this.position.y=c,this.air=!1,this.vy=0,this.landT=0,this.coyote=.1,n.onLanded?.(this.position.x,this.position.z,this.takeoff),this.onLand?.())):(this.coyote=.1,this.landT+=t,n.onGround?.(this.position.x,this.position.z),this.position.y+=(c-this.position.y)*Math.min(1,t*18),Math.abs(c-this.position.y)>.5&&(this.position.y=c)),this.root.position.copy(this.position),this.root.rotation.set(0,this.yaw,0),this.gaitAmt+=((this.speed>.05?Math.min(1,this.speed/.7):0)-this.gaitAmt)*(1-Math.exp(-t*8));const h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=n.surfaceAt||n.getTerrainHeight,f=(x,p)=>{const m=x==="L"?.07:-.07,v=d(this.position.x+h*p+u*m,this.position.z+u*p-h*m);return qt.clamp(v-this.position.y,-.05,.05)};this.idleT=this.speed>.05||this.override||this.air?0:(this.idleT||0)+t,this.lookAmt=(this.lookAmt||0)+((this.idleT>1.2?1:0)-(this.lookAmt||0))*Math.min(1,t*3);let g=ly(hy(this.time,this.lookAmt),this.air?0:f("L",0),this.air?0:f("R",0));if(this.gaitAmt>.01&&(g=ci(g,Kl(this.phase,this.stride,this.gaitAmt,this.jog,this.air?null:f),Math.min(1,this.gaitAmt*2))),this.air&&(this.lastAir=ay(this.airT,this.vy,this.gaitAmt)),this.airBlend+=((this.air?1:0)-this.airBlend)*(1-Math.exp(-t*(this.air?22:16))),this.lastAir&&this.airBlend>.01&&(g=ci(g,this.lastAir,this.airBlend)),!this.air&&this.landT<.3){const x=this.landT/.3,p=Math.sin(Math.min(1,x*3.5)*Math.PI/2)*(1-qt.smoothstep(x,.25,1));g=ci(g,cy(p),Math.min(1,p*1.4)*(1-this.gaitAmt*.45))}this.override&&(g=this.override(g,t)||g),this.setPose(g)}}class dy{constructor(t,e){this.camera=t,this.yaw=0,this.pitch=.32,this.dist=4.2,this.target=new P,this.fixed=null,this.clamp=null;let n=null;e.addEventListener("pointerdown",r=>{if(n)return;const o=r.pointerType==="touch";if(!(o&&r.clientX<innerWidth*.5)&&(n={x:r.clientX,y:r.clientY,id:r.pointerId,k:o?1.2:1},o)){r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}}}),window.addEventListener("pointermove",r=>{!n||r.pointerId!==n.id||this.blockDrag||(this.yaw-=(r.clientX-n.x)*.006*n.k,this.pitch=qt.clamp(this.pitch+(r.clientY-n.y)*.005*n.k,-.1,1.35),n.x=r.clientX,n.y=r.clientY)});const i=r=>{n&&r.pointerId===n.id&&(n=null)};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),e.addEventListener("wheel",r=>{r.preventDefault(),this.dist=qt.clamp(this.dist*(1+Math.sign(r.deltaY)*.1),1.4,14)},{passive:!1})}follow(t,e,n=!1){if(this.fixed){this.camera.position.copy(this.fixed.pos),this.camera.lookAt(this.fixed.look);return}const i=n?1:1-Math.exp(-e*8);this.target.lerp(t,i);const r=(c,h)=>{const u=Math.cos(h);return new P(Math.sin(c)*u,Math.sin(h),Math.cos(c)*u)};let o=r(this.yaw,this.pitch),a=this.dist;if(this.occlude){const c=new P,h=x=>{for(let p=.05;p<this.dist+.08;p+=.08)if(c.copy(this.target).addScaledVector(x,Math.min(p,this.dist)),this.occlude(c,this.target))return Math.max(0,p-.2);return this.dist};a=h(o);const u=Math.min(1.8,this.dist);let d=0,f=0;if(a<u){let x=a;const p=[];for(const m of[.35,.7,1.05,1.4,1.8])for(const v of[1,-1])p.push([m*v,0],[m*v,.3]);for(const m of[.3,.6,.9,1.1])p.push([0,m]);p.sort((m,v)=>Math.abs(m[0])+m[1]*1.2-Math.abs(v[0])-v[1]*1.2);for(const[m,v]of p){const y=h(r(this.yaw+m,Math.min(1.4,this.pitch+v)));if(y>x+.25&&(x=y,d=m,f=v,y>=u))break}}const g=this.avoid||(this.avoid={y:0,p:0});if(n)g.y=d,g.p=f;else{const x=1-Math.exp(-e*6);g.y+=(d-g.y)*x,g.p+=(f-g.p)*x}if((g.y||g.p)&&(o=r(this.yaw+g.y,Math.min(1.4,this.pitch+g.p)),a=h(o),a<.4&&(d!==g.y||f!==g.p))){const x=r(this.yaw+d,Math.min(1.4,this.pitch+f)),p=h(x);p>a&&(g.y=d,g.p=f,o=x,a=p)}}else this.avoid&&(this.avoid.y=this.avoid.p=0);n||this.cur==null||a<this.cur?this.cur=a:this.cur+=(a-this.cur)*Math.min(1,e*3);const l=o.multiplyScalar(Math.max(this.cur,.01)).add(this.target);if(this.clamp){const c=l.clone();this.clamp(l),this.occlude&&this.occlude(l,this.target)&&l.copy(c)}this.camera.position.copy(l),this.camera.lookAt(this.target)}forward(){return new P(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}}const py=Fe.child.modelScale,Mr=Math.PI/180,mn=(s,t,e)=>new P(s,t,e),gn=(s,t,e)=>s+(t-s)*e,Ws=s=>Math.min(1,Math.max(0,s)),_d=s=>(s=Ws(s),s*s*(3-2*s)),Ue={Pelvis:mn(0,.305,-.01),Spine:mn(0,.39,-.008),Chest:mn(0,.485,-.005),UpperArmR:mn(-.095,.56,-.01),ForearmR:mn(-.138,.455,-.016),HandR:mn(-.16,.36,-.006),ThighR:mn(-.062,.305,-.012),ShinR:mn(-.065,.185,-.022),FootR:mn(-.07,.072,-.024)};for(const s of Object.keys(Ue))Ue[s].multiplyScalar(py),s.endsWith("R")&&(Ue[s.slice(0,-1)+"L"]=mn(-Ue[s].x,Ue[s].y,Ue[s].z));const xc=s=>new Pe().setFromEuler(new dn(s[0],s[1],s[2],"YXZ")),es=s=>{const t=new dn().setFromQuaternion(s,"YXZ");return[t.x,t.y,t.z]};function Hu(s,t){const e=s.clone().normalize();let n=t.clone().addScaledVector(e,-t.dot(e));n.lengthSq()<1e-8&&(n=mn(1,0,0).addScaledVector(e,-e.x)),n.normalize();const i=new P().crossVectors(n,e);return new Pe().setFromRotationMatrix(new oe().makeBasis(n,e,i))}function Vu(s,t,e,n){return Hu(e,n).multiply(Hu(s,t).invert())}function my(s,t,e,n,i,r,o,a=null){const l=s.distanceTo(t),c=t.distanceTo(e),h=i.clone().sub(n),u=qt.clamp(h.length(),Math.abs(l-c)+.01,(l+c)*.995),d=h.normalize(),f=(l*l-c*c+u*u)/(2*u),g=Math.sqrt(Math.max(0,l*l-f*f)),x=r.clone().addScaledVector(d,-r.dot(d)).normalize(),p=n.clone().addScaledVector(d,f).addScaledVector(x,g),m=n.clone().addScaledVector(d,u),v=new P().crossVectors(d,x).normalize(),y=t.clone().sub(s).normalize(),_=e.clone().sub(t).normalize(),M=new P().crossVectors(y,o).normalize();let S=Vu(y,M,p.clone().sub(n),v),w=Vu(_,M,m.clone().sub(p),v);if(a){const R=(T,b,C)=>new Pe().setFromUnitVectors(T.clone().applyQuaternion(C),b.clone().normalize()).multiply(C);S=R(y,p.clone().sub(n),a),w=R(_,m.clone().sub(p),S)}return{q1:S,q2:w,mid:p,end:m}}const Io=[{p:0,knee:8,coil:10,lean:4,dip:2,spread:.02,stride:.03,r:[.55,-.8,-.2],rb:[.1,-.6,.8],rf:36,l:[.5,-.8,.3],lb:[-.3,.4,.8],lf:30},{p:.3,knee:18,coil:22,lean:8,dip:4,spread:.035,stride:.05,r:[.68,-.66,-.3],rb:[.1,-.65,.75],rf:44,l:[.48,-.66,.58],lb:[-.4,.5,.75],lf:36},{p:.6,knee:34,coil:40,lean:14,dip:8,spread:.05,stride:.08,r:[.78,-.54,-.32],rb:[.1,-.7,.7],rf:50,l:[.44,-.6,.68],lb:[-.4,.55,.7],lf:42},{p:.9,knee:52,coil:54,lean:19,dip:11,spread:.07,stride:.1,r:[.85,-.45,-.28],rb:[.1,-.7,.7],rf:55,l:[.4,-.55,.75],lb:[-.4,.6,.7],lf:45},{p:1,knee:56,coil:58,lean:21,dip:12,spread:.075,stride:.1,r:[.86,-.42,-.3],rb:[.1,-.7,.7],rf:58,l:[.4,-.53,.76],lb:[-.4,.6,.7],lf:46}];function Zl(s){const t=Ws(s);let e=0;for(;e<Io.length-2&&t>Io[e+1].p;)e++;const n=Io[e],i=Io[e+1],r=Ws((t-n.p)/(i.p-n.p)),o={};for(const a of Object.keys(n))o[a]=Array.isArray(n[a])?n[a].map((l,c)=>gn(l,i[a][c],r)):gn(n[a],i[a],r);return o}function Gu(s,t,e,n,i,r,o){const a=Ue["Forearm"+t].clone().sub(Ue["UpperArm"+t]).normalize(),l=Ue["Hand"+t].clone().sub(Ue["Forearm"+t]).normalize(),c=mn(n[0]*e,n[1],n[2]).normalize().applyQuaternion(o),h=mn(i[0]*e,i[1],i[2]).applyQuaternion(o);h.addScaledVector(c,-h.dot(c)).normalize();const u=r*Mr,d=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(h,Math.sin(u)).normalize(),f=new Pe().setFromUnitVectors(a,c),g=mn(0,0,1).applyQuaternion(f);g.addScaledVector(c,-g.dot(c)).normalize();const x=Math.atan2(new P().crossVectors(g,h).dot(c),g.dot(h));f.premultiply(new Pe().setFromAxisAngle(c,qt.clamp(x*.6,-.9,.9)));const p=new Pe().setFromUnitVectors(l.clone().applyQuaternion(f),d).multiply(f);s["UpperArm"+t]=es(f),s["Forearm"+t]=es(f.clone().invert().multiply(p))}function Jl(s){const t={},e=s.coil*Mr,n=s.lean*Mr,i=s.dip*Mr,r=Ue.ThighL.distanceTo(Ue.ShinL),o=Ue.ShinL.distanceTo(Ue.FootL),a=s.knee*Mr,l=Math.sqrt(r*r+o*o+2*r*o*Math.cos(a)),c=Ue.ThighL.distanceTo(Ue.FootL),h=Math.max(0,c-Math.sqrt(Math.max(.01,l*l-s.stride*s.stride-s.spread*s.spread))),u=mn(s.shiftX||0,-h,s.shiftZ||0);t.offset=u.toArray();const d=[n*.3,-e*.35,0],f=[n*.4,-e*.35,i*.55],g=[n*.3,-e*.3,i*.45];t.Pelvis=d,t.Spine=f,t.Chest=g;const x=xc(d),p=x.clone().multiply(xc(f)),m=p.clone().multiply(xc(g)),v=Ue.Pelvis.clone().add(u),y=Ue.Spine.clone().sub(Ue.Pelvis).applyQuaternion(x).add(v);Ue.Chest.clone().sub(Ue.Spine).applyQuaternion(p).add(y);const _=new Pe().setFromEuler(new dn(.06,0,0,"YXZ")),M=m.clone().invert().multiply(_),S=new Pe().slerp(M,.45);t.Neck=es(S),t.Head=es(S.clone().invert().multiply(M));for(const[R,T]of[["L",1],["R",-1]]){const b=Ue["Thigh"+R].clone().sub(Ue.Pelvis).applyQuaternion(x).add(v),C=Ue["Foot"+R].clone();C.x+=T*s.spread,C.z+=T*s.stride,R==="R"&&s.heel&&(C.y+=s.heel);const D=mn(T*.2,0,1),z=my(Ue["Thigh"+R],Ue["Shin"+R],Ue["Foot"+R],b,C,D,mn(0,0,1));t["Thigh"+R]=es(x.clone().invert().multiply(z.q1)),t["Shin"+R]=es(z.q1.clone().invert().multiply(z.q2));const U=new Pe().setFromEuler(new dn(R==="R"&&s.heel?s.heel*8:0,T*.1,0,"YXZ"));t["Foot"+R]=es(z.q2.clone().invert().multiply(U))}const w=R=>m.clone().invert().multiply(new Pe().slerp(m,R));return Gu(t,"R",-1,s.r,s.rb,s.rf,w(s.rFollow??.6)),Gu(t,"L",1,s.l,s.lb,s.lf,w(s.lFollow??.35)),t.HandR=s.handR||[0,0,0],t.HandL=s.handL||[-.05,0,0],t}const Wu=(s,t,e)=>s.map((n,i)=>gn(n,t[i],e));function Xu(s,t=0){const e=Zl(s);e.shiftZ=-.03*Ws(s),e.handR=[-.1-.08*s,-.15,0];const n=_d((s-.65)/.3);return n>0&&(e.rf+=Math.sin(t*38)*1.2*n,e.coil+=Math.sin(t*31)*.6*n),Jl(e)}function qu(s){const t=Ws(s),e=Zl(s);return e.coil=gn(2,-8,t),e.knee=gn(10,32,t),e.lean=gn(6,16,t),e.dip=gn(2,10,t),e.shiftZ=gn(.01,.05,t),e.r=[.75,-.5,.42],e.rb=[-.3,.15,1],e.rf=gn(35,30,t),e.rFollow=1,e.lFollow=1,e.l=[.6,-.75,.1],e.lb=[-.2,.1,1],e.lf=40,e.handR=[.1,-.3,0],e.heel=.01*t,Jl(e)}function Yu(s){const t=Ws(s),e=Zl(s),n=_d((t-.1)/.8);return e.coil=-gn(6,40,n),e.knee=gn(10,28,n),e.lean=gn(6,18,n),e.dip=gn(0,-5,n),e.shiftZ=gn(.01,.07,n),e.r=Wu([.4,-.75,.52],[.05,-.55,.83],n),e.rb=[-1,.15,.3],e.rf=gn(35,50,n),e.rFollow=1,e.lFollow=1,e.l=Wu([.5,-.85,.05],[.6,-.75,-.3],n),e.lb=[-.1,0,1],e.lf=gn(30,42,n),e.handR=[gn(.3,.22,n),0,0],e.heel=.025*n,Jl(e)}const ju={diameter:.055,thickness:.016};function gy(){const s=new nn(1,28,16),t=s.attributes.position,e=new Float32Array(t.count*3),n=new It(10128508),i=new It(7694944),r=new It(12102554),o=new It;for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),d=Math.atan2(u,c),f=1+.07*Math.sin(d*2+.4)+.04*Math.sin(d*3+1.7),g=Math.sign(h)*Math.pow(Math.abs(h),.8),x=ju.diameter/2;t.setXYZ(l,c*x*f,g*ju.thickness/2+8e-4*c,u*x*.84*f);const p=.5+.5*Math.sin(c*9.1+u*7.3+h*5)*Math.sin(u*13-c*4);o.copy(i).lerp(n,.55+.45*p).lerp(r,Math.max(0,h)*.25),e.set([o.r,o.g,o.b],l*3)}s.setAttribute("color",new He(e,3)),s.computeVertexNormals();const a=new Yt(s,new Be({vertexColors:!0,roughness:.55,metalness:0}));return a.castShadow=!0,a.receiveShadow=!0,a}const Lo=9.8;function xy(s,t){const e=4.5+s*13.5,n=-.06+t*.34;return{speed:e,lift:n}}const Ku=[.72,.9],vl=s=>s>=Ku[0]&&s<=Ku[1];function vy(s,t,e,n,i,r,o=0){const{speed:a,lift:l}=xy(e,n),c=s.clone(),h=t.clone().multiplyScalar(a);h.y=a*l;const u=m=>(m+Math.sqrt(m*m+2*Lo*s.y))/Lo;if(o>0&&u(h.y)*a<o){const m=o/a;h.y=(.5*Lo*m*m-s.y)/m}const d=[c.clone()],f=[],g=1/120;let x=0,p=0;for(;p<8;){if(h.y-=Lo*g,c.addScaledVector(h,g),p+=g,c.y<=0){if(c.y=0,!i(c.x,c.z)){r?.("land",c.clone(),p,0);break}const m=Math.hypot(h.x,h.z),v=Math.atan2(-h.y,m),y=x===0&&o>0?Math.min(v,.22+n*.3):v,_=qt.clamp(1-(y-.14)/.5,0,1);if(m<3.8||_<=.02||x>=16||x===0&&e<.15){r?.("sink",c.clone(),p,m);break}x++,f.push(c.clone()),r?.("skip",c.clone(),p,m);const M=1-Math.min(1,Math.abs(n-.2)/.6),S=.55+.17*_+.12*M+(vl(e)?.035:0);h.x*=S,h.z*=S,h.y=.5+m*.09*(.6+.4*_)}d.push(c.clone())}return{path:d,hits:f,skips:x,time:p}}const oa=s=>1-Math.pow(1-qt.clamp(s,0,1),3);function _y(){return new Ie({uniforms:{uA:{value:0},uC:{value:new It(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`})}function yy(){return new Ie({uniforms:{uA:{value:0},uS:{value:Math.random()*10},uC:{value:new It(.85,.97,1)}},transparent:!0,depthWrite:!1,side:Te,vertexShader:`uniform float uS; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position;
      float a=uv.x*6.2832; float sp=.6+.4*sin(a*9.+uS)*sin(a*5.+uS*2.);
      p.y*=mix(1., sp, uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA, uS; uniform vec3 uC; varying vec2 vUv;
      void main(){ float a=vUv.x*6.2832;
        float streak=.55+.45*sin(a*23.+uS);
        float al = (1.-vUv.y*.75)*streak*smoothstep(0.,.1,vUv.y);
        gl_FragColor=vec4(mix(uC, vec3(1.), vUv.y), al*uA);
        #include <colorspace_fragment>
      }`})}class My{constructor(t){this.scene=t,this.items=[],this.tex=Yr(),this.ringGeo=new Gr(.68,1,72).rotateX(-Math.PI/2),this.dropGeo=new nn(.02,8,6),this.dropMat=new Be({color:14217471,emissive:8368328,emissiveIntensity:.6,roughness:.05,metalness:.2,transparent:!0,opacity:.85}),this.crownGeo=new Oe(1,.5,1,48,4,!0).translate(0,.5,0),this.foamGeo=new fn(1,1).rotateX(-Math.PI/2),this.colGeo=new Oe(.35,1,1,24,4,!0).translate(0,.5,0),this.tint=new It(1,1,1)}add(t,e,n,i=0,r=!1){return t.visible=!1,this.scene.add(t),this.items.push({o:t,t:-i,life:e,f:n,keep:r}),t}ring(t,e,n=0,i=2,r=1){const o=new Yt(this.ringGeo,_y());o.material.uniforms.uC.value.copy(this.tint),o.position.set(t.x,.02,t.z),o.renderOrder=3,this.add(o,i,a=>{const l=.1+e*(1-Math.pow(1-a,2.2));o.scale.set(l,1,l),o.material.uniforms.uA.value=r*Math.pow(1-a,1.3)*Math.min(1,a*10)},n)}crown(t,e,n,i,r,o=0,a=this.crownGeo){const l=new Yt(a,yy());l.material.uniforms.uC.value.copy(this.tint).multiply(new It(.75,.92,1)),l.position.set(t.x,0,t.z),l.renderOrder=4,this.add(l,r,c=>{const h=e+(n-e)*oa(c);l.scale.set(h,i*Math.sin(Math.min(1,c*1.15)*Math.PI)+.001,h),l.material.uniforms.uA.value=.85*(1-c*c)},o)}drops(t,e,n,i,r,o,a=.9,l=1){const c=new Ln(this.dropGeo,this.dropMat,e);c.frustumCulled=!1;const h=Array.from({length:e},()=>{const d=Math.random()*Math.PI*2,f=n*(.3+Math.random());return{v:new P(Math.cos(d)*f+r.x*o*Math.random(),i*(.5+Math.random()*.8),Math.sin(d)*f+r.z*o*Math.random()),s:l*(.5+Math.random())}}),u=new oe;this.add(c,a,d=>{const f=d*a;h.forEach((g,x)=>{const p=g.v.y*f-4.9*f*f,m=p<0?0:g.s*(1-d*d);u.makeScale(m,m*1.5,m).setPosition(t.x+g.v.x*f,Math.max(0,p),t.z+g.v.z*f),c.setMatrixAt(x,u)}),c.instanceMatrix.needsUpdate=!0},0,!0)}mist(t,e,n){const i=new fi(new Pi({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1,opacity:0}));i.position.set(t.x,.15,t.z),this.add(i,n,r=>{i.scale.setScalar(e*(.5+r)),i.position.y=.12+r*.25,i.material.opacity=.45*(1-r)})}splash(t,e,n){const i=1.05+e*.9;this.drops(t,Math.round(22+e*20),.8*i,1.7*i,n,1*e,.7),this.drops(t,10,.35*i,2.2*i,n,.4,.8,.8),this.crown(t,.08,.42*i,.38*i,.5),this.crown(t,.05,.26*i,.55*i,.42,.03),this.crown(t,.12,.6*i,.18*i,.6,.06),this.mist(t,.8*i,.6);const r=new Yt(this.foamGeo,new $e({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1}));r.position.set(t.x,.015,t.z),r.renderOrder=2,this.add(r,1.6,o=>{const a=(.5+.9*oa(o))*i;r.scale.set(a,1,a),r.material.opacity=.9*(1-o)});for(let o=0;o<4;o++)this.ring(t,(1.5-o*.25)*i,o*.16,2.2-o*.2,1-o*.15)}plume(t){this.splash(t,1.1,new P),this.crown(t,.12,.16,1,.8,.08,this.colGeo),this.crown(t,.07,.1,1.3,.7,.12,this.colGeo),this.drops(t,30,.45,3.8,new P,0,1.2,1.1),this.mist(t,1.3,.9);for(let e=0;e<3;e++)this.ring(t,2.4-e*.4,.3+e*.25,2.6)}update(t){this.items=this.items.filter(e=>{if(e.t+=t,e.t<0)return e.o.visible=!1,!0;e.o.visible=!0;const n=e.t/e.life;return n>=1?(this.scene.remove(e.o),e.keep?e.o.dispose():e.o.material.dispose(),!1):(e.f(n),!0)})}clear(){this.update(100)}}function Sy(s){return s>=10?`${s} 跳 · 绝佳！`:s>=6?`${s} 跳 · 漂亮！`:s>=3?`${s} 跳！`:`${s} 跳`}class by{constructor({scene:t,boy:e,island:n,hud:i,audio:r}){Object.assign(this,{scene:t,boy:e,island:n,hud:i,audio:r}),this.state="idle",this.power=0,this.angle=.2,this.aimYaw=0,this.best=Number(localStorage.getItem("island.best")||0),this.fx=new My(t),this.stone=gy(),this.stone.visible=!1,t.add(this.stone),this.glint=new fi(new Pi({map:Yr(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,blending:en,toneMapped:!1})),this.glint.scale.setScalar(.11),this.glint.visible=!1,t.add(this.glint),this.trailN=6;const o=new Oe(1,1,1,6,1,!0).translate(0,.5,0);this.trail=new Ln(o,new $e({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:en,toneMapped:!1,side:Te}),this.trailN),this.trail.frustumCulled=!1,this.trail.visible=!1,t.add(this.trail),this.arcN=18,this.arc=new Ln(new nn(.028,10,8),new $e({color:16773296,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),this.arcN);const a=new Ie({uniforms:{uC:{value:new It(16762976)},uA:{value:.5}},transparent:!0,depthWrite:!1,blending:en,vertexShader:"varying vec2 vU; void main(){ vU=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0,0,0,1); float s=length(instanceMatrix[0].xyz); c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float r=length(vU-.5)*2.; float a=pow(max(0.,1.-r),2.)*uA; gl_FragColor=vec4(uC*a,a); }"});this.arcGlow=new Ln(new fn(.2,.2),a,this.arcN);for(const h of[this.arc,this.arcGlow])h.frustumCulled=!1,h.visible=!1,h.renderOrder=6,t.add(h);this.marker=new fe;const l=new $e({color:16769162,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});this.marker.add(new Yt(new Gr(.3,.38,48).rotateX(-Math.PI/2),l)),this.marker.add(new Yt(new Gr(.1,.15,32).rotateX(-Math.PI/2),l)),this.markerGlow=new Yt(new fn(1.2,1.2).rotateX(-Math.PI/2),new $e({map:this.fx.tex,color:16762976,transparent:!0,opacity:.5,depthWrite:!1,blending:en})),this.marker.add(this.markerGlow),this.marker.visible=!1,t.add(this.marker);const c=n.pierRect;this.pierEnd=c.z1+.35,this.isWater=(h,u)=>n.terrain.at(h,u)<-.01&&!(Math.abs(h)<1.75&&u>c.z0-.1&&u<this.pierEnd),this.forced=!1,i.setBest(this.best)}onPier(){const t=this.boy.position;return this.island.onPier(t.x,t.z)&&t.z>this.pierEnd-4.5}zone(){const t=this.boy.position;if(this.onPier())return new P(0,0,1);if(this.island.onPier(t.x,t.z))return this.forced?new P(0,0,1):null;const e=this.island.seaDirection(t.x,t.z);if(e)return e;if(this.forced){const n=new P(t.x,0,t.z);return n.lengthSq()>.01?n.normalize():new P(0,0,1)}return null}get busy(){return this.state!=="idle"}begin(){if(this.state!=="idle"||this.boy.locked)return!1;const t=this.zone();return t?(this.pier=this.island.onPier(this.boy.position.x,this.boy.position.z),this.baseYaw=Math.atan2(t.x,t.z),this.aimYaw=0,this.angle=.2,this.state="charge",this.t=0,this.power=0,this.boy.yaw=this.baseYaw,this.boy.speed=0,this.boy.override=e=>this.poseFor(e),!0):!1}dir(){const t=this.baseYaw+this.aimYaw;return new P(Math.sin(t),0,Math.cos(t))}origin(){const t=this.dir(),e=new P(-t.z,0,t.x);return this.boy.position.clone().addScaledVector(t,.3).addScaledVector(e,.15).add(new P(0,.55,0))}minDist(t,e){let n=0;for(let i=0;i<14;i+=.1){const r=t.x+e.x*i,o=t.z+e.z*i;if(!this.isWater(r,o))n=i;else if(i>n+1.2)break}if(this.pier){const i=(this.pierEnd+1.8-t.z)/Math.max(.5,e.z);return Math.max(i,n+1.5)}return n>0?n+1:0}run(t){const e=this.origin(),n=this.dir();return vy(e,n,this.power,this.angle,this.isWater,t,this.minDist(e,n))}poseFor(t){const e=this.power;if(this.state==="charge")return ci(t,Xu(e,this.t),oa(this.t*6));if(this.state==="throw"){const n=qt.clamp(this.t/this.throwTime,0,1);return ci(Xu(e,0),qu(e),n*n*(3-2*n))}if(this.state==="fly"){const n=ci(qu(e),Yu(e),oa(this.t/.1));return ci(n,t,qt.smoothstep(this.t,.55,1.3))}return this.state==="done"&&this.sim.time<1.3?ci(Yu(e),t,qt.smoothstep(this.sim.time+this.t,.55,1.3)):t}get throwTime(){return .16-.07*this.power}holdStone(){const t=this.boy.rig.bones.HandR;this.stone.parent!==t&&t.add(this.stone);const e=Fe.child.modelScale;this.stone.scale.setScalar(1/e),this.stone.position.set(-.023,.085,.012),this.stone.rotation.set(0,.3,Math.PI/2),this.stone.visible=!0}freeStone(){this.stone.parent!==this.scene&&this.scene.add(this.stone),this.stone.scale.setScalar(1)}showArc(t){this.arc.visible=this.arcGlow.visible=t,t||(this.marker.visible=!1)}preview(){const t=this.run(),e=t.hits[0];let n=t.path.length-1;e&&(n=t.path.findIndex((a,l)=>l>0&&a.y<=1e-4)),n<1&&(n=t.path.length-1);const i=new oe,r=vl(this.power);this.arc.material.color.set(r?16774856:16769696),this.arcGlow.material.uniforms.uC.value.set(r?16756800:16767120),this.arcGlow.material.uniforms.uA.value=r?.9:.6;const o=this.t*2.5%1;for(let a=0;a<this.arcN;a++){const l=(a+o)/this.arcN,c=l*n,h=Math.floor(c),u=t.path[h].clone().lerp(t.path[Math.min(n,h+1)],c-h),d=.8+l*1.1;i.makeScale(d,d,d).setPosition(u),this.arc.setMatrixAt(a,i),this.arcGlow.setMatrixAt(a,i)}this.arc.instanceMatrix.needsUpdate=this.arcGlow.instanceMatrix.needsUpdate=!0,this.showArc(!0),this.marker.visible=!!e,e&&(this.marker.position.set(e.x,.03,e.z),this.marker.scale.setScalar(1+Math.sin(this.t*8)*.12))}nudgeAim(t,e){if(this.state!=="charge")return;const n=this.pier?.45:.8;this.aimYaw=qt.clamp(this.aimYaw+t,-n,n),this.angle=qt.clamp(this.angle+e,0,1),this.boy.yaw=this.baseYaw+this.aimYaw}release(){this.state==="charge"&&(this.power=Math.max(.08,this.power),this.state="throw",this.t=0,this.showArc(!1),this.hud.setCharge(null))}launch(){this.events=[],this.flyDir=this.dir(),this.sim=this.run((e,n,i,r)=>this.events.push({type:e,p:n,t:i,s:r})),this.state="fly",this.t=0,this.count=0,this.boy.root.updateMatrixWorld(!0),this.handOff=this.stone.parent!==this.scene?this.stone.getWorldPosition(new P).sub(this.sim.path[0]):new P,this.freeStone(),this.stone.position.copy(this.sim.path[0]).add(this.handOff),this.glint.position.copy(this.stone.position);const t=new oe().makeScale(0,0,0);for(let e=0;e<this.trailN;e++)this.trail.setMatrixAt(e,t);this.trail.instanceMatrix.needsUpdate=!0,this.stone.visible=!0,this.trail.visible=!0,this.glint.visible=!0,this.hud.setSkips(0)}update(t,e=0,n=0){if(this.fx.update(t),this.state!=="idle")if(this.t+=t,this.state==="charge"){const i=this.t/1.4%2;this.power=i<1?i:2-i;const r=this.pier?.45:.8;this.aimYaw=qt.clamp(this.aimYaw+e*t*1.2,-r,r),this.angle=qt.clamp(this.angle+n*t*.8,0,1),this.boy.yaw=this.baseYaw+this.aimYaw,this.preview(),this.holdStone(),this.stone.visible=this.t>.12,this.hud.setCharge(this.power,this.angle,vl(this.power))}else if(this.state==="throw")this.holdStone(),this.t>=this.throwTime&&this.launch();else if(this.state==="fly"){const i=Math.min(this.sim.path.length-1,Math.floor(this.t*120)),r=(f,g)=>g.copy(this.sim.path[f]).addScaledVector(this.handOff,1-qt.smoothstep(f/120,0,.12));r(i,this.stone.position),this.stone.rotation.set(.15,this.t*40,0),this.glint.position.copy(this.stone.position);const o=new oe,a=new P,l=new P,c=new P,h=new Pe,u=new P,d=new P(0,1,0);for(let f=0;f<this.trailN;f++){r(Math.max(0,i-f),a),r(Math.max(0,i-f-1),l),c.subVectors(l,a);const g=c.length(),x=g>1e-5?.007*(1-f/this.trailN):0;h.setFromUnitVectors(d,g>1e-5?c.divideScalar(g):d),o.compose(a,h,u.set(x,g,x)),this.trail.setMatrixAt(f,o)}for(this.trail.instanceMatrix.needsUpdate=!0;this.events.length&&this.events[0].t<=this.t;){const f=this.events.shift();f.type==="skip"?(this.count++,this.fx.splash(f.p,qt.clamp(f.s/14,.35,1.2),this.flyDir),this.audio.skip(this.count),this.hud.setSkips(this.count,Sy(this.count),[3,6,10].includes(this.count))):f.type==="sink"&&(this.fx.plume(f.p),this.audio.sink())}this.t>=this.sim.time&&this.finish()}else this.state==="done"&&this.t>1.8&&(this.state="idle",this.boy.override=null,this.hud.setSkips(null))}finish(){this.endPos=this.stone.position.clone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.state="done",this.t=0;const t=this.count,e=t>this.best;e&&(this.best=t,localStorage.setItem("island.best",String(t)),this.hud.setBest(t)),t===0?this.hud.toast("扑通……石子沉下去了"):e?this.hud.pop("新纪录！",!0):t<3&&this.hud.toast("轻轻跳了几下，再试试吧"),(t>=5||e&&t>0)&&this.audio.chime()}cancel(){this.state="idle",this.boy.override=null,this.showArc(!1),this.freeStone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.hud.setCharge(null),this.hud.setSkips(null)}}function vc(s=-.08){const t=s*.5,e={Pelvis:[t,0,0],Spine:[s*.35,0,0],Chest:[s*.15,0,0],Neck:[-s*.45,0,0],Head:[-s*.4+.03,0,0]};return je(e,"Thigh",-1.55-t,0,.08),je(e,"Shin",1.48,0,0),je(e,"Foot",.18,0,0),je(e,"UpperArm",-.12-s,0,-.1),je(e,"Forearm",-.55,0,-.12),je(e,"Hand",.15,0,0),e}function wy(s,t){const e={...s},n=Math.sin(t*1.7),i=(o,a,l=0,c=0)=>{const h=s[o]||[0,0,0];e[o]=[h[0]+a,(h[1]||0)+l,(h[2]||0)+c,h[3]||0]};i("Chest",-n*.02),i("Spine",n*.008),i("Head",n*.01,Math.sin(t*.4)*.1);const r=Math.sin(t*2.1);return i("ShinL",-.12*Math.max(0,r)-.02),i("ShinR",-.12*Math.max(0,-r)-.02),i("FootL",.06*r),i("FootR",-.06*r),e}function $u(){const s={Spine:[.25,0,0],Chest:[.1,0,0],Head:[-.2,0,0]};return s.ThighL=[-1.1,0,.1],s.ShinL=[1.2,0,0],s.ThighR=[-.3,0,-.05],s.ShinR=[.5,0,0],je(s,"UpperArm",-.6,0,.15),je(s,"Forearm",-.4,0,0),s}function Ty(){const s={Spine:[.08,0,0],Head:[-.05,0,0]};return s.ThighL=[-1.5,.7,0,1.35],s.ThighR=[-1.62,-.7,0,-1.35],je(s,"Shin",1.9,0,0),je(s,"Foot",.5,0,0),je(s,"UpperArm",-.4,0,-.05),je(s,"Forearm",-.6,0,0),s}function Ey(){const s={Neck:[.12,0,0],Head:[.08,0,0]};return je(s,"UpperArm",0,0,-.2),je(s,"Forearm",-.15,0,0),je(s,"Thigh",-.04,0,.02),je(s,"Shin",.06,0,0),je(s,"Foot",.75,0,0),s}function Ay(s){const t={Spine:[.05,0,0],Chest:[.04,0,0],Neck:[.1,0,0],Head:[.08,0,0]};return je(t,"Thigh",-s,0,.04),je(t,"Shin",.08,0,0),je(t,"Foot",.3,0,0),je(t,"UpperArm",.05,0,-.05),je(t,"Forearm",-.25,0,0),t}const Es=s=>(s=qt.clamp(s,0,1),s*s*(3-2*s)),Do=s=>s==="Pelvis"||s.startsWith("Thigh"),Zu=new P,_c=s=>s==="Pelvis"||s==="Spine"||s==="Chest";function Ry(s){s.updateMatrixWorld(!0);const t=s.getWorldPosition(new P),e=s.getWorldQuaternion(new Pe),n=new dn().setFromQuaternion(e,"YXZ").y,i=new oe().compose(t,new Pe().setFromAxisAngle(new P(0,1,0),n),new P(1,1,1));return{pos:t,yaw:n,m:i,inv:i.clone().invert(),toWorld:r=>r.clone().applyMatrix4(i)}}class Cy{constructor({boy:t,island:e,cabin:n,hud:i}){this.boy=t,this.island=e,this.cabin=n,this.hud=i,this.active=null,this.items=[],this.build()}build(){const{island:t,cabin:e}=this,n=(i,r,o,a,l,c={})=>{const h=Ry(a),u=new Xo(a,{cell:.01,floor:-1,matrix:h.inv}),d={id:i,label:r,kind:o,obj:a,space:l,f:h,field:u,...c};return this.items.push(d),d};n("bench","坐上长椅","seat",t.bench.holder,"island",{probe:.04,backrest:!0}),n("log","坐在原木上烤火","seat",t.log.holder,"island",{probe:0}),n("lounger","躺上沙滩椅","lounge",t.lounger.holder,"island"),n("chair","坐到书桌前","seat",e.chair,"cabin",{probe:.04,side:e.chairSide??-.5,backrest:!0}),n("bed","上床睡觉","bed",e.bed,"cabin");for(const i of this.items)this.solve(i);this.reset()}stage(t,e){const n=this.boy;n.root.position.copy(t.f.pos),n.root.rotation.set(0,t.f.yaw,0),n.pivot.position.copy(e.pos),n.pivot.rotation.set(e.tilt||0,e.yaw||0,0,"YXZ"),n.setPose(e.pose),n.root.updateMatrixWorld(!0)}localPoints(t,e){return this.boy.rig.points(e,this.boy.hatWorn).map(n=>(n.applyMatrix4(t.f.inv),n))}minY(t){let e=1/0;for(const n of t)e=Math.min(e,n.y);return e}solve(t){const e=this.boy;if(t.kind==="seat"){const n=c=>{let h=-1;for(let u=-.15;u<=.15;u+=.03)h=Math.max(h,t.field.at(u,c));return h},i=n(t.probe);let r=t.probe,o=t.probe;for(let c=t.probe;c<1;c+=.01){const h=n(c);if(Math.abs(h-i)<.05)r=c;else if(c-r>.08)break}for(let c=t.probe;c>-1;c-=.01){const h=n(c);if(h>i+.08)break;if(Math.abs(h-i)<.05)o=c;else if(o-c>.08)break}const a={pos:new P(0,i,0),pose:vc(t.backrest?-.12:.02),yaw:0},l=()=>{this.stage(t,a);const c=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.z+=r+(t.backrest?0:.025)-c.z,this.stage(t,a);const h=this.localPoints(t,Do).filter(u=>u.z<r-.01&&u.z>o);a.pos.y+=i-.004-this.minY(h.length?h:this.localPoints(t,Do)),this.stage(t,a);for(let u=0;u<10&&this.localPoints(t,f=>f.startsWith("Shin")||f.startsWith("Foot")).some(f=>f.z<r+.005&&f.y>i-.08&&f.y<i+.01);u++)a.pos.z+=.01,this.stage(t,a)};if(l(),t.backrest){const c=this.backrestProfile(t,i),h=()=>{let d=1/0;for(const f of this.localPoints(t,g=>g==="Spine"||g==="Chest"||g==="Pelvis")){const g=c(f.y);g!=null&&(d=Math.min(d,f.z-g))}return d};let u=-.12;for(let d=0;d<8;d++){const f=h();if(!isFinite(f)||Math.abs(f-.005)<.006)break;const g=qt.clamp(u-f*2.2,-.3,.05);if(Math.abs(g-u)<1e-4)break;u=g,a.pose=vc(u),l()}t.backGap=h()}this.restHands(t,a),t.seat=a,t.back=o,t.seatY=i,t.front=r,t.approach=t.f.toWorld(t.side?new P(t.side,0,.05):new P(0,0,r+.32)),t.approach.y=(t.space==="cabin"?this.cabin:this.island).getTerrainHeight(t.approach.x,t.approach.z)}else t.kind==="lounge"?this.solveLounge(t):t.kind==="bed"&&this.solveBed(t)}backrestProfile(t,e){const n=new Map,i=new P;return t.obj.updateMatrixWorld(!0),t.obj.traverse(r=>{if(!r.isMesh)return;const o=new oe().multiplyMatrices(t.f.inv,r.matrixWorld),a=r.geometry.attributes.position,l=r.geometry.index,c=l?l.count:a.count,h=new P,u=new P,d=new P,f=(g,x)=>x.fromBufferAttribute(a,l?l.getX(g):g).applyMatrix4(o);for(let g=0;g<c;g+=3){if(f(g,h),f(g+1,u),f(g+2,d),Math.max(h.y,u.y,d.y)<e+.04||Math.min(h.x,u.x,d.x)>.14||Math.max(h.x,u.x,d.x)<-.14)continue;const x=Math.min(12,Math.max(1,Math.ceil(Math.max(h.distanceTo(u),u.distanceTo(d),d.distanceTo(h))/.02)));for(let p=0;p<=x;p++)for(let m=0;m<=x-p;m++){if(i.copy(h).addScaledVector(Zu.copy(u).sub(h),p/x).addScaledVector(Zu.copy(d).sub(h),m/x),Math.abs(i.x)>.14||i.y<e+.04)continue;const v=Math.round(i.y/.02);n.set(v,Math.max(n.get(v)??-1/0,i.z))}}}),r=>{const o=Math.round(r/.02);let a=-1/0;for(let l=-1;l<=1;l++)n.has(o+l)&&(a=Math.max(a,n.get(o+l)));return isFinite(a)?a:null}}restHands(t,e){const n=this.boy.rig,i=new oe;this.stage(t,e),i.copy(this.boy.pivot.matrixWorld).invert();const r=o=>n.bonePos(o).applyMatrix4(i);for(const[o,a]of[["L",1],["R",-1]]){const l=r("Thigh"+o),c=r("Shin"+o),h=l.clone().lerp(c,.75).add(new P(.01*a,.07,.02));let u=null,d=1/0;const f=(v,y,_,M)=>{const S={...e.pose,["UpperArm"+o]:[v,0,y*a],["Forearm"+o]:[_,0,M*a]};n.applyPose(S),this.boy.root.updateMatrixWorld(!0);const w=r("Hand"+o),R=r("Forearm"+o),T=w.distanceToSquared(h)+Math.max(0,.1-R.x*a)**2*4+Math.max(0,R.z-w.z)**2*2;T<d&&(d=T,u=[v,y,_,M])};for(let v=-.7;v<=.2;v+=.15)for(let y=-.3;y<=.1;y+=.1)for(let _=-1.2;_<=-.35;_+=.17)for(const M of[-.35,-.15])f(v,y,_,M);for(const v of[.08,.04]){const y=u;for(let _=0;_<4;_++)for(const M of[-v,v]){const S=[...y];S[_]+=M,f(...S)}}const[g,x,p,m]=u;e.pose["UpperArm"+o]=[g,0,x*a],e.pose["Forearm"+o]=[p,0,m*a],e.pose["Hand"+o]=[.2,0,0]}this.stage(t,e)}solveLounge(t){const e=this.boy,n=x=>{let p=-1;for(const m of[-.1,-.05,0,.05,.1])p=Math.max(p,t.field.at(m,x));return p},i=Fe.lounger.length/1.92,r=.02*i,o=n(r),a=r-.4*i,l=Math.atan2(n(a)-o,r-a),c=-(Math.PI/2-l),h=r+.32*i,u=Math.atan2(o-n(h),h-r),d={pos:new P(0,o,r),tilt:c,pose:Ay(l-u),yaw:0};this.stage(t,d);const f=e.rig.bonePos("Pelvis").applyMatrix4(t.f.inv);d.pos.y+=o+.08-f.y,d.pos.z+=r-f.z,this.stage(t,d);const g=x=>{let p=1/0;for(const m of this.localPoints(t,x)){const v=n(m.z);v>0&&(p=Math.min(p,m.y-v))}return p};d.pos.y-=g(x=>_c(x))+.005,this.stage(t,d);for(let x=0;x<15;x++){const p=g(m=>m==="Head");if(Math.abs(p)<.006)break;d.pose.Neck[0]=qt.clamp(d.pose.Neck[0]-p*3,-.1,.3),this.stage(t,d)}for(let x=0;x<15;x++){const p=g(v=>v.startsWith("Shin")||v.startsWith("Foot"));if(Math.abs(p)<.006)break;const m=qt.clamp(d.pose.ThighL[0]+p*2.5,-1.2,.1);d.pose.ThighL[0]=m,d.pose.ThighR[0]=m,this.stage(t,d)}t.seat=d,t.approach=t.f.toWorld(new P(Fe.lounger.width/2+.3,0,.2)),t.approach.y=this.island.getTerrainHeight(t.approach.x,t.approach.z)}solveBed(t){const e=this.boy,n=Fe.bed,i=n.mattressTop;e.setBarefoot(!0),e.setHatWorn(!1);const r=n.width/2-.04,o=this.cabin.bedSide||1,a={pos:new P(o*(r-.1),i,.15),yaw:o*Math.PI/2,pose:vc(.02)};this.stage(t,a);const l=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.x+=o*(r+.05)-l.x,this.stage(t,a),a.pos.y+=i-this.minY(this.localPoints(t,Do).filter(O=>O.x*o<r-.01)),this.stage(t,a),this.restHands(t,a);const c={pos:new P(0,i,-.05),yaw:0,pose:Ty()};this.stage(t,c),c.pos.y+=i-this.minY(this.localPoints(t,O=>Do(O)||O.startsWith("Shin")||O.startsWith("Foot")));const h=this.cabin.pillow,u=h.position.z,d={pos:new P(0,i,0),tilt:-Math.PI/2,yaw:0,pose:Ey()};this.stage(t,d);const f=e.rig.bonePos("Head").applyMatrix4(t.f.inv);d.pos.z+=u+.1-f.z,this.stage(t,d),d.pos.y+=i-this.minY(this.localPoints(t,_c))-.01,this.stage(t,d),d.pose.Neck=[.3,0,0],d.pose.Head=[.1,0,0],d.tilt=-Math.PI/2+.03,this.stage(t,d),d.pos.y+=i-.02-this.minY(this.localPoints(t,_c)),this.stage(t,d);const g=this.localPoints(t,O=>O==="Head"),x=this.minY(g);let p=0,m=0;for(const O of g)O.y<x+.02&&(p+=O.z,m++);p/=m;const v=i-.02,y=x+.018;t.pillowRest={y:h.position.y,z:u,s:1},t.pillowPressed={y:(v+y)/2,z:p,s:(y-v)/.13};for(let O=0;O<15;O++){const k=this.minY(this.localPoints(t,F=>F.startsWith("Shin")||F.startsWith("Foot")))-(i-.005);if(Math.abs(k)<.005)break;d.pose.ThighL[0]+=k*2.5,d.pose.ThighR[0]+=k*2.5,this.stage(t,d)}t.edge=a,t.cross=c,t.seat=d;const _=this.localPoints(t,O=>O!=="Head"&&O!=="Neck"&&O!=="Root"),S=e.rig.bonePos("Chest").applyMatrix4(t.f.inv).z+.02,w=n.length/2-.08,R=.02,T=-.5,b=51,C=Math.ceil((w-S)/R)+1,D=new Float32Array(b*C);for(const O of _){const k=Math.round((O.x-T)/R),F=Math.round((O.z-S)/R);k<0||F<0||k>=b||F>=C||(D[F*b+k]=Math.max(D[F*b+k],O.y+.03))}const z=new Float32Array(b*C),U=i+.04;for(let O=0;O<C;O++)for(let k=0;k<b;k++){let F=U;for(let X=-9;X<=9;X++)for(let $=-9;$<=9;$++){const J=k+$,Mt=O+X;if(J<0||Mt<0||J>=b||Mt>=C)continue;const vt=D[Mt*b+J];vt&&(F=Math.max(F,vt+.02-Math.max(0,Math.hypot($,X)-2)*.012))}z[O*b+k]=F}let H=z;for(let O=0;O<8;O++){const k=new Float32Array(b*C);for(let F=0;F<C;F++)for(let X=0;X<b;X++){let $=0,J=0;for(let Mt=-2;Mt<=2;Mt++)for(let vt=-2;vt<=2;vt++){const bt=X+vt,Dt=F+Mt;bt<0||Dt<0||bt>=b||Dt>=C||($+=H[Dt*b+bt],J++)}k[F*b+X]=O<7?Math.max($/J,D[F*b+X]+.01):Math.max($/J,D[F*b+X])}H=k}t.quilt={z0:S,z1:w,at:(O,k)=>{const F=qt.clamp((O-T)/R,0,b-1.001),X=qt.clamp((k-S)/R,0,C-1.001),$=Math.floor(F),J=Math.floor(X),Mt=F-$,vt=X-J,bt=J*b+$,Dt=(H[bt]*(1-Mt)+H[bt+1]*Mt)*(1-vt)+(H[bt+b]*(1-Mt)+H[bt+b+1]*Mt)*vt;return Math.max(Dt,D[Math.round(X)*b+Math.round(F)])}},t.approach=t.f.toWorld(new P(o*(n.width/2+.3),0,.15)),e.setHatWorn(!0),e.setBarefoot(!1)}reset(){this.active=null,this.undress(!1),this.boy.setEyesClosed(!1);const t=this.items.find(e=>e.kind==="bed");t?.pillowRest&&this.sleep(t,!1),this.cabin.foldQuilt(),this.boy.locked=!1}undress(t){const e=this.boy,n=this.cabin;e.setBarefoot(t),e.setHatWorn(!t),e.sandals.visible=t,e.hatProp.visible=t,t&&(e.sandals.position.copy(n.sandalAnchor),e.sandals.rotation.set(0,(n.yaw||0)+(n.bedSide||1)*Math.PI/2+.2,0),e.hatProp.position.copy(n.hatAnchor),e.hatProp.rotation.set(0,(n.yaw||0)+.4,0))}nearest(t){let e=null,n=1.1;for(const i of this.items){if(i.space!==t||Math.abs(i.approach.y-this.boy.position.y)>.6)continue;const r=Math.hypot(i.approach.x-this.boy.position.x,i.approach.z-this.boy.position.z);r<n&&(n=r,e=i)}return e}standStage(t){const e=t.approach.clone().applyMatrix4(t.f.inv),n=t.side?t.side<0?Math.PI/2:-Math.PI/2:t.kind==="seat"?0:t.kind==="bed"?(this.cabin.bedSide||1)*Math.PI/2:-Math.PI/2;return{pos:e,yaw:n,tilt:0,pose:ra(0)}}sequence(t){const e=this.standStage(t),n=(i,r,o)=>({pos:i.pos.clone().lerp(r.pos,.55).add(new P(0,.06,0)),yaw:r.yaw,tilt:(r.tilt||0)*.3,pose:o});return t.kind==="bed"?[{s:e,t:0},{s:e,t:.8,on:()=>this.undress(!0),off:()=>this.undress(!1)},{s:n(e,t.edge,$u()),t:.6},{s:t.edge,t:.6},{s:t.cross,t:.9},{s:t.seat,t:1},{s:t.seat,t:.6,on:()=>this.sleep(t,!0),off:()=>this.sleep(t,!1)}]:[{s:e,t:0},{s:n(e,t.seat,$u()),t:.55},{s:t.seat,t:.65}]}sleep(t,e){this.boy.setEyesClosed(e);const n=e?t.pillowPressed:t.pillowRest;this.cabin.pillow.position.y=n.y,this.cabin.pillow.position.z=n.z,this.cabin.pillow.scale.y=n.s,e?this.cabin.drapeQuilt(t.quilt.at,t.quilt.z0,t.quilt.z1):this.cabin.foldQuilt()}enter(t,e=!1){this.boy.locked=!0,this.boy.speed=0;const n=this.sequence(t);if(this.active={it:t,seq:n,i:0,t:0,dir:1},!e){const i={pos:this.boy.position.clone().applyMatrix4(t.f.inv),yaw:this.boy.yaw-t.f.yaw,tilt:0,pose:this.boy.pose};this.active.walk={from:i,t:0,d:Math.max(.25,i.pos.distanceTo(n[0].s.pos)/1.2)}}if(e){for(const i of n)i.on?.();this.active.i=n.length-1,this.stage(t,n[n.length-1].s)}}exit(){this.active&&this.active.dir===1&&this.active.i===this.active.seq.length-1&&(this.active.dir=-1)}toggle(t){if(this.active)return this.exit();const e=this.nearest(t);e&&this.enter(e)}update(t){const e=this.active;if(!e)return;const{seq:n,it:i}=e;if(e.walk){e.walk.t+=t/e.walk.d;const r=e.walk,o=n[0].s,a=Math.min(1,r.t),l=Math.hypot(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z);if(l>.15){const c=Math.atan2(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z),h=(m,v,y)=>{const _=Math.atan2(Math.sin(v-m),Math.cos(v-m));return m+_*y},u=a<.7?h(r.from.yaw,c,Es(a/.25)):h(c,o.yaw,Es((a-.7)/.3)),d=Math.sin(Math.min(1,a/.85)*Math.PI),f=r.from.pos.clone().lerp(o.pos,Es(a/.85)),g=i.space==="cabin"?this.cabin:this.island,x=i.f.toWorld(f);f.y=g.getTerrainHeight(x.x,x.z)-i.f.pos.y;const p=ci(ra(0),Kl(a*l/.34%1,.34,Math.max(.01,d)),Math.min(1,d*2));this.stage(i,{pos:f,yaw:u,tilt:0,pose:p})}else this.lerpStage(i,r.from,o,Es(a));e.walk.t>=1&&(e.walk=null);return}if(e.dir===1&&e.i<n.length-1){const r=n[e.i].s,o=n[e.i+1];e.t+=t/o.t,this.lerpStage(i,r,o.s,Es(e.t)),e.t>=1&&(o.on?.(),e.i++,e.t=0)}else if(e.dir===-1){const r=n[e.i],o=n[e.i-1].s;if(e.t===0&&r.off?.(),e.t+=t/r.t,this.lerpStage(i,r.s,o,Es(e.t)),e.t>=1&&(e.i--,e.t=0,e.i===0)){const a=n[0].s;this.reset(),this.boy.place(i.approach.x,i.approach.y,i.approach.z,i.f.yaw+a.yaw)}}else{const r=n[e.i].s;e.rest=(e.rest||0)+t;const o=Math.sin(e.rest*1.1)*.015,a=r.pose.Chest||[0,0,0],l=i.kind==="seat"?wy(r.pose,e.rest):{...r.pose,Chest:[a[0]+o,a[1]||0,a[2]||0,a[3]||0]};this.stage(i,{...r,pose:l})}}lerpStage(t,e,n,i){let r=(n.yaw||0)-(e.yaw||0);r=Math.atan2(Math.sin(r),Math.cos(r)),this.stage(t,{pos:e.pos.clone().lerp(n.pos,i),yaw:(e.yaw||0)+r*i,tilt:(e.tilt||0)+((n.tilt||0)-(e.tilt||0))*i,pose:ci(e.pose,n.pose,i)})}focus(){return this.boy.rig.bonePos("Chest")}get(t){return this.items.find(e=>e.id===t)}}class Py{constructor(){this.ctx=null,this.muted=!1,this.seaLevel=1,this.fireLevel=0}init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let c=0;c<n;c++)i[c]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=this.noise,r.loop=!0;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=520,this.sea=e.createGain(),this.sea.gain.value=.12;const a=e.createOscillator();a.frequency.value=.11;const l=e.createGain();l.gain.value=.07,a.connect(l).connect(this.sea.gain),this.seaOut=e.createGain(),r.connect(o).connect(this.sea).connect(this.seaOut).connect(this.master),r.start(),a.start()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}burst(t,e,n,i="bandpass",r=1){const o=this.ctx;if(!o||this.muted)return;const a=o.createBufferSource();a.buffer=this.noise;const l=o.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=r;const c=o.createGain(),h=o.currentTime;c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+e),a.connect(l).connect(c).connect(this.master),a.start(h,Math.random()),a.stop(h+e+.02)}tone(t,e,n,i,r=0){const o=this.ctx;if(!o||this.muted)return;const a=o.createOscillator(),l=o.createGain(),c=o.currentTime+r;a.type="sine",a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+n),a.connect(l).connect(this.master),a.start(c),a.stop(c+n+.02)}skip(t){this.tone(500+t*45,1100+t*50,.09,.12),this.burst(1800,.18,.12,"bandpass",.8)}sink(){this.tone(320,120,.25,.14),this.burst(700,.5,.18,"lowpass")}step(t){this.burst(t?420:900,t?.07:.1,t?.08:.035,t?"bandpass":"lowpass",t?3:1)}chime(){[660,880,1100].forEach((t,e)=>this.tone(t,t,.5,.06,e*.09))}update(t,e,n){this.ctx&&(this.seaOut.gain.value+=(e-this.seaOut.gain.value)*Math.min(1,t*2),n>.02&&Math.random()<t*9*n&&this.burst(1500+Math.random()*2500,.03,.05*n,"highpass"))}}const yn=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n};class Iy{constructor({times:t,onTime:e,onMute:n,onAction:i,onSkipToggle:r,onThrowStart:o,onThrowEnd:a}){this.root=yn("div","hud"),this.title=yn("div","title panel",'<h1>海岛打水漂</h1><p class="best"></p>'),this.best=this.title.querySelector(".best");const l=yn("div","tools panel");this.timeBtns={};for(const[f,g]of Object.entries(t)){const x=yn("button","",g.label);x.onclick=()=>{e(f),this.setTime(f),x.blur()},this.timeBtns[f]=x,l.append(x)}this.skipBtn=yn("button","","打水漂"),this.skipBtn.onclick=()=>{this.skipBtn.classList.toggle("on",r()),this.skipBtn.blur()},this.muteBtn=yn("button","","声音");let c=!1;this.muteBtn.onclick=()=>{c=!c,n(c),this.muteBtn.textContent=c?"静音":"声音",this.muteBtn.blur()},l.append(this.skipBtn,this.muteBtn);const h=yn("div","bottom");this.charge=yn("div","charge panel hidden",'<div class="charge-top"><span></span><b></b></div><div class="bar"><em class="sweet"></em><i></i></div><div class="charge-hint"></div>'),this.prompt=yn("div","prompt panel hidden"),this.prompt.onclick=()=>i(),h.append(this.charge,this.prompt),this.skips=yn("div","skips hidden"),this.pops=yn("div","pops"),this.toastEl=yn("div","toast panel hidden"),this.help=yn("div","help panel",'WASD 移动 · Shift 跑步 · 空格 跳跃 · E 互动 · 长按F/投掷 打水漂<br><span class="help-sub">拖动 环视 · 滚轮 缩放 · 水边按住鼠标左键也可蓄力</span>'),this.throwBtn=yn("button","desk-throw hidden","投掷");let u=null;this.throwBtn.addEventListener("pointerdown",f=>{f.preventDefault(),u=f.pointerId,this.throwBtn.setPointerCapture(f.pointerId),o?.()});const d=f=>{u===null||f.pointerId!==u||(u=null,a?.())};this.throwBtn.addEventListener("pointerup",d),this.throwBtn.addEventListener("pointercancel",d),this.throwBtn.addEventListener("lostpointercapture",d),this.root.append(this.title,l,h,this.skips,this.pops,this.toastEl,this.help,this.throwBtn),this.fade=yn("div","fade"),document.body.append(this.root,this.fade)}setTime(t){for(const[e,n]of Object.entries(this.timeBtns))n.classList.toggle("on",e===t)}setThrow(t,e){this.throwBtn.classList.toggle("hidden",!t),this.throwBtn.classList.toggle("down",!!e)}setBest(t){this.best.textContent=`最高纪录 ${t} 次`}setPrompt(t,e){const n=e?`<kbd>${t}</kbd>${e}`:"";n!==this._p&&(this._p=n,this.prompt.innerHTML=n,this.prompt.classList.toggle("hidden",!e))}setCharge(t,e=0,n=!1){this.charge.classList.toggle("hidden",t==null),t!=null&&(this.charge.querySelector("span").textContent=`力度 ${Math.round(t*100)}% · 角度 ${Math.round(e*100)}%`,this.charge.querySelector("b").textContent=n?"最佳！":"",this.charge.classList.toggle("in-sweet",n),this.charge.querySelector("i").style.width=`${t*100}%`,this.charge.querySelector(".charge-hint").textContent=document.body.classList.contains("touch")?"拖动投掷键或摇杆瞄准 · 松手投出":"A/D 瞄准 · W/S 调角 · 松开投掷")}setSkips(t,e,n=!1){if(this.skips.classList.toggle("hidden",t==null||t===0),!t)return;const i=(e||"").replace(/^\d+ 跳/,"");this.skips.innerHTML=`${t}<small>跳${i}</small>`,this.skips.classList.toggle("great",t>=6),this.skips.classList.toggle("superb",t>=10),this.skips.classList.toggle("cheer",n);const r=n?[{transform:"translate(-50%, 18px) scale(.7)",opacity:.4},{transform:"translate(-50%, -8px) scale(1.3)",opacity:1,offset:.3},{transform:"translate(-50%, 0) scale(1)",opacity:1}]:[{transform:"translateX(-50%) scale(1.25)"},{transform:"translateX(-50%) scale(1)"}];this.skips.animate(r,{duration:n?700:260,easing:"ease-out"})}pop(t,e=!1){e||this.pops.querySelectorAll(".pop:not(.big)").forEach(i=>i.remove());const n=yn("div","pop"+(e?" big":""),t);this.pops.append(n),setTimeout(()=>n.remove(),1600)}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),clearTimeout(this._tt),this._tt=setTimeout(()=>this.toastEl.classList.add("hidden"),2200)}setFade(t){this.fade.style.opacity=t?1:0}}function Ly(s){const{boy:t,island:e,cabin:n,furniture:i,skip:r,orbit:o,ocean:a,hud:l}=s,c=(M,S,w)=>new P(M,S,w);function h(M="island"){r.cancel(),r.fx.clear(),s.prints.clear(),s.dust.clear(),t.speed=0,t.gaitAmt=0,t.jog=0,i.reset(),o.fixed=null,s.camera.fov=s.camera.aspect<1?68:50,s.camera.updateProjectionMatrix(),s.setSpace(M),s.setTime("morning"),l.toastEl.classList.add("hidden"),l.pops.replaceChildren(),t.setPose(ra(0))}function u(M,S){o.fixed={pos:M,look:S},o.follow(S,0,!0)}function d(M=2){for(let S=0;S<M;S++)s.step(1/60);s.render()}function f(M){const S=i.get(M);return i.enter(S,!0),S}function g(M,S,w,R,T,b){t.place(M,e.getTerrainHeight(M,S),S,Math.atan2(w,R));const C=c(w,0,R).normalize();for(let D=0;D<T;D++)s.time+=1/60,t.update(1/60,C,e,b),s.prints.update(s.time),s.dust.update(1/60);return a.update(s.time,x(),t.position),C}const x=()=>s.camera,p=(M,S,w,R=!1)=>{for(let T=0;T<w;T++){const b=c(M-t.position.x,0,S-t.position.z);if(b.length()<.05)break;t.update(1/60,b.normalize(),e,R)}},m=c(0,1,0),v=(M,S,w)=>t.position.clone().add(c(M,S,w).applyAxisAngle(m,t.yaw));function y(M,S=1.2){h();const w=e.pierRect.z1-S;t.place(0,e.getTerrainHeight(0,w),w,0),r.begin(),r.t=M*1.4,s.step(0),r.showArc(!1),l.setCharge(null)}const _={v9_beach(){h(),t.place(-2.6,e.getTerrainHeight(-2.6,8.4),8.4,.6),s.time=4.6,u(c(-9.6,2.4,5.6),c(-1.2,1.3,11.6)),d(),l.setPrompt(null)},v9_chair(){h();const M=e.lounger;t.place(0,e.getTerrainHeight(0,4),4,0),s.time=5;const S=e.terrain.at(M.x,M.z),w=c(M.x-2.3,0,M.z+1.3);w.y=e.terrain.at(w.x,w.z)+1.15,u(w,c(M.x+.3,S+.4,M.z-.2)),d(),l.setPrompt(null)},v9_cabin(){h();const M=e.cabinLocal(-1.9,0,4.4);t.place(M.x,e.getTerrainHeight(M.x,M.z),M.z,n.yaw+.5),s.time=6;const S=e.cabinLocal(-3,0,8.4);S.y=Math.max(e.terrain.at(S.x,S.z),0)+1.9,u(S,e.cabinLocal(.3,1.2,1.4)),d(),l.setPrompt(null)},v9_dusk(){h(),s.setTime("dusk"),t.place(-1.5,e.getTerrainHeight(-1.5,8),8,-1.4),s.time=7,s.camera.fov=58,s.camera.updateProjectionMatrix(),u(c(15.5,6,17.5),c(-1.5,2.6,3)),d(),l.setPrompt(null)},v9_pier(){h();const M=e.pierRect.z1-1.6;t.place(-.25,e.getTerrainHeight(-.25,M),M,-2.5),s.time=3.4,u(c(-2.2,1.5,M-3.2),c(.4,.8,M+.5)),d(),l.setPrompt(null)},v8_throw(){_.v7_throw()},v8_noon(){_.v8_beach(),s.setTime("noon"),s.render()},v8_dusk(){_.v8_beach(),s.setTime("dusk"),s.render()},v8_throw30(){y(.3);const M=t.rig.bonePos("Chest").add(c(0,.08,0));u(M.clone().add(v(-.85,.12,.45).sub(t.position)),M),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_throwback(){y(.9);const M=t.rig.bonePos("Chest");u(M.clone().add(v(.9,.5,-1.4).sub(t.position)),M),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v8_beach(){h(),t.place(-3.2,e.getTerrainHeight(-3.2,8.6),8.6,.4),s.time=4.2,u(c(-9.8,2.6,6.2),c(-1.5,1,12)),d(),l.setPrompt(null)},v8_chair(){h();const M=e.lounger;t.place(0,e.getTerrainHeight(0,6),6,0),s.time=5;const S=e.terrain.at(M.x,M.z),w=c(M.x-2.8,0,M.z-.9);w.y=e.terrain.at(w.x,w.z)+1.45,u(w,c(M.x+2,S+.45,M.z+1.7)),d(),l.setPrompt(null)},v8_cabin(){h();const M=e.cabinLocal(-1.2,0,4.6);t.place(M.x,e.getTerrainHeight(M.x,M.z),M.z,n.yaw+.4),s.time=6;const S=e.cabinLocal(-4,0,7.8);S.y=Math.max(e.terrain.at(S.x,S.z),0)+2,u(S,e.cabinLocal(.3,1.5,.8)),d(),l.setPrompt(null)},v7_walk(){h();const M=g(-6.6,8.7,1,0,45,!0);for(let w=0;w<80&&Math.abs(t.phase-.02)>.02;w++)s.time+=1/120,t.update(1/120,M,e,!0),s.prints.update(s.time);s.dust.clear();const S=t.rig.bonePos("Chest").add(c(0,.06,0));u(S.clone().add(v(-.95,.18,.35).sub(t.position)),S),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_wide(){h();const M=e.pierRect.z1-1.6;t.place(0,e.getTerrainHeight(0,M),M,0),t.jump();for(let w=0;w<18;w++)t.update(1/60,c(0,0,0),e,!1);const S=t.rig.bonePos("Chest").add(c(0,.08,0));u(S.clone().add(v(-.6,.1,.85).sub(t.position)),S),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v7_cabin(){_.v5_head()},v7_throw(){y(.9);const M=t.rig.bonePos("Chest").add(c(0,.08,0));u(M.clone().add(v(-.85,.12,.45).sub(t.position)),M),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_head(){h("cabin");const M=f("bed");i.sleep(M,!1),i.active.i=3,i.active.t=0,i.stage(M,M.edge),d(1),i.stage(M,M.edge),t.root.updateMatrixWorld(!0);const S=t.rig.bonePos("Head").add(c(0,.1,0)),w=t.root.rotation.y+t.pivot.rotation.y+1.15;u(S.clone().add(c(Math.sin(w)*.85,.06,Math.cos(w)*.85)),S),s.render(),l.setPrompt(null)},v5_pier(){h();const M=e.pierPosts[e.pierPosts.length-2];t.place(0,e.getTerrainHeight(0,M.z),M.z,Math.sign(M.x)*Math.PI/2);for(let w=0;w<120;w++)t.update(1/60,c(Math.sign(M.x),0,0),e,!1);for(let w=0;w<40;w++)t.update(1/60,c(0,0,0),e,!1);const S=t.position.clone().lerp(c(M.x,t.position.y,M.z),.4).add(c(0,.45,0));u(S.clone().add(c(-Math.sign(M.x)*.4,.45,-1.6)),S),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_low(){y(.25),u(v(-1.45,.7,.45),v(-.05,.48,-.03)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_high(){y(.9),u(v(-1.3,.68,.42),v(-.1,.5,-.06)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_follow(){h(),t.place(-6.5,e.getTerrainHeight(-6.5,9.6),9.6,0);const M=r.forced;for(r.forced=!0,r.begin(),r.forced=M,r.t=.85*1.4,s.step(0),r.release();r.state==="throw";)s.step(1/120);for(;r.t<.1;)s.step(1/120);l.setSkips(null),u(v(-2,1.15,1.25),v(-.1,.42,.85)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_porch(){h();const M=e.cabinLocal(.19,0,3.9),S=e.cabinLocal(.19,0,2);t.place(M.x,e.getTerrainHeight(M.x,M.z),M.z,n.yaw+Math.PI),p(S.x,S.z,240);for(let w=0;w<40;w++)t.update(1/60,c(0,0,0),e,!1);t.place(t.position.x,t.position.y,t.position.z,n.yaw+.3);for(let w=0;w<30;w++)t.update(1/60,c(0,0,0),e,!1);u(e.cabinLocal(1.6,2.3,6.4),e.cabinLocal(.1,1.2,2.1)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_jump(){h();const M=e.log,S=M.x,w=M.z,R=S+Math.sin(M.yaw)*.75,T=w+Math.cos(M.yaw)*.75;t.place(R,e.getTerrainHeight(R,T),T,M.yaw+Math.PI),t.speed=1,t.jump();for(let C=0;C<100;C++){const D=c(S-t.position.x,0,w-t.position.z);t.update(1/60,D.length()>.05?D.normalize():c(0,0,0),e,!1)}t.place(t.position.x,t.position.y,t.position.z,M.yaw+.5);for(let C=0;C<30;C++)t.update(1/60,c(0,0,0),e,!1);const b=t.position.clone();u(b.clone().add(c(.9,.75,2.3)),b.clone().add(c(0,.3,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v4_inside(){h("cabin");const M=n.toWorld(c(.05,0,1.25));t.place(M.x,M.y,M.z,n.yaw+.7),s.camera.fov=60,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.4,.6)),n.toWorld(c(.6,1.2,1.87))),d(),l.setPrompt(null)},v4_outside(){h(),s.camera.fov=55,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-3,1.8,.6)),n.toWorld(c(0,.7,-.6))),d(),l.setPrompt(null)},v4_lighthouse(){h("lighthouse");const M=e.gallery,S=M.at(1.25,.6);t.place(S.x,S.y,S.z,M.doorYaw+.6);const w=M.at(3.6,1.5);w.y+=1.7;const R=S.clone().add(c(.6,.2,1.2));u(w,R),d(),l.setPrompt(null)},v4_grass(){h();const M=e.terrain;u(c(1.2,M.at(1.2,2.6)+.75,2.6),c(3.2,M.at(3.2,4.6)-.2,4.8)),d(),l.setPrompt(null)},v4_walk(){h();const M=g(-6.4,8.6,1,0,60,!1);for(let w=0;w<80&&Math.abs(t.phase-.04)>.015;w++)s.time+=1/120,t.update(1/120,M,e,!1),s.prints.update(s.time);const S=t.position.clone();u(S.clone().add(c(.7,.65,1.7)),S.clone().add(c(0,.55,0))),a.update(s.time,s.camera,S),s.render(),l.setPrompt(null)},v3_shore(){h(),t.place(0,e.getTerrainHeight(0,6),6,0),s.time=3.1,u(c(-6.2,2.3,5.4),c(-9.6,0,8.6)),d(1),l.setPrompt(null)},v3_run(){h();const M=g(-6.6,8.7,1,0,45,!0);for(let w=0;w<40&&(t.phase+.5)%.5>.04;w++)s.time+=1/120,t.update(1/120,M,e,!0),s.dust.update(1/120),s.prints.update(s.time);const S=t.position.clone();u(S.clone().add(c(.45,.7,1.75)),S.clone().add(c(-.15,.52,0))),a.update(s.time,s.camera,S),s.render(),l.setPrompt(null)},v3_jump(){h();const M=-7,S=8.6;t.place(M,e.getTerrainHeight(M,S),S,.9),t.jump();for(let R=0;R<17;R++)t.update(1/60,c(0,0,0),e,!1);const w=t.position.clone();u(c(w.x+2.3,t.groundY+1.05,w.z+.9),c(w.x,t.groundY+.95,w.z)),a.update(s.time,s.camera,w),s.render(),l.setPrompt(null)},v3_bench(){h();const M=f("bench");u(M.f.toWorld(c(.85,.8,1.55)),M.f.toWorld(c(0,.48,0))),d(),l.setPrompt(null)},v3_cabin(){h("cabin"),s.camera.fov=78,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.8,-1.6)),n.toWorld(c(-.8,1.4,1.6))),d(),l.setPrompt(null)},dusk_overview(){h(),s.setTime("dusk");const M=i.get("log");t.place(M.approach.x+.2,e.getTerrainHeight(M.approach.x+.2,M.approach.z+1.2),M.approach.z+1.2,.6),u(c(17,7.2,19),c(-2.5,3.4,.5)),s.time=3.2,d(),s.atmo.beacon.rotation.y=1.1,s.render(),l.setPrompt(null)},skip_charge(){h();const M=e.pierRect.z1-.6;for(t.place(0,e.getTerrainHeight(0,M),M,0),r.begin();r.power<.8;)s.step(1/60);u(c(-2.3,t.position.y+1.45,M-1.6),c(.1,.55,M+2.6)),s.step(0),s.render()},skip_splash(){h();const M=e.pierRect.z1-.6;t.place(0,e.getTerrainHeight(0,M),M,0),r.begin(),r.power=.8,r.angle=.2,r.release(),r.launch();const S=r.events.filter(b=>b.type==="skip"),w=S[5].t+(S[6].t-S[5].t)*.6;for(;r.t<w;)s.step(1/120);const R=S[5].p,T=S[4].p;u(c(T.x-3,1.8,T.z-2.2),c(R.x-.1,.25,R.z-.9)),s.render()},cabin_cozy(){h("cabin"),f("bed"),s.camera.fov=64,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-.5,1.9,1.6)),n.toWorld(c(.6,.7,-1))),d()},cabin_paintings(){h("cabin"),f("bed"),s.camera.fov=66,s.camera.updateProjectionMatrix(),u(n.toWorld(c(0,1.6,1.6)),n.toWorld(c(0,1.2,-1.2))),d(),l.setPrompt(null)},footprints_fireflies(){h(),s.setTime("dusk");const M=-6.2,S=9;t.place(M,e.getTerrainHeight(M,S),S,Math.atan2(-.3,-.95));const w=c(-.3,0,-.95).normalize();for(let T=0;T<150;T++)s.time+=1/60,t.update(1/60,w,e,!1),s.prints.update(s.time);const R=t.position.clone();u(R.clone().add(c(-1.6,1.6,2.6)),R.clone().add(c(.3,.5,-.4))),d(1),l.setPrompt(null)},overview(){h(),t.place(.4,e.getTerrainHeight(.4,9),9,.3),u(c(14,7.5,25),c(0,2.6,1)),d()},skipping(){h();const M=e.pierRect.z1-.35;t.place(0,e.getTerrainHeight(0,M),M,0),r.begin(),r.power=.6,r.angle=.2,r.release(),r.launch();const S=r.events.filter(T=>T.type==="skip"),w=S[2].t+.08;for(;r.t<w;)s.step(1/60);const R=S[1].p;u(c(-1.6,t.position.y+1.7,M-2.8),c(.15,.3,(M+R.z)/2+.3)),s.render()},barefoot_closeup(){h("cabin");const M=i.get("bed");for(t.place(M.approach.x,M.approach.y,M.approach.z,M.f.yaw+Math.PI/2),i.enter(M);i.active.i<1;)i.update(1/60);i.active.t=0;const w=M.approach.clone().clone().lerp(n.sandalAnchor,.5);u(w.clone().add(c(.75*n.bedSide,.38,.55).applyAxisAngle(c(0,1,0),n.yaw)),w.clone().add(c(0,.06,0))),d()},bed_sleep_closeup(){h("cabin"),f("bed");const M=c(0,1,0),S=t.rig.bonePos("Head").add(c(0,.1,-.08).applyAxisAngle(M,n.yaw));u(S.clone().add(c(.18,.62,.32).applyAxisAngle(M,n.yaw)),S),d()},bed_sleep_full(){h("cabin");const M=f("bed"),S=M.f.toWorld(c(.3,.45,-.1));u(M.f.toWorld(c(1.9*n.bedSide,1.8,1.4)),S),d()},lounger(){h();const M=f("lounger");u(M.f.toWorld(c(1.7,1.15,1.3)),M.f.toWorld(c(0,.45,0))),d()},bench(){h();const S=f("bench").f.pos,w=e.campfire.holder.position,R=S.clone().addScaledVector(S.clone().sub(w).setY(0).normalize(),2.2).add(c(0,1,1.3));u(R,S.clone().lerp(w,.18).add(c(0,.5,0))),d()},campfire(){h();const M=f("log");u(M.f.toWorld(c(2.3,1.2,1.9)),M.f.toWorld(c(0,.4,.8))),d()},chair(){h("cabin");const M=f("chair");u(M.f.toWorld(c(1.3,.95,-.5)),M.f.toWorld(c(0,.4,.1))),d()}};window.__ISLAND_QA__={ready:!0,shots:Object.keys(_),shot(M){return s.paused=!0,_[M](),M},resume(){h(),s.paused=!1},game:s}}let _l=77;const Ke=()=>(_l=_l*16807%2147483647)/2147483647;function Dy(){const n=new Uint8Array(2097152),i=(l,c)=>{const h=Math.sin(l*127.1+c*311.7)*43758.5453;return h-Math.floor(h)},r=(l,c)=>{const h=Math.floor(l),u=Math.floor(c);let d=l-h,f=c-u;d=d*d*(3-2*d),f=f*f*(3-2*f);const g=i(h,u),x=i(h+1,u),p=i(h,u+1),m=i(h+1,u+1);return g+(x-g)*d+(p-g)*f+(g-x-p+m)*d*f},o=(l,c)=>r(l,c)*.5+r(l*2.1+5,c*2.1)*.28+r(l*4.3+9,c*4.3)*.15+r(l*8.7,c*8.7+3)*.07;for(let l=0;l<4;l++){const c=[];for(let m=0;m<10;m++)c.push({x:.3+m*.155,y:.2+Ke()*.03,r:.15+Ke()*.04});const h=2+l%2;for(let m=0;m<h;m++){const v=.55+(m+.2+Ke()*.6)/h*1,y=.5+Ke()*.25;for(let _=0;_<8;_++){const M=_/7;c.push({x:v+(Ke()-.5)*.3*(1-M*.5),y:.22+M*(y-.22),r:.17-M*.07+Ke()*.03})}}const u=c.slice();for(let m=0;m<26;m++){const v=u[Math.floor(Ke()*u.length)],y=Ke()*Math.PI;c.push({x:v.x+Math.cos(y)*v.r*.55,y:Math.max(.16,v.y+Math.sin(y)*v.r*.55),r:v.r*(.55+Ke()*.3)})}const d=new Float32Array(512*256),f=new Float32Array(512*256),g=new Float32Array(512*256),x=new Float32Array(512*256);for(const m of c){const v=m.x/2*512,y=(1-m.y)*256,_=m.r*256,M=Ke()*.03+(1-m.y)*.06,S=Math.max(0,Math.floor(v-_)),w=Math.min(511,Math.ceil(v+_)),R=Math.max(0,Math.floor(y-_)),T=Math.min(255,Math.ceil(y+_));for(let b=R;b<=T;b++)for(let C=S;C<=w;C++){const D=(C-v)/_,z=(b-y)/_,U=D*D+z*z;if(U>=1)continue;const H=Math.sqrt(1-U),O=H*m.r+M*H,k=b*512+C,F=.06,X=O-d[k],$=qt.clamp(.5+X/(2*F),0,1);f[k]+=(D-f[k])*$,g[k]+=(-z-g[k])*$,x[k]+=(H-x[k])*$;const J=Math.max(F-Math.abs(X),0)/F;d[k]=Math.max(d[k],O)+J*J*F*.25}}const p=(m,v)=>d[Math.min(255,Math.max(0,v))*512+Math.min(511,Math.max(0,m))];for(let m=0;m<256;m++)for(let v=0;v<512;v++){const y=m*512+v,_=(l*256+m)*512+v,M=1-m/256,S=d[y],w=o(v/26+l*11,m/26),R=Math.hypot(f[y],g[y],x[y])||1,T=(f[y]*-.45+g[y]*.8+x[y]*.4)/R;let b=0;for(let k=1;k<=4;k++)b+=Math.max(0,p(v-k*5,m-k*9)-S);const C=Math.min(.25,b*1.2),D=qt.clamp(T*.6+.4-C,0,1),z=qt.clamp(D*.5+qt.smoothstep(M,.1,.7)*.52+(w-.5)*.2,0,1),U=qt.smoothstep(S+(w-.5)*.03,0,.045),H=qt.smoothstep(M,.06,.22),O=qt.smoothstep(Math.min(v,511-v),0,30)*qt.smoothstep(m,0,16);n[_*4]=z*255,n[_*4+1]=(1-qt.smoothstep(S,0,.05))*qt.clamp(g[y]*1.5+.2,0,1)*255,n[_*4+3]=(S>0?U:0)*H*O*255}}const a=new js(n,512,256*4,An);return a.magFilter=Mn,a.minFilter=li,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Ny(s,t,e){const i=[],r=[],o=[];for(let l=0;l<=96;l++){const c=l/96,h=(c-.5)*s,u=Math.pow(Math.sin(c*Math.PI),.8),d=.55+.3*Math.sin(c*7+e)+.12*Math.sin(c*17+e*2)+.05*Math.sin(c*41+e),f=t*u*Math.max(.15,d);if(i.push(h,-1.5,0,h,f,0),o.push(c,0,c,1),l<96){const g=l*2;r.push(g,g+2,g+1,g+1,g+2,g+3)}}const a=new Ae;return a.setAttribute("position",new re(i,3)),a.setAttribute("uv",new re(o,2)),a.setIndex(r),a}function Uy(s){_l=77;const t=new fe;t.name="horizon",s.add(t);const e={uLit:{value:new It},uShade:{value:new It},uRim:{value:new It},uHaze:{value:new It},uLand:{value:new It},uDusk:{value:0},uSun:{value:new P(0,1,0)},map:{value:Dy()}},n=[],i=(C,D,z,U,H,O,k)=>n.push({az:C,r:D,y:z,w:U,h:H,v:O,flip:k});for(let C=0;C<12;C++){const D=C/12*Math.PI*2+Ke()*.25,z=140+Ke()*80;i(D,300+Ke()*30,4+Ke()*8,z,z*(.4+Ke()*.1),C%4,Ke()<.5)}for(let C=0;C<6;C++){const D=C/6*Math.PI*2+.3+Ke()*.3,z=90+Ke()*50;i(D,270+Ke()*20,38+Ke()*18,z,z*.42,(C+2)%4,Ke()<.5)}n.sort((C,D)=>D.r-C.r);const r=[],o=[],a=[],l=[];n.forEach((C,D)=>{const z=Math.sin(C.az)*C.r,U=Math.cos(C.az)*C.r,H=Math.cos(C.az),O=-Math.sin(C.az),k=[[-.5,0],[.5,0],[-.5,1],[.5,1]];for(const[X,$]of k){r.push(z+H*X*C.w,C.y+$*C.h,U+O*X*C.w);const J=C.flip?.5-X:X+.5;o.push(J,(C.v+(1-$))/4),l.push(z,C.y+C.h*.5,U)}const F=D*4;a.push(F,F+1,F+2,F+2,F+1,F+3)});const c=new Ae;c.setAttribute("position",new re(r,3)),c.setAttribute("uv",new re(o,2)),c.setAttribute("aC",new re(l,3)),c.setIndex(a);const h=new Ie({uniforms:e,transparent:!0,depthWrite:!1,side:Te,fog:!1,vertexShader:`attribute vec3 aC; varying vec2 vUv; varying vec3 vW; varying vec3 vC;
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
      }`}),u=new Yt(c,h);u.renderOrder=-8,u.frustumCulled=!1;const d=new fe;d.add(u),t.add(d);const f=new Ie({uniforms:e,transparent:!0,depthWrite:!1,side:Te,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uLand, uHaze, uLit; varying vec2 vUv;
      void main(){
        vec3 c = mix(uHaze, uLand, smoothstep(.0, .7, vUv.y) * .7);
        c = mix(c, uLit, smoothstep(.85, 1., vUv.y) * .12);
        float a = smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x);
        gl_FragColor = vec4(c, a * .9);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),g=[];for(const[C,D,z,U,H]of[[.55,270,150,16,1.3],[1.35,290,110,11,4.1],[-1.9,280,130,13,2.2]]){const O=new Yt(Ny(z,U,H),f);O.position.set(Math.sin(C)*D,0,Math.cos(C)*D),O.rotation.y=C,O.renderOrder=1,O.frustumCulled=!1,t.add(O),g.push(O)}const x=new fe,p=new $e({color:16775920,side:Te,fog:!1,transparent:!0,opacity:.92,depthWrite:!1}),m=new $e({color:9071192,fog:!1,transparent:!0,opacity:.85,depthWrite:!1}),v=new Yt(new nn(1,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),m);v.scale.set(2.6,.8,.8),v.position.y=.55,x.add(v);const y=new Yt(new Oe(.06,.08,6.5,5),m);y.position.y=3.6,x.add(y);const _=C=>{const D=new Ks;return D.moveTo(...C[0]),D.quadraticCurveTo(...C[1],...C[2]),D.lineTo(...C[3]),D.closePath(),new fa(D,8)},M=new Yt(_([[.1,1.1],[1.6,3.6],[.1,6.7],[2.4,1.1]]),p),S=new Yt(_([[-.15,1],[-1.2,3.4],[-.15,6],[-2.3,1]]),p);x.add(M,S),x.traverse(C=>{C.isMesh&&(C.renderOrder=2,C.frustumCulled=!1)});const w=1.02,R=95;x.scale.setScalar(1.15),t.add(x);function T(C){const D=ql[C],z=C==="dusk";e.uDusk.value=z?1:0,e.uSun.value.set(...D.sun).normalize(),e.uHaze.value.set(D.horizon),z?(e.uLit.value.setRGB(1.35,.58,.36),e.uShade.value.setRGB(.3,.2,.4),e.uRim.value.setRGB(1.3,.7,.35),e.uLand.value.setRGB(.3,.2,.36),p.color.setRGB(1.1,.72,.55),m.color.setRGB(.25,.16,.2)):C==="noon"?(e.uLit.value.setRGB(1.25,1.24,1.2),e.uShade.value.setRGB(.55,.64,.86),e.uRim.value.setRGB(.9,.9,.85),e.uLand.value.setRGB(.3,.45,.6),p.color.setRGB(1.2,1.2,1.18),m.color.setRGB(.35,.3,.3)):(e.uLit.value.setRGB(1.4,1.2,.95),e.uShade.value.setRGB(.52,.56,.82),e.uRim.value.setRGB(1.1,.9,.6),e.uLand.value.setRGB(.38,.46,.62),p.color.setRGB(1.25,1.15,1),m.color.setRGB(.4,.32,.3))}function b(C,D){D&&d.position.set(D.position.x*.9,0,D.position.z*.9),d.rotation.y=C*.0015;const z=w+Math.sin(C*.01)*.05;x.position.set(Math.sin(z)*R,.05+Math.sin(C*.9)*.08,Math.cos(z)*R),x.rotation.set(0,z+.5,Math.sin(C*.7)*.03)}return T("morning"),{group:t,boat:x,lands:g,cloudMesh:u,setTime:T,update:b}}function Fy(){const s=new fe,t=new Be({color:16513266,roughness:.8,side:Te,emissive:3815994}),e=new Be({color:9279651,roughness:.8,side:Te,emissive:2236962}),n=new Yt(new nn(.1,10,8),t);n.scale.set(.8,.7,2.6),s.add(n);const i=new Yt(new nn(.065,8,6),t);i.position.set(0,.04,.24),s.add(i);const r=new Yt(new ta(.02,.08,6).rotateX(Math.PI/2),new Be({color:15245376}));r.position.set(0,.03,.33),s.add(r);const o=new Yt(new ta(.07,.18,4).rotateX(-Math.PI/2),t);o.scale.y=.3,o.position.z=-.3,s.add(o);const a=(c,h,u)=>{const d=new Ks;return d.moveTo(0,h*.5),d.lineTo(c,u*.4),d.lineTo(c,-u*.6),d.lineTo(0,-h*.5),new fa(d).rotateX(Math.PI/2)},l=[];for(const c of[-1,1]){const h=new fe;h.position.set(c*.05,.02,.03),h.scale.x=c,s.add(h);const u=new fe,d=new Yt(a(.32,.2,.15),t);u.add(d);const f=new fe;f.position.x=.32,u.add(f),f.add(new Yt(a(.3,.15,.04),e)),h.add(u),l.push({root:u,tip:f})}return s.scale.setScalar(1.25),{g:s,wings:l}}function zy(){return new Ie({uniforms:{uA:{value:0}},transparent:!0,depthWrite:!1,blending:en,side:Te,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along = 1.-vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.1);
        float a = pow(1.-along, 1.4) * smoothstep(0., .04, along) * edge * uA;
        gl_FragColor = vec4(vec3(1., .82, .5) * a, a); }`})}function Oy(s){const t=new fe;s.group.add(t);const e=Yr(),n=Uy(t),i=[];[[2,4,9,11.5,.12],[-3,0,12,13,-.1],[4,14,8,8.5,.14],[-6,12,10,10,.11],[-2,-8,6,11,-.12],[10,20,9,7.5,-.1]].forEach(([O,k,F,X,$],J)=>{const Mt=Fy();t.add(Mt.g),i.push({...Mt,cx:O,cz:k,r:F,y:X,sp:$,ph:J*1.7})});const o=s.props.lighthouse,a=new fe;a.position.set(o.x,o.holder.position.y+6.55,o.z),t.add(a);const l=zy();for(const O of[0,Math.PI]){const F=new Oe(.18,2.6,22,32,1,!0);F.translate(0,-22/2,0),F.rotateZ(Math.PI/2);const X=new Yt(F,l);X.rotation.y=O,X.rotation.z=-.06,X.renderOrder=5,a.add(X)}const c=new fi(new Pi({map:e,color:16760944,transparent:!0,blending:en,depthWrite:!1,opacity:0}));c.position.copy(a.position),c.scale.setScalar(3.6),c.renderOrder=7,t.add(c);const h=new Yt(new Oe(.62,.62,.7,16,1,!0),new $e({color:16760944,transparent:!0,opacity:.85,blending:en,depthWrite:!1,side:Te,fog:!1,toneMapped:!1}));h.position.copy(a.position),h.renderOrder=6,t.add(h);const u=s.props.wooden_cabin,d=new Pi({map:e,color:16752704,transparent:!0,opacity:0,blending:en,depthWrite:!1}),f=new fi(d);f.position.set(-1.216*ce,1.9*ce,1.2*ce),f.scale.setScalar(.9),u.holder.add(f);const g=new ns(16754768,0,6,1.5);g.position.set(.1*ce,1.8*ce,1.9*ce),u.holder.add(g);const x=[];let p=91;const m=()=>(p=p*16807%2147483647)/2147483647,v=(O,k,F,X)=>{for(let $=0,J=0;$<X&&J<X*6;J++){const Mt=m()*Math.PI*2,vt=.5+m()*F,bt=O+Math.cos(Mt)*vt,Dt=k+Math.sin(Mt)*vt,et=s.terrain.at(bt,Dt);et<.05||s.onPier(bt,Dt)||(x.push({x:bt,y:et+.35+m()*1.3,z:Dt,ph:m()*6.28,sp:.4+m()*.5,r:.25+m()*.45}),$++)}};for(const[O,k]of s.palms)v(O,k,2.4,16);v(s.cabinDoor.x,s.cabinDoor.z,2,14);for(const[O,k]of[[-3,2.5],[2.5,3.5],[-1.5,.5],[4,-2.5],[-4.5,0],[.5,4.5]])v(O,k,1.8,8);const y=new Float32Array(x.length*3),_=new Float32Array(x.length*3),M=new Ae;M.setAttribute("position",new He(y,3).setUsage(Ls)),M.setAttribute("color",new He(_,3).setUsage(Ls));const S=new Qo(M,new zl({map:e,size:.3,vertexColors:!0,transparent:!0,depthWrite:!1,blending:en,toneMapped:!1,fog:!1}));S.frustumCulled=!1,S.renderOrder=6,t.add(S);const w=160,R=new Float32Array(w*3),T=new Float32Array(w);for(let O=0;O<w;O++){const k=(m()*2-1)*13,F=-10+m()*24,X=Math.max(0,s.terrain.at(k,F));R.set([k,X+.3+m()*2.6,F],O*3),T[O]=m()}const b=new Ae;b.setAttribute("position",new He(R,3)),b.setAttribute("aSeed",new He(T,1));const C=new Ie({uniforms:{uT:{value:0},uC:{value:new It(1,.95,.8)},uA:{value:.7},uPx:{value:Math.min(devicePixelRatio,2)}},transparent:!0,depthWrite:!1,blending:en,vertexShader:`uniform float uT, uPx; attribute float aSeed; varying float vA;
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
        gl_FragColor = vec4(uC, a); }`}),D=new Qo(b,C);D.frustumCulled=!1,D.renderOrder=6,t.add(D);let z=0;function U(O){C.uniforms.uC.value.set(O==="dusk"?16763024:O==="noon"?16776168:16773320),C.uniforms.uA.value=O==="dusk"?.25:.4,z=O==="dusk"?1:0,S.visible=z>0,l.uniforms.uA.value=z*1.1,a.visible=c.visible=h.visible=z>0,d.opacity=z*.7,g.intensity=z*6,s.fire.dusk=z,n.setTime(O)}U("morning");function H(O,k){n.update(O,k),C.uniforms.uT.value=O;for(const F of i){const X=F.ph+O*F.sp,$=F.cx+Math.cos(X)*F.r,J=F.cz+Math.sin(X)*F.r,Mt=F.y+Math.sin(O*.3+F.ph)*.8;F.g.position.set($,Mt,J);const vt=Math.sign(F.sp);F.g.rotation.set(0,Math.atan2(-Math.sin(X)*vt,Math.cos(X)*vt),0),F.g.rotateZ(.28*vt);const bt=qt.smoothstep(Math.sin(O*.45+F.ph*2),.55,.9),Dt=Math.sin(O*7+F.ph)*.55*bt;for(const et of F.wings)et.root.rotation.z=.12+Dt,et.tip.rotation.z=-.22+Dt*.6}if(z&&(x.forEach((F,X)=>{const $=O*F.sp+F.ph;y[X*3]=F.x+Math.sin($*.7)*F.r,y[X*3+1]=F.y+Math.sin($*1.3+F.ph)*.18,y[X*3+2]=F.z+Math.cos($*.55)*F.r;const J=.4+.6*Math.pow(.5+.5*Math.sin(O*1.4*F.sp+F.ph*3),1.5);_[X*3]=1.6*J,_[X*3+1]=1.15*J,_[X*3+2]=.4*J}),M.attributes.position.needsUpdate=!0,M.attributes.color.needsUpdate=!0),a.rotation.y=O*.45,c.material.opacity=z*(.8+Math.sin(O*2)*.1),k&&z){c.position.copy(a.position);const F=k.position.x-a.position.x,X=k.position.z-a.position.z,$=Math.hypot(F,X)||1;c.position.x+=F/$*1.1,c.position.z+=X/$*1.1}}return{group:t,horizon:n,beacon:a,gulls:i,fireflies:S,motes:D,setTime:U,update:H}}class By{constructor({onAction:t,onThrowStart:e,onThrowEnd:n,onThrowAim:i,onJump:r,onWake:o}){this.x=0,this.y=0;const a=this.root=document.createElement("div");a.className="touch-ui",a.innerHTML='<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn jump-btn">跳跃</button><button class="tbtn throw-btn">投掷</button></div>',document.body.append(a);const l=a.querySelector(".stick"),c=a.querySelector(".knob");let h=null,u=0,d=0;const f=46,g=S=>{let w=S.clientX-u,R=S.clientY-d;const T=Math.hypot(w,R);T>f&&(w*=f/T,R*=f/T),this.x=w/f,this.y=-R/f,c.style.transform=`translate(${w}px, ${R}px)`},x=S=>{S.pointerId===h&&(h=null,this.x=this.y=0,c.style.transform="")};l.addEventListener("pointerdown",S=>{if(S.preventDefault(),S.stopPropagation(),o(),h!==null)return;h=S.pointerId,l.setPointerCapture(h);const w=l.getBoundingClientRect();u=w.left+w.width/2,d=w.top+w.height/2,g(S)}),l.addEventListener("pointermove",S=>{S.pointerId===h&&g(S)}),l.addEventListener("pointerup",x),l.addEventListener("pointercancel",x),l.addEventListener("lostpointercapture",x),this.act=a.querySelector(".act-btn"),this.act.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),o(),t()}),this.jmp=a.querySelector(".jump-btn"),this.jmp.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),o(),r?.()}),this.thr=a.querySelector(".throw-btn");let p=null,m=0,v=0,y=!1;this.thr.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),o(),p===null&&(p=S.pointerId,m=S.clientX,v=S.clientY,y=!1,this.thr.setPointerCapture(p),this.thr.classList.add("down"),e())}),this.thr.addEventListener("pointermove",S=>{if(S.pointerId!==p)return;const w=S.clientX-m,R=S.clientY-v;!y&&Math.hypot(w,R)<12||(y=!0,i?.(w,R),m=S.clientX,v=S.clientY)});const _=S=>{S.pointerId===p&&(p=null,this.thr.classList.remove("down"),n())};addEventListener("pointerup",_),addEventListener("pointercancel",_),this.thr.addEventListener("lostpointercapture",_),this.reset=()=>{h=null,this.x=this.y=0,c.style.transform="",p!==null&&(p=null,this.thr.classList.remove("down"),n())},addEventListener("blur",this.reset),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),a.addEventListener("contextmenu",S=>S.preventDefault());const M=()=>{const S=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||innerWidth<=768;document.body.classList.toggle("touch",S),S||this.reset()};addEventListener("resize",M),M()}get active(){return document.body.classList.contains("touch")}update(t,e,n,i=!0){if(!this.active)return;this.act.classList.toggle("off",!t),this.thr.classList.toggle("off",!e),this.jmp.classList.toggle("off",!i);const r=n&&n.length<=2?n:"互动";this.act.textContent!==r&&(this.act.textContent=r)}}const As=64,Ju=12;function ky(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d"),e=(i,r,o,a,l)=>{t.save(),t.translate(i,r),t.scale(o/32,a/32);const c=t.createRadialGradient(0,0,0,0,0,32);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.6,`rgba(255,255,255,${l*.8})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,32,0,7),t.fill(),t.restore()};return e(32,44,28,38,1),e(32,96,22,26,.9),e(30,70,16,22,.6),new Hi(s)}function Hy(s){const t=new fn(.1,.18).rotateX(-Math.PI/2),e=new Or(new Float32Array(As),1);e.setUsage(Ls),t.setAttribute("aAlpha",e);const n=new Ie({uniforms:{map:{value:ky()},uColor:{value:new It(7031340)}},vertexShader:`attribute float aAlpha; varying vec2 vUv; varying float vA;
      void main(){ vUv = uv; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; varying float vA;
      void main(){ float a = texture2D(map, vUv).a * vA; if (a < .003) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:Te,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),i=new Ln(t,n,As);i.frustumCulled=!1,i.renderOrder=1,i.name="footprints",s.group.add(i);const r=new Float32Array(As).fill(-1e9);let o=0,a=0;const l=new oe,c=new Pe,h=new P,u=new P(0,1,0),d=new Pe,f=new P,g=new P;for(let y=0;y<As;y++)i.setMatrixAt(y,l.makeScale(0,0,0));function x(y,_,M,S,w=1){if(!s.isSand(y,_))return;const R=s.terrain,T=.1,b=R.at(y,_);h.set(R.at(y-T,_)-R.at(y+T,_),2*T,R.at(y,_-T)-R.at(y,_+T)).normalize(),!(h.y<.85)&&(c.setFromUnitVectors(u,h),d.setFromAxisAngle(u,M+Math.PI+(S==="L"?.08:-.08)),c.multiply(d),f.set(y,b+.012,_),g.set(S==="L"?1:-1,1,1),l.compose(f,c,g),i.setMatrixAt(o,l),i.instanceMatrix.needsUpdate=!0,r[o]=a-(1-w)*3,o=(o+1)%As)}function p(y){a=y;for(let _=0;_<As;_++){const M=y-r[_],S=M<0||M>Ju?0:Math.min(1,M/.12)*(1-qt.smoothstep(M,2,Ju));e.setX(_,S*.5)}e.needsUpdate=!0}function m(){r.fill(-1e9),e.array.fill(0),e.needsUpdate=!0}function v(y){n.uniforms.uColor.value.set(y==="dusk"?3809302:6176548)}return{mesh:i,add:x,update:p,clear:m,setTime:v}}const Rs=48;function Vy(s){const t=new Float32Array(Rs*3).fill(-100),e=new Float32Array(Rs),n=new Float32Array(Rs),i=new Ae;i.setAttribute("position",new He(t,3).setUsage(Ls)),i.setAttribute("aSize",new He(e,1).setUsage(Ls)),i.setAttribute("aAlpha",new He(n,1).setUsage(Ls));const r=new Ie({uniforms:{map:{value:Yr()},uColor:{value:new It(15257508)},uScale:{value:600}},vertexShader:`attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uScale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),o=new Qo(i,r);o.frustumCulled=!1,o.renderOrder=3,o.name="sandDust",o.onBeforeRender=(g,x,p)=>{r.uniforms.uScale.value=g.domElement.height*.5*p.projectionMatrix.elements[5]},s.group.add(o);const a=Array.from({length:Rs},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.1}));let l=0;function c(g,x,p,m,v=3,y=1){if(!s.isSand(g,x))return;const _=s.terrain.at(g,x);for(let M=0;M<v;M++){const S=a[l];l=(l+1)%Rs;const w=Math.random()*Math.PI*2,R=.15+Math.random()*.2;S.age=0,S.life=.55+Math.random()*.35,S.x=g+(Math.random()-.5)*.06,S.y=_+.05,S.z=x+(Math.random()-.5)*.06,S.vx=(p*.35+Math.cos(w)*R)*y,S.vz=(m*.35+Math.sin(w)*R)*y,S.vy=(.18+Math.random()*.22)*y,S.s=(.12+Math.random()*.07)*(.8+y*.3)}}function h(g,x){for(let p=0;p<8;p++){const m=p/8*Math.PI*2;c(g+Math.cos(m)*.08,x+Math.sin(m)*.08,Math.cos(m),Math.sin(m),1,1.2)}}function u(g){for(let x=0;x<Rs;x++){const p=a[x];if(p.age>=p.life){n[x]=0,e[x]=0;continue}p.age+=g;const m=Math.min(1,p.age/p.life),v=Math.exp(-g*3.5);p.vx*=v,p.vz*=v,p.vy*=Math.exp(-g*2.5),p.x+=p.vx*g,p.y+=p.vy*g,p.z+=p.vz*g,t[x*3]=p.x,t[x*3+1]=p.y,t[x*3+2]=p.z,e[x]=p.s*(.7+m*1.5),n[x]=.7*Math.min(1,m*8)*(1-m)*(1-m*.5)}i.attributes.position.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0,i.attributes.aAlpha.needsUpdate=!0}function d(){for(const g of a)g.age=9;u(0)}function f(g){r.uniforms.uColor.value.set(g==="dusk"?12618344:15125922)}return{pts:o,puff:c,burst:h,update:u,clear:d,setTime:f}}let yl=404;const Gt=()=>(yl=yl*16807%2147483647)/2147483647,Bn=s=>new It(s);class ya{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.m=[]}v(t,e,n,i,r=0,o=0,a=0){return this.p.push(t,e,n),this.n.push(o,1,a),this.c.push(i.r,i.g,i.b),this.m.push(r),this.p.length/3-1}blade(t,e,n,i,r,o,a,l,c=4,h=0){const u=Math.cos(e),d=Math.sin(e),f=-d,g=u,x=this.p.length/3,p=new It;for(let m=0;m<=c;m++){const v=m/c,y=n*(1-r)*v+n*r*.35*v*v,_=n*r*v-o*n*v*v,M=i*Math.sin(Math.PI*Math.min(1,.15+v*.85))+5e-4;p.copy(a).lerp(l,v);for(const S of[-1,1])this.v(t[0]+u*y+f*M*S,t[1]+_,t[2]+d*y+g*M*S,p,h,u*.35,d*.35);if(m<c){const S=x+m*2;this.i.push(S,S+1,S+2,S+1,S+3,S+2)}}}leaf(t,e,n,i,r,o,a,l=0){const c=this.v(t[0],t[1],t[2],o,l,e[0]*.4,e[2]*.4),h=t[0]+e[0]*i*.45,u=t[1]+e[1]*i*.45,d=t[2]+e[2]*i*.45,f=o.clone().lerp(a,.5),g=this.v(h+n[0]*r,u+n[1]*r,d+n[2]*r,f,l,e[0]*.4,e[2]*.4),x=this.v(h-n[0]*r,u-n[1]*r,d-n[2]*r,f,l,e[0]*.4,e[2]*.4),p=this.v(t[0]+e[0]*i,t[1]+e[1]*i,t[2]+e[2]*i,a,l,e[0]*.4,e[2]*.4);this.i.push(c,g,p,c,p,x)}disc(t,e,n,i=0,r=0,o=6,a=0,l=0){const c=this.v(t[0],t[1],t[2],n,a),h=this.p.length/3,u=Math.cos(r),d=Math.sin(r);for(let f=0;f<o;f++){const g=f/o*Math.PI*2,x=Math.cos(g)*e,p=Math.sin(g)*e,m=p*i+l;this.v(t[0]+x*u+p*d,t[1]+m,t[2]-x*d+p*u,n,a),this.i.push(c,h+f,h+(f+1)%o)}}stem(t,e,n,i,r=0,o=0){const a=this.p.length/3;this.v(t[0]-n,t[1],t[2],i),this.v(t[0]+n,t[1],t[2],i),this.v(t[0]+r-n*.6,t[1]+e,t[2]+o,i),this.v(t[0]+r+n*.6,t[1]+e,t[2]+o,i),this.i.push(a,a+1,a+2,a+1,a+3,a+2)}geo(){const t=new Ae;return t.setAttribute("position",new re(this.p,3)),t.setAttribute("normal",new re(this.n,3)),t.setAttribute("color",new re(this.c,3)),t.setAttribute("aMask",new re(this.m,1)),t.setIndex(this.i),t}}function Gy(){const s=new ya,t=Bn(6257204),e=Bn(12040298),n=Bn(14271626),i=Bn(15785134);for(let r=0;r<11;r++){const o=r/11*6.28+Gt()*.5;s.blade([Math.cos(o)*.03,0,Math.sin(o)*.03],o,.45+Gt()*.3,.012,.85,.35,t,e,4)}for(let r=0;r<6;r++){const o=Gt()*6.28,a=.7+Gt()*.3,l=.08+Gt()*.12,c=Math.cos(o)*l,h=Math.sin(o)*l;s.stem([0,0,0],a,.004,n,c,h),s.stem([0,0,0],a,.004,n,c,h);for(let u=0;u<7;u++){const d=u/7,f=a-.16+d*.16,g=o+(u%2?.9:-.9)+Gt(),x=[Math.cos(g)*.6,-.75,Math.sin(g)*.6],p=[-Math.sin(g),0,Math.cos(g)];s.leaf([c*(f/a),f,h*(f/a)],x,p,.05-d*.015,.011,n,i)}}return s.geo()}function Wy(){const s=new ya,t=Bn(4155946),e=Bn(8826954);for(let n=0;n<8;n++){const i=n/8*6.28+Gt()*.4,r=.32+Gt()*.16,o=Math.cos(i),a=Math.sin(i),l=-a,c=o,h=9;for(let u=1;u<=h;u++){const d=u/h,f=r*d*.85,g=r*(.75*Math.sin(d*2.2)+.05),x=[o*f,g,a*f],p=.075*Math.sin(Math.PI*(.15+d*.8)),m=t.clone().lerp(e,d*.7);for(const v of[-1,1]){const y=[l*v*.85+o*.5,-.15,c*v*.85+a*.5];s.leaf(x,y,[o,0,a],p,.016,m,e)}}s.blade([0,0,0],i,r,.006,.6,.45,t,e,4)}return s.geo()}function Xy(){const s=new ya,t=Bn(3956266),e=Bn(8364618);for(let n=0;n<190;n++){const i=Gt()*6.28,r=Math.acos(1-Gt()*1.05),o=.26+Gt()*.06,a=Math.sin(r)*Math.cos(i),l=Math.cos(r),c=Math.sin(r)*Math.sin(i),h=[a*o*1.1,l*o*.8+.06,c*o*1.1],u=Gt()*6.28,d=[a*.7+Math.cos(u)*.5,l*.6+.2,c*.7+Math.sin(u)*.5],f=[-Math.sin(u),.2,Math.cos(u)],g=qt.clamp(l*.8+.2+(Gt()-.5)*.3,0,1),x=t.clone().lerp(e,g);s.leaf(h,d,f,.1+Gt()*.05,.045,x.clone().multiplyScalar(.8),x)}for(let n=0;n<10;n++){const i=n/10*6.28;s.blade([0,0,0],i,.34,.14,.75,.45,t,t.clone().lerp(e,.4),3)}return s.geo()}function qy(s){const t=new ya,e=Bn(6193718),n=Bn(16777215),i=Bn(15906354),r=s==="daisy"||s==="butter"?3:4;for(let o=0;o<r;o++){const a=o/r*6.28+Gt(),l=.03+Gt()*.05,c=(s==="daisy"?.2:s==="butter"?.15:s==="blue"?.17:.13)*(.8+Gt()*.45),h=[Math.cos(a)*l*.5,0,Math.sin(a)*l*.5],u=Math.cos(a)*l,d=Math.sin(a)*l;t.stem(h,c,.003,e,u,d);const f=[h[0]+u,c,h[2]+d],g=.35+Gt()*.3,x=Gt()*6.28,p=s==="daisy"?9:5,m=s==="daisy"?.026:s==="butter"?.018:s==="blue"?.02:.022,v=Math.cos(x),y=Math.sin(x);for(let _=0;_<p;_++){const M=_/p*6.28,S=Math.cos(M),w=Math.sin(M),R=[S*v+w*y,w*g+(s==="butter"?.35:.1),-S*y+w*v],T=[-w*v+S*y,S*g,w*y+S*v];t.leaf(f,R,T,m,m*(s==="daisy"?.22:.5),n,n,1)}t.disc([f[0],f[1]+.003,f[2]],m*.32,s==="blue"?Bn(16774864):i,g,x,5),o%2===0&&t.leaf([h[0],.03,h[2]],[Math.cos(a),.6,Math.sin(a)],[-Math.sin(a),0,Math.cos(a)],.06,.012,e,Bn(8364106))}return t.geo()}function No(s,t,e,n){const i=new Be({vertexColors:!0,roughness:.9,side:Te});return i.onBeforeCompile=r=>{r.uniforms.uWind=s,Object.assign(r.uniforms,qr),r.vertexShader=`uniform float uWind; attribute float aMask;
`+r.vertexShader.replace("#include <color_vertex>",`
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
        transformed += (transpose(fim) * wv) / max(dot(fim[0], fim[0]), 1e-4);`),r.fragmentShader=`uniform vec3 uPaintFill;
`+r.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",ga+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"flora-v9-"+n,i}function Yy(){const s=[],t=[],e=[],n=(r,o,a)=>{const l=s.length/3;s.push(0,0,0),t.push(1,1,1);for(const[c,h]of o)s.push(c*r,0,h),t.push(a,a,a);for(let c=1;c<o.length;c++)e.push(l,l+c,l+c+1)};for(const r of[-1,1]){const o=(a,l,c,h,u)=>Array.from({length:13},(d,f)=>{const g=f/12*Math.PI*2,x=Math.cos(g)*c,p=Math.sin(g)*h;return[Math.max(.004,a+x*Math.cos(u)-p*Math.sin(u)),l+x*Math.sin(u)+p*Math.cos(u)]});n(r,o(.035,.018,.035,.024,.4),.45),n(r,o(.025,-.02,.024,.02,-.4),.4)}{const r=s.length/3;s.push(-.004,0,.03,.004,0,.03,-.003,0,-.035,.003,0,-.035);for(let o=0;o<4;o++)t.push(.12,.1,.08);e.push(r,r+1,r+2,r+1,r+3,r+2)}const i=new Ae;return i.setAttribute("position",new re(s,3)),i.setAttribute("color",new re(t,3)),i.setIndex(e),i}function jy(){const s=[0,.25,0],t=[1,1,1],e=[],n=30;for(let r=0;r<n;r++){const o=r/n*Math.PI*2,a=.35+.65*Math.pow(Math.abs(Math.cos(o*2.5)),3);s.push(Math.cos(o)*a,0,Math.sin(o)*a),t.push(.85,.8,.8),e.push(0,1+(r+1)%n,1+r)}const i=new Ae;return i.setAttribute("position",new re(s,3)),i.setAttribute("color",new re(t,3)),i.setIndex(e),i.computeVertexNormals(),i}function Ky(s,{tufts:t,free:e}){yl=404;const{terrain:n,group:i}=s,r=s.beach.shore,o=s.props.lighthouse,a=new oe,l=new Pe,c=new P,h=new P,u=new P(0,1,0),d=new It,f=new fe;f.name="flora",i.add(f);const g=s.sideTable,x=(E,N,B=0)=>!(g&&Math.hypot(E-g.x,N-g.z)<.45+B||Math.hypot(E-s.lounger.x,N-s.lounger.z)<1+B||Math.hypot(E-s.bench.x,N-s.bench.z)<.9+B||Math.hypot(E-s.campfire.x,N-s.campfire.z)<1+B||Math.hypot(E-s.log.x,N-s.log.z)<1+B||Math.abs(E)<1.8&&N>s.pierRect.z0-.8),p=(E,N,B,W,Q=!1)=>{const st=new Ln(E,N,Math.max(1,B.length));return st.count=B.length,B.forEach((I,A)=>{W(I,A,st),st.setMatrixAt(A,a)}),st.receiveShadow=!0,st.castShadow=Q,st.computeBoundingSphere(),f.add(st),st},m=(E,N,B,W,Q=W)=>{l.setFromAxisAngle(u,Gt()*6.28),a.compose(h.set(E,N,B),l,c.set(W,Q,W))},v=[];for(let E=4.2;E<10;E+=.15)for(let N=-10.5;N<10.5;N+=.15){const B=n.at(N,E);if(B<.2||B>.55)continue;let W=0,Q=-9;for(let I=0;I<8;I++){const A=n.at(N+Math.cos(I*.785)*.35,E+Math.sin(I*.785)*.35);W+=A,Q=Math.max(Q,A)}const st=B-W/8;st>.07&&B>=Q&&v.push([N,B,E,st])}v.sort((E,N)=>N[3]-E[3]);const y=[];for(const E of v){if(y.length>=9)break;!e(E[0],E[2])||!x(E[0],E[2],.2)||qn(E[0],E[2])||Math.abs(E[0]+.4)<1.3||y.some(N=>Math.hypot(N[0]-E[0],N[2]-E[2])<1.6)||y.push(E)}const _=[],M=(E,N,B=1)=>{e(E,N)&&x(E,N)&&_.push([E,n.at(E,N),N,B])};for(const E of y)M(E[0],E[2],.62),M(E[0]+.18,E[2]+.1,.45);for(let E=0,N=0;E<2e4&&N<34;E++){const B=(Gt()*2-1)*11,W=-10+Gt()*19,Q=n.at(B,W),st=-r.at(B,W),I=Q>.4&&Q<.9&&W>2.5,A=st>1&&st<2.6&&Q>.25&&Q<1.2&&W<4;if(!(I||A)||!e(B,W)||!x(B,W,.3)||Math.abs(B+.4)<1.4||_.some(it=>Math.hypot(it[0]-B,it[2]-W)<.9))continue;const K=2+Math.floor(Gt()*3);for(let it=0;it<K;it++)M(B+(Gt()-.5)*.5,W+(Gt()-.5)*.5,.7+Gt()*.35);N++}for(const[E,N,B]of[[.9,-1.5,.8],[1.15,-1.35,.65],[.7,-1.7,.7],[-1.1,-1.3,.6]])M(s.lounger.x+E,s.lounger.z+N,B);const S=p(Gy(),No(s.wind,.12,1,"oats"),_,([E,N,B,W],Q,st)=>{m(E,N-.02,B,W,W*(.9+Gt()*.2)),st.setColorAt(Q,d.setRGB(1,.98+Gt()*.05,.9+Gt()*.1))}),w=[],R=[],T=(E,N,B,W)=>{e(N,B)&&x(N,B,.2)&&E.push([N,n.at(N,B),B,W])},b=(E,N)=>s.cabinLocal(E*ce,0,N*ce),C=[];for(let E=-2.5;E<=1.2;E+=.22)C.push([-2.02,E]),C.push([1.95,E]);for(let E=-2;E<=2;E+=.22)C.push([E,-2.62]);for(let E=-1.9;E<=-.55;E+=.2)C.push([E,2.3]);for(let E=.85;E<=1.25;E+=.2)C.push([E,2.22]);for(let E=1.3;E<=1.9;E+=.2)C.push([E,1.3]);for(let E=1.3;E<=2.2;E+=.22)C.push([-1.68,E]),C.push([1.35,E]);C.forEach(([E,N],B)=>{const W=b(E+(Gt()-.5)*.08,N+(Gt()-.5)*.08),Q=n.at(W.x,W.z);if(Q<.1||n.normalY(W.x,W.z,.12)<.6)return;const st=B%2===0,I=Math.max(0,s.props.wooden_cabin.holder.position.y-Q),A=(st?1.35:1.45)+Gt()*.35+I*2.2;(st?R:w).push([W.x,Q,W.z,Math.min(A,1.6),A])});for(let E=0;E<26;E++){const N=E/26*6.28,B=2.45+Gt()*.25,W=o.x+Math.cos(N)*B,Q=o.z+Math.sin(N)*B;Math.hypot(W-s.gallery.entry.x,Q-s.gallery.entry.z)<1.3||T(E%2?w:R,W,Q,.8+Gt()*.4)}for(let E=-6.2;E<-.6;E+=.55)for(const N of[-1,1])Gt()<.35||T(Gt()<.6?w:R,-.4+N*(1.05+Gt()*.35),E+Gt()*.3,.7+Gt()*.35);for(let E=0,N=0;E<3e4&&N<70;E++){const B=(Gt()*2-1)*11,W=-11+Gt()*16,Q=n.at(B,W);if(Q<.45)continue;let st=0;for(const[I,A]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])st=Math.max(st,n.at(B+I,W+A)-Q);st<.25||Math.abs(B+.4)<1.2||!e(B,W)||!x(B,W,.2)||w.some(I=>Math.hypot(I[0]-B,I[2]-W)<.6)||R.some(I=>Math.hypot(I[0]-B,I[2]-W)<.7)||((Gt()<.55?w:R).push([B,Q,W,.7+Gt()*.45]),N++)}for(const[E,N]of s.palms)if(!(n.at(E,N)<.5))for(let B=0;B<2;B++){const W=Gt()*6.28;T(w,E+Math.cos(W)*.65,N+Math.sin(W)*.65,.8)}const D=p(Wy(),No(s.wind,.05,.4,"fern"),w,([E,N,B,W,Q],st,I)=>{m(E,N-.02,B,W,Q??W),I.setColorAt(st,d.setRGB(.92+Gt()*.12,1,.9+Gt()*.1))}),z=p(Xy(),No(s.wind,.025,.35,"shrub"),R,([E,N,B,W,Q],st,I)=>{m(E,N-.04,B,W,(Q??W)*(.85+Gt()*.3)),I.setColorAt(st,d.setRGB(.9+Gt()*.15,.95+Gt()*.1,.88+Gt()*.12))},!0),U={daisy:[16775920,16774372],butter:[16765502,16761402],blue:[9417972,10922224,10275062],pink:[16165052,16301259,15899310]},H=Object.keys(U),O=Object.fromEntries(H.map(E=>[E,[]])),k=(E,N,B,W,Q)=>{for(let st=0;st<W;st++){const I=Gt()*6.28,A=Q*Math.sqrt(Gt()),K=E+Math.cos(I)*A,it=N+Math.sin(I)*A;if(!e(K,it)||!x(K,it))continue;const mt=n.at(K,it);mt<.4||O[B].push([K,mt,it])}},F=[];for(let E=0;E<t.length&&F.length<46;E++){const N=t[Math.floor(Gt()*t.length)];F.some(B=>Math.hypot(B[0]-N[0],B[2]-N[2])<.9)||(F.push(N),k(N[0],N[2],H[F.length%4],7+Math.floor(Gt()*6),.35+Gt()*.25))}[[-2.6,2.6],[-2.2,3.4],[-1.3,3.1],[1.6,3],[2.4,2.2],[2.6,.6],[-2.7,.8],[-2.6,-.6],[2.5,-1.2],[-1,3.9],[1.5,3.8],[.2,4.3],[-3.2,1.8],[3,1.4]].forEach(([E,N],B)=>{const W=b(E,N);k(W.x,W.z,H[B%4],12,.45)});for(const E of R)Gt()<.3&&k(E[0]+.3,E[2]+.2,H[Math.floor(Gt()*4)],4,.2);const $=No(s.wind,.05,.2,"flower"),J=H.map(E=>p(qy(E),$,O[E],([N,B,W],Q,st)=>{const I=1.35+Gt()*.7;m(N,B-.01,W,I);const A=U[E];st.setColorAt(Q,d.set(A[Math.floor(Gt()*A.length)]))})),Mt=Yy(),vt=[16766042,16751184,8366335,16747176,16773312],Dt=[[-1.8,3.4],[-2.6,2.8],[-1,3.8],[-2.4,3.8],[-1.4,4.3]].map(([E,N])=>b(E,N)).map((E,N)=>{const B=new $e({vertexColors:!0,color:vt[N],side:Te}),W={value:N*1.7};B.onBeforeCompile=st=>{st.uniforms.uT=s.wind,st.uniforms.uP=W,st.vertexShader=`uniform float uT, uP;
`+st.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float fl = .25 + .8 * (.5 + .5 * sin(uT * 14. + uP));
        float ax = abs(position.x);
        transformed.x = sign(position.x) * ax * cos(fl);
        transformed.y = ax * sin(fl);`)},B.customProgramCacheKey=()=>"butterfly-v9";const Q=new Yt(Mt,B);return Q.scale.setScalar(1.5),f.add(Q),{m:Q,h:E,i:N}}),et=[],lt=[],Ct=[],Lt=(E,N)=>s.isSand(E,N)&&e(E,N)&&x(E,N)&&n.normalY(E,N,.12)>.9&&-r.at(E,N)>.4,Ut=s.lounger;for(const[E,N]of[[.75,1.25],[-.55,1.35],[1.3,.6]]){const B=Ut.x+E,W=Ut.z+N;Lt(B,W)&&et.push([B,n.at(B,W),W])}for(let E=0;E<6e3&&(et.length<6||lt.length<40||Ct.length<10);E++){const N=(Gt()*2-1)*11,B=4+Gt()*7;if(!Lt(N,B))continue;const W=-r.at(N,B),Q=n.at(N,B);et.length<6&&W<1.5&&Gt()<.05?et.push([N,Q,B]):lt.length<40&&W<2.2&&Gt()<.2?lt.push([N,Q,B]):Ct.length<10&&W>.8&&W<2.5&&Gt()<.05&&Ct.push([N,Q,B])}for(const E of y)for(let N=0;N<5;N++){const B=Gt()*6.28,W=.25+Gt()*.2,Q=E[0]+Math.cos(B)*W,st=E[2]+Math.sin(B)*W;e(Q,st)&&x(Q,st)&&lt.push([Q,n.at(Q,st),st])}const ue=p(jy(),new Be({vertexColors:!0,roughness:.9,side:Te}),et,([E,N,B],W,Q)=>{m(E,N+.004,B,.035+Gt()*.012),Q.setColorAt(W,d.set(W%2?15764090:16031882))}),ge=p(new nn(1,10,6),new Be({roughness:.8}),lt,([E,N,B],W,Q)=>{const st=.012+Gt()*.016;l.setFromAxisAngle(u,Gt()*6.28),a.compose(h.set(E,N+st*.12,B),l,c.set(st*1.25,st*.32,st)),Q.setColorAt(W,d.set([11575956,13154984,11052190,13812396][W%4]))}),V=new Oe(.008,.016,1,6,4).rotateZ(Math.PI/2),ut=V.attributes.position;for(let E=0;E<ut.count;E++)ut.setZ(E,ut.getZ(E)+Math.sin((ut.getX(E)+.5)*3)*.04);V.computeVertexNormals();const dt=p(V,new Be({color:14207152,roughness:1}),Ct,([E,N,B])=>{l.setFromAxisAngle(u,Gt()*6.28),a.compose(h.set(E,N+.006,B),l,c.set(.2+Gt()*.2,1,1))},!0);function ht(E){for(const N of Dt){const B=E*.35+N.i*1.9,W=N.h.x+Math.sin(B)*.5+Math.sin(B*2.3)*.15,Q=N.h.z+Math.cos(B*.8)*.45,st=n.at(W,Q)+.7+Math.sin(E*1.3+N.i)*.15+Math.sin(E*5+N.i)*.02,I=N.h.x+Math.sin(B+.05)*.5+Math.sin((B+.05)*2.3)*.15,A=N.h.z+Math.cos((B+.05)*.8)*.45;N.m.position.set(W,st,Q),N.m.rotation.set(-.25,Math.atan2(I-W,A-Q),0,"YXZ")}}return ht(0),{group:f,oatMesh:S,fernMesh:D,shrubMesh:z,flowers:J,butterflies:Dt,starMesh:ue,flatMesh:ge,twigMesh:dt,update:ht,counts:{oats:_.length,ferns:w.length,shrubs:R.length,wildflowers:H.reduce((E,N)=>E+O[N].length,0),dunes:y.length,stars:et.length}}}let Ml=2027;const ie=()=>(Ml=Ml*16807%2147483647)/2147483647;function $y(s,t=13,e=.1){const n=Math.round(2*t/e),i=new Uint8Array(n*n*3),r=new Float32Array(n*n).fill(-99);return s.updateMatrixWorld(!0),s.traverse(o=>{if(!o.isMesh||!o.material.map?.image)return;const a=o.material.map.image,l=512,c=document.createElement("canvas");c.width=c.height=l;const h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(a,0,0,l,l);const u=h.getImageData(0,0,l,l).data,d=o.material.map.flipY,f=o.geometry.attributes.position,g=o.geometry.attributes.uv,x=o.geometry.index,p=new Float32Array(f.count*3),m=new P;for(let y=0;y<f.count;y++)m.fromBufferAttribute(f,y).applyMatrix4(o.matrixWorld),p[y*3]=m.x,p[y*3+1]=m.y,p[y*3+2]=m.z;const v=x?x.count:f.count;for(let y=0;y<v;y+=3){const _=x?x.getX(y):y,M=x?x.getX(y+1):y+1,S=x?x.getX(y+2):y+2,w=(p[_*3]+t)/e,R=(p[_*3+2]+t)/e,T=(p[M*3]+t)/e,b=(p[M*3+2]+t)/e,C=(p[S*3]+t)/e,D=(p[S*3+2]+t)/e,z=(b-D)*(w-C)+(C-T)*(R-D);if(Math.abs(z)<1e-9)continue;const U=Math.max(0,Math.ceil(Math.min(w,T,C))),H=Math.min(n-1,Math.floor(Math.max(w,T,C))),O=Math.max(0,Math.ceil(Math.min(R,b,D))),k=Math.min(n-1,Math.floor(Math.max(R,b,D)));for(let F=O;F<=k;F++)for(let X=U;X<=H;X++){const $=((b-D)*(X-C)+(C-T)*(F-D))/z,J=((D-R)*(X-C)+(w-C)*(F-D))/z,Mt=1-$-J;if($<0||J<0||Mt<0)continue;const vt=$*p[_*3+1]+J*p[M*3+1]+Mt*p[S*3+1],bt=F*n+X;if(vt<=r[bt])continue;r[bt]=vt;const Dt=$*g.getX(_)+J*g.getX(M)+Mt*g.getX(S);let et=$*g.getY(_)+J*g.getY(M)+Mt*g.getY(S);d&&(et=1-et);const lt=(Math.min(l-1,Math.max(0,et*l|0))*l+Math.min(l-1,Math.max(0,Dt*l|0)))*4;i[bt*3]=u[lt],i[bt*3+1]=u[lt+1],i[bt*3+2]=u[lt+2]}}}),(o,a,l)=>{const c=Math.round((o+t)/e),h=Math.round((a+t)/e);if(c<0||h<0||c>=n||h>=n)return l[0]=l[1]=l[2]=0,l;const u=(h*n+c)*3;return l[0]=i[u],l[1]=i[u+1],l[2]=i[u+2],l}}function Zy(){const s=[],t=[],e=[],n=[];for(let o=0;o<9;o++){const a=o/9*Math.PI*2+ie()*.8,l=.015+ie()*.05,c=.08+ie()*.11,h=.01+ie()*.007,u=.04+ie()*.07,d=Math.cos(a)*l,f=Math.sin(a)*l,g=Math.cos(a),x=Math.sin(a),p=-x,m=g,v=s.length/3,y=3;for(let _=0;_<=y;_++){const M=_/y,S=h*(1-M*.92),w=d+g*u*M*M,R=f+x*u*M*M,T=c*M;for(const b of[-1,1]){s.push(w+p*S*b,T,R+m*S*b),e.push(g*.3,1,x*.3);const C=.62+M*.55;t.push(C*(.9+M*.25),C,C*(.85-M*.2))}if(_<y){const b=v+_*2;n.push(b,b+1,b+2,b+1,b+3,b+2)}}}const r=new Ae;return r.setAttribute("position",new re(s,3)),r.setAttribute("normal",new re(e,3)),r.setAttribute("color",new re(t,3)),r.setIndex(n),r}function Uo(s,t,e){const n=new Be({roughness:.9,metalness:0,side:Te,...t});return n.onBeforeCompile=i=>{i.uniforms.uWind=s,Object.assign(i.uniforms,qr),i.vertexShader=`uniform float uWind;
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
normal = normalize(vNormal);`).replace("#include <opaque_fragment>",ga+`
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"foliage-v8"+e,n}function Jy(s){Ml=2027;const{terrain:t,group:e}=s,n=$y(s.base),i=[0,0,0],r=s.props.wooden_cabin,o=s.props.lighthouse,a=Math.cos(r.yaw),l=Math.sin(r.yaw),c=(E,N)=>{if(qn(E,N)||qn(E+.15,N)||qn(E-.15,N)||s.onPier(E,N))return!0;const B=E-r.x,W=N-r.z,Q=B*a-W*l,st=B*l+W*a;if(Math.abs(Q)<2.35&&st>-3.1&&st<1.6||Q>-2&&Q<1.6&&st>=1.6&&st<2.7||Q>-.6&&Q<1&&st>=2.7&&st<3.5||Math.hypot(E-o.x,N-o.z)<2.3)return!0;for(const[I,A]of s.palms)if(Math.hypot(E-I,N-A)<.4)return!0;for(const I of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(E-I.x,N-I.z)<.9)return!0;return!1},h=[],u=(E,N,B)=>N>E*.92&&N>B*1.6&&N>45;for(let E=0;E<9e4&&h.length<3600;E++){const N=(ie()*2-1)*12,B=-12+ie()*20,W=t.at(N,B);W<.45||(n(N,B,i),!u(i[0],i[1],i[2]))||t.normalY(N,B,.15)<.82||c(N,B)||Math.sin(N*1.3+B*.7)*Math.sin(B*1.1-N*.4)<-.55&&ie()<.6||h.push([N,W,B,i[0],i[1],i[2]])}const d=s.beach.shore,f=(E,N)=>{if(qn(E,N)||s.onPier(E,N)||Math.abs(E)<1.25&&N>s.pierRect.z0-.1)return!1;const B=E-r.x,W=N-r.z,Q=B*a-W*l,st=B*l+W*a;if(Math.abs(Q)<1.95*ce&&st>-2.55*ce&&st<1.2*ce||Q>-1.65*ce&&Q<1.3*ce&&st>=1.2*ce&&st<2.2*ce||Q>-.5*ce&&Q<.85*ce&&st>=2.2*ce&&st<2.9*ce||Math.hypot(E-o.x,N-o.z)<1.9)return!1;for(const[A,K]of s.palms)if(Math.hypot(E-A,N-K)<.32)return!1;for(const A of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(E-A.x,N-A.z)<.75)return!1;return Math.hypot(E-s.sideTable.x,N-s.sideTable.z)<.35?!1:t.at(E,N)>.08&&d.at(E,N)<-.6&&t.normalY(E,N,.12)>.75},g=[],x=(E,N,B,W,Q,st=1)=>{for(let I=0,A=0;I<Q&&A<Q*5;A++){const K=ie()*Math.PI*2,it=B+(W-B)*ie()*ie(),mt=E+Math.cos(K)*it,at=N+Math.sin(K)*it;f(mt,at)&&(g.push([mt,t.at(mt,at),at,st]),I++)}};for(const[E,N,B]of s.palms)x(E,N,.32,1.3*B,70,1.25);x(o.x,o.z,1.9,2.8,120,1.2);const p=(E,N,B,W=.35)=>{const Q=s.cabinLocal(E*ce,0,N*ce);x(Q.x,Q.z,0,W,B,1.2)};for(let E=-2.5;E<=1.2;E+=.35)p(-2.1,E,6),p(2.1,E,6);for(let E=-2;E<=2;E+=.35)p(E,-2.7,6);for(const E of[-1.8,-1.3,-.8,1,1.45])p(E,2.4,8);p(-.65,2.75,6,.2),p(1,2.75,6,.2);for(let E=-6.5;E<5.2;E+=.22)for(const N of[-1,1]){const B=-.42+N*(.78+ie()*.3);f(B,E)&&ie()<.8&&g.push([B,t.at(B,E),E+ie()*.2,1.05])}for(let E=0,N=0;E<3e4&&N<1100;E++){const B=(ie()*2-1)*11.5,W=-11+ie()*21,Q=t.at(B,W);let st=0;for(const[A,K]of[[.35,0],[-.35,0],[0,.35],[0,-.35]])st=Math.max(st,t.at(B+A,W+K)-Q);const I=Q>.38&&Q<.6&&W>3&&Math.sin(B*1.9+W*1.3)>.4;(st>.22||I&&ie()<.12)&&(Q<.3&&ie()<.7||f(B,W)&&(g.push([B,Q,W,1.1]),N++))}for(const E of[-1,1])x(E*1.5,s.pierRect.z0+.1,.05,.45,10,.8);x(s.lounger.x+.6,s.lounger.z-1.3,.05,.5,12,.8),x(s.bench.x+.9,s.bench.z-.6,.05,.4,8,.75),x(s.log.x,s.log.z,.8,1,6,.7);const m=new oe,v=new Pe,y=new P,_=new P,M=new P(0,1,0),S=new It,w=new Ln(Zy(),Uo(s.wind,{vertexColors:!0},.06),Math.max(1,h.length+g.length));w.count=h.length+g.length;const R=new It(7576130);h.forEach(([E,N,B,W,Q,st],I)=>{const A=.6+ie()*.75;v.setFromAxisAngle(M,ie()*Math.PI*2),m.compose(_.set(E,N-.01,B),v,y.set(A*1.2,A*(.7+ie()*.5),A*1.2)),w.setMatrixAt(I,m),S.setRGB(W/255,Q/255,st/255,ze),S.lerp(R,.45).offsetHSL((ie()-.5)*.04,.02,(ie()-.4)*.05),w.setColorAt(I,S)});const T=new It(10135130);g.forEach(([E,N,B,W],Q)=>{const st=h.length+Q,I=(.6+ie()*.55)*W*(N<.45?.75:1);v.setFromAxisAngle(M,ie()*Math.PI*2),m.compose(_.set(E,N-.012,B),v,y.set(I*1.3,I*(.8+ie()*.6),I*1.3)),w.setMatrixAt(st,m),S.copy(R).lerp(T,N<.5?.6:ie()*.3).offsetHSL((ie()-.5)*.04,0,(ie()-.5)*.06),w.setColorAt(st,S)}),w.receiveShadow=!0,w.computeBoundingSphere(),e.add(w);const b=[];for(let E=0;E<5;E++){const N=E/5*Math.PI*2;b.push(new Br(.014,6).rotateX(-Math.PI/2+.25).rotateY(-N).translate(Math.cos(N)*.014,.15,Math.sin(N)*.014))}const C=dl(b),D=new Oe(.003,.004,.15,3,1,!0).translate(0,.075,0),z=[];for(let E=0;E<h.length&&z.length<420;E+=1){const N=h[E*7919%h.length];Math.sin(N[0]*.9+1.3)*Math.cos(N[2]*1.1)<.15||ie()<.4||z.push(N)}for(const E of g)E[1]>.4&&ie()<.09&&z.push(E);const U=new Ln(C,Uo(s.wind,{emissive:2763306},.06),Math.max(1,z.length)),H=new Ln(D,Uo(s.wind,{color:6982202},.06),Math.max(1,z.length));U.count=H.count=z.length;const O=[16774364,16766042,11063536,16774364,16763976,12114164];z.forEach(([E,N,B],W)=>{const Q=.95+ie()*.6;v.setFromAxisAngle(M,ie()*6.28),m.compose(_.set(E+.03,N-.01,B),v,y.set(Q,Q,Q)),U.setMatrixAt(W,m),H.setMatrixAt(W,m),U.setColorAt(W,S.set(O[Math.floor(ie()*O.length)]))});for(const E of[U,H])E.receiveShadow=!0,E.computeBoundingSphere();const k=Ky(s,{tufts:h,free:f}),F=dl([0,1,2].map(E=>new Br(.018,7).rotateX(-Math.PI/2).translate(Math.cos(E*2.1)*.016,.03,Math.sin(E*2.1)*.016))),X=[];for(let E=0;E<h.length&&X.length<500;E+=7){const N=h[E];if(!(Math.sin(N[0]*1.7)*Math.cos(N[2]*1.3+1)<.2))for(let B=0;B<4;B++){const W=N[0]+(ie()-.5)*.3,Q=N[2]+(ie()-.5)*.3;f(W,Q)&&X.push([W,t.at(W,Q),Q])}}const $=new Ln(F,Uo(s.wind,{},.02),Math.max(1,X.length));$.count=X.length,X.forEach(([E,N,B],W)=>{const Q=.8+ie()*.7;v.setFromAxisAngle(M,ie()*6.28),m.compose(_.set(E,N,B),v,y.set(Q,Q,Q)),$.setMatrixAt(W,m),$.setColorAt(W,S.set(7313992).offsetHSL(0,0,(ie()-.5)*.06))}),$.receiveShadow=!0,$.computeBoundingSphere(),e.add($);const J=g.filter((E,N)=>N%5===0&&E[1]>.7&&E[2]<4.5&&(n(E[0],E[2],i),u(i[0],i[1],i[2]))),Mt=new nn(1,8,4,0,Math.PI*2,0,Math.PI/2),vt=new Ln(Mt,new Be({roughness:1}),Math.max(1,J.length));vt.count=J.length,J.forEach(([E,N,B],W)=>{const Q=.05+ie()*.08;v.setFromAxisAngle(M,ie()*6.28),m.compose(_.set(E,N-.01,B),v,y.set(Q*1.3,Q*.4,Q)),vt.setMatrixAt(W,m),vt.setColorAt(W,S.set(7179326).offsetHSL((ie()-.5)*.03,0,(ie()-.5)*.05))}),vt.receiveShadow=!0,vt.computeBoundingSphere(),e.add(vt);const bt=[],Dt=[],et=[],lt=(E,N,B,W)=>{for(let Q=0;Q<W;Q++){const st=ie()*6.28,I=B*Math.sqrt(ie()),A=E+Math.cos(st)*I,K=N+Math.sin(st)*I;!s.isSand(A,K)||!f(A,K)||(Q%3?bt:Dt).push([A,t.at(A,K),K])}};lt(s.lounger.x,s.lounger.z,1.8,60),lt(s.bench.x,s.bench.z,1.5,30),lt(s.campfire.x,s.campfire.z,1.6,30);for(const E of[-1,1])lt(E*1.7,s.pierRect.z0+.4,.9,30);for(const[E,N]of s.palms)lt(E,N,1.2,16);const Ct=bt.length,Lt=Dt.length;for(let E=0;E<4e4&&(bt.length<Ct+260||Dt.length<Lt+110||et.length<6);E++){const N=(ie()*2-1)*12,B=3+ie()*9;if(!s.isSand(N,B)||c(N,B))continue;const W=t.at(N,B);if(t.normalY(N,B,.12)<.9)continue;const Q=-d.at(N,B);if(Q<.35)continue;const st=Q<1.6;bt.length<Ct+260&&(st||ie()<.12)?bt.push([N,W,B]):Dt.length<Lt+110&&st?Dt.push([N,W,B]):et.length<6&&Q>1&&Q<2.4&&ie()<.05&&et.push([N,W,B])}const Ut=(E,N,B,W)=>{const Q=new Ln(E,B,Math.max(1,N.length));return Q.count=N.length,N.forEach((st,I)=>{W(st,I,Q),Q.setMatrixAt(I,m)}),Q.receiveShadow=!0,Q.computeBoundingSphere(),e.add(Q),Q},ue=new dn,ge=Ut(new ua(1,1),bt,new Be({roughness:.9}),([E,N,B],W,Q)=>{const st=.007+Math.pow(ie(),3)*.02;v.setFromEuler(ue.set(0,ie()*6.28,0)),m.compose(_.set(E,N+st*.15,B),v,y.set(st*1.3,st*.55,st)),Q.setColorAt(W,S.setHSL(.07+ie()*.04,.15+ie()*.15,.35+ie()*.2))}),V=new nn(1,10,4,0,Math.PI,0,Math.PI/2),ut=V.attributes.position;for(let E=0;E<ut.count;E++){const N=Math.atan2(ut.getZ(E),ut.getX(E)),B=1+.08*Math.sin(N*12);ut.setXYZ(E,ut.getX(E)*B,ut.getY(E)*.35,ut.getZ(E)*B)}V.computeVertexNormals();const dt=Ut(V,Dt,new Be({roughness:.7,side:Te}),([E,N,B],W,Q)=>{const st=.015+ie()*.016;v.setFromEuler(ue.set((ie()-.5)*.3,ie()*6.28,0)),m.compose(_.set(E,N+.002,B),v,y.set(st,st,st)),Q.setColorAt(W,S.set([16180948,15910056,15258288,16446698][W%4]))}),ht=Ut(new Oe(.014,.022,1,8).rotateZ(Math.PI/2),et,new Be({color:12098684,roughness:1}),([E,N,B])=>{const W=.18+ie()*.16;v.setFromEuler(ue.set(0,ie()*6.28,0)),m.compose(_.set(E,N+.008,B),v,y.set(W,.8,1))});return ht.castShadow=!0,{grass:w,flowers:U,clover:$,moss:vt,pebble:ge,shell:dt,wood:ht,counts:{grass:h.length+g.length,clover:X.length,moss:J.length,flowers:z.length,pebbles:bt.length,shells:Dt.length,woods:et.length,...k.counts},colorAt:n,flora:k}}const Qu=13808780,tf=12557942,Fo=13215864,ef=11768415;function nf(s,t,e,n,i,r){s.cyl(.09*i,.065*i,.14*i,12873802,t,e+.07*i,n,14),s.cyl(.1*i,.1*i,.03*i,13664346,t,e+.14*i,n,14),s.cyl(.085*i,.085*i,.01*i,5914672,t,e+.155*i,n,12);for(let o=0;o<9;o++){const a=o*2.4,l=.05*i;s.add(new nn(.035*i,6,4),o%2?6261306:7774278,t+Math.cos(a)*l,e+.19*i+o%3*.015*i,n+Math.sin(a)*l,.4,a,0,1.4,.5,.8)}r.forEach((o,a)=>{const l=a/r.length*6.28+.4,c=(a?.06:0)*i,h=t+Math.cos(l)*c,u=n+Math.sin(l)*c,d=e+(.27+a%2*.04+(a?0:.05))*i;s.tube([[t,e+.16*i,n],[(t+h)/2,(e+.16*i+d)/2,(n+u)/2],[h,d,u]],.005*i,6193718,4,3);for(let f=0;f<5;f++){const g=f/5*6.28;s.ball(.018*i,o,h+Math.cos(g)*.018*i,d,u+Math.sin(g)*.018*i,1,.45,1,6)}s.ball(.011*i,15906354,h,d+.006*i,u,1,.7,1,6)})}function yc(s,t,e,n,i,r,o){s.add(new nn(.03*i,10,4,0,Math.PI,0,Math.PI/2),r,t,e,n,0,o,0,1,.45,1)}function Qy(s){const t=new fe;t.name="decor",s.group.add(t);const e=[],n=(x,p,m,v=0,y=5)=>{x.add(p);const _=xl(16754768,m,.2);_.position.copy(p.position),x.add(_);let M=null;return v&&(M=new ns(16754768,0,y,1.6),M.position.copy(p.position),x.add(M)),e.push({glass:p,h:_,pl:M,lightI:v,size:m}),_},i=s.sideTable,r=new fe;r.position.set(i.x,i.y,i.z),r.rotation.y=s.lounger.yaw+.25,t.add(r);{const x=new Ar,p=.4;x.cyl(.21,.2,.03,Qu,0,p,0,24),x.cyl(.17,.17,.02,tf,0,p-.025,0,20);for(let w=0;w<3;w++){const R=w/3*Math.PI*2+.5;x.tube([[Math.cos(R)*.12,p-.02,Math.sin(R)*.12],[Math.cos(R)*.15,p*.5,Math.sin(R)*.15],[Math.cos(R)*.18,-.05,Math.sin(R)*.18]],.018,tf,4,6)}x.cyl(.14,.14,.018,Qu,0,.14,0,18);for(let w=0;w<3;w++){const R=.158+w*.017,T=.4+w*.05;x.box(.19,.016,.13,16446178,0,R,0,T),x.add(new Oe(.008,.008,.13,8),16446178,Math.cos(T)*.095,R,-Math.sin(T)*.095,Math.PI/2,T,0);for(const b of[-.055,0,.055])x.box(.018,.0175,.132,b?6993088:15769736,Math.cos(T)*b,R,-Math.sin(T)*b,T)}const m=p+.015,v=.08,y=-.06;x.add(new nn(.055,16,12,0,Math.PI*2,.6,Math.PI-.6),9402952,v,m+.048,y,0,0,0,1,.92,1),x.cyl(.032,.032,.004,16512224,v,m+.089,y,14),x.tube([[v,m+.08,y],[v+.015,m+.15,y],[v+.035,m+.17,y]],.004,15759978,8,5);for(let w=0;w<5;w++){const R=w*1.256;x.ball(.01,16761036,v-.03+Math.cos(R)*.01,m+.095,y+.012+Math.sin(R)*.01,1,.4,1,5)}x.ball(.006,15906354,v-.03,m+.1,y+.012,1,1,1,5);const _=-.07,M=.03,S=.3;x.box(.16,.006,.11,4161420,_,m+.003,M,S);for(const w of[-1,1]){const R=Math.cos(S)*w*.038,T=-Math.sin(S)*w*.038;x.box(.074,.01,.1,16775400,_+R,m+.012,M+T,S,0,w*.08);for(let b=0;b<4;b++){const C=-.03+b*.02;x.box(.046,.002,.003,12892324,_+R+Math.sin(S)*C,m+.018,M+T+Math.cos(S)*C,S)}}yc(x,.09,m,.08,.8,15910056,.6),yc(x,.13,m,.03,.6,16446698,2.1),yc(x,-.08,m,-.11,.7,15258288,1.2),r.add(x.build("soft",{side:Te}))}const o=s.props.wooden_cabin,a=new fe;o.holder.add(a);const l=x=>x*ce;{const x=new Ar;nf(x,l(-.85),l(1.205),l(2.065),1.35,[16162996,16774888,16765502,16162996,10270964]),nf(x,l(-1.335),l(1.195),l(1.6),1.25,[16765502,16774888,10270964,16765502]);const p=l(.8),m=l(1.42),v=Ps.deck.y;x.add(new Oe(.15,.12,.26,14,1,!0),11041360,p,v+.13,m),x.cyl(.12,.12,.02,9068608,p,v+.01,m,14),x.cyl(.135,.135,.01,6990008,p,v+.2,m,14);for(const w of[.06,.2])x.add(new ki(w<.1?.128:.145,.01,5,16),5918792,p,v+w,m,Math.PI/2);x.add(new ki(.15,.008,5,14,Math.PI),5918792,p,v+.26,m,0,.5,0);const y=l(.78),_=l(1.72),M=Ps.deck.y;for(let w=0;w<4;w++)x.coil(y,M+.016+w*.026,_,.11-w*.01,1.05,0,.016,w%2?Fo:ef,.005);x.tube([[y-.1,M+.018,_],[y-.16,M+.015,_+.05],[y-.18,M+.015,_+.12]],.014,Fo,8,5);const S=new Yt(new Oe(.05,.05,.14,8),new $e({color:16760944,toneMapped:!1}));S.position.set(l(-1.175),l(1.9),l(1.24)),a.add(x.build("soft",{side:Te})),n(a,S,1.4)}const c=new Ie({uniforms:{uA:{value:.1}},transparent:!0,depthWrite:!1,blending:en,side:si,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uA; varying vec2 vUv;
      void main(){ vec2 q = vUv - .5; float r = length(q * vec2(1., 1.2));
        float a = (1. - smoothstep(.1, .75, r)) * .6 + .4;
        gl_FragColor = vec4(vec3(1.6, .85, .32) * a * uA, a * uA); }`}),h=[];for(const x of Object.values(ld)){if(x.name==="door")continue;const p=new Yt(new fn(x.w,x.h),c),m=.03;x.wall==="front"?p.position.set(x.x,x.y,x.z+m):x.wall==="left"?(p.position.set(x.x-m,x.y,x.z),p.rotation.y=-Math.PI/2):(p.position.set(x.x+m,x.y,x.z),p.rotation.y=Math.PI/2),p.renderOrder=4,a.add(p);const v=xl(16754768,Math.max(x.w,x.h)*1.8,0);v.position.copy(p.position);const y=new P(0,0,.25).applyEuler(p.rotation);v.position.add(y),a.add(v),h.push(v)}const u=new fe;t.add(u);{const x=new Ar,p=s.pierPosts,m=s.deckY,v=[p.filter(T=>T.x<0),p.filter(T=>T.x>0)];for(const T of v)T.forEach((b,C)=>{const D=Math.min(.23,b.radius)+.012,z=m+(b.topY-m)*.55;x.coil(b.x,z,b.z,D,2.2,.035,.016,Fo,.004);const U=T[C+1];if(U&&C>0){const H=Math.sign(b.x),O=Math.min(.23,U.radius)+.012,k=m+(U.topY-m)*.55,F=[];for(let X=0;X<=10;X++){const $=X/10,J=qt.lerp(b.x+H*D,U.x+H*O,$),Mt=qt.lerp(b.z,U.z,$),vt=qt.lerp(z,k,$)-Math.sin($*Math.PI)*.16;F.push([J,vt,Mt])}x.tube(F,.014,ef,20,5)}});const y=[[-1,12.5,15900810],[-1,14.6,9226432],[1,12.4,15253626],[1,14.6,16038064]];for(const[T,b,C]of y){const D=T*1.42,z=Math.max(.16,m-.2);x.ball(.1,C,D,z,b,1,1.25,1,12),x.cyl(.103,.103,.04,16446178,D,z,b,12),x.cyl(.03,.04,.04,6969930,D,z+.13,b,8),x.tube([[D,z+.14,b],[D-T*.06,m-.02,b],[D-T*.16,m+.015,b+.02]],.012,Fo,8,4)}const _=v[1][v[1].length-1],M=_.x,S=_.z,w=_.topY-.03;x.cyl(.04,.055,.7,9071180,M,w+.35,S,8),x.cyl(.06,.06,.04,4864560,M,w+.04,S,8);const R=H1(x,M,w+.71,S,1.3);u.add(x.build("drift")),n(u,R,1.6,4.5,6.5)}s.pier.traverse(x=>{if(!x.isMesh)return;const p=x.material;p.onBeforeCompile=m=>{xa(m,"drift"),m.fragmentShader=m.fragmentShader.replace("diffuseColor.rgb = c;",`
        float tide = 1. - smoothstep(.06, .2, vPaintW.y + (pNoise(vPaintW * 9.) - .5) * .08);
        c = mix(c, c * vec3(.5, .52, .46), tide * .85);
        c = mix(c, vec3(.16, .2, .1), (1. - smoothstep(-.02, .08, vPaintW.y)) * .35);
        diffuseColor.rgb = c;`)},p.customProgramCacheKey=()=>"pier-tide-v9",p.needsUpdate=!0});let d=0;function f(x){d=x==="dusk"?1:0;const p=x==="noon";c.uniforms.uA.value=d?1:p?.04:.14;for(const m of h)m.material.opacity=d?.4:0;for(const m of e)m.glass.material.color.set(d?16763e3:p?15255712:16765072),m.h.material.opacity=d?.85:p?.08:.32,m.h.scale.setScalar(m.size*(d?1.5:1)),m.pl&&(m.pl.intensity=d?m.lightI:0)}function g(x){d&&e.forEach((p,m)=>{p.h.material.opacity=.85+Math.sin(x*5+m)*.04})}return f("morning"),{group:t,table:r,porch:a,pierG:u,setTime:f,update:g}}const Yo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tM=new pa(-1,1,1,-1,0,1);class eM extends Ae{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const nM=new eM;class Ql{constructor(t){this._mesh=new Yt(nM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class iM extends tr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fr.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ql(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sf extends tr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class sM extends tr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class rM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new St);this._width=n.width,this._height=n.height,e=new Zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ui}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iM(Yo),this.copyPass.material.blending=Ai,this.clock=new Q0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sf!==void 0&&(o instanceof sf?n=!0:o instanceof sM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class oM extends tr{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const aM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xs extends tr{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Zn(r,o,{type:ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Zn(r,o,{type:ui});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Zn(r,o,{type:ui});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=aM;this.highPassUniforms=Fr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new St(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fr.clone(Yo.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,blending:en,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new $e,this._fsQuad=new Ql(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new St(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Xs.BlurDirectionX=new St(1,0);Xs.BlurDirectionY=new St(0,1);const zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class cM extends tr{constructor(){super(),this.uniforms=Fr.clone(zo.uniforms),this.material=new P0({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new Ql(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===Le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===of?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===af?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function lM(s,t,e){const n=s.getDrawingBufferSize(new St),i=new Zn(n.x,n.y,{type:ui,samples:4}),r=new rM(s,i);r.setPixelRatio(s.getPixelRatio()),r.setSize(innerWidth,innerHeight),r.addPass(new oM(t,e));const o=new Xs(new St(innerWidth/2,innerHeight/2),.24,.55,.86);return r.addPass(o),r.addPass(new cM),{composer:r,bloom:o,render(){r.render()},resize(a,l){r.setPixelRatio(s.getPixelRatio()),r.setSize(a,l)},setTime(a){o.strength=a==="dusk"?.3:.22,o.threshold=a==="dusk"?.82:.88}}}const qs=document.createElement("div");qs.className="loading";qs.textContent="正在登上小岛……";document.body.append(qs);async function hM(){const s=document.getElementById("app"),t=new X_({antialias:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=bl,t.toneMapping=wl,t.outputColorSpace=ze,s.append(t.domElement);const e=new Vp,n=new En(50,innerWidth/innerHeight,.05,900),i=new dy(n,t.domElement),r=new Py,[o,a]=await Promise.all([X1(e),$l.create(e)]),l=q1(e,t),c=Q1(e,o.props.wooden_cabin),h=Jy(o),u=Oy(o),d=Hy(o),f=Vy(o),g=Qy(o),x=lM(t,e,n),p={renderer:t,scene:e,camera:n,orbit:i,island:o,ocean:l,cabin:c,foliage:h,atmo:u,prints:d,dust:f,decor:g,post:x,boy:a,audio:r,space:"island",time:0,paused:!1},m=new Iy({times:ql,onTime:U=>p.setTime(U),onMute:U=>r.setMuted(U),onAction:()=>p.action(),onSkipToggle:()=>p.skip.forced=!p.skip.forced,onThrowStart:()=>{r.init(),p.throwStart()},onThrowEnd:()=>p.skip.release()});p.hud=m,p.setTime=U=>{l.setTime(U),u.setTime(U),d.setTime(U),f.setTime(U),m.setTime(U),c.setTime(U),g.setTime(U),x.setTime(U),p.skip&&p.skip.fx.tint.set(U==="dusk"?16767152:16777215)},m.setTime(l.time);const v=p.furniture=new Cy({boy:a,island:o,cabin:c,hud:m}),y=p.skip=new by({scene:e,boy:a,island:o,hud:m,audio:r}),_=new P;a.onStep=U=>{const H=o.layerAt(a.position.x,a.position.z);if(r.step(p.space!=="island"||o.onPier(a.position.x,a.position.z)||!!H),p.space!=="island"||a.gaitAmt<.3||H)return;const O=gd(a.jog),k=a.stride*O*.5*a.gaitAmt+.02,F=U==="L"?.08:-.08,X=Math.sin(a.yaw),$=Math.cos(a.yaw);if(_.set(a.position.x+X*k+$*F,0,a.position.z+$*k-X*F),d.add(_.x,_.z,a.yaw,U),a.jog>.45){const J=-a.stride*O*.5-.04;f.puff(a.position.x+X*J-$*F,a.position.z+$*J+X*F,-X,-$,4,a.jog)}},a.onLand=()=>{const U=a.position,H=o.layerAt(U.x,U.z);r.step(p.space!=="island"||o.onPier(U.x,U.z)||!!H),p.space==="island"&&!H&&f.burst(U.x,U.z)};const M=o.gallery;p.world=()=>p.space==="cabin"?c:p.space==="lighthouse"?M:o,p.setSpace=(U,H=!1)=>{const O=p.space;p.space=U,p.camTween=null,H||(p.doorWalk=null,p.busy=!1,c.setDoor(0)),o.nav.climber=!1;const k=U==="cabin",F=U==="lighthouse";i.clamp=k?J=>c.clampCamera(J):F?null:J=>{const Mt=o.getTerrainHeight(J.x,J.z);J.y=Math.max(J.y,Math.max(Mt,0)+.3)},i.occlude=k?null:F?J=>M.occludes(J):(J,Mt)=>o.occludes(J,Mt);const X={yaw:i.yaw,dist:i.dist,pitch:i.pitch};let $;if(k)a.place(c.entry.x,c.entry.y,c.entry.z,c.yaw+Math.PI),$={yaw:c.yaw+Math.PI-.35,dist:2.2,pitch:.42};else if(F)a.place(M.top.x,M.top.y,M.top.z,M.doorYaw+.35),$={yaw:M.doorYaw+.35+1.25,dist:3,pitch:.3};else if(O==="lighthouse"){const J=M.entry;a.place(J.x,J.y,J.z,M.doorYaw),$={yaw:a.yaw-Math.PI*.5,dist:4.2,pitch:.32}}else{const J=o.cabinDoor;a.place(J.x,J.y,J.z,c.yaw),$={yaw:a.yaw+.35,dist:3.6,pitch:.3}}H?($.yaw=X.yaw+Math.atan2(Math.sin($.yaw-X.yaw),Math.cos($.yaw-X.yaw)),p.camTween={from:X,to:$,t:0}):(Object.assign(i,$),i.follow(a.position.clone().add(new P(0,.7,0)),0,!0))};const S=U=>{if(p.busy)return;const H=U==="lighthouse"||p.space==="lighthouse";if(p.busy=!0,H){m.setFade(!0),setTimeout(()=>{p.setSpace(U),m.setFade(!1),p.busy=!1},220);return}const O=a.position.clone(),k=(U==="cabin"?c.entry:o.cabinDoor).clone(),F=U==="cabin"?[o.cabinDoor.clone(),k]:[c.exit.clone(),k];p.doorWalk={path:[O,...F],space:U,t:0}};p.transition=S,p.context=()=>{if(p.busy)return null;if(v.active)return v.active.i===v.active.seq.length-1?{key:"E",text:v.active.it.kind==="bed"?"起床":"起身",fn:()=>v.exit()}:null;if(y.busy)return null;const U=a.position;if(p.space==="cabin"&&Math.hypot(U.x-c.exit.x,U.z-c.exit.z)<.6)return{key:"E",text:"走出木屋",fn:()=>S("island")};const H=v.nearest(p.space);return H?{key:"E",text:H.label,fn:()=>v.enter(H)}:p.space==="lighthouse"?Math.hypot(U.x-M.exit.x,U.z-M.exit.z)<.75?{key:"E",text:"下灯塔",fn:()=>S("island")}:null:p.space==="island"&&Math.hypot(U.x-o.cabinDoor.x,U.z-o.cabinDoor.z)<1.1&&Math.abs(U.y-o.cabinDoor.y)<.3?{key:"E",text:"进入木屋",fn:()=>S("cabin")}:p.space==="island"&&Math.hypot(U.x-M.entry.x,U.z-M.entry.z)<1.5?{key:"E",text:"登塔观景",fn:()=>S("lighthouse")}:p.space==="island"&&y.zone()?{key:"F",text:"按住蓄力打水漂",fn:()=>{y.begin()&&setTimeout(()=>y.release(),900)}}:null},p.action=()=>p.context()?.fn();const w=new Set;addEventListener("keydown",U=>{if(r.init(),w.add(U.code),U.code==="Space"&&(U.preventDefault(),U.repeat||p.jump()),U.code==="KeyF"&&!U.repeat&&p.throwStart(),U.code==="KeyE"&&!U.repeat){const H=p.context();H?.key==="E"&&H.fn()}}),addEventListener("keyup",U=>{w.delete(U.code),U.code==="KeyF"&&y.release()}),addEventListener("blur",()=>{w.clear(),y.release()}),p.canThrow=()=>p.space==="island"&&!v.active&&!p.busy&&!y.busy&&!a.airborne&&!!y.zone(),p.throwStart=()=>{p.canThrow()&&y.begin()},p.canJump=()=>!v.active&&!p.busy&&!y.busy&&!a.locked,p.jump=()=>{p.canJump()&&a.jump()};const R=p.touch=new By({onWake:()=>r.init(),onAction:()=>{const U=p.context();U?.key==="E"&&U.fn()},onThrowStart:()=>{p.canThrow()?y.begin():p.space==="island"&&!y.busy&&!v.active&&m.toast("走到海边或栈桥尽头再打水漂吧")},onThrowEnd:()=>y.release(),onThrowAim:(U,H)=>y.nudgeAim(-U*.006,-H*.004),onJump:()=>p.jump()});let T=null;t.domElement.addEventListener("pointerdown",U=>{if(r.init(),!(U.button!==0||U.pointerType!=="mouse"||!p.canThrow())){if(y.forced){y.begin()&&(i.blockDrag=!0);return}T={x:U.clientX,y:U.clientY,t:setTimeout(()=>{T=null,p.canThrow()&&y.begin()&&(i.blockDrag=!0)},220)}}}),addEventListener("pointermove",U=>{T&&Math.hypot(U.clientX-T.x,U.clientY-T.y)>6&&(clearTimeout(T.t),T=null)}),addEventListener("pointerup",()=>{T&&(clearTimeout(T.t),T=null),i.blockDrag&&(i.blockDrag=!1,y.release())});const b=()=>{t.setSize(innerWidth,innerHeight),x.resize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<1?68:50,n.updateProjectionMatrix()};addEventListener("resize",b),b();const C=(...U)=>U.some(H=>w.has(H))?1:0;p.step=U=>{p.time+=U;const H=C("KeyW","ArrowUp")-C("KeyS","ArrowDown")||R.y,O=C("KeyD","ArrowRight")-C("KeyA","ArrowLeft")||R.x,k=new P;if(!y.busy&&!p.busy&&(H||O)){const bt=i.forward(),Dt=new P(-bt.z,0,bt.x);k.addScaledVector(bt,H).addScaledVector(Dt,O),k.length()>1&&k.normalize()}y.update(U,y.state==="charge"?-O:0,y.state==="charge"?H:0);const F=!!C("ShiftLeft","ShiftRight")||Math.hypot(R.x,R.y)>=.65;if(p.doorWalk){const bt=p.doorWalk;bt.t=Math.min(1,bt.t+U/1.1);const[Dt,et,lt]=bt.path,Ct=Dt.distanceTo(et),Lt=et.distanceTo(lt),Ut=Ct+Lt||1,ue=qt.smoothstep(bt.t,.12,1),ge=ue*Ut,[V,ut,dt]=ge<Ct?[Dt,et,ge/(Ct||1)]:[et,lt,(ge-Ct)/(Lt||1)],ht=V.clone().lerp(ut,dt),E=Math.atan2(ut.x-V.x,ut.z-V.z);a.place(ht.x,ht.y,ht.z,E),a.phase=(a.phase+U*2.4)%1,a.setPose(Kl(a.phase,.36,.3+.7*Math.sin(Math.PI*ue),0)),c.setDoor(qt.smoothstep(bt.t,0,.3)),bt.t>=1&&(p.doorWalk=null,p.setSpace(bt.space,!0),p.busy=!1)}else c.doorOpen>0&&c.setDoor(Math.max(0,c.doorOpen-U*2.2)),a.update(U,k,p.world(),F);if(p.camTween){const bt=p.camTween;bt.t=Math.min(1,bt.t+U/.8);const Dt=bt.t*bt.t*(3-2*bt.t);for(const et of["yaw","dist","pitch"])i[et]=bt.from[et]+(bt.to[et]-bt.from[et])*Dt;bt.t>=1&&(p.camTween=null)}v.update(U),o.update(p.time),u.update(p.time,n),h.flora.update(p.time),g.update(p.time),u.motes.visible=p.space!=="cabin",d.update(p.time),f.update(U);const X=v.active?v.focus():a.position.clone().add(new P(0,.7,0));if(!v.active&&a.airborne&&(X.y=a.groundY+.7+(a.position.y-a.groundY)*.45),y.busy&&!i.fixed){const bt=y.state==="fly"||y.state==="done"?y.flyDir:y.dir(),Dt=Math.atan2(-bt.x,-bt.z)+(n.aspect<1?.25:.55),et=Math.atan2(Math.sin(Dt-i.yaw),Math.cos(Dt-i.yaw));if((y.state==="charge"||y.state==="throw")&&(i.yaw+=et*Math.min(1,U*4),i.pitch+=(.38-i.pitch)*Math.min(1,U*3),i.dist+=(4.6-i.dist)*Math.min(1,U*3)),X.addScaledVector(bt,.8),y.state==="fly"||y.state==="done"){const lt=y.state==="fly"?y.stone.position:y.endPos,Ct=y.state==="fly"?qt.smoothstep(y.t,.25,1.1):1-qt.smoothstep(y.t,.7,1.8),Lt=lt.clone().addScaledVector(bt,-1).setY(.2);X.lerp(Lt,Ct*.92),i.yaw+=et*Math.min(1,U*2),i.pitch+=((Ct>.3?.3:.38)-i.pitch)*Math.min(1,U*2),i.dist+=((Ct>.3?5:4.6)-i.dist)*Math.min(1,U*2)}}i.follow(X,U),l.update(p.time,n,a.position),u.horizon.update(p.time,n);const $=p.context(),J=R.active&&$?.key==="F"?null:$;m.setPrompt(J?.key,J?.text);const Mt=y.state==="charge"||p.canThrow();m.setThrow(Mt,y.state==="charge"),R.update($?.key==="E",Mt,$?.key==="E"?$.text:"",p.canJump());const vt=Math.hypot(a.position.x-o.campfire.x,a.position.z-o.campfire.z);r.update(U,p.space==="cabin"?.35:1,p.space==="cabin"?0:Math.max(0,1-vt/6))},p.render=()=>x.render();const D=new P(0,0,8);p.setSpace("island"),a.place(D.x,o.getTerrainHeight(D.x,D.z),D.z,0),i.yaw=Math.PI,i.follow(a.position.clone().add(new P(0,.7,0)),0,!0),Ly(p);let z=performance.now();t.setAnimationLoop(U=>{const H=Math.min(.05,(U-z)/1e3);z=U,!p.paused&&(p.step(H),p.render())}),qs.style.opacity=0,setTimeout(()=>qs.remove(),700)}hM().catch(s=>{console.error(s),qs.textContent="加载失败："+s.message});
