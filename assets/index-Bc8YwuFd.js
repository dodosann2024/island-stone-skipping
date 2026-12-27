(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const $c="180",Tf=0,Al=1,Ef=2,vu=1,yu=2,ci=3,xi=0,gn=1,Ce=2,Ci=0,Ms=1,yn=2,Rl=3,Cl=4,Af=5,Xi=100,Rf=101,Cf=102,Pf=103,Lf=104,If=200,Df=201,Nf=202,Uf=203,ec=204,nc=205,Ff=206,Of=207,zf=208,Bf=209,kf=210,Hf=211,Vf=212,Gf=213,Wf=214,ic=0,sc=1,rc=2,Es=3,oc=4,ac=5,cc=6,lc=7,Mu=0,Xf=1,qf=2,Pi=0,Yf=1,jf=2,Kf=3,Su=4,Zf=5,$f=6,Jf=7,Pl="attached",Qf="detached",bu=300,As=301,Rs=302,hc=303,uc=304,Go=306,_i=1e3,ui=1001,Lo=1002,un=1003,wu=1004,or=1005,Mn=1006,So=1007,fi=1008,Qn=1009,Tu=1010,Eu=1011,mr=1012,Jc=1013,Yi=1014,zn=1015,Cr=1016,Qc=1017,tl=1018,gr=1020,Au=35902,Ru=35899,Cu=1021,Pu=1022,An=1023,xr=1026,_r=1027,Wo=1028,el=1029,Lu=1030,nl=1031,il=1033,bo=33776,wo=33777,To=33778,Eo=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,vc=37808,yc=37809,Mc=37810,Sc=37811,bc=37812,wc=37813,Tc=37814,Ec=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Lc=37820,Ic=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,zc=36285,Bc=36286,vr=2300,yr=2301,na=2302,Ll=2400,Il=2401,Dl=2402,td=2500,ed=0,Iu=1,kc=2,nd=3200,id=3201,Du=0,sd=1,hi="",Pe="srgb",xn="srgb-linear",Io="linear",Se="srgb",$i=7680,Nl=519,rd=512,od=513,ad=514,Nu=515,cd=516,ld=517,hd=518,ud=519,Hc=35044,Ss=35048,Ul="300 es",Jn=2e3,Do=2001;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const lr=Math.PI/180,Cs=180/Math.PI;function Bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function sl(s,t){return(s%t+t)%t}function fd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function dd(s,t,e){return s!==t?(e-s)/(t-s):0}function hr(s,t,e){return(1-e)*s+e*t}function pd(s,t,e,n){return hr(s,t,1-Math.exp(-e*n))}function md(s,t=1){return t-Math.abs(sl(s,t*2)-t)}function gd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function _d(s,t){return s+Math.floor(Math.random()*(t-s+1))}function vd(s,t){return s+Math.random()*(t-s)}function yd(s){return s*(.5-Math.random())}function Md(s){s!==void 0&&(Fl=s);let t=Fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(s){return s*lr}function bd(s){return s*Cs}function wd(s){return(s&s-1)===0&&s!==0}function Td(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ed(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ad(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ne={DEG2RAD:lr,RAD2DEG:Cs,generateUUID:Bn,clamp:fe,euclideanModulo:sl,mapLinear:fd,inverseLerp:dd,lerp:hr,damp:pd,pingpong:md,smoothstep:gd,smootherstep:xd,randInt:_d,randFloat:vd,randFloatSpread:yd,seededRandom:Md,degToRad:Sd,radToDeg:bd,isPowerOfTwo:wd,ceilPowerOfTwo:Td,floorPowerOfTwo:Ed,setQuaternionFromProperEuler:Ad,normalize:ve,denormalize:Wn};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*x,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const y=Math.sqrt(M),b=Math.atan2(y,m*_);g=Math.sin(g*b)/y,a=Math.sin(a*b)/y}const v=a*_;if(l=l*g+d*v,c=c*g+f*v,h=h*g+p*v,u=u*g+x*v,g===1-a){const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new L,Ol=new Ne;class le{constructor(t,e,n,i,r,o,a,l,c){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],M=i[4],v=i[7],y=i[2],b=i[5],T=i[8];return r[0]=o*x+a*_+l*y,r[3]=o*g+a*M+l*b,r[6]=o*m+a*v+l*T,r[1]=c*x+h*_+u*y,r[4]=c*g+h*M+u*b,r[7]=c*m+h*v+u*T,r[2]=d*x+f*_+p*y,r[5]=d*g+f*M+p*b,r[8]=d*m+f*v+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new le;function Uu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rd(){const s=Mr("canvas");return s.style.display="block",s}const zl={};function Sr(s){s in zl||(zl[s]=!0,console.warn(s))}function Cd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Bl=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const s={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Io:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xn]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Bl,fromXYZ:kl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),s}const ge=Pd();function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ji;class Ld{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=Mr("canvas")),Ji.width=t.width,Ji.height=t.height;const i=Ji.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Id=0;class rl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ra(i[o].image)):r.push(ra(i[o]))}else r=ra(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ra(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ld.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dd=0;const oa=new L;class Ge extends Os{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=ui,i=ui,r=Mn,o=fi,a=An,l=Qn,c=Ge.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Bn(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=bu;Ge.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,i=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,y=(m+1)/2,b=(h+d)/4,T=(u+x)/4,R=(p+g)/4;return M>v&&M>y?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=T/n):v>y?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=R/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=T/r,i=R/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nd extends Os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ge(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new rl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends Nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fu extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ud extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Ur.subVectors(this.max,Ws),Qi.subVectors(t.a,Ws),ts.subVectors(t.b,Ws),es.subVectors(t.c,Ws),yi.subVectors(ts,Qi),Mi.subVectors(es,ts),Ni.subVectors(Qi,es);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Ni.z,Ni.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Ni.z,0,-Ni.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Ni.y,Ni.x,0];return!aa(e,Qi,ts,es,Ur)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,Qi,ts,es,Ur))?!1:(Fr.crossVectors(yi,Mi),e=[Fr.x,Fr.y,Fr.z],aa(e,Qi,ts,es,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new L,new L,new L,new L,new L,new L,new L,new L],Hn=new L,Nr=new kn,Qi=new L,ts=new L,es=new L,yi=new L,Mi=new L,Ni=new L,Ws=new L,Ur=new L,Fr=new L,Ui=new L;function aa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ui.fromArray(s,r);const a=i.x*Math.abs(Ui.x)+i.y*Math.abs(Ui.y)+i.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fd=new kn,Xs=new L,ca=new L;class ti{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);const e=Xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(ca)),this.expandByPoint(Xs.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ii=new L,la=new L,Or=new L,Si=new L,ha=new L,zr=new L,ua=new L;class Xo{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){la.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(la);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=Si.dot(this.direction),l=-Si.dot(Or),c=Si.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(la).addScaledVector(Or,d),f}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),i=ii.dot(ii)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,r){ha.subVectors(e,t),zr.subVectors(n,t),ua.crossVectors(ha,zr);let o=this.direction.dot(ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);const l=a*this.direction.dot(zr.crossVectors(Si,zr));if(l<0)return null;const c=a*this.direction.dot(ha.cross(Si));if(c<0||l+c>o)return null;const h=-a*Si.dot(ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,zd)}lookAt(t,e,n){const i=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),bi.crossVectors(n,bn),bi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),bi.crossVectors(n,bn)),bi.normalize(),Br.crossVectors(bn,bi),i[0]=bi.x,i[4]=Br.x,i[8]=bn.x,i[1]=bi.y,i[5]=Br.y,i[9]=bn.y,i[2]=bi.z,i[6]=Br.z,i[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],M=n[7],v=n[11],y=n[15],b=i[0],T=i[4],R=i[8],w=i[12],S=i[1],E=i[5],A=i[9],U=i[13],G=i[2],H=i[6],B=i[10],z=i[14],F=i[3],q=i[7],at=i[11],j=i[15];return r[0]=o*b+a*S+l*G+c*F,r[4]=o*T+a*E+l*H+c*q,r[8]=o*R+a*A+l*B+c*at,r[12]=o*w+a*U+l*z+c*j,r[1]=h*b+u*S+d*G+f*F,r[5]=h*T+u*E+d*H+f*q,r[9]=h*R+u*A+d*B+f*at,r[13]=h*w+u*U+d*z+f*j,r[2]=p*b+x*S+g*G+m*F,r[6]=p*T+x*E+g*H+m*q,r[10]=p*R+x*A+g*B+m*at,r[14]=p*w+x*U+g*z+m*j,r[3]=_*b+M*S+v*G+y*F,r[7]=_*T+M*E+v*H+y*q,r[11]=_*R+M*A+v*B+y*at,r[15]=_*w+M*U+v*z+y*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,M=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,v=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,y=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,b=e*_+n*M+i*v+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=_*T,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*m-n*d*m)*T,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*m+n*l*m)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=M*T,t[5]=(h*g*r-p*d*r+p*i*f-e*g*f-h*i*m+e*d*m)*T,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*m-e*l*m)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=v*T,t[9]=(p*u*r-h*x*r-p*n*f+e*x*f+h*n*m-e*u*m)*T,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=y*T,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*g+e*u*g)*T,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=l*c,M=l*h,v=l*u,y=n.x,b=n.y,T=n.z;return i[0]=(1-(x+m))*y,i[1]=(f+v)*y,i[2]=(p-M)*y,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+m))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+M)*T,i[9]=(g-_)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ns.set(i[0],i[1],i[2]).length();const o=ns.set(i[4],i[5],i[6]).length(),a=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Vn.copy(this);const c=1/r,h=1/o,u=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Jn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Do)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Jn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Jn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Do)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new L,Vn=new $t,Od=new L(0,0,0),zd=new L(1,1,1),bi=new L,Br=new L,bn=new L,Hl=new $t,Vl=new Ne;class tn{constructor(t=0,e=0,n=0,i=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class Ou{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bd=0;const Gl=new L,is=new Ne,si=new $t,kr=new L,qs=new L,kd=new L,Hd=new Ne,Wl=new L(1,0,0),Xl=new L(0,1,0),ql=new L(0,0,1),Yl={type:"added"},Vd={type:"removed"},ss={type:"childadded",child:null},fa={type:"childremoved",child:null};class Le extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new L,e=new tn,n=new Ne,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new le}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(qs,kr,this.up):si.lookAt(kr,qs,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),is.setFromRotationMatrix(si),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Le.DEFAULT_UP=new L(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new L,ri=new L,da=new L,oi=new L,rs=new L,os=new L,jl=new L,pa=new L,ma=new L,ga=new L,xa=new _e,_a=new _e,va=new _e;class On{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gn.subVectors(i,e),ri.subVectors(n,e),da.subVectors(t,e);const o=Gn.dot(Gn),a=Gn.dot(ri),l=Gn.dot(da),c=ri.dot(ri),h=ri.dot(da),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return xa.setScalar(0),_a.setScalar(0),va.setScalar(0),xa.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),va.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xa,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),ri.subVectors(t,e),Gn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Gn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return On.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;rs.subVectors(i,n),os.subVectors(r,n),pa.subVectors(t,n);const l=rs.dot(pa),c=os.dot(pa);if(l<=0&&c<=0)return e.copy(n);ma.subVectors(t,i);const h=rs.dot(ma),u=os.dot(ma);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rs,o);ga.subVectors(t,r);const f=rs.dot(ga),p=os.dot(ga);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(os,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return jl.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(jl,a);const m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function ya(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=sl(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ya(o,r,t+1/3),this.g=ya(o,r,t),this.b=ya(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ge.workingToColorSpace(cn.copy(this),t),Math.round(fe(cn.r*255,0,255))*65536+Math.round(fe(cn.g*255,0,255))*256+Math.round(fe(cn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(cn.copy(this),e);const n=cn.r,i=cn.g,r=cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Pe){ge.workingToColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,i=cn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Hr);const n=hr(wi.h,Hr.h,e),i=hr(wi.s,Hr.s,e),r=hr(wi.l,Hr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new zt;zt.NAMES=zu;let Gd=0;class qn extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=Ms,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Rn extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new L,Vr=new bt;let Wd=0;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hc&&(t.usage=this.usage),t}}class Bu extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ku extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xd=0;const Nn=new $t,Ma=new Le,as=new L,wn=new kn,Ys=new kn,je=new L;class De extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uu(t)?ku:Bu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(wn.min,Ys.min),wn.expandByPoint(je),je.addVectors(wn.max,Ys.max),wn.expandByPoint(je)):(wn.expandByPoint(Ys.min),wn.expandByPoint(Ys.max))}wn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(t,c),je.add(as)),i=Math.max(i,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;const c=new L,h=new L,u=new L,d=new bt,f=new bt,p=new bt,x=new L,g=new L;function m(R,w,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),a[R].add(x),a[w].add(x),a[S].add(x),l[R].add(g),l[w].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,w=_.length;R<w;++R){const S=_[R],E=S.start,A=S.count;for(let U=E,G=E+A;U<G;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new L,v=new L,y=new L,b=new L;function T(R){y.fromBufferAttribute(i,R),b.copy(y);const w=a[R];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),v.crossVectors(b,w);const E=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,E)}for(let R=0,w=_.length;R<w;++R){const S=_[R],E=S.start,A=S.count;for(let U=E,G=E+A;U<G;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kl=new $t,Fi=new Xo,Gr=new ti,Zl=new L,Wr=new L,Xr=new L,qr=new L,Sa=new L,Yr=new L,$l=new L,jr=new L;class Qt extends Le{constructor(t=new De,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Sa.fromBufferAttribute(u,t),o?Yr.addScaledVector(Sa,h):Yr.addScaledVector(Sa.sub(e),h))}e.add(Yr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Gr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Gr,Zl)===null||Fi.origin.distanceToSquared(Zl)>(t.far-t.near)**2))&&(Kl.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,y=M;v<y;v+=3){const b=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);i=Kr(this,m,t,n,c,h,u,b,T,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const _=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);i=Kr(this,o,t,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,y=M;v<y;v+=3){const b=v,T=v+1,R=v+2;i=Kr(this,m,t,n,c,h,u,b,T,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const _=g,M=g+1,v=g+2;i=Kr(this,o,t,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function qd(s,t,e,n,i,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===xi,a),l===null)return null;jr.copy(a),jr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:s}}function Kr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Wr),s.getVertexPosition(l,Xr),s.getVertexPosition(c,qr);const h=qd(s,t,e,n,Wr,Xr,qr,$l);if(h){const u=new L;On.getBarycoord($l,Wr,Xr,qr,u),i&&(h.uv=On.getInterpolatedAttribute(i,a,l,c,u,new bt)),r&&(h.uv1=On.getInterpolatedAttribute(r,a,l,c,u,new bt)),o&&(h.normal=On.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};On.getNormal(Wr,Xr,qr,d.normal),h.face=d,h.barycoord=u}return h}class Cn extends De{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function p(x,g,m,_,M,v,y,b,T,R,w){const S=v/T,E=y/R,A=v/2,U=y/2,G=b/2,H=T+1,B=R+1;let z=0,F=0;const q=new L;for(let at=0;at<B;at++){const j=at*E-U;for(let Z=0;Z<H;Z++){const rt=Z*S-A;q[x]=rt*_,q[g]=j*M,q[m]=G,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(Z/T),u.push(1-at/R),z+=1}}for(let at=0;at<R;at++)for(let j=0;j<T;j++){const Z=d+j+H*at,rt=d+j+H*(at+1),Mt=d+(j+1)+H*(at+1),wt=d+(j+1)+H*at;l.push(Z,rt,wt),l.push(rt,Mt,wt),F+=6}a.addGroup(f,F,w),f+=F,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function pn(s){const t={};for(let e=0;e<s.length;e++){const n=Ps(s[e]);for(const i in n)t[i]=n[i]}return t}function Yd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const jd={clone:Ps,merge:pn};var Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vu extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new L,Jl=new bt,Ql=new bt;class mn extends Vu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,Ql),e.subVectors(Ql,Jl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cs=-90,ls=1;class $d extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new mn(cs,ls,t,e);i.layers=this.layers,this.add(i);const r=new mn(cs,ls,t,e);r.layers=this.layers,this.add(r);const o=new mn(cs,ls,t,e);o.layers=this.layers,this.add(o);const a=new mn(cs,ls,t,e);a.layers=this.layers,this.add(a);const l=new mn(cs,ls,t,e);l.layers=this.layers,this.add(l);const c=new mn(cs,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Gu extends Ge{constructor(t=[],e=As,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jd extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gu(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ci});r.uniforms.tEquirect.value=e;const o=new Qt(i,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Mn),new $d(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class ce extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qd={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ol{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tp extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Wu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new L;class br{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new br(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Li extends qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hs;const js=new L,us=new L,fs=new L,ds=new bt,Ks=new bt,Xu=new $t,Zr=new L,Zs=new L,$r=new L,th=new bt,wa=new bt,eh=new bt;class gi extends Le{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wu(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new br(n,3,0,!1)),hs.setAttribute("uv",new br(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),Xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Jr(Zr.set(-.5,-.5,0),fs,o,us,i,r),Jr(Zs.set(.5,-.5,0),fs,o,us,i,r),Jr($r.set(.5,.5,0),fs,o,us,i,r),th.set(0,0),wa.set(1,0),eh.set(1,1);let a=t.ray.intersectTriangle(Zr,Zs,$r,!1,js);if(a===null&&(Jr(Zs.set(-.5,.5,0),fs,o,us,i,r),wa.set(0,1),a=t.ray.intersectTriangle(Zr,$r,Zs,!1,js),a===null))return;const l=t.ray.origin.distanceTo(js);l<t.near||l>t.far||e.push({distance:l,point:js.clone(),uv:On.getInterpolation(js,Zr,Zs,$r,th,wa,eh,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Jr(s,t,e,n,i,r){ds.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ks.x=r*ds.x-i*ds.y,Ks.y=i*ds.x+r*ds.y):Ks.copy(ds),s.copy(t),s.x+=Ks.x,s.y+=Ks.y,s.applyMatrix4(Xu)}const nh=new L,ih=new _e,sh=new _e,ep=new L,rh=new $t,Qr=new L,Ta=new ti,oh=new $t,Ea=new Xo;class np extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pl,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),t.ray.intersectsSphere(Ta)!==!1&&(oh.copy(i).invert(),Ea.copy(t.ray).applyMatrix4(oh),!(this.boundingBox!==null&&Ea.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ea)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Pl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ih.fromBufferAttribute(i.attributes.skinIndex,t),sh.fromBufferAttribute(i.attributes.skinWeight,t),nh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=sh.getComponent(r);if(o!==0){const a=ih.getComponent(r);rh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ep.copy(nh).applyMatrix4(rh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class qu extends Le{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qo extends Ge{constructor(t=null,e=1,n=1,i,r,o,a,l,c=un,h=un,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ah=new $t,ip=new $t;class al{constructor(t=[],e=[]){this.uuid=Bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new $t;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:ip;ah.multiplyMatrices(a,e[r]),ah.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new al(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new qo(e,t,t,An,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qu),this.bones.push(o),this.boneInverses.push(new $t().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class No extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ps=new $t,ch=new $t,to=[],lh=new kn,sp=new $t,$s=new Qt,Js=new ti;class Xn extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),lh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(lh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Js.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ps),ch.multiplyMatrices(n,ps),$s.matrixWorld=ch,$s.raycast(t,to);for(let o=0,a=to.length;o<a;o++){const l=to[o];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(i*this.count),i,this.count,Wo,zn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Aa=new L,rp=new L,op=new le;class Vi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Aa.subVectors(n,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Aa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||op.getNormalMatrix(t),i=this.coplanarPoint(Aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new ti,ap=new bt(.5,.5),eo=new L;class cl{constructor(t=new Vi,e=new Vi,n=new Vi,i=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],M=r[13],v=r[14],y=r[15];if(i[0].setComponents(c-o,f-h,m-p,y-_).normalize(),i[1].setComponents(c+o,f+h,m+p,y+_).normalize(),i[2].setComponents(c+a,f+u,m+x,y+M).normalize(),i[3].setComponents(c-a,f-u,m-x,y-M).normalize(),n)i[4].setComponents(l,d,g,v).normalize(),i[5].setComponents(c-l,f-d,m-g,y-v).normalize();else if(i[4].setComponents(c-l,f-d,m-g,y-v).normalize(),e===Jn)i[5].setComponents(c+l,f+d,m+g,y+v).normalize();else if(e===Do)i[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=ap.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(eo.x=i.normal.x>0?t.max.x:t.min.x,eo.y=i.normal.y>0?t.max.y:t.min.y,eo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yu extends qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Uo=new L,Fo=new L,hh=new $t,Qs=new Xo,no=new ti,Ra=new L,uh=new L;class ll extends Le{constructor(t=new De,e=new Yu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Uo.fromBufferAttribute(e,i-1),Fo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Uo.distanceTo(Fo);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;hh.copy(i).invert(),Qs.copy(t.ray).applyMatrix4(hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),_=h.getX(x+1),M=io(this,t,Qs,l,m,_,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=io(this,t,Qs,l,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=io(this,t,Qs,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=io(this,t,Qs,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function io(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Uo.fromBufferAttribute(a,i),Fo.fromBufferAttribute(a,r),e.distanceSqToSegment(Uo,Fo,Ra,uh)>n)return;Ra.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ra);if(!(c<t.near||c>t.far))return{distance:c,point:uh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const fh=new L,dh=new L;class cp extends ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)fh.fromBufferAttribute(e,i),dh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+fh.distanceTo(dh);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lp extends ll{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Yo extends qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ph=new $t,Vc=new Xo,so=new ti,ro=new L;class jo extends Le{constructor(t=new De,e=new Yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;ph.copy(i).invert(),Vc.copy(t.ray).applyMatrix4(ph);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);ro.fromBufferAttribute(u,g),mh(ro,g,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)ro.fromBufferAttribute(u,p),mh(ro,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mh(s,t,e,n,i,r,o){const a=Vc.distanceSqToPoint(s);if(a<e){const l=new L;Vc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class zs extends Ge{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ju extends Ge{constructor(t,e,n=Yi,i,r,o,a=un,l=un,c,h=xr,u=1){if(h!==xr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ku extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ko extends De{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $e extends De{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const x=[],g=n/2;let m=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function _(){const v=new L,y=new L;let b=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const w=[],S=R/r,E=S*(e-t)+t;for(let A=0;A<=i;A++){const U=A/i,G=U*l+a,H=Math.sin(G),B=Math.cos(G);y.x=E*H,y.y=-S*n+g,y.z=E*B,u.push(y.x,y.y,y.z),v.set(H,T,B).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-S),w.push(p++)}x.push(w)}for(let R=0;R<i;R++)for(let w=0;w<r;w++){const S=x[w][R],E=x[w+1][R],A=x[w+1][R+1],U=x[w][R+1];(t>0||w!==0)&&(h.push(S,E,U),b+=3),(e>0||w!==r-1)&&(h.push(E,A,U),b+=3)}c.addGroup(m,b,0),m+=b}function M(v){const y=p,b=new bt,T=new L;let R=0;const w=v===!0?t:e,S=v===!0?1:-1;for(let A=1;A<=i;A++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const E=p;for(let A=0;A<=i;A++){const G=A/i*l+a,H=Math.cos(G),B=Math.sin(G);T.x=w*B,T.y=g*S,T.z=w*H,u.push(T.x,T.y,T.z),d.push(0,S,0),b.x=H*.5+.5,b.y=B*.5*S+.5,f.push(b.x,b.y),p++}for(let A=0;A<i;A++){const U=y+A,G=E+A;v===!0?h.push(G,G+1,U):h.push(G+1,G,U),R+=3}c.addGroup(m,R,v===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oo extends $e{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Oo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hl extends De{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new L,v=new L,y=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],y),l(M,v,y,_)}function l(_,M,v,y){const b=y+1,T=[];for(let R=0;R<=b;R++){T[R]=[];const w=_.clone().lerp(v,R/b),S=M.clone().lerp(v,R/b),E=b-R;for(let A=0;A<=E;A++)A===0&&R===b?T[R][A]=w:T[R][A]=w.clone().lerp(S,A/E)}for(let R=0;R<b;R++)for(let w=0;w<2*(b-R)-1;w++){const S=Math.floor(w/2);w%2===0?(d(T[R][S+1]),d(T[R+1][S]),d(T[R][S])):(d(T[R][S+1]),d(T[R+1][S+1]),d(T[R+1][S]))}}function c(_){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const v=g(_)/2/Math.PI+.5,y=m(_)/Math.PI+.5;o.push(v,1-y)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){const M=o[_+0],v=o[_+2],y=o[_+4],b=Math.max(M,v,y),T=Math.min(M,v,y);b>.9&&T<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){const v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){const _=new L,M=new L,v=new L,y=new L,b=new bt,T=new bt,R=new bt;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),y.copy(_).add(M).add(v).divideScalar(3);const E=g(y);x(b,S+0,_,E),x(T,S+2,M,E),x(R,S+4,v,E)}}function x(_,M,v,y){y<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=y/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.vertices,t.indices,t.radius,t.details)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new bt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],o=[],a=new L,l=new $t;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(fe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ul extends ei{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hp extends ul{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const oo=new L,Ca=new fl,Pa=new fl,La=new fl;class up extends ei{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(oo.subVectors(i[0],i[1]).add(i[0]),c=oo);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(oo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ca.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Pa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),La.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Pa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),La.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ca.calc(l),Pa.calc(l),La.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function fp(s,t){const e=1-s;return e*e*t}function dp(s,t){return 2*(1-s)*s*t}function pp(s,t){return s*s*t}function ur(s,t,e,n){return fp(s,t)+dp(s,e)+pp(s,n)}function mp(s,t){const e=1-s;return e*e*e*t}function gp(s,t){const e=1-s;return 3*e*e*s*t}function xp(s,t){return 3*(1-s)*s*s*t}function _p(s,t){return s*s*s*t}function fr(s,t,e,n,i){return mp(s,t)+gp(s,e)+xp(s,n)+_p(s,i)}class Zu extends ei{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,o.x,a.x),fr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vp extends ei{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,i.x,r.x,o.x,a.x),fr(t,i.y,r.y,o.y,a.y),fr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $u extends ei{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yp extends ei{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends ei{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,i.x,r.x,o.x),ur(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mp extends ei{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,i.x,r.x,o.x),ur(t,i.y,r.y,o.y),ur(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(gh(a,l.x,c.x,h.x,u.x),gh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new bt().fromArray(i))}return this}}var Gc=Object.freeze({__proto__:null,ArcCurve:hp,CatmullRomCurve3:up,CubicBezierCurve:Zu,CubicBezierCurve3:vp,EllipseCurve:ul,LineCurve:$u,LineCurve3:yp,QuadraticBezierCurve:Ju,QuadraticBezierCurve3:Mp,SplineCurve:Qu});class Sp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Gc[i.type]().fromJSON(i))}return this}}class zo extends Sp{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new $u(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Ju(this.currentPoint.clone(),new bt(t,e),new bt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Zu(this.currentPoint.clone(),new bt(t,e),new bt(n,i),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new ul(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pr extends zo{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new zo().fromJSON(i))}return this}}function bp(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=tf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rp(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return wr(r,o,e,a,l,c,0),o}function tf(s,t,e,n,i){let r;if(i===Bp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=xh(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xh(o/n|0,s[o],s[o+1],r);return r&&Ls(r,r.next)&&(Er(r),r=r.next),r}function Ki(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Dp(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Tp(s,n,i,r):wp(s)){t.push(l.i,s.i,c.i),Er(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Ep(Ki(s),t),wr(s,t,e,n,i,r,2)):o===2&&Ap(s,t,e,n,i,r):wr(Ki(s),t,e,n,i,r,1);break}}}function wp(s){const t=s.prev,e=s,n=s.next;if(Oe(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ar(i,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tp(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Oe(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),m=Wc(f,p,t,e,n),_=Wc(x,g,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&ar(a,h,l,u,c,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&ar(a,h,l,u,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&ar(a,h,l,u,c,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&ar(a,h,l,u,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ep(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Ls(n,i)&&nf(n,e,e.next,i)&&Tr(n,i)&&Tr(i,n)&&(t.push(n.i,e.i,i.i),Er(e),Er(e.next),e=s=i),e=e.next}while(e!==s);return Ki(e)}function Ap(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fp(o,a)){let l=sf(o,a);o=Ki(o,o.next),l=Ki(l,l.next),wr(o,t,e,n,i,r,0),wr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Rp(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=tf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Up(c))}i.sort(Cp);for(let r=0;r<i.length;r++)e=Pp(i[r],e);return e}function Cp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Pp(s,t){const e=Lp(s,t);if(!e)return t;const n=sf(e,s);return Ki(n,n.next),Ki(e,e.next)}function Lp(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Ls(s,e))return e;do{if(Ls(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ef(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Tr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ip(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Ip(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function Dp(s,t,e,n){let i=s;do i.z===0&&(i.z=Wc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Np(i)}function Np(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Wc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Up(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ef(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ar(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&ef(s,t,e,n,i,r,o,a)}function Fp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Op(s,t)&&(Tr(s,t)&&Tr(t,s)&&zp(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||Ls(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ls(s,t){return s.x===t.x&&s.y===t.y}function nf(s,t,e,n){const i=co(Oe(s,t,e)),r=co(Oe(s,t,n)),o=co(Oe(e,n,s)),a=co(Oe(e,n,t));return!!(i!==r&&o!==a||i===0&&ao(s,e,t)||r===0&&ao(s,n,t)||o===0&&ao(e,s,n)||a===0&&ao(e,t,n))}function ao(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function co(s){return s>0?1:s<0?-1:0}function Op(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&nf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Tr(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function zp(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function sf(s,t){const e=Xc(s.i,s.x,s.y),n=Xc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xh(s,t,e,n){const i=Xc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Er(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Xc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class kp{static triangulate(t,e,n=2){return bp(t,e,n)}}class di{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return di.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];_h(t),vh(n,t);let o=t.length;e.forEach(_h);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,vh(n,e[l]);const a=kp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function _h(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function vh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Zo extends De{constructor(t=new Pr([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new de(i,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Hp;let M,v=!1,y,b,T,R;m&&(M=m.getSpacedPoints(h),v=!0,d=!1,y=m.computeFrenetFrames(h,!1),b=new L,T=new L,R=new L),d||(g=0,f=0,p=0,x=0);const w=a.extractPoints(c);let S=w.shape;const E=w.holes;if(!di.isClockWise(S)){S=S.reverse();for(let ft=0,ht=E.length;ft<ht;ft++){const ct=E[ft];di.isClockWise(ct)&&(E[ft]=ct.reverse())}}function U(ft){const ct=10000000000000001e-36;let Q=ft[0];for(let mt=1;mt<=ft.length;mt++){const gt=mt%ft.length,At=ft[gt],Zt=At.x-Q.x,Yt=At.y-Q.y,I=Zt*Zt+Yt*Yt,C=Math.max(Math.abs(At.x),Math.abs(At.y),Math.abs(Q.x),Math.abs(Q.y)),W=ct*C*C;if(I<=W){ft.splice(gt,1),mt--;continue}Q=At}}U(S),E.forEach(U);const G=E.length,H=S;for(let ft=0;ft<G;ft++){const ht=E[ft];S=S.concat(ht)}function B(ft,ht,ct){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(ht,ct)}const z=S.length;function F(ft,ht,ct){let Q,mt,gt;const At=ft.x-ht.x,Zt=ft.y-ht.y,Yt=ct.x-ft.x,I=ct.y-ft.y,C=At*At+Zt*Zt,W=At*I-Zt*Yt;if(Math.abs(W)>Number.EPSILON){const tt=Math.sqrt(C),ut=Math.sqrt(Yt*Yt+I*I),ot=ht.x-Zt/tt,Vt=ht.y+At/tt,Et=ct.x-I/ut,kt=ct.y+Yt/ut,Ht=((Et-ot)*I-(kt-Vt)*Yt)/(At*I-Zt*Yt);Q=ot+At*Ht-ft.x,mt=Vt+Zt*Ht-ft.y;const vt=Q*Q+mt*mt;if(vt<=2)return new bt(Q,mt);gt=Math.sqrt(vt/2)}else{let tt=!1;At>Number.EPSILON?Yt>Number.EPSILON&&(tt=!0):At<-Number.EPSILON?Yt<-Number.EPSILON&&(tt=!0):Math.sign(Zt)===Math.sign(I)&&(tt=!0),tt?(Q=-Zt,mt=At,gt=Math.sqrt(C)):(Q=At,mt=Zt,gt=Math.sqrt(C/2))}return new bt(Q/gt,mt/gt)}const q=[];for(let ft=0,ht=H.length,ct=ht-1,Q=ft+1;ft<ht;ft++,ct++,Q++)ct===ht&&(ct=0),Q===ht&&(Q=0),q[ft]=F(H[ft],H[ct],H[Q]);const at=[];let j,Z=q.concat();for(let ft=0,ht=G;ft<ht;ft++){const ct=E[ft];j=[];for(let Q=0,mt=ct.length,gt=mt-1,At=Q+1;Q<mt;Q++,gt++,At++)gt===mt&&(gt=0),At===mt&&(At=0),j[Q]=F(ct[Q],ct[gt],ct[At]);at.push(j),Z=Z.concat(j)}let rt;if(g===0)rt=di.triangulateShape(H,E);else{const ft=[],ht=[];for(let ct=0;ct<g;ct++){const Q=ct/g,mt=f*Math.cos(Q*Math.PI/2),gt=p*Math.sin(Q*Math.PI/2)+x;for(let At=0,Zt=H.length;At<Zt;At++){const Yt=B(H[At],q[At],gt);Ft(Yt.x,Yt.y,-mt),Q===0&&ft.push(Yt)}for(let At=0,Zt=G;At<Zt;At++){const Yt=E[At];j=at[At];const I=[];for(let C=0,W=Yt.length;C<W;C++){const tt=B(Yt[C],j[C],gt);Ft(tt.x,tt.y,-mt),Q===0&&I.push(tt)}Q===0&&ht.push(I)}}rt=di.triangulateShape(ft,ht)}const Mt=rt.length,wt=p+x;for(let ft=0;ft<z;ft++){const ht=d?B(S[ft],Z[ft],wt):S[ft];v?(T.copy(y.normals[0]).multiplyScalar(ht.x),b.copy(y.binormals[0]).multiplyScalar(ht.y),R.copy(M[0]).add(T).add(b),Ft(R.x,R.y,R.z)):Ft(ht.x,ht.y,0)}for(let ft=1;ft<=h;ft++)for(let ht=0;ht<z;ht++){const ct=d?B(S[ht],Z[ht],wt):S[ht];v?(T.copy(y.normals[ft]).multiplyScalar(ct.x),b.copy(y.binormals[ft]).multiplyScalar(ct.y),R.copy(M[ft]).add(T).add(b),Ft(R.x,R.y,R.z)):Ft(ct.x,ct.y,u/h*ft)}for(let ft=g-1;ft>=0;ft--){const ht=ft/g,ct=f*Math.cos(ht*Math.PI/2),Q=p*Math.sin(ht*Math.PI/2)+x;for(let mt=0,gt=H.length;mt<gt;mt++){const At=B(H[mt],q[mt],Q);Ft(At.x,At.y,u+ct)}for(let mt=0,gt=E.length;mt<gt;mt++){const At=E[mt];j=at[mt];for(let Zt=0,Yt=At.length;Zt<Yt;Zt++){const I=B(At[Zt],j[Zt],Q);v?Ft(I.x,I.y+M[h-1].y,M[h-1].x+ct):Ft(I.x,I.y,u+ct)}}}$(),it();function $(){const ft=i.length/3;if(d){let ht=0,ct=z*ht;for(let Q=0;Q<Mt;Q++){const mt=rt[Q];Nt(mt[2]+ct,mt[1]+ct,mt[0]+ct)}ht=h+g*2,ct=z*ht;for(let Q=0;Q<Mt;Q++){const mt=rt[Q];Nt(mt[0]+ct,mt[1]+ct,mt[2]+ct)}}else{for(let ht=0;ht<Mt;ht++){const ct=rt[ht];Nt(ct[2],ct[1],ct[0])}for(let ht=0;ht<Mt;ht++){const ct=rt[ht];Nt(ct[0]+z*h,ct[1]+z*h,ct[2]+z*h)}}n.addGroup(ft,i.length/3-ft,0)}function it(){const ft=i.length/3;let ht=0;Tt(H,ht),ht+=H.length;for(let ct=0,Q=E.length;ct<Q;ct++){const mt=E[ct];Tt(mt,ht),ht+=mt.length}n.addGroup(ft,i.length/3-ft,1)}function Tt(ft,ht){let ct=ft.length;for(;--ct>=0;){const Q=ct;let mt=ct-1;mt<0&&(mt=ft.length-1);for(let gt=0,At=h+g*2;gt<At;gt++){const Zt=z*gt,Yt=z*(gt+1),I=ht+Q+Zt,C=ht+mt+Zt,W=ht+mt+Yt,tt=ht+Q+Yt;ie(I,C,W,tt)}}}function Ft(ft,ht,ct){l.push(ft),l.push(ht),l.push(ct)}function Nt(ft,ht,ct){ae(ft),ae(ht),ae(ct);const Q=i.length/3,mt=_.generateTopUV(n,i,Q-3,Q-2,Q-1);O(mt[0]),O(mt[1]),O(mt[2])}function ie(ft,ht,ct,Q){ae(ft),ae(ht),ae(Q),ae(ht),ae(ct),ae(Q);const mt=i.length/3,gt=_.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);O(gt[0]),O(gt[1]),O(gt[3]),O(gt[1]),O(gt[2]),O(gt[3])}function ae(ft){i.push(l[ft*3+0]),i.push(l[ft*3+1]),i.push(l[ft*3+2])}function O(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gc[i.type]().fromJSON(i)),new Zo(n,t.options)}}const Hp={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-u),new bt(d,1-p),new bt(x,1-m)]:[new bt(a,1-l),new bt(h,1-u),new bt(f,1-p),new bt(g,1-m)]}};function Vp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class dl extends hl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new dl(t.radius,t.detail)}}class hn extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const _=m*d-o;for(let M=0;M<c;M++){const v=M*u-r;p.push(v,-_,0),x.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const M=_+c*m,v=_+c*(m+1),y=_+1+c*(m+1),b=_+1+c*m;f.push(M,v,b),f.push(v,y,b)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ar extends De{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new L,p=new bt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){const g=x*(n+1);for(let m=0;m<n;m++){const _=m+g,M=_,v=_+n+1,y=_+n+2,b=_+1;a.push(M,v,b),a.push(v,y,b)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pl extends De{constructor(t=new Pr([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new de(i,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;di.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const _=p[g];di.isClockWise(_)===!0&&(p[g]=_.reverse())}const x=di.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){const _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){const _=x[g],M=_[0]+u,v=_[1]+u,y=_[2]+u;n.push(M,v,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Gp(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new pl(n,t.curveSegments)}}function Gp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Pn extends De{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const _=[],M=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){const b=y/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const M=h[m][_+1],v=h[m][_],y=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&f.push(M,v,b),(m!==n-1||l<Math.PI)&&f.push(v,y,b)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dr extends De{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const x=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ke extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yn extends ke{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Wp extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xp extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function lo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function qp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yp(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function yh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function rf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Lr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class jp extends Lr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Il:r=t,a=2*e-n;break;case Dl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Il:o=t,l=2*n-e;break;case Dl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let y=0;y!==a;++y)r[y]=m*o[h+y]+_*o[c+y]+M*o[l+y]+v*o[u+y];return r}}class Kp extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class Zp extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class jn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jp(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case yr:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&qp(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===na,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=yr;class Bs extends jn{constructor(t,e,n){super(t,e,n)}}Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=vr;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class of extends jn{constructor(t,e,n,i){super(t,e,n,i)}}of.prototype.ValueTypeName="color";class Is extends jn{constructor(t,e,n,i){super(t,e,n,i)}}Is.prototype.ValueTypeName="number";class $p extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Ds extends jn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new $p(this.times,this.values,this.getValueSize(),t)}}Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class ks extends jn{constructor(t,e,n){super(t,e,n)}}ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=vr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Ns extends jn{constructor(t,e,n,i){super(t,e,n,i)}}Ns.prototype.ValueTypeName="vector";class Jp{constructor(t="",e=-1,n=[],i=td){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(t0(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(jn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Yp(l);l=yh(l,1,h),c=yh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Is(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,x){if(f.length!==0){const g=[],m=[];rf(f,g,m,p),g.length!==0&&x.push(new u(d,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(const x in f){const g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){const M=d[p];g.push(M.time),m.push(M.morphTarget===x?1:0)}i.push(new Is(".morphTargetInfluence["+x+"]",g,m))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Ns,f+".position",d,"pos",i),n(Ds,f+".quaternion",d,"rot",i),n(Ns,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Qp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Is;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return of;case"quaternion":return Ds;case"bool":case"boolean":return Bs;case"string":return ks}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function t0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Qp(s.type);if(s.times===void 0){const e=[],n=[];rf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const pi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class e0{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const n0=new e0;class Hs{constructor(t){this.manager=t!==void 0?t:n0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ai={};class i0 extends Error{constructor(t,e){super(t),this.response=e}}class af extends Hs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=pi.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ai[t]!==void 0){ai[t].push({onLoad:e,onProgress:n,onError:i});return}ai[t]=[],ai[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ai[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let x=0;const g=new ReadableStream({start(m){_();function _(){u.read().then(({done:M,value:v})=>{if(M)m.close();else{x+=v.byteLength;const y=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,T=h.length;b<T;b++){const R=h[b];R.onProgress&&R.onProgress(y)}m.enqueue(v),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new i0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{pi.add(`file:${t}`,c);const h=ai[t];delete ai[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ai[t];if(h===void 0)throw this.manager.itemError(t),c;delete ai[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=new WeakMap;class s0 extends Hs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=pi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ms.get(o);u===void 0&&(u=[],ms.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=Mr("img");function l(){h(),e&&e(this);const u=ms.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ms.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),pi.remove(`image:${t}`);const d=ms.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class cf extends Hs{constructor(t){super(t)}load(t,e,n,i){const r=new Ge,o=new s0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class $o extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class r0 extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ia=new $t,Mh=new L,Sh=new L;class ml{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),Ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class o0 extends ml{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Cs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class a0 extends $o{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new o0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const bh=new $t,tr=new L,Da=new L;class c0 extends ml{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),Da.copy(n.position),Da.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Da),n.updateMatrixWorld(),i.makeTranslation(-tr.x,-tr.y,-tr.z),bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh,n.coordinateSystem,n.reversedDepth)}}class ws extends $o{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new c0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gl extends Vu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class l0 extends ml{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lf extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new l0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Na=new WeakMap;class h0 extends Hs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=pi.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(Na.has(o)===!0)i&&i(Na.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Na.set(l,c),pi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});pi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class u0 extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const xl="\\[\\]\\.:\\/",f0=new RegExp("["+xl+"]","g"),_l="[^"+xl+"]",d0="[^"+xl.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",_l),m0=/(WCOD+)?/.source.replace("WCOD",d0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),_0=new RegExp("^"+p0+m0+g0+x0+"$"),v0=["material","materials","bones","map"];class y0{constructor(t,e,n){const i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ye{constructor(t,e,n){this.path=e,this.parsedPath=n||ye.parseTrackName(e),this.node=ye.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ye.Composite(t,e,n):new ye(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(t){const e=_0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=ye.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ye.Composite=y0;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function wh(s,t,e,n){const i=M0(n);switch(e){case Cu:return s*t;case Wo:return s*t/i.components*i.byteLength;case el:return s*t/i.components*i.byteLength;case Lu:return s*t*2/i.components*i.byteLength;case nl:return s*t*2/i.components*i.byteLength;case Pu:return s*t*3/i.components*i.byteLength;case An:return s*t*4/i.components*i.byteLength;case il:return s*t*4/i.components*i.byteLength;case bo:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(s,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(s,8)*Math.max(t,8)/2;case gc:case xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zc:case Bc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M0(s){switch(s){case Qn:case Tu:return{byteLength:1,components:1};case mr:case Eu:case Cr:return{byteLength:2,components:1};case Qc:case tl:return{byteLength:2,components:4};case Yi:case Jc:case zn:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$c);function hf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function S0(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,Sm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,Kg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:b0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:E0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:L0,batching_vertex:I0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:j0,displacementmap_pars_vertex:K0,displacementmap_vertex:Z0,emissivemap_fragment:$0,emissivemap_pars_fragment:J0,colorspace_fragment:Q0,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:cm,fog_pars_fragment:lm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:Sm,lights_fragment_maps:bm,lights_fragment_end:wm,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Lm,map_particle_pars_fragment:Im,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:Bm,normal_fragment_begin:km,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Km,opaque_fragment:Zm,packing:$m,premultiplied_alpha_fragment:Jm,project_vertex:Qm,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:Sg,background_frag:bg,backgroundCube_vert:wg,backgroundCube_frag:Tg,cube_vert:Eg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distanceRGBA_vert:Pg,distanceRGBA_frag:Lg,equirect_vert:Ig,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:jg,meshtoon_frag:Kg,points_vert:Zg,points_frag:$g,shadow_vert:Jg,shadow_frag:Qg,sprite_vert:tx,sprite_frag:ex},It={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Zn={basic:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:pn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:pn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new zt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:pn([It.points,It.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:pn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:pn([It.common,It.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:pn([It.sprite,It.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:pn([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:pn([It.lights,It.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Zn.physical={uniforms:pn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const ho={r:0,b:0,g:0},zi=new tn,nx=new $t;function ix(s,t,e,n,i,r,o){const a=new zt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const y=p(M);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const y=p(v);y&&(y.isCubeTexture||y.mapping===Go)?(h===void 0&&(h=new Qt(new Cn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ps(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zi.copy(v.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(zi)),h.material.toneMapped=ge.getTransfer(y.colorSpace)!==Se,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Qt(new hn(2,2),new en({name:"BackgroundMaterial",uniforms:Ps(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ge.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(ho,Hu(s)),n.buffers.color.setClear(ho.r,ho.g,ho.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:g,dispose:_}}function sx(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,E,A,U,G){let H=!1;const B=u(U,A,E);r!==B&&(r=B,c(r.object)),H=f(S,U,A,G),H&&p(S,U,A,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(S,E,A,U),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,E,A){const U=A.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let H=G[E.id];H===void 0&&(H={},G[E.id]=H);let B=H[U];return B===void 0&&(B=d(l()),H[U]=B),B}function d(S){const E=[],A=[],U=[];for(let G=0;G<e;G++)E[G]=0,A[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:A,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,E,A,U){const G=r.attributes,H=E.attributes;let B=0;const z=A.getAttributes();for(const F in z)if(z[F].location>=0){const at=G[F];let j=H[F];if(j===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),at===void 0||at.attribute!==j||j&&at.data!==j.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(S,E,A,U){const G={},H=E.attributes;let B=0;const z=A.getAttributes();for(const F in z)if(z[F].location>=0){let at=H[F];at===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const j={};j.attribute=at,at&&at.data&&(j.data=at.data),G[F]=j,B++}r.attributes=G,r.attributesNum=B,r.index=U}function x(){const S=r.newAttributes;for(let E=0,A=S.length;E<A;E++)S[E]=0}function g(S){m(S,0)}function m(S,E){const A=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;A[S]=1,U[S]===0&&(s.enableVertexAttribArray(S),U[S]=1),G[S]!==E&&(s.vertexAttribDivisor(S,E),G[S]=E)}function _(){const S=r.newAttributes,E=r.enabledAttributes;for(let A=0,U=E.length;A<U;A++)E[A]!==S[A]&&(s.disableVertexAttribArray(A),E[A]=0)}function M(S,E,A,U,G,H,B){B===!0?s.vertexAttribIPointer(S,E,A,G,H):s.vertexAttribPointer(S,E,A,U,G,H)}function v(S,E,A,U){x();const G=U.attributes,H=A.getAttributes(),B=E.defaultAttributeValues;for(const z in H){const F=H[z];if(F.location>=0){let q=G[z];if(q===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){const at=q.normalized,j=q.itemSize,Z=t.get(q);if(Z===void 0)continue;const rt=Z.buffer,Mt=Z.type,wt=Z.bytesPerElement,$=Mt===s.INT||Mt===s.UNSIGNED_INT||q.gpuType===Jc;if(q.isInterleavedBufferAttribute){const it=q.data,Tt=it.stride,Ft=q.offset;if(it.isInstancedInterleavedBuffer){for(let Nt=0;Nt<F.locationSize;Nt++)m(F.location+Nt,it.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Nt=0;Nt<F.locationSize;Nt++)g(F.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let Nt=0;Nt<F.locationSize;Nt++)M(F.location+Nt,j/F.locationSize,Mt,at,Tt*wt,(Ft+j/F.locationSize*Nt)*wt,$)}else{if(q.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)m(F.location+it,q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<F.locationSize;it++)g(F.location+it);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let it=0;it<F.locationSize;it++)M(F.location+it,j/F.locationSize,Mt,at,j*wt,j/F.locationSize*it*wt,$)}}else if(B!==void 0){const at=B[z];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(F.location,at);break;case 3:s.vertexAttrib3fv(F.location,at);break;case 4:s.vertexAttrib4fv(F.location,at);break;default:s.vertexAttrib1fv(F.location,at)}}}}_()}function y(){R();for(const S in n){const E=n[S];for(const A in E){const U=E[A];for(const G in U)h(U[G].object),delete U[G];delete E[A]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const E=n[S.id];for(const A in E){const U=E[A];for(const G in U)h(U[G].object),delete U[G];delete E[A]}delete n[S.id]}function T(S){for(const E in n){const A=n[E];if(A[S.id]===void 0)continue;const U=A[S.id];for(const G in U)h(U[G].object),delete U[G];delete A[S.id]}}function R(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function rx(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ox(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==An&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Qn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!R)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:y,maxSamples:b}}function ax(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Vi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const _=r?0:n,M=_*4;let v=m.clippingState||null;l.value=v,v=h(p,d,M,f);for(let y=0;y!==M;++y)v[y]=e[y];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function cx(s){let t=new WeakMap;function e(o,a){return a===hc?o.mapping=As:a===uc&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===hc||a===uc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Jd(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ys=4,Th=[.125,.215,.35,.446,.526,.582],qi=20,Ua=new gl,Eh=new zt;let Fa=null,Oa=0,za=0,Ba=!1;const Gi=(1+Math.sqrt(5))/2,gs=1/Gi,Ah=[new L(-Gi,gs,0),new L(Gi,gs,0),new L(-gs,0,Gi),new L(gs,0,Gi),new L(0,Gi,-gs),new L(0,Gi,gs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],lx=new L;class Rh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=lx}=r;Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fa,Oa,za),this._renderer.xr.enabled=Ba,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Cr,format:An,colorSpace:xn,depthBuffer:!1},i=Ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(r)),this._blurMaterial=ux(r,t,e)}return i}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,n,i,r){const l=new mn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Eh),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new Rn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Qt(new Cn,x);let m=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(Eh),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const y=this._cubeSize;uo(i,v*y,M>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===As||t.mapping===Rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;uo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ah[(i-r-1)%Ah.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):qi;g>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);const m=[];let _=0;for(let T=0;T<qi;++T){const R=T/x,w=Math.exp(-R*R/2);m.push(w),T===0?_+=w:T<g&&(_+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;const v=this._sizeLods[i],y=3*v*(i>M-ys?i-M+ys:0),b=4*(this._cubeSize-v);uo(e,y,b,3*v,2*v),l.setRenderTarget(e),l.render(u,Ua)}}function hx(s){const t=[],e=[],n=[];let i=s;const r=s-ys+1+Th.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ys?l=Th[o-s+ys-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),M=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,R=b>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(w,x*p*b),M.set(d,g*p*b);const S=[b,b,b,b,b,b];v.set(S,m*p*b)}const y=new De;y.setAttribute("position",new Ie(_,x)),y.setAttribute("uv",new Ie(M,g)),y.setAttribute("faceIndex",new Ie(v,m)),t.push(y),i>ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ch(s,t,e){const n=new ji(s,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ux(s,t,e){const n=new Float32Array(qi),i=new L(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ph(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Lh(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function fx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===hc||l===uc,h=l===As||l===Rs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Rh(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Rh(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function dx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function px(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let M=0,v=_.length;M<v;M+=3){const y=_[M+0],b=_[M+1],T=_[M+2];d.push(y,b,b,T,T,y)}}else if(p!==void 0){const _=p.array;x=p.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const y=M+0,b=M+1,T=M+2;d.push(y,b,b,T,T,y)}}else return;const g=new(Uu(d)?ku:Bu)(d,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xx(s,t,e){const n=new WeakMap,i=new _e;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*b*4*u),R=new Fu(T,y,b,u);R.type=zn,R.needsUpdate=!0;const w=v*4;for(let E=0;E<u;E++){const A=m[E],U=_[E],G=M[E],H=y*b*4*E;for(let B=0;B<A.count;B++){const z=B*w;p===!0&&(i.fromBufferAttribute(A,B),T[H+z+0]=i.x,T[H+z+1]=i.y,T[H+z+2]=i.z,T[H+z+3]=0),x===!0&&(i.fromBufferAttribute(U,B),T[H+z+4]=i.x,T[H+z+5]=i.y,T[H+z+6]=i.z,T[H+z+7]=0),g===!0&&(i.fromBufferAttribute(G,B),T[H+z+8]=i.x,T[H+z+9]=i.y,T[H+z+10]=i.z,T[H+z+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new bt(y,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function _x(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const uf=new Ge,Ih=new ju(1,1),ff=new Fu,df=new Ud,pf=new Gu,Dh=[],Nh=[],Uh=new Float32Array(16),Fh=new Float32Array(9),Oh=new Float32Array(4);function Vs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Dh[i];if(r===void 0&&(r=new Float32Array(i),Dh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Jo(s,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function vx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function yx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function Mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function Sx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function bx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Oh.set(n),s.uniformMatrix2fv(this.addr,!1,Oh),Xe(e,n)}}function wx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Fh.set(n),s.uniformMatrix3fv(this.addr,!1,Fh),Xe(e,n)}}function Tx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Uh.set(n),s.uniformMatrix4fv(this.addr,!1,Uh),Xe(e,n)}}function Ex(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function Rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function Cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function Px(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Lx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function Ix(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function Dx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function Nx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ih.compareFunction=Nu,r=Ih):r=uf,e.setTexture2D(t||r,i)}function Ux(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||df,i)}function Fx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pf,i)}function Ox(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ff,i)}function zx(s){switch(s){case 5126:return vx;case 35664:return yx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ex;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Lx;case 36295:return Ix;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function Bx(s,t){s.uniform1fv(this.addr,t)}function kx(s,t){const e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function Hx(s,t){const e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function Vx(s,t){const e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function Gx(s,t){const e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Wx(s,t){const e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Xx(s,t){const e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qx(s,t){s.uniform1iv(this.addr,t)}function Yx(s,t){s.uniform2iv(this.addr,t)}function jx(s,t){s.uniform3iv(this.addr,t)}function Kx(s,t){s.uniform4iv(this.addr,t)}function Zx(s,t){s.uniform1uiv(this.addr,t)}function $x(s,t){s.uniform2uiv(this.addr,t)}function Jx(s,t){s.uniform3uiv(this.addr,t)}function Qx(s,t){s.uniform4uiv(this.addr,t)}function t_(s,t,e){const n=this.cache,i=t.length,r=Jo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||uf,r[o])}function e_(s,t,e){const n=this.cache,i=t.length,r=Jo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||df,r[o])}function n_(s,t,e){const n=this.cache,i=t.length,r=Jo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||pf,r[o])}function i_(s,t,e){const n=this.cache,i=t.length,r=Jo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ff,r[o])}function s_(s){switch(s){case 5126:return Bx;case 35664:return kx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return jx;case 35669:case 35673:return Kx;case 5125:return Zx;case 36294:return $x;case 36295:return Jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}class r_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zx(e.type)}}class o_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}}class a_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function zh(s,t){s.seq.push(t),s.map[t.id]=t}function c_(s,t,e){const n=s.name,i=n.length;for(ka.lastIndex=0;;){const r=ka.exec(n),o=ka.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){zh(e,c===void 0?new r_(a,s,t):new o_(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new a_(a),zh(e,u)),e=u}}}class Ao{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);c_(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Bh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const l_=37297;let h_=0;function u_(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const kh=new le;function f_(s){ge._getMatrix(kh,ge.workingColorSpace,s);const t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case Io:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+u_(s.getShaderSource(t),a)}else return r}function d_(s,t){const e=f_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function p_(s,t){let e;switch(t){case Yf:e="Linear";break;case jf:e="Reinhard";break;case Kf:e="Cineon";break;case Su:e="ACESFilmic";break;case $f:e="AgX";break;case Jf:e="Neutral";break;case Zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fo=new L;function m_(){ge.getLuminanceCoefficients(fo);const s=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function x_(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function __(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function cr(s){return s!==""}function Vh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(s){return s.replace(v_,M_)}const y_=new Map;function M_(s,t){let e=he[t];if(e===void 0){const n=y_.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}const S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(s){return s.replace(S_,b_)}function b_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function w_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===yu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function T_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E_(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function A_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mu:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function R_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C_(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=w_(e),c=T_(e),h=E_(e),u=A_(e),d=R_(e),f=g_(e),p=x_(r),x=i.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cr).join(`
`),m.length>0&&(m+=`
`)):(g=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),m=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?he.tonemapping_pars_fragment:"",e.toneMapping!==Pi?p_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,d_("linearToOutputTexel",e.outputColorSpace),m_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=qc(o),o=Vh(o,e),o=Gh(o,e),a=qc(a),a=Vh(a,e),a=Gh(a,e),o=Wh(o),a=Wh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=_+g+o,v=_+m+a,y=Bh(i,i.VERTEX_SHADER,M),b=Bh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,y),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(E){if(s.debug.checkShaderErrors){const A=i.getProgramInfoLog(x)||"",U=i.getShaderInfoLog(y)||"",G=i.getShaderInfoLog(b)||"",H=A.trim(),B=U.trim(),z=G.trim();let F=!0,q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,y,b);else{const at=Hh(i,y,"vertex"),j=Hh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+at+`
`+j)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||z==="")&&(q=!1);q&&(E.diagnostics={runnable:F,programLog:H,vertexShader:{log:B,prefix:g},fragmentShader:{log:z,prefix:m}})}i.deleteShader(y),i.deleteShader(b),R=new Ao(i,x),w=__(i,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,l_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=b,this}let P_=0;class L_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new I_(t),e.set(t,n)),n}}class I_{constructor(t){this.id=P_++,this.code=t,this.usedTimes=0}}function D_(s,t,e,n,i,r,o){const a=new Ou,l=new L_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,E,A,U){const G=A.fog,H=U.geometry,B=w.isMeshStandardMaterial?A.environment:null,z=(w.isMeshStandardMaterial?e:t).get(w.envMap||B),F=z&&z.mapping===Go?z.image.height:null,q=p[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,j=at!==void 0?at.length:0;let Z=0;H.morphAttributes.position!==void 0&&(Z=1),H.morphAttributes.normal!==void 0&&(Z=2),H.morphAttributes.color!==void 0&&(Z=3);let rt,Mt,wt,$;if(q){const Ct=Zn[q];rt=Ct.vertexShader,Mt=Ct.fragmentShader}else rt=w.vertexShader,Mt=w.fragmentShader,l.update(w),wt=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);const it=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,Nt=U.isBatchedMesh===!0,ie=!!w.map,ae=!!w.matcap,O=!!z,ft=!!w.aoMap,ht=!!w.lightMap,ct=!!w.bumpMap,Q=!!w.normalMap,mt=!!w.displacementMap,gt=!!w.emissiveMap,At=!!w.metalnessMap,Zt=!!w.roughnessMap,Yt=w.anisotropy>0,I=w.clearcoat>0,C=w.dispersion>0,W=w.iridescence>0,tt=w.sheen>0,ut=w.transmission>0,ot=Yt&&!!w.anisotropyMap,Vt=I&&!!w.clearcoatMap,Et=I&&!!w.clearcoatNormalMap,kt=I&&!!w.clearcoatRoughnessMap,Ht=W&&!!w.iridescenceMap,vt=W&&!!w.iridescenceThicknessMap,Pt=tt&&!!w.sheenColorMap,Gt=tt&&!!w.sheenRoughnessMap,Xt=!!w.specularMap,Lt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,k=ut&&!!w.transmissionMap,yt=ut&&!!w.thicknessMap,Rt=!!w.gradientMap,Bt=!!w.alphaMap,N=w.alphaTest>0,D=!!w.alphaHash,V=!!w.extensions;let st=Pi;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(st=s.toneMapping);const lt={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:rt,fragmentShader:Mt,defines:w.defines,customVertexShaderID:wt,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:xn,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:ae,envMap:O,envMapMode:O&&z.mapping,envMapCubeUVHeight:F,aoMap:ft,lightMap:ht,bumpMap:ct,normalMap:Q,displacementMap:d&&mt,emissiveMap:gt,normalMapObjectSpace:Q&&w.normalMapType===sd,normalMapTangentSpace:Q&&w.normalMapType===Du,metalnessMap:At,roughnessMap:Zt,anisotropy:Yt,anisotropyMap:ot,clearcoat:I,clearcoatMap:Vt,clearcoatNormalMap:Et,clearcoatRoughnessMap:kt,dispersion:C,iridescence:W,iridescenceMap:Ht,iridescenceThicknessMap:vt,sheen:tt,sheenColorMap:Pt,sheenRoughnessMap:Gt,specularMap:Xt,specularColorMap:Lt,specularIntensityMap:Wt,transmission:ut,transmissionMap:k,thicknessMap:yt,gradientMap:Rt,opaque:w.transparent===!1&&w.blending===Ms&&w.alphaToCoverage===!1,alphaMap:Bt,alphaTest:N,alphaHash:D,combine:w.combine,mapUv:ie&&x(w.map.channel),aoMapUv:ft&&x(w.aoMap.channel),lightMapUv:ht&&x(w.lightMap.channel),bumpMapUv:ct&&x(w.bumpMap.channel),normalMapUv:Q&&x(w.normalMap.channel),displacementMapUv:mt&&x(w.displacementMap.channel),emissiveMapUv:gt&&x(w.emissiveMap.channel),metalnessMapUv:At&&x(w.metalnessMap.channel),roughnessMapUv:Zt&&x(w.roughnessMap.channel),anisotropyMapUv:ot&&x(w.anisotropyMap.channel),clearcoatMapUv:Vt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(w.sheenRoughnessMap.channel),specularMapUv:Xt&&x(w.specularMap.channel),specularColorMapUv:Lt&&x(w.specularColorMap.channel),specularIntensityMapUv:Wt&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:yt&&x(w.thicknessMap.channel),alphaMapUv:Bt&&x(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Q||Yt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(ie||Bt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&ge.getTransfer(w.map.colorSpace)===Se,decodeVideoTextureEmissive:gt&&w.emissiveMap.isVideoTexture===!0&&ge.getTransfer(w.emissiveMap.colorSpace)===Se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ce,flipSided:w.side===gn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:V&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V&&w.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function m(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const E in w.defines)S.push(E),S.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(_(S,w),M(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const S=p[w.type];let E;if(S){const A=Zn[S];E=jd.clone(A.uniforms)}else E=w.uniforms;return E}function y(w,S){let E;for(let A=0,U=h.length;A<U;A++){const G=h[A];if(G.cacheKey===S){E=G,++E.usedTimes;break}}return E===void 0&&(E=new C_(s,S,w,r),h.push(E)),E}function b(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:R}}function N_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function U_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function qh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){const m=o(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,p,x,g){const m=o(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||U_),n.length>1&&n.sort(d||qh),i.length>1&&i.sort(d||qh)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function F_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Yh,s.set(n,[o])):i>=r.length?(o=new Yh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function O_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new zt};break;case"SpotLight":e={position:new L,direction:new L,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function z_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let B_=0;function k_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function H_(s){const t=new O_,e=z_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new $t,o=new $t;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,M=0,v=0,y=0,b=0,T=0;c.sort(k_);for(let w=0,S=c.length;w<S;w++){const E=c[w],A=E.color,U=E.intensity,G=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=A.r*U,u+=A.g*U,d+=A.b*U;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],U);T++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const z=E.shadow,F=e.get(E);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=B,f++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(A).multiplyScalar(U),B.distance=G,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;const z=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,z.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[x]=z.matrix,E.castShadow){const F=e.get(E);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=H,v++}x++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(A).multiplyScalar(U),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=B,g++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const z=E.shadow,F=e.get(E);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=E.shadow.matrix,M++}n.point[p]=B,p++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(U),B.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[m]=B,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==y||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,R.directionalLength=f,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=y,R.numLightProbes=T,n.version=B_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const M=c[m];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function jh(s){const t=new H_(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V_(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new jh(s),t.set(i,[a])):r>=o.length?(a=new jh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`;function X_(s,t,e){let n=new cl;const i=new bt,r=new bt,o=new _e,a=new Wp({depthPacking:id}),l=new Xp,c={},h=e.maxTextureSize,u={[xi]:gn,[gn]:xi,[Ce]:Ce},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new De;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Qt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let m=this.type;this.render=function(b,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),S=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Ci),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const U=m!==ci&&this.type===ci,G=m===ci&&this.type!==ci;for(let H=0,B=b.length;H<B;H++){const z=b[H],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const q=F.getFrameExtents();if(i.multiply(q),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,F.mapSize.y=r.y)),F.map===null||U===!0||G===!0){const j=this.type!==ci?{minFilter:un,magFilter:un}:{};F.map!==null&&F.map.dispose(),F.map=new ji(i.x,i.y,j),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const at=F.getViewportCount();for(let j=0;j<at;j++){const Z=F.getViewport(j);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),A.viewport(o),F.updateMatrices(z,j),n=F.getFrustum(),v(T,R,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===ci&&_(F,R),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,S,E)};function _(b,T){const R=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ji(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,R,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,R,f,x,null)}function M(b,T,R,w){let S=null;const E=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)S=E;else if(S=R.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const A=S.uuid,U=T.uuid;let G=c[A];G===void 0&&(G={},c[A]=G);let H=G[U];H===void 0&&(H=S.clone(),G[U]=H,T.addEventListener("dispose",y)),S=H}if(S.visible=T.visible,S.wireframe=T.wireframe,w===ci?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const A=s.properties.get(S);A.light=R}return S}function v(b,T,R,w,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const U=t.update(b),G=b.material;if(Array.isArray(G)){const H=U.groups;for(let B=0,z=H.length;B<z;B++){const F=H[B],q=G[F.materialIndex];if(q&&q.visible){const at=M(b,q,w,S);b.onBeforeShadow(s,b,T,R,U,at,F),s.renderBufferDirect(R,null,U,at,b,F),b.onAfterShadow(s,b,T,R,U,at,F)}}}else if(G.visible){const H=M(b,G,w,S);b.onBeforeShadow(s,b,T,R,U,H,null),s.renderBufferDirect(R,null,U,H,b,null),b.onAfterShadow(s,b,T,R,U,H,null)}}const A=b.children;for(let U=0,G=A.length;U<G;U++)v(A[U],T,R,w,S)}function y(b){b.target.removeEventListener("dispose",y);for(const R in c){const w=c[R],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const q_={[ic]:sc,[rc]:cc,[oc]:lc,[Es]:ac,[sc]:ic,[cc]:rc,[lc]:oc,[ac]:Es};function Y_(s,t){function e(){let k=!1;const yt=new _e;let Rt=null;const Bt=new _e(0,0,0,0);return{setMask:function(N){Rt!==N&&!k&&(s.colorMask(N,N,N,N),Rt=N)},setLocked:function(N){k=N},setClear:function(N,D,V,st,lt){lt===!0&&(N*=st,D*=st,V*=st),yt.set(N,D,V,st),Bt.equals(yt)===!1&&(s.clearColor(N,D,V,st),Bt.copy(yt))},reset:function(){k=!1,Rt=null,Bt.set(-1,0,0,0)}}}function n(){let k=!1,yt=!1,Rt=null,Bt=null,N=null;return{setReversed:function(D){if(yt!==D){const V=t.get("EXT_clip_control");D?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),yt=D;const st=N;N=null,this.setClear(st)}},getReversed:function(){return yt},setTest:function(D){D?it(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(D){Rt!==D&&!k&&(s.depthMask(D),Rt=D)},setFunc:function(D){if(yt&&(D=q_[D]),Bt!==D){switch(D){case ic:s.depthFunc(s.NEVER);break;case sc:s.depthFunc(s.ALWAYS);break;case rc:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case oc:s.depthFunc(s.EQUAL);break;case ac:s.depthFunc(s.GEQUAL);break;case cc:s.depthFunc(s.GREATER);break;case lc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Bt=D}},setLocked:function(D){k=D},setClear:function(D){N!==D&&(yt&&(D=1-D),s.clearDepth(D),N=D)},reset:function(){k=!1,Rt=null,Bt=null,N=null,yt=!1}}}function i(){let k=!1,yt=null,Rt=null,Bt=null,N=null,D=null,V=null,st=null,lt=null;return{setTest:function(Ct){k||(Ct?it(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(Ct){yt!==Ct&&!k&&(s.stencilMask(Ct),yt=Ct)},setFunc:function(Ct,Kt,se){(Rt!==Ct||Bt!==Kt||N!==se)&&(s.stencilFunc(Ct,Kt,se),Rt=Ct,Bt=Kt,N=se)},setOp:function(Ct,Kt,se){(D!==Ct||V!==Kt||st!==se)&&(s.stencilOp(Ct,Kt,se),D=Ct,V=Kt,st=se)},setLocked:function(Ct){k=Ct},setClear:function(Ct){lt!==Ct&&(s.clearStencil(Ct),lt=Ct)},reset:function(){k=!1,yt=null,Rt=null,Bt=null,N=null,D=null,V=null,st=null,lt=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,M=null,v=null,y=null,b=null,T=new zt(0,0,0),R=0,w=!1,S=null,E=null,A=null,U=null,G=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,z=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=z>=2);let q=null,at={};const j=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),rt=new _e().fromArray(j),Mt=new _e().fromArray(Z);function wt(k,yt,Rt,Bt){const N=new Uint8Array(4),D=s.createTexture();s.bindTexture(k,D),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let V=0;V<Rt;V++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,Bt,0,s.RGBA,s.UNSIGNED_BYTE,N):s.texImage2D(yt+V,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,N);return D}const $={};$[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(Es),ct(!1),Q(Al),it(s.CULL_FACE),ft(Ci);function it(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Tt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ft(k,yt){return u[k]!==yt?(s.bindFramebuffer(k,yt),u[k]=yt,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=yt),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Nt(k,yt){let Rt=f,Bt=!1;if(k){Rt=d.get(yt),Rt===void 0&&(Rt=[],d.set(yt,Rt));const N=k.textures;if(Rt.length!==N.length||Rt[0]!==s.COLOR_ATTACHMENT0){for(let D=0,V=N.length;D<V;D++)Rt[D]=s.COLOR_ATTACHMENT0+D;Rt.length=N.length,Bt=!0}}else Rt[0]!==s.BACK&&(Rt[0]=s.BACK,Bt=!0);Bt&&s.drawBuffers(Rt)}function ie(k){return p!==k?(s.useProgram(k),p=k,!0):!1}const ae={[Xi]:s.FUNC_ADD,[Rf]:s.FUNC_SUBTRACT,[Cf]:s.FUNC_REVERSE_SUBTRACT};ae[Pf]=s.MIN,ae[Lf]=s.MAX;const O={[If]:s.ZERO,[Df]:s.ONE,[Nf]:s.SRC_COLOR,[ec]:s.SRC_ALPHA,[kf]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Ff]:s.DST_ALPHA,[Uf]:s.ONE_MINUS_SRC_COLOR,[nc]:s.ONE_MINUS_SRC_ALPHA,[Bf]:s.ONE_MINUS_DST_COLOR,[Of]:s.ONE_MINUS_DST_ALPHA,[Hf]:s.CONSTANT_COLOR,[Vf]:s.ONE_MINUS_CONSTANT_COLOR,[Gf]:s.CONSTANT_ALPHA,[Wf]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(k,yt,Rt,Bt,N,D,V,st,lt,Ct){if(k===Ci){x===!0&&(Tt(s.BLEND),x=!1);return}if(x===!1&&(it(s.BLEND),x=!0),k!==Af){if(k!==g||Ct!==w){if((m!==Xi||v!==Xi)&&(s.blendEquation(s.FUNC_ADD),m=Xi,v=Xi),Ct)switch(k){case Ms:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yn:s.blendFunc(s.ONE,s.ONE);break;case Rl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,M=null,y=null,b=null,T.set(0,0,0),R=0,g=k,w=Ct}return}N=N||yt,D=D||Rt,V=V||Bt,(yt!==m||N!==v)&&(s.blendEquationSeparate(ae[yt],ae[N]),m=yt,v=N),(Rt!==_||Bt!==M||D!==y||V!==b)&&(s.blendFuncSeparate(O[Rt],O[Bt],O[D],O[V]),_=Rt,M=Bt,y=D,b=V),(st.equals(T)===!1||lt!==R)&&(s.blendColor(st.r,st.g,st.b,lt),T.copy(st),R=lt),g=k,w=!1}function ht(k,yt){k.side===Ce?Tt(s.CULL_FACE):it(s.CULL_FACE);let Rt=k.side===gn;yt&&(Rt=!Rt),ct(Rt),k.blending===Ms&&k.transparent===!1?ft(Ci):ft(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Bt=k.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(k){S!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),S=k)}function Q(k){k!==Tf?(it(s.CULL_FACE),k!==E&&(k===Al?s.cullFace(s.BACK):k===Ef?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),E=k}function mt(k){k!==A&&(B&&s.lineWidth(k),A=k)}function gt(k,yt,Rt){k?(it(s.POLYGON_OFFSET_FILL),(U!==yt||G!==Rt)&&(s.polygonOffset(yt,Rt),U=yt,G=Rt)):Tt(s.POLYGON_OFFSET_FILL)}function At(k){k?it(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function Zt(k){k===void 0&&(k=s.TEXTURE0+H-1),q!==k&&(s.activeTexture(k),q=k)}function Yt(k,yt,Rt){Rt===void 0&&(q===null?Rt=s.TEXTURE0+H-1:Rt=q);let Bt=at[Rt];Bt===void 0&&(Bt={type:void 0,texture:void 0},at[Rt]=Bt),(Bt.type!==k||Bt.texture!==yt)&&(q!==Rt&&(s.activeTexture(Rt),q=Rt),s.bindTexture(k,yt||$[k]),Bt.type=k,Bt.texture=yt)}function I(){const k=at[q];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(k){rt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),rt.copy(k))}function Gt(k){Mt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Mt.copy(k))}function Xt(k,yt){let Rt=c.get(yt);Rt===void 0&&(Rt=new WeakMap,c.set(yt,Rt));let Bt=Rt.get(k);Bt===void 0&&(Bt=s.getUniformBlockIndex(yt,k.name),Rt.set(k,Bt))}function Lt(k,yt){const Bt=c.get(yt).get(k);l.get(yt)!==Bt&&(s.uniformBlockBinding(yt,Bt,k.__bindingPointIndex),l.set(yt,Bt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},q=null,at={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,M=null,v=null,y=null,b=null,T=new zt(0,0,0),R=0,w=!1,S=null,E=null,A=null,U=null,G=null,rt.set(0,0,s.canvas.width,s.canvas.height),Mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Tt,bindFramebuffer:Ft,drawBuffers:Nt,useProgram:ie,setBlending:ft,setMaterial:ht,setFlipSided:ct,setCullFace:Q,setLineWidth:mt,setPolygonOffset:gt,setScissorTest:At,activeTexture:Zt,bindTexture:Yt,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:W,texImage2D:Ht,texImage3D:vt,updateUBOMapping:Xt,uniformBlockBinding:Lt,texStorage2D:Et,texStorage3D:kt,texSubImage2D:tt,texSubImage3D:ut,compressedTexSubImage2D:ot,compressedTexSubImage3D:Vt,scissor:Pt,viewport:Gt,reset:Wt}}function j_(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,C){return f?new OffscreenCanvas(I,C):Mr("canvas")}function x(I,C,W){let tt=1;const ut=Yt(I);if((ut.width>W||ut.height>W)&&(tt=W/Math.max(ut.width,ut.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ot=Math.floor(tt*ut.width),Vt=Math.floor(tt*ut.height);u===void 0&&(u=p(ot,Vt));const Et=C?p(ot,Vt):u;return Et.width=ot,Et.height=Vt,Et.getContext("2d").drawImage(I,0,0,ot,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+Vt+")."),Et}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,C,W,tt,ut=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=C;if(C===s.RED&&(W===s.FLOAT&&(ot=s.R32F),W===s.HALF_FLOAT&&(ot=s.R16F),W===s.UNSIGNED_BYTE&&(ot=s.R8)),C===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.R8UI),W===s.UNSIGNED_SHORT&&(ot=s.R16UI),W===s.UNSIGNED_INT&&(ot=s.R32UI),W===s.BYTE&&(ot=s.R8I),W===s.SHORT&&(ot=s.R16I),W===s.INT&&(ot=s.R32I)),C===s.RG&&(W===s.FLOAT&&(ot=s.RG32F),W===s.HALF_FLOAT&&(ot=s.RG16F),W===s.UNSIGNED_BYTE&&(ot=s.RG8)),C===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.RG8UI),W===s.UNSIGNED_SHORT&&(ot=s.RG16UI),W===s.UNSIGNED_INT&&(ot=s.RG32UI),W===s.BYTE&&(ot=s.RG8I),W===s.SHORT&&(ot=s.RG16I),W===s.INT&&(ot=s.RG32I)),C===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),W===s.UNSIGNED_INT&&(ot=s.RGB32UI),W===s.BYTE&&(ot=s.RGB8I),W===s.SHORT&&(ot=s.RGB16I),W===s.INT&&(ot=s.RGB32I)),C===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),W===s.UNSIGNED_INT&&(ot=s.RGBA32UI),W===s.BYTE&&(ot=s.RGBA8I),W===s.SHORT&&(ot=s.RGBA16I),W===s.INT&&(ot=s.RGBA32I)),C===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),C===s.RGBA){const Vt=ut?Io:ge.getTransfer(tt);W===s.FLOAT&&(ot=s.RGBA32F),W===s.HALF_FLOAT&&(ot=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ot=Vt===Se?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(I,C){let W;return I?C===null||C===Yi||C===gr?W=s.DEPTH24_STENCIL8:C===zn?W=s.DEPTH32F_STENCIL8:C===mr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yi||C===gr?W=s.DEPTH_COMPONENT24:C===zn?W=s.DEPTH_COMPONENT32F:C===mr&&(W=s.DEPTH_COMPONENT16),W}function y(I,C){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==Mn?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function b(I){const C=I.target;C.removeEventListener("dispose",b),R(C),C.isVideoTexture&&h.delete(C)}function T(I){const C=I.target;C.removeEventListener("dispose",T),S(C)}function R(I){const C=n.get(I);if(C.__webglInit===void 0)return;const W=I.source,tt=d.get(W);if(tt){const ut=tt[C.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(I),Object.keys(tt).length===0&&d.delete(W)}n.remove(I)}function w(I){const C=n.get(I);s.deleteTexture(C.__webglTexture);const W=I.source,tt=d.get(W);delete tt[C.__cacheKey],o.memory.textures--}function S(I){const C=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let ut=0;ut<C.__webglFramebuffer[tt].length;ut++)s.deleteFramebuffer(C.__webglFramebuffer[tt][ut]);else s.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)s.deleteFramebuffer(C.__webglFramebuffer[tt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=I.textures;for(let tt=0,ut=W.length;tt<ut;tt++){const ot=n.get(W[tt]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(W[tt])}n.remove(I)}let E=0;function A(){E=0}function U(){const I=E;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),E+=1,I}function G(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function H(I,C){const W=n.get(I);if(I.isVideoTexture&&At(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){const tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,I,C);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+C)}function B(I,C){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){$(W,I,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+C)}function z(I,C){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){$(W,I,C);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+C)}function F(I,C){const W=n.get(I);if(I.version>0&&W.__version!==I.version){it(W,I,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+C)}const q={[_i]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[Lo]:s.MIRRORED_REPEAT},at={[un]:s.NEAREST,[wu]:s.NEAREST_MIPMAP_NEAREST,[or]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[So]:s.LINEAR_MIPMAP_NEAREST,[fi]:s.LINEAR_MIPMAP_LINEAR},j={[rd]:s.NEVER,[ud]:s.ALWAYS,[od]:s.LESS,[Nu]:s.LEQUAL,[ad]:s.EQUAL,[hd]:s.GEQUAL,[cd]:s.GREATER,[ld]:s.NOTEQUAL};function Z(I,C){if(C.type===zn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Mn||C.magFilter===So||C.magFilter===or||C.magFilter===fi||C.minFilter===Mn||C.minFilter===So||C.minFilter===or||C.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,q[C.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,q[C.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,q[C.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,at[C.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,at[C.minFilter]),C.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,j[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===un||C.minFilter!==or&&C.minFilter!==fi||C.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function rt(I,C){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",b));const tt=C.source;let ut=d.get(tt);ut===void 0&&(ut={},d.set(tt,ut));const ot=G(C);if(ot!==I.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ut[ot].usedTimes++;const Vt=ut[I.__cacheKey];Vt!==void 0&&(ut[I.__cacheKey].usedTimes--,Vt.usedTimes===0&&w(C)),I.__cacheKey=ot,I.__webglTexture=ut[ot].texture}return W}function Mt(I,C,W){return Math.floor(Math.floor(I/W)/C)}function wt(I,C,W,tt){const ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,W,tt,C.data);else{ot.sort((vt,Pt)=>vt.start-Pt.start);let Vt=0;for(let vt=1;vt<ot.length;vt++){const Pt=ot[Vt],Gt=ot[vt],Xt=Pt.start+Pt.count,Lt=Mt(Gt.start,C.width,4),Wt=Mt(Pt.start,C.width,4);Gt.start<=Xt+1&&Lt===Wt&&Mt(Gt.start+Gt.count-1,C.width,4)===Lt?Pt.count=Math.max(Pt.count,Gt.start+Gt.count-Pt.start):(++Vt,ot[Vt]=Gt)}ot.length=Vt+1;const Et=s.getParameter(s.UNPACK_ROW_LENGTH),kt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ht=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let vt=0,Pt=ot.length;vt<Pt;vt++){const Gt=ot[vt],Xt=Math.floor(Gt.start/4),Lt=Math.ceil(Gt.count/4),Wt=Xt%C.width,k=Math.floor(Xt/C.width),yt=Lt,Rt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),e.texSubImage2D(s.TEXTURE_2D,0,Wt,k,yt,Rt,W,tt,C.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Et),s.pixelStorei(s.UNPACK_SKIP_PIXELS,kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ht)}}function $(I,C,W){let tt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=s.TEXTURE_3D);const ut=rt(I,C),ot=C.source;e.bindTexture(tt,I.__webglTexture,s.TEXTURE0+W);const Vt=n.get(ot);if(ot.version!==Vt.__version||ut===!0){e.activeTexture(s.TEXTURE0+W);const Et=ge.getPrimaries(ge.workingColorSpace),kt=C.colorSpace===hi?null:ge.getPrimaries(C.colorSpace),Ht=C.colorSpace===hi||Et===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let vt=x(C.image,!1,i.maxTextureSize);vt=Zt(C,vt);const Pt=r.convert(C.format,C.colorSpace),Gt=r.convert(C.type);let Xt=M(C.internalFormat,Pt,Gt,C.colorSpace,C.isVideoTexture);Z(tt,C);let Lt;const Wt=C.mipmaps,k=C.isVideoTexture!==!0,yt=Vt.__version===void 0||ut===!0,Rt=ot.dataReady,Bt=y(C,vt);if(C.isDepthTexture)Xt=v(C.format===_r,C.type),yt&&(k?e.texStorage2D(s.TEXTURE_2D,1,Xt,vt.width,vt.height):e.texImage2D(s.TEXTURE_2D,0,Xt,vt.width,vt.height,0,Pt,Gt,null));else if(C.isDataTexture)if(Wt.length>0){k&&yt&&e.texStorage2D(s.TEXTURE_2D,Bt,Xt,Wt[0].width,Wt[0].height);for(let N=0,D=Wt.length;N<D;N++)Lt=Wt[N],k?Rt&&e.texSubImage2D(s.TEXTURE_2D,N,0,0,Lt.width,Lt.height,Pt,Gt,Lt.data):e.texImage2D(s.TEXTURE_2D,N,Xt,Lt.width,Lt.height,0,Pt,Gt,Lt.data);C.generateMipmaps=!1}else k?(yt&&e.texStorage2D(s.TEXTURE_2D,Bt,Xt,vt.width,vt.height),Rt&&wt(C,vt,Pt,Gt)):e.texImage2D(s.TEXTURE_2D,0,Xt,vt.width,vt.height,0,Pt,Gt,vt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){k&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,Xt,Wt[0].width,Wt[0].height,vt.depth);for(let N=0,D=Wt.length;N<D;N++)if(Lt=Wt[N],C.format!==An)if(Pt!==null)if(k){if(Rt)if(C.layerUpdates.size>0){const V=wh(Lt.width,Lt.height,C.format,C.type);for(const st of C.layerUpdates){const lt=Lt.data.subarray(st*V/Lt.data.BYTES_PER_ELEMENT,(st+1)*V/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,st,Lt.width,Lt.height,1,Pt,lt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,0,Lt.width,Lt.height,vt.depth,Pt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,N,Xt,Lt.width,Lt.height,vt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,0,Lt.width,Lt.height,vt.depth,Pt,Gt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,N,Xt,Lt.width,Lt.height,vt.depth,0,Pt,Gt,Lt.data)}else{k&&yt&&e.texStorage2D(s.TEXTURE_2D,Bt,Xt,Wt[0].width,Wt[0].height);for(let N=0,D=Wt.length;N<D;N++)Lt=Wt[N],C.format!==An?Pt!==null?k?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,N,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,N,Xt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Rt&&e.texSubImage2D(s.TEXTURE_2D,N,0,0,Lt.width,Lt.height,Pt,Gt,Lt.data):e.texImage2D(s.TEXTURE_2D,N,Xt,Lt.width,Lt.height,0,Pt,Gt,Lt.data)}else if(C.isDataArrayTexture)if(k){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,Xt,vt.width,vt.height,vt.depth),Rt)if(C.layerUpdates.size>0){const N=wh(vt.width,vt.height,C.format,C.type);for(const D of C.layerUpdates){const V=vt.data.subarray(D*N/vt.data.BYTES_PER_ELEMENT,(D+1)*N/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,D,vt.width,vt.height,1,Pt,Gt,V)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Pt,Gt,vt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Xt,vt.width,vt.height,vt.depth,0,Pt,Gt,vt.data);else if(C.isData3DTexture)k?(yt&&e.texStorage3D(s.TEXTURE_3D,Bt,Xt,vt.width,vt.height,vt.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Pt,Gt,vt.data)):e.texImage3D(s.TEXTURE_3D,0,Xt,vt.width,vt.height,vt.depth,0,Pt,Gt,vt.data);else if(C.isFramebufferTexture){if(yt)if(k)e.texStorage2D(s.TEXTURE_2D,Bt,Xt,vt.width,vt.height);else{let N=vt.width,D=vt.height;for(let V=0;V<Bt;V++)e.texImage2D(s.TEXTURE_2D,V,Xt,N,D,0,Pt,Gt,null),N>>=1,D>>=1}}else if(Wt.length>0){if(k&&yt){const N=Yt(Wt[0]);e.texStorage2D(s.TEXTURE_2D,Bt,Xt,N.width,N.height)}for(let N=0,D=Wt.length;N<D;N++)Lt=Wt[N],k?Rt&&e.texSubImage2D(s.TEXTURE_2D,N,0,0,Pt,Gt,Lt):e.texImage2D(s.TEXTURE_2D,N,Xt,Pt,Gt,Lt);C.generateMipmaps=!1}else if(k){if(yt){const N=Yt(vt);e.texStorage2D(s.TEXTURE_2D,Bt,Xt,N.width,N.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Gt,vt)}else e.texImage2D(s.TEXTURE_2D,0,Xt,Pt,Gt,vt);g(C)&&m(tt),Vt.__version=ot.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function it(I,C,W){if(C.image.length!==6)return;const tt=rt(I,C),ut=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);const ot=n.get(ut);if(ut.version!==ot.__version||tt===!0){e.activeTexture(s.TEXTURE0+W);const Vt=ge.getPrimaries(ge.workingColorSpace),Et=C.colorSpace===hi?null:ge.getPrimaries(C.colorSpace),kt=C.colorSpace===hi||Vt===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Ht=C.isCompressedTexture||C.image[0].isCompressedTexture,vt=C.image[0]&&C.image[0].isDataTexture,Pt=[];for(let D=0;D<6;D++)!Ht&&!vt?Pt[D]=x(C.image[D],!0,i.maxCubemapSize):Pt[D]=vt?C.image[D].image:C.image[D],Pt[D]=Zt(C,Pt[D]);const Gt=Pt[0],Xt=r.convert(C.format,C.colorSpace),Lt=r.convert(C.type),Wt=M(C.internalFormat,Xt,Lt,C.colorSpace),k=C.isVideoTexture!==!0,yt=ot.__version===void 0||tt===!0,Rt=ut.dataReady;let Bt=y(C,Gt);Z(s.TEXTURE_CUBE_MAP,C);let N;if(Ht){k&&yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,Wt,Gt.width,Gt.height);for(let D=0;D<6;D++){N=Pt[D].mipmaps;for(let V=0;V<N.length;V++){const st=N[V];C.format!==An?Xt!==null?k?Rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V,0,0,st.width,st.height,Xt,st.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V,Wt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V,0,0,st.width,st.height,Xt,Lt,st.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V,Wt,st.width,st.height,0,Xt,Lt,st.data)}}}else{if(N=C.mipmaps,k&&yt){N.length>0&&Bt++;const D=Yt(Pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,Wt,D.width,D.height)}for(let D=0;D<6;D++)if(vt){k?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,Pt[D].width,Pt[D].height,Xt,Lt,Pt[D].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Wt,Pt[D].width,Pt[D].height,0,Xt,Lt,Pt[D].data);for(let V=0;V<N.length;V++){const lt=N[V].image[D].image;k?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V+1,0,0,lt.width,lt.height,Xt,Lt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V+1,Wt,lt.width,lt.height,0,Xt,Lt,lt.data)}}else{k?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,Xt,Lt,Pt[D]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Wt,Xt,Lt,Pt[D]);for(let V=0;V<N.length;V++){const st=N[V];k?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V+1,0,0,Xt,Lt,st.image[D]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+D,V+1,Wt,Xt,Lt,st.image[D])}}}g(C)&&m(s.TEXTURE_CUBE_MAP),ot.__version=ut.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Tt(I,C,W,tt,ut,ot){const Vt=r.convert(W.format,W.colorSpace),Et=r.convert(W.type),kt=M(W.internalFormat,Vt,Et,W.colorSpace),Ht=n.get(C),vt=n.get(W);if(vt.__renderTarget=C,!Ht.__hasExternalTextures){const Pt=Math.max(1,C.width>>ot),Gt=Math.max(1,C.height>>ot);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,kt,Pt,Gt,C.depth,0,Vt,Et,null):e.texImage2D(ut,ot,kt,Pt,Gt,0,Vt,Et,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),gt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,ut,vt.__webglTexture,0,mt(C)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,ut,vt.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(I,C,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),C.depthBuffer){const tt=C.depthTexture,ut=tt&&tt.isDepthTexture?tt.type:null,ot=v(C.stencilBuffer,ut),Vt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=mt(C);gt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,ot,C.width,C.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,ot,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ot,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Vt,s.RENDERBUFFER,I)}else{const tt=C.textures;for(let ut=0;ut<tt.length;ut++){const ot=tt[ut],Vt=r.convert(ot.format,ot.colorSpace),Et=r.convert(ot.type),kt=M(ot.internalFormat,Vt,Et,ot.colorSpace),Ht=mt(C);W&&gt(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,kt,C.width,C.height):gt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht,kt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,kt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);const ut=tt.__webglTexture,ot=mt(C);if(C.depthTexture.format===xr)gt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(C.depthTexture.format===_r)gt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function ie(I){const C=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const tt=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){const ut=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",ut)};tt.addEventListener("dispose",ut),C.__depthDisposeCallback=ut}C.__boundDepthTexture=tt}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const tt=I.texture.mipmaps;tt&&tt.length>0?Nt(C.__webglFramebuffer[0],I):Nt(C.__webglFramebuffer,I)}else if(W){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=s.createRenderbuffer(),Ft(C.__webglDepthbuffer[tt],I,!1);else{const ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,ot)}}else{const tt=I.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Ft(C.__webglDepthbuffer,I,!1);else{const ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,ot)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(I,C,W){const tt=n.get(I);C!==void 0&&Tt(tt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ie(I)}function O(I){const C=I.texture,W=n.get(I),tt=n.get(C);I.addEventListener("dispose",T);const ut=I.textures,ot=I.isWebGLCubeRenderTarget===!0,Vt=ut.length>1;if(Vt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=C.version,o.memory.textures++),ot){W.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[Et]=[];for(let kt=0;kt<C.mipmaps.length;kt++)W.__webglFramebuffer[Et][kt]=s.createFramebuffer()}else W.__webglFramebuffer[Et]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let Et=0;Et<C.mipmaps.length;Et++)W.__webglFramebuffer[Et]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Vt)for(let Et=0,kt=ut.length;Et<kt;Et++){const Ht=n.get(ut[Et]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&gt(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Et=0;Et<ut.length;Et++){const kt=ut[Et];W.__webglColorRenderbuffer[Et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Et]);const Ht=r.convert(kt.format,kt.colorSpace),vt=r.convert(kt.type),Pt=M(kt.internalFormat,Ht,vt,kt.colorSpace,I.isXRRenderTarget===!0),Gt=mt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Pt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,W.__webglColorRenderbuffer[Et])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ft(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Z(s.TEXTURE_CUBE_MAP,C);for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)Tt(W.__webglFramebuffer[Et][kt],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,kt);else Tt(W.__webglFramebuffer[Et],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(C)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let Et=0,kt=ut.length;Et<kt;Et++){const Ht=ut[Et],vt=n.get(Ht);let Pt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Pt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Pt,vt.__webglTexture),Z(Pt,Ht),Tt(W.__webglFramebuffer,I,Ht,s.COLOR_ATTACHMENT0+Et,Pt,0),g(Ht)&&m(Pt)}e.unbindTexture()}else{let Et=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,tt.__webglTexture),Z(Et,C),C.mipmaps&&C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)Tt(W.__webglFramebuffer[kt],I,C,s.COLOR_ATTACHMENT0,Et,kt);else Tt(W.__webglFramebuffer,I,C,s.COLOR_ATTACHMENT0,Et,0);g(C)&&m(Et),e.unbindTexture()}I.depthBuffer&&ie(I)}function ft(I){const C=I.textures;for(let W=0,tt=C.length;W<tt;W++){const ut=C[W];if(g(ut)){const ot=_(I),Vt=n.get(ut).__webglTexture;e.bindTexture(ot,Vt),m(ot),e.unbindTexture()}}}const ht=[],ct=[];function Q(I){if(I.samples>0){if(gt(I)===!1){const C=I.textures,W=I.width,tt=I.height;let ut=s.COLOR_BUFFER_BIT;const ot=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Vt=n.get(I),Et=C.length>1;if(Et)for(let Ht=0;Ht<C.length;Ht++)e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const kt=I.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Ht=0;Ht<C.length;Ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),Et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ht]);const vt=n.get(C[Ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,vt,0)}s.blitFramebuffer(0,0,W,tt,0,0,W,tt,ut,s.NEAREST),l===!0&&(ht.length=0,ct.length=0,ht.push(s.COLOR_ATTACHMENT0+Ht),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ht.push(ot),ct.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ct)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Et)for(let Ht=0;Ht<C.length;Ht++){e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ht]);const vt=n.get(C[Ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const C=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function mt(I){return Math.min(i.maxSamples,I.samples)}function gt(I){const C=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function At(I){const C=o.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function Zt(I,C){const W=I.colorSpace,tt=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==xn&&W!==hi&&(ge.getTransfer(W)===Se?(tt!==An||ut!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function Yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=A,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=ae,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=gt}function K_(s,t){function e(n,i=hi){let r;const o=ge.getTransfer(i);if(n===Qn)return s.UNSIGNED_BYTE;if(n===Qc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return s.BYTE;if(n===Eu)return s.SHORT;if(n===mr)return s.UNSIGNED_SHORT;if(n===Jc)return s.INT;if(n===Yi)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===Cr)return s.HALF_FLOAT;if(n===Cu)return s.ALPHA;if(n===Pu)return s.RGB;if(n===An)return s.RGBA;if(n===xr)return s.DEPTH_COMPONENT;if(n===_r)return s.DEPTH_STENCIL;if(n===Wo)return s.RED;if(n===el)return s.RED_INTEGER;if(n===Lu)return s.RG;if(n===nl)return s.RG_INTEGER;if(n===il)return s.RGBA_INTEGER;if(n===bo||n===wo||n===To||n===Eo)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===zc||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`;class J_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ku(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new en({vertexShader:Z_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q_ extends Os{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new J_,m={},_=e.getContextAttributes();let M=null,v=null;const y=[],b=[],T=new bt;let R=null;const w=new mn;w.viewport=new _e;const S=new mn;S.viewport=new _e;const E=[w,S],A=new u0;let U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=y[$];return it===void 0&&(it=new ba,y[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=y[$];return it===void 0&&(it=new ba,y[$]=it),it.getGripSpace()},this.getHand=function($){let it=y[$];return it===void 0&&(it=new ba,y[$]=it),it.getHandSpace()};function H($){const it=b.indexOf($.inputSource);if(it===-1)return;const Tt=y[it];Tt!==void 0&&(Tt.update($.inputSource,$.frame,c||o),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",z);for(let $=0;$<y.length;$++){const it=b[$];it!==null&&(b[$]=null,y[$].disconnect(it))}U=null,G=null,g.reset();for(const $ in m)delete m[$];t.setRenderTarget(M),f=null,d=null,u=null,i=null,v=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",B),i.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ft=null,Nt=null;_.depth&&(Nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?_r:xr,Ft=_.stencil?gr:Yi);const ie={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ie),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ji(d.textureWidth,d.textureHeight,{format:An,type:Qn,depthTexture:new ju(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ji(f.framebufferWidth,f.framebufferHeight,{format:An,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z($){for(let it=0;it<$.removed.length;it++){const Tt=$.removed[it],Ft=b.indexOf(Tt);Ft>=0&&(b[Ft]=null,y[Ft].disconnect(Tt))}for(let it=0;it<$.added.length;it++){const Tt=$.added[it];let Ft=b.indexOf(Tt);if(Ft===-1){for(let ie=0;ie<y.length;ie++)if(ie>=b.length){b.push(Tt),Ft=ie;break}else if(b[ie]===null){b[ie]=Tt,Ft=ie;break}if(Ft===-1)break}const Nt=y[Ft];Nt&&Nt.connect(Tt)}}const F=new L,q=new L;function at($,it,Tt){F.setFromMatrixPosition(it.matrixWorld),q.setFromMatrixPosition(Tt.matrixWorld);const Ft=F.distanceTo(q),Nt=it.projectionMatrix.elements,ie=Tt.projectionMatrix.elements,ae=Nt[14]/(Nt[10]-1),O=Nt[14]/(Nt[10]+1),ft=(Nt[9]+1)/Nt[5],ht=(Nt[9]-1)/Nt[5],ct=(Nt[8]-1)/Nt[0],Q=(ie[8]+1)/ie[0],mt=ae*ct,gt=ae*Q,At=Ft/(-ct+Q),Zt=At*-ct;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Zt),$.translateZ(At),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Nt[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Yt=ae+At,I=O+At,C=mt-Zt,W=gt+(Ft-Zt),tt=ft*O/I*Yt,ut=ht*O/I*Yt;$.projectionMatrix.makePerspective(C,W,tt,ut,Yt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let it=$.near,Tt=$.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),A.near=S.near=w.near=it,A.far=S.far=w.far=Tt,(U!==A.near||G!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,G=A.far),A.layers.mask=$.layers.mask|6,w.layers.mask=A.layers.mask&3,S.layers.mask=A.layers.mask&5;const Ft=$.parent,Nt=A.cameras;j(A,Ft);for(let ie=0;ie<Nt.length;ie++)j(Nt[ie],Ft);Nt.length===2?at(A,w,S):A.projectionMatrix.copy(w.projectionMatrix),Z($,A,Ft)};function Z($,it,Tt){Tt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Cs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function($){return m[$]};let rt=null;function Mt($,it){if(h=it.getViewerPose(c||o),p=it,h!==null){const Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ft=!1;Tt.length!==A.cameras.length&&(A.cameras.length=0,Ft=!0);for(let O=0;O<Tt.length;O++){const ft=Tt[O];let ht=null;if(f!==null)ht=f.getViewport(ft);else{const Q=u.getViewSubImage(d,ft);ht=Q.viewport,O===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let ct=E[O];ct===void 0&&(ct=new mn,ct.layers.enable(O),ct.viewport=new _e,E[O]=ct),ct.matrix.fromArray(ft.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ft.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ht.x,ht.y,ht.width,ht.height),O===0&&(A.matrix.copy(ct.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Ft===!0&&A.cameras.push(ct)}const Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const O=u.getDepthInformation(Tt[0]);O&&O.isValid&&O.texture&&g.init(O,i.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let O=0;O<Tt.length;O++){const ft=Tt[O].camera;if(ft){let ht=m[ft];ht||(ht=new Ku,m[ft]=ht);const ct=u.getCameraImage(ft);ht.sourceTexture=ct}}}}for(let Tt=0;Tt<y.length;Tt++){const Ft=b[Tt],Nt=y[Tt];Ft!==null&&Nt!==void 0&&Nt.update(Ft,it,c||o)}rt&&rt($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}const wt=new hf;wt.setAnimationLoop(Mt),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}}const Bi=new tn,tv=new $t;function ev(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,Bi.copy(v),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(Bi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nv(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const v=M.program;n.uniformBlockBinding(_,v)}function c(_,M){let v=i[_.id];v===void 0&&(p(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));const y=M.program;n.updateUBOMapping(_,y);const b=t.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function h(_){const M=u();_.__bindingPointIndex=M;const v=s.createBuffer(),y=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=i[_.id],v=_.uniforms,y=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,T=v.length;b<T;b++){const R=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,S=R.length;w<S;w++){const E=R[w];if(f(E,b,w,y)===!0){const A=E.__offset,U=Array.isArray(E.value)?E.value:[E.value];let G=0;for(let H=0;H<U.length;H++){const B=U[H],z=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,A+G,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,G),G+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,A,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,M,v,y){const b=_.value,T=M+"_"+v;if(y[T]===void 0)return typeof b=="number"||typeof b=="boolean"?y[T]=b:y[T]=b.clone(),!0;{const R=y[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return y[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function p(_){const M=_.uniforms;let v=0;const y=16;for(let T=0,R=M.length;T<R;T++){const w=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,E=w.length;S<E;S++){const A=w[S],U=Array.isArray(A.value)?A.value:[A.value];for(let G=0,H=U.length;G<H;G++){const B=U[G],z=x(B),F=v%y,q=F%z.boundary,at=F+q;v+=q,at!==0&&y-at<z.storage&&(v+=y-at),A.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=v,v+=z.storage}}}const b=v%y;return b>0&&(v+=y-b),_.__size=v,_.__cache={},this}function x(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){const M=_.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class iv{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let y=!1;this._outputColorSpace=Pe;let b=0,T=0,R=null,w=-1,S=null;const E=new _e,A=new _e;let U=null;const G=new zt(0);let H=0,B=e.width,z=e.height,F=1,q=null,at=null;const j=new _e(0,0,B,z),Z=new _e(0,0,B,z);let rt=!1;const Mt=new cl;let wt=!1,$=!1;const it=new $t,Tt=new L,Ft=new _e,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function ae(){return R===null?F:1}let O=n;function ft(P,Y){return e.getContext(P,Y)}try{const P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$c}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",N,!1),O===null){const Y="webgl2";if(O=ft(Y,P),O===null)throw ft(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ht,ct,Q,mt,gt,At,Zt,Yt,I,C,W,tt,ut,ot,Vt,Et,kt,Ht,vt,Pt,Gt,Xt,Lt,Wt;function k(){ht=new dx(O),ht.init(),Xt=new K_(O,ht),ct=new ox(O,ht,t,Xt),Q=new Y_(O,ht),ct.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),mt=new gx(O),gt=new N_,At=new j_(O,ht,Q,gt,ct,Xt,mt),Zt=new cx(v),Yt=new fx(v),I=new S0(O),Lt=new sx(O,I),C=new px(O,I,mt,Lt),W=new _x(O,C,I,mt),vt=new xx(O,ct,At),Et=new ax(gt),tt=new D_(v,Zt,Yt,ht,ct,Lt,Et),ut=new ev(v,gt),ot=new F_,Vt=new V_(ht),Ht=new ix(v,Zt,Yt,Q,W,f,l),kt=new X_(v,W,ct),Wt=new nv(O,mt,ct,Q),Pt=new rx(O,ht,mt),Gt=new mx(O,ht,mt),mt.programs=tt.programs,v.capabilities=ct,v.extensions=ht,v.properties=gt,v.renderLists=ot,v.shadowMap=kt,v.state=Q,v.info=mt}k();const yt=new Q_(v,O);this.xr=yt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=ht.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ht.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(B,z,!1))},this.getSize=function(P){return P.set(B,z)},this.setSize=function(P,Y,et=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,z=Y,e.width=Math.floor(P*F),e.height=Math.floor(Y*F),et===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(B*F,z*F).floor()},this.setDrawingBufferSize=function(P,Y,et){B=P,z=Y,F=et,e.width=Math.floor(P*et),e.height=Math.floor(Y*et),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,Y,et,nt){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,Y,et,nt),Q.viewport(E.copy(j).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,Y,et,nt){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,Y,et,nt),Q.scissor(A.copy(Z).multiplyScalar(F).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(P){Q.setScissorTest(rt=P)},this.setOpaqueSort=function(P){q=P},this.setTransparentSort=function(P){at=P},this.getClearColor=function(P){return P.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,et=!0){let nt=0;if(P){let K=!1;if(R!==null){const St=R.texture.format;K=St===il||St===nl||St===el}if(K){const St=R.texture.type,X=St===Qn||St===Yi||St===mr||St===gr||St===Qc||St===tl,J=Ht.getClearColor(),dt=Ht.getClearAlpha(),Dt=J.r,_t=J.g,xt=J.b;X?(p[0]=Dt,p[1]=_t,p[2]=xt,p[3]=dt,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=Dt,x[1]=_t,x[2]=xt,x[3]=dt,O.clearBufferiv(O.COLOR,0,x))}else nt|=O.COLOR_BUFFER_BIT}Y&&(nt|=O.DEPTH_BUFFER_BIT),et&&(nt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",N,!1),Ht.dispose(),ot.dispose(),Vt.dispose(),gt.dispose(),Zt.dispose(),Yt.dispose(),W.dispose(),Lt.dispose(),Wt.dispose(),tt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",se),yt.removeEventListener("sessionend",jt),be.stop()};function Rt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const P=mt.autoReset,Y=kt.enabled,et=kt.autoUpdate,nt=kt.needsUpdate,K=kt.type;k(),mt.autoReset=P,kt.enabled=Y,kt.autoUpdate=et,kt.needsUpdate=nt,kt.type=K}function N(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function D(P){const Y=P.target;Y.removeEventListener("dispose",D),V(Y)}function V(P){st(P),gt.remove(P)}function st(P){const Y=gt.get(P).programs;Y!==void 0&&(Y.forEach(function(et){tt.releaseProgram(et)}),P.isShaderMaterial&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,et,nt,K,St){Y===null&&(Y=Nt);const X=K.isMesh&&K.matrixWorld.determinant()<0,J=_n(P,Y,et,nt,K);Q.setMaterial(nt,X);let dt=et.index,Dt=1;if(nt.wireframe===!0){if(dt=C.getWireframeAttribute(et),dt===void 0)return;Dt=2}const _t=et.drawRange,xt=et.attributes.position;let pt=_t.start*Dt,Jt=(_t.start+_t.count)*Dt;St!==null&&(pt=Math.max(pt,St.start*Dt),Jt=Math.min(Jt,(St.start+St.count)*Dt)),dt!==null?(pt=Math.max(pt,0),Jt=Math.min(Jt,dt.count)):xt!=null&&(pt=Math.max(pt,0),Jt=Math.min(Jt,xt.count));const re=Jt-pt;if(re<0||re===1/0)return;Lt.setup(K,nt,J,et,dt);let ue,te=Pt;if(dt!==null&&(ue=I.get(dt),te=Gt,te.setIndex(ue)),K.isMesh)nt.wireframe===!0?(Q.setLineWidth(nt.wireframeLinewidth*ae()),te.setMode(O.LINES)):te.setMode(O.TRIANGLES);else if(K.isLine){let Ot=nt.linewidth;Ot===void 0&&(Ot=1),Q.setLineWidth(Ot*ae()),K.isLineSegments?te.setMode(O.LINES):K.isLineLoop?te.setMode(O.LINE_LOOP):te.setMode(O.LINE_STRIP)}else K.isPoints?te.setMode(O.POINTS):K.isSprite&&te.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))te.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ot=K._multiDrawStarts,me=K._multiDrawCounts,oe=K._multiDrawCount,on=dt?I.get(dt).bytesPerElement:1,Zi=gt.get(nt).currentProgram.getUniforms();for(let Sn=0;Sn<oe;Sn++)Zi.setValue(O,"_gl_DrawID",Sn),te.render(Ot[Sn]/on,me[Sn])}else if(K.isInstancedMesh)te.renderInstances(pt,re,K.count);else if(et.isInstancedBufferGeometry){const Ot=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,me=Math.min(et.instanceCount,Ot);te.renderInstances(pt,re,me)}else te.render(pt,re)};function lt(P,Y,et){P.transparent===!0&&P.side===Ce&&P.forceSinglePass===!1?(P.side=gn,P.needsUpdate=!0,Ye(P,Y,et),P.side=xi,P.needsUpdate=!0,Ye(P,Y,et),P.side=Ce):Ye(P,Y,et)}this.compile=function(P,Y,et=null){et===null&&(et=P),m=Vt.get(et),m.init(Y),M.push(m),et.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),P!==et&&P.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();const nt=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const St=K.material;if(St)if(Array.isArray(St))for(let X=0;X<St.length;X++){const J=St[X];lt(J,et,K),nt.add(J)}else lt(St,et,K),nt.add(St)}),m=M.pop(),nt},this.compileAsync=function(P,Y,et=null){const nt=this.compile(P,Y,et);return new Promise(K=>{function St(){if(nt.forEach(function(X){gt.get(X).currentProgram.isReady()&&nt.delete(X)}),nt.size===0){K(P);return}setTimeout(St,10)}ht.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ct=null;function Kt(P){Ct&&Ct(P)}function se(){be.stop()}function jt(){be.start()}const be=new hf;be.setAnimationLoop(Kt),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(P){Ct=P,yt.setAnimationLoop(P),P===null?be.stop():be.start()},yt.addEventListener("sessionstart",se),yt.addEventListener("sessionend",jt),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Y),Y=yt.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,Y,R),m=Vt.get(P,M.length),m.init(Y),M.push(m),it.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Mt.setFromProjectionMatrix(it,Jn,Y.reversedDepth),$=this.localClippingEnabled,wt=Et.init(this.clippingPlanes,$),g=ot.get(P,_.length),g.init(),_.push(g),yt.enabled===!0&&yt.isPresenting===!0){const St=v.xr.getDepthSensingMesh();St!==null&&Te(St,Y,-1/0,v.sortObjects)}Te(P,Y,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(q,at),ie=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ie&&Ht.addToRenderList(g,P),this.info.render.frame++,wt===!0&&Et.beginShadows();const et=m.state.shadowsArray;kt.render(et,P,Y),wt===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=g.opaque,K=g.transmissive;if(m.setupLights(),Y.isArrayCamera){const St=Y.cameras;if(K.length>0)for(let X=0,J=St.length;X<J;X++){const dt=St[X];Je(nt,K,P,dt)}ie&&Ht.render(P);for(let X=0,J=St.length;X<J;X++){const dt=St[X];we(g,P,dt,dt.viewport)}}else K.length>0&&Je(nt,K,P,Y),ie&&Ht.render(P),we(g,P,Y);R!==null&&T===0&&(At.updateMultisampleRenderTarget(R),At.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(v,P,Y),Lt.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],wt===!0&&Et.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Te(P,Y,et,nt){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Mt.intersectsSprite(P)){nt&&Ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(it);const X=W.update(P),J=P.material;J.visible&&g.push(P,X,J,et,Ft.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Mt.intersectsObject(P))){const X=W.update(P),J=P.material;if(nt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ft.copy(P.boundingSphere.center)):(X.boundingSphere===null&&X.computeBoundingSphere(),Ft.copy(X.boundingSphere.center)),Ft.applyMatrix4(P.matrixWorld).applyMatrix4(it)),Array.isArray(J)){const dt=X.groups;for(let Dt=0,_t=dt.length;Dt<_t;Dt++){const xt=dt[Dt],pt=J[xt.materialIndex];pt&&pt.visible&&g.push(P,X,pt,et,Ft.z,xt)}}else J.visible&&g.push(P,X,J,et,Ft.z,null)}}const St=P.children;for(let X=0,J=St.length;X<J;X++)Te(St[X],Y,et,nt)}function we(P,Y,et,nt){const K=P.opaque,St=P.transmissive,X=P.transparent;m.setupLightsView(et),wt===!0&&Et.setGlobalState(v.clippingPlanes,et),nt&&Q.viewport(E.copy(nt)),K.length>0&&qe(K,Y,et),St.length>0&&qe(St,Y,et),X.length>0&&qe(X,Y,et),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Je(P,Y,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[nt.id]===void 0&&(m.state.transmissionRenderTarget[nt.id]=new ji(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Cr:Qn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const St=m.state.transmissionRenderTarget[nt.id],X=nt.viewport||E;St.setSize(X.z*v.transmissionResolutionScale,X.w*v.transmissionResolutionScale);const J=v.getRenderTarget(),dt=v.getActiveCubeFace(),Dt=v.getActiveMipmapLevel();v.setRenderTarget(St),v.getClearColor(G),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),ie&&Ht.render(et);const _t=v.toneMapping;v.toneMapping=Pi;const xt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),m.setupLightsView(nt),wt===!0&&Et.setGlobalState(v.clippingPlanes,nt),qe(P,et,nt),At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St),ht.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Jt=0,re=Y.length;Jt<re;Jt++){const ue=Y[Jt],te=ue.object,Ot=ue.geometry,me=ue.material,oe=ue.group;if(me.side===Ce&&te.layers.test(nt.layers)){const on=me.side;me.side=gn,me.needsUpdate=!0,nn(te,et,nt,Ot,me,oe),me.side=on,me.needsUpdate=!0,pt=!0}}pt===!0&&(At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St))}v.setRenderTarget(J,dt,Dt),v.setClearColor(G,H),xt!==void 0&&(nt.viewport=xt),v.toneMapping=_t}function qe(P,Y,et){const nt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,St=P.length;K<St;K++){const X=P[K],J=X.object,dt=X.geometry,Dt=X.group;let _t=X.material;_t.allowOverride===!0&&nt!==null&&(_t=nt),J.layers.test(et.layers)&&nn(J,Y,et,dt,_t,Dt)}}function nn(P,Y,et,nt,K,St){P.onBeforeRender(v,Y,et,nt,K,St),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(v,Y,et,nt,P,St),K.transparent===!0&&K.side===Ce&&K.forceSinglePass===!1?(K.side=gn,K.needsUpdate=!0,v.renderBufferDirect(et,Y,nt,K,P,St),K.side=xi,K.needsUpdate=!0,v.renderBufferDirect(et,Y,nt,K,P,St),K.side=Ce):v.renderBufferDirect(et,Y,nt,K,P,St),P.onAfterRender(v,Y,et,nt,K,St)}function Ye(P,Y,et){Y.isScene!==!0&&(Y=Nt);const nt=gt.get(P),K=m.state.lights,St=m.state.shadowsArray,X=K.state.version,J=tt.getParameters(P,K.state,St,Y,et),dt=tt.getProgramCacheKey(J);let Dt=nt.programs;nt.environment=P.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(P.isMeshStandardMaterial?Yt:Zt).get(P.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Dt===void 0&&(P.addEventListener("dispose",D),Dt=new Map,nt.programs=Dt);let _t=Dt.get(dt);if(_t!==void 0){if(nt.currentProgram===_t&&nt.lightsStateVersion===X)return rn(P,J),_t}else J.uniforms=tt.getUniforms(P),P.onBeforeCompile(J,v),_t=tt.acquireProgram(J,dt),Dt.set(dt,_t),nt.uniforms=J.uniforms;const xt=nt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(xt.clippingPlanes=Et.uniform),rn(P,J),nt.needsLights=vi(P),nt.lightsStateVersion=X,nt.needsLights&&(xt.ambientLightColor.value=K.state.ambient,xt.lightProbe.value=K.state.probe,xt.directionalLights.value=K.state.directional,xt.directionalLightShadows.value=K.state.directionalShadow,xt.spotLights.value=K.state.spot,xt.spotLightShadows.value=K.state.spotShadow,xt.rectAreaLights.value=K.state.rectArea,xt.ltc_1.value=K.state.rectAreaLTC1,xt.ltc_2.value=K.state.rectAreaLTC2,xt.pointLights.value=K.state.point,xt.pointLightShadows.value=K.state.pointShadow,xt.hemisphereLights.value=K.state.hemi,xt.directionalShadowMap.value=K.state.directionalShadowMap,xt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,xt.spotShadowMap.value=K.state.spotShadowMap,xt.spotLightMatrix.value=K.state.spotLightMatrix,xt.spotLightMap.value=K.state.spotLightMap,xt.pointShadowMap.value=K.state.pointShadowMap,xt.pointShadowMatrix.value=K.state.pointShadowMatrix),nt.currentProgram=_t,nt.uniformsList=null,_t}function sn(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=Ao.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function rn(P,Y){const et=gt.get(P);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function _n(P,Y,et,nt,K){Y.isScene!==!0&&(Y=Nt),At.resetTextureUnits();const St=Y.fog,X=nt.isMeshStandardMaterial?Y.environment:null,J=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xn,dt=(nt.isMeshStandardMaterial?Yt:Zt).get(nt.envMap||X),Dt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,_t=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),xt=!!et.morphAttributes.position,pt=!!et.morphAttributes.normal,Jt=!!et.morphAttributes.color;let re=Pi;nt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(re=v.toneMapping);const ue=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,te=ue!==void 0?ue.length:0,Ot=gt.get(nt),me=m.state.lights;if(wt===!0&&($===!0||P!==S)){const fn=P===S&&nt.id===w;Et.setState(nt,P,fn)}let oe=!1;nt.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==me.state.version||Ot.outputColorSpace!==J||K.isBatchedMesh&&Ot.batching===!1||!K.isBatchedMesh&&Ot.batching===!0||K.isBatchedMesh&&Ot.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ot.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ot.instancing===!1||!K.isInstancedMesh&&Ot.instancing===!0||K.isSkinnedMesh&&Ot.skinning===!1||!K.isSkinnedMesh&&Ot.skinning===!0||K.isInstancedMesh&&Ot.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ot.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ot.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ot.instancingMorph===!1&&K.morphTexture!==null||Ot.envMap!==dt||nt.fog===!0&&Ot.fog!==St||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Et.numPlanes||Ot.numIntersection!==Et.numIntersection)||Ot.vertexAlphas!==Dt||Ot.vertexTangents!==_t||Ot.morphTargets!==xt||Ot.morphNormals!==pt||Ot.morphColors!==Jt||Ot.toneMapping!==re||Ot.morphTargetsCount!==te)&&(oe=!0):(oe=!0,Ot.__version=nt.version);let on=Ot.currentProgram;oe===!0&&(on=Ye(nt,Y,K));let Zi=!1,Sn=!1,Gs=!1;const Ue=on.getUniforms(),In=Ot.uniforms;if(Q.useProgram(on.program)&&(Zi=!0,Sn=!0,Gs=!0),nt.id!==w&&(w=nt.id,Sn=!0),Zi||S!==P){Q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ue.setValue(O,"projectionMatrix",P.projectionMatrix),Ue.setValue(O,"viewMatrix",P.matrixWorldInverse);const vn=Ue.map.cameraPosition;vn!==void 0&&vn.setValue(O,Tt.setFromMatrixPosition(P.matrixWorld)),ct.logarithmicDepthBuffer&&Ue.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ue.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Sn=!0,Gs=!0)}if(K.isSkinnedMesh){Ue.setOptional(O,K,"bindMatrix"),Ue.setOptional(O,K,"bindMatrixInverse");const fn=K.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ue.setValue(O,"boneTexture",fn.boneTexture,At))}K.isBatchedMesh&&(Ue.setOptional(O,K,"batchingTexture"),Ue.setValue(O,"batchingTexture",K._matricesTexture,At),Ue.setOptional(O,K,"batchingIdTexture"),Ue.setValue(O,"batchingIdTexture",K._indirectTexture,At),Ue.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&Ue.setValue(O,"batchingColorTexture",K._colorsTexture,At));const Dn=et.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&vt.update(K,et,on),(Sn||Ot.receiveShadow!==K.receiveShadow)&&(Ot.receiveShadow=K.receiveShadow,Ue.setValue(O,"receiveShadow",K.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(In.envMap.value=dt,In.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Y.environment!==null&&(In.envMapIntensity.value=Y.environmentIntensity),Sn&&(Ue.setValue(O,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Ln(In,Gs),St&&nt.fog===!0&&ut.refreshFogUniforms(In,St),ut.refreshMaterialUniforms(In,nt,F,z,m.state.transmissionRenderTarget[P.id]),Ao.upload(O,sn(Ot),In,At)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Ao.upload(O,sn(Ot),In,At),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ue.setValue(O,"center",K.center),Ue.setValue(O,"modelViewMatrix",K.modelViewMatrix),Ue.setValue(O,"normalMatrix",K.normalMatrix),Ue.setValue(O,"modelMatrix",K.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const fn=nt.uniformsGroups;for(let vn=0,ea=fn.length;vn<ea;vn++){const Di=fn[vn];Wt.update(Di,on),Wt.bind(Di,on)}}return on}function Ln(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function vi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,Y,et){const nt=gt.get(P);nt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),gt.get(P.texture).__webglTexture=Y,gt.get(P.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){const et=gt.get(P);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0};const Dr=O.createFramebuffer();this.setRenderTarget=function(P,Y=0,et=0){R=P,b=Y,T=et;let nt=!0,K=null,St=!1,X=!1;if(P){const dt=gt.get(P);if(dt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(O.FRAMEBUFFER,null),nt=!1;else if(dt.__webglFramebuffer===void 0)At.setupRenderTarget(P);else if(dt.__hasExternalTextures)At.rebindTextures(P,gt.get(P.texture).__webglTexture,gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const xt=P.depthTexture;if(dt.__boundDepthTexture!==xt){if(xt!==null&&gt.has(xt)&&(P.width!==xt.image.width||P.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(P)}}const Dt=P.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(X=!0);const _t=gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(_t[Y])?K=_t[Y][et]:K=_t[Y],St=!0):P.samples>0&&At.useMultisampledRTT(P)===!1?K=gt.get(P).__webglMultisampledFramebuffer:Array.isArray(_t)?K=_t[et]:K=_t,E.copy(P.viewport),A.copy(P.scissor),U=P.scissorTest}else E.copy(j).multiplyScalar(F).floor(),A.copy(Z).multiplyScalar(F).floor(),U=rt;if(et!==0&&(K=Dr),Q.bindFramebuffer(O.FRAMEBUFFER,K)&&nt&&Q.drawBuffers(P,K),Q.viewport(E),Q.scissor(A),Q.setScissorTest(U),St){const dt=gt.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt.__webglTexture,et)}else if(X){const dt=Y;for(let Dt=0;Dt<P.textures.length;Dt++){const _t=gt.get(P.textures[Dt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Dt,_t.__webglTexture,et,dt)}}else if(P!==null&&et!==0){const dt=gt.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,et)}w=-1},this.readRenderTargetPixels=function(P,Y,et,nt,K,St,X,J=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&X!==void 0&&(dt=dt[X]),dt){Q.bindFramebuffer(O.FRAMEBUFFER,dt);try{const Dt=P.textures[J],_t=Dt.format,xt=Dt.type;if(!ct.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-nt&&et>=0&&et<=P.height-K&&(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+J),O.readPixels(Y,et,nt,K,Xt.convert(_t),Xt.convert(xt),St))}finally{const Dt=R!==null?gt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(O.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(P,Y,et,nt,K,St,X,J=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&X!==void 0&&(dt=dt[X]),dt)if(Y>=0&&Y<=P.width-nt&&et>=0&&et<=P.height-K){Q.bindFramebuffer(O.FRAMEBUFFER,dt);const Dt=P.textures[J],_t=Dt.format,xt=Dt.type;if(!ct.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.bufferData(O.PIXEL_PACK_BUFFER,St.byteLength,O.STREAM_READ),P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+J),O.readPixels(Y,et,nt,K,Xt.convert(_t),Xt.convert(xt),0);const Jt=R!==null?gt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(O.FRAMEBUFFER,Jt);const re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cd(O,re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,St),O.deleteBuffer(pt),O.deleteSync(re),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,et=0){const nt=Math.pow(2,-et),K=Math.floor(P.image.width*nt),St=Math.floor(P.image.height*nt),X=Y!==null?Y.x:0,J=Y!==null?Y.y:0;At.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,X,J,K,St),Q.unbindTexture()};const Ii=O.createFramebuffer(),ta=O.createFramebuffer();this.copyTextureToTexture=function(P,Y,et=null,nt=null,K=0,St=null){St===null&&(K!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=K,K=0):St=0);let X,J,dt,Dt,_t,xt,pt,Jt,re;const ue=P.isCompressedTexture?P.mipmaps[St]:P.image;if(et!==null)X=et.max.x-et.min.x,J=et.max.y-et.min.y,dt=et.isBox3?et.max.z-et.min.z:1,Dt=et.min.x,_t=et.min.y,xt=et.isBox3?et.min.z:0;else{const Dn=Math.pow(2,-K);X=Math.floor(ue.width*Dn),J=Math.floor(ue.height*Dn),P.isDataArrayTexture?dt=ue.depth:P.isData3DTexture?dt=Math.floor(ue.depth*Dn):dt=1,Dt=0,_t=0,xt=0}nt!==null?(pt=nt.x,Jt=nt.y,re=nt.z):(pt=0,Jt=0,re=0);const te=Xt.convert(Y.format),Ot=Xt.convert(Y.type);let me;Y.isData3DTexture?(At.setTexture3D(Y,0),me=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(At.setTexture2DArray(Y,0),me=O.TEXTURE_2D_ARRAY):(At.setTexture2D(Y,0),me=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);const oe=O.getParameter(O.UNPACK_ROW_LENGTH),on=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Zi=O.getParameter(O.UNPACK_SKIP_PIXELS),Sn=O.getParameter(O.UNPACK_SKIP_ROWS),Gs=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ue.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),O.pixelStorei(O.UNPACK_SKIP_ROWS,_t),O.pixelStorei(O.UNPACK_SKIP_IMAGES,xt);const Ue=P.isDataArrayTexture||P.isData3DTexture,In=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){const Dn=gt.get(P),fn=gt.get(Y),vn=gt.get(Dn.__renderTarget),ea=gt.get(fn.__renderTarget);Q.bindFramebuffer(O.READ_FRAMEBUFFER,vn.__webglFramebuffer),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let Di=0;Di<dt;Di++)Ue&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gt.get(P).__webglTexture,K,xt+Di),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gt.get(Y).__webglTexture,St,re+Di)),O.blitFramebuffer(Dt,_t,X,J,pt,Jt,X,J,O.DEPTH_BUFFER_BIT,O.NEAREST);Q.bindFramebuffer(O.READ_FRAMEBUFFER,null),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||gt.has(P)){const Dn=gt.get(P),fn=gt.get(Y);Q.bindFramebuffer(O.READ_FRAMEBUFFER,Ii),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,ta);for(let vn=0;vn<dt;vn++)Ue?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dn.__webglTexture,K,xt+vn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dn.__webglTexture,K),In?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,St,re+vn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,St),K!==0?O.blitFramebuffer(Dt,_t,X,J,pt,Jt,X,J,O.COLOR_BUFFER_BIT,O.NEAREST):In?O.copyTexSubImage3D(me,St,pt,Jt,re+vn,Dt,_t,X,J):O.copyTexSubImage2D(me,St,pt,Jt,Dt,_t,X,J);Q.bindFramebuffer(O.READ_FRAMEBUFFER,null),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else In?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(me,St,pt,Jt,re,X,J,dt,te,Ot,ue.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(me,St,pt,Jt,re,X,J,dt,te,ue.data):O.texSubImage3D(me,St,pt,Jt,re,X,J,dt,te,Ot,ue):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,St,pt,Jt,X,J,te,Ot,ue.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,St,pt,Jt,ue.width,ue.height,te,ue.data):O.texSubImage2D(O.TEXTURE_2D,St,pt,Jt,X,J,te,Ot,ue);O.pixelStorei(O.UNPACK_ROW_LENGTH,oe),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,on),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Zi),O.pixelStorei(O.UNPACK_SKIP_ROWS,Sn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Gs),St===0&&Y.generateMipmaps&&O.generateMipmap(me),Q.unbindTexture()},this.initRenderTarget=function(P){gt.get(P).__webglFramebuffer===void 0&&At.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?At.setTextureCube(P,0):P.isData3DTexture?At.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?At.setTexture2DArray(P,0):At.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,Q.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}const mf=s=>(Object.values(s).forEach(t=>t&&typeof t=="object"&&mf(t)),Object.freeze(s)),Re=mf({unit:1,child:{factor:.85,heightWithHat:1.124,modelScale:1.1475,radius:.16},cabin:{width:3.02*1.2,depth:3.12*1.2,height:2.09*1.2,exteriorScale:1.15*1.2},bed:{length:1.95,width:1,mattressTop:.45},lounger:{length:1.62,width:.62,height:.86},bench:{width:1.3,height:.66,depth:.29},desk:{height:.56,width:1,depth:.5},chair:{seat:.3,width:.38,depth:.26,back:.62},step:.154,railing:.95,sea:0});function sv(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new De;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Kh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const p=Kh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Kh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ie(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Zh(s,t){if(t===ed)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===kc||t===Iu){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===kc)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class rv extends Hs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hv(e)}),this.register(function(e){return new uv(e)}),this.register(function(e){return new yv(e)}),this.register(function(e){return new Mv(e)}),this.register(function(e){return new Sv(e)}),this.register(function(e){return new dv(e)}),this.register(function(e){return new pv(e)}),this.register(function(e){return new mv(e)}),this.register(function(e){return new gv(e)}),this.register(function(e){return new lv(e)}),this.register(function(e){return new xv(e)}),this.register(function(e){return new fv(e)}),this.register(function(e){return new vv(e)}),this.register(function(e){return new _v(e)}),this.register(function(e){return new av(e)}),this.register(function(e){return new bv(e)}),this.register(function(e){return new wv(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=pr.extractUrlBase(t);o=pr.resolveURL(c,this.path)}else o=pr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new af(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===gf){try{o[pe.KHR_BINARY_GLTF]=new Tv(t)}catch(u){i&&i(u);return}r=JSON.parse(o[pe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new zv(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case pe.KHR_MATERIALS_UNLIT:o[u]=new cv;break;case pe.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ev(r,this.dracoLoader);break;case pe.KHR_TEXTURE_TRANSFORM:o[u]=new Av;break;case pe.KHR_MESH_QUANTIZATION:o[u]=new Rv;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function ov(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class av{constructor(t){this.parser=t,this.name=pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new zt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ws(h),c.distance=u;break;case"spot":c=new a0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Kn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class cv{constructor(){this.name=pe.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(t,e,n){const i=[];t.color=new zt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],xn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Pe))}return Promise.all(i)}}class lv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class hv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new bt(a,a)}return Promise.all(r)}}class uv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class fv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class dv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new zt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Pe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class pv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class mv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new zt().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}}class gv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class xv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new zt().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Pe)),Promise.all(r)}}class _v{constructor(t){this.parser=t,this.name=pe.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class vv{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class yv{constructor(t){this.parser=t,this.name=pe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class Mv{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Sv{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class bv{constructor(t){this.name=pe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class wv{constructor(t){this.name=pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const x=new $t,g=new L,m=new Ne,_=new L(1,1,1),M=new Xn(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(g,m,_));for(const v in l)if(v==="_COLOR_0"){const y=l[v];M.instanceColor=new No(y.array,y.itemSize,y.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Le.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const gf="glTF",er=12,$h={JSON:1313821514,BIN:5130562};class Tv{constructor(t){this.name=pe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==gf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-er,r=new DataView(t,er);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===$h.JSON){const c=new Uint8Array(t,er+o,a);this.content=n.decode(c)}else if(l===$h.BIN){const c=er+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ev{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Yc[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Yc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Ts[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,xn,d)})})}}class Av{constructor(){this.name=pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Rv{constructor(){this.name=pe.KHR_MESH_QUANTIZATION}}class xf extends Lr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,x=p-c,g=-2*f+3*d,m=f-d,_=1-g,M=m-d+u;for(let v=0;v!==a;v++){const y=o[x+v+a],b=o[x+v+l]*h,T=o[p+v+a],R=o[p+v]*h;r[v]=_*y+M*b+g*T+m*R}return r}}const Cv=new Ne;class Pv extends xf{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return Cv.fromArray(r).normalize().toArray(r),r}}const Fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jh={9728:un,9729:Mn,9984:wu,9985:So,9986:or,9987:fi},Qh={33071:ui,33648:Lo,10497:_i},Ha={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lv={CUBICSPLINE:void 0,LINEAR:yr,STEP:vr},Va={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Iv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ke({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),s.DefaultMaterial}function ki(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Kn(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Dv(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Nv(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Uv(s){let t;const e=s.extensions&&s.extensions[pe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ga(e.attributes):t=s.indices+":"+Ga(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Ga(s.targets[n]);return t}function Ga(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function jc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ov=new $t;class zv{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new ov,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new cf(this.options.manager):this.textureLoader=new h0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new af(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ki(r,a,i),Kn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[pe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(pr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ha[i.type],a=Ts[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ie(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Ha[i.type],c=Ts[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let x,g;if(f&&f!==u){const m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=e.cache.get(_);M||(x=new c(a,m*f,i.count*f/h),M=new Wu(x,f/h),e.cache.add(_,M)),g=new br(M,l,d%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),g=new Ie(x,l,p);if(i.sparse!==void 0){const m=Ha.SCALAR,_=Ts[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,y=new _(o[1],M,i.sparse.count*m),b=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new Ie(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,R=y.length;T<R;T++){const w=y[T];if(g.setX(w,b[T*l]),l>=2&&g.setY(w,b[T*l+1]),l>=3&&g.setZ(w,b[T*l+2]),l>=4&&g.setW(w,b[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Jh[d.magFilter]||Mn,h.minFilter=Jh[d.minFilter]||fi,h.wrapS=Qh[d.wrapS]||_i,h.wrapT=Qh[d.wrapT]||_i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==un&&h.minFilter!==Mn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;e.isImageBitmapLoader===!0&&(p=function(x){const g=new Ge(x);g.needsUpdate=!0,d(g)}),e.load(pr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Kn(u,o),u.userData.mimeType=o.mimeType||Fv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[pe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[pe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Yo,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Yu,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return ke}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[pe.KHR_MATERIALS_UNLIT]){const u=i[pe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new zt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],xn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Pe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ce);const h=r.alphaMode||Va.OPAQUE;if(h===Va.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Va.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new bt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Rn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rn){const u=r.emissiveFactor;a.emissive=new zt().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&o!==Rn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Pe)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Kn(u,r),e.associations.set(u,{materials:t}),r.extensions&&ki(i,u,r),u})}createUniqueName(t){const e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return tu(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Uv(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[pe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=tu(new De,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Iv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const x=h[f],g=o[f];let m;const _=c[f];if(g.mode===Fn.TRIANGLES||g.mode===Fn.TRIANGLE_STRIP||g.mode===Fn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new np(x,_):new Qt(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Fn.TRIANGLE_STRIP?m.geometry=Zh(m.geometry,Iu):g.mode===Fn.TRIANGLE_FAN&&(m.geometry=Zh(m.geometry,kc));else if(g.mode===Fn.LINES)m=new cp(x,_);else if(g.mode===Fn.LINE_STRIP)m=new ll(x,_);else if(g.mode===Fn.LINE_LOOP)m=new lp(x,_);else if(g.mode===Fn.POINTS)m=new jo(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Nv(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Kn(m,r),g.extensions&&ki(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&ki(i,u[0],r),u[0];const d=new ce;r.extensions&&ki(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new mn(ne.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new gl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Kn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new $t;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new al(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let M=0,v=d.length;M<v;M++){const y=d[M],b=f[M],T=p[M],R=x[M],w=g[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const S=n._createAnimationTracks(y,b,T,R,w);if(S)for(let E=0;E<S.length;E++)m.push(S[E])}const _=new Jp(r,void 0,m);return Kn(_,i),_})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ov)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new qu:c.length>1?h=new ce:c.length===1?h=c[0]:h=new Le,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Kn(h,r),r.extensions&&ki(n,h,r),r.matrix!==void 0){const u=new $t;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new ce;n.name&&(r.name=i.createUniqueName(n.name)),Kn(r,n),n.extensions&&ki(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof qn||d instanceof Ge)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];Ei[r.path]===Ei.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ei[r.path]){case Ei.weights:c=Is;break;case Ei.rotation:c=Ds;break;case Ei.translation:case Ei.scale:c=Ns;break;default:n.itemSize===1?c=Is:c=Ns;break}const h=i.interpolation!==void 0?Lv[i.interpolation]:yr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+Ei[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=jc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ds?Pv:xf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Bv(s,t,e){const n=t.attributes,i=new kn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){const h=jc(Ts[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const x=jc(Ts[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ti;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function tu(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Yc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ge.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ge.workingColorSpace}" not supported.`),Kn(s,t),Bv(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Dv(s,t.targets,e):s})}const kv=new rv,Wa=new Map;function Ro(s){return Wa.has(s)||Wa.set(s,kv.loadAsync(`./models/${s}.glb`)),Wa.get(s)}function Xa(s,t=!0){return new cf().loadAsync(`./models/${s}`).then(e=>(e.flipY=!1,e.colorSpace=t?Pe:hi,e.anisotropy=4,e.needsUpdate=!0,e))}function po(s,{cast:t=!0,receive:e=!0}={}){return s.traverse(n=>{if(!n.isMesh)return;n.castShadow=t,n.receiveShadow=e;const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i)r.metalness=0,r.metalnessMap=null,r.roughness=.92,r.normalScale&&r.normalScale.set(.45,.45),r.map&&(r.map.anisotropy=4)}),s}class Co{constructor(t,{cell:e=.1,floor:n=-2,matrix:i=null,maxY:r=1/0,normals:o=!1}={}){this.maxY=r,t.updateMatrixWorld(!0);const a=[],l=new kn,c=new L;t.traverse(h=>{if(!h.isMesh)return;const u=i?new $t().multiplyMatrices(i,h.matrixWorld):h.matrixWorld,d=h.geometry.attributes.position,f=h.geometry.index,p=new Float32Array(d.count*3);for(let m=0;m<d.count;m++)c.fromBufferAttribute(d,m).applyMatrix4(u),p[m*3]=c.x,p[m*3+1]=c.y,p[m*3+2]=c.z,l.expandByPoint(c);const x=f?f.count:d.count,g=new Float32Array(x*3);for(let m=0;m<x;m++){const _=f?f.getX(m):m;g[m*3]=p[_*3],g[m*3+1]=p[_*3+1],g[m*3+2]=p[_*3+2]}a.push(g)}),this.cell=e,this.floor=n,this.x0=l.min.x-e,this.z0=l.min.z-e,this.nx=Math.ceil((l.max.x-this.x0)/e)+2,this.nz=Math.ceil((l.max.z-this.z0)/e)+2,this.data=new Float32Array(this.nx*this.nz).fill(n),this.ny=o?new Float32Array(this.nx*this.nz):null;for(const h of a)for(let u=0;u<h.length;u+=9)this.raster(h,u)}raster(t,e){const n=this.cell,i=(t[e]-this.x0)/n,r=(t[e+2]-this.z0)/n,o=(t[e+3]-this.x0)/n,a=(t[e+5]-this.z0)/n,l=(t[e+6]-this.x0)/n,c=(t[e+8]-this.z0)/n,h=(a-c)*(i-l)+(l-o)*(r-c);if(Math.abs(h)<1e-9)return;let u=1;if(this.ny){const g=t[e+3]-t[e],m=t[e+4]-t[e+1],_=t[e+5]-t[e+2],M=t[e+6]-t[e],v=t[e+7]-t[e+1],y=t[e+8]-t[e+2],b=m*y-_*v,T=_*M-g*y,R=g*v-m*M;u=Math.abs(T)/(Math.hypot(b,T,R)||1)}const d=Math.max(0,Math.ceil(Math.min(i,o,l))),f=Math.min(this.nx-1,Math.floor(Math.max(i,o,l))),p=Math.max(0,Math.ceil(Math.min(r,a,c))),x=Math.min(this.nz-1,Math.floor(Math.max(r,a,c)));for(let g=p;g<=x;g++)for(let m=d;m<=f;m++){const _=((a-c)*(m-l)+(l-o)*(g-c))/h,M=((c-r)*(m-l)+(i-l)*(g-c))/h,v=1-_-M;if(_<-1e-4||M<-1e-4||v<-1e-4)continue;const y=_*t[e+1]+M*t[e+4]+v*t[e+7],b=g*this.nx+m;y>this.data[b]&&y<=this.maxY&&(this.data[b]=y,this.ny&&(this.ny[b]=u))}}at(t,e){const n=(t-this.x0)/this.cell,i=(e-this.z0)/this.cell,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.floor;const a=o*this.nx+r,l=this.data,c=n-r,h=i-o,u=l[a],d=l[a+1],f=l[a+this.nx],p=l[a+this.nx+1];return Math.max(u,d,f,p)-Math.min(u,d,f,p)>.25?c<.5?h<.5?u:f:h<.5?d:p:(u*(1-c)+d*c)*(1-h)+(f*(1-c)+p*c)*h}normalY(t,e,n=.12){const i=(this.at(t+n,e)-this.at(t-n,e))/(2*n),r=(this.at(t,e+n)-this.at(t,e-n))/(2*n);return 1/Math.sqrt(1+i*i+r*r)}toTexture(){const t=new qo(this.data,this.nx,this.nz,Wo,zn);return t.magFilter=t.minFilter=un,t.needsUpdate=!0,t}}class Hv{constructor(t){this.ground=t,this.layers=[]}addBox({x:t,z:e,yaw:n=0,x0:i,x1:r,z0:o,z1:a,y:l,walk:c=!1,tag:h="prop"}){const u=Math.cos(n),d=Math.sin(n),f=(i+r)/2,p=(o+a)/2,x={tag:h,walk:c,y:l,cx:t+f*u+p*d,cz:e-f*d+p*u,r:Math.hypot(r-i,a-o)/2,at(g,m){const _=g-t,M=m-e,v=_*u-M*d,y=_*d+M*u;return v>=i&&v<=r&&y>=o&&y<=a?l:-1/0}};return this.layers.push(x),x}addField(t,{tag:e="prop",walk:n=!1,accept:i=()=>!0,cap:r=1/0}={}){const o=t.nx*t.cell,a=t.nz*t.cell,l={tag:e,walk:n,field:t,cx:t.x0+o/2,cz:t.z0+a/2,r:Math.hypot(o,a)/2,at(c,h){const u=t.at(c,h);return u<=t.floor||!i(c,h,u)?-1/0:Math.min(u,r)}};return this.layers.push(l),l}sample(t,e,n=1/0,i={}){let r=this.ground(t,e),o=null;for(const a of this.layers){if(Math.abs(t-a.cx)>a.r||Math.abs(e-a.cz)>a.r)continue;const l=a.at(t,e);l>r&&l<=n&&(r=l,o=a)}return i.y=r,i.layer=o,i}top(t,e){return this.sample(t,e).y}}const Ae=Re.cabin.exteriorScale/1.15,Ut=s=>s*Ae,Tn={x:Ut(-.04),y:Ut(.66),z:Ut(-.64)},Vv=Ut(4.22)-Tn.y,mo=.008,Gv={front:{wall:"front",a0:.466,a1:.91,y0:1.504,y1:1.984,d:.982},door:{wall:"front",a0:-.68,a1:-.356,y0:1.582,y1:1.924,d:.998},attic:{wall:"front",a0:-.284,a1:.146,y0:3.268,y1:3.638,d:1.043},left:{wall:"left",a0:-.906,a1:-.25,y0:1.472,y1:2.07,d:-1.593},right:{wall:"right",a0:-.902,a1:-.246,y0:1.468,y1:2.058,d:1.515}},Wv=Object.fromEntries(Object.entries(Gv).map(([s,t])=>{const e=Ut(t.a0-mo),n=Ut(t.a1+mo),i=Ut(t.y0-mo),r=Ut(t.y1+mo),o=Ut(t.d),a=t.wall!=="front",l=a?o:(e+n)/2,c=a?(e+n)/2:o,h=(i+r)/2;return[s,{name:s,wall:t.wall,w:n-e,h:r-i,x:l,y:h,z:c,ix:l-Tn.x,iy:h-Tn.y,iz:c-Tn.z}]})),_f=Ut(-.495),nr={x0:Ut(-.815),x1:Ut(-.175),y0:Ut(.72),y1:Ut(2.17),z:Ut(1.03)},go={deck:{x0:Ut(-1.55),x1:Ut(1.22),z0:Ut(1.1),z1:Ut(2.12),y:Ut(.66)},steps:[{x0:Ut(-.26),x1:Ut(.58),z0:Ut(2.08),z1:Ut(2.3),y:Ut(.495)},{x0:Ut(-.26),x1:Ut(.58),z0:Ut(2.3),z1:Ut(2.48),y:Ut(.33)},{x0:Ut(-.26),x1:Ut(.58),z0:Ut(2.48),z1:Ut(2.68),y:Ut(.165)}],walls:[[Ut(-1.86),Ut(1.8),Ut(-2.46),Ut(1.14)],[Ut(-1.42),Ut(-1.26),Ut(1.1),Ut(2.12)],[Ut(.98),Ut(1.16),Ut(1.1),Ut(2.02)],[Ut(-1.56),Ut(-.38),Ut(2),Ut(2.16)],[Ut(.74),Ut(1.22),Ut(1.86),Ut(2.04)],[Ut(-1.38),Ut(-1.23),Ut(1.9),Ut(2.04)],[Ut(.97),Ut(1.2),Ut(1.87),Ut(2.03)],[Ut(-.4),Ut(-.27),Ut(2.14),Ut(2.7)],[Ut(.59),Ut(.73),Ut(2.1),Ut(2.7)]]};function Xv(s,t,e,n){const i=s.holder.position,r=5.8,o=.74,a=1.62;s.inner.traverse(z=>{if(!z.isMesh||!z.geometry.index)return;const F=z.geometry.attributes.position,q=z.geometry.index.array,at=[];for(let j=0;j<q.length;j+=3){let Z=0,rt=0,Mt=0;for(let wt=0;wt<3;wt++)Z+=F.getX(q[j+wt]),rt+=F.getY(q[j+wt]),Mt+=F.getZ(q[j+wt]);Z/=3,rt/=3,Mt/=3,!(rt>5.8&&rt<6.36&&Math.hypot(Z,Mt)>.78)&&at.push(q[j],q[j+1],q[j+2])}z.geometry.setIndex(at)});const l=new ce;l.name="lighthouseGallery",l.position.set(i.x,i.y+r,i.z);const c=s.yaw+Math.atan2(.7,.72);l.rotation.y=c,t.add(l);const h=document.createElement("canvas");h.width=h.height=256;const u=h.getContext("2d");for(let z=0;z<8;z++){const F=.85+z*37%10/40;u.fillStyle=`rgb(${150*F},${104*F},${66*F})`,u.fillRect(0,z*32,256,32),u.fillStyle="rgba(50,28,12,.6)",u.fillRect(0,z*32,256,2);for(let q=0;q<12;q++)u.fillStyle="rgba(60,30,10,.12)",u.fillRect(Math.random()*256,z*32+Math.random()*30,60,1.5)}const d=new zs(h);d.colorSpace=Pe,d.wrapS=d.wrapT=_i,d.repeat.set(3,3);const f=new ke({map:d,roughness:.9}),p=new ke({color:5914154,roughness:.85}),x=new ke({color:12168858,roughness:1}),g=new ke({color:11028538,roughness:.8}),m=(z,F,q=0,at=0,j=0,Z=l)=>{const rt=new Qt(z,F);return rt.position.set(q,at,j),rt.castShadow=rt.receiveShadow=!0,Z.add(rt),rt},_=new Pr;_.absarc(0,0,a+.06,0,Math.PI*2);const M=new zo;M.absarc(0,0,.6,0,Math.PI*2,!0),_.holes.push(M);const v=new Zo(_,{depth:.1,bevelEnabled:!1,curveSegments:48});v.rotateX(Math.PI/2),m(v,f);const y=new $e(a+.02,1.05,.32,48,1,!0);m(y,x,0,-.26,0).material.side=Ce,m(new dr(a+.06,.05,8,64).rotateX(Math.PI/2),x,0,-.05,0);for(let z=0;z<12;z++){const F=z/12*Math.PI*2,q=m(new Cn(.1,.1,.85),p,Math.sin(F)*1.3,-.32,Math.cos(F)*1.3);q.rotation.order="YXZ",q.rotation.y=F,q.rotation.x=-.55}const b=.55;m(new dr(a,.04,8,72).rotateX(Math.PI/2),p,0,b,0),m(new dr(a,.022,6,72).rotateX(Math.PI/2),p,0,.16,0);const T=36,R=new Xn(new $e(.018,.018,b,6),p,T),w=new $t;for(let z=0;z<T;z++){const F=z/T*Math.PI*2;w.makeTranslation(Math.sin(F)*a,b/2,Math.cos(F)*a),R.setMatrixAt(z,w)}R.castShadow=!0,l.add(R);for(let z=0;z<12;z++){const F=z/12*Math.PI*2;m(new $e(.04,.045,b+.06,8),p,Math.sin(F)*a,(b+.06)/2,Math.cos(F)*a),m(new Pn(.055,10,8),g,Math.sin(F)*a,b+.08,Math.cos(F)*a)}const S=new ce;S.position.set(0,0,.7),l.add(S),m(new Cn(.5,.95,.06),p,0,.475,0,S),m(new Cn(.4,.86,.04),g,0,.45,.03,S),m(new Pn(.03,8,6),new ke({color:14200928,roughness:.4}),.13,.45,.07,S),l.updateMatrixWorld(!0);const E=i.y+r,A=new L(Math.sin(c),0,Math.cos(c)),U=(z,F=0)=>new L(i.x+Math.sin(c+F)*z,E,i.z+Math.cos(c+F)*z),G=o+Re.child.radius+.04,H=a-Re.child.radius-.06;let B=null;for(let z=1.9;z<4.2&&!B;z+=.1)for(const F of[0,.15,-.15,.3,-.3,.45,-.45,.6,-.6]){const q=i.x+Math.sin(c+F)*z,at=i.z+Math.cos(c+F)*z;if(n(q,at)){B=new L(q,e(q,at),at);break}}return B||(B=new L(.2,e(.2,-6.6),-6.6)),{group:l,y:E,doorYaw:c,dir:A,entry:B,at:U,top:U(1.3,.35),exit:U(1.05,0),getTerrainHeight:()=>E,canWalk(z,F,q,at){const j=Math.hypot(q-i.x,at-i.z);return j>=G&&j<=H},occludes(z){const F=Math.hypot(z.x-i.x,z.z-i.z),q=z.y-E;return q>-.4&&q<2.5&&F<.95||q<.15&&F<a+.2}}}function Ri(s,t){if(t>5.4||t<-7.2)return!1;if(t<-6)return s>-.8&&s<1.2;const e=t>3.6?-.45:-.4,n=t>3.8?.5:t>-.8?.7:.48;return Math.abs(s-e)<n}function qv(s,t,e,{cell:n=.1,R:i=13,zMax:r=17,free:o=()=>!1,stairs:a=()=>!1,surface:l=null,solid:c=t,reach:h=.85}={}){const u=-i,d=-i,f=Math.round(2*i/n),p=Math.round((r-d)/n),x=new Float32Array(f*p);for(let E=0;E<p;E++)for(let A=0;A<f;A++)x[E*f+A]=s(u+A*n,d+E*n);const g=new Uint8Array(f*p),m=3;for(let E=m;E<p-m;E++)for(let A=m;A<f-m;A++){const U=E*f+A,G=x[U];if(G<.03)continue;const H=u+A*n,B=d+E*n;if(t(H,B))continue;if(Ri(H,B)||a(H,B)){g[U]=2;continue}if(o(H,B)){g[U]=1;continue}const z=(x[U+m]-x[U-m])/(2*m*n),F=(x[U+m*f]-x[U-m*f])/(2*m*n),q=Math.hypot(z,F);let at=0;for(const j of[1,-1,f,-f,2,-2,2*f,-2*f])at=Math.max(at,Math.abs(x[U+j]-G));q<.62&&at<.2&&(g[U]=1)}const _=new Uint8Array(f*p),v=((E,A)=>Math.round((A-d)/n)*f+Math.round((E-u)/n))(e[0],e[1]),y=[v];for(_[v]=1;y.length;){const E=y.pop();for(const A of[1,-1,f,-f]){const U=E+A;if(_[U]||!g[U])continue;const G=g[U]===2||g[E]===2?.55:.2;Math.abs(x[U]-x[E])>G||(_[U]=1,y.push(U))}}const b=new Uint8Array(f*p),T=new Float32Array(f*p),R=new Uint8Array(f*p);for(let E=2;E<p-2;E++)for(let A=2;A<f-2;A++){const U=E*f+A,G=u+A*n,H=d+E*n;T[U]=l?l(G,H):x[U]}for(let E=3;E<p-3;E++)for(let A=3;A<f-3;A++){const U=E*f+A,G=T[U];if(G<.03)continue;const H=u+A*n,B=d+E*n;if(c(H,B))continue;const z=Math.min(Math.abs(T[U+1]-G),Math.abs(T[U-1]-G))/n,F=Math.min(Math.abs(T[U+f]-G),Math.abs(T[U-f]-G))/n;1/Math.sqrt(1+z*z+F*F)>.6&&(R[U]=1)}const w=[];for(let E=0;E<f*p;E++)_[E]&&(b[E]=1,w.push(E));const S=[];for(let E=-5;E<=5;E++)for(let A=-5;A<=5;A++){const U=Math.hypot(A,E);U>0&&U<=5.01&&(U<=1.5||A%2===0&&E%2===0||A===0||E===0)&&S.push([A,E,U])}for(;w.length;){const E=w.pop(),A=E%f,U=(E-A)/f;for(const[G,H,B]of S){const z=A+G,F=U+H;if(z<3||F<3||z>=f-3||F>=p-3)continue;const q=F*f+z;if(b[q]||!R[q])continue;const at=T[q]-T[E];if(!(at>h||at<-1.2)){if(B>1.5){let j=!1;for(let Z=1;Z<B;Z++){const rt=Math.round(U+H*Z/B)*f+Math.round(A+G*Z/B);if(T[rt]>Math.max(T[E],T[q])+.1||c(u+rt%f*n,d+Math.floor(rt/f)*n)){j=!0;break}}if(j)continue}b[q]=1,w.push(q)}}}return{H:x,S:T,seen:_,ok:g,climb:b,nx:f,nz:p,x0:u,z0:d,cell:n,canStand(E,A){const U=Math.round((E-u)/n),G=Math.round((A-d)/n);return U<0||G<0||U>=f||G>=p?!1:b[G*f+U]===1},nearStand(E,A){const U=Math.round((E-u)/n),G=Math.round((A-d)/n);for(let H=-2;H<=2;H++)for(let B=-2;B<=2;B++){const z=U+B,F=G+H;if(z>=0&&F>=0&&z<f&&F<p&&b[F*f+z])return!0}return!1},at(E,A){const U=Math.round((E-u)/n),G=Math.round((A-d)/n);if(U<0||G<0||U>=f||G>=p)return 0;const H=G*f+U;return _[H]?g[H]:0}}}const li={uShoreT:{value:0},uShoreSun:{value:new L(-.6,.3,.7).normalize()},uShoreSunC:{value:new zt(16767150)},uShoreSky:{value:new zt(15260882)},uShoreDusk:{value:0},uShoreMap:{value:null},uShoreR:{value:28}},vf=`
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
`;function eu(s,t,e,n){const i=new Float32Array(t*t).fill(1e6);for(let r=0;r<t*t;r++)s[r]===n&&(i[r]=0);for(let r=0;r<2;r++){const o=r?-1:1;for(let a=0;a<t;a++)for(let l=0;l<t;l++){const c=r?t-1-l:l,h=r?t-1-a:a,u=h*t+c,d=(f,p,x)=>{f>=0&&p>=0&&f<t&&p<t&&(i[u]=Math.min(i[u],i[p*t+f]+x))};d(c-o,h,e),d(c,h-o,e),d(c-o,h-o,e*1.414),d(c+o,h-o,e*1.414)}}return i}function Yv(s,t,e,n){let i=s;for(let r=0;r<n;r++){const o=new Float32Array(t*t),a=new Float32Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=i[l*t+Math.min(t-1,Math.max(0,c+u))];o[l*t+c]=h/(2*e+1)}for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=0;for(let u=-e;u<=e;u++)h+=o[Math.min(t-1,Math.max(0,l+u))*t+c];a[l*t+c]=h/(2*e+1)}i=a}return i}function jv(s){const e=li.uShoreR.value,n=2*e/512,i=new Uint8Array(512*512);for(let f=0;f<512;f++)for(let p=0;p<512;p++){const x=-e+(p+.5)*n,g=-e+(f+.5)*n;i[f*512+p]=s.at(x,g)>0?1:0}const r=eu(i,512,n,1),o=eu(i,512,n,0),a=new Float32Array(512*512);for(let f=0;f<512*512;f++)a[f]=i[f]?-o[f]:r[f];const l=Yv(a,512,3,3),c=f=>f<=0?0:.02+3.9*(1-Math.exp(-f*.075)),h=new Uint8Array(512*512*4);for(let f=0;f<512*512;f++){const p=l[f];h[f*4]=ne.clamp(Math.round((p+6)/20*255),0,255),h[f*4+1]=Math.round(c(p)/4*255),h[f*4+3]=255}const u=new qo(h,512,512,An);return u.magFilter=u.minFilter=Mn,u.wrapS=u.wrapT=ui,u.needsUpdate=!0,li.uShoreMap.value=u,{at:(f,p)=>{const x=ne.clamp(Math.floor((f+e)/n),0,511),g=ne.clamp(Math.floor((p+e)/n),0,511);return l[g*512+x]},depthOf:c}}function nu(s,t=!1){s.roughnessMap=null,s.roughness=.95,s.onBeforeCompile=e=>{Object.assign(e.uniforms,li),e.vertexShader=`varying vec3 vSandW; varying vec3 vSandN;
`+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vSandW = (modelMatrix * vec4(transformed, 1.)).xyz;
      vSandN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`varying vec3 vSandW; varying vec3 vSandN;
`+vf+e.fragmentShader.replace("#include <map_fragment>",`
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
        float reach = mix(-.15, .85, sw);
        float wash = ${t?"0.":"(1. - smoothstep(reach - .12, reach + .04, inland)) * lowH * step(-.5, vSandW.y)"};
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
      `)},s.customProgramCacheKey=()=>"sand"+t,s.needsUpdate=!0}function Kv(s,t,e){const n=jv(e),i=(u,d)=>-n.depthOf(Math.max(0,n.at(u,d)))-.02;t.updateMatrixWorld(!0),t.traverse(u=>{if(!u.isMesh)return;for(const S of Array.isArray(u.material)?u.material:[u.material])nu(S);const d=u.geometry.attributes.position,f=new L,p=u.matrixWorld.clone().invert();for(let S=0;S<d.count;S++){if(f.fromBufferAttribute(d,S).applyMatrix4(u.matrixWorld),f.y>=.12)continue;const E=n.at(f.x,f.z),A=i(f.x,f.z)-.06*ne.smoothstep(E,0,.6);if(f.y<0)f.y=Math.min(f.y,A);else if(E>-.8){const U=.004-E*.14,G=ne.smoothstep(E,-.8,-.1)*(1-ne.smoothstep(f.y,.06,.12));f.y=ne.lerp(f.y,Math.min(f.y,Math.max(A,U)),G)}f.applyMatrix4(p),d.setXYZ(S,f.x,f.y,f.z)}d.needsUpdate=!0;const x=u.geometry,g=x.attributes.normal,m=x.index,_=S=>Math.round(d.getX(S)*2e3)+","+Math.round(d.getY(S)*2e3)+","+Math.round(d.getZ(S)*2e3),M=new Array(d.count),v=new Map,y=new Uint8Array(d.count);for(let S=0;S<d.count;S++)M[S]=_(S),f.fromBufferAttribute(d,S).applyMatrix4(u.matrixWorld),y[S]=f.y<.5&&g.getY(S)>.3?1:0;const b=new L,T=new L,R=new L,w=m?m.count:d.count;for(let S=0;S<w;S+=3){const E=m?m.getX(S):S,A=m?m.getX(S+1):S+1,U=m?m.getX(S+2):S+2;if(!(!y[E]&&!y[A]&&!y[U])&&(b.fromBufferAttribute(d,E),T.fromBufferAttribute(d,A),R.fromBufferAttribute(d,U),R.sub(T),b.sub(T),R.cross(b),!(R.y<=0)))for(const G of[E,A,U]){let H=v.get(M[G]);H||v.set(M[G],H=new L),H.add(R)}}for(let S=0;S<d.count;S++){if(!y[S])continue;const E=v.get(M[S]);if(!E||E.lengthSq()===0||(b.copy(E).normalize(),b.y<.6))continue;f.fromBufferAttribute(d,S).applyMatrix4(u.matrixWorld);const A=1-ne.smoothstep(f.y,.3,.5);T.fromBufferAttribute(g,S).lerp(b,A).normalize(),g.setXYZ(S,T.x,T.y,T.z)}g.needsUpdate=!0,u.geometry.computeBoundingSphere()});const r=56,o=220,a=new hn(r,r,o,o).rotateX(-Math.PI/2),l=a.attributes.position;for(let u=0;u<l.count;u++){const d=l.getX(u),f=l.getZ(u),p=n.at(d,f);let x=i(d,f);const g=e.at(d,f);p<=0&&(x=Math.min(-.04,g-.12)),x+=Math.sin(d*1.3+f*.7)*.015*Math.min(1,Math.max(0,p)),l.setY(u,x)}a.computeVertexNormals();const c=new ke({color:14729360,roughness:1});nu(c,!0);const h=new Qt(a,c);return h.name="seabed",h.receiveShadow=!0,s.add(h),{shore:n,bed:h}}function Zv(s,t){s.updateMatrixWorld(!0);const e=[],n=new L;s.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let l=0;l<a.count;l++)n.fromBufferAttribute(a,l).applyMatrix4(o.matrixWorld),n.y>t+.1&&e.push(n.x,n.y,n.z)});const i=[];for(let o=0;o<e.length;o+=3){const a=e[o],l=e[o+1],c=e[o+2];if(l<t+.2)continue;let h=i.find(u=>Math.hypot(u.sx/u.n-a,u.sz/u.n-c)<.45);h||i.push(h={sx:0,sz:0,n:0}),h.sx+=a,h.sz+=c,h.n++}const r=[];for(const o of i){if(o.n<20)continue;let a=o.sx/o.n,l=o.sz/o.n;const c=[];for(let _=0;_<e.length;_+=3)Math.hypot(e[_]-a,e[_+2]-l)<.5&&c.push([e[_],e[_+1],e[_+2]]);const h=c.filter(_=>_[1]>t+.2);let u=1/0,d=-1/0,f=1/0,p=-1/0,x=-1/0;for(const[_,M,v]of h)u=Math.min(u,_),d=Math.max(d,_),f=Math.min(f,v),p=Math.max(p,v),x=Math.max(x,M);a=(u+d)/2,l=(f+p)/2;const g=c.filter(_=>_[1]>t+.12).map(_=>Math.hypot(_[0]-a,_[2]-l)).sort((_,M)=>_-M),m=g[Math.floor(g.length*.98)];r.push({x:a,z:l,radius:m,topY:x})}return r.sort((o,a)=>o.z-a.z||o.x-a.x)}function $v(s,t){const{nx:e,nz:n,data:i}=s,r=new Float32Array(i.length);for(let o=0;o<n;o++)for(let a=0;a<e;a++){const l=[];for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){const u=a+h,d=o+c;if(u<0||d<0||u>=e||d>=n)continue;const f=i[d*e+u];f>t-.12&&f<t+.08&&l.push(f)}if(!l.length){r[o*e+a]=t;continue}l.sort((c,h)=>c-h),r[o*e+a]=l[Math.floor(l.length*.7)]}return(o,a)=>{const l=ne.clamp((o-s.x0)/s.cell,0,e-1.001),c=ne.clamp((a-s.z0)/s.cell,0,n-1.001),h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,p=u*e+h;return(r[p]*(1-d)+r[p+1]*d)*(1-f)+(r[p+e]*(1-d)+r[p+e+1]*d)*f}}const Jv=["island_base","coconut_palm","wooden_cabin_open","wooden_pier","lighthouse","bench","campfire","campfire_log","lounge_chair"];function yl(s="rgba(255,255,255,1)"){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,s),n.addColorStop(.4,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new zs(t);return i.colorSpace=Pe,i}const Ir=yl;function Qv(){const s=new ce,t=yl(),e=[],n=new en({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,side:Ce,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vF=abs(dot(normalize(normalMatrix*normal), normalize(-mv.xyz))); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; varying vec2 vUv; varying float vF;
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
      }`});for(let d=0;d<4;d++){const f=new Qt(new hn(.7,.85),n);f.position.y=.46,f.rotation.y=d*Math.PI/4,s.add(f),e.push(f)}const i=new gi(new Li({map:t,color:16751168,transparent:!0,opacity:.35,blending:yn,depthWrite:!1}));i.position.y=.62,i.scale.set(1,.8,1),s.add(i);const r=40,o=new Float32Array(r*3),a=Array.from({length:r},()=>Math.random()*10),l=new De;l.setAttribute("position",new Ie(o,3));const c=new Float32Array(r*3);l.setAttribute("color",new Ie(c,3));const h=new jo(l,new Yo({map:t,vertexColors:!0,size:.05,opacity:.95,transparent:!0,depthWrite:!1,toneMapped:!1}));h.frustumCulled=!1,s.add(h);const u=new ws(16747066,3,8,1.4);return u.position.y=.7,s.add(u),{group:s,light:u,dusk:0,update(d){n.uniforms.uTime.value=d;const f=1+Math.sin(d*11)*.1+Math.sin(d*7.3)*.08+Math.sin(d*17.1)*.05;e.forEach((p,x)=>{p.scale.y=1+Math.sin(d*(6+x)+x*2)*.12,p.position.y=.12+.425*p.scale.y}),u.intensity=(1.6+this.dusk*6.4)*f,i.material.opacity=(.1+this.dusk*.35)*f,i.scale.setScalar(1.1+this.dusk*.8),i.position.y=.25+i.scale.y*.42,h.material.size=.05+this.dusk*.025;for(let p=0;p<r;p++){const x=a[p],g=(d*.45+x)%1;o[p*3]=Math.sin(x*3.1+d)*.25*(.4+g),o[p*3+1]=.35+g*1.3,o[p*3+2]=Math.cos(x*1.7+d*.8)*.25*(.4+g),(p<16+this.dusk*24?1:0)*Math.min(1,g*8)*(1-g)*(.75+.25*Math.sin(d*13+x))<.12&&(o[p*3+1]=-50),c[p*3]=1,c[p*3+1]=.55+.2*this.dusk-.3*g,c[p*3+2]=.06+.08*this.dusk}l.attributes.position.needsUpdate=!0,l.attributes.color.needsUpdate=!0}}}function ty(s,t){s.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.onBeforeCompile=n=>{n.uniforms.uWind=t,n.vertexShader=`uniform float uWind;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float hgt = clamp(position.y / 6.8, 0., 1.);
        float ph = modelMatrix[3].x * .7 + modelMatrix[3].z * .3;
        float sway = hgt*hgt*.12;
        transformed.x += sin(uWind*1.1 + ph) * sway;
        transformed.z += cos(uWind*.9 + ph) * sway * .7;
        float leaf = smoothstep(4.2, 6.5, position.y);
        transformed.y += sin(uWind*2.6 + position.x*2. + position.z*1.7) * .025 * leaf;
      `)})})}async function ey(s){const t=Object.fromEntries(await Promise.all(Jv.map(async N=>[N,await Ro(N)]))),e=new ce;e.name="island",s.add(e);const n=po(t.island_base.scene);e.add(n);const i=new Co(n,{cell:.08}),r=Kv(e,n,i),o=[],a={};function l(N,{x:D,z:V,yaw:st=0,scale:lt=1,sink:Ct=.01,foot:Kt=.8}){const se=po(t[N].scene),jt=new ce;jt.name=N,typeof lt=="number"?se.scale.setScalar(lt):se.scale.set(...lt),jt.add(se),jt.updateMatrixWorld(!0);const be=new kn().setFromObject(se);se.position.y-=be.min.y;const Te=be.getSize(new L);jt.rotation.y=st;const we=Math.cos(st),Je=Math.sin(st);let qe=1/0;for(let Ye=-2;Ye<=2;Ye++)for(let sn=-2;sn<=2;sn++){const rn=Ye/2*Te.x/2*Kt,_n=sn/2*Te.z/2*Kt,Ln=i.at(D+rn*we+_n*Je,V-rn*Je+_n*we);Ln>-1&&(qe=Math.min(qe,Ln))}jt.position.set(D,qe-Ct,V),e.add(jt),jt.updateMatrixWorld(!0);const nn={holder:jt,inner:se,size:Te,x:D,z:V,yaw:st};return a[N]=nn,nn}const c=(N,D,V,st=0,lt=0,Ct={})=>o.push({type:"box",x:N.x,z:N.z,yaw:N.yaw,hx:D,hz:V,ox:st,oz:lt,...Ct}),h=po(t.wooden_pier.scene),u=new ce;u.add(h);const d=1.35,f=12.4,p=i.at(0,f-3.8)+.1;u.position.set(0,p-d,f),e.add(u),u.updateMatrixWorld(!0);const x=new Co(u,{cell:.05}),g={x0:-.95,x1:.95,z0:f-3.75,z1:f+3.45},m=Zv(u,p),_=.24;for(const N of m)o.push({type:"circle",x:N.x,z:N.z,r:N.radius+_,topY:N.topY,tag:"pierPost"});const M=$v(x,p),v=l("lighthouse",{x:-2,z:-8,yaw:.25,sink:.25,foot:.6});o.push({type:"circle",x:-2,z:-8,r:1.12});const y=l("wooden_cabin_open",{x:6,z:.9,yaw:-.5,scale:Re.cabin.exteriorScale,sink:.08,foot:.75});a.wooden_cabin=y,y.holder.name="wooden_cabin";const b=(N,D,V)=>new L(N,D,V).applyMatrix4(y.holder.matrixWorld);y.holder.updateMatrixWorld(!0);const T=b(.16*Ae,0,2.8*Ae);y.holder.position.y=i.at(T.x,T.z)-.1,y.holder.updateMatrixWorld(!0);const R=document.createElement("canvas");R.width=512,R.height=256;const w=R.getContext("2d");w.fillStyle="#5c574e",w.fillRect(0,0,512,256);for(let N=0;N<4;N++)for(let D=-(N%2)*40;D<512;D+=80){const V=120+(D*7+N*31)%30;w.fillStyle=`rgb(${V},${V-6},${V-16})`,w.beginPath(),w.roundRect(D+4,N*64+4,72,56,18),w.fill()}const S=new zs(R);S.colorSpace=Pe,S.wrapS=S.wrapT=_i,S.repeat.set(3,1);const E=new Qt(new Cn(3.5*Ae,1.4,3.62*Ae),new ke({map:S,roughness:1}));E.position.set(-.03*Ae,-.6,-.66*Ae),E.receiveShadow=!0,y.holder.add(E);const A=new Qt(new Cn(2.6*Ae,1.2,.95*Ae),E.material);A.position.set(-.18*Ae,-.5,1.58*Ae),A.receiveShadow=!0,y.holder.add(A),y.inner.traverse(N=>{N.isMesh&&(N.material.side=Ce)});for(const[N,D,V,st]of go.walls)c(y,(D-N)/2,(st-V)/2,(N+D)/2,(V+st)/2);const U=y.holder.position.y,G=b(_f,go.deck.y,1.5*Ae),H=l("campfire",{x:-4.4,z:7.2,scale:.74,sink:.02,foot:.7});o.push({type:"circle",x:H.x,z:H.z,r:.7}),H.inner.traverse(N=>{if(!N.isMesh||!N.geometry.index)return;const D=N.geometry.attributes.position,V=N.geometry.index.array,st=[];for(let lt=0;lt<V.length;lt+=3){let Ct=0,Kt=0,se=0;for(let jt=0;jt<3;jt++)Ct+=D.getX(V[lt+jt]),Kt+=D.getY(V[lt+jt]),se+=D.getZ(V[lt+jt]);Kt/3<.03&&Math.hypot(Ct/3,se/3)>.62||st.push(V[lt],V[lt+1],V[lt+2])}N.geometry.setIndex(st)});const B=Qv();B.group.position.copy(H.holder.position),e.add(B.group);const z=-5.9,F=6.2,q=Math.atan2(H.x-z,H.z-F),at=l("campfire_log",{x:z,z:F,yaw:q,scale:[.76,.66,.66],sink:.01});c(at,at.size.x/2,at.size.z/2,0,0,{standable:!0});const j=l("bench",{x:2.6,z:7.4,yaw:-.15,scale:[Re.bench.width/2,Re.bench.height/1.206,Re.bench.depth/.948],sink:.005});c(j,j.size.x/2,j.size.z/2,0,0,{standable:!0}),c(j,j.size.x/2,.03,0,-.13,{low:!0});const Z=Re.lounger,rt=l("lounge_chair",{x:5.6,z:7,yaw:-.3,scale:[Z.width/1.052,Z.height/1.276,Z.length/1.65],sink:.005});c(rt,rt.size.x/2,rt.size.z/2);const Mt={value:0},wt=[[9.6,5.6,.95,.5],[9.3,-3,.9,2.1],[-8.2,4.8,1.02,-.8],[-7.4,-.4,.9,1.5],[3.6,-5.4,.95,-2.2],[-6.4,-5.6,.86,.9]];po(t.coconut_palm.scene);const $=[];for(const[N,D,V,st]of wt){const lt=new ce,Ct=t.coconut_palm.scene.clone(!0);Ct.scale.setScalar(V),Ct.position.set(-.45*V,0,-.39*V),lt.add(Ct),lt.rotation.y=st;let Kt=1/0;for(const[se,jt]of[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]])Kt=Math.min(Kt,i.at(N+se,D+jt));lt.position.set(N,Kt-.08,D),ty(Ct,Mt),e.add(lt),$.push(lt),o.push({type:"circle",x:N,z:D,r:.3*V})}const it=new gi(new Li({map:yl(),color:16769184,transparent:!0,opacity:.5,blending:yn,depthWrite:!1}));it.position.set(v.x,v.holder.position.y+6.7,v.z),it.scale.set(2.4,2.4,1),e.add(it);function Tt(N,D){return N>g.x0&&N<g.x1&&D>g.z0&&D<g.z1}const Ft=[];for(let N=-7.5;N<=.5;N+=.1){let D=0,V=0;for(let st=-.3;st<=.31;st+=.1)for(const lt of[-.6,-.4,-.2])D+=i.at(lt,N+st),V++;Ft.push(D/V)}function Nt(N){const D=ne.clamp((N+7.5)/.1,0,Ft.length-1.001),V=Math.floor(D);return Ft[V]+(Ft[V+1]-Ft[V])*(D-V)}function ie(N,D){const V=i.at(N,D);if(D<-.4&&D>-6.8&&Ri(N,D)){const st=ne.smoothstep(-D,.4,.9)*(1-ne.smoothstep(-D,6.2,6.8));return V+(Nt(D)-V)*st}return Tt(N,D)?Math.max(V,M(N,D)):V}const ae=new Hv(ie),O=(N,D,V)=>ae.addBox({x:y.x,z:y.z,yaw:y.yaw,x0:N.x0,x1:N.x1,z0:N.z0,z1:N.z1,y:U+N.y,tag:D,walk:V});O(go.deck,"porch",!0);for(const N of go.steps)O(N,"steps",!0);const ft=(N,D,V={})=>{N.userData.standable=D;const st=new Co(N,{cell:.04,floor:-5,maxY:V.maxY??1/0});return ae.addField(st,{tag:D,accept:V.accept,cap:V.cap})};ft(at.holder,"log"),j.holder.userData.standable="bench",ae.addBox({x:j.x,z:j.z,yaw:j.yaw,x0:-.62,x1:.62,z0:-.08,z1:.14,y:j.holder.position.y+.35,tag:"bench"}),ft(v.holder,"lighthouseBase",{maxY:v.holder.position.y+2.1,accept:(N,D)=>Math.hypot(N-v.x,D-v.z)>1}),ae.addField(x,{tag:"pier",cap:p+.06,accept:(N,D,V)=>!Tt(N,D)&&V>p-.12&&V<p+.1&&Math.abs(N)<1.6});const ht={};function ct(N,D){return ae.sample(N,D,1/0,ht).y}const Q=(N,D)=>ae.sample(N,D,1/0,ht).layer,mt=Math.cos(y.yaw),gt=Math.sin(y.yaw),At=(N,D)=>{const V=N-y.x,st=D-y.z,lt=V*mt-st*gt,Ct=V*gt+st*mt;return lt>-.9*Ae&&lt<1.2*Ae&&Ct>2.6*Ae&&Ct<3.4*Ae},Zt=(N,D)=>{const V=Q(N,D);return V?V.walk:At(N,D)};function Yt(N,D,V=Re.child.radius,st=!1){for(const lt of o)if(!(st&&lt.standable))if(lt.type==="circle"){if(Math.hypot(N-lt.x,D-lt.z)<lt.r+V)return!0}else{const Ct=N-lt.x,Kt=D-lt.z,se=Math.cos(lt.yaw),jt=Math.sin(lt.yaw),be=Ct*se-Kt*jt-lt.ox,Te=Ct*jt+Kt*se-lt.oz,we=lt.low?Math.min(V,.06):V;if(Math.abs(be)<lt.hx+we&&Math.abs(Te)<lt.hz+we)return!0}return!1}const I=(N,D)=>Yt(N,D,Re.child.radius,!0);function C(N,D,V,st){for(const lt of m){const Ct=lt.radius+_+Re.child.radius+.002;if(Math.hypot(V-lt.x,st-lt.z)>=Ct)continue;const Kt=Math.hypot(V-N,st-D);let se=N-lt.x,jt=D-lt.z;const be=Math.hypot(se,jt)||1;se/=be,jt/=be;let Te=-jt,we=se;const Je=V-N,qe=st-D;let nn=Te*Je+we*qe;Math.abs(nn)<Kt*.3&&(nn=-Math.sign(lt.x)*Te),nn<0&&(Te=-Te,we=-we);let Ye=N+Te*Kt-lt.x,sn=D+we*Kt-lt.z;const rn=Math.hypot(Ye,sn)||1,_n=Math.max(Ct,rn);return[lt.x+Ye/rn*_n,lt.z+sn/rn*_n]}return null}const W=qv(ct,(N,D)=>Yt(N,D)||Q(N,D)&&!Zt(N,D),[0,7.5],{free:(N,D)=>Tt(N,D)||Tt(N,D+.3),stairs:Zt,solid:I}),tt=.85;function ut(N,D){let V=ct(N,D);for(let st=0;st<6;st++){const lt=st/6*Math.PI*2,Ct=ct(N+Math.cos(lt)*.1,D+Math.sin(lt)*.1);Ct>V&&(V=Ct)}return V}function ot(N,D,V,st){const lt=ct(N,D),Ct=ct(V,st);if(Ct<.03||I(V,st))return!1;if(Tt(V,st)&&Tt(N,D)&&Math.abs(Ct-lt)<.15)return!0;const Kt=Zt(V,st)||Zt(N,D),se=Ri(V,st)||Ri(N,D)||Kt,jt=Ct-lt,be=Kt?.26:se?.55:Re.step+.06;if(jt>be)return!1;const Te=Q(V,st),we=Q(N,D);if(Te&&!Te.walk&&(!we||we!==Te)&&jt>.05||Yt(V,st)&&!(we&&Te===we)&&!(we&&!Te)&&!Yt(N,D))return!1;if(W.at(V,st))return jt>-(se?.55:.3)||(!!we||!W.at(N,D)||W.climber)&&jt>-2.5;const qe=!W.at(N,D)||!!we||Yt(N,D)||W.climber;if(!W.canStand(V,st)){if(!qe)return!1;if(!W.canStand(N,D)&&W.nearStand(V,st)&&jt<.1)return!0;if(jt>.04||jt<-2.5)return!1;const nn=V-N,Ye=st-D,sn=Math.hypot(nn,Ye)||1;for(const rn of[.1,.2,.3,.4,.5]){const _n=V+nn/sn*rn,Ln=st+Ye/sn*rn;if(I(_n,Ln))return!1;if(W.canStand(_n,Ln)){const vi=ct(_n,Ln);return vi>.03&&vi<=lt+.2&&vi>lt-2.5}}return!1}return!qe&&!Kt?!1:jt>-2.5}function Vt(N,D,V,st,lt,Ct){if(I(V,st))return!1;const Kt=ct(V,st);return Tt(V,st)&&Tt(N,D)&&Kt<=lt+.15?!0:Kt<.03?!1:!W.at(V,st)&&!W.canStand(V,st)?Kt>lt+.05||Kt<Ct-2.5||Yt(V,st)?!1:W.nearStand(V,st):!(Kt>lt+.15||Kt>Ct+tt||Yt(V,st)&&ut(V,st)>lt+.15||Kt<Ct-(W.climber?2.5:1.6)||Yt(V,st,0)&&!Q(V,st)&&!Yt(N,D,0))}const Et=N=>{const D=N.y-v.holder.position.y;return D>-1&&D<8.3&&Math.hypot(N.x-v.x,N.z-v.z)<(D<2||D>5.4&&D<6.6?1.9:1.2)},kt=N=>{const D=N.y-y.holder.position.y;if(D<=-1||D>=4.8*Ae)return!1;const V=N.x-y.x,st=N.z-y.z,lt=Math.cos(y.yaw),Ct=Math.sin(y.yaw),Kt=(V*lt-st*Ct)/Ae,se=(V*Ct+st*lt)/Ae,jt=D/Ae>2.2;return Math.abs(Kt)<(jt?2.2:1.95)&&se>(jt?-2.9:-2.55)&&se<(jt?2.45:1.25)},Ht=[[.02,0,.42],[.01,-.11,.33],[-.02,-.33,.27],[-.07,-.48,.24],[-.13,-.6,.22],[-.19,-.62,.2],[-.26,-.58,.19],[-.4,-.5,.3],[-.3,-.5,.4],[-.2,-.46,.4]],vt=wt.map(([N,D,V,st],lt)=>({x:N,z:D,s:V,y:$[lt].position.y,c:Math.cos(st),n:Math.sin(st)}));function Pt(N,D){const V=(N.y-D.y)/D.s;if(V<-1||V>7.2)return 1/0;const st=ne.clamp(V/.5-.25,0,Ht.length-1.001),lt=Math.floor(st),Ct=st-lt,Kt=Ht[lt],se=Ht[lt+1],jt=(Kt[0]+(se[0]-Kt[0])*Ct)*D.s,be=(Kt[1]+(se[1]-Kt[1])*Ct)*D.s,Te=D.x+jt*D.c+be*D.n,we=D.z-jt*D.n+be*D.c,Je=Math.hypot(N.x-Te,N.z-we),qe=(Kt[2]+(se[2]-Kt[2])*Ct)*D.s+.12;return V>4&&V<6.6?Je-1.6*D.s:Je-qe}function Gt(N,D){if(N.y<i.at(N.x,N.z)+.2||Et(N)&&!(D&&Et(D))||kt(N)&&!(D&&kt(D)))return!0;for(const V of vt){if(Math.abs(N.x-V.x)>3||Math.abs(N.z-V.z)>3)continue;const st=Pt(N,V);if(!(st>=0)){if(D){const lt=Pt(D,V);if(lt<0&&st>=lt-.01)continue}return!0}}return!1}function Xt(N,D){if(Tt(N,D)||Ri(N,D))return!1;const V=i.at(N,D);return V>.02&&V<.42&&D>3.5}function Lt(N,D){if(Tt(N,D)&&D>f)return new L(0,0,1);if(i.at(N,D)>1)return null;let V=null,st=99;for(let lt=0;lt<32;lt++){const Ct=lt/32*Math.PI*2,Kt=Math.sin(Ct),se=Math.cos(Ct);for(let jt=.3;jt<2.2;jt+=.15)if(i.at(N+Kt*jt,D+se*jt)<-.02){jt<st&&i.at(N+Kt*(jt+4),D+se*(jt+4))<-.02&&(st=jt,V=new L(Kt,0,se));break}}return V}const Wt=Xv(v,e,(N,D)=>ct(N,D),(N,D)=>!!W.at(N,D));function k(N){Mt.value=N,B.update(N),it.material.opacity=.4+Math.sin(N*1.5)*.1}function yt(N,D,V){(!W.at(N,D)||ct(N,D)>V+.15)&&(W.climber||(W.climbBase=V),W.climber=!0)}function Rt(N,D){if(!(!W.climber||!W.at(N,D))){if(ct(N,D)<W.climbBase+.12){W.climber=!1;return}for(let V=0;V<8;V++){const st=V/8*Math.PI*2;if(!W.at(N+Math.cos(st)*.6,D+Math.sin(st)*.6))return}W.climber=!1}}return{group:e,base:n,terrain:i,beach:r,props:a,palms:wt,isSand:Xt,pier:u,pierRect:g,pierPosts:m,deckY:p,cabinDoor:G,cabinLocal:b,campfire:H,log:at,bench:j,lounger:rt,occludes:Gt,getTerrainHeight:ct,baseHeight:ie,surfaceAt:(N,D)=>Tt(N,D)||Q(N,D)?ct(N,D):i.at(N,D),canWalk:ot,canAir:Vt,onLanded:yt,onGround:Rt,slideAround:C,nav:W,colliders:o,surfaces:ae,layerAt:Q,solid:I,gallery:Wt,wind:Mt,fire:B,onPier:Tt,seaDirection:Lt,update:k}}const yf={morning:{label:"清晨",sun:[-.62,.32,.72],sunColor:16767150,sunI:2.3,hemiSky:14543096,hemiGround:10126952,hemiI:1.2,top:5936328,horizon:15260882,cloud:16773344,shallow:6737858,deep:2252954,exposure:1},noon:{label:"正午",sun:[-.35,.85,.45],sunColor:16774886,sunI:2.5,hemiSky:13954303,hemiGround:11049592,hemiI:1.3,top:3835596,horizon:12902638,cloud:16777215,shallow:5232328,deep:1333402,exposure:1},dusk:{label:"黄昏",sun:[-.92,.12,-.36],sunColor:16751184,sunI:2.4,hemiSky:15247504,hemiGround:5915728,hemiI:.85,top:2898552,horizon:15764042,cloud:16754808,shallow:5205124,deep:1977944,exposure:1,dusk:1}},iu=`
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
`;function ny(s,t){const e={uTime:{value:0},uDusk:{value:0},uSun:{value:new L},uSunColor:{value:new zt},uTop:{value:new zt},uHorizon:{value:new zt},uCloud:{value:new zt},uShallow:{value:new zt},uDeep:{value:new zt},...li},n=new Qt(new Pn(400,48,24),new en({uniforms:e,side:gn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; }",fragmentShader:`
        uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uCloud; varying vec3 vDir;
        ${iu}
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
        }`}));n.renderOrder=-10,n.frustumCulled=!1,s.add(n);const i=new hn(800,800,1,1);i.rotateX(-Math.PI/2);const r=new Qt(i,new en({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      uniform float uTime, uDusk; uniform vec3 uSun, uSunColor, uTop, uHorizon, uShallow, uDeep;
      varying vec3 vW;
      ${iu}
      ${vf}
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
      }`}));r.renderOrder=0,r.name="ocean",s.add(r);const o=new lf(16777215,2.5);o.castShadow=!0,o.shadow.mapSize.set(2048,2048);const a=o.shadow.camera;a.left=-16,a.right=16,a.top=16,a.bottom=-16,a.near=1,a.far=80,o.shadow.bias=-4e-4,o.shadow.normalBias=.02,o.shadow.radius=3,s.add(o,o.target);const l=new r0(16777215,8947848,1.2);s.add(l),s.fog=new ol(16777215,60,260);let c="noon";function h(d){const f=yf[d];c=d,e.uDusk.value=f.dusk||0,e.uSun.value.set(...f.sun).normalize(),e.uSunColor.value.set(f.sunColor),e.uTop.value.set(f.top),e.uHorizon.value.set(f.horizon),e.uCloud.value.set(f.cloud),e.uShallow.value.set(f.shallow),e.uDeep.value.set(f.deep),li.uShoreSun.value.copy(e.uSun.value),li.uShoreSunC.value.set(f.sunColor),li.uShoreSky.value.set(f.horizon),li.uShoreDusk.value=f.dusk||0,o.color.set(f.sunColor),o.intensity=f.sunI,l.color.set(f.hemiSky),l.groundColor.set(f.hemiGround),l.intensity=f.hemiI,s.fog.color.set(f.horizon),t.toneMappingExposure=f.exposure}h("morning");function u(d,f,p){e.uTime.value=d,li.uShoreT.value=d,n.position.copy(f.position),o.target.position.set(p.x,0,p.z),o.position.copy(o.target.position).addScaledVector(e.uSun.value,35)}return{water:r,sky:n,sun:o,hemi:l,setTime:h,update:u,get time(){return c}}}const ir=new L;function Un(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;ir.copy(t),ir[n]=0,ir.normalize();const c=.5*o/(o+a),h=1-ir.angleTo(s)/l;return Math.sign(ir[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Ml extends Cn{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new L,g=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=Un(x,c,"z","y",r,n),f[_+1]=1-Un(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-Un(x,c,"z","y",r,n),f[_+1]=1-Un(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-Un(x,c,"x","z",r,t),f[_+1]=Un(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-Un(x,c,"x","z",r,t),f[_+1]=1-Un(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-Un(x,c,"x","y",r,t),f[_+1]=1-Un(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=Un(x,c,"x","y",r,t),f[_+1]=1-Un(x,c,"y","x",r,e);break}}static fromJSON(t){return new Ml(t.width,t.height,t.depth,t.segments,t.radius)}}const Ve=640,Ze=480;function iy(s){return()=>(s=s*16807%2147483647)/2147483647}const En=(s,t)=>{const e=parseInt(s.slice(1),16);return`rgba(${e>>16},${e>>8&255},${e&255},${t})`};function Sl(s){const t=document.createElement("canvas");t.width=Ve,t.height=Ze;const e=t.getContext("2d"),n=iy(s);e.fillStyle="#f7f0e0",e.fillRect(0,0,Ve,Ze),e.lineCap="round",e.lineJoin="round";function i(f,p,x,g,m,_=.18,M=5,v=.18){const b=Array.from({length:18},()=>1+(n()-.5)*v*2);for(let T=0;T<M;T++){const R=b.map((w,S)=>{const E=S/18*Math.PI*2,A=w*(.92+n()*.16);return[f+Math.cos(E)*x*A,p+Math.sin(E)*g*A]});e.beginPath();for(let w=0;w<=18;w++){const S=R[w%18],E=R[(w+1)%18],A=(S[0]+E[0])/2,U=(S[1]+E[1])/2;w===0?e.moveTo(A,U):e.quadraticCurveTo(S[0],S[1],A,U)}e.closePath(),e.fillStyle=En(m,_),e.fill(),e.strokeStyle=En(m,_*.7),e.lineWidth=1.5,e.stroke()}}function r(f,p,x,g,m=.85){const _=e.createLinearGradient(0,f,0,p);_.addColorStop(0,En(x,m)),_.addColorStop(1,En(g,m)),e.save(),e.beginPath(),e.rect(0,f,Ve,p-f),e.clip(),e.fillStyle=_,e.fillRect(0,f,Ve,p-f);for(let M=0;M<26;M++){const v=f+n()*(p-f);i(n()*Ve,v,50+n()*110,10+n()*26,n()<.5?x:g,.06,2,.3)}e.restore()}function o(f,p,x=.5,g=3,m=2){for(let _=0;_<g;_++)e.beginPath(),f.forEach(([M,v],y)=>{const b=M+(n()-.5)*m,T=v+(n()-.5)*m;y?e.lineTo(b,T):e.moveTo(b,T)}),e.closePath(),e.fillStyle=En(p,x),e.fill(),e.strokeStyle=En(p,Math.min(1,x+.1)),e.lineWidth=1.2,e.stroke()}function a(f,p,x,g,m,_,M,v,y=.7){e.strokeStyle=En(M,y),e.lineWidth=v,e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(x,g,m,_),e.stroke()}function l(f,p=.35,x=1.6){e.strokeStyle=En("#4a3a34",p),e.lineWidth=x,e.beginPath(),f.forEach(([g,m],_)=>_?e.lineTo(g+(n()-.5),m+(n()-.5)):e.moveTo(g,m)),e.stroke()}function c(f,p,x,g,m=.4){for(let _=0;_<g;_++){const M=n(),v=f+M*(p-f),y=n()*Ve,b=8+M*40*n()+6;a(y,v,y+b/2,v-2,y+b,v,x,1+M*2.2,m*(.5+n()*.5))}}function h(f,p,x,g="#ffffff",m=.22){for(let _=0;_<6;_++)i(f+(_-2.5)*26*x,p+Math.abs(_-2.5)*5*x-n()*8,34*x,18*x,g,m,3,.25)}function u(f,p,x,g="#4a3a40"){a(f-12*x,p,f-6*x,p-8*x,f,p,g,2.2*x,.7),a(f,p,f+6*x,p-8*x,f+12*x,p,g,2.2*x,.7)}function d(){const f=e.getImageData(0,0,Ve,Ze),p=f.data;for(let m=0;m<Ze;m++)for(let _=0;_<Ve;_++){const M=(m*Ve+_)*4,v=(n()-.5)*14+Math.sin(_*.9+m*.3)*2;p[M]+=v,p[M+1]+=v,p[M+2]+=v}e.putImageData(f,0,0);const x=e.createRadialGradient(Ve/2,Ze/2,Ze*.35,Ve/2,Ze/2,Ve*.62);x.addColorStop(0,"rgba(247,240,224,0)"),x.addColorStop(1,"rgba(247,240,224,.15)"),e.fillStyle=x,e.fillRect(0,0,Ve,Ze);const g=new zs(t);return g.colorSpace=Pe,g.anisotropy=8,g}return{g:e,r:n,blob:i,wash:r,poly:o,stroke:a,ink:l,ripples:c,cloud:h,gull:u,finish:d}}function sy(){const s=Sl(11),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=300;i(0,u,"#6f5fa8","#f58a3c",.95),n(430,280,260,90,"#ffcf70",.16,4),c(150,90,1.1,"#e7a0a8",.16),c(500,120,.9,"#f2b08a",.16),n(440,282,70,70,"#ffe6a0",.2,4,.05),t.fillStyle="#fff2c8",t.beginPath(),t.arc(440,284,42,Math.PI,0),t.fill(),i(u,Ze,"#c07a78","#3a4a80",.95);for(let m=0;m<22;m++){const _=u+6+m*8,M=70-m*2.2+e()*20;o(440-M/2+(e()-.5)*16,_,440,_+1,440+M/2,_,"#ffd98a",3.5,.75-m*.025)}l(u+8,Ze,"#f3c6a8",50,.35),r([[0,470],[0,350],[60,318],[120,296],[190,288],[250,298],[300,330],[330,370],[300,410],[200,440],[100,460]],"#5e4c60",.7,3,4),n(150,370,110,40,"#7a6270",.25,3),n(90,420,90,30,"#3e3450",.25,3),n(185,300,105,18,"#7f8f55",.45,4),o(300,400,220,440,60,465,"#f3c6a8",4,.5);const f=190,p=296,x=110,g=[[f-30,p],[f+30,p],[f+18,x],[f-18,x]];r(g,"#fbf1de",.85,2,1);for(const[m,_]of[[.18,.34],[.55,.71]]){const M=p+(x-p)*m,v=p+(x-p)*_,y=30-12*m,b=30-12*_;r([[f-y,M],[f+y,M],[f+b,v],[f-b,v]],"#c4503e",.75,2,1)}return r([[f-30,p],[f-8,p],[f-5,x],[f-18,x]],"#6a5a80",.22,2,1),a(g.concat([g[0]]),.4),r([[f-28,x],[f+28,x],[f+28,x-10],[f-28,x-10]],"#3e3a4a",.85,2,1),r([[f+12,x-26],[Ve,x-70],[Ve,x+10],[f+12,x-16]],"#ffe7a0",.16,2,0),n(f,x-22,46,40,"#ffd870",.2,4,.08),r([[f-15,x-10],[f+15,x-10],[f+15,x-36],[f-15,x-36]],"#ffe08a",.95,2,.5),a([[f,x-10],[f,x-36]],.5),r([[f-20,x-36],[f+20,x-36],[f,x-62]],"#b8443a",.85,2,1),r([[f-7,p],[f+7,p],[f+7,p-20],[f-7,p-20]],"#4a3a40",.8,1,.5),h(330,120,1.1),h(370,100,.8),h(300,90,.7),s.finish()}function ry(){const s=Sl(23),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=130;i(0,u,"#5fa8d4","#d8ecf0",.95),c(140,50,.9),c(480,70,.7),n(90,u+4,140,22,"#7fa89a",.35,3),n(560,u+6,110,16,"#8fb3a8",.3,3),i(u,Ze,"#1f7f9a","#3fb8b0",1),n(320,330,300,110,"#2a9aa8",.12,3),l(u+6,Ze,"#e8fbf6",70,.45),l(u+10,Ze,"#2f7f96",30,.25);const d=[[120,390,1.5],[270,320,1.15],[385,268,.9],[470,230,.7],[535,204,.55],[585,186,.42]];for(const[x,g,m]of d){for(let _=1;_<=4;_++)t.strokeStyle=En("#ffffff",1-_*.15),t.lineWidth=(5-_*.7)*m+.8,t.beginPath(),t.ellipse(x,g,_*20*m,_*7*m,0,0,Math.PI*2),t.stroke(),t.strokeStyle=En("#145a70",.45),t.lineWidth=2*m,t.beginPath(),t.ellipse(x,g+2*m,_*20*m+2,_*7*m+1,0,.1,Math.PI-.1),t.stroke();for(let _=0;_<6;_++)t.fillStyle=En("#ffffff",.8),t.beginPath(),t.arc(x+(e()-.5)*30*m,g-e()*22*m,(1.5+e()*2)*m,0,7),t.fill()}t.setLineDash([6,8]);for(let x=0;x<d.length-1;x++){const[g,m,_]=d[x],[M,v]=d[x+1];o(g,m-4,(g+M)/2,Math.min(m,v)-80*_,M,v-4,"#fff6d8",3.2*_+.8,.95)}t.setLineDash([]);const[f,p]=[195,285];t.fillStyle="rgba(20,70,90,.35)",t.beginPath(),t.ellipse(f,352,26,7,0,0,7),t.fill(),t.fillStyle="#4f4c55",t.beginPath(),t.ellipse(f,p,30,12,-.18,0,7),t.fill(),o(f-18,p-3,f,p-11,f+18,p-8,"#b8b4c0",3,.8);for(let x=0;x<3;x++)o(f-70,p+30+x*10,f-50,p+14+x*10,f-36,p+6+x*10,"#ffffff",2.5,.7);r([[0,Ze],[0,430],[90,440],[200,470],[260,Ze]],"#e6cc98",.8,2,3);for(const[x,g]of[[40,456],[70,462],[55,448]])t.fillStyle=En("#6b6870",.9),t.beginPath(),t.ellipse(x,g,14,6,.1,0,7),t.fill(),o(x-8,g-3,x,g-5,x+8,g-3,"#c8c4c8",1.5,.7);return a([[0,u],[Ve,u]],.12,1.2),h(300,70,.9,"#3a5060"),s.finish()}function oy(){const s=Sl(37),{g:t,r:e,blob:n,wash:i,poly:r,stroke:o,ink:a,ripples:l,cloud:c,gull:h}=s,u=230;i(0,u,"#4f9fd4","#e6f0ec",.95),c(380,70,1.2),c(560,130,.7),n(520,60,30,30,"#ffe7a0",.35,4,.05),i(u,420,"#2a78a8","#5cc0c8",1),l(u+6,370,"#f4fbf8",50,.45);const d=480,f=u+18;t.save(),t.translate(d,f),t.scale(1.5,1.5),t.translate(-d,-f),r([[d-26,f],[d+26,f],[d+18,f+10],[d-18,f+10]],"#8a4a3a",.9,2,.8),r([[d-2,f-4],[d-2,f-62],[d-26,f-6]],"#fffaf0",.95,2,.8),r([[d+3,f-4],[d+3,f-50],[d+24,f-6]],"#f2e6d0",.95,2,.8),a([[d,f],[d,f-64]],.6,1.8),o(d-20,f+16,d,f+18,d+20,f+16,"#ffffff",2,.6),t.restore(),t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,Ve,400),t.lineTo(Ve,Ze),t.lineTo(0,Ze),t.closePath();const p=t.createLinearGradient(0,300,0,Ze);p.addColorStop(0,"#f0d49a"),p.addColorStop(1,"#cf9f62"),t.fillStyle=p,t.fill(),t.strokeStyle="rgba(255,255,255,.85)",t.lineWidth=6,t.beginPath(),t.moveTo(0,300),t.bezierCurveTo(180,320,360,380,Ve,400),t.stroke();for(let g=0;g<40;g++){const m=e()*Ve,_=410+e()*70;o(m,_,m+8,_-1,m+16,_,"#b8925a",1.5,.3)}const x=(g,m,_,M,v)=>{const y=g+M,b=m-_;for(let T=0;T<24;T++){const R=T/24,w=(T+1)/24,S=H=>[g+M*H*H,m-_*H],[E,A]=S(R),[U,G]=S(w);t.strokeStyle=T%2?"#9a7048":"#86603c",t.lineWidth=(20-10*R)*v,t.beginPath(),t.moveTo(E,A),t.lineTo(U,G),t.stroke()}for(let T=0;T<8;T++){const R=-Math.PI+T/7*Math.PI,w=(95+e()*25)*v,S=y+Math.cos(R)*w,E=b+Math.sin(R)*w*.5+45*v,A=y+Math.cos(R)*w*.55,U=b-50*v+Math.sin(R)*20*v,G=T%2?"#3f8a4e":"#5aa05a";t.beginPath(),t.moveTo(y,b),t.quadraticCurveTo(A,U-16*v,S,E),t.quadraticCurveTo(A,U+14*v,y,b+4),t.fillStyle=En(G,.85),t.fill(),o(y,b,A,U,S,E,"#2f6a3e",2*v,.6)}for(const[T,R]of[[-6,8],[6,9],[0,14]])t.fillStyle="#6a4a2a",t.beginPath(),t.arc(y+T*v,b+R*v,6*v,0,7),t.fill()};n(150,410,110,16,"#a8845a",.2,3),x(110,410,290,70,1.15),x(230,400,190,50,.8),t.fillStyle="#e07a5a",t.beginPath();for(let g=0;g<10;g++){const m=g/10*Math.PI*2,_=g%2?5:12;t.lineTo(420+Math.cos(m)*_,445+Math.sin(m)*_*.7)}return t.fill(),h(330,150,.9,"#3a5060"),h(360,135,.7,"#3a5060"),s.finish()}const qa={sunsetLighthouse:sy,skippingStones:ry,palmBeach:oy};function Rr(s,t,e,n=[1,1]){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new zs(i);return r.colorSpace=Pe,r.wrapS=r.wrapT=_i,r.repeat.set(...n),r.anisotropy=4,r}let su=7;const ze=()=>(su=su*16807%2147483647)/2147483647;function ru(s,t){return Rr(512,512,(e,n,i)=>{for(let o=0;o<8;o++){const a=.88+ze()*.2,l=new zt(s).multiplyScalar(a);e.fillStyle="#"+l.getHexString(),e.fillRect(0,o*i/8,n,i/8);for(let c=0;c<40;c++){e.strokeStyle=`rgba(60,30,10,${.05+ze()*.08})`,e.lineWidth=1+ze()*2;const h=o*i/8+ze()*i/8;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+4,n*.6,h-4,n,h),e.stroke()}e.fillStyle="rgba(50,25,10,.45)",e.fillRect(0,o*i/8,n,2),e.fillRect(ze()*n,o*i/8,2,i/8)}},t)}const Ee=(s,t={})=>new ke({color:s,roughness:.85,metalness:0,...t});function qt(s,t,e,n,i,r,o,a,l=0){const c=l>0?new Ml(t,e,n,3,Math.min(l,t/2,e/2,n/2)):new Cn(t,e,n),h=new Qt(c,i);return h.position.set(r,o,a),h.castShadow=h.receiveShadow=!0,s.add(h),h}function ay(s,t,e){const n=new Pn(1,40,24),i=n.attributes.position;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r);const c=Math.sign(o)*Math.pow(Math.abs(o),.45),h=Math.sign(l)*Math.pow(Math.abs(l),.45);i.setXYZ(r,c*s/2,a*t/2*(1-.25*Math.abs(o)*Math.abs(l)),h*e/2)}return n.computeVertexNormals(),n}function sr(s,t,e){return Rr(512,512,(n,i,r)=>{t&&(n.translate(i,0),n.rotate(Math.PI/2));const o=6,a=r/o;for(let l=0;l<o;l++){const c=new zt(s).multiplyScalar(.82+ze()*.3),h=n.createLinearGradient(0,l*a,0,(l+1)*a);h.addColorStop(0,"#"+c.clone().multiplyScalar(1.12).getHexString()),h.addColorStop(.5,"#"+c.getHexString()),h.addColorStop(1,"#"+c.clone().multiplyScalar(.72).getHexString()),n.fillStyle=h,n.fillRect(0,l*a,i,a);for(let u=0;u<70;u++){n.strokeStyle=ze()<.7?`rgba(40,20,8,${.08+ze()*.14})`:`rgba(255,220,170,${.04+ze()*.06})`,n.lineWidth=1+ze()*2.5;const d=l*a+ze()*a;n.beginPath(),n.moveTo(0,d),n.bezierCurveTo(i*.3,d+6,i*.6,d-6,i,d+2),n.stroke()}if(ze()<.7){const u=ze()*i,d=l*a+a*(.3+ze()*.4);for(let f=4;f>0;f--)n.strokeStyle="rgba(40,20,8,.25)",n.lineWidth=1.5,n.beginPath(),n.ellipse(u,d,f*5,f*2.2,0,0,7),n.stroke()}n.fillStyle="rgba(25,12,4,.7)",n.fillRect(0,l*a,i,4),n.fillStyle="rgba(255,220,170,.12)",n.fillRect(0,l*a+4,i,2)}},e)}function cy(s){return Rr(512,256,(t,e,n)=>{t.fillStyle="#4a443c",t.fillRect(0,0,e,n);const i=3,r=n/i;for(let o=0;o<i;o++){let a=-ze()*40;for(;a<e;){const l=60+ze()*50,c=120+ze()*40,h=a+l/2,u=o*r+r/2,d=t.createRadialGradient(h-l*.15,u-r*.2,2,h,u,l*.6);d.addColorStop(0,`rgb(${c+30},${c+22},${c+8})`),d.addColorStop(1,`rgb(${c-35},${c-40},${c-46})`),t.fillStyle=d,t.beginPath(),t.roundRect(a+3,o*r+3,l-6,r-6,16+ze()*10),t.fill();for(let f=0;f<12;f++)t.fillStyle="rgba(40,35,30,.15)",t.fillRect(a+8+ze()*(l-16),o*r+8+ze()*(r-16),3,3);a+=l}}},s)}function Ya(s,t,e,n,i){const r=[s,t],o=[e,n];for(const h of i){for(const u of[h.u0,h.u1])u>s&&u<t&&r.push(u);for(const u of[h.v0,h.v1])u>e&&u<n&&o.push(u)}const a=[...new Set(r)].sort((h,u)=>h-u),l=[...new Set(o)].sort((h,u)=>h-u),c=[];for(let h=0;h<l.length-1;h++){let u=null;for(let d=0;d<=a.length-1;d++){const f=(a[d]+a[d+1])/2,p=(l[h]+l[h+1])/2,x=d<a.length-1&&!i.some(g=>f>g.u0&&f<g.u1&&p>g.v0&&p<g.v1);x&&u===null&&(u=a[d]),!x&&u!==null&&(c.push([u,a[d],l[h],l[h+1]]),u=null)}}return c}function ja(s,t,e,n,i,r,o,a,l=2.4,c=1.6){const h=new Cn(e-t,i-n,r);h.translate((t+e)/2,(n+i)/2,o);const u=h.attributes.position,d=h.attributes.uv;for(let p=0;p<u.count;p++)d.setXY(p,u.getX(p)/l,u.getY(p)/c);const f=new Qt(h,a);return f.castShadow=f.receiveShadow=!0,s.add(f),f}function ly(s,t){const{width:e,depth:n,height:i}=Re.cabin,r=Vv,o=X=>r-(r-i)*Math.abs(X)/(e/2),a=new ce;a.name="cabinInterior",a.position.set(Tn.x,Tn.y,Tn.z),t.holder.add(a);const l=t.yaw,c=Ee(16777215,{map:ru(10120260,[1.5,1.5])}),h=Ee(6175522),u=Ee(16777215,{map:sr(5913122,!1,[1,1])}),d=Ee(16777215,{map:ru(10119746,[1,1])}),f=Ee(16051938,{roughness:.95}),p=Ee(16777215,{map:sr(9068090,!1,[1,1]),roughness:.9}),x=Ee(16777215,{map:cy([1,1]),roughness:1});qt(a,e+.06,.1,n+.06,c,0,-.05,0);const g=new ce;a.add(g);const m=.5,_=Wv,M=(X,J,dt,Dt,_t,xt=[])=>{const pt=new ce;pt.position.set(J,0,dt),pt.rotation.y=Dt,g.add(pt),pt.updateMatrix();const Jt=pt.matrix.clone().invert(),re=_t.map(te=>{const Ot=new L(te.ix,te.iy,te.iz).applyMatrix4(Jt);return{u0:Ot.x-te.w/2,u1:Ot.x+te.w/2,v0:Ot.y-te.h/2,v1:Ot.y+te.h/2}});for(const[te,Ot,me,oe]of Ya(-X/2,X/2,m,i,re))ja(pt,te,Ot,me,oe,.03,-.015,p);const ue=re.slice(re.length-xt.length);for(const[te,Ot,me,oe]of Ya(-X/2,X/2,0,m,ue))ja(pt,te,Ot,me,oe,.06,0,x,1.1,m),qt(pt,Ot-te,.05,.07,h,(te+Ot)/2,m+.025,.01);return qt(pt,X,.12,.1,u,0,i-.06,.02),pt};M(e+.06,0,-n/2,0,[]);const v={x0:nr.x0-Tn.x,x1:nr.x1-Tn.x,y0:nr.y0-Tn.y,y1:nr.y1-Tn.y,z:nr.z-Tn.z},y={ix:(v.x0+v.x1)/2,iy:v.y1/2,iz:n/2,w:v.x1-v.x0,h:v.y1};M(e+.06,0,n/2,Math.PI,[_.front,y],[y]),M(n,-e/2,0,Math.PI/2,[_.left]),M(n,e/2,0,-Math.PI/2,[_.right]);for(const X of[-1,1])for(const J of[-1,1])qt(a,.12,i,.12,u,X*(e/2-.05),i/2,J*(n/2-.05));const b=Ee(16777215,{map:sr(9068090,!0,[1,1]),roughness:.9});for(const X of[-1,1]){const J=new Pr;if(J.moveTo(-e/2-.03,i),J.lineTo(e/2+.03,i),J.lineTo(0,r+.03),J.closePath(),X>0){const pt=_.attic,Jt=new zo;Jt.moveTo(pt.ix-pt.w/2,pt.iy-pt.h/2),Jt.lineTo(pt.ix-pt.w/2,pt.iy+pt.h/2),Jt.lineTo(pt.ix+pt.w/2,pt.iy+pt.h/2),Jt.lineTo(pt.ix+pt.w/2,pt.iy-pt.h/2),Jt.closePath(),J.holes.push(Jt)}const dt=new Zo(J,{depth:.03,bevelEnabled:!1}),Dt=dt.attributes.position,_t=dt.attributes.uv;for(let pt=0;pt<Dt.count;pt++)_t.setXY(pt,Dt.getX(pt)/2.4,Dt.getY(pt)/1.6);const xt=new Qt(dt,b);xt.position.z=X<0?-n/2-.03:n/2,xt.receiveShadow=!0,xt.castShadow=!0,g.add(xt)}const T=Math.atan2(r-i,e/2),R=Math.hypot(e/2,r-i),w=Ee(16777215,{map:sr(8016434,!1,[n/2,1.6]),roughness:.95});for(const X of[-1,1]){const J=qt(a,R+.06,.04,n+.06,w,X*e/4,(i+r)/2+.02,0);J.rotation.z=-X*T;for(let Dt=0;Dt<=5;Dt++){const _t=-n/2+.15+Dt*(n-.3)/5,xt=qt(a,R,.11,.08,u,X*(e/4-Math.sin(T)*.06),(i+r)/2-Math.cos(T)*.06,_t);xt.rotation.z=-X*T}const dt=qt(a,.08,.1,n,u,X*e/4,(i+r)/2-.13,0);dt.rotation.z=-X*T}qt(a,.14,.16,n,u,0,r-.1,0);for(const X of[-.8,.5]){const J=i+.55,dt=e*(r-J)/(r-i);qt(a,dt,.1,.1,u,0,J,X),qt(a,.08,r-J-.08,.08,u,0,(r+J)/2,X)}const S=Ir(),E=new Yn({color:14676735,transparent:!0,opacity:.14,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.05,specularIntensity:1,reflectivity:.6,side:Ce,depthWrite:!1,envMapIntensity:1.2}),A=Ee(7227948),U={},G=X=>{const J=new ce,dt=X.wall==="front"?Math.PI:X.wall==="left"?Math.PI/2:-Math.PI/2,Dt=X.wall==="front"?X.ix:X.wall==="left"?-e/2:e/2,_t=X.wall==="front"?n/2:X.iz;J.position.set(Dt,X.iy,_t),J.rotation.y=dt,a.add(J);const xt=X.wall==="front"?X.iz-n/2:X.wall==="left"?-e/2-X.ix:X.ix-e/2,{w:pt,h:Jt}=X,re=.025,ue=xt+.02,te=-xt/2;qt(J,pt+re*2,re,ue,A,0,Jt/2+re/2,te),qt(J,pt+re*2,re,ue,A,0,-Jt/2-re/2,te);for(const oe of[-1,1])qt(J,re,Jt,ue,A,oe*(pt/2+re/2),0,te);qt(J,pt+.12,.06,.05,h,0,Jt/2+.03,.025),qt(J,pt+.18,.05,.12,h,0,-Jt/2-.025,.05);for(const oe of[-1,1])qt(J,.06,Jt,.05,h,oe*(pt/2+.03),0,.025);const Ot=-xt+.015;qt(J,.035,Jt,.035,h,0,0,Ot),qt(J,pt,.035,.035,h,0,0,Ot);const me=new Qt(new hn(pt,Jt),E);return me.position.z=Ot,me.renderOrder=3,J.add(me),U[X.name]=J,J};for(const X of Object.values(_))X.name!=="door"&&G(X);const H=_f-Tn.x,B=v.x1-v.x0,z=v.y1,F=new ce;F.position.set(H,0,n/2),F.rotation.y=Math.PI,a.add(F);const q=v.z-n/2+.03;for(const X of[-1,1])qt(F,.08,z+.08,.1,h,X*(B/2+.04),(z+.08)/2,.04),qt(F,.08,z+.04,q,A,X*(B/2+.035),(z+.04)/2,-q/2+.01);qt(F,B+.16,.08,.1,h,0,z+.04,.04),qt(F,B+.1,.06,q,A,0,z+.025,-q/2+.01),qt(F,B,.04,q+.04,h,0,-.02,-q/2);const at=new ce;at.position.set(v.x1,0,v.z-.03),a.add(at);const j=new ce;j.position.set(-v.x1,0,-(v.z-.03)),at.add(j);const Z=new ce;Z.position.set(H,0,v.z-.06),Z.rotation.y=Math.PI,j.add(Z);const rt=_.door,Mt=-(rt.ix-H),wt=[{u0:Mt-rt.w/2,u1:Mt+rt.w/2,v0:rt.iy-rt.h/2,v1:rt.iy+rt.h/2}],$=Ee(16777215,{map:sr(8015404,!0,[1,1])});for(const[X,J,dt,Dt]of Ya(-B/2-.01,B/2+.01,v.y0,z+.01,wt))ja(Z,X,J,dt,Dt,.05,-.025,$,1.2,1.6);qt(F,B,v.y0+.01,q,h,0,v.y0/2-.005,-q/2+.01);for(const X of[.35,.85])qt(Z,B-.12,.06,.03,h,0,X,.015);qt(Z,.04,.12,.05,Ee(3814448,{metalness:.4,roughness:.5}),.26,.8,.03);const it=new ce;it.position.set(rt.ix,rt.iy,v.z-.03),j.add(it),qt(it,.03,rt.h,.05,h,0,0,0),qt(it,rt.w,.03,.05,h,0,0,0);const Tt=new Qt(new hn(rt.w,rt.h),E);Tt.renderOrder=3,it.add(Tt),U.door=it;const Ft=t.inner.getObjectByName("cabin_door");Ft&&(a.updateMatrixWorld(!0),j.attach(Ft));let Nt=0;const ie=X=>{Nt=X,at.rotation.y=-X*1.65};qt(a,.8,.015,.4,Ee(9071176,{roughness:1}),H,.008,n/2-.3).castShadow=!1;const ae=new Qt(new hn(1,.9).rotateX(-Math.PI/2),new Rn({map:S,color:16763008,transparent:!0,opacity:.25,blending:yn,depthWrite:!1}));ae.position.set(_.front.ix-.1,.02,n/2-.9),ae.renderOrder=4,a.add(ae);const O=Rr(512,360,(X,J,dt)=>{X.fillStyle="#b9604a",X.fillRect(0,0,J,dt),["#e9d3a8","#4f7f8a","#e9d3a8","#d9a24a"].forEach((_t,xt)=>{X.strokeStyle=_t,X.lineWidth=xt%2?12:8,X.strokeRect(16+xt*16,16+xt*16,J-32-xt*32,dt-32-xt*32)});for(let _t=0;_t<5;_t++){const xt=120+_t*68,pt=dt/2;X.fillStyle=_t%2?"#4f7f8a":"#e9d3a8",X.beginPath(),X.moveTo(xt,pt-46),X.lineTo(xt+30,pt),X.lineTo(xt,pt+46),X.lineTo(xt-30,pt),X.fill(),X.fillStyle="#d9a24a",X.beginPath(),X.arc(xt,pt,9,0,7),X.fill()}for(let _t=0;_t<dt;_t+=3)X.fillStyle=`rgba(40,20,10,${.06+ze()*.08})`,X.fillRect(0,_t,J,1.5);for(let _t=0;_t<J;_t+=4)X.fillStyle="rgba(255,240,220,.06)",X.fillRect(_t,0,2,dt)}),ft=-.15,ht=.75;qt(a,1.2,.012,.84,Ee(16777215,{map:O,roughness:1}),ft,.006,ht);const ct=Ee(15720640,{roughness:1});for(const X of[-1,1])for(let J=0;J<15;J++)qt(a,.05,.006,.015,ct,ft+X*.625,.003,ht-.39+J*.055).castShadow=!1;const Q=Re.bed,mt=new ce;mt.position.set(e/2-Q.width/2-.08,0,-n/2+Q.length/2+.08),a.add(mt);const gt=Q.mattressTop;for(const X of[-1,1])for(const J of[-1,1]){const dt=J<0?1:.55;qt(mt,.07,dt,.07,h,X*(Q.width/2-.035),dt/2,J*(Q.length/2-.035),.01)}qt(mt,Q.width-.04,.1,Q.length-.04,d,0,.22,0),qt(mt,Q.width-.1,.55,.04,d,0,.68,-Q.length/2+.035,.01),qt(mt,Q.width-.1,.2,.04,d,0,.42,Q.length/2-.035,.01);const At=qt(mt,Q.width-.08,gt-.27,Q.length-.12,f,0,(gt+.27)/2,0,.05),Zt=new Qt(ay(.68,.13,.4),Ee(16775920,{roughness:1}));Zt.position.set(0,gt+.06,-Q.length/2+.3),Zt.castShadow=Zt.receiveShadow=!0,mt.add(Zt);const Yt=Rr(256,256,(X,J,dt)=>{const _t=J/8;for(let xt=0;xt<8;xt++)for(let pt=0;pt<8;pt++)X.fillStyle=(xt+pt)%2?"#efe4cc":"#c9705c",X.fillRect(xt*_t,pt*_t,_t,_t),(xt+pt)%2===0&&(X.fillStyle="rgba(255,240,220,.25)",X.fillRect(xt*_t+_t*.4,pt*_t,_t*.2,_t),X.fillRect(xt*_t,pt*_t+_t*.4,_t,_t*.2))},[1.5,2.2]),I=Ee(16777215,{map:Yt,roughness:1,side:Ce}),C=48,W=64,tt=new hn(1,1,C,W);tt.rotateX(-Math.PI/2);const ut=new Qt(tt,I);ut.castShadow=ut.receiveShadow=!0,ut.frustumCulled=!1,mt.add(ut);const ot=Float32Array.from(tt.attributes.position.array),Vt=Yt.clone();Vt.repeat.set(1.2,.6),Vt.needsUpdate=!0;const Et=qt(mt,Q.width-.12,.1,.42,Ee(16777215,{map:Vt,roughness:1}),0,gt+.05,Q.length/2-.32,.04),kt=Float32Array.from(tt.attributes.uv.array);function Ht(X,J,dt){const Dt=tt.attributes.position,_t=tt.attributes.uv,xt=Q.width/2-.02;for(let pt=0;pt<Dt.count;pt++){const Jt=ot[pt*3],re=ot[pt*3+2],ue=Jt*2*xt,te=J+(re+.5)*(dt-J),Ot=.012*Math.sin(ue*9+te*5)*.5+.006*Math.sin(te*17+ue*3);let me=Math.max(gt+.04,X(ue,te))+Ot+.012;const oe=Math.max(0,(Math.abs(Jt)-.43)/.07);me-=oe*oe*.14;const on=Math.max(0,(re-.46)/.04);me-=on*.06,Dt.setXYZ(pt,ue,me,te),_t.setXY(pt,kt[pt*2]+Math.sign(Jt)*oe*oe*.14/(2*xt),kt[pt*2+1]-on*.06/(dt-J))}_t.needsUpdate=!0,Dt.needsUpdate=!0,tt.computeVertexNormals(),ut.visible=!0,Et.visible=!1}function vt(){ut.visible=!1,Et.visible=!0}vt();const Pt=-1,Gt=new ce;Gt.position.set(mt.position.x+Pt*(Q.width/2+.32),0,-n/2+.32),a.add(Gt),qt(Gt,.5,.5,.46,d,0,.25,0,.015),qt(Gt,.54,.04,.5,h,0,.52,0,.01),qt(Gt,.4,.14,.02,h,0,.36,.235);const Xt=new L(Gt.position.x,.54,Gt.position.z),Lt=new L(mt.position.x+Pt*(Q.width/2+.3),0,mt.position.z+.55),Wt=Re.desk,k=new ce;k.position.set(-e/2+Wt.depth/2+.06,0,_.left.iz-.25),k.rotation.y=Math.PI/2,a.add(k),qt(k,Wt.width,.04,Wt.depth,d,0,Wt.height-.02,0,.01);for(const X of[-1,1])for(const J of[-1,1])qt(k,.045,Wt.height-.04,.045,h,X*(Wt.width/2-.045),(Wt.height-.04)/2,J*(Wt.depth/2-.045));qt(k,.26,.035,.19,Ee(5208714),.28,Wt.height+.018,-.06,.005),qt(k,.21,.028,.16,Ee(12082248),.27,Wt.height+.05,-.06,.005);const yt=-.33,Rt=new Qt(new $e(.06,.08,.03,16),h);Rt.position.set(yt,Wt.height+.015,-.1),k.add(Rt);const Bt=new Qt(new $e(.012,.012,.24,8),h);Bt.position.set(yt,Wt.height+.14,-.1),k.add(Bt);const N=Ee(16178346,{emissive:16758880,emissiveIntensity:1.4,side:Ce}),D=new Qt(new $e(.07,.11,.14,20,1,!0),N);D.position.set(yt,Wt.height+.3,-.1),k.add(D);const V=Re.chair,st=new ce;st.position.set(k.position.x+Wt.depth/2+.3,0,k.position.z),st.rotation.y=-Math.PI/2,a.add(st),qt(st,V.width,.035,V.depth,d,0,V.seat-.0175,0,.01);for(const X of[-1,1])for(const J of[-1,1]){const dt=J<0?V.back:V.seat-.035;qt(st,.035,dt,.035,h,X*(V.width/2-.025),dt/2,J*(V.depth/2-.025))}qt(st,V.width-.04,.1,.03,d,0,V.back-.07,-V.depth/2+.025,.01),qt(st,V.width-.04,.07,.03,d,0,V.seat+.12,-V.depth/2+.025,.01);const lt=new ce;lt.position.set(-e/2+.62,0,-n/2+.2),a.add(lt),qt(lt,.7,1,.03,d,0,.5,-.135);for(const X of[-1,1])qt(lt,.04,1,.3,d,X*.33,.5,0);for(let X=0;X<4;X++)qt(lt,.7,.04,.3,d,0,.04+X*.31,0);for(let X=0;X<3;X++)for(let J=0;J<5;J++){const dt=.18+ze()*.07;qt(lt,.07,dt,.2,Ee([9194044,5074810,13214282,6257226][(J+X)%4]),-.22+J*.1,.06+X*.31+dt/2,0)}const Ct=new ce;Ct.position.set(_.front.ix+.05,0,n/2-.27),a.add(Ct),qt(Ct,.8,.42,.4,d,0,.21,0,.015),qt(Ct,.84,.04,.44,h,0,.44,0,.01);const Kt=new Qt(new $e(.1,.08,.16,16),Ee(12085832));Kt.position.set(Ct.position.x+.22,.54,Ct.position.z),a.add(Kt);const se=Ee(6130250);for(let X=0;X<7;X++){const J=new Qt(new Pn(.08,10,8),se),dt=X*.9;J.scale.set(.5,1.6,.3),J.position.set(Kt.position.x+Math.cos(dt)*.05,.72+X%3*.04,Kt.position.z+Math.sin(dt)*.05),J.rotation.set(Math.sin(dt)*.5,dt,Math.cos(dt)*.5),a.add(J)}const jt=new gi(new Li({map:S,color:16756816,transparent:!0,opacity:.55,blending:yn,depthWrite:!1}));jt.position.set(yt,Wt.height+.28,-.1),jt.scale.setScalar(.6),k.add(jt);const be=new ce;be.position.set(Gt.position.x,1.2,-n/2),a.add(be),qt(be,.1,.16,.03,h,0,0,.015,.01),qt(be,.025,.025,.16,h,0,0,.09);const Te=new Qt(new $e(.07,.11,.14,20,1,!0),N);Te.position.set(0,.06,.18),be.add(Te);const we=new gi(jt.material);we.position.set(0,.05,.22),we.scale.setScalar(.7),be.add(we);const Je=new ce;Je.position.set(0,i+.55,.5),a.add(Je),qt(Je,.015,.4,.015,h,0,-.22,0);const qe=new Qt(new $e(.08,.18,.16,20,1,!0),N);qe.position.y=-.48,Je.add(qe);const nn=new gi(jt.material);nn.position.y=-.52,nn.scale.setScalar(.8),Je.add(nn);const Ye=(X,J,dt,Dt,_t,xt,pt)=>{const Jt=pt(),re=new ce;re.position.set(X,J,dt),re.rotation.y=Dt,a.add(re),qt(re,_t+.08,xt+.08,.04,h,0,0,.02,.01),qt(re,_t,xt,.01,Ee(16183264),0,0,.042);const ue=new Qt(new hn(_t-.1,xt-.1),Ee(16777215,{map:Jt,emissive:16777215,emissiveMap:Jt,emissiveIntensity:.18,roughness:.9}));ue.position.z=.049,re.add(ue)};Ye(mt.position.x,1.55,-n/2,0,.8,.62,qa.sunsetLighthouse),Ye(lt.position.x,1.55,-n/2,0,.76,.58,qa.palmBeach),Ye(e/2,1.45,-n/2+.62,-Math.PI/2,.7,.54,qa.skippingStones);const sn=new ws(16765600,7,4.2,1.2);sn.position.set(0,i-.15,.3),a.add(sn);const rn=new ws(16763024,3,3.2,1.3);rn.position.set(.3,1.5,-1),a.add(rn);const _n=new ws(16758880,2.2,2.4,1.5);_n.position.set(k.position.x+.1,Wt.height+.35,k.position.z-yt),a.add(_n),a.updateMatrixWorld(!0);const Ln=a.matrixWorld.clone(),vi=Ln.clone().invert(),Dr=a.getWorldPosition(new L),Ii=X=>X.clone().applyMatrix4(Ln),ta=new L,P=X=>ta.copy(X).applyMatrix4(vi),Y=[{x:mt.position.x,z:mt.position.z,hx:Q.width/2,hz:Q.length/2},{x:Gt.position.x,z:Gt.position.z,hx:.27,hz:.25},{x:k.position.x,z:k.position.z,hx:Wt.depth/2,hz:Wt.width/2},{x:st.position.x,z:st.position.z,hx:V.depth/2,hz:V.width/2},{x:lt.position.x,z:lt.position.z,hx:.35,hz:.16},{x:Ct.position.x,z:Ct.position.z,hx:.42,hz:.22}],et=new L;function nt(X,J,dt,Dt){const _t=P(et.set(dt,Dr.y,Dt)),xt=Re.child.radius;return Math.abs(_t.x)>e/2-xt-.05||Math.abs(_t.z)>n/2-xt-.06?!1:!Y.some(pt=>Math.abs(_t.x-pt.x)<pt.hx+xt&&Math.abs(_t.z-pt.z)<pt.hz+xt)}function K(X){const J=P(X);J.x=ne.clamp(J.x,-e/2+.16,e/2-.16),J.z=ne.clamp(J.z,-n/2+.16,n/2-.16);const dt=Math.min(i+.3,o(J.x)-.3);return J.y=ne.clamp(J.y,.25,Math.max(i-.25,dt)),X.copy(J).applyMatrix4(Ln)}function St(X){const J=X==="dusk";sn.intensity=J?9:7,rn.intensity=J?4:3,ae.visible=!J}return{room:a,bed:mt,mattress:At,pillow:Zt,quilt:ut,chair:st,desk:k,nightstand:Gt,bedSide:Pt,chairSide:.5,yaw:l,windows:U,glassM:E,toWorld:Ii,toLocal:X=>X.clone().applyMatrix4(vi),setTime:St,drapeQuilt:Ht,foldQuilt:vt,canWalk:nt,clampCamera:K,jumpV:3.6,setDoor:ie,get doorOpen(){return Nt},getTerrainHeight:()=>Dr.y,hatAnchor:Ii(Xt),sandalAnchor:Ii(Lt),entry:Ii(new L(H+.15,0,n/2-.8)),exit:Ii(new L(H,0,n/2-.3))}}const xo=["Root","Pelvis","Spine","Chest","Neck","Head","UpperArmL","ForearmL","HandL","UpperArmR","ForearmR","HandR","ThighL","ShinL","FootL","ThighR","ShinR","FootR"],Ka=new Ne,hy=new Ne,uy=new L(0,1,0),fy=new tn,dy=new L,Po={slope:.3136,offset:.791,cut:-.008};function py(s,t,e){return t>Po.slope*e+Po.offset+Po.cut||t>.72&&Math.hypot(s,e)>.165}class ou{constructor(t){this.model=t.scene,this.model.scale.setScalar(Re.child.modelScale),this.bones={},this.meshes=[],this.model.traverse(n=>{if(n.isBone&&(this.bones[n.name]=n),n.isSkinnedMesh&&n.name==="HairCrown"){this.crown=n,n.visible=!1,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;return}n.isSkinnedMesh&&(this.meshes.push(n),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1)});for(const n of xo)if(!this.bones[n])throw new Error("缺少骨骼 "+n);this.body=this.meshes.reduce((n,i)=>n.geometry.attributes.position.count>i.geometry.attributes.position.count?n:i),this.model.updateMatrixWorld(!0);const e=this.model.getWorldQuaternion(new Ne).invert();this.rest={};for(const n of xo){const i=this.bones[n],r=i.getWorldQuaternion(new Ne).premultiply(e);this.rest[n]={q:i.quaternion.clone(),p:i.position.clone(),s:i.scale.clone(),w:r,wi:r.clone().invert()}}this.restPos={};for(const n of xo)this.restPos[n]=this.bones[n].getWorldPosition(new L);this.clips=Object.fromEntries(t.animations.map(n=>[n.name,n])),this.splitHat(),this.buildSamples()}splitHat(){const t=this.body.geometry,e=t.attributes.position,n=t.index.array,i=[],r=[],o=new Set(this.crown?.userData.hide||[]);for(let a=0;a<n.length;a+=3){let l=0,c=0,h=0;for(let u=0;u<3;u++){const d=n[a+u];l+=e.getX(d),c+=e.getY(d),h+=e.getZ(d)}py(l/3,c/3,h/3)?i.push(n[a],n[a+1],n[a+2]):o.has(a/3)||r.push(n[a],n[a+1],n[a+2])}this.fullIndex=t.index,this.hatlessIndex=new Ie(new n.constructor(r),1),this.hatTris=i,this.bodyVerts=new Set(r)}setHat(t){this.body.geometry.setIndex(t?this.fullIndex:this.hatlessIndex),this.crown&&(this.crown.visible=!t)}buildSamples(){this.samples=[];for(const t of this.meshes){const e=t.geometry,n=e.attributes.skinIndex,i=e.attributes.skinWeight,r=Math.max(1,Math.floor(e.attributes.position.count/2500));for(let o=0;o<e.attributes.position.count;o+=r){let a=0,l=-1;for(let h=0;h<4;h++){const u=i.getComponent(o,h);u>l&&(l=u,a=n.getComponent(o,h))}const c=t===this.body&&!this.bodyVerts.has(o);this.samples.push({m:t,i:o,bone:t.skeleton.bones[a].name,hat:c})}}}points(t=null,e=!0){this.model.updateMatrixWorld(!0);for(const i of this.meshes)i.skeleton.update();const n=[];for(const i of this.samples){if(i.hat&&!e||t&&!t(i.bone))continue;const r=new L;i.m.getVertexPosition(i.i,r),i.m.localToWorld(r),r.bone=i.bone,n.push(r)}if(!e&&this.crown&&(!t||t("Head"))){const i=this.crown.geometry.attributes.position;this.crown.skeleton.update();for(let r=0;r<i.count;r+=23){const o=new L;this.crown.getVertexPosition(r,o),this.crown.localToWorld(o),o.bone="Head",n.push(o)}}return n}reset(){for(const t of xo){const e=this.bones[t],n=this.rest[t];e.quaternion.copy(n.q),e.position.copy(n.p),e.scale.copy(n.s)}}rot(t,e=0,n=0,i=0,r=0){if(!e&&!n&&!i&&!r)return;const o=this.rest[t];Ka.setFromEuler(fy.set(e,n,i,"YXZ")),r&&Ka.multiply(hy.setFromAxisAngle(uy,r));const a=o.wi.clone().multiply(Ka).multiply(o.w);this.bones[t].quaternion.multiply(a)}pelvisOffset(t,e,n){const i=Re.child.modelScale;this.bones.Pelvis.position.copy(this.rest.Pelvis.p).add(dy.set(t/i,e/i,n/i))}applyPose(t){if(this.reset(),!!t)for(const[e,n]of Object.entries(t))e==="offset"?this.pelvisOffset(...n):this.rot(e,n[0],n[1],n[2],n[3]||0)}bonePos(t,e=new L){return this.bones[t].getWorldPosition(e)}}function $n(s,t,e){const n={};for(const i of new Set([...Object.keys(s),...Object.keys(t)])){const r=s[i]||[0,0,0],o=t[i]||[0,0,0];n[i]=[r[0]+(o[0]-r[0])*e,r[1]+(o[1]-r[1])*e,r[2]+(o[2]-r[2])*e],(r[3]||o[3])&&(n[i][3]=(r[3]||0)+((o[3]||0)-(r[3]||0))*e)}return n}function Be(s,t,e=0,n=0,i=0){return s[t+"L"]=[e,n,i],s[t+"R"]=[e,-n,-i],s}const Qo=Re.child.modelScale,Ai=.1204*Qo,Wi=.1131*Qo,Bo=.305*Qo,ko=.072*Qo,rr=Math.PI*2,Ke=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),ee=(s,t,e)=>s+(t-s)*e,Mf=s=>ee(.6,.36,s),au=s=>ee(.34,.64,s);function Sf(s,t){const e=(Ai+Wi)*.996,n=Math.min(Math.max(Math.hypot(s,t),.07),e),i=Math.atan2(s,t),r=Math.acos(Math.min(1,Math.max(-1,(Ai*Ai+n*n-Wi*Wi)/(2*Ai*n)))),o=Math.acos(Math.min(1,Math.max(-1,(Ai*Ai+Wi*Wi-n*n)/(2*Ai*Wi)))),a=-(i+r),l=Math.PI-o;return{thigh:a,knee:l}}function bf(s,t,e,n,i,r=0){const{thigh:o,knee:a}=Sf(e,n),l=s.Pelvis?s.Pelvis[0]:0,c=t==="L"?1:-1;s["Thigh"+t]=[o-l,0,r*c],s["Shin"+t]=[a,0,0],s["Foot"+t]=[-(o+a)+i,0,-r*c]}function my(s,t,e,n){if(s<t){const f=s/t,p=e*(.5-f),x=(1-Ke(f/.18))*ee(-.14,-.08,n),g=Ke((f-ee(.62,.5,n))/ee(.38,.5,n));return{z:p,lift:g*ee(.008,.03,n),pitch:x+g*ee(.26,.6,n)}}const i=(s-t)/(1-t),r=e*(-.5+Ke(i)),o=Math.sin(Math.PI*Math.pow(i,.8))*.012+.006*(1-Ke(i/.3)),a=ee(.26,-.14,Ke((i-.1)/.85)),l=e*(-.5+Ke((i-.15)/.75))+.05*Math.sin(Math.PI*Ke((i-.35)/.65)),c=Math.sin(Math.PI*Math.min(1,i/.62)),h=Math.sin(Math.PI*Ke((i-.3)/.7)),u=.03*(1-Ke(i/.25))+Math.max(c*.105,h*.09),d=ee(.6,-.08,Ke((i-.35)/.6))+c*.25;return{z:ee(r,l,n),lift:ee(o,u,n),pitch:ee(a,d,n)}}function bl(s,t,e,n=0,i=null){const r={},o=n,a=Mf(o),l=t*a,c=e,h={},u={};for(const[R,w]of[["L",0],["R",.5]]){const S=my((s+w)%1,a,l,o);u[R]=S;const E=S.z*c,A=i?typeof i=="function"?i(R,E):i[R]:0;h[R]=Math.max(-.01,Math.min(.01,A))*.3}const d=Math.min(0,h.L,h.R),f=Math.cos((s-a*.5)*rr*2),p=(Ai+Wi)*.99;let x=0;for(const[R,w]of[["L",0],["R",.5]]){if((s+w)%1>=a)continue;const S=u[R].z*c;x=Math.max(x,Bo-ko-Math.sqrt(Math.max(0,p*p-S*S)))}const g=-Math.min(.018,Math.max(.002,x)),m=-.022*f,_=d+ee(g,-.026+m,o)*c,M=Math.cos((s-a*.5)*rr)*ee(.01,.006,o)*c;r.offset=[M,_,0];const y=Math.cos(s*rr)*ee(.07,.2,o)*c,b=ee(.045,.3,o)*c,T=Math.cos((s-a*.5)*rr)*ee(.02,.03,o)*c;r.Pelvis=[b*.45,-y*ee(1,.55,o),T],r.Spine=[b*.35,y*ee(.9,.6,o),-T*.6],r.Chest=[b*.2+f*.012*o*c,y*ee(.9,.85,o),-T*.4],r.Neck=[-b*.25,-y*.45,0],r.Head=[-b*.3-f*.02*o*c,-y*.4,0];for(const[R,w,S]of[["L",0,1],["R",.5,-1]]){const E=(s+w)%1,A=u[R],U=A.z*c,G=A.lift*c,H=A.pitch*c,B=Bo+_-ko-G-h[R];if(bf(r,R,U,B,H,.02*c),o>0&&E>=a){const j=(E-a)/(1-a),Z=o*c*Ke(j/.22)*(1-Ke((j-.72)/.28)),rt=ee(.5,-1.2,Ke((j-.08)/.62)),Mt=.35+1.13*Math.sin(Math.PI*Math.min(1,j*1.05+.08)),wt=r.Pelvis[0],$=r["Thigh"+R],it=r["Shin"+R],Tt=r["Foot"+R],Ft=ee($[0]+wt,rt,Z),Nt=ee(it[0],Math.min(1.48,Mt),Z);$[0]=Ft-wt,it[0]=Nt,Tt[0]=-(Ft+Nt)+H}const z=Math.cos(E*rr-ee(.35,.25,o)),F=ee(.31,.78,o)*c,q=ee(0,.05,o)*c;r["UpperArm"+R]=[z*F+q-b*ee(1,.2,o),0,ee(-.14,-.02,o)*S];const at=ee(.22+.04*-z,1.4+.12*-z,o);r["Forearm"+R]=[-ee(.1,at,c),0,-ee(0,.18,o)*S*c],r["Hand"+R]=[ee(.02,.05,o)*c,0,0]}return r}function gy(s,t,e=0){const n={},i=1-Ke(s/.12),r=Ke(s/.16),o=Ke(-t/4),a=r*(1-o*.55);n.offset=[0,.01*i,0],n.Pelvis=[ee(-.06,.08,r),0,0],n.Spine=[ee(-.06,.06,r)+e*.05,0,0],n.Chest=[ee(-.05,.02,r),0,0],n.Neck=[-.05,0,0],n.Head=[ee(-.12,-.04,o),0,0];const l=n.Pelvis[0];n.ThighL=[ee(-.05,-1.15,a)-l,0,.08*r],n.ShinL=[ee(.08,1.45,a),0,0],n.FootL=[ee(.55,.3,a),0,0],n.ThighR=[ee(.1,-.15,a)-l,0,-.08*r],n.ShinR=[ee(.08,1.25,a),0,0],n.FootR=[ee(.6,.45,a),0,0];const c=r*(1-o*.3);return n.UpperArmL=[ee(-.9,-.55,r),0,ee(.2,.62,c)],n.UpperArmR=[ee(-.9,-.25,r),0,-ee(.2,.7,c)],n.ForearmL=[-.75,0,.35*c],n.ForearmR=[-.6,0,-.4*c],n.HandL=[0,0,.1],n.HandR=[0,0,-.1],n}function xy(s){const t={},e=.075*s;t.offset=[0,-e,0],t.Pelvis=[.12*s,0,0],t.Spine=[.14*s,0,0],t.Chest=[.06*s,0,0],t.Neck=[-.1*s,0,0],t.Head=[-.1*s,0,0];for(const[n,i]of[["L",1],["R",-1]])bf(t,n,.01*s,Bo-e-ko,0,.05*s),t["UpperArm"+n]=[-.25*s,0,ee(-.12,.3,s)*i],t["Forearm"+n]=[-ee(.08,.45,s),0,0];return t}function _y(s,t,e){if(Math.abs(t)<.01&&Math.abs(e)<.01)return s;t=Math.max(-.02,Math.min(.02,t)),e=Math.max(-.02,Math.min(.02,e));const n=Math.min(0,t,e);s.offset=[0,n,0];for(const[i,r]of[["L",t],["R",e]]){const{thigh:o,knee:a}=Sf(0,Bo+n-ko-r);s["Thigh"+i]=[o,0,0],s["Shin"+i]=[a,0,0],s["Foot"+i]=[-(o+a),0,0]}return s}function Ho(s){const t=Math.sin(s*1.8);return{Spine:[t*.012,0,0],Chest:[t*.01,0,0],Head:[0,Math.sin(s*.37)*.12,0],UpperArmL:[0,0,-.12+t*.01],UpperArmR:[0,0,.12-t*.01],ForearmL:[-.08,0,0],ForearmR:[-.08,0,0]}}function vy(s,t=1){const e=Ho(s),n=Math.sin(s*1.6),i=7,r=Math.floor(s/i),o=s%i/i,a=Math.sin(r*12.9898)*43758.5453,l=a-Math.floor(a),c=l<.5?1:-1,h=Ke(Math.min(1,Math.max(0,(o-.15)/.15)))*(1-Ke(Math.min(1,Math.max(0,(o-.6)/.18)))),u=c*(.35+l*.25)*h*t,d=(l>.6?-.1:.06)*h*t;return e.Spine=[n*.018,u*.12,Math.sin(s*.5)*.012],e.Chest=[-n*.03,u*.2,0],e.Neck=[n*.01,u*.3,0],e.Head=[d+n*.01,u*.5+Math.sin(s*.37)*.05,c*.06*h*t],e.UpperArmL=[n*.015,0,-.12+n*.02],e.UpperArmR=[n*.015,0,.12-n*.02],e}const yy=5,My=14;function Za(s){return s.metalness=0,s.metalnessMap=null,s.roughness=.9,s.normalScale&&s.normalScale.set(.6,.6),s}class wl{static async create(t){const[e,n,i,r,o,a]=await Promise.all([Ro("straw_hat_boy_rigged"),Ro("character_barefoot_welded"),Ro("sandals_pair_opt"),Xa("straw_hat_boy_sleeping_basecolor.png"),Xa("straw_hat_boy_sleeping_normal.png",!1),Xa("straw_hat_boy_sleeping_rm.png",!1)]);return new wl(t,{shod:e,bare:n,sandals:i,sleepMap:r,sleepNormal:o,sleepRM:a})}constructor(t,e){this.scene=t,this.root=new ce,this.root.name="boy",this.pivot=new ce,this.root.add(this.pivot),t.add(this.root),this.shod=new ou(e.shod),this.bare=new ou(e.bare);for(const r of[this.shod,this.bare]){for(const o of r.meshes)Za(o.material);r.crown&&Za(r.crown.material),this.pivot.add(r.model)}this.rig=this.shod,this.bare.model.visible=!1,this.awakeMaterial=this.bare.body.material,this.sleepMaterial=this.awakeMaterial.clone(),this.sleepMaterial.name="sleepMaterial",this.sleepMaterial.map=e.sleepMap,this.sleepMaterial.normalMap=e.sleepNormal,this.sleepMaterial.roughnessMap=e.sleepRM,this.sleepMaterial.needsUpdate=!0,this.hatProp=this.makeHatProp(),t.add(this.hatProp),this.sandals=e.sandals.scene;const n=new kn().setFromObject(this.sandals),i=n.max.z-n.min.z;this.sandals.scale.setScalar(.19/i),this.sandals.traverse(r=>{r.isMesh&&(Za(r.material),r.castShadow=r.receiveShadow=!0)}),this.sandals.visible=!1,t.add(this.sandals),this.position=new L,this.yaw=0,this.speed=0,this.phase=0,this.gaitAmt=0,this.jog=0,this.locked=!1,this.pose={},this.override=null,this.onStep=null,this.time=0,this.stride=au(0),this.resetJump()}makeHatProp(){const t=this.shod.body.geometry,e=Re.child.modelScale,n=this.shod.hatTris,i=new Map,r=[],o=[],a=[],l=[];for(const x of n){let g=i.get(x);g===void 0&&(g=r.length/3,i.set(x,g),r.push(t.attributes.position.getX(x)*e,t.attributes.position.getY(x)*e,t.attributes.position.getZ(x)*e),o.push(t.attributes.normal.getX(x),t.attributes.normal.getY(x),t.attributes.normal.getZ(x)),a.push(t.attributes.uv.getX(x),t.attributes.uv.getY(x))),l.push(g)}const c=new De;c.setAttribute("position",new de(r,3)),c.setAttribute("normal",new de(o,3)),c.setAttribute("uv",new de(a,2)),c.setIndex(l),c.rotateX(Math.atan(Po.slope)),c.computeBoundingBox();const h=c.boundingBox,u=h.getCenter(new L);c.translate(-u.x,-h.min.y,-u.z);const d=this.shod.body.material.clone();d.side=Ce;const f=new Qt(c,d);f.castShadow=f.receiveShadow=!0;const p=new Qt(new Ko(.15*e,32).rotateX(Math.PI/2),new ke({color:9071168,roughness:1,side:Ce}));return p.position.y=.012,f.add(p),f.visible=!1,f}setBarefoot(t){const e=t?this.bare:this.shod;e!==this.rig&&(this.rig.model.visible=!1,e.model.visible=!0,this.rig=e,this.rig.applyPose(this.pose))}setHatWorn(t){this.bare.setHat(t),this.shod.setHat(t),this.hatOn=t,this.rig&&this.pose&&this.rig.applyPose(this.pose)}setEyesClosed(t){this.bare.body.material=t?this.sleepMaterial:this.awakeMaterial}get hatWorn(){return this.hatOn!==!1}setPose(t){this.pose=t,this.rig.applyPose(t)}place(t,e,n,i=this.yaw){this.position.set(t,e,n),this.yaw=i,this.resetJump(),this.root.position.copy(this.position),this.root.rotation.set(0,i,0),this.pivot.position.set(0,0,0),this.pivot.rotation.set(0,0,0),this.root.updateMatrixWorld(!0)}jump(){this.locked||(this.jumpBuffer=.1)}get airborne(){return this.air}resetJump(){this.air=!1,this.vy=0,this.airT=0,this.landT=1,this.jumpBuffer=0,this.coyote=.1,this.airBlend=0,this.groundY=this.position.y,this.takeoff=this.position.y}update(t,e,n,i){if(this.time+=t,this.locked)return;const r=Math.min(1,e.length()),o=r>.05?i?2.05:.95*Math.max(.5,Math.min(1,r/.6)):0;if(this.air?o?this.speed+=(Math.max(o,1.3)-this.speed)*(1-Math.exp(-t*5)):this.speed*=Math.exp(-t*4):(this.speed+=(o-this.speed)*(1-Math.exp(-t*(o>this.speed?7:9))),this.speed<.02&&!o&&(this.speed=0)),o){let g=Math.atan2(e.x,e.z)-this.yaw;g=Math.atan2(Math.sin(g),Math.cos(g)),this.yaw+=g*(1-Math.exp(-t*(this.air?5:11)))}const a=i&&o?1:0;this.air||(this.jog+=(a-this.jog)*(1-Math.exp(-t*(a?6:5)))),this.stride=au(this.jog);const l=this.speed*t;if(l>0){const{x,z:g}=this.position;let m=0;const _=n.slideAround?.(x,g,x+Math.sin(this.yaw)*l,g+Math.cos(this.yaw)*l);_&&(this.air&&n.canAir?n.canAir(x,g,_[0],_[1],this.position.y,this.takeoff):n.canWalk(x,g,_[0],_[1]))&&(m=l,this.position.x=_[0],this.position.z=_[1]);for(const M of m?[]:[0,.5,-.5,1,-1,1.35,-1.35]){const v=l*Math.cos(M*.6),y=Math.sin(this.yaw+M),b=Math.cos(this.yaw+M),T=x+y*v,R=g+b*v;if(this.air&&n.canAir?n.canAir(x,g,T,R,this.position.y,this.takeoff):n.canWalk(x,g,T,R)&&(!this.air||n.getTerrainHeight(T,R)<this.position.y+.12)){m=v,this.position.x=T,this.position.z=R;break}}if(this.blocked=m===0,this.blocked&&(this.speed*=.8),!this.air){const M=this.phase;this.phase=(this.phase+m/this.stride)%1,(M<.5&&this.phase>=.5||this.phase<M)&&this.onStep?.(this.phase<M?"L":"R")}}let c=n.getTerrainHeight(this.position.x,this.position.z);if(n.surfaceAt){const x=n.surfaceAt(this.position.x,this.position.z);Math.abs(x-c)<.3&&(c+=(x-c)*(1-ne.smoothstep(this.speed,.1,.6)))}this.groundY=c,this.jumpBuffer>0&&this.coyote>0&&!this.override&&(this.air=!0,this.vy=n.jumpV||yy,this.airT=0,this.jumpBuffer=0,this.coyote=0,this.takeoff=this.position.y,this.onJump?.()),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.air&&n.canAir&&c<this.position.y-.3&&(this.air=!0,this.vy=0,this.airT=.15,this.coyote=.1,this.takeoff=this.position.y),this.air?(this.airT+=t,this.coyote=Math.max(0,this.coyote-t),this.vy-=My*t,this.position.y+=this.vy*t,(this.vy<=0||this.position.y<c-.05)&&this.position.y<=c&&(this.position.y=c,this.air=!1,this.vy=0,this.landT=0,this.coyote=.1,n.onLanded?.(this.position.x,this.position.z,this.takeoff),this.onLand?.())):(this.coyote=.1,this.landT+=t,n.onGround?.(this.position.x,this.position.z),this.position.y+=(c-this.position.y)*Math.min(1,t*18),Math.abs(c-this.position.y)>.5&&(this.position.y=c)),this.root.position.copy(this.position),this.root.rotation.set(0,this.yaw,0),this.gaitAmt+=((this.speed>.05?Math.min(1,this.speed/.7):0)-this.gaitAmt)*(1-Math.exp(-t*8));const h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=n.surfaceAt||n.getTerrainHeight,f=(x,g)=>{const m=x==="L"?.07:-.07,_=d(this.position.x+h*g+u*m,this.position.z+u*g-h*m);return ne.clamp(_-this.position.y,-.05,.05)};this.idleT=this.speed>.05||this.override||this.air?0:(this.idleT||0)+t,this.lookAmt=(this.lookAmt||0)+((this.idleT>1.2?1:0)-(this.lookAmt||0))*Math.min(1,t*3);let p=_y(vy(this.time,this.lookAmt),this.air?0:f("L",0),this.air?0:f("R",0));if(this.gaitAmt>.01&&(p=$n(p,bl(this.phase,this.stride,this.gaitAmt,this.jog,this.air?null:f),Math.min(1,this.gaitAmt*2))),this.air&&(this.lastAir=gy(this.airT,this.vy,this.gaitAmt)),this.airBlend+=((this.air?1:0)-this.airBlend)*(1-Math.exp(-t*(this.air?22:16))),this.lastAir&&this.airBlend>.01&&(p=$n(p,this.lastAir,this.airBlend)),!this.air&&this.landT<.3){const x=this.landT/.3,g=Math.sin(Math.min(1,x*3.5)*Math.PI/2)*(1-ne.smoothstep(x,.25,1));p=$n(p,xy(g),Math.min(1,g*1.4)*(1-this.gaitAmt*.45))}this.override&&(p=this.override(p,t)||p),this.setPose(p)}}class Sy{constructor(t,e){this.camera=t,this.yaw=0,this.pitch=.32,this.dist=4.2,this.target=new L,this.fixed=null,this.clamp=null;let n=null;e.addEventListener("pointerdown",r=>{if(n)return;const o=r.pointerType==="touch";if(!(o&&r.clientX<innerWidth*.5)&&(n={x:r.clientX,y:r.clientY,id:r.pointerId,k:o?1.2:1},o)){r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}}}),window.addEventListener("pointermove",r=>{!n||r.pointerId!==n.id||this.blockDrag||(this.yaw-=(r.clientX-n.x)*.006*n.k,this.pitch=ne.clamp(this.pitch+(r.clientY-n.y)*.005*n.k,-.1,1.35),n.x=r.clientX,n.y=r.clientY)});const i=r=>{n&&r.pointerId===n.id&&(n=null)};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),e.addEventListener("wheel",r=>{r.preventDefault(),this.dist=ne.clamp(this.dist*(1+Math.sign(r.deltaY)*.1),1.4,14)},{passive:!1})}follow(t,e,n=!1){if(this.fixed){this.camera.position.copy(this.fixed.pos),this.camera.lookAt(this.fixed.look);return}const i=n?1:1-Math.exp(-e*8);this.target.lerp(t,i);const r=(c,h)=>{const u=Math.cos(h);return new L(Math.sin(c)*u,Math.sin(h),Math.cos(c)*u)};let o=r(this.yaw,this.pitch),a=this.dist;if(this.occlude){const c=new L,h=x=>{for(let g=.05;g<this.dist+.08;g+=.08)if(c.copy(this.target).addScaledVector(x,Math.min(g,this.dist)),this.occlude(c,this.target))return Math.max(0,g-.2);return this.dist};a=h(o);const u=Math.min(1.8,this.dist);let d=0,f=0;if(a<u){let x=a;const g=[];for(const m of[.35,.7,1.05,1.4,1.8])for(const _ of[1,-1])g.push([m*_,0],[m*_,.3]);for(const m of[.3,.6,.9,1.1])g.push([0,m]);g.sort((m,_)=>Math.abs(m[0])+m[1]*1.2-Math.abs(_[0])-_[1]*1.2);for(const[m,_]of g){const M=h(r(this.yaw+m,Math.min(1.4,this.pitch+_)));if(M>x+.25&&(x=M,d=m,f=_,M>=u))break}}const p=this.avoid||(this.avoid={y:0,p:0});if(n)p.y=d,p.p=f;else{const x=1-Math.exp(-e*6);p.y+=(d-p.y)*x,p.p+=(f-p.p)*x}if((p.y||p.p)&&(o=r(this.yaw+p.y,Math.min(1.4,this.pitch+p.p)),a=h(o),a<.4&&(d!==p.y||f!==p.p))){const x=r(this.yaw+d,Math.min(1.4,this.pitch+f)),g=h(x);g>a&&(p.y=d,p.p=f,o=x,a=g)}}else this.avoid&&(this.avoid.y=this.avoid.p=0);n||this.cur==null||a<this.cur?this.cur=a:this.cur+=(a-this.cur)*Math.min(1,e*3);const l=o.multiplyScalar(Math.max(this.cur,.01)).add(this.target);if(this.clamp){const c=l.clone();this.clamp(l),this.occlude&&this.occlude(l,this.target)&&l.copy(c)}this.camera.position.copy(l),this.camera.lookAt(this.target)}forward(){return new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}}const by=Re.child.modelScale,_o=Math.PI/180,Qe=(s,t,e)=>new L(s,t,e),Fe=(s,t,e)=>s+(t-s)*e,Us=s=>Math.min(1,Math.max(0,s)),wf=s=>(s=Us(s),s*s*(3-2*s)),Me={Pelvis:Qe(0,.305,-.01),Spine:Qe(0,.39,-.008),Chest:Qe(0,.485,-.005),UpperArmR:Qe(-.095,.56,-.01),ForearmR:Qe(-.138,.455,-.016),HandR:Qe(-.16,.36,-.006),ThighR:Qe(-.062,.305,-.012),ShinR:Qe(-.065,.185,-.022),FootR:Qe(-.07,.072,-.024)};for(const s of Object.keys(Me))Me[s].multiplyScalar(by),s.endsWith("R")&&(Me[s.slice(0,-1)+"L"]=Qe(-Me[s].x,Me[s].y,Me[s].z));const $a=s=>new Ne().setFromEuler(new tn(s[0],s[1],s[2],"YXZ")),Hi=s=>{const t=new tn().setFromQuaternion(s,"YXZ");return[t.x,t.y,t.z]};function cu(s,t){const e=s.clone().normalize();let n=t.clone().addScaledVector(e,-t.dot(e));n.lengthSq()<1e-8&&(n=Qe(1,0,0).addScaledVector(e,-e.x)),n.normalize();const i=new L().crossVectors(n,e);return new Ne().setFromRotationMatrix(new $t().makeBasis(n,e,i))}function lu(s,t,e,n){return cu(e,n).multiply(cu(s,t).invert())}function hu(s,t,e,n,i,r,o,a=null){const l=s.distanceTo(t),c=t.distanceTo(e),h=i.clone().sub(n),u=ne.clamp(h.length(),Math.abs(l-c)+.01,(l+c)*.995),d=h.normalize(),f=(l*l-c*c+u*u)/(2*u),p=Math.sqrt(Math.max(0,l*l-f*f)),x=r.clone().addScaledVector(d,-r.dot(d)).normalize(),g=n.clone().addScaledVector(d,f).addScaledVector(x,p),m=n.clone().addScaledVector(d,u),_=new L().crossVectors(d,x).normalize(),M=t.clone().sub(s).normalize(),v=e.clone().sub(t).normalize(),y=new L().crossVectors(M,o).normalize();let b=lu(M,y,g.clone().sub(n),_),T=lu(v,y,m.clone().sub(g),_);if(a){const R=(w,S,E)=>new Ne().setFromUnitVectors(w.clone().applyQuaternion(E),S.clone().normalize()).multiply(E);b=R(M,g.clone().sub(n),a),T=R(v,m.clone().sub(g),b)}return{q1:b,q2:T,mid:g,end:m}}const vo=[{p:0,knee:8,coil:10,lean:4,dip:2,spread:.02,stride:.03,r:[-.25,.42,-.05],l:[.22,.42,.05]},{p:.25,knee:13,coil:19,lean:7,dip:4,spread:.03,stride:.05,r:[-.28,.44,-.1],l:[.21,.47,.15]},{p:.5,knee:28,coil:42,lean:14,dip:9,spread:.05,stride:.08,r:[-.3,.46,-.2],l:[.14,.52,.27]},{p:.85,knee:62,coil:67,lean:26,dip:18,spread:.08,stride:.1,r:[-.3,.47,-.27],l:[.1,.54,.33]},{p:1,knee:66,coil:72,lean:28,dip:20,spread:.085,stride:.1,r:[-.29,.47,-.29],l:[.09,.54,.34]}];function Tl(s){const t=Us(s);let e=0;for(;e<vo.length-2&&t>vo[e+1].p;)e++;const n=vo[e],i=vo[e+1],r=Us((t-n.p)/(i.p-n.p)),o={};for(const a of Object.keys(n))o[a]=Array.isArray(n[a])?n[a].map((l,c)=>Fe(l,i[a][c],r)):Fe(n[a],i[a],r);return o}function El(s){const t={},e=s.coil*_o,n=s.lean*_o,i=s.dip*_o,r=Me.ThighL.distanceTo(Me.ShinL),o=Me.ShinL.distanceTo(Me.FootL),a=s.knee*_o,l=Math.sqrt(r*r+o*o+2*r*o*Math.cos(a)),c=Me.ThighL.distanceTo(Me.FootL),h=Math.max(0,c-Math.sqrt(Math.max(.01,l*l-s.stride*s.stride-s.spread*s.spread))),u=Qe(s.shiftX||0,-h,s.shiftZ||0);t.offset=u.toArray();const d=[n*.3,-e*.35,0],f=[n*.4,-e*.35,i*.55],p=[n*.3,-e*.3,i*.45];t.Pelvis=d,t.Spine=f,t.Chest=p;const x=$a(d),g=x.clone().multiply($a(f)),m=g.clone().multiply($a(p)),_=Me.Pelvis.clone().add(u),M=Me.Spine.clone().sub(Me.Pelvis).applyQuaternion(x).add(_),v=Me.Chest.clone().sub(Me.Spine).applyQuaternion(g).add(M),y=new Ne().setFromEuler(new tn(.06,0,0,"YXZ")),b=m.clone().invert().multiply(y),T=new Ne().slerp(b,.45);t.Neck=Hi(T),t.Head=Hi(T.clone().invert().multiply(b));for(const[R,w]of[["L",1],["R",-1]]){const S=Me["Thigh"+R].clone().sub(Me.Pelvis).applyQuaternion(x).add(_),E=Me["Foot"+R].clone();E.x+=w*s.spread,E.z+=w*s.stride,R==="R"&&s.heel&&(E.y+=s.heel);const A=Qe(w*.2,0,1),U=hu(Me["Thigh"+R],Me["Shin"+R],Me["Foot"+R],S,E,A,Qe(0,0,1));t["Thigh"+R]=Hi(x.clone().invert().multiply(U.q1)),t["Shin"+R]=Hi(U.q1.clone().invert().multiply(U.q2));const G=new Ne().setFromEuler(new tn(R==="R"&&s.heel?s.heel*8:0,w*.1,0,"YXZ"));t["Foot"+R]=Hi(U.q2.clone().invert().multiply(G))}for(const[R,w,S,E]of[["R",-1,s.r,s.rp||[-.7,.1,-.7]],["L",1,s.l,s.lp||[.5,-1,-.2]]]){const A=Me["UpperArm"+R].clone().sub(Me.Chest).applyQuaternion(m).add(v),U=Qe(S[0],S[1]-h*(s.armDrop??.6),S[2]),G=hu(Me["UpperArm"+R],Me["Forearm"+R],Me["Hand"+R],A,U,Qe(...E),Qe(0,0,-1),m);t["UpperArm"+R]=Hi(m.clone().invert().multiply(G.q1)),t["Forearm"+R]=Hi(G.q1.clone().invert().multiply(G.q2))}return t.HandR=s.handR||[0,0,0],t.HandL=[-.1,0,0],t}function uu(s,t=0){const e=Tl(s);e.shiftZ=-.03*Us(s),e.handR=[-.2-.12*s,-.8,.1];const n=wf((s-.65)/.3);if(n>0){const i=Math.sin(t*38)*.004*n,r=Math.sin(t*29+1)*.003*n;e.r=[e.r[0]+i,e.r[1]+r,e.r[2]],e.coil+=Math.sin(t*31)*.6*n}return El(e)}function fu(s){const t=Us(s),e=Tl(s);return e.coil=Fe(2,-8,t),e.knee=Fe(10,34,t),e.lean=Fe(6,18,t),e.dip=Fe(2,12,t),e.shiftZ=Fe(.01,.05,t),e.r=[Fe(-.26,-.3,t),Fe(.44,.46,t),Fe(.12,.16,t)],e.rp=[-.3,-1,-.3],e.l=[.26,.48,Fe(.08,-.02,t)],e.handR=[.1,-.6,0],e.heel=.01*t,El(e)}function du(s){const t=Us(s),e=Tl(s),n=wf((t-.1)/.8);return e.coil=-Fe(6,45,n),e.knee=Fe(10,30,n),e.lean=Fe(6,20,n),e.dip=Fe(0,-6,n),e.shiftZ=Fe(.01,.07,n),e.r=[Fe(-.14,.16,n),Fe(.46,.5,n),Fe(.24,.3,n)],e.rp=[-.4,-1,.2],e.l=[Fe(.24,.24,n),Fe(.42,.44,n),Fe(.04,-.12,n)],e.handR=[Fe(.35,.25,n),0,0],e.heel=.025*n,El(e)}const pu={diameter:.055,thickness:.016};function wy(){const s=new Pn(1,28,16),t=s.attributes.position,e=new Float32Array(t.count*3),n=new zt(10128508),i=new zt(7694944),r=new zt(12102554),o=new zt;for(let l=0;l<t.count;l++){const c=t.getX(l),h=t.getY(l),u=t.getZ(l),d=Math.atan2(u,c),f=1+.07*Math.sin(d*2+.4)+.04*Math.sin(d*3+1.7),p=Math.sign(h)*Math.pow(Math.abs(h),.8),x=pu.diameter/2;t.setXYZ(l,c*x*f,p*pu.thickness/2+8e-4*c,u*x*.84*f);const g=.5+.5*Math.sin(c*9.1+u*7.3+h*5)*Math.sin(u*13-c*4);o.copy(i).lerp(n,.55+.45*g).lerp(r,Math.max(0,h)*.25),e.set([o.r,o.g,o.b],l*3)}s.setAttribute("color",new Ie(e,3)),s.computeVertexNormals();const a=new Qt(s,new ke({vertexColors:!0,roughness:.55,metalness:0}));return a.castShadow=!0,a.receiveShadow=!0,a}const yo=9.8;function Ty(s,t){const e=4.5+s*13.5,n=-.06+t*.34;return{speed:e,lift:n}}const mu=[.72,.9],Kc=s=>s>=mu[0]&&s<=mu[1];function Ey(s,t,e,n,i,r,o=0){const{speed:a,lift:l}=Ty(e,n),c=s.clone(),h=t.clone().multiplyScalar(a);h.y=a*l;const u=m=>(m+Math.sqrt(m*m+2*yo*s.y))/yo;if(o>0&&u(h.y)*a<o){const m=o/a;h.y=(.5*yo*m*m-s.y)/m}const d=[c.clone()],f=[],p=1/120;let x=0,g=0;for(;g<8;){if(h.y-=yo*p,c.addScaledVector(h,p),g+=p,c.y<=0){if(c.y=0,!i(c.x,c.z)){r?.("land",c.clone(),g,0);break}const m=Math.hypot(h.x,h.z),_=Math.atan2(-h.y,m),M=x===0&&o>0?Math.min(_,.22+n*.3):_,v=ne.clamp(1-(M-.14)/.5,0,1);if(m<3.8||v<=.02||x>=16||x===0&&e<.15){r?.("sink",c.clone(),g,m);break}x++,f.push(c.clone()),r?.("skip",c.clone(),g,m);const y=1-Math.min(1,Math.abs(n-.2)/.6),b=.55+.17*v+.12*y+(Kc(e)?.035:0);h.x*=b,h.z*=b,h.y=.5+m*.09*(.6+.4*v)}d.push(c.clone())}return{path:d,hits:f,skips:x,time:g}}const Vo=s=>1-Math.pow(1-ne.clamp(s,0,1),3);function Ay(){return new en({uniforms:{uA:{value:0},uC:{value:new zt(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uA; uniform vec3 uC; varying vec2 vP;
      void main(){ float r=length(vP);
        float crest = smoothstep(.86,.95,r)*(1.-smoothstep(.95,1.,r));
        float trough = smoothstep(.7,.86,r)*(1.-smoothstep(.86,.92,r));
        vec3 c = mix(vec3(.1,.3,.45), uC, crest/(crest+trough+1e-4));
        gl_FragColor=vec4(c, (crest*.95 + trough*.25)*uA);
        #include <colorspace_fragment>
      }`})}function Ry(){return new en({uniforms:{uA:{value:0},uS:{value:Math.random()*10},uC:{value:new zt(.85,.97,1)}},transparent:!0,depthWrite:!1,side:Ce,vertexShader:`uniform float uS; varying vec2 vUv; void main(){ vUv=uv; vec3 p=position;
      float a=uv.x*6.2832; float sp=.6+.4*sin(a*9.+uS)*sin(a*5.+uS*2.);
      p.y*=mix(1., sp, uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA, uS; uniform vec3 uC; varying vec2 vUv;
      void main(){ float a=vUv.x*6.2832;
        float streak=.55+.45*sin(a*23.+uS);
        float al = (1.-vUv.y*.75)*streak*smoothstep(0.,.1,vUv.y);
        gl_FragColor=vec4(mix(uC, vec3(1.), vUv.y), al*uA);
        #include <colorspace_fragment>
      }`})}class Cy{constructor(t){this.scene=t,this.items=[],this.tex=Ir(),this.ringGeo=new Ar(.68,1,72).rotateX(-Math.PI/2),this.dropGeo=new Pn(.02,8,6),this.dropMat=new ke({color:14217471,emissive:8368328,emissiveIntensity:.6,roughness:.05,metalness:.2,transparent:!0,opacity:.85}),this.crownGeo=new $e(1,.5,1,48,4,!0).translate(0,.5,0),this.foamGeo=new hn(1,1).rotateX(-Math.PI/2),this.colGeo=new $e(.35,1,1,24,4,!0).translate(0,.5,0),this.tint=new zt(1,1,1)}add(t,e,n,i=0,r=!1){return t.visible=!1,this.scene.add(t),this.items.push({o:t,t:-i,life:e,f:n,keep:r}),t}ring(t,e,n=0,i=2,r=1){const o=new Qt(this.ringGeo,Ay());o.material.uniforms.uC.value.copy(this.tint),o.position.set(t.x,.02,t.z),o.renderOrder=3,this.add(o,i,a=>{const l=.1+e*(1-Math.pow(1-a,2.2));o.scale.set(l,1,l),o.material.uniforms.uA.value=r*Math.pow(1-a,1.3)*Math.min(1,a*10)},n)}crown(t,e,n,i,r,o=0,a=this.crownGeo){const l=new Qt(a,Ry());l.material.uniforms.uC.value.copy(this.tint).multiply(new zt(.75,.92,1)),l.position.set(t.x,0,t.z),l.renderOrder=4,this.add(l,r,c=>{const h=e+(n-e)*Vo(c);l.scale.set(h,i*Math.sin(Math.min(1,c*1.15)*Math.PI)+.001,h),l.material.uniforms.uA.value=.85*(1-c*c)},o)}drops(t,e,n,i,r,o,a=.9,l=1){const c=new Xn(this.dropGeo,this.dropMat,e);c.frustumCulled=!1;const h=Array.from({length:e},()=>{const d=Math.random()*Math.PI*2,f=n*(.3+Math.random());return{v:new L(Math.cos(d)*f+r.x*o*Math.random(),i*(.5+Math.random()*.8),Math.sin(d)*f+r.z*o*Math.random()),s:l*(.5+Math.random())}}),u=new $t;this.add(c,a,d=>{const f=d*a;h.forEach((p,x)=>{const g=p.v.y*f-4.9*f*f,m=g<0?0:p.s*(1-d*d);u.makeScale(m,m*1.5,m).setPosition(t.x+p.v.x*f,Math.max(0,g),t.z+p.v.z*f),c.setMatrixAt(x,u)}),c.instanceMatrix.needsUpdate=!0},0,!0)}mist(t,e,n){const i=new gi(new Li({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1,opacity:0}));i.position.set(t.x,.15,t.z),this.add(i,n,r=>{i.scale.setScalar(e*(.5+r)),i.position.y=.12+r*.25,i.material.opacity=.45*(1-r)})}splash(t,e,n){const i=1.05+e*.9;this.drops(t,Math.round(22+e*20),.8*i,1.7*i,n,1*e,.7),this.drops(t,10,.35*i,2.2*i,n,.4,.8,.8),this.crown(t,.08,.42*i,.38*i,.5),this.crown(t,.05,.26*i,.55*i,.42,.03),this.crown(t,.12,.6*i,.18*i,.6,.06),this.mist(t,.8*i,.6);const r=new Qt(this.foamGeo,new Rn({map:this.tex,color:this.tint,transparent:!0,depthWrite:!1}));r.position.set(t.x,.015,t.z),r.renderOrder=2,this.add(r,1.6,o=>{const a=(.5+.9*Vo(o))*i;r.scale.set(a,1,a),r.material.opacity=.9*(1-o)});for(let o=0;o<4;o++)this.ring(t,(1.5-o*.25)*i,o*.16,2.2-o*.2,1-o*.15)}plume(t){this.splash(t,1.1,new L),this.crown(t,.12,.16,1,.8,.08,this.colGeo),this.crown(t,.07,.1,1.3,.7,.12,this.colGeo),this.drops(t,30,.45,3.8,new L,0,1.2,1.1),this.mist(t,1.3,.9);for(let e=0;e<3;e++)this.ring(t,2.4-e*.4,.3+e*.25,2.6)}update(t){this.items=this.items.filter(e=>{if(e.t+=t,e.t<0)return e.o.visible=!1,!0;e.o.visible=!0;const n=e.t/e.life;return n>=1?(this.scene.remove(e.o),e.keep?e.o.dispose():e.o.material.dispose(),!1):(e.f(n),!0)})}clear(){this.update(100)}}function Py(s){return s>=10?`${s} 跳 · 绝佳！`:s>=6?`${s} 跳 · 漂亮！`:s>=3?`${s} 跳！`:`${s} 跳`}class Ly{constructor({scene:t,boy:e,island:n,hud:i,audio:r}){Object.assign(this,{scene:t,boy:e,island:n,hud:i,audio:r}),this.state="idle",this.power=0,this.angle=.2,this.aimYaw=0,this.best=Number(localStorage.getItem("island.best")||0),this.fx=new Cy(t),this.stone=wy(),this.stone.visible=!1,t.add(this.stone),this.glint=new gi(new Li({map:Ir(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,blending:yn,toneMapped:!1})),this.glint.scale.setScalar(.11),this.glint.visible=!1,t.add(this.glint),this.trailN=6;const o=new $e(1,1,1,6,1,!0).translate(0,.5,0);this.trail=new Xn(o,new Rn({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:yn,toneMapped:!1,side:Ce}),this.trailN),this.trail.frustumCulled=!1,this.trail.visible=!1,t.add(this.trail),this.arcN=18,this.arc=new Xn(new Pn(.028,10,8),new Rn({color:16773296,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),this.arcN);const a=new en({uniforms:{uC:{value:new zt(16762976)},uA:{value:.5}},transparent:!0,depthWrite:!1,blending:yn,vertexShader:"varying vec2 vU; void main(){ vU=uv; vec4 c=modelViewMatrix*instanceMatrix*vec4(0,0,0,1); float s=length(instanceMatrix[0].xyz); c.xy+=position.xy*s; gl_Position=projectionMatrix*c; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float r=length(vU-.5)*2.; float a=pow(max(0.,1.-r),2.)*uA; gl_FragColor=vec4(uC*a,a); }"});this.arcGlow=new Xn(new hn(.2,.2),a,this.arcN);for(const h of[this.arc,this.arcGlow])h.frustumCulled=!1,h.visible=!1,h.renderOrder=6,t.add(h);this.marker=new ce;const l=new Rn({color:16769162,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1});this.marker.add(new Qt(new Ar(.3,.38,48).rotateX(-Math.PI/2),l)),this.marker.add(new Qt(new Ar(.1,.15,32).rotateX(-Math.PI/2),l)),this.markerGlow=new Qt(new hn(1.2,1.2).rotateX(-Math.PI/2),new Rn({map:this.fx.tex,color:16762976,transparent:!0,opacity:.5,depthWrite:!1,blending:yn})),this.marker.add(this.markerGlow),this.marker.visible=!1,t.add(this.marker);const c=n.pierRect;this.pierEnd=c.z1+.35,this.isWater=(h,u)=>n.terrain.at(h,u)<-.01&&!(Math.abs(h)<1.75&&u>c.z0-.1&&u<this.pierEnd),this.forced=!1,i.setBest(this.best)}onPier(){const t=this.boy.position;return this.island.onPier(t.x,t.z)&&t.z>this.pierEnd-4.5}zone(){const t=this.boy.position;if(this.onPier())return new L(0,0,1);if(this.island.onPier(t.x,t.z))return this.forced?new L(0,0,1):null;const e=this.island.seaDirection(t.x,t.z);if(e)return e;if(this.forced){const n=new L(t.x,0,t.z);return n.lengthSq()>.01?n.normalize():new L(0,0,1)}return null}get busy(){return this.state!=="idle"}begin(){if(this.state!=="idle"||this.boy.locked)return!1;const t=this.zone();return t?(this.pier=this.island.onPier(this.boy.position.x,this.boy.position.z),this.baseYaw=Math.atan2(t.x,t.z),this.aimYaw=0,this.angle=.2,this.state="charge",this.t=0,this.power=0,this.boy.yaw=this.baseYaw,this.boy.speed=0,this.boy.override=e=>this.poseFor(e),!0):!1}dir(){const t=this.baseYaw+this.aimYaw;return new L(Math.sin(t),0,Math.cos(t))}origin(){const t=this.dir(),e=new L(-t.z,0,t.x);return this.boy.position.clone().addScaledVector(t,.3).addScaledVector(e,.15).add(new L(0,.55,0))}minDist(t,e){let n=0;for(let i=0;i<14;i+=.1){const r=t.x+e.x*i,o=t.z+e.z*i;if(!this.isWater(r,o))n=i;else if(i>n+1.2)break}if(this.pier){const i=(this.pierEnd+1.8-t.z)/Math.max(.5,e.z);return Math.max(i,n+1.5)}return n>0?n+1:0}run(t){const e=this.origin(),n=this.dir();return Ey(e,n,this.power,this.angle,this.isWater,t,this.minDist(e,n))}poseFor(t){const e=this.power;if(this.state==="charge")return $n(t,uu(e,this.t),Vo(this.t*6));if(this.state==="throw"){const n=ne.clamp(this.t/this.throwTime,0,1);return $n(uu(e,0),fu(e),n*n*(3-2*n))}if(this.state==="fly"){const n=$n(fu(e),du(e),Vo(this.t/.1));return $n(n,t,ne.smoothstep(this.t,.55,1.3))}return this.state==="done"&&this.sim.time<1.3?$n(du(e),t,ne.smoothstep(this.sim.time+this.t,.55,1.3)):t}get throwTime(){return .16-.07*this.power}holdStone(){const t=this.boy.rig.bones.HandR;this.stone.parent!==t&&t.add(this.stone);const e=Re.child.modelScale;this.stone.scale.setScalar(1/e),this.stone.position.set(-.023,.085,.012),this.stone.rotation.set(0,.3,Math.PI/2),this.stone.visible=!0}freeStone(){this.stone.parent!==this.scene&&this.scene.add(this.stone),this.stone.scale.setScalar(1)}showArc(t){this.arc.visible=this.arcGlow.visible=t,t||(this.marker.visible=!1)}preview(){const t=this.run(),e=t.hits[0];let n=t.path.length-1;e&&(n=t.path.findIndex((a,l)=>l>0&&a.y<=1e-4)),n<1&&(n=t.path.length-1);const i=new $t,r=Kc(this.power);this.arc.material.color.set(r?16774856:16769696),this.arcGlow.material.uniforms.uC.value.set(r?16756800:16767120),this.arcGlow.material.uniforms.uA.value=r?.9:.6;const o=this.t*2.5%1;for(let a=0;a<this.arcN;a++){const l=(a+o)/this.arcN,c=l*n,h=Math.floor(c),u=t.path[h].clone().lerp(t.path[Math.min(n,h+1)],c-h),d=.8+l*1.1;i.makeScale(d,d,d).setPosition(u),this.arc.setMatrixAt(a,i),this.arcGlow.setMatrixAt(a,i)}this.arc.instanceMatrix.needsUpdate=this.arcGlow.instanceMatrix.needsUpdate=!0,this.showArc(!0),this.marker.visible=!!e,e&&(this.marker.position.set(e.x,.03,e.z),this.marker.scale.setScalar(1+Math.sin(this.t*8)*.12))}nudgeAim(t,e){if(this.state!=="charge")return;const n=this.pier?.45:.8;this.aimYaw=ne.clamp(this.aimYaw+t,-n,n),this.angle=ne.clamp(this.angle+e,0,1),this.boy.yaw=this.baseYaw+this.aimYaw}release(){this.state==="charge"&&(this.power=Math.max(.08,this.power),this.state="throw",this.t=0,this.showArc(!1),this.hud.setCharge(null))}launch(){this.events=[],this.flyDir=this.dir(),this.sim=this.run((e,n,i,r)=>this.events.push({type:e,p:n,t:i,s:r})),this.state="fly",this.t=0,this.count=0,this.boy.root.updateMatrixWorld(!0),this.handOff=this.stone.parent!==this.scene?this.stone.getWorldPosition(new L).sub(this.sim.path[0]):new L,this.freeStone(),this.stone.position.copy(this.sim.path[0]).add(this.handOff),this.glint.position.copy(this.stone.position);const t=new $t().makeScale(0,0,0);for(let e=0;e<this.trailN;e++)this.trail.setMatrixAt(e,t);this.trail.instanceMatrix.needsUpdate=!0,this.stone.visible=!0,this.trail.visible=!0,this.glint.visible=!0,this.hud.setSkips(0)}update(t,e=0,n=0){if(this.fx.update(t),this.state!=="idle")if(this.t+=t,this.state==="charge"){const i=this.t/1.4%2;this.power=i<1?i:2-i;const r=this.pier?.45:.8;this.aimYaw=ne.clamp(this.aimYaw+e*t*1.2,-r,r),this.angle=ne.clamp(this.angle+n*t*.8,0,1),this.boy.yaw=this.baseYaw+this.aimYaw,this.preview(),this.holdStone(),this.stone.visible=this.t>.12,this.hud.setCharge(this.power,this.angle,Kc(this.power))}else if(this.state==="throw")this.holdStone(),this.t>=this.throwTime&&this.launch();else if(this.state==="fly"){const i=Math.min(this.sim.path.length-1,Math.floor(this.t*120)),r=(f,p)=>p.copy(this.sim.path[f]).addScaledVector(this.handOff,1-ne.smoothstep(f/120,0,.12));r(i,this.stone.position),this.stone.rotation.set(.15,this.t*40,0),this.glint.position.copy(this.stone.position);const o=new $t,a=new L,l=new L,c=new L,h=new Ne,u=new L,d=new L(0,1,0);for(let f=0;f<this.trailN;f++){r(Math.max(0,i-f),a),r(Math.max(0,i-f-1),l),c.subVectors(l,a);const p=c.length(),x=p>1e-5?.007*(1-f/this.trailN):0;h.setFromUnitVectors(d,p>1e-5?c.divideScalar(p):d),o.compose(a,h,u.set(x,p,x)),this.trail.setMatrixAt(f,o)}for(this.trail.instanceMatrix.needsUpdate=!0;this.events.length&&this.events[0].t<=this.t;){const f=this.events.shift();f.type==="skip"?(this.count++,this.fx.splash(f.p,ne.clamp(f.s/14,.35,1.2),this.flyDir),this.audio.skip(this.count),this.hud.setSkips(this.count,Py(this.count),[3,6,10].includes(this.count))):f.type==="sink"&&(this.fx.plume(f.p),this.audio.sink())}this.t>=this.sim.time&&this.finish()}else this.state==="done"&&this.t>1.8&&(this.state="idle",this.boy.override=null,this.hud.setSkips(null))}finish(){this.endPos=this.stone.position.clone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.state="done",this.t=0;const t=this.count,e=t>this.best;e&&(this.best=t,localStorage.setItem("island.best",String(t)),this.hud.setBest(t)),t===0?this.hud.toast("扑通……石子沉下去了"):e?this.hud.pop("新纪录！",!0):t<3&&this.hud.toast("轻轻跳了几下，再试试吧"),(t>=5||e&&t>0)&&this.audio.chime()}cancel(){this.state="idle",this.boy.override=null,this.showArc(!1),this.freeStone(),this.stone.visible=this.trail.visible=this.glint.visible=!1,this.hud.setCharge(null),this.hud.setSkips(null)}}function Ja(s=-.08){const t=s*.5,e={Pelvis:[t,0,0],Spine:[s*.35,0,0],Chest:[s*.15,0,0],Neck:[-s*.45,0,0],Head:[-s*.4+.03,0,0]};return Be(e,"Thigh",-1.55-t,0,.08),Be(e,"Shin",1.48,0,0),Be(e,"Foot",.18,0,0),Be(e,"UpperArm",-.12-s,0,-.1),Be(e,"Forearm",-.55,0,-.12),Be(e,"Hand",.15,0,0),e}function Iy(s,t){const e={...s},n=Math.sin(t*1.7),i=(o,a,l=0,c=0)=>{const h=s[o]||[0,0,0];e[o]=[h[0]+a,(h[1]||0)+l,(h[2]||0)+c,h[3]||0]};i("Chest",-n*.02),i("Spine",n*.008),i("Head",n*.01,Math.sin(t*.4)*.1);const r=Math.sin(t*2.1);return i("ShinL",-.12*Math.max(0,r)-.02),i("ShinR",-.12*Math.max(0,-r)-.02),i("FootL",.06*r),i("FootR",-.06*r),e}function gu(){const s={Spine:[.25,0,0],Chest:[.1,0,0],Head:[-.2,0,0]};return s.ThighL=[-1.1,0,.1],s.ShinL=[1.2,0,0],s.ThighR=[-.3,0,-.05],s.ShinR=[.5,0,0],Be(s,"UpperArm",-.6,0,.15),Be(s,"Forearm",-.4,0,0),s}function Dy(){const s={Spine:[.08,0,0],Head:[-.05,0,0]};return s.ThighL=[-1.5,.7,0,1.35],s.ThighR=[-1.62,-.7,0,-1.35],Be(s,"Shin",1.9,0,0),Be(s,"Foot",.5,0,0),Be(s,"UpperArm",-.4,0,-.05),Be(s,"Forearm",-.6,0,0),s}function Ny(){const s={Neck:[.12,0,0],Head:[.08,0,0]};return Be(s,"UpperArm",0,0,-.2),Be(s,"Forearm",-.15,0,0),Be(s,"Thigh",-.04,0,.02),Be(s,"Shin",.06,0,0),Be(s,"Foot",.75,0,0),s}function Uy(s){const t={Spine:[.05,0,0],Chest:[.04,0,0],Neck:[.1,0,0],Head:[.08,0,0]};return Be(t,"Thigh",-s,0,.04),Be(t,"Shin",.08,0,0),Be(t,"Foot",.3,0,0),Be(t,"UpperArm",.05,0,-.05),Be(t,"Forearm",-.25,0,0),t}const xs=s=>(s=ne.clamp(s,0,1),s*s*(3-2*s)),Mo=s=>s==="Pelvis"||s.startsWith("Thigh"),xu=new L,Qa=s=>s==="Pelvis"||s==="Spine"||s==="Chest";function Fy(s){s.updateMatrixWorld(!0);const t=s.getWorldPosition(new L),e=s.getWorldQuaternion(new Ne),n=new tn().setFromQuaternion(e,"YXZ").y,i=new $t().compose(t,new Ne().setFromAxisAngle(new L(0,1,0),n),new L(1,1,1));return{pos:t,yaw:n,m:i,inv:i.clone().invert(),toWorld:r=>r.clone().applyMatrix4(i)}}class Oy{constructor({boy:t,island:e,cabin:n,hud:i}){this.boy=t,this.island=e,this.cabin=n,this.hud=i,this.active=null,this.items=[],this.build()}build(){const{island:t,cabin:e}=this,n=(i,r,o,a,l,c={})=>{const h=Fy(a),u=new Co(a,{cell:.01,floor:-1,matrix:h.inv}),d={id:i,label:r,kind:o,obj:a,space:l,f:h,field:u,...c};return this.items.push(d),d};n("bench","坐上长椅","seat",t.bench.holder,"island",{probe:.04,backrest:!0}),n("log","坐在原木上烤火","seat",t.log.holder,"island",{probe:0}),n("lounger","躺上沙滩椅","lounge",t.lounger.holder,"island"),n("chair","坐到书桌前","seat",e.chair,"cabin",{probe:.04,side:e.chairSide??-.5,backrest:!0}),n("bed","上床睡觉","bed",e.bed,"cabin");for(const i of this.items)this.solve(i);this.reset()}stage(t,e){const n=this.boy;n.root.position.copy(t.f.pos),n.root.rotation.set(0,t.f.yaw,0),n.pivot.position.copy(e.pos),n.pivot.rotation.set(e.tilt||0,e.yaw||0,0,"YXZ"),n.setPose(e.pose),n.root.updateMatrixWorld(!0)}localPoints(t,e){return this.boy.rig.points(e,this.boy.hatWorn).map(n=>(n.applyMatrix4(t.f.inv),n))}minY(t){let e=1/0;for(const n of t)e=Math.min(e,n.y);return e}solve(t){const e=this.boy;if(t.kind==="seat"){const n=c=>{let h=-1;for(let u=-.15;u<=.15;u+=.03)h=Math.max(h,t.field.at(u,c));return h},i=n(t.probe);let r=t.probe,o=t.probe;for(let c=t.probe;c<1;c+=.01){const h=n(c);if(Math.abs(h-i)<.05)r=c;else if(c-r>.08)break}for(let c=t.probe;c>-1;c-=.01){const h=n(c);if(h>i+.08)break;if(Math.abs(h-i)<.05)o=c;else if(o-c>.08)break}const a={pos:new L(0,i,0),pose:Ja(t.backrest?-.12:.02),yaw:0},l=()=>{this.stage(t,a);const c=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.z+=r+(t.backrest?0:.025)-c.z,this.stage(t,a);const h=this.localPoints(t,Mo).filter(u=>u.z<r-.01&&u.z>o);a.pos.y+=i-.004-this.minY(h.length?h:this.localPoints(t,Mo)),this.stage(t,a);for(let u=0;u<10&&this.localPoints(t,f=>f.startsWith("Shin")||f.startsWith("Foot")).some(f=>f.z<r+.005&&f.y>i-.08&&f.y<i+.01);u++)a.pos.z+=.01,this.stage(t,a)};if(l(),t.backrest){const c=this.backrestProfile(t,i),h=()=>{let d=1/0;for(const f of this.localPoints(t,p=>p==="Spine"||p==="Chest"||p==="Pelvis")){const p=c(f.y);p!=null&&(d=Math.min(d,f.z-p))}return d};let u=-.12;for(let d=0;d<8;d++){const f=h();if(!isFinite(f)||Math.abs(f-.005)<.006)break;const p=ne.clamp(u-f*2.2,-.3,.05);if(Math.abs(p-u)<1e-4)break;u=p,a.pose=Ja(u),l()}t.backGap=h()}this.restHands(t,a),t.seat=a,t.back=o,t.seatY=i,t.front=r,t.approach=t.f.toWorld(t.side?new L(t.side,0,.05):new L(0,0,r+.32)),t.approach.y=(t.space==="cabin"?this.cabin:this.island).getTerrainHeight(t.approach.x,t.approach.z)}else t.kind==="lounge"?this.solveLounge(t):t.kind==="bed"&&this.solveBed(t)}backrestProfile(t,e){const n=new Map,i=new L;return t.obj.updateMatrixWorld(!0),t.obj.traverse(r=>{if(!r.isMesh)return;const o=new $t().multiplyMatrices(t.f.inv,r.matrixWorld),a=r.geometry.attributes.position,l=r.geometry.index,c=l?l.count:a.count,h=new L,u=new L,d=new L,f=(p,x)=>x.fromBufferAttribute(a,l?l.getX(p):p).applyMatrix4(o);for(let p=0;p<c;p+=3){if(f(p,h),f(p+1,u),f(p+2,d),Math.max(h.y,u.y,d.y)<e+.04||Math.min(h.x,u.x,d.x)>.14||Math.max(h.x,u.x,d.x)<-.14)continue;const x=Math.min(12,Math.max(1,Math.ceil(Math.max(h.distanceTo(u),u.distanceTo(d),d.distanceTo(h))/.02)));for(let g=0;g<=x;g++)for(let m=0;m<=x-g;m++){if(i.copy(h).addScaledVector(xu.copy(u).sub(h),g/x).addScaledVector(xu.copy(d).sub(h),m/x),Math.abs(i.x)>.14||i.y<e+.04)continue;const _=Math.round(i.y/.02);n.set(_,Math.max(n.get(_)??-1/0,i.z))}}}),r=>{const o=Math.round(r/.02);let a=-1/0;for(let l=-1;l<=1;l++)n.has(o+l)&&(a=Math.max(a,n.get(o+l)));return isFinite(a)?a:null}}restHands(t,e){const n=this.boy.rig,i=new $t;this.stage(t,e),i.copy(this.boy.pivot.matrixWorld).invert();const r=o=>n.bonePos(o).applyMatrix4(i);for(const[o,a]of[["L",1],["R",-1]]){const l=r("Thigh"+o),c=r("Shin"+o),h=l.clone().lerp(c,.75).add(new L(.01*a,.07,.02));let u=null,d=1/0;const f=(_,M,v,y)=>{const b={...e.pose,["UpperArm"+o]:[_,0,M*a],["Forearm"+o]:[v,0,y*a]};n.applyPose(b),this.boy.root.updateMatrixWorld(!0);const T=r("Hand"+o),R=r("Forearm"+o),w=T.distanceToSquared(h)+Math.max(0,.1-R.x*a)**2*4+Math.max(0,R.z-T.z)**2*2;w<d&&(d=w,u=[_,M,v,y])};for(let _=-.7;_<=.2;_+=.15)for(let M=-.3;M<=.1;M+=.1)for(let v=-1.2;v<=-.35;v+=.17)for(const y of[-.35,-.15])f(_,M,v,y);for(const _ of[.08,.04]){const M=u;for(let v=0;v<4;v++)for(const y of[-_,_]){const b=[...M];b[v]+=y,f(...b)}}const[p,x,g,m]=u;e.pose["UpperArm"+o]=[p,0,x*a],e.pose["Forearm"+o]=[g,0,m*a],e.pose["Hand"+o]=[.2,0,0]}this.stage(t,e)}solveLounge(t){const e=this.boy,n=x=>{let g=-1;for(const m of[-.1,-.05,0,.05,.1])g=Math.max(g,t.field.at(m,x));return g},i=Re.lounger.length/1.92,r=.02*i,o=n(r),a=r-.4*i,l=Math.atan2(n(a)-o,r-a),c=-(Math.PI/2-l),h=r+.32*i,u=Math.atan2(o-n(h),h-r),d={pos:new L(0,o,r),tilt:c,pose:Uy(l-u),yaw:0};this.stage(t,d);const f=e.rig.bonePos("Pelvis").applyMatrix4(t.f.inv);d.pos.y+=o+.08-f.y,d.pos.z+=r-f.z,this.stage(t,d);const p=x=>{let g=1/0;for(const m of this.localPoints(t,x)){const _=n(m.z);_>0&&(g=Math.min(g,m.y-_))}return g};d.pos.y-=p(x=>Qa(x))+.005,this.stage(t,d);for(let x=0;x<15;x++){const g=p(m=>m==="Head");if(Math.abs(g)<.006)break;d.pose.Neck[0]=ne.clamp(d.pose.Neck[0]-g*3,-.1,.3),this.stage(t,d)}for(let x=0;x<15;x++){const g=p(_=>_.startsWith("Shin")||_.startsWith("Foot"));if(Math.abs(g)<.006)break;const m=ne.clamp(d.pose.ThighL[0]+g*2.5,-1.2,.1);d.pose.ThighL[0]=m,d.pose.ThighR[0]=m,this.stage(t,d)}t.seat=d,t.approach=t.f.toWorld(new L(Re.lounger.width/2+.3,0,.2)),t.approach.y=this.island.getTerrainHeight(t.approach.x,t.approach.z)}solveBed(t){const e=this.boy,n=Re.bed,i=n.mattressTop;e.setBarefoot(!0),e.setHatWorn(!1);const r=n.width/2-.04,o=this.cabin.bedSide||1,a={pos:new L(o*(r-.1),i,.15),yaw:o*Math.PI/2,pose:Ja(.02)};this.stage(t,a);const l=e.rig.bonePos("ShinL").applyMatrix4(t.f.inv);a.pos.x+=o*(r+.05)-l.x,this.stage(t,a),a.pos.y+=i-this.minY(this.localPoints(t,Mo).filter(B=>B.x*o<r-.01)),this.stage(t,a),this.restHands(t,a);const c={pos:new L(0,i,-.05),yaw:0,pose:Dy()};this.stage(t,c),c.pos.y+=i-this.minY(this.localPoints(t,B=>Mo(B)||B.startsWith("Shin")||B.startsWith("Foot")));const h=this.cabin.pillow,u=h.position.z,d={pos:new L(0,i,0),tilt:-Math.PI/2,yaw:0,pose:Ny()};this.stage(t,d);const f=e.rig.bonePos("Head").applyMatrix4(t.f.inv);d.pos.z+=u+.1-f.z,this.stage(t,d),d.pos.y+=i-this.minY(this.localPoints(t,Qa))-.01,this.stage(t,d),d.pose.Neck=[.3,0,0],d.pose.Head=[.1,0,0],d.tilt=-Math.PI/2+.03,this.stage(t,d),d.pos.y+=i-.02-this.minY(this.localPoints(t,Qa)),this.stage(t,d);const p=this.localPoints(t,B=>B==="Head"),x=this.minY(p);let g=0,m=0;for(const B of p)B.y<x+.02&&(g+=B.z,m++);g/=m;const _=i-.02,M=x+.018;t.pillowRest={y:h.position.y,z:u,s:1},t.pillowPressed={y:(_+M)/2,z:g,s:(M-_)/.13};for(let B=0;B<15;B++){const z=this.minY(this.localPoints(t,F=>F.startsWith("Shin")||F.startsWith("Foot")))-(i-.005);if(Math.abs(z)<.005)break;d.pose.ThighL[0]+=z*2.5,d.pose.ThighR[0]+=z*2.5,this.stage(t,d)}t.edge=a,t.cross=c,t.seat=d;const v=this.localPoints(t,B=>B!=="Head"&&B!=="Neck"&&B!=="Root"),b=e.rig.bonePos("Chest").applyMatrix4(t.f.inv).z+.02,T=n.length/2-.08,R=.02,w=-.5,S=51,E=Math.ceil((T-b)/R)+1,A=new Float32Array(S*E);for(const B of v){const z=Math.round((B.x-w)/R),F=Math.round((B.z-b)/R);z<0||F<0||z>=S||F>=E||(A[F*S+z]=Math.max(A[F*S+z],B.y+.03))}const U=new Float32Array(S*E),G=i+.04;for(let B=0;B<E;B++)for(let z=0;z<S;z++){let F=G;for(let q=-9;q<=9;q++)for(let at=-9;at<=9;at++){const j=z+at,Z=B+q;if(j<0||Z<0||j>=S||Z>=E)continue;const rt=A[Z*S+j];rt&&(F=Math.max(F,rt+.02-Math.max(0,Math.hypot(at,q)-2)*.012))}U[B*S+z]=F}let H=U;for(let B=0;B<8;B++){const z=new Float32Array(S*E);for(let F=0;F<E;F++)for(let q=0;q<S;q++){let at=0,j=0;for(let Z=-2;Z<=2;Z++)for(let rt=-2;rt<=2;rt++){const Mt=q+rt,wt=F+Z;Mt<0||wt<0||Mt>=S||wt>=E||(at+=H[wt*S+Mt],j++)}z[F*S+q]=B<7?Math.max(at/j,A[F*S+q]+.01):Math.max(at/j,A[F*S+q])}H=z}t.quilt={z0:b,z1:T,at:(B,z)=>{const F=ne.clamp((B-w)/R,0,S-1.001),q=ne.clamp((z-b)/R,0,E-1.001),at=Math.floor(F),j=Math.floor(q),Z=F-at,rt=q-j,Mt=j*S+at,wt=(H[Mt]*(1-Z)+H[Mt+1]*Z)*(1-rt)+(H[Mt+S]*(1-Z)+H[Mt+S+1]*Z)*rt;return Math.max(wt,A[Math.round(q)*S+Math.round(F)])}},t.approach=t.f.toWorld(new L(o*(n.width/2+.3),0,.15)),e.setHatWorn(!0),e.setBarefoot(!1)}reset(){this.active=null,this.undress(!1),this.boy.setEyesClosed(!1);const t=this.items.find(e=>e.kind==="bed");t?.pillowRest&&this.sleep(t,!1),this.cabin.foldQuilt(),this.boy.locked=!1}undress(t){const e=this.boy,n=this.cabin;e.setBarefoot(t),e.setHatWorn(!t),e.sandals.visible=t,e.hatProp.visible=t,t&&(e.sandals.position.copy(n.sandalAnchor),e.sandals.rotation.set(0,(n.yaw||0)+(n.bedSide||1)*Math.PI/2+.2,0),e.hatProp.position.copy(n.hatAnchor),e.hatProp.rotation.set(0,(n.yaw||0)+.4,0))}nearest(t){let e=null,n=1.1;for(const i of this.items){if(i.space!==t||Math.abs(i.approach.y-this.boy.position.y)>.6)continue;const r=Math.hypot(i.approach.x-this.boy.position.x,i.approach.z-this.boy.position.z);r<n&&(n=r,e=i)}return e}standStage(t){const e=t.approach.clone().applyMatrix4(t.f.inv),n=t.side?t.side<0?Math.PI/2:-Math.PI/2:t.kind==="seat"?0:t.kind==="bed"?(this.cabin.bedSide||1)*Math.PI/2:-Math.PI/2;return{pos:e,yaw:n,tilt:0,pose:Ho(0)}}sequence(t){const e=this.standStage(t),n=(i,r,o)=>({pos:i.pos.clone().lerp(r.pos,.55).add(new L(0,.06,0)),yaw:r.yaw,tilt:(r.tilt||0)*.3,pose:o});return t.kind==="bed"?[{s:e,t:0},{s:e,t:.8,on:()=>this.undress(!0),off:()=>this.undress(!1)},{s:n(e,t.edge,gu()),t:.6},{s:t.edge,t:.6},{s:t.cross,t:.9},{s:t.seat,t:1},{s:t.seat,t:.6,on:()=>this.sleep(t,!0),off:()=>this.sleep(t,!1)}]:[{s:e,t:0},{s:n(e,t.seat,gu()),t:.55},{s:t.seat,t:.65}]}sleep(t,e){this.boy.setEyesClosed(e);const n=e?t.pillowPressed:t.pillowRest;this.cabin.pillow.position.y=n.y,this.cabin.pillow.position.z=n.z,this.cabin.pillow.scale.y=n.s,e?this.cabin.drapeQuilt(t.quilt.at,t.quilt.z0,t.quilt.z1):this.cabin.foldQuilt()}enter(t,e=!1){this.boy.locked=!0,this.boy.speed=0;const n=this.sequence(t);if(this.active={it:t,seq:n,i:0,t:0,dir:1},!e){const i={pos:this.boy.position.clone().applyMatrix4(t.f.inv),yaw:this.boy.yaw-t.f.yaw,tilt:0,pose:this.boy.pose};this.active.walk={from:i,t:0,d:Math.max(.25,i.pos.distanceTo(n[0].s.pos)/1.2)}}if(e){for(const i of n)i.on?.();this.active.i=n.length-1,this.stage(t,n[n.length-1].s)}}exit(){this.active&&this.active.dir===1&&this.active.i===this.active.seq.length-1&&(this.active.dir=-1)}toggle(t){if(this.active)return this.exit();const e=this.nearest(t);e&&this.enter(e)}update(t){const e=this.active;if(!e)return;const{seq:n,it:i}=e;if(e.walk){e.walk.t+=t/e.walk.d;const r=e.walk,o=n[0].s,a=Math.min(1,r.t),l=Math.hypot(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z);if(l>.15){const c=Math.atan2(o.pos.x-r.from.pos.x,o.pos.z-r.from.pos.z),h=(m,_,M)=>{const v=Math.atan2(Math.sin(_-m),Math.cos(_-m));return m+v*M},u=a<.7?h(r.from.yaw,c,xs(a/.25)):h(c,o.yaw,xs((a-.7)/.3)),d=Math.sin(Math.min(1,a/.85)*Math.PI),f=r.from.pos.clone().lerp(o.pos,xs(a/.85)),p=i.space==="cabin"?this.cabin:this.island,x=i.f.toWorld(f);f.y=p.getTerrainHeight(x.x,x.z)-i.f.pos.y;const g=$n(Ho(0),bl(a*l/.34%1,.34,Math.max(.01,d)),Math.min(1,d*2));this.stage(i,{pos:f,yaw:u,tilt:0,pose:g})}else this.lerpStage(i,r.from,o,xs(a));e.walk.t>=1&&(e.walk=null);return}if(e.dir===1&&e.i<n.length-1){const r=n[e.i].s,o=n[e.i+1];e.t+=t/o.t,this.lerpStage(i,r,o.s,xs(e.t)),e.t>=1&&(o.on?.(),e.i++,e.t=0)}else if(e.dir===-1){const r=n[e.i],o=n[e.i-1].s;if(e.t===0&&r.off?.(),e.t+=t/r.t,this.lerpStage(i,r.s,o,xs(e.t)),e.t>=1&&(e.i--,e.t=0,e.i===0)){const a=n[0].s;this.reset(),this.boy.place(i.approach.x,i.approach.y,i.approach.z,i.f.yaw+a.yaw)}}else{const r=n[e.i].s;e.rest=(e.rest||0)+t;const o=Math.sin(e.rest*1.1)*.015,a=r.pose.Chest||[0,0,0],l=i.kind==="seat"?Iy(r.pose,e.rest):{...r.pose,Chest:[a[0]+o,a[1]||0,a[2]||0,a[3]||0]};this.stage(i,{...r,pose:l})}}lerpStage(t,e,n,i){let r=(n.yaw||0)-(e.yaw||0);r=Math.atan2(Math.sin(r),Math.cos(r)),this.stage(t,{pos:e.pos.clone().lerp(n.pos,i),yaw:(e.yaw||0)+r*i,tilt:(e.tilt||0)+((n.tilt||0)-(e.tilt||0))*i,pose:$n(e.pose,n.pose,i)})}focus(){return this.boy.rig.bonePos("Chest")}get(t){return this.items.find(e=>e.id===t)}}class zy{constructor(){this.ctx=null,this.muted=!1,this.seaLevel=1,this.fireLevel=0}init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let c=0;c<n;c++)i[c]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=this.noise,r.loop=!0;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=520,this.sea=e.createGain(),this.sea.gain.value=.12;const a=e.createOscillator();a.frequency.value=.11;const l=e.createGain();l.gain.value=.07,a.connect(l).connect(this.sea.gain),this.seaOut=e.createGain(),r.connect(o).connect(this.sea).connect(this.seaOut).connect(this.master),r.start(),a.start()}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.8)}burst(t,e,n,i="bandpass",r=1){const o=this.ctx;if(!o||this.muted)return;const a=o.createBufferSource();a.buffer=this.noise;const l=o.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=r;const c=o.createGain(),h=o.currentTime;c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+e),a.connect(l).connect(c).connect(this.master),a.start(h,Math.random()),a.stop(h+e+.02)}tone(t,e,n,i,r=0){const o=this.ctx;if(!o||this.muted)return;const a=o.createOscillator(),l=o.createGain(),c=o.currentTime+r;a.type="sine",a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(e,c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+n),a.connect(l).connect(this.master),a.start(c),a.stop(c+n+.02)}skip(t){this.tone(500+t*45,1100+t*50,.09,.12),this.burst(1800,.18,.12,"bandpass",.8)}sink(){this.tone(320,120,.25,.14),this.burst(700,.5,.18,"lowpass")}step(t){this.burst(t?420:900,t?.07:.1,t?.08:.035,t?"bandpass":"lowpass",t?3:1)}chime(){[660,880,1100].forEach((t,e)=>this.tone(t,t,.5,.06,e*.09))}update(t,e,n){this.ctx&&(this.seaOut.gain.value+=(e-this.seaOut.gain.value)*Math.min(1,t*2),n>.02&&Math.random()<t*9*n&&this.burst(1500+Math.random()*2500,.03,.05*n,"highpass"))}}const ln=(s,t,e="")=>{const n=document.createElement(s);return n.className=t,n.innerHTML=e,n};class By{constructor({times:t,onTime:e,onMute:n,onAction:i,onSkipToggle:r,onThrowStart:o,onThrowEnd:a}){this.root=ln("div","hud"),this.title=ln("div","title panel",'<h1>海岛打水漂</h1><p class="best"></p>'),this.best=this.title.querySelector(".best");const l=ln("div","tools panel");this.timeBtns={};for(const[f,p]of Object.entries(t)){const x=ln("button","",p.label);x.onclick=()=>{e(f),this.setTime(f),x.blur()},this.timeBtns[f]=x,l.append(x)}this.skipBtn=ln("button","","打水漂"),this.skipBtn.onclick=()=>{this.skipBtn.classList.toggle("on",r()),this.skipBtn.blur()},this.muteBtn=ln("button","","声音");let c=!1;this.muteBtn.onclick=()=>{c=!c,n(c),this.muteBtn.textContent=c?"静音":"声音",this.muteBtn.blur()},l.append(this.skipBtn,this.muteBtn);const h=ln("div","bottom");this.charge=ln("div","charge panel hidden",'<div class="charge-top"><span></span><b></b></div><div class="bar"><em class="sweet"></em><i></i></div><div class="charge-hint"></div>'),this.prompt=ln("div","prompt panel hidden"),this.prompt.onclick=()=>i(),h.append(this.charge,this.prompt),this.skips=ln("div","skips hidden"),this.pops=ln("div","pops"),this.toastEl=ln("div","toast panel hidden"),this.help=ln("div","help panel",'WASD 移动 · Shift 跑步 · 空格 跳跃 · E 互动 · 长按F/投掷 打水漂<br><span class="help-sub">拖动 环视 · 滚轮 缩放 · 水边按住鼠标左键也可蓄力</span>'),this.throwBtn=ln("button","desk-throw hidden","投掷");let u=null;this.throwBtn.addEventListener("pointerdown",f=>{f.preventDefault(),u=f.pointerId,this.throwBtn.setPointerCapture(f.pointerId),o?.()});const d=f=>{u===null||f.pointerId!==u||(u=null,a?.())};this.throwBtn.addEventListener("pointerup",d),this.throwBtn.addEventListener("pointercancel",d),this.throwBtn.addEventListener("lostpointercapture",d),this.root.append(this.title,l,h,this.skips,this.pops,this.toastEl,this.help,this.throwBtn),this.fade=ln("div","fade"),document.body.append(this.root,this.fade)}setTime(t){for(const[e,n]of Object.entries(this.timeBtns))n.classList.toggle("on",e===t)}setThrow(t,e){this.throwBtn.classList.toggle("hidden",!t),this.throwBtn.classList.toggle("down",!!e)}setBest(t){this.best.textContent=`最高纪录 ${t} 次`}setPrompt(t,e){const n=e?`<kbd>${t}</kbd>${e}`:"";n!==this._p&&(this._p=n,this.prompt.innerHTML=n,this.prompt.classList.toggle("hidden",!e))}setCharge(t,e=0,n=!1){this.charge.classList.toggle("hidden",t==null),t!=null&&(this.charge.querySelector("span").textContent=`力度 ${Math.round(t*100)}% · 角度 ${Math.round(e*100)}%`,this.charge.querySelector("b").textContent=n?"最佳！":"",this.charge.classList.toggle("in-sweet",n),this.charge.querySelector("i").style.width=`${t*100}%`,this.charge.querySelector(".charge-hint").textContent=document.body.classList.contains("touch")?"拖动投掷键或摇杆瞄准 · 松手投出":"A/D 瞄准 · W/S 调角 · 松开投掷")}setSkips(t,e,n=!1){if(this.skips.classList.toggle("hidden",t==null||t===0),!t)return;const i=(e||"").replace(/^\d+ 跳/,"");this.skips.innerHTML=`${t}<small>跳${i}</small>`,this.skips.classList.toggle("great",t>=6),this.skips.classList.toggle("superb",t>=10),this.skips.classList.toggle("cheer",n);const r=n?[{transform:"translate(-50%, 18px) scale(.7)",opacity:.4},{transform:"translate(-50%, -8px) scale(1.3)",opacity:1,offset:.3},{transform:"translate(-50%, 0) scale(1)",opacity:1}]:[{transform:"translateX(-50%) scale(1.25)"},{transform:"translateX(-50%) scale(1)"}];this.skips.animate(r,{duration:n?700:260,easing:"ease-out"})}pop(t,e=!1){e||this.pops.querySelectorAll(".pop:not(.big)").forEach(i=>i.remove());const n=ln("div","pop"+(e?" big":""),t);this.pops.append(n),setTimeout(()=>n.remove(),1600)}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),clearTimeout(this._tt),this._tt=setTimeout(()=>this.toastEl.classList.add("hidden"),2200)}setFade(t){this.fade.style.opacity=t?1:0}}function ky(s){const{boy:t,island:e,cabin:n,furniture:i,skip:r,orbit:o,ocean:a,hud:l}=s,c=(y,b,T)=>new L(y,b,T);function h(y="island"){r.cancel(),r.fx.clear(),s.prints.clear(),s.dust.clear(),t.speed=0,t.gaitAmt=0,t.jog=0,i.reset(),o.fixed=null,s.camera.fov=s.camera.aspect<1?68:50,s.camera.updateProjectionMatrix(),s.setSpace(y),s.setTime("morning"),l.toastEl.classList.add("hidden"),l.pops.replaceChildren(),t.setPose(Ho(0))}function u(y,b){o.fixed={pos:y,look:b},o.follow(b,0,!0)}function d(y=2){for(let b=0;b<y;b++)s.step(1/60);s.render()}function f(y){const b=i.get(y);return i.enter(b,!0),b}function p(y,b,T,R,w,S){t.place(y,e.getTerrainHeight(y,b),b,Math.atan2(T,R));const E=c(T,0,R).normalize();for(let A=0;A<w;A++)s.time+=1/60,t.update(1/60,E,e,S),s.prints.update(s.time),s.dust.update(1/60);return a.update(s.time,x(),t.position),E}const x=()=>s.camera,g=(y,b,T,R=!1)=>{for(let w=0;w<T;w++){const S=c(y-t.position.x,0,b-t.position.z);if(S.length()<.05)break;t.update(1/60,S.normalize(),e,R)}},m=c(0,1,0),_=(y,b,T)=>t.position.clone().add(c(y,b,T).applyAxisAngle(m,t.yaw));function M(y,b=1.2){h();const T=e.pierRect.z1-b;t.place(0,e.getTerrainHeight(0,T),T,0),r.begin(),r.t=y*1.4,s.step(0),r.showArc(!1),l.setCharge(null)}const v={v5_head(){h("cabin");const y=f("bed");i.sleep(y,!1),i.active.i=3,i.active.t=0,i.stage(y,y.edge),d(1),i.stage(y,y.edge),t.root.updateMatrixWorld(!0);const b=t.rig.bonePos("Head").add(c(0,.1,0)),T=t.root.rotation.y+t.pivot.rotation.y+1.15;u(b.clone().add(c(Math.sin(T)*.85,.06,Math.cos(T)*.85)),b),s.render(),l.setPrompt(null)},v5_pier(){h();const y=e.pierPosts[e.pierPosts.length-2];t.place(0,e.getTerrainHeight(0,y.z),y.z,Math.sign(y.x)*Math.PI/2);for(let T=0;T<120;T++)t.update(1/60,c(Math.sign(y.x),0,0),e,!1);for(let T=0;T<40;T++)t.update(1/60,c(0,0,0),e,!1);const b=t.position.clone().lerp(c(y.x,t.position.y,y.z),.4).add(c(0,.45,0));u(b.clone().add(c(-Math.sign(y.x)*.4,.45,-1.6)),b),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_low(){M(.25),u(_(-1.45,.7,.45),_(-.05,.48,-.03)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_high(){M(.9),u(_(-1.3,.68,.42),_(-.1,.5,-.06)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v5_follow(){h(),t.place(-6.5,e.getTerrainHeight(-6.5,9.6),9.6,0);const y=r.forced;for(r.forced=!0,r.begin(),r.forced=y,r.t=.85*1.4,s.step(0),r.release();r.state==="throw";)s.step(1/120);for(;r.t<.1;)s.step(1/120);l.setSkips(null),u(_(-2,1.15,1.25),_(-.1,.42,.85)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_porch(){h();const y=e.cabinLocal(.19,0,3.9),b=e.cabinLocal(.19,0,2);t.place(y.x,e.getTerrainHeight(y.x,y.z),y.z,n.yaw+Math.PI),g(b.x,b.z,240);for(let T=0;T<40;T++)t.update(1/60,c(0,0,0),e,!1);t.place(t.position.x,t.position.y,t.position.z,n.yaw+.3);for(let T=0;T<30;T++)t.update(1/60,c(0,0,0),e,!1);u(e.cabinLocal(1.6,2.3,6.4),e.cabinLocal(.1,1.2,2.1)),a.update(s.time,s.camera,t.position),s.render(),l.setPrompt(null)},v4_jump(){h();const y=e.log,b=y.x,T=y.z,R=b+Math.sin(y.yaw)*.75,w=T+Math.cos(y.yaw)*.75;t.place(R,e.getTerrainHeight(R,w),w,y.yaw+Math.PI),t.speed=1,t.jump();for(let E=0;E<100;E++){const A=c(b-t.position.x,0,T-t.position.z);t.update(1/60,A.length()>.05?A.normalize():c(0,0,0),e,!1)}t.place(t.position.x,t.position.y,t.position.z,y.yaw+.5);for(let E=0;E<30;E++)t.update(1/60,c(0,0,0),e,!1);const S=t.position.clone();u(S.clone().add(c(.9,.75,2.3)),S.clone().add(c(0,.3,0))),a.update(s.time,s.camera,S),s.render(),l.setPrompt(null)},v4_inside(){h("cabin");const y=n.toWorld(c(.05,0,1.25));t.place(y.x,y.y,y.z,n.yaw+.7),s.camera.fov=60,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.4,.6)),n.toWorld(c(.6,1.2,1.87))),d(),l.setPrompt(null)},v4_outside(){h(),s.camera.fov=55,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-3,1.8,.6)),n.toWorld(c(0,.7,-.6))),d(),l.setPrompt(null)},v4_lighthouse(){h("lighthouse");const y=e.gallery,b=y.at(1.25,.6);t.place(b.x,b.y,b.z,y.doorYaw+.6);const T=y.at(3.6,1.5);T.y+=1.7;const R=b.clone().add(c(.6,.2,1.2));u(T,R),d(),l.setPrompt(null)},v4_grass(){h();const y=e.terrain;u(c(1.2,y.at(1.2,2.6)+.75,2.6),c(3.2,y.at(3.2,4.6)-.2,4.8)),d(),l.setPrompt(null)},v4_walk(){h();const y=p(-6.4,8.6,1,0,60,!1);for(let T=0;T<80&&Math.abs(t.phase-.04)>.015;T++)s.time+=1/120,t.update(1/120,y,e,!1),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.7,.65,1.7)),b.clone().add(c(0,.55,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_shore(){h(),t.place(0,e.getTerrainHeight(0,6),6,0),s.time=3.1,u(c(-6.2,2.3,5.4),c(-9.6,0,8.6)),d(1),l.setPrompt(null)},v3_run(){h();const y=p(-6.6,8.7,1,0,45,!0);for(let T=0;T<40&&(t.phase+.5)%.5>.04;T++)s.time+=1/120,t.update(1/120,y,e,!0),s.dust.update(1/120),s.prints.update(s.time);const b=t.position.clone();u(b.clone().add(c(.45,.7,1.75)),b.clone().add(c(-.15,.52,0))),a.update(s.time,s.camera,b),s.render(),l.setPrompt(null)},v3_jump(){h();const y=-7,b=8.6;t.place(y,e.getTerrainHeight(y,b),b,.9),t.jump();for(let R=0;R<17;R++)t.update(1/60,c(0,0,0),e,!1);const T=t.position.clone();u(c(T.x+2.3,t.groundY+1.05,T.z+.9),c(T.x,t.groundY+.95,T.z)),a.update(s.time,s.camera,T),s.render(),l.setPrompt(null)},v3_bench(){h();const y=f("bench");u(y.f.toWorld(c(.85,.8,1.55)),y.f.toWorld(c(0,.48,0))),d(),l.setPrompt(null)},v3_cabin(){h("cabin"),s.camera.fov=78,s.camera.updateProjectionMatrix(),u(n.toWorld(c(1.5,1.8,-1.6)),n.toWorld(c(-.8,1.4,1.6))),d(),l.setPrompt(null)},dusk_overview(){h(),s.setTime("dusk");const y=i.get("log");t.place(y.approach.x+.2,e.getTerrainHeight(y.approach.x+.2,y.approach.z+1.2),y.approach.z+1.2,.6),u(c(17,7.2,19),c(-2.5,3.4,.5)),s.time=3.2,d(),s.atmo.beacon.rotation.y=1.1,s.render(),l.setPrompt(null)},skip_charge(){h();const y=e.pierRect.z1-.6;for(t.place(0,e.getTerrainHeight(0,y),y,0),r.begin();r.power<.8;)s.step(1/60);u(c(-2.3,t.position.y+1.45,y-1.6),c(.1,.55,y+2.6)),s.step(0),s.render()},skip_splash(){h();const y=e.pierRect.z1-.6;t.place(0,e.getTerrainHeight(0,y),y,0),r.begin(),r.power=.8,r.angle=.2,r.release(),r.launch();const b=r.events.filter(S=>S.type==="skip"),T=b[5].t+(b[6].t-b[5].t)*.6;for(;r.t<T;)s.step(1/120);const R=b[5].p,w=b[4].p;u(c(w.x-3,1.8,w.z-2.2),c(R.x-.1,.25,R.z-.9)),s.render()},cabin_cozy(){h("cabin"),f("bed"),s.camera.fov=64,s.camera.updateProjectionMatrix(),u(n.toWorld(c(-.5,1.9,1.6)),n.toWorld(c(.6,.7,-1))),d()},cabin_paintings(){h("cabin"),f("bed"),s.camera.fov=66,s.camera.updateProjectionMatrix(),u(n.toWorld(c(0,1.6,1.6)),n.toWorld(c(0,1.2,-1.2))),d(),l.setPrompt(null)},footprints_fireflies(){h(),s.setTime("dusk");const y=-6.2,b=9;t.place(y,e.getTerrainHeight(y,b),b,Math.atan2(-.3,-.95));const T=c(-.3,0,-.95).normalize();for(let w=0;w<150;w++)s.time+=1/60,t.update(1/60,T,e,!1),s.prints.update(s.time);const R=t.position.clone();u(R.clone().add(c(-1.6,1.6,2.6)),R.clone().add(c(.3,.5,-.4))),d(1),l.setPrompt(null)},overview(){h(),t.place(.4,e.getTerrainHeight(.4,9),9,.3),u(c(14,7.5,25),c(0,2.6,1)),d()},skipping(){h();const y=e.pierRect.z1-.35;t.place(0,e.getTerrainHeight(0,y),y,0),r.begin(),r.power=.6,r.angle=.2,r.release(),r.launch();const b=r.events.filter(w=>w.type==="skip"),T=b[2].t+.08;for(;r.t<T;)s.step(1/60);const R=b[1].p;u(c(-1.6,t.position.y+1.7,y-2.8),c(.15,.3,(y+R.z)/2+.3)),s.render()},barefoot_closeup(){h("cabin");const y=i.get("bed");for(t.place(y.approach.x,y.approach.y,y.approach.z,y.f.yaw+Math.PI/2),i.enter(y);i.active.i<1;)i.update(1/60);i.active.t=0;const T=y.approach.clone().clone().lerp(n.sandalAnchor,.5);u(T.clone().add(c(.75*n.bedSide,.38,.55).applyAxisAngle(c(0,1,0),n.yaw)),T.clone().add(c(0,.06,0))),d()},bed_sleep_closeup(){h("cabin"),f("bed");const y=c(0,1,0),b=t.rig.bonePos("Head").add(c(0,.1,-.08).applyAxisAngle(y,n.yaw));u(b.clone().add(c(.18,.62,.32).applyAxisAngle(y,n.yaw)),b),d()},bed_sleep_full(){h("cabin");const y=f("bed"),b=y.f.toWorld(c(.3,.45,-.1));u(y.f.toWorld(c(1.9*n.bedSide,1.8,1.4)),b),d()},lounger(){h();const y=f("lounger");u(y.f.toWorld(c(1.7,1.15,1.3)),y.f.toWorld(c(0,.45,0))),d()},bench(){h();const b=f("bench").f.pos,T=e.campfire.holder.position,R=b.clone().addScaledVector(b.clone().sub(T).setY(0).normalize(),2.2).add(c(0,1,1.3));u(R,b.clone().lerp(T,.18).add(c(0,.5,0))),d()},campfire(){h();const y=f("log");u(y.f.toWorld(c(2.3,1.2,1.9)),y.f.toWorld(c(0,.4,.8))),d()},chair(){h("cabin");const y=f("chair");u(y.f.toWorld(c(1.3,.95,-.5)),y.f.toWorld(c(0,.4,.1))),d()}};window.__ISLAND_QA__={ready:!0,shots:Object.keys(v),shot(y){return s.paused=!0,v[y](),y},resume(){h(),s.paused=!1},game:s}}function Hy(){const s=new ce,t=new ke({color:16513266,roughness:.8,side:Ce,emissive:3815994}),e=new ke({color:9279651,roughness:.8,side:Ce,emissive:2236962}),n=new Qt(new Pn(.1,10,8),t);n.scale.set(.8,.7,2.6),s.add(n);const i=new Qt(new Pn(.065,8,6),t);i.position.set(0,.04,.24),s.add(i);const r=new Qt(new Oo(.02,.08,6).rotateX(Math.PI/2),new ke({color:15245376}));r.position.set(0,.03,.33),s.add(r);const o=new Qt(new Oo(.07,.18,4).rotateX(-Math.PI/2),t);o.scale.y=.3,o.position.z=-.3,s.add(o);const a=(c,h,u)=>{const d=new Pr;return d.moveTo(0,h*.5),d.lineTo(c,u*.4),d.lineTo(c,-u*.6),d.lineTo(0,-h*.5),new pl(d).rotateX(Math.PI/2)},l=[];for(const c of[-1,1]){const h=new ce;h.position.set(c*.05,.02,.03),h.scale.x=c,s.add(h);const u=new ce,d=new Qt(a(.32,.2,.15),t);u.add(d);const f=new ce;f.position.x=.32,u.add(f),f.add(new Qt(a(.3,.15,.04),e)),h.add(u),l.push({root:u,tip:f})}return s.scale.setScalar(1.25),{g:s,wings:l}}function Vy(){return new en({uniforms:{uA:{value:0}},transparent:!0,depthWrite:!1,blending:yn,side:Ce,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float along = 1.-vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.1);
        float a = pow(1.-along, 1.4) * smoothstep(0., .04, along) * edge * uA;
        gl_FragColor = vec4(vec3(1., .82, .5) * a, a); }`})}function Gy(s){const t=new ce;s.group.add(t);const e=Ir(),n=[];[[2,4,9,11.5,.16],[-3,0,12,13,-.12],[4,10,7,9.5,.2],[-6,6,10,12,.14],[0,-4,14,15,-.1]].forEach(([R,w,S,E,A],U)=>{const G=Hy();t.add(G.g),n.push({...G,cx:R,cz:w,r:S,y:E,sp:A,ph:U*1.7})});const r=s.props.lighthouse,o=new ce;o.position.set(r.x,r.holder.position.y+6.55,r.z),t.add(o);const a=Vy();for(const R of[0,Math.PI]){const S=new $e(.18,2.6,22,32,1,!0);S.translate(0,-22/2,0),S.rotateZ(Math.PI/2);const E=new Qt(S,a);E.rotation.y=R,E.rotation.z=-.06,E.renderOrder=5,o.add(E)}const l=new gi(new Li({map:e,color:16760944,transparent:!0,blending:yn,depthWrite:!1,opacity:0}));l.position.copy(o.position),l.scale.setScalar(3.2),t.add(l);const c=s.props.wooden_cabin,h=new Li({map:e,color:16752704,transparent:!0,opacity:0,blending:yn,depthWrite:!1}),u=new gi(h);u.position.set(-1.216*Ae,1.9*Ae,1.2*Ae),u.scale.setScalar(.9),c.holder.add(u);const d=new ws(16754768,0,6,1.5);d.position.set(.1*Ae,1.8*Ae,1.9*Ae),c.holder.add(d);const f=[];let p=91;const x=()=>(p=p*16807%2147483647)/2147483647,g=(R,w,S,E)=>{for(let A=0,U=0;A<E&&U<E*6;U++){const G=x()*Math.PI*2,H=.5+x()*S,B=R+Math.cos(G)*H,z=w+Math.sin(G)*H,F=s.terrain.at(B,z);F<.05||s.onPier(B,z)||(f.push({x:B,y:F+.35+x()*1.3,z,ph:x()*6.28,sp:.4+x()*.5,r:.25+x()*.45}),A++)}};for(const[R,w]of s.palms)g(R,w,2.4,16);g(s.cabinDoor.x,s.cabinDoor.z,2,14);for(const[R,w]of[[-3,2.5],[2.5,3.5],[-1.5,.5],[4,-2.5],[-4.5,0],[.5,4.5]])g(R,w,1.8,8);const m=new Float32Array(f.length*3),_=new Float32Array(f.length*3),M=new De;M.setAttribute("position",new Ie(m,3).setUsage(Ss)),M.setAttribute("color",new Ie(_,3).setUsage(Ss));const v=new jo(M,new Yo({map:e,size:.3,vertexColors:!0,transparent:!0,depthWrite:!1,blending:yn,toneMapped:!1,fog:!1}));v.frustumCulled=!1,v.renderOrder=6,t.add(v);let y=0;function b(R){y=R==="dusk"?1:0,v.visible=y>0,a.uniforms.uA.value=y*.85,o.visible=l.visible=y>0,h.opacity=y*.5,d.intensity=y*4,s.fire.dusk=y}b("morning");function T(R){for(const w of n){const S=w.ph+R*w.sp,E=w.cx+Math.cos(S)*w.r,A=w.cz+Math.sin(S)*w.r,U=w.y+Math.sin(R*.3+w.ph)*.8;w.g.position.set(E,U,A);const G=Math.sign(w.sp);w.g.rotation.set(0,Math.atan2(-Math.sin(S)*G,Math.cos(S)*G),0),w.g.rotateZ(.28*G);const H=ne.smoothstep(Math.sin(R*.45+w.ph*2),.55,.9),B=Math.sin(R*7+w.ph)*.55*H;for(const z of w.wings)z.root.rotation.z=.12+B,z.tip.rotation.z=-.22+B*.6}y&&(f.forEach((w,S)=>{const E=R*w.sp+w.ph;m[S*3]=w.x+Math.sin(E*.7)*w.r,m[S*3+1]=w.y+Math.sin(E*1.3+w.ph)*.18,m[S*3+2]=w.z+Math.cos(E*.55)*w.r;const A=.4+.6*Math.pow(.5+.5*Math.sin(R*1.4*w.sp+w.ph*3),1.5);_[S*3]=1.6*A,_[S*3+1]=1.15*A,_[S*3+2]=.4*A}),M.attributes.position.needsUpdate=!0,M.attributes.color.needsUpdate=!0),o.rotation.y=R*.45,l.material.opacity=y*(.75+Math.sin(R*2)*.1)}return{group:t,beacon:o,gulls:n,fireflies:v,setTime:b,update:T}}class Wy{constructor({onAction:t,onThrowStart:e,onThrowEnd:n,onThrowAim:i,onJump:r,onWake:o}){this.x=0,this.y=0;const a=this.root=document.createElement("div");a.className="touch-ui",a.innerHTML='<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn jump-btn">跳跃</button><button class="tbtn throw-btn">投掷</button></div>',document.body.append(a);const l=a.querySelector(".stick"),c=a.querySelector(".knob");let h=null,u=0,d=0;const f=46,p=b=>{let T=b.clientX-u,R=b.clientY-d;const w=Math.hypot(T,R);w>f&&(T*=f/w,R*=f/w),this.x=T/f,this.y=-R/f,c.style.transform=`translate(${T}px, ${R}px)`},x=b=>{b.pointerId===h&&(h=null,this.x=this.y=0,c.style.transform="")};l.addEventListener("pointerdown",b=>{if(b.preventDefault(),b.stopPropagation(),o(),h!==null)return;h=b.pointerId,l.setPointerCapture(h);const T=l.getBoundingClientRect();u=T.left+T.width/2,d=T.top+T.height/2,p(b)}),l.addEventListener("pointermove",b=>{b.pointerId===h&&p(b)}),l.addEventListener("pointerup",x),l.addEventListener("pointercancel",x),l.addEventListener("lostpointercapture",x),this.act=a.querySelector(".act-btn"),this.act.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),o(),t()}),this.jmp=a.querySelector(".jump-btn"),this.jmp.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),o(),r?.()}),this.thr=a.querySelector(".throw-btn");let g=null,m=0,_=0,M=!1;this.thr.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),o(),g===null&&(g=b.pointerId,m=b.clientX,_=b.clientY,M=!1,this.thr.setPointerCapture(g),this.thr.classList.add("down"),e())}),this.thr.addEventListener("pointermove",b=>{if(b.pointerId!==g)return;const T=b.clientX-m,R=b.clientY-_;!M&&Math.hypot(T,R)<12||(M=!0,i?.(T,R),m=b.clientX,_=b.clientY)});const v=b=>{b.pointerId===g&&(g=null,this.thr.classList.remove("down"),n())};addEventListener("pointerup",v),addEventListener("pointercancel",v),this.thr.addEventListener("lostpointercapture",v),this.reset=()=>{h=null,this.x=this.y=0,c.style.transform="",g!==null&&(g=null,this.thr.classList.remove("down"),n())},addEventListener("blur",this.reset),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),a.addEventListener("contextmenu",b=>b.preventDefault());const y=()=>{const b=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||innerWidth<=768;document.body.classList.toggle("touch",b),b||this.reset()};addEventListener("resize",y),y()}get active(){return document.body.classList.contains("touch")}update(t,e,n,i=!0){if(!this.active)return;this.act.classList.toggle("off",!t),this.thr.classList.toggle("off",!e),this.jmp.classList.toggle("off",!i);const r=n&&n.length<=2?n:"互动";this.act.textContent!==r&&(this.act.textContent=r)}}const _s=64,_u=12;function Xy(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d"),e=(i,r,o,a,l)=>{t.save(),t.translate(i,r),t.scale(o/32,a/32);const c=t.createRadialGradient(0,0,0,0,0,32);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.6,`rgba(255,255,255,${l*.8})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,32,0,7),t.fill(),t.restore()};return e(32,44,28,38,1),e(32,96,22,26,.9),e(30,70,16,22,.6),new zs(s)}function qy(s){const t=new hn(.1,.18).rotateX(-Math.PI/2),e=new No(new Float32Array(_s),1);e.setUsage(Ss),t.setAttribute("aAlpha",e);const n=new en({uniforms:{map:{value:Xy()},uColor:{value:new zt(7031340)}},vertexShader:`attribute float aAlpha; varying vec2 vUv; varying float vA;
      void main(){ vUv = uv; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying vec2 vUv; varying float vA;
      void main(){ float a = texture2D(map, vUv).a * vA; if (a < .003) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:Ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),i=new Xn(t,n,_s);i.frustumCulled=!1,i.renderOrder=1,i.name="footprints",s.group.add(i);const r=new Float32Array(_s).fill(-1e9);let o=0,a=0;const l=new $t,c=new Ne,h=new L,u=new L(0,1,0),d=new Ne,f=new L,p=new L;for(let M=0;M<_s;M++)i.setMatrixAt(M,l.makeScale(0,0,0));function x(M,v,y,b,T=1){if(!s.isSand(M,v))return;const R=s.terrain,w=.1,S=R.at(M,v);h.set(R.at(M-w,v)-R.at(M+w,v),2*w,R.at(M,v-w)-R.at(M,v+w)).normalize(),!(h.y<.85)&&(c.setFromUnitVectors(u,h),d.setFromAxisAngle(u,y+Math.PI+(b==="L"?.08:-.08)),c.multiply(d),f.set(M,S+.012,v),p.set(b==="L"?1:-1,1,1),l.compose(f,c,p),i.setMatrixAt(o,l),i.instanceMatrix.needsUpdate=!0,r[o]=a-(1-T)*3,o=(o+1)%_s)}function g(M){a=M;for(let v=0;v<_s;v++){const y=M-r[v],b=y<0||y>_u?0:Math.min(1,y/.12)*(1-ne.smoothstep(y,2,_u));e.setX(v,b*.5)}e.needsUpdate=!0}function m(){r.fill(-1e9),e.array.fill(0),e.needsUpdate=!0}function _(M){n.uniforms.uColor.value.set(M==="dusk"?3809302:6176548)}return{mesh:i,add:x,update:g,clear:m,setTime:_}}const vs=48;function Yy(s){const t=new Float32Array(vs*3).fill(-100),e=new Float32Array(vs),n=new Float32Array(vs),i=new De;i.setAttribute("position",new Ie(t,3).setUsage(Ss)),i.setAttribute("aSize",new Ie(e,1).setUsage(Ss)),i.setAttribute("aAlpha",new Ie(n,1).setUsage(Ss));const r=new en({uniforms:{map:{value:Ir()},uColor:{value:new zt(15257508)},uScale:{value:600}},vertexShader:`attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
      void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uScale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .004) discard; gl_FragColor = vec4(uColor, a);
      #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),o=new jo(i,r);o.frustumCulled=!1,o.renderOrder=3,o.name="sandDust",o.onBeforeRender=(p,x,g)=>{r.uniforms.uScale.value=p.domElement.height*.5*g.projectionMatrix.elements[5]},s.group.add(o);const a=Array.from({length:vs},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.1}));let l=0;function c(p,x,g,m,_=3,M=1){if(!s.isSand(p,x))return;const v=s.terrain.at(p,x);for(let y=0;y<_;y++){const b=a[l];l=(l+1)%vs;const T=Math.random()*Math.PI*2,R=.15+Math.random()*.2;b.age=0,b.life=.55+Math.random()*.35,b.x=p+(Math.random()-.5)*.06,b.y=v+.05,b.z=x+(Math.random()-.5)*.06,b.vx=(g*.35+Math.cos(T)*R)*M,b.vz=(m*.35+Math.sin(T)*R)*M,b.vy=(.18+Math.random()*.22)*M,b.s=(.12+Math.random()*.07)*(.8+M*.3)}}function h(p,x){for(let g=0;g<8;g++){const m=g/8*Math.PI*2;c(p+Math.cos(m)*.08,x+Math.sin(m)*.08,Math.cos(m),Math.sin(m),1,1.2)}}function u(p){for(let x=0;x<vs;x++){const g=a[x];if(g.age>=g.life){n[x]=0,e[x]=0;continue}g.age+=p;const m=Math.min(1,g.age/g.life),_=Math.exp(-p*3.5);g.vx*=_,g.vz*=_,g.vy*=Math.exp(-p*2.5),g.x+=g.vx*p,g.y+=g.vy*p,g.z+=g.vz*p,t[x*3]=g.x,t[x*3+1]=g.y,t[x*3+2]=g.z,e[x]=g.s*(.7+m*1.5),n[x]=.7*Math.min(1,m*8)*(1-m)*(1-m*.5)}i.attributes.position.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0,i.attributes.aAlpha.needsUpdate=!0}function d(){for(const p of a)p.age=9;u(0)}function f(p){r.uniforms.uColor.value.set(p==="dusk"?12618344:15125922)}return{pts:o,puff:c,burst:h,update:u,clear:d,setTime:f}}let Zc=2027;const xe=()=>(Zc=Zc*16807%2147483647)/2147483647;function jy(s,t=13,e=.1){const n=Math.round(2*t/e),i=new Uint8Array(n*n*3),r=new Float32Array(n*n).fill(-99);return s.updateMatrixWorld(!0),s.traverse(o=>{if(!o.isMesh||!o.material.map?.image)return;const a=o.material.map.image,l=512,c=document.createElement("canvas");c.width=c.height=l;const h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(a,0,0,l,l);const u=h.getImageData(0,0,l,l).data,d=o.material.map.flipY,f=o.geometry.attributes.position,p=o.geometry.attributes.uv,x=o.geometry.index,g=new Float32Array(f.count*3),m=new L;for(let M=0;M<f.count;M++)m.fromBufferAttribute(f,M).applyMatrix4(o.matrixWorld),g[M*3]=m.x,g[M*3+1]=m.y,g[M*3+2]=m.z;const _=x?x.count:f.count;for(let M=0;M<_;M+=3){const v=x?x.getX(M):M,y=x?x.getX(M+1):M+1,b=x?x.getX(M+2):M+2,T=(g[v*3]+t)/e,R=(g[v*3+2]+t)/e,w=(g[y*3]+t)/e,S=(g[y*3+2]+t)/e,E=(g[b*3]+t)/e,A=(g[b*3+2]+t)/e,U=(S-A)*(T-E)+(E-w)*(R-A);if(Math.abs(U)<1e-9)continue;const G=Math.max(0,Math.ceil(Math.min(T,w,E))),H=Math.min(n-1,Math.floor(Math.max(T,w,E))),B=Math.max(0,Math.ceil(Math.min(R,S,A))),z=Math.min(n-1,Math.floor(Math.max(R,S,A)));for(let F=B;F<=z;F++)for(let q=G;q<=H;q++){const at=((S-A)*(q-E)+(E-w)*(F-A))/U,j=((A-R)*(q-E)+(T-E)*(F-A))/U,Z=1-at-j;if(at<0||j<0||Z<0)continue;const rt=at*g[v*3+1]+j*g[y*3+1]+Z*g[b*3+1],Mt=F*n+q;if(rt<=r[Mt])continue;r[Mt]=rt;const wt=at*p.getX(v)+j*p.getX(y)+Z*p.getX(b);let $=at*p.getY(v)+j*p.getY(y)+Z*p.getY(b);d&&($=1-$);const it=(Math.min(l-1,Math.max(0,$*l|0))*l+Math.min(l-1,Math.max(0,wt*l|0)))*4;i[Mt*3]=u[it],i[Mt*3+1]=u[it+1],i[Mt*3+2]=u[it+2]}}}),(o,a,l)=>{const c=Math.round((o+t)/e),h=Math.round((a+t)/e);if(c<0||h<0||c>=n||h>=n)return l[0]=l[1]=l[2]=0,l;const u=(h*n+c)*3;return l[0]=i[u],l[1]=i[u+1],l[2]=i[u+2],l}}function Ky(){const s=[],t=[],e=[],n=[];for(let o=0;o<9;o++){const a=o/9*Math.PI*2+xe()*.8,l=.015+xe()*.05,c=.07+xe()*.1,h=.008+xe()*.006,u=.04+xe()*.07,d=Math.cos(a)*l,f=Math.sin(a)*l,p=Math.cos(a),x=Math.sin(a),g=-x,m=p,_=s.length/3,M=3;for(let v=0;v<=M;v++){const y=v/M,b=h*(1-y*.92),T=d+p*u*y*y,R=f+x*u*y*y,w=c*y;for(const S of[-1,1]){s.push(T+g*b*S,w,R+m*b*S),e.push(p*.3,1,x*.3);const E=.5+y*.7;t.push(E*(.9+y*.25),E,E*(.85-y*.2))}if(v<M){const S=_+v*2;n.push(S,S+1,S+2,S+1,S+3,S+2)}}}const r=new De;return r.setAttribute("position",new de(s,3)),r.setAttribute("normal",new de(e,3)),r.setAttribute("color",new de(t,3)),r.setIndex(n),r}function tc(s,t,e){const n=new ke({roughness:.9,metalness:0,side:Ce,...t});return n.onBeforeCompile=i=>{i.uniforms.uWind=s,i.vertexShader=`uniform float uWind;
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
normal = normalize(vNormal);`)},n.customProgramCacheKey=()=>"foliage"+e,n}function Zy(s){Zc=2027;const{terrain:t,group:e}=s,n=jy(s.base),i=[0,0,0],r=s.props.wooden_cabin,o=s.props.lighthouse,a=Math.cos(r.yaw),l=Math.sin(r.yaw),c=(j,Z)=>{if(Ri(j,Z)||Ri(j+.15,Z)||Ri(j-.15,Z)||s.onPier(j,Z))return!0;const rt=j-r.x,Mt=Z-r.z,wt=rt*a-Mt*l,$=rt*l+Mt*a;if(Math.abs(wt)<2.35&&$>-3.1&&$<1.6||wt>-2&&wt<1.6&&$>=1.6&&$<2.7||wt>-.6&&wt<1&&$>=2.7&&$<3.5||Math.hypot(j-o.x,Z-o.z)<2.3)return!0;for(const[it,Tt]of s.palms)if(Math.hypot(j-it,Z-Tt)<.4)return!0;for(const it of[s.campfire,s.log,s.bench,s.lounger])if(Math.hypot(j-it.x,Z-it.z)<.9)return!0;return!1},h=[],u=(j,Z,rt)=>Z>j*.92&&Z>rt*1.6&&Z>45;for(let j=0;j<9e4&&h.length<3600;j++){const Z=(xe()*2-1)*12,rt=-12+xe()*20,Mt=t.at(Z,rt);Mt<.45||(n(Z,rt,i),!u(i[0],i[1],i[2]))||t.normalY(Z,rt,.15)<.82||c(Z,rt)||Math.sin(Z*1.3+rt*.7)*Math.sin(rt*1.1-Z*.4)<-.55&&xe()<.6||h.push([Z,Mt,rt,i[0],i[1],i[2]])}const d=new $t,f=new Ne,p=new L,x=new L,g=new L(0,1,0),m=new zt,_=new Xn(Ky(),tc(s.wind,{vertexColors:!0},.045),Math.max(1,h.length));_.count=h.length,h.forEach(([j,Z,rt,Mt,wt,$],it)=>{const Tt=.6+xe()*.75;f.setFromAxisAngle(g,xe()*Math.PI*2),d.compose(x.set(j,Z-.01,rt),f,p.set(Tt*1.2,Tt*(.7+xe()*.5),Tt*1.2)),_.setMatrixAt(it,d),m.setRGB(Mt/255,wt/255,$/255,Pe),m.offsetHSL((xe()-.5)*.04,.04,(xe()-.4)*.04),_.setColorAt(it,m)}),_.receiveShadow=!0,_.computeBoundingSphere(),e.add(_);const M=[];for(let j=0;j<5;j++){const Z=j/5*Math.PI*2;M.push(new Ko(.014,6).rotateX(-Math.PI/2+.25).rotateY(-Z).translate(Math.cos(Z)*.014,.15,Math.sin(Z)*.014))}const v=sv(M),y=new $e(.003,.004,.15,3,1,!0).translate(0,.075,0),b=[];for(let j=0;j<h.length&&b.length<260;j+=1){const Z=h[j*7919%h.length];Math.sin(Z[0]*.9+1.3)*Math.cos(Z[2]*1.1)<.3||xe()<.4||b.push(Z)}const T=new Xn(v,tc(s.wind,{emissive:2236962},.04),Math.max(1,b.length)),R=new Xn(y,tc(s.wind,{color:5204522},.04),Math.max(1,b.length));T.count=R.count=b.length;const w=[16774888,16765530,16747120,16774888,16763210];b.forEach(([j,Z,rt],Mt)=>{const wt=.8+xe()*.5;f.setFromAxisAngle(g,xe()*6.28),d.compose(x.set(j+.03,Z-.01,rt),f,p.set(wt,wt,wt)),T.setMatrixAt(Mt,d),R.setMatrixAt(Mt,d),T.setColorAt(Mt,m.set(w[Math.floor(xe()*w.length)]))});for(const j of[T,R])j.receiveShadow=!0,j.computeBoundingSphere(),e.add(j);const S=s.beach.shore,E=[],A=[],U=[];for(let j=0;j<4e4&&(E.length<260||A.length<110||U.length<6);j++){const Z=(xe()*2-1)*12,rt=3+xe()*9;if(!s.isSand(Z,rt)||c(Z,rt))continue;const Mt=t.at(Z,rt);if(t.normalY(Z,rt,.12)<.9)continue;const wt=-S.at(Z,rt);if(wt<.35)continue;const $=wt<1.6;E.length<260&&($||xe()<.12)?E.push([Z,Mt,rt]):A.length<110&&$?A.push([Z,Mt,rt]):U.length<6&&wt>1&&wt<2.4&&xe()<.05&&U.push([Z,Mt,rt])}const G=(j,Z,rt,Mt)=>{const wt=new Xn(j,rt,Math.max(1,Z.length));return wt.count=Z.length,Z.forEach(($,it)=>{Mt($,it,wt),wt.setMatrixAt(it,d)}),wt.receiveShadow=!0,wt.computeBoundingSphere(),e.add(wt),wt},H=new tn,B=G(new dl(1,1),E,new ke({roughness:.7}),([j,Z,rt],Mt,wt)=>{const $=.005+Math.pow(xe(),3)*.016;f.setFromEuler(H.set(0,xe()*6.28,0)),d.compose(x.set(j,Z+$*.15,rt),f,p.set($*1.3,$*.55,$)),wt.setColorAt(Mt,m.setHSL(.07+xe()*.04,.15+xe()*.15,.22+xe()*.2))}),z=new Pn(1,10,4,0,Math.PI,0,Math.PI/2),F=z.attributes.position;for(let j=0;j<F.count;j++){const Z=Math.atan2(F.getZ(j),F.getX(j)),rt=1+.08*Math.sin(Z*12);F.setXYZ(j,F.getX(j)*rt,F.getY(j)*.35,F.getZ(j)*rt)}z.computeVertexNormals();const q=G(z,A,new ke({roughness:.45,side:Ce}),([j,Z,rt],Mt,wt)=>{const $=.012+xe()*.014;f.setFromEuler(H.set((xe()-.5)*.3,xe()*6.28,0)),d.compose(x.set(j,Z+.002,rt),f,p.set($,$,$)),wt.setColorAt(Mt,m.set([16180948,15910056,15258288,16446698][Mt%4]))}),at=G(new $e(.014,.022,1,8).rotateZ(Math.PI/2),U,new ke({color:10126440,roughness:1}),([j,Z,rt])=>{const Mt=.18+xe()*.16;f.setFromEuler(H.set(0,xe()*6.28,0)),d.compose(x.set(j,Z+.008,rt),f,p.set(Mt,.8,1))});return at.castShadow=!0,{grass:_,flowers:T,pebble:B,shell:q,wood:at,counts:{grass:h.length,flowers:b.length,pebbles:E.length,shells:A.length,woods:U.length},colorAt:n}}const Fs=document.createElement("div");Fs.className="loading";Fs.textContent="正在登上小岛……";document.body.append(Fs);async function $y(){const s=document.getElementById("app"),t=new iv({antialias:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=yu,t.toneMapping=Su,t.outputColorSpace=Pe,s.append(t.domElement);const e=new tp,n=new mn(50,innerWidth/innerHeight,.05,900),i=new Sy(n,t.domElement),r=new zy,[o,a]=await Promise.all([ey(e),wl.create(e)]),l=ny(e,t),c=ly(e,o.props.wooden_cabin),h=Zy(o),u=Gy(o),d=qy(o),f=Yy(o),p={renderer:t,scene:e,camera:n,orbit:i,island:o,ocean:l,cabin:c,foliage:h,atmo:u,prints:d,dust:f,boy:a,audio:r,space:"island",time:0,paused:!1},x=new By({times:yf,onTime:A=>p.setTime(A),onMute:A=>r.setMuted(A),onAction:()=>p.action(),onSkipToggle:()=>p.skip.forced=!p.skip.forced,onThrowStart:()=>{r.init(),p.throwStart()},onThrowEnd:()=>p.skip.release()});p.hud=x,p.setTime=A=>{l.setTime(A),u.setTime(A),d.setTime(A),f.setTime(A),x.setTime(A),c.setTime(A),p.skip&&p.skip.fx.tint.set(A==="dusk"?16767152:16777215)},x.setTime(l.time);const g=p.furniture=new Oy({boy:a,island:o,cabin:c,hud:x}),m=p.skip=new Ly({scene:e,boy:a,island:o,hud:x,audio:r}),_=new L;a.onStep=A=>{const U=o.layerAt(a.position.x,a.position.z);if(r.step(p.space!=="island"||o.onPier(a.position.x,a.position.z)||!!U),p.space!=="island"||a.gaitAmt<.3||U)return;const G=Mf(a.jog),H=a.stride*G*.5*a.gaitAmt+.02,B=A==="L"?.08:-.08,z=Math.sin(a.yaw),F=Math.cos(a.yaw);if(_.set(a.position.x+z*H+F*B,0,a.position.z+F*H-z*B),d.add(_.x,_.z,a.yaw,A),a.jog>.45){const q=-a.stride*G*.5-.04;f.puff(a.position.x+z*q-F*B,a.position.z+F*q+z*B,-z,-F,4,a.jog)}},a.onLand=()=>{const A=a.position,U=o.layerAt(A.x,A.z);r.step(p.space!=="island"||o.onPier(A.x,A.z)||!!U),p.space==="island"&&!U&&f.burst(A.x,A.z)};const M=o.gallery;p.world=()=>p.space==="cabin"?c:p.space==="lighthouse"?M:o,p.setSpace=(A,U=!1)=>{const G=p.space;p.space=A,p.camTween=null,U||(p.doorWalk=null,p.busy=!1,c.setDoor(0)),o.nav.climber=!1;const H=A==="cabin",B=A==="lighthouse";i.clamp=H?q=>c.clampCamera(q):B?null:q=>{const at=o.getTerrainHeight(q.x,q.z);q.y=Math.max(q.y,Math.max(at,0)+.3)},i.occlude=H?null:B?q=>M.occludes(q):(q,at)=>o.occludes(q,at);const z={yaw:i.yaw,dist:i.dist,pitch:i.pitch};let F;if(H)a.place(c.entry.x,c.entry.y,c.entry.z,c.yaw+Math.PI),F={yaw:c.yaw+Math.PI-.35,dist:2.2,pitch:.42};else if(B)a.place(M.top.x,M.top.y,M.top.z,M.doorYaw+.35),F={yaw:M.doorYaw+.35+1.25,dist:3,pitch:.3};else if(G==="lighthouse"){const q=M.entry;a.place(q.x,q.y,q.z,M.doorYaw),F={yaw:a.yaw-Math.PI*.5,dist:4.2,pitch:.32}}else{const q=o.cabinDoor;a.place(q.x,q.y,q.z,c.yaw),F={yaw:a.yaw+.35,dist:3.6,pitch:.3}}U?(F.yaw=z.yaw+Math.atan2(Math.sin(F.yaw-z.yaw),Math.cos(F.yaw-z.yaw)),p.camTween={from:z,to:F,t:0}):(Object.assign(i,F),i.follow(a.position.clone().add(new L(0,.7,0)),0,!0))};const v=A=>{if(p.busy)return;const U=A==="lighthouse"||p.space==="lighthouse";if(p.busy=!0,U){x.setFade(!0),setTimeout(()=>{p.setSpace(A),x.setFade(!1),p.busy=!1},220);return}const G=a.position.clone(),H=(A==="cabin"?c.entry:o.cabinDoor).clone(),B=A==="cabin"?[o.cabinDoor.clone(),H]:[c.exit.clone(),H];p.doorWalk={path:[G,...B],space:A,t:0}};p.transition=v,p.context=()=>{if(p.busy)return null;if(g.active)return g.active.i===g.active.seq.length-1?{key:"E",text:g.active.it.kind==="bed"?"起床":"起身",fn:()=>g.exit()}:null;if(m.busy)return null;const A=a.position;if(p.space==="cabin"&&Math.hypot(A.x-c.exit.x,A.z-c.exit.z)<.6)return{key:"E",text:"走出木屋",fn:()=>v("island")};const U=g.nearest(p.space);return U?{key:"E",text:U.label,fn:()=>g.enter(U)}:p.space==="lighthouse"?Math.hypot(A.x-M.exit.x,A.z-M.exit.z)<.75?{key:"E",text:"下灯塔",fn:()=>v("island")}:null:p.space==="island"&&Math.hypot(A.x-o.cabinDoor.x,A.z-o.cabinDoor.z)<1.1&&Math.abs(A.y-o.cabinDoor.y)<.3?{key:"E",text:"进入木屋",fn:()=>v("cabin")}:p.space==="island"&&Math.hypot(A.x-M.entry.x,A.z-M.entry.z)<1.5?{key:"E",text:"登塔观景",fn:()=>v("lighthouse")}:p.space==="island"&&m.zone()?{key:"F",text:"按住蓄力打水漂",fn:()=>{m.begin()&&setTimeout(()=>m.release(),900)}}:null},p.action=()=>p.context()?.fn();const y=new Set;addEventListener("keydown",A=>{if(r.init(),y.add(A.code),A.code==="Space"&&(A.preventDefault(),A.repeat||p.jump()),A.code==="KeyF"&&!A.repeat&&p.throwStart(),A.code==="KeyE"&&!A.repeat){const U=p.context();U?.key==="E"&&U.fn()}}),addEventListener("keyup",A=>{y.delete(A.code),A.code==="KeyF"&&m.release()}),addEventListener("blur",()=>{y.clear(),m.release()}),p.canThrow=()=>p.space==="island"&&!g.active&&!p.busy&&!m.busy&&!a.airborne&&!!m.zone(),p.throwStart=()=>{p.canThrow()&&m.begin()},p.canJump=()=>!g.active&&!p.busy&&!m.busy&&!a.locked,p.jump=()=>{p.canJump()&&a.jump()};const b=p.touch=new Wy({onWake:()=>r.init(),onAction:()=>{const A=p.context();A?.key==="E"&&A.fn()},onThrowStart:()=>{p.canThrow()?m.begin():p.space==="island"&&!m.busy&&!g.active&&x.toast("走到海边或栈桥尽头再打水漂吧")},onThrowEnd:()=>m.release(),onThrowAim:(A,U)=>m.nudgeAim(-A*.006,-U*.004),onJump:()=>p.jump()});let T=null;t.domElement.addEventListener("pointerdown",A=>{if(r.init(),!(A.button!==0||A.pointerType!=="mouse"||!p.canThrow())){if(m.forced){m.begin()&&(i.blockDrag=!0);return}T={x:A.clientX,y:A.clientY,t:setTimeout(()=>{T=null,p.canThrow()&&m.begin()&&(i.blockDrag=!0)},220)}}}),addEventListener("pointermove",A=>{T&&Math.hypot(A.clientX-T.x,A.clientY-T.y)>6&&(clearTimeout(T.t),T=null)}),addEventListener("pointerup",()=>{T&&(clearTimeout(T.t),T=null),i.blockDrag&&(i.blockDrag=!1,m.release())});const R=()=>{t.setSize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<1?68:50,n.updateProjectionMatrix()};addEventListener("resize",R),R();const w=(...A)=>A.some(U=>y.has(U))?1:0;p.step=A=>{p.time+=A;const U=w("KeyW","ArrowUp")-w("KeyS","ArrowDown")||b.y,G=w("KeyD","ArrowRight")-w("KeyA","ArrowLeft")||b.x,H=new L;if(!m.busy&&!p.busy&&(U||G)){const Z=i.forward(),rt=new L(-Z.z,0,Z.x);H.addScaledVector(Z,U).addScaledVector(rt,G),H.length()>1&&H.normalize()}m.update(A,m.state==="charge"?-G:0,m.state==="charge"?U:0);const B=!!w("ShiftLeft","ShiftRight")||Math.hypot(b.x,b.y)>=.65;if(p.doorWalk){const Z=p.doorWalk;Z.t=Math.min(1,Z.t+A/1.1);const[rt,Mt,wt]=Z.path,$=rt.distanceTo(Mt),it=Mt.distanceTo(wt),Tt=$+it||1,Ft=ne.smoothstep(Z.t,.12,1),Nt=Ft*Tt,[ie,ae,O]=Nt<$?[rt,Mt,Nt/($||1)]:[Mt,wt,(Nt-$)/(it||1)],ft=ie.clone().lerp(ae,O),ht=Math.atan2(ae.x-ie.x,ae.z-ie.z);a.place(ft.x,ft.y,ft.z,ht),a.phase=(a.phase+A*2.4)%1,a.setPose(bl(a.phase,.36,.3+.7*Math.sin(Math.PI*Ft),0)),c.setDoor(ne.smoothstep(Z.t,0,.3)),Z.t>=1&&(p.doorWalk=null,p.setSpace(Z.space,!0),p.busy=!1)}else c.doorOpen>0&&c.setDoor(Math.max(0,c.doorOpen-A*2.2)),a.update(A,H,p.world(),B);if(p.camTween){const Z=p.camTween;Z.t=Math.min(1,Z.t+A/.8);const rt=Z.t*Z.t*(3-2*Z.t);for(const Mt of["yaw","dist","pitch"])i[Mt]=Z.from[Mt]+(Z.to[Mt]-Z.from[Mt])*rt;Z.t>=1&&(p.camTween=null)}g.update(A),o.update(p.time),u.update(p.time),d.update(p.time),f.update(A);const z=g.active?g.focus():a.position.clone().add(new L(0,.7,0));if(!g.active&&a.airborne&&(z.y=a.groundY+.7+(a.position.y-a.groundY)*.45),m.busy&&!i.fixed){const Z=m.state==="fly"||m.state==="done"?m.flyDir:m.dir(),rt=Math.atan2(-Z.x,-Z.z)+(n.aspect<1?.25:.55),Mt=Math.atan2(Math.sin(rt-i.yaw),Math.cos(rt-i.yaw));if((m.state==="charge"||m.state==="throw")&&(i.yaw+=Mt*Math.min(1,A*4),i.pitch+=(.38-i.pitch)*Math.min(1,A*3),i.dist+=(4.6-i.dist)*Math.min(1,A*3)),z.addScaledVector(Z,.8),m.state==="fly"||m.state==="done"){const wt=m.state==="fly"?m.stone.position:m.endPos,$=m.state==="fly"?ne.smoothstep(m.t,.25,1.1):1-ne.smoothstep(m.t,.7,1.8),it=wt.clone().addScaledVector(Z,-1).setY(.2);z.lerp(it,$*.92),i.yaw+=Mt*Math.min(1,A*2),i.pitch+=(($>.3?.3:.38)-i.pitch)*Math.min(1,A*2),i.dist+=(($>.3?5:4.6)-i.dist)*Math.min(1,A*2)}}i.follow(z,A),l.update(p.time,n,a.position);const F=p.context(),q=b.active&&F?.key==="F"?null:F;x.setPrompt(q?.key,q?.text);const at=m.state==="charge"||p.canThrow();x.setThrow(at,m.state==="charge"),b.update(F?.key==="E",at,F?.key==="E"?F.text:"",p.canJump());const j=Math.hypot(a.position.x-o.campfire.x,a.position.z-o.campfire.z);r.update(A,p.space==="cabin"?.35:1,p.space==="cabin"?0:Math.max(0,1-j/6))},p.render=()=>t.render(e,n);const S=new L(0,0,8);p.setSpace("island"),a.place(S.x,o.getTerrainHeight(S.x,S.z),S.z,0),i.yaw=Math.PI,i.follow(a.position.clone().add(new L(0,.7,0)),0,!0),ky(p);let E=performance.now();t.setAnimationLoop(A=>{const U=Math.min(.05,(A-E)/1e3);E=A,!p.paused&&(p.step(U),p.render())}),Fs.style.opacity=0,setTimeout(()=>Fs.remove(),700)}$y().catch(s=>{console.error(s),Fs.textContent="加载失败："+s.message});
